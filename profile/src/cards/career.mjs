import { text, mono, reveal, fadeIn, hairline, label } from "../render/svg.mjs";
import { truncate } from "../render/fonts.mjs";
import { C, PAD } from "../render/theme.mjs";

const ym = (s) => (s ? ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][Number(s.slice(5, 7)) - 1] + " " + s.slice(0, 4) : "Now");

export function tiles({ profile }) {
  const out = [];
  const exp = (profile.experience || []).map((e) => ({ a: e.role, b: e.company, c: `${ym(e.start)} – ${ym(e.end)}` }));
  const edu = (profile.education || []).map((e) => ({ a: e.degree, b: e.school, c: e.year || "" }));
  const certs = (profile.certifications || []).slice(0, 8).map((c) => ({ a: c.name, b: c.issuer, c: c.year || "" }));
  const more = (profile.certifications || []).length - certs.length;
  const mk = (key, title, rows, href, extra) => rows.length && out.push({ key, group: "career", slot: "full", href, alt: title, draw: () => draw(title, rows, extra) });
  mk("career-exp", "Experience", exp, profile.linkedin?.experience);
  mk("career-edu", "Education", edu);
  mk("career-cert", "Certifications", certs, profile.linkedin?.certifications, more > 0 ? `+${more} more` : "");
  return out;
}

function draw(title, rows, extra) {
  const w = 900, P = PAD, rh = 68, h = 96 + rows.length * rh + (extra ? 40 : 10);
  let b = fadeIn(label(P, 70, title), 0.1);
  rows.forEach((r, i) => {
    const y = 96 + i * rh;
    b += hairline(P, y, w - P, y, { delay: 0.2 + i * 0.06, o: 0.7 });
    b += fadeIn(mono(P, y + 38, r.c, { size: 12 }), 0.3 + i * 0.07);
    b += reveal(text(250, y + 32, truncate(r.a, "displaySemi", 24, 640), { f: "displaySemi", size: 24 }), 244, y + 6, 650, 34, 0.25 + i * 0.07);
    b += fadeIn(text(250, y + 54, truncate(r.b, "regular", 14, 640), { size: 14, fill: C.mute }), 0.4 + i * 0.07);
  });
  if (extra) b += fadeIn(mono(250, h - 20, extra, { size: 12, fill: C.uvL }), 0.9);
  return { w, h, body: b, title };
}
