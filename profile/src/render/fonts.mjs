// Font loading, text measurement (opentype.js) and per-card woff2 subsetting (subset-font).
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import opentype from "opentype.js";
import subsetFont from "subset-font";

const FONTS_DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..", "assets", "fonts");

const FILES = {
  regular: "inter-400",
  semibold: "inter-600",
  display: "parkinsans-600",
  displaySemi: "parkinsans-500",
  mono: "inter-500",
};
export const FAMILY = { regular: "JPSans", semibold: "JPSansSemi", display: "JPDisplay", displaySemi: "JPDisplaySemi", mono: "JPMono" };
// letter-spacing in em
export const TRACK = { regular: 0, semibold: -0.01, display: -0.04, displaySemi: -0.035, mono: 0.01 };

const loaded = {};
export async function loadFonts() {
  for (const [key, base] of Object.entries(FILES)) {
    const woff = await readFile(path.join(FONTS_DIR, `${base}.woff`));
    const woff2 = await readFile(path.join(FONTS_DIR, `${base}.woff2`));
    loaded[key] = { font: opentype.parse(woff.buffer.slice(woff.byteOffset, woff.byteOffset + woff.byteLength)), woff2 };
  }
  return loaded;
}

export function width(text, f, size) {
  const t = String(text);
  return loaded[f].font.getAdvanceWidth(t, size) + TRACK[f] * size * Math.max(0, t.length - 1);
}
// x offset of glyph i inside `str` (kerning with the previous glyph included).
export function xAt(str, i, f, size) {
  const s = [...String(str)];
  const adv = (t) => loaded[f].font.getAdvanceWidth(t, size);
  return adv(s.slice(0, i + 1).join("")) - adv(s[i]) + TRACK[f] * size * i;
}
export function capHeight(f, size) {
  const g = loaded[f].font.charToGlyph("H");
  return (g.getBoundingBox().y2 / loaded[f].font.unitsPerEm) * size;
}
export function fit(text, f, maxSize, maxWidth, minSize = 9) {
  let s = maxSize;
  while (s > minSize && width(text, f, s) > maxWidth) s -= 1;
  return s;
}
export function truncate(text, f, size, maxWidth) {
  let t = String(text);
  if (width(t, f, size) <= maxWidth) return t;
  while (t.length > 1 && width(t + "…", f, size) > maxWidth) t = t.slice(0, -1);
  return t + "…";
}

export async function fontFaces(textContent, used = Object.values(FAMILY)) {
  const chars = textContent + "…0123456789";
  const faces = [];
  for (const [key, fam] of Object.entries(FAMILY)) {
    if (!used.includes(fam)) continue;
    const sub = await subsetFont(loaded[key].woff2, chars, { targetFormat: "woff2" });
    faces.push(`@font-face{font-family:${fam};src:url(data:font/woff2;base64,${sub.toString("base64")}) format("woff2");}`);
  }
  return faces.join("\n");
}

// Greedy word wrap into at most `lines` lines; the last line is truncated with an ellipsis.
export function wrap(text, f, size, maxWidth, lines = 2) {
  const words = String(text).replace(/\s+/g, " ").trim().split(" ");
  const out = [];
  let cur = "";
  for (let i = 0; i < words.length; i++) {
    const cand = cur ? `${cur} ${words[i]}` : words[i];
    if (width(cand, f, size) <= maxWidth || !cur) { cur = cand; continue; }
    if (out.length === lines - 1) { cur = words.slice(i - cur.split(" ").length, words.length).join(" "); break; }
    out.push(cur);
    cur = words[i];
  }
  out.push(cur);
  if (out.length > lines) out.length = lines;
  out[out.length - 1] = truncate(out[out.length - 1], f, size, maxWidth);
  return out;
}
