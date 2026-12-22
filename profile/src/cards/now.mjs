import { text, mono, reveal, fadeIn, label } from "../render/svg.mjs";
import { wrap, truncate } from "../render/fonts.mjs";
import { C, PAD } from "../render/theme.mjs";
import { fmtDate } from "./kit.mjs";

export function tiles({ profile, stats }) {
  const r = stats.latestRepo;
  if (!profile.now && !r) return [];
  return [{ key: "now", slot: "full", href: r?.url || `https://github.com/${profile.handle}`, alt: `Now: ${profile.now || r.name}`, draw: () => draw(profile, r) }];
}

function draw(profile, r) {
  const w = 900, P = PAD;
  const lines = profile.now ? wrap(profile.now, "displaySemi", 34, 780, 3) : [];
  const h = 110 + lines.length * 46 + (r ? 70 : 20);
  let b = fadeIn(label(P, 70, "Now", C.flare), 0.1);
  lines.forEach((ln, i) => { b += reveal(text(P, 126 + i * 46, ln, { f: "displaySemi", size: 34 }), P - 4, 96 + i * 46, 800, 46, 0.3 + i * 0.12); });
  if (r) {
    const y = 126 + Math.max(0, lines.length - 1) * 46 + 52;
    b += fadeIn(mono(P, y, "Latest push", { size: 11, fill: C.dim }) + text(P + 110, y, `${r.name}${r.pushedAt ? `  ·  ${fmtDate(r.pushedAt)}` : ""}`, { f: "semibold", size: 16 }), 0.9);
    if (r.description) b += fadeIn(text(P + 110, y + 24, truncate(r.description, "regular", 14, 640), { size: 14, fill: C.mute }), 1.0);
  }
  return { w, h: r?.description ? h + 24 : h, body: b, title: `Now: ${profile.now || r?.name}` };
}
