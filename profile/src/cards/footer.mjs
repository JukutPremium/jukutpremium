import { text, mono, fadeIn, star, reveal, chip, arrowNE } from "../render/svg.mjs";
import { fit, width } from "../render/fonts.mjs";
import { C, PAD } from "../render/theme.mjs";

export function tiles({ profile }) {
  const href = profile.email ? `mailto:${profile.email}` : `https://github.com/${profile.handle}`;
  const out = [{ key: "footer", slot: "full", href, alt: profile.cta.join(" "), draw: () => draw(profile) }];
  const soc = socials(profile);
  for (let i = 0; i < soc.length; i += 4) {
    const chunk = soc.slice(i, i + 4);
    const slot = chunk.length === 1 ? "full" : chunk.length === 2 ? "half" : chunk.length === 3 ? "third" : "quarter";
    chunk.forEach((s, j) => out.push({ key: `social-${i + j + 1}`, group: "socials", slot, href: s.url, alt: s.label, draw: () => social(s, slot, i + j) }));
  }
  return out;
}

export function socials(profile) {
  const list = [{ label: "GitHub", url: `https://github.com/${profile.handle}`, handle: `@${profile.handle}` }];
  for (const s of profile.socials || []) if (s.label.toLowerCase() !== "github") list.push({ label: s.label, url: s.url, handle: s.handle || "" });
  if (profile.email) list.push({ label: "Email", url: `mailto:${profile.email}`, handle: profile.email });
  return list;
}

function draw(profile) {
  const w = 900, P = PAD;
  const [a, b2] = profile.cta;
  const pw = 290, ph = 92;
  const S = Math.min(fit(a, "display", 150, w - P * 2 - 8, 60), fit(b2 + ".", "display", 150, w - P * 2 - pw - 36, 60), 124);
  const y1 = 120 + S * 0.7, y2 = y1 + S * 1.12;
  let body = "";
  body += reveal(text(P - 2, y1, a, { f: "display", size: S }), P - 10, y1 - S * 0.86, w - P, S * 1.1, 0.15);
  body += reveal(text(P - 2, y2, b2, { f: "display", size: S }) + text(P - 2 + width(b2, "display", S), y2, ".", { f: "display", size: S, fill: C.flare }), P - 10, y2 - S * 0.86, w - P, S * 1.1, 0.3);
  // CTA pill, right of line 2
  const px = w - P - pw, py = y2 - ph * 0.72;
  const ctaTxt = profile.email ? "Say hello" : "Follow me";
  body += chip(px, py, pw, ph, C.yellow, -3, text(36, 62, ctaTxt, { f: "display", size: 38 }) + arrowNE(pw - 70, 30, 30, C.bone, 3.4), { delay: 0.7, r: 24 });
  body += fadeIn(`<g class="spin">${star(w - P - 24, 76, 24, C.flare)}</g>`, 0.9, "pop");
  const cta = profile.email || `github.com/${profile.handle}`;
  const cy = y2 + 92;
  body += fadeIn(text(P, cy, cta, { f: "semibold", size: 26 }), 1.1);
  const h = cy + 76;
  body += fadeIn(text(P, h - 30, `© ${new Date().getUTCFullYear()} ${profile.handle}`, { size: 13, fill: C.dim }), 1.3);
  body += fadeIn(text(w - P, h - 30, "Refreshed daily by GitHub Actions", { size: 13, fill: C.dim, anchor: "end" }), 1.3);
  return { w, h, body, title: profile.cta.join(" ") };
}

const SOC = [[C.yellow], [C.uvL], ["#FFC9E0"], ["#BFE0FF"]];
function social(s, slot, i) {
  const w = { full: 900, half: 450, third: 300, quarter: 225 }[slot], h = 104, P = slot === "quarter" ? 22 : PAD;
  const small = w < 300;
  let b = fadeIn(text(P, 52, s.label, { f: "displaySemi", size: small ? 26 : 32 }), 0.1 + i * 0.08);
  if (s.handle) b += fadeIn(text(P, 82, s.handle.length > (small ? 20 : 46) ? s.handle.slice(0, small ? 19 : 45) + "…" : s.handle, { size: 14, fill: C.bone, opacity: 0.7 }), 0.2 + i * 0.08);
  const ax = w - P - 18;
  b += fadeIn(`<g class="nudge" style="animation-delay:${(i * 1.5).toFixed(1)}s"><path d="M${ax - 8} ${52 + 8}L${ax + 8} ${52 - 8}M${ax - 4} ${52 - 8}H${ax + 8}V${52 + 4}" fill="none" stroke="${C.bone}" stroke-width="2"/></g>`, 0.3 + i * 0.08);
  return { w, h, body: b, bg: SOC[i % SOC.length][0], title: s.label };
}
