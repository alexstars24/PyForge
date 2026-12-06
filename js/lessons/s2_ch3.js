/* Stage 2 · Chapter 3: OOP, Debugging & Efficiency (s2-3.1 to s2-3.7) */

export const S2_CH3_LESSONS = [
  /* ------------------------------------------------------------------ 3.1 */
  {
    id: "s2-3.1",
    chapterId: "s2-ch3",
    number: "3.1",
    title: "Practical OOP: __repr__, __eq__ & @dataclass",
    pin: "<code>from dataclasses import dataclass</code> · <code>@dataclass</code> · <code>def __repr__(self):</code>",
    body: [
      {
        type: "p",
        html: "In Stage 1 you built basic classes—the foundation of <strong>OOP</strong> (Object-Oriented Programming)—with <code>__init__</code> and <code>__str__</code>. As soon as you compare two instances or print a list of objects, two defaults get in the way."
      },
      {
        type: "p",
        html: "By default, <code>a == b</code> checks whether two names point to the exact same object in memory, not whether their fields match. Printing a list of objects also displays memory addresses like <code>&lt;PlainStar object at 0x...&gt;</code>:"
      },
      {
        type: "code",
        code: "class PlainStar:\n    def __init__(self, name, dist):\n        self.name = name\n        self.dist = dist\n\na = PlainStar(\"Vega\", 25.0)\nb = PlainStar(\"Vega\", 25.0)\nprint(\"a == b:\", a == b, \"| list display:\", [a])"
      },
      { type: "break" },
      {
        type: "p",
        html: "Python delegates built-in behaviors to double-underscore methods on your class. Defining <code>__repr__(self)</code> (short for <em>representation</em>) controls how an object displays inside lists and debuggers (<code>{self.name!r}</code> formats a string with quotes via <code>repr()</code>)."
      },
      {
        type: "p",
        html: "Defining <code>__eq__(self, other)</code> (short for <em>equal</em>) controls what <code>a == b</code> returns. Use built-in <code>isinstance(other, Star)</code> (\"is an instance of\") to check that <code>other</code> is a <code>Star</code> before reading its fields:"
      },
      {
        type: "code",
        code: "class Star:\n    def __init__(self, name, dist_ly):\n        self.name = name\n        self.dist_ly = dist_ly\n\n    def __repr__(self):\n        return f\"Star({self.name!r}, {self.dist_ly})\"\n\n    def __eq__(self, other):\n        return isinstance(other, Star) and (self.name, self.dist_ly) == (other.name, other.dist_ly)\n\nprint(Star(\"Vega\", 25.0) == Star(\"Vega\", 25.0))\nprint([Star(\"Vega\", 25.0)])"
      },
      { type: "break" },
      {
        type: "p",
        html: "Writing <code>__init__</code>, <code>__repr__</code>, and <code>__eq__</code> by hand for every data class is repetitive. To see how Python automates it, you first need one small feature called a <strong>decorator</strong>."
      },
      {
        type: "p",
        html: "Because classes and functions are ordinary objects, you can pass a class into a helper function and get back a modified class. Writing <code>@wrap</code> directly above <code>class C:</code> makes Python run <code>C = wrap(C)</code> right after creating <code>C</code>:"
      },
      {
        type: "code",
        code: "def tag_class(cls):\n    cls.origin = \"PyForge\"   # attach an attribute onto the class object\n    return cls\n\n@tag_class                   # exact shorthand for: Probe = tag_class(Probe)\nclass Probe:\n    pass                     # pass = placeholder statement that does nothing\n\nprint(Probe.origin)"
      },
      { type: "break" },
      {
        type: "p",
        html: "<code>@dataclass</code> from the standard <code>dataclasses</code> module is a decorator function. It reads your class's field type annotations (<code>Star.__annotations__</code>) and automatically attaches <code>__init__</code>, <code>__repr__</code>, and <code>__eq__</code>:"
      },
      {
        type: "code",
        code: "from dataclasses import dataclass\n\n@dataclass\nclass Star:\n    name: str\n    dist_ly: float\n\n    def is_nearby(self):\n        return self.dist_ly < 20.0\n\na = Star(\"Sirius\", 8.6)\nb = Star(\"Sirius\", 8.6)\nprint(a == b, \"|\", [a], \"|\", a.is_nearby())"
      },
      { type: "break" },
      {
        type: "p",
        html: "Check how <code>@dataclass</code> combines default field values with value-based equality:"
      },
      {
        type: "predict",
        question: "What does this print?",
        code: "from dataclasses import dataclass\n\n@dataclass\nclass Point:\n    x: float\n    y: float = 0.0\n\nprint(Point(3) == Point(3, 0.0))",
        options: ["True", "False", "Point(x=3, y=0.0)", "Error"],
        correctIndex: 0,
        explanation: "<code>Point(3)</code> fills in the default <code>y=0.0</code>, and the generated <code>__eq__</code> compares fields by value, returning <code>True</code>."
      }
    ],
    task: {
      title: "Particle Dataclass",
      prompt: "Create a <code>Particle</code> dataclass that stores physical properties and computes momentum and kinetic energy.",
      specs: [
        "Define a <code>@dataclass</code> named <code>Particle</code> with fields <code>name: str</code>, <code>mass: float</code>, and <code>speed: float = 0.0</code>.",
        "Add <code>momentum(self)</code> returning mass times speed.",
        "Add <code>kinetic_energy(self)</code> returning half mass times speed squared.",
        "Two particles with equal fields must compare equal with <code>==</code> and produce the standard dataclass <code>repr()</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "Particle('p', 2.0, 3.0).momentum()", output: "6.0" },
        { input: "Particle('p', 2.0, 3.0).kinetic_energy()", output: "9.0" }
      ],
      tests: [
        {
          label: "Default speed and value equality",
          testCode: "a = Particle('electron', 1.0)\nb = Particle('electron', 1.0, 0.0)\n_result = (a == b, a.momentum())",
          expectedReturnPy: "(True, 0.0)"
        },
        {
          label: "Momentum and kinetic energy",
          testCode: "p = Particle('alpha', 4.0, 5.0)\n_result = (p.momentum(), p.kinetic_energy())",
          expectedReturnPy: "(20.0, 50.0)"
        },
        {
          label: "Readable repr from dataclass",
          testCode: "_result = repr(Particle('ion', 2.0, 3.0))",
          expectedReturn: "Particle(name='ion', mass=2.0, speed=3.0)"
        }
      ],
      astConstraints: [
        { kind: "require_node", node: "ClassDef", message: "Define Particle as a class." }
      ],
      hints: [
        "Import <code>dataclass</code> from <code>dataclasses</code> and place <code>@dataclass</code> directly above <code>class Particle:</code>.",
        "Declare annotated fields (<code>name: str</code>, <code>mass: float</code>, <code>speed: float = 0.0</code>) at the top of the class body, followed by regular methods."
      ],
      solution: {
        code: "from dataclasses import dataclass\n\n\n@dataclass\nclass Particle:\n    name: str\n    mass: float\n    speed: float = 0.0\n\n    def momentum(self):\n        return self.mass * self.speed\n\n    def kinetic_energy(self):\n        return 0.5 * self.mass * self.speed ** 2",
        explain: [
          "<code>@dataclass</code> generates <code>__init__</code>, <code>__repr__</code>, and <code>__eq__</code> from the field annotations."
        ]
      }
    },
    variant: {
      title: "Custom + Operator on Vector2D",
      prompt: "Build a <code>Vector2D</code> dataclass supporting vector addition with <code>+</code> and scalar scaling.",
      specs: [
        "Define <code>@dataclass class Vector2D</code> with fields <code>x: float</code> and <code>y: float</code>.",
        "Support <code>v1 + v2</code> returning a new <code>Vector2D</code> with summed components, leaving both originals unchanged.",
        "Add <code>scale(self, factor)</code> returning a new <code>Vector2D</code> multiplied by <code>factor</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "Vector2D(1, 2) + Vector2D(3, 4)", output: "Vector2D(x=4, y=6)" }
      ],
      tests: [
        {
          label: "Addition with + operator",
          testCode: "_result = (Vector2D(1, 2) + Vector2D(3, -5)) == Vector2D(4, -3)",
          expectedReturn: true
        },
        {
          label: "scale returns new vector without mutating original",
          testCode: "v = Vector2D(2, -3)\nw = v.scale(2.5)\n_result = (w == Vector2D(5.0, -7.5), v == Vector2D(2, -3))",
          expectedReturnPy: "(True, True)"
        }
      ],
      astConstraints: [
        { kind: "require_node", node: "ClassDef", message: "Define Vector2D as a class." }
      ],
      hints: [
        "Python evaluates <code>a + b</code> by calling <code>a.__add__(b)</code>."
      ],
      solution: {
        code: "from dataclasses import dataclass\n\n\n@dataclass\nclass Vector2D:\n    x: float\n    y: float\n\n    def __add__(self, other):\n        return Vector2D(self.x + other.x, self.y + other.y)\n\n    def scale(self, factor):\n        return Vector2D(self.x * factor, self.y * factor)",
        explain: [
          "Defining <code>__add__</code> lets <code>Vector2D</code> work with Python's standard <code>+</code> operator."
        ]
      }
    }
  },

  /* ------------------------------------------------------------------ 3.2 */
  {
    id: "s2-3.2",
    chapterId: "s2-ch3",
    number: "3.2",
    title: "Inheritance & Composition",
    pin: "<code>class Child(Parent):</code> · <code>super().__init__(...)</code> · <code>isinstance(obj, Parent)</code>",
    body: [
      {
        type: "p",
        html: "Suppose you have a general <code>Sensor</code> class that records readings, and now you need a specialized <code>TempSensor</code> with a temperature unit. Copying every method into a second class means fixing bugs in two places later."
      },
      {
        type: "p",
        html: "Writing <code>class TempSensor(Sensor):</code> links the child class to the parent class. When you call a method on an object, Python walks a fixed lookup chain called the <strong>Method Resolution Order (MRO)</strong>: the instance, its class, its parent class, up to <code>object</code>. Calling <code>super().__init__(...)</code> runs the parent initializer:"
      },
      {
        type: "code",
        code: "class Sensor:\n    def __init__(self, sid):\n        self.sid = sid\n        self.values = []\n\n    def record(self, val):\n        self.values.append(val)\n\n    def summary(self):\n        return f\"{self.sid}: {len(self.values)} readings\"\n\nclass TempSensor(Sensor):\n    def __init__(self, sid, unit=\"C\"):\n        super().__init__(sid)\n        self.unit = unit\n\n    def latest(self):\n        return f\"{self.values[-1]} {self.unit}\"\n\nt = TempSensor(\"T1\")\nt.record(22.5)\nprint(t.summary(), \"|\", t.latest(), \"| MRO:\", [c.__name__ for c in TempSensor.__mro__])"
      },
      { type: "break" },
      {
        type: "p",
        html: "Because Python checks the child class before the parent in the MRO, defining a method with the same name on the child <strong>overrides</strong> the parent's version."
      },
      {
        type: "p",
        html: "Inside an overridden method, <code>super().label()</code> invokes the parent's version directly so the child can extend the result rather than reimplementing it:"
      },
      {
        type: "code",
        code: "class Sensor:\n    def __init__(self, sid): self.sid = sid\n    def label(self): return f\"Sensor {self.sid}\"\n\nclass CalibratedSensor(Sensor):\n    def __init__(self, sid, offset):\n        super().__init__(sid)\n        self.offset = offset\n    def label(self):\n        # :+ always prints a leading + or - sign\n        return f\"{super().label()} (offset {self.offset:+})\"\n\nprint(CalibratedSensor(\"P2\", -0.3).label())"
      },
      { type: "break" },
      {
        type: "p",
        html: "Inheritance ties child and parent tightly together: editing the parent can break subclasses. Use inheritance only for genuine <strong>is-a</strong> specialization, where a child can stand in anywhere the parent is expected."
      },
      {
        type: "p",
        html: "When one object <strong>contains</strong> other objects—such as a <code>Station</code> holding several <code>Sensor</code>s—store them in an attribute instead. This pattern is called <strong>composition</strong>, and it keeps each class small and independent:"
      },
      {
        type: "code",
        code: "class Station:\n    def __init__(self, name):\n        self.name = name\n        self.sensors = []   # composition: Station holds sensors\n\n    def add(self, sensor):\n        self.sensors.append(sensor)\n\n    def count(self):\n        return len(self.sensors)\n\nst = Station(\"Roof\")\nst.add(\"T1\")\nst.add(\"CO2\")\nprint(st.name, \"has\", st.count(), \"sensors\")"
      },
      { type: "break" },
      {
        type: "p",
        html: "Apply the MRO lookup rule below: when <code>Sub().show()</code> executes <code>Base.show</code>, which class does <code>self</code> belong to?"
      },
      {
        type: "predict",
        question: "What does this print?",
        code: "class Base:\n    def tag(self):\n        return \"base\"\n    def show(self):\n        return \"[\" + self.tag() + \"]\"\n\nclass Sub(Base):\n    def tag(self):\n        return \"sub\"\n\nprint(Sub().show())",
        options: ["[sub]", "[base]", "sub", "Error"],
        correctIndex: 0,
        explanation: "<code>Sub</code> inherits <code>show()</code> from <code>Base</code>, yet <code>self</code> is a <code>Sub</code> instance. Looking up <code>self.tag()</code> starts on <code>Sub</code> and returns <code>\"sub\"</code>."
      }
    ],
    task: {
      title: "Celestial Bodies & Orbiting Planets",
      prompt: "Build a base class <code>Body</code> and a specialized subclass <code>Planet</code> that inherits from <code>Body</code>.",
      specs: [
        "<code>Body(name, mass_kg)</code> stores <code>name</code> and <code>mass_kg</code>, and its <code>describe()</code> returns <code>\"&lt;name&gt; (&lt;mass&gt; kg)\"</code> with mass formatted in scientific notation to 2 decimals (such as <code>5.97e+24</code>).",
        "<code>Planet(name, mass_kg, orbit_au)</code> inherits from <code>Body</code> and stores <code>orbit_au</code>.",
        "<code>Planet.period_years()</code> returns Kepler's orbital period <code>orbit_au ** 1.5</code>.",
        "<code>Planet.describe()</code> extends <code>Body.describe()</code> to return <code>\"&lt;body description&gt; at &lt;orbit_au&gt; AU\"</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "Planet('Earth', 5.97e24, 1.0).describe()", output: "'Earth (5.97e+24 kg) at 1.0 AU'" }
      ],
      tests: [
        {
          label: "Base Body describe()",
          testCode: "_result = Body('Sun', 1.99e30).describe()",
          expectedReturn: "Sun (1.99e+30 kg)"
        },
        {
          label: "Planet inherits Body and computes period",
          testCode: "p = Planet('Mars', 6.42e23, 1.52)\n_result = (isinstance(p, Body), round(p.period_years(), 2), p.describe())",
          expectedReturnPy: "(True, 1.87, 'Mars (6.42e+23 kg) at 1.52 AU')"
        }
      ],
      astConstraints: [
        { kind: "require_call", name: "super", message: "Use super() to delegate to the parent class." }
      ],
      hints: [
        "Format scientific notation with 2 decimals using <code>{self.mass_kg:.2e}</code>.",
        "Call <code>super().__init__(name, mass_kg)</code> in <code>Planet.__init__</code> and <code>super().describe()</code> in <code>Planet.describe</code>."
      ],
      solution: {
        code: "class Body:\n    def __init__(self, name, mass_kg):\n        self.name = name\n        self.mass_kg = mass_kg\n\n    def describe(self):\n        return f\"{self.name} ({self.mass_kg:.2e} kg)\"\n\n\nclass Planet(Body):\n    def __init__(self, name, mass_kg, orbit_au):\n        super().__init__(name, mass_kg)\n        self.orbit_au = orbit_au\n\n    def period_years(self):\n        return self.orbit_au ** 1.5\n\n    def describe(self):\n        return f\"{super().describe()} at {self.orbit_au} AU\"",
        explain: [
          "<code>Planet</code> delegates shared storage and base formatting to <code>Body</code> via <code>super()</code>."
        ]
      }
    },
    variant: {
      title: "Composition: Sensor Station",
      prompt: "Model a <code>Station</code> that holds multiple <code>Sensor</code> instances using composition.",
      specs: [
        "Define <code>Sensor(sid, value)</code> storing <code>sid</code> and <code>value</code>.",
        "Define <code>Station(name)</code> starting with no sensors, with <code>add(sensor)</code> to attach a <code>Sensor</code> and <code>average()</code> returning the mean of all sensor values (or <code>0.0</code> when empty)."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "st = Station('Dome'); st.add(Sensor('A', 10)); st.add(Sensor('B', 20)); st.average()", output: "15.0" }
      ],
      tests: [
        {
          label: "Average across added sensors",
          testCode: "st = Station('Dome')\nst.add(Sensor('A', 10.0))\nst.add(Sensor('B', 20.0))\n_result = st.average()",
          expectedReturn: 15.0
        },
        {
          label: "Empty station returns 0.0",
          testCode: "_result = Station('Empty').average()",
          expectedReturn: 0.0
        }
      ],
      astConstraints: [],
      hints: [
        "Store <code>self.sensors = []</code> inside <code>Station.__init__</code> and guard empty lists before dividing by <code>len(self.sensors)</code>."
      ],
      solution: {
        code: "class Sensor:\n    def __init__(self, sid, value):\n        self.sid = sid\n        self.value = value\n\n\nclass Station:\n    def __init__(self, name):\n        self.name = name\n        self.sensors = []\n\n    def add(self, sensor):\n        self.sensors.append(sensor)\n\n    def average(self):\n        if not self.sensors:\n            return 0.0\n        return sum(s.value for s in self.sensors) / len(self.sensors)",
        explain: [
          "Composition keeps <code>Sensor</code> and <code>Station</code> loosely coupled and easy to test."
        ]
      }
    }
  },

  /* ------------------------------------------------------------------ 3.3 */
  {
    id: "s2-3.3",
    chapterId: "s2-ch3",
    number: "3.3",
    title: "Defensive Validation with raise",
    pin: "<code>raise ValueError(\"message\")</code> · <code>except ValueError as e:</code>",
    body: [
      {
        type: "p",
        html: "A silent wrong answer is harder to catch than an immediate crash. If a physics function receives a negative mass or a temperature below absolute zero and keeps calculating, the corrupted number spreads through every later step."
      },
      {
        type: "p",
        html: "Instead of returning a vague sentinel like <code>-1</code>, validate inputs at the top of the function and stop bad calls with <code>raise ValueError(\"...\")</code>. Callers can capture that error object with <code>except ValueError as e:</code> to read the message:"
      },
      {
        type: "code",
        code: "def kelvin(celsius):\n    if celsius < -273.15:\n        raise ValueError(\"Temperature below absolute zero\")\n    return celsius + 273.15\n\nprint(kelvin(20))\ntry:\n    kelvin(-300)\nexcept ValueError as e:\n    print(\"Caught:\", e)"
      },
      { type: "break" },
      {
        type: "p",
        html: "Choosing the right built-in exception type tells callers exactly what went wrong so they can catch the right failure:"
      },
      {
        type: "table",
        headers: ["Exception", "When to raise it"],
        rows: [
          ["ValueError", "Right type, invalid value (negative mass, empty list)"],
          ["TypeError", "Wrong type passed (string where number expected)"],
          ["KeyError / IndexError", "Missing lookup key or out-of-bounds position"]
        ]
      },
      { type: "break" },
      {
        type: "p",
        html: "Check which exception runs when explicit validation guards an arithmetic operation:"
      },
      {
        type: "predict",
        question: "What does this print?",
        code: "def inv(x):\n    if x == 0:\n        raise ValueError(\"zero\")\n    return 1 / x\n\ntry:\n    inv(0)\nexcept ZeroDivisionError:\n    print(\"ZDE\")\nexcept ValueError:\n    print(\"VE\")",
        options: ["VE", "ZDE", "None", "Error"],
        correctIndex: 0,
        explanation: "The guard <code>if x == 0: raise ValueError(...)</code> runs before <code>1 / x</code> is reached, so <code>except ValueError</code> handles it."
      }
    ],
    task: {
      title: "Safe Gravitational Force",
      prompt: "Write <code>gravity_force(m1, m2, r)</code> computing Newton's gravitational force while rejecting non-physical inputs.",
      specs: [
        "Use gravitational constant <code>G = 6.674e-11</code> and formula <code>G * m1 * m2 / r ** 2</code>.",
        "Reject any non-positive mass or distance (<code>m1 &lt;= 0</code>, <code>m2 &lt;= 0</code>, or <code>r &lt;= 0</code>) by raising <code>ValueError</code>.",
        "Return the gravitational force as a <code>float</code> for valid inputs."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { kind: "contract", input: "gravity_force(m1, m2, r)", output: "float (force in N; raises ValueError if m1, m2, or r <= 0)" }
      ],
      tests: [
        {
          label: "Earth surface gravity on 1 kg",
          call: "gravity_force",
          args: [5.972e24, 1.0, 6.371e6],
          expectedReturn: 9.81953,
          floatTol: 0.001
        },
        {
          label: "Zero distance raises ValueError",
          call: "gravity_force",
          args: [10.0, 10.0, 0.0],
          expectedException: "ValueError"
        },
        {
          label: "Negative mass raises ValueError",
          call: "gravity_force",
          args: [-5.0, 10.0, 2.0],
          expectedException: "ValueError"
        }
      ],
      astConstraints: [
        { kind: "require_node", node: "Raise", message: "Use raise ValueError(...) for invalid inputs." }
      ],
      hints: [
        "Validate inputs first with <code>if m1 &lt;= 0 or m2 &lt;= 0 or r &lt;= 0: raise ValueError(...)</code> so <code>r == 0</code> never reaches division.",
        "After the guard, return <code>G * m1 * m2 / (r ** 2)</code> with <code>G = 6.674e-11</code>."
      ],
      solution: {
        code: "G = 6.674e-11\n\n\ndef gravity_force(m1, m2, r):\n    if m1 <= 0 or m2 <= 0 or r <= 0:\n        raise ValueError(\"Masses and distance must be positive\")\n    return G * m1 * m2 / (r ** 2)",
        explain: [
          "Validating all inputs up front turns zero distance and negative masses into one clear <code>ValueError</code>."
        ]
      }
    },
    variant: {
      title: "Weighted Mean Validator",
      prompt: "Write <code>weighted_mean(values, weights)</code> computing a weighted average while validating all preconditions strictly.",
      specs: [
        "Raise <code>ValueError</code> if either sequence is empty, their lengths differ, any weight is negative, or the total weight is <code>0</code>.",
        "Otherwise return the weighted mean <code>sum(v * w) / sum(w)</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "weighted_mean([80, 100], [1, 3])", output: "95.0" }
      ],
      tests: [
        {
          label: "Valid weighted mean",
          call: "weighted_mean",
          args: [[80, 100], [1, 3]],
          expectedReturn: 95.0
        },
        {
          label: "Mismatched lengths raises ValueError",
          call: "weighted_mean",
          args: [[1, 2], [1]],
          expectedException: "ValueError"
        },
        {
          label: "Negative weight raises ValueError",
          call: "weighted_mean",
          args: [[10, 20], [2, -1]],
          expectedException: "ValueError"
        },
        {
          label: "Zero total weight raises ValueError",
          call: "weighted_mean",
          args: [[10, 20], [0, 0]],
          expectedException: "ValueError"
        }
      ],
      astConstraints: [
        { kind: "require_node", node: "Raise", message: "Raise ValueError for invalid inputs." }
      ],
      hints: [
        "Check length/emptiness, negative weights (<code>any(w &lt; 0 for w in weights)</code>), and <code>sum(weights) == 0</code> before dividing."
      ],
      solution: {
        code: "def weighted_mean(values, weights):\n    if not values or len(values) != len(weights):\n        raise ValueError(\"values and weights must be non-empty and equal length\")\n    if any(w < 0 for w in weights):\n        raise ValueError(\"weights cannot be negative\")\n    total_w = sum(weights)\n    if total_w == 0:\n        raise ValueError(\"total weight must be positive\")\n    return sum(v * w for v, w in zip(values, weights)) / total_w",
        explain: [
          "Explicit checks catch bad experimental inputs before they produce misleading numbers."
        ]
      }
    }
  },

  /* ------------------------------------------------------------------ 3.4 */
  {
    id: "s2-3.4",
    chapterId: "s2-ch3",
    number: "3.4",
    title: "Automated Tests with assert",
    pin: "<code>assert actual == expected, \"context\"</code> · test typical, boundary, and error cases",
    body: [
      {
        type: "p",
        html: "Checking a function by eyeballing a few <code>print()</code> outputs breaks down as soon as you edit code a week later. An edit that fixes one case can quietly break an older case."
      },
      {
        type: "p",
        html: "Python's <code>assert condition, \"message\"</code> checks a condition automatically: when true, it stays silent; when false, it stops immediately with <code>AssertionError</code>. Packing assertions into <code>test_*()</code> functions lets you re-verify your code in one run:"
      },
      {
        type: "code",
        code: "def clamp(x, lo, hi):\n    if lo > hi:\n        raise ValueError(\"lo must be <= hi\")\n    return max(lo, min(x, hi))\n\ndef test_clamp():\n    assert clamp(5, 0, 10) == 5, \"interior value\"\n    assert clamp(0, 0, 10) == 0, \"lower boundary\"\n    assert clamp(-3, 0, 10) == 0, \"below range\"\n    assert clamp(15, 0, 10) == 10, \"above range\"\n\ntest_clamp()\nprint(\"All 4 assertions passed\")"
      },
      { type: "break" },
      {
        type: "p",
        html: "Strong tests cover three categories: typical inputs, <strong>boundary cases</strong> (0, empty lists, exact thresholds), and <strong>error cases</strong> where invalid input must raise an exception."
      },
      {
        type: "p",
        html: "Notice how to test that a function actually raises <code>ValueError</code> using plain <code>assert</code> and <code>try/except</code> (and remember to compare floats with a tolerance like <code>abs(a - b) &lt; 1e-6</code> rather than <code>==</code>):"
      },
      {
        type: "code",
        code: "def assert_raises(exc_type, fn, *args):\n    try:\n        fn(*args)\n    except exc_type:\n        return\n    raise AssertionError(f\"Expected {exc_type.__name__} to be raised\")\n\nassert_raises(ValueError, int, \"abc\")\nassert abs((0.1 + 0.2) - 0.3) < 1e-9\nprint(\"Error and float tolerance checks passed\")"
      },
      { type: "break" },
      {
        type: "p",
        html: "Check what happens when an assertion inside a test function fails:"
      },
      {
        type: "predict",
        question: "What does this print?",
        code: "def check():\n    assert 2 + 2 == 5, \"wrong sum\"\n    print(\"after\")\n\ntry:\n    check()\nexcept AssertionError as e:\n    print(\"caught:\", e)",
        options: ["caught: wrong sum", "after", "caught: AssertionError", "Nothing"],
        correctIndex: 0,
        explanation: "The failing <code>assert</code> raises <code>AssertionError(\"wrong sum\")</code> immediately, skipping <code>print(\"after\")</code>."
      }
    ],
    task: {
      title: "Write a Bug-Catching Test Suite",
      prompt: "Write a test function <code>test_normalize(fn)</code> that verifies any candidate implementation of <code>normalize(nums)</code>—a function meant to scale a non-empty list of numbers into <code>[0.0, 1.0]</code> via <code>(x - lo) / (hi - lo)</code> (raising <code>ValueError</code> on empty input or when all numbers are equal).",
      specs: [
        "Define <code>test_normalize(fn)</code> accepting a candidate function <code>fn</code>.",
        "Your tests must pass (return silently without raising) on a correct implementation of <code>normalize</code>.",
        "Raise <code>AssertionError</code> if <code>fn</code> produces wrong scaled values on normal lists (such as <code>[10, 20, 30]</code>) or negative numbers (such as <code>[-10, 0, 10]</code>).",
        "Raise <code>AssertionError</code> if <code>fn</code> forgets to raise <code>ValueError</code> on an empty list (<code>[]</code>) or a constant list (such as <code>[5, 5]</code>)."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "test_normalize(good_normalize)  |  test_normalize(buggy_normalize)", output: "returns None  |  raises AssertionError" }
      ],
      tests: [
        {
          label: "Passes on a correct normalize implementation",
          testCode: "def good(xs):\n    if not xs: raise ValueError('empty')\n    lo, hi = min(xs), max(xs)\n    if hi == lo: raise ValueError('constant')\n    return [(x - lo) / (hi - lo) for x in xs]\ntest_normalize(good)\n_result = True",
          expectedReturn: true
        },
        {
          label: "Catches wrong scaling math",
          testCode: "def bad_math(xs):\n    if not xs or min(xs) == max(xs): raise ValueError()\n    return [x / max(xs) for x in xs]\ntry:\n    test_normalize(bad_math)\n    _result = False\n    _fail_reason = 'Did not catch a buggy implementation that divides by max(xs) instead of (x - lo)/(hi - lo).'\nexcept AssertionError:\n    _result = True",
          expectedReturn: true
        },
        {
          label: "Catches missing ValueError on empty input",
          testCode: "def bad_empty(xs):\n    if not xs: return []\n    lo, hi = min(xs), max(xs)\n    if hi == lo: raise ValueError()\n    return [(x - lo) / (hi - lo) for x in xs]\ntry:\n    test_normalize(bad_empty)\n    _result = False\n    _fail_reason = 'Did not catch an implementation that returns [] instead of raising ValueError on empty input.'\nexcept AssertionError:\n    _result = True",
          expectedReturn: true
        },
        {
          label: "Catches missing ValueError on constant list",
          testCode: "def bad_const(xs):\n    if not xs: raise ValueError()\n    lo, hi = min(xs), max(xs)\n    if hi == lo: return [0.0 for _ in xs]\n    return [(x - lo) / (hi - lo) for x in xs]\ntry:\n    test_normalize(bad_const)\n    _result = False\n    _fail_reason = 'Did not catch an implementation that returns zeros instead of raising ValueError on constant input.'\nexcept AssertionError:\n    _result = True",
          expectedReturn: true
        }
      ],
      astConstraints: [
        { kind: "require_node", node: "Assert", message: "Use assert statements in test_normalize." }
      ],
      hints: [
        "Compare scaled lists element-by-element with a float tolerance: <code>assert all(abs(a - b) &lt; 1e-6 for a, b in zip(got, want))</code>.",
        "Test <code>[10, 20, 30]</code> -> <code>[0.0, 0.5, 1.0]</code> and <code>[-10, 0, 10]</code> -> <code>[0.0, 0.5, 1.0]</code>.",
        "Verify both <code>fn([])</code> and <code>fn([5, 5])</code> raise <code>ValueError</code> using a small <code>try / except ValueError:</code> check with <code>assert raised</code>."
      ],
      solution: {
        code: "def test_normalize(fn):\n    res = fn([10, 20, 30])\n    assert len(res) == 3\n    assert all(abs(a - b) < 1e-6 for a, b in zip(res, [0.0, 0.5, 1.0]))\n\n    neg = fn([-10, 0, 10])\n    assert all(abs(a - b) < 1e-6 for a, b in zip(neg, [0.0, 0.5, 1.0]))\n\n    for bad in ([], [5, 5]):\n        raised = False\n        try:\n            fn(bad)\n        except ValueError:\n            raised = True\n        assert raised, f\"Expected ValueError for {bad!r}\"",
        explain: [
          "Testing another function's edge cases and error paths builds the exact habit used in real <code>pytest</code> test suites."
        ]
      }
    },
    variant: null
  },

  /* ------------------------------------------------------------------ 3.5 */
  {
    id: "s2-3.5",
    chapterId: "s2-ch3",
    number: "3.5",
    title: "Efficiency (Big-O) & Binary Search",
    pin: "<code>x in set_items</code> → O(1) · <code>lo, hi = 0, len(a) - 1</code> · <code>mid = (lo + hi) // 2</code>",
    body: [
      {
        type: "p",
        html: "Timing a script in milliseconds depends on your laptop's processor. <strong>Big-O notation</strong> ignores hardware speed and describes how the number of steps grows as input size <em>n</em> grows."
      },
      {
        type: "p",
        html: "Double <em>n</em>: an O(n) scan takes 2x as many steps, an O(n²) nested loop takes 4x as many, and an O(log n) search takes just 1 extra step:"
      },
      {
        type: "table",
        headers: ["Growth", "Steps for n = 100,000", "Common Python operation"],
        rows: [
          ["O(1)", "~1", "d[key], x in my_set, list[i]"],
          ["O(log n)", "~17", "Binary search on a sorted list"],
          ["O(n)", "100,000", "x in my_list, single for loop"],
          ["O(n log n)", "~1.7 million", "sorted(items)"],
          ["O(n^2)", "10 billion", "Nested loops or list lookup inside a loop"]
        ]
      },
      { type: "break" },
      {
        type: "p",
        html: "A <code>list</code> stores items by position with no index of values, so <code>x in my_list</code> scans from index 0 onward—O(n). A <code>set</code> or <code>dict</code> computes a <strong>hash</strong> of <code>x</code> to jump straight to its memory slot in roughly 1 step—O(1):"
      },
      {
        type: "code",
        code: "import time\n\nitems = list(range(30000))\nitem_set = set(items)\ntarget = 29999\n\nt0 = time.perf_counter()    # high-resolution timer in seconds\nfor _ in range(200): _ = target in items\nt_list = time.perf_counter() - t0\n\nt0 = time.perf_counter()\nfor _ in range(200): _ = target in item_set\nt_set = time.perf_counter() - t0\n\nprint(f\"list: {t_list*1000:.2f} ms | set: {t_set*1000:.3f} ms\")"
      },
      { type: "break" },
      {
        type: "p",
        html: "Hash tables handle exact lookups, yet they cannot answer order questions such as \"find the first timestamp &gt;= 200\". On a <em>sorted</em> list, <strong>binary search</strong> brackets the answer between indices <code>lo</code> and <code>hi</code> and tests the midpoint <code>mid = (lo + hi) // 2</code>."
      },
      {
        type: "p",
        html: "One comparison eliminates half of the remaining items. Halving takes at most <strong>log₂(n)</strong> checks (how many times you can divide <em>n</em> by 2), so 20 checks cover over a million items. Python's <code>bisect</code> module provides built-in binary search:"
      },
      {
        type: "code",
        code: "def binary_search(nums, target):\n    lo, hi = 0, len(nums) - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if nums[mid] == target:\n            return mid\n        elif nums[mid] < target:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return -1\n\nprint(binary_search([2, 5, 9, 14, 21, 30], 14))\nprint(binary_search([2, 5, 9, 14, 21, 30], 10))"
      },
      { type: "break" },
      {
        type: "p",
        html: "Verify how quickly halving shrinks a 1,024-item range:"
      },
      {
        type: "predict",
        question: "How many halving steps does it take for n = 1024 to reach 0?",
        code: "n = 1024\nsteps = 0\nwhile n > 0:\n    n //= 2\n    steps += 1\nprint(steps)",
        options: ["11", "512", "1024", "100"],
        correctIndex: 0,
        explanation: "Because 2<sup>10</sup> = 1024, repeated halving reaches 0 in 11 steps rather than scanning 1,024 items."
      }
    ],
    task: {
      title: "First Index >= Target (Lower Bound)",
      prompt: "Write <code>lower_bound(sorted_nums, target)</code> using binary search to find where <code>target</code> first appears (or would be inserted) in a sorted list.",
      specs: [
        "Return the smallest index <code>i</code> such that <code>sorted_nums[i] &gt;= target</code>.",
        "When <code>target</code> appears multiple times, return the index of its <em>first</em> occurrence.",
        "Return <code>len(sorted_nums)</code> if every element is smaller than <code>target</code> or if the list is empty.",
        "Must run in O(log n) time using binary search."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "lower_bound([10, 20, 20, 35, 50], 20)", output: "1" },
        { input: "lower_bound([10, 20, 35, 50], 25)", output: "2" }
      ],
      tests: [
        {
          label: "Finds first occurrence of duplicate",
          call: "lower_bound",
          args: [[10, 20, 20, 35, 50], 20],
          expectedReturn: 1
        },
        {
          label: "Insertion point between values",
          call: "lower_bound",
          args: [[10, 20, 35, 50], 25],
          expectedReturn: 2
        },
        {
          label: "Target smaller than all, larger than all, or empty list",
          testCode: "_result = (lower_bound([10, 20], 5), lower_bound([10, 20], 99), lower_bound([], 5))",
          expectedReturnPy: "(0, 2, 0)"
        }
      ],
      astConstraints: [
        { kind: "require_node", node: "While", message: "Implement the binary search with a while loop." }
      ],
      hints: [
        "Maintain a half-open search range <code>lo, hi = 0, len(sorted_nums)</code> and loop <code>while lo &lt; hi:</code>.",
        "If <code>sorted_nums[mid] &lt; target</code>, discard the left half with <code>lo = mid + 1</code>; otherwise keep <code>mid</code> with <code>hi = mid</code>."
      ],
      solution: {
        code: "def lower_bound(sorted_nums, target):\n    lo, hi = 0, len(sorted_nums)\n    while lo < hi:\n        mid = (lo + hi) // 2\n        if sorted_nums[mid] < target:\n            lo = mid + 1\n        else:\n            hi = mid\n    return lo",
        explain: [
          "Keeping <code>hi = mid</code> when <code>sorted_nums[mid] &gt;= target</code> converges to the leftmost valid index, matching <code>bisect.bisect_left</code>."
        ]
      }
    },
    variant: {
      title: "Fast Common Catalog IDs",
      prompt: "Write <code>common_ids(list_a, list_b)</code> returning a sorted list of unique IDs present in both lists while staying fast on tens of thousands of items.",
      specs: [
        "Return a sorted list of unique elements appearing in both <code>list_a</code> and <code>list_b</code>.",
        "Avoid O(n²) nested scanning so 20,000-element lists finish almost instantly."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "common_ids(['M31', 'M42', 'M31'], ['M45', 'M31'])", output: "['M31']" }
      ],
      tests: [
        {
          label: "Basic overlap",
          call: "common_ids",
          args: [["M31", "M42", "M31", "NGC7000"], ["M45", "M31", "NGC7000"]],
          expectedReturn: ["M31", "NGC7000"]
        },
        {
          label: "Large input stays fast",
          testCode: "a = list(range(20000))\nb = list(range(19995, 30000))\n_result = common_ids(a, b)",
          expectedReturn: [19995, 19996, 19997, 19998, 19999]
        }
      ],
      astConstraints: [],
      hints: [
        "<code>sorted(set(list_a) &amp; set(list_b))</code> computes the intersection in linear time."
      ],
      solution: {
        code: "def common_ids(list_a, list_b):\n    return sorted(set(list_a) & set(list_b))",
        explain: [
          "Hash-based set intersection avoids scanning <code>list_b</code> repeatedly."
        ]
      }
    }
  },

  /* ------------------------------------------------------------------ 3.6 */
  {
    id: "s2-3.6",
    chapterId: "s2-ch3",
    number: "3.6",
    title: "Observation Log Engine",
    isMiniProgram: true,
    pin: "<code>@dataclass</code> · <code>raise ValueError</code> · <code>dict</code> index · <code>bisect.bisect_left</code> / <code>bisect_right</code>",
    body: [
      {
        type: "p",
        html: "Combine this chapter's ideas into one small scientific data engine: structured <code>@dataclass</code> records, strict input validation with <code>raise ValueError</code>, and fast lookups by target name and by time window."
      },
      {
        type: "p",
        html: "Python's standard <code>bisect</code> module gives you both endpoints of an inclusive range on a sorted list in O(log n) time: <code>bisect_left</code> finds the first index <code>&gt;= start</code>, and <code>bisect_right</code> finds the first index <code>&gt; end</code>:"
      },
      {
        type: "code",
        code: "import bisect\n\ntimes = [10, 20, 30, 45, 60]\nleft = bisect.bisect_left(times, 20)    # first index >= 20\nright = bisect.bisect_right(times, 45)  # first index > 45\nprint(times[left:right])"
      }
    ],
    task: {
      title: "Observation Log Engine",
      prompt: "Build an <code>Observation</code> dataclass and an <code>ObsLog</code> store supporting validated insertion, fast target lookup, and inclusive time-window queries.",
      specs: [
        "Define <code>@dataclass class Observation</code> with fields <code>time_s: int</code>, <code>target: str</code>, <code>flux: float</code>.",
        "Define <code>class ObsLog</code> with <code>add(obs)</code> rejecting negative flux or timestamps strictly earlier than the most recently added observation by raising <code>ValueError</code>.",
        "<code>by_target(target)</code> returns a new list of all observations for <code>target</code> (or <code>[]</code> if none), in O(1) lookup time.",
        "<code>in_window(t_start, t_end)</code> returns all observations with <code>t_start &lt;= obs.time_s &lt;= t_end</code> in O(log n) search time."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "log.in_window(20, 45)", output: "[Observation(20, ...), Observation(30, ...), Observation(45, ...)]" }
      ],
      tests: [
        {
          label: "Rejects negative flux and out-of-order timestamps",
          testCode: "log = ObsLog()\nlog.add(Observation(10, 'Vega', 1.0))\nerrs = []\nfor bad in [Observation(12, 'Vega', -0.5), Observation(5, 'Vega', 1.0)]:\n    try:\n        log.add(bad)\n    except ValueError:\n        errs.append('ok')\n_result = errs",
          expectedReturn: ["ok", "ok"]
        },
        {
          label: "Fast lookup by target",
          testCode: "log = ObsLog()\nlog.add(Observation(10, 'Vega', 1.0))\nlog.add(Observation(20, 'Sirius', 2.0))\nlog.add(Observation(30, 'Vega', 1.1))\n_result = ([o.flux for o in log.by_target('Vega')], log.by_target('Mars'))",
          expectedReturnPy: "([1.0, 1.1], [])"
        },
        {
          label: "Time window query returns exact slice",
          testCode: "log = ObsLog()\nfor t, name, f in [(10, 'A', 1.0), (20, 'B', 2.0), (30, 'A', 3.0), (45, 'C', 4.0), (60, 'A', 5.0)]:\n    log.add(Observation(t, name, f))\n_result = [o.time_s for o in log.in_window(20, 45)]",
          expectedReturn: [20, 30, 45]
        }
      ],
      astConstraints: [
        { kind: "require_node", node: "ClassDef", message: "Define Observation and ObsLog classes." },
        { kind: "require_node", node: "Raise", message: "Validate inputs with raise ValueError." }
      ],
      hints: [
        "Maintain three attributes inside <code>ObsLog</code>: a list of records, a parallel sorted list of timestamps, and a dictionary mapping target name to its observation list.",
        "Return <code>list(self.index.get(target, []))</code> from <code>by_target</code> so callers cannot mutate your internal index.",
        "Use <code>bisect.bisect_left</code> and <code>bisect.bisect_right</code> on the timestamp list to slice <code>self.records[left:right]</code>."
      ],
      solution: {
        code: "import bisect\nfrom dataclasses import dataclass\n\n\n@dataclass\nclass Observation:\n    time_s: int\n    target: str\n    flux: float\n\n\nclass ObsLog:\n    def __init__(self):\n        self.records = []\n        self.times = []\n        self.index = {}\n\n    def add(self, obs):\n        if obs.flux < 0:\n            raise ValueError(\"Flux cannot be negative\")\n        if self.times and obs.time_s < self.times[-1]:\n            raise ValueError(\"Timestamps must be non-decreasing\")\n        self.records.append(obs)\n        self.times.append(obs.time_s)\n        if obs.target not in self.index:\n            self.index[obs.target] = []\n        self.index[obs.target].append(obs)\n\n    def by_target(self, target):\n        return list(self.index.get(target, []))\n\n    def in_window(self, t_start, t_end):\n        left = bisect.bisect_left(self.times, t_start)\n        right = bisect.bisect_right(self.times, t_end)\n        return self.records[left:right]",
        explain: [
          "A parallel timestamp list pairs directly with <code>bisect</code> for O(log n) window slicing, while the dictionary index gives O(1) target lookup."
        ]
      }
    },
    variant: null
  },

  /* ------------------------------------------------------------------ 3.7 */
  {
    id: "s2-3.7",
    chapterId: "s2-ch3",
    number: "3.7",
    title: "Chapter 3 Review",
    body: [],
    task: {
      title: "Validated Price Ledger",
      prompt: "Design a <code>Trade</code> record and a <code>Ledger</code> class that enforces valid trades and supports fast symbol queries.",
      specs: [
        "Define a <code>Trade</code> dataclass with fields <code>symbol: str</code>, <code>qty: int</code>, and <code>price: float</code>.",
        "Define <code>Ledger</code> with <code>record(trade)</code> raising <code>ValueError</code> if <code>trade.qty &lt;= 0</code> or <code>trade.price &lt;= 0</code>.",
        "<code>total_value(symbol)</code> returns the sum of <code>qty * price</code> for that symbol (rounded to 2 decimals, or <code>0.0</code> if unseen) without scanning all trades on every query.",
        "<code>symbols()</code> returns a sorted list of all recorded symbols."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "led.record(Trade('AAPL', 2, 150.0)); led.total_value('AAPL')", output: "300.0" }
      ],
      tests: [
        {
          label: "Tracks per-symbol totals and sorted symbols",
          testCode: "l = Ledger()\nl.record(Trade('B', 2, 10.5))\nl.record(Trade('A', 3, 5.0))\nl.record(Trade('B', 1, 4.0))\n_result = (l.total_value('B'), l.total_value('A'), l.total_value('Z'), l.symbols())",
          expectedReturnPy: "(25.0, 15.0, 0.0, ['A', 'B'])"
        },
        {
          label: "Rejects non-positive quantity or price",
          testCode: "l = Ledger()\nerrs = 0\nfor bad in [Trade('A', 0, 10.0), Trade('A', 2, -1.0)]:\n    try:\n        l.record(bad)\n    except ValueError:\n        errs += 1\n_result = (errs, l.symbols())",
          expectedReturnPy: "(2, [])"
        }
      ],
      astConstraints: [],
      hints: [
        "In <code>record(trade)</code>, validate <code>if trade.qty &lt;= 0 or trade.price &lt;= 0: raise ValueError(...)</code> before updating state.",
        "Maintain a running dictionary <code>self._totals = {}</code> updated inside <code>record(trade)</code> so <code>total_value(symbol)</code> is O(1) and <code>symbols()</code> returns <code>sorted(self._totals)</code>."
      ],
      solution: {
        code: "from dataclasses import dataclass\n\n\n@dataclass\nclass Trade:\n    symbol: str\n    qty: int\n    price: float\n\n\nclass Ledger:\n    def __init__(self):\n        self._totals = {}\n\n    def record(self, trade):\n        if trade.qty <= 0 or trade.price <= 0:\n            raise ValueError(\"qty and price must be positive\")\n        self._totals[trade.symbol] = self._totals.get(trade.symbol, 0.0) + trade.qty * trade.price\n\n    def total_value(self, symbol):\n        return round(self._totals.get(symbol, 0.0), 2)\n\n    def symbols(self):\n        return sorted(self._totals)",
        explain: [
          "Updating per-symbol totals on insertion makes every lookup O(1) while rejecting bad trades before modifying state."
        ]
      }
    },
    variant: {
      title: "Range Count in Sorted Data",
      prompt: "Write <code>count_in_range(sorted_nums, lo, hi)</code> returning how many elements fall in the closed interval <code>[lo, hi]</code> in O(log n) time.",
      specs: [
        "Raise <code>ValueError</code> if <code>lo &gt; hi</code>.",
        "Return the count of elements <code>x</code> in <code>sorted_nums</code> satisfying <code>lo &lt;= x &lt;= hi</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "count_in_range([1, 3, 3, 5, 8, 10], 3, 8)", output: "4" }
      ],
      tests: [
        { label: "Counts duplicates and boundaries", call: "count_in_range", args: [[1, 3, 3, 5, 8, 10], 3, 8], expectedReturn: 4 },
        { label: "Out of bounds returns 0", call: "count_in_range", args: [[1, 2, 3], 10, 20], expectedReturn: 0 },
        { label: "Invalid interval raises ValueError", call: "count_in_range", args: [[1, 2, 3], 5, 2], expectedException: "ValueError" }
      ],
      astConstraints: [],
      hints: [
        "Subtract <code>bisect.bisect_left(sorted_nums, lo)</code> from <code>bisect.bisect_right(sorted_nums, hi)</code>."
      ],
      solution: {
        code: "import bisect\n\n\ndef count_in_range(sorted_nums, lo, hi):\n    if lo > hi:\n        raise ValueError(\"lo must be <= hi\")\n    return bisect.bisect_right(sorted_nums, hi) - bisect.bisect_left(sorted_nums, lo)",
        explain: [
          "Two binary searches compute the exact count in O(log n) without iterating over the slice."
        ]
      }
    }
  }
];
