/* PyForge — Simplified Chinese Bundle Aggregator (lazy-loaded on switch to 简体中文) */

import { UI_ZH, ZH_ROADMAP, ZH_REFERENCE } from "./ui.js";
import { ZH_CH1 } from "./ch1.js";
import { ZH_CH2 } from "./ch2.js";
import { ZH_CH3 } from "./ch3.js";
import { ZH_CH4 } from "./ch4.js";
import { ZH_CH5 } from "./ch5.js";
import { ZH_CH6 } from "./ch6.js";
import { ZH_CH7 } from "./ch7.js";
import { ZH_CH8 } from "./ch8.js";
import { ZH_S2_CH1 } from "./s2_ch1.js";
import { ZH_S2_CH2 } from "./s2_ch2.js";
import { ZH_S2_CH3 } from "./s2_ch3.js";
import { ZH_S2_CH4 } from "./s2_ch4.js";
import { ZH_S2_CH5 } from "./s2_ch5.js";
import { ZH_S2_CH6 } from "./s2_ch6.js";
import { ZH_S3_SCIENCE } from "./s3_science.js";
import { ZH_S3_DATA } from "./s3_data.js";
import { ZH_S3_GAMES } from "./s3_games.js";
import { ZH_S3_AUTOMATION } from "./s3_automation.js";

export const ZH_LESSONS = {
  ...ZH_CH1,
  ...ZH_CH2,
  ...ZH_CH3,
  ...ZH_CH4,
  ...ZH_CH5,
  ...ZH_CH6,
  ...ZH_CH7,
  ...ZH_CH8,
  ...ZH_S2_CH1,
  ...ZH_S2_CH2,
  ...ZH_S2_CH3,
  ...ZH_S2_CH4,
  ...ZH_S2_CH5,
  ...ZH_S2_CH6,
  ...ZH_S3_SCIENCE,
  ...ZH_S3_DATA,
  ...ZH_S3_GAMES,
  ...ZH_S3_AUTOMATION,
};

export const ZH_BUNDLE = {
  ui: UI_ZH,
  roadmap: ZH_ROADMAP,
  reference: ZH_REFERENCE,
  lessons: ZH_LESSONS,
};
