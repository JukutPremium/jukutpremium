// Tile registry, in README order. Each module exports tiles(ctx) -> [{key, slot, href?, alt, group?, draw()}].
import * as hero from "./hero.mjs";
import * as marquee from "./marquee.mjs";
import * as about from "./about.mjs";
import * as stats from "./stats.mjs";
import * as activity from "./activity.mjs";
import * as languages from "./languages.mjs";
import * as work from "./work.mjs";
import * as stack from "./stack.mjs";
import * as footer from "./footer.mjs";
import * as history from "./history.mjs";
import * as oss from "./oss.mjs";
import * as wakatime from "./wakatime.mjs";
import * as nowCard from "./now.mjs";
import * as career from "./career.mjs";
import * as writing from "./writing.mjs";
import { moreTiles } from "./stats.mjs";
const statsMore = { tiles: moreTiles };

export const MODULES = [hero, marquee, about, stats, statsMore, history, activity, languages, wakatime, oss, nowCard, career, writing, work, stack, footer];
export const allTiles = (ctx) => MODULES.flatMap((m) => m.tiles(ctx));
