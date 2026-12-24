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
        "Write compress(text) to encode each consecutive run of identical characters as <char><count>.",
      specs: [
        "Process <code>text</code> from left to right. Replace each unbroken run of the same character with that character followed by its run length (including <code>1</code>; a character appearing again later starts a new run, e.g. <code>\"aaba\"</code> → <code>\"a2b1a1\"</code>).",
        "Case-sensitive (<code>'A'</code> and <code>'a'</code> are different). Return <code>\"\"</code> for empty input."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        {input: "compress(\"aaabbc\")", output: "\"a3b2c1\""},
        {input: "compress(\"AAaA\")", output: "\"A2a1A1\""},
        {input: "compress(\"\")", output: "\"\""},
        {input: "compress(\"aaaaaaaaaaaa\")", output: "\"a12\""}
      ],
      tests: [
        {label: "Standard runs", call: "compress", args: ["aaabbc"], expectedReturn: "a3b2c1"},
        {label: "Empty string", call: "compress", args: [""], expectedReturn: ""},
        {label: "Single char", call: "compress", args: ["x"], expectedReturn: "x1"},
        {label: "Case sensitive", call: "compress", args: ["AAa"], expectedReturn: "A2a1"},
        {label: "Repeated char later", call: "compress", args: ["abbaa"], expectedReturn: "a1b2a2"},
        {label: "Long run", call: "compress", args: ["zzzzzzzzzz"], expectedReturn: "z10"},
        {label: "A letter returns later", call: "compress", args: ["aaba"], expectedReturn: "a2b1a1"}
      ],
      astConstraints: [],
      syntax: "label = \"A\"\nsize = 3\nprint(f\"Box {label}: {size}\")",
      syntaxNote: "Inside the quotes, <code>{label}</code> inserts A and <code>{size}</code> inserts 3 as text. The colon and space sit outside the braces, so they appear literally. Removing that space would give <code>Box A:3</code>.",
      syntaxOutput: "Box A: 3",
      reflection: [
        "Why can two strings with equal character counts compress differently?",
        "<code>aab</code> and <code>aba</code> both contain two a characters, but only the first has them together."
      ],
      hints: [
        "Track the current character and its run count as you scan left to right; whenever the character changes, emit the finished run and reset count to 1, and remember to emit the final run after the loop."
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
          "In <code>\"aaba\"</code>, the first b finishes the run <code>a2</code>. The next a finishes <code>b1</code> and starts a fresh run, even though a appeared earlier.",
          "No following character can finish the last run. Saving it after the loop gives <code>\"a2b1a1\"</code>. The empty case has no first character to read.",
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
        "Write is_balanced(text) to check whether all brackets (), [], and {} are properly opened and closed in the right order.",
      specs: [
        "Ignore all characters other than <code>()</code>, <code>[]</code>, and <code>{}</code>. Every closing bracket must match the most recent unclosed opening bracket, and no opening brackets may remain unclosed at the end.",
        "Return <code>True</code> or <code>False</code> (text with no brackets returns <code>True</code>)."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        {input: "is_balanced(\"([a + b])\")", output: "True"},
        {input: "is_balanced(\"([)]\")", output: "False"},
        {input: "is_balanced(\"(()\")", output: "False"},
        {input: "is_balanced(\"plain text\")", output: "True"}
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
      syntax: "letters = [\"x\", \"y\"]\nprint(letters[-1])\nprint(letters.pop())\nprint(letters)",
      syntaxNote: "Reading <code>letters[-1]</code> leaves both items in place. That is why <code>pop()</code> still finds y. It returns y and removes it, so only x remains. Both operations need a nonempty list.",
      syntaxOutput: "y\ny\n['x']",
      reflection: [
        "Why is <code>([)]</code> wrong even though each bracket has a partner?",
        "At the first closing bracket the square bracket is still open. It must close first."
      ],
      hints: [
        "Use a list as a stack: append every opening bracket, and on each closing bracket pop the most recent opener and check that it matches (and verify the stack is empty at the end)."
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
          "In <code>\"([)]\"</code>, the unmatched openings are <code>(</code> then <code>[</code>. The next <code>)</code> requires <code>(</code>, but the most recent opening is <code>[</code>. Equal counts alone miss this error.",
          "The list acts as a stack: <code>pop()</code> takes the newest opener. An empty stack cannot supply a match. Leftover openers at the end also fail.",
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
        "Group words that contain exactly the same letters in any order. Repeated letters count: <code>abb</code> and <code>ab</code> belong to different groups.",
      specs: [
        "<code>group_anagrams(words)</code> takes a list of lowercase words and returns a list of groups. Keep duplicates.",
        "Groups appear in the order their first words arrived. Within a group, keep the original word order. Empty input gives <code>[]</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        {
          input: "group_anagrams([\"eat\", \"tea\", \"tan\", \"ate\", \"nat\", \"bat\"])",
          output: "[[\"eat\", \"tea\", \"ate\"], [\"tan\", \"nat\"], [\"bat\"]]"
        },
        {input: "group_anagrams([])", output: "[]"},
        {
          input: "group_anagrams([\"go\", \"up\", \"og\", \"go\"])",
          output: "[[\"go\", \"og\", \"go\"], [\"up\"]]"
        }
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
      syntax: "letters = sorted(\"ebe\")\nprint(letters)\nprint(\"-\".join(letters))",
      syntaxNote: "<code>sorted</code> gives a list of characters, including both copies of e. The string before <code>.join</code> goes between adjacent characters. With <code>\"\"</code> instead of <code>\"-\"</code> the result would be <code>\"bee\"</code>.",
      syntaxOutput: "['b', 'e', 'e']\nb-e-e",
      reflection: [
        "Would a set of letters distinguish <code>abb</code> from <code>aab</code>?",
        "No. Both contain a and b. The repeated letter matters here."
      ],
      hints: [
        "Two words are anagrams if and only if their sorted letters match (<code>\"\".join(sorted(word))</code>). Use that sorted string as the dictionary key to group the original words."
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
          "<code>eat</code>, <code>tea</code> and <code>ate</code> all sort to <code>aet</code>. By contrast, <code>abb</code> and <code>aab</code> produce different keys. A set would lose the repeated letters.",
          "The dictionary remembers when a key first appeared. Appending the original word keeps both its spelling and its position within its group.",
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
        "Write summarize_scores(lines) to compute each student's average score from noisy CSV-like rows.",
      specs: [
        "Each string in <code>lines</code> should have the form <code>name,score</code>. A row is valid only if it contains <strong>exactly one comma</strong>, a non-empty name (after stripping spaces), and a valid float score. Skip invalid rows completely (do not count them as 0).",
        "Return a dictionary mapping each cleaned student name to their average score rounded to 2 decimal places, or <code>{}</code> if no valid rows exist."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        {
          input: "summarize_scores([\"Ava, 90\", \"Ben, 80\", \"Ava, 95\", \"bad row\", \"Ben, N/A\"])",
          output: "{\"Ava\": 92.5, \"Ben\": 80.0}"
        },
        {input: "summarize_scores([\" A , 0\", \"A,10\", \",9\", \"A,3,4\"])", output: "{\"A\": 5.0}"}
      ],
      tests: [
        {
          label: "Mixed valid and invalid rows",
          call: "summarize_scores",
          args: [["Ava, 90", "Ben, 80", "Ava, 95", "bad row", "Ben, N/A", ""]],
          expectedReturn: {Ava: 92.5, Ben: 80}
        },
        {
          label: "Rounding to 2 decimals",
          call: "summarize_scores",
          args: [["Kai, 10", "Kai, 10", "Kai, 11"]],
          expectedReturn: {Kai: 10.33}
        },
        {
          label: "Empty name and extra comma skipped",
          call: "summarize_scores",
          args: [[", 50", "Mia, 80, 90", "  Mia , 88.5 "]],
          expectedReturn: {Mia: 88.5}
        },
        {label: "All invalid", call: "summarize_scores", args: [["", "oops", "A, nope"]], expectedReturn: {}},
        {label: "Empty input", call: "summarize_scores", args: [[]], expectedReturn: {}},
        {
          label: "Extra field, missing name and valid zero",
          call: "summarize_scores",
          args: [[",1", " a , 3 ", "a,2,1", "b,invalid", "a,0"]],
          expectedReturn: {a: 1.5}
        }
      ],
      astConstraints: [],
      syntax: "parts = \" A : 12 \".split(\":\")\nprint(parts[0].strip())\nprint(float(parts[1]))",
      syntaxNote: "<code>split(\":\")</code> removes the separator but keeps the spaces, giving <code>[\" A \", \" 12 \"]</code>. The first field becomes <code>\"A\"</code> after stripping. The second becomes a number, not a string.",
      syntaxOutput: "A\n12.0",
      reflection: [
        "What is the difference between ignoring a row and counting it as zero?",
        "The total may be identical, but counting a zero increases the divisor."
      ],
      hints: [
        "Check <code>len(parts) == 2</code>, check that the stripped name is non-empty, and parse the score inside <code>try / except ValueError</code> before creating or appending to that student's score list."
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
          "Ava’s 90 and 95 average to 92.5. Ben’s <code>N/A</code> fails conversion, so only 80 enters his list. Recording zero instead would incorrectly halve his mean.",
          "Check the number of fields before indexing them. Create the group only after conversion succeeds, so a name with no valid score never appears.",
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
        "Implement an Inventory class to track item quantities, reject invalid orders, and report low-stock items.",
      specs: [
        "<code>Inventory()</code>: starts empty. <code>stock(item)</code> returns the current quantity of <code>item</code>, or <code>0</code> if unknown.",
        "<code>add(item, qty)</code>: if <code>qty &gt; 0</code>, add <code>qty</code> to that item's stock; ignore <code>qty &lt;= 0</code>.",
        "<code>remove(item, qty)</code>: if <code>qty &gt; 0</code> and enough stock is available, subtract <code>qty</code> and return <code>True</code>; otherwise leave stock unchanged and return <code>False</code>.",
        "<code>low_stock(threshold)</code>: return an alphabetically sorted list of item names with <code>0 &lt; quantity &lt;= threshold</code> (exclude depleted 0-stock items).",
        "<code>__str__()</code>: return <code>Inventory(N items, M total)</code> where <code>N</code> is the number of distinct items with stock <code>&gt; 0</code> and <code>M</code> is the sum of all units."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        {
          input: "inv = Inventory()\ninv.add(\"bolt\", 10)\ninv.remove(\"bolt\", 3)\nstr(inv)",
          output: "\"Inventory(1 items, 7 total)\""
        },
        {
          input: "inv = Inventory()\ninv.add(\"pen\", 2)\nok = inv.remove(\"pen\", 3)\n(ok, inv.stock(\"pen\"))",
          output: "(False, 2)"
        },
        {
          input: "inv = Inventory()\ninv.add(\"pen\", 2)\ninv.add(\"ink\", 1)\ninv.low_stock(2)",
          output: "[\"ink\", \"pen\"]"
        }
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
      syntax: "class Lamp:\n    def __init__(self, color):\n        self.color = color\n\n    def label(self):\n        return self.color\n\nlamp = Lamp(\"red\")\nprint(lamp.label())",
      syntaxNote: "<code>lamp = Lamp(\"red\")</code> creates an object and saves its color. In <code>lamp.label()</code> the object before the dot becomes <code>self</code>. No argument is needed inside the parentheses. The method returns the color for <code>print</code> to display.",
      syntaxOutput: "red",
      reflection: [
        "Should a rejected order change the next stock report?",
        "No. The return value reports failure and the stored quantity must also stay unchanged."
      ],
      hints: [
        "Store counts in a dict (<code>self._counts</code>), and filter on <code>count &gt; 0</code> in both <code>low_stock</code> and <code>__str__</code> so depleted items (count 0) are excluded."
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
          "Starting with 10 bolts, removing 3 succeeds and leaves 7. Removing 8 then fails without changing the 7. Both the return value and stored quantity matter.",
          "A quantity of zero is not active stock. With 7 bolts and 2 nuts the summary counts two kinds and nine units. A threshold of 2 includes only nuts.",
        ],
      },
    },
    variant: null,
  },
];
