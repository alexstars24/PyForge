# PyForge — Product & Curriculum Plan

Source of truth for PyForge's curriculum, pedagogy, UI principles, and execution order. Agent workflow rules live in `AGENTS.md`; numeric verification thresholds live in `tools/verify.py`.

## 1. Goal & Scope

- **Primary goal**: Help learners master Python deeply, clearly, and independently without relying on AI, published cleanly on GitHub Pages.
- **Language**: All site copy, lesson text, code, comments, tests, and error diagnostics are in English.
- **Curriculum sources**: University of Helsinki Python MOOC, Harvard CS50P, *Python Crash Course* (3rd ed), *Think Python* (3rd ed), *Automate the Boring Stuff* (3rd ed), *Beyond the Basic Stuff with Python*, MIT *The Missing Semester*, Ned Batchelder (*Facts and Myths about Python Names and Values*), Raymond Hettinger, Trey Hunner, Kinder & Nelson (*A Student's Guide to Python for Physical Modeling*), *Practical Python for Astronomers*, `futurecoder`, and Brilliant.
- **Explicitly excluded**: Full-stack web development, full machine learning, heavy standalone databases (MySQL/Redis), and DevOps/Docker/Kubernetes/CI-CD/PyPI packaging.

## 2. Pedagogy, Pacing & Content Standards

- **One core concept per lesson, one new concept per paragraph**: Introduce every new idea with a brief lead-in (the problem it solves or the step before it), then explain the underlying mechanism directly from first principles without analogies, metaphors, exaggerated phrasing, or repetitive template openers. Use as many short pages as needed rather than compressing multiple concepts into one dense paragraph.
- **Single-page pacing & active rhythm**: Flipping to the next page replaces the previous page so prose never piles up. Alternate short explanations with runnable snippets, tables, predict-the-output checks, or interactive lab blocks (no consecutive prose-only pages). Show each lesson's 1-line syntax anchor (`pin`) only on `Practice` (omitted on bug-fix, review, and mixed-practice lessons).
- **Problems that force real thinking**: Practice `specs` describe only required behavior, edge cases, and examples—never the implementation recipe. Put implementation approaches inside progressive `hints`.
- **Never stuck for long, never bored when fluent**:
  - Support without spoiling: Practice-only `pin`, always-openable `Reference` drawer beside the editor, plain-English diff/error diagnostics with clickable line jump, `Step` tracer, and progressive hints.
  - Low friction when fluent: 1-click jump to `Practice`, always-accessible `Extra problem` (`Variant`), unlabeled chapter reviews, and blank-canvas mixed practice.
- **Math formatting**: Render mathematical and physical equations with pinned KaTeX (verified in both Paper and Obsidian themes) rather than monospace code spans.
- **Interactive local labs**: Command-line, virtual environment, and Git lessons use dedicated `lab` blocks with per-command copy buttons, expected outputs to verify against, and a completion checkbox tracked in lesson progress.
- **Progress preservation**: Whenever lessons are split or renumbered, ship an explicit legacy-ID migration map in the app state loader so saved progress and code are never lost.

## 3. Minimalist UI & Workbench

- **Visual direction**: Calm editorial minimalism—Paper (light) and Obsidian (dark) themes, Anthropic Serif (`assets/claude-serif.woff2`) for prose, monospace for code.
- **Visible essentials, zero clutter**: Keep `Reference`, `Playground`, `Curriculum`, progress indicator, theme toggle, `Autocomplete`, `Reset`/`Clear`, `Stop`, `Step`, `Run`, and `Check` directly visible. Avoid badges, mastery labels, Recall Queue, or gimmicky sub-headers.
- **VS Code-like editing**: CodeMirror 6 with crisp cursor/selection in both themes, multi-cursor, Find/Replace, bracket auto-close, `Cmd+/` comments, 4-space indentation, live syntax squiggles, and error/Step line highlights. Keep standard `Cmd+Enter` untouched.
- **Browser runtime**: Pyodide 3.12 in a Web Worker with execution timeouts, auto-loaded scientific packages, off-screen Matplotlib PNG rendering (inline + Plot tab + lightbox), interactive `input()` replay, and isolated multi-file `tmpdir` imports. Zero-build static ES modules, zero `node_modules`.

## 4. Three-Stage Curriculum Architecture

Three clean, non-overlapping stages (nothing locked in the UI; recommended order `Stage 1 → Stage 2 → Stage 3`, with browser-based Track 1 optionally accessible after Stage 2 Ch 3):

### Stage 1 · Python Basics *(all in-browser · complete)*
Chapters 1–7 each contain focused syntax lessons, 1 chapter-end Mini-Program, and 1 unlabeled Chapter Review; Chapter 8 closes with 5 blank-canvas Mixed Practice problems:
1. **Ch 1 · Getting Started** (`print`, comments, variables/types, arithmetic + `math`, `input`, f-strings, Space Mission Briefing)
2. **Ch 2 · Conditionals** (`if`/`elif`/`else`, `and`/`or`/`not`, text cleaning/truthiness, bug-fix, Rock-Paper-Scissors)
3. **Ch 3 · Loops** (`while`, `break`/`continue`, `for`/`range`, extremes with `None`, nested loops, Guessing Game)
4. **Ch 4 · Functions** (`def`, `return` vs `print`, defaults/keywords, scope, decomposition, Caesar Cipher)
5. **Ch 5 · Strings & Lists** (indexing/slicing, immutability/`split`/`join`, lists, aliasing/copying, bug-fix, Hangman)
6. **Ch 6 · Dictionaries, Tuples & Sets** (hash lookup, grouping, tuples/unpacking, sets, interactive 24-Point Solver)
7. **Ch 7 · Errors & Basic Classes** (tracebacks, `try`/`except`, `class`/`__init__`/`self`, `__str__`, Battle Simulator)
8. **Ch 8 · Mixed Practice** (5 unlabeled blank-canvas synthesis problems)

### Stage 2 · Intermediate Python *(5 chapters + Mixed Practice · refactoring to 1 concept per lesson)*
1. **Ch 1 · Writing Python Concisely** *(in-browser)*: list comprehensions, `enumerate` & `zip`, first-class functions & `sorted`/`lambda`, dict & set comprehensions, generators & `any`/`all`, `*args`/`**kwargs`, `collections` (`Counter`, `defaultdict`), recursion (revisiting 24-Point), docstrings/type hints & hidden state bugs, Chapter 1 Review.
2. **Ch 2 · Files & Data Formats** *(in-browser)*: reading text/CSV, writing files & `pathlib`, `csv` module, JSON serialization, introductory `re`, Star Catalog Analyzer, Chapter 2 Review.
3. **Ch 3 · OOP, Debugging & Efficiency** *(in-browser)*: `__repr__`/`__eq__` & decorators/`@dataclass`, inheritance vs. composition, `raise` & defensive validation, `assert` & unit tests, Big-O & binary search, Observation Log Engine, Chapter 3 Review.
4. **Ch 4 · Modules, Terminal & `venv`** *(in-browser + interactive local labs)*: multi-file `import`/`sys.path`, `__name__ == "__main__"` & packages, Terminal & `$PATH`, `venv`/`pip`/`requirements.txt`, VS Code debugger, `pytest`, Chapter 4 Review.
5. **Ch 5 · Git & GitHub** *(in-browser + interactive local labs)*: three areas & snapshots, branches & merging, `.gitignore`, remotes & solo GitHub workflow, Chapter 5 Review.
6. **Ch 6 · Stage 2 Mixed Practice** *(in-browser)*: blank-canvas multi-concept synthesis problems.

### Stage 3 · Projects *(4 independent tracks)*
1. **Track 1 · Math, Physics & Astrophysics** *(in-browser · tools built, multi-step projects next)*
   - **Part A · Scientific Computing Tools**: `NumPy` arrays/masks/linear algebra, `Matplotlib` Figure/Axes & error bars, `SciPy` integration, curve fitting & uncertainties, projectile drag ODE, 2-body gravitational orbits, `Astropy` units/constants, Gaia H-R diagram & transit photometry.
   - **Part B · Multi-Step Open Projects** *(planned)*: 2–3 growing multi-step projects whose final step is open-ended with no single standard answer (cooling curve fit, audio signal FFT spectrum analysis, stellar fusion Gamow window simulation), using synthetic or small bundled sample data (never personal raw research data).
2. **Track 3 · Data Analysis & Visualization** *(in-browser · planned next after Track 1 projects)*: `pandas` cleaning, filtering, grouping, joining, and multi-chart `Matplotlib` analysis on non-physics datasets.
3. **Track 2 · Games** *(local in `my-projects/` · planned)*: 2048 → Conway's Game of Life → 2D Space Shooter (terminal logic first, then `pygame`).
4. **Track 4 · Web Scraping & Automation** *(local in `my-projects/` · planned)*: HTTP & public JSON APIs → `requests` + `BeautifulSoup` (with rate-limit/compliance boundaries) → local automation scripts.

## 5. Execution Roadmap

1. **Phase 1 (Current)**: Unify docs, compress `CHANGELOG.md`, upgrade `tools/verify.py` (skip missing optional scientific packages, formula-aware word counting, long-sentence diagnostics), and add `tools/export_book.py` for continuous Markdown review.
2. **Phase 2 (Batch-by-batch, 1 chapter at a time)**: Refactor Stage 2 into 1-concept-per-lesson with lead-in transitions, non-spoiling specs, Recursion + `collections`, Ch 2–5 reviews, Stage 2 Mixed Practice, legacy lesson-ID migration, and tone cleanup; export each chapter for review before moving to the next.
3. **Phase 3**: Add interactive `lab` blocks (copyable commands, expected output, completion checkbox) and upgrade Stage 2 Ch 4–5 labs (splitting `js/app.js` cleanly by feature along the way).
4. **Phase 4**: Integrate pinned KaTeX (verified in Paper & Obsidian), de-densify Stage 3 Track 1 Part A, and add Part B (2–3 true multi-step open-ended scientific projects with synthetic/bundled sample data).
5. **Phase 5**: Build Stage 3 Track 3 (`pandas` Data Analysis in-browser), then Track 2 (Games) and Track 4 (Web Scraping & Automation).
