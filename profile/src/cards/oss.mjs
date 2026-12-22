import { text, mono, fadeIn, hairline, fmt, n2, rollNumber, label } from "../render/svg.mjs";
import { truncate, fit } from "../render/fonts.mjs";
import { C, PAD } from "../render/theme.mjs";

export function tiles({ stats, profile }) {
  const o = stats.oss;
  if (!o || !o.opened) return [];
  return [{ key: "oss", slot: "full", href: `https://github.com/pulls?q=is%3Apr+author%3A${stats.login}+-user%3A${stats.login}+is%3Apublic`, alt: `${o.merged} of ${o.opened} pull requests merged in ${o.repoCount} public repositories`, draw: () => draw(o, profile) }];
}

function draw(o, profile) {
  const w = 900, P = PAD, top = (o.top || []).filter((r) => !(profile.oss?.exclude || []).includes(r.name)).slice(0, 4);
  const h = Math.max(260, 120 + top.length * 44 + 40);
  let b = fadeIn(label(P, 70, "Open source"), 0.1);
  const size = fit(fmt(o.merged), "display", 110, 300);
  b += rollNumber(P, 180, fmt(o.merged), { size, delay: 0.3 });
  b += fadeIn(text(P, 216, "pull requests merged", { f: "semibold", size: 18 }), 0.7);
  b += fadeIn(mono(P, 240, `${fmt(o.opened)} opened in ${o.repoCount} public repos`, { size: 11, fill: C.dim }), 0.8);
  const max = Math.max(1, ...top.map((r) => r.prs)), bx = 420, bwMax = w - P - bx;
  top.forEach((r, i) => {
    const y = 104 + i * 44;
    b += fadeIn(text(bx, y, truncate(r.name, "regular", 14, bwMax - 40), { size: 14, fill: C.bone }), 0.4 + i * 0.1);
    b += fadeIn(mono(w - P, y, String(r.prs), { anchor: "end", size: 12 }), 0.5 + i * 0.1);
    b += `<rect x="${bx}" y="${y + 9}" width="${bwMax}" height="3" fill="${C.line}"/><g class="sweep" style="animation-delay:${(0.6 + i * 0.12).toFixed(2)}s"><rect x="${bx}" y="${y + 9}" width="${n2((r.prs / max) * bwMax)}" height="3" fill="${C.uv}"/></g>`;
  });
  return { w, h, body: b, title: `${o.merged} of ${o.opened} pull requests merged in open source` };
}
