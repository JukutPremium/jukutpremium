// Builds README.md from templates/README.md. `<!-- tiles: X -->` expands to every tile whose group (or key) is X.
// Tiles are concatenated with NO whitespace: GitHub lays images out inline, so a space would break rows that sum to 100%.
import { readFileSync } from "node:fs";
import { SLOT } from "./render/theme.mjs";

const TEMPLATE = new URL("../templates/README.md", import.meta.url);
const BASE = "profile/dist/cards";
const attr = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const pct = (slot) => `${+((SLOT[slot] / SLOT.full) * 100).toFixed(2)}%`;

export function tileHtml(tile) {
  const img = `<img src="${BASE}/${tile.key}.svg" width="${pct(tile.slot)}" alt="${attr(tile.alt)}">`;
  return tile.href ? `<a href="${attr(tile.href)}">${img}</a>` : img;
}

export function renderReadme(ctx, tiles, template = readFileSync(TEMPLATE, "utf8")) {
  const used = new Set();
  let out = template.replace(/<!-- tiles: ([\w-]+) -->/g, (_, name) => {
    const group = tiles.filter((t) => (t.group || t.key) === name);
    group.forEach((t) => used.add(t));
    return group.map(tileHtml).join("");
  });
  const orphan = tiles.filter((t) => !used.has(t));
  if (orphan.length) throw new Error(`tiles not placed by the README template: ${orphan.map((t) => t.key).join(", ")}`);
  return out.replace(/\{\{handle\}\}/g, ctx.profile.handle);
}
