# PyForge — Project Instructions

Read `PLAN.md` in this folder for the full 3-Stage / 4-Track curriculum, pedagogy rules, UI principles, and build order before making changes.

## What this project is
PyForge is a standalone, all-English, browser-based interactive Python learning website designed for mastering Python deeply without AI, hosted directly on GitHub Pages.

## Working rules for this project
- **Follow `PLAN.md`**: It is the source of truth for Stages 1–3, Track scopes, excluded topics, and settled rejections (no Skip-Gates, no 2048 in Stage 1, no AI-sounding names, no bookmarks, no custom `Cmd+Enter` Run shortcut).
- **Single-page pacing + Practice-only 1-line syntax anchor**: Never pile multiple paragraphs on screen at once. Lessons flip cleanly one short page at a time (<= ~75 words of prose per page) via `← Back` / `Next →` so the previous page disappears cleanly. Show each lesson's 1-line syntax anchor (`pin`) ONLY on the `Practice` page after concepts are taught (omitted on bug-fix lessons `2.5`/`5.5`), with a quiet opt-in `All` / `Paged` toggle. Still explain *how* and *why* with zero logical jumps and define every term on first use.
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
- `js/roadmap.js`, `js/reference.js`, & `js/lessons/ch1.js`–`ch7.js`, `index.js`: Parallel 3-Stage / 4-Track roadmap metadata, always-available Python syntax formula sheet (`Reference`), and Stage 1 lesson data.
- `Open PyForge.command`, `.nojekyll`, `.gitignore`: One-click macOS local HTTP launcher and GitHub Pages support.

## Local preview & GitHub Pages
- **Live site**: `https://alexstars24.github.io/PyForge/` (deployed via GitHub Pages from `main` / `(root)`).
- **Local**: Double-click `Open PyForge.command` (verifies or starts local HTTP on `127.0.0.1:8765`, auto-falling back to `8766–8775` if another server owns 8765, and opens the browser) or run `python3 -m http.server 8765 --bind 127.0.0.1`.

## Current status (2026-12-04)
- **Step 1 COMPLETE, HARDENED, & LIVE ON GITHUB PAGES**: All 7 chapters of Stage 1 (`ch1.js`–`ch7.js`, 40 lessons + 29 extra variants + 7 chapter-end Mini-Programs incl. interactive 24-Point Table, 9 predict-output checks, 33 inline code blocks, 236 automated test cases) pass 100% via Node + Python verification. Post-Step-1 audit fixed 16 real bugs/UX issues (Playground→Curriculum→Lesson buffer overwrite bug, silent programmatic `setValue`, preserved inline snippet outputs, URL hash routing `#1.4`/`#curriculum`/`#playground`, Tab autocomplete accept + 4-space smart Backspace + `tabSize(4)` + improved buffer identifier scanner, narrow-pane toolbar wrapping, custom class instance repr & `onlyDefs` guidance in `Step`, AST-safe `6.5` diagnostics, raw `<`/`>` hint escaping, `parseSampleInputs` whitespace preservation, and safer `Open PyForge.command` port verification).
- **Next step**: Execute Step 2 — build Stage 3 · Track 1 (Math, Physics & Astrophysics) first, followed by Stage 2 and Stage 3 · Tracks 2–4.
