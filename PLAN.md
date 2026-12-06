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
  - When already comfortable: one-click jump to `Practice`, always-accessible `Extra problem` (`Variant`) toggle without forcing warm-up completion first, Chapter Review lessons and blank-canvas Chapter 8 Mixed Practice, and Stage 3 projects.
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

## 4. Stage & Track Architecture

- **Stage 1 · Python Basics**: pure core syntax practised in short programs (all in-browser).
- **Stage 2 · Intermediate Python**: cleaner Python idioms, practical OOP, data formats, debugging/efficiency, and engineering habits (in-browser first, moving to local tools for modules, `venv`, and Git).
- **Stage 3 · Projects**: applying Python across four tracks — browser-first whenever Pyodide handles the libraries cleanly, and local in `my-projects/` only where local tooling (`pygame`, web requests, local filesystem) is genuinely needed.

**Progression (clean order, browser-first)**:
- **Stage 1 → Stage 2 Ch 1–3 (all in-browser)**: build core syntax first, then intermediate Python idioms, files/CSV/JSON, OOP, and error handling so there are zero syntax jumps later.
- **After Stage 2 Ch 3**: unlocks **Stage 3 Track 1** (Math, Physics & Astrophysics) and **Track 3** (Data Analysis) right here in the browser (using Pyodide auto-package loading and the `Plot` tab) without needing local setup first.
- **After Stage 2 Ch 4–5** (Modules, Terminal, `venv` & Git): unlocks **Stage 3 Track 2** (Games) and **Track 4** (Web Scraping & Automation) locally in `my-projects/`.

**Local projects** (Stage 2 Ch 4–5 labs, Track 2, Track 4, and optional larger Track 1/3 projects): the learner writes real `.py` files in VS Code and runs them from the terminal. The site guides each step (what to build, why, hints) and supplies a test file per step that the learner runs locally in place of `Check`. The learner's project code lives in `my-projects/` inside this folder, which is git-ignored so it is never published.

### Stage 1 · Python Basics (all in-browser)

Chapters 1–7 each have 3–4 short, focused lessons, **1 chapter-end Mini-Program** (scaling smoothly from ~10 lines to ~40–50 lines), and a **Chapter Review** lesson with 2 unlabeled problems that may use anything taught so far (spaced retrieval without extra UI). **Chapter 8 · Mixed Practice** closes the stage:

1. **Ch 1 · Getting Started**
   - Topics: What Python is, what it excels at vs. where JS/C++ fit, how the interpreter executes code line by line, `print()`, comments, variables & 4 core types, arithmetic and the `math` module (`import math`, `sqrt`, `pi`), `input()` & type conversion, f-strings.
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

### Stage 2 · Intermediate Python (5 Chapters)

Keep Stage 2 concise and practical (no bloated standalone CS algorithms course). Ch 1–3 run in the browser (with 1 VS Code debugger lab in Ch 3); Ch 4–5 combine site guides with local labs:

1. **Ch 1 · Writing Python Concisely** *(in-browser · built)*: list, dict, and set comprehensions, `enumerate` & `zip`, `sorted`/`max`/`min` with `key=` and `lambda`, docstrings/type hints, mutable default arguments, shallow vs. deep copy, Chapter 1 Review.
2. **Ch 2 · Files & Data Formats** *(in-browser · built)*: reading text/CSV files, writing files & `pathlib`, `csv.DictReader` & `JSON`, introductory `re`, Mini-Program **Star Catalog Analyzer**.
3. **Ch 3 · OOP, Debugging & Efficiency** *(in-browser · built; local VS Code debugger optional in Ch 4)*: practical OOP (`__repr__`, `__eq__`, `@dataclass`, inheritance vs. composition), `raise`, `assert` & unit tests, Big-O lookup intuition (`set`/`dict` vs. `list`, binary search), Mini-Program **Observation Log Engine**.
4. **Ch 4 · Modules, Terminal & `venv`** *(site guide + local lab · planned)*: running `python3` in macOS Terminal, VS Code breakpoints, splitting code across `.py` modules, `if __name__ == "__main__":`, `python3 -m venv .venv`, `pip`, `requirements.txt`, `PATH`.
5. **Ch 5 · Git & GitHub** *(site guide + local lab · planned)*: working directory -> staging (`git add`) -> snapshots (`git commit`) -> `.gitignore` (excluding `.venv`) -> branching & merging -> GitHub `remote`/`push`/`pull`; learner independently creates and pushes a real repo without AI.

### Stage 3 · Projects (4 Pure-Python Multi-Step Tracks)

Each project evolves continuously across multiple steps:

1. **Track 1 · Math, Physics & Astrophysics** *(unlocks after Stage 1 · in-browser · built)*
   - Math level: high-school math/physics + single-variable calculus + intro linear algebra (no complex numbers or PDEs).
   - Progression: `NumPy` arrays, vectorization & linear algebra -> `Matplotlib` scientific plotting & error bars (live inline & `Plot` tab with click-to-zoom) -> `SciPy` numerical integration, curve fitting & ODEs (drag projectile, gravitational orbits) -> `Astropy` units & constants -> Gaia-style H-R diagram & exoplanet transit light curve capstone.
2. **Track 2 · Games** *(unlocks after Stage 2 Ch 4 · local)*
   - Progression: **2048** -> **Conway's Game of Life** -> **2D Space Shooter**. Each starts with the game logic as testable functions in a terminal version, then adds a `pygame` window.
3. **Track 3 · Data Analysis & Visualization** *(unlocks after Stage 1 · in-browser)*
   - Progression: `pandas` cleaning, filtering, grouping & joining -> `Matplotlib` multi-chart analysis on real-format non-physics datasets.
4. **Track 4 · Web Scraping & Automation** *(unlocks after Stage 2 Ch 4 · local in a `venv`)*
   - Progression: HTTP & public JSON APIs (e.g., NASA / ISS) -> `requests` + `BeautifulSoup` parsing (with compliance/rate-limit boundaries) -> local automation scripts (batch file organizing, summary reports, CLI utilities).

## 5. Working Principles

- Plain, direct naming; avoid AI-sounding names.
- Discuss big-direction changes with Alex before editing files.
- Everything in this plan can change when a better idea comes up; it records the current direction, not fixed rules.

## 6. Execution Order

1. **Step 1 (Complete)**: all of **Stage 1 · Python Basics** (Ch 1–8), all in-browser **Stage 2 · Intermediate Python** chapters (Ch 1–3), all of **Stage 3 · Track 1** (Math, Physics & Astrophysics, in-browser with `NumPy`/`Matplotlib`/`SciPy`/`Astropy`), full workbench (collapsible sidebar, inline & workbench plot rendering with lightbox zoom, timeouts, Pyodide auto-package loading, `Reference` formula sheet across all 3 stages), `tools/verify.py`, and GitHub Pages deployment. Run `python3 tools/verify.py` for current lesson and test counts.
2. **Step 2 (Next)**: Build **Stage 2 · Ch 4–5** (local Modules/Terminal/`venv` & Git/GitHub guides), then **Stage 3 · Track 3** (Data Analysis in-browser), **Track 2** (Games locally), and **Track 4** (Web Scraping & Automation locally).
