/* Chapter 6: Dictionaries, Tuples & Sets (Lessons 6.1–6.4 + 6.5 Card Pairs and optional 24-Point) */

const VERIFY_24_HELPER = `
import ast as _ast
def _verify_24(expr, expected_nums):
    if expr is None:
        return (False, "Returned None for a solvable hand.")
    if not isinstance(expr, str) or not expr.strip():
        return (False, f"Expected an expression string, got {type(expr).__name__}.")
    try:
        tree = _ast.parse(expr, mode="eval")
    except SyntaxError:
        return (False, "Returned expression is not valid arithmetic syntax.")
    used = []
    allowed = (_ast.Expression, _ast.BinOp, _ast.Add, _ast.Sub, _ast.Mult, _ast.Div, _ast.Constant)
    for node in _ast.walk(tree):
        if not isinstance(node, allowed):
            return (False, "Only the 4 integers, +, -, *, /, and parentheses are allowed.")
        if isinstance(node, _ast.Constant):
            if not isinstance(node.value, int) or isinstance(node.value, bool):
                return (False, "Only integer card values may appear in the expression.")
            used.append(node.value)
    if sorted(used) != sorted(expected_nums):
        return (False, f"Used numbers {sorted(used)} instead of {sorted(expected_nums)}.")
    try:
        val = eval(compile(tree, "<24>", "eval"), {"__builtins__": {}}, {})
    except ZeroDivisionError:
        return (False, "Expression divides by zero.")
    if abs(val - 24) >= 1e-6:
        return (False, f"Expression evaluated to {val!r} instead of 24.")
    return (True, None)
`;

export const CH6_LESSONS = [
  {
    id: "6.1",
    chapterId: "ch6",
    number: "6.1",
    title: "Dictionaries & Hash Lookup",
    body: [
      {
        type: "p",
        html: "A list lets you ask for item 0. What if you know a name rather than a position? A dictionary lets you choose a lookup value called a key. Here the key <code>\"tea\"</code> identifies a price."
      },
      {type: "code", code: "prices = {\"tea\": 4, \"milk\": 6}\nprint(prices[\"tea\"])"},
      {
        type: "p",
        html: "Braces enclose the dictionary. A colon connects each key to its value, and a comma separates the pairs. Square brackets after <code>prices</code> select a value. The quotes matter: <code>\"tea\"</code> is text, while <code>tea</code> would be a variable name."
      },
      {type: "break"},
      {
        type: "p",
        html: "Dictionaries are mutable: you can look up a key's value, add new key-value pairs, overwrite existing ones, or test whether a key exists with <code>in</code>:"
      },
      {
        type: "syntax",
        title: "Dictionary creation, lookup & updates",
        code: "d = {\"Earth\": 1.0, \"Mars\": 0.107}\nd[\"Mars\"]\nd[\"Venus\"] = 0.815\nd.get(\"Pluto\", 0)\n\"Venus\" in d",
        items: [
          ["{key: value}", "Colon pairs each key with its value; commas separate entries."],
          ["d.get(k, default)", "Returns default when k is missing without modifying d."]
        ]
      },
      {
        type: "code",
        code: "masses = {\"Earth\": 1.0, \"Mars\": 0.107}\nmasses[\"Venus\"] = 0.815\nprint(masses[\"Mars\"], \"Venus\" in masses)"
      },
      {
        type: "p",
        html: "Line 2 adds the new key <code>\"Venus\"</code> (if it already existed, it would overwrite the value). <code>\"Venus\" in masses</code> checks <strong>keys</strong>, not values, using a fast internal lookup table (hash table)."
      },
      {type: "break"},
      {
        type: "p",
        html: "Reading <code>d[\"z\"]</code> when <code>\"z\"</code> is missing raises <code>KeyError</code>. <code>d.get(\"z\", 0)</code> gives you a fallback value instead. Does that change the dictionary?"
      },
      {
        type: "predict",
        question: "What does the second line of output show?",
        code: "d = {\"a\": 2}\nprint(d.get(\"z\", 0))\nprint(\"z\" in d)",
        options: ["True", "False", "0", "KeyError"],
        correctIndex: 1,
        explanation: "<code>get</code> returns 0 without adding a key. Only <code>\"a\"</code> is present, so the membership test is false."
      },
      {type: "break"},
      {
        type: "p",
        html: "Start with <code>counts = {}</code>, an empty dictionary. Read the right side of the update first: find the previous count for this letter, use zero if absent, then add one. The assignment on the left stores the new count."
      },
      {
        type: "code",
        code: "counts = {}\nfor letter in \"banana\":\n    counts[letter] = counts.get(letter, 0) + 1\nprint(counts)\nprint(\"z count:\", counts.get(\"z\", 0))"
      },
      {
        type: "table",
        headers: ["Letter", "Previous count", "Written back"],
        rows: [["b", "missing → 0", "1"], ["a", "missing → 0", "1"], ["n", "missing → 0", "1"], ["a", "1", "2"]]
      }
    ],
    task: {
      title: "Word Frequency Counter",
      prompt: "How often does each word appear?",
      specs: [
        "<code>word_counts(text)</code> returns a dictionary with lowercase words as keys and counts as values. Whitespace separates words. Punctuation stays attached.",
        "Blank text gives <code>{}</code>."
      ],
      examples: [
        { input: "word_counts('To be or not to be')", output: "{'to': 2, 'be': 2, 'or': 1, 'not': 1}" }
      ],
      usesInput: false,
      defaultSampleInputs: [],
      tests: [
        { label: "Mixed case sentence", call: "word_counts", args: ["To be or not to be"], expectedReturn: { to: 2, be: 2, or: 1, not: 1 } },
        { label: "Extra whitespace", call: "word_counts", args: ["  star   STAR  planet "], expectedReturn: { star: 2, planet: 1 } },
        { label: "Blank input -> {}", call: "word_counts", args: ["   "], expectedReturn: {} }
      ],
      astConstraints: [],
      syntax: "scores = {\"red\": 3}\nprint(scores.get(\"blue\", 0))\nscores[\"blue\"] = 5",
      syntaxNote: "<code>get</code> returns the fallback <code>0</code> for a missing key. Assignment adds the new entry.",
      syntaxOutput: "0",
      reflection: [
        "What if a new key is read with <code>get</code> but never assigned?",
        "The default is returned for that lookup. The dictionary still has no entry for that key."
      ],
      hints: [
        "Lowercase and split with <code>text.lower().split()</code>, then update each count using <code>counts[word] = counts.get(word, 0) + 1</code>."
      ],
      solution: {
        code: "def word_counts(text):\n    counts = {}\n    for word in text.lower().split():\n        counts[word] = counts.get(word, 0) + 1\n    return counts",
        explain: [
          "In <code>\"Red blue red\"</code>, both spellings of red become one key. The first lookup supplies 0, so its stored count becomes 1.",
          "On the next occurrence <code>get</code> finds 1. Assignment writes back 2. Looking up a default alone would never update the dictionary."
        ]
      }
    },
    variant: {
      title: "Shopping Basket",
      prompt: "Write basket_total(prices, items) to compute the total cost of a shopping basket in cents.",
      specs: [
        "<code>prices</code> is a dictionary mapping item name → integer price in cents (<code>0</code> is a valid price). <code>items</code> is a list of item names (each occurrence counts).",
        "Return the integer total in cents (<code>0</code> for an empty <code>items</code> list), or return <code>None</code> if any item in <code>items</code> is missing from <code>prices</code>."
      ],
      examples: [
        {input: "basket_total({\"pen\": 40}, [\"pen\", \"pen\"])", output: "80"},
        {input: "basket_total({}, [\"pen\"])", output: "None"}
      ],
      usesInput: false,
      defaultSampleInputs: [],
      tests: [
        {
          label: "Repeated item",
          call: "basket_total",
          args: [{a: 4, b: 9}, ["a", "b", "a"]],
          expectedReturn: 17
        },
        {label: "Free item", call: "basket_total", args: [{x: 0}, ["x"]], expectedReturn: 0},
        {label: "Missing price", call: "basket_total", args: [{a: 4}, ["a", "x"]], expectedReturn: null},
        {label: "Empty order", call: "basket_total", args: [{a: 4}, []], expectedReturn: 0}
      ],
      astConstraints: [],
      syntax: "ages = {\"Bo\": 0}\nprint(\"Bo\" in ages)\nprint(ages[\"Bo\"])",
      syntaxNote: "<code>in</code> tests for a key, so the first line of output is <code>True</code> even though the stored value is <code>0</code>.",
      syntaxOutput: "True\n0",
      hints: [
        "Check key presence with <code>if item not in prices: return None</code> (not <code>if not prices.get(item):</code>, which would wrongly treat a valid price of <code>0</code> as missing)."
      ],
      solution: {
        code: "def basket_total(prices, items):\n    total = 0\n    for item in items:\n        if item not in prices:\n            return None\n        total += prices[item]\n    return total",
        explain: [
          "Two pens at 40 cents contribute 40 twice, because the loop visits the basket entries rather than the unique price keys.",
          "A missing key ends the calculation. An existing key with value 0 contributes zero and leaves the rest of the order valid."
        ]
      }
    }
  },

  {
    id: "6.2",
    chapterId: "ch6",
    number: "6.2",
    title: "Looping & Grouping with Dicts",
    body: [
      {
        type: "p",
        html: "A dictionary lets you look up one price. How would you print the whole menu without knowing the names in advance? <code>for item in prices:</code> gives just the keys. <code>prices.values()</code> provides just the prices. For a menu, we want each name together with its price. <code>prices.items()</code> supplies those pairs."
      },
      {
        type: "syntax",
        title: "Looping over a dictionary",
        code: "for key in d:\nfor val in d.values():\nfor key, val in d.items():",
        items: [
          ["d.items()", "Supplies each (key, value) pair so you can unpack both in one line."]
        ]
      },
      {
        type: "code",
        code: "prices = {\"water\": 150, \"coffee\": 250, \"tea\": 200}\nfor item, cents in prices.items():\n    print(f\"{item}: ${cents / 100:.2f}\")"
      },
      {
        type: "p",
        html: "On the first pass, <code>items()</code> supplies the pair <code>(\"water\", 150)</code>. Python gives the first part to <code>item</code> and the second to <code>cents</code>. Dividing 150 by 100 gives 1.5. Formatting it gives the line <code>water: $1.50</code>."
      },
      {type: "break"},
      {
        type: "p",
        html: "A dictionary's value can be a <strong>list</strong>—which makes grouping items by category straightforward. The first time you see a key, create an empty list for it; then append the item to that list:"
      },
      {
        type: "syntax",
        title: "Grouping items into a dict of lists",
        code: "groups = {}\nfor item in items:\n    key = ...\n    if key not in groups:\n        groups[key] = []\n    groups[key].append(item)",
        items: [
          ["if key not in groups:", "Initializes the list once so later items append instead of overwriting."]
        ]
      },
      {
        type: "code",
        code: "groups = {}\nfor word in [\"cat\", \"car\", \"dog\"]:\n    key = word[0]\n    if key not in groups:\n        groups[key] = []\n    groups[key].append(word)\nprint(groups)"
      },
      {
        type: "p",
        html: "For <code>\"cat\"</code>, key <code>\"c\"</code> is not in <code>groups</code> yet, so line 5 creates <code>groups[\"c\"] = []</code> and line 6 appends <code>\"cat\"</code>. When <code>\"car\"</code> arrives, <code>\"c\"</code> already exists, so line 5 is skipped and <code>\"car\"</code> joins the same list (without the <code>if</code> guard, <code>\"car\"</code> would wipe out <code>\"cat\"</code>)."
      },
      {
        type: "table",
        headers: ["Word", "Key", "Value for this key after append"],
        rows: [["cat", "c", "[\"cat\"]"], ["car", "c", "[\"cat\", \"car\"]"], ["dog", "d", "[\"dog\"]"]]
      }
    ],
    task: {
      title: "Group Words by First Letter",
      prompt: "Group words by their first letter.",
      specs: [
        "<code>group_by_letter(words)</code> returns a dictionary. Each lowercase initial maps to a list of the original words in input order.",
        "Skip empty strings. Preserve spelling, case and repetitions in each group."
      ],
      examples: [
        { input: "group_by_letter(['Mars', 'moon', 'Venus'])", output: "{'m': ['Mars', 'moon'], 'v': ['Venus']}" }
      ],
      usesInput: false,
      defaultSampleInputs: [],
      tests: [
        { label: "Planets and moons", call: "group_by_letter", args: [["Mars", "moon", "Venus", "Mercury"]], expectedReturn: { m: ["Mars", "moon", "Mercury"], v: ["Venus"] } },
        { label: "Skips empty strings", call: "group_by_letter", args: [["", "Alpha", "ant"]], expectedReturn: { a: ["Alpha", "ant"] } },
        { label: "Empty list -> {}", call: "group_by_letter", args: [[]], expectedReturn: {} }
      ],
      astConstraints: [],
      syntax: "teams = {\"red\": [\"A\"]}\nteams[\"red\"].append(\"B\")\nprint(teams[\"red\"])",
      syntaxNote: "The value under <code>\"red\"</code> is a list. It becomes <code>[\"A\", \"B\"]</code>.",
      syntaxOutput: "['A', 'B']",
      reflection: [
        "What would happen if every new word replaced the entire group?",
        "Only the last word for each initial would survive."
      ],
      hints: [
        "Skip empty strings with <code>if not word: continue</code> before accessing <code>word[0].lower()</code>; initialize <code>groups[key] = []</code> on first sighting before appending the original <code>word</code>."
      ],
      solution: {
        code: "def group_by_letter(words):\n    groups = {}\n    for word in words:\n        if not word:\n            continue\n        first = word[0].lower()\n        if first not in groups:\n            groups[first] = []\n        groups[first].append(word)\n    return groups",
        explain: [
          "<code>\"Cat\"</code> creates key <code>\"c\"</code> with an empty list. <code>\"car\"</code> uses the same key and extends that list to <code>[\"Cat\", \"car\"]</code>.",
          "Only the key becomes lowercase. Skipping empty words before reading position 0 prevents an index error."
        ]
      }
    },
    variant: {
      title: "Filter Dictionary by Threshold",
      prompt: "Who met the passing score?",
      specs: [
        "<code>passing_scores(scores, cutoff=60)</code> receives a dictionary of names and scores. Return a new dictionary containing the names and scores at or above the cutoff.",
        "Leave the original scores unchanged."
      ],
      examples: [
        { input: "passing_scores({'Ada': 95, 'Bob': 52, 'Cy': 60})", output: "{'Ada': 95, 'Cy': 60}" }
      ],
      usesInput: false,
      defaultSampleInputs: [],
      tests: [
        { label: "Default cutoff 60", call: "passing_scores", args: [{ Ada: 95, Bob: 52, Cy: 60 }], expectedReturn: { Ada: 95, Cy: 60 }, checkUnmutated: true },
        { label: "Custom cutoff 80", call: "passing_scores", args: [{ Ada: 95, Bob: 75, Cy: 80 }], kwargs: { cutoff: 80 }, expectedReturn: { Ada: 95, Cy: 80 }, checkUnmutated: true },
        { label: "None passing -> {}", call: "passing_scores", args: [{ A: 10, B: 20 }], expectedReturn: {}, checkUnmutated: true }
      ],
      astConstraints: [],
      syntax: "sizes = {\"S\": 2, \"M\": 4}\nfor label, size in sizes.items():\n    print(label, size)",
      syntaxNote: "<code>items()</code> supplies a key and its value together on each pass.",
      syntaxOutput: "S 2\nM 4",
      hints: [
        "Create a new empty dict, loop over <code>scores.items()</code>, and copy entries where <code>score &gt;= cutoff</code> (including equality)."
      ],
      solution: {
        code: "def passing_scores(scores, cutoff=60):\n    passed = {}\n    for name, score in scores.items():\n        if score >= cutoff:\n            passed[name] = score\n    return passed",
        explain: [
          "With cutoff 60, a score of 60 is copied and 59 is skipped.",
          "<code>items()</code> gives both parts of a record. The new dictionary keeps the original name paired with its original score."
        ]
      }
    }
  },

  {
    id: "6.3",
    chapterId: "ch6",
    number: "6.3",
    title: "Tuples & Unpacking",
    body: [
      {
        type: "p",
        html: "A menu entry kept a name and a price together. A point on a map also needs two values: its x and y coordinates. Swap them and you may get a different point. A tuple such as <code>(3, 4)</code> keeps values in order. Unlike a list, it does not let you replace an entry."
      },
      {
        type: "p",
        html: "Read a tuple by position just like a list. For one item, keep the comma: <code>(5,)</code> is a tuple while <code>(5)</code> is the number 5. A pair of numbers can be a dictionary key; a tuple containing a list cannot."
      },
      {
        type: "syntax",
        title: "Tuples, unpacking & map()",
        code: "pair = (3, 4)\nsingle = (5,)\nx, y = pair\na, b = map(int, input().split())",
        items: [
          ["(5,)", "Comma makes the tuple; (5) without a comma is just the integer 5."],
          ["map(int, seq)", "Applies int (no parentheses!) to each item as it is unpacked."]
        ]
      },
      {type: "code", code: "point = (3, 4)\nprint(point[0], point[1])\nprint(type((5,)), type((5)))"},
      {type: "break"},
      {
        type: "p",
        html: "<strong>Unpacking</strong> assigns each element of a tuple straight into named variables in one readable line:"
      },
      {
        type: "code",
        code: "def divide_with_remainder(a, b):\n    return a // b, a % b\n\nq, r = divide_with_remainder(17, 5)\nprint(\"quotient:\", q, \"remainder:\", r)"
      },
      {
        type: "p",
        html: "The return line creates the pair <code>(3, 2)</code>. Unpacking assigns 3 to <code>q</code> and 2 to <code>r</code> in that order. It is the same positional rule you used in <code>for item, cents in prices.items()</code>."
      },
      {type: "break"},
      {
        type: "p",
        html: "Unpacking works with lists too. If one input line contains <code>12 5</code>, you can name the two strings immediately and then convert them."
      },
      {
        type: "code",
        code: "left, right = input().split()\na = int(left)\nb = int(right)\nprint(a + b)",
        inputs: ["12 5"]
      },
      {
        type: "p",
        html: "Two names expect exactly two values. One or three words cause <code>ValueError</code>. When the number of values varies, keep them together in a list."
      },
      {type: "break"},
      {
        type: "p",
        html: "To split a line and convert every piece to an integer in one step, combine <code>map(int, ...)</code> with unpacking. Pass the function name <code>int</code> itself—not <code>int()</code>, which would call it immediately:"
      },
      {type: "code", code: "a, b = map(int, input().split())\nprint(a + b)", inputs: ["12 5"]},
      {
        type: "p",
        html: "Read line 1 from the inside out: for input <code>12 5</code>, <code>input().split()</code> produces <code>[\"12\", \"5\"]</code>, <code>map(int, ...)</code> converts each string as it is requested, and unpacking assigns <code>12</code> to <code>a</code> and <code>5</code> to <code>b</code>."
      },
      {
        type: "p",
        html: "Keep in mind that a <code>map</code> object can only be consumed <strong>once</strong>. Passing it to <code>list(values)</code> a second time yields an empty list <code>[]</code>:"
      },
      {type: "code", code: "values = map(int, [\"3\", \"8\"])\nprint(list(values))\nprint(list(values))"}
    ],
    task: {
      title: "Summary Statistics Tuple",
      prompt: "Write stats(nums) to return the minimum, maximum, and rounded mean of a nonempty list of numbers.",
      specs: [
        "Return the 3-tuple <code>(min_val, max_val, avg)</code> in that exact order, rounding only <code>avg</code> to 2 decimal places."
      ],
      examples: [
        { input: "stats([10, 20, 30])", output: "(10, 30, 20.0)" },
        { input: "stats([2, 5, 7])", output: "(2, 7, 4.67)" }
      ],
      usesInput: false,
      defaultSampleInputs: [],
      tests: [
        { label: "[10, 20, 30]", call: "stats", args: [[10, 20, 30]], expectedReturnPy: "(10, 30, 20.0)" },
        { label: "[2, 5, 7]", call: "stats", args: [[2, 5, 7]], expectedReturnPy: "(2, 7, 4.67)" },
        { label: "Negatives [-8, -2, -5]", call: "stats", args: [[-8, -2, -5]], expectedReturnPy: "(-8, -2, -5.0)" },
        { label: "Single element [4]", call: "stats", args: [[4]], expectedReturnPy: "(4, 4, 4.0)" }
      ],
      astConstraints: [],
      syntax: "def bounds(values):\n    return (min(values), max(values))\n\nprint(bounds([8, 2, 5]))",
      syntaxNote: "<code>return (a, b)</code> returns a tuple. This prints <code>(2, 8)</code>.",
      syntaxOutput: "(2, 8)",
      reflection: [
        "If every measurement increases by 2, does the mean increase by 2 as well?",
        "Yes. With three measurements the total rises by 6, but it is still divided by 3."
      ],
      hints: [
        "Compute <code>avg = sum(nums) / len(nums)</code> and return <code>(min(nums), max(nums), round(avg, 2))</code>."
      ],
      solution: {
        code: "def stats(nums):\n    avg = sum(nums) / len(nums)\n    return (min(nums), max(nums), round(avg, 2))",
        explain: [
          "For <code>[2, 3, 5]</code>, the sum is 10 and the mean rounds to 3.33.",
          "The three tuple positions have different meanings. Returning <code>(2, 5, 3.33)</code> lets a caller unpack the result as <code>low, high, mean</code>."
        ]
      }
    },
    variant: {
      title: "2D Midpoint",
      prompt: "Find the point halfway between two points in the plane.",
      specs: [
        "<code>midpoint(p1, p2)</code> receives two <code>(x, y)</code> tuples and returns the midpoint in the same format, without rounding."
      ],
      examples: [
        { input: "midpoint((0, 0), (4, 6))", output: "(2.0, 3.0)" }
      ],
      usesInput: false,
      defaultSampleInputs: [],
      tests: [
        { label: "(0, 0) & (4, 6)", call: "midpoint", argsPy: "[(0, 0), (4, 6)]", expectedReturnPy: "(2.0, 3.0)" },
        { label: "(-2, 5) & (6, -1)", call: "midpoint", argsPy: "[(-2, 5), (6, -1)]", expectedReturnPy: "(2.0, 2.0)" }
      ],
      astConstraints: [],
      syntax: "point = (4, 7)\nx, y = point\nprint((y, x))",
      syntaxNote: "Unpacking assigns <code>4</code> to x and <code>7</code> to y. The output is <code>(7, 4)</code>.",
      syntaxOutput: "(7, 4)",
      hints: [
        "Unpack both points (<code>x1, y1 = p1</code> and <code>x2, y2 = p2</code>) and return <code>((x1 + x2) / 2, (y1 + y2) / 2)</code>."
      ],
      solution: {
        code: "def midpoint(p1, p2):\n    x1, y1 = p1\n    x2, y2 = p2\n    return ((x1 + x2) / 2, (y1 + y2) / 2)",
        explain: [
          "For <code>(2, 8)</code> and <code>(6, 4)</code>, pair 2 with 6 and 8 with 4.",
          "The midpoint is <code>(4.0, 6.0)</code>. Unpacking names the coordinates so each average uses the same axis from both points."
        ]
      }
    }
  },

  {
    id: "6.4",
    chapterId: "ch6",
    number: "6.4",
    title: "Sets & Fast Membership",
    body: [
      {
        type: "p",
        html: "In the word game, guessing z twice counted as one distinct mistake. How can we keep track of which letters appeared without counting repeats? A set keeps each distinct item once. Like dictionary keys, set members are quick to look up. A set has no guaranteed display order."
      },
      {
        type: "p",
        html: "Note: write <code>set()</code> for an empty set — empty braces <code>{}</code> always create an empty dictionary."
      },
      {
        type: "syntax",
        title: "Creating and using sets",
        code: "empty = set()\ns = {1, 2, 3}\ns.add(4)\n2 in s\nsorted(s)",
        items: [
          ["set()", "Always use set() for an empty set; {} is an empty dictionary."],
          ["Unordered", "Sets keep unique items with no fixed order; wrap in sorted(s) when order matters."]
        ]
      },
      {
        type: "code",
        code: "letters = set(\"book\")\nprint(len(letters), \"o\" in letters)\nprint(sorted(letters))"
      },
      {
        type: "p",
        html: "The string contains four characters but only three different ones. Sorting the set produces <code>['b', 'k', 'o']</code>. Use a list instead if a second copy or the original order matters."
      },
      {type: "break"},
      {
        type: "p",
        html: "<code>A &lt;= B</code> asks whether every member of A also belongs to B. The operators in the table below produce new sets. <code>sorted(A)</code> gives a list in ascending order."
      },
      {
        type: "table",
        headers: ["Expression", "Meaning", "For A={1,2,3}, B={2,3,4}"],
        rows: [
          ["A | B", "Union (in A or B)", "{1, 2, 3, 4}"],
          ["A & B", "Intersection (in both)", "{2, 3}"],
          ["A - B", "Difference (in A, not B)", "{1}"],
          ["A ^ B", "Symmetric difference (in A or B, not both)", "{1, 4}"]
        ]
      },
      {type: "break"},
      {
        type: "p",
        html: "You can build a set either by passing a list to <code>set([...])</code> (which drops duplicates automatically) or by listing unique items inside braces <code>{...}</code>. Run the example to see intersection (<code>&amp;</code>) and difference (<code>-</code>) in action:"
      },
      {
        type: "code",
        code: "a = set([\"Sirius\", \"Vega\", \"Rigel\", \"Vega\"])\nb = {\"Vega\", \"Altair\", \"Deneb\"}\nprint(\"Unique a:\", a)\nprint(\"In both:\", a & b)\nprint(\"Only in a:\", a - b)"
      },
      {
        type: "p",
        html: "Notice <code>\"Vega\"</code> appears only once in <code>a</code>, <code>a &amp; b</code> keeps only <code>{\"Vega\"}</code> (in both sets), and <code>a - b</code> removes <code>\"Vega\"</code> to leave <code>{\"Sirius\", \"Rigel\"}</code>."
      }
    ],
    task: {
      title: "Compare Two Lists",
      prompt: "Write compare_lists(list_a, list_b) to find items in both lists and items only in list_a.",
      specs: [
        "Return the 2-tuple <code>(shared, only_in_a)</code> where both elements are sorted lists in ascending order with no duplicates."
      ],
      examples: [
        { input: "compare_lists([1, 2, 2, 3], [2, 3, 4])", output: "([2, 3], [1])" }
      ],
      usesInput: false,
      defaultSampleInputs: [],
      tests: [
        { label: "Numbers with duplicates", call: "compare_lists", args: [[1, 2, 2, 3], [2, 3, 4]], expectedReturnPy: "([2, 3], [1])" },
        { label: "Strings", call: "compare_lists", args: [["mars", "venus", "earth"], ["earth", "jupiter"]], expectedReturnPy: "(['earth'], ['mars', 'venus'])" },
        { label: "No overlap", call: "compare_lists", args: [[1, 2], [3, 4]], expectedReturnPy: "([], [1, 2])" },
        { label: "Empty", call: "compare_lists", args: [[], [1, 2]], expectedReturnPy: "([], [])" }
      ],
      astConstraints: [],
      syntax: "a = {2, 4}\nb = {4, 6}\nprint(a & b, b - a)",
      syntaxNote: "<code>&amp;</code> finds shared values. <code>b - a</code> keeps values in b but not a.",
      syntaxOutput: "{4} {6}",
      reflection: [
        "Does repeating one value change which values the lists share?",
        "No. Membership asks whether a value occurs at all, not how often."
      ],
      hints: [
        "Convert both inputs to sets (<code>a = set(list_a)</code>, <code>b = set(list_b)</code>), then return <code>(sorted(a &amp; b), sorted(a - b))</code>."
      ],
      solution: {
        code: "def compare_lists(list_a, list_b):\n    a = set(list_a)\n    b = set(list_b)\n    return (sorted(a & b), sorted(a - b))",
        explain: [
          "For <code>[3, 1, 3]</code> and <code>[1, 2]</code>, the shared set contains 1. Removing the second set from the first leaves 3.",
          "Duplicates disappear on conversion to sets. Sorting converts each answer back into a list with predictable order."
        ]
      }
    },
    variant: {
      title: "Pangram Checker",
      prompt: "Does the text contain every English letter at least once?",
      specs: [
        "<code>is_pangram(text)</code> returns <code>True</code> or <code>False</code>. The required letters are a–z. Ignore case and all other characters."
      ],
      examples: [
        { input: "is_pangram('The quick brown fox jumps over the lazy dog!')", output: "True" }
      ],
      usesInput: false,
      defaultSampleInputs: [],
      tests: [
        { label: "Classic pangram -> True", call: "is_pangram", args: ["The quick brown fox jumps over the lazy dog!"], expectedReturn: true },
        { label: "Missing letters -> False", call: "is_pangram", args: ["Hello world"], expectedReturn: false },
        { label: "Uppercase alphabet -> True", call: "is_pangram", args: ["ABCDEFGHIJKLMNOPQRSTUVWXYZ"], expectedReturn: true }
      ],
      astConstraints: [],
      syntax: "letters = set(\"book\")\nprint({\"b\", \"k\"} <= letters)",
      syntaxNote: "<code>set</code> keeps distinct characters. <code>&lt;=</code> tests whether every item on the left occurs on the right.",
      syntaxOutput: "True",
      hints: [
        "Check whether the 26-letter alphabet set is a subset of the lowercased text set: <code>set(\"abcdefghijklmnopqrstuvwxyz\") &lt;= set(text.lower())</code>."
      ],
      solution: {
        code: "def is_pangram(text):\n    return set(\"abcdefghijklmnopqrstuvwxyz\") <= set(text.lower())",
        explain: [
          "The left set contains every required letter. The right set contains every distinct character actually seen after lowercasing.",
          "<code>&lt;=</code> allows extra digits and spaces. A missing letter still fails the test, regardless of how often the other letters occur."
        ]
      }
    }
  },

  {
    id: "6.5",
    chapterId: "ch6",
    number: "6.5",
    title: "Pairs of Cards",
    isMiniProgram: true,
    body: [
      {
        type: "p",
        html: "You have three cards: 4, 4 and 7. Can you make 8 by adding two cards? Now put one 4 away. The set of values is still <code>{4, 7}</code>. Why did the answer change?"
      },
      {
        type: "code",
        code: "cards = [4, 4, 7]\nfor index in range(len(cards)):\n    print(index, cards[index])"
      },
      {
        type: "p",
        html: "The first column tells you which physical card you picked. The second tells you how much it is worth. Positions 0 and 1 both hold 4. We can use both cards once, but we cannot use position 0 twice."
      },
      {type: "break"},
      {
        type: "p",
        html: "How do you know you have considered every pair? Imagine holding one card still and looking along the row. With three cards there are only three pairs of positions."
      },
      {
        type: "table",
        headers: ["Positions", "Card values", "Total"],
        rows: [["0, 1", "4 + 4", "8"], ["0, 2", "4 + 7", "11"], ["1, 2", "4 + 7", "11"]]
      },
      {
        type: "p",
        html: "Both position pairs <code>(0, 2)</code> and <code>(1, 2)</code> use two different cards that total 11, yet both produce the exact same value pair <code>(4, 7)</code>. Collecting answers in a <code>set</code> ensures each distinct value pair appears only once."
      },
      {type: "break"},
      {
        type: "p",
        html: "There is one catch with tuples: order matters, so <code>(5, 2) == (2, 5)</code> is <code>False</code>. To make sure a pair of cards always matches regardless of which card came first, normalize it by putting the smaller value first with <code>(min(a, b), max(a, b))</code>:"
      },
      {
        type: "code",
        code: "print((5, 2) == (2, 5))\nroutes = set()\nroutes.add((2, 5))\nroutes.add((2, 5))\nroutes.add((1, 8))\nprint(sorted(routes))"
      },
      {
        type: "p",
        html: "Once both orders become <code>(2, 5)</code>, the set keeps just one copy. Calling <code>sorted(routes)</code> then returns a list ordered by the first value (and by the second value on ties): <code>[(1, 8), (2, 5)]</code>."
      },
      {type: "break"},
      {
        type: "p",
        html: "Start with two cards, 2 and 5. Subtraction gives −3 in one order and 3 in the other. A permutation is one possible ordering. With four cards, changing the order can change whether an expression reaches 24."
      },
      {
        type: "p",
        html: "<code>from itertools import permutations</code> makes the function available by name. Each ordering is a tuple. With two equal cards, swapping them gives the same values, so a set removes repeated orderings."
      },
      {
        type: "code",
        code: "from itertools import permutations\nfor a, b in permutations([2, 5]):\n    print(a, b, \"difference:\", a - b)\nprint(sorted(set(permutations([3, 3, 8, 8]))))"
      },
      {type: "break"},
      {
        type: "p",
        html: "Four numbers need three operators. In the table, <code>o1</code>, <code>o2</code> and <code>o3</code> each stand for an arithmetic sign. Parentheses decide what happens first. For example, <code>(2 + 3) * 4</code> gives 20, while <code>2 + (3 * 4)</code> gives 14. Four numbers have five possible groupings."
      },
      {
        type: "table",
        headers: ["Shape", "Parenthesization"],
        rows: [
          ["1", "((a o1 b) o2 c) o3 d"],
          ["2", "(a o1 (b o2 c)) o3 d"],
          ["3", "(a o1 b) o2 (c o3 d)"],
          ["4", "a o1 ((b o2 c) o3 d)"],
          ["5", "a o1 (b o2 (c o3 d))"]
        ]
      },
      {type: "break"},
      {
        type: "p",
        html: "A float stores an approximation of many fractions. Mathematically, <code>8 / (3 - 8 / 3)</code> is 24, but Python can produce a value just below 24. <code>abs</code> measures the size of the difference. <code>1e-6</code> means one millionth."
      },
      {
        type: "code",
        code: "val = 8 / (3 - 8 / 3)\nprint(val)\nprint(\"Exact == 24:\", val == 24, \"| Close:\", abs(val - 24) < 1e-6)"
      },
      {
        type: "p",
        html: "Subtracting 24 measures how far away the result is. <code>abs</code> makes the distance positive or zero, so a tiny error on either side is treated equally. This matters because the test is about closeness, not the direction of the error."
      },
      {type: "break"},
      {
        type: "p",
        html: "What happens in <code>8 / (3 - 3)</code>? The inner subtraction produces zero, so this particular division is undefined. A helper can return <code>None</code> to mark an invalid result. If a later operation receives that marker, it has no number to work with either."
      },
      {
        type: "code",
        code: "def safe_div(x, y):\n    if x is None or y is None or abs(y) < 1e-9:\n        return None\n    return x / y\n\n# 8 / (3 - 3) propagates None instead of raising ZeroDivisionError\ninner = 3 - 3\nprint(\"Result:\", safe_div(8, inner))"
      },
      {
        type: "p",
        html: "Try <code>safe_div(8, 2)</code>: all three tests fail, so the helper returns 4.0. With <code>safe_div(8, 0)</code> the last test succeeds and the division never runs. Passing that missing result into another calculation must keep it invalid."
      },
      {type: "break"},
      {
        type: "p",
        html: "Try a smaller search first: can two cards make 7 using just addition and subtraction? Each candidate needs both a value to test and text to display. Keep them together as a pair."
      },
      {
        type: "code",
        code: "from itertools import permutations\n\nfor a, b in permutations([2, 9]):\n    choices = [(a + b, f\"{a} + {b}\"), (a - b, f\"{a} - {b}\")]\n    for value, text in choices:\n        print(text, \"=\", value)\n        if value == 7:\n            print(\"Match:\", text)"
      },
      {
        type: "p",
        html: "When <code>a</code> is 2 and <code>b</code> is 9, the first pair is <code>(11, \"2 + 9\")</code>. The loop gives 11 to <code>value</code> and the string to <code>text</code>. This lets the program compare numbers without losing the expression it might need to show."
      },
      {
        type: "p",
        html: "Only <code>9 - 2</code> works. With two cards there is no grouping choice. With three cards, even a fixed order and fixed signs can give different answers."
      },
      {type: "break"},
      {
        type: "table",
        headers: ["Expression", "First calculation", "Final calculation"],
        rows: [["(9 - 5) - 2", "9 - 5 = 4", "4 - 2 = 2"], ["9 - (5 - 2)", "5 - 2 = 3", "9 - 3 = 6"]]
      },
      {
        type: "p",
        html: "For four cards, count how many cards go on each side of the last operation. A 1 + 3 split has two ways to group the three cards. A 3 + 1 split has two more. A 2 + 2 split has just one. That accounts for the five shapes."
      },
      {
        type: "p",
        html: "If one candidate divides by zero, only that candidate fails. Reporting no solution is a claim about every candidate."
      }
    ],
    mainPages: 3,
    task: {
      title: "Find every pair that hits the target",
      prompt: "Write target_pairs(cards, target) to find all unique value pairs from two different cards that add up to target.",
      specs: [
        "<code>cards</code> is a list of integers and <code>target</code> is an integer. You must pick two <strong>different positions</strong> in <code>cards</code> (so a pair of equal values like <code>(4, 4)</code> requires at least two <code>4</code>s in <code>cards</code>).",
        "Order each pair as <code>(smaller, larger)</code>, remove duplicate value pairs, and return them as a sorted list (ascending).",
        "Return <code>[]</code> if no pair matches, and leave <code>cards</code> unchanged."
      ],
      usesInput: false,
      defaultSampleInputs: [],
      tests: [
        {
          label: "Repeated pairs and equal cards",
          call: "target_pairs",
          args: [[7, 3, 5, 5, 3, 8, 2], 10],
          expectedReturnPy: "[(2, 8), (3, 7), (5, 5)]",
          checkUnmutated: true
        },
        {
          label: "A single four cannot be reused",
          call: "target_pairs",
          args: [[4, 7], 8],
          expectedReturnPy: "[]",
          checkUnmutated: true
        },
        {
          label: "Three copies, one answer",
          call: "target_pairs",
          args: [[4, 4, 4], 8],
          expectedReturnPy: "[(4, 4)]",
          checkUnmutated: true
        },
        {label: "No cards", call: "target_pairs", args: [[], 5], expectedReturnPy: "[]", checkUnmutated: true},
        {
          label: "Zero and negative values",
          call: "target_pairs",
          args: [[0, -2, 2, 0, 1], 0],
          expectedReturnPy: "[(-2, 2), (0, 0)]",
          checkUnmutated: true
        },
        {
          label: "One card",
          call: "target_pairs",
          args: [[6], 12],
          expectedReturnPy: "[]",
          checkUnmutated: true
        },
        {
          label: "Preserve original order",
          call: "target_pairs",
          args: [[9, 2, 1, 8], 10],
          expectedReturnPy: "[(1, 9), (2, 8)]",
          checkUnmutated: true
        }
      ],
      examples: [
        {input: "target_pairs([7, 3, 5, 5, 3, 8, 2], 10)", output: "[(2, 8), (3, 7), (5, 5)]"},
        {input: "target_pairs([4, 7], 8)", output: "[]"},
        {input: "target_pairs([4, 4, 4], 8)", output: "[(4, 4)]"}
      ],
      astConstraints: [],
      syntax: "routes = set()\nroutes.add((3, 7))\nroutes.add((1, 5))\nroutes.add((3, 7))\nprint(sorted(routes))",
      syntaxOutput: "[(1, 5), (3, 7)]",
      syntaxNote: "The inner parentheses form one tuple. The outer ones call <code>add</code> with that tuple. <code>sorted</code> returns a list, not a set.",
      hints: [
        "Use two index loops with <code>j</code> starting at <code>i + 1</code> so the same card position is never paired with itself.",
        "Normalize each matching pair as <code>(min(a, b), max(a, b))</code> and add it to a <code>set</code>, then return <code>sorted(pairs)</code>."
      ],
      solution: {
        code: "def target_pairs(cards, target):\n    pairs = set()\n    for i in range(len(cards)):\n        for j in range(i + 1, len(cards)):\n            a = cards[i]\n            b = cards[j]\n            if a + b == target:\n                pairs.add((min(a, b), max(a, b)))\n    return sorted(pairs)\n",
        explain: [
          "With <code>[7, 3, 3]</code> and target 10, position 0 can pair with either 1 or 2. Starting at <code>i + 1</code> keeps the two positions different.",
          "Both selections give <code>(3, 7)</code> after putting the smaller value first. The set keeps one copy. The pair of threes totals 6, so it adds nothing.",
          "The list is sorted only at the end. We never sort or remove cards in the original hand."
        ]
      },
      reflection: [
        "Why not remove duplicate cards at the start?",
        "Two separate fives can make ten. Removing one destroys a valid choice. Only repeated answers should disappear."
      ]
    },
    variant: {
      title: "24-Point Solver & Guaranteed Dealer",
      widget: "cards24",
      prompt: "Optional challenge: can you make 24 with four cards? Pages 1–6 of this challenge explore how order, parentheses and division change the result. Your final program should also deal a solvable hand.",
      specs: [
        "<code>solve_24(nums)</code> takes four integers from 1 to 13. Return one expression as text, or <code>None</code> if impossible. Each card must appear exactly once, including duplicates.",
        "Only <code>+</code>, <code>-</code>, <code>*</code>, <code>/</code> and parentheses are allowed. The result must differ from 24 by less than <code>0.000001</code>. Division by zero is invalid.",
        "<code>deal_24()</code> returns <code>(cards, expression)</code>: a list of four random card values and a valid solution for those cards. Different correct expressions are accepted."
      ],
      examples: [
        { input: "solve_24([3, 3, 8, 8])", output: "'8 / (3 - (8 / 3))'" },
        { input: "solve_24([1, 1, 1, 1])", output: "None" },
        { input: "deal_24()", output: "([4, 7, 8, 8], '(7 - (8 - 4)) * 8')" }
      ],
      usesInput: false,
      defaultSampleInputs: [],
      tests: [
        {
          label: "Classic fraction hand [3, 3, 8, 8]",
          displayInput: "solve_24([3, 3, 8, 8])",
          expectedDisplay: "Valid expression = 24",
          testCode: VERIFY_24_HELPER + "\n_expr = solve_24([3, 3, 8, 8])\n_actual_display = repr(_expr)\n_result, _fail_reason = _verify_24(_expr, [3, 3, 8, 8])",
          expectedReturn: true
        },
        {
          label: "Fraction hand [1, 3, 4, 6]",
          displayInput: "solve_24([1, 3, 4, 6])",
          expectedDisplay: "Valid expression = 24",
          testCode: VERIFY_24_HELPER + "\n_expr = solve_24([1, 3, 4, 6])\n_actual_display = repr(_expr)\n_result, _fail_reason = _verify_24(_expr, [1, 3, 4, 6])",
          expectedReturn: true
        },
        {
          label: "Standard hand [4, 7, 8, 8]",
          displayInput: "solve_24([4, 7, 8, 8])",
          expectedDisplay: "Valid expression = 24",
          testCode: VERIFY_24_HELPER + "\n_expr = solve_24([4, 7, 8, 8])\n_actual_display = repr(_expr)\n_result, _fail_reason = _verify_24(_expr, [4, 7, 8, 8])",
          expectedReturn: true
        },
        {
          label: "Unsolvable hand [1, 1, 1, 1] -> None",
          call: "solve_24",
          args: [[1, 1, 1, 1]],
          expectedReturn: null
        },
        {
          label: "deal_24() produces 5 guaranteed-solvable deals",
          displayInput: "5 calls to deal_24()",
          expectedDisplay: "5 valid (cards, expr) deals",
          testCode:
            VERIFY_24_HELPER +
            `
ok = True
_fail_reason = None
_actual_display = "5 valid deals"
for _ in range(5):
    pair = deal_24()
    if not isinstance(pair, tuple) or len(pair) != 2:
        ok = False
        _actual_display = repr(pair)
        _fail_reason = "deal_24() must return a 2-tuple (cards, solution)."
        break
    cards, expr = pair
    if len(cards) != 4 or not all(isinstance(c, int) and not isinstance(c, bool) and 1 <= c <= 13 for c in cards):
        ok = False
        _actual_display = repr(pair)
        _fail_reason = "cards must contain 4 integers from 1 to 13."
        break
    valid, reason = _verify_24(expr, list(cards))
    if not valid:
        ok = False
        _actual_display = repr(pair)
        _fail_reason = reason
        break
_result = ok
`,
          expectedReturn: true
        }
      ],
      astConstraints: [],
      syntax: "from itertools import permutations\nfor a, b in permutations([2, 5]):\n    print(f\"{a} - {b}\", a - b)",
      syntaxNote: "The two orders give different results. The f-string displays the operation; the arithmetic produces its value.",
      syntaxOutput: "2 - 5 -3\n5 - 2 3",
      hints: [
        "Loop over <code>set(permutations(nums))</code>, three operator loops over <code>(\"+\", \"-\", \"*\", \"/\")</code>, and test all 5 parenthesization shapes.",
        "Write a helper <code>apply_op(x, op, y)</code> that returns <code>None</code> on division by zero (or if either operand is already <code>None</code>), so one invalid division only skips that candidate."
      ],
      solution: {
        code: "import random\nfrom itertools import permutations\n\ndef apply_op(x, op, y):\n    if x is None or y is None:\n        return None\n    if op == \"+\":\n        return x + y\n    if op == \"-\":\n        return x - y\n    if op == \"*\":\n        return x * y\n    if abs(y) < 1e-9:\n        return None\n    return x / y\n\ndef solve_24(nums):\n    ops = (\"+\", \"-\", \"*\", \"/\")\n    for a, b, c, d in set(permutations(nums)):\n        for o1 in ops:\n            for o2 in ops:\n                for o3 in ops:\n                    shapes = [\n                        (apply_op(apply_op(apply_op(a, o1, b), o2, c), o3, d), f\"(({a} {o1} {b}) {o2} {c}) {o3} {d}\"),\n                        (apply_op(apply_op(a, o1, apply_op(b, o2, c)), o3, d), f\"({a} {o1} ({b} {o2} {c})) {o3} {d}\"),\n                        (apply_op(apply_op(a, o1, b), o2, apply_op(c, o3, d)), f\"({a} {o1} {b}) {o2} ({c} {o3} {d})\"),\n                        (apply_op(a, o1, apply_op(apply_op(b, o2, c), o3, d)), f\"{a} {o1} (({b} {o2} {c}) {o3} {d})\"),\n                        (apply_op(a, o1, apply_op(b, o2, apply_op(c, o3, d))), f\"{a} {o1} ({b} {o2} ({c} {o3} {d}))\"),\n                    ]\n                    for val, expr in shapes:\n                        if val is not None and abs(val - 24) < 1e-6:\n                            return expr\n    return None\n\ndef deal_24():\n    while True:\n        cards = []\n        for _ in range(4):\n            cards.append(random.randint(1, 13))\n        sol = solve_24(cards)\n        if sol is not None:\n            return (cards, sol)",
        explain: [
          "For <code>8 / (3 - (8 / 3))</code>, the inner quotient is about 2.667. Subtracting it from 3 leaves about one third. Dividing 8 by that fraction gives approximately 24.",
          "Each candidate pairs a numerical calculation with its text. Invalid divisions propagate <code>None</code> through that candidate only. A successful match returns the text; only an exhausted search returns <code>None</code>.",
          "The dealer draws four fresh cards each time. It returns only when the solver supplies an expression for that same hand."
        ]
      }
    }
  },

  /* ------------------------------------------------------------------ 6.6 Chapter review */
  {
    id: "6.6",
    chapterId: "ch6",
    number: "6.6",
    title: "Chapter 6 Review",
    body: [],
    task: {
      title: "Most Common Word",
      prompt: "Write most_common_word(text) to find the most frequent word and its count.",
      specs: [
        "Split <code>text</code> on whitespace, convert each word to lowercase, and strip <code>.,!?</code> from both ends (skip any word that becomes empty).",
        "Return <code>(word, count)</code> for the word with the highest count. Break ties alphabetically (e.g. <code>'ant'</code> beats <code>'zoo'</code>). If no words remain, return <code>None</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        {
          input: "most_common_word(\"the cat and the hat\")",
          output: "('the', 2)"
        }
      ],
      tests: [
        {
          label: "Simple sentence",
          call: "most_common_word",
          args: ["the cat and the hat"],
          expectedReturnPy: "('the', 2)"
        },
        {
          label: "Case and punctuation",
          call: "most_common_word",
          args: ["Hello, hello! HELLO."],
          expectedReturnPy: "('hello', 3)"
        },
        {
          label: "Tie goes to alphabetical order",
          call: "most_common_word",
          args: ["b a b a"],
          expectedReturnPy: "('a', 2)"
        },
        {label: "One word", call: "most_common_word", args: ["Mars"], expectedReturnPy: "('mars', 1)"},
        {label: "No words left", call: "most_common_word", args: [" ... ? "], expectedReturn: null},
        {
          label: "Ignore punctuation-only tokens",
          call: "most_common_word",
          args: ["! ! Fox"],
          expectedReturnPy: "('fox', 1)"
        },
        {
          label: "The later word wins an alphabetical tie",
          call: "most_common_word",
          args: ["Zoo. ANT! zoo ant"],
          expectedReturnPy: "('ant', 2)"
        }
      ],
      astConstraints: [],
      syntax: "tag = \"!?red!\".strip(\"!?\")\nscores = {}\nprint(scores.get(tag, 0))\nscores[tag] = 5\nprint(scores[tag])",
      syntaxNote: "<code>strip(\"!?\")</code> removes either character at the ends, leaving the middle alone. <code>get</code> only reads a value. Assigning to a key saves it, so the second lookup sees the new value.",
      syntaxOutput: "0\n5",
      reflection: [
        "If <code>zoo</code> and <code>ant</code> tie, does it matter which appears first?",
        "No. Alphabetical order breaks the tie, so <code>ant</code> wins even when it appears last."
      ],
      hints: [
        "Clean each token with <code>word.lower().strip(\".,!?\")</code> and skip empties. When picking the winner, iterate over <code>sorted(counts)</code> and update only on strictly greater count (<code>&gt;</code>) so ties automatically keep the alphabetically first word."
      ],
      solution: {
        code: "def most_common_word(text):\n    counts = {}\n    for word in text.split():\n        word = word.lower().strip(\".,!?\")\n        if not word:\n            continue\n        counts[word] = counts.get(word, 0) + 1\n    if not counts:\n        return None\n    best = None\n    for word in sorted(counts):\n        if best is None or counts[word] > counts[best]:\n            best = word\n    return (best, counts[best])",
        explain: [
          "In <code>\"Zoo! apple zoo APPLE.\"</code>, cleaning produces a tie at two each. The sorted keys put <code>apple</code> first.",
          "The strict comparison keeps that first key when counts tie. A punctuation-only word becomes empty and contributes nothing."
        ]
      }
    },
    variant: {
      title: "Shared and Unique",
      prompt: "Two clubs want to know who belongs to both clubs and who belongs to just one.",
      specs: [
        "<code>compare(a, b)</code> receives two lists of names. Return a tuple of two lists: shared members first, then members of exactly one club.",
        "Sort both lists alphabetically and include each name only once."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        {
          input: "compare([\"ann\", \"bob\", \"cy\"], [\"bob\", \"dee\", \"cy\", \"bob\"])",
          output: "(['bob', 'cy'], ['ann', 'dee'])"
        }
      ],
      tests: [
        {
          label: "Overlap with repeats",
          call: "compare",
          args: [
            [
              "ann",
              "bob",
              "cy"
            ],
            [
              "bob",
              "dee",
              "cy",
              "bob"
            ]
          ],
          expectedReturnPy: "(['bob', 'cy'], ['ann', 'dee'])"
        },
        {
          label: "One empty list",
          call: "compare",
          args: [
            [],
            [
              "x"
            ]
          ],
          expectedReturnPy: "([], ['x'])"
        },
        {
          label: "Repeats in one list",
          call: "compare",
          args: [
            [
              "a",
              "a"
            ],
            [
              "a"
            ]
          ],
          expectedReturnPy: "(['a'], [])"
        }
      ],
      astConstraints: [],
      syntax: "a = {1, 2}\nb = {2, 3}\nprint(sorted(a ^ b))",
      syntaxNote: "<code>^</code> keeps values in exactly one set. This prints <code>[1, 3]</code>.",
      syntaxOutput: "[1, 3]",
      hints: [
        "Convert both lists to sets and use <code>set_a &amp; set_b</code> for shared members and symmetric difference <code>set_a ^ set_b</code> for members of exactly one club."
      ],
      solution: {
        code: "def compare(a, b):\n    set_a = set(a)\n    set_b = set(b)\n    return (sorted(set_a & set_b), sorted(set_a ^ set_b))",
        explain: [
          "For <code>[1, 2, 2]</code> and <code>[2, 3]</code>, only 2 is shared. Both 1 and 3 appear on exactly one side.",
          "Symmetric difference includes both directions. Ordinary subtraction would drop 3 from the second answer."
        ]
      }
    }
  }
];
