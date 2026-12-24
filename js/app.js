/* PyForge — Main Application Controller */

import { ROADMAP } from "./roadmap.js";
import { REFERENCE_SECTIONS } from "./reference.js";
import { LESSONS, LESSON_MAP, getLessonsByChapter } from "./lessons/index.js";
import { PyRunner } from "./py-runner.js";
import { PyEditor } from "./editor.js";
import {
  escapeHtml,
  formatInlineBackticks,
  renderSingleBlock,
  renderInputForm,
  renderTranscript,
} from "./renderers.js";
import {
  getUi,
  loadZhBundle,
  translateRuntimeStatus,
  localizeLesson,
  localizeRoadmap,
  localizeReference,
} from "./i18n/index.js";

const STORAGE_KEY = "pyforge_state_v3";
const STATE_VERSION = 5;
const PLAYGROUND_STARTER = "# Playground — experiment freely with Python\n";

function playgroundExample(state) {
  const ref = state.playgroundExample;
  const block = LESSON_MAP.get(ref?.lessonId)?.body?.[ref?.idx];
  return block?.type === "code" ? block : null;
}

// Ordered, one-shot lesson-ID migrations applied only when saved stateVersion < toVersion.
const LESSON_ID_MIGRATIONS = [
  {
    toVersion: 1,
    map: {
      "s2-1.6": "s2-1.9",
      "s2-1.7": "s2-1.10",
    },
  },
  {
    toVersion: 2,
    map: {
      "s2-2.3": "s2-2.4",
      "s2-2.4": "s2-2.5",
      "s2-2.5": "s2-2.6",
      "s2-2.6": "s2-2.7",
    },
  },
  {
    toVersion: 3,
    map: {
      "s2-3.4": "s2-3.5",
      "s2-3.5": "s2-3.6",
      "s2-4.4": "s2-4.6",
      "s2-5.3": "s2-5.4",
    },
  },
];

function migrateState(parsed) {
  let version = Number.isInteger(parsed.stateVersion) ? parsed.stateVersion : 0;
  let lessons = parsed.lessons && typeof parsed.lessons === "object" ? { ...parsed.lessons } : {};
  let currentLessonId = parsed.currentLessonId || "1.1";
  let migrated = false;

  for (const step of LESSON_ID_MIGRATIONS) {
    if (version >= step.toVersion) continue;
    const nextLessons = {};
    for (const [oldId, entry] of Object.entries(lessons)) {
      const targetId = step.map[oldId] || oldId;
      if (!(targetId in nextLessons)) {
        nextLessons[targetId] = entry;
      }
    }
    lessons = nextLessons;
    if (step.map[currentLessonId]) {
      currentLessonId = step.map[currentLessonId];
    }
    version = step.toVersion;
    migrated = true;
  }

  if (version < 4) {
    // Keep a learner already on Practice there when new reading pages are appended.
    const oldPractice = {
      "1.2": 4, "1.4": 3, "1.5": 3, "2.2": 3, "2.4": 3, "3.1": 2, "3.2": 2,
      "4.2": 2, "4.5": 1, "5.2": 2, "5.3": 3, "5.4": 2, "6.3": 2, "6.5": 4,
      "7.2": 2, "7.3": 3,
    };
    for (const [id, page] of Object.entries(oldPractice)) {
      if (lessons[id]?.page === page) lessons[id].page = readingPages(LESSON_MAP.get(id), id === "6.5" ? "variant" : "main").length;
    }
    // A replaced exercise keeps its historical credit, but its old code is not a
    // verified answer to the new problem. Keep that draft readable on Practice.
    for (const id of ["2.7", "5.7", "4.5", "6.1"]) {
      const rec = lessons[id];
      if (!rec) continue;
      const extra = id === "4.5" || id === "6.1";
      const field = extra ? "variantCode" : "code";
      if (rec[field]) rec[extra ? "previousVariantCode" : "previousCode"] = rec[field];
      rec[field] = null;
      rec[extra ? "variantVerified" : "verified"] = false;
      rec[extra ? "variantStyleTips" : "lastStyleTips"] = [];
    }
    version = 4;
    migrated = true;
  }

  if (version < 5) {
    // The original 6.5 solver and all six of its pages now form the optional challenge.
    const rec = lessons["6.5"];
    if (rec && (rec.code || rec.passed || rec.page > 0 || rec.viewAll)) {
      if (rec.variantCode && rec.variantCode !== rec.code) rec.previousVariantCode = rec.variantCode;
      rec.variantCode = rec.code ?? null;
      rec.variantVerified = Boolean(rec.verified);
      rec.variantPassed = Boolean(rec.passed);
      rec.variantStyleTips = rec.lastStyleTips || [];
      rec.onExtra = true;
      rec.code = null;
      rec.verified = false;
      rec.lastStyleTips = [];
    }
    version = 5;
    migrated = true;
  }

  return { version, lessons, currentLessonId, migrated };
}

const isStage2 = (lesson) => lesson.chapterId.startsWith("s2-");

function findChapter(lesson) {
  if (isStage2(lesson)) return ROADMAP.stage2.find((c) => c.id === lesson.chapterId);
  return ROADMAP.stage1.find((c) => c.id === lesson.chapterId);
}

function isProgress(data) {
  const object = (v) => v !== null && typeof v === "object" && !Array.isArray(v);
  if (!object(data) || !object(data.lessons)) return false;
  if (data.stateVersion != null && (!Number.isInteger(data.stateVersion) ||
      data.stateVersion < 0 || data.stateVersion > STATE_VERSION)) return false;
  if (data.playgroundCode != null && typeof data.playgroundCode !== "string") return false;
  if (data.theme != null && !["light", "dark"].includes(data.theme)) return false;
  // Validate legacy records too, before replacing any saved drafts or settings.
  return Object.values(data.lessons).every((rec) => object(rec) &&
    [rec.code, rec.variantCode, rec.previousCode, rec.previousVariantCode].every((v) => v == null || typeof v === "string") &&
    [rec.lastStyleTips, rec.variantStyleTips].every((v) => v == null || Array.isArray(v)) &&
    [rec.passed, rec.variantPassed, rec.verified, rec.variantVerified, rec.onExtra,
      rec.bookmarked, rec.viewAll].every((v) => v == null || typeof v === "boolean") &&
    (rec.labsDone == null || object(rec.labsDone)));
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem("pyforge_state_v2");
    if (raw) {
      const parsed = JSON.parse(raw);
      const { version, lessons, currentLessonId, migrated } = migrateState(parsed);
      const state = {
        stateVersion: version,
        theme: parsed.theme || "light",
        lang: parsed.lang === "zh" ? "zh" : "en",
        autocomplete: parsed.autocomplete !== false,
        currentLessonId: LESSON_MAP.has(currentLessonId) ? currentLessonId : "1.1",
        playgroundCode: parsed.playgroundCode ?? PLAYGROUND_STARTER,
        playgroundExample: parsed.playgroundExample ?? null,
        lessons,
      };
      if (migrated) {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch {
          // Ignore storage quota errors
        }
      }
      return state;
    }
  } catch {
    // Ignore corrupted storage
  }
  return {
    stateVersion: STATE_VERSION,
    theme: "light",
    lang: "en",
    autocomplete: true,
    currentLessonId: "1.1",
    playgroundCode: PLAYGROUND_STARTER,
    lessons: {},
  };
}

/**
 * Splits a lesson's body blocks into short, digestible reading beats so the learner
 * never faces a wall of text all at once.
 * Explicit `{ type: "break" }` splits beats directly; otherwise groups 1–2 prose
 * paragraphs together with their following code/table/predict block.
 */
function splitBodyIntoBeats(body = []) {
  const hasExplicitBreaks = body.some((b) => b.type === "break");
  const beats = [];
  let current = [];

  if (hasExplicitBreaks) {
    body.forEach((block, idx) => {
      if (block.type === "break") {
        if (current.length) {
          beats.push(current);
          current = [];
        }
      } else {
        current.push({ block, idx });
      }
    });
    if (current.length) beats.push(current);
    return beats;
  }

  let proseCount = 0;
  body.forEach((block, idx) => {
    if (block.type === "p") {
      if (proseCount >= 2 && current.length) {
        beats.push(current);
        current = [];
        proseCount = 0;
      }
      current.push({ block, idx });
      proseCount++;
    } else if (block.type === "code" || block.type === "table" || block.type === "predict" || block.type === "lab" || block.type === "syntax") {
      current.push({ block, idx });
      beats.push(current);
      current = [];
      proseCount = 0;
    } else {
      current.push({ block, idx });
    }
  });
  if (current.length) beats.push(current);
  return beats;
}

function readingPages(lesson, mode) {
  // Split after assigning block indices: Run, Try and predictions use original indices.
  const pages = splitBodyIntoBeats(lesson.body);
  if (!lesson.mainPages) return pages;
  return mode === "variant" ? pages.slice(lesson.mainPages) : pages.slice(0, lesson.mainPages);
}

class PyForgeApp {
  constructor() {
    this.state = loadState();
    this.viewMode = "lesson";     // "lesson" | "roadmap" | "playground"
    this.editorTarget = "lesson"; // "lesson" | "playground" (tracks what editor buffer holds)
    this.taskMode = "main";       // "main" | "variant"
    this.isRunning = false;
    this.hintLevel = {};
    this.solutionOpen = {};
    this.lessonFilter = "all";
    this.predictAnswers = {}; // `${lessonId}:${blockIdx}` -> selected option index
    this.snippetOutputs = {}; // `${lessonId}:${blockIdx}` -> { text: string, images?: string[], state: "ok"|"error"|"pending" }
    this.sampleInputs = new Map();
    this.syntaxOpen = new Map(); // Separate scratch inputs for each exercise and Playground.
    this.bufferRevision = 0; // Discard late UI updates after edits or document switches.
    this.openChapters = new Set(); // chapterIds explicitly expanded in the sidebar
    this.closedChapters = new Set(); // chapterIds explicitly collapsed in the sidebar
    this.cards24State = null; // { cards: number[], expr: string, revealed: boolean, error: string|null, loading?: boolean }
    this.traceState = null;   // { steps, index, truncated, onlyDefs, error }
    this.interactiveSession = null; // { code, files, seed, inputs: string[] }
    this._syncingHash = false;
    this.zhBundle = null;
    this._lastStatus = { kind: "loading", label: "Loading Python…" };

    this.$ = {
      sidebar: document.getElementById("sidebar"),
      sidebarBackdrop: document.getElementById("sidebar-backdrop"),
      sidebarNav: document.getElementById("sidebar-nav"),
      lessonSearch: document.getElementById("lesson-search"),
      saveWarning: document.getElementById("save-warning"),
      inputPosition: document.getElementById("input-position"),
      sidebarTitle: document.getElementById("sidebar-title"),
      refDrawer: document.getElementById("ref-drawer"),
      refBackdrop: document.getElementById("ref-backdrop"),
      refTitle: document.getElementById("ref-title"),
      refFilter: document.getElementById("ref-filter"),
      refJumpBar: document.getElementById("ref-jump-bar"),
      refBody: document.getElementById("ref-body"),
      topbarCrumb: document.getElementById("topbar-crumb"),
      progressText: document.getElementById("progress-text"),
      btnSidebar: document.getElementById("btn-sidebar"),
      btnReference: document.getElementById("btn-reference"),
      btnPlayground: document.getElementById("btn-playground"),
      btnRoadmap: document.getElementById("btn-roadmap"),
      btnLang: document.getElementById("btn-lang"),
      btnLangLabel: document.getElementById("btn-lang-label"),
      langMenuWrap: document.getElementById("lang-menu-wrap"),
      langMenu: document.getElementById("lang-menu"),
      btnTheme: document.getElementById("btn-theme"),
      btnExport: document.getElementById("btn-export"),
      btnImport: document.getElementById("btn-import"),
      btnResetAll: document.getElementById("btn-reset-all"),
      iconSun: document.getElementById("icon-sun"),
      iconMoon: document.getElementById("icon-moon"),
      workspace: document.getElementById("workspace"),
      roadmapView: document.getElementById("roadmap-view"),
      lessonPane: document.getElementById("lesson-pane"),
      lessonContent: document.getElementById("lesson-content"),
      editorContainer: document.getElementById("editor-container"),
      pyStatus: document.getElementById("py-status"),
      btnAutocomplete: document.getElementById("btn-autocomplete"),
      btnResetCode: document.getElementById("btn-reset-code"),
      btnStop: document.getElementById("btn-stop"),
      btnStep: document.getElementById("btn-step"),
      btnRun: document.getElementById("btn-run"),
      btnCheck: document.getElementById("btn-check"),
      sampleInputWrap: document.getElementById("sample-input-wrap"),
      sampleInputField: document.getElementById("sample-input-field"),
      btnSampleInput: document.getElementById("btn-sample-input"),
      tabConsoleLabel: document.getElementById("tab-console-label"),
      tabTestsLabel: document.getElementById("tab-tests-label"),
      tabVisualLabel: document.getElementById("tab-visual-label"),
      panelConsole: document.getElementById("panel-console"),
      panelTests: document.getElementById("panel-tests"),
      panelVisual: document.getElementById("panel-visual"),
      tabVisual: document.getElementById("tab-visual"),
      testBadge: document.getElementById("test-badge"),
      visualBadge: document.getElementById("visual-badge"),
      outputDeck: document.getElementById("output-deck"),
      workbenchPane: document.getElementById("workbench-pane"),
    };
  }

  get ui() {
    return getUi(this.state.lang, this.zhBundle);
  }

  getRoadmap() {
    return localizeRoadmap(ROADMAP, this.state.lang, this.zhBundle);
  }

  getReferenceSections() {
    return localizeReference(REFERENCE_SECTIONS, this.state.lang, this.zhBundle);
  }

  localize(rawLesson) {
    return localizeLesson(rawLesson, this.state.lang, this.zhBundle);
  }

  findLocalizedChapter(lesson) {
    const rm = this.getRoadmap();
    if (isStage2(lesson)) return rm.stage2.find((c) => c.id === lesson.chapterId);
    return rm.stage1.find((c) => c.id === lesson.chapterId);
  }

  localizedLessonLabel(lesson) {
    if (isStage2(lesson)) return `Stage 2 · ${lesson.number}`;
    return lesson.number;
  }

  saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
      this.$.saveWarning.classList.add("hidden");
    } catch {
      this.$.saveWarning.textContent = this.ui.saveWarning;
      this.$.saveWarning.classList.remove("hidden");
    }
  }

  getLessonRecord(lessonId) {
    if (!this.state.lessons[lessonId]) {
      this.state.lessons[lessonId] = {
        code: null,
        variantCode: null,
        passed: false,
        variantPassed: false,
        labsDone: {},
        lastStyleTips: [],
      };
    }
    if (!this.state.lessons[lessonId].labsDone) {
      this.state.lessons[lessonId].labsDone = {};
    }
    return this.state.lessons[lessonId];
  }

  isLessonDone(lesson) {
    const rec = this.getLessonRecord(lesson.id);
    if (rec.passed) return true;
    const labBlocks = (lesson.body || [])
      .map((b, idx) => (b.type === "lab" ? b.id || `lab-${idx}` : null))
      .filter(Boolean);
    return labBlocks.length > 0 && labBlocks.every((id) => Boolean(rec.labsDone[id]));
  }

  getCurrentLesson() {
    const raw = LESSON_MAP.get(this.state.currentLessonId) || LESSONS[0];
    return this.localize(raw);
  }

  getActiveTask(lesson) {
    return this.taskMode === "variant" && lesson.variant ? lesson.variant : lesson.task;
  }

  getInitialCodeForCurrentTask() {
    const lesson = this.getCurrentLesson();
    const rec = this.getLessonRecord(lesson.id);
    const task = this.getActiveTask(lesson);
    const saved = this.taskMode === "variant" ? rec.variantCode : rec.code;
    if (saved !== null && saved !== undefined) return saved;
    return task.starterCode || "";
  }

  getCurrentPage(lesson, totalBeats) {
    const rec = this.getLessonRecord(lesson.id);
    if (Number.isInteger(rec.page)) return Math.min(Math.max(0, rec.page), totalBeats);
    if (rec.passed || this.taskMode === "variant") return totalBeats;
    return 0;
  }

  async start() {
    this.applyTheme(this.state.theme);
    if (this.state.lang === "zh") {
      try {
        this.zhBundle = await loadZhBundle();
      } catch {
        this.state.lang = "en";
      }
    }
    this.applyStaticLanguage();
    this.updateAutocompleteButton();

    this.runner = new PyRunner((kind, label) => {
      this._lastStatus = { kind, label };
      this.$.pyStatus.className = `engine-status ${kind}`;
      this.$.pyStatus.querySelector(".status-label").textContent = this.interactiveSession && kind === "ready"
        ? this.ui.waitingForInput : translateRuntimeStatus(label, this.state.lang);
    });

    // Respect explicit deep-link hashes (#4.2, #curriculum, #playground),
    // but never let a stale #1.1 bookmark or address-bar autocomplete reset saved progress.
    const initialRoute = this._parseHash();
    const savedLessonId = this.state.currentLessonId;
    let routeAdjusted = false;
    if (initialRoute.mode === "lesson" && initialRoute.lessonId) {
      if (initialRoute.lessonId === "1.1") {
        if (savedLessonId === "1.1" && this.isLessonDone(LESSON_MAP.get("1.1"))) {
          const nextUnfinished = LESSONS.find((l) => !isStage2(l) && !this.isLessonDone(l));
          if (nextUnfinished) {
            this.state.currentLessonId = nextUnfinished.id;
            routeAdjusted = true;
          }
        }
      } else if (initialRoute.lessonId !== savedLessonId) {
        this.state.currentLessonId = initialRoute.lessonId;
        routeAdjusted = true;
      }
    }
    if (routeAdjusted) this.saveState();

    const current = this.getCurrentLesson();
    this.taskMode = current.variant && this.getLessonRecord(current.id).onExtra ? "variant" : "main";
    this.editor = new PyEditor(this.$.editorContainer, {
      onChange: (code) => this.handleCodeChange(code),
      lintFn: (code) => this.runner.lint(code),
    });

    await this.editor.init(this.getInitialCodeForCurrentTask(), this.state.theme);
    this.editor.setAutocomplete(this.state.autocomplete);

    this.bindEvents();
    this.initSplitResizers();
    this.renderReferenceDrawer("");
    this.clearOutput();
    this.renderAll();

    if (initialRoute.mode === "roadmap" || initialRoute.mode === "playground") {
      this.setViewMode(initialRoute.mode, { updateHash: false });
    } else if (window.location.hash) {
      this._clearHash();
    }
  }

  applyStaticLanguage() {
    const u = this.ui;
    const isZh = this.state.lang === "zh";
    document.documentElement.lang = isZh ? "zh-CN" : "en";
    document.title = u.pageTitle;
    if (this.$.btnLang) {
      if (this.$.btnLangLabel) this.$.btnLangLabel.textContent = u.langButton;
      this.$.btnLang.title = u.langButtonTitle;
    }
    if (this.$.langMenu) {
      this.$.langMenu.querySelectorAll("[data-lang]").forEach((opt) => {
        const active = opt.dataset.lang === this.state.lang;
        opt.classList.toggle("active", active);
        opt.setAttribute("aria-checked", String(active));
      });
    }
    if (this.$.btnSidebar) this.$.btnSidebar.title = u.lessonsMenuTitle;
    if (this.$.btnReference) {
      this.$.btnReference.textContent = u.reference;
      this.$.btnReference.title = u.referenceTitle;
    }
    if (this.$.btnPlayground) this.$.btnPlayground.textContent = u.playground;
    if (this.$.btnRoadmap) this.$.btnRoadmap.textContent = u.curriculum;
    if (this.$.btnTheme) this.$.btnTheme.title = u.themeTitle;
    if (this.$.sidebarTitle) this.$.sidebarTitle.textContent = u.lessons;
    this.$.lessonSearch.placeholder = u.searchLessons;
    this.$.lessonSearch.setAttribute("aria-label", u.searchLessons);
    this.$.saveWarning.textContent = u.saveWarning;
    if (this.$.refTitle) this.$.refTitle.textContent = u.pythonReference;
    if (this.$.refFilter) this.$.refFilter.placeholder = u.refPlaceholder;
    if (this.$.btnExport) this.$.btnExport.textContent = u.export;
    if (this.$.btnImport) this.$.btnImport.textContent = u.import;
    if (this.$.btnResetAll) this.$.btnResetAll.textContent = u.reset;
    if (this.$.btnAutocomplete) this.$.btnAutocomplete.title = u.autocompleteTitle;
    if (this.$.btnStop) this.$.btnStop.textContent = u.stop;
    if (this.$.btnStep) this.$.btnStep.textContent = u.step;
    if (this.$.btnRun) this.$.btnRun.textContent = u.run;
    if (this.$.btnCheck) this.$.btnCheck.textContent = u.check;
    if (this.$.tabConsoleLabel) this.$.tabConsoleLabel.textContent = u.tabOutput;
    if (this.$.tabTestsLabel) this.$.tabTestsLabel.textContent = u.tabTests;
    if (this.$.tabVisualLabel) this.$.tabVisualLabel.textContent = u.tabPlot;
    if (this.$.sampleInputWrap) this.$.sampleInputWrap.title = u.sampleInputTitle;
    if (this.$.sampleInputField) this.$.sampleInputField.placeholder = u.sampleInputPlaceholder;
    if (this.$.pyStatus && this._lastStatus) {
      this.$.pyStatus.querySelector(".status-label").textContent = translateRuntimeStatus(
        this._lastStatus.label,
        this.state.lang
      );
    }
    this.updateAutocompleteButton();
  }

  toggleLangMenu(force) {
    if (!this.$.langMenu || !this.$.btnLang) return;
    const isOpen = !this.$.langMenu.classList.contains("hidden");
    const nextOpen = typeof force === "boolean" ? force : !isOpen;
    this.$.langMenu.classList.toggle("hidden", !nextOpen);
    this.$.btnLang.setAttribute("aria-expanded", String(nextOpen));
  }

  async setLanguage(next) {
    const target = next === "zh" ? "zh" : "en";
    this.toggleLangMenu(false);
    if (target === this.state.lang) return;
    if (target === "zh" && !this.zhBundle) {
      if (this.$.btnLang) this.$.btnLang.disabled = true;
      try {
        this.zhBundle = await loadZhBundle();
      } catch (err) {
        console.error("Failed to load Simplified Chinese bundle:", err);
        return;
      } finally {
        if (this.$.btnLang) this.$.btnLang.disabled = false;
      }
    }
    this.state.lang = target;
    this.saveState();
    this.applyStaticLanguage();
    this.setRunningState(this.isRunning);
    if (this.interactiveSession) {
      const live = document.getElementById("console-live-input");
      if (live) live.placeholder = this.ui.typeInputPlaceholder;
      const submit = document.querySelector("#console-input-form button");
      if (submit) submit.textContent = this.ui.send;
    }
    this.renderReferenceDrawer(this.$.refFilter.value || "");
    if (this.viewMode === "roadmap") {
      this.renderRoadmapView();
      this.renderTopbar();
      this.renderSidebar();
      this.renderLessonPane();
    } else {
      this.renderAll();
      if (this.traceState) this.renderStepView();
      else if (this.$.panelConsole.querySelector(".empty-output")) {
        this.renderEmptyConsole();
      }
      if (this.$.panelTests.querySelector(".empty-output")) {
        this.$.panelTests.innerHTML = `<div class="empty-output">${this.ui.emptyTests}</div>`;
      }
    }
  }

  _parseHash() {
    const raw = (window.location.hash || "").replace(/^#\/?/, "").trim();
    if (raw === "curriculum" || raw === "roadmap") return { mode: "roadmap" };
    if (raw === "playground") return { mode: "playground" };
    if (LESSON_MAP.has(raw)) return { mode: "lesson", lessonId: raw };
    return { mode: "lesson", lessonId: null };
  }

  _clearHash() {
    if (!window.location.hash) return;
    this._syncingHash = true;
    try {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    } catch {
      // Ignore history API restrictions
    } finally {
      setTimeout(() => {
        this._syncingHash = false;
      }, 0);
    }
  }

  _updateHash(targetHash, replace = false) {
    if (window.location.hash === targetHash) return;
    this._syncingHash = true;
    try {
      if (replace) {
        window.history.replaceState(null, "", targetHash);
      } else {
        window.location.hash = targetHash;
      }
    } catch {
      // Ignore history API restrictions
    } finally {
      setTimeout(() => {
        this._syncingHash = false;
      }, 0);
    }
  }

  bindEvents() {
    document.getElementById("btn-sidebar").addEventListener("click", () => this.toggleSidebar());
    document.getElementById("btn-sidebar-close").addEventListener("click", () => this.toggleSidebar(false));
    this.$.lessonSearch.addEventListener("input", () => {
      this.renderSidebar();
      this.$.sidebarNav.scrollTop = 0;
    });
    this.$.lessonSearch.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" || e.isComposing) return;
      e.preventDefault(); // Focus returns to the menu button when the lesson opens.
      this.$.sidebarNav.querySelector("[data-lesson]")?.click();
    });
    this.$.sidebar.querySelectorAll("[data-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        this.lessonFilter = btn.dataset.filter;
        this.renderSidebar();
        this.$.sidebarNav.scrollTop = 0;
      });
    });
    this.$.sidebarBackdrop.addEventListener("click", () => this.toggleSidebar(false));

    this.$.btnReference.addEventListener("click", () => this.toggleReference());
    document.getElementById("btn-ref-close").addEventListener("click", () => this.toggleReference(false));
    this.$.refBackdrop.addEventListener("click", () => this.toggleReference(false));
    this.$.refFilter.addEventListener("input", () => this.renderReferenceDrawer(this.$.refFilter.value));

    document.getElementById("brand-link").addEventListener("click", (e) => {
      e.preventDefault();
      this.setViewMode("lesson");
    });

    this.$.btnPlayground.addEventListener("click", () => {
      this.setViewMode(this.viewMode === "playground" ? "lesson" : "playground");
    });

    this.$.btnRoadmap.addEventListener("click", () => {
      this.setViewMode(this.viewMode === "roadmap" ? "lesson" : "roadmap");
    });

    this.$.btnLang?.addEventListener("click", (e) => {
      e.stopPropagation();
      this.toggleLangMenu();
    });

    this.$.langMenu?.addEventListener("click", (e) => {
      const opt = e.target.closest("[data-lang]");
      if (!opt) return;
      this.setLanguage(opt.dataset.lang);
    });

    document.addEventListener("click", (e) => {
      if (this.$.langMenuWrap && !this.$.langMenuWrap.contains(e.target)) {
        this.toggleLangMenu(false);
      }
    });

    this.$.btnTheme.addEventListener("click", () => {
      const next = this.state.theme === "dark" ? "light" : "dark";
      this.state.theme = next;
      this.applyTheme(next);
      this.editor.setTheme(next);
      this.saveState();
    });

    this.$.btnAutocomplete.addEventListener("click", () => {
      this.state.autocomplete = !this.state.autocomplete;
      this.editor.setAutocomplete(this.state.autocomplete);
      this.updateAutocompleteButton();
      this.saveState();
    });

    this.$.btnResetCode.addEventListener("click", () => {
      this.exitStepMode();
      if (this.viewMode === "playground") {
        this.state.playgroundExample = null;
        this.editor.setValue("");
      } else {
        const task = this.getActiveTask(this.getCurrentLesson());
        this.editor.setValue(task.starterCode || "");
      }
      this.editor.focus();
      this.clearOutput();
    });

    this.$.btnStep.addEventListener("click", () => this.startStepTrace());
    this.$.btnRun.addEventListener("click", () => this.runCode());
    this.$.btnCheck.addEventListener("click", () => this.checkCode());
    this.$.btnStop.addEventListener("click", () => {
      if (this.isRunning) this.runner.stop();
      this.clearOutput();
      this.setRunningState(false);
      this.renderConsoleOutput({
        ok: false,
        stdout: "",
        error: {
          type: this.ui.interruptedType,
          diagnosis: this.ui.interruptedDiagnosis,
          traceback: this.ui.interruptedTraceback,
        },
      });
    });

    this.$.outputDeck.addEventListener("click", (e) => {
      const lineBtn = e.target.closest("[data-goto-line]");
      if (lineBtn) {
        const lineNum = Number(lineBtn.dataset.gotoLine);
        if (lineNum > 0) this.editor.goToLine(lineNum);
        return;
      }
      const stepBtn = e.target.closest("[data-step-case]");
      if (stepBtn && this.viewMode === "lesson") {
        const test = this.getActiveTask(this.getCurrentLesson()).tests[Number(stepBtn.dataset.stepCase)];
        if (test) this.startStepTrace(test, stepBtn.dataset.caseInput);
      }
    });

    document.querySelectorAll(".output-tab").forEach((tab) => {
      tab.addEventListener("click", () => this.switchOutputTab(tab.dataset.tab));
    });

    document.getElementById("btn-export").addEventListener("click", () => this.exportProgress());
    const importFile = document.getElementById("import-file");
    document.getElementById("btn-import").addEventListener("click", () => importFile.click());
    importFile.addEventListener("change", (e) => this.importProgress(e));
    document.getElementById("btn-reset-all").addEventListener("click", () => {
      if (confirm(this.ui.confirmResetAll)) {
        const keepLang = this.state.lang;
        localStorage.removeItem(STORAGE_KEY);
        localStorage.removeItem("pyforge_state_v2");
        this.state = loadState();
        this.state.lang = keepLang;
        this.taskMode = "main";
        this.hintLevel = {};
        this.solutionOpen = {};
        this.sampleInputs.clear();
        this.resetLessonFilter();
        this.predictAnswers = {};
        this.snippetOutputs = {};
        this.cards24State = null;
        this.applyTheme(this.state.theme);
        this.applyStaticLanguage();
        this.editor.setTheme(this.state.theme);
        this.editor.setAutocomplete(this.state.autocomplete);
        this.updateAutocompleteButton();
        this.openLesson("1.1");
        this.toggleSidebar(false);
      }
    });

    this.$.lessonContent.addEventListener("click", (e) => {
      const img = e.target.closest(".code-block-plot-img");
      if (img) this.openPlotLightbox(img.src);
    });
    this.$.panelVisual.addEventListener("click", (e) => {
      const img = e.target.closest(".visual-img");
      if (img) this.openPlotLightbox(img.src);
    });

    this.$.btnSampleInput.addEventListener("click", () => {
      const field = this.$.sampleInputField;
      field.value = field.value ? "" : this.sampleForTask();
      field.dispatchEvent(new Event("input"));
      field.focus();
    });
    this.$.sampleInputField.addEventListener("input", () => {
      this.sampleInputs.set(this.sampleInputKey(), this.$.sampleInputField.value);
      this.updateSampleControl();
    });
    this.$.sampleInputField.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey && !e.isComposing) {
        e.preventDefault();
        this.runCode();
      }
    });

    window.addEventListener("hashchange", () => {
      if (this._syncingHash) return;
      const route = this._parseHash();
      if (route.mode === "roadmap") {
        this.setViewMode("roadmap", { updateHash: false });
      } else if (route.mode === "playground") {
        this.setViewMode("playground", { updateHash: false });
      } else if (route.lessonId && route.lessonId !== this.state.currentLessonId) {
        this.openLesson(route.lessonId, null, { updateHash: true });
      } else if (this.viewMode !== "lesson") {
        this.setViewMode("lesson", { updateHash: true });
      } else if (window.location.hash) {
        this._clearHash();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        this.closePlotLightbox();
        this.toggleLangMenu(false);
        this.toggleSidebar(false);
        this.toggleReference(false);
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;

      const active = document.activeElement;
      if (
        active &&
        (active.tagName === "INPUT" ||
          active.tagName === "TEXTAREA" ||
          active.tagName === "SELECT" ||
          active.isContentEditable ||
          active.closest(".cm-editor"))
      ) {
        return;
      }

      if (this.$.sidebar.classList.contains("open") || this.$.refDrawer.classList.contains("open")) {
        return;
      }

      if (this.traceState) {
        e.preventDefault();
        if (e.key === "ArrowLeft" && this.traceState.index > 0) {
          this.traceState.index--;
          this.renderStepView();
        } else if (e.key === "ArrowRight" && this.traceState.index < this.traceState.steps.length - 1) {
          this.traceState.index++;
          this.renderStepView();
        }
        return;
      }

      if (this.viewMode === "lesson") {
        const lesson = this.getCurrentLesson();
        if (this.getLessonRecord(lesson.id).viewAll) return;
        const beats = readingPages(lesson, this.taskMode);
        if (beats.length === 0) return;
        const cur = this.getCurrentPage(lesson, beats.length);
        const next = e.key === "ArrowLeft" ? cur - 1 : cur + 1;
        if (next >= 0 && next <= beats.length) {
          e.preventDefault();
          this.getLessonRecord(lesson.id).page = next;
          this.saveState();
          this.renderLessonPane();
          this.$.lessonPane.scrollTop = 0;
        }
      }
    });
  }

  initSplitResizers() {
    const splitV = document.getElementById("split-v");
    let draggingV = false;
    splitV.addEventListener("mousedown", () => {
      draggingV = true;
      splitV.classList.add("dragging");
      document.body.style.userSelect = "none";
      document.body.style.cursor = "col-resize";
    });
    splitV.addEventListener("dblclick", () => {
      this.$.lessonPane.style.width = "48%";
    });

    const splitH = document.getElementById("split-h");
    let draggingH = false;
    splitH.addEventListener("mousedown", () => {
      draggingH = true;
      splitH.classList.add("dragging");
      document.body.style.userSelect = "none";
      document.body.style.cursor = "row-resize";
    });
    splitH.addEventListener("dblclick", () => {
      this.$.outputDeck.style.height = "36%";
    });

    window.addEventListener("mousemove", (e) => {
      if (draggingV) {
        const pct = (e.clientX / window.innerWidth) * 100;
        this.$.lessonPane.style.width = `${Math.min(68, Math.max(28, pct))}%`;
      } else if (draggingH) {
        const rect = this.$.workbenchPane.getBoundingClientRect();
        const pct = ((rect.bottom - e.clientY) / rect.height) * 100;
        this.$.outputDeck.style.height = `${Math.min(68, Math.max(18, pct))}%`;
      }
    });

    const stopDrag = () => {
      if (draggingV || draggingH) {
        draggingV = false;
        draggingH = false;
        splitV.classList.remove("dragging");
        splitH.classList.remove("dragging");
        document.body.style.userSelect = "";
        document.body.style.cursor = "";
      }
    };
    window.addEventListener("mouseup", stopDrag);
    window.addEventListener("blur", stopDrag);
  }

  applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    this.$.iconSun.classList.toggle("hidden", theme !== "dark");
    this.$.iconMoon.classList.toggle("hidden", theme === "dark");
  }

  updateAutocompleteButton() {
    const on = this.state.autocomplete;
    this.$.btnAutocomplete.textContent = on ? this.ui.autocompleteOn : this.ui.autocompleteOff;
    this.$.btnAutocomplete.classList.toggle("active", on);
  }

  openPlotLightbox(src) {
    this.closePlotLightbox();
    const overlay = document.createElement("div");
    overlay.className = "plot-lightbox";
    overlay.innerHTML = `<img class="plot-lightbox-img" src="${src}" alt="Enlarged plot">`;
    overlay.addEventListener("click", () => this.closePlotLightbox());
    document.body.appendChild(overlay);
    this._plotLightbox = overlay;
  }

  closePlotLightbox() {
    if (this._plotLightbox) {
      this._plotLightbox.remove();
      this._plotLightbox = null;
    }
  }

  toggleSidebar(force) {
    const open = typeof force === "boolean" ? force : !this.$.sidebar.classList.contains("open");
    if (open) this.toggleReference(false);
    const toggle = document.getElementById("btn-sidebar");
    if (!open && this.$.sidebar.contains(document.activeElement)) toggle.focus();
    toggle.setAttribute("aria-expanded", String(open));
    this.$.sidebar.inert = !open;
    this.$.sidebar.classList.toggle("open", open);
    this.$.sidebarBackdrop.classList.toggle("hidden", !open);
    if (open) {
      this.$.lessonSearch.select();
      const activeBtn = this.$.sidebarNav.querySelector(".nav-lesson-btn.active");
      if (activeBtn) activeBtn.scrollIntoView({ block: "nearest" });
    }
  }

  toggleReference(force) {
    const open = typeof force === "boolean" ? force : !this.$.refDrawer.classList.contains("open");
    if (open) this.toggleSidebar(false);
    if (!open && this.$.refDrawer.contains(document.activeElement)) this.$.btnReference.focus();
    this.$.btnReference.setAttribute("aria-expanded", String(open));
    this.$.refDrawer.inert = !open;
    this.$.refDrawer.classList.toggle("open", open);
    this.$.refBackdrop.classList.toggle("hidden", !open);
    this.$.btnReference.classList.toggle("active", open);
    if (open) {
      this.$.refFilter.focus();
      this.$.refFilter.select();
    }
  }

  renderReferenceDrawer(query = "") {
    const sections = this.getReferenceSections();
    const u = this.ui;
    if (this.$.refJumpBar) {
      this.$.refJumpBar.innerHTML = sections
        .map(
          (sec) =>
            `<button class="ref-jump-pill" data-ref-jump="${escapeHtml(sec.id)}">${escapeHtml(sec.shortTitle || sec.title)}</button>`
        )
        .join("");
      if (!this.$.refJumpBar.dataset.bound) {
        this.$.refJumpBar.dataset.bound = "1";
        this.$.refJumpBar.addEventListener("click", (e) => {
          const pill = e.target.closest("[data-ref-jump]");
          if (!pill) return;
          const secId = pill.dataset.refJump;
          if (this.$.refFilter.value.trim()) {
            this.$.refFilter.value = "";
            this.renderReferenceDrawer("");
          }
          const target = document.getElementById(`ref-sec-${secId}`);
          if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      }
    }

    const q = query.trim().toLowerCase();
    let html = "";
    let matchCount = 0;

    const workedExample = (item) => {
      const ex = item.example;
      if (!ex) return "";
      const note = u.referenceNotes[ex.key];
      return `<details class="ref-example"${q ? " open" : ""}>
        <summary>${escapeHtml(u.syntaxExample)}</summary>
        <pre>${escapeHtml(ex.code)}</pre>
        ${ex.inputs ? `<div>${escapeHtml(u.sampleInputLabel)}: <code>${escapeHtml(ex.inputs.join("\n"))}</code></div>` : ""}
        <div>${escapeHtml(u.resultLabel)}: <code>${escapeHtml(ex.output)}</code></div>
        <p>${escapeHtml(note)}</p>
        <button class="use-example" data-ref-lesson="${ex.lesson}" data-ref-page="${ex.page}">${escapeHtml(u.readLesson(ex.lesson))}</button>
      </details>`;
    };

    for (const sec of sections) {
      const items = q
        ? sec.items.filter(
            (it) =>
              sec.title.toLowerCase().includes(q) ||
              (sec.shortTitle && sec.shortTitle.toLowerCase().includes(q)) ||
              it.code.toLowerCase().includes(q) ||
              it.desc.toLowerCase().includes(q) ||
              (it.example && [it.example.code, u.referenceNotes[it.example.key]].some((s) => s.toLowerCase().includes(q)))
          )
        : sec.items;
      if (!items.length) continue;
      matchCount += items.length;
      const rows = items
        .map(
          (it) => `
          <tr${it.example ? ' class="ref-with-example"' : ""}>
            <td class="ref-code" data-copy-code="${escapeHtml(it.code)}" title="${escapeHtml(u.clickToCopy)}"><pre>${escapeHtml(it.code)}</pre></td>
            <td class="ref-desc">${escapeHtml(it.desc)}</td>
          </tr>
          ${it.example ? `<tr><td class="ref-desc ref-worked" colspan="2">${workedExample(it)}</td></tr>` : ""}`
        )
        .join("");
      html += `
        <section class="ref-section" id="ref-sec-${escapeHtml(sec.id)}">
          <h3 class="ref-section-title">${escapeHtml(sec.title)}</h3>
          <table class="ref-table"><tbody>${rows}</tbody></table>
        </section>`;
    }

    if (!matchCount) {
      html = `<div class="empty-output" style="padding:16px 4px;">${escapeHtml(u.refNoMatch(query.trim()))}</div>`;
    }
    this.$.refBody.innerHTML = html;

    if (!this.$.refBody.dataset.copyBound) {
      this.$.refBody.dataset.copyBound = "1";
      this.$.refBody.addEventListener("click", async (e) => {
        const link = e.target.closest("[data-ref-lesson]");
        if (link) {
          const { refLesson, refPage } = link.dataset;
          const record = this.getLessonRecord(refLesson);
          record.page = Number(refPage);
          record.viewAll = false;
          this.toggleReference(false);
          this.openLesson(refLesson);
          return;
        }
        const cell = e.target.closest("[data-copy-code]");
        if (!cell) return;
        const raw = cell.querySelector("pre")?.textContent || "";
        if (!raw) return;
        try {
          await navigator.clipboard.writeText(raw);
          cell.classList.add("copied");
          setTimeout(() => cell.classList.remove("copied"), 900);
        } catch {
          // Ignore clipboard permission denials
        }
      });
    }
  }

  setViewMode(mode, { updateHash = true } = {}) {
    // Curriculum only hides the workbench; preserve live prompts and Step controls.
    this.viewMode = mode;

    this.$.workspace.classList.toggle("hidden", mode === "roadmap");
    this.$.workspace.classList.toggle("playground-mode", mode === "playground");
    this.$.roadmapView.classList.toggle("hidden", mode !== "roadmap");
    this.$.btnRoadmap.classList.toggle("active", mode === "roadmap");
    this.$.btnPlayground.classList.toggle("active", mode === "playground");

    if (mode === "roadmap") {
      this.renderRoadmapView();
      this.renderTopbar();
      if (updateHash && window.location.hash) this._clearHash();
    } else if (mode === "playground") {
      if (this.editorTarget !== "playground") {
        this.editorTarget = "playground";
        this.editor.setValue(this.state.playgroundCode || "", { silent: true });
        this.clearOutput();
      }
      this.syncSampleInputBar();
      this.renderTopbar();
      this.editor.focus();
      if (updateHash && window.location.hash) this._clearHash();
    } else {
      if (this.editorTarget !== "lesson") {
        this.editorTarget = "lesson";
        this.editor.setValue(this.getInitialCodeForCurrentTask(), { silent: true });
        this.clearOutput();
      }
      this.syncSampleInputBar();
      this.renderTopbar();
      if (updateHash && window.location.hash) this._clearHash();
    }
  }

  openLesson(lessonId, taskMode = null, { updateHash = true } = {}) {
    if (!LESSON_MAP.has(lessonId)) return;
    this.interactiveSession = null;
    this.exitStepMode();
    this.state.currentLessonId = lessonId;
    const rec = this.getLessonRecord(lessonId);
    const extra = taskMode === null ? rec.onExtra : taskMode === "variant";
    this.taskMode = extra && LESSON_MAP.get(lessonId).variant ? "variant" : "main";
    rec.onExtra = this.taskMode === "variant";
    this.cards24State = null;
    const lessonObj = LESSON_MAP.get(lessonId);
    if (lessonObj) {
      this.closedChapters.delete(lessonObj.chapterId);
      this.openChapters.add(lessonObj.chapterId);
    }
    if (taskMode !== null) {
      const beats = readingPages(lessonObj, this.taskMode);
      rec.page = lessonObj.mainPages && taskMode === "variant" ? 0 : beats.length;
      rec.viewAll = false;
    }
    this.saveState();
    this.viewMode = "lesson";
    this.editorTarget = "lesson";
    this.$.workspace.classList.remove("hidden", "playground-mode");
    this.$.roadmapView.classList.add("hidden");
    this.$.btnRoadmap.classList.remove("active");
    this.$.btnPlayground.classList.remove("active");
    this.toggleSidebar(false);

    this.editor.setValue(this.getInitialCodeForCurrentTask(), { silent: true });
    this.clearOutput();
    this.renderAll();
    this.$.lessonPane.scrollTop = 0;
    if (updateHash && window.location.hash) this._clearHash();
  }

  handleCodeChange(code) {
    this.bufferRevision++;
    // CodeMirror already clears line decorations in the edit transaction.
    if (this.traceState || this.interactiveSession || this.isRunning) {
      this.traceState = null;
      this.interactiveSession = null;
      this.setRunningState(this.isRunning);
      this.$.panelConsole.innerHTML = `<div class="empty-output">${escapeHtml(this.ui.runAgain)}</div>`;
    }
    if (this.editorTarget === "playground") {
      this.state.playgroundCode = code;
    } else {
      const rec = this.getLessonRecord(this.state.currentLessonId);
      const variant = this.taskMode === "variant";
      rec[variant ? "variantCode" : "code"] = code;
      // Keep lifetime completion separate from the verdict on the current draft.
      rec[variant ? "variantVerified" : "verified"] = false;
      this.$.lessonContent.querySelector(".passed-box")?.remove();
      if (!this.$.testBadge.classList.contains("hidden") || this.isRunning) {
        this.$.testBadge.classList.add("hidden");
        const failed = this.$.panelTests.querySelector(".tests-summary.fail");
        if (failed) {
          // Keep the diagnostic visible while editing; replay uses the new draft.
          failed.textContent = this.ui.previousCheck;
        } else {
          this.$.panelTests.innerHTML = `<div class="empty-output">${this.ui.emptyTests}</div>`;
        }
      }
    }
    this.saveState();
  }

  renderAll() {
    this.renderTopbar();
    this.renderSidebar();
    this.renderLessonPane();
    this.syncSampleInputBar();
  }

  renderTopbar() {
    const u = this.ui;
    const totalDone = LESSONS.filter((l) => this.isLessonDone(l)).length;
    if (this.viewMode === "playground") {
      this.$.topbarCrumb.innerHTML = `<strong>${escapeHtml(u.playground)}</strong>`;
      this.$.progressText.textContent = `${totalDone} / ${LESSONS.length}`;
      this.$.progressText.title = u.progressTotalTitle(totalDone, LESSONS.length);
    } else if (this.viewMode === "roadmap") {
      this.$.topbarCrumb.innerHTML = `<strong>${escapeHtml(u.curriculum)}</strong>`;
      this.$.progressText.textContent = `${totalDone} / ${LESSONS.length}`;
      this.$.progressText.title = u.progressTotalTitle(totalDone, LESSONS.length);
    } else {
      const lesson = this.getCurrentLesson();
      this.$.topbarCrumb.innerHTML = `<strong>${escapeHtml(this.localizedLessonLabel(lesson))} ${escapeHtml(lesson.title)}</strong>`;
      const groupLessons = LESSONS.filter((l) => isStage2(l) === isStage2(lesson));
      const groupDone = groupLessons.filter((l) => this.isLessonDone(l)).length;
      const groupName = isStage2(lesson) ? "Stage 2" : "Stage 1";
      this.$.progressText.textContent = `${groupDone} / ${groupLessons.length}`;
      this.$.progressText.title = u.progressGroupTitle(groupDone, groupLessons.length, groupName, totalDone, LESSONS.length);
    }
  }

  resetLessonFilter() {
    this.lessonFilter = "all";
    this.$.lessonSearch.value = "";
  }

  renderSidebar() {
    const u = this.ui;
    const roadmap = this.getRoadmap();
    const currentId = this.state.currentLessonId;
    const query = this.$.lessonSearch.value.trim().toLowerCase();
    const filtering = Boolean(query) || this.lessonFilter !== "all";
    const savedCount = LESSONS.filter((l) => this.getLessonRecord(l.id).bookmarked).length;
    const filters = { all: u.allBtn, unfinished: u.unfinished, saved: `${u.saved} (${savedCount})` };
    this.$.sidebar.querySelectorAll("[data-filter]").forEach((btn) => {
      btn.textContent = filters[btn.dataset.filter];
      btn.setAttribute("aria-pressed", String(btn.dataset.filter === this.lessonFilter));
    });
    const activeChapterId = LESSON_MAP.get(currentId)?.chapterId;
    const isChapterOpen = (chId) => {
      if (this.closedChapters.has(chId)) return false;
      if (this.openChapters.has(chId)) return true;
      return chId === activeChapterId;
    };
    const chapterHtml = (ch, titleText) => {
      const chLessons = getLessonsByChapter(ch.id);
      if (!chLessons.length) {
        return `<div class="nav-chapter">
          <div class="nav-chapter-title locked">
            <span>${escapeHtml(titleText)}</span>
            <span class="nav-chapter-badge">${escapeHtml(u.nextBadge)}</span>
          </div>
        </div>`;
      }
      const done = chLessons.filter((l) => this.isLessonDone(l)).length;
      const expanded = isChapterOpen(ch.id);
      let out = `<div class="nav-chapter ${expanded ? "open" : "collapsed"}">
        <button class="nav-chapter-title nav-chapter-toggle" data-toggle-chapter="${ch.id}" aria-expanded="${expanded}">
          <span class="nav-chapter-name"><span class="nav-chevron">${expanded ? "▾" : "▸"}</span>${escapeHtml(titleText)}</span>
          <span class="nav-chapter-badge">${done}/${chLessons.length}</span>
        </button>`;
      if (expanded) {
        for (const rawL of chLessons) {
          const l = this.localize(rawL);
          const isDone = this.isLessonDone(rawL);
          const activeClass = l.id === currentId && this.viewMode === "lesson" ? "active" : "";
          const miniTag = l.isMiniProgram ? `<span class="nav-mini-tag">${escapeHtml(u.miniTag)}</span>` : "";
          out += `
            <button class="nav-lesson-btn ${activeClass}" data-lesson="${l.id}">
              <span class="status-icon ${isDone ? "done" : ""}">${isDone ? "✓" : ""}</span>
              <span class="nav-lesson-num">${l.number}</span>
              <span class="nav-lesson-name">${escapeHtml(l.title)}</span>
              ${miniTag}
            </button>`;
        }
      }
      return out + `</div>`;
    };

    let html = "";
    if (filtering) {
      const results = LESSONS.filter((raw) => {
        if (this.lessonFilter === "saved" && !this.getLessonRecord(raw.id).bookmarked) return false;
        if (this.lessonFilter === "unfinished" && this.isLessonDone(raw)) return false;
        if (!query) return true;
        const l = this.localize(raw);
        const text = [l.id, l.number, l.title, raw.title, l.task.title, raw.task.title, l.variant?.title,
          raw.variant?.title, l.task.syntax, l.variant?.syntax, l.pin, raw.pin, findChapter(raw)?.title, this.findLocalizedChapter(l)?.title]
          .join(" ").replace(/<[^>]*>/g, " ").toLowerCase();
        return query.split(/\s+/).every((word) => text.includes(word));
      });
      html = results.map((raw) => {
        const l = this.localize(raw);
        const done = this.isLessonDone(raw);
        return `<button class="nav-lesson-btn nav-result ${currentId === l.id ? "active" : ""}" data-lesson="${l.id}">
          <span class="status-icon ${done ? "done" : ""}">${done ? "✓" : ""}</span>
          <span><span class="nav-lesson-num">${escapeHtml(this.localizedLessonLabel(l))}</span> ${escapeHtml(l.title)}</span>
        </button>`;
      }).join("") || `<p class="filter-empty">${escapeHtml(!query && this.lessonFilter === "saved" ? u.noSaved : u.noLessons)}</p>`;
    } else {
      html = `<div class="nav-section-label">${escapeHtml(u.stage1Title)}</div>`;
      html += roadmap.stage1.map((ch) => chapterHtml(ch, `${ch.number}. ${ch.title}`)).join("");
      const expanded = this.$.sidebarNav.querySelector("details")?.open || isStage2(this.getCurrentLesson());
      html += `<details class="optional-stage" ${expanded ? "open" : ""}>
        <summary class="nav-section-label">${escapeHtml(u.stage2Title)}</summary>
        ${roadmap.stage2.map((ch) => chapterHtml(ch, `${ch.number}. ${ch.title}`)).join("")}
      </details>`;
    }

    this.$.sidebarNav.innerHTML = html;
    this.$.sidebarNav.querySelectorAll("[data-toggle-chapter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const chId = btn.dataset.toggleChapter;
        if (isChapterOpen(chId)) {
          this.openChapters.delete(chId);
          this.closedChapters.add(chId);
        } else {
          this.closedChapters.delete(chId);
          this.openChapters.add(chId);
        }
        this.renderSidebar();
      });
    });
    this.$.sidebarNav.querySelectorAll(".nav-lesson-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.lesson;
        this.openLesson(id);
      });
    });
  }

  sampleInputKey() {
    return this.editorTarget === "playground" ? "playground" : `${this.state.currentLessonId}:${this.taskMode}`;
  }

  sampleForTask() {
    if (this.editorTarget === "playground") return "";
    const task = this.getActiveTask(this.getCurrentLesson());
    const example = task.examples?.find((ex) => !ex.kind && typeof ex.input === "string");
    return example?.input ?? (task.defaultSampleInputs || []).join(" | ");
  }

  updateSampleControl() {
    const field = this.$.sampleInputField;
    field.rows = Math.min(4, field.value.split("\n").length);
    const button = this.$.btnSampleInput;
    button.classList.toggle("hidden", !field.value && !this.sampleForTask());
    button.textContent = field.value ? this.ui.useLive : this.ui.useSample;
  }

  syncSampleInputBar() {
    const task = this.editorTarget === "playground" ? null : this.getActiveTask(this.getCurrentLesson());
    this.$.sampleInputWrap.classList.toggle("hidden", Boolean(task && !task.usesInput));
    // Live input is the default. Only the learner can opt in to prefilled answers.
    this.$.sampleInputField.value = this.sampleInputs.get(this.sampleInputKey()) ?? "";
    this.updateSampleControl();
    this.$.btnResetCode.textContent = task?.starterCode ? this.ui.reset : this.ui.clear;
  }

  renderSingleBlock(lesson, block, idx) {
    const rec = this.getLessonRecord(lesson.id);
    return renderSingleBlock(lesson, block, idx, {
      snippetOutputs: this.snippetOutputs,
      predictAnswers: this.predictAnswers,
      labsDone: rec.labsDone,
      ui: this.ui,
    });
  }

  buildCards24WidgetHtml() {
    const u = this.ui;
    const st = this.cards24State;
    const isLoading = Boolean(st && st.loading);
    const cardsHtml = st && st.cards
      ? st.cards.map((n) => `<span class="mini-24-card">${escapeHtml(n)}</span>`).join("")
      : `<span class="mini-24-card">?</span><span class="mini-24-card">?</span><span class="mini-24-card">?</span><span class="mini-24-card">?</span>`;
    const ansHtml = st && st.revealed && st.expr
      ? `<div class="mini-24-answer">${escapeHtml(st.expr)} = 24</div>`
      : "";
    const errHtml = st && st.error
      ? `<div class="mini-24-error">${escapeHtml(st.error)}</div>`
      : "";

    return `
      <div class="mini-24-widget">
        <div class="mini-24-head">
          <span class="mini-24-label">${escapeHtml(u.cards24Label)}</span>
        </div>
        <div class="mini-24-cards">${cardsHtml}</div>
        <div class="mini-24-actions">
          <button class="toolbar-btn" id="btn-24-deal" ${isLoading ? "disabled" : ""}>${escapeHtml(isLoading ? u.cards24Dealing : u.cards24Deal)}</button>
          <button class="toolbar-btn" id="btn-24-reveal" ${!(st && st.cards && !st.revealed && !isLoading) ? "disabled" : ""}>${escapeHtml(u.cards24Reveal)}</button>
        </div>
        ${ansHtml}
        ${errHtml}
      </div>`;
  }

  renderLessonPane() {
    const u = this.ui;
    const lesson = this.getCurrentLesson();
    const chapter = this.findLocalizedChapter(lesson);
    const rec = this.getLessonRecord(lesson.id);
    const task = this.getActiveTask(lesson);
    const idx = LESSONS.findIndex((l) => l.id === lesson.id);
    const prevLesson = idx > 0 ? this.localize(LESSONS[idx - 1]) : null;
    // The foundations are a complete course. Further study is a separate choice.
    const next = LESSONS[idx + 1];
    const nextLesson = next && isStage2(next) === isStage2(lesson) ? this.localize(next) : null;

    const beats = readingPages(lesson, this.taskMode);
    const practicePageIdx = beats.length;
    const viewAll = Boolean(rec.viewAll);
    const currentPage = this.getCurrentPage(lesson, beats.length);
    const onPractice = currentPage === practicePageIdx;

    // Save the actual disclosure state before replacing the pane, even if its
    // asynchronous toggle event has not fired yet.
    const previousSyntax = this.$.lessonContent.querySelector("[data-syntax-key]");
    if (previousSyntax) this.syntaxOpen.set(previousSyntax.dataset.syntaxKey, previousSyntax.open);

    const buildPracticeBlock = (withDivider) => {
      const specsHtml = task.specs.map((s) => `<li>${s}</li>`).join("");
      const sampleFilesHtml = task.sampleFiles
        ? Object.entries(task.sampleFiles)
            .map(
              ([fname, content]) => `
              <div class="io-card single">
                <div>
                  <div class="io-col-label">${escapeHtml(u.preloadedFile(fname))}</div>
                  <pre class="io-val">${escapeHtml(content)}</pre>
                </div>
              </div>`
            )
            .join("")
        : "";
      const examplesHtml = (task.examples || [])
        .map((ex, index) => {
          if (ex.kind === "format") {
            return `<div class="io-card single">
              <div><div class="io-col-label">${escapeHtml(u.outputFormatLabel)}</div><pre class="io-val">${escapeHtml(ex.output)}</pre></div>
            </div>`;
          }
          if (ex.kind === "contract") {
            return `<div class="io-card">
              <div><div class="io-col-label">${escapeHtml(u.callLabel)}</div><pre class="io-val">${escapeHtml(ex.input)}</pre></div>
              <div><div class="io-col-label">${escapeHtml(u.returnFormatLabel)}</div><pre class="io-val">${escapeHtml(ex.output)}</pre></div>
            </div>`;
          }
          if (ex.input === null || ex.input === undefined) {
            return `<div class="io-card single">
              <div><div class="io-col-label">${escapeHtml(u.outputFormatLabel)}</div><pre class="io-val">${escapeHtml(ex.output)}</pre></div>
            </div>`;
          }
          const call = task.syntax && !task.usesInput;
          const fill = call
            ? `<button type="button" class="use-example" data-run-example="${index}">${escapeHtml(u.runExample)}</button>
               <button type="button" class="use-example" data-step-example="${index}">${escapeHtml(u.step)}</button>`
            : task.syntax && task.usesInput && ex.input !== ""
            ? `<button type="button" class="use-example" data-use-example="${index}">${escapeHtml(u.useSample)}</button>` : "";
          return `<div class="io-card">
            <div><div class="io-col-label">${escapeHtml(call ? u.callLabel : u.sampleInputLabel)} ${fill}</div><pre class="io-val">${escapeHtml(ex.input)}</pre></div>
            <div><div class="io-col-label">${escapeHtml(call ? u.resultLabel : u.sampleOutputLabel)}</div><pre class="io-val">${escapeHtml(ex.output)}</pre></div>
          </div>`;
        })
        .join("");
      const ioBlockHtml = (sampleFilesHtml || examplesHtml)
        ? `<div class="io-examples">${sampleFilesHtml}${examplesHtml}</div>`
        : "";

      const hintsHtml = this.buildHintsHtml(lesson, task);
      const widgetHtml = task.widget === "cards24" ? this.buildCards24WidgetHtml() : "";
      const isPassed = this.taskMode === "variant" ? rec.variantVerified : rec.verified;
      const passedHtml = isPassed ? this.buildPassedHtml(lesson, rec, nextLesson) : "";

      const switchLink =
        this.taskMode === "variant"
          ? `<button class="practice-switch-link" id="btn-switch-task">${escapeHtml(u.backToMain)}</button>`
          : lesson.variant
          ? `<button class="practice-switch-link" id="btn-switch-task">${escapeHtml(lesson.mainPages ? lesson.variant.title + " →" : rec.variantPassed ? u.extraProblemDone : u.extraProblem)}</button>`
          : "";

      const previousCode = this.taskMode === "variant" ? rec.previousVariantCode : rec.previousCode;
      const archive = previousCode ? `<details class="previous-draft">
        <summary>${escapeHtml(u.previousDraft)}</summary><pre>${escapeHtml(previousCode)}</pre>
      </details>` : "";
      const headingPrefix = lesson.isMiniProgram && this.taskMode === "main" ? u.miniProgramPrefix : u.practicePrefix;
      const pinHtml = lesson.pin ? `<div class="lesson-pin">${lesson.pin}</div>` : "";
      // Reviews and projects start with just the problem; syntax remains one click away.
      const focused = lesson.body.length > 0 && !lesson.isMiniProgram && !task.starterCode;
      const syntaxKey = `${lesson.id}:${this.taskMode}`;
      const expanded = this.syntaxOpen.get(syntaxKey) ?? focused;
      const syntaxHtml = task.syntax ? `
        <details class="syntax-example" data-syntax-key="${escapeHtml(syntaxKey)}"${expanded ? " open" : ""}>
          <summary>${escapeHtml(u.syntaxExample)}</summary>
          <pre>${escapeHtml(task.syntax)}</pre>
          ${task.syntaxOutput != null ? `<dl class="syntax-io">
            ${task.syntaxInputs?.length ? `<dt>${escapeHtml(u.sampleInputLabel)}</dt><dd>${escapeHtml(task.syntaxInputs.join("\n"))}</dd>` : ""}
            <dt>${escapeHtml(u.printedOutput)}</dt><dd>${escapeHtml(task.syntaxOutput)}</dd>
          </dl>` : ""}
          <div>${task.syntaxNote}</div>
        </details>` : "";

      return `
        ${withDivider ? `<hr class="section-divider">` : ""}
        <div class="practice-heading">
          <h2 class="practice-title">${escapeHtml(headingPrefix)}${escapeHtml(task.title)}</h2>
          ${switchLink}
        </div>
        ${pinHtml}
        <div class="prose"><p>${task.prompt}</p></div>
        <ul class="task-specs">${specsHtml}</ul>
        ${ioBlockHtml}
        ${syntaxHtml}
        ${widgetHtml}
        ${hintsHtml}
        ${archive}
        ${passedHtml}`;
    };

    let stageHtml = "";
    let pageNavHtml = "";
    if (viewAll) {
      const allBeatsHtml = beats
        .map((beat, index) => `<section data-reading-page="${index}">${beat.map((entry) =>
          this.renderSingleBlock(lesson, entry.block, entry.idx)).join("")}</section>`)
        .join("");
      stageHtml = `<div class="prose">${allBeatsHtml}</div>${buildPracticeBlock(true)}`;
    } else if (onPractice) {
      stageHtml = `<div class="page-stage">${buildPracticeBlock(false)}</div>`;
      if (beats.length > 0) {
        pageNavHtml = `
          <div class="page-nav-row">
            <button class="page-nav-btn" id="btn-page-prev">${escapeHtml(u.backBtn)}</button>
            <span></span>
          </div>`;
      }
    } else {
      const activeBeat = beats[currentPage] || [];
      const beatHtml = activeBeat.map((entry) => this.renderSingleBlock(lesson, entry.block, entry.idx)).join("");
      const nextLabel = currentPage === beats.length - 1 ? u.practiceNextBtn : u.nextBtn;
      stageHtml = `<div class="page-stage"><div class="prose">${beatHtml}</div></div>`;
      pageNavHtml = `
        <div class="page-nav-row">
          ${currentPage > 0 ? `<button class="page-nav-btn" id="btn-page-prev">${escapeHtml(u.backBtn)}</button>` : `<span></span>`}
          <button class="page-nav-btn primary" id="btn-page-next">${escapeHtml(nextLabel)}</button>
        </div>`;
    }

    // Minimal inline step switcher (1 · 2 · Practice) + quiet All/Paged toggle (hidden when lesson has no reading pages)
    let topControlsHtml = "";
    if (beats.length > 0) {
      const stepPillsHtml =
        beats
          .map(
            (_, bi) =>
              `<button class="page-step-pill ${!viewAll && currentPage === bi ? "active" : ""}" data-goto-page="${bi}">${bi + 1}</button>`
          )
          .join("") +
        `<button class="page-step-pill ${!viewAll && onPractice ? "active" : ""}" data-goto-page="${practicePageIdx}">${escapeHtml(u.practiceTab)}</button>`;
      const viewToggleHtml = `<button class="lesson-expand-btn" id="btn-toggle-view-all">${escapeHtml(viewAll ? u.pagedBtn : u.allBtn)}</button>`;
      topControlsHtml = `
        <div class="lesson-top-controls">
          <div class="page-steps" role="tablist" aria-label="Lesson pages">${stepPillsHtml}</div>
          <span class="top-ctrl-sep">·</span>
          ${viewToggleHtml}
        </div>`;
    }

    const chapterEyebrow = `${isStage2(lesson) ? "Stage 2 · " : ""}${u.chapterPrefix(chapter.number)}: ${chapter.title} · ${lesson.number}`;

    this.$.lessonContent.innerHTML = `
      <div class="lesson-top-row${viewAll ? " reading-tools" : ""}">
        <div class="lesson-chapter-tag">${escapeHtml(chapterEyebrow)}
          <button class="bookmark-btn" id="btn-bookmark" aria-pressed="${Boolean(rec.bookmarked)}">${escapeHtml(rec.bookmarked ? u.saved : u.saveReview)}</button>
        </div>
        ${topControlsHtml}
      </div>
      <h1 class="lesson-title">${escapeHtml(lesson.mainPages && this.taskMode === "variant" ? task.title : lesson.title)}</h1>
      ${lesson.mainPages && this.taskMode === "variant" && !viewAll && !onPractice
        ? `<button class="practice-switch-link" id="btn-switch-task">${escapeHtml(u.backToMain)}</button>` : ""}
      ${stageHtml}
      ${pageNavHtml}

      <div class="lesson-footer-nav">
        ${prevLesson ? `<button class="lesson-nav-link" id="btn-prev-lesson">← ${escapeHtml(this.localizedLessonLabel(prevLesson))} ${escapeHtml(prevLesson.title)}</button>` : `<span></span>`}
        ${nextLesson ? `<button class="lesson-nav-link" id="btn-next-lesson">${escapeHtml(this.localizedLessonLabel(nextLesson))} ${escapeHtml(nextLesson.title)} →</button>` : `<button class="lesson-nav-link" id="btn-all-curriculum">${escapeHtml(u.curriculumArrow)}</button>`}
      </div>
    `;

    this.bindLessonEvents(lesson, beats.length, prevLesson, nextLesson);
  }

  buildHintsHtml(lesson, task) {
    const u = this.ui;
    const key = `${lesson.id}:${this.taskMode}`;
    const shownCount = this.hintLevel[key] || 0;
    const showSol = Boolean(this.solutionOpen[key]);
    const totalHints = (task.hints || []).length;

    let boxesHtml = "";
    for (let i = 0; i < shownCount && i < totalHints; i++) {
      boxesHtml += `
        <div class="hint-box">
          <div class="hint-box-label">${escapeHtml(u.hintLabel(i + 1))}</div>
          <div>${task.hints[i]}</div>
        </div>`;
    }

    if (showSol && task.solution) {
      const explain = (task.solution.explain || []).map((li) => `<li>${li}</li>`).join("");
      boxesHtml += `
        <div class="hint-box">
          <div class="hint-box-header">
            <div class="hint-box-label">${escapeHtml(u.solutionLabel)}</div>
            <button type="button" class="hint-collapse-btn" id="btn-collapse-solution">${escapeHtml(u.collapseBtn)}</button>
          </div>
          <pre>${escapeHtml(task.solution.code)}</pre>
          ${explain ? `<ul class="solution-explain">${explain}</ul>` : ""}
        </div>`;
    }

    const nextHintBtn =
      shownCount < totalHints
        ? `<button type="button" class="hint-btn" id="btn-next-hint">${escapeHtml(shownCount === 0 ? u.showHint : u.nextHint(shownCount, totalHints))}</button>`
        : "";

    const hideHintsBtn =
      shownCount > 0
        ? `<button type="button" class="hint-btn${shownCount < totalHints ? " subtle" : ""}" id="btn-hide-hints">${escapeHtml(u.hideHints(shownCount))}</button>`
        : "";

    const solBtn = task.solution
      ? `<button type="button" class="hint-btn subtle" id="btn-toggle-solution">${escapeHtml(showSol ? u.hideSolution : u.showSolution)}</button>`
      : "";

    return `
      <div class="hint-area">
        ${boxesHtml ? `<div class="revealed-hints">${boxesHtml}</div>` : ""}
        <div class="hint-actions">${nextHintBtn}${hideHintsBtn}${solBtn}</div>
      </div>`;
  }

  buildPassedHtml(lesson, rec, nextLesson) {
    const u = this.ui;
    const tips = (this.taskMode === "variant" ? rec.variantStyleTips : rec.lastStyleTips) || [];
    const tipHtml = tips.length
      ? tips.map((t) => `<p class="passed-note">${formatInlineBackticks(t)}</p>`).join("")
      : "";

    const reflection = this.getActiveTask(lesson).reflection;
    const extraBtn =
      this.taskMode === "main" && lesson.variant && !rec.variantPassed
        ? `<button class="toolbar-btn" id="btn-try-variant">${escapeHtml(u.practiceOneMore)}</button>`
        : `<span></span>`;

    const nextBtn = nextLesson
      ? `<button class="primary-btn" id="btn-postpass-next">${escapeHtml(u.nextPrefix)}${escapeHtml(this.localizedLessonLabel(nextLesson))} ${escapeHtml(nextLesson.title)} →</button>`
      : `<button class="primary-btn" id="btn-postpass-roadmap">${escapeHtml(u.viewCurriculum)}</button>`;

    return `
      <div class="passed-box">
        <div class="passed-title">${escapeHtml(u.passedTitle)}</div>
        ${reflection ? `<details class="passed-note reflection">
          <summary>${reflection[0]}</summary>
          <p>${reflection[1]}</p>
        </details>` : ""}
        ${tipHtml}
        <div class="passed-actions">
          ${extraBtn}
          ${nextBtn}
        </div>
      </div>`;
  }

  async dealCards24() {
    if (this.isRunning) return;
    const u = this.ui;
    const userCode = this.editor.getValue();
    if (!userCode.trim()) {
      this.cards24State = { cards: null, expr: null, revealed: false, error: u.cards24WriteFirst };
      this.renderLessonPane();
      return;
    }
    this.cards24State = { ...(this.cards24State || {}), loading: true, error: null };
    this.renderLessonPane();
    const revision = this.bufferRevision;
    this.setRunningState(true);
    try {
      const driver =
        userCode +
        `\n\nimport json as _pf_json\n_pf_cards, _pf_expr = deal_24()\nprint("__PYFORGE_24__" + _pf_json.dumps({"cards": list(_pf_cards), "expr": _pf_expr}))\n`;
      const res = await this.runner.run(driver, []);
      if (revision !== this.bufferRevision) return;
      if (!res.ok) {
        this.cards24State = {
          cards: null,
          expr: null,
          revealed: false,
          loading: false,
          error: res.error ? `${res.error.type}: ${res.error.message}` : u.cards24Failed,
        };
      } else {
        const markerLine = res.stdout
          .split("\n")
          .reverse()
          .find((l) => l.startsWith("__PYFORGE_24__"));
        if (!markerLine) {
          this.cards24State = { cards: null, expr: null, revealed: false, loading: false, error: u.cards24BadReturn };
        } else {
          const parsed = JSON.parse(markerLine.slice("__PYFORGE_24__".length));
          this.cards24State = { cards: parsed.cards, expr: parsed.expr, revealed: false, loading: false, error: null };
        }
      }
    } catch (err) {
      if (revision !== this.bufferRevision) return;
      this.cards24State = { cards: null, expr: null, revealed: false, loading: false, error: err.message };
    } finally {
      this.setRunningState(false);
      if (this.cards24State?.loading) this.cards24State = null;
      if (this.state.currentLessonId === "6.5") this.renderLessonPane();
    }
  }

  bindLessonEvents(lesson, totalBeats, prevLesson, nextLesson) {
    const rec = this.getLessonRecord(lesson.id);
    document.getElementById("btn-bookmark").addEventListener("click", (e) => {
      rec.bookmarked = !rec.bookmarked;
      e.currentTarget.textContent = rec.bookmarked ? this.ui.saved : this.ui.saveReview;
      e.currentTarget.setAttribute("aria-pressed", String(rec.bookmarked));
      this.saveState();
      this.renderSidebar();
    });
    const goToPage = (pageIdx) => {
      rec.viewAll = false;
      rec.page = Math.min(Math.max(0, pageIdx), totalBeats);
      this.saveState();
      this.renderLessonPane();
      this.$.lessonPane.scrollTop = 0;
    };

    document.getElementById("btn-page-prev")?.addEventListener("click", () => {
      goToPage(this.getCurrentPage(lesson, totalBeats) - 1);
    });

    document.getElementById("btn-page-next")?.addEventListener("click", () => {
      goToPage(this.getCurrentPage(lesson, totalBeats) + 1);
    });

    this.$.lessonContent.querySelectorAll("[data-goto-page]").forEach((btn) => {
      btn.addEventListener("click", () => goToPage(Number(btn.dataset.gotoPage)));
    });

    document.getElementById("btn-toggle-view-all")?.addEventListener("click", () => {
      // Keep the same passage in view when switching reading modes.
      const pane = this.$.lessonPane;
      if (rec.viewAll) {
        const top = this.$.lessonContent.querySelector(".lesson-top-row").getBoundingClientRect().bottom;
        const sections = [...this.$.lessonContent.querySelectorAll("[data-reading-page], .practice-heading")];
        const firstVisible = sections.findIndex((el) => el.getBoundingClientRect().bottom > top + 24);
        rec.page = firstVisible < 0 ? totalBeats : firstVisible;
      }
      rec.viewAll = !rec.viewAll;
      this.saveState();
      this.renderLessonPane();
      pane.scrollTop = 0;
      if (rec.viewAll && rec.page > 0) {
        const selector = rec.page === totalBeats ? ".practice-heading" : `[data-reading-page="${rec.page}"]`;
        const target = this.$.lessonContent.querySelector(selector);
        if (target) {
          const tools = this.$.lessonContent.querySelector(".lesson-top-row");
          pane.scrollTop = target.getBoundingClientRect().top - pane.getBoundingClientRect().top - tools.offsetHeight - 12;
        }
      }
    });

    this.$.lessonContent.querySelectorAll("[data-retry-predict]").forEach((btn) => {
      btn.addEventListener("click", () => {
        delete this.predictAnswers[`${lesson.id}:${btn.dataset.retryPredict}`];
        this.renderLessonPane();
      });
    });

    this.$.lessonContent.querySelectorAll("[data-predict-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const blockIdx = Number(btn.dataset.predictIdx);
        const optIdx = Number(btn.dataset.optIdx);
        this.predictAnswers[`${lesson.id}:${blockIdx}`] = optIdx;
        this.renderLessonPane();
      });
    });

    this.$.lessonContent.querySelectorAll("[data-lab-copy]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const cmd = btn.dataset.labCopy || "";
        try {
          await navigator.clipboard.writeText(cmd);
        } catch {
          const code = btn.closest(".lab-cmd-row")?.querySelector("pre");
          if (code) window.getSelection()?.selectAllChildren(code);
          btn.textContent = this.ui.copyManually;
          setTimeout(() => { btn.textContent = this.ui.copy; }, 1800);
          return;
        }
        const orig = btn.textContent;
        btn.textContent = this.ui.copied;
        btn.classList.add("copied");
        setTimeout(() => {
          btn.textContent = orig;
          btn.classList.remove("copied");
        }, 1200);
      });
    });

    this.$.lessonContent.querySelectorAll("[data-lab-check]").forEach((input) => {
      input.addEventListener("change", () => {
        const labId = input.dataset.labCheck;
        const rec = this.getLessonRecord(lesson.id);
        rec.labsDone[labId] = input.checked;
        this.saveState();
        this.renderTopbar();
        this.renderSidebar();
        this.renderLessonPane();
      });
    });

    this.$.lessonContent.querySelectorAll("[data-try-block]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.tryBlock);
        const block = lesson.body[idx];
        if (!block) return;
        const draft = this.state.playgroundCode;
        const previous = playgroundExample(this.state);
        if (draft.trim() && draft !== PLAYGROUND_STARTER && draft !== previous?.code &&
            draft !== block.code && !confirm(this.ui.confirmReplacePlayground)) return;
        this.state.playgroundCode = block.code;
        this.state.playgroundExample = { lessonId: lesson.id, idx };
        this.sampleInputs.delete("playground");
        this.saveState();
        this.editorTarget = "lesson"; // force setViewMode("playground") to load the new snippet
        this.setViewMode("playground");
      });
    });

    this.$.lessonContent.querySelectorAll("[data-run-block]").forEach((btn) => {
      btn.addEventListener("click", () => this.runSnippet(lesson, Number(btn.dataset.runBlock)));
    });
    this.$.lessonContent.querySelectorAll("[data-snippet-form]").forEach((form) => {
      const input = form.querySelector("input");
      const waiting = this.snippetOutputs[`${lesson.id}:${form.dataset.snippetForm}`];
      input.value = waiting.draft || "";
      input.addEventListener("input", () => { waiting.draft = input.value; });
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        const idx = Number(form.dataset.snippetForm);
        const st = this.snippetOutputs[`${lesson.id}:${idx}`];
        if (st?.state === "waiting") {
          this.runSnippet(lesson, idx, [...st.inputs, input.value], st.seed);
        }
      });
    });

    document.getElementById("btn-24-deal")?.addEventListener("click", () => this.dealCards24());
    document.getElementById("btn-24-reveal")?.addEventListener("click", () => {
      if (this.cards24State) {
        this.cards24State.revealed = true;
        this.renderLessonPane();
      }
    });

    document.getElementById("btn-switch-task")?.addEventListener("click", () => {
      this.openLesson(lesson.id, this.taskMode === "variant" ? "main" : "variant");
    });

    this.$.lessonContent.querySelectorAll("[data-use-example]").forEach((button) => {
      button.disabled = Boolean(this.interactiveSession || this.isRunning);
      button.addEventListener("click", () => {
        const field = this.$.sampleInputField;
        field.value = this.getActiveTask(lesson).examples[Number(button.dataset.useExample)].input;
        field.dispatchEvent(new Event("input"));
        field.focus();
      });
    });

    this.$.lessonContent.querySelectorAll("[data-run-example], [data-step-example]").forEach((button) => {
      button.disabled = Boolean(this.interactiveSession || this.isRunning);
      button.addEventListener("click", () => {
        const { runExample, stepExample } = button.dataset;
        const example = this.getActiveTask(lesson).examples[Number(runExample ?? stepExample)].input;
        if (stepExample !== undefined) this.startStepTrace(null, "", { example });
        else this.runCode(example);
      });
    });

    document.getElementById("btn-next-hint")?.addEventListener("click", () => {
      const key = `${lesson.id}:${this.taskMode}`;
      this.hintLevel[key] = (this.hintLevel[key] || 0) + 1;
      this.renderLessonPane();
      this.$.lessonContent.querySelector(".hint-actions")?.scrollIntoView({ block: "nearest" });
    });

    document.getElementById("btn-hide-hints")?.addEventListener("click", () => {
      const key = `${lesson.id}:${this.taskMode}`;
      this.hintLevel[key] = 0;
      this.renderLessonPane();
    });

    document.getElementById("btn-toggle-solution")?.addEventListener("click", () => {
      const key = `${lesson.id}:${this.taskMode}`;
      this.solutionOpen[key] = !this.solutionOpen[key];
      this.renderLessonPane();
      document.getElementById("btn-collapse-solution")?.closest(".hint-box")?.scrollIntoView({ block: "nearest" });
    });

    document.getElementById("btn-collapse-solution")?.addEventListener("click", () => {
      const key = `${lesson.id}:${this.taskMode}`;
      this.solutionOpen[key] = false;
      this.renderLessonPane();
    });

    document.getElementById("btn-try-variant")?.addEventListener("click", () => this.openLesson(lesson.id, "variant"));
    document.getElementById("btn-postpass-next")?.addEventListener("click", () => {
      if (nextLesson) this.openLesson(nextLesson.id);
    });
    document.getElementById("btn-postpass-roadmap")?.addEventListener("click", () => this.setViewMode("roadmap"));
    document.getElementById("btn-prev-lesson")?.addEventListener("click", () => {
      if (prevLesson) this.openLesson(prevLesson.id);
    });
    document.getElementById("btn-next-lesson")?.addEventListener("click", () => {
      if (nextLesson) this.openLesson(nextLesson.id);
    });
    document.getElementById("btn-all-curriculum")?.addEventListener("click", () => this.setViewMode("roadmap"));
  }

  async runSnippet(lesson, idx, inputs = [], seed = Math.floor(Math.random() * 2147483647)) {
    const block = lesson.body[idx];
    const key = `${lesson.id}:${idx}`;
    const pending = { state: "pending", text: this.ui.running };
    this.snippetOutputs[key] = pending;
    this.renderLessonPane();
    let output;
    try {
      const res = await this.runner.run(block.code, inputs, block.files || null, { interactive: true, seed });
      if (res.awaitingInput) {
        output = { state: "waiting", text: res.stdout, echoes: res.echoes, prompt: res.inputPrompt, inputs, seed };
      } else if (res.ok) {
        const images = res.images || [];
        output = { state: "ok", text: res.stdout || (images.length ? "" : this.ui.noOutput), echoes: res.echoes, images };
      } else {
        output = { state: "error", text: res.error?.traceback || this.ui.runSnippetError };
      }
    } catch (err) {
      output = { state: "error", text: err.message };
    }
    if (this.snippetOutputs[key] !== pending) return;
    this.snippetOutputs[key] = output;
    if (this.state.currentLessonId !== lesson.id) return;
    this.renderLessonPane();
    if (output.state === "waiting" && this.viewMode === "lesson") {
      document.getElementById(`snippet-input-${idx}`)?.focus();
    }
  }

  parseSampleInputs() {
    const raw = this.$.sampleInputField.value;
    if (raw === "") return [];
    // Pasted lines are literal inputs, including any embedded pipes or whitespace.
    if (raw.includes("\n")) return raw.replace(/\n$/, "").split("\n");
    if (!raw.includes("|")) return [raw];
    const parts = raw.split("|");
    return parts.map((part, idx) => {
      let s = part;
      if (idx > 0 && s.startsWith(" ")) s = s.slice(1);
      if (idx < parts.length - 1 && s.endsWith(" ")) s = s.slice(0, -1);
      return s;
    });
  }

  setRunningState(running) {
    this.isRunning = running;
    this.$.btnRun.disabled = running;
    this.$.btnStep.disabled = running;
    this.$.btnCheck.disabled = running;
    const waiting = !running && this.interactiveSession;
    this.$.lessonContent.querySelectorAll("[data-use-example], [data-run-example], [data-step-example]").forEach((button) => {
      button.disabled = Boolean(running || waiting);
    });
    this.$.sampleInputWrap.classList.toggle("suspended", Boolean(waiting));
    this.$.inputPosition.classList.toggle("hidden", !waiting);
    if (waiting) {
      this.$.inputPosition.textContent = this.ui.inputPosition(waiting.inputs.length + 1, waiting.line);
    }
    this.$.btnStop.classList.toggle("hidden", !running && !waiting);
    this.$.pyStatus.querySelector(".status-label").textContent = this.interactiveSession && !running
      ? this.ui.waitingForInput : translateRuntimeStatus(this._lastStatus.label, this.state.lang);
  }

  switchOutputTab(tabName) {
    document.querySelectorAll(".output-tab").forEach((t) => {
      t.classList.toggle("active", t.dataset.tab === tabName);
    });
    this.$.panelConsole.classList.toggle("active", tabName === "console");
    this.$.panelTests.classList.toggle("active", tabName === "tests");
    this.$.panelVisual.classList.toggle("active", tabName === "visual");
    const body = this.$.panelConsole.parentElement;
    body.scrollTop = tabName === "console" && this.interactiveSession ? body.scrollHeight : 0;
  }

  renderEmptyConsole() {
    const u = this.ui;
    const text = this.editorTarget === "playground" ? u.emptyConsolePlayground
      : this.getActiveTask(this.getCurrentLesson()).usesInput ? u.emptyConsoleInput : u.emptyConsoleLesson;
    this.$.panelConsole.innerHTML = `<div class="empty-output">${text}</div>`;
  }

  clearOutput() {
    this.bufferRevision++;
    const u = this.ui;
    this.interactiveSession = null;
    this.setRunningState(this.isRunning);
    this.exitStepMode();
    this.editor.clearErrorLine();
    this.renderEmptyConsole();
    this.$.panelTests.innerHTML = `<div class="empty-output">${u.emptyTests}</div>`;
    this.$.testBadge.classList.add("hidden");
    this.clearPlot();
    this.switchOutputTab("console");
  }

  clearPlot() {
    this.$.panelVisual.replaceChildren();
    this.$.tabVisual.classList.add("hidden");
    this.$.visualBadge.classList.add("hidden");
  }

  /* ---------- Step-by-Step Tracer ---------- */

  exitStepMode() {
    if (this.traceState) {
      this.traceState = null;
      this.editor.clearStepLine();
    }
  }

  async startStepTrace(test = null, caseInput = "", session = null) {
    if (this.isRunning) return;
    this.interactiveSession = null;
    this.setRunningState(false);
    this.exitStepMode();
    const code = this.editor.getValue();
    this.editor.clearErrorLine();
    this.switchOutputTab("console");

    if (!code.trim()) {
      this.$.panelConsole.innerHTML = `<div class="empty-output">${escapeHtml(this.ui.writeCodeFirst)}</div>`;
      return;
    }

    const revision = this.bufferRevision;
    this.setRunningState(true);
    try {
      const files =
        this.viewMode === "lesson"
          ? this.getActiveTask(this.getCurrentLesson()).sampleFiles || null
          : playgroundExample(this.state)?.files || null;
      const inputs = session?.inputs ?? (test ? test.inputs ?? [] : this.parseSampleInputs());
      const seed = session?.seed ?? Math.floor(Math.random() * 2147483647);
      const res = await this.runner.trace(
        code, inputs, test ? test.files ?? null : files,
        test ? {
          mockChoice: test.mockChoice, mockRandint: test.mockRandint, injectVars: test.injectVars,
          call: test.call, args: test.args, argsPy: test.argsPy, kwargs: test.kwargs,
        } : { interactive: true, seed, example: session?.example }
      );
      if (revision !== this.bufferRevision) return;
      if (res.awaitingInput) {
        this.interactiveSession = { trace: true, seed, inputs, example: session?.example, line: res.inputLine };
        this.renderConsoleOutput(res, session?.example);
        return;
      }
      if (!res.steps || res.steps.length === 0) {
        this.renderConsoleOutput({ ok: false, stdout: "", error: res.error });
        if (res.error?.line) this.editor.setErrorLine(res.error.line);
        return;
      }
      this.traceState = {
        steps: res.steps,
        caseInput,
        example: session?.example,
        exampleResult: res.exampleResult,
        index: 0,
        truncated: res.truncated,
        onlyDefs: Boolean(res.onlyDefs),
        error: res.error,
      };
      this.renderStepView();
    } catch (err) {
      if (revision !== this.bufferRevision) return;
      this.$.panelConsole.innerHTML = `<div class="error-card"><div class="error-diagnosis"><strong>${escapeHtml(err.name === "TimeoutError" ? this.ui.timeLimit : this.ui.stepError)}</strong> — ${escapeHtml(err.message)}</div></div>`;
    } finally {
      this.setRunningState(false);
    }
  }

  renderStepView() {
    if (!this.traceState) return;
    const u = this.ui;
    const { steps, index, truncated, onlyDefs, error, caseInput, example, exampleResult } = this.traceState;
    const step = steps[index];
    const prevStep = steps.findLast((s, i) => i < index && s.frameId === step.frameId);
    const isLast = index === steps.length - 1;

    this.editor.setStepLine(step.line);

    const prevMap = new Map();
    if (prevStep) {
      for (const v of prevStep.vars) prevMap.set(v.name, v.value);
    }

    const varsRows = step.vars.length
      ? `<table class="step-vars-table">${step.vars
          .map((v) => {
            const changed = prevStep && prevMap.get(v.name) !== v.value;
            const before = changed && prevMap.has(v.name)
              ? `<span class="step-before">${escapeHtml(prevMap.get(v.name))} → </span>` : "";
            return `<tr class="${changed ? "step-var-changed" : ""}"><td class="step-var-name">${escapeHtml(v.name)}</td><td>${before}${escapeHtml(v.value)}</td><td class="step-var-type">${escapeHtml(v.type)}</td></tr>`;
          })
          .join("")}</table>`
      : `<div class="empty-output">${escapeHtml(u.noLocalVarsYet)}</div>`;

    const retHtml =
      step.returnVal !== null && step.returnVal !== undefined
        ? `<div style="margin-top:6px;font-family:var(--font-mono);font-size:12px;color:var(--green);">${escapeHtml(u.returnsLabel(step.returnVal))}</div>`
        : "";

    const outHtml = step.stdout
      ? `<pre class="console-pre">${escapeHtml(step.stdout)}</pre>`
      : `<div class="empty-output">${escapeHtml(u.noOutputYet)}</div>`;

    let phaseLabel = step.entering ? u.stepEntry(step.line, step.scope) : u.stepPhaseLine(step.line, step.scope);
    if (step.event === "return" && step.scope === "main") {
      phaseLabel = u.stepPhaseDone(step.line);
    } else if (step.event === "return") {
      phaseLabel = u.stepPhaseReturn(step.line, step.scope);
    }

    const defsTip = onlyDefs ? `<div class="step-tip">${u.onlyDefsTip}</div>` : "";

    const tailNote =
      isLast && error
        ? `<div class="error-card" style="margin-top:10px;"><div class="error-diagnosis"><strong>${escapeHtml(error.type)}</strong>${error.line ? ` <button class="error-line-btn" data-goto-line="${error.line}" title="${escapeHtml(u.jumpToLine(error.line))}">${escapeHtml(u.lineParen(error.line))}</button>` : ""} — ${escapeHtml(this.diagnosis(error))}</div><pre class="error-traceback">${escapeHtml(error.traceback)}</pre></div>`
        : isLast && truncated
        ? `<div class="empty-output" style="margin-top:8px;">${escapeHtml(u.traceTruncated(steps.length))}</div>`
        : "";

    this.$.panelConsole.innerHTML = `
      <div class="step-bar">
        <span class="step-bar-info">${escapeHtml(u.stepInfo(index + 1, steps.length, phaseLabel))}</span>
        <div class="step-bar-controls">
          <button class="toolbar-btn" id="btn-step-prev" ${index === 0 ? "disabled" : ""}>${escapeHtml(u.stepPrev)}</button>
          <button class="primary-btn" id="btn-step-next" ${isLast ? "disabled" : ""}>${escapeHtml(u.stepNext)}</button>
          <button class="toolbar-btn" id="btn-step-exit">${escapeHtml(u.stepExit)}</button>
        </div>
      </div>
      ${caseInput || example ? `<pre class="step-case">${escapeHtml(caseInput || example)}</pre>` : ""}
      ${isLast && exampleResult != null ? `<pre class="example-result">${escapeHtml(u.actualResult)}: ${escapeHtml(exampleResult)}</pre>` : ""}
      <div class="step-grid">
        <div class="step-card">
          <div class="step-card-title">${escapeHtml(u.variablesTitle(step.scope))}</div>
          ${varsRows}
          ${retHtml}
        </div>
        <div class="step-card">
          <div class="step-card-title">${escapeHtml(u.outputSoFar)}</div>
          ${outHtml}
        </div>
      </div>
      ${defsTip}
      ${tailNote}
    `;

    document.getElementById("btn-step-prev")?.addEventListener("click", () => {
      if (this.traceState && this.traceState.index > 0) {
        this.traceState.index--;
        this.renderStepView();
      }
    });
    document.getElementById("btn-step-next")?.addEventListener("click", () => {
      if (this.traceState && this.traceState.index < this.traceState.steps.length - 1) {
        this.traceState.index++;
        this.renderStepView();
      }
    });
    document.getElementById("btn-step-exit")?.addEventListener("click", () => {
      this.exitStepMode();
      this.renderEmptyConsole();
      if (caseInput) this.switchOutputTab("tests");
    });
  }

  /* ---------- Run & Check ---------- */

  async runCode(example = "") {
    if (this.isRunning) return;
    this.interactiveSession = null;
    this.setRunningState(false);
    this.exitStepMode();
    const code = this.editor.getValue();
    this.editor.clearErrorLine();
    this.switchOutputTab("console");

    if (!code.trim()) {
      this.$.panelConsole.innerHTML = `<div class="empty-output">${escapeHtml(this.ui.writeCodeFirst)}</div>`;
      return;
    }

    const files =
      this.viewMode === "lesson"
        ? this.getActiveTask(this.getCurrentLesson()).sampleFiles || null
        : playgroundExample(this.state)?.files || null;
    const initialInputs = this.parseSampleInputs();
    const seed = Math.floor(Math.random() * 2147483647);

    this.clearPlot();
    this.$.panelConsole.innerHTML = `<div class="empty-output">${escapeHtml(this.ui.running)}</div>`;
    await this._executeInteractiveTurn({ code, files, seed, example, inputs: initialInputs });
  }

  async _executeInteractiveTurn(session) {
    const revision = this.bufferRevision;
    this.editor.clearStepLine();
    this.setRunningState(true);
    try {
      const res = await this.runner.run(session.code, session.inputs, session.files, {
        interactive: true,
        seed: session.seed,
        example: session.example,
      });
      if (revision !== this.bufferRevision) return;
      if (res.awaitingInput) {
        this.interactiveSession = { ...session, line: res.inputLine };
      } else {
        this.interactiveSession = null;
      }
      this.renderConsoleOutput(res, session.example);
      if (res.images && res.images.length) {
        this.renderVisualImages(res.images);
        if (res.ok && !res.awaitingInput) {
          this.switchOutputTab("visual");
        }
      } else {
        this.clearPlot();
      }
      if (!res.ok && res.error?.line) {
        this.editor.setErrorLine(res.error.line);
      }
    } catch (err) {
      if (revision !== this.bufferRevision) return;
      this.interactiveSession = null;
      this.$.panelConsole.innerHTML = `<div class="error-card"><div class="error-diagnosis"><strong>${escapeHtml(err.name === "TimeoutError" ? this.ui.timeLimit : this.ui.notice)}</strong> — ${escapeHtml(err.message)}</div></div>`;
    } finally {
      this.setRunningState(false);
    }
  }

  diagnosis(error) {
    const entry = this.ui.diagnostics?.[error.diagnosisKey];
    if (typeof entry === "function") return entry(error.message || "");
    return entry ?? error.diagnosis;
  }

  renderConsoleOutput(res, example = "") {
    const u = this.ui;
    let html = example ? `<pre class="step-case">${escapeHtml(example)}</pre>` : "";
    if (example && res.stdout) html += `<div class="step-card-title">${escapeHtml(u.printedOutput)}</div>`;
    if (res.stdout) {
      const output = renderTranscript(res.stdout, res.echoes);
      html += `<pre class="console-pre">${output}</pre>`;
    }
    if (res.stderr) {
      html += `<pre class="console-pre" style="color:var(--red)">${escapeHtml(res.stderr)}</pre>`;
    }
    if (res.awaitingInput && this.interactiveSession) {
      this.editor.setStepLine(res.inputLine);
      html += renderInputForm(res.inputPrompt, u);
    } else if (!res.ok && res.error) {
      const lineBtn = res.error.line
        ? ` <button class="error-line-btn" data-goto-line="${res.error.line}" title="${escapeHtml(u.jumpToLine(res.error.line))}">${escapeHtml(u.lineParen(res.error.line))}</button>`
        : "";
      html += `
        <div class="error-card">
          <div class="error-diagnosis">
            <strong>${escapeHtml(res.error.type)}</strong>${lineBtn} — ${escapeHtml(this.diagnosis(res.error))}
          </div>
          <pre class="error-traceback">${escapeHtml(res.error.traceback)}</pre>
        </div>`;
    } else if (res.exampleResult != null) {
      html += `<pre class="example-result">${escapeHtml(u.actualResult)}: ${escapeHtml(res.exampleResult)}</pre>`;
    } else if (!res.stdout && !res.stderr) {
      const plotMsg =
        res.images && res.images.length ? u.renderedPlots(res.images.length) : escapeHtml(u.finishedNoOutput);
      html += `<div class="empty-output">${plotMsg}</div>`;
    }
    this.$.panelConsole.innerHTML = html;
    const outputBody = this.$.panelConsole.parentElement;
    if (outputBody) outputBody.scrollTop = res.echoes?.length ? outputBody.scrollHeight : 0;

    const form = document.getElementById("console-input-form");
    const inputEl = document.getElementById("console-live-input");
    if (form && inputEl) {
      if (outputBody) outputBody.scrollTop = outputBody.scrollHeight;
      inputEl.focus();
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        if (!this.interactiveSession || this.isRunning) return;
        const val = inputEl.value;
        const nextSession = {
          ...this.interactiveSession,
          inputs: [...this.interactiveSession.inputs, val],
        };
        if (nextSession.trace) await this.startStepTrace(null, "", nextSession);
        else await this._executeInteractiveTurn(nextSession);
      });
    }
  }

  renderVisualImages(images) {
    this.$.tabVisual.classList.remove("hidden");
    this.$.panelVisual.innerHTML = images
      .map((src) => `<img class="visual-img" src="${src}" alt="Plot output">`)
      .join("");
    this.$.visualBadge.textContent = String(images.length);
    this.$.visualBadge.className = "tab-badge pass";
    this.$.visualBadge.classList.remove("hidden");
  }

  async checkCode() {
    if (this.isRunning || this.viewMode !== "lesson") return;
    if (this.interactiveSession || this.traceState) this.clearOutput();
    const code = this.editor.getValue();
    const lesson = this.getCurrentLesson();
    const task = this.getActiveTask(lesson);
    const rec = this.getLessonRecord(lesson.id);
    const variant = this.taskMode === "variant";

    this.editor.clearErrorLine();
    this.switchOutputTab("tests");
    this.$.testBadge.classList.add("hidden");
    this.clearPlot();

    if (!code.trim()) {
      this.$.panelTests.innerHTML = `<div class="empty-output">${escapeHtml(this.ui.writeSolutionFirst)}</div>`;
      return;
    }

    this.$.panelTests.innerHTML = `<div class="empty-output">${escapeHtml(this.ui.runningTests)}</div>`;
    const revision = this.bufferRevision;
    this.setRunningState(true);
    try {
      const res = await this.runner.check(code, {
        tests: task.tests,
        astConstraints: task.astConstraints || [],
      });

      // Credit the submitted exercise, even if the learner switched tabs while Python ran.
      // Ignore results for replaced records (import/reset) or a draft edited in the meantime.
      if (this.state.lessons[lesson.id] !== rec) return;
      const saved = rec[variant ? "variantCode" : "code"] ?? task.starterCode ?? "";
      if (saved !== code) return;
      rec[variant ? "variantVerified" : "verified"] = res.allPassed;
      if (res.allPassed) {
        rec[variant ? "variantStyleTips" : "lastStyleTips"] = res.styleTips || [];
        rec[variant ? "variantPassed" : "passed"] = true;
        if (revision === this.bufferRevision) rec.page = readingPages(lesson, this.taskMode).length;
        this.renderTopbar();
        this.renderSidebar();
        if (this.viewMode === "roadmap") this.renderRoadmapView();
      }
      this.saveState();
      if (revision !== this.bufferRevision) return;
      this.renderTestResults(res);
      if (res.images && res.images.length) {
        this.renderVisualImages(res.images);
      }

      if (res.syntaxError && res.syntaxError.line) {
        this.editor.setErrorLine(res.syntaxError.line);
      } else {
        const firstErr = (res.results || []).find((r) => r.error && r.error.line);
        if (firstErr) this.editor.setErrorLine(firstErr.error.line);
      }

      if (res.allPassed) {
        this.renderLessonPane();
        const box = this.$.lessonContent.querySelector(".passed-box");
        if (box) box.scrollIntoView({ behavior: "smooth", block: "nearest" });
      } else {
        this.$.lessonContent.querySelector(".passed-box")?.remove();
      }
    } catch (err) {
      if (revision !== this.bufferRevision) return;
      this.$.panelTests.innerHTML = `<div class="error-card"><div class="error-diagnosis"><strong>${escapeHtml(err.name === "TimeoutError" ? this.ui.timeLimit : this.ui.checkError)}</strong> — ${escapeHtml(err.message)}</div></div>`;
    } finally {
      this.setRunningState(false);
    }
  }

  renderTestResults(res) {
    const u = this.ui;
    if (res.syntaxError) {
      this.$.testBadge.textContent = u.syntaxBadge;
      this.$.testBadge.className = "tab-badge fail";
      this.$.testBadge.classList.remove("hidden");
      this.$.panelTests.innerHTML = `
        <div class="error-card">
          <div class="error-diagnosis">
            <strong>${escapeHtml(res.syntaxError.type)}</strong>${res.syntaxError.line ? ` <button class="error-line-btn" data-goto-line="${res.syntaxError.line}" title="${escapeHtml(u.jumpToLine(res.syntaxError.line))}">${escapeHtml(u.lineParen(res.syntaxError.line))}</button>` : ""} — ${escapeHtml(this.diagnosis(res.syntaxError))}
          </div>
          <pre class="error-traceback">${escapeHtml(res.syntaxError.traceback)}</pre>
        </div>`;
      return;
    }

    const total = res.results.length;
    const passedCount = res.results.filter((r) => r.passed).length;

    this.$.testBadge.textContent = `${passedCount}/${total}`;
    this.$.testBadge.className = `tab-badge ${res.allPassed ? "pass" : "fail"}`;
    this.$.testBadge.classList.remove("hidden");

    let html = `
      <div class="tests-summary ${res.allPassed ? "pass" : "fail"}">
        ${escapeHtml(res.allPassed ? u.allTestsPassed : u.someTestsPassed(passedCount, total))}
      </div>`;

    if (res.constraintError) {
      html += `
        <div class="error-card" style="margin-bottom:10px;">
          <div class="error-diagnosis"><strong>${escapeHtml(u.note)}</strong> — ${formatInlineBackticks(res.constraintError)}</div>
        </div>`;
    }

    html += `<div class="test-case-list">`;
    for (const [index, r] of res.results.entries()) {
      const stepCaseBtn =
        !r.passed && r.canStep
          ? `<button class="test-step-btn" data-step-case="${index}" data-case-input="${escapeHtml(r.inputDisplay || r.label)}" title="${escapeHtml(u.stepThisCaseTitle)}">${escapeHtml(u.stepThisCase)}</button>`
          : "";
      html += `<div class="test-case ${r.passed ? "pass" : "fail"}">
        <div class="test-case-head">
          <span>${escapeHtml(r.label)}</span>
          <div class="test-head-right">
            ${stepCaseBtn}
            <span class="test-status-pill ${r.passed ? "pass" : "fail"}">${escapeHtml(r.passed ? u.passPill : u.failPill)}</span>
          </div>
        </div>`;

      if (!r.passed) {
        if (r.error) {
          html += `
            <div style="padding:10px 12px;border-top:1px solid var(--border);">
              <div class="error-card" style="margin:0;">
                <div class="error-diagnosis">
                  <strong>${escapeHtml(r.error.type)}</strong>${r.error.line ? ` <button class="error-line-btn" data-goto-line="${r.error.line}" title="${escapeHtml(u.jumpToLine(r.error.line))}">${escapeHtml(u.lineParen(r.error.line))}</button>` : ""} — ${escapeHtml(this.diagnosis(r.error))}
                </div>
                <pre class="error-traceback">${escapeHtml(r.error.traceback)}</pre>
              </div>
            </div>`;
        } else {
          const inputCol = r.inputDisplay
            ? `<div><div class="diff-col-label">${escapeHtml(u.inputLabel)}</div><pre class="diff-box">${escapeHtml(r.inputDisplay)}</pre></div>`
            : "";
          const actualCol = `<div><div class="diff-col-label">${escapeHtml(u.yourOutputLabel)}</div><pre class="diff-box actual-fail">${escapeHtml(r.actual || u.emptyVal)}</pre></div>`;
          const expectedCol =
            r.expected !== null
              ? `<div><div class="diff-col-label">${escapeHtml(u.expectedShortLabel)}</div><pre class="diff-box expected-box">${escapeHtml(r.expected)}</pre></div>`
              : "";
          const reasonNote = r.reason
            ? `<div style="padding:8px 12px;border-top:1px solid var(--border);font-size:12.5px;color:var(--red);">${formatInlineBackticks(r.reason)}</div>`
            : "";
          html += `<div class="test-diff-grid">${inputCol}${actualCol}${expectedCol}</div>${reasonNote}`;
        }
      }
      html += `</div>`;
    }
    html += `</div>`;
    this.$.panelTests.innerHTML = html;
  }

  renderRoadmapView() {
    const u = this.ui;
    const roadmap = this.getRoadmap();
    const chapterCards = (chapters) => chapters.map((ch) => {
      const lessons = getLessonsByChapter(ch.id);
      const done = lessons.filter((l) => this.isLessonDone(l)).length;
      const pct = lessons.length ? Math.round((done / lessons.length) * 100) : 0;
      const mode = ch.mode ? ` · ${escapeHtml(ch.mode)}` : "";
      const project = ch.miniProgram && ch.id !== "ch8"
        ? `<p class="chapter-card-desc chapter-project">${escapeHtml(u.miniProgramLabel(ch.miniProgram))}</p>` : "";
      return `
        <div class="chapter-card available" data-open-chapter="${ch.id}">
          <div class="chapter-card-top">
            <span>${escapeHtml(u.chapterPrefix(ch.number))}${mode}</span>
            <span style="color:var(--green)">${escapeHtml(u.doneProgress(done, lessons.length))}</span>
          </div>
          <h3 class="chapter-card-title">${escapeHtml(ch.title)}</h3>
          <p class="chapter-card-desc">${escapeHtml(ch.summary)}</p>
          ${project}
          <div class="progress-bar-track"><div class="progress-bar-fill" style="width:${pct}%"></div></div>
        </div>`;
    }).join("");
    const expanded = this.$.roadmapView.querySelector("details")?.open || isStage2(this.getCurrentLesson());

    this.$.roadmapView.innerHTML = `
      <div class="page-container">
        <div class="page-header">
          <div>
            <h1 class="page-title">${escapeHtml(u.curriculum)}</h1>
            <p class="page-subtitle">${escapeHtml(u.curriculumSubtitle)}</p>
          </div>
          <button class="toolbar-btn" id="btn-back-to-lesson">${escapeHtml(u.backToLesson)}</button>
        </div>

        <div class="roadmap-group-title">${escapeHtml(u.stage1Title)}</div>
        <div class="chapter-grid">${chapterCards(roadmap.stage1)}</div>
        <details class="optional-stage" ${expanded ? "open" : ""}>
          <summary class="roadmap-group-title">${escapeHtml(u.stage2Title)}</summary>
          <div class="chapter-grid">${chapterCards(roadmap.stage2)}</div>
        </details>
      </div>`;

    document.getElementById("btn-back-to-lesson").addEventListener("click", () => this.setViewMode("lesson"));
    this.$.roadmapView.querySelectorAll("[data-open-chapter]").forEach((card) => {
      card.addEventListener("click", () => {
        const chLessons = getLessonsByChapter(card.dataset.openChapter);
        const firstIncomplete = chLessons.find((l) => !this.isLessonDone(l));
        this.openLesson((firstIncomplete || chLessons[0]).id);
      });
    });
  }

  exportProgress() {
    const blob = new Blob([JSON.stringify(this.state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "pyforge-progress.json";
    a.click();
    URL.revokeObjectURL(url);
  }

  importProgress(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const imported = JSON.parse(String(reader.result));
        if (!isProgress(imported)) {
          alert(this.ui.importInvalidJson);
          return;
        }
        if (confirm(this.ui.confirmImport)) {
          const { version, lessons, currentLessonId } = migrateState(imported);
          const nextLang = imported.lang === "zh" || imported.lang === "en" ? imported.lang : this.state.lang;
          if (nextLang === "zh" && !this.zhBundle) {
            this.zhBundle = await loadZhBundle();
          }
          this.state = {
            stateVersion: version,
            theme: imported.theme || this.state.theme,
            lang: nextLang,
            autocomplete: imported.autocomplete !== false,
            currentLessonId: LESSON_MAP.has(currentLessonId) ? currentLessonId : "1.1",
            playgroundCode: imported.playgroundCode ?? this.state.playgroundCode,
            playgroundExample: imported.playgroundExample ?? null,
            lessons,
          };
          this.saveState();
          this.hintLevel = {};
          this.solutionOpen = {};
          this.sampleInputs.clear();
          this.resetLessonFilter();
          this.predictAnswers = {};
          this.snippetOutputs = {};
          this.cards24State = null;
          this.applyTheme(this.state.theme);
          this.applyStaticLanguage();
          this.renderReferenceDrawer(this.$.refFilter.value || "");
          this.editor.setTheme(this.state.theme);
          this.editor.setAutocomplete(this.state.autocomplete);
          this.updateAutocompleteButton();
          this.openLesson(this.state.currentLessonId);
        }
      } catch {
        alert(this.ui.importInvalidJson);
      }
    };
    reader.onerror = () => alert(this.ui.importInvalidJson);
    reader.readAsText(file);
    event.target.value = "";
  }
}

const app = new PyForgeApp();
app.start();
