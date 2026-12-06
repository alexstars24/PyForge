/* Chapter 6: Dictionaries, Tuples & Sets (Lessons 6.1–6.4 + 6.5 24-Point Mini-Program) */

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
    pin: "<code>d = {key: val}</code> · <code>d[key]</code> · <code>d.get(key, default)</code>",
    body: [
      {
        type: "p",
        html: "A list looks up items by numbered position (<code>0, 1, 2</code>). When you want to find a planet's mass by its <em>name</em> — or count how often each word appears — scanning a list from start to finish is awkward and slow."
      },
      { type: "break" },
      {
        type: "p",
        html: "A <strong>dictionary</strong> (<code>dict</code>) pairs each <strong>key</strong> with a <strong>value</strong> in insertion order: <code>masses = {\"Earth\": 1.0, \"Mars\": 0.107}</code>. Python computes a numeric fingerprint (a <strong>hash</strong>) from the key to jump straight to its memory slot. Because a changeable key would change its fingerprint after insertion, keys must be immutable (<strong>hashable</strong>: <code>str</code>, <code>int</code>, or fixed tuples from 6.3, never a mutable <code>list</code>)."
      },
      {
        type: "code",
        code: "masses = {\"Earth\": 1.0, \"Mars\": 0.107}\nmasses[\"Venus\"] = 0.815\nprint(masses[\"Mars\"], \"Venus\" in masses)"
      },
      { type: "break" },
      {
        type: "p",
        html: "One common surprise is looking up a key that does not exist yet:"
      },
      {
        type: "predict",
        question: "What happens when you look up a missing key with d['z'] vs d.get('z', 0)?",
        code: "d = {\"a\": 2, \"b\": 1}\nd.get(\"z\", 0)\nd[\"z\"]",
        verify: false,
        options: [
          "Both return 0",
          "d['z'] raises KeyError; d.get('z', 0) returns 0",
          "d['z'] returns None; d.get('z', 0) returns 0",
          "Both raise KeyError"
        ],
        correctIndex: 1,
        explanation: "Direct bracket lookup <code>d[key]</code> raises <code>KeyError</code> if the key is absent. Use <code>d.get(key, default)</code> whenever a key might not exist yet."
      },
      { type: "break" },
      {
        type: "p",
        html: "Combining <code>.get(key, 0) + 1</code> gives Python's cleanest counting pattern: if a letter has not been seen yet, <code>.get</code> starts it at <code>0</code> and adds <code>1</code>:"
      },
      {
        type: "code",
        code: "counts = {}\nfor letter in \"banana\":\n    counts[letter] = counts.get(letter, 0) + 1\nprint(counts)\nprint(\"z count:\", counts.get(\"z\", 0))"
      }
    ],
    task: {
      title: "Word Frequency Counter",
      prompt: "Write <code>word_counts(text)</code> returning a dictionary mapping each lowercase word to its count.",
      specs: [
        "Define <code>def word_counts(text):</code>.",
        "Split lowercase words with <code>text.lower().split()</code>.",
        "Return <code>{}</code> for blank text."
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
      hints: [
        "Start with an empty dict <code>counts = {}</code> and split lowercase words with <code>text.lower().split()</code>.",
        "Inside the loop, update each entry with <code>counts[word] = counts.get(word, 0) + 1</code>."
      ],
      solution: {
        code: "def word_counts(text):\n    counts = {}\n    for word in text.lower().split():\n        counts[word] = counts.get(word, 0) + 1\n    return counts",
        explain: [
          "<code>.get(word, 0)</code> starts unseen words at <code>0</code> before adding <code>1</code>."
        ]
      }
    },
    variant: {
      title: "Most Frequent Word",
      prompt: "Write <code>most_common_word(text)</code> returning the most frequent lowercase word (<code>None</code> if blank; first-seen wins ties).",
      specs: [
        "Define <code>def most_common_word(text):</code>.",
        "Count words in a dictionary, then pick the word with the strictly largest count."
      ],
      examples: [
        { input: "most_common_word('red blue red green red')", output: "'red'" }
      ],
      usesInput: false,
      defaultSampleInputs: [],
      tests: [
        { label: "Clear winner -> red", call: "most_common_word", args: ["red blue red green red"], expectedReturn: "red" },
        { label: "Tie keeps first seen", call: "most_common_word", args: ["alpha beta alpha beta"], expectedReturn: "alpha" },
        { label: "Blank -> None", call: "most_common_word", args: ["   "], expectedReturn: null }
      ],
      astConstraints: [],
      hints: [
        "Track <code>best_word = None</code> and <code>best_count = 0</code>; update only on strict <code>count &gt; best_count</code>."
      ],
      solution: {
        code: "def most_common_word(text):\n    counts = {}\n    for word in text.lower().split():\n        counts[word] = counts.get(word, 0) + 1\n    best_word = None\n    best_count = 0\n    for word, count in counts.items():\n        if count > best_count:\n            best_word = word\n            best_count = count\n    return best_word",
        explain: [
          "Python dicts keep insertion order, so strict <code>&gt;</code> breaks ties in favor of the first-seen word."
        ]
      }
    }
  },

  {
    id: "6.2",
    chapterId: "ch6",
    number: "6.2",
    title: "Looping & Grouping with Dicts",
    pin: "<code>for k, v in d.items():</code> · group with <code>if k not in g: g[k] = []</code>",
    body: [
      {
        type: "p",
        html: "When you loop directly over a dictionary (<code>for k in d:</code>), Python hands you the <strong>keys</strong>. If you only want values, loop over <code>d.values()</code>. When you need both key and value together — the most common case — loop over <strong><code>d.items()</code></strong>:"
      },
      {
        type: "code",
        code: "prices = {\"water\": 150, \"coffee\": 250, \"tea\": 200}\nfor item, cents in prices.items():\n    print(f\"{item}: ${cents / 100:.2f}\")"
      },
      { type: "break" },
      {
        type: "p",
        html: "Dictionaries also let you <strong>group</strong> items into categories by storing a <em>list</em> as each value: the first time a category key appears, initialize <code>groups[key] = []</code>, then call <code>groups[key].append(item)</code>. Never add or delete keys while looping directly over a dictionary:"
      },
      {
        type: "code",
        code: "groups = {}\nfor word in [\"cat\", \"car\", \"dog\"]:\n    key = word[0]\n    if key not in groups:\n        groups[key] = []\n    groups[key].append(word)\nprint(groups)"
      }
    ],
    task: {
      title: "Group Words by First Letter",
      prompt: "Write <code>group_by_letter(words)</code> grouping non-empty words into a dictionary keyed by lowercase first letter.",
      specs: [
        "Define <code>def group_by_letter(words):</code>.",
        "Skip empty strings and map <code>word[0].lower()</code> to a list of original words in order."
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
      hints: [
        "Skip blank strings first with <code>if not word: continue</code> so <code>word[0]</code> never raises <code>IndexError</code>.",
        "Compute <code>first = word[0].lower()</code>; if <code>first not in groups:</code> set <code>groups[first] = []</code>, then append <code>word</code>."
      ],
      solution: {
        code: "def group_by_letter(words):\n    groups = {}\n    for word in words:\n        if not word:\n            continue\n        first = word[0].lower()\n        if first not in groups:\n            groups[first] = []\n        groups[first].append(word)\n    return groups",
        explain: [
          "Creating an empty list on first sight lets every subsequent matching word append to that list."
        ]
      }
    },
    variant: {
      title: "Filter Dictionary by Threshold",
      prompt: "Write <code>passing_scores(scores, cutoff=60)</code> returning a new dict keeping only entries with <code>score &gt;= cutoff</code>.",
      specs: [
        "Define <code>def passing_scores(scores, cutoff=60):</code> without mutating <code>scores</code>."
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
      hints: [
        "Iterate over <code>scores.items()</code> and insert passing entries into a fresh dict."
      ],
      solution: {
        code: "def passing_scores(scores, cutoff=60):\n    passed = {}\n    for name, score in scores.items():\n        if score >= cutoff:\n            passed[name] = score\n    return passed",
        explain: [
          "Building a new dictionary avoids mutating the caller's dictionary during iteration."
        ]
      }
    }
  },

  {
    id: "6.3",
    chapterId: "ch6",
    number: "6.3",
    title: "Tuples & Unpacking",
    pin: "<code>x, y = pair</code> (unpacking) · comma builds tuples · 1-item tuple: <code>(5,)</code>",
    body: [
      {
        type: "p",
        html: "Use a list for a collection that grows or changes, and use a <strong>tuple</strong> such as <code>point = (3, 4)</code> for a fixed bundle of values (coordinates, or multiple return values from a function). Because tuples are <strong>immutable</strong>, they cannot be modified by accident and can serve as dictionary keys."
      },
      {
        type: "p",
        html: "<strong>Subtle detail:</strong> it is actually the <strong>comma</strong> that creates a tuple, not the parentheses — which is why a 1-element tuple needs a trailing comma: <code>(5,)</code> is a tuple, whereas <code>(5)</code> is just the integer <code>5</code>."
      },
      { type: "break" },
      {
        type: "p",
        html: "<strong>Unpacking</strong> assigns each element of a tuple straight into named variables in one readable line:"
      },
      {
        type: "code",
        code: "def divide_with_remainder(a, b):\n    return a // b, a % b\n\nq, r = divide_with_remainder(17, 5)\nprint(\"quotient:\", q, \"remainder:\", r)\nprint(type((5,)), type((5)))"
      }
    ],
    task: {
      title: "Summary Statistics Tuple",
      prompt: "Write <code>stats(nums)</code> taking a non-empty list of numbers and returning <code>(min_val, max_val, round(avg, 2))</code>.",
      specs: [
        "Define <code>def stats(nums):</code> returning a 3-tuple of minimum, maximum, and average rounded to 2 decimals."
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
      hints: [
        "Return <code>(min(nums), max(nums), round(sum(nums) / len(nums), 2))</code>."
      ],
      solution: {
        code: "def stats(nums):\n    avg = sum(nums) / len(nums)\n    return (min(nums), max(nums), round(avg, 2))",
        explain: [
          "Returning a tuple lets callers unpack all three metrics cleanly in one assignment."
        ]
      }
    },
    variant: {
      title: "2D Midpoint",
      prompt: "Write <code>midpoint(p1, p2)</code> taking two <code>(x, y)</code> tuples and returning their midpoint tuple.",
      specs: [
        "Unpack <code>x1, y1 = p1</code> and <code>x2, y2 = p2</code> and return <code>((x1 + x2) / 2, (y1 + y2) / 2)</code>."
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
      hints: [
        "Unpack both tuples first so the formula reads clearly."
      ],
      solution: {
        code: "def midpoint(p1, p2):\n    x1, y1 = p1\n    x2, y2 = p2\n    return ((x1 + x2) / 2, (y1 + y2) / 2)",
        explain: [
          "Tuple unpacking replaces opaque index access like <code>p1[0]</code> with descriptive names."
        ]
      }
    }
  },

  {
    id: "6.4",
    chapterId: "ch6",
    number: "6.4",
    title: "Sets & Fast Membership",
    pin: "<code>set()</code> empty · <code>A | B</code> union · <code>A &amp; B</code> intersection · <code>A - B</code> difference",
    body: [
      {
        type: "p",
        html: "Two common jobs are slow or clunky with a list: removing duplicates and checking whether an item has appeared before (which has to scan a list item by item). A <strong>set</strong> stores only unique hashable items in a hash table, so duplicates vanish automatically and <code>x in my_set</code> is instant."
      },
      {
        type: "p",
        html: "Note: write <code>set()</code> for an empty set — empty braces <code>{}</code> always create an empty dictionary."
      },
      { type: "break" },
      {
        type: "p",
        html: "Sets also support mathematical comparisons between two groups in a single operator:"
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
      { type: "break" },
      {
        type: "code",
        code: "a = set([\"Sirius\", \"Vega\", \"Rigel\", \"Vega\"])\nb = {\"Vega\", \"Altair\", \"Deneb\"}\nprint(\"Unique a:\", a)\nprint(\"In both:\", a & b)\nprint(\"Only in a:\", a - b)"
      }
    ],
    task: {
      title: "Compare Two Lists with Sets",
      prompt: "Write <code>compare_lists(list_a, list_b)</code> returning <code>(common_sorted, only_in_a_sorted)</code>.",
      specs: [
        "Define <code>def compare_lists(list_a, list_b):</code>.",
        "Return <code>(common, only_in_a)</code> where both elements are sorted lists of unique values."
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
      hints: [
        "Wrap <code>a &amp; b</code> and <code>a - b</code> with <code>sorted(...)</code> because sets are unordered."
      ],
      solution: {
        code: "def compare_lists(list_a, list_b):\n    a = set(list_a)\n    b = set(list_b)\n    return (sorted(a & b), sorted(a - b))",
        explain: [
          "Set operators deduplicate and compute intersections/differences in one clean step."
        ]
      }
    },
    variant: {
      title: "Pangram Checker",
      prompt: "Write <code>is_pangram(text)</code> returning <code>True</code> if <code>text</code> contains all 26 letters <code>a</code>–<code>z</code>.",
      specs: [
        "Define <code>def is_pangram(text):</code> ignoring uppercase/lowercase differences, spaces, digits, and punctuation."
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
      hints: [
        "For sets, <code>A &lt;= B</code> tests whether <code>A</code> is a subset of <code>B</code>."
      ],
      solution: {
        code: "def is_pangram(text):\n    return set(\"abcdefghijklmnopqrstuvwxyz\") <= set(text.lower())",
        explain: [
          "The subset operator ignores spaces, digits, and punctuation automatically."
        ]
      }
    }
  },

  {
    id: "6.5",
    chapterId: "ch6",
    number: "6.5",
    title: "24-Point Generator & Solver",
    isMiniProgram: true,
    pin: "<code>set(permutations(nums))</code> · 5 bracket shapes · <code>abs(val - 24) &lt; 1e-6</code>",
    body: [
      {
        type: "p",
        html: "Build a real <strong>24-Point</strong> program that deals 4 cards (<code>1</code>–<code>13</code>) guaranteed to have a valid solution using <code>+ - * /</code> and parentheses, and reveals an exact formula on demand."
      },
      {
        type: "p",
        html: "<code>from module import name</code> loads one specific tool directly so you can call it without typing the module prefix. Here, <code>from itertools import permutations</code> generates every ordering of 4 cards (and <code>set(permutations(nums))</code> drops duplicate orderings when two cards match):"
      },
      {
        type: "code",
        code: "from itertools import permutations\nprint(list(set(permutations([3, 3, 8, 8]))))"
      },
      { type: "break" },
      {
        type: "p",
        html: "Every 4-card expression on <code>(a, b, c, d)</code> fits one of only <strong>5 parenthesization shapes</strong>:"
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
      { type: "break" },
      {
        type: "p",
        html: "Watch one float detail: <code>8 / (3 - 8 / 3)</code> evaluates to <code>23.999999999999996</code> in binary floating point. Compare with <code>abs(val - 24) &lt; 1e-6</code> instead of <code>val == 24</code>:"
      },
      {
        type: "code",
        code: "val = 8 / (3 - 8 / 3)\nprint(val)\nprint(\"Exact == 24:\", val == 24, \"| Close:\", abs(val - 24) < 1e-6)"
      },
      { type: "break" },
      {
        type: "p",
        html: "Build the solver in three small pieces: a safe math helper <code>apply_op(x, op, y)</code>, the search function <code>solve_24(nums)</code>, and the dealer <code>deal_24()</code>. Making <code>apply_op</code> return <code>None</code> whenever an input is <code>None</code> or a divisor is near zero lets nested calls fail cleanly without crashing:"
      },
      {
        type: "code",
        code: "def safe_div(x, y):\n    if x is None or y is None or abs(y) < 1e-9:\n        return None\n    return x / y\n\n# 8 / (3 - 3) propagates None instead of raising ZeroDivisionError\ninner = 3 - 3\nprint(\"Result:\", safe_div(8, inner))"
      }
    ],
    task: {
      title: "24-Point Solver & Guaranteed Dealer",
      widget: "cards24",
      prompt: "Implement <code>solve_24(nums)</code> and <code>deal_24()</code>, then test your program live on the Interactive 24-Point Table below.",
      specs: [
        "Define <code>def solve_24(nums):</code> taking a list of 4 integers (<code>1</code>–<code>13</code>). Try all unique permutations, all operator triples from <code>('+', '-', '*', '/')</code>, and all 5 parenthesization shapes.",
        "Return a valid expression string using each of the 4 integers once that evaluates to <code>24</code> (within <code>1e-6</code>), or <code>None</code> if no solution exists.",
        "Define <code>def deal_24():</code> that repeatedly draws 4 random integers from <code>1</code> to <code>13</code> until <code>solve_24(cards)</code> finds a solution, then returns the tuple <code>(cards, solution)</code>."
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
      hints: [
        "Step 1 — Write <code>apply_op(x, op, y)</code>: return <code>None</code> if <code>x is None or y is None</code> or if <code>op == '/' and abs(y) &lt; 1e-9</code>; otherwise apply <code>+</code>, <code>-</code>, <code>*</code>, or <code>/</code>.",
        "Step 2 — In <code>solve_24(nums)</code>, loop over <code>a, b, c, d</code> in <code>set(permutations(nums))</code> and nested loops over <code>o1, o2, o3</code> in <code>('+', '-', '*', '/')</code>.",
        "Step 3 — For each combination, store the 5 shapes as <code>(value, expr_string)</code> pairs — for example shape 1 is <code>(apply_op(apply_op(apply_op(a, o1, b), o2, c), o3, d), f\"(({a} {o1} {b}) {o2} {c}) {o3} {d}\")</code> — and return <code>expr</code> as soon as <code>val is not None and abs(val - 24) &lt; 1e-6</code>.",
        "Step 4 — In <code>deal_24()</code>, loop <code>while True:</code>, build 4 calls to <code>random.randint(1, 13)</code>, call <code>sol = solve_24(cards)</code>, and return <code>(cards, sol)</code> when <code>sol is not None</code>."
      ],
      solution: {
        code: "import random\nfrom itertools import permutations\n\ndef apply_op(x, op, y):\n    if x is None or y is None:\n        return None\n    if op == \"+\":\n        return x + y\n    if op == \"-\":\n        return x - y\n    if op == \"*\":\n        return x * y\n    if abs(y) < 1e-9:\n        return None\n    return x / y\n\ndef solve_24(nums):\n    ops = (\"+\", \"-\", \"*\", \"/\")\n    for a, b, c, d in set(permutations(nums)):\n        for o1 in ops:\n            for o2 in ops:\n                for o3 in ops:\n                    shapes = [\n                        (apply_op(apply_op(apply_op(a, o1, b), o2, c), o3, d), f\"(({a} {o1} {b}) {o2} {c}) {o3} {d}\"),\n                        (apply_op(apply_op(a, o1, apply_op(b, o2, c)), o3, d), f\"({a} {o1} ({b} {o2} {c})) {o3} {d}\"),\n                        (apply_op(apply_op(a, o1, b), o2, apply_op(c, o3, d)), f\"({a} {o1} {b}) {o2} ({c} {o3} {d})\"),\n                        (apply_op(a, o1, apply_op(apply_op(b, o2, c), o3, d)), f\"{a} {o1} (({b} {o2} {c}) {o3} {d})\"),\n                        (apply_op(a, o1, apply_op(b, o2, apply_op(c, o3, d))), f\"{a} {o1} ({b} {o2} ({c} {o3} {d}))\"),\n                    ]\n                    for val, expr in shapes:\n                        if val is not None and abs(val - 24) < 1e-6:\n                            return expr\n    return None\n\ndef deal_24():\n    while True:\n        cards = []\n        for _ in range(4):\n            cards.append(random.randint(1, 13))\n        sol = solve_24(cards)\n        if sol is not None:\n            return (cards, sol)",
        explain: [
          "Deduplicating permutations with <code>set(permutations(nums))</code> makes repeated cards like <code>[3, 3, 8, 8]</code> 4x faster to solve.",
          "Returning <code>None</code> inside <code>apply_op</code> propagates division-by-zero cleanly without crashing the search, and <code>abs(val - 24) &lt; 1e-6</code> handles exact fractions like <code>8 / (3 - 8 / 3)</code>."
        ]
      }
    },
    variant: null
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
      prompt: "Write a function that finds the most frequent word in a piece of text.",
      specs: [
        "Define <code>most_common_word(text)</code> that returns a tuple <code>(word, count)</code>.",
        "Treat words case-insensitively and remove the punctuation characters <code>.,!?</code> from the ends of each word.",
        "If several words share the highest count, return the one that comes first alphabetically."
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
          args: [
            "the cat and the hat"
          ],
          expectedReturnPy: "('the', 2)"
        },
        {
          label: "Case and punctuation",
          call: "most_common_word",
          args: [
            "Hello, hello! HELLO."
          ],
          expectedReturnPy: "('hello', 3)"
        },
        {
          label: "Tie goes to alphabetical order",
          call: "most_common_word",
          args: [
            "b a b a"
          ],
          expectedReturnPy: "('a', 2)"
        },
        {
          label: "One word",
          call: "most_common_word",
          args: [
            "Mars"
          ],
          expectedReturnPy: "('mars', 1)"
        }
      ],
      astConstraints: [],
      hints: [
        "Clean each word with <code>word.lower().strip(\".,!?\")</code> and count it in a dict.",
        "To handle ties, loop over <code>sorted(counts)</code>: the keys arrive in alphabetical order, so only replace your best word when a count is strictly greater."
      ],
      solution: {
        code: "def most_common_word(text):\n    counts = {}\n    for word in text.split():\n        word = word.lower().strip(\".,!?\")\n        counts[word] = counts.get(word, 0) + 1\n    best = None\n    for word in sorted(counts):\n        if best is None or counts[word] > counts[best]:\n            best = word\n    return (best, counts[best])",
        explain: [
          "Using <code>&gt;</code> instead of <code>&gt;=</code> keeps the alphabetically first word when counts are equal."
        ]
      }
    },
    variant: {
      title: "Shared and Unique",
      prompt: "Two clubs keep lists of member names, possibly with repeats. Compare them.",
      specs: [
        "Define <code>compare(a, b)</code> that takes two lists of names.",
        "Return a tuple of two lists: the names that appear in both lists, and the names that appear in exactly one of them.",
        "Each list in the result is sorted alphabetically and has no repeats."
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
      hints: [
        "Turn each list into a set; that also removes the repeats.",
        "Sets have operators for exactly these two questions: <code>&amp;</code> (in both) and <code>^</code> (in exactly one). <code>sorted()</code> turns a set into a sorted list."
      ],
      solution: {
        code: "def compare(a, b):\n    set_a = set(a)\n    set_b = set(b)\n    return (sorted(set_a & set_b), sorted(set_a ^ set_b))",
        explain: [
          "<code>set_a ^ set_b</code> is the symmetric difference: everything in one set or the other but not in both."
        ]
      }
    }
  }
];
