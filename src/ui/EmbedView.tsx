import { useEffect, useState } from "react";
import { appHost, isEmbeddable, isOpenable, isResource, type HubApp } from "../core";
import { BackGlyph, ExternalGlyph } from "./icons";

export function EmbedView({ app, onBack }: { app: HubApp | undefined; onBack: () => void }) {
  const [phase, setPhase] = useState<"loading" | "ready" | "slow">("loading");
  const embeddable = Boolean(app && isEmbeddable(app));

  useEffect(() => {
    setPhase("loading");
    if (!embeddable) return;
    const timer = window.setTimeout(() => {
      setPhase((current) => (current === "loading" ? "slow" : current));
    }, 4500);
    return () => window.clearTimeout(timer);
  }, [app, embeddable]);

  if (!app) {
    return (
      <div className="empty">
        <h1>This tool is not in the library</h1>
        <p>The link may be out of date.</p>
        <button type="button" className="btn-primary" onClick={onBack}>
          All tools
        </button>
      </div>
    );
  }

  const openable = isOpenable(app);
  const resource = isResource(app);
  const host = appHost(app.url);

  return (
    <div className="embed">
      <header className="embed-head">
        <button type="button" className="back-btn" onClick={onBack}>
          <BackGlyph />
          All tools
        </button>
        <p className="eyebrow">
          {app.category}
          {app.status === "coming-soon" ? " · Coming soon" : ""}
          {resource ? " · External" : ""}
        </p>
        <div className="embed-title-row">
          <h1>{app.name}</h1>
          {openable ? (
            <a className="btn-primary" href={app.url} target="_blank" rel="noopener noreferrer">
              {resource ? "Open" : "Open full"}
              <ExternalGlyph />
            </a>
          ) : (
            <span className="pill">Coming soon</span>
          )}
        </div>
        <p className="lede">{app.description}</p>
        {host ? <p className="host-line">{host}</p> : null}
      </header>

      {embeddable ? (
        <div className="frame" data-phase={phase}>
          {phase !== "ready" ? (
            <div className="frame-veil">
              <p>{phase === "slow" ? "Still waiting on this pane." : `Opening ${app.name}…`}</p>
              <div className="veil-bar" />
              <p className="hint">If the pane stays blank, use Open full. Some tools refuse to be embedded.</p>
            </div>
          ) : null}
          <iframe
            title={`${app.name} embedded`}
            src={app.url}
            referrerPolicy="strict-origin-when-cross-origin"
            onLoad={() => setPhase("ready")}
          />
        </div>
      ) : resource && openable ? (
        <div className="soon-panel">
          <h2>Opens in a new tab</h2>
          <p>
            {app.name} is an external developer resource. Use Open to visit {host} in a new tab.
          </p>
          <a className="btn-primary" href={app.url} target="_blank" rel="noopener noreferrer">
            Open {app.name}
            <ExternalGlyph />
          </a>
        </div>
      ) : (
        <div className="soon-panel">
          <h2>On the way</h2>
          <p>
            {app.name} is on the shelf, but it is not ready to open yet. It will appear here when the
            subdomain is live.
          </p>
        </div>
      )}
    </div>
  );
}
