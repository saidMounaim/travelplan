// Unsplash requires crediting the photographer wherever a photo is shown. The
// credit is stored in the image URL's fragment (the part after #), which browsers
// never send to the server, so it needs no extra database columns.

const UTM = "utm_source=ai_travel_planner&utm_medium=referral";

export const UNSPLASH_URL = `https://unsplash.com/?${UTM}`;

export function addPhotoCredit(url: string, name: string, username: string) {
  return `${url}#${new URLSearchParams({ name, username })}`;
}

/**
 * Returns null for images without a credit. That includes trips saved before
 * Unsplash was added, whose links were made up by the AI.
 */
export function readPhoto(image?: string | null) {
  const [src, fragment] = (image ?? "").split("#");
  const credit = new URLSearchParams(fragment);
  const name = credit.get("name");
  const username = credit.get("username");

  if (!src.startsWith("https://images.unsplash.com/") || !name || !username) {
    return null;
  }

  return {
    src,
    name,
    profileUrl: `https://unsplash.com/@${encodeURIComponent(username)}?${UTM}`,
  };
}
