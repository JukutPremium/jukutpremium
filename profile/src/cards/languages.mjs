import { text, mono, fadeIn, hairline, n2, label } from "../render/svg.mjs";
import { width } from "../render/fonts.mjs";
import { C, PAD, SERIES } from "../render/theme.mjs";

export function tiles({ stats }) {
  const top = stats.languages[0];
  return [{ key: "languages", slot: "full", href: `https://github.com/${stats.login}?tab=repositories`, alt: top ? `Top language: ${top.name}` : "Languages", draw: () => draw(stats) }];
}

function draw(s) {
  const w = 900, P = PAD, h = 250, bw = w - P * 2, gap = 3;
  const langs = s.languages;
  let b = "";
    b += fadeIn(label(P, 70, "Languages"), 0.1);
  if (!langs.length) {
    b += fadeIn(text(P, 130, "No language data yet", { f: "display", size: 40, fill: C.dim }), 0.3);
    return { w, h: 190, body: b, title: "Languages" };
  }
  b += fadeIn(text(P, 134, langs[0].name, { f: "display", size: 58 }), 0.3);
  b += fadeIn(text(w - P, 134, `${langs[0].pct}%`, { f: "display", size: 58, anchor: "end", fill: C.uv }), 0.4);
  // segmented bar
  let x = P;
  const total = langs.reduce((a, l) => a + l.pct, 0) || 1;
  langs.forEach((l, i) => {
    const sw = Math.max(4, (l.pct / total) * bw - gap);
    b += `<g class="sweep" style="animation-delay:${(0.5 + i * 0.12).toFixed(2)}s"><g class="wave" style="animation-delay:${(i * 0.5).toFixed(2)}s"><rect x="${n2(x)}" y="156" width="${n2(sw)}" height="26" fill="${SERIES[i % SERIES.length]}"/></g></g>`;
    x += sw + gap;
  });
  // legend
  let lx = P;
  langs.forEach((l, i) => {
    const label = `${l.name} ${l.pct}%`;
    b += fadeIn(`<rect x="${lx}" y="213" width="10" height="10" fill="${SERIES[i % SERIES.length]}"/>` + text(lx + 18, 223, label, { size: 15, fill: C.mute }), 1.0 + i * 0.08);
    lx += 18 + width(label, "regular", 15) + 28;
  });
  return { w, h, body: b, title: `Languages: ${langs.map((l) => `${l.name} ${l.pct}%`).join(", ")}` };
}
