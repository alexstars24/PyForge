/* PyForge Python Formula Sheet — Concise Syntax Reference (IB Data Booklet Style) */

export const REFERENCE_SECTIONS = [
  {
    id: "basics",
    shortTitle: "Basics",
    title: "Basics, Types & I/O",
    items: [
      { code: "print(a, b)", desc: "Display values separated by a space" },
      { code: "# comment", desc: "Note ignored by Python" },
      { code: "x = 10", desc: "Bind name x to value 10" },
      { code: "int / float / str / bool", desc: "4 core types (42, 3.14, \"hi\", True)" },
      { code: "type(x)", desc: "Inspect the type of x" },
      {
        code: "raw = input()", desc: "Read one line of text (always returns str)",
        example: { key: "read", lesson: "1.4", page: 0, code: "raw = input()\nprint(raw + raw)", output: "0707", inputs: ["07"] },
      },
      {
        code: "int(\"42\")  /  float(\"3.5\")", desc: "Convert text to integer or decimal number",
        example: { key: "convert", lesson: "1.4", page: 2, code: "age = int(input())\nprint(age + 1)", output: "18", inputs: ["17"] },
      },
      { code: "str(42)", desc: "Convert a value to text" },
      {
        code: "a, b = map(int, input().split())", desc: "Read two integers from one line",
        example: { key: "map", lesson: "6.3", page: 3, code: "a, b = map(int, input().split())\nprint(a + b)", output: "17", inputs: ["12 5"] },
      },
    ],
  },
  {
    id: "math",
    shortTitle: "Math",
    title: "Arithmetic & Formatting",
    items: [
      { code: "a + b  a - b  a * b", desc: "Add, subtract, multiply" },
      { code: "7 / 2  →  3.5", desc: "Regular division (always returns float)" },
      {
        code: "7 // 2  →  3", desc: "Floor division (rounds down; -7 // 2 is -4)",
        example: { key: "divide", lesson: "1.3", page: 1, code: "print(-7 // 2, -7 % 2)", output: "-4 1" },
      },
      { code: "7 % 2  →  1", desc: "Modulo (remainder after floor division)" },
      { code: "2 ** 5  →  32", desc: "Exponentiation (power)" },
      { code: "x += 1   x -= 1   x *= 2", desc: "Update variable in shorthand" },
      { code: "abs(x)  /  round(x, 2)", desc: "Absolute value / round to 2 decimals" },
      { code: "import math", desc: "math.sqrt(x), math.log10(x), math.pi" },
      {
        code: "f\"{x:.2f}\"", desc: "Format an f-string with 2 decimals (13.5 → 13.50)",
        example: { key: "format", lesson: "1.5", page: 2, code: "x = 3.5\nprint(f\"{x:.2f}\")", output: "3.50" },
      },
      {
        code: "f\"{x:,.1f}\"", desc: "Format an f-string with thousands separators and 1 decimal",
        example: { key: "groupDigits", lesson: "1.5", page: 2, code: "x = 1234.56\nprint(f\"{x:,.1f}\")", output: "1,234.6" },
      },
    ],
  },
  {
    id: "conditionals",
    shortTitle: "Logic",
    title: "Conditionals & Logic",
    items: [
      { code: "==  !=  <  <=  >  >=", desc: "Comparisons (return True or False)" },
      { code: "0 <= x <= 100", desc: "Chained comparison" },
      { code: "not  →  and  →  or", desc: "Logical operators (in precedence order)" },
      {
        code: "x in (\"a\", \"b\")", desc: "Test membership in a group or sequence",
        example: { key: "membership", lesson: "2.4", page: 3, code: "x = \"no\"\nprint(x in (\"y\", \"yes\"))", output: "False" },
      },
      { code: "x is None  /  x is not None", desc: "Check for None (identity check)" },
      {
        code: "if cond:\n    ...\nelif cond2:\n    ...\nelse:\n    ...", desc: "Multi-way branch (first True wins; 4-space indent)",
        example: { key: "branch", lesson: "2.2", page: 3, code: "n = 8\nif n >= 5:\n    print(\"A\")\nelif n >= 2:\n    print(\"B\")", output: "A" },
      },
      { code: "False, None, 0, 0.0, \"\", [], {}", desc: "Values that act as False (falsy)" },
    ],
  },
  {
    id: "loops",
    shortTitle: "Loops",
    title: "Loops",
    items: [
      {
        code: "while cond:\n    ...", desc: "Repeat while condition stays True",
        example: { key: "loop", lesson: "3.1", page: 1, code: "n = 3\nwhile n > 0:\n    n -= 1\nprint(n)", output: "0" },
      },
      { code: "while True:\n    if stop: break", desc: "Sentinel loop exited by break" },
      { code: "break  /  continue", desc: "Exit loop immediately / skip to next pass" },
      { code: "for x in iterable:\n    ...", desc: "Step through items (range, str, list, dict)" },
      { code: "range(5)", desc: "0, 1, 2, 3, 4 (stops before 5)" },
      {
        code: "range(1, n + 1)", desc: "1 through n inclusive",
        example: { key: "range", lesson: "3.3", page: 0, code: "for i in range(2, 5):\n    print(i)", output: "2\n3\n4" },
      },
      { code: "range(10, 0, -2)", desc: "Count down by step -2 (10, 8, 6, 4, 2)" },
      { code: "for i, x in enumerate(seq):", desc: "Loop with both index and item" },
    ],
  },
  {
    id: "functions",
    shortTitle: "Functions",
    title: "Functions",
    items: [
      {
        code: "def f(a, b):\n    return a + b", desc: "Define function and hand back a value",
        example: { key: "give", lesson: "4.2", page: 2, code: "def f(a, b):\n    return a + b\n\nprint(f(2, 4) * 3)", output: "18" },
      },
      {
        code: "def f(a, b=0):", desc: "Optional parameter with immutable default",
        example: { key: "default", lesson: "4.3", page: 0, code: "def f(a, b=1):\n    return a * b\n\nprint(f(3), f(3, b=4))", output: "3 12" },
      },
      { code: "f(10, b=2)", desc: "Pass argument by keyword name" },
      { code: "return q, r", desc: "Return multiple values (as a tuple)" },
      { code: "No return reached", desc: "Function automatically returns None" },
    ],
  },
  {
    id: "strings",
    shortTitle: "Strings",
    title: "Strings (Immutable)",
    items: [
      { code: "s[0]  /  s[-1]", desc: "First character / last character" },
      {
        code: "s[start:stop:step]", desc: "Slice copy (stop excluded); s[::-1] reverses",
        example: { key: "slice", lesson: "5.1", page: 1, code: "s = \"ORBIT\"\nprint(s[1:4], s[::-1])", output: "RBI TIBRO" },
      },
      { code: "s.strip()", desc: "Remove leading and trailing whitespace" },
      { code: "s.lower()  /  s.upper()  /  s.title()", desc: "Return case-converted copy" },
      { code: "s.replace(old, new)", desc: "Replace all occurrences of old with new" },
      {
        code: "s.split()  /  s.split(\",\")", desc: "Split whitespace runs / split exact delimiter",
        example: { key: "split", lesson: "5.2", page: 1, code: "print(\"a  b\".split())\nprint(\"a,,b\".split(\",\"))", output: "['a', 'b']\n['a', '', 'b']" },
      },
      {
        code: "sep.join(words)", desc: "Join list of strings using sep",
        example: { key: "join", lesson: "5.2", page: 1, code: "print(\"-\".join([\"red\", \"blue\"]))", output: "red-blue" },
      },
      { code: "s.startswith(p)  /  s.endswith(p)", desc: "Check prefix or suffix (accepts tuple)" },
      { code: "ord(ch)  /  chr(code)", desc: "Char → Unicode integer / integer → char" },
    ],
  },
  {
    id: "lists",
    shortTitle: "Lists",
    title: "Lists (Mutable)",
    items: [
      {
        code: "nums = [10, 20, 30]", desc: "Create an ordered, editable list",
        example: { key: "grid", lesson: "5.3", page: 3, code: "grid = [[3, 5], [2, 7]]\nprint(grid[1][0])", output: "2" },
      },
      { code: "nums[0] = 99", desc: "Update element in place" },
      {
        code: "nums.append(x)  /  nums.pop()", desc: "Add to end (returns None) / remove & return last",
        example: { key: "append", lesson: "5.3", page: 1, code: "nums = [2]\nresult = nums.append(5)\nprint(nums, result)", output: "[2, 5] None" },
      },
      { code: "len(a)  sum(a)  min(a)  max(a)", desc: "Built-in sequence summaries" },
      { code: "sorted(nums)", desc: "Return a new sorted list (leaves original intact)" },
      { code: "nums.sort()", desc: "Sort in place (returns None)" },
      {
        code: "nums.copy()  /  list(nums)", desc: "Shallow copy to avoid aliasing",
        example: { key: "copy", lesson: "5.4", page: 2, code: "a = [[1]]\nb = a.copy()\nb[0][0] = 4\nprint(a)", output: "[[4]]" },
      },
    ],
  },
  {
    id: "collections",
    shortTitle: "Dicts/Sets",
    title: "Dicts, Tuples & Sets",
    items: [
      { code: "d = {\"a\": 1, \"b\": 2}", desc: "Key-value map (preserves insertion order)" },
      {
        code: "d[k]  /  d.get(k, 0)", desc: "Lookup (KeyError if missing) / safe default",
        example: { key: "lookup", lesson: "6.1", page: 2, code: "d = {}\nprint(d.get(\"x\", 0), d)", output: "0 {}" },
      },
      { code: "k in d", desc: "Fast average O(1) key membership test" },
      {
        code: "for k, v in d.items():", desc: "Iterate over (key, value) pairs",
        example: { key: "items", lesson: "6.2", page: 0, code: "d = {\"cat\": 2}\nfor k, v in d.items():\n    print(k, v)", output: "cat 2" },
      },
      { code: "p = (3, 4)   single = (5,)", desc: "Tuple (hashable only when every item is hashable)" },
      { code: "x, y = p", desc: "Unpack tuple into named variables" },
      { code: "s = set()   s = {1, 2, 3}", desc: "Unique hashable items (never {} for empty set)" },
      {
        code: "A | B   A & B   A - B   A ^ B", desc: "Set union, intersection, difference, symmetric diff",
        example: { key: "set", lesson: "6.4", page: 1, code: "a = {1, 2}\nb = {2, 3}\nprint(sorted(a ^ b))", output: "[1, 3]" },
      },
    ],
  },
  {
    id: "errors-classes",
    shortTitle: "Classes",
    title: "Errors, Classes & Modules",
    items: [
      {
        code: "try:\n    ...\nexcept ValueError:", desc: "Catch a specific exception cleanly",
        example: { key: "exception", lesson: "7.2", page: 1, code: "try:\n    print(int(\"3.5\"))\nexcept ValueError:\n    print(\"Invalid\")", output: "Invalid" },
      },
      { code: "Name / Type / Value / Index / Key", desc: "Common runtime errors (+ ZeroDivisionError)" },
      {
        code: "class Probe:\n    def __init__(self, name):\n        self.name = name", desc: "Class blueprint + instance initializer",
        example: { key: "instance", lesson: "7.3", page: 1, code: "class Probe:\n    def __init__(self, name):\n        self.name = name\n\np = Probe(\"A\")\nprint(p.name)", output: "A" },
      },
      { code: "def __str__(self):\n    return f\"{self.name}\"", desc: "Custom human-readable string for print()" },
      { code: "import random", desc: "random.choice(seq), random.randint(a, b) inclusive" },
      { code: "from itertools import permutations", desc: "All orderings of a sequence" },
    ],
  },
  {
    id: "stage2-idioms",
    shortTitle: "Idioms",
    title: "Concise Python & Gotchas (Stage 2)",
    items: [
      { code: "[expr for x in items if cond]", desc: "List comprehension (filter & transform)" },
      { code: "{k: v for k, v in d.items() if cond}", desc: "Dict comprehension; {expr for x in xs} for set" },
      { code: "a if cond else b", desc: "Inline conditional expression" },
      { code: "for i, x in enumerate(seq, start=1):", desc: "Loop with counter and item" },
      { code: "for a, b in zip(xs, ys):", desc: "Step through two sequences in parallel" },
      { code: "sorted(items, key=lambda x: (-x[1], x[0]))", desc: "Multi-key sort (negate numbers for descending)" },
      { code: "sum(x*x for x in xs)  /  any(...)  /  all(...)", desc: "Lazy generator expressions and short-circuit checks" },
      { code: "def f(*args, **kwargs):", desc: "Accept variable positional / keyword arguments" },
      { code: "from collections import Counter, defaultdict", desc: "Counter(xs).most_common(n) / defaultdict(list)" },
      { code: "def f(x, items=None):\n    if items is None: items = []", desc: "Safe mutable default pattern" },
      { code: "import copy; copy.deepcopy(nested)", desc: "Independent copy of nested lists/dicts" },
    ],
  },
  {
    id: "stage2-files",
    shortTitle: "Files/re",
    title: "Files, CSV, JSON & Regex (Stage 2)",
    items: [
      { code: "with open(\"data.txt\", \"r\") as f:", desc: "Open file and auto-close ('w' overwrites, 'a' appends)" },
      { code: "from pathlib import Path\nPath(\"a.txt\").read_text()", desc: "Modern path handling & one-line read/write" },
      { code: "for row in csv.DictReader(f):", desc: "Parse CSV rows into dicts keyed by header" },
      { code: "json.load(f)  /  json.dump(obj, f, indent=2)", desc: "Read/write JSON files (loads/dumps for strings)" },
      { code: "re.findall(r\"\\d+\", text)", desc: "Find all regex matches as a list of strings" },
      { code: "m = re.search(r\"id=(\\d+)\", text)\nm.group(1)", desc: "Extract capture group from first match" },
    ],
  },
  {
    id: "stage2-oop",
    shortTitle: "OOP/Perf",
    title: "Dataclasses, Errors & Efficiency (Stage 2)",
    items: [
      { code: "@dataclass\nclass Star:\n    name: str\n    dist: float = 0.0", desc: "Auto-generates __init__, __repr__, and __eq__" },
      { code: "class Child(Parent):\n    def __init__(self, x):\n        super().__init__(x)", desc: "Inherit and extend parent behavior" },
      { code: "raise ValueError(\"must be > 0\")", desc: "Fail immediately on invalid input" },
      { code: "assert result == expected", desc: "Verify condition in tests (raises AssertionError)" },
      { code: "x in my_set  /  bisect.bisect_left(a, x)", desc: "O(1) hash lookup / O(log n) sorted binary search" },
    ],
  },
  {
    id: "stage2-tools",
    shortTitle: "Tools/Git",
    title: "Modules, venv & Git (Stage 2)",
    items: [
      { code: "if __name__ == \"__main__\":", desc: "Run demo/CLI code only when executed directly, not on import" },
      { code: "python3 -m venv .venv\nsource .venv/bin/activate", desc: "Create and activate an isolated local Python environment" },
      { code: "pip install pkg   pip freeze > requirements.txt", desc: "Install packages and record exact versions" },
      { code: "pytest", desc: "Run all test_*() functions in test_*.py files" },
      { code: "git status   git diff   git add <file>", desc: "Inspect working tree and stage changes for the next snapshot" },
      { code: "git commit -m \"msg\"   git push", desc: "Save snapshot to history and upload to GitHub" },
      { code: "git switch -c feat   git merge feat", desc: "Create/switch branch pointer and merge back into main" },
    ],
  },
];
