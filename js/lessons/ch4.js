/* Chapter 4: Functions (Lessons 4.1–4.5 + 4.6 Mini-Program) */

export const CH4_LESSONS = [
  {
    id: "4.1",
    chapterId: "ch4",
    number: "4.1",
    title: "Defining Functions & Parameters",
    pin: "<code>def name(params):</code> · <code>return value</code>",
    body: [
      {
        type: "p",
        html: "Suppose your program needs to convert temperatures from Kelvin to Celsius in five different places. Copy-pasting <code>k - 273.15</code> five times clutters your code — and if a formula changes, you have to fix every copy."
      },
      {
        type: "p",
        html: "A <strong>function</strong> packages a reusable recipe under one name with inputs (called <strong>parameters</strong>) and an output. Write <code>def</code> (short for <em>define</em>), the function name, parameters in parentheses, a colon <code>:</code>, and an indented body."
      },
      { type: "break" },
      {
        type: "p",
        html: "<strong>Important:</strong> running a <code>def</code> block only <em>stores</em> the recipe — nothing inside runs yet. The body executes only when you <strong>call</strong> the function with concrete values (called <strong>arguments</strong>), and the call expression evaluates to the returned result:"
      },
      {
        type: "code",
        code: "def kelvin_to_celsius(k):\n    return k - 273.15\n\nprint(kelvin_to_celsius(300))\nprint(kelvin_to_celsius(273.15))"
      },
      { type: "break" },
      {
        type: "p",
        html: "From this chapter onward, most exercises ask you to define functions rather than calling <code>input()</code>. When you click <strong>Check</strong>, PyForge calls your function directly on multiple test inputs — and you can add a temporary <code>print(...)</code> at the bottom while testing with <strong>Run</strong> or <strong>Step</strong>."
      }
    ],
    task: {
      title: "Clamping a Value",
      prompt: "Write <code>clamp(value, low, high)</code> restricting a number to the closed interval <code>[low, high]</code>.",
      specs: [
        "Define <code>def clamp(value, low, high):</code>.",
        "Return <code>low</code> if <code>value &lt; low</code>, <code>high</code> if <code>value &gt; high</code>, else <code>value</code>."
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
      hints: [
        "Use <code>return</code> in every branch — never <code>print</code>.",
        "<pre>def clamp(value, low, high):\n    if value &lt; low:\n        return low\n    if value &gt; high:\n        return high\n    return value</pre>"
      ],
      solution: {
        code: "def clamp(value, low, high):\n    if value < low:\n        return low\n    if value > high:\n        return high\n    return value",
        explain: [
          "Because <code>return</code> exits immediately, reaching the last line guarantees <code>value</code> is already within bounds."
        ]
      }
    },
    variant: {
      title: "Celsius to Fahrenheit",
      prompt: "Write <code>c_to_f(celsius)</code> returning <code>celsius * 9 / 5 + 32</code>.",
      specs: [
        "Define <code>def c_to_f(celsius):</code> and return the floating-point result without rounding."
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
      hints: [
        "Return <code>celsius * 9 / 5 + 32</code> directly."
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
    pin: "<code>return value</code> exits immediately & hands a value back to the caller",
    body: [
      {
        type: "p",
        html: "<code>print()</code> only displays text for human eyes — the rest of your program cannot store it or do math with it."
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
      { type: "break" },
      {
        type: "p",
        html: "Because <code>return</code> leaves the function the instant it runs, you can return early inside a loop as soon as you find the answer — no extra <code>break</code> or flag variable needed:"
      },
      {
        type: "code",
        code: "def first_multiple_of_7(start, stop):\n    for n in range(start, stop + 1):\n        if n % 7 == 0:\n            return n     # exits immediately on first match\n    return None\n\nprint(first_multiple_of_7(10, 30))"
      }
    ],
    task: {
      title: "Sum of Digits",
      prompt: "Write <code>sum_digits(n)</code> returning the sum of the decimal digits of integer <code>n</code> (ignoring any minus sign).",
      specs: [
        "Define <code>def sum_digits(n):</code> and start with <code>n = abs(n)</code> (built-in <code>abs()</code> returns the non-negative absolute value).",
        "Use a <code>while</code> loop with <code>% 10</code> (last digit) and <code>// 10</code> (drop last digit) and <code>return</code> the sum."
      ],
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
      hints: [
        "Convert negative inputs first with <code>n = abs(n)</code> and initialize <code>total = 0</code> before the loop.",
        "While <code>n &gt; 0</code>, add <code>n % 10</code> to <code>total</code>, then update <code>n //= 10</code>, and <code>return total</code> after the loop."
      ],
      solution: {
        code: "def sum_digits(n):\n    n = abs(n)\n    total = 0\n    while n > 0:\n        total += n % 10\n        n //= 10\n    return total",
        explain: [
          "<code>n % 10</code> peels off the ones digit and <code>n //= 10</code> shifts the remaining digits right."
        ]
      }
    },
    variant: {
      title: "Early Return: Has Digit",
      prompt: "Write <code>has_digit(n, digit)</code> returning <code>True</code> if decimal digit <code>digit</code> appears in <code>n</code>.",
      specs: [
        "Define <code>def has_digit(n, digit):</code> (handle <code>n == 0</code> properly).",
        "Return <code>True</code> immediately when a digit matches; return <code>False</code> after the loop."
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
      hints: [
        "Check <code>if n == 0: return digit == 0</code> first."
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
    pin: "<code>def f(req, opt=default):</code> · keyword call: <code>f(10, opt=2)</code>",
    body: [
      {
        type: "p",
        html: "Imagine a greeting function where most callers want <code>\"Hello\"</code> and <code>\"!\"</code>, while a few want to customize them. Requiring every caller to pass all three arguments every time makes calls noisy."
      },
      {
        type: "p",
        html: "Assign a fixed <strong>default value</strong> (like a number, string, or <code>None</code> — avoid changeable collections like lists, for a reason you will see in Stage 2) in the <code>def</code> header so callers can omit it. Required parameters without defaults must always come first."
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
      prompt: "Write <code>format_price(amount, currency=\"$\", tax_rate=0.0)</code> returning a formatted price string with tax applied.",
      specs: [
        "Define <code>def format_price(amount, currency=\"$\", tax_rate=0.0):</code>.",
        "Compute <code>total = amount * (1 + tax_rate)</code> and return <code>f\"{currency}{total:.2f}\"</code>."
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
      hints: [
        "Match the exact parameter names <code>amount, currency=\"$\", tax_rate=0.0</code> so keyword calls work."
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
      prompt: "Write <code>sum_range(stop, start=0, step=1)</code> returning the sum of <code>range(start, stop, step)</code>.",
      specs: [
        "Define <code>def sum_range(stop, start=0, step=1):</code> and return the sum."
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
      hints: [
        "Loop over <code>range(start, stop, step)</code> and accumulate into <code>total</code>."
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
    pin: "Names assigned inside <code>def</code> are local · pass data in via params, out via <code>return</code>",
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
        html: "Reading an outer constant (like <code>G = 6.674e-11</code>) works fine, but watch out for one subtle rule: Python decides scope <em>before</em> running a function. If you assign to a name anywhere inside a function, Python treats it as local for the whole function — so reading it before that assignment raises <code>UnboundLocalError</code>. Pass changing data in via parameters and out via <code>return</code>."
      }
    ],
    task: {
      title: "Compound Growth Calculator",
      prompt: "Write a self-contained function <code>compound_amount(principal, annual_rate, years)</code> using only its parameters and local variables.",
      specs: [
        "Define <code>def compound_amount(principal, annual_rate, years):</code>.",
        "Start with <code>amount = float(principal)</code> and multiply by <code>(1 + annual_rate)</code> for each year in <code>range(years)</code>.",
        "Return <code>round(amount, 2)</code>."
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
      hints: [
        "Initialize a local variable <code>amount = float(principal)</code> inside the function.",
        "Loop <code>for _ in range(years):</code> multiplying <code>amount *= (1 + annual_rate)</code>, then return <code>round(amount, 2)</code>."
      ],
      solution: {
        code: "def compound_amount(principal, annual_rate, years):\n    amount = float(principal)\n    for _ in range(years):\n        amount *= 1 + annual_rate\n    return round(amount, 2)",
        explain: [
          "Local state guarantees repeated calls never leak values into one another."
        ]
      }
    },
    variant: {
      title: "1D Motion Stepper",
      prompt: "Write <code>position_after(x0, v0, a, dt, steps)</code> updating <code>x += v * dt</code> then <code>v += a * dt</code> for <code>steps</code> steps.",
      specs: [
        "Define <code>def position_after(x0, v0, a, dt, steps):</code> and return <code>round(x, 4)</code>."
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
      hints: [
        "Update <code>x</code> before <code>v</code> inside <code>for _ in range(steps):</code>."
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
    pin: "One helper, one job · return boolean checks directly (<code>return n % 2 == 0</code>)",
    body: [
      {
        type: "p",
        html: "Cramming a multi-step problem into one long block makes bugs hard to locate. <strong>Decomposition</strong> breaks a task into small helper functions where each does one clear job you can test on its own, then combines them in a higher-level function."
      },
      {
        type: "p",
        html: "Notice below how <code>is_even(n)</code> returns the boolean comparison <code>n % 2 == 0</code> directly (since it is already <code>True</code> or <code>False</code>), and <code>count_evens</code> reads almost like plain English:"
      },
      {
        type: "code",
        code: "def is_even(n):\n    return n % 2 == 0\n\ndef count_evens(limit):\n    count = 0\n    for i in range(1, limit + 1):\n        if is_even(i):\n            count += 1\n    return count\n\nprint(count_evens(10))"
      }
    ],
    task: {
      title: "Calendar Helper: Days in a Month",
      prompt: "Write a helper <code>is_leap_year(year)</code> and a function <code>days_in_month(year, month)</code> that calls it.",
      specs: [
        "Define <code>def is_leap_year(year):</code> returning <code>True</code> or <code>False</code>.",
        "Define <code>def days_in_month(year, month):</code> returning <code>30</code> for months 4, 6, 9, 11; <code>29</code> or <code>28</code> for month 2 (via <code>is_leap_year</code>); and <code>31</code> otherwise."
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
      hints: [
        "Return <code>year % 4 == 0 and (year % 100 != 0 or year % 400 == 0)</code> from <code>is_leap_year</code>.",
        "Call <code>is_leap_year(year)</code> inside the <code>if month == 2:</code> branch."
      ],
      solution: {
        code: "def is_leap_year(year):\n    return year % 4 == 0 and (year % 100 != 0 or year % 400 == 0)\n\ndef days_in_month(year, month):\n    if month == 2:\n        if is_leap_year(year):\n            return 29\n        return 28\n    if month in (4, 6, 9, 11):\n        return 30\n    return 31",
        explain: [
          "Isolating leap-year logic inside a helper keeps <code>days_in_month</code> clear and testable."
        ]
      }
    },
    variant: {
      title: "Prime Counter Using a Helper",
      prompt: "Write <code>is_prime(n)</code> and <code>count_primes(limit)</code> counting primes from <code>2</code> to <code>limit</code> inclusive.",
      specs: [
        "Define <code>def is_prime(n):</code> checking divisors from <code>2</code> to <code>int(n ** 0.5)</code>.",
        "Define <code>def count_primes(limit):</code> calling <code>is_prime</code>."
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
      hints: [
        "Return <code>False</code> early if <code>n &lt; 2</code> or if any <code>d</code> in <code>range(2, int(n ** 0.5) + 1)</code> divides <code>n</code>."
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
    pin: "<code>ord(ch)</code> → Unicode code · <code>chr(code)</code> → char · <code>(pos + shift) % 26</code>",
    body: [
      {
        type: "p",
        html: "A <strong>Caesar cipher</strong> encodes text by shifting every letter forward in the alphabet by <code>shift</code> positions (wrapping from <code>z</code> back to <code>a</code>), while leaving spaces and punctuation unchanged. Shifting by <code>-shift</code> decodes it right back."
      },
      {
        type: "p",
        html: "Computer memory stores only numbers, so the <strong>Unicode</strong> standard assigns every character a unique integer ID (<code>'a'</code> is 97, <code>'A'</code> is 65). Two built-ins convert between them: <code>ord(ch)</code> (short for <em>ordinal</em>, its position number) returns that integer code, and <code>chr(code)</code> (short for <em>character</em>) converts a code back:"
      },
      {
        type: "code",
        code: "base = ord(\"a\")\n# Shift 'y' forward by 3 -> wraps to 'b'\npos = (ord(\"y\") - base + 3) % 26\nprint(chr(base + pos))"
      },
      { type: "break" },
      {
        type: "p",
        html: "Split the program cleanly into two functions: a single-character helper <code>shift_char(ch, shift)</code> and a message transformer <code>caesar(text, shift)</code>."
      }
    ],
    task: {
      title: "Caesar Cipher Encoder & Decoder",
      prompt: "Build a Caesar cipher that preserves uppercase/lowercase letters and leaves non-letters untouched.",
      specs: [
        "Define <code>def shift_char(ch, shift):</code>.",
        "If <code>'a' &lt;= ch &lt;= 'z'</code>, shift within lowercase <code>a</code>–<code>z</code> using <code>% 26</code>. If <code>'A' &lt;= ch &lt;= 'Z'</code>, shift within uppercase <code>A</code>–<code>Z</code>. Otherwise return <code>ch</code> unchanged.",
        "Define <code>def caesar(text, shift):</code> calling <code>shift_char(ch, shift)</code> for every character in <code>text</code> and returning the resulting string."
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
      hints: [
        "For lowercase: <code>base = ord('a')</code>, then <code>return chr(base + (ord(ch) - base + shift) % 26)</code>. Python's <code>%</code> handles negative shifts automatically.",
        "Repeat the same formula with <code>ord('A')</code> for uppercase letters.",
        "In <code>caesar(text, shift)</code>, accumulate <code>out += shift_char(ch, shift)</code> in a <code>for ch in text:</code> loop."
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
      prompt: "Write two functions: one that tests whether a number is prime, and one that finds the next prime after a number.",
      specs: [
        "<code>is_prime(n)</code> returns <code>True</code> if <code>n</code> is prime and <code>False</code> otherwise. A prime is a whole number greater than 1 whose only divisors are 1 and itself.",
        "<code>next_prime(n)</code> returns the smallest prime that is strictly greater than <code>n</code>.",
        "<code>next_prime</code> should call <code>is_prime</code> instead of repeating its logic."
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
      hints: [
        "In <code>is_prime</code>, return <code>False</code> straight away for <code>n &lt; 2</code>.",
        "Then try every divisor <code>d</code> from 2 up to <code>n - 1</code>; if <code>n % d == 0</code>, return <code>False</code>. If the loop finishes, return <code>True</code>.",
        "In <code>next_prime</code>, start at <code>n + 1</code> and keep adding 1 until <code>is_prime</code> says yes."
      ],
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
      prompt: "Write a function that converts a Celsius temperature to Fahrenheit or kelvin, with Fahrenheit as the default.",
      specs: [
        "Define <code>convert(celsius, to=\"F\")</code>.",
        "<code>to=\"F\"</code> returns <code>celsius * 9 / 5 + 32</code>; <code>to=\"K\"</code> returns <code>celsius + 273.15</code>.",
        "Any other value of <code>to</code> returns <code>None</code>.",
        "The function returns the number; it does not print anything."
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
      hints: [
        "A default value goes in the parameter list: <code>def convert(celsius, to=\"F\"):</code>.",
        "Use <code>if</code>/<code>elif</code> on <code>to</code>, each branch with its own <code>return</code>. A function that reaches its end without <code>return</code> gives back <code>None</code>."
      ],
      solution: {
        code: "def convert(celsius, to=\"F\"):\n    if to == \"F\":\n        return celsius * 9 / 5 + 32\n    elif to == \"K\":\n        return celsius + 273.15\n    return None",
        explain: [
          "The last <code>return None</code> could be left out, since that is what Python returns anyway, but writing it shows the intent."
        ]
      }
    }
  }
];
