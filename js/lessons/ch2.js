/* Chapter 2: Conditionals (Lessons 2.1–2.5 + 2.6 Mini-Program) */

export const CH2_LESSONS = [
  {
    id: "2.1",
    chapterId: "ch2",
    number: "2.1",
    title: "Comparisons & if / else",
    pin: "<code>==</code> <code>!=</code> <code>&lt;</code> <code>&lt;=</code> <code>&gt;</code> <code>&gt;=</code> · <code>if cond:</code> / <code>else:</code> (4 spaces)",
    body: [
      {
        type: "p",
        html: "<strong>Why do programs need conditionals?</strong> In Chapter 1, every line in your file ran every single time. Real programs have to react to data — warning you only when a battery is low, or rejecting an invalid password."
      },
      {
        type: "p",
        html: "To make a decision, Python first evaluates a <strong>comparison</strong>, which produces either <code>True</code> or <code>False</code> (a <code>bool</code>). Python has six comparison operators: <code>==</code> (equal), <code>!=</code> (not equal), <code>&lt;</code>, <code>&lt;=</code>, <code>&gt;</code>, and <code>&gt;=</code>."
      },
      { type: "break" },
      {
        type: "p",
        html: "<strong>Common confusion — why <code>==</code> instead of <code>=</code>?</strong> Single <code>=</code> already means \"assign a variable\" (<code>x = 5</code>). Double <code>==</code> asks a yes/no question: \"are these two values equal?\" (<code>x == 5</code>)."
      },
      {
        type: "p",
        html: "Also watch exact boundaries: when <code>temp = 0</code>, <code>temp &gt; 0</code> is <code>False</code> while <code>temp &gt;= 0</code> is <code>True</code>."
      },
      {
        type: "predict",
        question: "What does this snippet print?",
        code: "temp = 0\nprint(temp > 0, temp >= 0)",
        options: ["True True", "False False", "False True", "True False"],
        correctIndex: 2,
        explanation: "<code>0 &gt; 0</code> is <code>False</code> (strictly greater), whereas <code>0 &gt;= 0</code> is <code>True</code> (greater than or equal)."
      },
      { type: "break" },
      {
        type: "p",
        html: "An <code>if</code> statement runs its <strong>block</strong> (a group of indented lines belonging together) only when the condition is <code>True</code>; an optional <code>else</code> block runs when it is <code>False</code>. End both headers with a colon <code>:</code> and indent lines inside each branch by <strong>4 spaces</strong>."
      },
      {
        type: "p",
        html: "Indentation is how Python knows which lines belong <em>inside</em> the branch and where the branch ends. Notice below that <code>print(\"Check complete\")</code> is unindented, so it runs no matter what <code>battery</code> is:"
      },
      {
        type: "code",
        code: "battery = 15\nif battery < 20:\n    print(\"Low battery\")\nelse:\n    print(\"Battery OK\")\nprint(\"Check complete\")"
      }
    ],
    task: {
      title: "Speed Limit Checker",
      prompt: "Read a car's speed and the road's speed limit, then report whether the driver is within the limit.",
      specs: [
        "Read two integers in order: <code>speed</code> and <code>limit</code>.",
        "If <code>speed &lt;= limit</code>, print <code>OK</code>.",
        "Otherwise print <code>Over by &lt;diff&gt; km/h</code>, where <code>diff</code> is <code>speed - limit</code>."
      ],
      examples: [
        { input: "60\n60", output: "OK" },
        { input: "74\n60", output: "Over by 14 km/h" }
      ],
      usesInput: true,
      defaultSampleInputs: ["74", "60"],
      tests: [
        { label: "Below limit (55 in 60)", inputs: ["55", "60"], expected: "OK" },
        { label: "At exact limit (60 in 60)", inputs: ["60", "60"], expected: "OK" },
        { label: "Over limit (74 in 60)", inputs: ["74", "60"], expected: "Over by 14 km/h" }
      ],
      astConstraints: [
        { kind: "require_node", node: "If", message: "Use an if/else statement." }
      ],
      hints: [
        "Read both numbers with <code>int(input())</code> and test <code>if speed &lt;= limit:</code>.",
        "<pre>if speed &lt;= limit:\n    print(\"OK\")\nelse:\n    print(f\"Over by {speed - limit} km/h\")</pre>"
      ],
      solution: {
        code: "speed = int(input())\nlimit = int(input())\n\nif speed <= limit:\n    print(\"OK\")\nelse:\n    print(f\"Over by {speed - limit} km/h\")",
        explain: [
          "<code>speed &lt;= limit</code> treats driving right at the limit as <code>OK</code>."
        ]
      }
    },
    variant: {
      title: "Freezing Point Alert",
      prompt: "Read a water temperature in Celsius (float) and print <code>Freezing</code> if <code>&lt;= 0</code>, otherwise <code>Above freezing</code>.",
      specs: [
        "Read <code>temp_c = float(input())</code>.",
        "Print <code>Freezing</code> for <code>temp_c &lt;= 0</code> and <code>Above freezing</code> otherwise."
      ],
      examples: [
        { input: "0", output: "Freezing" },
        { input: "4.2", output: "Above freezing" }
      ],
      usesInput: true,
      defaultSampleInputs: ["-1.5"],
      tests: [
        { label: "-1.5 C -> Freezing", inputs: ["-1.5"], expected: "Freezing" },
        { label: "0 C -> Freezing", inputs: ["0"], expected: "Freezing" },
        { label: "4.2 C -> Above freezing", inputs: ["4.2"], expected: "Above freezing" }
      ],
      astConstraints: [],
      hints: [
        "Use <code>&lt;= 0</code> so the boundary <code>0.0</code> counts as freezing."
      ],
      solution: {
        code: "temp_c = float(input())\nif temp_c <= 0:\n    print(\"Freezing\")\nelse:\n    print(\"Above freezing\")",
        explain: [
          "The <code>&lt;=</code> check includes <code>0.0</code> in the freezing branch."
        ]
      }
    }
  },

  {
    id: "2.2",
    chapterId: "ch2",
    number: "2.2",
    title: "Multi-Way Decisions with elif",
    pin: "<code>if</code> / <code>elif</code> / <code>else</code> · runs only the first <code>True</code> branch",
    body: [
      {
        type: "p",
        html: "<strong>Why do we need <code>elif</code> instead of several separate <code>if</code> statements?</strong> Suppose a score of <code>95</code> should earn only an <code>A</code>. If you wrote separate <code>if score &gt;= 90:</code> and <code>if score &gt;= 80:</code> statements, <em>both</em> would be True and Python would print both <code>A</code> and <code>B</code>."
      },
      {
        type: "p",
        html: "Putting <code>elif</code> (short for <em>else if</em>) between <code>if</code> and <code>else</code> links the choices into one chain: Python tests top to bottom, runs <strong>only the first <code>True</code> branch</strong>, and skips all remaining branches."
      },
      {
        type: "code",
        code: "score = 84\nif score >= 90:\n    print(\"A\")\nelif score >= 80:\n    print(\"B\")\nelif score >= 70:\n    print(\"C\")\nelse:\n    print(\"Below C\")"
      },
      { type: "break" },
      {
        type: "p",
        html: "Because Python stops at the first match, <strong>the order of your branches matters</strong>. Putting a broad condition above a narrow one will swallow cases meant for the branch below:"
      },
      {
        type: "predict",
        question: "What does this buggy chain print when score is 95?",
        code: "score = 95\nif score >= 60:\n    print(\"Pass\")\nelif score >= 90:\n    print(\"Honors\")",
        options: ["Honors", "Pass", "Pass then Honors", "Nothing"],
        correctIndex: 1,
        explanation: "Because <code>95 &gt;= 60</code> is checked first and is <code>True</code>, Python prints <code>Pass</code> and skips the <code>elif</code>. Always put stricter thresholds (and invalid-input checks) at the top."
      }
    ],
    task: {
      title: "Letter Grade Checker",
      prompt: "Convert a numeric score into a letter grade, rejecting values outside 0–100.",
      specs: [
        "Read an integer <code>score</code>.",
        "If <code>score &lt; 0</code> or <code>score &gt; 100</code>, print <code>Invalid</code>.",
        "Otherwise print <code>A</code> (90–100), <code>B</code> (80–89), <code>C</code> (70–79), <code>D</code> (60–69), or <code>F</code> (0–59)."
      ],
      examples: [
        { input: "90", output: "A" },
        { input: "75", output: "C" },
        { input: "105", output: "Invalid" }
      ],
      usesInput: true,
      defaultSampleInputs: ["84"],
      tests: [
        { label: "90 -> A", inputs: ["90"], expected: "A" },
        { label: "84 -> B", inputs: ["84"], expected: "B" },
        { label: "70 -> C", inputs: ["70"], expected: "C" },
        { label: "61 -> D", inputs: ["61"], expected: "D" },
        { label: "42 -> F", inputs: ["42"], expected: "F" },
        { label: "-5 -> Invalid", inputs: ["-5"], expected: "Invalid" },
        { label: "105 -> Invalid", inputs: ["105"], expected: "Invalid" }
      ],
      astConstraints: [],
      hints: [
        "Filter invalid scores first with two top branches: <code>if score &lt; 0:</code> and <code>elif score &gt; 100:</code>.",
        "Order thresholds downward: 90, 80, 70, 60, then <code>else</code> for F."
      ],
      solution: {
        code: "score = int(input())\n\nif score < 0:\n    print(\"Invalid\")\nelif score > 100:\n    print(\"Invalid\")\nelif score >= 90:\n    print(\"A\")\nelif score >= 80:\n    print(\"B\")\nelif score >= 70:\n    print(\"C\")\nelif score >= 60:\n    print(\"D\")\nelse:\n    print(\"F\")",
        explain: [
          "Checking out-of-range scores first keeps 105 from matching <code>&gt;= 90</code> (in Lesson 2.3 you will combine those two checks with <code>or</code>)."
        ]
      }
    },
    variant: {
      title: "Star Spectral Class",
      prompt: "Classify a star into its spectral type (O, B, A, F, G, K, M) from its surface temperature in Kelvin.",
      specs: [
        "Read an integer <code>temp_k</code>.",
        "Print <code>O</code> (&gt;= 30000), <code>B</code> (&gt;= 10000), <code>A</code> (&gt;= 7500), <code>F</code> (&gt;= 6000), <code>G</code> (&gt;= 5200), <code>K</code> (&gt;= 3700), or <code>M</code> (&lt; 3700)."
      ],
      examples: [
        { input: "5778", output: "G" },
        { input: "9940", output: "A" }
      ],
      usesInput: true,
      defaultSampleInputs: ["5778"],
      tests: [
        { label: "The Sun (5778 K) -> G", inputs: ["5778"], expected: "G" },
        { label: "Sirius (9940 K) -> A", inputs: ["9940"], expected: "A" },
        { label: "Betelgeuse (3500 K) -> M", inputs: ["3500"], expected: "M" },
        { label: "Blue giant (35000 K) -> O", inputs: ["35000"], expected: "O" }
      ],
      astConstraints: [],
      hints: [
        "Walk downward from 30000 to 3700 and put <code>M</code> in <code>else</code>."
      ],
      solution: {
        code: "temp_k = int(input())\n\nif temp_k >= 30000:\n    print(\"O\")\nelif temp_k >= 10000:\n    print(\"B\")\nelif temp_k >= 7500:\n    print(\"A\")\nelif temp_k >= 6000:\n    print(\"F\")\nelif temp_k >= 5200:\n    print(\"G\")\nelif temp_k >= 3700:\n    print(\"K\")\nelse:\n    print(\"M\")",
        explain: [
          "Descending thresholds match each star to the right spectral letter."
        ]
      }
    }
  },

  {
    id: "2.3",
    chapterId: "ch2",
    number: "2.3",
    title: "Combining Conditions (and, or, not)",
    pin: "<code>not</code> → <code>and</code> → <code>or</code> · chained: <code>0 &lt;= x &lt;= 100</code>",
    body: [
      {
        type: "p",
        html: "Often a single comparison is not enough — for example, checking whether a number falls inside a range, or whether a user is logged in <em>and</em> has permission. Python combines boolean checks using three words: <code>and</code> (both must be True), <code>or</code> (at least one must be True), and <code>not</code> (flips True/False)."
      },
      {
        type: "p",
        html: "Just like multiplication runs before addition in math, Python evaluates <code>not</code> first, then <code>and</code>, then <code>or</code>. Whenever you mix <code>and</code> with <code>or</code>, add parentheses so your intent is unmistakable."
      },
      { type: "break" },
      {
        type: "p",
        html: "For range checks, Python lets you chain comparisons just like in math: <code>0 &lt;= x &lt;= 100</code> is clean shorthand for <code>0 &lt;= x and x &lt;= 100</code>."
      },
      {
        type: "p",
        html: "Both <code>and</code> and <code>or</code> also use <strong>short-circuit evaluation</strong>: Python reads left to right and stops the moment the outcome is already guaranteed. Below, because <code>x != 0</code> is <code>False</code>, Python never even runs <code>10 / x</code> — preventing a crash:"
      },
      {
        type: "code",
        code: "x = 0\nprint(x != 0 and 10 / x > 1)\n\nage = 17\nprint(13 <= age <= 19)"
      }
    ],
    task: {
      title: "Leap Year Checker",
      prompt: "Check whether a calendar year is a leap year.",
      specs: [
        "Read an integer <code>year</code>.",
        "A leap year is divisible by <code>4</code> AND (not divisible by <code>100</code> OR divisible by <code>400</code>).",
        "Print <code>Leap year</code> or <code>Common year</code>."
      ],
      examples: [
        { input: "2024", output: "Leap year" },
        { input: "1900", output: "Common year" },
        { input: "2000", output: "Leap year" }
      ],
      usesInput: true,
      defaultSampleInputs: ["2024"],
      tests: [
        { label: "2024 -> Leap year", inputs: ["2024"], expected: "Leap year" },
        { label: "1900 -> Common year", inputs: ["1900"], expected: "Common year" },
        { label: "2000 -> Leap year", inputs: ["2000"], expected: "Leap year" },
        { label: "2026 -> Common year", inputs: ["2026"], expected: "Common year" }
      ],
      astConstraints: [],
      hints: [
        "Divisible by <code>n</code> means <code>year % n == 0</code>.",
        "Group the century check: <code>year % 4 == 0 and (year % 100 != 0 or year % 400 == 0)</code>."
      ],
      solution: {
        code: "year = int(input())\n\nif year % 4 == 0 and (year % 100 != 0 or year % 400 == 0):\n    print(\"Leap year\")\nelse:\n    print(\"Common year\")",
        explain: [
          "Parentheses ensure <code>and</code> applies to the entire <code>or</code> pair."
        ]
      }
    },
    variant: {
      title: "Valid Triangle Check",
      prompt: "Read three side lengths <code>a</code>, <code>b</code>, <code>c</code> (floats) and print <code>Valid</code> if all sides are positive and satisfy the triangle inequality, otherwise <code>Invalid</code>.",
      specs: [
        "Read three floats: <code>a</code>, <code>b</code>, <code>c</code>.",
        "Require all sides <code>&gt; 0</code> and <code>a + b &gt; c</code>, <code>a + c &gt; b</code>, <code>b + c &gt; a</code>."
      ],
      examples: [
        { input: "3\n4\n5", output: "Valid" },
        { input: "1\n2\n3", output: "Invalid" }
      ],
      usesInput: true,
      defaultSampleInputs: ["3", "4", "5"],
      tests: [
        { label: "3, 4, 5 -> Valid", inputs: ["3", "4", "5"], expected: "Valid" },
        { label: "1, 2, 3 -> Invalid", inputs: ["1", "2", "3"], expected: "Invalid" },
        { label: "-2, 4, 4 -> Invalid", inputs: ["-2", "4", "4"], expected: "Invalid" }
      ],
      astConstraints: [],
      hints: [
        "Store the combined <code>and</code> expression in a boolean variable <code>ok</code> for readability."
      ],
      solution: {
        code: "a = float(input())\nb = float(input())\nc = float(input())\n\nok = a > 0 and b > 0 and c > 0 and a + b > c and a + c > b and b + c > a\nif ok:\n    print(\"Valid\")\nelse:\n    print(\"Invalid\")",
        explain: [
          "Combining positivity and all three pair sums catches zero, negative, and flat triangles."
        ]
      }
    }
  },

  {
    id: "2.4",
    chapterId: "ch2",
    number: "2.4",
    title: "Cleaning Text & Truthiness",
    pin: "<code>input().strip().lower()</code> · <code>cmd in (\"a\", \"b\")</code>",
    body: [
      {
        type: "p",
        html: "<strong>Why do we clean text before comparing?</strong> To Python, <code>\"YES\"</code>, <code>\"yes \"</code>, and <code>\"yes\"</code> are three completely different strings. Real users add accidental spaces or capital letters all the time."
      },
      {
        type: "p",
        html: "Strings come with built-in actions called <strong>methods</strong>, written with a dot: <code>.strip()</code> trims outer spaces and <code>.lower()</code> returns a lowercase copy. Chaining <code>input().strip().lower()</code> cleans messy input in one step, and <code>in (\"yes\", \"y\")</code> checks if a value matches any item in a group:"
      },
      {
        type: "code",
        code: "raw = \"  YES  \"\ncmd = raw.strip().lower()\nprint(cmd, cmd in (\"yes\", \"y\"))"
      },
      { type: "break" },
      {
        type: "p",
        html: "<strong>What is truthiness?</strong> You do not always need <code>==</code> inside an <code>if</code>. Python treats empty or zero values — <code>False</code>, <code>0</code>, <code>0.0</code>, empty text <code>\"\"</code>, <code>None</code> (\"no value\", covered in Ch 3), and empty collections (<code>[]</code>, <code>{}</code>, covered in Ch 5–6) — as <code>False</code> (<strong>falsy</strong>), and every non-empty string (even <code>\"no\"</code> or <code>\"0\"</code>) as <code>True</code> (<strong>truthy</strong>). That is why <code>if not cmd:</code> tests cleanly for an empty string."
      },
      { type: "break" },
      {
        type: "p",
        html: "<strong>Watch out for a classic beginner trap:</strong> writing <code>if cmd == \"start\" or \"s\":</code> does <em>not</em> mean \"cmd is start or s\". Python groups it as <code>(cmd == \"start\") or \"s\"</code>, and because <code>\"s\"</code> is non-empty (truthy), the condition is <strong>always True</strong>! Always write <code>cmd in (\"start\", \"s\")</code> instead."
      },
      {
        type: "predict",
        question: "What does this buggy check print when cmd is \"quit\"?",
        code: "cmd = \"quit\"\nif cmd == \"start\" or \"s\":\n    print(\"Starting\")\nelse:\n    print(\"Other\")",
        options: ["Other", "Starting", "Error", "Nothing"],
        correctIndex: 1,
        explanation: "<code>cmd == \"start\"</code> is <code>False</code>, so Python evaluates the right side <code>\"s\"</code> — which is a non-empty (truthy) string — and enters the <code>if</code> branch anyway."
      }
    ],
    task: {
      title: "Simple Command Menu",
      prompt: "Clean a user command and respond to empty, start, quit, and unknown commands.",
      specs: [
        "Read and clean one line with <code>input().strip().lower()</code>.",
        "Print <code>Empty</code> for <code>\"\"</code>, <code>Starting</code> for <code>\"start\"</code>/<code>\"s\"</code>, <code>Stopping</code> for <code>\"quit\"</code>/<code>\"q\"</code>, or <code>Unknown</code> otherwise."
      ],
      examples: [
        { input: "  START ", output: "Starting" },
        { input: "   ", output: "Empty" }
      ],
      usesInput: true,
      defaultSampleInputs: ["  START "],
      tests: [
        { label: "'  START ' -> Starting", inputs: ["  START "], expected: "Starting" },
        { label: "'s' -> Starting", inputs: ["s"], expected: "Starting" },
        { label: "'Q' -> Stopping", inputs: ["Q"], expected: "Stopping" },
        { label: "'   ' -> Empty", inputs: ["   "], expected: "Empty" },
        { label: "'help' -> Unknown", inputs: ["help"], expected: "Unknown" }
      ],
      astConstraints: [],
      hints: [
        "Clean first: <code>cmd = input().strip().lower()</code>.",
        "Use <code>if not cmd:</code> and <code>cmd in (\"start\", \"s\")</code>."
      ],
      solution: {
        code: "cmd = input().strip().lower()\n\nif not cmd:\n    print(\"Empty\")\nelif cmd in (\"start\", \"s\"):\n    print(\"Starting\")\nelif cmd in (\"quit\", \"q\"):\n    print(\"Stopping\")\nelse:\n    print(\"Unknown\")",
        explain: [
          "<code>in (...)</code> avoids the truthiness trap of <code>or \"s\"</code>."
        ]
      }
    },
    variant: {
      title: "File Extension Check",
      prompt: "Read a filename, strip spaces and lowercase it, and print <code>Text file</code> if it ends with <code>.py</code> or <code>.txt</code>, otherwise <code>Other</code>.",
      specs: [
        "Read <code>name = input().strip().lower()</code>.",
        "Test <code>name.endswith((\".py\", \".txt\"))</code>."
      ],
      examples: [
        { input: "  NOTES.TXT ", output: "Text file" },
        { input: "photo.png", output: "Other" }
      ],
      usesInput: true,
      defaultSampleInputs: ["NOTES.TXT"],
      tests: [
        { label: "script.py -> Text file", inputs: ["script.py"], expected: "Text file" },
        { label: "NOTES.TXT -> Text file", inputs: ["  NOTES.TXT "], expected: "Text file" },
        { label: "photo.png -> Other", inputs: ["photo.png"], expected: "Other" }
      ],
      astConstraints: [],
      hints: [
        "<code>.endswith()</code> accepts a parenthesized group of suffixes: <code>(\".py\", \".txt\")</code>."
      ],
      solution: {
        code: "name = input().strip().lower()\nif name.endswith((\".py\", \".txt\")):\n    print(\"Text file\")\nelse:\n    print(\"Other\")",
        explain: [
          "Normalizing case first ensures <code>.TXT</code> and <code>.txt</code> match the same check."
        ]
      }
    }
  },

  {
    id: "2.5",
    chapterId: "ch2",
    number: "2.5",
    title: "Fix the Bug: Store Discount",
    body: [
      {
        type: "p",
        html: "The editor already contains a short discount calculator with <strong>two classic conditional bugs</strong> from this chapter."
      },
      {
        type: "p",
        html: "Click <strong>Step</strong> with the default input <code>120 | member</code> to watch which branch Python actually takes, then fix both bugs."
      }
    ],
    task: {
      title: "Fix the Discount Calculator",
      prompt: "Fix the starter script so the store's discount tiers and member bonus calculate accurately.",
      specs: [
        "Read <code>amount</code> (float) and <code>tier</code> (cleaned with <code>.strip().lower()</code>).",
        "Base discount: <code>20%</code> for <code>amount &gt;= 100</code>, <code>10%</code> for <code>amount &gt;= 50</code>, else <code>0%</code>.",
        "Add <code>5%</code> to the discount rate if <code>tier</code> is <code>\"member\"</code> or <code>\"vip\"</code>.",
        "Print <code>f\"${amount * (1 - discount / 100):.2f}\"</code>."
      ],
      starterCode: "amount = float(input())\ntier = input().strip().lower()\n\nif amount >= 50:\n    discount = 10\nelif amount >= 100:\n    discount = 20\nelse:\n    discount = 0\n\nif tier == \"member\" or \"vip\":\n    discount += 5\n\nfinal = amount * (1 - discount / 100)\nprint(f\"${final:.2f}\")\n",
      examples: [
        { input: "120\nmember", output: "$90.00" },
        { input: "40\nguest", output: "$40.00" }
      ],
      usesInput: true,
      defaultSampleInputs: ["120", "member"],
      tests: [
        { label: "$120 member -> 25% off ($90.00)", inputs: ["120", "member"], expected: "$90.00" },
        { label: "$120 guest -> 20% off ($96.00)", inputs: ["120", "guest"], expected: "$96.00" },
        { label: "$60 vip -> 15% off ($51.00)", inputs: ["60", "VIP"], expected: "$51.00" },
        { label: "$40 guest -> 0% off ($40.00)", inputs: ["40", "guest"], expected: "$40.00" }
      ],
      astConstraints: [],
      hints: [
        "Bug 1: <code>amount &gt;= 50</code> is checked before <code>amount &gt;= 100</code>, catching 120 too early.",
        "Bug 2: <code>tier == \"member\" or \"vip\"</code> is always True because <code>\"vip\"</code> is truthy."
      ],
      solution: {
        code: "amount = float(input())\ntier = input().strip().lower()\n\nif amount >= 100:\n    discount = 20\nelif amount >= 50:\n    discount = 10\nelse:\n    discount = 0\n\nif tier in (\"member\", \"vip\"):\n    discount += 5\n\nfinal = amount * (1 - discount / 100)\nprint(f\"${final:.2f}\")",
        explain: [
          "Testing <code>&gt;= 100</code> first gives large orders 20%, and <code>tier in (\"member\", \"vip\")</code> excludes guests."
        ]
      }
    },
    variant: null
  },

  {
    id: "2.6",
    chapterId: "ch2",
    number: "2.6",
    title: "Rock, Paper, Scissors",
    isMiniProgram: true,
    pin: "<code>import random</code> · <code>random.choice([\"rock\", \"paper\", \"scissors\"])</code>",
    body: [
      {
        type: "p",
        html: "You do not have to build everything from scratch. Python ships with built-in <strong>modules</strong> of ready-made tools. Writing <code>import random</code> loads the <code>random</code> module so <code>random.choice([...])</code> picks one random item from a <strong>list</strong> in square brackets (explored fully in Chapter 5):"
      },
      {
        type: "code",
        code: "import random\nmove = random.choice([\"rock\", \"paper\", \"scissors\"])\nprint(\"Computer picked:\", move)"
      },
      { type: "break" },
      {
        type: "p",
        html: "Click <strong>Run</strong> above a few times to watch the move change. Now combine input cleaning, <code>if/elif/else</code>, and <code>random.choice</code> to build a full round of <strong>Rock, Paper, Scissors</strong>."
      }
    ],
    task: {
      title: "Rock, Paper, Scissors",
      prompt: "Read the player's move, pick a computer move with <code>random.choice</code>, and decide the winner.",
      specs: [
        "Import <code>random</code> and read <code>player = input().strip().lower()</code>.",
        "If <code>player</code> is not in <code>(\"rock\", \"paper\", \"scissors\")</code>, print <code>Invalid move</code> and stop.",
        "Otherwise pick <code>cpu = random.choice([\"rock\", \"paper\", \"scissors\"])</code> and print <code>Computer: &lt;cpu&gt;</code>.",
        "On line 2, print <code>Tie</code>, <code>You win</code>, or <code>You lose</code> (rock beats scissors, scissors beats paper, paper beats rock)."
      ],
      examples: [
        { input: "Rock", output: "Computer: scissors\nYou win" },
        { input: "paper", output: "Computer: paper\nTie" },
        { input: "laser", output: "Invalid move" }
      ],
      usesInput: true,
      defaultSampleInputs: ["rock"],
      tests: [
        { label: "rock vs scissors -> You win", inputs: ["Rock"], mockChoice: ["scissors"], expected: "Computer: scissors\nYou win" },
        { label: "paper vs paper -> Tie", inputs: ["  paper "], mockChoice: ["paper"], expected: "Computer: paper\nTie" },
        { label: "scissors vs rock -> You lose", inputs: ["scissors"], mockChoice: ["rock"], expected: "Computer: rock\nYou lose" },
        { label: "paper vs rock -> You win", inputs: ["paper"], mockChoice: ["rock"], expected: "Computer: rock\nYou win" },
        { label: "Invalid move rejected", inputs: ["laser"], mockChoice: ["rock"], expected: "Invalid move" }
      ],
      astConstraints: [
        { kind: "require_call", name: "choice", message: "Use random.choice(...) to pick the computer's move." }
      ],
      hints: [
        "Validate <code>player</code> first with <code>if player not in (\"rock\", \"paper\", \"scissors\"):</code>.",
        "Group the three winning pairs in one condition: <code>(player == \"rock\" and cpu == \"scissors\") or (player == \"scissors\" and cpu == \"paper\") or (player == \"paper\" and cpu == \"rock\")</code>.",
        "<pre>import random\nplayer = input().strip().lower()\nif player not in (\"rock\", \"paper\", \"scissors\"):\n    print(\"Invalid move\")\nelse:\n    cpu = random.choice([\"rock\", \"paper\", \"scissors\"])\n    print(f\"Computer: {cpu}\")</pre>"
      ],
      solution: {
        code: "import random\n\nplayer = input().strip().lower()\nif player not in (\"rock\", \"paper\", \"scissors\"):\n    print(\"Invalid move\")\nelse:\n    cpu = random.choice([\"rock\", \"paper\", \"scissors\"])\n    print(f\"Computer: {cpu}\")\n    if player == cpu:\n        print(\"Tie\")\n    elif (\n        (player == \"rock\" and cpu == \"scissors\")\n        or (player == \"scissors\" and cpu == \"paper\")\n        or (player == \"paper\" and cpu == \"rock\")\n    ):\n        print(\"You win\")\n    else:\n        print(\"You lose\")",
        explain: [
          "Validating invalid input before calling <code>random.choice</code> keeps error handling clean.",
          "Listing the three winning cases with <code>or</code> leaves every remaining non-tie pair as a loss in <code>else</code>."
        ]
      }
    },
    variant: null
  },

  /* ------------------------------------------------------------------ 2.7 Chapter review */
  {
    id: "2.7",
    chapterId: "ch2",
    number: "2.7",
    title: "Chapter 2 Review",
    body: [],
    task: {
      title: "Leap Year",
      prompt: "Read a year and say whether it is a leap year in the Gregorian calendar.",
      specs: [
        "Read one whole number with <code>input()</code>.",
        "A year is a leap year if it is divisible by 4, except years divisible by 100, which are leap years only if they are also divisible by 400.",
        "Print exactly <code>Leap year</code> or <code>Not a leap year</code>."
      ],
      starterCode: "",
      usesInput: true,
      defaultSampleInputs: [
        "2024"
      ],
      examples: [
        {
          input: "2024",
          output: "Leap year"
        },
        {
          input: "1900",
          output: "Not a leap year"
        }
      ],
      tests: [
        {
          label: "2024",
          inputs: [
            "2024"
          ],
          expected: "Leap year"
        },
        {
          label: "2023",
          inputs: [
            "2023"
          ],
          expected: "Not a leap year"
        },
        {
          label: "1900 (divisible by 100)",
          inputs: [
            "1900"
          ],
          expected: "Not a leap year"
        },
        {
          label: "2000 (divisible by 400)",
          inputs: [
            "2000"
          ],
          expected: "Leap year"
        }
      ],
      astConstraints: [],
      hints: [
        "Divisible by 4 means <code>year % 4 == 0</code>.",
        "Write the rule as one condition: divisible by 4 <code>and</code> (not divisible by 100 <code>or</code> divisible by 400). The parentheses matter."
      ],
      solution: {
        code: "year = int(input())\nif year % 4 == 0 and (year % 100 != 0 or year % 400 == 0):\n    print(\"Leap year\")\nelse:\n    print(\"Not a leap year\")",
        explain: [
          "Without the parentheses, <code>and</code> would be evaluated before <code>or</code>, which changes the rule."
        ]
      }
    },
    variant: {
      title: "Triangle Classifier",
      prompt: "Read three side lengths and classify the triangle they make.",
      specs: [
        "Read three numbers, one per <code>input()</code> call, as <code>float</code>s.",
        "If any side is 0 or negative, or the two shorter sides together are not longer than the longest side, print <code>Not a triangle</code>.",
        "Otherwise print <code>Equilateral</code> (all three equal), <code>Isosceles</code> (exactly two equal) or <code>Scalene</code> (all different)."
      ],
      starterCode: "",
      usesInput: true,
      defaultSampleInputs: [
        "3",
        "4",
        "5"
      ],
      examples: [
        {
          input: "3\n4\n5",
          output: "Scalene"
        },
        {
          input: "1\n2\n3",
          output: "Not a triangle"
        }
      ],
      tests: [
        {
          label: "3, 3, 3",
          inputs: [
            "3",
            "3",
            "3"
          ],
          expected: "Equilateral"
        },
        {
          label: "3, 3, 5",
          inputs: [
            "3",
            "3",
            "5"
          ],
          expected: "Isosceles"
        },
        {
          label: "5, 3, 3 (equal sides last)",
          inputs: [
            "5",
            "3",
            "3"
          ],
          expected: "Isosceles"
        },
        {
          label: "3, 4, 5",
          inputs: [
            "3",
            "4",
            "5"
          ],
          expected: "Scalene"
        },
        {
          label: "1, 2, 3 (flat)",
          inputs: [
            "1",
            "2",
            "3"
          ],
          expected: "Not a triangle"
        },
        {
          label: "0, 1, 1",
          inputs: [
            "0",
            "1",
            "1"
          ],
          expected: "Not a triangle"
        },
        {
          label: "10, 2, 3",
          inputs: [
            "10",
            "2",
            "3"
          ],
          expected: "Not a triangle"
        }
      ],
      astConstraints: [],
      hints: [
        "Handle the invalid case first, so the later branches only run for real triangles.",
        "You do not need to know which side is longest: a triangle is valid only if <code>a + b &gt; c</code>, <code>a + c &gt; b</code> and <code>b + c &gt; a</code> are all true.",
        "For the type, test the most specific case first: all three equal, then any two equal."
      ],
      solution: {
        code: "a = float(input())\nb = float(input())\nc = float(input())\nif a <= 0 or b <= 0 or c <= 0 or a + b <= c or a + c <= b or b + c <= a:\n    print(\"Not a triangle\")\nelif a == b == c:\n    print(\"Equilateral\")\nelif a == b or b == c or a == c:\n    print(\"Isosceles\")\nelse:\n    print(\"Scalene\")",
        explain: [
          "The order of the <code>elif</code> branches matters: an equilateral triangle would also pass the isosceles test."
        ]
      }
    }
  }
];
