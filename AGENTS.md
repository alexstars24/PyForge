# PyForge — Project Instructions

Read `PLAN.md` in this folder for the full 3-Stage / 4-Track curriculum, pedagogy rules, UI principles, and build order before making changes.

## What this project is
PyForge is a standalone, all-English, browser-based interactive Python learning website designed for mastering Python deeply without AI, hosted directly on GitHub Pages.

## Working rules for this project
- **Follow `PLAN.md`**: it describes the current direction for the stages and tracks, their order, and where each runs (browser or local). It is a plan, not a rulebook; propose changes when something better comes up.
- **Single-page pacing + active rhythm + Practice-only 1-line syntax anchor**: Never pile multiple paragraphs on screen at once, and never compress explanations into bare conclusions. Split each lesson into 2–4 short single pages (<= ~105 words/page) via `← Back` / `Next →` (or keyboard `←`/`→`), motivating *why* each concept exists before *how* it works and addressing common beginner confusions. Avoid consecutive pure-prose pages by alternating short prose with runnable snippets or predict-output checks. Show each lesson's 1-line syntax anchor (`pin`) ONLY on the `Practice` page after concepts are taught (omitted on bug-fix lessons `2.5`/`5.5` and Ch 8 Mixed Practice), with a quiet opt-in `All` / `Paged` toggle.
- **Minimalist UI with visible essentials**: Keep the calm Paper (light) & Obsidian (dark) Anthropic Serif editorial style (`assets/claude-serif.woff2`) and remove clutter. Never hide essential controls (`Reference` syntax formula sheet drawer, `Run`, `Check`, `Step`, `Reset`, `Autocomplete`, `Playground`, `Curriculum`, theme toggle).
- **VS Code-like editor**: Always keep `EditorView.theme(..., { dark })` configured inside the theme compartment so `.cm-cursor` and selection highlights remain clearly visible in both light and dark modes; never hijack standard VS Code shortcuts like `Cmd+Enter`.
- **Zero-build constraint**: Keep the project static ES modules with zero `node_modules` for minimal footprint and direct GitHub Pages hosting.

## Architecture
- `index.html`: app shell and the pinned CodeMirror 6 importmap (single `@codemirror/state` instance).
- `css/style.css`: Paper / Obsidian themes and all UI styling.
- `js/app.js`: UI controller (lesson paging, predict checks, Practice, Step, Playground, Curriculum, Reference drawer, hash routing, `localStorage` progress).
- `js/editor.js`: CodeMirror 6 wrapper (VS Code-like editing, lint squiggles, error and Step line highlights).
- `js/py-runner.js` + `js/py-worker.js`: Pyodide in a Web Worker. The worker auto-loads imported Pyodide packages and renders matplotlib off-screen (AGG). The runner enforces time limits (Run/Step 10 s, Check 3 s per test, min 5 s) that start after package loading, then restarts Python.
- `js/lessons/ch*.js` (Stage 1) and `js/lessons/stage2.js`: lesson data; `js/roadmap.js`: Curriculum metadata; `js/reference.js`: syntax formula sheet.
- `tools/verify.py`: runs every solution against its tests, checks predict answers against real output, and runs every snippet, using the same harness as the site. Mark a predict block `verify: false` only when its code cannot run on its own.

## Verifying changes
- After any lesson or harness change, run `python3 tools/verify.py` (needs node). Its printed counts are the only place lesson and test numbers are kept; do not repeat them in docs.
- Check UI changes in a browser (local launcher or the live site).

## Local preview & GitHub Pages
- Live: `https://alexstars24.github.io/PyForge/`, deployed from `main` / `(root)`.
- Local: double-click `Open PyForge.command`, or `python3 -m http.server 8765 --bind 127.0.0.1`.

## Status (2026-12-05)
- Three stages: **Stage 1 · Python Basics** (all in-browser, complete: Ch 1–7 with mini-programs and Chapter Reviews, plus Ch 8 Mixed Practice), **Stage 2 · Intermediate Python** (5 chapters: Ch 1–3 in-browser, Ch 4–5 local; starter lessons for Ch 1 Writing Python Concisely and Ch 2 Files & Data Formats are built in `js/lessons/stage2.js` with ids `s2-<chapter>.<lesson>`), and **Stage 3 · Projects** (4 tracks).
- Browser-first & flexible order: Track 1 (Math, Physics & Astrophysics) and Track 3 (Data Analysis) run in the browser and unlock right after Stage 1 (in parallel with Stage 2 Ch 1–3). Track 2 (Games) and Track 4 (Web Scraping & Automation) run locally in the git-ignored `my-projects/` folder and unlock after Stage 2 Ch 4. Details in `PLAN.md` §4.
