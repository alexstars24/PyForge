/* Stage 2 · Chapter 3: OOP, Debugging & Efficiency (s2-3.1 to s2-3.5) */

export const S2_CH3_LESSONS = [
  {
    id: "s2-3.1",
    chapterId: "s2-ch3",
    number: "3.1",
    title: "Practical OOP: __repr__, __eq__ & @dataclass",
    pin: "<code>from dataclasses import dataclass</code> · <code>@dataclass</code> · <code>def __repr__(self):</code>",
    body: [
      {
        type: "p",
        html: "<strong>Why plain Stage 1 classes fall short in larger programs:</strong> Every Python class starts with two built-in defaults: <code>==</code> compares <strong>memory identity</strong> (whether two variables point to the same object, like <code>is</code>) rather than field values, and printing a list of instances displays unreadable addresses like <code>&lt;PlainStar object at 0x...&gt;</code>:"
      },
      {
        type: "code",
        code: "class PlainStar:\n    def __init__(self, name, dist):\n        self.name = name\n        self.dist = dist\n\na = PlainStar(\"Vega\", 25.0)\nb = PlainStar(\"Vega\", 25.0)\nprint(\"a == b:\", a == b, \"| list display:\", [a])"
      },
      { type: "break" },
      {
        type: "p",
        html: "<strong>Customizing Python's protocols with dunder methods:</strong> Python delegates operators and built-ins to double-underscore methods. <code>__repr__(self)</code> defines the unambiguous display used in lists and debuggers (<code>{self.name!r}</code> wraps strings in quotes via <code>repr()</code>). <code>__eq__(self, other)</code> defines <code>a == b</code>, using built-in <code>isinstance(other, Star)</code> to verify <code>other</code> is a <code>Star</code>:"
      },
      {
        type: "code",
        code: "class Star:\n    def __init__(self, name, dist_ly):\n        self.name = name\n        self.dist_ly = dist_ly\n\n    def __repr__(self):\n        return f\"Star({self.name!r}, {self.dist_ly})\"\n\n    def __eq__(self, other):\n        return isinstance(other, Star) and (self.name, self.dist_ly) == (other.name, other.dist_ly)\n\nprint(Star(\"Vega\", 25.0) == Star(\"Vega\", 25.0))\nprint([Star(\"Vega\", 25.0)])"
      },
      { type: "break" },
      {
        type: "p",
        html: "<strong>How decorators (<code>@name</code>) work from first principles:</strong> Because functions and classes are ordinary objects, you can pass a class into a function and return the updated class. Writing <code>@wrap</code> directly above <code>class C:</code> or <code>def f():</code> is shorthand that makes Python run <strong><code>C = wrap(C)</code></strong> right after creating <code>C</code>:"
      },
      {
        type: "code",
        code: "def tag_class(cls):\n    cls.origin = \"PyForge\"   # attach an attribute onto the class object\n    return cls\n\n@tag_class                   # exact shorthand for: Probe = tag_class(Probe)\nclass Probe:\n    pass                     # pass = placeholder statement that does nothing\n\nprint(Probe.origin)"
      },
      { type: "break" },
      {
        type: "p",
        html: "<strong>Now <code>@dataclass</code> is completely transparent:</strong> <code>dataclass</code> is a built-in function that takes your class, reads its field type annotations (<code>Star.__annotations__</code>), and automatically attaches generated <code>__init__</code>, <code>__repr__</code>, and <code>__eq__</code> methods onto the class before returning it:"
      },
      {
        type: "code",
        code: "from dataclasses import dataclass\n\n@dataclass\nclass Star:\n    name: str\n    dist_ly: float\n\n    def is_nearby(self):\n        return self.dist_ly < 20.0\n\na = Star(\"Sirius\", 8.6)\nb = Star(\"Sirius\", 8.6)\nprint(a == b, \"|\", [a], \"|\", a.is_nearby())"
      },
      { type: "break" },
      {
        type: "p",
        html: "Check how <code>@dataclass</code> combines default field values and value-based equality:"
      },
      {
        type: "predict",
        question: "What does this print?",
        code: "from dataclasses import dataclass\n\n@dataclass\nclass Point:\n    x: float\n    y: float = 0.0\n\nprint(Point(3) == Point(3, 0.0))",
        options: ["True", "False", "Point(x=3, y=0.0)", "Error"],
        correctIndex: 0,
        explanation: "<code>Point(3)</code> fills in the default <code>y=0.0</code>, and the generated <code>__eq__</code> compares fields by value (<code>3 == 3</code> and <code>0.0 == 0.0</code>), returning <code>True</code>."
      }
    ],
    task: {
      title: "Particle Dataclass",
      prompt: "Define a <code>@dataclass</code> named <code>Particle</code> with fields <code>name: str</code>, <code>mass: float</code>, and <code>speed: float = 0.0</code>, plus <code>momentum()</code> and <code>kinetic_energy()</code> methods.",
      specs: [
        "Import <code>dataclass</code> from <code>dataclasses</code> and decorate <code>class Particle:</code>.",
        "Fields in order: <code>name: str</code>, <code>mass: float</code>, <code>speed: float = 0.0</code>.",
        "Add method <code>momentum(self)</code> returning <code>self.mass * self.speed</code>.",
        "Add method <code>kinetic_energy(self)</code> returning <code>0.5 * self.mass * self.speed ** 2</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "Particle('p', 2.0, 3.0).momentum()", output: "6.0" }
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
        { kind: "require_node", node: "ClassDef", message: "Define the Particle class." }
      ],
      hints: [
        "Place <code>@dataclass</code> on the line immediately above <code>class Particle:</code>.",
        "Declare fields with type annotations (<code>name: str</code>) so <code>@dataclass</code> includes them in <code>__init__</code>."
      ],
      solution: {
        code: "from dataclasses import dataclass\n\n\n@dataclass\nclass Particle:\n    name: str\n    mass: float\n    speed: float = 0.0\n\n    def momentum(self):\n        return self.mass * self.speed\n\n    def kinetic_energy(self):\n        return 0.5 * self.mass * self.speed ** 2",
        explain: [
          "<code>@dataclass</code> removes repetitive <code>self.x = x</code> boilerplate while giving readable <code>repr</code> and value-based <code>==</code>."
        ]
      }
    },
    variant: {
      title: "Custom __add__ on Vector2D",
      prompt: "Build a <code>@dataclass</code> <code>Vector2D(x: float, y: float)</code> that supports <code>+</code> via <code>__add__(self, other)</code> and scalar scaling via <code>scale(self, factor)</code>.",
      specs: [
        "Use <code>@dataclass</code> with fields <code>x: float</code> and <code>y: float</code>.",
        "Implement <code>__add__(self, other)</code> returning a new <code>Vector2D(self.x + other.x, self.y + other.y)</code>.",
        "Implement <code>scale(self, factor)</code> returning a new <code>Vector2D(self.x * factor, self.y * factor)</code>."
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
        "Python translates <code>a + b</code> into <code>a.__add__(b)</code>."
      ],
      solution: {
        code: "from dataclasses import dataclass\n\n\n@dataclass\nclass Vector2D:\n    x: float\n    y: float\n\n    def __add__(self, other):\n        return Vector2D(self.x + other.x, self.y + other.y)\n\n    def scale(self, factor):\n        return Vector2D(self.x * factor, self.y * factor)",
        explain: [
          "Implementing <code>__add__</code> lets your custom type work with Python's standard <code>+</code> syntax."
        ]
      }
    }
  },

  {
    id: "s2-3.2",
    chapterId: "s2-ch3",
    number: "3.2",
    title: "Inheritance & Composition",
    pin: "<code>class Child(Parent):</code> · <code>super().__init__(...)</code> · <code>isinstance(obj, Parent)</code>",
    body: [
      {
        type: "p",
        html: "<strong>How Python actually executes inheritance (attribute lookup chain):</strong> When you call <code>obj.summary()</code>, Python searches in a fixed chain—called the <strong>Method Resolution Order (MRO)</strong>: first the instance's own attributes, then its class, then its parent class, all the way up to <code>object</code>, stopping at the first match."
      },
      {
        type: "p",
        html: "Writing <code>class TempSensor(Sensor):</code> links <code>TempSensor</code> to <code>Sensor</code> in that lookup chain, so every method on <code>Sensor</code> works automatically without copy-pasting. Call <code>super().__init__(...)</code> to run the parent's initializer before adding child fields:"
      },
      {
        type: "code",
        code: "class Sensor:\n    def __init__(self, sid):\n        self.sid = sid\n        self.values = []\n\n    def record(self, val):\n        self.values.append(val)\n\n    def summary(self):\n        return f\"{self.sid}: {len(self.values)} readings\"\n\nclass TempSensor(Sensor):\n    def __init__(self, sid, unit=\"C\"):\n        super().__init__(sid)\n        self.unit = unit\n\n    def latest(self):\n        return f\"{self.values[-1]} {self.unit}\"\n\nt = TempSensor(\"T1\")\nt.record(22.5)\nprint(t.summary(), \"|\", t.latest(), \"| MRO:\", [c.__name__ for c in TempSensor.__mro__])"
      },
      { type: "break" },
      {
        type: "p",
        html: "<strong>Method overriding &amp; <code>super()</code>:</strong> Because Python checks the child class <em>before</em> the parent in the MRO, defining a method with the same name on the child replaces (<strong>overrides</strong>) the parent's version. Inside the child, <code>super().label()</code> explicitly skips the child and invokes the parent's version so you can extend it cleanly:"
      },
      {
        type: "code",
        code: "class Sensor:\n    def __init__(self, sid): self.sid = sid\n    def label(self): return f\"Sensor {self.sid}\"\n\nclass CalibratedSensor(Sensor):\n    def __init__(self, sid, offset):\n        super().__init__(sid)\n        self.offset = offset\n    def label(self):\n        # :+ always prints a leading + or - sign\n        return f\"{super().label()} (offset {self.offset:+})\"\n\nprint(CalibratedSensor(\"P2\", -0.3).label())"
      },
      { type: "break" },
      {
        type: "p",
        html: "<strong>The design rule — inheritance vs. composition:</strong> Inheritance couples child and parent tightly: changing the parent can break every subclass. Use inheritance only for genuine <strong>is-a</strong> specialization (<code>TempSensor</code> is a <code>Sensor</code>, so any function expecting a <code>Sensor</code> works on a <code>TempSensor</code>)."
      },
      {
        type: "p",
        html: "When one object <strong>has</strong> other objects—like a <code>Station</code> containing several <code>Sensor</code>s—store them in an attribute instead (<strong>composition</strong>). Composition keeps parts independent and easy to swap:"
      },
      {
        type: "code",
        code: "class Station:\n    def __init__(self, name):\n        self.name = name\n        self.sensors = []   # composition: Station HAS sensors\n\n    def add(self, sensor):\n        self.sensors.append(sensor)\n\n    def count(self):\n        return len(self.sensors)\n\nst = Station(\"Roof\")\nst.add(\"T1\")\nst.add(\"CO2\")\nprint(st.name, \"has\", st.count(), \"sensors\")"
      },
      { type: "break" },
      {
        type: "p",
        html: "Apply the MRO lookup rule: when <code>Sub().show()</code> runs <code>Base.show</code>, what class does <code>self</code> belong to?"
      },
      {
        type: "predict",
        question: "What does this print?",
        code: "class Base:\n    def tag(self):\n        return \"base\"\n    def show(self):\n        return \"[\" + self.tag() + \"]\"\n\nclass Sub(Base):\n    def tag(self):\n        return \"sub\"\n\nprint(Sub().show())",
        options: ["[sub]", "[base]", "sub", "Error"],
        correctIndex: 0,
        explanation: "<code>Sub</code> inherits <code>show()</code> from <code>Base</code>, yet <code>self</code> is still a <code>Sub</code> instance. Python starts the MRO lookup for <code>self.tag()</code> on <code>Sub</code> first and finds <code>\"sub\"</code>."
      }
    ],
    task: {
      title: "Celestial Bodies & Orbiting Planets",
      prompt: "Build a base class <code>Body(name, mass_kg)</code> and a subclass <code>Planet(name, mass_kg, orbit_au)</code> that inherits from <code>Body</code> and adds Kepler's orbital period.",
      specs: [
        "<code>Body.__init__(self, name, mass_kg)</code> stores <code>self.name</code> and <code>self.mass_kg</code>.",
        "<code>Body.describe(self)</code> returns <code>f\"{self.name} ({self.mass_kg:.2e} kg)\"</code> (<code>:.2e</code> formats scientific notation with 2 decimals, like <code>5.97e+24</code>).",
        "<code>Planet(Body)</code> accepts <code>(name, mass_kg, orbit_au)</code>, calls <code>super().__init__(name, mass_kg)</code>, and stores <code>self.orbit_au</code>.",
        "<code>Planet.period_years(self)</code> returns <code>self.orbit_au ** 1.5</code>, and <code>Planet.describe(self)</code> overrides the parent to return <code>f\"{super().describe()} at {self.orbit_au} AU\"</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "Planet('Earth', 5.97e24, 1.0).describe()", output: "Earth (5.97e+24 kg) at 1.0 AU" }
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
        { kind: "require_call", name: "super", message: "Use super() to reuse the parent class." }
      ],
      hints: [
        "In <code>Planet.__init__</code>, call <code>super().__init__(name, mass_kg)</code> first.",
        "In <code>Planet.describe</code>, call <code>super().describe()</code> to reuse the parent's formatted string."
      ],
      solution: {
        code: "class Body:\n    def __init__(self, name, mass_kg):\n        self.name = name\n        self.mass_kg = mass_kg\n\n    def describe(self):\n        return f\"{self.name} ({self.mass_kg:.2e} kg)\"\n\n\nclass Planet(Body):\n    def __init__(self, name, mass_kg, orbit_au):\n        super().__init__(name, mass_kg)\n        self.orbit_au = orbit_au\n\n    def period_years(self):\n        return self.orbit_au ** 1.5\n\n    def describe(self):\n        return f\"{super().describe()} at {self.orbit_au} AU\"",
        explain: [
          "<code>Planet</code> reuses <code>Body</code>'s fields and formatting via <code>super()</code> without duplicating code."
        ]
      }
    },
    variant: {
      title: "Composition: Sensor Station",
      prompt: "Create a <code>Station(name)</code> class that holds a list of <code>Sensor(sid, value)</code> objects (composition), with methods <code>add(sensor)</code> and <code>average()</code>.",
      specs: [
        "<code>Sensor(sid, value)</code> stores <code>self.sid</code> and <code>self.value</code>.",
        "<code>Station(name)</code> starts with an empty <code>self.sensors = []</code> list.",
        "<code>add(self, sensor)</code> appends a <code>Sensor</code>, and <code>average(self)</code> returns the mean of all sensor values (or <code>0.0</code> if empty)."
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
        "Keep <code>self.sensors = []</code> in <code>Station.__init__</code> and compute <code>sum(s.value for s in self.sensors) / len(self.sensors)</code> when non-empty."
      ],
      solution: {
        code: "class Sensor:\n    def __init__(self, sid, value):\n        self.sid = sid\n        self.value = value\n\n\nclass Station:\n    def __init__(self, name):\n        self.name = name\n        self.sensors = []\n\n    def add(self, sensor):\n        self.sensors.append(sensor)\n\n    def average(self):\n        if not self.sensors:\n            return 0.0\n        return sum(s.value for s in self.sensors) / len(self.sensors)",
        explain: [
          "A station holds sensors rather than being a sensor, so composition keeps both classes focused and easy to test."
        ]
      }
    }
  },

  {
    id: "s2-3.3",
    chapterId: "s2-ch3",
    number: "3.3",
    title: "Defensive Code: raise, assert & Tests",
    pin: "<code>raise ValueError(\"message\")</code> · <code>assert condition, \"message\"</code>",
    body: [
      {
        type: "p",
        html: "<strong>Why raise your own errors?</strong> A silent wrong answer is far more dangerous than an immediate crash. If a physics function receives a negative mass or zero radius and quietly computes nonsense, the error spreads through downstream calculations until nobody knows where it began."
      },
      {
        type: "p",
        html: "Use <code>raise ValueError(\"...\")</code> at the start of a function to reject invalid values immediately. Callers can capture that error object with <code>except ValueError as e:</code> to read your message:"
      },
      {
        type: "code",
        code: "def kelvin(celsius):\n    if celsius < -273.15:\n        raise ValueError(\"Temperature below absolute zero\")\n    return celsius + 273.15\n\nprint(kelvin(20))\ntry:\n    kelvin(-300)\nexcept ValueError as e:\n    print(\"Caught:\", e)"
      },
      { type: "break" },
      {
        type: "p",
        html: "<strong>Choosing the right built-in exception</strong> helps callers handle failures accurately:"
      },
      {
        type: "table",
        headers: ["Exception", "When to raise it"],
        rows: [
          ["ValueError", "Right type, invalid value (e.g. negative mass, empty list)"],
          ["TypeError", "Wrong type passed (e.g. string where number expected)"],
          ["KeyError / IndexError", "Missing lookup key or out-of-bounds position"]
        ]
      },
      { type: "break" },
      {
        type: "p",
        html: "<strong>Why write automated test functions?</strong> Manual print checks miss old features breaking after later edits. An <code>assert condition</code> stays silent when true and raises <code>AssertionError</code> when false. Good tests check typical inputs, edge cases (0, empty, boundaries), and invalid inputs; tools like <code>pytest</code> discover and run every <code>test_*()</code> function automatically:"
      },
      {
        type: "code",
        code: "def clamp(x, lo, hi):\n    if lo > hi:\n        raise ValueError(\"lo must be <= hi\")\n    return max(lo, min(x, hi))\n\ndef test_clamp():\n    assert clamp(5, 0, 10) == 5      # typical\n    assert clamp(0, 0, 10) == 0      # boundary\n    assert clamp(-3, 0, 10) == 0     # below range\n    assert clamp(15, 0, 10) == 10    # above range\n\ntest_clamp()\nprint(\"All 4 assertions passed\")"
      },
      { type: "break" },
      {
        type: "p",
        html: "Check which exception fires when explicit input validation runs before arithmetic:"
      },
      {
        type: "predict",
        question: "What does this print?",
        code: "def inv(x):\n    if x == 0:\n        raise ValueError(\"zero\")\n    return 1 / x\n\ntry:\n    inv(0)\nexcept ZeroDivisionError:\n    print(\"ZDE\")\nexcept ValueError:\n    print(\"VE\")",
        options: ["VE", "ZDE", "None", "Error"],
        correctIndex: 0,
        explanation: "The guard <code>if x == 0: raise ValueError(...)</code> executes before <code>1 / x</code> is reached, so <code>except ValueError</code> catches it."
      }
    ],
    task: {
      title: "Safe Gravitational Force",
      prompt: "Write <code>gravity_force(m1, m2, r)</code> that computes Newton's gravitational force <code>G * m1 * m2 / r ** 2</code> (using <code>G = 6.674e-11</code>) and validates all inputs strictly with <code>ValueError</code>.",
      specs: [
        "Use <code>G = 6.674e-11</code>.",
        "Raise <code>ValueError</code> if <code>m1 &lt;= 0</code>, <code>m2 &lt;= 0</code>, or <code>r &lt;= 0</code>.",
        "Otherwise return <code>G * m1 * m2 / (r ** 2)</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "gravity_force(5.972e24, 1.0, 6.371e6)", output: "~9.819 (N)" }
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
        "Check <code>if m1 &lt;= 0 or m2 &lt;= 0 or r &lt;= 0: raise ValueError(\"...\")</code> at the top of the function."
      ],
      solution: {
        code: "G = 6.674e-11\n\n\ndef gravity_force(m1, m2, r):\n    if m1 <= 0 or m2 <= 0 or r <= 0:\n        raise ValueError(\"Masses and distance must be positive\")\n    return G * m1 * m2 / (r ** 2)",
        explain: [
          "Validating all three arguments up front guarantees callers never get a negative force or an unhandled <code>ZeroDivisionError</code>."
        ]
      }
    },
    variant: {
      title: "Weighted Mean Validator",
      prompt: "Write <code>weighted_mean(values, weights)</code> that raises <code>ValueError</code> if the lists are empty, differ in length, contain any negative weight, or have total weight equal to 0.",
      specs: [
        "Raise <code>ValueError</code> on empty inputs, unequal lengths, negative weights, or zero total weight.",
        "Return <code>sum(v * w for v, w in zip(values, weights)) / sum(weights)</code>."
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
        "Test each guard condition in order before dividing by <code>total_weight</code>."
      ],
      solution: {
        code: "def weighted_mean(values, weights):\n    if not values or len(values) != len(weights):\n        raise ValueError(\"values and weights must be non-empty and equal length\")\n    if any(w < 0 for w in weights):\n        raise ValueError(\"weights cannot be negative\")\n    total_w = sum(weights)\n    if total_w == 0:\n        raise ValueError(\"total weight must be positive\")\n    return sum(v * w for v, w in zip(values, weights)) / total_w",
        explain: [
          "Explicit guards turn subtle data bugs into clear, testable exceptions."
        ]
      }
    }
  },

  {
    id: "s2-3.4",
    chapterId: "s2-ch3",
    number: "3.4",
    title: "Efficiency & Binary Search",
    pin: "<code>x in set_items</code> → O(1) · <code>lo, hi = 0, len(a) - 1</code> · <code>mid = (lo + hi) // 2</code>",
    body: [
      {
        type: "p",
        html: "<strong>What Big-O notation actually measures:</strong> Execution time in milliseconds depends on your laptop's CPU. <strong>Big-O notation</strong> ignores hardware constants and measures how the <em>number of operations scales</em> as input size <em>n</em> grows large. Double <em>n</em>: an O(n) algorithm takes 2x as long, an O(n²) algorithm takes 4x as long, and an O(log n) algorithm takes just 1 extra step:"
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
        html: "<strong>Why <code>set</code> / <code>dict</code> lookup is O(1) while <code>list</code> lookup is O(n):</strong> A <code>list</code> stores elements in order with no index of values, so <code>x in my_list</code> must compare against index 0, 1, 2, … until it finds <code>x</code>. A <code>set</code> or <code>dict</code> passes <code>x</code> through a <strong>hash function</strong> to compute its memory bucket directly—jumping straight to the answer in ~1 step regardless of size:"
      },
      {
        type: "code",
        code: "import time\n\nitems = list(range(30000))\nitem_set = set(items)\ntarget = 29999\n\nt0 = time.perf_counter()    # high-resolution timer in seconds\nfor _ in range(200): _ = target in items\nt_list = time.perf_counter() - t0\n\nt0 = time.perf_counter()\nfor _ in range(200): _ = target in item_set\nt_set = time.perf_counter() - t0\n\nprint(f\"list: {t_list*1000:.2f} ms | set: {t_set*1000:.3f} ms\")"
      },
      { type: "break" },
      {
        type: "p",
        html: "<strong>How binary search achieves O(log n) on sorted data:</strong> Hash tables cannot answer order or range questions like \"find the first timestamp &gt;= 200\". On a <em>sorted</em> list, keep two boundary indices <code>lo</code> and <code>hi</code> bracketing every possible location of <code>target</code>. Inspect the midpoint <code>mid = (lo + hi) // 2</code>: because the list is sorted, one comparison rules out half the entire remaining interval immediately."
      },
      {
        type: "p",
        html: "Repeating until the interval empties takes at most <strong>log₂(n)</strong> checks (how many times you can divide <em>n</em> by 2 before reaching 1)—so 20 comparisons cover over a million sorted items. Python's built-in <code>bisect</code> module provides ready-made fast binary search."
      },
      {
        type: "code",
        code: "def binary_search(nums, target):\n    lo, hi = 0, len(nums) - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if nums[mid] == target:\n            return mid\n        elif nums[mid] < target:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return -1\n\nprint(binary_search([2, 5, 9, 14, 21, 30], 14))\nprint(binary_search([2, 5, 9, 14, 21, 30], 10))"
      },
      { type: "break" },
      {
        type: "p",
        html: "Verify how fast halving shrinks a 1,024-item range:"
      },
      {
        type: "predict",
        question: "How many halving steps does it take for n = 1024 to reach 0?",
        code: "n = 1024\nsteps = 0\nwhile n > 0:\n    n //= 2\n    steps += 1\nprint(steps)",
        options: ["11", "512", "1024", "100"],
        correctIndex: 0,
        explanation: "Because 2<sup>10</sup> = 1024, repeated halving reaches 0 in just 11 steps—compared to scanning up to 1,024 items linearly."
      }
    ],
    task: {
      title: "First Index >= Target (Lower Bound)",
      prompt: "Write <code>lower_bound(sorted_nums, target)</code> using binary search to return the smallest index <code>i</code> such that <code>sorted_nums[i] &gt;= target</code>, or <code>len(sorted_nums)</code> if every item is smaller than <code>target</code>.",
      specs: [
        "Define <code>lower_bound(sorted_nums, target)</code> using a binary search loop (<code>while lo &lt; hi:</code>).",
        "Handle duplicates properly: return the <em>first</em> index where the value is at least <code>target</code>.",
        "Return <code>len(sorted_nums)</code> if <code>target</code> is larger than all elements (or if the list is empty)."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "lower_bound([10, 20, 20, 35, 50], 20)", output: "1" }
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
          label: "Target smaller than all or larger than all",
          testCode: "_result = (lower_bound([10, 20], 5), lower_bound([10, 20], 99), lower_bound([], 5))",
          expectedReturnPy: "(0, 2, 0)"
        }
      ],
      astConstraints: [
        { kind: "require_node", node: "While", message: "Implement the binary search with a while loop." }
      ],
      hints: [
        "Set <code>lo, hi = 0, len(sorted_nums)</code> and loop <code>while lo &lt; hi:</code>.",
        "If <code>sorted_nums[mid] &lt; target</code>, move <code>lo = mid + 1</code>; otherwise keep <code>mid</code> in range with <code>hi = mid</code>."
      ],
      solution: {
        code: "def lower_bound(sorted_nums, target):\n    lo, hi = 0, len(sorted_nums)\n    while lo < hi:\n        mid = (lo + hi) // 2\n        if sorted_nums[mid] < target:\n            lo = mid + 1\n        else:\n            hi = mid\n    return lo",
        explain: [
          "Keeping <code>hi = mid</code> when <code>sorted_nums[mid] &gt;= target</code> narrows down to the very first valid index, matching <code>bisect.bisect_left</code>."
        ]
      }
    },
    variant: {
      title: "Fast Common Catalog IDs",
      prompt: "Write <code>common_ids(list_a, list_b)</code> that returns a sorted list of unique IDs appearing in both lists, using a <code>set</code> so it stays fast on large inputs.",
      specs: [
        "Define <code>common_ids(list_a, list_b)</code>.",
        "Use sets (not nested loops) to find the overlap.",
        "Return the overlapping IDs as a sorted list."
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
      astConstraints: [
        { kind: "require_call", name: "set", message: "Convert to set for fast O(n) intersection." }
      ],
      hints: [
        "<code>sorted(set(list_a) &amp; set(list_b))</code> computes the intersection in O(n) time."
      ],
      solution: {
        code: "def common_ids(list_a, list_b):\n    return sorted(set(list_a) & set(list_b))",
        explain: [
          "Set intersection runs in linear time instead of scanning <code>list_b</code> for every element of <code>list_a</code>."
        ]
      }
    }
  },

  {
    id: "s2-3.5",
    chapterId: "s2-ch3",
    number: "3.5",
    title: "Observation Log Engine",
    isMiniProgram: true,
    pin: "<code>@dataclass</code> · <code>raise ValueError</code> · <code>dict</code> index · <code>bisect.bisect_left</code> / <code>bisect_right</code>",
    body: [
      {
        type: "p",
        html: "<strong>Putting Chapter 3 together:</strong> A clean scientific data engine combines three ideas: structured records (<code>@dataclass</code>), strict input validation (<code>raise ValueError</code>), and two fast indexes—a dictionary mapping target names to records (O(1)) and a sorted timestamp list for time-window slicing (O(log n))."
      },
      {
        type: "code",
        code: "import bisect\n\ntimes = [10, 20, 30, 45, 60]\nleft = bisect.bisect_left(times, 20)    # first index >= 20\nright = bisect.bisect_right(times, 45)  # first index > 45\nprint(times[left:right])"
      }
    ],
    task: {
      title: "Observation Log Engine",
      prompt: "Build an <code>Observation</code> dataclass and an <code>ObsLog</code> class that validates entries, indexes observations by target name for O(1) lookup, and queries time windows using binary search.",
      specs: [
        "Define <code>@dataclass class Observation</code> with fields <code>time_s: int</code>, <code>target: str</code>, <code>flux: float</code>.",
        "Define <code>class ObsLog</code> with <code>add(obs)</code>: raise <code>ValueError</code> if <code>obs.flux &lt; 0</code> or if <code>obs.time_s</code> is strictly less than the previous added observation's <code>time_s</code> (timestamps must stay non-decreasing).",
        "<code>by_target(target)</code> returns a list of observations for <code>target</code> (empty list if none) using an internal dictionary index.",
        "<code>in_window(t_start, t_end)</code> returns all observations with <code>t_start &lt;= obs.time_s &lt;= t_end</code> using binary search (or <code>bisect</code>)."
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
        "Keep three attributes in <code>ObsLog.__init__</code>: <code>self.records = []</code>, <code>self.times = []</code>, and <code>self.index = {}</code>.",
        "In <code>by_target</code>, return <code>list(self.index.get(target, []))</code>.",
        "In <code>in_window</code>, use <code>bisect.bisect_left(self.times, t_start)</code> and <code>bisect.bisect_right(self.times, t_end)</code> to slice <code>self.records[left:right]</code>."
      ],
      solution: {
        code: "import bisect\nfrom dataclasses import dataclass\n\n\n@dataclass\nclass Observation:\n    time_s: int\n    target: str\n    flux: float\n\n\nclass ObsLog:\n    def __init__(self):\n        self.records = []\n        self.times = []\n        self.index = {}\n\n    def add(self, obs):\n        if obs.flux < 0:\n            raise ValueError(\"Flux cannot be negative\")\n        if self.times and obs.time_s < self.times[-1]:\n            raise ValueError(\"Timestamps must be non-decreasing\")\n        self.records.append(obs)\n        self.times.append(obs.time_s)\n        if obs.target not in self.index:\n            self.index[obs.target] = []\n        self.index[obs.target].append(obs)\n\n    def by_target(self, target):\n        return list(self.index.get(target, []))\n\n    def in_window(self, t_start, t_end):\n        left = bisect.bisect_left(self.times, t_start)\n        right = bisect.bisect_right(self.times, t_end)\n        return self.records[left:right]",
        explain: [
          "Maintaining a parallel <code>self.times</code> list lets <code>bisect_left</code> and <code>bisect_right</code> slice any time window in O(log n) time."
        ]
      }
    },
    variant: null
  }
];
