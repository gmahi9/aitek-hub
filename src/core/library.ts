import type { HubApp, KeyValueStore } from "./types";

export const LIBRARY_KEY = "aitek-hub-library";
export const RECENT_LIMIT = 8;

export interface HubLibrary {
  favorites: string[];
  recent: string[];
}

export const emptyLibrary: HubLibrary = {
  favorites: [],
  recent: [],
};

function uniqueSlugs(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  const seen = new Set<string>();
  const slugs: string[] = [];
  for (const item of value) {
    if (typeof item !== "string") continue;
    const slug = item.trim();
    if (!slug || seen.has(slug)) continue;
    seen.add(slug);
    slugs.push(slug);
  }
  return slugs;
}

export function parseLibrary(raw: string | null): HubLibrary {
  if (!raw) return { favorites: [], recent: [] };
  try {
    const value: unknown = JSON.parse(raw);
    if (!value || typeof value !== "object") return { favorites: [], recent: [] };
    const record = value as Record<string, unknown>;
    return {
      favorites: uniqueSlugs(record.favorites),
      recent: uniqueSlugs(record.recent).slice(0, RECENT_LIMIT),
    };
  } catch {
    return { favorites: [], recent: [] };
  }
}

export function serializeLibrary(library: HubLibrary): string {
  return JSON.stringify({
    favorites: uniqueSlugs(library.favorites),
    recent: uniqueSlugs(library.recent).slice(0, RECENT_LIMIT),
  });
}

export function loadLibrary(
  store: KeyValueStore,
  key: string = LIBRARY_KEY,
): HubLibrary {
  return parseLibrary(store.getItem(key));
}

export function saveLibrary(
  store: KeyValueStore,
  library: HubLibrary,
  key: string = LIBRARY_KEY,
): void {
  store.setItem(key, serializeLibrary(library));
}

export function toggleFavorite(library: HubLibrary, slug: string): HubLibrary {
  const favorites = library.favorites.includes(slug)
    ? library.favorites.filter((item) => item !== slug)
    : [slug, ...library.favorites];
  return { ...library, favorites };
}

export function recordRecent(library: HubLibrary, slug: string): HubLibrary {
  const recent = [slug, ...library.recent.filter((item) => item !== slug)].slice(
    0,
    RECENT_LIMIT,
  );
  return { ...library, recent };
}

export function appsForSlugs(
  list: readonly HubApp[],
  slugs: readonly string[],
): HubApp[] {
  const bySlug = new Map(list.map((app) => [app.slug, app]));
  return slugs.flatMap((slug) => {
    const app = bySlug.get(slug);
    return app ? [app] : [];
  });
}
