import { text, reveal, fadeIn, label } from "../render/svg.mjs";
import { wrap } from "../render/fonts.mjs";
import { C, PAD } from "../render/theme.mjs";

export function tiles({ profile }) {
  return [{ key: "about", slot: "full", alt: profile.about, draw: () => draw(profile) }];
}

function draw(profile) {
  const w = 900, P = PAD, size = 38, lh = 52;
  const lines = wrap(profile.about, "displaySemi", size, w - P * 2, 6);
  const h = 130 + lines.length * lh + 40;
  let b = fadeIn(label(P, 70, "About"), 0.1);
  lines.forEach((ln, i) => {
    b += reveal(text(P, 142 + i * lh, ln, { f: "displaySemi", size, fill: C.bone }), P - 8, 142 + i * lh - size * 0.9, w - P, lh, 0.2 + i * 0.12);
  });
  return { w, h, body: b, title: "About" };
}
