// SVG primitives + motion helpers. Deterministic output, fonts inlined, everything honours prefers-reduced-motion.
import { FAMILY, TRACK, fontFaces, width, xAt, capHeight } from "./fonts.mjs";
import { C } from "./theme.mjs";

export const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
export const fmt = (n) => Number(n).toLocaleString("en-US");
export const n2 = (v) => +Number(v).toFixed(2);

let uid = 0;
export const id = (p) => `${p}${++uid}`;
export const resetIds = () => { uid = 0; };

export function text(x, y, str, { f = "regular", size = 14, fill = C.bone, anchor = "start", opacity = 1, cls = "", stroke, sw = 1, extra = "" } = {}) {
  const ls = (TRACK[f] * size).toFixed(2);
  return `<text x="${n2(x)}" y="${n2(y)}" font-family="${FAMILY[f]}" font-size="${size}" letter-spacing="${ls}" fill="${fill}"${
    stroke ? ` stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"` : ""}${
    anchor !== "start" ? ` text-anchor="${anchor}"` : ""}${opacity !== 1 ? ` fill-opacity="${opacity}"` : ""}${cls ? ` class="${cls}"` : ""}${extra}>${esc(str)}</text>`;
}
export const mono = (x, y, str, o = {}) => text(x, y, str, { f: "mono", size: 12, fill: C.mute, ...o });

// ---------- motion building blocks
// Masked rise: content slides up inside a clip band (the classic editorial line reveal).
export function reveal(content, x, top, w, h, delay = 0) {
  const cid = id("rv");
  return `<clipPath id="${cid}"><rect x="${n2(x)}" y="${n2(top)}" width="${n2(w)}" height="${n2(h)}"/></clipPath>` +
    `<g clip-path="url(#${cid})"><g class="up" style="--d:${n2(h)}px;animation-delay:${delay.toFixed(2)}s">${content}</g></g>`;
}

// Big display text revealed glyph by glyph. Returns {markup, w, band:{top,h}, base}.
export function letters(str, x, baseline, { f = "display", size, fill = C.bone, stroke, sw = 1.5, delay = 0, step = 0.055 } = {}) {
  const chars = [...str];
  const cap = capHeight(f, size);
  const top = baseline - cap - size * 0.08, h = cap + size * 0.2;
  const w = width(str, f, size);
  const glyphs = chars.map((ch, i) => {
    if (ch === " ") return "";
    const gx = x + xAt(str, i, f, size);
    return `<g class="up" style="--d:${n2(h)}px;animation-delay:${(delay + i * step).toFixed(2)}s">${text(gx, baseline, ch, { f, size, fill, stroke, sw })}</g>`;
  }).join("");
  const cid = id("lt");
  return { markup: `<clipPath id="${cid}"><rect x="${n2(x - 12)}" y="${n2(top)}" width="${n2(w + 24)}" height="${n2(h)}"/></clipPath><g clip-path="url(#${cid})">${glyphs}</g>`, w, top, h, cap };
}

// Looping light wipe through a word: a band of `fill` colour sweeps across the glyphs (clipped to the glyph shapes).
export function wipeWord(str, x, baseline, size, lt, { f = "display", fill = C.bone, delay = 1.5 } = {}) {
  const cid = id("wp");
  const ls = (TRACK[f] * size).toFixed(2);
  return `<clipPath id="${cid}"><rect x="${n2(x - 12)}" y="${n2(lt.top)}" width="${n2(lt.w + 24)}" height="${n2(lt.h)}"/></clipPath>` +
    `<clipPath id="${cid}t"><text x="${n2(x)}" y="${n2(baseline)}" font-family="${FAMILY[f]}" font-size="${size}" letter-spacing="${ls}">${esc(str)}</text></clipPath>` +
    `<g clip-path="url(#${cid})"><g clip-path="url(#${cid}t)"><g class="fade" style="animation-delay:${delay.toFixed(2)}s"><rect class="wipe" x="${n2(x)}" y="${n2(lt.top)}" width="200" height="${n2(lt.h)}" fill="${fill}"/></g></g></g>`;
}

// Tilted colour chip (the site's signature). `inner` is drawn in chip-local coordinates, origin = chip top-left.
export function chip(x, y, w, h, fill, rot, inner, { delay = 0, r = 22 } = {}) {
  return `<g transform="translate(${n2(x)} ${n2(y)})"><g class="pop" style="animation-delay:${delay.toFixed(2)}s"><g class="wob" style="transform-origin:${n2(w / 2)}px ${n2(h / 2)}px;--r:${rot}deg;animation-delay:${(delay + 0.9).toFixed(2)}s"><rect width="${n2(w)}" height="${n2(h)}" rx="${r}" fill="${fill}"/>${inner}</g></g></g>`;
}
// Section heading: coloured dot + display label.
export const label = (x, y, str, color = C.uv, size = 26) =>
  `<circle cx="${n2(x + 7)}" cy="${n2(y - size * 0.32)}" r="7" fill="${color}"/>` + text(x + 24, y, str, { f: "display", size });

export const fadeIn = (content, delay = 0, kind = "fade") => `<g class="${kind}" style="animation-delay:${delay.toFixed(2)}s">${content}</g>`;

// Hairline that draws itself on (pathLength-normalised dash).
export const hairline = (x1, y1, x2, y2, { delay = 0, stroke = C.line, sw = 1, o = 1 } = {}) =>
  `<path d="M${n2(x1)} ${n2(y1)}L${n2(x2)} ${n2(y2)}" stroke="${stroke}" stroke-width="${sw}" stroke-opacity="${o}" pathLength="1" stroke-dasharray="1" class="draw" style="animation-delay:${delay.toFixed(2)}s" fill="none"/>`;

// Four-point star (drawn, so it never depends on a font glyph).
export function star(cx, cy, r, fill) {
  const k = r * 0.2;
  return `<path d="M${n2(cx)} ${n2(cy - r)}C${n2(cx + k)} ${n2(cy - k)} ${n2(cx + k)} ${n2(cy - k)} ${n2(cx + r)} ${n2(cy)}C${n2(cx + k)} ${n2(cy + k)} ${n2(cx + k)} ${n2(cy + k)} ${n2(cx)} ${n2(cy + r)}C${n2(cx - k)} ${n2(cy + k)} ${n2(cx - k)} ${n2(cy + k)} ${n2(cx - r)} ${n2(cy)}C${n2(cx - k)} ${n2(cy - k)} ${n2(cx - k)} ${n2(cy - k)} ${n2(cx)} ${n2(cy - r)}Z" fill="${fill}"/>`;
}

// Arrow glyph (north-east) drawn as a path.
export const arrowNE = (x, y, s, stroke, sw = 2) =>
  `<path d="M${n2(x)} ${n2(y + s)}L${n2(x + s)} ${n2(y)}M${n2(x + s * 0.2)} ${n2(y)}H${n2(x + s)}V${n2(y + s * 0.8)}" fill="none" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="square"/>`;

// Endless marquee. build(x) draws ONE run starting at x and returns {markup, w}. Runs are repeated until the
// strip is wider than the panel + one period, then the whole strip translates by exactly one run.
export function marquee(build, { panelW = 900, seconds = 24, reverse = false } = {}) {
  const one = build(0);
  const copies = Math.ceil(panelW / one.w) + 1;
  let out = "";
  for (let i = 0; i < copies; i++) out += build(i * one.w).markup;
  return `<g class="mq${reverse ? " rev" : ""}" style="--p:${n2(-one.w)}px;animation-duration:${seconds}s">${out}</g>`;
}

// Odometer digit roll: each digit is a 0-9 strip clipped to one glyph box and rolled to its final value.
export function rollNumber(x, y, str, { f = "display", size, fill = C.bone, delay = 0.2, stagger = 0.08 } = {}) {
  const s = String(str);
  const total = width(s, f, size);
  let cx = x;
  const L = size * 1.15;
  const cid = id("dr");
  const top = y - size * 0.86, hgt = size * 1.06;
  let out = `<clipPath id="${cid}"><rect x="${n2(cx - size * 0.1)}" y="${n2(top)}" width="${n2(total + size * 0.2)}" height="${n2(hgt)}"/></clipPath><g clip-path="url(#${cid})">`;
  let di = 0;
  const ls = TRACK[f] * size;
  for (const ch of s) {
    const cw = width(ch, f, size) + ls;
    if (/\d/.test(ch)) {
      const d = Number(ch);
      let strip = "";
      for (let k = 0; k <= 9; k++) strip += text(cx + cw / 2 - ls / 2, y + (k - d) * L, k, { f, size, fill, anchor: "middle" });
      out += `<g class="roll" style="--from:${n2(d * L + L * 10)}px;animation-delay:${(delay + di * stagger).toFixed(2)}s">${strip}</g>`;
      di++;
    } else out += text(cx, y, ch, { f, size, fill });
    cx += cw;
  }
  return out + "</g>";
}

export function rng(seed) {
  let h = 2166136261;
  for (const c of String(seed)) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h += 0x6d2b79f5;
    let t = h;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function grain(w, h, o = 0.06, seed = 4) {
  const fid = id("gr");
  return `<filter id="${fid}"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="${seed}" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1.1 -.3"/></filter><rect width="${w}" height="${h}" filter="url(#${fid})" opacity="${o}"/>`;
}

const KEYFRAMES = `
.up{animation:up .9s cubic-bezier(.16,1,.3,1) both}
.fade{animation:fade .9s ease-out both}
.rise{animation:rise .8s cubic-bezier(.16,1,.3,1) both}
.draw{animation:draw 1.2s cubic-bezier(.65,0,.15,1) both}
.sweep{transform-box:fill-box;transform-origin:left;animation:sweep 1.1s cubic-bezier(.16,1,.3,1) both}
.roll{animation:roll 1.3s cubic-bezier(.16,1,.3,1) both}
.pop{transform-box:fill-box;transform-origin:center;animation:pop .8s cubic-bezier(.3,1.4,.5,1) both}
.wob{animation:wob 5s ease-in-out infinite}
.grow{transform-box:fill-box;transform-origin:bottom;animation:grow 1.1s cubic-bezier(.16,1,.3,1) both}
.mq{animation:mq linear infinite}
.mq.rev{animation-direction:reverse}
.spin{transform-box:fill-box;transform-origin:center;animation:spin 22s linear infinite}
.spinr{transform-box:fill-box;transform-origin:center;animation:spin 14s linear infinite reverse}
.pulse{transform-box:fill-box;transform-origin:center;animation:pulse 2.4s ease-out infinite}
.wave{animation:wave 5.5s ease-in-out infinite}
.wipe{animation:wipe 7s cubic-bezier(.65,0,.35,1) infinite}
.beam{animation:beam 9s linear infinite}
.scan{animation:scan 9s linear infinite}
.lit{animation:lit 9s linear infinite}
.nudge{animation:nudge 9s linear infinite}
.drop{animation:drop 2.2s cubic-bezier(.65,0,.35,1) infinite}
.blink{animation:blink 1.6s steps(2,jump-none) infinite}
@keyframes up{from{transform:translateY(var(--d))}to{transform:none}}
@keyframes fade{from{opacity:0}to{opacity:1}}
@keyframes rise{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}
@keyframes draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
@keyframes grow{from{transform:scaleY(0)}to{transform:none}}
@keyframes sweep{from{transform:scaleX(0)}to{transform:none}}
@keyframes roll{from{transform:translateY(var(--from))}to{transform:none}}
@keyframes wob{0%,100%{transform:rotate(var(--r))}50%{transform:rotate(calc(var(--r) * -0.6))}}
@keyframes pop{from{opacity:0;transform:scale(.3)}to{opacity:1;transform:none}}
@keyframes mq{from{transform:translateX(0)}to{transform:translateX(var(--p))}}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes pulse{0%{opacity:.7;transform:scale(1)}70%,100%{opacity:0;transform:scale(3)}}
@keyframes wave{0%,100%{opacity:1}50%{opacity:.42}}
@keyframes wipe{0%{transform:translateX(-1000px)}55%,100%{transform:translateX(1000px)}}
@keyframes beam{from{transform:translateX(-300px)}to{transform:translateX(1200px)}}
@keyframes scan{0%{transform:scaleX(0)}3%{transform:scaleX(0)}12%{transform:none;opacity:1}22%{transform:none;opacity:0}100%{transform:scaleX(0);opacity:0}}
@keyframes lit{0%,2%{fill:${C.bone}}4%,14%{fill:${C.uv}}18%,100%{fill:${C.bone}}}
@keyframes nudge{0%,2%{transform:none}6%,14%{transform:translate(6px,-6px)}18%,100%{transform:none}}
@keyframes drop{0%{transform:translateY(-8px);opacity:0}30%{opacity:1}100%{transform:translateY(22px);opacity:0}}
@keyframes blink{50%{opacity:0}}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}`;

// Assemble a panel. Panels are flush rectangles with a hairline frame so stacked images read as one page.
export async function panel(w, h, body, title, { bg = C.ink, decor = "", frame = false } = {}) {
  const fams = [...new Set([...(body + decor).matchAll(/font-family="([^"]+)"/g)].map((m) => m[1]))];
  const textContent = [...(body + decor).matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]).join("")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
  const faces = await fontFaces(textContent + "’", fams);
  const out = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(title)}">
<title>${esc(title)}</title>
<style>${faces}${KEYFRAMES}</style>
<rect width="${w}" height="${h}" fill="${bg}"/>
${decor}
${body}
${frame ? `<rect x=".5" y=".5" width="${w - 1}" height="${h - 1}" fill="none" stroke="${C.line}"/>` : ""}
</svg>`;
  resetIds();
  return out;
}
