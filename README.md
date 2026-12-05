# PyForge

A minimalist browser-based Python learning site: static ES modules with no build step, a CodeMirror 6 editor, and real Python 3.12 (Pyodide) running in a Web Worker.

**Live site**: https://alexstars24.github.io/PyForge/

## What it has

- **Stage 1 · Python Basics**: short single-page lessons, runnable snippets, predict-the-output checks, a Practice task and an extra problem per lesson, a mini-program at the end of each chapter, and a mixed-practice chapter.
- **Workbench**: Run with interactive `input()`, Check against tests with plain-English diagnostics, Step through code line by line, a Playground, and a Reference syntax sheet.
- **Stage 2 · Intermediate Python**: starter lessons on concise Python and reading data files; practical OOP, debugging/efficiency, multi-file projects, `venv`, and Git are planned.
- **Stage 3 · Projects (planned)**: browser-first math/physics/astrophysics and data analysis tracks (unlocking after Stage 1), plus local games and automation tracks (unlocking after Stage 2 Ch 4). See [PLAN.md](./PLAN.md).

## Running locally

- macOS: double-click `Open PyForge.command`.
- Any OS: `python3 -m http.server 8765 --bind 127.0.0.1`, then open `http://127.0.0.1:8765/`.
- Verify lessons: `python3 tools/verify.py`.

## Deploying

GitHub Pages from `main` / `(root)`; `.nojekyll` is included.
