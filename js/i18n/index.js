/* PyForge — Bilingual i18n Engine (English default, lazy-loaded Simplified Chinese overlay) */

export const UI_EN = {
  langButton: "Language",
  langButtonTitle: "Choose language",
  pageTitle: "PyForge — Learn Python",
  reference: "Reference",
  referenceTitle: "Python syntax formula sheet",
  playground: "Playground",
  curriculum: "Curriculum",
  lessons: "Lessons",
  pythonReference: "Python Reference",
  refPlaceholder: "Filter syntax (e.g. slice, dict, format, range)…",
  refNoMatch: (q) => `No syntax entries match "${q}".`,
  clickToCopy: "Click to copy",
  export: "Export",
  import: "Import",
  reset: "Reset",
  clear: "Clear",
  autocompleteOn: "Autocomplete: On",
  autocompleteOff: "Autocomplete: Off",
  autocompleteTitle: "Toggle code autocomplete",
  stop: "Stop",
  step: "Step",
  run: "Run",
  check: "Check",
  tabOutput: "Output",
  tabTests: "Tests",
  tabPlot: "Plot",
  sampleInputPlaceholder: "Optional preset",
  inputPosition: (n, line) => `Input ${n}${line ? ` · Line ${line}` : ""}`,
  searchLessons: "Find a lesson or topic…",
  unfinished: "Unfinished",
  saveReview: "Save for review",
  saved: "Saved",
  noSaved: "Click Save for review in a lesson to keep it here.",
  noLessons: "No matching lessons. Try another topic or filter.",
  correctPrediction: "Correct.",
  wrongPrediction: "Not quite.",
  retryPrediction: "Try again",
  copyManually: "Copy manually",
  saveWarning: "Could not save to this browser. Open Lessons → Export to keep a backup.",
  useLive: "Use live input",
  runExample: "Run example",
  actualResult: "Actual result",
  printedOutput: "Printed output",
  previousDraft: "Previous exercise draft (read only)",
  readLesson: (id) => `Review lesson ${id} →`,
  referenceNotes: {
    read: "Even digits arrive as text. Converting to int drops leading zeros.",
    convert: "int(\"3.5\") fails because the text contains a decimal point.",
    map: "Unpacking two names needs exactly two values. Pass int, not int().",
    divide: "Floor division rounds down, even for negative numbers.",
    format: "The first f enables braces. Inside them, : starts the display rule and .2f fixes two decimal places. Unlike round(x, 2), this gives text with a trailing zero when needed.",
    groupDigits: "After the colon, the comma groups digits in threes and .1f keeps one decimal place. Without the comma, the same value displays as 1234.6.",
    branch: "Only the first matching branch runs. Two independent if statements would print both.",
    membership: "In x == \"y\" or \"yes\", the word \"yes\" alone counts as true.",
    loop: "If the update is outside the loop, the condition stays true.",
    range: "The stop value is excluded. With a positive step, starting at the stop gives no values.",
    give: "Replacing return with print leaves the caller with None.",
    default: "Passing 0 overrides the default too. Only an omitted argument uses it.",
    slice: "A slice stops before its end index. Index 4 is not part of s[1:4].",
    split: "split() merges whitespace. An explicit separator keeps empty fields.",
    join: "The separator goes before .join(). Every element must be a string.",
    grid: "The first index selects a row, not a column.",
    append: "Assigning nums = nums.append(5) replaces the name with None.",
    copy: "A shallow copy still shares its inner lists.",
    lookup: "A fallback is returned, but the key is not inserted.",
    items: "Looping over d alone gives keys, not key-value pairs.",
    set: "Symmetric difference excludes shared values. Subtraction looks in one direction only.",
    exception: "A ValueError handler will not catch division by zero.",
    instance: "The call supplies the name. Python supplies self automatically.",
  },
  useSample: "Use sample",
  waitingForInput: "Waiting for input",
  sampleInputTitle: "Leave blank to type in Output. Paste one line per input or separate values with |. Shift+Enter adds a line. Enter runs the code.",
  emptyConsoleInput:
    "Write your code above. Click <strong>Run</strong> and type here when <code>input()</code> asks. <strong>Use sample</strong> prefills the answers. <strong>Check</strong> runs separate tests.",
  emptyConsoleLesson:
    "Click <strong>Run</strong> to test your code, <strong>Step</strong> to trace line by line, or <strong>Check</strong> to verify your solution.",
  emptyConsolePlayground:
    "Click <strong>Run</strong> to test your code, or <strong>Step</strong> to trace line by line.",
  emptyTests: "Click <strong>Check</strong> to run the tests for this exercise.",
  writeCodeFirst: "Write some Python code in the editor first.",
  writeSolutionFirst: "Write your solution before clicking Check.",
  running: "Running…",
  runningTests: "Running tests…",
  noOutput: "(no output)",
  noOutputYet: "(no output yet)",
  noLocalVarsYet: "No local variables yet.",
  finishedNoOutput: "Finished with no printed output.",
  renderedPlots: (n) => `Rendered ${n} plot${n > 1 ? "s" : ""} — see the <strong>Plot</strong> tab.`,
  typeInputPlaceholder: "Type input and press Enter…",
  send: "Send",
  tryBtn: "Try",
  tryTitle: "Open this example in Playground",
  runSnippetError: "Error running example",
  copy: "Copy",
  copied: "Copied",
  expectedLabel: "Expected:",
  localLabTag: "Local Terminal Lab",
  localLabFallbackTitle: "Hands-on Practice",
  localLabDone: "Completed locally (counted toward progress)",
  localLabMarkDone: "Mark this local lab completed",
  practiceTab: "Practice",
  backBtn: "← Back",
  nextBtn: "Next →",
  practiceNextBtn: "Practice →",
  pagedBtn: "Paged",
  allBtn: "All",
  practicePrefix: "Practice: ",
  miniProgramPrefix: "Mini-Program: ",
  backToMain: "Back to main exercise",
  extraProblem: "Extra problem →",
  extraProblemDone: "Extra problem ✓",
  preloadedFile: (name) => `Preloaded file: ${name}`,
  inputLabel: "Input",
  sampleInputLabel: "Sample input",
  sampleOutputLabel: "Sample output",
  syntaxCardTag: "Syntax",
  syntaxExample: "Syntax example",
  resultLabel: "Result",
  callLabel: "Call",
  returnFormatLabel: "Return format",
  outputFormatLabel: "Output format",
  expectedOutputLabel: "Expected output",
  yourOutputLabel: "Your Output",
  expectedShortLabel: "Expected",
  hintLabel: (n) => `Hint ${n}`,
  solutionLabel: "Solution",
  showHint: "Show hint",
  nextHint: (shown, total) => `Next hint (${shown}/${total})`,
  hideHints: (shown) => (shown === 1 ? "Hide hint" : "Hide hints"),
  showSolution: "Show solution",
  hideSolution: "Hide solution",
  collapseBtn: "Hide",
  passedTitle: "✓ Passed",
  practiceOneMore: "Practice one more on this topic",
  nextPrefix: "Next: ",
  viewCurriculum: "View Curriculum →",
  curriculumArrow: "Curriculum →",
  backToLesson: "Back to Lesson",
  stage1Title: "Stage 1 · Python Basics",
  stage2Title: "Stage 2 · Intermediate Python (optional)",
  miniTag: "Mini",
  nextBadge: "Next",
  chapterPrefix: (n) => `Chapter ${n}`,
  doneProgress: (done, total) => `${done} / ${total} done`,
  miniProgramLabel: (name) => `Mini-Program: ${name}`,
  curriculumSubtitle: "Learn to write and debug small programs on your own. In Chapter 8, you choose the approach without topic hints.",
  progressTotalTitle: (done, total) => `${done} of ${total} lessons completed`,
  progressGroupTitle: (gd, gt, gname, td, tt) => `${gd}/${gt} in ${gname} · ${td}/${tt} total`,
  confirmReplacePlayground: "Replace your saved Playground code with this example?",
  runAgain: "Code changed. Run or step through the new version.",
  confirmResetAll: "Reset all saved code and progress?",
  confirmImport: "Replace your current code, progress and settings with this backup?",
  importInvalidJson: "Could not load this backup. Choose a supported PyForge progress JSON file.",
  interruptedType: "Interrupted",
  interruptedDiagnosis:
    "Execution was stopped. Check for an infinite loop if your program did not finish.",
  interruptedTraceback: "Execution stopped by user.",
  timeLimit: "Time limit",
  stepError: "Step Error",
  checkError: "Check Error",
  notice: "Notice",
  note: "Note",
  syntaxBadge: "Syntax",
  allTestsPassed: "All tests passed",
  someTestsPassed: (p, t) => `${p} of ${t} tests passed`,
  stepThisCase: "Step this case",
  stepThisCaseTitle: "Replay this case with the code in the editor",
  previousCheck: "Previous result · Check again after editing",
  passPill: "PASS",
  failPill: "FAIL",
  emptyVal: "(empty)",
  jumpToLine: (n) => `Jump to line ${n}`,
  lineParen: (n) => `(line ${n})`,
  stepInfo: (cur, total, phase) => `Step ${cur} / ${total} · ${phase}`,
  stepEntry: (line, scope) => `Enter ${scope} · before line ${line}`,
  stepPhaseLine: (line, scope) => `Before line ${line} · ${scope}`,
  stepPhaseDone: (line) => `Done (after line ${line}) · main`,
  stepPhaseReturn: (line, scope) => `Returning · line ${line} · ${scope}`,
  stepPrev: "← Prev",
  stepNext: "Next →",
  stepExit: "Exit",
  variablesTitle: (scope) => `Variables (${scope})`,
  outputSoFar: "Output so far",
  returnsLabel: (v) => `returns ${v}`,
  onlyDefsTip:
    "No function or class was called. Use <strong>Step</strong> beside a Practice example, or add your own call below the definition.",
  traceTruncated: (n) => `Trace paused at ${n} steps to keep the browser fast.`,
  cards24Label: "Interactive 24-Point Table (runs your deal_24())",
  cards24Deal: "Deal 4 Cards",
  cards24Dealing: "Dealing…",
  cards24Reveal: "Reveal Solution",
  cards24WriteFirst: "Write solve_24() and deal_24() in the editor first.",
  cards24Failed: "Could not run deal_24().",
  cards24BadReturn: "deal_24() did not return a (cards, solution) pair.",
  playgroundDefaultComment: "# Playground — experiment freely with Python\n",
  themeTitle: "Switch light / dark theme",
  lessonsMenuTitle: "Lessons",
  stagePrefix: (s) => `Stage ${s}`,
};

let zhBundlePromise = null;
let zhBundleCache = null;

export async function loadZhBundle() {
  if (zhBundleCache) return zhBundleCache;
  if (!zhBundlePromise) {
    zhBundlePromise = import("./zh/index.js").then((mod) => {
      zhBundleCache = mod.ZH_BUNDLE;
      return zhBundleCache;
    });
  }
  return zhBundlePromise;
}

export function getCachedZhBundle() {
  return zhBundleCache;
}

export function getUi(lang, zhBundle = zhBundleCache) {
  if (lang === "zh" && zhBundle && zhBundle.ui) {
    return { ...UI_EN, ...zhBundle.ui };
  }
  return UI_EN;
}

export function translateRuntimeStatus(label, lang) {
  if (lang !== "zh") return label;
  const exact = {
    "Loading Python…": "正在加载 Python…",
    "Python 3.12 ready": "Python 3.12 就绪",
    "Failed to load Python": "Python 加载失败",
    "Running…": "运行中…",
    "Checking…": "检查中…",
    "Tracing…": "单步追踪中…",
  };
  if (exact[label]) return exact[label];
  if (label && label.startsWith("Loading ")) {
    return label.replace(/^Loading /, "正在加载 ");
  }
  return label;
}

function mergeTask(task, zhTask) {
  if (!task || !zhTask) return task;
  const out = {
    ...task,
    title: zhTask.title ?? task.title,
    prompt: zhTask.prompt ?? task.prompt,
    specs: zhTask.specs ?? task.specs,
    syntaxNote: zhTask.syntaxNote ?? task.syntaxNote,
    reflection: zhTask.reflection ?? task.reflection,
    hints: zhTask.hints ?? task.hints,
  };
  if (task.solution && zhTask.explain) {
    out.solution = { ...task.solution, explain: zhTask.explain };
  }
  if (Array.isArray(task.tests) && Array.isArray(zhTask.testLabels)) {
    out.tests = task.tests.map((t, i) =>
      zhTask.testLabels[i] ? { ...t, label: zhTask.testLabels[i] } : t
    );
  }
  return out;
}

export function localizeLesson(lesson, lang, zhBundle = zhBundleCache) {
  if (lang !== "zh" || !zhBundle || !zhBundle.lessons) return lesson;
  const zh = zhBundle.lessons[lesson.id];
  if (!zh) return lesson;

  const zhBody = zh.body || {};
  const body = (lesson.body || []).map((block, idx) => {
    const patch = zhBody[idx];
    if (patch === undefined || patch === null) return block;
    if (block.type === "p" && typeof patch === "string") {
      return { ...block, html: patch };
    }
    if (block.type === "syntax" && typeof patch === "object") {
      return {
        ...block,
        title: patch.title ?? block.title,
        items: patch.items ?? block.items,
      };
    }
    if (block.type === "table" && typeof patch === "object") {
      return {
        ...block,
        headers: patch.headers ?? block.headers,
        rows: patch.rows ?? block.rows,
      };
    }
    if (block.type === "predict" && typeof patch === "object") {
      return {
        ...block,
        question: patch.question ?? block.question,
        options: patch.options ?? block.options,
        explanation: patch.explanation ?? block.explanation,
      };
    }
    if (block.type === "lab" && typeof patch === "object") {
      const steps = (block.steps || []).map((step, si) => {
        const sp = patch.steps && patch.steps[si];
        if (!sp) return step;
        return {
          ...step,
          text: sp.text ?? step.text,
          expect: sp.expect ?? step.expect,
        };
      });
      return {
        ...block,
        title: patch.title ?? block.title,
        intro: patch.intro ?? block.intro,
        steps,
      };
    }
    return block;
  });

  const localized = {
    ...lesson,
    title: zh.title ?? lesson.title,
    pin: zh.pin ?? lesson.pin,
    body,
    task: mergeTask(lesson.task, zh.task),
    variant: lesson.variant ? mergeTask(lesson.variant, zh.variant) : lesson.variant,
  };
  return localized;
}

export function localizeRoadmap(roadmap, lang, zhBundle = zhBundleCache) {
  if (lang !== "zh" || !zhBundle || !zhBundle.roadmap) return roadmap;
  const zm = zhBundle.roadmap;
  const patchList = (list) =>
    list.map((ch) => (zm[ch.id] ? { ...ch, ...zm[ch.id] } : ch));
  return {
    stage1: patchList(roadmap.stage1),
    stage2: patchList(roadmap.stage2),
  };
}

export function localizeReference(sections, lang, zhBundle = zhBundleCache) {
  if (lang !== "zh" || !zhBundle || !zhBundle.reference) return sections;
  const zr = zhBundle.reference;
  return sections.map((sec) => {
    const zsec = zr[sec.id];
    if (!zsec) return sec;
    return {
      ...sec,
      shortTitle: zsec.shortTitle ?? sec.shortTitle,
      title: zsec.title ?? sec.title,
      items: sec.items.map((it, idx) =>
        zsec.descs && zsec.descs[idx] ? { ...it, desc: zsec.descs[idx] } : it
      ),
    };
  });
}
