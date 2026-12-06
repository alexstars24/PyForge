# PyForge — Project Instructions

Read `PLAN.md` for the curriculum, pedagogy standards, UI principles, and execution roadmap before making changes.

## What this project is
PyForge is a standalone, zero-build browser-based Python learning website (English by default with a lazy-loaded Simplified Chinese `简体中文` mode keeping all Python code and identifiers in English) hosted on GitHub Pages (`https://alexstars24.github.io/PyForge/`), designed for deep independent Python mastery without relying on AI.

## Working Rules
- **Public repo hygiene**: Never commit personal identifiers, school names, raw personal lab or research datasets, personal/machine-specific file paths (e.g. `/Users/<name>/...`), or machine specs into tracked files. Use synthetic or small bundled sample data in projects.
- **Preserve learner progress**: Whenever lesson IDs are split, renamed, or reorganized, add a migration map in the browser state loader (`js/app.js`) so existing `localStorage` progress and saved code carry over cleanly.
- **Batch large content edits**: Refactor one chapter at a time, run `tools/verify.py`, export the chapter with `tools/export_book.py`, and wait for user review before continuing.
- **Zero-build static repo**: Keep all code as static ES modules with zero `node_modules`. Pin exact CDN versions for any external asset (CodeMirror 6, Pyodide, KaTeX).
- **Single source of truth**: Curriculum/pedagogy standards live in `PLAN.md`; numeric verification thresholds and lesson/test counts live only in `tools/verify.py` (do not duplicate counts in docs).
- **Keep `CHANGELOG.md` compact**: One short line per settled milestone, newest first.

## Architecture
- `index.html`: app shell, pinned CDN importmap (CodeMirror 6), and pinned KaTeX `0.16.11` assets.
- `css/style.css`: Paper (light) and Obsidian (dark) themes and all UI styles (including `.lab-block`, `.open-exp-card`, and `.katex`).
- `js/renderers.js`: pure block renderers (`p`, `code`, `table`, `predict`, `lab`), `Open Exploration` cards, inline-backtick formatter, and KaTeX `renderMathIn` (`$$...$$`, `\[...\]`, `\(...\)`).
- `js/app.js`: UI controller (lesson paging, predict checks, local `lab` completion & progress tracking, Practice, Step, inline/workbench Plot rendering, Playground, Curriculum, Reference drawer, hash routing, `localStorage` state & versioned migrations `STATE_VERSION = 3`).
- `js/editor.js`: CodeMirror 6 wrapper (VS Code-like editing, lint squiggles, error/Step highlights; never hijack `Cmd+Enter`).
- `js/py-runner.js` + `js/py-worker.js`: Pyodide 3.12 in a Web Worker (auto-loads imported packages including `numpy`, `matplotlib`, `scipy`, `astropy`, `pandas`; isolated `tmpdir` multi-file imports; off-screen Matplotlib AGG rendering; deterministic `input()` replay; execution timeouts with worker restart).
- `js/lessons/`: `ch1.js`–`ch8.js` (Stage 1), `s2_ch1.js`–`s2_ch6.js` (Stage 2), `s3_science.js` (Track 1), `s3_data.js` (Track 2), `s3_games.js` (Track 3), `s3_automation.js` (Track 4), `index.js` (registry); `js/roadmap.js` (Curriculum metadata); `js/reference.js` (syntax formula sheet).
- `js/i18n/`: `index.js` (UI strings, lazy loader, non-destructive `localizeLesson`/`localizeRoadmap`/`localizeReference` merger) and `zh/` (`index.js`, `ui.js`, and 18 chapter overlay modules mirroring `js/lessons/` so code/tests/commands remain single-sourced in English).
- `tools/verify.py`: verifies every solution/test, predict check, snippet, formula-aware page word budget, reading rhythm, sentence length (`--strict-style`), and 100% `zh-CN` i18n structural/HTML parity across all lessons, roadmap chapters, and reference items; skips checks requiring optional scientific packages absent in the active Python environment.
- `tools/export_book.py`: exports all lessons (or a single stage/chapter, with `--lang en|zh`) into readable Markdown (`my-projects/pyforge-book.md` / `pyforge-book-zh.md`, git-ignored) for end-to-end review.

## Verifying changes
- Run `python3 tools/verify.py --strict-style` (requires `node`). Running with the learner's shared scientific venv (see global agent instructions, which has `numpy`, `scipy`, `matplotlib`, `pandas`, and `astropy`) verifies every lesson across Stages 1–3 with zero skipped checks; in an environment without those optional libraries, scientific checks are reported as skipped rather than failed.
- Check UI changes visually in a real browser in both Paper (`light`) and Obsidian (`dark`) themes (`Open PyForge.command`, `python3 -m http.server 8765 --bind 127.0.0.1`, or headless Chrome).

## Status (2026-12-05)
- **Done**:
  - **All 3 stages and all 5 overhaul phases are complete and live**:
    - Stage 1 (Ch 1–8): all lessons polished (zero long sentences, zero formulaic bold `Why` openers, zero AI phrasing/exclamations).
    - Stage 2 (Ch 1–6): Ch 1–5 refactored to 1 core concept per lesson (`collections`, `Recursion`, split `pathlib`/`raise`/`assert`/`$PATH`/`venv`/`debugger`/`pytest`/`.gitignore`, unlabeled Ch 2–5 Reviews), new Ch 6 Mixed Practice, interactive `lab` blocks in Ch 4–5 (with cleanup/central-venv guidance and `/tmp/` Git repos outside any existing repo), and `STATE_VERSION = 3` legacy-ID migrations.
    - Stage 3 (Tracks 1–4): pinned KaTeX `0.16.11` verified in Paper & Obsidian; Track 1 Part A (starting with a Pyodide/WebAssembly vs. local `venv` explainer) + Part B (3 multi-step open projects with `Open Exploration` cards and synthetic data); Track 2 (`pandas` Data Analysis + Urban Transit capstone, verified live in browser Pyodide); Track 3 (Games: 2048, Game of Life, delta-time/AABB, 2D Space Shooter + local labs); Track 4 (Web Scraping & Automation: HTTP/JSON, ethical HTML DOM parsing, dry-run batch organizer, Fetch-Clean-Report pipeline + local labs).
  - Full-book Markdown export regenerated at `my-projects/pyforge-book.md` (git-ignored).
- **Awaiting review**: Learner can read through the live site or `my-projects/pyforge-book.md` and flag any lessons needing deeper explanation or extra exercises.
- **Settled boundaries (do not undo)**: keep `Stage 1 → Stage 2 → Stage 3` non-overlapping; keep Track 1 & Track 2 browser-first and Track 3 & Track 4 browser-tested engines + local labs; never commit personal raw research/lab data; never drop lead-in context when shortening sentences; never leak final computed answers in Practice `examples` (omit `examples` or use `kind: "format"` / `kind: "contract"` for fixed-data, preloaded-file, and scientific/data problems, enforced by `tools/verify.py`); always increment `STATE_VERSION` + `LESSON_ID_MIGRATIONS` when splitting/renumbering existing lessons.
