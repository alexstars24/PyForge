/* Chapter 3: Loops (Lessons 3.1–3.5 + 3.6 Mini-Program) */

export const CH3_LESSONS = [
  {
    id: "3.1",
    chapterId: "ch3",
    number: "3.1",
    title: "while Loops & Loop State",
    body: [
      {
        type: "p",
        html: "An <code>if</code> block runs at most once. When you need to repeat an action until a condition becomes <code>False</code>, use a <code>while</code> loop: after running the indented body (one <strong>iteration</strong>), Python jumps back to the top and tests the condition again."
      },
      {
        type: "syntax",
        title: "Three parts of a while loop",
        code: "count = 1\nwhile count <= 3:\n    print(count)\n    count += 1",
        items: [
          ["while condition:", "Keeps repeating the indented block while condition is True."],
          ["Update inside", "If the loop never changes the variable in condition, it runs forever."]
        ]
      },
      {type: "code", code: "lap = 1\nwhile lap <= 2:\n    print(lap)\n    lap += 1\nprint(\"Done\")"},
      {
        type: "p",
        html: "Step by step: <code>1 &lt;= 2</code> is <code>True</code> → prints <code>1</code> and updates <code>lap</code> to <code>2</code>. Next check: <code>2 &lt;= 2</code> is <code>True</code> → prints <code>2</code> and updates <code>lap</code> to <code>3</code>. Next check: <code>3 &lt;= 2</code> is <code>False</code> → exits the loop and prints <code>Done</code>."
      },
      {type: "break"},
      {
        type: "p",
        html: "A <code>while</code> loop checks its condition <em>before</em> every pass—so if the condition is already <code>False</code> at the start (for example, <code>n = 0.5</code> below), the body runs zero times. Conversely, if the condition never becomes <code>False</code>, the loop runs forever (click <strong>Stop</strong> to interrupt)."
      },
      {
        type: "code",
        code: "n = 20\nsteps = 0\nwhile n >= 1:\n    n = n / 2\n    steps += 1\nprint(\"Steps:\", steps, \"Final:\", n)"
      },
      {
        type: "p",
        html: "On the first pass, <code>n</code> is <code>20</code> (<code>&gt;= 1</code>), so the body halves it to <code>10.0</code> and increments <code>steps</code> to <code>1</code>. Python keeps repeating until <code>n</code> drops below <code>1</code>."
      },
      {type: "break"},
      {
        type: "p",
        html: "At the top of each pass, the condition sees the value left by the previous pass. Here is the end of the same run. Each row starts before the test."
      },
      {
        type: "table",
        headers: ["n before test", "n >= 1", "n after body", "steps after body"],
        rows: [
          ["5.0", "True", "2.5", "3"],
          ["2.5", "True", "1.25", "4"],
          ["1.25", "True", "0.625", "5"],
          ["0.625", "False", "skipped", "5 (unchanged)"]
        ]
      },
      {
        type: "p",
        html: "The final test fails. The loop body has run five times even though Python tested the condition six times."
      },
      {
        type: "p",
        html: "For numbers, <code>n -= 1</code> means <code>n = n - 1</code>. Likewise, <code>n *= 2</code> assigns twice the current value. Both update the value used in the next test."
      }
    ],
    task: {
      title: "Rocket Countdown",
      prompt: "Count down to a rocket launch.",
      specs: [
        "Input: one positive integer <code>n</code>.",
        "Print the numbers from <code>n</code> down to 1, one per line, followed by <code>Liftoff!</code> on its own line."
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
      astConstraints: [],
      syntax: "lap = 1\nwhile lap <= 3:\n    print(lap)\n    lap += 1",
      syntaxNote: "The indented lines repeat for laps 1, 2 and 3. At 4 the condition becomes false.",
      syntaxOutput: "1\n2\n3",
      reflection: [
        "Which line would repeat forever if the counter never changed?",
        "With a positive starting count, the test would stay true and the same number would keep appearing."
      ],
      hints: [
        "Put <code>print(\"Liftoff!\")</code> outside the loop (unindented) so it prints once after the countdown finishes."
      ],
      solution: {
        code: "n = int(input())\n\nwhile n > 0:\n    print(n)\n    n -= 1\n\nprint(\"Liftoff!\")",
        explain: [
          "With <code>n = 2</code> the loop prints 2, then 1. Subtraction leaves 0, so the next test fails.",
          "The final message has no indentation. It runs once even if the loop body never runs."
        ]
      }
    },
    variant: {
      title: "Doubling Until Target",
      prompt: "Read a starting value and a target, then print how many times you must double the value to reach or exceed the target.",
      specs: [
        "Input (2 lines): <code>start</code> and <code>target</code> (both positive floats).",
        "Repeatedly multiply the value by 2 until it is <code>&gt;= target</code>, and print the number of doublings. If <code>start &gt;= target</code> already, print <code>0</code>."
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
      syntax: "value = float(input())\nwhile value < 10:\n    value *= 2\nprint(value)",
      syntaxNote: "<code>*= 2</code> doubles <code>value</code> on each pass until it reaches or passes 10.",
      syntaxInputs: ["3"],
      syntaxOutput: "12.0",
      hints: [
        "Start a counter at <code>0</code> and loop <code>while value &lt; target:</code>—if <code>value</code> is already <code>&gt;= target</code>, the loop runs zero times and prints <code>0</code>."
      ],
      solution: {
        code: "value = float(input())\ntarget = float(input())\ncount = 0\n\nwhile value < target:\n    value *= 2\n    count += 1\n\nprint(count)",
        explain: [
          "Starting at 3 with target 10 gives <code>3 → 6 → 12</code>. Two changes mean two doublings.",
          "The starting value costs no steps. If it already reaches the target, the count stays at zero."
        ]
      }
    }
  },

  {
    id: "3.2",
    chapterId: "ch3",
    number: "3.2",
    title: "Sentinel Loops, break & continue",
    body: [
      {
        type: "p",
        html: "When you do not know in advance how many lines the user will enter, use a <strong>sentinel loop</strong>: repeat with <code>while True:</code> until the user enters a special stop value (the <em>sentinel</em>, such as <code>\"end\"</code>)."
      },
      {
        type: "p",
        html: "Two keywords control execution inside any loop: <strong><code>break</code></strong> exits the loop immediately, while <strong><code>continue</code></strong> skips the rest of the current pass and jumps back to the top for the next pass."
      },
      {
        type: "syntax",
        title: "Sentinel loop with break & continue",
        code: "while True:\n    line = input()\n    if line == \"end\":\n        break\n    if skip_condition:\n        continue\n    process(line)",
        items: [
          ["while True:", "Repeats until a break statement inside exits the loop."],
          ["break", "Jumps straight past the loop."],
          ["continue", "Skips the remaining lines in this pass and starts the next pass."]
        ]
      },
      {
        type: "code",
        code: "while True:\n    line = input()\n    if line == \"end\":\n        break\n    print(float(line) * 2)",
        inputs: ["3", "end"]
      },
      {
        type: "p",
        html: "Check for the sentinel <em>before</em> converting to a number: typing <code>3</code> skips the <code>if</code> and prints <code>6.0</code>; typing <code>end</code> hits <code>break</code> and exits immediately, so Python never tries <code>float(\"end\")</code> (which would crash with <code>ValueError</code>)."
      },
      {type: "break"},
      {
        type: "p",
        html: "To compute a sum or count across passes, use the <strong>accumulator pattern</strong>: create a starting variable such as <code>total = 0</code> <em>before</em> the loop and update it inside. Putting <code>total = 0</code> inside the loop would reset it on every pass."
      },
      {
        type: "p",
        html: "Click <strong>Run</strong> below to see <code>continue</code> skip odd numbers and <code>break</code> stop at sentinel <code>6</code>:"
      },
      {
        type: "code",
        code: "n = 0\ntotal = 0\nwhile True:\n    n += 1\n    if n == 6:\n        break         # exit loop completely\n    if n % 2 != 0:\n        continue      # skip odd numbers, start next pass\n    total += n\nprint(\"Even sum below 6:\", total)"
      },
      {
        type: "p",
        html: "At 1, <code>continue</code> skips the addition. At 2, execution reaches <code>total += n</code>, so the total becomes 2. At 4 it becomes 6. When <code>n</code> itself reaches 6, <code>break</code> exits before any addition."
      },
      {type: "break"},
      {
        type: "p",
        html: "Track just the lines that can change <code>total</code>. A skipped pass and a stopped loop can leave the same total but lead to different next lines."
      },
      {
        type: "predict",
        question: "What does this print?",
        code: "total = 0\nn = 0\nwhile n < 5:\n    n += 1\n    if n == 2:\n        continue\n    if n == 4:\n        break\n    total += n\nprint(n, total)",
        options: ["4 4", "4 6", "5 9", "3 4"],
        correctIndex: 0,
        explanation: "1 and 3 contribute. At 2, <code>continue</code> goes back to the test. At 4, <code>break</code> goes straight to <code>print</code>."
      }
    ],
    task: {
      title: "Running Average with Noise Filter",
      prompt: "Read sensor values until \"done\", ignore negative numbers, and print the average of the valid readings.",
      specs: [
        "Input: one line at a time until <code>done</code> (ignore case and outer spaces on <code>done</code>). Every other line is a number (float).",
        "Skip numbers <code>&lt; 0</code>; include all numbers <code>&gt;= 0</code> (0 is valid). Print the average to exactly 2 decimal places, or <code>No data</code> if there were no valid readings."
      ],
      examples: [
        { input: "10\n20\n-5\n30\ndone", output: "20.00" },
        { input: "-1\ndone", output: "No data" }
      ],
      usesInput: true,
      defaultSampleInputs: ["10", "20", "-5", "30", "done"],
      tests: [
        {label: "Valid + negative readings", inputs: ["10", "20", "-5", "30", "done"], expected: "20.00"},
        {label: "Decimal readings", inputs: ["4.5", "5.5", "8.0", "done"], expected: "6.00"},
        {label: "Only negative readings -> No data", inputs: ["-1", "-9", "done"], expected: "No data"},
        {label: "Immediate done -> No data", inputs: ["done"], expected: "No data"},
        {label: "A zero is still a measurement", inputs: ["0", "-2", "8", " done "], expected: "4.00"}
      ],
      astConstraints: [],
      syntax: "while True:\n    word = input()\n    if word == \"end\":\n        break\n    if word == \"skip\":\n        continue\n    print(word)",
      syntaxNote: "<code>break</code> exits the loop. <code>continue</code> jumps to the next pass.",
      syntaxInputs: ["skip", "blue", "end"],
      syntaxOutput: "blue",
      reflection: [
        "Does an average of zero mean no readings were accepted?",
        "No. A valid zero contributes one reading. No readings means the divisor itself is zero."
      ],
      hints: [
        "Check for <code>\"done\"</code> before calling <code>float(...)</code>, skip values <code>&lt; 0</code> with <code>continue</code> (keep <code>0</code>!), and guard against <code>count == 0</code> before dividing."
      ],
      solution: {
        code: "total = 0.0\ncount = 0\n\nwhile True:\n    raw = input().strip().lower()\n    if raw == \"done\":\n        break\n    val = float(raw)\n    if val < 0:\n        continue\n    total += val\n    count += 1\n\nif count == 0:\n    print(\"No data\")\nelse:\n    print(f\"{total / count:.2f}\")",
        explain: [
          "For <code>4, -1, 0, done</code>, the negative reading changes neither total nor count. Zero is valid, leaving total 4 and count 2.",
          "The average is <code>2.00</code>. If nothing qualified, the separate empty case avoids division by zero."
        ]
      }
    },
    variant: {
      title: "Sum of Evens Until Zero",
      prompt: "Find the sum of the even integers before the first zero.",
      specs: [
        "Input: one integer per line, ending with <code>0</code>. Negative values are allowed.",
        "Print one integer. If there are no even numbers before the zero, print <code>0</code>."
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
      syntax: "while True:\n    word = input()\n    if word == \"end\":\n        break\n    if word == \"skip\":\n        continue\n    print(word)",
      syntaxNote: "<code>break</code> exits the loop. <code>continue</code> jumps to the next pass.",
      syntaxInputs: ["skip", "blue", "end"],
      syntaxOutput: "blue",
      hints: [
        "Check <code>if n == 0: break</code> before testing whether <code>n</code> is even, so <code>0</code> stops the loop cleanly."
      ],
      solution: {
        code: "total = 0\nwhile True:\n    n = int(input())\n    if n == 0:\n        break\n    if n % 2 != 0:\n        continue\n    total += n\nprint(total)",
        explain: [
          "For <code>2, 3, 4, 0</code>, only 2 and 4 contribute, giving 6.",
          "Zero is even, but here it means stop. The program must not request another line after it."
        ]
      }
    }
  },

  {
    id: "3.3",
    chapterId: "ch3",
    number: "3.3",
    title: "for Loops & range()",
    body: [
      {
        type: "p",
        html: "When you want to repeat a fixed number of times or visit each item in a sequence, use a <code>for</code> loop—Python updates the loop variable automatically on every pass. Here <code>range(3)</code> supplies <code>0</code>, <code>1</code>, and <code>2</code> in turn:"
      },
      {
        type: "syntax",
        title: "for loop & range()",
        code: "for i in range(stop):\nfor i in range(start, stop):\nfor i in range(start, stop, step):\nfor ch in text:",
        items: [
          ["for var in ...:", "Assigns each item in turn to var and runs the indented block."],
          ["stop excluded", "range(1, n + 1) is how you include n itself."]
        ]
      },
      {type: "code", code: "for i in range(3):\n    print(\"Round\", i)"},
      {
        type: "p",
        html: "With one number, <code>range(5)</code> counts from zero. With two, <code>range(1, 5)</code> starts at 1 instead. A third number is the step: the amount added each time. Stop before reaching or passing the endpoint."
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
      {type: "break"},
      {type: "p", html: "An endpoint can be easy to misread. Which numbers are actually visited here?"},
      {
        type: "predict",
        question: "What is the last number printed by this loop?",
        code: "for i in range(1, 5):\n    print(i)",
        options: ["3", "4", "5", "6"],
        correctIndex: 1,
        explanation: "<code>range(1, 5)</code> gives 1, 2, 3 and 4. The next value would be 5, which is excluded."
      },
      {
        type: "p",
        html: "The name after <code>for</code> receives each item automatically. A string supplies one character at a time. Here <code>ch</code> takes the values <code>\"S\"</code>, <code>\"U\"</code> and <code>\"N\"</code> in order. There is no counter to update yourself."
      },
      {type: "code", code: "for ch in \"SUN\":\n    print(ch)"},
      {
        type: "p",
        html: "When only the number of repeats matters, <code>for _ in range(3):</code> is still an ordinary loop. The underscore is a valid name. It signals that the body will not need the current number."
      }
    ],
    task: {
      title: "Sum of Multiples",
      prompt: "Find the sum of the integers from 1 through <code>n</code> that are divisible by 3 or 5.",
      specs: [
        "Input: a positive integer <code>n</code>. Include <code>n</code> if it qualifies.",
        "Print one sum. A number divisible by both counts only once."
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
      astConstraints: [],
      syntax: "for n in range(2, 8, 2):\n    print(n)",
      syntaxNote: "<code>range(start, stop, step)</code> gives <code>2</code>, <code>4</code>, <code>6</code> here. The stop value is excluded.",
      syntaxOutput: "2\n4\n6",
      reflection: ["How often should 15 count?", "Once. Both tests succeed, but 15 is still a single number."],
      hints: [
        "Loop with <code>range(1, n + 1)</code> to include <code>n</code>, and combine both divisibility tests with <code>or</code> in a single <code>if</code> so multiples of 15 are added only once."
      ],
      solution: {
        code: "n = int(input())\ntotal = 0\n\nfor i in range(1, n + 1):\n    if i % 3 == 0 or i % 5 == 0:\n        total += i\n\nprint(total)",
        explain: [
          "The stop value <code>n + 1</code> makes <code>n</code> the last number visited.",
          "At 15 both divisibility tests succeed, but there is just one addition inside the branch. Two separate additions would count 15 twice."
        ]
      }
    },
    variant: {
      title: "Character Counter",
      prompt: "How many times does a letter occur in a line of text?",
      specs: [
        "Input: the text on the first line and a single letter on the second.",
        "Print the count. Uppercase and lowercase forms of the letter count together."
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
      astConstraints: [],
      syntax: "for letter in \"AbC\":\n    print(letter.lower())",
      syntaxNote: "A loop over text visits one character at a time. This prints <code>a</code>, <code>b</code>, <code>c</code>.",
      syntaxOutput: "a\nb\nc",
      hints: [
        "Convert both the text and target letter with <code>.lower()</code> before looping through the characters."
      ],
      solution: {
        code: "text = input().lower()\ntarget = input().lower()\ncount = 0\n\nfor ch in text:\n    if ch == target:\n        count += 1\n\nprint(count)",
        explain: [
          "In <code>Banana</code>, the letter <code>A</code> matches three times after both inputs become lowercase.",
          "The count changes only on a match, so a missing letter leaves it at zero."
        ]
      }
    }
  },

  {
    id: "3.4",
    chapterId: "ch3",
    number: "3.4",
    title: "Tracking Extremes with None",
    body: [
      {
        type: "p",
        html: "Starting a maximum search with <code>high = 0</code> fails on negative data. Suppose all your measurements are winter temperatures below zero (<code>-12.5, -3.0, -8.2</code>): none is greater than <code>0</code>, so the program would falsely report <code>0</code> as the highest temperature."
      },
      {
        type: "p",
        html: "Use <code>None</code> to mean “no reading yet.” This is a special value, different from 0 and from the text <code>\"None\"</code>. Ask <code>high is None</code> before trying to compare two temperatures. Once a reading arrives it can replace <code>None</code>."
      },
      {type: "break"},
      {
        type: "p",
        html: "Putting <code>high is None</code> first makes the loop safe thanks to <code>or</code> short-circuiting (Lesson 2.3). On the first reading, <code>high is None</code> is <code>True</code>, so Python skips <code>temp &gt; high</code>—avoiding a <code>TypeError</code> from comparing a number with <code>None</code>—and saves the first temperature:"
      },
      {
        type: "syntax",
        title: "Safe extreme tracking with None",
        code: "best = None\nfor value in data:\n    if best is None or value > best:\n        best = value",
        items: [
          ["best = None", "Marks 'no reading seen yet' (works even if all values are negative)."],
          ["best is None", "Always test None with is / is not; put it first so or short-circuits."]
        ]
      },
      {
        type: "code",
        code: "high = None\nfor temp in [-12.5, -3.0, -8.2]:\n    if high is None or temp > high:\n        high = temp\nprint(\"Highest:\", high)"
      },
      {
        type: "table",
        headers: ["Reading", "Previous high", "Reason", "New high"],
        rows: [
          ["-12.5", "None", "First reading", "-12.5"],
          ["-3.0", "-12.5", "-3.0 > -12.5", "-3.0"],
          ["-8.2", "-3.0", "-8.2 < -3.0", "-3.0"]
        ]
      }
    ],
    task: {
      title: "Temperature High & Low",
      prompt: "Report the lowest and highest temperatures recorded.",
      specs: [
        "The first line is the number of readings, at least one. Each following line contains one temperature, possibly negative or decimal.",
        "Print <code>Min: &lt;low&gt; | Max: &lt;high&gt;</code> with exactly one decimal place for each value."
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
      syntax: "seat = None\nif seat is None:\n    seat = 0\nprint(seat)",
      syntaxNote: "<code>None</code> means no value yet. The number <code>0</code> is a real value.",
      syntaxOutput: "0",
      reflection: [
        "Can the first reading be both the high and the low?",
        "Yes. With only one value there is no larger or smaller value yet."
      ],
      hints: [
        "Initialize both <code>low = None</code> and <code>high = None</code> (never <code>0</code>, which fails when all temperatures are negative), and update each with <code>is None or ...</code>."
      ],
      solution: {
        code: "n = int(input())\nlow = None\nhigh = None\n\nfor _ in range(n):\n    temp = float(input())\n    if low is None or temp < low:\n        low = temp\n    if high is None or temp > high:\n        high = temp\n\nprint(f\"Min: {low:.1f} | Max: {high:.1f}\")",
        explain: [
          "The first reading sets both extremes. The <code>or</code> test stops at <code>is None</code> before comparing a number with <code>None</code>.",
          "With readings −8 and −3, the second updates only the high. Starting the high at zero would invent a reading."
        ]
      }
    },
    variant: {
      title: "First Negative Position",
      prompt: "Read a count n followed by n integers, and print the position of the first negative number.",
      specs: [
        "Input: line 1 is integer <code>n</code>, followed by <code>n</code> integers on separate lines (positions are numbered <code>1, 2, ..., n</code>).",
        "Print the 1-based position of the first number <code>&lt; 0</code>, or print <code>None</code> if every number is <code>&gt;= 0</code>."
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
      syntax: "seat = None\nif seat is None:\n    seat = 0\nprint(seat)",
      syntaxNote: "<code>None</code> means no value yet. The number <code>0</code> is a real value.",
      syntaxOutput: "0",
      hints: [
        "Store <code>first_pos = None</code> and record the 1-based position only when <code>val &lt; 0 and first_pos is None</code>, so later negatives do not overwrite it."
      ],
      solution: {
        code: "n = int(input())\nfirst_pos = None\n\nfor pos in range(1, n + 1):\n    val = int(input())\n    if val < 0 and first_pos is None:\n        first_pos = pos\n\nprint(first_pos)",
        explain: [
          "For <code>4, -2, -7</code>, the first negative is at position 2. The next negative cannot replace a position already recorded.",
          "The loop still reads the remaining lines. Without a negative, the initial <code>None</code> survives."
        ]
      }
    }
  },

  {
    id: "3.5",
    chapterId: "ch3",
    number: "3.5",
    title: "Nested Loops & Patterns",
    body: [
      {
        type: "p",
        html: "To process a 2D grid (rows and columns), place one loop inside another (a <strong>nested loop</strong>). The outer loop picks one <code>row</code>, and while <code>row</code> stays fixed, the inner loop runs through every <code>col</code> from start to finish:"
      },
      {
        type: "syntax",
        title: "Nested loops (indentation controls timing)",
        code: "for row in range(1, 4):\n    line = \"\"\n    for col in range(1, 4):\n        line += cell\n    print(line)",
        items: [
          ["8 spaces", "Runs for every (row, col) pair inside the inner loop."],
          ["4 spaces", "Lines aligned with the inner for run once per row."]
        ]
      },
      {
        type: "code",
        code: "for row in range(1, 4):\n    line = \"\"\n    for col in range(1, 4):\n        line += f\"({row},{col}) \"\n    print(line)"
      },
      {
        type: "p",
        html: "Because <code>line = \"\"</code> and <code>print(line)</code> are indented 4 spaces (aligned with the inner <code>for</code>), each row starts fresh and prints once after all 3 columns finish. Inside the inner loop (8 spaces), <code>line += ...</code> appends each cell onto the current row string."
      },
      {type: "break"},
      {
        type: "p",
        html: "Indentation decides how many times a statement runs. With <code>print(line)</code> at 4 spaces, it runs 3 times (once per row). Indenting it to 8 spaces would move it inside the inner loop and print 9 times (once per cell). For repeated characters, Python also supports string multiplication: <code>\"#\" * 4</code> produces <code>\"####\"</code>."
      },
      {
        type: "table",
        headers: ["row", "col values in order", "times print runs"],
        rows: [["1", "1, 2, 3", "1"], ["2", "1, 2, 3", "1"], ["3", "1, 2, 3", "1"]]
      },
      {
        type: "predict",
        question: "What does this print?",
        code: "line = \"\"\nfor n in range(1, 4):\n    if n > 1:\n        line += \"-\"\n    line += str(n)\nprint(line)",
        options: ["-1-2-3", "1-2-3", "1-2-3-"],
        correctIndex: 1,
        explanation: "The first pass adds only 1. Later passes each put a dash before the new number. The text grows from <code>\"1\"</code> to <code>\"1-2\"</code> to <code>\"1-2-3\"</code>. The last character is a digit."
      }
    ],
    task: {
      title: "Multiplication Grid",
      prompt: "Display a square multiplication table of size <code>n</code>.",
      specs: [
        "Input: a positive integer <code>n</code>. Row and column numbers run from 1 through <code>n</code>. Each entry is its row number times its column number.",
        "Print one row per line. Separate numbers with a single space, with no spaces at either end."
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
      astConstraints: [],
      syntax: "for row in range(2):\n    line = \"\"\n    for col in range(3):\n        line += \"*\"\n    print(line)",
      syntaxNote: "The inner loop runs three times per row. The last line prints once per row.",
      syntaxOutput: "***\n***",
      reflection: [
        "Why does row 2 begin with 2 rather than continue row 1?",
        "The column count starts again at 1. The new row number stays fixed as columns change."
      ],
      hints: [
        "Build each row string in the inner loop and add a space only before column 2 onward (<code>if col &gt; 1:</code>) so there is no trailing space at the end."
      ],
      solution: {
        code: "n = int(input())\n\nfor r in range(1, n + 1):\n    line = \"\"\n    for c in range(1, n + 1):\n        if c > 1:\n            line += \" \"\n        line += str(r * c)\n    print(line)",
        explain: [
          "With row 2 fixed, columns 1, 2 and 3 contribute <code>2</code>, <code>4</code> and <code>6</code>. The row starts empty each time the outer loop advances.",
          "Adding a space only before later columns separates the numbers without adding one at either end."
        ]
      }
    },
    variant: {
      title: "Right-Aligned Staircase",
      prompt: "Read a height and print a right-aligned staircase of # characters.",
      specs: [
        "Input (1 line): positive integer <code>height</code>.",
        "Print <code>height</code> lines, each of total width <code>height</code>: row 1 has 1 <code>#</code> on the right, row 2 has 2 <code>#</code>, ..., up to <code>height</code> <code>#</code> on the bottom row, padded on the left with spaces."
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
      astConstraints: [],
      syntax: "print(\".\" * 3 + \"X\" * 2)",
      syntaxNote: "<code>*</code> repeats text. <code>+</code> joins the pieces into <code>...XX</code>.",
      syntaxOutput: "...XX",
      hints: [
        "Every row has total width <code>height</code>: row <code>r</code> (from 1 to <code>height</code>) consists of <code>height - r</code> spaces followed by <code>r</code> copies of <code>\"#\"</code>."
      ],
      solution: {
        code: "height = int(input())\n\nfor r in range(1, height + 1):\n    print(\" \" * (height - r) + \"#\" * r)",
        explain: [
          "At height 4, row 2 needs two spaces followed by two marks.",
          "Each new row trades one space for one mark, keeping the total width fixed and the right edges aligned."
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
    body: [
      {
        type: "p",
        html: "<code>random.randint(a, b)</code> returns a random integer from <code>a</code> through <code>b</code>, <strong>including both endpoints</strong>. In a guessing game, call it <em>once before the loop</em> so the secret stays fixed while the player guesses:"
      },
      {type: "code", code: "import random\nroll = random.randint(1, 6)\nprint(roll, roll)"},
      {
        type: "p",
        html: "Here <code>random.randint(1, 6)</code> runs once and stores the number in <code>roll</code>, so both printed values match. In Practice, <strong>Run</strong> draws a fresh secret each time, while <strong>Check</strong> fixes the secret per test case."
      }
    ],
    task: {
      title: "Smart Number Guessing Game",
      prompt: "A player guesses a secret integer from 1 to 100. Report each guess and rate the player at the end.",
      specs: [
        "The game draws one secret with <code>random.randint(1, 100)</code>. Each input line is one integer guess. The example assumes 63; Run draws a fresh number.",
        "For each miss, print <code>Too low</code> or <code>Too high</code>. On a match, print <code>Correct in &lt;tries&gt; tries!</code>, counting the correct guess.",
        "Finish with <code>Rating: Sharp</code> for 1–5 guesses, <code>Rating: Solid</code> for 6–8, or <code>Rating: Keep practicing</code> for 9 or more."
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
          label: "Found on the fifth try",
          inputs: ["1", "2", "3", "4", "5"],
          mockRandint: [5],
          expected: "Too low\n".repeat(4) + "Correct in 5 tries!\nRating: Sharp"
        },
        {
          label: "Found in 6 tries -> Solid",
          inputs: ["50", "25", "12", "18", "21", "20"],
          mockRandint: [20],
          expected: "Too high\nToo high\nToo low\nToo low\nToo high\nCorrect in 6 tries!\nRating: Solid"
        },
        {
          label: "Found on the eighth try",
          inputs: ["8", "7", "6", "5", "4", "3", "2", "1"],
          mockRandint: [1],
          expected: "Too high\n".repeat(7) + "Correct in 8 tries!\nRating: Solid"
        },
        {
          label: "Found in 9 tries -> Keep practicing",
          inputs: ["1", "2", "3", "4", "5", "6", "7", "8", "9"],
          mockRandint: [9],
          expected: "Too low\nToo low\nToo low\nToo low\nToo low\nToo low\nToo low\nToo low\nCorrect in 9 tries!\nRating: Keep practicing"
        }
      ],
      astConstraints: [
        {
          kind: "require_call",
          name: "randint",
          message: "Use random.randint(1, 100) to choose the secret number."
        }
      ],
      syntax: "import random\nroll = random.randint(1, 6)\nprint(roll)",
      syntaxNote: "Both endpoints are possible. Reading <code>roll</code> again gives the same stored number.",
      reflection: [
        "What would make a correct first guess count as zero attempts?",
        "Counting misses only. The final correct guess is also an attempt."
      ],
      hints: [
        "Draw <code>secret = random.randint(1, 100)</code> once before the loop, and increment <code>tries</code> on every guess (including the winning guess).",
        "On a correct guess, print the tries message and rating (<code>&lt;= 5</code> Sharp, <code>&lt;= 8</code> Solid, else Keep practicing), then <code>break</code>."
      ],
      solution: {
        code: "import random\n\nsecret = random.randint(1, 100)\ntries = 0\n\nwhile True:\n    guess = int(input())\n    tries += 1\n    if guess < secret:\n        print(\"Too low\")\n    elif guess > secret:\n        print(\"Too high\")\n    else:\n        print(f\"Correct in {tries} tries!\")\n        if tries <= 5:\n            print(\"Rating: Sharp\")\n        elif tries <= 8:\n            print(\"Rating: Solid\")\n        else:\n            print(\"Rating: Keep practicing\")\n        break",
        explain: [
          "Choose the secret once. With secret 63, guesses 50, 70 and 63 give low, high and correct.",
          "The count increases before the comparison, so it includes the correct guess. Only that branch prints a rating and ends the game."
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
      prompt: "Read a positive integer n and print how many Collatz steps it takes to reach 1.",
      specs: [
        "Input (1 line): positive integer <code>n</code>.",
        "Repeat until <code>n == 1</code>: if <code>n</code> is even, replace it with <code>n // 2</code>; if <code>n</code> is odd, replace it with <code>3 * n + 1</code>.",
        "Print the total number of steps taken (if <code>n</code> starts at <code>1</code>, print <code>0</code>)."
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
      syntax: "n = 16\nwhile n > 2:\n    n //= 2\n    print(n)",
      syntaxNote: "<code>n //= 2</code> stores the whole-number quotient back in <code>n</code>.",
      syntaxOutput: "8\n4\n2",
      reflection: [
        "Why should an initial 1 give zero steps?",
        "The starting value already meets the stopping condition. No transformation has run."
      ],
      hints: [
        "Loop <code>while n != 1:</code> and increment <code>steps</code> once per transformation; if <code>n</code> starts at <code>1</code>, the loop never runs and <code>steps</code> stays <code>0</code>."
      ],
      solution: {
        code: "n = int(input())\nsteps = 0\nwhile n != 1:\n    if n % 2 == 0:\n        n = n // 2\n    else:\n        n = 3 * n + 1\n    steps += 1\nprint(steps)",
        explain: [
          "Starting at 6 gives <code>6 → 3 → 10 → 5 → 16 → 8 → 4 → 2 → 1</code>.",
          "The nine values are connected by eight steps. Starting at 1 needs no change, so it takes zero steps."
        ]
      }
    },
    variant: {
      title: "Numbers Until done",
      prompt: "Summarize a series of numbers with its count, mean and maximum.",
      specs: [
        "Each line is a number or <code>done</code>. The end marker ignores case and surrounding whitespace.",
        "Print three lines: <code>Count: &lt;n&gt;</code>, <code>Average: &lt;mean&gt;</code> and <code>Max: &lt;maximum&gt;</code>. Show the mean and maximum to two decimal places.",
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
      syntax: "raw = input().strip()\nif raw != \"stop\":\n    print(f\"{float(raw):.2f}\")",
      syntaxNote: "<code>raw</code> is text. Compare it with <code>\"stop\"</code> before attempting conversion. Inside the braces, <code>float(raw)</code> makes a number and <code>:.2f</code> displays it with two decimal places.",
      syntaxInputs: ["2"],
      syntaxOutput: "2.00",
      hints: [
        "Track <code>largest = None</code> (not <code>0</code>) so all-negative inputs work, and check <code>count == 0</code> before dividing for the average."
      ],
      solution: {
        code: "total = 0\ncount = 0\nlargest = None\nwhile True:\n    line = input()\n    if line.strip().lower() == \"done\":\n        break\n    x = float(line)\n    total += x\n    count += 1\n    if largest is None or x > largest:\n        largest = x\nif count == 0:\n    print(\"No numbers\")\nelse:\n    print(f\"Count: {count}\")\n    print(f\"Average: {total / count:.2f}\")\n    print(f\"Max: {largest:.2f}\")",
        explain: [
          "For −5 and −3, the total is −8, the count is 2 and the maximum is −3. The first number initializes the maximum.",
          "Checking for <code>done</code> before conversion avoids reading it as a number. If it comes first, there is no average to calculate."
        ]
      }
    }
  }
];
