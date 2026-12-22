import { text, marquee, fadeIn, label } from "../render/svg.mjs";
import { width } from "../render/fonts.mjs";
import { C, PAD } from "../render/theme.mjs";

export function tiles({ profile }) {
  const all = [...(profile.skills?.main || []), ...(profile.skills?.tools || [])];
  return [{ key: "stack", slot: "full", alt: `Stack: ${all.join(", ")}`, draw: () => draw(profile) }];
}

const PAL = [[C.yellow, C.bone], [C.uvL, C.lavInk], ["#FFC9E0", "#6E1D47"], ["#BFE0FF", "#0A3C73"]];

function strip(items, shift) {
  const size = 34, ph = 70;
  return (x0) => {
    let x = x0, m = "";
    items.forEach((it, i) => {
      const [bg, fg] = PAL[(i + shift) % PAL.length];
      const cw = width(it, "display", size) + 52, rot = (i % 2 ? 1.6 : -1.6);
      m += `<g transform="translate(${x.toFixed(1)} 0)"><g style="transform-box:fill-box"><g transform="rotate(${rot} ${(cw / 2).toFixed(1)} ${ph / 2})"><rect width="${cw.toFixed(1)}" height="${ph}" rx="22" fill="${bg}"/>${text(26, 47, it, { f: "display", size, fill: fg })}</g></g></g>`;
      x += cw + 18;
    });
    return { markup: m, w: x - x0 };
  };
}

function draw(profile) {
  const w = 900, h = 330, P = PAD;
  const main = profile.skills?.main?.length ? profile.skills.main : ["HTML", "CSS", "JavaScript"];
  const tools = profile.skills?.tools?.length ? profile.skills.tools : ["Git", "GitHub"];
  let b = fadeIn(label(P, 70, "Stack"), 0.1);
  b += `<g transform="translate(0 124)">${marquee(strip(main, 0), { seconds: 44 })}</g>`;
  b += `<g transform="translate(0 220)">${marquee(strip(tools, 2), { seconds: 36, reverse: true })}</g>`;
  return { w, h, body: b, title: `Stack: ${[...main, ...tools].join(", ")}` };
}
