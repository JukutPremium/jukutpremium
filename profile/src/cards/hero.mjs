import { text, mono, reveal, fadeIn, chip, star, id, n2, arrowNE } from "../render/svg.mjs";
import { width, fit, wrap } from "../render/fonts.mjs";
import { C, PAD } from "../render/theme.mjs";

export function tiles({ profile }) {
  return [{ key: "hero", slot: "full", href: `https://github.com/${profile.handle}`, alt: `${profile.name}: ${profile.headline}`, draw: () => draw(profile) }];
}

// Draw consecutive coloured runs on one baseline; returns markup and the end x.
function runs(parts, x, y, size) {
  let m = "", cx = x;
  for (const p of parts) {
    m += text(cx, y, p.t, { f: "display", size, fill: p.fill || C.bone });
    cx += width(p.t, "display", size);
  }
  return { m, end: cx };
}

function draw(profile) {
  const w = 900, P = PAD;
  const first = profile.name.split(" ")[0];
  const S = Math.min(80, fit("and build the web.", "display", 80, w - P * 2 - 10, 40));
  const line = (parts, y, delay) => {
    const r = runs(parts, P, y, S);
    return { svg: reveal(r.m, P - 8, y - S * 0.86, w - P, S * 1.12, delay), end: r.end };
  };
  let b = "";

  // top bar: wordmark left, availability right
  b += fadeIn(text(P, 58, `${profile.handle.split(/(?=[A-Z])/)[0].toLowerCase()}.`, { f: "display", size: 30 }), 0.1);
  const av = profile.availability, avw = width(av, "semibold", 15);
  b += fadeIn(`<circle cx="${w - P - avw - 20}" cy="52" r="5" fill="${C.flare}"/><circle class="pulse" cx="${w - P - avw - 20}" cy="52" r="5" fill="${C.flare}"/>` +
    text(w - P, 58, av, { f: "semibold", size: 15, anchor: "end" }), 0.3);

  // L1: Hi, I'm [Shaka]
  const y1 = 190, y2 = y1 + S * 1.22, y3 = y2 + S * 1.22;
  const hi = "Hi, I’m ";
  b += reveal(text(P, y1, hi, { f: "display", size: S }), P - 8, y1 - S * 0.86, width(hi, "display", S) + 12, S * 1.12, 0.2);
  const cw1 = width(first, "display", S) + 56, ch1 = S * 1.12;
  b += chip(P + width(hi, "display", S) + 6, y1 - S * 0.82, cw1, ch1, C.yellow, -2.5, text(28, S * 0.82, first, { f: "display", size: S }), { delay: 0.55 });

  // L2: I des!gn  [Figma → Code]
  const l2 = line([{ t: "I des" }, { t: "!", fill: C.uv }, { t: "gn" }], y2, 0.35);
  b += l2.svg;
  const lab = "Figma", lab2 = "Code", cs = 40;
  const cw2 = width(lab, "display", cs) + width(lab2, "display", cs) + 40 + 62, ch2 = 72;
  const cx2 = l2.end + 26;
  let inner = text(30, 49, lab, { f: "display", size: cs, fill: C.lavInk });
  const ax = 30 + width(lab, "display", cs) + 16;
  inner += `<path d="M${n2(ax)} 36H${n2(ax + 30)}M${n2(ax + 20)} 25L${n2(ax + 31)} 36L${n2(ax + 20)} 47" fill="none" stroke="${C.lavInk}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`;
  inner += text(ax + 46, 49, lab2, { f: "display", size: cs, fill: C.lavInk });
  b += chip(cx2, y2 - S * 0.62, cw2, ch2, C.uvL, 2.5, inner, { delay: 0.8 });

  // L3: and build the web.
  b += line([{ t: "and build the web" }, { t: ".", fill: C.flare }], y3, 0.5).svg;

  // decorative sparkle + bobbing dot (right of L1)
  b += fadeIn(`<g class="spin">${star(w - P - 70, 150, 34, C.flare)}</g>`, 1.0, "pop");

  // tagline + focus chips
  const ty = y3 + 56;
  wrap(profile.tagline, "regular", 20, 520, 3).forEach((ln, i) => {
    b += reveal(text(P, ty + i * 30, ln, { size: 20, fill: C.mute }), P, ty - 22 + i * 30, 540, 30, 1.0 + i * 0.1);
  });
  const palette = [[C.yellow, C.bone], [C.uvL, C.lavInk], ["#FFC9E0", "#6E1D47"], ["#BFE0FF", "#0A3C73"]];
  let cx = P;
  const cy = ty + 3 * 30 + 6;
  (profile.focus || []).slice(0, 4).forEach((f, i) => {
    const cw = width(f, "display", 22) + 36;
    b += chip(cx, cy, cw, 46, palette[i][0], i % 2 ? 2 : -2, text(18, 31, f, { f: "display", size: 22, fill: palette[i][1] }), { delay: 1.3 + i * 0.12, r: 16 });
    cx += cw + 14;
  });
  const h = Math.round(cy + 46 + 50);
  return { w, h, body: b, title: `${profile.name}, ${profile.headline}` };
}
