/* Chapter 1: Getting Started (Lessons 1.1–1.5 + 1.6 Mini-Program) */

export const CH1_LESSONS = [
  {
    id: "1.1",
    chapterId: "ch1",
    number: "1.1",
    title: "What Is Python & Your First Program",
    pin: "<code>print(\"text\")</code> · <code>print(24 * 60)</code> · <code># comment</code>",
    body: [
      {
        type: "p",
        html: "A <strong>program</strong> is an exact sequence of instructions written in a formal language. <strong>Python</strong> is a general-purpose language built for clarity, widely used across web backends, automation, data analysis, AI, scientific computing, and software prototyping."
      },
      {
        type: "p",
        html: "Languages complement each other: browsers run JavaScript natively and systems or game-engine cores use C/C++/Rust for low-level speed, while Python focuses on clear logic and calls compiled C/C++/Rust libraries whenever heavy computation is needed."
      },
      { type: "break" },
      {
        type: "p",
        html: "When you click <strong>Run</strong>, Python first checks the entire file's grammar (<strong>syntax</strong>), then executes statements from top to bottom. A syntax error stops the file before line 1 runs; a runtime error stops on the exact line that failed."
      },
      {
        type: "p",
        html: "<code>print(...)</code> displays values in Output: wrap text in quotes (<code>\"...\"</code> or <code>'...'</code>), leave numbers unquoted so Python calculates them, and start human notes with <code>#</code> (a <strong>comment</strong>)."
      },
      {
        type: "code",
        code: "# Lines starting with # are ignored by Python\nprint(\"Hello, Python!\")\nprint(\"Minutes in a day:\")\nprint(24 * 60)"
      }
    ],
    task: {
      title: "First Three-Line Output",
      prompt: "Write a three-line Python program that prints two text lines and one calculation.",
      specs: [
        "Line 1: print <code>Python is ready.</code>",
        "Line 2: print <code>Seconds in an hour:</code>",
        "Line 3: compute and print <code>60 * 60</code> (which prints <code>3600</code>)."
      ],
      examples: [{ input: null, output: "Python is ready.\nSeconds in an hour:\n3600" }],
      usesInput: false,
      defaultSampleInputs: [],
      tests: [
        { label: "Exact three lines printed", expected: "Python is ready.\nSeconds in an hour:\n3600" }
      ],
      astConstraints: [],
      hints: [
        "Write three separate <code>print(...)</code> calls, one per line.",
        "Quote the text strings, and leave <code>60 * 60</code> unquoted so Python multiplies them.",
        "<pre>print(\"Python is ready.\")\nprint(\"Seconds in an hour:\")\nprint(60 * 60)</pre>"
      ],
      solution: {
        code: "print(\"Python is ready.\")\nprint(\"Seconds in an hour:\")\nprint(60 * 60)",
        explain: [
          "The interpreter runs each <code>print()</code> call top to bottom.",
          "<code>60 * 60</code> evaluates to <code>3600</code> before being printed."
        ]
      }
    },
    variant: {
      title: "Quotes Inside Text",
      prompt: "Wrap a string in single quotes when the text inside contains double quotes.",
      specs: [
        "Print exactly: <code>Einstein said, \"Keep it simple.\"</code>"
      ],
      examples: [{ input: null, output: "Einstein said, \"Keep it simple.\"" }],
      usesInput: false,
      defaultSampleInputs: [],
      tests: [
        { label: "Includes double quotes inside output", expected: "Einstein said, \"Keep it simple.\"" }
      ],
      astConstraints: [],
      hints: [
        "Use single quotes on the outside: <code>'...'</code>.",
        "<pre>print('Einstein said, \"Keep it simple.\"')</pre>"
      ],
      solution: {
        code: "print('Einstein said, \"Keep it simple.\"')",
        explain: [
          "Single quotes on the outside let double quotes appear as ordinary text inside."
        ]
      }
    }
  },

  {
    id: "1.2",
    chapterId: "ch1",
    number: "1.2",
    title: "Variables & Data Types",
    pin: "<code>name = value</code> · <code>int</code> <code>float</code> <code>str</code> <code>bool</code> · <code>type(x)</code>",
    body: [
      {
        type: "p",
        html: "A <strong>variable</strong> attaches a name to a value using <code>=</code>. Python evaluates the right side first, then points the name on the left to that resulting value in memory."
      },
      {
        type: "p",
        html: "Assignment runs once at that line — it does not create a permanent math equation. You can also update a variable from its own value: <code>score = score + 5</code> (or shorthand <code>score += 5</code>)."
      },
      {
        type: "predict",
        question: "What does this snippet print?",
        code: "a = 10\nb = a\na = 20\nprint(a, b)",
        options: ["20 20", "20 10", "10 10", "Error"],
        correctIndex: 1,
        explanation: "<code>b = a</code> points <code>b</code> to <code>10</code>. Reassigning <code>a = 20</code> only moves <code>a</code>; <code>b</code> still points to <code>10</code>."
      },
      { type: "break" },
      {
        type: "p",
        html: "Every value has a <strong>data type</strong> that determines which operations work on it. Inspect any value's type with <code>type(x)</code>:"
      },
      {
        type: "table",
        headers: ["Type", "Examples", "Used for"],
        rows: [
          ["int", "0, 42, -7", "Whole numbers of any size (no decimal point)"],
          ["float", "3.14, -0.5, 1e6", "Decimal or scientific-notation numbers"],
          ["str", "\"hello\", 'A-01'", "Text (sequences of characters)"],
          ["bool", "True, False", "Logic values (capital T and F)"]
        ]
      },
      {
        type: "code",
        code: "score = 50\nscore += 15\nprint(score, type(score), type(9.8), type(\"Mars\"))"
      }
    ],
    task: {
      title: "Free-Fall Distance",
      prompt: "Use variables to compute free-fall distance <code>d = 0.5 * g * t * t</code> at two times.",
      specs: [
        "Set <code>g = 9.8</code> and <code>t = 2</code>. Compute <code>d = 0.5 * g * t * t</code> and print <code>d</code>.",
        "Reassign <code>t = 4</code>, recompute <code>d = 0.5 * g * t * t</code>, and print the new <code>d</code>."
      ],
      examples: [{ input: null, output: "19.6\n78.4" }],
      usesInput: false,
      defaultSampleInputs: [],
      tests: [
        {
          label: "Free-fall at t=2 (19.6 m) and t=4 (78.4 m)",
          expected: "19.6\n78.4",
          expectedVars: { g: 9.8, t: 4, d: 78.4 }
        }
      ],
      astConstraints: [],
      hints: [
        "Changing <code>t = 4</code> leaves <code>d</code> unchanged until you assign <code>d = 0.5 * g * t * t</code> again.",
        "<pre>g = 9.8\nt = 2\nd = 0.5 * g * t * t\nprint(d)\n\nt = 4\nd = 0.5 * g * t * t\nprint(d)</pre>"
      ],
      solution: {
        code: "g = 9.8\nt = 2\nd = 0.5 * g * t * t\nprint(d)\n\nt = 4\nd = 0.5 * g * t * t\nprint(d)",
        explain: [
          "Each assignment computes a fresh value at the moment that line executes."
        ]
      }
    },
    variant: {
      title: "Swapping Two Variables",
      prompt: "Swap two variables cleanly without losing either value.",
      specs: [
        "Start with <code>first = \"Earth\"</code> and <code>second = \"Mars\"</code>.",
        "Swap them using <code>first, second = second, first</code> (or a temporary variable).",
        "Print <code>first</code> then <code>second</code> on two lines."
      ],
      examples: [{ input: null, output: "Mars\nEarth" }],
      usesInput: false,
      defaultSampleInputs: [],
      tests: [
        {
          label: "Swapped to Mars then Earth",
          expected: "Mars\nEarth",
          expectedVars: { first: "Mars", second: "Earth" }
        }
      ],
      astConstraints: [],
      hints: [
        "Python evaluates both right-hand values before rebinding in <code>first, second = second, first</code>."
      ],
      solution: {
        code: "first = \"Earth\"\nsecond = \"Mars\"\nfirst, second = second, first\nprint(first)\nprint(second)",
        explain: [
          "Simultaneous assignment evaluates <code>second</code> and <code>first</code> before updating either name."
        ]
      }
    }
  },

  {
    id: "1.3",
    chapterId: "ch1",
    number: "1.3",
    title: "Arithmetic Operators",
    pin: "<code>/</code> float · <code>//</code> floor · <code>%</code> remainder · <code>**</code> power",
    body: [
      {
        type: "p",
        html: "Addition (<code>+</code>), subtraction (<code>-</code>), multiplication (<code>*</code>), and parentheses <code>(...)</code> follow standard math precedence. Powers use <code>**</code> (<code>3 ** 2</code> is <code>9</code>)."
      },
      {
        type: "table",
        headers: ["Expression", "Result", "Meaning"],
        rows: [
          ["7 / 2", "3.5", "Regular division — always returns a float"],
          ["7 // 2", "3", "Floor division — quotient rounded down (-7 // 2 is -4)"],
          ["7 % 2", "1", "Modulo — remainder matching floor division"],
          ["2 ** 5", "32", "Exponentiation — 2 to the power 5"]
        ]
      },
      { type: "break" },
      {
        type: "predict",
        question: "What does this line print?",
        code: "print(10 / 2, 10 // 2)",
        options: ["5 5", "5.0 5", "5.0 5.0", "5 5.0"],
        correctIndex: 1,
        explanation: "Single <code>/</code> always produces a <code>float</code> (<code>5.0</code>), even when the division is exact; <code>//</code> on integers produces an <code>int</code> (<code>5</code>)."
      },
      {
        type: "p",
        html: "<code>//</code> and <code>%</code> split totals cleanly: <code>135 // 60</code> gives <code>2</code> whole hours and <code>135 % 60</code> gives <code>15</code> leftover minutes:"
      },
      {
        type: "code",
        code: "print(135 // 60, \"hours and\", 135 % 60, \"minutes\")\nprint(\"Even check (14 % 2):\", 14 % 2)"
      }
    ],
    task: {
      title: "Minutes to Hours & Minutes",
      prompt: "Split a total number of minutes into whole hours and leftover minutes.",
      specs: [
        "Set <code>total_minutes = 195</code>.",
        "Compute <code>hours = total_minutes // 60</code> and <code>minutes = total_minutes % 60</code>.",
        "Print <code>hours</code> on line 1 and <code>minutes</code> on line 2."
      ],
      examples: [{ input: null, output: "3\n15" }],
      usesInput: false,
      defaultSampleInputs: [],
      tests: [
        {
          label: "195 minutes -> 3 hours, 15 minutes",
          expected: "3\n15",
          expectedVars: { hours: 3, minutes: 15 }
        }
      ],
      astConstraints: [
        { kind: "require_op", op: "FloorDiv", message: "Use // to compute whole hours." },
        { kind: "require_op", op: "Mod", message: "Use % to compute leftover minutes." }
      ],
      hints: [
        "Use <code>// 60</code> for full hours and <code>% 60</code> for leftover minutes.",
        "<pre>total_minutes = 195\nhours = total_minutes // 60\nminutes = total_minutes % 60\nprint(hours)\nprint(minutes)</pre>"
      ],
      solution: {
        code: "total_minutes = 195\nhours = total_minutes // 60\nminutes = total_minutes % 60\nprint(hours)\nprint(minutes)",
        explain: [
          "<code>195 // 60</code> equals <code>3</code> and <code>195 % 60</code> equals <code>15</code>."
        ]
      }
    },
    variant: {
      title: "Full Days & Leftover Hours",
      prompt: "Split <code>100</code> hours into full 24-hour days and remaining hours.",
      specs: [
        "Set <code>total_hours = 100</code>.",
        "Compute <code>days</code> and <code>hours</code> with <code>//</code> and <code>%</code>, then print both."
      ],
      examples: [{ input: null, output: "4\n4" }],
      usesInput: false,
      defaultSampleInputs: [],
      tests: [
        { label: "100 hours -> 4 days, 4 hours", expected: "4\n4", expectedVars: { days: 4, hours: 4 } }
      ],
      astConstraints: [
        { kind: "require_op", op: "FloorDiv", message: "Use // to compute full days." },
        { kind: "require_op", op: "Mod", message: "Use % to compute leftover hours." }
      ],
      hints: [
        "Divide <code>total_hours</code> by <code>24</code> with <code>//</code> and <code>%</code>."
      ],
      solution: {
        code: "total_hours = 100\ndays = total_hours // 24\nhours = total_hours % 24\nprint(days)\nprint(hours)",
        explain: [
          "<code>100 // 24</code> is <code>4</code> full days with <code>4</code> leftover hours."
        ]
      }
    }
  },

  {
    id: "1.4",
    chapterId: "ch1",
    number: "1.4",
    title: "User Input & Type Conversion",
    pin: "<code>input()</code> returns <code>str</code> · convert with <code>int()</code> or <code>float()</code>",
    body: [
      {
        type: "p",
        html: "Calling <code>input()</code> reads one line of text from the user. <strong><code>input()</code> always returns a <code>str</code></strong>, even when the user types digits like <code>42</code>."
      },
      {
        type: "predict",
        question: "What does this snippet print?",
        code: "a = \"5\"\nb = \"3\"\nprint(a + b)",
        options: ["8", "53", "5 3", "TypeError"],
        correctIndex: 1,
        explanation: "On two strings, <code>+</code> joins characters side by side into <code>\"53\"</code>. Convert strings with <code>int()</code> or <code>float()</code> before doing math."
      },
      { type: "break" },
      {
        type: "p",
        html: "Convert whole-number text with <code>int(...)</code>, decimal text with <code>float(...)</code>, and numbers back to text with <code>str(...)</code>. Use the <code>input():</code> box at the bottom right (separate multiple inputs with <code>|</code>) when testing with <strong>Run</strong>:"
      },
      {
        type: "code",
        code: "raw = \"25\"\nprint(raw + raw)              # \"2525\"\nprint(int(raw) + int(raw))    # 50\nprint(round(10 / 3, 2))       # 3.33"
      }
    ],
    task: {
      title: "Bill Splitter",
      prompt: "Read a restaurant bill, tip percentage, and number of diners, then print each person's share.",
      specs: [
        "Read three inputs in order: <code>bill</code> (float), <code>tip_percent</code> (int), and <code>people</code> (int).",
        "Compute <code>total = bill * (1 + tip_percent / 100)</code> and divide by <code>people</code>.",
        "Print the share rounded to 2 decimal places with <code>round(share, 2)</code>."
      ],
      examples: [
        { input: "80\n15\n4", output: "23.0" },
        { input: "62.40\n15\n3", output: "23.92" }
      ],
      usesInput: true,
      defaultSampleInputs: ["80", "15", "4"],
      tests: [
        { label: "$80 + 15% tip split 4 ways", inputs: ["80", "15", "4"], expected: "23.0" },
        { label: "$62.40 + 15% tip split 3 ways", inputs: ["62.40", "15", "3"], expected: "23.92" },
        { label: "$120 + 18% tip split 5 ways", inputs: ["120", "18", "5"], expected: "28.32" }
      ],
      astConstraints: [],
      hints: [
        "Convert immediately: <code>bill = float(input())</code>, <code>tip_percent = int(input())</code>, <code>people = int(input())</code>.",
        "<pre>bill = float(input())\ntip_percent = int(input())\npeople = int(input())\ntotal = bill * (1 + tip_percent / 100)\nprint(round(total / people, 2))</pre>"
      ],
      solution: {
        code: "bill = float(input())\ntip_percent = int(input())\npeople = int(input())\n\ntotal = bill * (1 + tip_percent / 100)\nshare = total / people\nprint(round(share, 2))",
        explain: [
          "Converting each input string into a number enables standard arithmetic."
        ]
      }
    },
    variant: {
      title: "Light Travel Time",
      prompt: "Read a distance in kilometers and print how many seconds light takes to cross it (<code>c = 299792.458</code> km/s).",
      specs: [
        "Read <code>distance_km = float(input())</code>.",
        "Divide by <code>299792.458</code> and print the result rounded to 2 decimal places."
      ],
      examples: [
        { input: "384400", output: "1.28" },
        { input: "149597870.7", output: "499.0" }
      ],
      usesInput: true,
      defaultSampleInputs: ["384400"],
      tests: [
        { label: "Earth to Moon (384,400 km)", inputs: ["384400"], expected: "1.28" },
        { label: "Earth to Sun (1 AU)", inputs: ["149597870.7"], expected: "499.0" }
      ],
      astConstraints: [],
      hints: [
        "Divide <code>distance_km</code> by <code>299792.458</code> and wrap with <code>round(..., 2)</code>."
      ],
      solution: {
        code: "distance_km = float(input())\nseconds = distance_km / 299792.458\nprint(round(seconds, 2))",
        explain: [
          "<code>float(input())</code> handles integer and decimal distances alike."
        ]
      }
    }
  },

  {
    id: "1.5",
    chapterId: "ch1",
    number: "1.5",
    title: "F-Strings & Output Formatting",
    pin: "<code>f\"{val:.2f}\"</code> (fixed decimals) · <code>f\"{val:,.1f}\"</code> (commas)",
    body: [
      {
        type: "p",
        html: "An <strong>f-string</strong> puts <code>f</code> right before the opening quote so Python evaluates expressions inside <code>{...}</code> directly inside text."
      },
      {
        type: "p",
        html: "Add a format spec after a colon to control display: <code>{val:.2f}</code> always prints 2 decimal places (keeping trailing zeros like <code>13.50</code>, unlike <code>round()</code>), and <code>{val:,.1f}</code> adds thousands commas."
      },
      {
        type: "code",
        code: "item = \"Tea\"\nprice = 3.5\nqty = 4\nprint(f\"{qty} x {item} = ${price * qty:.2f}\")\nprint(f\"0.1 + 0.2 raw: {0.1 + 0.2} | formatted: {0.1 + 0.2:.2f}\")"
      },
      { type: "break" },
      {
        type: "p",
        html: "Formatting changes only the displayed text — the variable keeps full precision. Notice also why <code>0.1 + 0.2</code> shows tiny trailing noise: floats are stored in binary, so formatting keeps displayed numbers crisp."
      }
    ],
    task: {
      title: "Receipt Line Formatter",
      prompt: "Read an item name, unit price, and quantity, then print one formatted receipt line.",
      specs: [
        "Read <code>item</code> (str), <code>price</code> (float), and <code>qty</code> (int).",
        "Compute <code>total = price * qty</code>.",
        "Print exactly: <code>&lt;qty&gt; x &lt;item&gt; = $&lt;total&gt;</code> with 2 decimal places."
      ],
      examples: [
        { input: "Espresso\n4.5\n3", output: "3 x Espresso = $13.50" },
        { input: "Notebook\n12\n2", output: "2 x Notebook = $24.00" }
      ],
      usesInput: true,
      defaultSampleInputs: ["Espresso", "4.5", "3"],
      tests: [
        { label: "3 x Espresso ($4.50 each)", inputs: ["Espresso", "4.5", "3"], expected: "3 x Espresso = $13.50" },
        { label: "2 x Notebook ($12 each)", inputs: ["Notebook", "12", "2"], expected: "2 x Notebook = $24.00" },
        { label: "5 x Apple ($0.75 each)", inputs: ["Apple", "0.75", "5"], expected: "5 x Apple = $3.75" }
      ],
      astConstraints: [
        { kind: "require_node", node: "JoinedStr", message: "Use an f-string (f\"...\") to format the output line." }
      ],
      hints: [
        "Place the literal <code>$</code> right before <code>{total:.2f}</code>.",
        "<pre>item = input()\nprice = float(input())\nqty = int(input())\ntotal = price * qty\nprint(f\"{qty} x {item} = ${total:.2f}\")</pre>"
      ],
      solution: {
        code: "item = input()\nprice = float(input())\nqty = int(input())\n\ntotal = price * qty\nprint(f\"{qty} x {item} = ${total:.2f}\")",
        explain: [
          "<code>:.2f</code> pads trailing zeros so <code>13.5</code> displays as <code>13.50</code>."
        ]
      }
    },
    variant: {
      title: "Average Speed Report",
      prompt: "Read a trip's distance (km) and time (hours), then print the average speed to 2 decimal places.",
      specs: [
        "Read <code>distance</code> (float) and <code>hours</code> (float).",
        "Print exactly: <code>Average speed: &lt;speed&gt; km/h</code> (2 decimal places)."
      ],
      examples: [
        { input: "145\n2", output: "Average speed: 72.50 km/h" }
      ],
      usesInput: true,
      defaultSampleInputs: ["145", "2"],
      tests: [
        { label: "145 km in 2 h -> 72.50 km/h", inputs: ["145", "2"], expected: "Average speed: 72.50 km/h" },
        { label: "100 km in 3 h -> 33.33 km/h", inputs: ["100", "3"], expected: "Average speed: 33.33 km/h" }
      ],
      astConstraints: [
        { kind: "require_node", node: "JoinedStr", message: "Use an f-string to format the speed." }
      ],
      hints: [
        "Compute <code>speed = distance / hours</code> and print with <code>{speed:.2f}</code>."
      ],
      solution: {
        code: "distance = float(input())\nhours = float(input())\nspeed = distance / hours\nprint(f\"Average speed: {speed:.2f} km/h\")",
        explain: [
          "F-string formatting controls decimal precision cleanly on output."
        ]
      }
    }
  },

  {
    id: "1.6",
    chapterId: "ch1",
    number: "1.6",
    title: "Space Mission Briefing",
    isMiniProgram: true,
    pin: "<code>//</code> whole quotient · <code>%</code> remainder · <code>f\"{val:.2f}\"</code>",
    body: [
      {
        type: "p",
        html: "Put all of Chapter 1 together — <code>input()</code>, numeric conversion, arithmetic (<code>/</code>, <code>//</code>, <code>%</code>), and f-strings — to build a small <strong>Space Mission Briefing</strong> generator."
      },
      {
        type: "p",
        html: "Given a target body, distance in millions of kilometers, and cruise speed in km/s, your program computes the total travel time (in whole days and leftover hours) plus the one-way radio light delay."
      }
    ],
    task: {
      title: "Space Mission Briefing",
      prompt: "Read mission parameters and print a clean four-line mission briefing.",
      specs: [
        "Read three inputs in order: <code>target</code> (str), <code>distance_mkm</code> (float, in million km), and <code>speed_kms</code> (float, in km/s).",
        "Convert distance to km: <code>distance_km = distance_mkm * 1_000_000</code>.",
        "Compute total travel hours as a whole integer: <code>total_hours = int((distance_km / speed_kms) // 3600)</code> (<code>int()</code> drops the <code>.0</code> because <code>//</code> on floats returns a float), then split into <code>days = total_hours // 24</code> and <code>hours = total_hours % 24</code>.",
        "Compute one-way radio delay in minutes: <code>signal_min = (distance_km / 299792.458) / 60</code>.",
        "Print exactly 4 lines: <code>Mission: &lt;target&gt;</code>, <code>Distance: &lt;distance_mkm:.1f&gt; million km</code>, <code>Cruise time: &lt;days&gt; days, &lt;hours&gt; hours</code>, and <code>Signal delay: &lt;signal_min:.2f&gt; min</code>."
      ],
      examples: [
        {
          input: "Mars\n225\n12.5",
          output: "Mission: Mars\nDistance: 225.0 million km\nCruise time: 208 days, 8 hours\nSignal delay: 12.51 min"
        }
      ],
      usesInput: true,
      defaultSampleInputs: ["Mars", "225", "12.5"],
      tests: [
        {
          label: "Mars mission (225M km at 12.5 km/s)",
          inputs: ["Mars", "225", "12.5"],
          expected: "Mission: Mars\nDistance: 225.0 million km\nCruise time: 208 days, 8 hours\nSignal delay: 12.51 min"
        },
        {
          label: "Jupiter mission (628.7M km at 20 km/s)",
          inputs: ["Jupiter", "628.7", "20"],
          expected: "Mission: Jupiter\nDistance: 628.7 million km\nCruise time: 363 days, 19 hours\nSignal delay: 34.95 min"
        },
        {
          label: "Moon hop (0.3844M km at 1.5 km/s)",
          inputs: ["Moon", "0.3844", "1.5"],
          expected: "Mission: Moon\nDistance: 0.4 million km\nCruise time: 2 days, 23 hours\nSignal delay: 0.02 min"
        }
      ],
      astConstraints: [
        { kind: "require_node", node: "JoinedStr", message: "Use f-strings to format the briefing lines." }
      ],
      hints: [
        "Note that Python lets you write underscores inside large numbers for readability: <code>1_000_000</code> equals <code>1000000</code>.",
        "Compute <code>total_seconds = distance_km / speed_kms</code>, then <code>total_hours = int(total_seconds // 3600)</code>, then split <code>total_hours</code> with <code>// 24</code> and <code>% 24</code>.",
        "<pre>target = input()\ndistance_mkm = float(input())\nspeed_kms = float(input())\n\ndistance_km = distance_mkm * 1_000_000\ntotal_hours = int((distance_km / speed_kms) // 3600)\ndays = total_hours // 24\nhours = total_hours % 24\nsignal_min = (distance_km / 299792.458) / 60</pre>"
      ],
      solution: {
        code: "target = input()\ndistance_mkm = float(input())\nspeed_kms = float(input())\n\ndistance_km = distance_mkm * 1_000_000\ntotal_hours = int((distance_km / speed_kms) // 3600)\ndays = total_hours // 24\nhours = total_hours % 24\nsignal_min = (distance_km / 299792.458) / 60\n\nprint(f\"Mission: {target}\")\nprint(f\"Distance: {distance_mkm:.1f} million km\")\nprint(f\"Cruise time: {days} days, {hours} hours\")\nprint(f\"Signal delay: {signal_min:.2f} min\")",
        explain: [
          "Combining <code>//</code> and <code>%</code> converts total hours into clean whole days and remaining hours.",
          "Dividing by the speed of light (<code>299792.458</code> km/s) and by <code>60</code> gives one-way signal delay in minutes."
        ]
      }
    },
    variant: null
  }
];
