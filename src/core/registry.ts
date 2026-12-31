import {
  CATEGORY_ORDER,
  RESOURCE_SHELF_ORDER,
  type CategoryGroup,
  type HubApp,
  type ResourceShelfGroup,
} from "./types";

export function groupByCategory(list: readonly HubApp[]): CategoryGroup[] {
  return CATEGORY_ORDER.map((category) => ({
    category,
    apps: list.filter((app) => app.category === category),
  })).filter((group) => group.apps.length > 0);
}

export function groupResourcesByShelf(
  list: readonly HubApp[],
): ResourceShelfGroup[] {
  return RESOURCE_SHELF_ORDER.map((shelf) => ({
    shelf,
    apps: list.filter((app) => app.shelf === shelf),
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

export function catalogKind(app: HubApp): "app" | "resource" {
  return app.kind === "resource" ? "resource" : "app";
}

export function isResource(app: HubApp): boolean {
  return catalogKind(app) === "resource";
}

export function opensInNewTab(app: HubApp): boolean {
  return isOpenable(app) && (isResource(app) || app.launch === "tab");
}

export function isEmbeddable(app: HubApp): boolean {
  return isOpenable(app) && !opensInNewTab(app);
}

export function appHost(url: string): string {
  if (!url) return "";
  try {
    return new URL(url).host;
  } catch {
    return "";
  }
}
