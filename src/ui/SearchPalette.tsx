import { useEffect, useState, type KeyboardEvent } from "react";
import { isOpenable, isResource, type HubApp } from "../core";
import { AppIcon, CloseGlyph, ExternalGlyph, SearchGlyph } from "./icons";
import { useFocusTrap } from "./useFocusTrap";

type SearchPaletteProps = {
  open: boolean;
  query: string;
  results: readonly HubApp[];
  modLabel: string;
  onQuery: (value: string) => void;
  onClose: () => void;
  onOpen: (app: HubApp) => void;
  onOpenExternal: (app: HubApp) => void;
};

export function SearchPalette({
  open,
  query,
  results,
  modLabel,
  onQuery,
  onClose,
  onOpen,
  onOpenExternal,
}: SearchPaletteProps) {
  const trapRef = useFocusTrap(open);
  const [active, setActive] = useState(0);
  const selected = results.length === 0 ? -1 : Math.min(active, results.length - 1);

  useEffect(() => {
    setActive(0);
  }, [query]);

  useEffect(() => {
    if (!open || selected < 0) return;
    document
      .getElementById(`palette-opt-${results[selected].slug}`)
      ?.scrollIntoView({ block: "nearest" });
  }, [open, results, selected]);

  if (!open) return null;

  function onInputKey(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((index) => Math.min(index + 1, Math.max(results.length - 1, 0)));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((index) => Math.max(index - 1, 0));
    } else if (event.key === "Home") {
      event.preventDefault();
      setActive(0);
    } else if (event.key === "End") {
      event.preventDefault();
      setActive(Math.max(results.length - 1, 0));
    } else if (event.key === "Enter" && selected >= 0) {
      event.preventDefault();
      const app = results[selected];
      if (isResource(app) || event.metaKey || event.ctrlKey) onOpenExternal(app);
      else onOpen(app);
    }
  }

  return (
    <div className="scrim" onMouseDown={onClose}>
      <div
        ref={trapRef}
        className="palette"
        role="dialog"
        aria-modal="true"
        aria-label="Search tools and resources"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="palette-search">
          <SearchGlyph />
          <input
            data-autofocus
            role="combobox"
            aria-expanded="true"
            aria-controls="palette-list"
            aria-autocomplete="list"
            aria-activedescendant={
              selected >= 0 ? `palette-opt-${results[selected].slug}` : undefined
            }
            placeholder="Search tools and resources"
            value={query}
            onChange={(event) => onQuery(event.target.value)}
            onKeyDown={onInputKey}
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
          />
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close search">
            <CloseGlyph />
          </button>
        </div>
        <ul className="palette-list" id="palette-list" role="listbox" aria-label="Matching tools and resources">
          {results.length === 0 ? (
            <li className="palette-empty">No tools match “{query.trim()}”.</li>
          ) : (
            results.map((app, index) => {
              const resource = isResource(app);
              const hit = (
                <>
                  <span className="icon-tile" data-status={app.status}>
                    <AppIcon name={app.icon} />
                  </span>
                  <span className="nav-copy">
                    <span className="nav-name-row">
                      <span className="nav-name">{app.name}</span>
                      {app.status === "coming-soon" ? <span className="pill">Soon</span> : null}
                      {resource ? (
                        <span className="ext-mark" aria-hidden="true">
                          <ExternalGlyph />
                        </span>
                      ) : null}
                    </span>
                    <span className="nav-desc">
                      {app.shelf ? `${app.category} · ${app.shelf}` : app.category} · {app.description}
                    </span>
                  </span>
                </>
              );
              return (
                <li key={app.slug} className="palette-row" role="presentation" data-active={index === selected ? "true" : "false"}>
                  {resource && isOpenable(app) ? (
                    <a
                      className="palette-hit"
                      id={`palette-opt-${app.slug}`}
                      role="option"
                      aria-selected={index === selected}
                      href={app.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onMouseEnter={() => setActive(index)}
                      onClick={onClose}
                    >
                      {hit}
                    </a>
                  ) : (
                    <button
                      type="button"
                      className="palette-hit"
                      id={`palette-opt-${app.slug}`}
                      role="option"
                      aria-selected={index === selected}
                      onMouseEnter={() => setActive(index)}
                      onClick={() => onOpen(app)}
                    >
                      {hit}
                    </button>
                  )}
                  {isOpenable(app) ? (
                    <a
                      className="icon-btn"
                      href={app.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${app.name} in a new tab`}
                      onClick={onClose}
                    >
                      <ExternalGlyph />
                    </a>
                  ) : null}
                </li>
              );
            })
          )}
        </ul>
        <p className="palette-hint">
          <kbd>Enter</kbd> open
          <kbd>{modLabel}</kbd>
          <kbd>Enter</kbd> new tab
          <kbd>Esc</kbd> close
        </p>
      </div>
    </div>
  );
}
