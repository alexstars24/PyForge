# PyForge — Project Instructions

Read `PLAN.md` in this folder for the full 3-Stage / 4-Track curriculum, pedagogy rules, UI principles, and build order before making changes.

## What this project is
PyForge is a standalone, all-English, browser-based interactive Python learning website designed for mastering Python deeply without AI, hosted directly on GitHub Pages.

## Core Design & Learning Philosophy
- **First-principles mastery on every new concept**: Never assume prior familiarity with a topic, and never settle for a 2-sentence surface summary. Motivate *why* a concept exists from a concrete problem, then explain the underlying mechanism directly from first principles (memory layout, interpreter execution, mathematical structure — no loose analogies or marketing phrasing) so the learner can look down on the concept and see why every rule follows naturally.
- **Short screens, deep lessons, active rhythm**: Keep each individual screen light and scannable (`<= ~120` words/page) so prose never piles into a dense wall of text, while giving complex Stage 2 and Stage 3 topics enough pages (typically 4–6 short interactive pages) to build full understanding without rushing. Flipping replaces the previous page rather than stacking it, and short explanations alternate with runnable snippets, tables, or predict-the-output checks so there are no consecutive prose-only pages.
- **Never stuck for long, never bored when fluent**:
  - When uncertain, help should be one glance away without spoiling the lesson: show each lesson's 1-line syntax anchor (`pin`) only on `Practice` (omitted on bug-fix, review, and unlabeled mixed-practice lessons), keep the `Reference` syntax sheet openable alongside the live editor, give plain-English error and diff diagnostics with clickable line jumps, and support line-by-line `Step` tracing.
  - When fluent, avoid artificial friction: allow jumping straight to `Practice`, keep `Extra problem` (`Variant`) always accessible, and include unlabeled reviews and blank-canvas synthesis problems.
- **Calm editorial UI & real-tool feel**: Keep the Paper (light) & Obsidian (dark) Anthropic Serif style (`assets/claude-serif.woff2`) clean and distraction-free while keeping every essential workbench control visible (`Reference`, `Playground`, `Curriculum`, `Autocomplete`, `Reset`/`Clear`, `Stop`, `Step`, `Run`, `Check`). Keep the editor genuinely VS Code-like (`EditorView.theme(..., { dark })` inside the theme compartment so cursor and selection stay crisp in both themes; never hijack `Cmd+Enter`).
- **Simple 3-stage structure & browser-first**: Keep the curriculum architecture clean and non-overlapping: `Stage 1 · Python Basics → Stage 2 · Intermediate Python → Stage 3 · Projects` (recommended order, with nothing locked; learners can optionally start browser-based Track 1 after Stage 2 Ch 3). Keep as much interactive learning in the browser as Pyodide handles cleanly, pairing local macOS labs inside `my-projects/` for Terminal/`venv`/Git and desktop/network tracks. Keep the repo static ES modules with zero `node_modules`.
- **Public repo hygiene**: Keep tracked files free of personal identifiers, school names, local file paths, or machine details.
- **Follow `PLAN.md` as a living direction**: Propose changes when a better structure comes up, and discuss major direction shifts before editing.

## Architecture
- `index.html`: app shell and the pinned CodeMirror 6 importmap (single `@codemirror/state` instance).
- `css/style.css`: Paper / Obsidian themes and all UI styling.
- `js/app.js`: UI controller (lesson paging, predict checks, Practice, Step, inline & workbench Plot rendering, Playground, Curriculum, Reference drawer, hash routing, `localStorage` progress).
- `js/editor.js`: CodeMirror 6 wrapper (VS Code-like editing, lint squiggles, error and Step line highlights).
- `js/py-runner.js` + `js/py-worker.js`: Pyodide in a Web Worker. Auto-loads imported Pyodide packages (`numpy`, `matplotlib`, `scipy`, `astropy`, `pandas`, etc.), supports multi-file local module imports in sandbox `tmpdir`, renders matplotlib off-screen (AGG), supports deterministic replay for interactive `input()`, and enforces execution time limits (Run 15 s, Step 10 s, Check 4 s/test min 12 s) that start after package loading and restart Python on timeout.
- `js/lessons/`: `ch1.js`–`ch8.js` (Stage 1), `s2_ch1.js`–`s2_ch5.js` (Stage 2), `s3_science.js` (Stage 3 Track 1), `index.js` (registry); `js/roadmap.js` (Curriculum metadata); `js/reference.js` (syntax formula sheet).
- `tools/verify.py`: runs every solution against its tests, checks predict answers against real output, runs every snippet, and checks page word budgets and reading rhythm using the same harness as the site. Mark a predict block `verify: false` only when its code cannot run on its own.

## Verifying changes
- After any lesson or harness change, run `python3 tools/verify.py` (needs `node`; use an environment with `numpy`/`matplotlib`/`scipy`/`astropy` to verify Stage 3 Track 1). Its printed counts are the single source for lesson and test numbers; do not repeat them in docs.
- Check UI changes in a real browser (local launcher or the live site).

## Local preview & GitHub Pages
- Live: `https://alexstars24.github.io/PyForge/`, deployed from `main` / `(root)`.
- Local: double-click `Open PyForge.command`, or `python3 -m http.server 8765 --bind 127.0.0.1`.

## Status (2026-12-05)
- **Stage 1 · Python Basics** (Ch 1–8), **Stage 2 · Intermediate Python** (all 5 chapters: `s2_ch1.js`–`s2_ch5.js`), and **Stage 3 · Projects · Track 1** (Math, Physics & Astrophysics in `s3_science.js`, running `NumPy`, `Matplotlib`, `SciPy`, and `Astropy` in Pyodide) are complete and verified.
- Planned next: remaining Stage 3 tracks as needed — Track 3 (Data Analysis in-browser), Track 2 (Games locally), and Track 4 (Web Scraping & Automation locally in git-ignored `my-projects/`). Details in `PLAN.md` §4.
