import { build } from "esbuild";
import { readdirSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

for (const file of readdirSync("src/core")) {
  if (!file.endsWith(".ts")) continue;
  const text = readFileSync(join("src/core", file), "utf8");
  if (
    /\bfrom\s+["']react["']/.test(text) ||
    text.includes("document.") ||
    text.includes("window.") ||
    text.includes("localStorage")
  ) {
    throw new Error(`src/core/${file} is coupled to React or the DOM`);
  }
}

const headers = readFileSync("public/_headers", "utf8");
if (!headers.includes("frame-src https://*.pages.dev https://*.aiteksolutions.net")) {
  throw new Error("CSP frame-src must stay limited to hub app origins");
}

const uiFiles = [
  "src/ui/ToolGrid.tsx",
  "src/ui/Sidebar.tsx",
  "src/ui/SearchPalette.tsx",
  "src/ui/EmbedView.tsx",
];
for (const file of uiFiles) {
  const text = readFileSync(file, "utf8");
  if (!text.includes('target="_blank"') || !text.includes('rel="noopener noreferrer"')) {
    throw new Error(`${file} must open external links in a new tab`);
  }
}

const embedView = readFileSync("src/ui/EmbedView.tsx", "utf8");
if (!embedView.includes("isEmbeddable") || !embedView.includes("<iframe")) {
  throw new Error("EmbedView must iframe only embeddable hub apps");
}

const outfile = join(tmpdir(), `aitek-hub-check-${process.pid}.mjs`);
await build({
  entryPoints: ["scripts/core-check.ts"],
  bundle: true,
  platform: "node",
  format: "esm",
  outfile,
  logLevel: "silent",
});
await import(pathToFileURL(outfile).href);
console.log("core checks passed");
