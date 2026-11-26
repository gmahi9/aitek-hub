import { useEffect, useRef } from "react";
import { matchesQuery, type CategoryGroup, type HubApp } from "../core";
import { AppIcon, CloseGlyph, Mark } from "./icons";

type SidebarProps = {
  groups: CategoryGroup[];
  query: string;
  activeSlug?: string;
  mobileOpen: boolean;
  onClose: () => void;
  onOpenApp: (app: HubApp) => void;
  onHome: () => void;
};

export function Sidebar({
  groups,
  query,
  activeSlug,
  mobileOpen,
  onClose,
  onOpenApp,
  onHome,
}: SidebarProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);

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
            onHome();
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
      <div className="side-scroll">
        {groups.map((group) => (
          <section key={group.category} className="nav-group" aria-label={group.category}>
            <p className="nav-label">{group.category}</p>
            <ul>
              {group.apps.map((app) => {
                const match = matchesQuery(app, query);
                const current = app.slug === activeSlug;
                return (
                  <li key={app.slug} className="rise">
                    <button
                      type="button"
                      className="nav-item"
                      data-match={match ? "true" : "false"}
                      aria-current={current ? "page" : undefined}
                      onClick={() => onOpenApp(app)}
                    >
                      <span className="icon-tile" data-status={app.status}>
                        <AppIcon name={app.icon} />
                      </span>
                      <span className="nav-copy">
                        <span className="nav-name-row">
                          <span className="nav-name">{app.name}</span>
                          {app.status === "coming-soon" ? (
                            <span className="pill">Soon</span>
                          ) : null}
                        </span>
                        <span className="nav-desc">{app.description}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
      <footer className="side-foot">
        <a href="https://aiteksolutions.net" target="_blank" rel="noopener noreferrer">
          AI TEK SOLUTIONS
        </a>
        <p>Each app opens on its own subdomain.</p>
      </footer>
    </nav>
  );
}
