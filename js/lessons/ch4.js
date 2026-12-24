/* Chapter 4: Functions (Lessons 4.1–4.5 + 4.6 Mini-Program) */

export const CH4_LESSONS = [
  {
    id: "4.1",
    chapterId: "ch4",
    number: "4.1",
    title: "Defining Functions & Parameters",
    body: [
      {
        type: "p",
        html: "You already call functions such as <code>print</code>. Now define one yourself. Suppose you want <code>double(4)</code> to give 8 and <code>double(7)</code> to give 14. The operation stays the same; only the input changes."
      },
      {
        type: "p",
        html: "Read <code>def double(n):</code> as “define a function called double with one parameter named n.” A parameter is a name for a value the caller will supply. The colon starts the indented body. <code>return</code> sends the calculated value back to the call."
      },
      {
        type: "syntax",
        title: "Defining and calling a function",
        code: "def function_name(param1, param2):\n    ...\n    return result\n\nanswer = function_name(arg1, arg2)",
        items: [
          ["def", "Keyword ('define') that creates a function; end the header line with :."],
          ["param1, param2", "Input parameter names; write () if the function takes no inputs."],
          ["return result", "Sends a value back to the caller and exits the function immediately."]
        ]
      },
      {type: "code", code: "def double(n):\n    return n * 2\n\nprint(double(4))\nprint(double(7))"},
      {
        type: "p",
        html: "In <code>double(4)</code>, 4 is the argument: the actual value given to <code>n</code>. The call produces 8, so the outer call behaves like <code>print(8)</code>. The next call starts again with 7."
      },
      {type: "break"},
      {
        type: "p",
        html: "Defining a function only stores it in memory—its indented body does <em>not</em> run until you call it. Run the example below to trace how each call passes a new argument to parameter <code>k</code>:"
      },
      {
        type: "code",
        code: "def kelvin_to_celsius(k):\n    return k - 273.15\n\nprint(kelvin_to_celsius(300))\nprint(kelvin_to_celsius(273.15))"
      },
      {
        type: "p",
        html: "In <code>kelvin_to_celsius(300)</code>, <code>k</code> receives <code>300</code>, <code>return</code> sends <code>26.85</code> back to the call site, and <code>print</code> displays it. The next line calls the same function again with <code>k = 273.15</code>, returning <code>0.0</code>."
      },
      {type: "break"},
      {
        type: "p",
        html: "A definition alone produces no output. On Practice, Run example calls your function with the displayed arguments. Step next to the call follows it line by line. Neither changes your draft. Check tries other cases too."
      },
      {
        type: "table",
        headers: ["Code", "What happens"],
        rows: [
          ["def double(n): …", "Defines a function. No call yet."],
          ["answer = double(4)", "n gets 4. A return of 8 assigns 8 to answer."],
          ["print(answer)", "Displays 8."]
        ]
      },
      {type: "code", code: "def double(n):\n    return n * 2\n\nanswer = double(4)\nprint(answer)"}
    ],
    task: {
      title: "Clamping a Value",
      prompt: "Write clamp(value, low, high) to keep a number within the range [low, high].",
      specs: [
        "<code>clamp(value, low, high)</code> receives three numbers with <code>low &lt;= high</code>.",
        "Return <code>low</code> if <code>value &lt; low</code>, return <code>high</code> if <code>value &gt; high</code>, or return <code>value</code> unchanged if <code>low &lt;= value &lt;= high</code>."
      ],
      examples: [
        { input: "clamp(15, 0, 10)", output: "10" },
        { input: "clamp(-3, 0, 10)", output: "0" },
        { input: "clamp(7, 0, 10)", output: "7" }
      ],
      usesInput: false,
      defaultSampleInputs: [],
      tests: [
        {label: "Above upper bound", call: "clamp", args: [15, 0, 10], expectedReturn: 10},
        {label: "Below lower bound", call: "clamp", args: [-3, 0, 10], expectedReturn: 0},
        {label: "Inside bounds", call: "clamp", args: [7, 0, 10], expectedReturn: 7},
        {label: "Exact boundary", call: "clamp", args: [10, 0, 10], expectedReturn: 10},
        {label: "Negative float range", call: "clamp", args: [-2.5, -5, -1], expectedReturn: -2.5},
        {label: "Identical limits", call: "clamp", args: [7, 5, 5], expectedReturn: 5}
      ],
      astConstraints: [
        { kind: "require_node", node: "FunctionDef", message: "Define clamp using def." }
      ],
      syntax: "def area(width, height):\n    return width * height\n\nprint(area(3, 4))",
      syntaxNote: "<code>def</code> defines the function. The call supplies 3 and 4. <code>return</code> sends 12 back to <code>print</code>.",
      syntaxOutput: "12",
      reflection: ["What happens if both limits are 5?", "Only 5 is allowed, whatever the original value was."],
      hints: [
        "Check <code>value &lt; low</code> (return <code>low</code>) and <code>value &gt; high</code> (return <code>high</code>); otherwise return <code>value</code> unchanged."
      ],
      solution: {
        code: "def clamp(value, low, high):\n    if value < low:\n        return low\n    if value > high:\n        return high\n    return value",
        explain: [
          "For <code>clamp(12, 0, 10)</code>, the lower test fails and the upper one returns 10.",
          "A value of 7 fails both tests, so the last line returns 7 unchanged. Returning ends this call immediately."
        ]
      }
    },
    variant: {
      title: "Celsius to Fahrenheit",
      prompt: "Convert a temperature from Celsius to Fahrenheit.",
      specs: [
        "<code>c_to_f(celsius)</code> returns the temperature in °F, without rounding. The conversion is °F = °C × 9/5 + 32."
      ],
      examples: [
        { input: "c_to_f(0)", output: "32.0" },
        { input: "c_to_f(100)", output: "212.0" }
      ],
      usesInput: false,
      defaultSampleInputs: [],
      tests: [
        { label: "0 C -> 32.0 F", call: "c_to_f", args: [0], expectedReturn: 32.0 },
        { label: "100 C -> 212.0 F", call: "c_to_f", args: [100], expectedReturn: 212.0 },
        { label: "-40 C -> -40.0 F", call: "c_to_f", args: [-40], expectedReturn: -40.0 }
      ],
      astConstraints: [],
      syntax: "def area(width, height):\n    return width * height\n\nprint(area(3, 4))",
      syntaxNote: "<code>def</code> defines the function. The call supplies 3 and 4. <code>return</code> sends 12 back to <code>print</code>.",
      syntaxOutput: "12",
      hints: [
        "Return <code>celsius * 9 / 5 + 32</code> directly without rounding (check: <code>-40</code> should return <code>-40.0</code>)."
      ],
      solution: {
        code: "def c_to_f(celsius):\n    return celsius * 9 / 5 + 32",
        explain: [
          "For 10 degrees, scaling by <code>9 / 5</code> gives 18. Adding the offset gives 50.",
          "The offset belongs after the scaling. At zero Celsius the result should be 32."
        ]
      }
    }
  },

  {
    id: "4.2",
    chapterId: "ch4",
    number: "4.2",
    title: "return vs. print & Early Returns",
    body: [
      {
        type: "p",
        html: "Suppose you need to double a number and then add 1 to the result. Seeing <code>10</code> on screen is useful to you. The next line of code needs the number itself."
      },
      {
        type: "p",
        html: "<strong><code>return</code></strong> hands a value back to the caller and exits the function immediately. If a function reaches the end without running a <code>return</code>, Python automatically hands back <code>None</code>:"
      },
      {
        type: "predict",
        question: "What does this snippet print on the second line?",
        code: "def double(x):\n    print(x * 2)\n\nresult = double(5)\nprint(\"result is:\", result)",
        options: ["result is: 10", "result is: None", "result is: 5", "Error"],
        correctIndex: 1,
        explanation: "<code>double(5)</code> prints <code>10</code> to the console, then reaches the end without a <code>return</code> statement, so <code>result</code> receives <code>None</code>."
      },
      {type: "break"},
      {
        type: "p",
        html: "Compare the code below with the previous example. <code>return</code> ends the entire function, even inside a loop. In the second function, the last line runs only if the loop never found a match."
      },
      {type: "code", code: "def double(x):\n    return x * 2\n\nresult = double(5)\nprint(result + 1)"},
      {
        type: "code",
        code: "def first_multiple_of_7(start, stop):\n    for n in range(start, stop + 1):\n        if n % 7 == 0:\n            return n     # exits immediately on first match\n    return None\n\nprint(first_multiple_of_7(10, 30))"
      },
      {
        type: "p",
        html: "The loop tries 10, 11, 12 and 13 before it finds 14. At that point <code>return n</code> ends the call. It never tests 15. By contrast, <code>break</code> would leave only the loop and reach the final <code>return None</code>."
      },
      {type: "break"},
      {
        type: "p",
        html: "The console and the caller receive different things. Compare these two calls with the same argument."
      },
      {
        type: "code",
        code: "def show(n):\n    print(n * 2)\n\ndef give(n):\n    return n * 2\n\na = show(4)\nb = give(4)\nprint(a, b)"
      },
      {
        type: "table",
        headers: ["Statement", "Printed during call", "Value stored"],
        rows: [["a = show(4)", "8", "None"], ["b = give(4)", "nothing", "8"]]
      },
      {
        type: "p",
        html: "The last line prints <code>None 8</code>. When an exercise asks a function to <strong>return</strong> a value, tests inspect the returned value—printing it to the screen instead returns <code>None</code> and fails the check."
      }
    ],
    task: {
      title: "Sum of Digits",
      prompt: "What is the sum of the digits in an integer?",
      specs: ["<code>sum_digits(n)</code> returns an integer. Ignore the minus sign. The digit sum of zero is zero."],
      examples: [
        { input: "sum_digits(405)", output: "9" },
        { input: "sum_digits(-99)", output: "18" }
      ],
      usesInput: false,
      defaultSampleInputs: [],
      tests: [
        { label: "405 -> 9", call: "sum_digits", args: [405], expectedReturn: 9 },
        { label: "-99 -> 18", call: "sum_digits", args: [-99], expectedReturn: 18 },
        { label: "0 -> 0", call: "sum_digits", args: [0], expectedReturn: 0 },
        { label: "123456 -> 21", call: "sum_digits", args: [123456], expectedReturn: 21 }
      ],
      astConstraints: [],
      syntax: "def last_digit(n):\n    n = abs(n)\n    return n % 10\n\nprint(last_digit(-47), 47 // 10)",
      syntaxNote: "<code>abs</code> removes the minus sign, <code>% 10</code> gives the last digit (<code>7</code>), and <code>// 10</code> drops it (<code>4</code>). <code>return</code> hands the value back to the caller.",
      syntaxOutput: "7 4",
      reflection: [
        "What would go wrong if the function printed the sum instead?",
        "A caller trying to add 1 would receive <code>None</code> instead of the sum."
      ],
      hints: [
        "Take <code>n = abs(n)</code> first, then loop <code>while n &gt; 0:</code> adding <code>n % 10</code> (last digit) and removing it with <code>n //= 10</code>."
      ],
      solution: {
        code: "def sum_digits(n):\n    n = abs(n)\n    total = 0\n    while n > 0:\n        total += n % 10\n        n //= 10\n    return total",
        explain: [
          "<code>abs(-305)</code> gives 305. Each remainder modulo 10 supplies the last digit: 5, then 0, then 3.",
          "Integer division removes that digit. The loop finishes with total 8. An initial zero already has the correct total."
        ]
      }
    },
    variant: {
      title: "Does the number contain this digit?",
      prompt: "Does a given digit appear anywhere in an integer?",
      specs: [
        "<code>has_digit(n, digit)</code> returns <code>True</code> or <code>False</code>. The digit is between 0 and 9. Ignore the sign of <code>n</code>.",
        "The number <code>0</code> contains one digit: zero."
      ],
      examples: [
        { input: "has_digit(405, 0)", output: "True" },
        { input: "has_digit(405, 7)", output: "False" }
      ],
      usesInput: false,
      defaultSampleInputs: [],
      tests: [
        { label: "405 contains 0", call: "has_digit", args: [405, 0], expectedReturn: true },
        { label: "405 lacks 7", call: "has_digit", args: [405, 7], expectedReturn: false },
        { label: "0 contains 0", call: "has_digit", args: [0, 0], expectedReturn: true },
        { label: "-82 contains 8", call: "has_digit", args: [-82, 8], expectedReturn: true }
      ],
      astConstraints: [],
      syntax: "def is_even(n):\n    return n % 2 == 0\n\nprint(is_even(8))",
      syntaxNote: "A comparison produces a Boolean. The function returns <code>True</code> here.",
      syntaxOutput: "True",
      hints: [
        "Handle <code>n == 0</code> separately (return <code>digit == 0</code>). Otherwise loop through digits and return <code>True</code> immediately on a match, returning <code>False</code> only after the loop finishes."
      ],
      solution: {
        code: "def has_digit(n, digit):\n    if n == 0:\n        return digit == 0\n    n = abs(n)\n    while n > 0:\n        if n % 10 == digit:\n            return True\n        n //= 10\n    return False",
        explain: [
          "Searching 305 for 0 first sees 5, then 0. The first match settles the question immediately.",
          "A failed comparison rules out only one digit. Return <code>False</code> after all digits fail. The number 0 itself needs a check because its loop never starts."
        ]
      }
    }
  },

  {
    id: "4.3",
    chapterId: "ch4",
    number: "4.3",
    title: "Default & Keyword Arguments",
    body: [
      {
        type: "p",
        html: "Imagine a greeting function where most callers want <code>\"Hello\"</code> and <code>\"!\"</code>, while a few want to customize them. Requiring every caller to pass all three arguments every time makes calls noisy."
      },
      {
        type: "p",
        html: "A default is the value a parameter receives when the caller leaves it out. In <code>def greet(name, mark=\"!\"):</code>, <code>name</code> is required and <code>mark</code> is optional. Put required positional parameters first."
      },
      {
        type: "syntax",
        title: "Default values & keyword arguments",
        code: "def greet(name, greeting=\"Hello\", mark=\"!\"):\n    return f\"{greeting}, {name}{mark}\"\n\ngreet(\"Ada\")\ngreet(\"Ada\", mark=\".\")",
        items: [
          ["param=default", "Optional parameter; required parameters must always come before optional ones."],
          ["name=value", "Keyword argument in a call lets you pass a parameter by name in any order."]
        ]
      },
      {
        type: "code",
        code: "def greet(name, mark=\"!\"):\n    return f\"Hi {name}{mark}\"\n\nprint(greet(\"Sam\"))\nprint(greet(\"Sam\", \"?\"))"
      },
      {type: "break"},
      {
        type: "p",
        html: "When calling a function, you can also pass arguments by parameter name—called <strong>keyword arguments</strong>—so you can override a later parameter without retyping the earlier ones:"
      },
      {
        type: "code",
        code: "def greet(name, greeting=\"Hello\", punctuation=\"!\"):\n    return f\"{greeting}, {name}{punctuation}\"\n\nprint(greet(\"Ada\"))\nprint(greet(\"Ada\", punctuation=\".\"))"
      },
      {
        type: "p",
        html: "The second call sets <code>punctuation=\".\"</code> by name, so <code>greeting</code> keeps its default <code>\"Hello\"</code>. By contrast, writing <code>greet(\"Ada\", \".\")</code> without a name fills the second position (<code>greeting</code>), producing <code>\"., Ada!\"</code>."
      }
    ],
    task: {
      title: "Flexible Price Formatter",
      prompt: "Write format_price(amount, currency=\"$\", tax_rate=0.0) to format a price including tax.",
      specs: [
        "<code>amount</code> is the pre-tax price and <code>tax_rate</code> is a decimal rate (e.g. <code>0.08</code> means 8% tax, so total is <code>amount * (1 + tax_rate)</code>).",
        "Return a string with <code>currency</code> immediately followed by the total formatted to exactly 2 decimal places (e.g. <code>\"$10.80\"</code>)."
      ],
      examples: [
        { input: "format_price(10)", output: "'$10.00'" },
        { input: "format_price(10, tax_rate=0.08)", output: "'$10.80'" }
      ],
      usesInput: false,
      defaultSampleInputs: [],
      tests: [
        { label: "Default currency and 0% tax", call: "format_price", args: [10], expectedReturn: "$10.00" },
        { label: "Keyword tax_rate only", call: "format_price", args: [10], kwargs: { tax_rate: 0.08 }, expectedReturn: "$10.80" },
        { label: "Custom currency + tax", call: "format_price", args: [25, "€", 0.2], expectedReturn: "€30.00" },
        { label: "Zero amount", call: "format_price", args: [0, "£"], expectedReturn: "£0.00" }
      ],
      astConstraints: [],
      syntax: "def greet(name, mark=\"!\"):\n    return f\"Hi {name}{mark}\"\n\nprint(greet(\"Sam\", mark=\"?\"))",
      syntaxNote: "Omitting <code>mark</code> uses <code>!</code>. The named argument here changes it to <code>?</code>.",
      syntaxOutput: "Hi Sam?",
      reflection: [
        "Is leaving out an optional argument the same as passing zero?",
        "No. Omitting it selects its default. Zero is an explicit value."
      ],
      hints: [
        "Give default values <code>currency=\"$\"</code> and <code>tax_rate=0.0</code> in the <code>def</code> header, multiply <code>amount * (1 + tax_rate)</code>, and return an f-string with <code>:.2f</code>."
      ],
      solution: {
        code: "def format_price(amount, currency=\"$\", tax_rate=0.0):\n    total = amount * (1 + tax_rate)\n    return f\"{currency}{total:.2f}\"",
        explain: [
          "<code>format_price(20)</code> takes both defaults and yields <code>\"$20.00\"</code>.",
          "<code>format_price(20, tax_rate=0.1)</code> changes only the rate. The original currency remains and the total is <code>\"$22.00\"</code>."
        ]
      }
    },
    variant: {
      title: "Configurable Step Counter",
      prompt: "Write sum_range(stop, start=0, step=1) to sum numbers from start up to stop.",
      specs: [
        "Start at <code>start</code> and move by <code>step</code> (nonzero; may be negative), stopping before reaching or passing <code>stop</code>—the exact same sequence as <code>range(start, stop, step)</code>.",
        "Return the integer sum, or <code>0</code> if the sequence is empty."
      ],
      examples: [
        { input: "sum_range(5)", output: "10" },
        { input: "sum_range(10, start=2, step=2)", output: "20" }
      ],
      usesInput: false,
      defaultSampleInputs: [],
      tests: [
        { label: "sum_range(5) -> 10", call: "sum_range", args: [5], expectedReturn: 10 },
        { label: "sum_range(10, start=2, step=2) -> 20", call: "sum_range", args: [10], kwargs: { start: 2, step: 2 }, expectedReturn: 20 },
        { label: "sum_range(5, 5) -> 0", call: "sum_range", args: [5, 5], expectedReturn: 0 }
      ],
      astConstraints: [],
      syntax: "def greet(name, mark=\"!\"):\n    return f\"Hi {name}{mark}\"\n\nprint(greet(\"Sam\", mark=\"?\"))",
      syntaxNote: "Omitting <code>mark</code> uses <code>!</code>. The named argument here changes it to <code>?</code>.",
      syntaxOutput: "Hi Sam?",
      hints: [
        "Pass the parameters to Python's built-in <code>range(start, stop, step)</code> (notice the parameter order differs from <code>sum_range(stop, start=0, step=1)</code>) and sum them."
      ],
      solution: {
        code: "def sum_range(stop, start=0, step=1):\n    total = 0\n    for n in range(start, stop, step):\n        total += n\n    return total",
        explain: [
          "<code>sum_range(8, start=2, step=2)</code> visits 2, 4 and 6, giving 12.",
          "The function accepts <code>stop</code> first, but <code>range</code> takes <code>start</code> first. Its stop is excluded."
        ]
      }
    }
  },

  {
    id: "4.4",
    chapterId: "ch4",
    number: "4.4",
    title: "Scope & Local Variables",
    body: [
      {
        type: "p",
        html: "A variable's <strong>scope</strong> is the region of the program where that name exists. Variables assigned inside a function are <strong>local</strong> to that function—they are completely separate from variables with the same name outside it:"
      },
      {
        type: "code",
        code: "x = 100\n\ndef test():\n    x = 5\n    print(\"inside:\", x)\n\ntest()\nprint(\"outside:\", x)"
      },
      {
        type: "p",
        html: "Inside <code>test()</code>, <code>x = 5</code> creates a local variable that disappears when the function finishes. The outer <code>x</code> stays <code>100</code>, so the program prints <code>inside: 5</code> followed by <code>outside: 100</code>."
      },
      {type: "break"},
      {
        type: "p",
        html: "Function parameters are also local variables. Each call starts with its own fresh copy of the parameter, and reassigning it inside the function never changes the caller's variable:"
      },
      {
        type: "code",
        code: "def advance(x):\n    x += 1\n    return x\n\nx = 5\ny = advance(x)\nz = advance(x)\nprint(x, y, z)"
      },
      {
        type: "p",
        html: "Both calls receive <code>5</code> from the outer <code>x</code>, add 1 to their own local <code>x</code>, and return <code>6</code>. The outer <code>x</code> stays <code>5</code>, so the output is <code>5 6 6</code>. To pass the updated value into the second call, write <code>z = advance(y)</code>."
      }
    ],
    task: {
      title: "Compound Growth Calculator",
      prompt: "What is a deposit worth after several years of compound interest?",
      specs: [
        "<code>compound_amount(principal, annual_rate, years)</code> starts with the principal. Each year earns interest on the full balance, including earlier interest. A rate of <code>0.05</code> means 5%.",
        "Return the final balance rounded to two decimal places. Zero years earns no interest."
      ],
      examples: [
        { input: "compound_amount(1000, 0.05, 2)", output: "1102.5" },
        { input: "compound_amount(500, 0.1, 0)", output: "500.0" }
      ],
      usesInput: false,
      defaultSampleInputs: [],
      tests: [
        { label: "1000 at 5% for 2 years", call: "compound_amount", args: [1000, 0.05, 2], expectedReturn: 1102.5 },
        { label: "0 years -> 500.0", call: "compound_amount", args: [500, 0.1, 0], expectedReturn: 500.0 },
        { label: "1000 at 7% for 10 years", call: "compound_amount", args: [1000, 0.07, 10], expectedReturn: 1967.15 }
      ],
      astConstraints: [],
      syntax: "def advance(start, steps):\n    x = start\n    for i in range(steps):\n        x += 2\n    return x\n\nprint(advance(3, 2))",
      syntaxNote: "<code>x</code> belongs to one call. <code>advance(3, 2)</code> returns <code>7</code>.",
      syntaxOutput: "7",
      reflection: [
        "Should a second identical call start from the previous balance?",
        "No. Each call starts with its own parameters. Use the previous result explicitly if you want to continue."
      ],
      hints: [
        "Loop <code>years</code> times multiplying the balance by <code>(1 + annual_rate)</code> each year, and round to 2 decimal places only when returning."
      ],
      solution: {
        code: "def compound_amount(principal, annual_rate, years):\n    amount = float(principal)\n    for _ in range(years):\n        amount *= 1 + annual_rate\n    return round(amount, 2)",
        explain: [
          "With 100 and rate 0.1, the first year ends at 110. The second increase is 11 because the new base is 110.",
          "Each call initializes its own amount. Zero years leaves the principal unchanged. Rounding happens after all years."
        ]
      }
    },
    variant: {
      title: "1D Motion Stepper",
      prompt: "Write position_after(x0, v0, a, dt, steps) to simulate 1D motion over discrete time steps.",
      specs: [
        "Start with position <code>x = x0</code> and velocity <code>v = v0</code>, with constant acceleration <code>a</code>.",
        "Repeat <code>steps</code> times: first update position (<code>x += v * dt</code>), then update velocity (<code>v += a * dt</code>).",
        "Return the final <code>x</code> rounded to 4 decimal places."
      ],
      examples: [
        { input: "position_after(0, 10, 0, 0.5, 4)", output: "20.0" }
      ],
      usesInput: false,
      defaultSampleInputs: [],
      tests: [
        { label: "Constant velocity", call: "position_after", args: [0, 10, 0, 0.5, 4], expectedReturn: 20.0 },
        { label: "Constant acceleration", call: "position_after", args: [0, 0, 2, 1.0, 3], expectedReturn: 6.0 },
        { label: "0 steps -> x0", call: "position_after", args: [5.5, 10, -9.8, 0.1, 0], expectedReturn: 5.5 }
      ],
      astConstraints: [],
      syntax: "def advance(start, steps):\n    x = start\n    for i in range(steps):\n        x += 2\n    return x\n\nprint(advance(3, 2))",
      syntaxNote: "<code>x</code> belongs to one call. <code>advance(3, 2)</code> returns <code>7</code>.",
      syntaxOutput: "7",
      hints: [
        "Inside the loop, update position first (<code>x += v * dt</code>) and velocity second (<code>v += a * dt</code>); reversing the two lines changes the result."
      ],
      solution: {
        code: "def position_after(x0, v0, a, dt, steps):\n    x = float(x0)\n    v = float(v0)\n    for _ in range(steps):\n        x += v * dt\n        v += a * dt\n    return round(x, 4)",
        explain: [
          "For <code>x = 0</code>, <code>v = 2</code>, <code>a = 1</code> and <code>dt = 1</code>, the first position is 2. The new velocity is 3.",
          "The second position is 5. Updating velocity before position would incorrectly use the next velocity for the current step."
        ]
      }
    }
  },

  {
    id: "4.5",
    chapterId: "ch4",
    number: "4.5",
    title: "Helper Functions & Decomposition",
    body: [
      {
        type: "p",
        html: "When a problem has two distinct jobs—for instance, checking whether a number is even and counting how many even numbers appear up to a limit—split the smaller job into a <strong>helper function</strong>. Each function stays short, readable, and easy to test on its own:"
      },
      {
        type: "code",
        code: "def is_even(n):\n    return n % 2 == 0\n\ndef count_evens(limit):\n    count = 0\n    for i in range(1, limit + 1):\n        if is_even(i):\n            count += 1\n    return count\n\nprint(count_evens(10))"
      },
      {
        type: "p",
        html: "<code>count_evens(10)</code> loops through <code>1..10</code> and calls <code>is_even(i)</code> on each number. Whenever <code>is_even(i)</code> returns <code>True</code> (for <code>2, 4, 6, 8, 10</code>), <code>count</code> increases by 1, returning <code>5</code>."
      },
      {type: "break"},
      {
        type: "p",
        html: "When one function calls another, the caller pauses. Follow just the second pass of <code>count_evens(3)</code>."
      },
      {
        type: "table",
        headers: ["Active call", "Local values", "Next action"],
        rows: [
          ["count_evens(3)", "i = 2, count = 0", "Call is_even(2)"],
          ["is_even(2)", "n = 2", "Return True"],
          ["count_evens(3)", "i = 2, count = 0", "Increment count to 1"]
        ]
      },
      {
        type: "p",
        html: "The statement <code>if is_even(i):</code> needs a truth value. At <code>i = 2</code> the helper returns <code>True</code>, so the caller behaves as if it had read <code>if True:</code>. The helper has finished; the counting loop has not."
      }
    ],
    task: {
      title: "Calendar Helper: Days in a Month",
      prompt: "Write two calendar functions: one to check leap years, and one to return the number of days in a month.",
      specs: [
        "<code>is_leap_year(year)</code>: return <code>True</code> if <code>year</code> is divisible by 400, <strong>or</strong> divisible by 4 and not divisible by 100; otherwise return <code>False</code>.",
        "<code>days_in_month(year, month)</code> (months <code>1</code>–<code>12</code>): return <code>29</code> for month 2 in a leap year (<code>28</code> otherwise), <code>30</code> for months <code>4, 6, 9, 11</code>, and <code>31</code> for all other months."
      ],
      examples: [
        { input: "days_in_month(2024, 2)", output: "29" },
        { input: "days_in_month(1900, 2)", output: "28" }
      ],
      usesInput: false,
      defaultSampleInputs: [],
      tests: [
        { label: "is_leap_year(2024) -> True", call: "is_leap_year", args: [2024], expectedReturn: true },
        { label: "is_leap_year(1900) -> False", call: "is_leap_year", args: [1900], expectedReturn: false },
        { label: "Feb 2024 -> 29", call: "days_in_month", args: [2024, 2], expectedReturn: 29 },
        { label: "Feb 1900 -> 28", call: "days_in_month", args: [1900, 2], expectedReturn: 28 },
        { label: "Feb 2000 -> 29", call: "days_in_month", args: [2000, 2], expectedReturn: 29 },
        { label: "April -> 30", call: "days_in_month", args: [2026, 4], expectedReturn: 30 },
        { label: "December -> 31", call: "days_in_month", args: [2026, 12], expectedReturn: 31 }
      ],
      astConstraints: [],
      syntax: "def square(n):\n    return n * n\n\ndef cost(side):\n    return 3 * square(side)\n\nprint(cost(2))",
      syntaxNote: "<code>cost(2)</code> calls <code>square(2)</code> and gets 4 back. It returns <code>12</code>.",
      syntaxOutput: "12",
      reflection: [
        "Would a bug in leap-year logic affect April?",
        "No. February changes length with the year, but April always has 30 days."
      ],
      hints: [
        "Call your <code>is_leap_year(year)</code> helper inside <code>days_in_month</code> when <code>month == 2</code>; check <code>month in (4, 6, 9, 11)</code> for 30-day months, and return <code>31</code> otherwise."
      ],
      solution: {
        code: "def is_leap_year(year):\n    return year % 4 == 0 and (year % 100 != 0 or year % 400 == 0)\n\ndef days_in_month(year, month):\n    if month == 2:\n        if is_leap_year(year):\n            return 29\n        return 28\n    if month in (4, 6, 9, 11):\n        return 30\n    return 31",
        explain: [
          "February is the only month whose length depends on the year. The helper returns <code>False</code> for 1900 and <code>True</code> for 2000.",
          "After February returns 28 or 29, the four short months return 30. Every remaining valid month has 31 days."
        ]
      }
    },
    variant: {
      title: "Elapsed Minutes",
      prompt: "Write two time functions to find how many minutes elapsed between two clock times (possibly crossing midnight).",
      specs: [
        "<code>minutes(h, m)</code>: return total minutes since <code>00:00</code> (<code>h</code> is 0–23, <code>m</code> is 0–59).",
        "<code>elapsed(h1, m1, h2, m2)</code>: return minutes from <code>(h1, m1)</code> to <code>(h2, m2)</code>. If the end time is earlier than the start time, the trip crossed midnight (add 24 hours). Equal times return <code>0</code>."
      ],
      examples: [{input: "minutes(2, 15)", output: "135"}, {input: "elapsed(23, 50, 0, 10)", output: "20"}],
      usesInput: false,
      defaultSampleInputs: [],
      tests: [
        {label: "Midnight", call: "minutes", args: [0, 0], expectedReturn: 0},
        {label: "Last minute", call: "minutes", args: [23, 59], expectedReturn: 1439},
        {label: "Within an hour", call: "elapsed", args: [10, 3, 10, 40], expectedReturn: 37},
        {label: "Across noon", call: "elapsed", args: [11, 50, 13, 2], expectedReturn: 72},
        {label: "Across midnight", call: "elapsed", args: [23, 50, 0, 10], expectedReturn: 20},
        {label: "Equal times", call: "elapsed", args: [7, 35, 7, 35], expectedReturn: 0}
      ],
      astConstraints: [],
      syntax: "def square(n):\n    return n * n\n\ndef areas(a, b):\n    return square(a) + square(b)\n\nprint(areas(2, 3))",
      syntaxNote: "<code>areas(2, 3)</code> calls the helper twice. The two results, 4 and 9, add up to 13.",
      syntaxOutput: "13",
      hints: [
        "Convert both times with <code>minutes(h, m)</code> (<code>60 * h + m</code>). If <code>end &lt; start</code>, add <code>24 * 60</code> to <code>end</code> before subtracting <code>start</code>."
      ],
      solution: {
        code: "def minutes(h, m):\n    return 60 * h + m\n\ndef elapsed(h1, m1, h2, m2):\n    start = minutes(h1, m1)\n    end = minutes(h2, m2)\n    if end < start:\n        end += 24 * 60\n    return end - start",
        explain: [
          "23:50 is minute 1430. The next 00:10 is ten minutes into a new day, at minute 1450 on the same timeline.",
          "Subtracting gives 20. The strict comparison matters: equal times require no extra day."
        ]
      }
    }
  },

  {
    id: "4.6",
    chapterId: "ch4",
    number: "4.6",
    title: "Caesar Cipher",
    isMiniProgram: true,
    body: [
      {
        type: "p",
        html: "A Caesar cipher shifts each letter forward or backward through the 26-letter alphabet (wrapping past <code>z</code> back to <code>a</code>) while leaving spaces and punctuation unchanged. To do arithmetic on letters, convert between characters and their numeric codes with <code>ord()</code> and <code>chr()</code>."
      },
      {
        type: "p",
        html: "<code>ord(\"a\")</code> is <code>97</code> and <code>ord(\"y\")</code> is <code>121</code>. Subtract <code>97</code> so letters run from <code>0</code> to <code>25</code> (<code>y</code> becomes <code>24</code>), add the shift (<code>24 + 3 = 27</code>), and wrap around with <code>27 % 26 = 1</code>. Adding <code>97</code> back gives <code>98</code>, and <code>chr(98)</code> returns <code>\"b\"</code>:"
      },
      {
        type: "code",
        code: "base = ord(\"a\")\n# Shift 'y' forward by 3 -> wraps to 'b'\npos = (ord(\"y\") - base + 3) % 26\nprint(chr(base + pos))"
      },
      {type: "break"},
      {
        type: "p",
        html: "Uppercase letters have their own consecutive codes starting at <code>ord(\"A\") == 65</code> (so use <code>base = ord(\"A\")</code> for uppercase). Because Python compares single characters by their codes, <code>\"A\" &lt;= ch &lt;= \"Z\"</code> is <code>True</code> only for uppercase letters and <code>False</code> for lowercase letters, digits, or punctuation:"
      },
      {type: "code", code: "for ch in \"Az!\":\n    print(ch, ord(ch), \"A\" <= ch <= \"Z\")"}
    ],
    task: {
      title: "Caesar Cipher Encoder & Decoder",
      prompt: "Shift each English letter along the alphabet, wrapping past either end.",
      specs: [
        "<code>shift_char(ch, shift)</code> returns one character. Positive shifts move forward, negative shifts backward. For example, shifting <code>Z</code> by 1 gives <code>A</code>.",
        "<code>caesar(text, shift)</code> returns the entire shifted message. Preserve case and leave every character outside A–Z and a–z unchanged."
      ],
      examples: [
        { input: "caesar('Hello, Mars!', 3)", output: "'Khoor, Pduv!'" },
        { input: "caesar('Khoor, Pduv!', -3)", output: "'Hello, Mars!'" },
        { input: "shift_char('z', 2)", output: "'b'" }
      ],
      usesInput: false,
      defaultSampleInputs: [],
      tests: [
        { label: "Wrap lowercase z + 2 -> b", call: "shift_char", args: ["z", 2], expectedReturn: "b" },
        { label: "Wrap uppercase A - 1 -> Z", call: "shift_char", args: ["A", -1], expectedReturn: "Z" },
        { label: "Non-letter unchanged", call: "shift_char", args: ["!", 5], expectedReturn: "!" },
        { label: "Encode 'Hello, Mars!' (+3)", call: "caesar", args: ["Hello, Mars!", 3], expectedReturn: "Khoor, Pduv!" },
        { label: "Decode back (-3)", call: "caesar", args: ["Khoor, Pduv!", -3], expectedReturn: "Hello, Mars!" },
        { label: "Large shift (+29 == +3)", call: "caesar", args: ["XYZ", 29], expectedReturn: "ABC" }
      ],
      astConstraints: [],
      syntax: "code = ord(\"B\")\nprint(code, chr(code + 1))",
      syntaxNote: "<code>ord</code> converts a character to its number. <code>chr</code> converts a number back. This prints <code>66 C</code>.",
      syntaxOutput: "66 C",
      reflection: [
        "What happens if you shift by 26?",
        "Each letter completes a full turn. Its position is unchanged, just like a clock after 12 hours."
      ],
      hints: [
        "Use <code>base = ord(\"a\")</code> for lowercase and <code>base = ord(\"A\")</code> for uppercase, then wrap with <code>(ord(ch) - base + shift) % 26</code>.",
        "In <code>caesar(text, shift)</code>, loop over each character in <code>text</code> and accumulate <code>shift_char(ch, shift)</code>."
      ],
      solution: {
        code: "def shift_char(ch, shift):\n    if \"a\" <= ch <= \"z\":\n        base = ord(\"a\")\n        return chr(base + (ord(ch) - base + shift) % 26)\n    if \"A\" <= ch <= \"Z\":\n        base = ord(\"A\")\n        return chr(base + (ord(ch) - base + shift) % 26)\n    return ch\n\ndef caesar(text, shift):\n    result = \"\"\n    for ch in text:\n        result += shift_char(ch, shift)\n    return result",
        explain: [
          "For <code>Z</code>, subtracting the code for <code>A</code> gives position 25. A shift of 2 gives 27, and <code>27 % 26</code> wraps it to 1, the position of <code>B</code>.",
          "The helper uses a different base for lowercase letters. Other characters pass through unchanged, so spaces stay in place."
        ]
      }
    },
    variant: null
  },

  /* ------------------------------------------------------------------ 4.7 Chapter review */
  {
    id: "4.7",
    chapterId: "ch4",
    number: "4.7",
    title: "Chapter 4 Review",
    body: [],
    task: {
      title: "Primes",
      prompt: "Is a number prime, and which prime comes next?",
      specs: [
        "<code>is_prime(n)</code> returns <code>True</code> for a whole number greater than 1 with no positive divisors except 1 and itself. Otherwise it returns <code>False</code>.",
        "<code>next_prime(n)</code> returns the smallest prime strictly greater than <code>n</code>, even when <code>n</code> itself is prime."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        {
          input: "is_prime(97)",
          output: "True"
        },
        {
          input: "next_prime(13)",
          output: "17"
        }
      ],
      tests: [
        {
          label: "is_prime(1)",
          call: "is_prime",
          args: [
            1
          ],
          expectedReturn: false
        },
        {
          label: "is_prime(2)",
          call: "is_prime",
          args: [
            2
          ],
          expectedReturn: true
        },
        {
          label: "is_prime(15)",
          call: "is_prime",
          args: [
            15
          ],
          expectedReturn: false
        },
        {
          label: "is_prime(97)",
          call: "is_prime",
          args: [
            97
          ],
          expectedReturn: true
        },
        {
          label: "next_prime(13)",
          call: "next_prime",
          args: [
            13
          ],
          expectedReturn: 17
        },
        {
          label: "next_prime(0)",
          call: "next_prime",
          args: [
            0
          ],
          expectedReturn: 2
        },
        {
          label: "next_prime(89)",
          call: "next_prime",
          args: [
            89
          ],
          expectedReturn: 97
        }
      ],
      astConstraints: [],
      syntax: "def square(n):\n    return n * n\n\ndef cost(side):\n    return 3 * square(side)\n\nprint(cost(2))",
      syntaxNote: "The last line calls <code>cost</code> with 2. That call pauses to get <code>square(2)</code>, then uses the returned 4 in <code>3 * 4</code>. The final result goes back to <code>print</code>.",
      syntaxOutput: "12",
      reflection: [
        "Why is testing 9 different from testing 7?",
        "9 has a divisor exactly at its square root. Skipping that boundary misses 3."
      ],
      hints: [
        "In <code>is_prime(n)</code>, reject <code>n &lt; 2</code> first and return <code>False</code> as soon as any divisor divides <code>n</code> evenly. In <code>next_prime(n)</code>, start searching at <code>n + 1</code>."
      ],
      solution: {
        code: "def is_prime(n):\n    if n < 2:\n        return False\n    for d in range(2, n):\n        if n % d == 0:\n            return False\n    return True\n\n\ndef next_prime(n):\n    candidate = n + 1\n    while not is_prime(candidate):\n        candidate += 1\n    return candidate",
        explain: [
          "One divisor is enough to reject a candidate. To accept it, the loop must finish without finding any divisor. Numbers below 2 are excluded first.",
          "After 13 the candidates 14, 15 and 16 fail. The first success is 17. Starting at 14 avoids returning 13 itself."
        ]
      }
    },
    variant: {
      title: "Temperature Converter",
      prompt: "Convert a Celsius temperature to the requested scale.",
      specs: [
        "<code>convert(celsius, to=\"F\")</code> returns a number for <code>\"F\"</code> (°C × 9/5 + 32) or <code>\"K\"</code> (°C + 273.15).",
        "Return <code>None</code> for any other scale."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        {
          input: "convert(100)",
          output: "212.0"
        },
        {
          input: "convert(0, to=\"K\")",
          output: "273.15"
        }
      ],
      tests: [
        {
          label: "convert(100)",
          call: "convert",
          args: [
            100
          ],
          expectedReturn: 212.0
        },
        {
          label: "convert(-40, \"F\")",
          call: "convert",
          args: [
            -40,
            "F"
          ],
          expectedReturn: -40.0
        },
        {
          label: "convert(0, to=\"K\")",
          call: "convert",
          args: [
            0
          ],
          kwargs: {
            to: "K"
          },
          expectedReturn: 273.15
        },
        {
          label: "convert(25, to=\"X\")",
          call: "convert",
          args: [
            25
          ],
          kwargs: {
            to: "X"
          },
          expectedReturn: null
        }
      ],
      astConstraints: [],
      syntax: "def greet(name, mark=\"!\"):\n    return f\"Hi {name}{mark}\"\n\nprint(greet(\"Sam\", mark=\"?\"))",
      syntaxNote: "Omitting <code>mark</code> uses <code>!</code>. The named argument here changes it to <code>?</code>.",
      syntaxOutput: "Hi Sam?",
      hints: [
        "Give <code>to=\"F\"</code> as the default parameter, handle <code>\"F\"</code> and <code>\"K\"</code>, and return <code>None</code> for any other string."
      ],
      solution: {
        code: "def convert(celsius, to=\"F\"):\n    if to == \"F\":\n        return celsius * 9 / 5 + 32\n    elif to == \"K\":\n        return celsius + 273.15\n    return None",
        explain: [
          "At 0 Celsius the two valid targets give 32 and 273.15. Omitting the target selects Fahrenheit.",
          "An unknown target reaches the last return. <code>None</code> is distinct from a legitimate temperature of zero."
        ]
      }
    }
  }
];
