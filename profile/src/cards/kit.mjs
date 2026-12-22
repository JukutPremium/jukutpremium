import { SLOT as S } from "../render/theme.mjs";
export const SLOT = S;
export const W = { full: 900, half: 450, third: 300, quarter: 225 };
const MON3 = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export const fmtDate = (iso) => (iso ? `${Number(iso.slice(8, 10))} ${MON3[Number(iso.slice(5, 7)) - 1]} ${iso.slice(0, 4)}` : "");
