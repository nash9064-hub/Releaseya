const RAWG_API_KEY = process.env.RAWG_API_KEY;
const RAWG_BASE_URL = "https://api.rawg.io/api";

interface RawgScreenshot {
  id: number;
  image: string;
}

interface RawgGame {
  id: number;
  slug: string;
  name: string;
  description_raw?: string;
  background_image?: string;
  background_image_additional?: string;
  rating?: number;
  metacritic?: number;
  released?: string;
  short_screenshots?: RawgScreenshot[];
}

// Simple in-memory cache for build time
const cache = new Map<string, RawgGame | null>();

export async function fetchRawgGame(
  slug: string
): Promise<RawgGame | null> {
  if (!RAWG_API_KEY) return null;

  if (cache.has(slug)) return cache.get(slug) || null;

  try {
    const res = await fetch(
      `${RAWG_BASE_URL}/games/${slug}?key=${RAWG_API_KEY}`,
      { next: { revalidate: 86400 } } // 24h ISR
    );

    if (!res.ok) {
      cache.set(slug, null);
      return null;
    }

    const data: RawgGame = await res.json();
    cache.set(slug, data);
    return data;
  } catch {
    cache.set(slug, null);
    return null;
  }
}

export async function fetchRawgScreenshots(
  slug: string
): Promise<string[]> {
  if (!RAWG_API_KEY) return [];

  try {
    const res = await fetch(
      `${RAWG_BASE_URL}/games/${slug}/screenshots?key=${RAWG_API_KEY}&page_size=6`,
      { next: { revalidate: 86400 } }
    );

    if (!res.ok) return [];

    const data = await res.json();
    return (data.results || []).map((s: RawgScreenshot) => s.image);
  } catch {
    return [];
  }
}

export function getRawgImageUrl(
  url: string | undefined,
  size: "small" | "medium" | "large" = "medium"
): string {
  if (!url) return "/images/placeholder-cover.jpg";

  // RAWG supports image resizing via URL manipulation
  const sizeMap = {
    small: "resize/200/-",
    medium: "resize/420/-",
    large: "resize/640/-",
  };

  return url.replace("/media/", `/media/${sizeMap[size]}/`);
}
