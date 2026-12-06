# PyForge — Project Instructions

Read `PLAN.md` for the curriculum, pedagogy standards, UI principles, and execution roadmap before making changes.

## What this project is
PyForge is a standalone, all-English, zero-build browser-based Python learning website hosted on GitHub Pages (`https://alexstars24.github.io/PyForge/`), designed for deep independent Python mastery without relying on AI.

## Working Rules
- **Public repo hygiene**: Never commit personal identifiers, school names, raw personal IA/YPT datasets, local file paths, or machine specs into tracked files. Use synthetic or small bundled sample data in projects.
- **Preserve learner progress**: Whenever lesson IDs are split, renamed, or reorganized, add a migration map in the browser state loader (`js/app.js`) so existing `localStorage` progress and saved code carry over cleanly.
- **Batch large content edits**: Refactor one chapter at a time, run `tools/verify.py`, export the chapter with `tools/export_book.py`, and wait for user review before continuing.
- **Zero-build static repo**: Keep all code as static ES modules with zero `node_modules`. Pin exact CDN versions for any external asset (CodeMirror 6, Pyodide, KaTeX).
- **Single source of truth**: Curriculum/pedagogy standards live in `PLAN.md`; numeric verification thresholds and lesson/test counts live only in `tools/verify.py` (do not duplicate counts in docs).
- **Keep `CHANGELOG.md` compact**: One short line per settled milestone, newest first.

## Architecture
- `index.html`: app shell and pinned CDN importmap.
- `css/style.css`: Paper (light) and Obsidian (dark) themes and all UI styles.
- `js/app.js`: UI controller (lesson paging, predict checks, Practice, Step, inline/workbench Plot rendering, Playground, Curriculum, Reference drawer, hash routing, `localStorage` state & migrations). Split by feature when adding new block types like interactive `lab` blocks.
- `js/editor.js`: CodeMirror 6 wrapper (VS Code-like editing, lint squiggles, error/Step highlights; never hijack `Cmd+Enter`).
- `js/py-runner.js` + `js/py-worker.js`: Pyodide 3.12 in a Web Worker (auto-loads imported packages, isolated `tmpdir` multi-file imports, off-screen Matplotlib AGG rendering, deterministic `input()` replay, execution timeouts with worker restart).
- `js/lessons/`: `ch1.js`–`ch8.js` (Stage 1), `s2_ch1.js`–`s2_ch5.js` (Stage 2), `s3_science.js` (Stage 3 Track 1), `index.js` (registry); `js/roadmap.js` (Curriculum metadata); `js/reference.js` (syntax formula sheet).
- `tools/verify.py`: verifies every solution/test, predict check, snippet, page word budget, reading rhythm, and flags overly long sentences; skips tests requiring optional scientific packages if absent in the active Python environment.
- `tools/export_book.py`: exports all lessons (or a single stage/chapter) into readable Markdown for end-to-end review.

## Verifying changes
- Run `python3 tools/verify.py` (requires `node`). To verify Stage 3 scientific lessons locally without installing new packages, run it with an environment that has `numpy`, `matplotlib`, `scipy`, and `astropy`; otherwise Stage 3 scientific checks are reported as skipped rather than failed.
- Check UI changes visually in a real browser in both Paper and Obsidian themes (`Open PyForge.command`, `python3 -m http.server 8765 --bind 127.0.0.1`, or headless Chrome).

## Status (2026-12-05)
- Stage 1 (Ch 1–8), Stage 2 (Ch 1–5), and Stage 3 Track 1 (Scientific Computing Tools) are live on GitHub Pages.
- Executing the 5-phase overhaul in `PLAN.md` §5: Phase 1 (docs/verify/export tooling) done; Phase 2 (chapter-by-chapter Stage 2 refactor) up next.
