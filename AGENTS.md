# PyForge — Project Instructions

Read `PLAN.md` in this folder for the full 3-Stage / 4-Track curriculum, pedagogy rules, UI principles, and build order before making changes.

## What this project is
PyForge is a standalone, all-English, browser-based interactive Python learning website designed for mastering Python deeply without AI, hosted directly on GitHub Pages.

## Core Design & Learning Philosophy
- **True-beginner clarity on every new concept**: Never assume prior familiarity with a topic just because earlier lessons felt easy. Motivate *why* a concept exists from a concrete problem before showing *how* to write it, explain how Python actually executes it in plain language, and directly resolve common beginner confusions. Avoid bare conclusions, loose analogies, and marketing phrasing.
- **Short reading, active rhythm**: Keep each screen light and scannable so prose never piles into a dense wall of text. Split teaching into 2–5 short single pages (`<= ~105` words/page) via `← Back` / `Next →` (or keyboard `←`/`→`) — simpler Stage 1 topics take 2–3 pages, while denser Stage 2 and Stage 3 topics take 4–5 short active pages so harder concepts are never rushed. Flipping replaces the previous page rather than stacking it, and short explanations alternate with runnable snippets, tables, or predict-the-output checks so there are no consecutive prose-only pages.
- **Never stuck for long, never bored when fluent**:
  - When uncertain, help should be one glance away without spoiling the lesson: show each lesson's 1-line syntax anchor (`pin`) only on `Practice` (omitted on bug-fix, review, and unlabeled mixed-practice lessons), keep the `Reference` syntax sheet openable alongside the live editor, give plain-English error and diff diagnostics with clickable line jumps, and support line-by-line `Step` tracing.
  - When fluent, avoid artificial friction: allow jumping straight to `Practice`, keep `Extra problem` (`Variant`) always accessible, include unlabeled reviews and blank-canvas synthesis problems, and allow branching into browser-based Stage 3 projects right after Stage 1.
- **Calm editorial UI & real-tool feel**: Keep the Paper (light) & Obsidian (dark) Anthropic Serif style (`assets/claude-serif.woff2`) clean and distraction-free while keeping every essential workbench control visible (`Reference`, `Playground`, `Curriculum`, `Autocomplete`, `Reset`/`Clear`, `Stop`, `Step`, `Run`, `Check`). Keep the editor genuinely VS Code-like (`EditorView.theme(..., { dark })` inside the theme compartment so cursor and selection stay crisp in both themes; never hijack `Cmd+Enter`).
- **Browser-first, zero-build**: Keep as much of the learning experience in the browser as Pyodide handles cleanly (including scientific Python and live plots), reserving local VS Code / Terminal / `venv` / Git labs for tools that genuinely belong on the learner's computer. Keep the repo static ES modules with zero `node_modules`.
- **Public repo hygiene**: Keep tracked files free of personal identifiers, school names, local file paths, or machine details.
- **Follow `PLAN.md` as a living direction**: Propose changes when a better structure comes up, and discuss major direction shifts before editing.

## Architecture
- `index.html`: app shell and the pinned CodeMirror 6 importmap (single `@codemirror/state` instance).
- `css/style.css`: Paper / Obsidian themes and all UI styling.
- `js/app.js`: UI controller (lesson paging, predict checks, Practice, Step, inline & workbench Plot rendering, Playground, Curriculum, Reference drawer, hash routing, `localStorage` progress).
- `js/editor.js`: CodeMirror 6 wrapper (VS Code-like editing, lint squiggles, error and Step line highlights).
- `js/py-runner.js` + `js/py-worker.js`: Pyodide in a Web Worker. Auto-loads imported Pyodide packages (`numpy`, `matplotlib`, `scipy`, `astropy`, `pandas`, etc.), renders matplotlib off-screen (AGG), supports deterministic replay for interactive `input()`, and enforces execution time limits (Run/Step 10 s, Check 3 s per test, min 5 s) that start after package loading and restart Python on timeout.
- `js/lessons/`: `ch1.js`–`ch8.js` (Stage 1), `s2_ch1.js`–`s2_ch3.js` (Stage 2 in-browser chapters), `s3_science.js` (Stage 3 Track 1), `index.js` (registry); `js/roadmap.js` (Curriculum metadata); `js/reference.js` (syntax formula sheet).
- `tools/verify.py`: runs every solution against its tests, checks predict answers against real output, runs every snippet, and checks page word budgets and reading rhythm using the same harness as the site. Mark a predict block `verify: false` only when its code cannot run on its own.

## Verifying changes
- After any lesson or harness change, run `python3 tools/verify.py` (needs `node`; use an environment with `numpy`/`matplotlib`/`scipy`/`astropy` to verify Stage 3 Track 1). Its printed counts are the single source for lesson and test numbers; do not repeat them in docs.
- Check UI changes in a real browser (local launcher or the live site).

## Local preview & GitHub Pages
- Live: `https://alexstars24.github.io/PyForge/`, deployed from `main` / `(root)`.
- Local: double-click `Open PyForge.command`, or `python3 -m http.server 8765 --bind 127.0.0.1`.

## Status (2026-12-05)
- **Stage 1 · Python Basics** (Ch 1–8, all in-browser), **Stage 2 · Intermediate Python** in-browser chapters (Ch 1–3 in `s2_ch1.js`–`s2_ch3.js`), and **Stage 3 · Track 1** (Math, Physics & Astrophysics in `s3_science.js`, running `NumPy`, `Matplotlib`, `SciPy`, and `Astropy` directly in Pyodide) are built and verified.
- Planned next: Stage 2 Ch 4–5 local guides (Modules/Terminal/`venv`, Git/GitHub), Stage 3 Track 3 (Data Analysis in-browser), and Stage 3 Track 2 (Games) & Track 4 (Web Scraping & Automation) locally in git-ignored `my-projects/`. Details in `PLAN.md` §4.
