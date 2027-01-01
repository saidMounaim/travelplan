import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

// Photon is a free, keyless search-as-you-type API based on OpenStreetMap.
// Its terms ask for fair use, hence the caching and the debounce in the form.
const PHOTON_URL = "https://photon.komoot.io/api/";
const ONE_DAY = 60 * 60 * 24;
const MAX_RESULTS = 6;

interface PhotonFeature {
  properties: { name?: string; state?: string; country?: string };
}

export async function GET(request: Request) {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const query = new URL(request.url).searchParams
    .get("q")
    ?.trim()
    .toLowerCase()
    .slice(0, 100);

  if (!query) {
    return NextResponse.json(
      { error: "Query parameter is required" },
      { status: 400 }
    );
  }

  const params = new URLSearchParams({ q: query, lang: "en", limit: "10" });
  for (const layer of ["city", "state", "country"]) {
    params.append("layer", layer);
  }

  try {
    const response = await fetch(`${PHOTON_URL}?${params}`, {
      next: { revalidate: ONE_DAY },
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) {
      throw new Error(`Photon responded with status ${response.status}`);
    }
    const data: { features: PhotonFeature[] } = await response.json();

    // "Japan, Japan" and "New York, New York" become one part, and places that
    // end up with the same label are only listed once.
    const titles = data.features
      .filter(({ properties }) => properties.name)
      .map(({ properties: { name, state, country } }) =>
        [...new Set([name, state, country].filter(Boolean))].join(", ")
      );

    return NextResponse.json({
      items: [...new Set(titles)].slice(0, MAX_RESULTS),
    });
  } catch (error) {
    console.error("Error fetching place suggestions:", error);
    return NextResponse.json(
      { error: "Failed to fetch place suggestions" },
      { status: 502 }
    );
  }
}
