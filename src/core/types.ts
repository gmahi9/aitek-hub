export const CATEGORY_ORDER = [
  "Productivity",
  "Learning",
  "Careers",
  "Developer",
  "Other",
  "Resources",
] as const;

export type Category = (typeof CATEGORY_ORDER)[number];

export type AppStatus = "live" | "coming-soon";

export type CatalogKind = "app" | "resource";

export type LaunchMode = "hub" | "tab";

export const RESOURCE_SHELF_ORDER = [
  "Developer & API Lists",
  "Open-Source Alternatives",
  "Free Learning",
] as const;

export type ResourceShelf = (typeof RESOURCE_SHELF_ORDER)[number];

export interface HubApp {
  name: string;
  slug: string;
  url: string;
  description: string;
  category: Category;
  icon: string;
  status: AppStatus;
  kind?: CatalogKind;
  launch?: LaunchMode;
  shelf?: ResourceShelf;
}

export interface CategoryGroup {
  category: Category;
  apps: HubApp[];
}

export interface ResourceShelfGroup {
  shelf: ResourceShelf;
  apps: HubApp[];
}

export type ThemePreference = "light" | "dark" | "system";
export type Density = "comfortable" | "compact";
export type MotionPreference = "system" | "reduce" | "allow";

export interface HubSettings {
  theme: ThemePreference;
  density: Density;
  motion: MotionPreference;
}

export interface KeyValueStore {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

export type HubRoute = { name: "home" } | { name: "app"; slug: string };
