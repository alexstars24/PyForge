/* Chapter 1: Getting Started (Lessons 1.1–1.5, 1.6 Mini-Program, 1.7 Review) */

export const CH1_LESSONS = [
  {
    id: "1.1",
    chapterId: "ch1",
    number: "1.1",
    title: "What Is Python & Your First Program",
    body: [
      {
        type: "p",
        html: "A Python program is a sequence of instructions. How do you know whether the computer did what you intended? Start by making its work visible. Click Run below the example. Each example runs on its own, separately from the editor on the right."
      },
      {
        type: "p",
        html: "A function is a named operation. Python already knows a function called <code>print</code>. Writing parentheses after its name asks Python to run it. This is called a function call. Inside the parentheses, put what you want displayed."
      },
      {
        type: "syntax",
        title: "Displaying output with print()",
        code: "print(\"literal text\")\nprint(value1, value2)\n# comment",
        items: [
          ["print(...)", "Built-in function; parentheses () tell Python to run it."],
          ["\"...\" or '...'", "Matching quotes mark literal text (a string)."],
          [",", "Separates multiple values on one line with a space."],
          ["#", "Starts a comment outside quotes; Python skips the rest of the line."]
        ]
      },
      {type: "code", code: "print(\"Hello, Python!\")"},
      {
        type: "p",
        html: "The output is <code>Hello, Python!</code>. The quotes tell Python where the message begins and ends. Only the text between them appears. Each new <code>print</code> call normally starts on a new line."
      },
      {type: "break"},
      {
        type: "p",
        html: "Quotes mark the beginning and end of text, called a string. Use a matching pair of single or double quotes. A missing closing quote is a syntax error: Python cannot read the program, so it never starts."
      },
      {
        type: "p",
        html: "Compare <code>print(2 + 3)</code> with the code below. Without quotes, Python first calculates 5 and passes that number to <code>print</code>. What will it pass if the same characters are inside quotes?"
      },
      {
        type: "predict",
        question: "What does print(\"2 + 3\") display?",
        code: "print(\"2 + 3\")",
        options: ["5", "2 + 3", "2 + 3 = 5", "Error"],
        correctIndex: 1,
        explanation: "Because <code>\"2 + 3\"</code> is wrapped in quotes, Python treats it as literal text instead of math. Leaving quotes off (<code>print(2 + 3)</code>) calculates <code>5</code>."
      },
      {type: "break"},
      {
        type: "p",
        html: "Compare the two appearances of <code>24 * 60</code> below. Quotes preserve the characters. Without quotes, Python multiplies the numbers. A comma lets <code>print</code> display both values on one line, separated by a space."
      },
      {
        type: "p",
        html: "Outside quotes, <code>#</code> begins a <strong>comment</strong>. Python skips the rest of that line. What will happen to the <code>#</code> inside the quotes?"
      },
      {type: "code", code: "print(\"Observation #1\")  # A label\nprint(\"24 * 60 =\", 24 * 60)"},
      {
        type: "p",
        html: "Use <strong>Try</strong> to edit this example in Playground. Change only the unquoted <code>24</code> and run it again. In Practice, <strong>Step</strong> follows execution line by line and <strong>Check</strong> compares your work with the requirements."
      }
    ],
    task: {
      title: "First Three-Line Output",
      prompt: "Display a three-line message about the number of seconds in an hour.",
      specs: [
        "The first two lines are <code>Python is ready.</code> and <code>Seconds in an hour:</code>.",
        "The third line is the number of seconds in 60 minutes, with no label."
      ],
      examples: [],
      usesInput: false,
      defaultSampleInputs: [],
      tests: [
        { label: "Exact three lines printed", expected: "Python is ready.\nSeconds in an hour:\n3600" }
      ],
      astConstraints: [],
      syntax: "print(\"Seats:\")\nprint(3 * 8)",
      syntaxNote: "Quotes mark literal text. The second line prints <code>24</code>.",
      syntaxOutput: "Seats:\n24",
      reflection: [
        "What changes if you put quotes around <code>60 * 60</code>?",
        "Python prints the characters instead of multiplying. The quotes themselves do not appear."
      ],
      hints: ["Use one <code>print()</code> per line. Put quotes around literal text, and leave quotes off the calculation so Python computes the number."],
      solution: {
        code: "print(\"Python is ready.\")\nprint(\"Seconds in an hour:\")\nprint(60 * 60)",
        explain: [
          "Each <code>print</code> ends its line before Python runs the next call.",
          "The first two arguments are quoted messages. Leaving <code>60 * 60</code> unquoted makes Python compute 3600."
        ]
      }
    },
    variant: {
      title: "Quotes Inside Text",
      prompt: "Display this sentence, including the double quotes.",
      specs: [
        "<code>Einstein said, \"Keep it simple.\"</code>"
      ],
      examples: [],
      usesInput: false,
      defaultSampleInputs: [],
      tests: [
        { label: "Includes double quotes inside output", expected: "Einstein said, \"Keep it simple.\"" }
      ],
      astConstraints: [],
      syntax: "print('The sign says \"Open\".')",
      syntaxNote: "The outer single quotes mark the string. The double quotes appear in the output.",
      syntaxOutput: "The sign says \"Open\".",
      hints: ["Check the position of the comma and the final period."],
      solution: {
        code: "print('Einstein said, \"Keep it simple.\"')",
        explain: [
          "Python reads from the opening single quote to the closing single quote.",
          "The double quotes between them are part of the message. The outer quotes only mark its boundaries."
        ]
      }
    }
  },

  {
    id: "1.2",
    chapterId: "ch1",
    number: "1.2",
    title: "Variables & Data Types",
    body: [
      {
        type: "p",
        html: "Four photos take 30 seconds each. If a fifth photo arrives, which number in <code>4 * 30</code> should change? Naming the two numbers tells the reader which one counts photos and which one measures time."
      },
      {
        type: "p",
        html: "A variable is a name that refers to a value. Read <code>frames = 4</code> as “let the name frames refer to 4.” Later, <code>frames</code> retrieves 4, whereas <code>\"frames\"</code> would mean the six letters themselves."
      },
      {
        type: "syntax",
        title: "Assigning and updating variables",
        code: "name = value\nname += 1\na, b = b, a",
        items: [
          ["name", "Variable name you choose (letters, digits, underscores; cannot start with a digit)."],
          ["=", "Evaluates the right side first, then assigns that value to the name on the left."],
          ["+=", "Adds to the variable's current value and stores the result back."]
        ]
      },
      {type: "code", code: "frames = 4\nseconds = 30\ntotal = frames * seconds\nprint(total)"},
      {
        type: "p",
        html: "The third line uses the values of both names, so Python computes <code>4 * 30</code> and gives the result the name <code>total</code>. Assignment alone displays nothing. Only the last line prints <code>120</code>."
      },
      {type: "break"},
      {
        type: "p",
        html: "Read an assignment from right to left. Python evaluates the expression on the right using the <em>current</em> values. Then it assigns the result to the name on the left."
      },
      {
        type: "p",
        html: "For example, <code>frames = frames + 1</code> reads the old count, adds one, then stores the new count. For numbers, <code>frames += 1</code> does the same thing. The earlier calculation of <code>total</code> only runs again if you repeat it."
      },
      {
        type: "predict",
        question: "What does this snippet print?",
        code: "a = 10\nb = a\na = 20\nprint(a, b)",
        options: ["20 20", "20 10", "10 10", "Error"],
        correctIndex: 1,
        explanation: "This prints <code>20 10</code>. At the moment <code>b = a</code> runs, <code>a</code> refers to 10. Giving <code>a</code> a different value later does not repeat the assignment to <code>b</code>."
      },
      {
        type: "p",
        html: "How do formulas fit in? If a square has side length 3, its area is 3 × 3. In a formula, the raised 2 is shorthand for multiplying a number by itself. So <code>side²</code> becomes <code>side * side</code> in Python, and <code>t²</code> means <code>t * t</code>."
      },
      {type: "break"},
      {
        type: "p",
        html: "Should <code>007</code> be a count or the ID printed on an image? A count can be added to another count. An ID needs to keep its leading zeros."
      },
      {
        type: "p",
        html: "A value’s <strong>type</strong> determines what an operation does. For numbers, <code>5 + 3</code> gives <code>8</code>. For text, <code>\"5\" + \"3\"</code> joins characters to make <code>\"53\"</code>."
      },
      {type: "code", code: "print(5 + 3)\nprint(\"5\" + \"3\")\nprint(\"007\")"},
      {
        type: "p",
        html: "The first two lines display <code>8</code> and <code>53</code>. Quotes decide whether these digits represent numbers or text. An ID such as <code>\"007\"</code> stays text so that both leading zeros survive."
      },
      {type: "break"},
      {
        type: "p",
        html: "A type is a category of values. In <code>print(type(7))</code>, Python first runs <code>type(7)</code> to identify the category. The outer call displays it as <code>&lt;class 'int'&gt;</code>. Read the name in quotes: <code>int</code> means integer."
      },
      {
        type: "table",
        headers: ["Type", "Stands for", "Examples", "Used for"],
        rows: [
          ["int", "integer", "0, 42, -7", "Whole numbers of any size (no decimal point)"],
          [
            "float",
            "floating-point number",
            "3.14, -0.5, 1e6",
            "Decimals or scientific notation (decimal point can 'float'; 1e6 = 1 × 10^6)"
          ],
          ["str", "string", "\"hello\", 'A-01'", "Text (a 'string' of characters wrapped in quotes)"],
          ["bool", "boolean (George Boole)", "True, False", "Yes/no logic values (capital T and F)"]
        ]
      },
      {
        type: "code",
        code: "seconds = 30\nframes = 4\ntotal = frames * seconds\nframes += 1\nprint(frames, total)\nprint(type(7), type(\"007\"), type(2.5), type(True))"
      },
      {
        type: "p",
        html: "Why does the first line say <code>5 120</code>? At the moment Python calculated <code>total</code>, it used 4. Updating <code>frames</code> changes only that name. Move the calculation below the update in Try to get <code>5 150</code>."
      },
      {type: "break"},
      {
        type: "p",
        html: "What if two names need to trade values? In <code>left, right = right, left</code>, Python reads both values on the right before assigning either name. Compare that with two separate assignments."
      },
      {
        type: "code",
        code: "left = 2\nright = 7\nleft, right = right, left\nprint(left, right)\n\nleft = right\nright = left\nprint(left, right)"
      },
      {
        type: "p",
        html: "The swap prints <code>7 2</code>. The next assignment replaces 7 with 2. By the time <code>right = left</code> runs, both names already hold 2."
      }
    ],
    task: {
      title: "Free-Fall Distance",
      prompt: "How far does an object fall from rest in 2 seconds? What about 4 seconds?",
      specs: [
        "Use the model <code>0.5 × g × t²</code>. Here <code>g</code> is 9.8 and <code>t</code> is elapsed time in seconds. The distance is in meters. Ignore air resistance.",
        "Print the two distances in time order, one number per line."
      ],
      examples: [],
      usesInput: false,
      defaultSampleInputs: [],
      tests: [
        {label: "Free-fall distance at t=2 and t=4", expected: "19.6\n78.4"}
      ],
      astConstraints: [],
      syntax: "side = 3\narea = side * side\nprint(area)",
      syntaxNote: "The right side uses the current value of <code>side</code> twice. It stores 9 in <code>area</code>. Changing <code>side</code> later will not recalculate <code>area</code>.",
      syntaxOutput: "9",
      reflection: [
        "If time doubles, does the distance double?",
        "The formula uses time twice. Doubling both factors makes the distance four times as large."
      ],
      hints: ["Changing a variable does not repeat an earlier calculation."],
      solution: {
        code: "g = 9.8\nt = 2\nd = 0.5 * g * t * t\nprint(d)\n\nt = 4\nd = 0.5 * g * t * t\nprint(d)",
        explain: [
          "At <code>t = 2</code>, the product is <code>0.5 * 9.8 * 4</code>, or 19.6. Changing <code>t</code> alone leaves <code>d</code> at 19.6.",
          "Evaluating the formula again uses <code>4 * 4</code> instead of <code>2 * 2</code>. The time doubles and the distance quadruples to 78.4."
        ]
      }
    },
    variant: {
      title: "Swapping Two Variables",
      prompt: "Exchange the values of two variables.",
      specs: [
        "Start with <code>first = \"Earth\"</code> and <code>second = \"Mars\"</code>. Each planet name may appear only once in your code.",
        "Print the new values of <code>first</code> and <code>second</code> on separate lines, in that order."
      ],
      examples: [],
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
      syntax: "a = 4\nb = 9\na, b = b, a\nprint(a, b)",
      syntaxNote: "Both values on the right are read before either name on the left changes. The first value goes to <code>a</code>, the second to <code>b</code>.",
      syntaxOutput: "9 4",
      hints: ["Which value would be lost in your first assignment?"],
      solution: {
        code: "first = \"Earth\"\nsecond = \"Mars\"\nfirst, second = second, first\nprint(first)\nprint(second)",
        explain: [
          "The right side reads <code>\"Mars\"</code> and <code>\"Earth\"</code> before either name changes.",
          "Assigning <code>first = second</code> on its own would lose the original value of <code>first</code> before the second assignment."
        ]
      }
    }
  },

  {
    id: "1.3",
    chapterId: "ch1",
    number: "1.3",
    title: "Arithmetic Operators",
    body: [
      {
        type: "p",
        html: "You have 2 photos and take 3 more on each of 4 nights. Is that <code>2 + 3 * 4</code> or <code>(2 + 3) * 4</code>? Think about whether the first two photos should be counted once or four times."
      },
      {
        type: "p",
        html: "Python uses <code>+</code> for addition, <code>-</code> for subtraction and <code>*</code> for multiplication. A double star means a power: <code>3 ** 2</code> means <code>3 * 3</code>, not <code>3 * 2</code>."
      },
      {type: "code", code: "print(2 + 3 * 4)\nprint((2 + 3) * 4)\nprint(3 ** 2)"},
      {
        type: "p",
        html: "Multiplication happens first in the first line, giving 14. The inner parentheses in the second line force addition first, giving 20. The outer parentheses belong to the call to <code>print</code>."
      },
      {type: "break"},
      {
        type: "p",
        html: "Now one photo takes 135 seconds. For a calculation you might want the duration in minutes. For a timer you want minutes and seconds separately. Why would a timer showing <code>2:25</code> be wrong?"
      },
      {
        type: "p",
        html: "The slash <code>/</code> means division. <code>135 / 60</code> gives 2.25 minutes. The fraction 0.25 is a quarter of a minute, or 15 seconds. To get both clock numbers directly, use floor division <code>135 // 60</code> to round down to 2 and remainder <code>135 % 60</code> to get 15. Check: 135 = 2 × 60 + 15."
      },
      {
        type: "table",
        headers: ["Expression", "Result", "Meaning"],
        rows: [
          ["7 / 2", "3.5", "Regular division — always returns a float"],
          ["7 // 2", "3", "Floor division — rounds down (-7 // 2 is -4)"],
          ["7 % 2", "1", "Modulo — remainder left after floor division"],
          ["2 ** 5", "32", "Exponentiation — 2 to the power 5"]
        ]
      },
      {type: "break"},
      {
        type: "p",
        html: "What if the division is exact? Compare the first two numbers below. Then check the clock calculation by converting the minutes and seconds back into a single total."
      },
      {
        type: "predict",
        question: "What does this line print?",
        code: "print(10 / 2, 10 // 2)",
        options: ["5 5", "5.0 5", "5.0 5.0", "5 5.0"],
        correctIndex: 1,
        explanation: "Single <code>/</code> always produces a <code>float</code> (<code>5.0</code>), even when the division is exact; <code>//</code> on integers produces an <code>int</code> (<code>5</code>)."
      },
      {
        type: "code",
        code: "seconds = 135\nminutes = seconds // 60\nleft = seconds % 60\nprint(minutes, \"min\", left, \"s\")\nprint(\"Reconstructed seconds:\", minutes * 60 + left)"
      },
      {
        type: "p",
        html: "<code>/</code> gives the float <code>5.0</code> even here. With two integers, <code>//</code> gives the integer <code>5</code>. In the clock example, <code>2 * 60 + 15</code> gives 135 again."
      },
      {type: "break"},
      {
        type: "p",
        html: "<strong>What about square roots, π and trigonometry?</strong> They are not operators. They live in Python's <strong>math module</strong>. A <strong>module</strong> is a file of ready-made Python code that you can load into your program."
      },
      {
        type: "p",
        html: "Write <code>import math</code> once at the top of your file. After that, write <code>math.</code> followed by the name you need: <code>math.sqrt(x)</code>, <code>math.pi</code>, <code>math.sin(x)</code>. Trigonometric functions expect angles in radians."
      },
      {
        type: "syntax",
        title: "Loading and using the math module",
        code: "import math\nmath.sqrt(x)\nmath.pi",
        items: [
          ["import math", "Loads Python's built-in math module into your program."],
          ["math.", "Dot selects a function or value stored inside the module."],
          ["math.sqrt(x)", "Functions take inputs in parentheses (); constants like math.pi do not."]
        ]
      },
      {type: "code", code: "import math\n\nprint(math.sqrt(16))\nprint(math.pi)\nprint(math.sin(math.pi / 2))"},
      {
        type: "p",
        html: "The dot selects something inside the module. <code>math.pi</code> already holds a number, so it needs no parentheses. <code>math.sqrt</code> is a function. The parentheses in <code>math.sqrt(16)</code> tell it which number to use."
      }
    ],
    task: {
      title: "Minutes to Hours & Minutes",
      prompt: "How many full hours are in 195 minutes, and how many minutes are left?",
      specs: [
        "One hour is 60 minutes. Print two integers on separate lines: full hours first, then the remaining minutes."
      ],
      examples: [],
      usesInput: false,
      defaultSampleInputs: [],
      tests: [
        {label: "195 minutes split into whole hours and leftover minutes", expected: "3\n15"}
      ],
      astConstraints: [],
      syntax: "stickers = 17\nprint(stickers // 5)\nprint(stickers % 5)",
      syntaxNote: "<code>//</code> gives 3 full packs of five. <code>%</code> gives the 2 stickers left over.",
      syntaxOutput: "3\n2",
      reflection: [
        "What happens at exactly 180 minutes?",
        "Three complete hours use every minute. The remainder is zero, not 60."
      ],
      hints: ["Use floor division <code>// 60</code> for full hours and modulo <code>% 60</code> for the remaining minutes."],
      solution: {
        code: "total_minutes = 195\nhours = total_minutes // 60\nminutes = total_minutes % 60\nprint(hours)\nprint(minutes)",
        explain: [
          "Three complete hours account for 180 of the 195 minutes. The remaining 15 minutes cannot fill another hour.",
          "<code>//</code> counts the complete groups and <code>%</code> gives the leftover. Check by reconstructing <code>3 * 60 + 15</code>."
        ]
      }
    },
    variant: {
      title: "Full Days & Leftover Hours",
      prompt: "How many full days are in 100 hours, and how many hours are left?",
      specs: ["One day is 24 hours. Print two integers on separate lines: full days first, then the remaining hours."],
      examples: [],
      usesInput: false,
      defaultSampleInputs: [],
      tests: [
        {label: "100 hours split into full days and leftover hours", expected: "4\n4"}
      ],
      astConstraints: [],
      syntax: "stickers = 17\nprint(stickers // 5)\nprint(stickers % 5)",
      syntaxNote: "<code>//</code> gives 3 full packs of five. <code>%</code> gives the 2 stickers left over.",
      syntaxOutput: "3\n2",
      hints: ["Use floor division <code>// 24</code> for full days and modulo <code>% 24</code> for the remaining hours."],
      solution: {
        code: "total_hours = 100\ndays = total_hours // 24\nhours = total_hours % 24\nprint(days)\nprint(hours)",
        explain: [
          "Four days use 96 hours, leaving 4 hours.",
          "Both results happen to be 4. For 101 hours the quotient stays 4 but the remainder becomes 5."
        ]
      }
    }
  },

  {
    id: "1.4",
    chapterId: "ch1",
    number: "1.4",
    title: "User Input & Type Conversion",
    body: [
      {
        type: "p",
        html: "We kept the zeros in <code>\"007\"</code> by writing the ID as text. Should we have to edit the program for every new photo? Click Run, type <code>007</code> without quotes and press Enter. Run again with a different ID."
      },
      {
        type: "p",
        html: "Each <code>input()</code> waits for one line and returns it as a string (<code>str</code>). The prompt tells you what to type. The prompt itself and the Enter key are not part of the returned text."
      },
      {
        type: "code",
        inputs: ["007"],
        code: "label = input(\"Image ID: \")\nprint(\"You entered:\", label)\nprint(type(label))"
      },
      {
        type: "p",
        html: "“Returns” means the call supplies a value where it appears. After you type <code>007</code>, the first line has the same effect as <code>label = \"007\"</code>. The next line can now use that value."
      },
      {type: "break"},
      {
        type: "p",
        html: "Here <code>input()</code> has empty parentheses. It still waits for you, but prints no question. After you press Enter, Python assigns the typed text to <code>a</code>. Only then does the next line ask for <code>b</code>."
      },
      {
        type: "predict",
        question: "You type 5, press Enter, then type 3 and press Enter. What does the program print?",
        inputs: ["5", "3"],
        code: "a = input()\nb = input()\nprint(a + b)",
        options: ["8", "53", "5 3", "TypeError"],
        correctIndex: 1,
        explanation: "On two strings, <code>+</code> joins characters side by side into <code>\"53\"</code>. To do math, convert text into numbers first."
      },
      {type: "break"},
      {
        type: "p",
        html: "Read <code>int(input())</code> from the inside out. First <code>input()</code> returns text such as <code>\"007\"</code>. Then <code>int</code> converts it to the integer <code>7</code>. For decimal text like <code>\"7.5\"</code>, use <code>float</code>. To turn a number back into text, use <code>str</code>."
      },
      {
        type: "p",
        html: "<code>int(raw)</code> gives you a new number. The original <code>raw</code> remains text. Enter <code>007</code> once and compare the three calculations."
      },
      {
        type: "syntax",
        title: "Reading input and converting types",
        code: "text = input()\nn = int(input())\nx = float(input())\nround(x, 2)",
        items: [
          ["input()", "Waits for one line and always returns text (str)."],
          ["int(...) / float(...)", "Converts numeric text into a whole number or decimal."],
          ["str(...)", "Converts a number back into text when needed."]
        ]
      },
      {
        type: "code",
        inputs: ["007"],
        code: "raw = input(\"Whole number: \")\nprint(raw + raw)\nprint(int(raw) + int(raw))\nprint(round(int(raw) / 3, 2))"
      },
      {
        type: "p",
        html: "With <code>007</code>, the first addition joins two copies of the text into <code>007007</code>. The next addition uses two integers and gives 14. Finally, <code>round</code> receives two arguments: the number <code>7 / 3</code> and the number of decimal places, 2. It returns <code>2.33</code>."
      },
      {type: "break"},
      {
        type: "p",
        html: "Three calls to <code>input()</code> read three lines, even when the first line looks like several numbers. Run the example and enter <code>Blue</code>, <code>4</code> and <code>1.5</code>, pressing Enter after each one."
      },
      {
        type: "code",
        code: "label = input()\ncount = int(input())\nsize = float(input())\nprint(label, count * size)",
        inputs: ["Blue", "4", "1.5"]
      },
      {
        type: "table",
        headers: ["Typed line", "Text from input()", "Stored value"],
        rows: [
          ["Blue", "\"Blue\"", "label = \"Blue\""],
          ["4", "\"4\"", "count = 4"],
          ["1.5", "\"1.5\"", "size = 1.5"]
        ]
      },
      {
        type: "p",
        html: "In the editor, Run waits for you when no preset lines remain. Check supplies its own lines and compares what you print. Leave prompts out of graded output."
      }
    ],
    task: {
      title: "Bill Splitter",
      prompt: "A group splits a restaurant bill and the tip equally. How much does each person pay?",
      specs: [
        "Three input lines: the bill (possibly decimal), the tip percentage (an integer, e.g. <code>15</code> for 15%), and the number of diners (a positive integer).",
        "Print one amount rounded to two decimal places. Both <code>12.5</code> and <code>12.50</code> are fine."
      ],
      examples: [
        { input: "100\n20\n4", output: "30.0" }
      ],
      usesInput: true,
      defaultSampleInputs: ["80", "15", "4"],
      tests: [
        { label: "$80 + 15% tip split 4 ways", inputs: ["80", "15", "4"], numericOutput: true, expected: "23.0" },
        { label: "$62.40 + 15% tip split 3 ways", inputs: ["62.40", "15", "3"], numericOutput: true, expected: "23.92" },
        { label: "$120 + 18% tip split 5 ways", inputs: ["120", "18", "5"], numericOutput: true, expected: "28.32" }
      ],
      astConstraints: [],
      syntax: "count = int(input())\nweight = float(input())\nprint(round(weight, 2))",
      syntaxNote: "<code>input()</code> reads text. With <code>3</code> and <code>1.256</code> on separate lines, <code>int</code> gives 3, <code>float</code> gives 1.256, and the last line prints <code>1.26</code>.",
      syntaxInputs: ["3", "1.256"],
      syntaxOutput: "1.26",
      reflection: [
        "If you type <code>05</code>, where does the leading zero go?",
        "The input text still contains it. Converting to an integer gives 5, because the zeros do not affect quantity."
      ],
      hints: ["On a bill of 50, a 10% tip is 5. What amount is the group sharing?"],
      solution: {
        code: "bill = float(input())\ntip_percent = int(input())\npeople = int(input())\n\ntotal = bill * (1 + tip_percent / 100)\nshare = total / people\nprint(round(share, 2))",
        explain: [
          "For inputs <code>80</code>, <code>15</code>, <code>4</code>, the tip is <code>80 * 0.15 = 12</code>. The group owes 92. The factor <code>1 + 15 / 100</code> includes both the original bill and the tip.",
          "Divide 92 by 4 to get 23 per person. Round only the final share so an intermediate rounding cannot change it."
        ]
      }
    },
    variant: {
      title: "Light Travel Time",
      prompt: "How many seconds does light take to travel a given distance?",
      specs: [
        "Input: one distance in kilometers, possibly decimal. Light travels at 299,792.458 km/s.",
        "Print the time in seconds rounded to two decimal places."
      ],
      examples: [
        {input: "450000", output: "1.5"}
      ],
      usesInput: true,
      defaultSampleInputs: ["384400"],
      tests: [
        { label: "Earth to Moon (384,400 km)", inputs: ["384400"], numericOutput: true, expected: "1.28" },
        { label: "Earth to Sun (1 AU)", inputs: ["149597870.7"], numericOutput: true, expected: "499.0" }
      ],
      astConstraints: [],
      syntax: "length = float(input())\nprint(round(length, 2))",
      syntaxNote: "For <code>7.456</code>, the first line stores the number and the second prints <code>7.46</code>.",
      syntaxInputs: ["7.456"],
      syntaxOutput: "7.46",
      hints: ["At twice the distance, what should happen to the travel time?"],
      solution: {
        code: "distance_km = float(input())\nseconds = distance_km / 299792.458\nprint(round(seconds, 2))",
        explain: [
          "At a distance of 299792.458 km the answer is exactly one second. Doubling the distance doubles the time.",
          "Both quantities use kilometers, so dividing by kilometers per second already gives seconds."
        ]
      }
    }
  },

  {
    id: "1.5",
    chapterId: "ch1",
    number: "1.5",
    title: "F-Strings & Output Formatting",
    body: [
      {
        type: "p",
        html: "<code>print(\"Item:\", item)</code> can display a label. What if you want to save the whole label as one string and use it again later? Try putting the name inside the quotes."
      },
      {type: "code", code: "item = \"Tea\"\nprint(\"Item: {item}\")\nprint(f\"Item: {item}\")"},
      {
        type: "p",
        html: "The first call prints <code>Item: {item}</code> literally. In the second, the <code>f</code> immediately before the opening quote makes this a formatted string, or f-string. Now Python treats <code>{item}</code> as a place to insert a value."
      },
      {
        type: "p",
        html: "Python looks up <code>item</code>, finds <code>\"Tea\"</code> and builds the text <code>Item: Tea</code>. Only then does <code>print</code> display it. The colon and space after <code>Item</code> are ordinary characters."
      },
      {type: "break"},
      {
        type: "p",
        html: "Now save the label in <code>message</code>. You can build this string without printing it. Read from left to right: copy ordinary text, and whenever you reach braces, insert the value of the expression inside."
      },
      {
        type: "code",
        code: "item = \"Tea\"\nprice = 3.5\nmessage = f\"{item}: ${price}\"\nprint(message)\nprint(f\"Two cups: ${price * 2}\")"
      },
      {
        type: "table",
        headers: ["Part of message", "What Python does", "Text added"],
        rows: [
          ["{item}", "Read the name", "Tea"],
          [": $", "Copy colon, space and dollar sign", ": $"],
          ["{price}", "Read the number", "3.5"]
        ]
      },
      {
        type: "p",
        html: "The first output is <code>Tea: $3.5</code>. The dollar sign is just text, not Python syntax. In the last line, <code>price * 2</code> is a calculation inside braces. It gives 7.0, so the output is <code>Two cups: $7.0</code>."
      },
      {
        type: "predict",
        question: "What does this print?",
        code: "cost = 4\nprint(f\"Cost: {cost + 1}\")\nprint(cost)",
        options: ["Cost: 5\n4", "Cost: 5\n5", "Cost: cost + 1\n4"],
        correctIndex: 0,
        explanation: "The expression makes a value for the label. There is no assignment to <code>cost</code>, so its value stays 4. Compare that with <code>cost = cost + 1</code>."
      },
      {type: "break"},
      {
        type: "p",
        html: "How can we display <code>3.50</code> instead of <code>3.5</code>? Inside a pair of braces, a colon separates the value on its left from instructions for displaying it on its right."
      },
      {
        type: "syntax",
        title: "f-strings and decimal formatting",
        code: "f\"text {expression}\"\nf\"{number:.2f}\"",
        items: [
          ["f\"...\"", "Put f right before the opening quote (no space) to activate { }."],
          ["{expression}", "Computes the expression inside braces and inserts the result."],
          [":.2f", "Inside braces, : starts the format rule; .2f means fixed-point with 2 decimals."]
        ]
      },
      {
        type: "code",
        code: "price = 3.5\nprint(f\"{price}\")\nprint(f\"{price:.1f}\")\nprint(f\"{price:.2f}\")"
      },
      {
        type: "table",
        headers: ["Inside the quotes", "Meaning", "Output"],
        rows: [
          ["{price}", "Default display", "3.5"],
          ["{price:.1f}", "One digit after the decimal point", "3.5"],
          ["{price:.2f}", "Two digits after the decimal point", "3.50"]
        ]
      },
      {
        type: "p",
        html: "The two letters <code>f</code> do different jobs. The first, before the quote, enables substitution. The final <code>f</code> in <code>.2f</code> asks for fixed-point decimal notation. The <code>.2</code> specifies two places after the decimal point. The colon inside braces is never printed."
      },
      {type: "break"},
      {
        type: "p",
        html: "If there are too many decimal places, formatting rounds the displayed text. If there are too few, it adds zeros. Does this change the number you started with?"
      },
      {
        type: "code",
        code: "price = 3.567\nlabel = f\"{price:.2f}\"\nprint(label)\nprint(price)\nprint(type(label))"
      },
      {
        type: "p",
        html: "The label is the string <code>\"3.57\"</code>, but <code>price</code> is still the number <code>3.567</code>. Use the original number for further calculations. Use the label when you want to show someone two decimal places."
      },
      {
        type: "predict",
        question: "What does this print?",
        code: "x = 4.5\nprint(round(x, 2), f\"{x:.2f}\")",
        options: ["4.50 4.50", "4.5 4.50", "4.5 4.5"],
        correctIndex: 1,
        explanation: "<code>round</code> gives a number. Python normally displays that number as <code>4.5</code>. The f-string builds text with exactly two decimal places, so the second zero stays."
      }
    ],
    task: {
      title: "Receipt Line Formatter",
      prompt: "A receipt needs one line showing how many items were bought and the total cost.",
      specs: [
        "Three input lines: item name, price per item and whole-number quantity.",
        "Print <code>&lt;qty&gt; x &lt;item&gt; = $&lt;total&gt;</code> with exactly two digits after the decimal point."
      ],
      examples: [
        { input: "Tea\n2.5\n4", output: "4 x Tea = $10.00" }
      ],
      usesInput: true,
      defaultSampleInputs: ["Espresso", "4.5", "3"],
      tests: [
        {
          label: "3 x Espresso ($4.50 each)",
          inputs: ["Espresso", "4.5", "3"],
          expected: "3 x Espresso = $13.50"
        },
        {label: "2 x Notebook ($12 each)", inputs: ["Notebook", "12", "2"], expected: "2 x Notebook = $24.00"},
        {label: "5 x Apple ($0.75 each)", inputs: ["Apple", "0.75", "5"], expected: "5 x Apple = $3.75"},
        {
          label: "Name with spaces and a zero price",
          inputs: ["Green Tea", "0", "3"],
          expected: "3 x Green Tea = $0.00"
        }
      ],
      astConstraints: [],
      syntax: "label = input()\nmass = float(input())\nprint(f\"{label}: {mass:.2f} kg\")",
      syntaxNote: "The first input stays text. <code>float</code> turns the second into a number. In <code>{label}:</code> the colon is outside the braces, so it appears on screen. In <code>{mass:.2f}</code> the colon is inside: show the mass with two decimal places. The space and <code>kg</code> are copied.",
      syntaxInputs: ["Box", "3.5"],
      syntaxOutput: "Box: 3.50 kg",
      reflection: [
        "Why not save the formatted total and use it for more arithmetic?",
        "<code>f\"{total:.2f}\"</code> builds text. Keep the original number for arithmetic so you do not lose precision."
      ],
      hints: ["Does the price on the receipt cover one item or all of them?"],
      solution: {
        code: "item = input()\nprice = float(input())\nqty = int(input())\n\ntotal = price * qty\nprint(f\"{qty} x {item} = ${total:.2f}\")",
        explain: [
          "At 4.5 each, three items cost 13.5. Multiplication uses the numeric price and quantity.",
          "Inside the braces, <code>:.2f</code> displays <code>13.50</code>. The dollar sign outside the braces is literal text."
        ]
      }
    },
    variant: {
      title: "Average Speed Report",
      prompt: "What was the average speed of a trip?",
      specs: [
        "Two input lines: distance in kilometers and duration in hours. Both may include decimals. Duration is positive.",
        "Print <code>Average speed: &lt;speed&gt; km/h</code> with exactly two decimal places."
      ],
      examples: [
        { input: "120\n2", output: "Average speed: 60.00 km/h" }
      ],
      usesInput: true,
      defaultSampleInputs: ["145", "2"],
      tests: [
        { label: "145 km in 2 hours", inputs: ["145", "2"], expected: "Average speed: 72.50 km/h" },
        { label: "100 km in 3 hours", inputs: ["100", "3"], expected: "Average speed: 33.33 km/h" }
      ],
      astConstraints: [],
      syntax: "height = float(input())\nprint(f\"Height: {height:.2f} m\")",
      syntaxNote: "<code>float</code> produces the number 3.0. The first <code>f</code> turns on substitution; <code>:.2f</code> writes that number with exactly two decimal places. The unit belongs outside the braces.",
      syntaxInputs: ["3"],
      syntaxOutput: "Height: 3.00 m",
      hints: ["The unit km/h means kilometers traveled in one hour."],
      solution: {
        code: "distance = float(input())\nhours = float(input())\nspeed = distance / hours\nprint(f\"Average speed: {speed:.2f} km/h\")",
        explain: [
          "A distance of 90 km in 2 hours gives <code>90 / 2</code>, or 45 km/h.",
          "The f-string formats the quotient as <code>45.00</code>. The units belong outside the braces."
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
    body: [
      {
        type: "p",
        html: "A spacecraft and a radio signal travel the same distance. The spacecraft takes days, yet a message may arrive in minutes. What determines each travel time?"
      },
      {
        type: "p",
        html: "Think back to the photo timer. We first needed a duration, then a way to report it. For a trip at constant speed, dividing 150 km by 60 km/h gives 2.5 hours. Only two hours are complete. How would you describe a trip longer than a day?"
      },
      {type: "break"},
      {
        type: "p",
        html: "Python lets you put underscores between digits for readability. <code>1_000_000</code> and <code>1000000</code> are the same integer."
      },
      {
        type: "code",
        code: "distance = 1_500\nspeed = 60\nhours = distance / speed\nprint(hours)\nprint(int(hours // 24), int(hours % 24))"
      },
      {
        type: "p",
        html: "Here 1,500 km takes 25.0 hours. The second line of output is <code>1 1</code>: one full day and one hour. With a float, even <code>//</code> can give <code>1.0</code>. The outer <code>int</code> writes a whole number without the decimal point."
      },
      {
        type: "predict",
        question: "What does this print?",
        code: "hours = 47.9\nprint(int(hours // 24), int(hours % 24))",
        options: ["1 23", "2 0", "1 24"],
        correctIndex: 0,
        explanation: "Only 24 hours fit into the first day. The other 23.9 hours have not completed a second day. Dropping the fraction gives 23, not 24."
      }
    ],
    task: {
      title: "Space Mission Briefing",
      prompt: "Report the travel time of a spacecraft and the one-way radio delay to the same destination.",
      specs: [
        "Read the destination, distance in millions of kilometers and positive cruise speed in km/s, one per line.",
        "Display distance to one decimal place. Use the original distance for both travel times.",
        "Report complete days and remaining whole hours. Discard any fraction of the last hour.",
        "Radio signals travel at 299,792.458 km/s. Report the one-way delay in minutes to two decimal places.",
        "A distance of <code>2.5</code> means 2,500,000 km. One hour is 3,600 seconds and one day is 24 hours."
      ],
      examples: [
        {
          kind: "format",
          output: "Mission: <target>\nDistance: <million_km (1 decimal)> million km\nCruise time: <days> days, <hours> hours\nSignal delay: <minutes (2 decimals)> min"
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
        },
        {
          label: "Keep the unrounded distance for both times",
          inputs: ["Station", "0.1728", "1"],
          expected: "Mission: Station\nDistance: 0.2 million km\nCruise time: 2 days, 0 hours\nSignal delay: 0.01 min"
        }
      ],
      astConstraints: [],
      syntax: "name = input()\nsize = float(input())\nprint(f\"{name}: {size:.1f} m\")",
      syntaxNote: "<code>:.1f</code> displays one decimal place. The value stored in <code>size</code> stays unchanged.",
      syntaxInputs: ["Gate", "3.24"],
      syntaxOutput: "Gate: 3.2 m",
      reflection: [
        "Double only the spacecraft speed. Which time changes?",
        "The cruise takes half as long. Neither the distance nor the signal speed changed, so the delay stays the same."
      ],
      hints: [
        "Do the distance and speed use the same unit of length?",
        "An incomplete hour contributes neither a day nor a whole hour."
      ],
      solution: {
        code: "target = input()\ndistance_mkm = float(input())\nspeed_kms = float(input())\n\ndistance_km = distance_mkm * 1_000_000\ntotal_hours = int((distance_km / speed_kms) // 3600)\ndays = total_hours // 24\nhours = total_hours % 24\nsignal_min = (distance_km / 299792.458) / 60\n\nprint(f\"Mission: {target}\")\nprint(f\"Distance: {distance_mkm:.1f} million km\")\nprint(f\"Cruise time: {days} days, {hours} hours\")\nprint(f\"Signal delay: {signal_min:.2f} min\")",
        explain: [
          "Multiply millions of kilometers by one million before dividing by either speed. Both quotients are in seconds.",
          "For 49.8 hours, keep 49 complete hours. <code>49 // 24</code> gives 2 days and <code>49 % 24</code> gives 1 hour. The signal calculation instead keeps fractional minutes."
        ]
      }
    },
    variant: null
  },

  /* ------------------------------------------------------------------ 1.7 Chapter review */
  {
    id: "1.7",
    chapterId: "ch1",
    number: "1.7",
    title: "Chapter 1 Review",
    body: [],
    task: {
      title: "Circle from a Radius",
      prompt: "Find the area and circumference of a circle of radius r.",
      specs: [
        "Input: one radius, possibly decimal. The area is πr² and the circumference is 2πr.",
        "Print <code>Area: &lt;value&gt;</code> then <code>Circumference: &lt;value&gt;</code> on separate lines, each with exactly two decimal places."
      ],
      starterCode: "",
      usesInput: true,
      defaultSampleInputs: [
        "5"
      ],
      examples: [
        {input: "3", output: "Area: 28.27\nCircumference: 18.85"}
      ],
      tests: [
        {
          label: "r = 5",
          inputs: [
            "5"
          ],
          expected: "Area: 78.54\nCircumference: 31.42"
        },
        {
          label: "r = 1.5",
          inputs: [
            "1.5"
          ],
          expected: "Area: 7.07\nCircumference: 9.42"
        },
        {
          label: "r = 0",
          inputs: [
            "0"
          ],
          expected: "Area: 0.00\nCircumference: 0.00"
        }
      ],
      astConstraints: [],
      syntax: "import math\nx = float(input())\nprint(f\"Half pi: {math.pi / 2:.2f}\")\nprint(x ** 2)",
      syntaxNote: "<code>math.pi</code> supplies π. Inside the braces, Python divides it by 2 before applying <code>:.2f</code>. The second line of output is the input number squared, not part of the formatted text.",
      syntaxInputs: ["3"],
      syntaxOutput: "Half pi: 1.57\n9.0",
      reflection: [
        "If the radius triples, what changes by a factor of nine?",
        "Area uses the radius twice. Circumference uses it only once, so it triples."
      ],
      hints: ["When you double the radius, which result should quadruple?"],
      solution: {
        code: "import math\n\nr = float(input())\narea = math.pi * r ** 2\ncircumference = 2 * math.pi * r\nprint(f\"Area: {area:.2f}\")\nprint(f\"Circumference: {circumference:.2f}\")",
        explain: [
          "For radius 3, area is <code>9 * math.pi</code> and circumference is <code>6 * math.pi</code>.",
          "Both calculations use the original radius. Only the printed values are shortened to <code>28.27</code> and <code>18.85</code>."
        ]
      }
    },
    variant: {
      title: "Seconds to Hours, Minutes, Seconds",
      prompt: "Express an elapsed time in hours, minutes and seconds.",
      specs: [
        "Input: a nonnegative integer number of seconds.",
        "Print <code>&lt;h&gt; h &lt;m&gt; min &lt;s&gt; s</code>. Minutes and seconds must each be between 0 and 59."
      ],
      starterCode: "",
      usesInput: true,
      defaultSampleInputs: [
        "3725"
      ],
      examples: [
        {input: "3662", output: "1 h 1 min 2 s"}
      ],
      tests: [
        {
          label: "3725 s",
          inputs: [
            "3725"
          ],
          expected: "1 h 2 min 5 s"
        },
        {
          label: "59 s",
          inputs: [
            "59"
          ],
          expected: "0 h 0 min 59 s"
        },
        {
          label: "86399 s",
          inputs: [
            "86399"
          ],
          expected: "23 h 59 min 59 s"
        },
        {
          label: "7200 s",
          inputs: [
            "7200"
          ],
          expected: "2 h 0 min 0 s"
        }
      ],
      astConstraints: [],
      syntax: "print(29 // 6, 29 % 6)",
      syntaxNote: "This prints <code>4 5</code>: four full groups of six and five left over.",
      syntaxOutput: "4 5",
      hints: ["Where should <code>3599</code> and <code>3600</code> differ?"],
      solution: {
        code: "total = int(input())\nhours = total // 3600\nleft = total % 3600\nminutes = left // 60\nseconds = left % 60\nprint(f\"{hours} h {minutes} min {seconds} s\")",
        explain: [
          "3661 seconds contains one full hour. The remainder of 61 seconds contains one minute and one second.",
          "Using the original 3661 to calculate minutes would count the first hour again, giving 61 minutes."
        ]
      }
    }
  }
];
