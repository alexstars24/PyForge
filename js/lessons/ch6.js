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
    body: [
      {
        type: "p",
        html: "A list looks up items by numbered position (<code>0, 1, 2</code>). When you want to find a planet's mass by its <em>name</em> — or count how often each word appears — scanning a list from start to finish is awkward and slow."
      },
      { type: "break" },
      {
        type: "p",
        html: "A dictionary pairs each key with a value. In <code>{\"Mars\": 0.107}</code>, the name is the key and <code>0.107</code> is its value. Python uses a number called a hash to narrow down where to look. Strings and numbers work as keys. Lists do not."
      },
      {
        type: "code",
        code: "masses = {\"Earth\": 1.0, \"Mars\": 0.107}\nmasses[\"Venus\"] = 0.815\nprint(masses[\"Mars\"], \"Venus\" in masses)"
      },
      { type: "break" },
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
      hints: ["How should <code>Sun sun SUN</code> be counted?"],
      solution: {
        code: "def word_counts(text):\n    counts = {}\n    for word in text.lower().split():\n        counts[word] = counts.get(word, 0) + 1\n    return counts",
        explain: [
          "<code>.get(word, 0)</code> starts unseen words at <code>0</code> before adding <code>1</code>."
        ]
      }
    },
    variant: {
      title: "Most Frequent Word",
      prompt: "Which word occurs most often?",
      specs: [
        "<code>most_common_word(text)</code> returns the winning word in lowercase. Whitespace separates words. Ignore case and keep punctuation.",
        "In a tie, return the word that appeared first. For blank text return <code>None</code>."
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
      syntax: "scores = {\"red\": 3}\nprint(scores.get(\"blue\", 0))\nscores[\"blue\"] = 5",
      syntaxNote: "<code>get</code> returns the fallback <code>0</code> for a missing key. Assignment adds the new entry.",
      hints: [
        "In <code>z a a z</code>, which tied word appeared first?"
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
        html: "The value associated with a key can itself be a list. In the example, <code>cat</code> creates the first group, <code>\"c\"</code>. When <code>car</code> arrives, the group already exists. <code>groups[\"c\"]</code> is now the list that receives <code>car</code>."
      },
      {
        type: "code",
        code: "groups = {}\nfor word in [\"cat\", \"car\", \"dog\"]:\n    key = word[0]\n    if key not in groups:\n        groups[key] = []\n    groups[key].append(word)\nprint(groups)"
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
      hints: ["What group should an empty word belong to?"],
      solution: {
        code: "def group_by_letter(words):\n    groups = {}\n    for word in words:\n        if not word:\n            continue\n        first = word[0].lower()\n        if first not in groups:\n            groups[first] = []\n        groups[first].append(word)\n    return groups",
        explain: [
          "Creating an empty list on first sight lets every subsequent matching word append to that list."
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
      hints: [
        "Is a score equal to the cutoff a pass?"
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
    body: [
      {
        type: "p",
        html: "A tuple such as <code>(3, 4)</code> keeps related values together in fixed positions. You cannot replace a tuple entry. A tuple can serve as a dictionary key only when all its entries can also serve as keys. For example, <code>(3, 4)</code> works, but <code>([3], 4)</code> contains a list."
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
      prompt: "Report the lowest value, highest value and average of a nonempty list of numbers.",
      specs: [
        "<code>stats(nums)</code> returns a tuple in that order. Round only the average to two decimal places."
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
      syntax: "values = [8, 2, 5]\npair = (len(values), sum(values))\nprint(pair)",
      syntaxNote: "A comma separates the two tuple entries. Here the result is <code>(3, 15)</code>.",
      hints: [
        "For a one-item list, how do the three results compare?"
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
      hints: [
        "If both endpoints have the same x coordinate, what must the midpoint’s x be?"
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
    body: [
      {
        type: "p",
        html: "A set keeps each distinct item once. <code>set(\"book\")</code> contains three letters: b, o and k. Like dictionary keys, set members support fast lookups. A set has no guaranteed display order."
      },
      {
        type: "p",
        html: "Note: write <code>set()</code> for an empty set — empty braces <code>{}</code> always create an empty dictionary."
      },
      { type: "break" },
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
      { type: "break" },
      {
        type: "code",
        code: "a = set([\"Sirius\", \"Vega\", \"Rigel\", \"Vega\"])\nb = {\"Vega\", \"Altair\", \"Deneb\"}\nprint(\"Unique a:\", a)\nprint(\"In both:\", a & b)\nprint(\"Only in a:\", a - b)"
      }
    ],
    task: {
      title: "Compare Two Lists",
      prompt: "Which values appear in both lists, and which appear only in the first?",
      specs: [
        "<code>compare_lists(list_a, list_b)</code> returns two lists in a tuple: shared values first, then values found only in <code>list_a</code>.",
        "Each list is in ascending order and contains no duplicates."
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
      hints: [
        "Which of the two output lists changes if you exchange the inputs?"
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
      hints: [
        "Can a digit make up for a missing letter?"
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
    body: [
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
      { type: "break" },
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
      { type: "break" },
      {
        type: "p",
        html: "A float stores an approximation of many fractions. Mathematically, <code>8 / (3 - 8 / 3)</code> is 24, but Python can produce a value just below 24. <code>abs</code> measures the size of the difference. <code>1e-6</code> means one millionth."
      },
      {
        type: "code",
        code: "val = 8 / (3 - 8 / 3)\nprint(val)\nprint(\"Exact == 24:\", val == 24, \"| Close:\", abs(val - 24) < 1e-6)"
      },
      { type: "break" },
      {
        type: "p",
        html: "What happens in <code>8 / (3 - 3)</code>? The inner subtraction produces zero, so this particular division is undefined. A helper can return <code>None</code> to mark an invalid result. If a later operation receives that marker, it has no number to work with either."
      },
      {
        type: "code",
        code: "def safe_div(x, y):\n    if x is None or y is None or abs(y) < 1e-9:\n        return None\n    return x / y\n\n# 8 / (3 - 3) propagates None instead of raising ZeroDivisionError\ninner = 3 - 3\nprint(\"Result:\", safe_div(8, inner))"
      }
    ],
    task: {
      title: "24-Point Solver & Guaranteed Dealer",
      widget: "cards24",
      prompt: "Can four cards make 24? Also deal a random hand that you know is solvable.",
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
      hints: [
        "Can changing just the parentheses change the answer?",
        "If a divisor becomes zero, does that rule out the whole hand?"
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
      prompt: "Which word occurs most often, and how many times?",
      specs: [
        "<code>most_common_word(text)</code> returns <code>(word, count)</code>. Words are separated by whitespace. Ignore case and discard <code>.,!?</code> at either end of each word. Skip empty results.",
        "Return the lowercase winner, breaking ties alphabetically. If no words remain, return <code>None</code>."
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
        }
      ],
      astConstraints: [],
      syntax: "scores = {\"red\": 3}\nprint(scores.get(\"blue\", 0))\nscores[\"blue\"] = 5",
      syntaxNote: "<code>get</code> returns the fallback <code>0</code> for a missing key. Assignment adds the new entry.",
      hints: ["Compare <code>Zoo! ant zoo ANT.</code> with the first-seen tie rule from the earlier exercise."],
      solution: {
        code: "def most_common_word(text):\n    counts = {}\n    for word in text.split():\n        word = word.lower().strip(\".,!?\")\n        if not word:\n            continue\n        counts[word] = counts.get(word, 0) + 1\n    if not counts:\n        return None\n    best = None\n    for word in sorted(counts):\n        if best is None or counts[word] > counts[best]:\n            best = word\n    return (best, counts[best])",
        explain: [
          "Using <code>&gt;</code> instead of <code>&gt;=</code> keeps the alphabetically first word when counts are equal."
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
      hints: ["If a name appears twice in one club and never in the other, where does it belong?"],
      solution: {
        code: "def compare(a, b):\n    set_a = set(a)\n    set_b = set(b)\n    return (sorted(set_a & set_b), sorted(set_a ^ set_b))",
        explain: [
          "<code>set_a ^ set_b</code> is the symmetric difference: everything in one set or the other but not in both."
        ]
      }
    }
  }
];
