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
        html: "You type <code>\"blue\"</code> where the program expects a number. Perhaps three functions ran before <code>int(\"blue\")</code> failed. Which one tried the conversion? Python reports the calls leading to the failure in a traceback. Here the instruction is legal, but the value cannot be converted. Python calls that a <code>ValueError</code>."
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
        html: "Run the working code below first. Then click <strong>Try</strong> and remove <code>- 1</code> from line 2 to trigger an <code>IndexError</code>:"
      },
      {
        type: "code",
        code: "def last(items):\n    index = len(items) - 1\n    return items[index]\n\ncolors = [\"red\", \"blue\"]\nprint(last(colors))"
      },
      {
        type: "p",
        html: "After removing <code>- 1</code>, <code>index</code> becomes <code>2</code>—even though <code>colors</code> only has indices <code>0</code> and <code>1</code>. Notice that the traceback points to line 3 (where <code>items[2]</code> fails), even though the bug was introduced on line 2:"
      },
      {
        type: "table",
        headers: ["Traceback excerpt", "How to read it"],
        rows: [
          ["line 6, in <module>", "The outer call starts here."],
          ["line 3, in last", "The failed operation is inside last."],
          ["IndexError: list index out of range", "The requested position does not exist."]
        ]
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
      syntaxOutput: "['room', '12'] <class 'str'>",
      reflection: [
        "Why might the line that failed not be the line to change?",
        "An earlier calculation can produce a bad index. It fails only when a later line uses that index."
      ],
      hints: [
        "Bug 1 & 2: <code>entry.split(\":\")</code> has two parts at indices <code>0</code> and <code>1</code> (not <code>2</code>), and <code>parts[1]</code> is a string that needs <code>int(...)</code>.",
        "Bug 3: handle empty <code>entries</code> before dividing by <code>len(entries)</code> so it returns <code>0.0</code> instead of raising <code>ZeroDivisionError</code>."
      ],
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
        html: "Reading the traceback helped us find the failed conversion. But if one score in a long file says <code>\"ten\"</code>, should we lose every score after it?"
      },
      {
        type: "p",
        html: "<code>try</code> marks the code to attempt. <code>except ValueError</code> says what to do if that particular error occurs. Start with one entry."
      },
      {
        type: "syntax",
        title: "Catching exceptions with try / except",
        code: "try:\n    risky_code\nexcept ValueError:\n    handle_value_error\nexcept ZeroDivisionError:\n    handle_zero_division",
        items: [
          ["try:", "Runs normally until an error happens; skips the rest of try on error."],
          ["except ErrorType:", "Name the specific exception so unrelated bugs are not hidden."]
        ]
      },
      {
        type: "code",
        code: "try:\n    n = int(\"ten\")\n    print(n)\nexcept ValueError:\n    print(\"Not a number\")\nprint(\"Done\")"
      },
      {
        type: "p",
        html: "Line up <code>except</code> with <code>try</code>. The indented lines belong to the label above them. With <code>\"ten\"</code>, conversion fails before assignment, so <code>print(n)</code> never runs. With <code>\"10\"</code>, Python prints 10 and skips the handler. Both paths reach <code>Done</code> because its line is outside both blocks."
      },
      {type: "break"},
      {
        type: "p",
        html: "Put <code>try / except</code> <em>inside</em> a loop when you want to skip invalid entries and keep processing the rest of the data:"
      },
      {
        type: "code",
        code: "for raw in [\"42\", \"oops\", \"7\"]:\n    try:\n        n = int(raw)\n        print(\"Parsed:\", n)\n    except ValueError:\n        print(\"Skipped invalid number:\", raw)"
      },
      {
        type: "p",
        html: "<code>\"42\"</code> converts and prints. For <code>\"oops\"</code>, <code>int(raw)</code> raises <code>ValueError</code>, so Python skips line 4 and runs the <code>except</code> block. Because the <code>try / except</code> is inside the loop, the loop continues cleanly to <code>\"7\"</code>."
      },
      {type: "break"},
      {
        type: "p",
        html: "Which items survive a conversion error? A <code>try</code> inside the loop handles each item separately. Here the loop is placed <em>inside</em> <code>try</code> instead. The statement <code>pass</code> does nothing; it serves as an empty valid block."
      },
      {
        type: "predict",
        question: "What does this print?",
        code: "values = []\ntry:\n    for s in [\"3\", \"x\", \"5\"]:\n        values.append(int(s))\nexcept ValueError:\n    pass\nprint(values)",
        options: ["[3, 5]", "[3]", "[]"],
        correctIndex: 1,
        explanation: "The result is <code>[3]</code>. Appending 3 succeeds, then <code>int(\"x\")</code> fails and jumps out of the entire loop to <code>except</code>, so <code>\"5\"</code> is never reached. Handling an error does not restart the interrupted loop."
      }
    ],
    task: {
      title: "Safe String Division",
      prompt: "Write safe_divide(a_str, b_str) to divide two numeric strings and return clear error messages on failure.",
      specs: [
        "Convert <code>a_str</code> and <code>b_str</code> to floats. If either conversion fails, return <code>\"invalid number\"</code>.",
        "If both are valid numbers and the divisor is <code>0</code>, return <code>\"division by zero\"</code>. Otherwise return <code>a / b</code> rounded to 4 decimal places."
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
      syntaxNote: "<code>int(\"unknown\")</code> fails before <code>age</code> receives a value. Python skips <code>print(age)</code> and enters <code>except ValueError</code>. Replace <code>\"unknown\"</code> with <code>\"12\"</code> and only 12 is printed.",
      syntaxOutput: "Missing age",
      reflection: [
        "Do <code>\"0\"</code> and <code>\"zero\"</code> cause the same problem as divisors?",
        "No. One converts successfully and fails at division. The other fails before division starts."
      ],
      hints: [
        "Put both <code>float(...)</code> conversions and the division inside <code>try:</code>, with one <code>except ValueError:</code> returning <code>\"invalid number\"</code> and one <code>except ZeroDivisionError:</code> returning <code>\"division by zero\"</code>."
      ],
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
      syntaxNote: "<code>int(\"unknown\")</code> fails before <code>age</code> receives a value. Python skips <code>print(age)</code> and enters <code>except ValueError</code>. Replace <code>\"unknown\"</code> with <code>\"12\"</code> and only 12 is printed.",
      syntaxOutput: "Missing age",
      hints: [
        "Place <code>try / except ValueError</code> <em>inside</em> the <code>for</code> loop so an invalid item is skipped without stopping the loop."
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
        html: "Imagine two probes with different names. We want a single way to create either one. A class defines a new type, here <code>Probe</code>. Each individual probe we create is an instance of that class."
      },
      {
        type: "p",
        html: "<code>class Probe:</code> begins the definition. Indent a function inside the class to define a method. The special method <code>__init__</code> (two underscores on each side) sets up a new instance. Its own instructions are indented one level further."
      },
      {
        type: "syntax",
        title: "Defining a class, __init__ & methods",
        code: "class Probe:\n    def __init__(self, name, fuel):\n        self.name = name\n        self.fuel = fuel\n\n    def burn(self, amount):\n        self.fuel -= amount\n\np = Probe(\"Voyager\", 80)\np.burn(10)",
        items: [
          ["class Name:", "Class names conventionally use CapWords (like Probe or BankAccount)."],
          ["__init__(self, ...)", "Double underscores on both sides; sets up a new object's starting attributes."],
          ["self", "Refers to the specific object being created or called; Python fills it in automatically."]
        ]
      },
      {
        type: "code",
        code: "class Probe:\n    def __init__(self, name):\n        self.name = name\n\np = Probe(\"Voyager\")\nprint(p.name)"
      },
      {
        type: "p",
        html: "At <code>Probe(\"Voyager\")</code>, Python supplies the new object as <code>self</code> and passes <code>\"Voyager\"</code> as <code>name</code>. We keep that object in <code>p</code>. The dot in <code>p.name</code> reads its saved name, so the output is <code>Voyager</code>."
      },
      {type: "break"},
      {
        type: "p",
        html: "A class can store as many attributes on <code>self</code> as needed, and each call to <code>Probe(...)</code> creates a completely separate object with its own independent values:"
      },
      {
        type: "code",
        code: "class Probe:\n    def __init__(self, name, fuel):\n        self.name = name\n        self.fuel = fuel\n\np1 = Probe(\"Voyager\", 80)\np2 = Probe(\"Pioneer\", 50)\nprint(p1.name, p1.fuel)\nprint(p2.name, p2.fuel)"
      },
      {
        type: "p",
        html: "When <code>Probe(\"Voyager\", 80)</code> runs, Python passes the new object as <code>self</code>, <code>\"Voyager\"</code> as <code>name</code>, and <code>80</code> as <code>fuel</code>. In <code>self.name = name</code>, the right side is the temporary parameter; the left side saves it permanently on that object so <code>p1</code> and <code>p2</code> each keep their own data."
      },
      {type: "break"},
      {
        type: "p",
        html: "Two probes start with different amounts of fuel. Before running this in your head, look at the name to the left of each dot. Which probe does the subtraction refer to? Which one does the last line ask about?"
      },
      {
        type: "predict",
        question: "If we now run p1.fuel -= 30, what is p2.fuel?",
        code: "class Probe:\n    def __init__(self, name, fuel):\n        self.name = name\n        self.fuel = fuel\n\np1 = Probe(\"Voyager\", 80)\np2 = Probe(\"Pioneer\", 50)\np1.fuel -= 30\nprint(p2.fuel)",
        options: ["20", "50", "80", "Error"],
        correctIndex: 1,
        explanation: "Only the first probe changed. Both now have 50, which can hide the difference. In Playground change the subtraction to 10 and print <code>p1.fuel, p2.fuel</code> together. You should see <code>70 50</code>."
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
      prompt: "Write a BankAccount class that supports deposits and withdrawals without allowing overdrafts.",
      specs: [
        "<code>BankAccount(owner, balance=0)</code>: store <code>self.owner</code> and <code>self.balance</code>.",
        "<code>deposit(amount)</code>: if <code>amount &gt; 0</code>, add to <code>balance</code> and return <code>True</code>; otherwise leave <code>balance</code> unchanged and return <code>False</code>.",
        "<code>withdraw(amount)</code>: if <code>0 &lt; amount &lt;= self.balance</code>, subtract from <code>balance</code> and return <code>True</code>; otherwise leave <code>balance</code> unchanged and return <code>False</code>."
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
      syntax: "class Lamp:\n    def __init__(self, color):\n        self.color = color\n\n    def label(self):\n        return self.color\n\nlamp = Lamp(\"red\")\nprint(lamp.label())",
      syntaxNote: "<code>lamp = Lamp(\"red\")</code> creates an object and saves its color. In <code>lamp.label()</code> the object before the dot becomes <code>self</code>. No argument is needed inside the parentheses. The method returns the color for <code>print</code> to display.",
      syntaxOutput: "red",
      reflection: [
        "Two accounts start with the same balance. Must they share later changes?",
        "No. Equal amounts do not make two separately created accounts the same object."
      ],
      hints: [
        "Validate the amount first in both methods: reject non-positive deposits (<code>amount &lt;= 0</code>) and invalid withdrawals (<code>amount &lt;= 0 or amount &gt; self.balance</code>) by returning <code>False</code> before modifying <code>self.balance</code>."
      ],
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
      syntax: "class Lamp:\n    def __init__(self, color):\n        self.color = color\n\n    def label(self):\n        return self.color\n\nlamp = Lamp(\"red\")\nprint(lamp.label())",
      syntaxNote: "<code>lamp = Lamp(\"red\")</code> creates an object and saves its color. In <code>lamp.label()</code> the object before the dot becomes <code>self</code>. No argument is needed inside the parentheses. The method returns the color for <code>print</code> to display.",
      syntaxOutput: "red",
      hints: [
        "Save <code>self.width = width</code> and <code>self.height = height</code> in <code>__init__</code>, then compute <code>self.width * self.height</code> in <code>area</code> and <code>2 * (self.width + self.height)</code> in <code>perimeter</code>."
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
      {
        type: "syntax",
        title: "Custom display text with __str__",
        code: "class Battery:\n    def __str__(self):\n        return f\"{self.charge}%\"",
        items: [
          ["__str__(self)", "Called automatically by str(obj) and print(obj)."],
          ["return ...", "Always return the formatted string rather than calling print() inside __str__."]
        ]
      },
      {
        type: "code",
        code: "class Battery:\n    def __init__(self, charge):\n        self.charge = charge\n\n    def __str__(self):\n        return f\"{self.charge}%\"\n\nb = Battery(80)\nlabel = str(b)\nprint(\"Charge:\", label)"
      },
      {
        type: "p",
        html: "<code>str(b)</code> asks the battery for text. Its <code>__str__</code> builds <code>\"80%\"</code> and hands it back to the caller. Nothing appears until the final line displays <code>Charge: 80%</code>. If the method printed instead of returning, the caller would get <code>None</code>, not the required string."
      },
      {type: "break"},
      {
        type: "p",
        html: "When you call <code>a.transfer_to(b, 30)</code>, Python supplies <code>a</code> as <code>self</code>. The next two parameters receive <code>b</code> and <code>30</code>. That is why the method can change both batteries in one call."
      },
      {
        type: "code",
        code: "class Battery:\n    def __init__(self, name, charge):\n        self.name = name\n        self.charge = charge\n\n    def transfer_to(self, other, amount):\n        moved = min(self.charge, amount)\n        self.charge -= moved\n        other.charge += moved\n\n    def __str__(self):\n        return f\"{self.name}: {self.charge}%\"\n\na = Battery(\"Main\", 80)\nb = Battery(\"Backup\", 20)\na.transfer_to(b, 30)\nprint(a, \"|\", b)"
      },
      {
        type: "p",
        html: "<code>min(80, 30)</code> picks the smaller amount, 30. Subtracting it leaves Main with 50. Adding the same amount brings Backup to 50. The final line displays <code>Main: 50% | Backup: 50%</code> using each object’s own text."
      },
      {type: "break"},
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
      prompt: "Write a SpaceProbe class that tracks fuel and formats its status string.",
      specs: [
        "<code>SpaceProbe(name, fuel, max_fuel=100)</code>: store <code>self.name</code>, <code>self.fuel</code>, and <code>self.max_fuel</code> (amounts passed to methods are <code>&gt;= 0</code>).",
        "<code>burn(amount)</code>: if <code>amount &lt;= self.fuel</code>, subtract <code>amount</code> and return <code>True</code>; otherwise leave <code>self.fuel</code> unchanged and return <code>False</code>.",
        "<code>refuel(amount)</code>: add <code>amount</code> without exceeding <code>self.max_fuel</code>. <code>__str__()</code>: return <code>&lt;name&gt; (&lt;fuel&gt;/&lt;max_fuel&gt; fuel)</code>."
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
      syntaxOutput: "Seat 8",
      reflection: [
        "Why should <code>str(probe)</code> work even without <code>print</code>?",
        "A caller might need to save the description for a report rather than display it now."
      ],
      hints: [
        "In <code>burn</code>, return <code>False</code> without changing <code>self.fuel</code> if <code>amount &gt; self.fuel</code>. In <code>refuel</code>, cap fuel with <code>min(self.max_fuel, self.fuel + amount)</code>."
      ],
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
      },
      {
        type: "p",
        html: "In round 2 the first action takes Goblin from 15 to 0. That ends the game immediately. Knight stays at 40. There were three actions but only two rounds, because the unfinished round still counts."
      },
      {
        type: "predict",
        question: "What does this print?",
        code: "maximum = 40\nhp = 14\nhp -= 4\nprint(hp <= maximum * 0.25)",
        options: ["True", "False"],
        correctIndex: 0,
        explanation: "Health was 14 at the start of the round but is 10 when this turn begins. A quarter of 40 is 10. Equality counts, so this participant can heal if healing is available."
      },
      {type: "break"}
    ],
    task: {
      title: "Fighter Class & Battle Simulator",
      prompt: "Implement the Fighter class and run_battle(f1, f2) to simulate a turn-based duel.",
      specs: [
        "<code>Fighter(name, max_hp, attack, heal_amount)</code>: store these attributes plus <code>self.hp = max_hp</code>. <code>is_alive()</code> returns <code>self.hp &gt; 0</code>.",
        "<code>hit(other)</code>: reduce <code>other.hp</code> by <code>self.attack</code> (minimum <code>0</code>). <code>heal()</code>: add <code>self.heal_amount</code> to <code>self.hp</code> (maximum <code>self.max_hp</code>).",
        "<strong>Turn rule</strong> (checked at the start of <em>each fighter's own turn</em>): if <code>hp &lt;= 0.25 * max_hp</code> and <code>heal_amount &gt; 0</code>, call <code>heal()</code>; otherwise call <code>hit(opponent)</code>.",
        "<strong>Round loop</strong> in <code>run_battle(f1, f2)</code> (up to 100 rounds): in each round, <code>f1</code> acts first—if <code>f2</code> is no longer alive, immediately return <code>(f1.name, rounds)</code>. Otherwise <code>f2</code> acts—if <code>f1</code> is no longer alive, immediately return <code>(f2.name, rounds)</code>.",
        "If both fighters are still alive after 100 rounds, return <code>(\"Draw\", 100)</code>."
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
      syntax: "class Player:\n    def __init__(self, name):\n        self.name = name\n\n    def greet(self, other):\n        return f\"Hi {other.name}!\"\n\na = Player(\"Jo\")\nb = Player(\"Sam\")\nprint(a.greet(b))",
      syntaxNote: "In <code>a.greet(b)</code>, <code>self</code> is <code>a</code> and <code>other</code> is <code>b</code>.",
      syntaxOutput: "Hi Sam!",
      reflection: [
        "When should a round count even though only one participant acted?",
        "When the first action ends the game. The round started but the other turn never happened."
      ],
      hints: [
        "Check <code>if not f2.is_alive(): return (f1.name, rounds)</code> right after <code>f1</code> acts, so a defeated <code>f2</code> does not get a turn.",
        "Heal when <code>actor.hp &lt;= actor.max_hp * 0.25 and actor.heal_amount &gt; 0</code> (note <code>&lt;=</code> includes exactly 25%)."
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
      syntaxNote: "<code>int(\"unknown\")</code> fails before <code>age</code> receives a value. Python skips <code>print(age)</code> and enters <code>except ValueError</code>. Replace <code>\"unknown\"</code> with <code>\"12\"</code> and only 12 is printed.",
      syntaxOutput: "Missing age",
      reflection: [
        "How does a damaged record differ from a valid zero?",
        "Zero contributes to the number of readings. A damaged record contributes neither a value nor a count."
      ],
      hints: [
        "Split on <code>\",\"</code>, wrap <code>float(entry)</code> in <code>try / except ValueError</code> inside the loop, and return <code>None</code> if no valid numbers were collected."
      ],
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
      syntaxOutput: "Seat 8",
      hints: [
        "In <code>add(self, other)</code>, return a brand-new <code>Vector2(self.x + other.x, self.y + other.y)</code> instead of modifying <code>self.x</code> or <code>self.y</code>."
      ],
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
