import { text, mono, fadeIn, hairline, fmt, n2, rollNumber, label } from "../render/svg.mjs";
import { fit } from "../render/fonts.mjs";
import { C, PAD, SERIES } from "../render/theme.mjs";

export function tiles({ stats, profile }) {
  const wk = stats.wakatime;
  if (!wk) return [];
  return [{ key: "time", slot: "full", href: profile.wakatime?.url, alt: `${fmt(wk.hours)} hours of coding tracked on WakaTime`, draw: () => draw(wk) }];
}

function draw(wk) {
  const w = 900, P = PAD, h = 270, bx = 420, bw = w - P - bx;
  let b = fadeIn(label(P, 70, "Time coding"), 0.1);
  b += rollNumber(P, 180, fmt(wk.hours), { size: fit(fmt(wk.hours), "display", 110, 300), delay: 0.3 });
  b += fadeIn(text(P, 216, "hours tracked", { f: "semibold", size: 18 }), 0.7);
  if (wk.dailyAvg) b += fadeIn(mono(P, 240, `${wk.dailyAvg} per day`, { size: 11, fill: C.dim }), 0.8);
  (wk.languages || []).slice(0, 4).forEach((l, i) => {
    const y = 104 + i * 44;
    b += fadeIn(text(bx, y, l.name, { size: 14 }), 0.4 + i * 0.1) + fadeIn(mono(w - P, y, `${l.pct}%`, { anchor: "end", size: 12 }), 0.5 + i * 0.1);
    b += `<rect x="${bx}" y="${y + 9}" width="${bw}" height="3" fill="${C.line}"/><g class="sweep" style="animation-delay:${(0.6 + i * 0.12).toFixed(2)}s"><rect x="${bx}" y="${y + 9}" width="${n2((l.pct / 100) * bw)}" height="3" fill="${SERIES[i]}"/></g>`;
  });
  return { w, h, body: b, title: `${wk.hours} hours coding` };
}
