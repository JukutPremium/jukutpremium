// Design tokens, taken from the jktport site: white canvas, #0E0E0E ink, Parkinsans display, tilted colour chips.
// Names are semantic: `ink` is the page colour, `bone` is the text colour.
export const C = {
  ink: "#FFFFFF",
  raised: "#F6F5F9",
  line: "#E7E6EC",
  bone: "#0E0E0E",
  mute: "#6C6B76",
  dim: "#A4A3AE",
  uv: "#7F5DE8",
  uvL: "#CDBBFF",
  flare: "#D23984",
  yellow: "#FFE36E",
  lavInk: "#2B1A6B",
  blue: "#0175E3",
  gold: "#ECCB34",
};
// Contribution ramp, empty -> peak.
export const HEAT = ["#F0EEF6", "#DDD2FF", "#B7A0FF", "#7F5DE8", "#3E2B8F"];
export const SERIES = [C.uv, C.yellow, C.flare, C.blue, C.uvL, "#0E0E0E"];

export const SLOT = { full: 900, half: 450, third: 300, quarter: 225 };
export const ROW = 900;
export const PAD = 44;
