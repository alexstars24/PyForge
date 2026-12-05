# PyForge — Project Instructions

Read `PLAN.md` in this folder for the full 3-Stage / 4-Track curriculum, pedagogy rules, UI principles, and build order before making changes.

## What this project is
PyForge is a standalone, all-English, browser-based interactive Python learning website designed for mastering Python deeply without AI, hosted directly on GitHub Pages.

## Working rules for this project
- **Follow `PLAN.md`**: It is the source of truth for Stages 1–3, Track scopes, excluded topics, and settled rejections (no Skip-Gates, no 2048 in Stage 1, no AI-sounding names, no bookmarks, no custom `Cmd+Enter` Run shortcut).
- **Single-page pacing + active rhythm + Practice-only 1-line syntax anchor**: Never pile multiple paragraphs on screen at once, and never compress explanations into bare conclusions. Split each lesson into 2–4 short single pages (<= ~105 words/page) via `← Back` / `Next →` (or keyboard `←`/`→`), motivating *why* each concept exists before *how* it works and addressing common beginner confusions. Avoid consecutive pure-prose pages by alternating short prose with runnable snippets or predict-output checks. Show each lesson's 1-line syntax anchor (`pin`) ONLY on the `Practice` page after concepts are taught (omitted on bug-fix lessons `2.5`/`5.5` and Ch 8 Mixed Practice), with a quiet opt-in `All` / `Paged` toggle.
- **Minimalist UI with visible essentials**: Keep the calm Paper (light) & Obsidian (dark) Anthropic Serif editorial style (`assets/claude-serif.woff2`) and remove clutter. Never hide essential controls (`Reference` syntax formula sheet drawer, `Run`, `Check`, `Step`, `Reset`, `Autocomplete`, `Playground`, `Curriculum`, theme toggle).
- **VS Code-like editor**: Always keep `EditorView.theme(..., { dark })` configured inside the theme compartment so `.cm-cursor` and selection highlights remain clearly visible in both light and dark modes; never hijack standard VS Code shortcuts like `Cmd+Enter`.
- **Zero-build constraint**: Keep the project static ES modules with zero `node_modules` for minimal footprint and direct GitHub Pages hosting.

## Architecture
- `PLAN.md`: Full curriculum, UX rules, and execution roadmap.
- `index.html`: App shell + pinned CodeMirror 6 ESM importmap (`@codemirror/state@6.4.1`, `?deps=...` verified single instance across all packages including `@codemirror/search@6.5.8`).
- `css/style.css`: Paper & Obsidian theme, progressive reading beats, inline predict-output checks, interactive 24-Point widget, Stepper UI, Playground mode, explicit `.cm-cursor` and `.cm-search` styling, wrap-safe toolbars.
- `js/editor.js`: CodeMirror 6 wrapper (visible dark/light blinking cursor, multi-cursor `Cmd+D`, `Cmd+F` search, matching-word highlight, `Tab` autocomplete accept, 4-space smart Backspace, toggleable context-aware autocomplete, live `ast.parse` lint squiggles, runtime error & `Step` line highlights).
- `js/py-worker.js` & `js/py-runner.js`: Pyodide v0.27.5 in a dedicated Web Worker (`lint`, `run`, `trace` via `sys.settrace` with custom class repr & `onlyDefs` detection, `check` supporting script I/O, function calls, mutation checks, expected exceptions, isolated virtual FS, class tests, `mockChoice`/`mockRandint` deterministic RNG tests, AST constraints/style tips, and plain-English error diagnosis).
- `js/app.js`: Main UI controller (`STORAGE_KEY = "pyforge_state_v3"`), progressive beat renderer, preserved inline snippet outputs, inline predict-output checks, interactive 24-Point Table (`widget: "cards24"`), URL hash routing (`#1.4`, `#curriculum`, `#playground`), Stepper UI, Playground scratchpad, parallel Curriculum view.
- `js/roadmap.js`, `js/reference.js`, & `js/lessons/ch1.js`–`ch8.js`, `index.js`: Parallel 3-Stage / 4-Track roadmap metadata, always-available Python syntax formula sheet (`Reference` with category jump pills & click-to-copy), and Stage 1 lesson data (Chapters 1–7 + Chapter 8 Mixed Practice).
- `Open PyForge.command`, `.nojekyll`, `.gitignore`: One-click macOS local HTTP launcher and GitHub Pages support.

## Local preview & GitHub Pages
- **Live site**: `https://alexstars24.github.io/PyForge/` (deployed via GitHub Pages from `main` / `(root)`).
- **Local**: Double-click `Open PyForge.command` (verifies or starts local HTTP on `127.0.0.1:8765`, auto-falling back to `8766–8775` if another server owns 8765, and opens the browser) or run `python3 -m http.server 8765 --bind 127.0.0.1`.

## Current status (2026-12-05)
- **Step 1 COMPLETE, HARDENED, & LIVE ON GITHUB PAGES**: All 8 chapters of Stage 1 (`ch1.js`–`ch8.js`, 45 lessons + 29 extra variants + 7 chapter-end Mini-Programs incl. interactive 24-Point Table + 5 unlabeled blank-canvas Mixed Practice problems, 13 predict-output checks, 36 inline code blocks with `Run`/`Try`, 0 consecutive prose-only pages, 263 automated test cases) pass 100% via Node + Python verification. Includes turn-by-turn interactive `input()` in `Run` (deterministic replay with per-session RNG seed, zero `SharedArrayBuffer` needed), smart test-failure diagnostics (type/case/spacing/empty/`print`-vs-`return`), one-click `Step this case` on failed `input()` tests, always-accessible `Extra problem` toggle, keyboard `←`/`→` navigation for lesson paging & `Step`, non-blocking desktop `Reference` drawer with category jump pills & click-to-copy, auto-scrolling `Step` line highlight, and clickable `(line N)` error jump.
- **Next step**: Execute Step 2 — build Stage 3 · Track 1 (Math, Physics & Astrophysics) first, followed by Stage 2 and Stage 3 · Tracks 2–4.
