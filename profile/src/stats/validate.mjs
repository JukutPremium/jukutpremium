const fail = (path, msg) => { throw new Error(`profile.json invalid at ${path}: ${msg}`); };
const str = (v, path) => (typeof v === "string" && v.length ? v : fail(path, "expected non-empty string"));
const arr = (v, path) => (Array.isArray(v) ? v : fail(path, "expected array"));

export function validateProfile(p) {
  str(p.handle, "handle");
  str(p.headline, "headline");
  str(p.role, "role");
  str(p.tagline, "tagline");
  str(p.about, "about");
  str(p.availability, "availability");
  if (arr(p.display, "display").length !== 2) fail("display", "expected exactly two words, e.g. [\"JUKUT\", \"PREMIUM\"]");
  p.display.forEach((d, i) => str(d, `display[${i}]`));
  if (arr(p.cta, "cta").length !== 2) fail("cta", "expected exactly two lines");
  arr(p.focus, "focus");
  arr(p.marquee, "marquee");
  if (p.email != null && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(p.email)) fail("email", "expected an email address or null");
  arr(p.projects || [], "projects").forEach((pr, i) => {
    str(pr.name, `projects[${i}].name`);
    str(pr.description, `projects[${i}].description`);
    if (pr.repo != null && !/^[\w.-]+\/[\w.-]+$/.test(pr.repo)) fail(`projects[${i}].repo`, "expected owner/name or null");
  });
  arr(p.socials || [], "socials").forEach((s, i) => { str(s.label, `socials[${i}].label`); str(s.url, `socials[${i}].url`); });
  return p;
}
