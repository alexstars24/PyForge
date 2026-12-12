/* CodeMirror 6 Python Editor — VS Code-like Editing, Crisp Cursor, Toggleable Autocomplete & Live AST Lint */

const PY_KEYWORD_LIST = [
  "False", "None", "True", "and", "as", "assert", "break", "class", "continue",
  "def", "del", "elif", "else", "except", "finally", "for", "from", "global",
  "if", "import", "in", "is", "lambda", "not", "or", "pass", "raise", "return",
  "try", "while", "with", "yield",
];
const PY_KEYWORD_SET = new Set(PY_KEYWORD_LIST);
const PY_KEYWORDS = PY_KEYWORD_LIST.map((label) => ({ label, type: "keyword" }));

const PY_BUILTINS = [
  { label: "print", detail: "(...values)", type: "function", info: "Display values to output." },
  { label: "input", detail: "(prompt='')", type: "function", info: "Read one line of text (always returns str)." },
  { label: "int", detail: "(x)", type: "function", info: "Convert value to an integer." },
  { label: "float", detail: "(x)", type: "function", info: "Convert value to a floating-point number." },
  { label: "str", detail: "(x)", type: "function", info: "Convert value to a string." },
  { label: "bool", detail: "(x)", type: "function", info: "Convert value to True or False." },
  { label: "len", detail: "(obj)", type: "function", info: "Return the number of items in a sequence or collection." },
  { label: "range", detail: "(start, stop, step)", type: "function", info: "Generate a sequence of integers up to stop (exclusive)." },
  { label: "abs", detail: "(x)", type: "function", info: "Return the absolute value of a number." },
  { label: "round", detail: "(x, ndigits)", type: "function", info: "Round a number to ndigits decimal places." },
  { label: "min", detail: "(a, b, ...)", type: "function", info: "Return the smallest item." },
  { label: "max", detail: "(a, b, ...)", type: "function", info: "Return the largest item." },
  { label: "sum", detail: "(iterable)", type: "function", info: "Sum all items in an iterable." },
  { label: "type", detail: "(x)", type: "function", info: "Return the type of an object." },
  { label: "isinstance", detail: "(x, cls)", type: "function", info: "Return True if x is an instance of cls." },
  { label: "enumerate", detail: "(iterable)", type: "function", info: "Yield (index, item) pairs." },
  { label: "zip", detail: "(a, b)", type: "function", info: "Pair items from multiple iterables." },
  { label: "sorted", detail: "(iterable, key=...)", type: "function", info: "Return a new sorted list." },
  { label: "ord", detail: "(ch)", type: "function", info: "Return Unicode code point of a single character." },
  { label: "chr", detail: "(code)", type: "function", info: "Return character for a Unicode code point." },
  { label: "list", detail: "(iterable)", type: "type", info: "Create a list." },
  { label: "dict", detail: "()", type: "type", info: "Create a dictionary." },
  { label: "set", detail: "(iterable)", type: "type", info: "Create a set of unique items." },
  { label: "tuple", detail: "(iterable)", type: "type", info: "Create an immutable tuple." },
  { label: "open", detail: "(path, mode='r')", type: "function", info: "Open a file (use inside a with block)." },
  { label: "repr", detail: "(obj)", type: "function", info: "Return developer string representation." },
  { label: "ValueError", detail: "(msg)", type: "type", info: "Built-in exception for invalid argument values." },
  { label: "KeyError", detail: "(key)", type: "type", info: "Built-in exception for missing dictionary keys." },
  { label: "ZeroDivisionError", detail: "", type: "type", info: "Built-in exception for division by zero." },
  { label: "IndexError", detail: "", type: "type", info: "Built-in exception for out-of-range sequence index." },
  { label: "TypeError", detail: "", type: "type", info: "Built-in exception for incompatible types." },
  { label: "self", detail: "", type: "variable", info: "Current instance inside a class method." },
];
const PY_BUILTIN_SET = new Set(PY_BUILTINS.map((b) => b.label));

const PY_METHODS = [
  { label: "strip", detail: "()", type: "method", info: "Remove leading and trailing whitespace." },
  { label: "rstrip", detail: "(chars=None)", type: "method", info: "Remove trailing characters or whitespace." },
  { label: "lower", detail: "()", type: "method", info: "Return lowercase copy of string." },
  { label: "upper", detail: "()", type: "method", info: "Return uppercase copy of string." },
  { label: "title", detail: "()", type: "method", info: "Return titlecased copy of string." },
  { label: "split", detail: "(sep=None)", type: "method", info: "Split string into a list of substrings." },
  { label: "join", detail: "(iterable)", type: "method", info: "Join strings using this string as separator." },
  { label: "replace", detail: "(old, new)", type: "method", info: "Return copy with old replaced by new." },
  { label: "startswith", detail: "(prefix)", type: "method", info: "Return True if string starts with prefix." },
  { label: "endswith", detail: "(suffix)", type: "method", info: "Return True if string ends with suffix." },
  { label: "find", detail: "(sub)", type: "method", info: "Return lowest index of sub, or -1 if not found." },
  { label: "isdigit", detail: "()", type: "method", info: "Return True if all characters are digits." },
  { label: "isalpha", detail: "()", type: "method", info: "Return True if all characters are letters." },
  { label: "isupper", detail: "()", type: "method", info: "Return True if all cased characters are uppercase." },
  { label: "islower", detail: "()", type: "method", info: "Return True if all cased characters are lowercase." },
  { label: "append", detail: "(item)", type: "method", info: "Add item to the end of a list." },
  { label: "pop", detail: "(index=-1)", type: "method", info: "Remove and return item at index." },
  { label: "extend", detail: "(iterable)", type: "method", info: "Append all elements from iterable to list." },
  { label: "sort", detail: "(key=None)", type: "method", info: "Sort list in place." },
  { label: "count", detail: "(x)", type: "method", info: "Count occurrences of x." },
  { label: "copy", detail: "()", type: "method", info: "Return a shallow copy." },
  { label: "add", detail: "(elem)", type: "method", info: "Add element to a set." },
  { label: "get", detail: "(key, default=None)", type: "method", info: "Return dict value for key, or default if missing." },
  { label: "keys", detail: "()", type: "method", info: "Return view of dictionary keys." },
  { label: "values", detail: "()", type: "method", info: "Return view of dictionary values." },
  { label: "items", detail: "()", type: "method", info: "Return view of (key, value) pairs." },
  { label: "choice", detail: "(seq)", type: "method", info: "Pick a random element from seq (random.choice)." },
  { label: "randint", detail: "(a, b)", type: "method", info: "Pick a random integer between a and b inclusive." },
];

function extractBufferIdentifiers(text) {
  const names = new Set();
  const addName = (raw) => {
    const n = (raw || "").trim();
    if (/^[a-zA-Z_]\w*$/.test(n) && !PY_KEYWORD_SET.has(n) && !PY_BUILTIN_SET.has(n)) {
      names.add(n);
    }
  };

  // Single or tuple assignments: x = ..., a, b = ... (never ==)
  const assignRe = /^[ \t]*([a-zA-Z_]\w*(?:[ \t]*,[ \t]*[a-zA-Z_]\w*)*)[ \t]*=(?!=)/gm;
  // def name(params) and class Name
  const defRe = /\bdef[ \t]+([a-zA-Z_]\w*)[ \t]*\(([^)]*)\)/g;
  const classRe = /\bclass[ \t]+([a-zA-Z_]\w*)/g;
  // for x in ... or for k, v in ...
  const forRe = /\bfor[ \t]+([a-zA-Z_]\w*(?:[ \t]*,[ \t]*[a-zA-Z_]\w*)*)[ \t]+in\b/g;
  // import foo / from x import a, b
  const importRe = /^[ \t]*(?:from[ \t]+[\w.]+[ \t]+)?import[ \t]+([^\n#]+)/gm;

  let m;
  while ((m = assignRe.exec(text)) !== null) {
    m[1].split(",").forEach(addName);
  }
  while ((m = defRe.exec(text)) !== null) {
    addName(m[1]);
    m[2].split(",").forEach((p) => {
      const paramName = p.split("=")[0].split(":")[0].replace(/^\*+/, "").trim();
      addName(paramName);
    });
  }
  while ((m = classRe.exec(text)) !== null) {
    addName(m[1]);
  }
  while ((m = forRe.exec(text)) !== null) {
    m[1].split(",").forEach(addName);
  }
  while ((m = importRe.exec(text)) !== null) {
    m[1].split(",").forEach((part) => {
      const alias = part.split(/\bas\b/);
      addName(alias[alias.length - 1]);
    });
  }

  return Array.from(names).map((label) => ({ label, type: "variable", detail: "local" }));
}

function pythonCompletionSource(context) {
  const dotMatch = context.matchBefore(/\.\w*$/);
  if (dotMatch) {
    return {
      from: dotMatch.from + 1,
      options: PY_METHODS,
    };
  }

  const word = context.matchBefore(/[a-zA-Z_]\w*/);
  if (!word || (word.from === word.to && !context.explicit)) return null;

  const text = context.state.doc.toString();
  const locals = extractBufferIdentifiers(text).filter((item) => item.label !== word.text);

  return {
    from: word.from,
    options: [...locals, ...PY_BUILTINS, ...PY_KEYWORDS],
  };
}

/**
 * VS Code-style smart Backspace in leading indentation:
 * When the cursor sits after only spaces on a line, delete back to the
 * previous 4-space tab stop instead of removing one space at a time.
 */
function smartBackspace(view) {
  const { state } = view;
  if (state.selection.ranges.length !== 1) return false;
  const range = state.selection.main;
  if (!range.empty) return false;
  const line = state.doc.lineAt(range.from);
  const before = line.text.slice(0, range.from - line.from);
  if (before.length >= 2 && /^ +$/.test(before)) {
    const remove = before.length % 4 || 4;
    view.dispatch({
      changes: { from: range.from - remove, to: range.from },
      selection: { anchor: range.from - remove },
      userEvent: "delete.backward",
    });
    return true;
  }
  return false;
}

export class PyEditor {
  constructor(container, { onChange, lintFn }) {
    this.container = container;
    this.onChange = onChange || (() => {});
    this.lintFn = lintFn || (async () => []);
    this.view = null;
    this.fallback = null;
    this.autocompleteEnabled = true;
    this.themeName = "light";
    this._cm = null;
  }

  async init(initialCode = "", themeName = "light") {
    this.themeName = themeName;
    try {
      const [stateMod, viewMod, langMod, cmdMod, autoMod, lintMod, searchMod, pyMod, hlMod] = await Promise.all([
        import("@codemirror/state"),
        import("@codemirror/view"),
        import("@codemirror/language"),
        import("@codemirror/commands"),
        import("@codemirror/autocomplete"),
        import("@codemirror/lint"),
        import("@codemirror/search"),
        import("@codemirror/lang-python"),
        import("@lezer/highlight"),
      ]);

      this._cm = { stateMod, viewMod, langMod, cmdMod, autoMod, lintMod, searchMod, pyMod, hlMod };
      const { EditorState, Compartment, StateField, StateEffect } = stateMod;
      const {
        EditorView,
        Decoration,
        keymap,
        lineNumbers,
        highlightActiveLine,
        highlightActiveLineGutter,
        highlightSpecialChars,
        drawSelection,
        dropCursor,
        rectangularSelection,
        crosshairCursor,
        placeholder,
      } = viewMod;
      const { indentUnit, syntaxHighlighting, HighlightStyle, bracketMatching, indentOnInput } = langMod;
      const { defaultKeymap, history, historyKeymap, indentWithTab, toggleComment } = cmdMod;
      const { autocompletion, closeBrackets, closeBracketsKeymap, completionKeymap, acceptCompletion } = autoMod;
      const { linter } = lintMod;
      const { highlightSelectionMatches, searchKeymap } = searchMod;
      const { python } = pyMod;
      const { tags } = hlMod;

      this.themeCompartment = new Compartment();
      this.autoCompartment = new Compartment();

      // Error & step line decorations
      this.setErrorLineEffect = StateEffect.define();
      this.setStepLineEffect = StateEffect.define();
      const errorLineDeco = Decoration.line({ class: "cm-error-line" });
      const stepLineDeco = Decoration.line({ class: "cm-step-line" });
      const self = this;

      const lineMarkerField = StateField.define({
        create() {
          return Decoration.none;
        },
        update(decos, tr) {
          if (tr.docChanged) return Decoration.none;
          for (const e of tr.effects) {
            if (e.is(self.setErrorLineEffect)) {
              const lineNum = e.value;
              if (!lineNum || lineNum < 1 || lineNum > tr.state.doc.lines) return Decoration.none;
              return Decoration.set([errorLineDeco.range(tr.state.doc.line(lineNum).from)]);
            }
            if (e.is(self.setStepLineEffect)) {
              const lineNum = e.value;
              if (!lineNum || lineNum < 1 || lineNum > tr.state.doc.lines) return Decoration.none;
              return Decoration.set([stepLineDeco.range(tr.state.doc.line(lineNum).from)]);
            }
          }
          return decos;
        },
        provide: (f) => EditorView.decorations.from(f),
      });

      const makeEditorTheme = (isDark) =>
        EditorView.theme(
          {
            "&": {
              backgroundColor: "var(--surface)",
              color: "var(--text)",
            },
            ".cm-content": {
              padding: "10px 0",
            },
            ".cm-cursor, .cm-dropCursor": {
              borderLeftWidth: "2px",
              borderLeftStyle: "solid",
              borderLeftColor: isDark ? "#f1efe8" : "#1c1b18",
            },
            "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
              backgroundColor: isDark ? "rgba(217, 119, 87, 0.30)" : "rgba(196, 93, 60, 0.20)",
            },
            ".cm-selectionMatch": {
              backgroundColor: isDark ? "rgba(241, 239, 232, 0.12)" : "rgba(28, 27, 24, 0.09)",
              borderRadius: "2px",
            },
            "&.cm-focused .cm-matchingBracket, &.cm-focused .cm-nonmatchingBracket": {
              backgroundColor: isDark ? "rgba(217, 119, 87, 0.24)" : "rgba(196, 93, 60, 0.16)",
              outline: isDark ? "1px solid rgba(217, 119, 87, 0.45)" : "1px solid rgba(196, 93, 60, 0.35)",
              borderRadius: "2px",
            },
            ".cm-panels": {
              backgroundColor: "var(--bg-subtle)",
              color: "var(--text)",
              borderTop: "1px solid var(--border)",
            },
            ".cm-searchMatch": {
              backgroundColor: isDark ? "rgba(226, 170, 84, 0.26)" : "rgba(226, 170, 84, 0.32)",
            },
            ".cm-searchMatch.cm-searchMatch-selected": {
              backgroundColor: isDark ? "rgba(217, 119, 87, 0.42)" : "rgba(196, 93, 60, 0.35)",
            },
          },
          { dark: isDark }
        );

      this.lightThemeExt = [
        makeEditorTheme(false),
        syntaxHighlighting(
          HighlightStyle.define([
            { tag: [tags.keyword, tags.operatorKeyword, tags.controlKeyword], color: "#a63a1e", fontWeight: "500" },
            { tag: [tags.string, tags.special(tags.string)], color: "#246c45" },
            { tag: [tags.number, tags.bool, tags.null], color: "#7b4397" },
            { tag: [tags.comment], color: "#8c877c", fontStyle: "italic" },
            { tag: [tags.function(tags.variableName), tags.definition(tags.function(tags.variableName))], color: "#28588f" },
            { tag: [tags.operator], color: "#5e5a52" },
            { tag: [tags.className, tags.typeName], color: "#9e6415" },
          ])
        ),
      ];

      this.darkThemeExt = [
        makeEditorTheme(true),
        syntaxHighlighting(
          HighlightStyle.define([
            { tag: [tags.keyword, tags.operatorKeyword, tags.controlKeyword], color: "#e58868", fontWeight: "500" },
            { tag: [tags.string, tags.special(tags.string)], color: "#7bc69a" },
            { tag: [tags.number, tags.bool, tags.null], color: "#c99cf0" },
            { tag: [tags.comment], color: "#7f7b71", fontStyle: "italic" },
            { tag: [tags.function(tags.variableName), tags.definition(tags.function(tags.variableName))], color: "#7fb3e8" },
            { tag: [tags.operator], color: "#b6b2a8" },
            { tag: [tags.className, tags.typeName], color: "#e2aa54" },
          ])
        ),
      ];

      const pyLinter = linter(
        async (view) => {
          const code = view.state.doc.toString();
          if (!code.trim()) return [];
          const items = await this.lintFn(code);
          return items
            .map((d) => {
              const lineNum = Math.min(Math.max(1, d.line), view.state.doc.lines);
              const line = view.state.doc.line(lineNum);
              const from = Math.min(line.from + Math.max(0, (d.col || 1) - 1), line.to);
              const to = Math.min(Math.max(from + 1, line.from + (d.endCol || d.col || 1)), line.to);
              return {
                from,
                to: Math.max(from, to),
                severity: "error",
                message: d.message,
              };
            })
            .filter(Boolean);
        },
        { delay: 550 }
      );

      // Standard VS Code keybindings only (no custom Cmd+Enter Run override)
      const vscodeKeymap = keymap.of([
        { key: "Mod-/", run: toggleComment },
        { key: "Tab", run: acceptCompletion },
        { key: "Backspace", run: smartBackspace },
      ]);

      this.autoExtOn = autocompletion({
        override: [pythonCompletionSource],
        activateOnTyping: true,
      });
      this.autoExtOff = [];

      // Navigation loads a new document. Its undo history must never contain a different exercise.
      this.createState = (doc) => EditorState.create({
        doc,
        extensions: [
          lineNumbers(),
          highlightActiveLineGutter(),
          highlightSpecialChars(),
          history(),
          drawSelection({ cursorBlinkRate: 1000 }),
          dropCursor(),
          EditorState.allowMultipleSelections.of(true),
          EditorState.tabSize.of(4),
          indentOnInput(),
          indentUnit.of("    "),
          bracketMatching(),
          closeBrackets(),
          rectangularSelection(),
          crosshairCursor(),
          highlightActiveLine(),
          highlightSelectionMatches(),
          python(),
          placeholder("Write your Python code here…"),
          this.themeCompartment.of(this.themeName === "dark" ? this.darkThemeExt : this.lightThemeExt),
          this.autoCompartment.of(this.autocompleteEnabled ? this.autoExtOn : this.autoExtOff),
          lineMarkerField,
          pyLinter,
          vscodeKeymap,
          keymap.of([
            ...closeBracketsKeymap,
            ...completionKeymap,
            ...searchKeymap,
            ...defaultKeymap,
            ...historyKeymap,
            indentWithTab,
          ]),
          EditorView.updateListener.of((update) => {
            if (update.docChanged) {
              this.onChange(update.state.doc.toString());
            }
          }),
        ],
      });

      this.container.innerHTML = "";
      this.view = new EditorView({ state: this.createState(initialCode), parent: this.container });

      // Clicking empty space below the last line focuses the editor cleanly
      this.container.addEventListener("mousedown", (e) => {
        if (!this.view) return;
        if (e.target.closest(".cm-panel, .cm-tooltip")) return;
        if (!this.view.hasFocus && e.target === this.container) {
          e.preventDefault();
          this.view.focus();
        }
      });
    } catch (err) {
      console.warn("CodeMirror failed to load, falling back to plain textarea:", err);
      this._initFallback(initialCode);
    }
  }

  _initFallback(initialCode) {
    const ta = document.createElement("textarea");
    ta.className = "fallback-editor";
    ta.spellcheck = false;
    ta.placeholder = "Write your Python code here…";
    ta.value = initialCode;
    ta.addEventListener("input", () => {
      this.onChange(ta.value);
    });
    ta.addEventListener("keydown", (e) => {
      if (e.key === "Tab") {
        e.preventDefault();
        const s = ta.selectionStart;
        ta.value = ta.value.slice(0, s) + "    " + ta.value.slice(ta.selectionEnd);
        ta.selectionStart = ta.selectionEnd = s + 4;
        this.onChange(ta.value);
      }
    });
    this.container.innerHTML = "";
    this.container.appendChild(ta);
    this.fallback = ta;
  }

  getValue() {
    if (this.view) return this.view.state.doc.toString();
    return this.fallback ? this.fallback.value : "";
  }

  setValue(text, { silent = false } = {}) {
    if (this.view) {
      if (silent) {
        this.view.setState(this.createState(text));
      } else {
        // A user-initiated Clear or Reset remains undoable within this document.
        this.view.dispatch({
          changes: { from: 0, to: this.view.state.doc.length, insert: text },
          annotations: this._cm.cmdMod.isolateHistory.of("full"),
        });
      }
    } else if (this.fallback) {
      this.fallback.value = text;
      if (!silent) this.onChange(text);
    }
  }

  setTheme(themeName) {
    this.themeName = themeName;
    if (this.view && this.themeCompartment) {
      this.view.dispatch({
        effects: this.themeCompartment.reconfigure(themeName === "dark" ? this.darkThemeExt : this.lightThemeExt),
      });
    }
  }

  setAutocomplete(enabled) {
    this.autocompleteEnabled = enabled;
    if (this.view && this.autoCompartment) {
      this.view.dispatch({
        effects: this.autoCompartment.reconfigure(enabled ? this.autoExtOn : this.autoExtOff),
      });
    }
  }

  setErrorLine(lineNum) {
    if (this.view && this.setErrorLineEffect) {
      this.view.dispatch({ effects: this.setErrorLineEffect.of(lineNum || null) });
    }
  }

  clearErrorLine() {
    this.setErrorLine(null);
  }

  setStepLine(lineNum) {
    if (this.view && this.setStepLineEffect) {
      const effects = [this.setStepLineEffect.of(lineNum || null)];
      if (lineNum && lineNum >= 1 && lineNum <= this.view.state.doc.lines) {
        const line = this.view.state.doc.line(lineNum);
        const EditorViewCls = this._cm?.viewMod?.EditorView;
        if (EditorViewCls?.scrollIntoView) {
          effects.push(EditorViewCls.scrollIntoView(line.from, { y: "center" }));
        }
      }
      this.view.dispatch({ effects });
    }
  }

  clearStepLine() {
    this.setStepLine(null);
  }

  goToLine(lineNum) {
    if (!this.view || !lineNum) return;
    const clamped = Math.min(Math.max(1, lineNum), this.view.state.doc.lines);
    const line = this.view.state.doc.line(clamped);
    const effects = [];
    const EditorViewCls = this._cm?.viewMod?.EditorView;
    if (EditorViewCls?.scrollIntoView) {
      effects.push(EditorViewCls.scrollIntoView(line.from, { y: "center" }));
    }
    this.view.dispatch({
      selection: { anchor: line.from },
      effects,
    });
    this.view.focus();
  }

  focus() {
    if (this.view) this.view.focus();
    else if (this.fallback) this.fallback.focus();
  }
}
