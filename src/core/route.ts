import type { HubRoute } from "./types";

export function parseHash(hash: string): HubRoute {
  const path = hash.replace(/^#/, "").replace(/\/+$/, "") || "/";
  const match = /^\/app\/([a-z0-9-]+)$/.exec(path);
  if (match) return { name: "app", slug: match[1] };
  return { name: "home" };
}

export function hashForApp(slug: string): string {
  return `#/app/${slug}`;
}

export function hashForHome(): string {
  return "#/";
}
