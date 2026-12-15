# PyForge

A minimalist browser-based Python learning site: static ES modules with no build step, a CodeMirror 6 editor, and real Python 3.12 (Pyodide) running in a Web Worker.

**[Open PyForge on GitHub Pages](https://alexstars24.github.io/PyForge/)**

## Learning Python

**Stage 1 · Python Basics** is a complete course. Start with input, output and variables, then work through decisions, loops, functions, collections, error handling and basic classes. Chapter 8 asks you to solve problems from a blank editor. Its final lesson returns to Curriculum.

**Stage 2 · Intermediate Python** is optional. Expand it in Lessons or Curriculum to explore Python idioms, files, testing, efficiency, modules, environments and version control. [PLAN.md](./PLAN.md) lists the chapters.

- **Practice** states the problem and expected behavior. Each Stage 1 exercise has a **Syntax example** with different data. It starts collapsed on reviews, bug fixes and projects. **Show hint** offers one or two optional prompts; **Show solution** is available independently. On function and class exercises, **Run example** and the adjacent **Step** try the displayed call against your draft without editing it. Printed output and the expression result are separate.
- In lesson 1.4, click **Run** under the first example, enter `007` and press Enter. Compare it with the conversion example on page 3.
- In the editor, **Run** and **Step** wait in Output at each `input()`. **Use sample** beside a Stage 1 input example fills that specific example. The editor button loads the first example or the exercise preset. You can paste one answer per line or separate values with `|`. **Check** uses its own tests. For supported failures, **Step this case** shows how the submitted example runs against your current code.
- **Step** shows the next line and changes within each call. Search **Reference** for syntax such as `split`, `map` or `return` to see a worked example, its result, a common mistake and a link to the explanation.
- After a Stage 1 main exercise passes, click the follow-up question to compare your reasoning. In 6.5, the original 24-Point project and its drafts are available as an optional challenge after the card-pair lesson.
- When a repeated exercise is replaced, its old draft remains available below the new exercise. Existing completion credit is retained; Check verifies the new answer separately.
- Use **Save for review** and the **Saved** filter to revisit lessons. The browser stores reading positions, drafts and progress locally. Use **Lessons → Export** before switching browsers or devices. **Import** replaces local progress after confirmation.

## Development checks and exports

- Verify lessons and worker regressions: `python3 tools/verify.py --strict-style` (Python and Node.js).
- Export the curriculum: `python3 tools/export_book.py` or `python3 tools/export_book.py --lang zh`.

## Where to edit

- `js/lessons/` contains the exercises and their tests; `index.js` registers the lessons. `js/roadmap.js` and `js/reference.js` supply Curriculum and Reference.
- `js/i18n/zh/` holds Simplified Chinese translations. Both languages share Python code and tests. Stage 1 examples live on each task and variant (`syntax`, optional `syntaxInputs`, verified `syntaxOutput` for deterministic examples, and localized `syntaxNote`).
- `js/app.js` manages navigation, progress and practice. `js/renderers.js` renders lesson blocks. `js/editor.js`, `js/py-runner.js` and `js/py-worker.js` handle editing and execution.

## Deploying

GitHub Pages from `main` / `(root)`; `.nojekyll` is included.
