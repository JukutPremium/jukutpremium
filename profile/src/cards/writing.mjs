import { text, mono, reveal, fadeIn, hairline, label } from "../render/svg.mjs";
import { truncate } from "../render/fonts.mjs";
import { C, PAD } from "../render/theme.mjs";
import { fmtDate } from "./kit.mjs";

export function tiles({ profile, stats }) {
  const posts = (stats.posts || []).slice(0, 4);
  if (!posts.length) return [];
  return [{ key: "writing", slot: "full", href: profile.blog?.url, alt: "Latest writing", draw: () => draw(posts) }];
}

function draw(posts) {
  const w = 900, P = PAD, rh = 66, h = 96 + posts.length * rh + 14;
  let b = fadeIn(label(P, 70, "Latest writing"), 0.1);
  posts.forEach((p, i) => {
    const y = 96 + i * rh;
    b += hairline(P, y, w - P, y, { delay: 0.2 + i * 0.06, o: 0.7 });
    b += reveal(text(P, y + 40, truncate(p.title, "displaySemi", 24, 640), { f: "displaySemi", size: 24 }), P - 4, y + 12, 660, 36, 0.25 + i * 0.08);
    if (p.date) b += fadeIn(mono(w - P, y + 38, fmtDate(p.date.slice(0, 10)), { anchor: "end", size: 12 }), 0.4 + i * 0.08);
  });
  return { w, h, body: b, title: "Latest writing" };
}
