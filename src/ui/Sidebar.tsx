import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import {
  CATEGORY_ORDER,
  appsForSlugs,
  groupResourcesByShelf,
  isOpenable,
  isResource,
  matchesQuery,
  type Category,
  type CategoryGroup,
  type HubApp,
  type HubLibrary,
} from "../core";
import { AppIcon, CloseGlyph, ExternalGlyph, Mark, SearchGlyph } from "./icons";

export type NavSection = "home" | "favorites" | "recent" | Category;

type SidebarProps = {
  groups: CategoryGroup[];
  catalog: readonly HubApp[];
  library: HubLibrary;
  query: string;
  activeSlug?: string;
  mobileOpen: boolean;
  onClose: () => void;
  onOpenApp: (app: HubApp) => void;
  onRemember: (slug: string) => void;
  onHome: () => void;
  onSearch: () => void;
  onToggleFavorite: (slug: string) => void;
};

const SECTION_META: Record<
  NavSection,
  { label: string; short: string; icon: string }
> = {
  home: { label: "Home", short: "Home", icon: "home" },
  favorites: { label: "Favorites", short: "Saved", icon: "star" },
  recent: { label: "Recently used", short: "Recent", icon: "clock" },
  Productivity: { label: "Productivity", short: "Work", icon: "sheets" },
  Learning: { label: "Learning", short: "Learn", icon: "learn" },
  Careers: { label: "Careers", short: "Career", icon: "compass" },
  Developer: { label: "Developer", short: "Dev", icon: "toolbox" },
  Other: { label: "Other", short: "Other", icon: "generic" },
  Resources: { label: "Resources", short: "Lists", icon: "docs" },
};

const RAIL_SECTIONS: NavSection[] = [
  "home",
  "favorites",
  "recent",
  ...CATEGORY_ORDER,
];

export function Sidebar({
  groups,
  catalog,
  library,
  query,
  activeSlug,
  mobileOpen,
  onClose,
  onOpenApp,
  onRemember,
  onHome,
  onSearch,
  onToggleFavorite,
}: SidebarProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const [pinned, setPinned] = useState<NavSection>("home");
  const [preview, setPreview] = useState<NavSection | null>(null);
  const [panelQuery, setPanelQuery] = useState("");
  const [openShelf, setOpenShelf] = useState<string | null>(null);

  const shown = preview ?? pinned;
  const favoriteApps = useMemo(
    () => appsForSlugs(catalog, library.favorites),
    [catalog, library.favorites],
  );
  const recentApps = useMemo(
    () => appsForSlugs(catalog, library.recent),
    [catalog, library.recent],
  );

  useEffect(() => {
    if (!activeSlug) return;
    const app = catalog.find((item) => item.slug === activeSlug);
    if (app) setPinned(app.category);
  }, [activeSlug, catalog]);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const media = window.matchMedia("(max-width: 860px)");
    const sync = () => {
      if (media.matches && !mobileOpen) nav.setAttribute("inert", "");
      else nav.removeAttribute("inert");
    };
    sync();
    if (mobileOpen) closeRef.current?.focus();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, [mobileOpen]);

  function countFor(section: NavSection): number {
    if (section === "home") return catalog.length;
    if (section === "favorites") return favoriteApps.length;
    if (section === "recent") return recentApps.length;
    return groups.find((group) => group.category === section)?.apps.length ?? 0;
  }

  function selectSection(section: NavSection) {
    setPinned(section);
    setPreview(null);
    setPanelQuery("");
    if (section === "home") onHome();
  }

  function onRailKey(event: KeyboardEvent<HTMLDivElement>) {
    const buttons = Array.from(
      railRef.current?.querySelectorAll<HTMLButtonElement>("[data-rail-item]") ?? [],
    );
    const index = buttons.findIndex((button) => button === document.activeElement);
    if (index < 0) return;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      event.preventDefault();
      buttons[(index + 1) % buttons.length]?.focus();
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      event.preventDefault();
      buttons[(index - 1 + buttons.length) % buttons.length]?.focus();
    } else if (event.key === "Home") {
      event.preventDefault();
      buttons[0]?.focus();
    } else if (event.key === "End") {
      event.preventDefault();
      buttons[buttons.length - 1]?.focus();
    }
  }

  const panelApps =
    shown === "favorites"
      ? favoriteApps
      : shown === "recent"
        ? recentApps
        : shown === "home"
          ? []
          : (groups.find((group) => group.category === shown)?.apps ?? []);

  const filteredPanelApps = panelApps.filter((app) => matchesQuery(app, panelQuery));

  return (
    <nav
      ref={navRef}
      id="tool-nav"
      className="sidebar"
      data-open={mobileOpen ? "true" : "false"}
      aria-label="Tools"
    >
      <div className="side-head">
        <a
          className="brand"
          href="#/"
          onClick={(event) => {
            event.preventDefault();
            selectSection("home");
          }}
        >
          <Mark className="brand-mark" />
          <span>
            <span className="brand-name">AI TEK</span>
            <span className="brand-sub">Hub</span>
          </span>
        </a>
        <button
          ref={closeRef}
          type="button"
          className="icon-btn drawer-close"
          onClick={onClose}
          aria-label="Close the tool list"
        >
          <CloseGlyph />
        </button>
      </div>

      <div className="nav-shell">
        <div
          ref={railRef}
          className="nav-rail"
          role="toolbar"
          aria-label="Library sections"
          aria-orientation="vertical"
          onKeyDown={onRailKey}
        >
          {RAIL_SECTIONS.map((section) => {
            const meta = SECTION_META[section];
            const count = countFor(section);
            const current = pinned === section;
            return (
              <button
                key={section}
                type="button"
                className="rail-item"
                data-rail-item=""
                data-active={current ? "true" : "false"}
                aria-pressed={current}
                aria-label={`${meta.label}, ${count}`}
                title={meta.label}
                onMouseEnter={() => setPreview(section)}
                onFocus={() => setPreview(section)}
                onMouseLeave={() => setPreview(null)}
                onBlur={() => setPreview(null)}
                onClick={() => selectSection(section)}
              >
                <span className="rail-icon">
                  <AppIcon name={meta.icon} />
                </span>
                <span className="rail-meta">
                  <span className="rail-label">{meta.short}</span>
                  <span className="rail-count">{count}</span>
                </span>
              </button>
            );
          })}
        </div>

        <div
          className="nav-panel"
          onMouseEnter={() => setPreview(shown)}
          onMouseLeave={() => setPreview(null)}
        >
          <div className="panel-head">
            <div>
              <p className="nav-label">{SECTION_META[shown].label}</p>
              <p className="panel-count">{countFor(shown)} items</p>
            </div>
            <button
              type="button"
              className="icon-btn"
              aria-label="Search tools and resources"
              onClick={onSearch}
            >
              <SearchGlyph />
            </button>
          </div>

          {shown !== "home" ? (
            <label className="panel-filter">
              <span className="sr-only">Filter {SECTION_META[shown].label}</span>
              <input
                type="search"
                value={panelQuery}
                placeholder={`Filter ${SECTION_META[shown].short.toLowerCase()}`}
                onChange={(event) => setPanelQuery(event.target.value)}
              />
            </label>
          ) : null}

          <div className="side-scroll">
            {shown === "home" ? (
              <HomePanel
                favorites={favoriteApps}
                recent={recentApps}
                groups={groups}
                query={query}
                activeSlug={activeSlug}
                favoriteSlugs={library.favorites}
                onSelect={selectSection}
                onOpenApp={onOpenApp}
                onRemember={onRemember}
                onClose={onClose}
                onToggleFavorite={onToggleFavorite}
              />
            ) : shown === "Resources" ? (
              <ResourcePanel
                apps={filteredPanelApps}
                query={panelQuery || query}
                activeSlug={activeSlug}
                favoriteSlugs={library.favorites}
                openShelf={openShelf}
                onToggleShelf={(shelf) =>
                  setOpenShelf((current) => (current === shelf ? null : shelf))
                }
                onOpenApp={onOpenApp}
                onRemember={onRemember}
                onClose={onClose}
                onToggleFavorite={onToggleFavorite}
              />
            ) : filteredPanelApps.length === 0 ? (
              <p className="panel-empty">
                {shown === "favorites"
                  ? "Star a tool to pin it here."
                  : shown === "recent"
                    ? "Opened tools will land here."
                    : "Nothing in this group matches."}
              </p>
            ) : (
              <NavList
                apps={filteredPanelApps}
                query={panelQuery || query}
                activeSlug={activeSlug}
                favoriteSlugs={library.favorites}
                onClose={onClose}
                onOpenApp={onOpenApp}
                onRemember={onRemember}
                onToggleFavorite={onToggleFavorite}
              />
            )}
          </div>
        </div>
      </div>

      <footer className="side-foot">
        <a href="https://aiteksolutions.net" target="_blank" rel="noopener noreferrer">
          AI TEK SOLUTIONS
        </a>
        <p>Apps open in the hub. Resources open in a new tab.</p>
      </footer>
    </nav>
  );
}

function HomePanel({
  favorites,
  recent,
  groups,
  query,
  activeSlug,
  favoriteSlugs,
  onSelect,
  onOpenApp,
  onRemember,
  onClose,
  onToggleFavorite,
}: {
  favorites: HubApp[];
  recent: HubApp[];
  groups: CategoryGroup[];
  query: string;
  activeSlug?: string;
  favoriteSlugs: readonly string[];
  onSelect: (section: NavSection) => void;
  onOpenApp: (app: HubApp) => void;
  onRemember: (slug: string) => void;
  onClose: () => void;
  onToggleFavorite: (slug: string) => void;
}) {
  return (
    <div className="home-panel">
      <section aria-label="Favorites">
        <div className="panel-section-head">
          <p className="nav-sublabel">Favorites</p>
          <button type="button" className="text-quiet" onClick={() => onSelect("favorites")}>
            {favorites.length}
          </button>
        </div>
        {favorites.length === 0 ? (
          <p className="panel-empty">Star a tool to pin it here.</p>
        ) : (
          <NavList
            apps={favorites.slice(0, 4)}
            query={query}
            activeSlug={activeSlug}
            favoriteSlugs={favoriteSlugs}
            onClose={onClose}
            onOpenApp={onOpenApp}
            onRemember={onRemember}
            onToggleFavorite={onToggleFavorite}
          />
        )}
      </section>
      <section aria-label="Recently used">
        <div className="panel-section-head">
          <p className="nav-sublabel">Recently used</p>
          <button type="button" className="text-quiet" onClick={() => onSelect("recent")}>
            {recent.length}
          </button>
        </div>
        {recent.length === 0 ? (
          <p className="panel-empty">Opened tools will land here.</p>
        ) : (
          <NavList
            apps={recent.slice(0, 4)}
            query={query}
            activeSlug={activeSlug}
            favoriteSlugs={favoriteSlugs}
            onClose={onClose}
            onOpenApp={onOpenApp}
            onRemember={onRemember}
            onToggleFavorite={onToggleFavorite}
          />
        )}
      </section>
      <section aria-label="Categories">
        <p className="nav-sublabel">Browse</p>
        <ul className="browse-list">
          {groups.map((group) => (
            <li key={group.category}>
              <button
                type="button"
                className="browse-item"
                onClick={() => onSelect(group.category)}
              >
                <span>{group.category}</span>
                <span className="browse-count">{group.apps.length}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function ResourcePanel({
  apps,
  query,
  activeSlug,
  favoriteSlugs,
  openShelf,
  onToggleShelf,
  onOpenApp,
  onRemember,
  onClose,
  onToggleFavorite,
}: {
  apps: HubApp[];
  query: string;
  activeSlug?: string;
  favoriteSlugs: readonly string[];
  openShelf: string | null;
  onToggleShelf: (shelf: string) => void;
  onOpenApp: (app: HubApp) => void;
  onRemember: (slug: string) => void;
  onClose: () => void;
  onToggleFavorite: (slug: string) => void;
}) {
  const shelves = groupResourcesByShelf(apps);
  if (shelves.length === 0) {
    return <p className="panel-empty">Nothing in this group matches.</p>;
  }
  return (
    <div className="resource-panel">
      {shelves.map((shelf) => {
        const expanded = openShelf === shelf.shelf || Boolean(query.trim());
        return (
          <section key={shelf.shelf} className="nav-shelf">
            <button
              type="button"
              className="shelf-toggle"
              aria-expanded={expanded}
              onClick={() => onToggleShelf(shelf.shelf)}
            >
              <span>{shelf.shelf}</span>
              <span className="browse-count">{shelf.apps.length}</span>
            </button>
            {expanded ? (
              <NavList
                apps={shelf.apps}
                query={query}
                activeSlug={activeSlug}
                favoriteSlugs={favoriteSlugs}
                onClose={onClose}
                onOpenApp={onOpenApp}
                onRemember={onRemember}
                onToggleFavorite={onToggleFavorite}
              />
            ) : null}
          </section>
        );
      })}
    </div>
  );
}

function NavList({
  apps,
  query,
  activeSlug,
  favoriteSlugs,
  onClose,
  onOpenApp,
  onRemember,
  onToggleFavorite,
}: {
  apps: HubApp[];
  query: string;
  activeSlug?: string;
  favoriteSlugs: readonly string[];
  onClose: () => void;
  onOpenApp: (app: HubApp) => void;
  onRemember: (slug: string) => void;
  onToggleFavorite: (slug: string) => void;
}) {
  return (
    <ul>
      {apps.map((app) => {
        const match = matchesQuery(app, query);
        const current = app.slug === activeSlug;
        const resource = isResource(app);
        const saved = favoriteSlugs.includes(app.slug);
        const item = (
          <>
            <span className="icon-tile" data-status={app.status}>
              <AppIcon name={app.icon} />
            </span>
            <span className="nav-copy">
              <span className="nav-name-row">
                <span className="nav-name">{app.name}</span>
                {app.status === "coming-soon" ? (
                  <span className="pill">Soon</span>
                ) : null}
                {resource ? (
                  <span className="ext-mark" aria-hidden="true">
                    <ExternalGlyph />
                  </span>
                ) : null}
              </span>
            </span>
          </>
        );
        return (
          <li key={app.slug} className="nav-row">
            {resource && isOpenable(app) ? (
              <a
                className="nav-item"
                href={app.url}
                target="_blank"
                rel="noopener noreferrer"
                data-match={match ? "true" : "false"}
                onClick={() => {
                  onRemember(app.slug);
                  onClose();
                }}
              >
                {item}
              </a>
            ) : (
              <button
                type="button"
                className="nav-item"
                data-match={match ? "true" : "false"}
                aria-current={current ? "page" : undefined}
                onClick={() => onOpenApp(app)}
              >
                {item}
              </button>
            )}
            <button
              type="button"
              className="fav-btn"
              aria-pressed={saved}
              aria-label={saved ? `Remove ${app.name} from favorites` : `Add ${app.name} to favorites`}
              onClick={() => onToggleFavorite(app.slug)}
            >
              <AppIcon name="star" />
            </button>
          </li>
        );
      })}
    </ul>
  );
}
