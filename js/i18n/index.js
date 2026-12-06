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
  sampleInputPlaceholder: "e.g. 80 | 15 | 4",
  sampleInputTitle: "Values sent to input() when you click Run (separate multiple inputs with |)",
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
  openExpTag: "Open Exploration",
  openExpFallbackTitle: "Go Further (No Single Right Answer)",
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
  stage2Title: "Stage 2 · Intermediate Python",
  stage3Title: "Stage 3 · Projects",
  miniTag: "Mini",
  capstoneTag: "Capstone",
  nextBadge: "Next",
  chapterPrefix: (n) => `Chapter ${n}`,
  doneProgress: (done, total) => `${done} / ${total} done`,
  miniProgramLabel: (name) => `Mini-Program: ${name}`,
  curriculumSubtitle:
    "Stage 1 covers basic syntax. Stage 2 builds intermediate Python and engineering habits. Stage 3 applies Python to real projects.",
  curriculumBranchNote:
    "<strong>Recommended path:</strong> Follow Stage 1 → Stage 2 → Stage 3 in order. If you want to start browser-based Track 1 or Track 2 early, you can jump in after Stage 2 Chapter 3. Nothing is locked.",
  progressTotalTitle: (done, total) => `${done} of ${total} lessons completed`,
  progressGroupTitle: (gd, gt, gname, td, tt) => `${gd}/${gt} in ${gname} · ${td}/${tt} total`,
  confirmResetAll: "Reset all saved code and progress?",
  importInvalidJson: "Could not import progress: invalid JSON file.",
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
  stepThisCaseTitle: "Load these inputs and step through your code",
  passPill: "PASS",
  failPill: "FAIL",
  emptyVal: "(empty)",
  jumpToLine: (n) => `Jump to line ${n}`,
  lineParen: (n) => `(line ${n})`,
  stepInfo: (cur, total, phase) => `Step ${cur} / ${total} · ${phase}`,
  stepPhaseLine: (line, scope) => `Line ${line} · ${scope}`,
  stepPhaseDone: (line) => `Done (after line ${line}) · main`,
  stepPhaseReturn: (line, scope) => `Returning · line ${line} · ${scope}`,
  stepPrev: "← Prev",
  stepNext: "Next →",
  stepExit: "Exit",
  variablesTitle: (scope) => `Variables (${scope})`,
  outputSoFar: "Output so far",
  returnsLabel: (v) => `returns ${v}`,
  onlyDefsTip:
    "This file defines functions or classes without calling them yet. Add a temporary test call at the bottom (e.g., <code>print(...)</code>) and click <strong>Step</strong> again to trace inside it.",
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
  if (task.openExploration && zhTask.openExploration) {
    out.openExploration = {
      ...task.openExploration,
      ...zhTask.openExploration,
    };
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
  if (lesson.openExploration && zh.openExploration) {
    localized.openExploration = { ...lesson.openExploration, ...zh.openExploration };
  }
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
    stage3: patchList(roadmap.stage3),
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
