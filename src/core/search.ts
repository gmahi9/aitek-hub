import type { HubApp } from "./types";

function words(query: string): string[] {
  return query.trim().toLowerCase().split(/\s+/).filter(Boolean);
}

function fieldScore(app: HubApp, part: string): number {
  const name = app.name.toLowerCase();
  if (name === part) return 100;
  if (name.startsWith(part)) return 70;
  if (name.includes(part)) return 50;
  if (app.slug.toLowerCase().includes(part)) return 40;
  if (app.category.toLowerCase().includes(part)) return 30;
  if (app.shelf?.toLowerCase().includes(part)) return 28;
  if ((app.kind ?? "app").toLowerCase().includes(part)) return 25;
  if (app.description.toLowerCase().includes(part)) return 20;
  if (app.url.toLowerCase().includes(part)) return 10;
  if (app.status.toLowerCase().includes(part)) return 5;
  return 0;
}

export function matchesQuery(app: HubApp, query: string): boolean {
  const parts = words(query);
  if (parts.length === 0) return true;
  return parts.every((part) => fieldScore(app, part) > 0);
}

export function filterApps(list: readonly HubApp[], query: string): HubApp[] {
  return list.filter((app) => matchesQuery(app, query));
}

export function rankApps(list: readonly HubApp[], query: string): HubApp[] {
  const parts = words(query);
  if (parts.length === 0) return [...list];

  const ranked: { app: HubApp; score: number; index: number }[] = [];
  list.forEach((app, index) => {
    let score = 0;
    for (const part of parts) {
      const next = fieldScore(app, part);
      if (next === 0) return;
      score += next;
    }
    ranked.push({ app, score, index });
  });

  ranked.sort((a, b) => b.score - a.score || a.index - b.index);
  return ranked.map((entry) => entry.app);
}
