import { text, star, marquee } from "../render/svg.mjs";
import { width } from "../render/fonts.mjs";
import { C } from "../render/theme.mjs";

export function tiles({ profile }) {
  return [{ key: "marquee", slot: "full", alt: (profile.marquee || []).join(", "), draw: () => draw(profile) }];
}

function draw(profile) {
  const w = 900, h = 96, size = 40;
  const items = profile.marquee?.length ? profile.marquee : [profile.role];
  const cols = [C.uv, C.flare, C.blue, C.bone];
  const build = (x0) => {
    let x = x0, m = "", i = 0;
    for (const it of items) {
      m += text(x, 62, it, { f: "display", size });
      x += width(it, "display", size) + 30;
      m += star(x, 48, 13, cols[i++ % cols.length]);
      x += 30;
    }
    return { markup: m, w: x - x0 };
  };
  return { w, h, body: marquee(build, { seconds: 30 }), bg: C.raised, title: items.join(", ") };
}
