# PyForge

A minimalist browser-based Python learning site: static ES modules with no build step, a CodeMirror 6 editor, and real Python 3.12 (Pyodide) running in a Web Worker.

**Live site**: https://alexstars24.github.io/PyForge/

## What it has

- **Stage 1 · Python Basics**: short single-page lessons, runnable snippets, predict-the-output checks, a Practice task and an extra problem per lesson, a mini-program and unlabeled review per chapter, and a blank-canvas mixed-practice chapter.
- **Stage 2 · Intermediate Python**: 6 chapters covering concise idioms (`collections`, recursion, gotchas), files/`pathlib`/`csv`/`json`/`re`, `@dataclass`/OOP/`raise`/`assert`/Big-O, multi-file modules/Terminal/`venv`/debugger/`pytest`, Git & GitHub (with interactive copyable local Terminal labs), and Stage 2 Mixed Practice.
- **Stage 3 · Projects**: all 4 tracks are live—**Track 1** (Math, Physics & Astrophysics: NumPy, Matplotlib, SciPy, Astropy + 3 open-ended projects with KaTeX math), **Track 2** (Data Analysis & Visualization with `pandas` + Matplotlib in-browser), **Track 3** (Games: 2048, Game of Life, delta-time/AABB, Space Shooter + local labs), and **Track 4** (Web Scraping & Automation: HTTP/JSON, HTML DOM parsing, batch file automation, Fetch-Clean-Report pipeline + local labs). See [PLAN.md](./PLAN.md).
- **Workbench**: Run with interactive `input()`, Check against tests with plain-English diagnostics, Step through code line by line, off-screen Matplotlib plots, KaTeX equations, Playground, and a 3-stage Reference syntax sheet.

## Running locally

- macOS: double-click `Open PyForge.command`.
- Any OS: `python3 -m http.server 8765 --bind 127.0.0.1`, then open `http://127.0.0.1:8765/`.
- Verify lessons: `python3 tools/verify.py`.

## Deploying

GitHub Pages from `main` / `(root)`; `.nojekyll` is included.
