/* Lesson Registry — Stage 1 (Ch 1–8), Stage 2 (Ch 1–6), Stage 3 (Tracks 1–4) */

import { CH1_LESSONS } from "./ch1.js";
import { CH2_LESSONS } from "./ch2.js";
import { CH3_LESSONS } from "./ch3.js";
import { CH4_LESSONS } from "./ch4.js";
import { CH5_LESSONS } from "./ch5.js";
import { CH6_LESSONS } from "./ch6.js";
import { CH7_LESSONS } from "./ch7.js";
import { CH8_LESSONS } from "./ch8.js";
import { S2_CH1_LESSONS } from "./s2_ch1.js";
import { S2_CH2_LESSONS } from "./s2_ch2.js";
import { S2_CH3_LESSONS } from "./s2_ch3.js";
import { S2_CH4_LESSONS } from "./s2_ch4.js";
import { S2_CH5_LESSONS } from "./s2_ch5.js";
import { S2_CH6_LESSONS } from "./s2_ch6.js";
import { S3_SCIENCE_LESSONS } from "./s3_science.js";
import { S3_DATA_LESSONS } from "./s3_data.js";
import { S3_GAMES_LESSONS } from "./s3_games.js";
import { S3_AUTOMATION_LESSONS } from "./s3_automation.js";

export const LESSONS = [
  ...CH1_LESSONS,
  ...CH2_LESSONS,
  ...CH3_LESSONS,
  ...CH4_LESSONS,
  ...CH5_LESSONS,
  ...CH6_LESSONS,
  ...CH7_LESSONS,
  ...CH8_LESSONS,
  ...S2_CH1_LESSONS,
  ...S2_CH2_LESSONS,
  ...S2_CH3_LESSONS,
  ...S2_CH4_LESSONS,
  ...S2_CH5_LESSONS,
  ...S2_CH6_LESSONS,
  ...S3_SCIENCE_LESSONS,
  ...S3_DATA_LESSONS,
  ...S3_GAMES_LESSONS,
  ...S3_AUTOMATION_LESSONS,
];

export const LESSON_MAP = new Map(LESSONS.map((l) => [l.id, l]));

export function getLessonsByChapter(chapterId) {
  return LESSONS.filter((l) => l.chapterId === chapterId);
}
