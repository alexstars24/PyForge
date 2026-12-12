/* Chapter 7: Errors & Basic Classes (Lessons 7.1–7.4 + 7.5 Mini-Program) */

export const CH7_LESSONS = [
  {
    id: "7.1",
    chapterId: "ch7",
    number: "7.1",
    title: "Reading Tracebacks & Debugging",
    body: [
      {
        type: "p",
        html: "A traceback is the list of calls that led to a runtime error. For example, <code>int(\"blue\")</code> is valid Python syntax, but the conversion fails when Python runs it. The error type is <code>ValueError</code>."
      },
      {
        type: "p",
        html: "Read from the bottom. The last line names the exception and explains what went wrong. Look just above for the file and line number inside your own code. These are common exceptions:"
      },
      {
        type: "table",
        headers: ["Exception", "Meaning"],
        rows: [
          ["NameError", "Variable or function name is undefined or misspelled"],
          ["TypeError", "Operation used incompatible types (e.g., str + int or None + 1)"],
          ["ValueError", "Right type, invalid value (e.g., int('abc'))"],
          ["IndexError / KeyError", "Out-of-range list index or missing dictionary key"],
          ["ZeroDivisionError", "Division or modulo by zero"]
        ]
      },
      {type: "break"},
      {
        type: "p",
        html: "A traceback points to the operation that failed. The cause can be earlier. Use this working example to produce the following error."
      },
      {
        type: "table",
        headers: ["Traceback excerpt", "How to read it"],
        rows: [
          ["line 6, in <module>", "The outer call starts here."],
          ["line 3, in last", "The failed operation is inside last."],
          ["IndexError: list index out of range", "The requested position does not exist."]
        ]
      },
      {
        type: "code",
        code: "def last(items):\n    index = len(items) - 1\n    return items[index]\n\ncolors = [\"red\", \"blue\"]\nprint(last(colors))"
      },
      {
        type: "p",
        html: "This version works. In Playground, remove <code>- 1</code> from line 2. The error points to line 3, but the wrong index was calculated one line earlier."
      }
    ],
    task: {
      title: "Fix Three Bugs in average_scores",
      prompt: "Repair the starter function so it reports the class average.",
      specs: [
        "<code>average_scores(entries)</code> receives strings in the form <code>name:score</code>. Each score is an integer.",
        "Return the average rounded to two decimal places, or <code>0.0</code> if the list is empty."
      ],
      starterCode: "def average_scores(entries):\n    total = 0\n    for entry in entries:\n        parts = entry.split(\":\")\n        score = parts[2]\n        total += score\n    return round(total / len(entries), 2)\n",
      examples: [
        { input: "average_scores(['Ada:92', 'Bob:80'])", output: "86.0" },
        { input: "average_scores([])", output: "0.0" }
      ],
      usesInput: false,
      defaultSampleInputs: [],
      tests: [
        { label: "Two entries -> 86.0", call: "average_scores", args: [["Ada:92", "Bob:80"]], expectedReturn: 86.0 },
        { label: "Three entries -> 84.33", call: "average_scores", args: [["A:100", "B:81", "C:72"]], expectedReturn: 84.33 },
        { label: "Empty list -> 0.0", call: "average_scores", args: [[]], expectedReturn: 0.0 }
      ],
      astConstraints: [],
      syntax: "parts = \"room:12\".split(\":\")\nprint(parts, type(parts[0]))",
      syntaxNote: "<code>split</code> returns a list of strings. The first index is zero.",
      hints: ["How many parts does one entry contain?", "Which type does the score have immediately after splitting?"],
      solution: {
        code: "def average_scores(entries):\n    if not entries:\n        return 0.0\n    total = 0\n    for entry in entries:\n        parts = entry.split(\":\")\n        score = int(parts[1])\n        total += score\n    return round(total / len(entries), 2)",
        explain: [
          "Splitting <code>\"Ada:92\"</code> produces two fields. Index 1 holds the text <code>\"92\"</code>; converting it lets the program add 92 to the total.",
          "With another score of 80 the total becomes 172 and the average is 86. The empty case returns before division because its denominator would be zero."
        ]
      }
    },
    variant: null
  },

  {
    id: "7.2",
    chapterId: "ch7",
    number: "7.2",
    title: "Catching Exceptions with try / except",
    body: [
      {
        type: "p",
        html: "You can control your own logic, yet you cannot control external data — users type <code>\"ten\"</code> where a number is expected, or a spreadsheet row is blank. Without handling that, one bad line crashes the entire program."
      },
      {
        type: "p",
        html: "Wrapping risky lines in <strong><code>try / except</code></strong> tells Python: \"try running this block; if this specific error happens, jump cleanly to the recovery block instead of crashing.\""
      },
      {type: "break"},
      {
        type: "p",
        html: "Trace the three values below. <code>42</code> converts successfully. For <code>oops</code>, <code>int</code> raises <code>ValueError</code>, so Python skips the rest of <code>try</code> and enters the matching <code>except</code>. The loop still reaches <code>7</code>. A different error would need its own handler."
      },
      {
        type: "code",
        code: "for raw in [\"42\", \"oops\", \"7\"]:\n    try:\n        n = int(raw)\n        print(\"Parsed:\", n)\n    except ValueError:\n        print(\"Skipped invalid number:\", raw)"
      },
      {type: "break"},
      {
        type: "p",
        html: "Which items survive a conversion error? A <code>try</code> inside the loop handles each item separately. Here the loop is inside <code>try</code>. The line <code>pass</code> does nothing; it makes the handler a valid block."
      },
      {
        type: "predict",
        question: "What does this print?",
        code: "values = []\ntry:\n    for s in [\"3\", \"x\", \"5\"]:\n        values.append(int(s))\nexcept ValueError:\n    pass\nprint(values)",
        options: ["[3, 5]", "[3]", "[]"],
        correctIndex: 1,
        explanation: "<code>pass</code> does nothing. Execution resumes after the handler. The loop was inside the abandoned <code>try</code> block, so Python never reaches <code>\"5\"</code>."
      }
    ],
    task: {
      title: "Safe String Division",
      prompt: "A calculator receives two numbers as text. Return the first divided by the second, or a clear error message.",
      specs: [
        "<code>safe_divide(a_str, b_str)</code> returns the quotient rounded to four decimal places when both strings are valid numbers and the divisor is nonzero.",
        "If either string is not numeric, return <code>\"invalid number\"</code>. Otherwise, a zero divisor gives <code>\"division by zero\"</code>."
      ],
      examples: [
        { input: "safe_divide('10', '4')", output: "2.5" },
        { input: "safe_divide('10', '0')", output: "'division by zero'" },
        { input: "safe_divide('abc', '2')", output: "'invalid number'" }
      ],
      usesInput: false,
      defaultSampleInputs: [],
      tests: [
        { label: "10 / 4 -> 2.5", call: "safe_divide", args: ["10", "4"], expectedReturn: 2.5 },
        { label: "1 / 3 -> 0.3333", call: "safe_divide", args: ["1", "3"], expectedReturn: 0.3333 },
        { label: "Divide by zero", call: "safe_divide", args: ["10", "0"], expectedReturn: "division by zero" },
        { label: "Bad numerator", call: "safe_divide", args: ["abc", "2"], expectedReturn: "invalid number" },
        { label: "Bad denominator", call: "safe_divide", args: ["10", "five"], expectedReturn: "invalid number" }
      ],
      astConstraints: [],
      syntax: "try:\n    age = int(\"unknown\")\n    print(age)\nexcept ValueError:\n    print(\"Missing age\")",
      syntaxNote: "A failed conversion skips the rest of <code>try</code> and runs the matching <code>except</code> block.",
      hints: ["Should <code>\"bad\"</code> divided by <code>\"0\"</code> report a number error or a division error?"],
      solution: {
        code: "def safe_divide(a_str, b_str):\n    try:\n        a = float(a_str)\n        b = float(b_str)\n        return round(a / b, 4)\n    except ValueError:\n        return \"invalid number\"\n    except ZeroDivisionError:\n        return \"division by zero\"",
        explain: [
          "<code>\"six\"</code> fails during conversion. <code>\"0\"</code> converts successfully, but as a divisor it fails later.",
          "Different exception types identify which operation failed. For two valid nonzero inputs the quotient is returned from inside <code>try</code>."
        ]
      }
    },
    variant: {
      title: "Parse Valid Integers",
      prompt: "Which entries represent whole numbers?",
      specs: [
        "<code>parse_ints(items)</code> receives a list of strings. Return the valid integers as numbers in their original order, including repeats.",
        "Signed integers and surrounding spaces are fine. Skip empty text, words and decimal forms like <code>\"4.0\"</code>."
      ],
      examples: [
        { input: "parse_ints(['10', 'bad', '-3', '4.5'])", output: "[10, -3]" }
      ],
      usesInput: false,
      defaultSampleInputs: [],
      tests: [
        { label: "Mixed valid and invalid", call: "parse_ints", args: [["10", "bad", "-3", "4.5", "0"]], expectedReturn: [10, -3, 0] },
        { label: "All invalid -> []", call: "parse_ints", args: [["a", "b"]], expectedReturn: [] }
      ],
      astConstraints: [],
      syntax: "try:\n    age = int(\"unknown\")\n    print(age)\nexcept ValueError:\n    print(\"Missing age\")",
      syntaxNote: "A failed conversion skips the rest of <code>try</code> and runs the matching <code>except</code> block.",
      hints: [
        "After a bad entry, should later valid entries still appear?"
      ],
      solution: {
        code: "def parse_ints(items):\n    nums = []\n    for item in items:\n        try:\n            nums.append(int(item))\n        except ValueError:\n            continue\n    return nums",
        explain: [
          "For <code>[\"3\", \"x\", \"5\"]</code> the first conversion adds 3, the second raises <code>ValueError</code>, and the third adds 5.",
          "The handler belongs to one pass. It skips only the broken entry, leaving <code>[3, 5]</code>."
        ]
      }
    }
  },

  {
    id: "7.3",
    chapterId: "ch7",
    number: "7.3",
    title: "Classes, __init__ & self",
    body: [
      {
        type: "p",
        html: "Imagine tracking five bank accounts or five space probes, each with its own data (name, fuel) and rules (fuel can never drop below zero). Keeping loose dictionaries and separate functions scattered around makes it easy for stray code to break those rules."
      },
      {
        type: "p",
        html: "You have already used built-in types like <code>str</code> and <code>list</code>, each bundling data with methods. A <strong><code>class</code></strong> lets you define your own custom type bundling an object's data (<strong>attributes</strong>) and its functions (<strong>methods</strong>) in one unit; each value created from it is an <strong>instance</strong>."
      },
      {type: "break"},
      {
        type: "p",
        html: "Calling <code>Probe(\"Voyager\", 80)</code> creates an object. Python passes it to <code>__init__</code> as <code>self</code>, followed by <code>\"Voyager\"</code> and <code>80</code>. In <code>self.fuel = fuel</code>, the right side is the argument. The left side stores it on this particular probe."
      },
      {
        type: "code",
        code: "class Probe:\n    def __init__(self, name, fuel):\n        self.name = name\n        self.fuel = fuel\n\np1 = Probe(\"Voyager\", 80)\np2 = Probe(\"Pioneer\", 50)\nprint(p1.name, p1.fuel)\nprint(p2.name, p2.fuel)"
      },
      {type: "break"},
      {
        type: "predict",
        question: "If we now run p1.fuel -= 30, what is p2.fuel?",
        code: "class Probe:\n    def __init__(self, name, fuel):\n        self.name = name\n        self.fuel = fuel\n\np1 = Probe(\"Voyager\", 80)\np2 = Probe(\"Pioneer\", 50)\np1.fuel -= 30\nprint(p2.fuel)",
        options: ["20", "50", "80", "Error"],
        correctIndex: 1,
        explanation: "Each instance has its own separate attributes attached to <code>self</code>. Changing <code>p1.fuel</code> leaves <code>p2.fuel</code> untouched at <code>50</code>."
      },
      {type: "break"},
      {
        type: "p",
        html: "Two names can refer to one instance, just as two names can refer to one list. Calling the class again creates a second instance even if the starting values match."
      },
      {
        type: "code",
        code: "class Counter:\n    def __init__(self):\n        self.n = 0\n\n    def tick(self):\n        self.n += 1\n\na = Counter()\nb = a\nc = Counter()\nb.tick()\nprint(a.n, b.n, c.n)"
      },
      {
        type: "p",
        html: "<code>b.tick()</code> changes the object shared by <code>a</code> and <code>b</code>. It prints <code>1 1 0</code>. Replacing <code>b = a</code> with <code>b = Counter()</code> changes the first number."
      }
    ],
    task: {
      title: "BankAccount Class",
      prompt: "Model a bank account that accepts deposits and prevents overdrafts.",
      specs: [
        "<code>BankAccount(owner, balance=0)</code> creates an account with readable <code>owner</code> and <code>balance</code> attributes.",
        "<code>deposit(amount)</code> accepts positive amounts. <code>withdraw(amount)</code> accepts positive amounts up to and including the current balance.",
        "A successful transaction updates the balance and returns <code>True</code>. A rejected one returns <code>False</code> and leaves the balance unchanged."
      ],
      examples: [
        { input: "a = BankAccount('Ada', 100)\na.withdraw(40)\na.balance", output: "60" },
        { input: "a = BankAccount('Ada', 100)\na.withdraw(999)", output: "False" }
      ],
      usesInput: false,
      defaultSampleInputs: [],
      tests: [
        {
          label: "Deposit and valid withdraw",
          testCode: "a = BankAccount('Ada', 100)\nr1 = a.deposit(50)\nr2 = a.withdraw(40)\n_result = (a.owner, a.balance, r1, r2)",
          expectedReturnPy: "('Ada', 110, True, True)"
        },
        {
          label: "Reject overdraft and non-positive deposit",
          testCode: "a = BankAccount('Bob')\nr1 = a.deposit(-10)\nr2 = a.withdraw(20)\n_result = (a.balance, r1, r2)",
          expectedReturnPy: "(0, False, False)"
        },
        {
          label: "Two accounts stay independent",
          testCode: "a = BankAccount('A', 100)\nb = BankAccount('B', 200)\na.withdraw(50)\n_result = (a.balance, b.balance)",
          expectedReturnPy: "(50, 200)"
        }
      ],
      astConstraints: [
        { kind: "require_node", node: "ClassDef", message: "Define BankAccount using class." }
      ],
      syntax: "class Lamp:\n    def __init__(self, color):\n        self.color = color\n\n    def label(self):\n        return self.color\n\nprint(Lamp(\"red\").label())",
      syntaxNote: "The call creates a lamp and asks for its label. Python supplies <code>self</code> automatically.",
      hints: ["What should the balance be after a failed withdrawal?"],
      solution: {
        code: "class BankAccount:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self.balance = balance\n\n    def deposit(self, amount):\n        if amount <= 0:\n            return False\n        self.balance += amount\n        return True\n\n    def withdraw(self, amount):\n        if amount <= 0 or amount > self.balance:\n            return False\n        self.balance -= amount\n        return True",
        explain: [
          "Start with 100. Withdrawing 120 returns <code>False</code> before any balance update. The next withdrawal of 40 still sees 100 and leaves 60.",
          "Each method has two observable effects to check: its Boolean result and the balance stored on that account."
        ]
      }
    },
    variant: {
      title: "Rectangle Class",
      prompt: "Model a rectangle so its area and perimeter can be queried independently.",
      specs: [
        "<code>Rectangle(width, height)</code> stores the two side lengths as <code>width</code> and <code>height</code>.",
        "<code>area()</code> returns the area. <code>perimeter()</code> returns the total length of all four sides."
      ],
      examples: [
        { input: "r = Rectangle(3, 4)\n(r.area(), r.perimeter())", output: "(12, 14)" }
      ],
      usesInput: false,
      defaultSampleInputs: [],
      tests: [
        { label: "3 x 4 -> area 12, perimeter 14", testCode: "r = Rectangle(3, 4)\n_result = (r.area(), r.perimeter())", expectedReturnPy: "(12, 14)" },
        { label: "2.5 x 4 -> area 10.0, perimeter 13.0", testCode: "r = Rectangle(2.5, 4)\n_result = (r.area(), r.perimeter())", expectedReturnPy: "(10.0, 13.0)" }
      ],
      astConstraints: [
        { kind: "require_node", node: "ClassDef", message: "Define Rectangle using class." }
      ],
      syntax: "class Lamp:\n    def __init__(self, color):\n        self.color = color\n\n    def label(self):\n        return self.color\n\nprint(Lamp(\"red\").label())",
      syntaxNote: "The call creates a lamp and asks for its label. Python supplies <code>self</code> automatically.",
      hints: [
        "Should two rectangles created with different sizes share their dimensions?"
      ],
      solution: {
        code: "class Rectangle:\n    def __init__(self, width, height):\n        self.width = width\n        self.height = height\n\n    def area(self):\n        return self.width * self.height\n\n    def perimeter(self):\n        return 2 * (self.width + self.height)",
        explain: [
          "For width 3 and height 5, the area is 15 while the perimeter is 16.",
          "Both methods read the same two attributes. They return computed values without changing the dimensions."
        ]
      }
    }
  },

  {
    id: "7.4",
    chapterId: "ch7",
    number: "7.4",
    title: "Methods, Object Interaction & __str__",
    body: [
      {
        type: "p",
        html: "What should <code>print(battery)</code> show? By default you might see a type name and an identifier. Define <code>__str__(self)</code> to return readable text instead. Both <code>str(battery)</code> and <code>print(battery)</code> use that text."
      },
      { type: "break" },
      {
        type: "p",
        html: "When you call <code>a.transfer_to(b, 30)</code>, Python supplies <code>a</code> as <code>self</code>. The next two parameters receive <code>b</code> and <code>30</code>. That is why the method can change both batteries in one call."
      },
      {
        type: "code",
        code: "class Battery:\n    def __init__(self, name, charge):\n        self.name = name\n        self.charge = charge\n\n    def transfer_to(self, other, amount):\n        moved = min(self.charge, amount)\n        self.charge -= moved\n        other.charge += moved\n\n    def __str__(self):\n        return f\"{self.name}: {self.charge}%\"\n\na = Battery(\"Main\", 80)\nb = Battery(\"Backup\", 20)\na.transfer_to(b, 30)\nprint(a, \"|\", b)"
      },
      { type: "break" },
      {
        type: "p",
        html: "Watch out for a common mistake: <code>__str__</code> must <strong>return</strong> a string, not call <code>print()</code>. Check what happens when two objects interact:"
      },
      {
        type: "predict",
        question: "What does this print?",
        code: "class Box:\n    def __init__(self, n):\n        self.n = n\n    def give(self, other, k):\n        self.n -= k\n        other.n += k\n    def __str__(self):\n        return f\"Box({self.n})\"\n\nx = Box(10)\ny = Box(4)\nx.give(y, 3)\nprint(x, y)",
        options: ["Box(7) Box(7)", "Box(10) Box(7)", "Box(7) Box(4)", "Error"],
        correctIndex: 0,
        explanation: "<code>x.give(y, 3)</code> subtracts 3 from <code>x.n</code> (10 → 7) and adds 3 to <code>y.n</code> (4 → 7), then <code>print</code> calls <code>__str__</code> on each."
      }
    ],
    task: {
      title: "Orbital Probe Class",
      prompt: "Track a probe’s fuel supply and display its current status.",
      specs: [
        "<code>SpaceProbe(name, fuel, max_fuel=100)</code> stores those three attributes. Fuel requests are nonnegative.",
        "<code>burn(amount)</code> consumes fuel and returns <code>True</code> if enough is available. Otherwise it returns <code>False</code> without changing the fuel level.",
        "<code>refuel(amount)</code> adds fuel up to capacity. <code>str(probe)</code> shows <code>&lt;name&gt; (&lt;fuel&gt;/&lt;max_fuel&gt; fuel)</code>."
      ],
      examples: [
        { input: "p = SpaceProbe('Cassini', 60)\np.burn(25)\nstr(p)", output: "'Cassini (35/100 fuel)'" }
      ],
      usesInput: false,
      defaultSampleInputs: [],
      tests: [
        {
          label: "Burn and __str__",
          testCode: "p = SpaceProbe('Cassini', 60)\nok = p.burn(25)\n_result = (ok, str(p))",
          expectedReturnPy: "(True, 'Cassini (35/100 fuel)')"
        },
        {
          label: "Reject burn exceeding fuel",
          testCode: "p = SpaceProbe('Voyager', 10)\nok = p.burn(20)\n_result = (ok, p.fuel)",
          expectedReturnPy: "(False, 10)"
        },
        {
          label: "Refuel caps at max_fuel",
          testCode: "p = SpaceProbe('Juno', 50, max_fuel=80)\np.refuel(100)\n_result = str(p)",
          expectedReturn: "Juno (80/80 fuel)"
        }
      ],
      astConstraints: [
        { kind: "require_node", node: "ClassDef", message: "Define SpaceProbe using class." }
      ],
      syntax: "class Ticket:\n    def __init__(self, seat):\n        self.seat = seat\n\n    def __str__(self):\n        return f\"Seat {self.seat}\"\n\nprint(Ticket(8))",
      syntaxNote: "<code>print</code> uses the string returned by <code>__str__</code>. Here it displays <code>Seat 8</code>.",
      hints: ["What should the display show immediately after an unsuccessful burn?"],
      solution: {
        code: "class SpaceProbe:\n    def __init__(self, name, fuel, max_fuel=100):\n        self.name = name\n        self.fuel = fuel\n        self.max_fuel = max_fuel\n\n    def burn(self, amount):\n        if amount > self.fuel:\n            return False\n        self.fuel -= amount\n        return True\n\n    def refuel(self, amount):\n        self.fuel = min(self.max_fuel, self.fuel + amount)\n\n    def __str__(self):\n        return f\"{self.name} ({self.fuel}/{self.max_fuel} fuel)\"",
        explain: [
          "With 20 fuel, a request for 25 fails and leaves 20. Refueling by 90 at capacity 100 leaves 100 rather than 110.",
          "<code>burn</code> rejects an impossible request. <code>refuel</code> accepts only the space available. <code>__str__</code> reads the updated values when called."
        ]
      }
    },
    variant: null
  },

  {
    id: "7.5",
    chapterId: "ch7",
    number: "7.5",
    title: "Turn-Based Battle Simulator",
    isMiniProgram: true,
    body: [
      {
        type: "p",
        html: "A turn is one participant’s action. A round starts when the first participant acts. The second participant gets a turn only if still in the game. That distinction matters when you count rounds."
      },
      {
        type: "p",
        html: "In this example neither participant heals. Knight starts with 50 health and deals 15 damage. Goblin starts with 30 and deals 10. Why does the second round contain only one action?"
      },
      {
        type: "table",
        headers: ["Round", "f1 (Knight) action", "f2 (Goblin) action", "HP after round"],
        rows: [
          ["1", "hits Goblin (-15)", "hits Knight (-10)", "Knight 40, Goblin 15"],
          ["2", "hits Goblin (-15)", "(skipped — 0 HP)", "returns ('Knight', 2)"]
        ]
      }
    ],
    task: {
      title: "Fighter Class & Battle Simulator",
      prompt: "Simulate a turn-based duel and report the winner and number of rounds.",
      specs: [
        "<code>Fighter(name, max_hp, attack, heal_amount)</code> stores these attributes. Health <code>hp</code> starts at <code>max_hp</code>. <code>is_alive()</code> reports whether health is positive.",
        "<code>hit(other)</code> reduces the opponent’s health by <code>attack</code>, down to zero. <code>heal()</code> restores <code>heal_amount</code> without exceeding maximum health.",
        "In <code>run_battle(f1, f2)</code>, each round starts with <code>f1</code>. Only a surviving <code>f2</code> gets a turn. A fighter at or below 25% health heals if healing is positive. Otherwise the fighter attacks.",
        "At the first knockout return <code>(winner_name, rounds)</code>, counting the current round. If both survive 100 rounds, return <code>(\"Draw\", 100)</code>."
      ],
      examples: [
        { input: "run_battle(Fighter('Knight', 50, 15, 0), Fighter('Goblin', 30, 10, 0))", output: "('Knight', 2)" }
      ],
      usesInput: false,
      defaultSampleInputs: [],
      tests: [
        {
          label: "hit() clamps HP at 0 and is_alive() updates",
          testCode: "a = Fighter('A', 20, 35, 0)\nb = Fighter('B', 20, 5, 0)\na.hit(b)\n_result = (b.hp, b.is_alive())",
          expectedReturnPy: "(0, False)"
        },
        {
          label: "heal() caps at max_hp",
          testCode: "a = Fighter('A', 40, 10, 15)\na.hp = 35\na.heal()\n_result = a.hp",
          expectedReturn: 40
        },
        {
          label: "Knight beats Goblin in 2 rounds (no healing)",
          testCode: "k = Fighter('Knight', 50, 15, 0)\ng = Fighter('Goblin', 30, 10, 0)\n_result = run_battle(k, g)",
          expectedReturnPy: "('Knight', 2)"
        },
        {
          label: "Healer outlasts glass cannon",
          testCode: "h = Fighter('Paladin', 40, 12, 22)\nc = Fighter('Rogue', 36, 18, 0)\n_result = run_battle(h, c)",
          expectedReturnPy: "('Paladin', 5)"
        },
        {
          label: "Stalemate stops cleanly at 100 rounds -> Draw",
          testCode: "a = Fighter('Wall1', 100, 5, 50)\nb = Fighter('Wall2', 100, 5, 50)\n_result = run_battle(a, b)",
          expectedReturnPy: "('Draw', 100)"
        }
      ],
      astConstraints: [
        { kind: "require_node", node: "ClassDef", message: "Define Fighter using class." }
      ],
      syntax: "class Player:\n    def __init__(self, name):\n        self.name = name\n\n    def greet(self, other):\n        return f\"Hi {other.name}!\"",
      syntaxNote: "In <code>a.greet(b)</code>, <code>self</code> is <code>a</code> and <code>other</code> is <code>b</code>.",
      hints: [
        "What happens if the first action of a round ends the duel?",
        "At exactly one quarter health, which action is permitted?"
      ],
      solution: {
        code: "class Fighter:\n    def __init__(self, name, max_hp, attack, heal_amount):\n        self.name = name\n        self.max_hp = max_hp\n        self.hp = max_hp\n        self.attack = attack\n        self.heal_amount = heal_amount\n\n    def is_alive(self):\n        return self.hp > 0\n\n    def hit(self, other):\n        other.hp = max(0, other.hp - self.attack)\n\n    def heal(self):\n        self.hp = min(self.max_hp, self.hp + self.heal_amount)\n\ndef take_turn(actor, target):\n    if actor.hp <= actor.max_hp * 0.25 and actor.heal_amount > 0:\n        actor.heal()\n    else:\n        actor.hit(target)\n\ndef run_battle(f1, f2):\n    rounds = 0\n    while rounds < 100 and f1.is_alive() and f2.is_alive():\n        rounds += 1\n        take_turn(f1, f2)\n        if not f2.is_alive():\n            return (f1.name, rounds)\n        take_turn(f2, f1)\n        if not f1.is_alive():\n            return (f2.name, rounds)\n    return (\"Draw\", rounds)",
        explain: [
          "In round one the Knight reduces the Goblin from 30 to 15, then receives 10 damage. In round two the Goblin reaches zero before its turn.",
          "The helper receives the active fighter first. Checking health between turns prevents a defeated fighter from acting. The round limit also handles fights that never finish."
        ]
      }
    },
    variant: null
  },

  /* ------------------------------------------------------------------ 7.6 Chapter review */
  {
    id: "7.6",
    chapterId: "ch7",
    number: "7.6",
    title: "Chapter 7 Review",
    body: [],
    task: {
      title: "Average of the Valid Entries",
      prompt: "A sensor log contains numbers and damaged entries. What is the mean of the valid numbers?",
      specs: [
        "<code>parse_average(text)</code> receives a comma-separated string. Ignore empty entries and entries that are not valid numbers.",
        "Return the average without rounding, or <code>None</code> if no numbers remain."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        {
          input: "parse_average(\"4, 7, x, 9\")",
          output: "6.666666666666667"
        }
      ],
      tests: [
        {
          label: "One broken entry",
          call: "parse_average",
          args: [
            "4, 7, x, 9"
          ],
          expectedReturnPy: "20 / 3"
        },
        {
          label: "Decimals and negatives",
          call: "parse_average",
          args: [
            "2.5,-1"
          ],
          expectedReturn: 0.75
        },
        {
          label: "Nothing valid",
          call: "parse_average",
          args: [
            "a,b"
          ],
          expectedReturn: null
        },
        {
          label: "Empty text",
          call: "parse_average",
          args: [
            ""
          ],
          expectedReturn: null
        }
      ],
      astConstraints: [],
      syntax: "try:\n    age = int(\"unknown\")\n    print(age)\nexcept ValueError:\n    print(\"Missing age\")",
      syntaxNote: "A failed conversion skips the rest of <code>try</code> and runs the matching <code>except</code> block.",
      hints: ["For <code>4,,8</code>, how many measurements contribute to the average?"],
      solution: {
        code: "def parse_average(text):\n    numbers = []\n    for entry in text.split(\",\"):\n        try:\n            numbers.append(float(entry))\n        except ValueError:\n            continue\n    if not numbers:\n        return None\n    return sum(numbers) / len(numbers)",
        explain: [
          "In <code>\"4,bad,8\"</code> only 4 and 8 enter the list. Their mean is 6, because the denominator counts two valid entries.",
          "When the list is empty there is no mean. <code>None</code> distinguishes that case from a real average of 0."
        ]
      }
    },
    variant: {
      title: "Vector2 Class",
      prompt: "Represent a two-dimensional vector and support length and addition.",
      specs: [
        "<code>Vector2(x, y)</code> stores coordinates <code>x</code> and <code>y</code>. <code>length()</code> returns √(x² + y²).",
        "<code>add(other)</code> returns a new vector whose coordinates are the sums of the corresponding coordinates. Leave both inputs unchanged.",
        "<code>str(v)</code> displays <code>(x, y)</code>, including the space after the comma."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        {
          input: "Vector2(3, 4).length()",
          output: "5.0"
        },
        {
          input: "str(Vector2(1, 2).add(Vector2(3, -1)))",
          output: "'(4, 1)'"
        }
      ],
      tests: [
        {
          label: "length of (3, 4)",
          testCode: "_result = Vector2(3, 4).length()",
          expectedReturn: 5.0
        },
        {
          label: "add returns a new vector",
          testCode: "a = Vector2(1, 2)\nb = Vector2(3, -1)\nc = a.add(b)\n_result = (c.x, c.y, a.x, a.y, b.x, b.y)",
          expectedReturnPy: "(4, 1, 1, 2, 3, -1)"
        },
        {
          label: "str()",
          testCode: "_result = str(Vector2(3, 4))",
          expectedReturn: "(3, 4)"
        }
      ],
      astConstraints: [],
      syntax: "class Ticket:\n    def __init__(self, seat):\n        self.seat = seat\n\n    def __str__(self):\n        return f\"Seat {self.seat}\"\n\nprint(Ticket(8))",
      syntaxNote: "<code>print</code> uses the string returned by <code>__str__</code>. Here it displays <code>Seat 8</code>.",
      hints: ["What should happen to the coordinates of the original vectors after addition?"],
      solution: {
        code: "import math\n\n\nclass Vector2:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n\n    def length(self):\n        return math.sqrt(self.x ** 2 + self.y ** 2)\n\n    def add(self, other):\n        return Vector2(self.x + other.x, self.y + other.y)\n\n    def __str__(self):\n        return f\"({self.x}, {self.y})\"",
        explain: [
          "For <code>(3, 4)</code> the length is 5. Adding <code>(1, -2)</code> gives coordinates <code>(4, 2)</code>.",
          "<code>add</code> constructs a new vector, so both inputs keep their original coordinates. <code>__str__</code> returns the formatted text to the caller."
        ]
      }
    }
  }
];
