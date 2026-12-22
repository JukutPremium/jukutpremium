import { text, mono, fadeIn, hairline, fmt, n2, label } from "../render/svg.mjs";
import { C, HEAT, PAD } from "../render/theme.mjs";
import { fmtDate } from "./kit.mjs";

export function tiles({ stats }) {
  return [{ key: "activity", slot: "full", href: `https://github.com/${stats.login}`, alt: `${fmt(stats.recent.contributions)} contributions in the last 12 months`, draw: () => draw(stats) }];
}

function draw(s) {
  const w = 900, P = PAD;
  const days = s.recent.days;
  // group into week columns (Sunday first)
  const cols = [];
  for (const d of days) { if (!cols.length || d.weekday === 0) cols.push([]); cols[cols.length - 1].push(d); }
  const n = cols.length, pitch = (w - P * 2) / n, cell = pitch - 3;
  const max = Math.max(1, ...days.map((d) => d.contributionCount));
  const level = (c) => (c === 0 ? 0 : Math.min(4, Math.ceil((c / max) * 4)));
  const top = 150, hh = pitch * 7;
  const h = Math.round(top + hh + 96);
  let b = "";
    b += fadeIn(label(P, 70, "Last 12 months"), 0.1);
  b += fadeIn(text(P, 118, `${fmt(s.recent.contributions)} contributions`, { f: "display", size: 44 }), 0.3);
  cols.forEach((col, ci) => {
    let g = "";
    for (const d of col) {
      const L = level(d.contributionCount);
      g += `<rect x="${n2(P + ci * pitch)}" y="${n2(top + d.weekday * pitch)}" width="${n2(cell)}" height="${n2(cell)}" fill="${HEAT[L]}"/>`;
    }
    b += `<g class="fade" style="animation-delay:${(0.4 + ci * 0.025).toFixed(2)}s"><g class="wave" style="animation-delay:${(ci * 0.1).toFixed(2)}s">${g}</g></g>`;
  });
  const sy = top + hh + 44;
  const big = s.activity.biggestDay;
  const items = [
    ["Active days", String(s.activity.activeDays)],
    ["Best day", big.count ? `${big.count} on ${fmtDate(big.date)}` : "none yet"],
    ["Pattern", s.persona.label],
  ];
  const xs = [P, 250, 560];
  items.forEach(([k, v], i) => {
    b += fadeIn(mono(xs[i], sy, k, { size: 11, fill: C.dim }), 1.2 + i * 0.1);
    b += fadeIn(text(xs[i], sy + 24, v, { f: "semibold", size: 18 }), 1.3 + i * 0.1);
  });
  return { w, h, body: b, title: "Contribution activity" };
}
