# AI TEK Hub

A public shelf for AI TEK SOLUTIONS apps. Pick a tool from the sidebar or the All tools grid, open it in the page, or launch the full app in a new tab.

## Run locally

```bash
npm install
npm run dev
```

The dev server listens on [http://127.0.0.1:4731](http://127.0.0.1:4731).

```bash
npm run check
npm run build
npm run preview
```

`npm run build` typechecks, runs the core checks, and writes `dist/`.

## Deploy on Cloudflare Pages

- Build command: `npm run build`
- Output directory: `dist`

`public/_headers` is copied into the build. Unknown paths serve `404.html`. There is no single-page fallback, so a missing file stays a 404. Tool views use the URL hash (`#/app/office`), which does not need a server route.

When the public hostname is known, point `og:image` and `twitter:image` at the absolute `https://…/og.png` URL.

## Add a tool

Append one object in [`src/data/apps.ts`](src/data/apps.ts):

```ts
{
  name: "Example",
  slug: "example",
  url: "https://example.pages.dev",
  description: "One line about the tool.",
  category: "Developer",
  icon: "toolbox",
  status: "live",
}
```

Categories are `Productivity`, `Learning`, `Careers`, `Developer`, `Other`, and `Resources`. `status: "coming-soon"` keeps the tool on the shelf and hides launch actions. `icon` is a key from `src/ui/icons.tsx`; an unknown key uses a generic mark.

`kind: "resource"` marks an external developer resource. Those entries stay in the same catalog so search and grouping still find them, and they open with `target="_blank"` and `rel="noopener noreferrer"` instead of the embedded iframe. Resource `shelf` values are `Developer & API Lists`, `Open-Source Alternatives`, and `Free Learning`.

Embedded frames are allowed for `https://*.pages.dev` and `https://*.aiteksolutions.net` by the Content-Security-Policy in `public/_headers`. Add any other origin to `frame-src` before embedding it. External resources are not framed, so GitHub and similar hosts do not need a `frame-src` entry.

## Shared core

`src/core` has no React or DOM calls. Search, grouping, hash routing, and settings parse/serialize live there so a Manifest V3 extension can import the same module. Pass any `KeyValueStore` into `loadSettings` and `saveSettings`. The page stores settings under `aitek-hub-settings` in `localStorage` through `public/boot.js` (first paint) and the settings panel (later changes).

## Layout

- `src/data/apps.ts` — the catalog of AI TEK apps and curated resources
- `src/core` — registry, search, settings, routes
- `src/ui` — sidebar, grid, search, settings, embed view
- `public/` — favicon, social image, 404 page, early theme script, Pages headers
