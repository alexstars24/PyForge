# PyForge

A minimalist, interactive browser-based Python learning environment built with zero build tools (`index.html` + static ES modules + CodeMirror 6 + Pyodide Python 3.12 Web Worker).

**Live site**: https://alexstars24.github.io/PyForge/

## Highlights

- **Stage 1 · Python Basics (8 Chapters, 45 Lessons)** — short single-page explanations (motivating *why* each concept exists with zero consecutive prose-only pages), 36 inline runnable snippets (`Run` / `Try` in Playground), 13 predict-the-output checks, Practice-only syntax pins, an always-available non-blocking `Reference` Python formula sheet (search, category jump, click-to-copy), real Python 3.12 execution with turn-by-turn interactive `input()`, `Step` line-by-line variable tracing, `Playground` scratchpad, 7 chapter-end Mini-Programs (including a live interactive 24-Point Generator & Solver powered by your own Python code), and Chapter 8 Mixed Practice (5 unlabeled blank-canvas synthesis problems).
- **VS Code-like Editor** — multi-cursor (`Cmd+D`), Find/Replace (`Cmd+F`), bracket matching & auto-close, line comment toggle (`Cmd+/`), live syntax linting, and Paper (light) / Obsidian (dark) themes.
- **Planned Parallel Continuation** — Stage 2 (Files, Debugging, `venv`, Git & GitHub) and Stage 3 (Math/Physics/Astrophysics, Games including 2048, Data Analysis, Web Scraping & Automation). See [PLAN.md](./PLAN.md).

## Running Locally

- **macOS one-click**: double-click `Open PyForge.command`.
- **Any OS**: run `python3 -m http.server 8765 --bind 127.0.0.1` in this folder and open `http://127.0.0.1:8765/`.

## Deploying to GitHub Pages

Push this repository to GitHub (`main` branch) and enable **Settings → Pages → Deploy from a branch → `main` / `(root)`**. Because PyForge uses static ES modules with zero build step (`.nojekyll` included), it works directly on GitHub Pages.
