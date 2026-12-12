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
        html: "Suppose your program needs to convert temperatures from Kelvin to Celsius in five different places. Copy-pasting <code>k - 273.15</code> five times clutters your code — and if a formula changes, you have to fix every copy."
      },
      {
        type: "p",
        html: "A function gives a name to code you can run again. <code>def</code> starts the definition. Inside the parentheses, a parameter names a value the function will receive. The indented lines after <code>:</code> are the function body."
      },
      { type: "break" },
      {
        type: "p",
        html: "Defining a function does not run its body. In <code>kelvin_to_celsius(300)</code>, the argument <code>300</code> becomes the value of <code>k</code> for this call. <code>return</code> sends the result back to the call site, where <code>print</code> displays it."
      },
      {
        type: "code",
        code: "def kelvin_to_celsius(k):\n    return k - 273.15\n\nprint(kelvin_to_celsius(300))\nprint(kelvin_to_celsius(273.15))"
      },
      { type: "break" },
      {
        type: "p",
        html: "Practice now shows a sample call and its result. Check calls your function for you. Run executes only the code you wrote, so a definition by itself produces no output. To see a value with Run or Step, add a call inside <code>print(...)</code> below the definition."
      }
    ],
    task: {
      title: "Clamping a Value",
      prompt: "A control accepts values only between two limits. Return the nearest allowed value.",
      specs: [
        "<code>clamp(value, low, high)</code> receives three numbers with <code>low &lt;= high</code>.",
        "A value inside the range, including either endpoint, stays unchanged. A value outside becomes the nearer endpoint."
      ],
      examples: [
        { input: "clamp(15, 0, 10)", output: "10" },
        { input: "clamp(-3, 0, 10)", output: "0" },
        { input: "clamp(7, 0, 10)", output: "7" }
      ],
      usesInput: false,
      defaultSampleInputs: [],
      tests: [
        { label: "Above upper bound", call: "clamp", args: [15, 0, 10], expectedReturn: 10 },
        { label: "Below lower bound", call: "clamp", args: [-3, 0, 10], expectedReturn: 0 },
        { label: "Inside bounds", call: "clamp", args: [7, 0, 10], expectedReturn: 7 },
        { label: "Exact boundary", call: "clamp", args: [10, 0, 10], expectedReturn: 10 },
        { label: "Negative float range", call: "clamp", args: [-2.5, -5.0, -1.0], expectedReturn: -2.5 }
      ],
      astConstraints: [
        { kind: "require_node", node: "FunctionDef", message: "Define clamp using def." }
      ],
      syntax: "def area(width, height):\n    return width * height\n\nprint(area(3, 4))",
      syntaxNote: "<code>def</code> defines the function. The call supplies 3 and 4. <code>return</code> sends 12 back to <code>print</code>.",
      hints: ["What happens to a value exactly at the upper limit?"],
      solution: {
        code: "def clamp(value, low, high):\n    if value < low:\n        return low\n    if value > high:\n        return high\n    return value",
        explain: [
          "Because <code>return</code> exits immediately, reaching the last line guarantees <code>value</code> is already within bounds."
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
      hints: [
        "What should happen at −40 °C, where both scales agree?"
      ],
      solution: {
        code: "def c_to_f(celsius):\n    return celsius * 9 / 5 + 32",
        explain: [
          "Returning the value lets callers reuse <code>c_to_f</code> inside other expressions."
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
      syntax: "n = abs(-47)\nprint(n // 10, n % 10)",
      syntaxNote: "<code>abs</code> removes the sign. This prints <code>4 7</code>.",
      hints: ["If you stop after examining the first digit, what happens to the others?"],
      solution: {
        code: "def sum_digits(n):\n    n = abs(n)\n    total = 0\n    while n > 0:\n        total += n % 10\n        n //= 10\n    return total",
        explain: [
          "<code>n % 10</code> peels off the ones digit and <code>n //= 10</code> shifts the remaining digits right."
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
      hints: [
        "Does a mismatch on one digit rule out a match later?"
      ],
      solution: {
        code: "def has_digit(n, digit):\n    if n == 0:\n        return digit == 0\n    n = abs(n)\n    while n > 0:\n        if n % 10 == digit:\n            return True\n        n //= 10\n    return False",
        explain: [
          "Early <code>return True</code> stops the loop as soon as the digit appears."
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
      { type: "break" },
      {
        type: "p",
        html: "When calling a function, you can also pass arguments by name — called <strong>keyword arguments</strong> — so you can override just the third parameter without retyping the second:"
      },
      {
        type: "code",
        code: "def greet(name, greeting=\"Hello\", punctuation=\"!\"):\n    return f\"{greeting}, {name}{punctuation}\"\n\nprint(greet(\"Ada\"))\nprint(greet(\"Ada\", punctuation=\".\"))"
      }
    ],
    task: {
      title: "Flexible Price Formatter",
      prompt: "Return a price label that includes tax and a currency symbol.",
      specs: [
        "<code>format_price(amount, currency=\"$\", tax_rate=0.0)</code> receives a pre-tax price. A rate of <code>0.08</code> means 8% of that price.",
        "Return the currency symbol immediately followed by the price including tax, with exactly two decimal places."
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
      hints: [
        "What should <code>format_price(5)</code> return when both optional values are omitted?"
      ],
      solution: {
        code: "def format_price(amount, currency=\"$\", tax_rate=0.0):\n    total = amount * (1 + tax_rate)\n    return f\"{currency}{total:.2f}\"",
        explain: [
          "Defaults let callers override only <code>tax_rate</code> by keyword while keeping <code>\"$\"</code>."
        ]
      }
    },
    variant: {
      title: "Configurable Step Counter",
      prompt: "Find the total of a sequence with a fixed step.",
      specs: [
        "<code>sum_range(stop, start=0, step=1)</code> starts at <code>start</code> and moves by <code>step</code> each time. The nonzero step may be negative.",
        "Stop before reaching or passing <code>stop</code> in the direction of travel. Return zero for an empty sequence."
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
      hints: [
        "Compare counting down by two from 5 toward 0 with counting up from 0 toward 5."
      ],
      solution: {
        code: "def sum_range(stop, start=0, step=1):\n    total = 0\n    for n in range(start, stop, step):\n        total += n\n    return total",
        explain: [
          "Required parameter <code>stop</code> comes before the two optional defaults."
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
        html: "Imagine if every variable in a 1,000-line program were shared globally: calling a helper function that uses a loop variable named <code>total</code> would silently overwrite your own <code>total</code>."
      },
      {
        type: "p",
        html: "To prevent collisions, every function call gets its own private workspace — a <strong>local frame</strong> — for its parameters and variables. Assigning <code>x = 5</code> inside a function creates a separate local <code>x</code> and leaves any outer global <code>x</code> untouched:"
      },
      {
        type: "code",
        code: "x = 100\n\ndef test():\n    x = 5\n    print(\"inside:\", x)\n\ntest()\nprint(\"outside:\", x)"
      },
      { type: "break" },
      {
        type: "p",
        html: "A function can read a name defined outside it. But an ordinary assignment such as <code>x = 5</code> inside the function makes <code>x</code> local throughout that function. Try moving the inner <code>print</code> above that assignment. Python reports <code>UnboundLocalError</code> because the local <code>x</code> has no value yet."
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
      syntax: "def advance(start, steps):\n    x = start\n    for i in range(steps):\n        x += 2\n    return x",
      syntaxNote: "<code>x</code> belongs to one call. <code>advance(3, 2)</code> returns <code>7</code>.",
      hints: ["At 10% interest on 100, is the second year’s interest 10 or 11?"],
      solution: {
        code: "def compound_amount(principal, annual_rate, years):\n    amount = float(principal)\n    for _ in range(years):\n        amount *= 1 + annual_rate\n    return round(amount, 2)",
        explain: [
          "Local state guarantees repeated calls never leak values into one another."
        ]
      }
    },
    variant: {
      title: "1D Motion Stepper",
      prompt: "Where will a moving object be after a given number of time steps?",
      specs: [
        "<code>position_after(x0, v0, a, dt, steps)</code> starts at position <code>x0</code> with velocity <code>v0</code>. Acceleration <code>a</code> is constant.",
        "During each interval of length <code>dt</code>, distance traveled is the starting velocity times <code>dt</code>. The velocity changes by <code>a × dt</code> at the end of the interval.",
        "Return the final position rounded to four decimal places."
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
      syntax: "def advance(start, steps):\n    x = start\n    for i in range(steps):\n        x += 2\n    return x",
      syntaxNote: "<code>x</code> belongs to one call. <code>advance(3, 2)</code> returns <code>7</code>.",
      hints: [
        "If the starting velocity is zero, how far does the first interval move the object?"
      ],
      solution: {
        code: "def position_after(x0, v0, a, dt, steps):\n    x = float(x0)\n    v = float(v0)\n    for _ in range(steps):\n        x += v * dt\n        v += a * dt\n    return round(x, 4)",
        explain: [
          "Local variables keep each simulation run isolated from previous calls."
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
        html: "Cramming a multi-step problem into one long block makes bugs hard to locate. <strong>Decomposition</strong> breaks a task into small helper functions where each does one clear job you can test on its own, then combines them in a higher-level function."
      },
      {
        type: "p",
        html: "Trace <code>count_evens(3)</code>. It calls <code>is_even</code> with 1, 2 and 3. The three answers are <code>False</code>, <code>True</code> and <code>False</code>, so the count changes only once. What should <code>count_evens(10)</code> return?"
      },
      {
        type: "code",
        code: "def is_even(n):\n    return n % 2 == 0\n\ndef count_evens(limit):\n    count = 0\n    for i in range(1, limit + 1):\n        if is_even(i):\n            count += 1\n    return count\n\nprint(count_evens(10))"
      }
    ],
    task: {
      title: "Calendar Helper: Days in a Month",
      prompt: "A calendar needs to identify leap years and report the length of any month.",
      specs: [
        "<code>is_leap_year(year)</code> returns a Boolean. Leap years are divisible by 4, except that century years must be divisible by 400.",
        "<code>days_in_month(year, month)</code> returns the number of days. February has 29 in a leap year and 28 otherwise. April, June, September and November have 30. Other months have 31. Months are numbered 1–12."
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
      syntax: "def square(n):\n    return n * n\n\ndef cost(side):\n    return 3 * square(side)",
      syntaxNote: "<code>cost(2)</code> calls <code>square(2)</code> and gets 4 back. It returns <code>12</code>.",
      hints: ["Which month can change length from one year to the next?"],
      solution: {
        code: "def is_leap_year(year):\n    return year % 4 == 0 and (year % 100 != 0 or year % 400 == 0)\n\ndef days_in_month(year, month):\n    if month == 2:\n        if is_leap_year(year):\n            return 29\n        return 28\n    if month in (4, 6, 9, 11):\n        return 30\n    return 31",
        explain: [
          "Isolating leap-year logic inside a helper keeps <code>days_in_month</code> clear and testable."
        ]
      }
    },
    variant: {
      title: "Counting Primes",
      prompt: "How many primes are at most a given limit?",
      specs: [
        "<code>is_prime(n)</code> returns whether <code>n</code> is an integer greater than 1 whose only positive divisors are 1 and itself.",
        "<code>count_primes(limit)</code> returns the number of primes from 2 through <code>limit</code>, including the limit if it is prime."
      ],
      examples: [
        { input: "count_primes(10)", output: "4" }
      ],
      usesInput: false,
      defaultSampleInputs: [],
      tests: [
        { label: "is_prime(1) -> False", call: "is_prime", args: [1], expectedReturn: false },
        { label: "is_prime(2) -> True", call: "is_prime", args: [2], expectedReturn: true },
        { label: "is_prime(9) -> False", call: "is_prime", args: [9], expectedReturn: false },
        { label: "count_primes(10) -> 4", call: "count_primes", args: [10], expectedReturn: 4 },
        { label: "count_primes(30) -> 10", call: "count_primes", args: [30], expectedReturn: 10 }
      ],
      astConstraints: [],
      syntax: "def square(n):\n    return n * n\n\ndef cost(side):\n    return 3 * square(side)",
      syntaxNote: "<code>cost(2)</code> calls <code>square(2)</code> and gets 4 back. It returns <code>12</code>.",
      hints: [
        "Which numbers below 5 qualify? How many qualify if the limit is 5?"
      ],
      solution: {
        code: "def is_prime(n):\n    if n < 2:\n        return False\n    for d in range(2, int(n ** 0.5) + 1):\n        if n % d == 0:\n            return False\n    return True\n\ndef count_primes(limit):\n    count = 0\n    for n in range(2, limit + 1):\n        if is_prime(n):\n            count += 1\n    return count",
        explain: [
          "Checking divisors up to √n is sufficient because larger factors always pair with smaller ones."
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
        html: "A <strong>Caesar cipher</strong> encodes text by shifting every letter forward in the alphabet by <code>shift</code> positions (wrapping from <code>z</code> back to <code>a</code>), while leaving spaces and punctuation unchanged. Shifting by <code>-shift</code> decodes it right back."
      },
      {
        type: "p",
        html: "<code>ord(\"a\")</code> gives the character code 97. <code>ord(\"y\")</code> gives 121. Subtracting 97 gives the position 24 when counting from zero. Moving three places gives 27. Since there are 26 letters, position 27 wraps to 1. <code>chr(97 + 1)</code> converts that code back to <code>\"b\"</code>."
      },
      {
        type: "code",
        code: "base = ord(\"a\")\n# Shift 'y' forward by 3 -> wraps to 'b'\npos = (ord(\"y\") - base + 3) % 26\nprint(chr(base + pos))"
      },
      { type: "break" },
      {
        type: "p",
        html: "Uppercase letters have their own starting code: <code>ord(\"A\")</code> is 65. Try shifting <code>Z</code> by one. What should a space or a digit look like after the shift?"
      }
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
      hints: [
        "Which letter follows <code>z</code> in this cipher?",
        "A shift by 26 should preserve the entire message."
      ],
      solution: {
        code: "def shift_char(ch, shift):\n    if \"a\" <= ch <= \"z\":\n        base = ord(\"a\")\n        return chr(base + (ord(ch) - base + shift) % 26)\n    if \"A\" <= ch <= \"Z\":\n        base = ord(\"A\")\n        return chr(base + (ord(ch) - base + shift) % 26)\n    return ch\n\ndef caesar(text, shift):\n    result = \"\"\n    for ch in text:\n        result += shift_char(ch, shift)\n    return result",
        explain: [
          "Python's modulo <code>% 26</code> always wraps negative offsets cleanly into <code>0..25</code>, so encoding (<code>+shift</code>) and decoding (<code>-shift</code>) share the exact same function."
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
      syntax: "def square(n):\n    return n * n\n\ndef cost(side):\n    return 3 * square(side)",
      syntaxNote: "<code>cost(2)</code> calls <code>square(2)</code> and gets 4 back. It returns <code>12</code>.",
      hints: ["What is the next prime after 2? Could it be 2 itself?"],
      solution: {
        code: "def is_prime(n):\n    if n < 2:\n        return False\n    for d in range(2, n):\n        if n % d == 0:\n            return False\n    return True\n\n\ndef next_prime(n):\n    candidate = n + 1\n    while not is_prime(candidate):\n        candidate += 1\n    return candidate",
        explain: [
          "The early <code>return False</code> inside the loop stops as soon as one divisor is found.",
          "It is enough to test divisors up to √n, because a larger divisor always pairs with a smaller one; that version is faster but gives the same answers."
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
      hints: ["What does a call with just the temperature request?"],
      solution: {
        code: "def convert(celsius, to=\"F\"):\n    if to == \"F\":\n        return celsius * 9 / 5 + 32\n    elif to == \"K\":\n        return celsius + 273.15\n    return None",
        explain: [
          "The last <code>return None</code> could be left out, since that is what Python returns anyway, but writing it shows the intent."
        ]
      }
    }
  }
];
