# PyForge

A minimalist browser-based Python learning site: static ES modules with no build step, a CodeMirror 6 editor, and real Python 3.12 (Pyodide) running in a Web Worker.

**Live site**: https://alexstars24.github.io/PyForge/

## What it has

- **Stage 1 · Python Basics**: short single-page lessons, runnable snippets, predict-the-output checks, a Practice task and an extra problem per lesson, a mini-program at the end of each chapter, and a mixed-practice chapter.
- **Workbench**: Run with interactive `input()`, Check against tests with plain-English diagnostics, Step through code line by line, a Playground, and a Reference syntax sheet.
- **Stage 2 · Intermediate Python**: complete in-browser Chapters 1–3 (comprehensions/idioms/gotchas, files/`pathlib`/`csv`/`json`/`re` + Star Catalog Analyzer, `@dataclass`/OOP/`raise`/`assert`/binary search + Observation Log Engine); local Chapters 4–5 (modules/`venv`, Git) planned.
- **Stage 3 · Projects**: **Track 1 (Math, Physics & Astrophysics)** is live in the browser (`NumPy`, `Matplotlib` error-bar plots, `SciPy` integration/curve fitting/ODE orbits, `Astropy` units, Gaia H-R diagram & exoplanet transit capstone, recommended after Stage 2 Ch 3); Tracks 2–4 planned. See [PLAN.md](./PLAN.md).

## Running locally

- macOS: double-click `Open PyForge.command`.
- Any OS: `python3 -m http.server 8765 --bind 127.0.0.1`, then open `http://127.0.0.1:8765/`.
- Verify lessons: `python3 tools/verify.py`.

## Deploying

GitHub Pages from `main` / `(root)`; `.nojekyll` is included.
