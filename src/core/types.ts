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

export interface HubApp {
  name: string;
  slug: string;
  url: string;
  description: string;
  category: Category;
  icon: string;
  status: AppStatus;
  kind?: CatalogKind;
}

export interface CategoryGroup {
  category: Category;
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
