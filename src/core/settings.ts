import type {
  Density,
  HubSettings,
  KeyValueStore,
  MotionPreference,
  ThemePreference,
} from "./types";

export const SETTINGS_KEY = "aitek-hub-settings";

const THEMES = ["light", "dark", "system"] as const;
const DENSITIES = ["comfortable", "compact"] as const;
const MOTIONS = ["system", "reduce", "allow"] as const;

export const defaultSettings: HubSettings = {
  theme: "system",
  density: "comfortable",
  motion: "system",
};

function oneOf<T extends string>(
  value: unknown,
  options: readonly T[],
  fallback: T,
): T {
  return typeof value === "string" && options.includes(value as T)
    ? (value as T)
    : fallback;
}

export function parseSettings(raw: string | null): HubSettings {
  if (!raw) return { ...defaultSettings };
  try {
    const value: unknown = JSON.parse(raw);
    if (!value || typeof value !== "object") return { ...defaultSettings };
    const record = value as Record<string, unknown>;
    return {
      theme: oneOf<ThemePreference>(record.theme, THEMES, defaultSettings.theme),
      density: oneOf<Density>(record.density, DENSITIES, defaultSettings.density),
      motion: oneOf<MotionPreference>(
        record.motion,
        MOTIONS,
        defaultSettings.motion,
      ),
    };
  } catch {
    return { ...defaultSettings };
  }
}

export function serializeSettings(settings: HubSettings): string {
  return JSON.stringify({
    theme: settings.theme,
    density: settings.density,
    motion: settings.motion,
  });
}

export function loadSettings(
  store: KeyValueStore,
  key: string = SETTINGS_KEY,
): HubSettings {
  return parseSettings(store.getItem(key));
}

export function saveSettings(
  store: KeyValueStore,
  settings: HubSettings,
  key: string = SETTINGS_KEY,
): void {
  store.setItem(key, serializeSettings(settings));
}

export function resolveTheme(
  theme: ThemePreference,
  prefersDark: boolean,
): "light" | "dark" {
  if (theme === "system") return prefersDark ? "dark" : "light";
  return theme;
}

export function resolveMotion(
  motion: MotionPreference,
  prefersReduce: boolean,
): "reduce" | "allow" {
  if (motion === "reduce") return "reduce";
  if (motion === "allow") return "allow";
  return prefersReduce ? "reduce" : "allow";
}
