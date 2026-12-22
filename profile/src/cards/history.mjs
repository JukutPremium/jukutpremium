import { text, mono, fadeIn, hairline, fmt, n2, label } from "../render/svg.mjs";
import { C, PAD } from "../render/theme.mjs";

export function tiles({ stats }) {
  const y = stats.yearly;
  if (!y || y.length < 2) return [];
  return [{ key: "history", slot: "full", href: `https://github.com/${stats.login}`, alt: `Contributions per year since ${y[0].year}`, draw: () => draw(y) }];
}

function draw(years) {
  const w = 900, h = 330, P = PAD, base = 262, maxH = 120, gap = 14;
  const max = Math.max(1, ...years.map((y) => y.count));
  const bw = (w - P * 2 - gap * (years.length - 1)) / years.length;
  let b = fadeIn(label(P, 70, "Contributions per year"), 0.1);
  years.forEach((y, i) => {
    const bh = Math.max(3, (y.count / max) * maxH), x = P + i * (bw + gap), last = i === years.length - 1;
    b += `<g class="grow" style="animation-delay:${(0.3 + i * 0.12).toFixed(2)}s"><rect x="${n2(x)}" y="${n2(base - bh)}" width="${n2(bw)}" height="${n2(bh)}" fill="${last ? C.uv : C.line}"/></g>`;
    b += fadeIn(text(x, base - bh - 12, fmt(y.count), { f: "displaySemi", size: 20, fill: last ? C.bone : C.mute }), 0.8 + i * 0.12);
    b += fadeIn(mono(x, base + 24, String(y.year), { size: 12, fill: last ? C.bone : C.dim }), 0.8 + i * 0.12);
  });
  return { w, h, body: b, title: `Contributions per year: ${years.map((y) => `${y.year} ${y.count}`).join(", ")}` };
}
