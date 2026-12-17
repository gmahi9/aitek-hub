import { apps } from "../src/data/apps";
import {
  CATEGORY_ORDER,
  appHost,
  defaultSettings,
  filterApps,
  getAppBySlug,
  groupByCategory,
  hashForApp,
  isOpenable,
  loadSettings,
  parseHash,
  parseSettings,
  rankApps,
  resolveMotion,
  resolveTheme,
  saveSettings,
  type KeyValueStore,
} from "../src/core";

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

assert(apps.length === 9, "expected 9 tools");
const slugs = apps.map((app) => app.slug);
assert(new Set(slugs).size === slugs.length, "slugs must be unique");

const groups = groupByCategory(apps);
assert(
  groups.map((group) => group.category).join(",") === CATEGORY_ORDER.join(","),
  "category order",
);
assert(groups.map((group) => group.apps.length).join(",") === "2,1,3,2,1", "group sizes");

const toolbox = getAppBySlug(apps, "dev-toolbox");
assert(
  toolbox?.status === "live" && toolbox.url === "https://aitek-dev-toolbox.pages.dev",
  "Dev Toolbox is live",
);
assert(toolbox ? isOpenable(toolbox) : false, "Dev Toolbox launches");
const evalLab = getAppBySlug(apps, "evallab");
assert(
  evalLab?.status === "live" && evalLab.url === "https://aitek-evallab.pages.dev",
  "EvalLab is live",
);
assert(evalLab ? isOpenable(evalLab) : false, "EvalLab launches");
assert(
  apps.findIndex((app) => app.slug === "evallab") ===
    apps.findIndex((app) => app.slug === "dev-toolbox") + 1,
  "EvalLab follows Dev Toolbox",
);

const clean = getAppBySlug(apps, "clean-paste");
assert(clean?.status === "coming-soon", "Clean Paste is coming soon");
assert(clean ? !isOpenable(clean) : false, "Clean Paste does not launch");
assert(isOpenable(apps[0]), "Office launches");
assert(appHost("https://office.aiteksolutions.net") === "office.aiteksolutions.net", "host");
assert(appHost("") === "", "empty host");

assert(rankApps(apps, "resume")[0]?.slug === "resume-match", "resume rank");
assert(rankApps(apps, "career")[0]?.slug === "career-finder", "career rank");
assert(filterApps(apps, "elementary").length === 1, "elementary filter");
assert(filterApps(apps, "paste")[0]?.slug === "clean-paste", "paste filter");
assert(filterApps(apps, "no-such-tool").length === 0, "empty filter");
assert(filterApps(apps, "   ").length === apps.length, "blank query");
assert(
  filterApps(apps, "careers").every((app) => app.category === "Careers"),
  "category search",
);

assert(parseHash("#/app/office").name === "app", "app route");
assert(parseHash("#/app/office").name === "app" && parseHash("#/app/office").slug === "office", "office slug");
assert(parseHash("").name === "home", "home route");
assert(parseHash("#/missing").name === "home", "unknown route");
assert(hashForApp("dev-toolbox") === "#/app/dev-toolbox", "hash");

assert(parseSettings(null).theme === defaultSettings.theme, "default theme");
assert(parseSettings("{").density === "comfortable", "bad json");
assert(parseSettings(JSON.stringify({ theme: "nope", density: "compact" })).theme === "system", "bad theme");
assert(parseSettings(JSON.stringify({ theme: "dark", motion: "reduce" })).motion === "reduce", "partial settings");
assert(resolveTheme("system", true) === "dark", "system dark");
assert(resolveTheme("light", true) === "light", "forced light");
assert(resolveMotion("system", true) === "reduce", "system reduce");
assert(resolveMotion("allow", true) === "allow", "forced motion");

const memory = new Map<string, string>();
const store: KeyValueStore = {
  getItem: (key) => memory.get(key) ?? null,
  setItem: (key, value) => {
    memory.set(key, value);
  },
};
saveSettings(store, { theme: "dark", density: "compact", motion: "reduce" });
const loaded = loadSettings(store);
assert(loaded.theme === "dark" && loaded.density === "compact" && loaded.motion === "reduce", "roundtrip");
