import { text, mono, reveal, fadeIn, hairline, arrowNE, esc, chip } from "../render/svg.mjs";
import { truncate, width, fit } from "../render/fonts.mjs";
import { C, PAD } from "../render/theme.mjs";

export function items({ profile, stats }) {
  const featured = (profile.projects || []).map((p) => ({ name: p.name, desc: p.description, lang: (p.stack || [])[0] || null, href: p.url || (p.repo ? `https://github.com/${p.repo}` : `https://github.com/${profile.handle}`) }));
  const have = new Set(featured.map((f) => f.name.toLowerCase()));
  const auto = (stats.recentRepos || []).filter((r) => !have.has(r.name.toLowerCase())).map((r) => ({ name: r.name, desc: r.description || "No description yet", lang: r.language, href: r.url }));
  return [...featured, ...auto].slice(0, profile.projects_auto?.limit ?? 6);
}

export function tiles(ctx) {
  const rows = items(ctx);
  const out = [{ key: "work-head", slot: "full", href: `https://github.com/${ctx.profile.handle}?tab=repositories`, alt: "Selected work", draw: () => head(rows.length) }];
  rows.forEach((r, i) => out.push({ key: `work-${i + 1}`, group: "work", slot: "full", href: r.href, alt: `${r.name}: ${r.desc}`, draw: () => row(r, i) }));
  if (!rows.length) out.push({ key: "work-empty", group: "work", slot: "full", alt: "Projects coming soon", draw: () => empty() });
  return out;
}

function head(n) {
  const w = 900, h = 170, P = PAD;
  let b = "";
  const hs = fit("Selected work", "display", 92, w - P * 2 - 250, 40);
  b += reveal(text(P - 3, 128, "Selected work", { f: "display", size: hs }), P - 10, 128 - hs * 0.9, w - P * 2 + 10, hs * 1.1, 0.2);
  const ct = n ? `${n} recent repositories` : "Projects coming soon", cw = width(ct, "display", 20) + 36;
  b += chip(w - P - cw, 52, cw, 44, C.yellow, 2, text(18, 29, ct, { f: "display", size: 20 }), { delay: 0.5, r: 16 });
  return { w, h, body: b, title: "Selected work" };
}

function row(r, i) {
  const w = 900, h = 112, P = PAD;
  const delay = i * 1.2;
  let b = "";
  b += hairline(P, 0.5, w - P, 0.5, { delay: 0.05 });
  // moving highlight line, one row after another
  b += `<rect class="scan" style="animation-delay:${delay.toFixed(1)}s;transform-box:fill-box;transform-origin:left" x="${P}" y="${h - 3}" width="${w - P * 2}" height="3" fill="${C.uv}"/>`;
  b += reveal(text(P - 2, 60, truncate(r.name, "displaySemi", 40, 520), { f: "displaySemi", size: 40, fill: C.bone, cls: "lit", extra: ` style="animation-delay:${delay.toFixed(1)}s"` }), P - 8, 22, 600, 54, 0.15 + i * 0.08);
  b += fadeIn(text(P, 90, truncate(r.desc, "regular", 15, 560), { size: 15, fill: C.mute }), 0.4 + i * 0.08);
  if (r.lang) b += fadeIn(text(w - P - 70, 58, r.lang, { f: "semibold", anchor: "end", size: 14, fill: C.mute }), 0.5 + i * 0.08);
  const cx = w - P - 24, cy = 52;
  b += fadeIn(`<circle cx="${cx}" cy="${cy}" r="24" fill="none" stroke="${C.line}" stroke-width="1.5"/><g class="nudge" style="animation-delay:${delay.toFixed(1)}s">${arrowNE(cx - 8, cy - 8, 16, C.bone)}</g>`, 0.5 + i * 0.08);
  return { w, h, body: b, title: `${r.name}: ${r.desc}`, frame: false };
}

function empty() {
  const w = 900, h = 112, P = PAD;
  return { w, h, body: hairline(P, 0.5, w - P, 0.5) + text(P, 66, "Public repositories will appear here automatically.", { size: 18, fill: C.mute }), title: "Projects coming soon", frame: false };
}
