/* Lesson Registry — Stage 1: Python Basics (Chapters 1–8), then the Stage 2 lessons built so far */

import { CH1_LESSONS } from "./ch1.js";
import { CH2_LESSONS } from "./ch2.js";
import { CH3_LESSONS } from "./ch3.js";
import { CH4_LESSONS } from "./ch4.js";
import { CH5_LESSONS } from "./ch5.js";
import { CH6_LESSONS } from "./ch6.js";
import { CH7_LESSONS } from "./ch7.js";
import { CH8_LESSONS } from "./ch8.js";
import { S2_LESSONS } from "./stage2.js";

export const LESSONS = [
  ...CH1_LESSONS,
  ...CH2_LESSONS,
  ...CH3_LESSONS,
  ...CH4_LESSONS,
  ...CH5_LESSONS,
  ...CH6_LESSONS,
  ...CH7_LESSONS,
  ...CH8_LESSONS,
  ...S2_LESSONS,
];

export const LESSON_MAP = new Map(LESSONS.map((l) => [l.id, l]));

export function getLessonsByChapter(chapterId) {
  return LESSONS.filter((l) => l.chapterId === chapterId);
}
