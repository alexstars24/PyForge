# PyForge — Product & Curriculum Plan

This document is the source of truth for PyForge's curriculum, pedagogy, UI principles, and build order. It is kept separate from `AGENTS.md` so the plan can be edited directly and any collaborator or agent can read it quickly before working on the project.

## 1. Goal & Scope

- **Primary goal**: Help learners master Python deeply, clearly, and independently without relying on AI, published cleanly on GitHub Pages.
- **Language**: All site copy, lesson text, code, comments, tests, and error diagnostics are in English.
- **Curriculum sources**: University of Helsinki Python MOOC, Harvard CS50P, *Python Crash Course* (3rd ed), *Think Python* (3rd ed), *Automate the Boring Stuff* (3rd ed), *Beyond the Basic Stuff with Python*, MIT *The Missing Semester*, Ned Batchelder (*Facts and Myths about Python Names and Values*), Raymond Hettinger, Trey Hunner, Kinder & Nelson (*A Student's Guide to Python for Physical Modeling*), *Practical Python for Astronomers*, `futurecoder`, and Brilliant.
- **Explicitly excluded from PyForge**:
  - Full-stack Web Development (front-end requires HTML/CSS/JS; back-end typically pairs Python with SQL/HTTP).
  - Full Machine Learning (separate probability, statistics, and optimization discipline; PyForge builds the prerequisite Python + `NumPy`/`pandas`/`Matplotlib` foundation).
  - Heavy standalone databases (MySQL/Redis; `.txt`, `CSV`, `JSON` cover early needs, with standard-library `sqlite3` optional later in Stage 2).
  - DevOps/Docker/Kubernetes/CI-CD/PyPI packaging.

## 2. Pedagogy, Pacing & Text Density

- **True single-page pacing + active rhythm + Practice-only 1-line syntax anchor (never a wall of text, never too terse)**: Every lesson splits into 2–4 short, scannable pages (`1`, `2`, ..., `Practice`, <= ~105 words/page) navigated via `← Back` / `Next →` (or quiet top step pills / keyboard `←`/`→`). Flipping to the next page **replaces** the previous page so earlier prose never piles up on screen. Rather than compressing lessons into bare conclusions, use multiple short pages to motivate **why each concept exists** from a concrete problem, explain **how Python executes it** in plain language, and directly resolve common beginner confusions. Keep **zero consecutive prose-only pages** by alternating short explanations with runnable snippets or predict-output checks. When the learner reaches `Practice` (and never before a concept is taught), a single concise line of that lesson's new syntax (`pin`) appears right above the prompt (omitted on bug-fix lessons `2.5` and `5.5` and unlabeled Ch 8 Mixed Practice). An optional quiet `All` / `Paged` toggle remains available.
- **Never stuck for long, never bored when fluent**:
  - When uncertain: single-page pacing, `Practice`-only 1-line syntax anchor, always-available `Reference` formula sheet (search + category jump + click-to-copy), smart test diagnostics (detects `print()`-instead-of-`return`, type mismatch, capitalization/spacing mismatch), clickable `(line N)` error jump, and one-click `Step this case` on failed `input()` tests.
  - When already comfortable: one-click jump to `Practice`, always-accessible `Extra problem` (`Variant`) toggle without forcing warm-up completion first, blank-canvas Chapter 8 Mixed Practice, and immediate unlock of Stage 3 Track 1 (Math/Physics/Astrophysics) and Track 2 (Games) after Stage 1.
- **Zero logical jumps**: Explain *how* and *why* Python executes each construct from first principles. Define every term on first use. Explain mechanisms directly rather than relying on loose analogies.
- **Balanced pacing**: Group closely related small tools cleanly (never Duolingo-slow), while giving core mental models (variable binding, loops, functions/scope, list aliasing, hash lookup, classes) dedicated room.
- **Light inline "predict the output" checks**: Place occasional minimal multiple-choice prediction checks only on high-misconception points (e.g., `/` vs `//`, `"5" + "3"`, variable rebinding, `elif` order, `range()` stop value, `return` vs `print`, list aliasing, missing dict key, independent class instances) before the learner writes code.
- **Context & exercises**: Stage 1 uses high-school math/physics (no university math), everyday small programs, short bug-fix lessons (`2.5`, `5.5`, `7.1`), and **1 engaging Mini-Program at the end of every chapter** (Lesson `6.5` includes a live interactive 24-Point Table powered directly by the learner's own `deal_24()` and `solve_24()` functions). Stage 3 projects evolve continuously in one growing file across multiple steps.

## 3. Minimalist UI & Essential Tools

- **Visual direction**: Calm editorial minimalism — Paper (light) and Obsidian (dark) themes, Anthropic Serif (`assets/claude-serif.woff2`) for reading prose, monospace for code.
- **Minimalism without hiding essentials**: Strip visual clutter (no badges, mastery labels, Recall Queue, bookmark toggles, or gimmicky sub-headers like `Watch out`, `Under the Hood`, `Quick Check`, or `Minimal Example`), while keeping every essential control immediately visible and one click away:
  - Top bar: `Reference` (always-available Python Syntax Formula Sheet drawer with instant filter, keeping the editor visible alongside it), `Playground`, `Curriculum`, progress indicator, theme toggle.
  - Editor toolbar: `Autocomplete` toggle, `Reset`/`Clear`, `Stop`, `Step`, `Run`, `Check`.
  - Lesson reading flow: progressive short prose beats + inline runnable snippets + occasional minimal predict-output check + `Practice` spec + simple progressive hints (`Show hint` -> `Next hint` -> `Show solution`).
- **VS Code-like editing environment**:
  - CodeMirror 6 with crisp visible blinking cursor in both Paper and Obsidian themes (`EditorView.theme(..., { dark })`), multi-cursor (`Cmd+D` / `Cmd+Click`), Find/Replace (`Cmd+F`), matching-word selection highlight, bracket matching & auto-close, `Cmd+/` comment toggle, 4-space indentation, live `ast.parse` lint squiggles, runtime error highlight, and `Step` current-line highlight.
  - **No custom `Cmd+Enter` Run/Check shortcut**: Keep standard VS Code keybindings untouched (`Cmd+Enter` inserts a blank line below); run and check by clicking **Run** / **Check**.
- **Core workbench capabilities**:
  - Real Python 3.12 in the browser via Pyodide Web Worker (clean infinite-loop kill via `worker.terminate()`, deterministic `mockChoice` / `mockRandint` test support so random games stay truly random on `Run` and reliably verified on `Check`).
  - **`Step` execution tracer**: Line-by-line stepping showing current line, call frame, live local variables, return values, and stdout.
  - **`Playground` scratchpad**: Full-width blank Python editor for free experimentation without affecting lesson code.
  - Transparent `Output` / `Tests` feedback (exact Input / Your Output / Expected diffs, real traceback + plain-English error diagnosis, concise AST style tips).
- **Quick launch & hosting**:
  - **Local one-click**: `Open PyForge.command` starts local HTTP (`127.0.0.1:8765`) if not running and opens the browser.
  - **GitHub Pages**: Static ES module repo deployed from `main` / `(root)` (with `.nojekyll`) at `https://alexstars24.github.io/PyForge/`.
- **Disk constraint**: Zero-build static ES modules, zero `node_modules`.

## 4. Parallel 3-Stage / 4-Track Architecture

Stage 1 is the prerequisite for everything. Once Stage 1 is complete, **Stage 2** and **Stage 3 Tracks 1–3** unlock in parallel so math/physics/astrophysics and 2048 are never blocked by Git or `venv`. **Stage 3 Track 4** builds on Stage 2's local `venv` setup.

```text
                  ┌─▶ Stage 3 · Track 1 Math/Physics/Astro | Track 2 Games | Track 3 Data Analysis
Stage 1 (Basics) ─┤
                  └─▶ Stage 2 · Files, Debugging & Dev Tools ─▶ Stage 3 · Track 4 Web Scraping & Automation
```

### Stage 1 · Python Basics (8 Chapters, all in-browser)

Chapters 1–7 each have 3–4 short, focused lessons followed by **1 chapter-end Mini-Program** (scaling smoothly from ~10 lines to ~40–50 lines), followed by **Chapter 8 · Mixed Practice** (5 unlabeled, blank-canvas synthesis problems with no topic hints):

1. **Ch 1 · Getting Started**
   - Topics: What Python is, what it excels at vs. where JS/C++ fit, how the interpreter executes code line by line, `print()`, comments, variables & 4 core types, arithmetic, `input()` & type conversion, f-strings.
   - Mini-Program: **Space Mission Briefing** (take planet/speed inputs, compute travel metrics, print a formatted mission brief).
2. **Ch 2 · Conditionals**
   - Topics: Comparisons, `if`/`elif`/`else`, `and`/`or`/`not` & short-circuiting, input cleaning (`.strip().lower()`) & truthiness, 1 short bug-fix lesson.
   - Mini-Program: **Rock-Paper-Scissors / 3-Step Branching Adventure** (introduces simple `random.choice` with branching outcomes).
3. **Ch 3 · Loops**
   - Topics: `while`, `break`/`continue`, `for` & `range()`, safe min/max initialization with `None`, basic nested loops.
   - Mini-Program: **Smart Number Guessing Game** (1–100 target, higher/lower feedback, attempt count & rating).
4. **Ch 4 · Functions**
   - Topics: `def`, `return` vs. `print`, default & keyword arguments, local scope, breaking a problem into helper functions.
   - Mini-Program: **Caesar Cipher Encoder & Decoder** (character shift helper + message encode/decode functions).
5. **Ch 5 · Strings & Lists**
   - Topics: Indexing & slicing, string immutability, `split`/`join`, list operations & iteration, aliasing vs. copying, 1 short list bug-fix lesson.
   - Mini-Program: **Word Guessing Core (Hangman / Simple Wordle)** (masked progress, guessed-letter tracking, win/loss check).
6. **Ch 6 · Dictionaries, Tuples & Sets**
   - Topics: Hash lookup mechanics, counting & grouping with dicts, tuple unpacking, set deduplication & operations.
   - Mini-Program: **24-Point Guaranteed-Solvable Generator & Solver** (guided step-by-step solver that draws 4 cards guaranteed to have a valid solution and reveals an expression on demand).
7. **Ch 7 · Errors & Basic Classes**
   - Topics: Reading tracebacks, `try`/`except` for specific exceptions, `class`, `__init__`, `self`, and basic methods.
   - Mini-Program: **Turn-Based Battle Simulator** (`Fighter` class managing HP, attacks, healing, and match flow).
8. **Ch 8 · Mixed Practice** *(Stage 1 Capstone)*
   - 5 unlabeled, blank-canvas synthesis problems (`Run-Length Compressor`, `Balanced Brackets`, `Anagram Groups`, `Score Table Cleaner`, `Inventory Ledger`) with no chapter/topic hints and no starter code, testing independent choice of control flow, functions, collections, error handling, and classes.

### Stage 2 · Files, Debugging & Developer Tools (5 Chapters)

All 5 chapters are presented clearly on the site; Ch 1–3 run directly in-browser, while Ch 4–5 combine site explanations with guided local labs:

1. **Ch 1 · Files & Data Formats** (in-browser): `with open()`, `pathlib`, `.txt`, `CSV`, `JSON`, introductory `re` (optional `sqlite3` note later if needed).
2. **Ch 2 · Clean Python & Common Gotchas** (in-browser): `enumerate`, `zip`, comprehensions, `sorted(key=...)` & `lambda`, PEP 8 & docstrings, basic type hints, mutable default arguments, shallow vs. deep copy.
3. **Ch 3 · Debugging, Testing & Efficiency** (in-browser + 1 VS Code local lab): Multi-frame tracebacks, `raise`, `assert` & `pytest`, VS Code breakpoint debugger, Big-O intuition (`timeit`, `set`/`dict` vs. `list` lookup, linear vs. binary search).
4. **Ch 4 · Terminal, Multi-File Projects & Virtual Environments** (site guide + local lab): Running `python3` in macOS Terminal, splitting code across `.py` modules, `if __name__ == "__main__":`, `python3 -m venv .venv`, `pip`, `requirements.txt`, `PATH`.
5. **Ch 5 · Git & GitHub from First Principles** (site guide + local lab): Working directory -> staging (`git add`) -> snapshots (`git commit`) -> `.gitignore` (excluding `.venv`) -> branching & merging -> GitHub `remote`/`push`/`pull`; learner independently creates and pushes a real repo without AI.

### Stage 3 · Projects (4 Pure-Python Multi-Step Tracks)

Each project is built continuously across multiple steps in one growing file:

1. **Track 1 · Math, Physics & Astrophysics** *(unlocks right after Stage 1 — top priority after Stage 1)*
   - Math level: high-school math/physics + single-variable calculus + intro linear algebra (no complex numbers or PDEs).
   - Progression: `NumPy` arrays & linear algebra -> `Matplotlib` scientific plotting & error bars -> `SciPy` numerical integration, curve fitting & ODEs (drag projectile, gravitational orbits) -> `Astropy` physical units, Gaia H-R diagram, exoplanet transit light curve.
2. **Track 2 · Games** *(unlocks right after Stage 1; playable in browser canvas)*
   - Progression: **2048** -> **Conway's Game of Life** -> **2D Space Shooter**.
3. **Track 3 · Data Analysis & Visualization** *(unlocks right after Stage 1)*
   - Progression: `pandas` cleaning, filtering, grouping & joining -> `Matplotlib` multi-chart analysis on real-format non-physics datasets.
4. **Track 4 · Web Scraping & Automation** *(unlocks after Stage 2; runs locally in `venv`)*
   - Progression: HTTP & public JSON APIs (e.g., NASA / ISS) -> `requests` + `BeautifulSoup` parsing (with compliance/rate-limit boundaries) -> local automation scripts (batch file organizing, summary reports, CLI utilities).

## 5. Settled Decisions (Do Not Undo)

- **No Chapter Skip-Gates**: Learners may have gaps within a chapter; keep lessons individually accessible rather than gating chapters behind skip exams.
- **No 2048 inside Stage 1**: 2048 requires 2D grids, merge-once logic, rotation reuse, and deadlock checks (~100–150 lines) and belongs as Track 2 Project 1.
- **Plain, direct naming**: Avoid AI-sounding stage names such as "Core Trunk" or "Core Craft".
- **No bookmark feature** unless explicitly requested later.
- **Discuss big-direction changes before editing**: Do not jump straight into modifying files while architecture or curriculum questions are still under discussion.

## 6. Execution Order

1. **Step 1 (Complete & live on GitHub Pages)**: All of **Stage 1** (8 chapters — 7 teaching chapters + Ch 8 Mixed Practice, 45 lessons, 29 extra variants, 7 chapter-end Mini-Programs incl. interactive 24-Point Table, 13 predict-output checks, 36 inline runnable snippets with `Run`/`Try`, zero consecutive prose-only pages, max 102 words/page, Practice-only syntax pins, non-blocking desktop `Reference` Formula Sheet with category jump pills & click-to-copy, turn-by-turn interactive `input()` in `Run`, smart test diagnostics + `Step this case`, always-accessible `Extra problem` toggle, keyboard `←`/`→` navigation for paging & `Step`, clickable error line jump), VS Code-like CodeMirror 6 editor, `Step` tracer with auto-scroll, `Playground`, URL hash routing, parallel 3-Stage / 4-Track Curriculum view, `Open PyForge.command`, and GitHub Pages deployment.
2. **Step 2 (Next)**: Build **Stage 3 · Track 1 (Math, Physics & Astrophysics)** first (top priority), followed by **Stage 2** and **Stage 3 · Tracks 2–4**.
