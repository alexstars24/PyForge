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
  renderOpenExploration,
  renderMathIn,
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
const STATE_VERSION = 3;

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

  return { version, lessons, currentLessonId, migrated };
}

const isStage2 = (lesson) => lesson.chapterId.startsWith("s2-");
const isStage3 = (lesson) => lesson.chapterId.startsWith("track-");

// Stage 2 and Stage 3 lessons reuse numbers (1.1, 2.1, ...), so links outside the sidebar name the stage/track.
function lessonLabel(lesson) {
  if (isStage2(lesson)) return `Stage 2 · ${lesson.number}`;
  if (isStage3(lesson)) {
    const tr = ROADMAP.stage3.find((t) => t.id === lesson.chapterId);
    const prefix = tr ? tr.label.split("·")[0].trim() : "Stage 3";
    return `${prefix} · ${lesson.number}`;
  }
  return lesson.number;
}

function findChapter(lesson) {
  if (isStage2(lesson)) return ROADMAP.stage2.find((c) => c.id === lesson.chapterId);
  if (isStage3(lesson)) return ROADMAP.stage3.find((t) => t.id === lesson.chapterId);
  return ROADMAP.stage1.find((c) => c.id === lesson.chapterId);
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
        playgroundCode: parsed.playgroundCode || "# Playground — experiment freely with Python\n",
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
    playgroundCode: "# Playground — experiment freely with Python\n",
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
    } else if (block.type === "code" || block.type === "table" || block.type === "predict" || block.type === "lab") {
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

class PyForgeApp {
  constructor() {
    this.state = loadState();
    this.viewMode = "lesson";     // "lesson" | "roadmap" | "playground"
    this.editorTarget = "lesson"; // "lesson" | "playground" (tracks what editor buffer holds)
    this.taskMode = "main";       // "main" | "variant"
    this.isRunning = false;
    this.hintLevel = {};
    this.solutionOpen = {};
    this.lessonPage = {};     // lessonId -> 0-based page index (0..beats.length-1 = reading, beats.length = Practice)
    this.lessonViewAll = {};  // lessonId -> boolean (quiet opt-in full-page view)
    this.predictAnswers = {}; // `${lessonId}:${blockIdx}` -> selected option index
    this.snippetOutputs = {}; // `${lessonId}:${blockIdx}` -> { text: string, images?: string[], state: "ok"|"error"|"pending" }
    this.playgroundFiles = null; // optional virtual files carried over when clicking Try on a file snippet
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
    if (isStage3(lesson)) return rm.stage3.find((t) => t.id === lesson.chapterId);
    return rm.stage1.find((c) => c.id === lesson.chapterId);
  }

  localizedLessonLabel(lesson) {
    if (isStage2(lesson)) return `Stage 2 · ${lesson.number}`;
    if (isStage3(lesson)) {
      const tr = this.getRoadmap().stage3.find((t) => t.id === lesson.chapterId);
      const prefix = tr ? tr.label.split("·")[0].trim() : "Stage 3";
      return `${prefix} · ${lesson.number}`;
    }
    return lesson.number;
  }

  saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch {
      // Ignore storage failures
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
    const saved = this.lessonPage[lesson.id];
    if (saved !== undefined) return Math.min(Math.max(0, saved), totalBeats);
    const rec = this.getLessonRecord(lesson.id);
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
      this.$.pyStatus.querySelector(".status-label").textContent = translateRuntimeStatus(label, this.state.lang);
    });

    // Respect initial URL hash (#1.4, #curriculum, #playground) if present
    const initialRoute = this._parseHash();
    if (initialRoute.mode === "lesson" && initialRoute.lessonId) {
      this.state.currentLessonId = initialRoute.lessonId;
    }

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
    } else {
      this._updateHash(`#${this.state.currentLessonId}`, true);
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
    this.renderReferenceDrawer(this.$.refFilter.value || "");
    if (this.viewMode === "roadmap") {
      this.renderRoadmapView();
      this.renderTopbar();
      this.renderSidebar();
    } else {
      this.renderAll();
      if (this.traceState) this.renderStepView();
      else if (this.$.panelConsole.querySelector(".empty-output")) {
        this.$.panelConsole.innerHTML = `<div class="empty-output">${this.viewMode === "playground" ? this.ui.emptyConsolePlayground : this.ui.emptyConsoleLesson}</div>`;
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
      this.interactiveSession = null;
      this.runner.stop();
      this.setRunningState(false);
      this.exitStepMode();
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
      const stepBtn = e.target.closest("[data-step-inputs]");
      if (stepBtn) {
        try {
          const vals = JSON.parse(stepBtn.dataset.stepInputs);
          if (Array.isArray(vals)) {
            this.$.sampleInputField.value = vals.join(" | ");
            this.$.sampleInputWrap.classList.remove("hidden");
            this.startStepTrace();
          }
        } catch {
          // Ignore malformed input payload
        }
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
        this.lessonPage = {};
        this.lessonViewAll = {};
        this.predictAnswers = {};
        this.snippetOutputs = {};
        this.cards24State = null;
        this.applyTheme(this.state.theme);
        this.applyStaticLanguage();
        this.editor.setTheme(this.state.theme);
        this.editor.setAutocomplete(this.state.autocomplete);
        this.updateAutocompleteButton();
        this.openLesson("1.1", "main");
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

    this.$.sampleInputField.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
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
        this.openLesson(route.lessonId, "main", { updateHash: false });
      } else if (this.viewMode !== "lesson") {
        this.setViewMode("lesson", { updateHash: false });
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
        if (this.lessonViewAll[lesson.id]) return;
        const beats = splitBodyIntoBeats(lesson.body || []);
        if (beats.length === 0) return;
        const cur = this.getCurrentPage(lesson, beats.length);
        const next = e.key === "ArrowLeft" ? cur - 1 : cur + 1;
        if (next >= 0 && next <= beats.length) {
          e.preventDefault();
          this.lessonPage[lesson.id] = next;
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
    this.$.sidebar.classList.toggle("open", open);
    this.$.sidebarBackdrop.classList.toggle("hidden", !open);
    if (open) {
      const activeBtn = this.$.sidebarNav.querySelector(".nav-lesson-btn.active");
      if (activeBtn) activeBtn.scrollIntoView({ block: "nearest" });
    }
  }

  toggleReference(force) {
    const open = typeof force === "boolean" ? force : !this.$.refDrawer.classList.contains("open");
    if (open) this.toggleSidebar(false);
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

    for (const sec of sections) {
      const items = q
        ? sec.items.filter(
            (it) =>
              sec.title.toLowerCase().includes(q) ||
              (sec.shortTitle && sec.shortTitle.toLowerCase().includes(q)) ||
              it.code.toLowerCase().includes(q) ||
              it.desc.toLowerCase().includes(q)
          )
        : sec.items;
      if (!items.length) continue;
      matchCount += items.length;
      const rows = items
        .map(
          (it) => `
          <tr>
            <td class="ref-code" data-copy-code="${escapeHtml(it.code)}" title="${escapeHtml(u.clickToCopy)}"><pre>${escapeHtml(it.code)}</pre></td>
            <td class="ref-desc">${escapeHtml(it.desc)}</td>
          </tr>`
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
    this.interactiveSession = null;
    this.exitStepMode();
    this.viewMode = mode;

    this.$.workspace.classList.toggle("hidden", mode === "roadmap");
    this.$.workspace.classList.toggle("playground-mode", mode === "playground");
    this.$.roadmapView.classList.toggle("hidden", mode !== "roadmap");
    this.$.btnRoadmap.classList.toggle("active", mode === "roadmap");
    this.$.btnPlayground.classList.toggle("active", mode === "playground");

    if (mode === "roadmap") {
      this.renderRoadmapView();
      this.renderTopbar();
      if (updateHash) this._updateHash("#curriculum");
    } else if (mode === "playground") {
      if (this.editorTarget !== "playground") {
        this.editorTarget = "playground";
        this.editor.setValue(this.state.playgroundCode || "", { silent: true });
        this.clearOutput();
      }
      this.$.sampleInputWrap.classList.remove("hidden");
      this.$.sampleInputField.value = "";
      this.$.btnResetCode.textContent = this.ui.clear;
      this.renderTopbar();
      this.editor.focus();
      if (updateHash) this._updateHash("#playground");
    } else {
      if (this.editorTarget !== "lesson") {
        this.editorTarget = "lesson";
        this.editor.setValue(this.getInitialCodeForCurrentTask(), { silent: true });
        this.clearOutput();
      }
      this.syncSampleInputBar();
      this.renderTopbar();
      if (updateHash) this._updateHash(`#${this.state.currentLessonId}`);
    }
  }

  openLesson(lessonId, taskMode = "main", { updateHash = true } = {}) {
    if (!LESSON_MAP.has(lessonId)) return;
    this.interactiveSession = null;
    this.exitStepMode();
    this.state.currentLessonId = lessonId;
    this.taskMode = taskMode;
    this.cards24State = null;
    const lessonObj = LESSON_MAP.get(lessonId);
    if (lessonObj) {
      this.closedChapters.delete(lessonObj.chapterId);
      this.openChapters.add(lessonObj.chapterId);
    }
    if (taskMode === "variant") {
      const beats = splitBodyIntoBeats(lessonObj?.body || []);
      this.lessonPage[lessonId] = beats.length;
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
    if (updateHash) this._updateHash(`#${lessonId}`);
  }

  handleCodeChange(code) {
    if (this.interactiveSession) this.interactiveSession = null;
    if (this.traceState) this.exitStepMode();
    if (this.editorTarget === "playground") {
      this.state.playgroundCode = code;
      this.saveState();
      return;
    }
    const lesson = this.getCurrentLesson();
    const rec = this.getLessonRecord(lesson.id);
    if (this.taskMode === "variant") rec.variantCode = code;
    else rec.code = code;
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
      const groupLessons = isStage3(lesson)
        ? LESSONS.filter((l) => l.chapterId === lesson.chapterId)
        : isStage2(lesson)
        ? LESSONS.filter((l) => isStage2(l))
        : LESSONS.filter((l) => !isStage2(l) && !isStage3(l));
      const groupDone = groupLessons.filter((l) => this.isLessonDone(l)).length;
      const ch = this.findLocalizedChapter(lesson);
      const groupName = isStage3(lesson) ? (ch?.label || "Stage 3") : isStage2(lesson) ? "Stage 2" : "Stage 1";
      this.$.progressText.textContent = `${groupDone} / ${groupLessons.length}`;
      this.$.progressText.title = u.progressGroupTitle(groupDone, groupLessons.length, groupName, totalDone, LESSONS.length);
    }
  }

  renderSidebar() {
    const u = this.ui;
    const roadmap = this.getRoadmap();
    const currentId = this.state.currentLessonId;
    const activeChapterId = LESSON_MAP.get(currentId)?.chapterId;
    const isChapterOpen = (chId) => {
      if (this.closedChapters.has(chId)) return false;
      if (this.openChapters.has(chId)) return true;
      return chId === activeChapterId;
    };
    const chapterHtml = (ch, titleText, miniLabel = u.miniTag) => {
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
          const miniTag = l.isMiniProgram ? `<span class="nav-mini-tag">${escapeHtml(miniLabel)}</span>` : "";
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

    let html = `<div class="nav-section-label">${escapeHtml(u.stage1Title)}</div>`;
    html += roadmap.stage1.map((ch) => chapterHtml(ch, `${ch.number}. ${ch.title}`)).join("");
    html += `<div class="nav-section-label">${escapeHtml(u.stage2Title)}</div>`;
    html += roadmap.stage2.map((ch) => chapterHtml(ch, `${ch.number}. ${ch.title}`)).join("");
    html += `<div class="nav-section-label">${escapeHtml(u.stage3Title)}</div>`;
    html += roadmap.stage3.map((tr) => chapterHtml(tr, tr.title, u.capstoneTag)).join("");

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
      btn.addEventListener("click", () => this.openLesson(btn.dataset.lesson, "main"));
    });
  }

  syncSampleInputBar() {
    if (this.viewMode === "playground") {
      this.$.sampleInputWrap.classList.remove("hidden");
      return;
    }
    const lesson = this.getCurrentLesson();
    const task = this.getActiveTask(lesson);
    if (task.usesInput) {
      this.$.sampleInputWrap.classList.remove("hidden");
      this.$.sampleInputField.value = (task.defaultSampleInputs || []).join(" | ");
    } else {
      this.$.sampleInputWrap.classList.add("hidden");
      this.$.sampleInputField.value = "";
    }
    this.$.btnResetCode.textContent = task.starterCode ? this.ui.reset : this.ui.clear;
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
    const nextLesson = idx < LESSONS.length - 1 ? this.localize(LESSONS[idx + 1]) : null;

    const beats = splitBodyIntoBeats(lesson.body || []);
    const practicePageIdx = beats.length;
    const viewAll = Boolean(this.lessonViewAll[lesson.id]);
    const currentPage = this.getCurrentPage(lesson, beats.length);
    const onPractice = currentPage === practicePageIdx;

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
        .map((ex) => {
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
          return `<div class="io-card">
            <div><div class="io-col-label">${escapeHtml(u.sampleInputLabel)}</div><pre class="io-val">${escapeHtml(ex.input)}</pre></div>
            <div><div class="io-col-label">${escapeHtml(u.sampleOutputLabel)}</div><pre class="io-val">${escapeHtml(ex.output)}</pre></div>
          </div>`;
        })
        .join("");
      const ioBlockHtml = (sampleFilesHtml || examplesHtml)
        ? `<div class="io-examples">${sampleFilesHtml}${examplesHtml}</div>`
        : "";

      const hintsHtml = this.buildHintsHtml(lesson, task);
      const widgetHtml = task.widget === "cards24" ? this.buildCards24WidgetHtml() : "";
      const openExpHtml = renderOpenExploration(task.openExploration || lesson.openExploration, u);
      const isPassed = this.taskMode === "variant" ? rec.variantPassed : rec.passed;
      const passedHtml = isPassed ? this.buildPassedHtml(lesson, rec, nextLesson) : "";

      const switchLink =
        this.taskMode === "variant"
          ? `<button class="practice-switch-link" id="btn-switch-task">${escapeHtml(u.backToMain)}</button>`
          : lesson.variant
          ? `<button class="practice-switch-link" id="btn-switch-task">${escapeHtml(rec.variantPassed ? u.extraProblemDone : u.extraProblem)}</button>`
          : "";

      const headingPrefix =
        lesson.isMiniProgram && this.taskMode === "main"
          ? isStage3(lesson)
            ? ""
            : u.miniProgramPrefix
          : u.practicePrefix;
      const pinHtml = lesson.pin ? `<div class="lesson-pin">${lesson.pin}</div>` : "";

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
        ${widgetHtml}
        ${hintsHtml}
        ${openExpHtml}
        ${passedHtml}`;
    };

    let stageHtml = "";
    let pageNavHtml = "";
    if (viewAll) {
      const allBeatsHtml = beats
        .map((beat) => beat.map((entry) => this.renderSingleBlock(lesson, entry.block, entry.idx)).join(""))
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

    const chapterEyebrow = isStage3(lesson)
      ? `Stage 3 · ${chapter.label}: ${chapter.title} · ${lesson.number}`
      : `${isStage2(lesson) ? "Stage 2 · " : ""}${u.chapterPrefix(chapter.number)}: ${chapter.title} · ${lesson.number}`;

    this.$.lessonContent.innerHTML = `
      <div class="lesson-top-row">
        <div class="lesson-chapter-tag">${escapeHtml(chapterEyebrow)}</div>
        ${topControlsHtml}
      </div>
      <h1 class="lesson-title">${escapeHtml(lesson.title)}</h1>
      ${stageHtml}
      ${pageNavHtml}

      <div class="lesson-footer-nav">
        ${prevLesson ? `<button class="lesson-nav-link" id="btn-prev-lesson">← ${escapeHtml(this.localizedLessonLabel(prevLesson))} ${escapeHtml(prevLesson.title)}</button>` : `<span></span>`}
        ${nextLesson ? `<button class="lesson-nav-link" id="btn-next-lesson">${escapeHtml(this.localizedLessonLabel(nextLesson))} ${escapeHtml(nextLesson.title)} →</button>` : `<button class="lesson-nav-link" id="btn-all-curriculum">${escapeHtml(u.curriculumArrow)}</button>`}
      </div>
    `;

    renderMathIn(this.$.lessonContent);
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
    const tips = rec.lastStyleTips || [];
    const tipHtml = tips.length
      ? tips.map((t) => `<p class="passed-note">${formatInlineBackticks(t)}</p>`).join("")
      : "";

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
    this.setRunningState(true);
    try {
      const driver =
        userCode +
        `\n\nimport json as _pf_json\n_pf_cards, _pf_expr = deal_24()\nprint("__PYFORGE_24__" + _pf_json.dumps({"cards": list(_pf_cards), "expr": _pf_expr}))\n`;
      const res = await this.runner.run(driver, []);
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
      this.cards24State = { cards: null, expr: null, revealed: false, loading: false, error: err.message };
    } finally {
      this.setRunningState(false);
      this.renderLessonPane();
    }
  }

  bindLessonEvents(lesson, totalBeats, prevLesson, nextLesson) {
    const goToPage = (pageIdx) => {
      this.lessonViewAll[lesson.id] = false;
      this.lessonPage[lesson.id] = Math.min(Math.max(0, pageIdx), totalBeats);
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
      this.lessonViewAll[lesson.id] = !this.lessonViewAll[lesson.id];
      this.renderLessonPane();
      this.$.lessonPane.scrollTop = 0;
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
          // Clipboard may be unavailable in non-secure contexts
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
        this.state.playgroundCode = block.code;
        this.playgroundFiles = block.files ? { ...block.files } : null;
        this.saveState();
        this.editorTarget = "lesson"; // force setViewMode("playground") to load the new snippet
        this.setViewMode("playground");
      });
    });

    this.$.lessonContent.querySelectorAll("[data-run-block]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const idx = Number(btn.dataset.runBlock);
        const block = lesson.body[idx];
        const outEl = document.getElementById(`code-out-${idx}`);
        const plotsEl = document.getElementById(`code-plots-${idx}`);
        if (!block || !outEl) return;
        const key = `${lesson.id}:${idx}`;
        btn.disabled = true;
        outEl.className = "code-block-out pending";
        outEl.textContent = this.ui.running;
        if (plotsEl) {
          plotsEl.className = "code-block-plots hidden";
          plotsEl.innerHTML = "";
        }
        this.snippetOutputs[key] = { text: this.ui.running, images: [], state: "pending" };
        try {
          const res = await this.runner.run(block.code, [], block.files || null);
          const images = res.ok && res.images ? res.images : [];
          const text = res.ok
            ? (res.stdout || (images.length ? "" : this.ui.noOutput)).trimEnd()
            : res.error?.traceback || this.ui.runSnippetError;
          const state = res.ok ? "ok" : "error";
          this.snippetOutputs[key] = { text, images, state };
          const liveOut = document.getElementById(`code-out-${idx}`);
          const livePlots = document.getElementById(`code-plots-${idx}`);
          if (liveOut) {
            if (text) {
              liveOut.className = `code-block-out${state === "error" ? " error" : ""}`;
              liveOut.textContent = text;
            } else {
              liveOut.className = "code-block-out hidden";
              liveOut.textContent = "";
            }
          }
          if (livePlots) {
            if (images.length) {
              livePlots.className = "code-block-plots";
              livePlots.innerHTML = images
                .map((src) => `<img class="code-block-plot-img" src="${src}" alt="Example plot">`)
                .join("");
            } else {
              livePlots.className = "code-block-plots hidden";
              livePlots.innerHTML = "";
            }
          }
        } catch (err) {
          this.snippetOutputs[key] = { text: err.message, images: [], state: "error" };
          const liveOut = document.getElementById(`code-out-${idx}`);
          if (liveOut) {
            liveOut.className = "code-block-out error";
            liveOut.textContent = err.message;
          }
        } finally {
          btn.disabled = false;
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

    document.getElementById("btn-next-hint")?.addEventListener("click", () => {
      const key = `${lesson.id}:${this.taskMode}`;
      this.hintLevel[key] = (this.hintLevel[key] || 0) + 1;
      this.renderLessonPane();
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
    });

    document.getElementById("btn-collapse-solution")?.addEventListener("click", () => {
      const key = `${lesson.id}:${this.taskMode}`;
      this.solutionOpen[key] = false;
      this.renderLessonPane();
    });

    document.getElementById("btn-try-variant")?.addEventListener("click", () => this.openLesson(lesson.id, "variant"));
    document.getElementById("btn-postpass-next")?.addEventListener("click", () => {
      if (nextLesson) this.openLesson(nextLesson.id, "main");
    });
    document.getElementById("btn-postpass-roadmap")?.addEventListener("click", () => this.setViewMode("roadmap"));
    document.getElementById("btn-prev-lesson")?.addEventListener("click", () => {
      if (prevLesson) this.openLesson(prevLesson.id, "main");
    });
    document.getElementById("btn-next-lesson")?.addEventListener("click", () => {
      if (nextLesson) this.openLesson(nextLesson.id, "main");
    });
    document.getElementById("btn-all-curriculum")?.addEventListener("click", () => this.setViewMode("roadmap"));
  }

  parseSampleInputs() {
    const raw = this.$.sampleInputField.value;
    if (raw === "") return [];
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
    this.$.btnStop.classList.toggle("hidden", !running);
  }

  switchOutputTab(tabName) {
    document.querySelectorAll(".output-tab").forEach((t) => {
      t.classList.toggle("active", t.dataset.tab === tabName);
    });
    this.$.panelConsole.classList.toggle("active", tabName === "console");
    this.$.panelTests.classList.toggle("active", tabName === "tests");
    this.$.panelVisual.classList.toggle("active", tabName === "visual");
  }

  clearOutput() {
    const u = this.ui;
    this.interactiveSession = null;
    this.exitStepMode();
    this.editor.clearErrorLine();
    this.$.panelConsole.innerHTML = `<div class="empty-output">${this.viewMode === "playground" ? u.emptyConsolePlayground : u.emptyConsoleLesson}</div>`;
    this.$.panelTests.innerHTML = `<div class="empty-output">${u.emptyTests}</div>`;
    this.$.panelVisual.innerHTML = "";
    this.$.tabVisual.classList.add("hidden");
    this.$.testBadge.classList.add("hidden");
    this.$.visualBadge.classList.add("hidden");
    this.switchOutputTab("console");
  }

  /* ---------- Step-by-Step Tracer ---------- */

  exitStepMode() {
    if (this.traceState) {
      this.traceState = null;
      this.editor.clearStepLine();
    }
  }

  async startStepTrace() {
    if (this.isRunning) return;
    const code = this.editor.getValue();
    this.editor.clearErrorLine();
    this.switchOutputTab("console");

    if (!code.trim()) {
      this.$.panelConsole.innerHTML = `<div class="empty-output">${escapeHtml(this.ui.writeCodeFirst)}</div>`;
      return;
    }

    this.setRunningState(true);
    try {
      const files =
        this.viewMode === "lesson"
          ? this.getActiveTask(this.getCurrentLesson()).sampleFiles || null
          : this.playgroundFiles || null;
      const res = await this.runner.trace(code, this.parseSampleInputs(), files);
      if (!res.steps || res.steps.length === 0) {
        this.renderConsoleOutput({ ok: false, stdout: "", error: res.error });
        if (res.error?.line) this.editor.setErrorLine(res.error.line);
        return;
      }
      this.traceState = {
        steps: res.steps,
        index: 0,
        truncated: res.truncated,
        onlyDefs: Boolean(res.onlyDefs),
        error: res.error,
      };
      this.renderStepView();
    } catch (err) {
      this.$.panelConsole.innerHTML = `<div class="error-card"><div class="error-diagnosis"><strong>${escapeHtml(err.name === "TimeoutError" ? this.ui.timeLimit : this.ui.stepError)}</strong> — ${escapeHtml(err.message)}</div></div>`;
    } finally {
      this.setRunningState(false);
    }
  }

  renderStepView() {
    if (!this.traceState) return;
    const u = this.ui;
    const { steps, index, truncated, onlyDefs, error } = this.traceState;
    const step = steps[index];
    const prevStep = index > 0 ? steps[index - 1] : null;
    const isLast = index === steps.length - 1;

    this.editor.setStepLine(step.line);

    const prevMap = new Map();
    if (prevStep && prevStep.scope === step.scope) {
      for (const v of prevStep.vars) prevMap.set(v.name, v.value);
    }

    const varsRows = step.vars.length
      ? `<table class="step-vars-table">${step.vars
          .map((v) => {
            const changed = prevStep && prevStep.scope === step.scope && prevMap.get(v.name) !== v.value;
            return `<tr class="${changed ? "step-var-changed" : ""}"><td class="step-var-name">${escapeHtml(v.name)}</td><td>${escapeHtml(v.value)}</td><td class="step-var-type">${escapeHtml(v.type)}</td></tr>`;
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

    let phaseLabel = u.stepPhaseLine(step.line, step.scope);
    if (step.event === "return" && step.scope === "main") {
      phaseLabel = u.stepPhaseDone(step.line);
    } else if (step.event === "return") {
      phaseLabel = u.stepPhaseReturn(step.line, step.scope);
    }

    const defsTip = onlyDefs ? `<div class="step-tip">${u.onlyDefsTip}</div>` : "";

    const tailNote =
      isLast && error
        ? `<div class="error-card" style="margin-top:10px;"><div class="error-diagnosis"><strong>${escapeHtml(error.type)}</strong>${error.line ? ` <button class="error-line-btn" data-goto-line="${error.line}" title="${escapeHtml(u.jumpToLine(error.line))}">${escapeHtml(u.lineParen(error.line))}</button>` : ""} — ${escapeHtml(error.diagnosis)}</div><pre class="error-traceback">${escapeHtml(error.traceback)}</pre></div>`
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
      this.clearOutput();
    });
  }

  /* ---------- Run & Check ---------- */

  async runCode() {
    if (this.isRunning) return;
    this.interactiveSession = null;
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
        : this.playgroundFiles || null;
    const initialInputs = this.parseSampleInputs();
    const seed = Math.floor(Math.random() * 2147483647);

    this.$.panelConsole.innerHTML = `<div class="empty-output">${escapeHtml(this.ui.running)}</div>`;
    await this._executeInteractiveTurn({ code, files, seed, inputs: initialInputs });
  }

  async _executeInteractiveTurn(session) {
    this.setRunningState(true);
    try {
      const res = await this.runner.run(session.code, session.inputs, session.files, {
        interactive: true,
        seed: session.seed,
      });
      if (res.awaitingInput) {
        this.interactiveSession = session;
      } else {
        this.interactiveSession = null;
      }
      this.renderConsoleOutput(res);
      if (res.images && res.images.length) {
        this.renderVisualImages(res.images);
        if (res.ok && !res.awaitingInput) {
          this.switchOutputTab("visual");
        }
      } else {
        this.$.tabVisual.classList.add("hidden");
        this.$.visualBadge.classList.add("hidden");
      }
      if (!res.ok && res.error?.line) {
        this.editor.setErrorLine(res.error.line);
      }
    } catch (err) {
      this.interactiveSession = null;
      this.$.panelConsole.innerHTML = `<div class="error-card"><div class="error-diagnosis"><strong>${escapeHtml(err.name === "TimeoutError" ? this.ui.timeLimit : this.ui.notice)}</strong> — ${escapeHtml(err.message)}</div></div>`;
    } finally {
      this.setRunningState(false);
    }
  }

  renderConsoleOutput(res) {
    const u = this.ui;
    let html = "";
    if (res.stdout) {
      html += `<pre class="console-pre">${escapeHtml(res.stdout)}</pre>`;
    }
    if (res.stderr) {
      html += `<pre class="console-pre" style="color:var(--red)">${escapeHtml(res.stderr)}</pre>`;
    }
    if (res.awaitingInput && this.interactiveSession) {
      const promptLabel = res.inputPrompt || "input():";
      html += `
        <form id="console-input-form" class="console-input-row">
          <span class="console-prompt">${escapeHtml(promptLabel)}</span>
          <input id="console-live-input" type="text" class="console-live-input" autocomplete="off" spellcheck="false" placeholder="${escapeHtml(u.typeInputPlaceholder)}">
          <button type="submit" class="toolbar-btn">${escapeHtml(u.send)}</button>
        </form>`;
    } else if (!res.ok && res.error) {
      const lineBtn = res.error.line
        ? ` <button class="error-line-btn" data-goto-line="${res.error.line}" title="${escapeHtml(u.jumpToLine(res.error.line))}">${escapeHtml(u.lineParen(res.error.line))}</button>`
        : "";
      html += `
        <div class="error-card">
          <div class="error-diagnosis">
            <strong>${escapeHtml(res.error.type)}</strong>${lineBtn} — ${escapeHtml(res.error.diagnosis)}
          </div>
          <pre class="error-traceback">${escapeHtml(res.error.traceback)}</pre>
        </div>`;
    } else if (!res.stdout && !res.stderr) {
      const plotMsg =
        res.images && res.images.length ? u.renderedPlots(res.images.length) : escapeHtml(u.finishedNoOutput);
      html += `<div class="empty-output">${plotMsg}</div>`;
    }
    this.$.panelConsole.innerHTML = html;

    const form = document.getElementById("console-input-form");
    const inputEl = document.getElementById("console-live-input");
    if (form && inputEl) {
      const outputBody = this.$.panelConsole.parentElement;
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
        await this._executeInteractiveTurn(nextSession);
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
    this.exitStepMode();
    const code = this.editor.getValue();
    const lesson = this.getCurrentLesson();
    const task = this.getActiveTask(lesson);
    const rec = this.getLessonRecord(lesson.id);

    this.editor.clearErrorLine();
    this.switchOutputTab("tests");

    if (!code.trim()) {
      this.$.panelTests.innerHTML = `<div class="empty-output">${escapeHtml(this.ui.writeSolutionFirst)}</div>`;
      return;
    }

    this.$.panelTests.innerHTML = `<div class="empty-output">${escapeHtml(this.ui.runningTests)}</div>`;
    this.setRunningState(true);
    try {
      const res = await this.runner.check(code, {
        tests: task.tests,
        astConstraints: task.astConstraints || [],
      });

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
        rec.lastStyleTips = res.styleTips || [];
        if (this.taskMode === "variant") rec.variantPassed = true;
        else rec.passed = true;
        const beats = splitBodyIntoBeats(lesson.body || []);
        this.lessonPage[lesson.id] = beats.length;
        this.saveState();
        this.renderTopbar();
        this.renderSidebar();
        this.renderLessonPane();
        const box = this.$.lessonContent.querySelector(".passed-box");
        if (box) box.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    } catch (err) {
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
            <strong>${escapeHtml(res.syntaxError.type)}</strong>${res.syntaxError.line ? ` <button class="error-line-btn" data-goto-line="${res.syntaxError.line}" title="${escapeHtml(u.jumpToLine(res.syntaxError.line))}">${escapeHtml(u.lineParen(res.syntaxError.line))}</button>` : ""} — ${escapeHtml(res.syntaxError.diagnosis)}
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
    for (const r of res.results) {
      const stepCaseBtn =
        !r.passed && Array.isArray(r.inputs) && r.inputs.length > 0
          ? `<button class="test-step-btn" data-step-inputs="${escapeHtml(JSON.stringify(r.inputs))}" title="${escapeHtml(u.stepThisCaseTitle)}">${escapeHtml(u.stepThisCase)}</button>`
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
                  <strong>${escapeHtml(r.error.type)}</strong>${r.error.line ? ` <button class="error-line-btn" data-goto-line="${r.error.line}" title="${escapeHtml(u.jumpToLine(r.error.line))}">${escapeHtml(u.lineParen(r.error.line))}</button>` : ""} — ${escapeHtml(r.error.diagnosis)}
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
    const stage1Cards = roadmap.stage1
      .map((ch) => {
        const chLessons = getLessonsByChapter(ch.id);
        const done = chLessons.filter((l) => this.isLessonDone(l)).length;
        const pct = chLessons.length ? Math.round((done / chLessons.length) * 100) : 0;
        return `
          <div class="chapter-card available" data-open-chapter="${ch.id}">
            <div class="chapter-card-top">
              <span>${escapeHtml(u.chapterPrefix(ch.number))}</span>
              <span style="color:var(--green)">${escapeHtml(u.doneProgress(done, chLessons.length))}</span>
            </div>
            <h3 class="chapter-card-title">${escapeHtml(ch.title)}</h3>
            <p class="chapter-card-desc">${escapeHtml(ch.summary)}</p>
            <p class="chapter-card-desc" style="color:var(--accent);font-size:12px;">${escapeHtml(u.miniProgramLabel(ch.miniProgram))}</p>
            <div class="progress-bar-track"><div class="progress-bar-fill" style="width:${pct}%"></div></div>
          </div>`;
      })
      .join("");

    const stage3Cards = roadmap.stage3
      .map((tr) => {
        const trLessons = getLessonsByChapter(tr.id);
        if (!trLessons.length) {
          return `
          <div class="chapter-card planned">
            <div class="chapter-card-top">
              <span>${escapeHtml(tr.label)}</span>
              <span>${escapeHtml(tr.unlock)}</span>
            </div>
            <h3 class="chapter-card-title">${escapeHtml(tr.title)}</h3>
            <p class="chapter-card-desc">${escapeHtml(tr.summary)}</p>
          </div>`;
        }
        const done = trLessons.filter((l) => this.isLessonDone(l)).length;
        const pct = Math.round((done / trLessons.length) * 100);
        return `
          <div class="chapter-card available" data-open-chapter="${tr.id}">
            <div class="chapter-card-top">
              <span>${escapeHtml(tr.label)} · ${escapeHtml(tr.unlock)}</span>
              <span style="color:var(--green);white-space:nowrap;flex-shrink:0;">${escapeHtml(u.doneProgress(done, trLessons.length))}</span>
            </div>
            <h3 class="chapter-card-title">${escapeHtml(tr.title)}</h3>
            <p class="chapter-card-desc">${escapeHtml(tr.summary)}</p>
            <div class="progress-bar-track"><div class="progress-bar-fill" style="width:${pct}%"></div></div>
          </div>`;
      })
      .join("");

    const stage2Cards = roadmap.stage2
      .map((ch) => {
        const chLessons = getLessonsByChapter(ch.id);
        if (!chLessons.length) {
          return `
          <div class="chapter-card planned">
            <div class="chapter-card-top">
              <span>${escapeHtml(u.chapterPrefix(ch.number))}</span>
              <span>${escapeHtml(ch.mode)}</span>
            </div>
            <h3 class="chapter-card-title">${escapeHtml(ch.title)}</h3>
            <p class="chapter-card-desc">${escapeHtml(ch.summary)}</p>
          </div>`;
        }
        const done = chLessons.filter((l) => this.isLessonDone(l)).length;
        const pct = Math.round((done / chLessons.length) * 100);
        return `
          <div class="chapter-card available" data-open-chapter="${ch.id}">
            <div class="chapter-card-top">
              <span>${escapeHtml(u.chapterPrefix(ch.number))} · ${escapeHtml(ch.mode)}</span>
              <span style="color:var(--green)">${escapeHtml(u.doneProgress(done, chLessons.length))}</span>
            </div>
            <h3 class="chapter-card-title">${escapeHtml(ch.title)}</h3>
            <p class="chapter-card-desc">${escapeHtml(ch.summary)}</p>
            <div class="progress-bar-track"><div class="progress-bar-fill" style="width:${pct}%"></div></div>
          </div>`;
      })
      .join("");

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
        <div class="chapter-grid">${stage1Cards}</div>

        <div class="roadmap-group-title">${escapeHtml(u.stage2Title)}</div>
        <div class="chapter-grid">${stage2Cards}</div>

        <div class="roadmap-branch-note">
          ${u.curriculumBranchNote}
        </div>

        <div class="roadmap-group-title">${escapeHtml(u.stage3Title)}</div>
        <div class="chapter-grid">${stage3Cards}</div>

      </div>`;

    document.getElementById("btn-back-to-lesson").addEventListener("click", () => this.setViewMode("lesson"));
    this.$.roadmapView.querySelectorAll("[data-open-chapter]").forEach((card) => {
      card.addEventListener("click", () => {
        const chLessons = getLessonsByChapter(card.dataset.openChapter);
        const firstIncomplete = chLessons.find((l) => !this.isLessonDone(l));
        this.openLesson((firstIncomplete || chLessons[0]).id, "main");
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
        if (imported && typeof imported === "object" && imported.lessons) {
          const { version, lessons, currentLessonId } = migrateState(imported);
          const nextLang = imported.lang === "zh" ? "zh" : this.state.lang;
          if (nextLang === "zh" && !this.zhBundle) {
            this.zhBundle = await loadZhBundle();
          }
          this.state = {
            stateVersion: version,
            theme: imported.theme || this.state.theme,
            lang: nextLang,
            autocomplete: imported.autocomplete !== false,
            currentLessonId: LESSON_MAP.has(currentLessonId) ? currentLessonId : "1.1",
            playgroundCode: imported.playgroundCode || this.state.playgroundCode,
            lessons,
          };
          this.saveState();
          this.hintLevel = {};
          this.solutionOpen = {};
          this.lessonPage = {};
          this.lessonViewAll = {};
          this.predictAnswers = {};
          this.snippetOutputs = {};
          this.cards24State = null;
          this.applyTheme(this.state.theme);
          this.applyStaticLanguage();
          this.renderReferenceDrawer(this.$.refFilter.value || "");
          this.editor.setTheme(this.state.theme);
          this.editor.setAutocomplete(this.state.autocomplete);
          this.updateAutocompleteButton();
          this.openLesson(this.state.currentLessonId, "main");
        }
      } catch {
        alert(this.ui.importInvalidJson);
      }
    };
    reader.readAsText(file);
    event.target.value = "";
  }
}

const app = new PyForgeApp();
app.start();
window.addEventListener("load", () => renderMathIn(app.$.lessonContent));
