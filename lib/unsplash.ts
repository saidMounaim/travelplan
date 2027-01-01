import { addPhotoCredit } from "./photo";
import { Days, GeneratedTrip, Hotels } from "./types";

// Unsplash's demo mode allows 50 requests per hour, and each photo takes up to two:
// one to search and one to report that it was used.
const MAX_ACTIVITY_PHOTOS = 10;

interface UnsplashPhoto {
  urls: { regular: string };
  user: { name: string; username: string };
  links: { download_location: string };
}

function unsplashFetch(url: string) {
  return fetch(url, {
    headers: {
      Authorization: `Client-ID ${process.env.UNSPLASH_ACCESS_KEY}`,
      "Accept-Version": "v1",
    },
    cache: "no-store",
    signal: AbortSignal.timeout(5_000),
  });
}

async function searchPhotos(
  query: string,
  count: number
): Promise<UnsplashPhoto[]> {
  const params = new URLSearchParams({
    query,
    per_page: String(count),
    orientation: "landscape",
    content_filter: "high",
  });

  try {
    const response = await unsplashFetch(
      `https://api.unsplash.com/search/photos?${params}`
    );
    if (!response.ok) {
      throw new Error(`Unsplash responded with status ${response.status}`);
    }
    return (await response.json()).results ?? [];
  } catch (error) {
    // A trip without photos is better than no trip.
    console.error(`Error searching photos for "${query}":`, error);
    return [];
  }
}

/** Picks which places get a photo: one per day first, then a second per day, etc. */
function pickSearches(days: GeneratedTrip["days"]) {
  const searches = new Set<string>();
  const longestDay = Math.max(0, ...days.map((day) => day.activities.length));

  for (let i = 0; i < longestDay; i++) {
    for (const day of days) {
      const search = day.activities[i]?.photoSearch;
      if (search && searches.size < MAX_ACTIVITY_PHOTOS) {
        searches.add(search);
      }
    }
  }
  return [...searches];
}

/** Adds photos to a trip. `usedPhotos` must be passed to `reportPhotosUsed`. */
export async function addPhotos({ days, hotels }: GeneratedTrip): Promise<{
  days: Days[];
  hotels: Hotels[];
  usedPhotos: string[];
}> {
  const usedPhotos = new Set<string>();
  const toImage = (photo?: UnsplashPhoto) => {
    if (!photo) {
      return "";
    }
    usedPhotos.add(photo.links.download_location);
    return addPhotoCredit(
      photo.urls.regular,
      photo.user.name,
      photo.user.username
    );
  };

  const hasKey = Boolean(process.env.UNSPLASH_ACCESS_KEY);
  if (!hasKey) {
    console.error("UNSPLASH_ACCESS_KEY is not set, so trips have no photos");
  }

  const [hotelPhotos, ...activityPhotos] = await Promise.all([
    hasKey && hotels.length > 0
      ? searchPhotos("hotel room", Math.min(hotels.length, 30))
      : [],
    ...(hasKey ? pickSearches(days) : []).map(
      async (search) => [search, (await searchPhotos(search, 1))[0]] as const
    ),
  ]);
  const photoBySearch = new Map(activityPhotos);

  return {
    days: days.map(({ title, activities }) => ({
      title,
      activities: activities.map(({ photoSearch, ...activity }) => ({
        ...activity,
        image: toImage(photoBySearch.get(photoSearch)),
      })),
    })),
    hotels: hotels.map((hotel, index) => ({
      ...hotel,
      image: toImage(hotelPhotos[index]),
    })),
    usedPhotos: [...usedPhotos],
  };
}

/** Unsplash's guidelines require this so photographers see their photos are used. */
export async function reportPhotosUsed(downloadLocations: string[]) {
  const results = await Promise.allSettled(downloadLocations.map(unsplashFetch));
  const failed = results.filter(
    (result) => result.status === "rejected" || !result.value.ok
  );
  if (failed.length > 0) {
    console.error(`Could not report ${failed.length} photos to Unsplash`);
  }
}
