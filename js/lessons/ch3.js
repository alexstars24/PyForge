/* Chapter 3: Loops (Lessons 3.1–3.5 + 3.6 Mini-Program) */

export const CH3_LESSONS = [
  {
    id: "3.1",
    chapterId: "ch3",
    number: "3.1",
    title: "while Loops & Loop State",
    pin: "<code>while cond:</code> · initialize state before loop → update inside",
    body: [
      {
        type: "p",
        html: "<strong>Why do loops exist?</strong> Suppose you want to print a countdown from <code>n</code> to <code>1</code>. Typing 100 <code>print()</code> lines by hand is tedious — and if <code>n</code> comes from <code>input()</code>, you do not even know how many lines to type ahead of time."
      },
      {
        type: "p",
        html: "A <strong><code>while</code> loop</strong> solves this by repeating an indented block as long as a condition stays <code>True</code>. At the end of each pass, Python jumps back to the <code>while</code> line and checks the condition again."
      },
      { type: "break" },
      {
        type: "p",
        html: "Every safe <code>while</code> loop has three parts: (1) an <strong>initial state</strong> set before the loop, (2) a <strong>stopping condition</strong> in the header, and (3) an <strong>update</strong> inside the loop that moves closer to stopping."
      },
      {
        type: "p",
        html: "If you forget the update, the condition stays <code>True</code> forever (an <strong>infinite loop</strong> — click <strong>Stop</strong> in the toolbar if that happens). If the condition is already <code>False</code> before pass 1, the body runs zero times:"
      },
      {
        type: "code",
        code: "n = 20\nsteps = 0\nwhile n >= 1:\n    n = n / 2\n    steps += 1\nprint(\"Steps:\", steps, \"Final:\", n)"
      }
    ],
    task: {
      title: "Rocket Countdown",
      prompt: "Read a positive integer <code>n</code>, count down to <code>1</code> with a <code>while</code> loop, and finish with <code>Liftoff!</code>.",
      specs: [
        "Read a positive integer <code>n</code>.",
        "While <code>n &gt; 0</code>, print <code>n</code> and decrease <code>n</code> by <code>1</code>.",
        "After the loop finishes, print <code>Liftoff!</code>."
      ],
      examples: [
        { input: "3", output: "3\n2\n1\nLiftoff!" },
        { input: "1", output: "1\nLiftoff!" }
      ],
      usesInput: true,
      defaultSampleInputs: ["3"],
      tests: [
        { label: "n = 3", inputs: ["3"], expected: "3\n2\n1\nLiftoff!" },
        { label: "n = 1", inputs: ["1"], expected: "1\nLiftoff!" },
        { label: "n = 5", inputs: ["5"], expected: "5\n4\n3\n2\n1\nLiftoff!" }
      ],
      astConstraints: [
        { kind: "require_node", node: "While", message: "Use a while loop to count down." }
      ],
      hints: [
        "Inside <code>while n &gt; 0:</code>, print <code>n</code> then run <code>n -= 1</code>.",
        "Unindent <code>print(\"Liftoff!\")</code> so it executes once after the loop ends."
      ],
      solution: {
        code: "n = int(input())\n\nwhile n > 0:\n    print(n)\n    n -= 1\n\nprint(\"Liftoff!\")",
        explain: [
          "<code>n -= 1</code> moves <code>n</code> down toward <code>0</code> so the loop always stops."
        ]
      }
    },
    variant: {
      title: "Doubling Until Target",
      prompt: "Count how many doublings it takes for <code>value</code> to become at least <code>target</code>.",
      specs: [
        "Read two positive floats: <code>value</code> and <code>target</code>.",
        "While <code>value &lt; target</code>, multiply <code>value</code> by <code>2</code> and increment <code>count</code>.",
        "Print <code>count</code>."
      ],
      examples: [
        { input: "1\n10", output: "4" },
        { input: "5\n5", output: "0" }
      ],
      usesInput: true,
      defaultSampleInputs: ["1", "10"],
      tests: [
        { label: "1 -> 10 takes 4 doublings", inputs: ["1", "10"], expected: "4" },
        { label: "Already at target -> 0", inputs: ["5", "5"], expected: "0" },
        { label: "2.5 -> 20 takes 3 doublings", inputs: ["2.5", "20"], expected: "3" }
      ],
      astConstraints: [],
      hints: [
        "Initialize <code>count = 0</code> and loop <code>while value &lt; target:</code>."
      ],
      solution: {
        code: "value = float(input())\ntarget = float(input())\ncount = 0\n\nwhile value < target:\n    value *= 2\n    count += 1\n\nprint(count)",
        explain: [
          "When <code>value == target</code> initially, the loop body runs zero times and prints <code>0</code>."
        ]
      }
    }
  },

  {
    id: "3.2",
    chapterId: "ch3",
    number: "3.2",
    title: "Sentinel Loops, break & continue",
    pin: "<code>while True:</code> · <code>break</code> (exit) · <code>continue</code> (skip to next pass)",
    body: [
      {
        type: "p",
        html: "<strong>Why write <code>while True:</code>?</strong> Often you do not know whether to stop <em>until after you read the next input</em> — for instance, reading numbers until the user types a special stop marker (called a <strong>sentinel value</strong>, such as <code>\"done\"</code> or <code>0</code>)."
      },
      {
        type: "p",
        html: "<code>while True:</code> means \"keep repeating until I explicitly exit inside the loop.\" Two keywords control that flow: <strong><code>break</code></strong> leaves the loop immediately, while <strong><code>continue</code></strong> skips the rest of the <em>current</em> pass and jumps straight to the next pass."
      },
      { type: "break" },
      {
        type: "p",
        html: "To compute a sum or count across passes, use the <strong>accumulator pattern</strong>: create a starting variable like <code>total = 0</code> <em>before</em> the loop (if you put it inside, it resets to 0 on every pass!) and update it inside."
      },
      {
        type: "p",
        html: "Click <strong>Run</strong> below to see <code>continue</code> skip odd numbers and <code>break</code> stop at sentinel <code>6</code>:"
      },
      {
        type: "code",
        code: "n = 0\ntotal = 0\nwhile True:\n    n += 1\n    if n == 6:\n        break         # exit loop completely\n    if n % 2 != 0:\n        continue      # skip odd numbers, start next pass\n    total += n\nprint(\"Even sum below 6:\", total)"
      }
    ],
    task: {
      title: "Running Average with Noise Filter",
      prompt: "Read sensor readings until <code>\"done\"</code>, ignore negative readings, and print the average.",
      specs: [
        "Repeatedly read <code>raw = input().strip().lower()</code>.",
        "If <code>raw == \"done\"</code>, exit with <code>break</code>.",
        "Convert to <code>float</code>; if <code>&lt; 0</code>, skip with <code>continue</code>.",
        "After the loop, print <code>No data</code> if count is 0, else the average to 2 decimal places."
      ],
      examples: [
        { input: "10\n20\n-5\n30\ndone", output: "20.00" },
        { input: "-1\ndone", output: "No data" }
      ],
      usesInput: true,
      defaultSampleInputs: ["10", "20", "-5", "30", "done"],
      tests: [
        { label: "Valid + negative readings", inputs: ["10", "20", "-5", "30", "done"], expected: "20.00" },
        { label: "Decimal readings", inputs: ["4.5", "5.5", "8.0", "done"], expected: "6.00" },
        { label: "Only negative readings -> No data", inputs: ["-1", "-9", "done"], expected: "No data" },
        { label: "Immediate done -> No data", inputs: ["done"], expected: "No data" }
      ],
      astConstraints: [],
      hints: [
        "Check <code>if raw == \"done\": break</code> before calling <code>float(raw)</code>.",
        "Guard against division by zero with <code>if count == 0:</code> after the loop."
      ],
      solution: {
        code: "total = 0.0\ncount = 0\n\nwhile True:\n    raw = input().strip().lower()\n    if raw == \"done\":\n        break\n    val = float(raw)\n    if val < 0:\n        continue\n    total += val\n    count += 1\n\nif count == 0:\n    print(\"No data\")\nelse:\n    print(f\"{total / count:.2f}\")",
        explain: [
          "Testing for <code>\"done\"</code> before <code>float(raw)</code> avoids a <code>ValueError</code>."
        ]
      }
    },
    variant: {
      title: "Sum of Evens Until Zero",
      prompt: "Read integers until <code>0</code>, skip odd numbers, and print the sum of even numbers seen.",
      specs: [
        "Loop with <code>while True:</code> reading <code>n = int(input())</code>.",
        "Stop on <code>n == 0</code>, skip when <code>n % 2 != 0</code>, otherwise add to <code>total</code>."
      ],
      examples: [
        { input: "3\n4\n7\n10\n0", output: "14" }
      ],
      usesInput: true,
      defaultSampleInputs: ["3", "4", "7", "10", "0"],
      tests: [
        { label: "Mix of odd and even", inputs: ["3", "4", "7", "10", "0"], expected: "14" },
        { label: "Only odds before 0", inputs: ["1", "3", "0"], expected: "0" },
        { label: "Negative evens included", inputs: ["-4", "6", "5", "0"], expected: "2" }
      ],
      astConstraints: [],
      hints: [
        "Check <code>if n == 0: break</code> first, then <code>if n % 2 != 0: continue</code>."
      ],
      solution: {
        code: "total = 0\nwhile True:\n    n = int(input())\n    if n == 0:\n        break\n    if n % 2 != 0:\n        continue\n    total += n\nprint(total)",
        explain: [
          "Checking <code>n == 0</code> first exits cleanly on the sentinel."
        ]
      }
    }
  },

  {
    id: "3.3",
    chapterId: "ch3",
    number: "3.3",
    title: "for Loops & range()",
    pin: "<code>for x in sequence:</code> · <code>range(start, stop, step)</code>",
    body: [
      {
        type: "p",
        html: "<strong>Why do we have <code>for</code> loops when <code>while</code> loops already exist?</strong> With <code>while</code>, you have to create a counter, check it, and remember to increment it yourself. When you already have a known sequence of items — a range of numbers, characters in text, or items in a list — a <strong><code>for</code> loop</strong> steps through them automatically, one item per pass."
      },
      {
        type: "p",
        html: "To loop over numbers, pair <code>for</code> with <code>range(...)</code>. Notice that <code>range(5)</code> starts at <code>0</code> and stops <em>before</em> <code>5</code>, giving exactly 5 numbers (<code>0, 1, 2, 3, 4</code>) — matching how Python numbers positions starting from 0:"
      },
      {
        type: "table",
        headers: ["Call", "Numbers produced", "Rule"],
        rows: [
          ["range(5)", "0, 1, 2, 3, 4", "Starts at 0, stops before 5 (5 numbers)"],
          ["range(1, 6)", "1, 2, 3, 4, 5", "Starts at 1, stops before 6"],
          ["range(0, 10, 2)", "0, 2, 4, 6, 8", "Steps by +2"],
          ["range(5, 0, -1)", "5, 4, 3, 2, 1", "Counts down, stops before 0"]
        ]
      },
      { type: "break" },
      {
        type: "p",
        html: "Because <code>range()</code> stops one before the end value, it is easy to be off by one. Test your intuition below:"
      },
      {
        type: "predict",
        question: "What is the last number printed by this loop?",
        code: "for i in range(1, 5):\n    print(i)",
        options: ["3", "4", "5", "6"],
        correctIndex: 1,
        explanation: "<code>range(start, stop)</code> includes <code>start</code> (1) and stops one before <code>stop</code> (4). To include <code>n</code>, always write <code>range(1, n + 1)</code>."
      },
      {
        type: "p",
        html: "A <code>for</code> loop also steps directly through a string, handing you one character per pass. When you only want to repeat an action <code>n</code> times without using the counter variable, Python programmers conventionally name it <code>_</code> (<code>for _ in range(3):</code>):"
      },
      {
        type: "code",
        code: "for ch in \"SUN\":\n    print(ch)"
      }
    ],
    task: {
      title: "Sum of Multiples",
      prompt: "Find the sum of all integers from <code>1</code> to <code>n</code> (inclusive) divisible by <code>3</code> or <code>5</code>.",
      specs: [
        "Read a positive integer <code>n</code>.",
        "Loop over <code>range(1, n + 1)</code>.",
        "Add each number divisible by <code>3</code> or <code>5</code> once to <code>total</code>, then print <code>total</code>."
      ],
      examples: [
        { input: "10", output: "33" },
        { input: "15", output: "60" }
      ],
      usesInput: true,
      defaultSampleInputs: ["10"],
      tests: [
        { label: "n = 10 -> 33", inputs: ["10"], expected: "33" },
        { label: "n = 15 (15 counted once) -> 60", inputs: ["15"], expected: "60" },
        { label: "n = 2 -> 0", inputs: ["2"], expected: "0" },
        { label: "n = 100 -> 2418", inputs: ["100"], expected: "2418" }
      ],
      astConstraints: [
        { kind: "require_node", node: "For", message: "Use a for loop with range()." }
      ],
      hints: [
        "Use <code>range(1, n + 1)</code> to include <code>n</code>.",
        "One <code>if i % 3 == 0 or i % 5 == 0:</code> avoids double-counting multiples of 15."
      ],
      solution: {
        code: "n = int(input())\ntotal = 0\n\nfor i in range(1, n + 1):\n    if i % 3 == 0 or i % 5 == 0:\n        total += i\n\nprint(total)",
        explain: [
          "<code>range(1, n + 1)</code> includes <code>n</code>, and <code>or</code> counts numbers like 15 once."
        ]
      }
    },
    variant: {
      title: "Character Counter",
      prompt: "Count how many times a target letter appears in a string, ignoring capitalization.",
      specs: [
        "Read <code>text</code> and <code>target</code>, lowercase both, loop <code>for ch in text:</code>, and print the count."
      ],
      examples: [
        { input: "Astronomy\no", output: "2" }
      ],
      usesInput: true,
      defaultSampleInputs: ["Astronomy", "o"],
      tests: [
        { label: "Astronomy, 'o' -> 2", inputs: ["Astronomy", "o"], expected: "2" },
        { label: "Mississippi, 'S' -> 4", inputs: ["Mississippi", "S"], expected: "4" },
        { label: "Python, 'z' -> 0", inputs: ["Python", "z"], expected: "0" }
      ],
      astConstraints: [
        { kind: "require_node", node: "For", message: "Use a for loop to scan each character." }
      ],
      hints: [
        "Lowercase both strings once before looping <code>for ch in text:</code>."
      ],
      solution: {
        code: "text = input().lower()\ntarget = input().lower()\ncount = 0\n\nfor ch in text:\n    if ch == target:\n        count += 1\n\nprint(count)",
        explain: [
          "Looping over a string yields one character per pass."
        ]
      }
    }
  },

  {
    id: "3.4",
    chapterId: "ch3",
    number: "3.4",
    title: "Tracking Extremes with None",
    pin: "<code>best = None</code> · <code>if best is None or x &gt; best:</code>",
    body: [
      {
        type: "p",
        html: "<strong>Why can you not just start <code>high = 0</code> when finding a maximum?</strong> Suppose all your measurements are winter temperatures below zero (<code>-12.5, -3.0, -8.2</code>). None of them is greater than <code>0</code>, so your program would falsely report <code>0</code> as the highest temperature!"
      },
      {
        type: "p",
        html: "To represent \"no value recorded yet\" without picking a fake number, Python provides a special value called <strong><code>None</code></strong>. Because there is only one <code>None</code> object in Python, always check for it with <code>is None</code> or <code>is not None</code>."
      },
      { type: "break" },
      {
        type: "p",
        html: "On the very first reading, <code>high is None</code> is <code>True</code>, so short-circuit <code>or</code> accepts that first value immediately without trying to compare <code>temp &gt; None</code>. Every later reading compares normally against <code>high</code>:"
      },
      {
        type: "code",
        code: "high = None\nfor temp in [-12.5, -3.0, -8.2]:\n    if high is None or temp > high:\n        high = temp\nprint(\"Highest:\", high)"
      }
    ],
    task: {
      title: "Temperature High & Low",
      prompt: "Read <code>n</code> temperatures and report both the minimum and maximum.",
      specs: [
        "Read an integer <code>n</code> (at least 1), followed by <code>n</code> floats.",
        "Start <code>low = None</code> and <code>high = None</code> so negative-only data works.",
        "Print <code>Min: &lt;low&gt; | Max: &lt;high&gt;</code> with 1 decimal place each."
      ],
      examples: [
        { input: "4\n-12.5\n-3.0\n-8.2\n-1.4", output: "Min: -12.5 | Max: -1.4" }
      ],
      usesInput: true,
      defaultSampleInputs: ["4", "-12.5", "-3.0", "-8.2", "-1.4"],
      tests: [
        { label: "All negative temperatures", inputs: ["4", "-12.5", "-3.0", "-8.2", "-1.4"], expected: "Min: -12.5 | Max: -1.4" },
        { label: "Positive temperatures", inputs: ["3", "22.0", "18.5", "25.3"], expected: "Min: 18.5 | Max: 25.3" },
        { label: "Single measurement", inputs: ["1", "-40.0"], expected: "Min: -40.0 | Max: -40.0" }
      ],
      astConstraints: [],
      hints: [
        "Use two separate <code>if</code> statements (not <code>elif</code>) so the first reading sets both <code>low</code> and <code>high</code>.",
        "<pre>if low is None or temp &lt; low:\n    low = temp\nif high is None or temp &gt; high:\n    high = temp</pre>"
      ],
      solution: {
        code: "n = int(input())\nlow = None\nhigh = None\n\nfor _ in range(n):\n    temp = float(input())\n    if low is None or temp < low:\n        low = temp\n    if high is None or temp > high:\n        high = temp\n\nprint(f\"Min: {low:.1f} | Max: {high:.1f}\")",
        explain: [
          "The variable name <code>_</code> signals \"repeat <code>n</code> times without needing the index\".",
          "Two separate <code>if</code> blocks initialize both extremes on the first pass."
        ]
      }
    },
    variant: {
      title: "First Negative Position",
      prompt: "Scan <code>n</code> integers and print the 1-based position of the first negative number, or <code>None</code> if none appear.",
      specs: [
        "Read <code>n</code>, then <code>n</code> integers.",
        "Track <code>first_pos = None</code> and record <code>pos</code> only when <code>val &lt; 0 and first_pos is None</code>."
      ],
      examples: [
        { input: "4\n5\n0\n-3\n-8", output: "3" },
        { input: "3\n1\n2\n3", output: "None" }
      ],
      usesInput: true,
      defaultSampleInputs: ["4", "5", "0", "-3", "-8"],
      tests: [
        { label: "First negative at position 3", inputs: ["4", "5", "0", "-3", "-8"], expected: "3" },
        { label: "All non-negative -> None", inputs: ["3", "1", "2", "3"], expected: "None" },
        { label: "Negative at position 1", inputs: ["2", "-5", "10"], expected: "1" }
      ],
      astConstraints: [],
      hints: [
        "Loop <code>for pos in range(1, n + 1):</code> and guard assignment with <code>first_pos is None</code>."
      ],
      solution: {
        code: "n = int(input())\nfirst_pos = None\n\nfor pos in range(1, n + 1):\n    val = int(input())\n    if val < 0 and first_pos is None:\n        first_pos = pos\n\nprint(first_pos)",
        explain: [
          "Checking <code>first_pos is None</code> preserves the first negative position while reading remaining lines."
        ]
      }
    }
  },

  {
    id: "3.5",
    chapterId: "ch3",
    number: "3.5",
    title: "Nested Loops & Patterns",
    pin: "Outer loop = rows · inner loop runs start-to-finish on every row",
    body: [
      {
        type: "p",
        html: "<strong>Why put one loop inside another?</strong> Whenever your problem has two dimensions — rows and columns of a table, coordinates on a grid, or comparing every pair of items — a single loop can only walk one direction at a time."
      },
      {
        type: "p",
        html: "In a <strong>nested loop</strong>, the inner loop runs completely from start to finish on <em>every single step</em> of the outer loop. Click <strong>Run</strong> to watch <code>row</code> stay at <code>1</code> while <code>col</code> runs <code>1, 2, 3</code>:"
      },
      {
        type: "code",
        code: "for row in range(1, 4):\n    line = \"\"\n    for col in range(1, 4):\n        line += f\"({row},{col}) \"\n    print(line)"
      },
      { type: "break" },
      {
        type: "p",
        html: "Notice two details: <code>line = \"\"</code> is reset at the start of each outer row so rows do not pile onto each other, and <code>print(line)</code> is indented inside the outer loop (after the inner loop finishes). You can also repeat a character with <code>*</code> (<code>\"#\" * 4</code> is <code>\"####\"</code>)."
      }
    ],
    task: {
      title: "Multiplication Grid",
      prompt: "Print an <code>n × n</code> multiplication table with space-separated values on each row using nested <code>for</code> loops.",
      specs: [
        "Read a positive integer <code>n</code>.",
        "Loop rows <code>r</code> from <code>1</code> to <code>n</code> (outer loop) and columns <code>c</code> from <code>1</code> to <code>n</code> (inner loop).",
        "Build each row with single spaces between products (no trailing space), then print the row."
      ],
      examples: [
        { input: "3", output: "1 2 3\n2 4 6\n3 6 9" }
      ],
      usesInput: true,
      defaultSampleInputs: ["3"],
      tests: [
        { label: "n = 1", inputs: ["1"], expected: "1" },
        { label: "n = 3", inputs: ["3"], expected: "1 2 3\n2 4 6\n3 6 9" },
        { label: "n = 4", inputs: ["4"], expected: "1 2 3 4\n2 4 6 8\n3 6 9 12\n4 8 12 16" }
      ],
      astConstraints: [
        { kind: "require_node", node: "For", message: "Use nested for loops to build each row." }
      ],
      hints: [
        "Reset <code>line = \"\"</code> at the start of each outer row loop.",
        "Inside the inner loop over <code>c</code>, add a space before <code>str(r * c)</code> only when <code>c &gt; 1</code>."
      ],
      solution: {
        code: "n = int(input())\n\nfor r in range(1, n + 1):\n    line = \"\"\n    for c in range(1, n + 1):\n        if c > 1:\n            line += \" \"\n        line += str(r * c)\n    print(line)",
        explain: [
          "The outer loop runs once per row while the inner loop walks every column in that row; adding a space only when <code>c &gt; 1</code> avoids trailing spaces."
        ]
      }
    },
    variant: {
      title: "Right-Aligned Staircase",
      prompt: "Draw a right-aligned staircase of <code>#</code> blocks with the given height.",
      specs: [
        "Read a positive integer <code>height</code>.",
        "For each row <code>r</code> from <code>1</code> to <code>height</code>, print <code>height - r</code> spaces followed by <code>r</code> hashes (<code>#</code>)."
      ],
      examples: [
        { input: "3", output: "  #\n ##\n###" }
      ],
      usesInput: true,
      defaultSampleInputs: ["4"],
      tests: [
        { label: "height = 1", inputs: ["1"], expected: "#" },
        { label: "height = 3", inputs: ["3"], expected: "  #\n ##\n###" },
        { label: "height = 4", inputs: ["4"], expected: "   #\n  ##\n ###\n####" }
      ],
      astConstraints: [
        { kind: "require_node", node: "For", message: "Use a for loop to print each row." }
      ],
      hints: [
        "Loop <code>for r in range(1, height + 1):</code>.",
        "Print <code>\" \" * (height - r) + \"#\" * r</code>."
      ],
      solution: {
        code: "height = int(input())\n\nfor r in range(1, height + 1):\n    print(\" \" * (height - r) + \"#\" * r)",
        explain: [
          "Row <code>r</code> places <code>height - r</code> spaces before <code>r</code> blocks, aligning the right edge."
        ]
      }
    }
  },

  {
    id: "3.6",
    chapterId: "ch3",
    number: "3.6",
    title: "Smart Number Guessing Game",
    isMiniProgram: true,
    pin: "<code>random.randint(1, 100)</code> (both 1 and 100 inclusive)",
    body: [
      {
        type: "p",
        html: "Combine <code>random.randint(1, 100)</code> (unlike <code>range(1, 100)</code>, <code>randint</code> includes both endpoints 1 and 100), a <code>while True:</code> loop, and counters to build a <strong>Smart Number Guessing Game</strong>."
      },
      {
        type: "p",
        html: "On <strong>Run</strong>, clear the <code>input():</code> box to play live turn-by-turn against a fresh random secret number right in the Output panel (or pre-fill guesses like <code>50 | 75 | 63</code>). On <strong>Check</strong>, PyForge verifies your feedback, counter, and ratings."
      }
    ],
    task: {
      title: "Smart Number Guessing Game",
      prompt: "Pick a secret integer from 1 to 100, guide the player with hints until they guess it, and rate their score.",
      specs: [
        "Import <code>random</code> and pick <code>secret = random.randint(1, 100)</code>.",
        "Initialize <code>tries = 0</code> and loop reading integer guesses with <code>int(input())</code>, incrementing <code>tries</code> on each guess.",
        "If <code>guess &lt; secret</code>, print <code>Too low</code>; if <code>guess &gt; secret</code>, print <code>Too high</code>.",
        "When <code>guess == secret</code>, print <code>Correct in &lt;tries&gt; tries!</code>, then on the next line print a rating: <code>Rating: Sharp</code> (<code>tries &lt;= 5</code>), <code>Rating: Solid</code> (<code>tries &lt;= 8</code>), or <code>Rating: Keep practicing</code> (<code>&gt; 8</code>), then <code>break</code>."
      ],
      examples: [
        { input: "50\n75\n63", output: "Too low\nToo high\nCorrect in 3 tries!\nRating: Sharp" }
      ],
      usesInput: true,
      defaultSampleInputs: ["50", "75", "63"],
      tests: [
        {
          label: "Secret 63 found in 3 tries -> Sharp",
          inputs: ["50", "75", "63"],
          mockRandint: [63],
          expected: "Too low\nToo high\nCorrect in 3 tries!\nRating: Sharp"
        },
        {
          label: "Secret 10 found on try 1 -> Sharp",
          inputs: ["10"],
          mockRandint: [10],
          expected: "Correct in 1 tries!\nRating: Sharp"
        },
        {
          label: "Found in 6 tries -> Solid",
          inputs: ["50", "25", "12", "18", "21", "20"],
          mockRandint: [20],
          expected: "Too high\nToo high\nToo low\nToo low\nToo high\nCorrect in 6 tries!\nRating: Solid"
        },
        {
          label: "Found in 9 tries -> Keep practicing",
          inputs: ["1", "2", "3", "4", "5", "6", "7", "8", "9"],
          mockRandint: [9],
          expected: "Too low\nToo low\nToo low\nToo low\nToo low\nToo low\nToo low\nToo low\nCorrect in 9 tries!\nRating: Keep practicing"
        }
      ],
      astConstraints: [
        { kind: "require_call", name: "randint", message: "Use random.randint(1, 100) to choose the secret number." },
        { kind: "require_node", node: "While", message: "Use a while loop to read guesses until the player wins." }
      ],
      hints: [
        "Set <code>secret = random.randint(1, 100)</code> and <code>tries = 0</code> before the loop.",
        "Inside <code>while True:</code>, read <code>guess = int(input())</code> and increment <code>tries += 1</code> right away.",
        "Use <code>if guess &lt; secret:</code> / <code>elif guess &gt; secret:</code> / <code>else:</code> (print win + rating, then <code>break</code>)."
      ],
      solution: {
        code: "import random\n\nsecret = random.randint(1, 100)\ntries = 0\n\nwhile True:\n    guess = int(input())\n    tries += 1\n    if guess < secret:\n        print(\"Too low\")\n    elif guess > secret:\n        print(\"Too high\")\n    else:\n        print(f\"Correct in {tries} tries!\")\n        if tries <= 5:\n            print(\"Rating: Sharp\")\n        elif tries <= 8:\n            print(\"Rating: Solid\")\n        else:\n            print(\"Rating: Keep practicing\")\n        break",
        explain: [
          "By binary search, any number from 1 to 100 can always be found in at most 7 guesses (2^7 = 128)."
        ]
      }
    },
    variant: null
  },

  /* ------------------------------------------------------------------ 3.7 Chapter review */
  {
    id: "3.7",
    chapterId: "ch3",
    number: "3.7",
    title: "Chapter 3 Review",
    body: [],
    task: {
      title: "Collatz Steps",
      prompt: "Start from a positive whole number and repeat one rule until the number reaches 1. Count the steps.",
      specs: [
        "Read one positive whole number <code>n</code> with <code>input()</code>.",
        "Rule: if <code>n</code> is even, replace it with <code>n // 2</code>; if it is odd, replace it with <code>3 * n + 1</code>.",
        "Print how many times the rule was applied before <code>n</code> became 1. For <code>n = 1</code> the answer is <code>0</code>."
      ],
      starterCode: "",
      usesInput: true,
      defaultSampleInputs: [
        "6"
      ],
      examples: [
        {
          input: "6",
          output: "8"
        }
      ],
      tests: [
        {
          label: "n = 6",
          inputs: [
            "6"
          ],
          expected: "8"
        },
        {
          label: "n = 1",
          inputs: [
            "1"
          ],
          expected: "0"
        },
        {
          label: "n = 7",
          inputs: [
            "7"
          ],
          expected: "16"
        },
        {
          label: "n = 27",
          inputs: [
            "27"
          ],
          expected: "111"
        }
      ],
      astConstraints: [],
      hints: [
        "You do not know in advance how many steps there will be, so a <code>while</code> loop fits better than <code>for</code>.",
        "Loop while <code>n != 1</code>. Inside, apply the rule once and add 1 to a counter."
      ],
      solution: {
        code: "n = int(input())\nsteps = 0\nwhile n != 1:\n    if n % 2 == 0:\n        n = n // 2\n    else:\n        n = 3 * n + 1\n    steps += 1\nprint(steps)",
        explain: [
          "6 goes 3, 10, 5, 16, 8, 4, 2, 1: eight applications of the rule."
        ]
      }
    },
    variant: {
      title: "Numbers Until done",
      prompt: "Keep reading numbers until the user types <code>done</code>, then report on them.",
      specs: [
        "Read lines with <code>input()</code> until a line equals <code>done</code>, ignoring surrounding spaces and letter case (so <code> Done </code> also stops).",
        "Every other line is a number; convert it with <code>float()</code>.",
        "Then print three lines: <code>Count: &lt;n&gt;</code>, <code>Average: &lt;value&gt;</code> and <code>Max: &lt;value&gt;</code>, with both values to 2 decimal places.",
        "If no numbers were entered, print only <code>No numbers</code>."
      ],
      starterCode: "",
      usesInput: true,
      defaultSampleInputs: [
        "4",
        "1",
        "7",
        "done"
      ],
      examples: [
        {
          input: "4\n1\n7\ndone",
          output: "Count: 3\nAverage: 4.00\nMax: 7.00"
        }
      ],
      tests: [
        {
          label: "4, 1, 7",
          inputs: [
            "4",
            "1",
            "7",
            "done"
          ],
          expected: "Count: 3\nAverage: 4.00\nMax: 7.00"
        },
        {
          label: "Only negative numbers",
          inputs: [
            "-2",
            "-5",
            "done"
          ],
          expected: "Count: 2\nAverage: -3.50\nMax: -2.00"
        },
        {
          label: "Nothing entered",
          inputs: [
            "done"
          ],
          expected: "No numbers"
        },
        {
          label: "Stop word with spaces and capitals",
          inputs: [
            "3",
            " Done "
          ],
          expected: "Count: 1\nAverage: 3.00\nMax: 3.00"
        }
      ],
      astConstraints: [],
      hints: [
        "Use <code>while True:</code> and <code>break</code> when the cleaned line is <code>done</code>.",
        "Keep a running <code>total</code> and <code>count</code>. Start <code>largest</code> at <code>None</code>, so the first number always replaces it; starting at 0 fails when every number is negative."
      ],
      solution: {
        code: "total = 0\ncount = 0\nlargest = None\nwhile True:\n    line = input()\n    if line.strip().lower() == \"done\":\n        break\n    x = float(line)\n    total += x\n    count += 1\n    if largest is None or x > largest:\n        largest = x\nif count == 0:\n    print(\"No numbers\")\nelse:\n    print(f\"Count: {count}\")\n    print(f\"Average: {total / count:.2f}\")\n    print(f\"Max: {largest:.2f}\")",
        explain: [
          "Checking <code>count == 0</code> before dividing avoids a <code>ZeroDivisionError</code>."
        ]
      }
    }
  }
];
