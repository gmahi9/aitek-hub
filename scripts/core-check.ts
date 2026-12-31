import { apps } from "../src/data/apps";
import {
  CATEGORY_ORDER,
  appHost,
  defaultSettings,
  filterApps,
  getAppBySlug,
  groupByCategory,
  groupResourcesByShelf,
  hashForApp,
  isEmbeddable,
  isOpenable,
  isResource,
  loadSettings,
  parseHash,
  parseSettings,
  rankApps,
  resolveMotion,
  resolveTheme,
  saveSettings,
  opensInNewTab,
  RESOURCE_SHELF_ORDER,
  appsForSlugs,
  loadLibrary,
  parseLibrary,
  recordRecent,
  saveLibrary,
  toggleFavorite,
  type KeyValueStore,
} from "../src/core";

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

const hubApps = apps.filter((app) => !isResource(app));
const resources = apps.filter((app) => isResource(app));
assert(hubApps.length === 15, "expected 15 tools");
assert(resources.length === 27, "expected 27 resources");
assert(apps.length === 42, "expected 15 tools and 27 resources");
const slugs = apps.map((app) => app.slug);
assert(new Set(slugs).size === slugs.length, "slugs must be unique");

const groups = groupByCategory(apps);
assert(
  groups.map((group) => group.category).join(",") === CATEGORY_ORDER.join(","),
  "category order",
);
assert(groups.map((group) => group.apps.length).join(",") === "5,2,3,3,2,27", "group sizes");
const shelves = groupResourcesByShelf(resources);
assert(
  shelves.map((group) => group.shelf).join(",") === RESOURCE_SHELF_ORDER.join(","),
  "resource shelf order",
);
assert(shelves.map((group) => group.apps.length).join(",") === "10,9,8", "resource shelf sizes");
assert(
  resources.every((resource) => Boolean(resource.shelf)),
  "every resource has a shelf",
);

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
assert(
  clean?.status === "live" && clean.url === "https://aitek-clean-paste.pages.dev",
  "Clean Paste is live",
);
assert(clean ? isOpenable(clean) : false, "Clean Paste launches");
assert(clean ? isEmbeddable(clean) : false, "Clean Paste embeds");
assert(clean ? !opensInNewTab(clean) : false, "Clean Paste stays in the hub");
assert(
  hubApps.every((app) => app.status === "live"),
  "every hub tool is live",
);

const uuidKeys = getAppBySlug(apps, "uuid-key-generator");
assert(
  uuidKeys?.status === "live" && uuidKeys.url === "https://aitek-uuid-keys.pages.dev",
  "UUID & Key Generator is live",
);
assert(uuidKeys?.category === "Developer", "UUID & Key Generator is a Developer tool");
assert(uuidKeys ? isOpenable(uuidKeys) : false, "UUID & Key Generator launches");
assert(uuidKeys ? isEmbeddable(uuidKeys) : false, "UUID & Key Generator embeds");
assert(uuidKeys ? !opensInNewTab(uuidKeys) : false, "UUID & Key Generator stays in the hub");

const tabTools = [
  ["contract-builder", "https://aitek-contracts.pages.dev", "Productivity"],
  ["rate-planner", "https://aitek-rate-planner.pages.dev", "Productivity"],
  ["pdf-toolkit", "https://aitek-pdf-toolkit.pages.dev", "Productivity"],
  ["visa-predictor", "https://aitek-visa-predictor.pages.dev", "Other"],
  ["reading-buddy", "https://aitek-reading-buddy.pages.dev", "Learning"],
] as const;
for (const [slug, url, category] of tabTools) {
  const tool = getAppBySlug(apps, slug);
  assert(tool?.status === "live" && tool.url === url, `${slug} is live`);
  assert(tool?.category === category, `${slug} category`);
  assert(tool ? isOpenable(tool) : false, `${slug} launches`);
  assert(tool ? opensInNewTab(tool) : false, `${slug} opens in a new tab`);
  assert(tool ? !isEmbeddable(tool) : false, `${slug} is not embedded`);
}
assert(isOpenable(apps[0]), "Office launches");
assert(isEmbeddable(apps[0]), "Office embeds");
assert(!opensInNewTab(apps[0]), "Office stays in the hub");
assert(appHost("https://office.aiteksolutions.net") === "office.aiteksolutions.net", "host");
assert(appHost("") === "", "empty host");

const requiredResources = [
  ["developer-roadmap", "https://roadmap.sh"],
  ["public-apis", "https://github.com/public-apis/public-apis"],
  ["api-mega-list", "https://github.com/cporter202/API-mega-list"],
  ["free-for-dev", "https://free-for.dev/"],
  ["awesome-lists", "https://github.com/sindresorhus/awesome"],
  ["awesome-selfhosted", "https://github.com/awesome-selfhosted/awesome-selfhosted"],
  ["build-your-own-x", "https://github.com/codecrafters-io/build-your-own-x"],
  ["system-design-primer", "https://github.com/donnemartin/system-design-primer"],
  ["devdocs", "https://devdocs.io"],
  ["mdn-web-docs", "https://developer.mozilla.org"],
  ["open-higgsfield", "https://github.com/wide-trace/open-higgsfield"],
  ["voice-studio", "https://github.com/debpalash/VoiceStudio"],
  ["openseo", "https://github.com/TahaHachana/OpenSEO"],
  ["appflowy", "https://github.com/AppFlowy-IO/AppFlowy"],
  ["openwhisper", "https://github.com/Knuckles92/OpenWhisper"],
  ["openproject", "https://github.com/opf/openproject"],
  ["cal-com", "https://github.com/calcom/cal.com"],
  ["chatwoot", "https://github.com/chatwoot/chatwoot"],
  ["cap", "https://github.com/CapSoftware/Cap"],
  ["codextron", "https://codextron.dev"],
  ["cs50-python", "https://cs50.harvard.edu/python/"],
  ["the-odin-project", "https://www.theodinproject.com/"],
  ["freecodecamp", "https://www.freecodecamp.org/"],
  ["exercism", "https://exercism.org/"],
  ["javascript-info", "https://javascript.info/"],
  ["frontend-mentor", "https://www.frontendmentor.io/"],
  ["python-tutor", "https://pythontutor.com/"],
] as const;

for (const [slug, url] of requiredResources) {
  const resource = getAppBySlug(apps, slug);
  assert(resource?.category === "Resources", `${slug} is a resource category`);
  assert(resource?.url === url, `${slug} url`);
  assert(resource ? isResource(resource) : false, `${slug} kind`);
  assert(resource ? isOpenable(resource) : false, `${slug} launches`);
  assert(resource ? opensInNewTab(resource) : false, `${slug} opens in a new tab`);
  assert(resource ? !isEmbeddable(resource) : false, `${slug} is not embedded`);
}

assert(
  resources.every((resource) => resource.category === "Resources" && opensInNewTab(resource) && !isEmbeddable(resource)),
  "resources open externally",
);
assert(
  hubApps.filter((app) => app.launch !== "tab").every((app) => !opensInNewTab(app)),
  "hub apps keep iframe launch",
);
assert(
  hubApps.filter((app) => app.status === "live" && app.launch !== "tab").every((app) => isEmbeddable(app)),
  "live hub apps stay embeddable",
);

assert(rankApps(apps, "resume")[0]?.slug === "resume-match", "resume rank");
assert(rankApps(apps, "career")[0]?.slug === "career-finder", "career rank");
assert(filterApps(apps, "elementary").length === 1, "elementary filter");
assert(filterApps(apps, "paste")[0]?.slug === "clean-paste", "paste filter");
assert(filterApps(apps, "uuid")[0]?.slug === "uuid-key-generator", "uuid filter");
assert(rankApps(apps, "uuid")[0]?.slug === "uuid-key-generator", "uuid rank");
assert(filterApps(apps, "no-such-tool").length === 0, "empty filter");
assert(filterApps(apps, "   ").length === apps.length, "blank query");
assert(
  filterApps(apps, "careers").every((app) => app.category === "Careers"),
  "category search",
);
assert(filterApps(apps, "resources").length === 27, "resources category search");
assert(rankApps(apps, "roadmap")[0]?.slug === "developer-roadmap", "roadmap rank");
assert(rankApps(apps, "mdn")[0]?.slug === "mdn-web-docs", "mdn rank");
assert(filterApps(apps, "mega")[0]?.slug === "api-mega-list", "api mega list filter");
assert(filterApps(apps, "selfhosted")[0]?.slug === "awesome-selfhosted", "selfhosted filter");
assert(rankApps(apps, "appflowy")[0]?.slug === "appflowy", "appflowy rank");
assert(rankApps(apps, "chatwoot")[0]?.slug === "chatwoot", "chatwoot rank");
assert(rankApps(apps, "codextron")[0]?.slug === "codextron", "codextron rank");
assert(rankApps(apps, "cs50")[0]?.slug === "cs50-python", "cs50 rank");
assert(rankApps(apps, "odin")[0]?.slug === "the-odin-project", "odin rank");
assert(rankApps(apps, "exercism")[0]?.slug === "exercism", "exercism rank");
assert(filterApps(apps, "alternatives").length === 9, "alternatives shelf search");
assert(
  filterApps(apps, "alternatives").every((app) => app.shelf === "Open-Source Alternatives"),
  "alternatives stay on that shelf",
);
assert(filterApps(apps, "free learning").length === 8, "free learning shelf search");
assert(filterApps(apps, "resource").length === 27, "resource kind search count");
assert(
  filterApps(apps, "resource").every((app) => isResource(app)),
  "resource kind search",
);
assert(parseHash("#/app/developer-roadmap").name === "app", "resource route");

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

assert(parseLibrary(null).favorites.length === 0, "empty library");
assert(parseLibrary("{").recent.length === 0, "bad library json");
assert(parseLibrary(JSON.stringify({ favorites: ["office", "office", 3], recent: ["clean-paste"] })).favorites.join(",") === "office", "unique favorites");
let library = toggleFavorite({ favorites: [], recent: [] }, "office");
assert(library.favorites[0] === "office", "pin favorite");
library = toggleFavorite(library, "office");
assert(library.favorites.length === 0, "unpin favorite");
library = recordRecent({ favorites: [], recent: ["office"] }, "clean-paste");
assert(library.recent.join(",") === "clean-paste,office", "recent moves to front");
for (let index = 0; index < 10; index += 1) {
  library = recordRecent(library, `tool-${index}`);
}
assert(library.recent.length === 8, "recent stays capped");
assert(appsForSlugs(apps, ["missing", "office", "uuid-key-generator"]).map((app) => app.slug).join(",") === "office,uuid-key-generator", "library skips unknown slugs");
saveLibrary(store, { favorites: ["office"], recent: ["clean-paste"] }, "library");
const loadedLibrary = loadLibrary(store, "library");
assert(loadedLibrary.favorites[0] === "office" && loadedLibrary.recent[0] === "clean-paste", "library roundtrip");
