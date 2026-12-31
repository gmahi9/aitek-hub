import { useCallback, useEffect, useMemo, useState } from "react";
import { apps } from "./data/apps";
import {
  getAppBySlug,
  groupByCategory,
  hashForApp,
  hashForHome,
  isOpenable,
  opensInNewTab,
  parseHash,
  rankApps,
  filterApps,
  type HubApp,
  type HubRoute,
} from "./core";
import { useHubLibrary } from "./ui/useHubLibrary";
import { useHubSettings } from "./ui/useHubSettings";
import { Sidebar } from "./ui/Sidebar";
import { ToolGrid } from "./ui/ToolGrid";
import { SearchPalette } from "./ui/SearchPalette";
import { SettingsPanel } from "./ui/SettingsPanel";
import { EmbedView } from "./ui/EmbedView";
import { CloseGlyph, GearGlyph, MenuGlyph, SearchGlyph } from "./ui/icons";

export function App() {
  const { settings, update } = useHubSettings();
  const { library, favorite, remember } = useHubLibrary();
  const [query, setQuery] = useState("");
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [route, setRoute] = useState<HubRoute>(() => parseHash(window.location.hash));
  const [modLabel, setModLabel] = useState("Ctrl");

  const catalog = useMemo(() => groupByCategory(apps), []);
  const filtered = useMemo(() => filterApps(apps, query), [query]);
  const groups = useMemo(() => groupByCategory(filtered), [filtered]);
  const ranked = useMemo(() => rankApps(apps, query), [query]);
  const activeApp = route.name === "app" ? getAppBySlug(apps, route.slug) : undefined;

  useEffect(() => {
    const sync = () => setRoute(parseHash(window.location.hash));
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  useEffect(() => {
    const apple = /Mac|iPhone|iPad|iPod/.test(navigator.userAgent);
    setModLabel(apple ? "⌘" : "Ctrl");
  }, []);

  useEffect(() => {
    document.title = activeApp ? `${activeApp.name} · AI TEK Hub` : "AI TEK Hub";
  }, [activeApp]);

  useEffect(() => {
    const root = document.documentElement;
    if (paletteOpen || settingsOpen || drawerOpen) root.dataset.scrollLock = "true";
    else delete root.dataset.scrollLock;
    return () => {
      delete root.dataset.scrollLock;
    };
  }, [paletteOpen, settingsOpen, drawerOpen]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSettingsOpen(false);
        setPaletteOpen(true);
        return;
      }
      if (event.key !== "Escape") return;
      if (paletteOpen) {
        setPaletteOpen(false);
        return;
      }
      if (settingsOpen) {
        setSettingsOpen(false);
        return;
      }
      if (drawerOpen) setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [paletteOpen, settingsOpen, drawerOpen]);

  const goHome = useCallback(() => {
    setDrawerOpen(false);
    setPaletteOpen(false);
    const hash = window.location.hash;
    if (hash && hash !== "#" && hash !== hashForHome()) {
      window.location.hash = hashForHome();
    } else {
      setRoute({ name: "home" });
    }
  }, []);

  const openExternal = useCallback((app: HubApp) => {
    if (!isOpenable(app)) return;
    remember(app.slug);
    window.open(app.url, "_blank", "noopener,noreferrer");
    setPaletteOpen(false);
    setDrawerOpen(false);
  }, [remember]);

  const openApp = useCallback((app: HubApp) => {
    setDrawerOpen(false);
    setPaletteOpen(false);
    if (opensInNewTab(app)) {
      openExternal(app);
      return;
    }
    remember(app.slug);
    const next = hashForApp(app.slug);
    if (window.location.hash === next) setRoute({ name: "app", slug: app.slug });
    else window.location.hash = next;
  }, [openExternal, remember]);

  return (
    <div className="shell">
      <a className="skip" href="#content">
        Skip to tools and resources
      </a>
      <div
        className="backdrop"
        data-open={drawerOpen ? "true" : "false"}
        onClick={() => setDrawerOpen(false)}
        aria-hidden="true"
      />
      <Sidebar
        groups={catalog}
        catalog={apps}
        library={library}
        query={query}
        activeSlug={route.name === "app" ? route.slug : undefined}
        mobileOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onOpenApp={openApp}
        onRemember={remember}
        onHome={goHome}
        onSearch={() => {
          setSettingsOpen(false);
          setPaletteOpen(true);
        }}
        onToggleFavorite={favorite}
      />
      <div className="main">
        <header className="topbar">
          <div className="topbar-inner">
            <button
              type="button"
              className="icon-btn menu-btn"
              aria-label="Open the tool list"
              aria-expanded={drawerOpen}
              aria-controls="tool-nav"
              onClick={() => setDrawerOpen(true)}
            >
              <MenuGlyph />
            </button>
            <a
              className="mobile-brand"
              href="#/"
              onClick={(event) => {
                event.preventDefault();
                goHome();
              }}
            >
              AI TEK
            </a>
            <div className="search-launch">
              <button
                type="button"
                className="search-launch-main"
                aria-label={query ? `Search tools and resources, current filter ${query}` : "Search tools and resources"}
                onClick={() => {
                  setSettingsOpen(false);
                  setPaletteOpen(true);
                }}
              >
                <SearchGlyph />
                <span data-empty={query ? "false" : "true"}>{query || "Search tools and resources"}</span>
                {query ? null : <kbd>{modLabel === "⌘" ? "⌘K" : "Ctrl K"}</kbd>}
              </button>
              {query ? (
                <button
                  type="button"
                  className="icon-btn clear-btn"
                  aria-label="Clear search"
                  onClick={() => setQuery("")}
                >
                  <CloseGlyph />
                </button>
              ) : null}
            </div>
            <button
              type="button"
              className="icon-btn"
              aria-label="Settings"
              aria-expanded={settingsOpen}
              onClick={() => {
                setPaletteOpen(false);
                setSettingsOpen(true);
              }}
            >
              <GearGlyph />
            </button>
          </div>
        </header>
        <main className="content" id="content">
          {route.name === "home" ? (
            <ToolGrid
              groups={groups}
              query={query}
              total={apps.length}
              favoriteSlugs={library.favorites}
              onOpen={openApp}
              onToggleFavorite={favorite}
              onRemember={remember}
              onClear={() => setQuery("")}
            />
          ) : (
            <EmbedView app={activeApp} onBack={goHome} />
          )}
        </main>
      </div>
      <SearchPalette
        open={paletteOpen}
        query={query}
        results={ranked}
        modLabel={modLabel}
        onQuery={setQuery}
        onClose={() => setPaletteOpen(false)}
        onOpen={openApp}
        onOpenExternal={openExternal}
      />
      <SettingsPanel
        open={settingsOpen}
        settings={settings}
        onClose={() => setSettingsOpen(false)}
        onChange={update}
      />
    </div>
  );
}
