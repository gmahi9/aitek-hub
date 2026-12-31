import { useLayoutEffect, useState } from "react";
import {
  LIBRARY_KEY,
  loadLibrary,
  recordRecent,
  saveLibrary,
  toggleFavorite,
  type HubLibrary,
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

export function useHubLibrary() {
  const [library, setLibrary] = useState<HubLibrary>(() => loadLibrary(browserStore));

  useLayoutEffect(() => {
    saveLibrary(browserStore, library);
  }, [library]);

  function favorite(slug: string) {
    setLibrary((current) => toggleFavorite(current, slug));
  }

  function remember(slug: string) {
    setLibrary((current) => recordRecent(current, slug));
  }

  return { library, favorite, remember, storageKey: LIBRARY_KEY };
}
