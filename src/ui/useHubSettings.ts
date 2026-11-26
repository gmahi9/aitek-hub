import { useLayoutEffect, useState } from "react";
import {
  SETTINGS_KEY,
  loadSettings,
  saveSettings,
  type HubSettings,
  type KeyValueStore,
} from "../core";

const browserStore: KeyValueStore = {
  getItem(key) {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  setItem(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      /* Private mode and full storage can reject writes. */
    }
  },
};

function applySettings(settings: HubSettings) {
  const root = document.documentElement;
  root.dataset.theme = settings.theme;
  root.dataset.density = settings.density;
  root.dataset.motion = settings.motion;
}

export function useHubSettings() {
  const [settings, setSettings] = useState<HubSettings>(() =>
    loadSettings(browserStore),
  );

  useLayoutEffect(() => {
    applySettings(settings);
    saveSettings(browserStore, settings);
  }, [settings]);

  function update(patch: Partial<HubSettings>) {
    setSettings((current) => ({ ...current, ...patch }));
  }

  return { settings, update, storageKey: SETTINGS_KEY };
}
