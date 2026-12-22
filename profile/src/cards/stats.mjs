import { text, mono, rollNumber, hairline, fadeIn, fmt } from "../render/svg.mjs";
import { fit } from "../render/fonts.mjs";
import { C, PAD } from "../render/theme.mjs";

export function tiles({ stats }) {
  return [{ key: "stats", slot: "full", href: `https://github.com/${stats.login}`, alt: `${fmt(stats.allTime.contributions)} contributions, ${fmt(stats.repos.public)} public repositories`, draw: () => draw(stats) }];
}

function draw(s) {
  const w = 900, h = 250;
  const cols = [
    { v: s.allTime.contributions, label: "Contributions", note: "all time" },
    { v: s.recent.commits, label: "Commits", note: "last 12 months" },
    { v: s.repos.public, label: "Public repositories", note: "owned by me" },
    { v: s.activity.longestStreak, label: "Day streak", note: "longest this year" },
  ];
  let b = "";
  const size = Math.min(...cols.map((c, i) => fit(fmt(c.v), "display", 82, 225 - (i === 0 ? PAD : 26) - 22)));
  cols.forEach((c, i) => {
    const x = i * 225 + (i === 0 ? PAD : 26);
    if (i) b += hairline(i * 225, 0, i * 225, h, { delay: 0.1 + i * 0.1 });
    b += rollNumber(x, 130, fmt(c.v), { size, delay: 0.25 + i * 0.12 });
    b += fadeIn(text(x, 172, c.label, { f: "semibold", size: 16 }), 0.7 + i * 0.1);
    b += fadeIn(mono(x, 196, c.note, { size: 11, fill: C.dim }), 0.8 + i * 0.1);
  });
  return { w, h, body: b, title: "GitHub numbers" };
}

export function moreTiles({ stats }) {
  return [{ key: "stats-more", slot: "full", href: `https://github.com/${stats.login}`, alt: "More GitHub numbers", draw: () => drawMore(stats) }];
}

function drawMore(s) {
  const w = 900, h = 130;
  const cols = [
    ["Pull requests", s.allTime.prs], ["Issues", s.allTime.issues], ["Reviews", s.allTime.reviews],
    ["Stars earned", s.repos.stars], ["Followers", s.followers], ["Years on GitHub", s.years],
  ];
  const cw = w / cols.length;
  let b = "";
  cols.forEach(([label, v], i) => {
    const x = i * cw + (i === 0 ? PAD : 22);
    if (i) b += hairline(i * cw, 0, i * cw, h, { delay: 0.1 + i * 0.08 });
    b += rollNumber(x, 70, fmt(v), { size: 40, delay: 0.2 + i * 0.1 });
    b += fadeIn(text(x, 102, label, { size: 13, fill: C.mute }), 0.6 + i * 0.08);
  });
  return { w, h, body: b, title: "More GitHub numbers" };
}
