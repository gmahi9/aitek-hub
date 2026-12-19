import {
  appHost,
  groupResourcesByShelf,
  isOpenable,
  isResource,
  type CategoryGroup,
  type HubApp,
} from "../core";
import { AppIcon, ExternalGlyph } from "./icons";

type ToolGridProps = {
  groups: CategoryGroup[];
  query: string;
  total: number;
  onOpen: (app: HubApp) => void;
  onClear: () => void;
};

export function ToolGrid({ groups, query, total, onOpen, onClear }: ToolGridProps) {
  const shown = groups.reduce((count, group) => count + group.apps.length, 0);
  const trimmed = query.trim();
  const liveCount = groups.reduce(
    (count, group) => count + group.apps.filter((app) => isOpenable(app)).length,
    0,
  );
  const soonCount = groups.reduce(
    (count, group) => count + group.apps.filter((app) => app.status === "coming-soon").length,
    0,
  );

  return (
    <div className="home">
      <header className="page-head">
        <p className="eyebrow">Library</p>
        <h1>All tools</h1>
        <p className="lede">
          {trimmed
            ? `${shown} of ${total} items match “${trimmed}”.`
            : "Office, learning, careers, builder utilities, and curated developer resources."}
        </p>
      </header>

      <section className="stat-row" aria-label="Library summary">
        <article className="stat stat-accent">
          <p className="stat-kicker">Live</p>
          <p className="stat-value">{liveCount}</p>
          <p className="stat-note">Ready to open</p>
        </article>
        <article className="stat stat-contrast">
          <p className="stat-kicker">Coming soon</p>
          <p className="stat-value">{soonCount}</p>
          <p className="stat-note">On the shelf</p>
        </article>
        <article className="stat stat-plain">
          <p className="stat-kicker">Categories</p>
          <p className="stat-value">{groups.length}</p>
          <p className="stat-note">{trimmed ? "In this search" : "In the library"}</p>
        </article>
      </section>

      {shown === 0 ? (
        <div className="empty">
          <h2>No tools match</h2>
          <p>Nothing on the shelf matches “{trimmed}”.</p>
          <button type="button" className="btn-primary" onClick={onClear}>
            Clear search
          </button>
        </div>
      ) : (
        groups.map((group) => (
          <section key={group.category} className="section" aria-labelledby={`cat-${group.category}`}>
            <div className="section-head">
              <h2 id={`cat-${group.category}`}>{group.category}</h2>
              <span>{group.apps.length}</span>
            </div>
            {group.category === "Resources" ? (
              <ResourceShelves apps={group.apps} onOpen={onOpen} />
            ) : (
              <div className="grid">
                {group.apps.map((app) => (
                  <ToolCard key={app.slug} app={app} onOpen={onOpen} />
                ))}
              </div>
            )}
          </section>
        ))
      )}
    </div>
  );
}

function ResourceShelves({
  apps,
  onOpen,
}: {
  apps: HubApp[];
  onOpen: (app: HubApp) => void;
}) {
  const shelves = groupResourcesByShelf(apps);
  return (
    <>
      <p className="section-note">External sites open in a new tab.</p>
      {shelves.map((shelf) => (
        <div key={shelf.shelf} className="shelf">
          <div className="shelf-head">
            <h3>{shelf.shelf}</h3>
            <span>{shelf.apps.length}</span>
          </div>
          <div className="grid">
            {shelf.apps.map((app) => (
              <ToolCard key={app.slug} app={app} onOpen={onOpen} />
            ))}
          </div>
        </div>
      ))}
    </>
  );
}

function ToolCard({ app, onOpen }: { app: HubApp; onOpen: (app: HubApp) => void }) {
  const host = appHost(app.url);
  const openable = isOpenable(app);
  const resource = isResource(app);
  const body = (
    <>
      <span className="card-kicker">
        <span className="eyebrow">{app.shelf ?? app.category}</span>
        {app.status === "coming-soon" ? <span className="pill">Coming soon</span> : null}
        {resource ? <span className="pill pill-quiet">External</span> : null}
      </span>
      <span className="card-title-row">
        <span className="icon-tile icon-tile-lg" data-status={app.status}>
          <AppIcon name={app.icon} />
        </span>
        <span className="card-title">{app.name}</span>
        {resource ? (
          <span className="ext-mark" aria-hidden="true">
            <ExternalGlyph />
          </span>
        ) : null}
      </span>
      <span className="card-desc">{app.description}</span>
    </>
  );

  return (
    <article className="card rise" data-status={app.status} data-kind={resource ? "resource" : "app"}>
      {resource && openable ? (
        <a
          className="card-hit"
          href={app.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          {body}
        </a>
      ) : (
        <button type="button" className="card-hit" onClick={() => onOpen(app)}>
          {body}
        </button>
      )}
      <footer className="card-foot">
        <span className="host">{host || "Not published yet"}</span>
        {openable ? (
          <a className="text-link" href={app.url} target="_blank" rel="noopener noreferrer">
            {resource ? "Open" : "Open full"}
            <ExternalGlyph />
          </a>
        ) : (
          <span className="text-quiet">Coming soon</span>
        )}
      </footer>
    </article>
  );
}
