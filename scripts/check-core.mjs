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
