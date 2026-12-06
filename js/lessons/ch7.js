/* Chapter 7: Errors & Basic Classes (Lessons 7.1–7.4 + 7.5 Mini-Program) */

export const CH7_LESSONS = [
  {
    id: "7.1",
    chapterId: "ch7",
    number: "7.1",
    title: "Reading Tracebacks & Debugging",
    pin: "Read tracebacks bottom-up: exception type + message → failing source line",
    body: [
      {
        type: "p",
        html: "Every programmer hits errors — an error message is Python handing you a diagnostic map. When a crash happens at <strong>runtime</strong> (while your program is executing, after syntax checking passes), Python prints a <strong>traceback</strong> listing which calls led up to the failing line."
      },
      {
        type: "p",
        html: "<strong>How to read a traceback fast:</strong> start at the <strong>bottom</strong>. The bottom line names the exact exception type and reason, and the line right above it points to the line of your code that triggered it:"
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
      { type: "break" },
      {
        type: "p",
        html: "The editor starts with a broken <code>average_scores(entries)</code> function containing <strong>three realistic bugs</strong>. Click <strong>Check</strong> to read the first traceback, fix one bug at a time, and re-run until every test passes."
      }
    ],
    task: {
      title: "Fix Three Bugs in average_scores",
      prompt: "Fix the starter function so it computes the rounded average score from a list of <code>\"name:score\"</code> strings.",
      specs: [
        "<code>entries</code> is a list of strings like <code>[\"Ada:92\", \"Bob:80\"]</code>.",
        "Return <code>0.0</code> if <code>entries</code> is empty.",
        "Otherwise parse each integer score after <code>\":\"</code> and return <code>round(total / len(entries), 2)</code>."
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
      hints: [
        "Bug 1 (IndexError): <code>parts</code> has two elements at indices <code>0</code> and <code>1</code>, not <code>2</code>.",
        "Bug 2 (TypeError): <code>parts[1]</code> is a string — convert it with <code>int(parts[1])</code> before adding to <code>total</code>.",
        "Bug 3 (ZeroDivisionError): Guard empty input with <code>if not entries: return 0.0</code>."
      ],
      solution: {
        code: "def average_scores(entries):\n    if not entries:\n        return 0.0\n    total = 0\n    for entry in entries:\n        parts = entry.split(\":\")\n        score = int(parts[1])\n        total += score\n    return round(total / len(entries), 2)",
        explain: [
          "Reading each traceback from the bottom pinpoints <code>IndexError</code>, then <code>TypeError</code>, then <code>ZeroDivisionError</code> in order."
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
    pin: "<code>try:</code> ... <code>except SpecificError:</code> (never bare <code>except:</code>)",
    body: [
      {
        type: "p",
        html: "You can control your own logic, yet you cannot control external data — users type <code>\"ten\"</code> where a number is expected, or a spreadsheet row is blank. Without handling that, one bad line crashes the entire program."
      },
      {
        type: "p",
        html: "Wrapping risky lines in <strong><code>try / except</code></strong> tells Python: \"try running this block; if this specific error happens, jump cleanly to the recovery block instead of crashing.\""
      },
      { type: "break" },
      {
        type: "p",
        html: "Always name the <strong>specific exception type</strong> (such as <code>except ValueError:</code> or <code>except ZeroDivisionError:</code>) and keep the <code>try</code> block as small as possible. A bare <code>except:</code> catches everything — silently hiding typos and unrelated bugs:"
      },
      {
        type: "code",
        code: "for raw in [\"42\", \"oops\", \"7\"]:\n    try:\n        n = int(raw)\n        print(\"Parsed:\", n)\n    except ValueError:\n        print(\"Skipped invalid number:\", raw)"
      }
    ],
    task: {
      title: "Safe String Division",
      prompt: "Write <code>safe_divide(a_str, b_str)</code> converting two strings to floats and dividing them safely.",
      specs: [
        "Define <code>def safe_divide(a_str, b_str):</code>.",
        "Convert both strings with <code>float()</code> and return <code>round(a / b, 4)</code>.",
        "Catch <code>ValueError</code> and return <code>\"invalid number\"</code>.",
        "Catch <code>ZeroDivisionError</code> and return <code>\"division by zero\"</code>."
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
      astConstraints: [
        { kind: "require_node", node: "Try", message: "Use a try / except block to handle invalid inputs." }
      ],
      hints: [
        "Put <code>a = float(a_str)</code>, <code>b = float(b_str)</code>, and <code>return round(a / b, 4)</code> inside <code>try:</code>.",
        "Add two specific handlers: <code>except ValueError:</code> and <code>except ZeroDivisionError:</code>."
      ],
      solution: {
        code: "def safe_divide(a_str, b_str):\n    try:\n        a = float(a_str)\n        b = float(b_str)\n        return round(a / b, 4)\n    except ValueError:\n        return \"invalid number\"\n    except ZeroDivisionError:\n        return \"division by zero\"",
        explain: [
          "Separate <code>except</code> branches let the function return a clear, distinct message for each failure mode."
        ]
      }
    },
    variant: {
      title: "Parse Valid Integers",
      prompt: "Write <code>parse_ints(items)</code> returning a list of every string in <code>items</code> that cleanly converts to an <code>int</code>, skipping invalid entries.",
      specs: [
        "Define <code>def parse_ints(items):</code> using <code>try / except ValueError</code>."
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
      astConstraints: [
        { kind: "require_node", node: "Try", message: "Use try / except ValueError." }
      ],
      hints: [
        "Inside the loop, put <code>nums.append(int(item))</code> in <code>try:</code> and <code>continue</code> on <code>except ValueError:</code>."
      ],
      solution: {
        code: "def parse_ints(items):\n    nums = []\n    for item in items:\n        try:\n            nums.append(int(item))\n        except ValueError:\n            continue\n    return nums",
        explain: [
          "Catching <code>ValueError</code> lets valid entries succeed while cleanly skipping bad strings."
        ]
      }
    }
  },

  {
    id: "7.3",
    chapterId: "ch7",
    number: "7.3",
    title: "Classes, __init__ & self",
    pin: "<code>class Name:</code> · <code>def __init__(self, ...): self.attr = ...</code>",
    body: [
      {
        type: "p",
        html: "Imagine tracking five bank accounts or five space probes, each with its own data (name, fuel) and rules (fuel can never drop below zero). Keeping loose dictionaries and separate functions scattered around makes it easy for stray code to break those rules."
      },
      {
        type: "p",
        html: "You have already used built-in types like <code>str</code> and <code>list</code>, each bundling data with methods. A <strong><code>class</code></strong> lets you define your own custom type bundling an object's data (<strong>attributes</strong>) and its functions (<strong>methods</strong>) in one unit; each value created from it is an <strong>instance</strong>."
      },
      { type: "break" },
      {
        type: "p",
        html: "<strong>How <code>__init__</code> and <code>self</code> work:</strong> Calling <code>Probe(\"Voyager\", 80)</code> creates a new empty object and automatically runs <strong><code>__init__(self, ...)</code></strong> with that new object passed in as <code>self</code>. Likewise, every method receives its owning object as <code>self</code> automatically (<code>p1.burn(10)</code> passes <code>p1</code> as <code>self</code>), keeping each probe's data separate:"
      },
      {
        type: "code",
        code: "class Probe:\n    def __init__(self, name, fuel):\n        self.name = name\n        self.fuel = fuel\n\np1 = Probe(\"Voyager\", 80)\np2 = Probe(\"Pioneer\", 50)\nprint(p1.name, p1.fuel)\nprint(p2.name, p2.fuel)"
      },
      { type: "break" },
      {
        type: "predict",
        question: "If we now run p1.fuel -= 30, what is p2.fuel?",
        code: "p1 = Probe(\"Voyager\", 80)\np2 = Probe(\"Pioneer\", 50)\np1.fuel -= 30\nprint(p2.fuel)",
        verify: false,
        options: ["20", "50", "80", "Error"],
        correctIndex: 1,
        explanation: "Each instance has its own separate attributes attached to <code>self</code>. Changing <code>p1.fuel</code> leaves <code>p2.fuel</code> untouched at <code>50</code>."
      }
    ],
    task: {
      title: "BankAccount Class",
      prompt: "Build a <code>BankAccount</code> class that tracks an owner and balance safely.",
      specs: [
        "Define <code>class BankAccount:</code> with <code>def __init__(self, owner, balance=0):</code> storing <code>self.owner</code> and <code>self.balance</code>.",
        "Add <code>deposit(self, amount)</code>: if <code>amount &gt; 0</code>, add it to <code>self.balance</code> and return <code>True</code>; otherwise return <code>False</code>.",
        "Add <code>withdraw(self, amount)</code>: if <code>0 &lt; amount &lt;= self.balance</code>, subtract it and return <code>True</code>; otherwise leave <code>self.balance</code> unchanged and return <code>False</code>."
      ],
      examples: [
        { input: "a = BankAccount('Ada', 100); a.withdraw(40); a.balance", output: "60" },
        { input: "a.withdraw(999)", output: "False" }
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
      hints: [
        "Every method takes <code>self</code> as its first parameter and accesses attributes via <code>self.balance</code>.",
        "<pre>def deposit(self, amount):\n    if amount &lt;= 0:\n        return False\n    self.balance += amount\n    return True</pre>"
      ],
      solution: {
        code: "class BankAccount:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self.balance = balance\n\n    def deposit(self, amount):\n        if amount <= 0:\n            return False\n        self.balance += amount\n        return True\n\n    def withdraw(self, amount):\n        if amount <= 0 or amount > self.balance:\n            return False\n        self.balance -= amount\n        return True",
        explain: [
          "Validating inside <code>deposit</code> and <code>withdraw</code> guarantees an account can never reach a negative balance."
        ]
      }
    },
    variant: {
      title: "Rectangle Class",
      prompt: "Define <code>class Rectangle:</code> storing <code>width</code> and <code>height</code> with <code>area()</code> and <code>perimeter()</code> methods.",
      specs: [
        "Define <code>__init__(self, width, height)</code>, <code>area(self)</code>, and <code>perimeter(self)</code>."
      ],
      examples: [
        { input: "r = Rectangle(3, 4); (r.area(), r.perimeter())", output: "(12, 14)" }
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
      hints: [
        "Return <code>self.width * self.height</code> in <code>area(self)</code> and <code>2 * (self.width + self.height)</code> in <code>perimeter(self)</code>."
      ],
      solution: {
        code: "class Rectangle:\n    def __init__(self, width, height):\n        self.width = width\n        self.height = height\n\n    def area(self):\n        return self.width * self.height\n\n    def perimeter(self):\n        return 2 * (self.width + self.height)",
        explain: [
          "Methods read the instance's stored dimensions via <code>self</code>."
        ]
      }
    }
  },

  {
    id: "7.4",
    chapterId: "ch7",
    number: "7.4",
    title: "Methods, Object Interaction & __str__",
    pin: "<code>def __str__(self): return \"...\"</code> · methods can accept <code>other</code> instances",
    body: [
      {
        type: "p",
        html: "If you pass a custom object to <code>print()</code> without customizing its display, Python prints a memory address like <code>&lt;__main__.Battery object at 0x...&gt;</code>. Defining <strong><code>__str__(self)</code></strong> — a special \"dunder\" (double-underscore) method like <code>__init__</code> — tells Python what readable text to return for <code>print()</code> and <code>str()</code>."
      },
      { type: "break" },
      {
        type: "p",
        html: "Methods can also accept <strong>another object</strong> as a parameter (conventionally named <code>other</code>) so two instances can interact cleanly without external code reaching into their internals:"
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
      prompt: "Build a <code>SpaceProbe</code> class with fuel burns, recharging, and a clean <code>__str__</code> display.",
      specs: [
        "Define <code>class SpaceProbe:</code> with <code>__init__(self, name, fuel, max_fuel=100)</code>.",
        "Add <code>burn(self, amount)</code>: if <code>amount &gt; self.fuel</code>, return <code>False</code> without changing fuel; else subtract <code>amount</code> and return <code>True</code>.",
        "Add <code>refuel(self, amount)</code>: add <code>amount</code> to <code>self.fuel</code>, capping at <code>self.max_fuel</code>.",
        "Add <code>__str__(self)</code> returning <code>f\"{self.name} ({self.fuel}/{self.max_fuel} fuel)\"</code>."
      ],
      examples: [
        { input: "p = SpaceProbe('Cassini', 60); p.burn(25); str(p)", output: "'Cassini (35/100 fuel)'" }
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
      hints: [
        "In <code>refuel</code>, cap fuel cleanly with <code>self.fuel = min(self.max_fuel, self.fuel + amount)</code>.",
        "Make sure <code>__str__(self)</code> uses <code>return</code>, not <code>print</code>."
      ],
      solution: {
        code: "class SpaceProbe:\n    def __init__(self, name, fuel, max_fuel=100):\n        self.name = name\n        self.fuel = fuel\n        self.max_fuel = max_fuel\n\n    def burn(self, amount):\n        if amount > self.fuel:\n            return False\n        self.fuel -= amount\n        return True\n\n    def refuel(self, amount):\n        self.fuel = min(self.max_fuel, self.fuel + amount)\n\n    def __str__(self):\n        return f\"{self.name} ({self.fuel}/{self.max_fuel} fuel)\"",
        explain: [
          "<code>min(self.max_fuel, self.fuel + amount)</code> enforces the tank capacity cleanly in one line."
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
    pin: "Clamp HP with <code>max(0, ...)</code> and <code>min(self.max_hp, ...)</code>",
    body: [
      {
        type: "p",
        html: "Finish Chapter 7 by building a <strong>Turn-Based Battle Simulator</strong> powered by a <code>Fighter</code> class. Each fighter tracks its name, health points (<code>hp</code>, clamped to <code>[0, max_hp]</code>), attack power, and heal power."
      },
      {
        type: "p",
        html: "Next, write <code>run_battle(f1, f2)</code> to alternate turns until one fighter reaches 0 HP. For example, Knight (50 HP, 15 atk) vs. Goblin (30 HP, 10 atk) ends in round 2 as soon as Goblin falls:"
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
      prompt: "Implement the <code>Fighter</code> class and the <code>run_battle(f1, f2)</code> simulator.",
      specs: [
        "Define <code>class Fighter:</code> with <code>__init__(self, name, max_hp, attack, heal_amount)</code> setting <code>self.hp = max_hp</code> along with <code>self.name</code>, <code>self.max_hp</code>, <code>self.attack</code>, and <code>self.heal_amount</code>.",
        "Add <code>is_alive(self)</code> returning <code>self.hp &gt; 0</code>.",
        "Add <code>hit(self, other)</code>: reduces <code>other.hp</code> by <code>self.attack</code>, clamped at <code>0</code> (<code>other.hp = max(0, other.hp - self.attack)</code>).",
        "Add <code>heal(self)</code>: increases <code>self.hp</code> by <code>self.heal_amount</code>, capped at <code>self.max_hp</code>.",
        "Define <code>def run_battle(f1, f2):</code> alternating turns with <code>f1</code> acting first, then <code>f2</code> if still alive.",
        "On a fighter's turn: if <code>hp &lt;= max_hp * 0.25</code> and <code>heal_amount &gt; 0</code>, call <code>heal()</code>; otherwise call <code>hit()</code> on the opponent.",
        "Count 1 round when <code>f1</code> starts a turn; stop immediately when either fighter falls and return <code>(winner_name, rounds)</code>, or return <code>(\"Draw\", 100)</code> if both survive 100 rounds."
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
      hints: [
        "In <code>run_battle</code>, write a tiny helper <code>take_turn(actor, target)</code> so both fighters share the exact same heal-vs-hit decision.",
        "Each loop iteration increments <code>rounds += 1</code>, runs <code>f1</code>'s turn, checks <code>if not f2.is_alive(): return (f1.name, rounds)</code>, then runs <code>f2</code>'s turn and checks <code>if not f1.is_alive(): return (f2.name, rounds)</code>.",
        "Loop while <code>rounds &lt; 100</code>; if the loop exits with both alive, return <code>(\"Draw\", rounds)</code>."
      ],
      solution: {
        code: "class Fighter:\n    def __init__(self, name, max_hp, attack, heal_amount):\n        self.name = name\n        self.max_hp = max_hp\n        self.hp = max_hp\n        self.attack = attack\n        self.heal_amount = heal_amount\n\n    def is_alive(self):\n        return self.hp > 0\n\n    def hit(self, other):\n        other.hp = max(0, other.hp - self.attack)\n\n    def heal(self):\n        self.hp = min(self.max_hp, self.hp + self.heal_amount)\n\ndef run_battle(f1, f2):\n    def take_turn(actor, target):\n        if actor.hp <= actor.max_hp * 0.25 and actor.heal_amount > 0:\n            actor.heal()\n        else:\n            actor.hit(target)\n\n    rounds = 0\n    while rounds < 100 and f1.is_alive() and f2.is_alive():\n        rounds += 1\n        take_turn(f1, f2)\n        if not f2.is_alive():\n            return (f1.name, rounds)\n        take_turn(f2, f1)\n        if not f1.is_alive():\n            return (f2.name, rounds)\n    return (\"Draw\", rounds)",
        explain: [
          "Bundling each fighter's HP, attack, and heal logic inside <code>Fighter</code> keeps <code>run_battle</code> short and readable.",
          "Capping the loop at 100 rounds prevents two strong healers from fighting forever."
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
      prompt: "A sensor log arrives as one line of comma-separated entries, and some entries are broken. Average the ones that are real numbers.",
      specs: [
        "Define <code>parse_average(text)</code>.",
        "Split <code>text</code> on commas. Try to convert each entry with <code>float()</code>; skip any entry that raises <code>ValueError</code> (including empty entries).",
        "Return the average of the valid numbers, or <code>None</code> if there are none."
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
      hints: [
        "<code>float(\" 7\")</code> works: <code>float()</code> ignores spaces around a number, so you do not need to strip each entry.",
        "Put only the conversion inside <code>try</code>, and use <code>except ValueError:</code> with <code>continue</code> to skip the entry."
      ],
      solution: {
        code: "def parse_average(text):\n    numbers = []\n    for entry in text.split(\",\"):\n        try:\n            numbers.append(float(entry))\n        except ValueError:\n            continue\n    if not numbers:\n        return None\n    return sum(numbers) / len(numbers)",
        explain: [
          "Catching only <code>ValueError</code> means a real bug elsewhere, such as a misspelled name, still shows up as an error instead of being hidden."
        ]
      }
    },
    variant: {
      title: "Vector2 Class",
      prompt: "Write a class for 2D vectors, like the velocity or displacement vectors in mechanics.",
      specs: [
        "Define <code>class Vector2</code> whose <code>__init__(self, x, y)</code> stores <code>x</code> and <code>y</code>.",
        "<code>length()</code> returns the magnitude √(x<sup>2</sup> + y<sup>2</sup>).",
        "<code>add(other)</code> returns a <strong>new</strong> <code>Vector2</code> that is the sum, leaving both original vectors unchanged.",
        "<code>__str__</code> returns text like <code>(3, 4)</code>."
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
          input: "print(Vector2(1, 2).add(Vector2(3, -1)))",
          output: "(4, 1)"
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
      hints: [
        "<code>add</code> should end with <code>return Vector2(..., ...)</code>, built from <code>self.x + other.x</code> and <code>self.y + other.y</code>.",
        "For the square root, use <code>math.sqrt()</code> (with <code>import math</code>) or <code>** 0.5</code>."
      ],
      solution: {
        code: "import math\n\n\nclass Vector2:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n\n    def length(self):\n        return math.sqrt(self.x ** 2 + self.y ** 2)\n\n    def add(self, other):\n        return Vector2(self.x + other.x, self.y + other.y)\n\n    def __str__(self):\n        return f\"({self.x}, {self.y})\"",
        explain: [
          "Returning a new object from <code>add</code> keeps <code>a</code> and <code>b</code> unchanged, the same way <code>a + b</code> leaves two numbers unchanged."
        ]
      }
    }
  }
];
