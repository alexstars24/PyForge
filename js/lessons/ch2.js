/* Chapter 2: Conditionals (Lessons 2.1–2.5 + 2.6 Mini-Program) */

export const CH2_LESSONS = [
  {
    id: "2.1",
    chapterId: "ch2",
    number: "2.1",
    title: "Comparisons & if / else",
    body: [
      {
        type: "p",
        html: "A battery warning appears below 20%. Should you see it at exactly 20%? First ask Python the question without displaying a warning."
      },
      {type: "code", code: "battery = 20\nprint(battery < 20)\nprint(battery == 20)"},
      {
        type: "p",
        html: "<code>=</code> assigns a value. <code>==</code> compares two values. Each comparison gives a Boolean value, <code>True</code> or <code>False</code>. In <strong>Try</strong>, change 20 to 19 on the first line only."
      },
      {
        type: "p",
        html: "At 20, the first comparison asks “strictly below 20?” and gives <code>False</code>. The second asks “equal to 20?” and gives <code>True</code>. After the edit only the stored value changes; both comparisons still use 20 as their boundary."
      },
      {type: "break"},
      {
        type: "p",
        html: "A boundary is the value where a rule can change. In “at least 20%”, the word “at” includes 20 itself."
      },
      {
        type: "table",
        headers: ["One test", "Another test", "Read them as"],
        rows: [
          ["x == 20", "x != 20", "equal / not equal"],
          ["x < 20", "x <= 20", "below / at most"],
          ["x > 20", "x >= 20", "above / at least"]
        ]
      },
      {type: "break"},
      {
        type: "p",
        html: "For each comparison, decide whether equality counts. Read the two results from left to right."
      },
      {
        type: "predict",
        question: "What does the program print at zero?",
        code: "temp = 0\nprint(temp > 0, temp >= 0)",
        options: ["True True", "False False", "False True", "True False"],
        correctIndex: 2,
        explanation: "Zero is not above zero, but it is equal to zero. Only the second test accepts equality."
      },
      {type: "break"},
      {
        type: "p",
        html: "An <code>if</code> uses the result to choose what runs. A colon starts a block of instructions. Indent the lines inside it by four spaces."
      },
      {
        type: "p",
        html: "The optional <code>else</code> runs when the condition is false. Run this with 19, then 20. Which line appears both times?"
      },
      {
        type: "syntax",
        title: "if / else structure",
        code: "if condition:\n    action_if_true\nelse:\n    action_if_false\nafter_block",
        items: [
          ["condition", "Any expression that evaluates to True or False (e.g. battery < 20)."],
          [":", "Required at the end of both the if line and the else line."],
          ["4 spaces", "Indentation marks which lines belong inside each branch."]
        ]
      },
      {
        type: "code",
        code: "battery = int(input(\"Battery (%): \"))\nif battery < 20:\n    print(\"Low battery\")\nelse:\n    print(\"Battery OK\")\nprint(\"Check complete\")",
        inputs: ["20"]
      },
      {
        type: "p",
        html: "The last statement starts directly under <code>if</code>. It belongs to neither branch, so both paths reach it."
      },
      {
        type: "table",
        headers: ["Input", "Test", "Indented line that runs", "After the block"],
        rows: [
          ["19", "19 < 20 → True", "Low battery", "Check complete"],
          ["20", "20 < 20 → False", "Battery OK", "Check complete"]
        ]
      }
    ],
    task: {
      title: "Speed Limit Checker",
      prompt: "Is the driver over the speed limit? If so, by how much?",
      specs: [
        "Two input lines: speed and limit, both integers in km/h.",
        "Print <code>OK</code> at or below the limit. Otherwise print <code>Over by &lt;difference&gt; km/h</code>."
      ],
      examples: [
        { input: "60\n60", output: "OK" },
        { input: "74\n60", output: "Over by 14 km/h" }
      ],
      usesInput: true,
      defaultSampleInputs: ["74", "60"],
      tests: [
        {label: "Below limit (55 in 60)", inputs: ["55", "60"], expected: "OK"},
        {label: "At exact limit (60 in 60)", inputs: ["60", "60"], expected: "OK"},
        {label: "Over limit (74 in 60)", inputs: ["74", "60"], expected: "Over by 14 km/h"},
        {label: "Different digit counts", inputs: ["100", "90"], expected: "Over by 10 km/h"}
      ],
      astConstraints: [],
      syntax: "age = int(input())\nif age < 12:\n    print(\"Child\")\nelse:\n    print(\"Standard\")",
      syntaxNote: "The colon starts a block. Indentation marks the lines that belong to it.",
      syntaxInputs: ["14"],
      syntaxOutput: "Standard",
      reflection: [
        "Does exactly the speed limit count as speeding?",
        "No. Equality is the one case where <code>&gt;</code> and <code>&gt;=</code> disagree."
      ],
      hints: ["Try a speed exactly equal to the limit."],
      solution: {
        code: "speed = int(input())\nlimit = int(input())\n\nif speed <= limit:\n    print(\"OK\")\nelse:\n    print(f\"Over by {speed - limit} km/h\")",
        explain: [
          "At a limit of 60, both 59 and 60 satisfy <code>speed &lt;= limit</code>.",
          "The other branch can only see a higher speed, so at 74 the excess is <code>74 - 60 = 14</code>."
        ]
      }
    },
    variant: {
      title: "Freezing Point Alert",
      prompt: "Classify a water temperature relative to its freezing point.",
      specs: [
        "Read one Celsius temperature. It may have a decimal part.",
        "Print <code>Freezing</code> at or below zero and <code>Above freezing</code> above zero."
      ],
      examples: [
        { input: "0", output: "Freezing" },
        { input: "4.2", output: "Above freezing" }
      ],
      usesInput: true,
      defaultSampleInputs: ["-1.5"],
      tests: [
        {label: "-1.5 C -> Freezing", inputs: ["-1.5"], expected: "Freezing"},
        {label: "0 C -> Freezing", inputs: ["0"], expected: "Freezing"},
        {label: "4.2 C -> Above freezing", inputs: ["4.2"], expected: "Above freezing"},
        {label: "Just above zero", inputs: ["0.1"], expected: "Above freezing"}
      ],
      astConstraints: [],
      syntax: "temp = float(input())\nif temp <= 10.0:\n    print(\"Cold\")\nelse:\n    print(\"Warm\")",
      syntaxNote: "Use <code>float(input())</code> for decimal numbers. The colon starts each indented branch.",
      syntaxInputs: ["10.5"],
      syntaxOutput: "Warm",
      hints: [
        "Which label includes zero?"
      ],
      solution: {
        code: "temp_c = float(input())\nif temp_c <= 0:\n    print(\"Freezing\")\nelse:\n    print(\"Above freezing\")",
        explain: [
          "At exactly zero, <code>temp_c &lt;= 0</code> is true. A strict comparison would miss this case.",
          "A positive decimal such as 0.1 reaches the second branch because the input keeps its fractional part."
        ]
      }
    }
  },

  {
    id: "2.2",
    chapterId: "ch2",
    number: "2.2",
    title: "Multi-Way Decisions with elif",
    body: [
      {
        type: "p",
        html: "A student should receive one grade. Run the code for a score of 95. Why does it print two letters?"
      },
      {type: "code", code: "score = 95\nif score >= 90:\n    print(\"A\")\nif score >= 80:\n    print(\"B\")"},
      {
        type: "p",
        html: "Each <code>if</code> starts a new decision. Python checks the second condition even when the first one succeeds."
      },
      {type: "break"},
      {
        type: "p",
        html: "Use <code>elif</code> (short for “else if”) when only one outcome should apply. Python checks it only if the earlier test failed."
      },
      {
        type: "syntax",
        title: "if / elif / else chain",
        code: "if condition_1:\n    branch_1\nelif condition_2:\n    branch_2\nelse:\n    fallback_branch",
        items: [
          ["elif", "Short for 'else if'. Add as many elif branches as needed."],
          ["Top to bottom", "Python runs only the first matching branch and skips the rest."]
        ]
      },
      {
        type: "code",
        code: "score = int(input(\"Score: \"))\nif score >= 90:\n    print(\"A\")\nelif score >= 80:\n    print(\"B\")\nelse:\n    print(\"Below B\")",
        inputs: ["84"]
      },
      {
        type: "p",
        html: "Try 95, then 84. When Python reaches <code>elif</code>, you already know the score is below 90. That is why the B test needs only a lower bound."
      },
      {
        type: "table",
        headers: ["Score", "At least 90?", "At least 80?", "Printed"],
        rows: [["95", "True", "skipped", "A"], ["84", "False", "True", "B"], ["79", "False", "False", "Below B"]]
      },
      {type: "break"},
      {type: "p", html: "Trace the following chain from the top. Stop as soon as you find a match."},
      {
        type: "predict",
        question: "Which message will a score of 95 produce?",
        code: "score = 95\nif score >= 60:\n    print(\"Pass\")\nelif score >= 90:\n    print(\"Honors\")",
        options: ["Honors", "Pass", "Pass Honors", "Error"],
        correctIndex: 1,
        explanation: "The first test already accepts 95. Only scores below 60 reach <code>elif</code>, so nobody can get <code>Honors</code>. Which comparison should come first?"
      },
      {type: "break"},
      {
        type: "p",
        html: "Can two messages apply to the same person? Two separate <code>if</code> statements ask independent questions. An <code>if</code> / <code>elif</code> chain stops at the first true condition."
      },
      {
        type: "code",
        code: "age = 20\nif age >= 16:\n    print(\"Can enter\")\nif age >= 18:\n    print(\"Can vote\")"
      },
      {
        type: "p",
        html: "Replace the second <code>if</code> with <code>elif</code>. The second message disappears because the first test already succeeded. Would reversing the tests make both messages appear?"
      }
    ],
    task: {
      title: "Letter Grade Checker",
      prompt: "An integer score arrives on one line. Print its letter grade, or flag an invalid score.",
      specs: [
        "Scores below 0 or above 100: <code>Invalid</code>.",
        "90–100: <code>A</code> · 80–89: <code>B</code> · 70–79: <code>C</code>.",
        "60–69: <code>D</code> · 0–59: <code>F</code>. Both endpoints of each range count."
      ],
      examples: [
        { input: "90", output: "A" },
        { input: "75", output: "C" },
        { input: "105", output: "Invalid" }
      ],
      usesInput: true,
      defaultSampleInputs: ["84"],
      tests: [
        {label: "A cutoff", inputs: ["90"], expected: "A"},
        {label: "Inside B", inputs: ["84"], expected: "B"},
        {label: "C cutoff", inputs: ["70"], expected: "C"},
        {label: "Inside D", inputs: ["61"], expected: "D"},
        {label: "Below passing", inputs: ["42"], expected: "F"},
        {label: "Below scale", inputs: ["-5"], expected: "Invalid"},
        {label: "Above scale", inputs: ["105"], expected: "Invalid"},
        {label: "Score: 0", inputs: ["0"], expected: "F"},
        {label: "Score: 59", inputs: ["59"], expected: "F"},
        {label: "Score: 60", inputs: ["60"], expected: "D"},
        {label: "Score: 80", inputs: ["80"], expected: "B"},
        {label: "Score: 89", inputs: ["89"], expected: "B"},
        {label: "Score: 100", inputs: ["100"], expected: "A"}
      ],
      astConstraints: [],
      syntax: "n = int(input())\nif n < 0:\n    print(\"negative\")\nelif n == 0:\n    print(\"zero\")\nelse:\n    print(\"positive\")",
      syntaxNote: "Only the first matching branch runs. <code>==</code> compares values.",
      syntaxInputs: ["0"],
      syntaxOutput: "zero",
      reflection: [
        "Can reversing two overlapping grade checks change the answer?",
        "Yes. An <code>elif</code> chain stops at the first match, even when a later condition would also be true."
      ],
      hints: ["Compare <code>89</code>, <code>90</code> and <code>101</code>. Should they all receive a letter?"],
      solution: {
        code: "score = int(input())\n\nif score < 0:\n    print(\"Invalid\")\nelif score > 100:\n    print(\"Invalid\")\nelif score >= 90:\n    print(\"A\")\nelif score >= 80:\n    print(\"B\")\nelif score >= 70:\n    print(\"C\")\nelif score >= 60:\n    print(\"D\")\nelse:\n    print(\"F\")",
        explain: [
          "Reject 101 before considering grades. Otherwise it would satisfy the A threshold.",
          "For 85, the 90 test fails and the 80 test succeeds. The chain stops there, so lower thresholds cannot overwrite B."
        ]
      }
    },
    variant: {
      title: "Star Spectral Class",
      prompt: "Use this simplified temperature scale to assign a star one spectral class.",
      specs: [
        "Read one positive integer temperature in kelvin. Print one capital letter.",
        "30,000 and above: <code>O</code> · 10,000–29,999: <code>B</code> · 7,500–9,999: <code>A</code>.",
        "6,000–7,499: <code>F</code> · 5,200–5,999: <code>G</code> · 3,700–5,199: <code>K</code> · below 3,700: <code>M</code>."
      ],
      examples: [
        { input: "5778", output: "G" },
        { input: "9940", output: "A" }
      ],
      usesInput: true,
      defaultSampleInputs: ["5778"],
      tests: [
        {label: "5,778 K", inputs: ["5778"], expected: "G"},
        {label: "9,940 K", inputs: ["9940"], expected: "A"},
        {label: "3,500 K", inputs: ["3500"], expected: "M"},
        {label: "35,000 K", inputs: ["35000"], expected: "O"},
        {label: "30000 K", inputs: ["30000"], expected: "O"},
        {label: "10000 K", inputs: ["10000"], expected: "B"},
        {label: "7500 K", inputs: ["7500"], expected: "A"},
        {label: "6000 K", inputs: ["6000"], expected: "F"},
        {label: "5200 K", inputs: ["5200"], expected: "G"},
        {label: "3700 K", inputs: ["3700"], expected: "K"}
      ],
      astConstraints: [],
      syntax: "n = int(input())\nif n < 0:\n    print(\"negative\")\nelif n == 0:\n    print(\"zero\")\nelse:\n    print(\"positive\")",
      syntaxNote: "Only the first matching branch runs. <code>==</code> compares values.",
      syntaxInputs: ["0"],
      syntaxOutput: "zero",
      hints: [
        "Try one degree below a boundary and exactly on it."
      ],
      solution: {
        code: "temp_k = int(input())\n\nif temp_k >= 30000:\n    print(\"O\")\nelif temp_k >= 10000:\n    print(\"B\")\nelif temp_k >= 7500:\n    print(\"A\")\nelif temp_k >= 6000:\n    print(\"F\")\nelif temp_k >= 5200:\n    print(\"G\")\nelif temp_k >= 3700:\n    print(\"K\")\nelse:\n    print(\"M\")",
        explain: [
          "At 6000 K, the first three thresholds fail. The fourth includes equality and gives F.",
          "At 5999 K that branch fails too, so the next threshold gives G."
        ]
      }
    }
  },

  {
    id: "2.3",
    chapterId: "ch2",
    number: "2.3",
    title: "Combining Conditions (and, or, not)",
    body: [
      {
        type: "p",
        html: "An observatory accepts visits from 18:00 through 21:00. A visit must satisfy <em>both</em> time limits. <code>and</code> requires both tests to pass."
      },
      {type: "code", code: "hour = 19\nprint(hour >= 18 and hour <= 21)\nprint(18 <= hour <= 21)"},
      {
        type: "p",
        html: "The second line of output uses a chained comparison. Both forms include 18 and 21. Try 22."
      },
      {
        type: "p",
        html: "At 22, <code>22 &gt;= 18</code> is true but <code>22 &lt;= 21</code> is false. With <code>and</code>, one failed comparison rules out the visit. The chained version asks exactly the same two questions."
      },
      {type: "break"},
      {
        type: "p",
        html: "A visitor needs a ticket <em>or</em> a pass. <code>or</code> accepts either one, including both. <code>not</code> reverses a truth value."
      },
      {
        type: "syntax",
        title: "Combining conditions with and, or, not",
        code: "a and b\na or b\nnot a\nlow <= x <= high",
        items: [
          ["Precedence", "Python evaluates not first, then and, then or. Use () when mixing and/or."],
          ["Short-circuit", "Stops evaluating the right side as soon as the left side decides the answer."]
        ]
      },
      {
        type: "code",
        code: "ticket = False\nmember_pass = True\nallowed = ticket or member_pass\nprint(allowed)\nprint(not allowed)"
      },
      {
        type: "p",
        html: "The right side of <code>allowed = ticket or member_pass</code> is <code>False or True</code>. One valid pass is enough, so <code>allowed</code> gets <code>True</code>. The last line prints the opposite, <code>False</code>. It does not change <code>allowed</code>."
      },
      {type: "break"},
      {
        type: "p",
        html: "Without parentheses, Python groups <code>open_now and ticket</code> first. It then combines that answer with <code>member_pass</code> using <code>or</code>. In the second line, parentheses group the two kinds of admission instead. Decide whether a pass alone can admit someone when the building is closed."
      },
      {
        type: "predict",
        question: "Which line follows the opening-hours rule? Predict both results.",
        code: "open_now = False\nticket = False\nmember_pass = True\na = open_now and ticket or member_pass\nb = open_now and (ticket or member_pass)\nprint(a, b)",
        options: ["False False", "True False", "False True", "True True"],
        correctIndex: 1,
        explanation: "In <code>a</code>, a pass alone is enough. In <code>b</code>, the group in parentheses is one requirement and <code>open_now</code> is another. Both must hold."
      },
      {type: "break"},
      {
        type: "p",
        html: "What if the second test would cause an error? Python evaluates the left side first. For <code>and</code>, a false left side already settles the result."
      },
      {type: "code", code: "count = 0\nprint(count != 0 and 10 / count > 1)"},
      {
        type: "p",
        html: "The division never runs. This is called <strong>short-circuiting</strong>. With <code>or</code>, Python skips the right side when the left side is true."
      },
      {
        type: "p",
        html: "Think back to the timer. A remainder of zero meant that every second fit into whole minutes. The same idea works for years: <code>year % 4 == 0</code> asks whether the year divides into groups of four with nothing left. Does that test alone settle every case?"
      }
    ],
    task: {
      title: "Leap Year Checker",
      prompt: "Decide whether February has an extra day in the given year.",
      specs: [
        "Read one positive integer year.",
        "Years divisible by 4 are leap years, except that a year ending in 00 must also be divisible by 400.",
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
      syntax: "n = 12\nprint(n % 3 == 0 and n % 5 != 0)",
      syntaxNote: "<code>and</code> needs both conditions to be true. <code>!=</code> means “not equal”.",
      syntaxOutput: "True",
      reflection: [
        "Why do 1900 and 2000 give different answers?",
        "Both are divisible by 100. Only 2000 also passes the 400-year exception."
      ],
      hints: ["What distinguishes 1900 from 2000?"],
      solution: {
        code: "year = int(input())\n\nif year % 4 == 0 and (year % 100 != 0 or year % 400 == 0):\n    print(\"Leap year\")\nelse:\n    print(\"Common year\")",
        explain: [
          "1900 passes the test for divisibility by 4 but fails both alternatives in parentheses: it is a century and is not divisible by 400.",
          "2000 is also a century. Its remainder modulo 400 is zero, so it qualifies."
        ]
      }
    },
    variant: {
      title: "Valid Triangle Check",
      prompt: "Could three lengths form a triangle with nonzero area?",
      specs: [
        "Read three side lengths, one per line. Decimals are allowed.",
        "Each side must be positive and shorter than the sum of the other two. Print <code>Valid</code> or <code>Invalid</code>."
      ],
      examples: [
        { input: "3\n4\n5", output: "Valid" },
        { input: "1\n2\n3", output: "Invalid" }
      ],
      usesInput: true,
      defaultSampleInputs: ["3", "4", "5"],
      tests: [
        {label: "3, 4, 5 -> Valid", inputs: ["3", "4", "5"], expected: "Valid"},
        {label: "1, 2, 3 -> Invalid", inputs: ["1", "2", "3"], expected: "Invalid"},
        {label: "-2, 4, 4 -> Invalid", inputs: ["-2", "4", "4"], expected: "Invalid"},
        {label: "Longest side first", inputs: ["8", "2", "3"], expected: "Invalid"},
        {label: "Longest side second", inputs: ["2", "8", "3"], expected: "Invalid"}
      ],
      astConstraints: [],
      syntax: "a = 7\nb = 5\nprint(a > 0 and b > 0)",
      syntaxNote: "The result is <code>True</code> only when both comparisons hold.",
      syntaxOutput: "True",
      hints: [
        "Would your answer change if the longest side came first?"
      ],
      solution: {
        code: "a = float(input())\nb = float(input())\nc = float(input())\n\nok = a > 0 and b > 0 and c > 0 and a + b > c and a + c > b and b + c > a\nif ok:\n    print(\"Valid\")\nelse:\n    print(\"Invalid\")",
        explain: [
          "With sides 2, 3, 5 the two shorter sides fit exactly along the longest side. They cannot enclose a triangle.",
          "Any input position may hold the longest side, so the solution checks each pair with strict <code>&gt;</code>."
        ]
      }
    }
  },

  {
    id: "2.4",
    chapterId: "ch2",
    number: "2.4",
    title: "Cleaning Text & Truthiness",
    body: [
      {
        type: "p",
        html: "Should <code>\" YES \"</code> and <code>\"yes\"</code> lead to different decisions? Python sees different characters, even if the person means the same thing. Try typing <code> YES </code> with spaces. A method is a function called on a value using a dot. <code>strip()</code> trims the ends; <code>lower()</code> converts letters to lowercase."
      },
      {
        type: "code",
        code: "raw = input(\"Reply: \")\ntrimmed = raw.strip()\nreply = trimmed.lower()\nprint(f\"[{raw}] → [{trimmed}] → [{reply}]\")",
        inputs: ["  YES  "]
      },
      {
        type: "p",
        html: "The brackets make spaces visible. Each method returns text you can use in the next step. <code>raw.strip().lower()</code> does the same two steps from left to right."
      },
      {
        type: "p",
        html: "Read <code>raw.strip()</code> as “ask the text in raw for a trimmed copy.” The empty parentheses mean no extra information is needed. <code>trimmed.lower()</code> works on that copy. The original <code>raw</code> still contains the spaces."
      },
      {type: "break"},
      {
        type: "p",
        html: "An <code>if</code> can test a string directly. An empty string counts as false. Any nonempty string counts as true, even <code>\"0\"</code> or <code>\"no\"</code>. This is called <strong>truthiness</strong>."
      },
      {
        type: "syntax",
        title: "Cleaning text and checking membership",
        code: "reply = input().strip().lower()\nif not reply:\n    ...\nelif reply in (\"yes\", \"y\"):\n    ...",
        items: [
          [".strip() / .lower()", "String methods return a cleaned copy; chain them left to right."],
          ["if not reply:", "Empty string \"\" is falsy; any non-empty string is truthy."],
          ["x in (\"a\", \"b\")", "Tests whether x equals one of the exact options inside ()."]
        ]
      },
      {
        type: "code",
        code: "reply = input(\"Reply: \").strip().lower()\nif not reply:\n    print(\"Blank\")\nelif reply in (\"yes\", \"y\"):\n    print(\"Accepted\")\nelse:\n    print(\"Other\")",
        inputs: ["y"]
      },
      {
        type: "p",
        html: "<code>in</code> tests whether the value matches one of the choices. Try a blank line, <code>Y</code>, then <code>no</code>."
      },
      {
        type: "p",
        html: "For spaces alone, <code>strip()</code> leaves <code>\"\"</code>. That counts as false, so <code>not reply</code> is true. For <code>Y</code>, the cleaned text is <code>\"y\"</code>. This time the first test fails and the second finds an exact match."
      },
      {type: "break"},
      {
        type: "p",
        html: "Read the two sides of <code>or</code> separately. Which side actually compares a value with <code>cmd</code>?"
      },
      {
        type: "predict",
        question: "Which message appears when cmd is \"quit\"?",
        code: "cmd = \"quit\"\nif cmd == \"start\" or \"s\":\n    print(\"Starting\")\nelse:\n    print(\"Other\")",
        options: ["Other", "Starting", "Error"],
        correctIndex: 1,
        explanation: "The right side is just <code>\"s\"</code>, a nonempty string. To test two exact spellings, use <code>cmd in (\"start\", \"s\")</code>."
      },
      {type: "break"},
      {
        type: "p",
        html: "What follows <code>in</code> matters. With a string, Python looks for a piece of text anywhere inside it. With a group of choices, Python checks for a complete match with one of them."
      },
      {
        type: "predict",
        question: "What does this print?",
        code: "part = \"es\"\nprint(part in \"yes\")\nprint(part in (\"yes\", \"no\"))",
        options: ["True\nFalse", "True\nTrue", "False\nFalse"],
        correctIndex: 0,
        explanation: "The letters <code>es</code> occur together in <code>yes</code>, but neither complete choice equals <code>es</code>."
      }
    ],
    task: {
      title: "Simple Command Menu",
      prompt: "A menu receives one line of text. What response should it display? Ignore case and surrounding whitespace.",
      specs: [
        "An empty line or only spaces: <code>Empty</code>.",
        "<code>start</code> or <code>s</code>: <code>Starting</code>. <code>quit</code> or <code>q</code>: <code>Stopping</code>.",
        "Anything else: <code>Unknown</code>. Only whole commands count."
      ],
      examples: [
        { input: "  START ", output: "Starting" },
        { input: "   ", output: "Empty" }
      ],
      usesInput: true,
      defaultSampleInputs: ["  START "],
      tests: [
        {label: "'  START ' -> Starting", inputs: ["  START "], expected: "Starting"},
        {label: "'s' -> Starting", inputs: ["s"], expected: "Starting"},
        {label: "Mixed-case quit with surrounding spaces", inputs: ["  QuIt "], expected: "Stopping"},
        {label: "'Q' -> Stopping", inputs: ["Q"], expected: "Stopping"},
        {label: "'   ' -> Empty", inputs: ["   "], expected: "Empty"},
        {label: "'help' -> Unknown", inputs: ["help"], expected: "Unknown"},
        {label: "Partial command", inputs: ["sta"], expected: "Unknown"},
        {label: "Zero as text", inputs: ["0"], expected: "Unknown"}
      ],
      astConstraints: [],
      syntax: "word = input().strip().lower()\nprint(word in (\"yes\", \"y\"))",
      syntaxNote: "For <code> Y </code>, the methods remove outer spaces and convert <code>Y</code> to <code>y</code>. The comparison prints <code>True</code>.",
      syntaxInputs: [" Y "],
      syntaxOutput: "True",
      reflection: [
        "Is a space the same as an empty string?",
        "A space is one character. Only after trimming does a line of spaces become empty."
      ],
      hints: ["After trimming, what remains of a line of spaces?"],
      solution: {
        code: "cmd = input().strip().lower()\n\nif not cmd:\n    print(\"Empty\")\nelif cmd in (\"start\", \"s\"):\n    print(\"Starting\")\nelif cmd in (\"quit\", \"q\"):\n    print(\"Stopping\")\nelse:\n    print(\"Unknown\")",
        explain: [
          "<code>\" S \"</code> becomes <code>\"s\"</code> after trimming and lowercasing. It matches the same branch as <code>\"start\"</code>.",
          "Whitespace alone becomes an empty string. Its truth value is false, so the first branch handles it separately."
        ]
      }
    },
    variant: {
      title: "File Extension Check",
      prompt: "Identify filenames ending in one of two text formats.",
      specs: [
        "Read one filename. Ignore surrounding whitespace and letter case.",
        "Print <code>Text file</code> for <code>.py</code> or <code>.txt</code> at the end. Print <code>Other</code> otherwise."
      ],
      examples: [
        { input: "  NOTES.TXT ", output: "Text file" },
        { input: "photo.png", output: "Other" }
      ],
      usesInput: true,
      defaultSampleInputs: ["NOTES.TXT"],
      tests: [
        {label: "script.py -> Text file", inputs: ["script.py"], expected: "Text file"},
        {label: "NOTES.TXT -> Text file", inputs: ["  NOTES.TXT "], expected: "Text file"},
        {label: "photo.png -> Other", inputs: ["photo.png"], expected: "Other"},
        {label: "Extension in the middle", inputs: ["notes.txt.bak"], expected: "Other"}
      ],
      astConstraints: [],
      syntax: "name = input().strip().lower()\nprint(name.endswith(\".png\"))",
      syntaxNote: "<code>name.endswith(\".png\")</code> asks about the final characters, not any occurrence. For two possible endings pass a pair: <code>name.endswith((\".png\", \".jpg\"))</code>. The inside parentheses group the choices; the outside ones call the method.",
      syntaxInputs: ["a.png.old"],
      syntaxOutput: "False",
      hints: [
        "Should <code>notes.txt.bak</code> count?"
      ],
      solution: {
        code: "name = input().strip().lower()\nif name.endswith((\".py\", \".txt\")):\n    print(\"Text file\")\nelse:\n    print(\"Other\")",
        explain: [
          "<code>\"Notes.TXT \"</code> becomes <code>\"notes.txt\"</code>. The pair of suffixes lets either ending match.",
          "<code>\"notes.txt.bak\"</code> contains <code>.txt</code> but ends in <code>.bak</code>, so it fails the suffix test."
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
        html: "The starter program gives two wrong discounts. To isolate one bug at a time, change just one part of an order."
      },
      {
        type: "table",
        headers: ["Amount", "Customer", "Base + bonus"],
        rows: [["40", "guest", "0% + 0%"], ["120", "guest", "20% + 0%"], ["120", "member", "20% + 5%"]]
      },
      {
        type: "p",
        html: "In Practice, use the sample for 40 and <code>guest</code>, then press <strong>Step</strong>. Watch <code>discount</code>. Which line changes it? Repeat with 120 and <code>guest</code> to test the price rule."
      },
      {
        type: "p",
        html: "Read the highlighted line as the next action. Look at the value of <code>discount</code>, advance one step and compare. If a value was correct earlier but changed later, the later assignment is the place to investigate."
      }
    ],
    task: {
      title: "Fix the Discount Calculator",
      prompt: "Repair the starter program. A customer gets one base discount and may also qualify for a bonus.",
      specs: [
        "Read the amount, then the customer category. Ignore case and surrounding spaces in the category.",
        "Base discount: 20% for 100 or more, 10% from 50 up to but not including 100, otherwise 0%.",
        "<code>member</code> and <code>vip</code> add five percentage points. A 20% discount becomes 25%.",
        "Print the final price with a dollar sign and two decimal places."
      ],
      starterCode: "amount = float(input())\ntier = input().strip().lower()\n\nif amount >= 50:\n    discount = 10\nelif amount >= 100:\n    discount = 20\nelse:\n    discount = 0\n\nif tier == \"member\" or \"vip\":\n    discount += 5\n\nfinal = amount * (1 - discount / 100)\nprint(f\"${final:.2f}\")\n",
      examples: [
        {input: "120\nmember", output: "$90.00"},
        {input: "120\nguest", output: "$96.00"},
        {input: "40\nguest", output: "$40.00"}
      ],
      usesInput: true,
      defaultSampleInputs: ["120", "member"],
      tests: [
        {label: "$120 member -> 25% off ($90.00)", inputs: ["120", "member"], expected: "$90.00"},
        {label: "$120 guest -> 20% off ($96.00)", inputs: ["120", "guest"], expected: "$96.00"},
        {label: "$60 vip -> 15% off ($51.00)", inputs: ["60", "VIP"], expected: "$51.00"},
        {label: "$40 guest -> 0% off ($40.00)", inputs: ["40", "guest"], expected: "$40.00"},
        {label: "First discount boundary", inputs: ["50", "guest"], expected: "$45.00"},
        {label: "Upper boundary and category cleanup", inputs: ["100", "  ViP  "], expected: "$75.00"}
      ],
      astConstraints: [],
      syntax: "points = 8\nif points >= 5:\n    points += 2\nprint(points)",
      syntaxNote: "<code>+= 2</code> adds two to the current value. The last line prints <code>10</code>.",
      syntaxOutput: "10",
      reflection: [
        "How could you check just the membership bonus?",
        "Compare a member and guest with identical bills. Their discount rates should differ by five percentage points."
      ],
      hints: [
        "Which discount does a guest get on exactly 100?",
        "Compare a guest and a member buying the same item for 40."
      ],
      solution: {
        code: "amount = float(input())\ntier = input().strip().lower()\n\nif amount >= 100:\n    discount = 20\nelif amount >= 50:\n    discount = 10\nelse:\n    discount = 0\n\nif tier in (\"member\", \"vip\"):\n    discount += 5\n\nfinal = amount * (1 - discount / 100)\nprint(f\"${final:.2f}\")",
        explain: [
          "At 120, the base rate is 20%. The separate membership check raises it to 25% for a member. The final amount is <code>120 * 0.75 = 90</code>.",
          "At 40 a guest gets no discount. Testing membership explicitly prevents a nonempty word like <code>\"vip\"</code> from making every customer eligible."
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
    body: [
      {
        type: "p",
        html: "If the computer always plays rock, how long before you learn to win every time? We want a move that can change even when the code stays the same. Like <code>math</code>, <code>random</code> is a module included with Python. Load it with <code>import random</code>."
      },
      {
        type: "code",
        code: "import random\nmoves = [\"rock\", \"paper\", \"scissors\"]\nprint(random.choice(moves))"
      },
      {
        type: "p",
        html: "Square brackets hold the choices in a list. <code>random.choice</code> returns one item. Run it a few times. The same move can appear twice in a row."
      },
      {type: "break"},
      {
        type: "p",
        html: "Sometimes a second decision only makes sense after the first. Indent an <code>if</code> inside another branch to make a <strong>nested</strong> decision."
      },
      {
        type: "code",
        code: "reply = input(\"Play? \").strip().lower()\nif reply not in (\"yes\", \"no\"):\n    print(\"Try again\")\nelse:\n    if reply == \"yes\":\n        print(\"Ready\")\n    else:\n        print(\"Later\")",
        inputs: ["yes"]
      },
      {
        type: "p",
        html: "<code>not in</code> means none of the choices match. The inner <code>else</code> lines up with the inner <code>if</code>. Which inputs can reach it?"
      },
      {
        type: "p",
        html: "With <code>\"no\"</code>, the outer test is false because the reply is listed. Enter the outer <code>else</code> and test the reply again. Now <code>reply == \"yes\"</code> fails. Only this route reaches the inner <code>else</code>."
      }
    ],
    task: {
      title: "Rock, Paper, Scissors",
      prompt: "Play one round against the computer. Run picks a random move. Check fixes the computer’s move for each test, so your run can differ from the samples.",
      specs: [
        "Read one move: <code>rock</code>, <code>paper</code> or <code>scissors</code>. Ignore letter case and surrounding spaces.",
        "For any other input, print only <code>Invalid move</code>.",
        "For valid moves, print <code>Computer: &lt;move&gt;</code> first. Check uses <code>random.choice</code> to control which of the three moves the computer plays.",
        "Then print <code>Tie</code>, <code>You win</code> or <code>You lose</code>. Rock beats scissors, scissors beats paper, and paper beats rock."
      ],
      examples: [
        { input: "Rock", output: "Computer: scissors\nYou win" },
        { input: "paper", output: "Computer: paper\nTie" },
        { input: "laser", output: "Invalid move" }
      ],
      usesInput: true,
      defaultSampleInputs: ["rock"],
      tests: [
        {
          label: "rock vs scissors -> You win",
          inputs: ["Rock"],
          mockChoice: ["scissors"],
          expected: "Computer: scissors\nYou win"
        },
        {
          label: "paper vs paper -> Tie",
          inputs: ["  paper "],
          mockChoice: ["paper"],
          expected: "Computer: paper\nTie"
        },
        {
          label: "scissors vs rock -> You lose",
          inputs: ["scissors"],
          mockChoice: ["rock"],
          expected: "Computer: rock\nYou lose"
        },
        {
          label: "paper vs rock -> You win",
          inputs: ["paper"],
          mockChoice: ["rock"],
          expected: "Computer: rock\nYou win"
        },
        {label: "Invalid move rejected", inputs: ["laser"], mockChoice: ["rock"], expected: "Invalid move"},
        {label: "rock vs rock", inputs: ["rock"], mockChoice: ["rock"], expected: "Computer: rock\nTie"},
        {
          label: "scissors vs scissors",
          inputs: ["scissors"],
          mockChoice: ["scissors"],
          expected: "Computer: scissors\nTie"
        },
        {
          label: "scissors vs paper",
          inputs: ["scissors"],
          mockChoice: ["paper"],
          expected: "Computer: paper\nYou win"
        },
        {
          label: "rock vs paper",
          inputs: ["rock"],
          mockChoice: ["paper"],
          expected: "Computer: paper\nYou lose"
        },
        {
          label: "paper vs scissors",
          inputs: ["paper"],
          mockChoice: ["scissors"],
          expected: "Computer: scissors\nYou lose"
        },
        {label: "Blank move", inputs: ["   "], mockChoice: ["paper"], expected: "Invalid move"}
      ],
      astConstraints: [
        { kind: "require_call", name: "choice", message: "Use random.choice(...) to pick the computer's move." }
      ],
      syntax: "import random\ncolor = random.choice([\"red\", \"blue\"])\nprint(color)",
      syntaxNote: "<code>choice</code> picks one value from the list each time it runs.",
      reflection: [
        "Would seeing rock twice prove that the game is broken?",
        "No. Independent choices can repeat. A fixed computer move in Check lets you test a particular outcome reliably."
      ],
      hints: [
        "Of the nine possible pairs, how many are ties?",
        "Reverse the two moves in a winning round. What changes?"
      ],
      solution: {
        code: "import random\n\nplayer = input().strip().lower()\nif player not in (\"rock\", \"paper\", \"scissors\"):\n    print(\"Invalid move\")\nelse:\n    cpu = random.choice([\"rock\", \"paper\", \"scissors\"])\n    print(f\"Computer: {cpu}\")\n    if player == cpu:\n        print(\"Tie\")\n    elif (\n        (player == \"rock\" and cpu == \"scissors\")\n        or (player == \"scissors\" and cpu == \"paper\")\n        or (player == \"paper\" and cpu == \"rock\")\n    ):\n        print(\"You win\")\n    else:\n        print(\"You lose\")",
        explain: [
          "After rejecting invalid moves, only three outcomes remain. Equal moves tie. The three winning pairs are listed from the player’s perspective.",
          "For paper against scissors, the moves differ and no winning pair matches. The final branch therefore reports a loss."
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
      title: "Night Bus Fare",
      prompt: "How much does one ride cost at the given hour?",
      specs: [
        "Input: an integer hour on the first line and a ticket type on the second. Ignore spaces around the type and differences in case.",
        "Hours run from 0 to 23. The only ticket types are <code>adult</code> and <code>student</code>. Print <code>Invalid</code> for any other hour or type.",
        "From 06:00 up to but not including 22:00, adults pay 4 and students pay 2. At all other hours everyone pays 6. Print the fare as an integer."
      ],
      starterCode: "",
      usesInput: true,
      defaultSampleInputs: ["22", "student"],
      examples: [
        {input: "22\nstudent", output: "6"},
        {input: "6\n  ADULT", output: "4"},
        {input: "24\nadult", output: "Invalid"}
      ],
      tests: [
        {label: "First day hour", inputs: ["6", " Student "], expected: "2"},
        {label: "Last day hour", inputs: ["21", "adult"], expected: "4"},
        {label: "Night begins", inputs: ["22", "student"], expected: "6"},
        {label: "Before dawn", inputs: ["5", "adult"], expected: "6"},
        {label: "Midnight", inputs: ["0", "student"], expected: "6"},
        {label: "Last hour", inputs: ["23", "adult"], expected: "6"},
        {label: "Unknown night ticket", inputs: ["23", "child"], expected: "Invalid"},
        {label: "Hour too high", inputs: ["24", "adult"], expected: "Invalid"},
        {label: "Negative hour", inputs: ["-1", "student"], expected: "Invalid"},
        {label: "Mixed case", inputs: ["10", "  AdUlt "], expected: "4"}
      ],
      astConstraints: [],
      syntax: "tag = \"  RED \".strip().lower()\nprint(tag in (\"red\", \"blue\"))\nprint(2 <= 5 < 5)",
      syntaxNote: "<code>strip()</code> removes outer spaces, then <code>lower()</code> changes RED to red. The first test asks whether that complete word is listed. The second requires both <code>2 &lt;= 5</code> and <code>5 &lt; 5</code>. Only the first comparison holds.",
      syntaxOutput: "True\nFalse",
      reflection: [
        "How would you test a fare change at 22:00?",
        "Keep the rider the same. Compare 21, the last hour before the change, with 22, the first hour after it."
      ],
      hints: ["What happens to a student’s fare between 21:00 and 22:00?"],
      solution: {
        code: "hour = int(input())\nticket = input().strip().lower()\nif not 0 <= hour <= 23 or ticket not in (\"adult\", \"student\"):\n    print(\"Invalid\")\nelif hour < 6 or hour >= 22:\n    print(6)\nelif ticket == \"student\":\n    print(2)\nelse:\n    print(4)",
        explain: [
          "A ticket must be valid even at night. Checking this first keeps an unknown type at 23:00 from receiving a fare.",
          "The night period crosses midnight. At 05:00 the first time test succeeds; at 22:00 the second succeeds. Only daytime trips reach the student discount."
        ]
      }
    },
    variant: {
      title: "Triangle Classifier",
      prompt: "Classify a triangle by its side lengths, or report that no triangle exists.",
      specs: [
        "Three input lines, one length per line. Decimals are allowed.",
        "Print <code>Not a triangle</code> if any length is nonpositive or the two shorter lengths sum to at most the longest.",
        "Otherwise print <code>Equilateral</code> (three equal), <code>Isosceles</code> (exactly two equal) or <code>Scalene</code> (all different)."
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
        {label: "3, 3, 3", inputs: ["3", "3", "3"], expected: "Equilateral"},
        {label: "3, 3, 5", inputs: ["3", "3", "5"], expected: "Isosceles"},
        {label: "5, 3, 3 (equal sides last)", inputs: ["5", "3", "3"], expected: "Isosceles"},
        {label: "3, 4, 5", inputs: ["3", "4", "5"], expected: "Scalene"},
        {label: "1, 2, 3 (flat)", inputs: ["1", "2", "3"], expected: "Not a triangle"},
        {label: "0, 1, 1", inputs: ["0", "1", "1"], expected: "Not a triangle"},
        {label: "10, 2, 3", inputs: ["10", "2", "3"], expected: "Not a triangle"},
        {label: "Equal outer sides", inputs: ["4", "5", "4"], expected: "Isosceles"}
      ],
      astConstraints: [],
      syntax: "x = 2\ny = 3\nz = 2\nprint(x == y == z)\nprint(x == y or x == z)",
      syntaxNote: "The first comparison requires three equal values. The second asks whether x matches either neighbor.",
      syntaxOutput: "False\nTrue",
      hints: ["What should <code>1, 1, 2</code> produce despite the two equal lengths?"],
      solution: {
        code: "a = float(input())\nb = float(input())\nc = float(input())\nif a <= 0 or b <= 0 or c <= 0 or a + b <= c or a + c <= b or b + c <= a:\n    print(\"Not a triangle\")\nelif a == b == c:\n    print(\"Equilateral\")\nelif a == b or b == c or a == c:\n    print(\"Isosceles\")\nelse:\n    print(\"Scalene\")",
        explain: [
          "Sides 1, 1, 2 fail the triangle test despite the equal pair.",
          "After checking validity, test three equal sides first. Otherwise 3, 3, 3 would also match the test for a pair."
        ]
      }
    }
  }
];
