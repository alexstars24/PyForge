/* Chapter 8: Mixed Practice — Unlabeled Stage 1 Synthesis Problems */
/* No topic hints, no starter code: choose the right data structures and control flow yourself. */

export const CH8_LESSONS = [
  /* ------------------------------------------------------------------ 8.1 */
  {
    id: "8.1",
    chapterId: "ch8",
    number: "8.1",
    title: "Run-Length Compressor",
    body: [],
    task: {
      title: "Compress consecutive characters",
      prompt:
        "Write a function <code>compress(text)</code> that compresses consecutive runs of identical characters into each character followed by its run length.",
      specs: [
        "Define <code>compress(text)</code> taking one string and returning a compressed string.",
        "Each maximal run of identical characters becomes <code>&lt;char&gt;&lt;count&gt;</code> (for example, <code>\"aaabbc\"</code> becomes <code>\"a3b2c1\"</code>).",
        "An empty string returns <code>\"\"</code>; a single character like <code>\"x\"</code> returns <code>\"x1\"</code>.",
        "Case matters: <code>\"AAa\"</code> becomes <code>\"A2a1\"</code>.",
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "compress(\"aaabbc\")", output: "\"a3b2c1\"" },
        { input: "compress(\"AAa\")", output: "\"A2a1\"" },
        { input: "compress(\"\")", output: "\"\"" },
      ],
      tests: [
        { label: "Standard runs", call: "compress", args: ["aaabbc"], expectedReturn: "a3b2c1" },
        { label: "Empty string", call: "compress", args: [""], expectedReturn: "" },
        { label: "Single char", call: "compress", args: ["x"], expectedReturn: "x1" },
        { label: "Case sensitive", call: "compress", args: ["AAa"], expectedReturn: "A2a1" },
        { label: "Repeated char later", call: "compress", args: ["abbaa"], expectedReturn: "a1b2a2" },
        { label: "Long run", call: "compress", args: ["zzzzzzzzzz"], expectedReturn: "z10" },
      ],
      astConstraints: [],
      hints: [
        "Handle <code>text == \"\"</code> first so you can safely start tracking <code>current = text[0]</code> and <code>count = 1</code>.",
        "Loop over <code>text[1:]</code>: if <code>ch == current</code>, increment <code>count</code>; otherwise append <code>f\"{current}{count}\"</code> to a list of parts and reset <code>current</code> and <code>count</code>.",
        "Do not forget to flush the final run after the loop ends, then join the parts with <code>\"\".join(parts)</code>.",
      ],
      solution: {
        code: `def compress(text):
    if not text:
        return ""
    parts = []
    current = text[0]
    count = 1
    for ch in text[1:]:
        if ch == current:
            count += 1
        else:
            parts.append(f"{current}{count}")
            current = ch
            count = 1
    parts.append(f"{current}{count}")
    return "".join(parts)
`,
        explain: [
          "Track the active character and its count as you scan left to right.",
          "Whenever the character changes, emit the completed run and start a new one; emit the last run after the loop.",
        ],
      },
    },
    variant: null,
  },

  /* ------------------------------------------------------------------ 8.2 */
  {
    id: "8.2",
    chapterId: "ch8",
    number: "8.2",
    title: "Balanced Brackets",
    body: [],
    task: {
      title: "Validate nested brackets",
      prompt:
        "Write a function <code>is_balanced(text)</code> that checks whether all <code>()</code>, <code>[]</code>, and <code>{}</code> brackets in <code>text</code> are properly matched and nested.",
      specs: [
        "Define <code>is_balanced(text)</code> returning <code>True</code> if brackets are balanced and <code>False</code> otherwise.",
        "Ignore any characters that are not one of <code>()[]{}</code> (letters, digits, operators, spaces).",
        "Every closing bracket must match the most recent unmatched opening bracket.",
        "An empty string or a string with no brackets returns <code>True</code>.",
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "is_balanced(\"([a + b])\")", output: "True" },
        { input: "is_balanced(\"([)]\")", output: "False" },
        { input: "is_balanced(\"(()\")", output: "False" },
      ],
      tests: [
        { label: "Nested expression", call: "is_balanced", args: ["([a + b]) * {c - d}"], expectedReturn: true },
        { label: "Crossed brackets", call: "is_balanced", args: ["([)]"], expectedReturn: false },
        { label: "Unclosed opener", call: "is_balanced", args: ["(()"], expectedReturn: false },
        { label: "Extra closer", call: "is_balanced", args: ["())"], expectedReturn: false },
        { label: "No brackets", call: "is_balanced", args: ["hello world"], expectedReturn: true },
        { label: "Empty string", call: "is_balanced", args: [""], expectedReturn: true },
      ],
      astConstraints: [],
      hints: [
        "Think of a stack (a Python list with <code>.append()</code> and <code>.pop()</code>): push opening brackets as you see them.",
        "Store matching pairs in a dict like <code>pairs = {\")\": \"(\", \"]\": \"[\", \"}\": \"{\"}</code>.",
        "On a closing bracket, fail if the stack is empty or <code>stack.pop() != pairs[ch]</code>. At the end, return <code>len(stack) == 0</code>.",
      ],
      solution: {
        code: `def is_balanced(text):
    pairs = {")": "(", "]": "[", "}": "{"}
    openers = set(pairs.values())
    stack = []
    for ch in text:
        if ch in openers:
            stack.append(ch)
        elif ch in pairs:
            if not stack or stack.pop() != pairs[ch]:
                return False
    return len(stack) == 0
`,
        explain: [
          "A list used as a stack keeps unmatched opening brackets in last-in, first-out order.",
          "Any mismatch, premature closing bracket, or leftover opener at the end returns False.",
        ],
      },
    },
    variant: null,
  },

  /* ------------------------------------------------------------------ 8.3 */
  {
    id: "8.3",
    chapterId: "ch8",
    number: "8.3",
    title: "Anagram Groups",
    body: [],
    task: {
      title: "Group words by anagram family",
      prompt:
        "Write a function <code>group_anagrams(words)</code> that groups strings containing the exact same letters (in any order) into sublists.",
      specs: [
        "Define <code>group_anagrams(words)</code> taking a list of lowercase strings and returning a list of lists.",
        "Preserve the order in which each group first appears, and preserve each word's relative order within its group.",
        "An empty input list returns <code>[]</code>.",
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        {
          input: "group_anagrams([\"eat\", \"tea\", \"tan\", \"ate\", \"nat\", \"bat\"])",
          output: "[[\"eat\", \"tea\", \"ate\"], [\"tan\", \"nat\"], [\"bat\"]]",
        },
        { input: "group_anagrams([])", output: "[]" },
      ],
      tests: [
        {
          label: "Mixed anagrams",
          call: "group_anagrams",
          args: [["eat", "tea", "tan", "ate", "nat", "bat"]],
          expectedReturn: [["eat", "tea", "ate"], ["tan", "nat"], ["bat"]],
        },
        { label: "Empty list", call: "group_anagrams", args: [[]], expectedReturn: [] },
        { label: "No anagrams", call: "group_anagrams", args: [["dog", "cat", "bird"]], expectedReturn: [["dog"], ["cat"], ["bird"]] },
        { label: "Duplicates kept", call: "group_anagrams", args: [["ab", "ba", "ab"]], expectedReturn: [["ab", "ba", "ab"]] },
        { label: "Single word", call: "group_anagrams", args: [["python"]], expectedReturn: [["python"]] },
      ],
      astConstraints: [],
      hints: [
        "Two words are anagrams if and only if their sorted characters match: <code>\"\".join(sorted(word))</code>.",
        "Use that sorted signature as a dictionary key mapping to a list of matching words.",
        "Python dicts preserve insertion order, so <code>list(groups.values())</code> returns groups in first-seen order.",
      ],
      solution: {
        code: `def group_anagrams(words):
    groups = {}
    for word in words:
        key = "".join(sorted(word))
        if key not in groups:
            groups[key] = []
        groups[key].append(word)
    return list(groups.values())
`,
        explain: [
          "Sorting a word's characters creates a canonical key shared by all of its anagrams.",
          "Grouping into a dict preserves both first-seen group order and word order inside each group.",
        ],
      },
    },
    variant: null,
  },

  /* ------------------------------------------------------------------ 8.4 */
  {
    id: "8.4",
    chapterId: "ch8",
    number: "8.4",
    title: "Score Table Cleaner",
    body: [],
    task: {
      title: "Parse noisy score rows safely",
      prompt:
        "Write a function <code>summarize_scores(lines)</code> that parses a list of <code>\"name,score\"</code> strings, ignores malformed rows, and returns each student's average score rounded to 2 decimal places.",
      specs: [
        "Define <code>summarize_scores(lines)</code> taking a list of strings and returning a dict mapping each cleaned student name (stripped of outer whitespace) to their average score (<code>round(avg, 2)</code>).",
        "Skip blank lines, rows without a single comma, rows with an empty name, or rows whose score cannot be converted with <code>float()</code>.",
        "If no valid rows exist, return <code>{}</code>.",
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        {
          input: "summarize_scores([\"Ava, 90\", \"Ben, 80\", \"Ava, 95\", \"bad row\", \"Ben, N/A\"])",
          output: "{\"Ava\": 92.5, \"Ben\": 80.0}",
        },
      ],
      tests: [
        {
          label: "Mixed valid and invalid rows",
          call: "summarize_scores",
          args: [["Ava, 90", "Ben, 80", "Ava, 95", "bad row", "Ben, N/A", ""]],
          expectedReturn: { Ava: 92.5, Ben: 80.0 },
        },
        {
          label: "Rounding to 2 decimals",
          call: "summarize_scores",
          args: [["Kai, 10", "Kai, 10", "Kai, 11"]],
          expectedReturn: { Kai: 10.33 },
        },
        {
          label: "Empty name and extra comma skipped",
          call: "summarize_scores",
          args: [[", 50", "Mia, 80, 90", "  Mia , 88.5 "]],
          expectedReturn: { Mia: 88.5 },
        },
        { label: "All invalid", call: "summarize_scores", args: [["", "oops", "A, nope"]], expectedReturn: {} },
        { label: "Empty input", call: "summarize_scores", args: [[]], expectedReturn: {} },
      ],
      astConstraints: [],
      hints: [
        "Split each line on <code>\",\"</code>; if <code>len(parts) != 2</code>, skip it with <code>continue</code>.",
        "Strip both parts, skip if <code>name == \"\"</code>, and convert the score inside <code>try: score = float(raw_score)</code> / <code>except ValueError: continue</code>.",
        "Collect scores in a dict of lists (<code>scores[name].append(score)</code>), then compute <code>round(sum(vals) / len(vals), 2)</code> for each student.",
      ],
      solution: {
        code: `def summarize_scores(lines):
    totals = {}
    for line in lines:
        parts = line.split(",")
        if len(parts) != 2:
            continue
        name = parts[0].strip()
        if not name:
            continue
        try:
            score = float(parts[1].strip())
        except ValueError:
            continue
        if name not in totals:
            totals[name] = []
        totals[name].append(score)
    result = {}
    for name, vals in totals.items():
        result[name] = round(sum(vals) / len(vals), 2)
    return result
`,
        explain: [
          "Validate structure first (two comma-separated parts, non-empty name), then guard float conversion with try/except ValueError.",
          "Group all valid scores per student before computing the rounded mean.",
        ],
      },
    },
    variant: null,
  },

  /* ------------------------------------------------------------------ 8.5 */
  {
    id: "8.5",
    chapterId: "ch8",
    number: "8.5",
    title: "Inventory Ledger",
    body: [],
    task: {
      title: "Track stock levels with a class",
      prompt:
        "Design an <code>Inventory</code> class that tracks item quantities, prevents removing more stock than is available, flags low-stock items, and formats a summary.",
      specs: [
        "Define <code>class Inventory</code> whose <code>__init__(self)</code> starts with an empty stock record.",
        "<code>add(self, item, qty)</code> adds <code>qty</code> units of <code>item</code> if <code>qty &gt; 0</code> (ignore non-positive quantities).",
        "<code>remove(self, item, qty)</code> subtracts <code>qty</code> and returns <code>True</code> only if <code>qty &gt; 0</code> and current stock of <code>item</code> is at least <code>qty</code>; otherwise leaves stock unchanged and returns <code>False</code>.",
        "<code>stock(self, item)</code> returns the current quantity of <code>item</code> (<code>0</code> if never added).",
        "<code>low_stock(self, threshold)</code> returns a sorted list of item names whose stock is strictly greater than <code>0</code> and less than or equal to <code>threshold</code>.",
        "<code>__str__(self)</code> returns <code>\"Inventory(N items, M total)\"</code> where <code>N</code> is the number of distinct items with stock &gt; 0 and <code>M</code> is the sum of all units.",
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        {
          input: "inv = Inventory(); inv.add(\"bolt\", 10); inv.remove(\"bolt\", 3); str(inv)",
          output: "\"Inventory(1 items, 7 total)\"",
        },
      ],
      tests: [
        {
          label: "Add, stock, and __str__",
          testCode: "inv = Inventory()\ninv.add('bolt', 10)\ninv.add('bolt', -5)\ninv.add('nut', 0)\n_result = (inv.stock('bolt'), inv.stock('nut'), str(inv))",
          expectedReturnPy: "(10, 0, 'Inventory(1 items, 10 total)')",
        },
        {
          label: "Remove valid and invalid quantities",
          testCode: "inv = Inventory()\ninv.add('cable', 10)\nr1 = inv.remove('cable', 6)\nr2 = inv.remove('cable', 5)\nr3 = inv.remove('cable', 0)\nr4 = inv.remove('missing', 1)\n_result = (r1, r2, r3, r4, inv.stock('cable'))",
          expectedReturnPy: "(True, False, False, False, 4)",
        },
        {
          label: "low_stock excludes 0 and sorts names",
          testCode: "inv = Inventory()\ninv.add('lens', 3)\ninv.add('fuse', 2)\ninv.add('mirror', 10)\ninv.add('wire', 1)\ninv.remove('wire', 1)\n_result = inv.low_stock(3)",
          expectedReturnPy: "['fuse', 'lens']",
        },
        {
          label: "Depleted item excluded from __str__ count",
          testCode: "inv = Inventory()\ninv.add('a', 5)\ninv.add('b', 2)\ninv.remove('b', 2)\n_result = str(inv)",
          expectedReturnPy: "'Inventory(1 items, 5 total)'",
        },
        {
          label: "Independent instances",
          testCode: "a = Inventory()\nb = Inventory()\na.add('sensor', 4)\n_result = (a.stock('sensor'), b.stock('sensor'))",
          expectedReturnPy: "(4, 0)",
        },
      ],
      astConstraints: [],
      hints: [
        "Store counts inside <code>self._counts = {}</code> in <code>__init__</code>, and use <code>self._counts.get(item, 0)</code> for safe lookups.",
        "In <code>remove</code>, check <code>if qty &lt;= 0 or self.stock(item) &lt; qty: return False</code> before subtracting.",
        "In <code>low_stock</code> and <code>__str__</code>, ignore items whose count dropped to <code>0</code>.",
      ],
      solution: {
        code: `class Inventory:
    def __init__(self):
        self._counts = {}

    def add(self, item, qty):
        if qty > 0:
            self._counts[item] = self._counts.get(item, 0) + qty

    def remove(self, item, qty):
        current = self._counts.get(item, 0)
        if qty <= 0 or current < qty:
            return False
        self._counts[item] = current - qty
        return True

    def stock(self, item):
        return self._counts.get(item, 0)

    def low_stock(self, threshold):
        low = []
        for item, count in self._counts.items():
            if 0 < count <= threshold:
                low.append(item)
        return sorted(low)

    def __str__(self):
        items = 0
        total = 0
        for count in self._counts.values():
            if count > 0:
                items += 1
                total += count
        return f"Inventory({items} items, {total} total)"
`,
        explain: [
          "Encapsulating the dictionary inside Inventory ensures stock can never go negative.",
          "Filtering for count > 0 keeps depleted items out of low_stock() and the active item count in __str__().",
        ],
      },
    },
    variant: null,
  },
];
