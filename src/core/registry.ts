import { CATEGORY_ORDER, type CategoryGroup, type HubApp } from "./types";

export function groupByCategory(list: readonly HubApp[]): CategoryGroup[] {
  return CATEGORY_ORDER.map((category) => ({
    category,
    apps: list.filter((app) => app.category === category),
  })).filter((group) => group.apps.length > 0);
}

export function getAppBySlug(
  list: readonly HubApp[],
  slug: string,
): HubApp | undefined {
  return list.find((app) => app.slug === slug);
}

export function isOpenable(app: HubApp): boolean {
  return app.status === "live" && app.url.startsWith("https://");
}

export function appHost(url: string): string {
  if (!url) return "";
  try {
    return new URL(url).host;
  } catch {
    return "";
  }
}
