/* Stage 2 · Chapter 1: Writing Python Concisely (s2-1.1 to s2-1.7) */

export const S2_CH1_LESSONS = [
  {
    id: "s2-1.1",
    chapterId: "s2-ch1",
    number: "1.1",
    title: "List Comprehensions",
    pin: "<code>[expr for x in items]</code> · <code>[expr for x in items if condition]</code>",
    body: [
      {
        type: "p",
        html: "<strong>Why another way to build lists?</strong> Data code turns one list into another all the time: convert every temperature, square every measurement, or keep only bright stars. With Stage 1 tools, that takes an empty list, a loop, and <code>.append()</code>:"
      },
      {
        type: "code",
        code: "celsius = [-10, 0, 25]\nkelvin = []\nfor c in celsius:\n    kelvin.append(c + 273)   # 273.15, rounded to keep the output short\nprint(kelvin)"
      },
      { type: "break" },
      {
        type: "p",
        html: "A <strong>list comprehension</strong> writes the same loop in one line: <code>[c + 273 for c in celsius]</code>. Read it from left to right: the value <code>c + 273</code>, for each <code>c</code> in <code>celsius</code>."
      },
      {
        type: "p",
        html: "Python runs the loop for you and collects every result into a new list. The original list is left unchanged:"
      },
      {
        type: "code",
        code: "celsius = [-10, 0, 25]\nkelvin = [c + 273 for c in celsius]\nsquares = [n ** 2 for n in range(1, 6)]\nprint(kelvin)\nprint(squares)\nprint(celsius)"
      },
      { type: "break" },
      {
        type: "p",
        html: "To keep only some items, add <code>if</code> at the end: <code>[x for x in values if x &gt; 0]</code>. For each item, Python tests the condition first. Only items that pass go through the expression and into the new list. Keep comprehensions short: if a loop needs multiple steps or nested branches, a regular <code>for</code> loop is easier to read."
      },
      {
        type: "predict",
        question: "What does this print?",
        code: "print([n * n for n in range(5) if n % 2 == 0])",
        options: [
          "[0, 4, 16]",
          "[0, 1, 4, 9, 16]",
          "[4, 16]",
          "[1, 9]"
        ],
        correctIndex: 0,
        explanation: "<code>range(5)</code> gives 0 to 4. The condition keeps the even numbers 0, 2, and 4, and the expression squares them: 0, 4, 16."
      }
    ],
    task: {
      title: "Temperature Lists",
      prompt: "Use list comprehensions to convert a list of Celsius readings and pick out the warm ones.",
      specs: [
        "Start with <code>temps_c = [-5.0, 12.5, 30.0, 18.0, -12.5]</code>.",
        "Build <code>temps_f</code>, the same readings in Fahrenheit (<code>c * 9 / 5 + 32</code>), with a list comprehension.",
        "Build <code>warm</code>, the Celsius readings above 15, with a list comprehension.",
        "Print <code>temps_f</code> on line 1 and <code>warm</code> on line 2."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: null, output: "[23.0, 54.5, 86.0, 64.4, 9.5]\n[30.0, 18.0]" }
      ],
      tests: [
        {
          label: "Converted and filtered lists",
          expected: "[23.0, 54.5, 86.0, 64.4, 9.5]\n[30.0, 18.0]",
          expectedVars: {
            temps_f: [23.0, 54.5, 86.0, 64.4, 9.5],
            warm: [30.0, 18.0]
          }
        }
      ],
      astConstraints: [
        { kind: "require_node", node: "ListComp", message: "Build the lists with list comprehensions." }
      ],
      hints: [
        "The conversion has the shape <code>[expression for c in temps_c]</code>.",
        "The filter keeps <code>c</code> itself: <code>[c for c in temps_c if c &gt; 15]</code>."
      ],
      solution: {
        code: "temps_c = [-5.0, 12.5, 30.0, 18.0, -12.5]\ntemps_f = [c * 9 / 5 + 32 for c in temps_c]\nwarm = [c for c in temps_c if c > 15]\nprint(temps_f)\nprint(warm)",
        explain: [
          "Each comprehension builds a new list and leaves <code>temps_c</code> unchanged."
        ]
      }
    },
    variant: {
      title: "Long Names in Capitals",
      prompt: "Use one list comprehension that both filters and transforms.",
      specs: [
        "Start with <code>names = [\"Mars\", \"venus\", \"io\", \"EARTH\", \"Sun\"]</code>.",
        "Build <code>long_names</code>: the names with at least 4 letters, written in upper case.",
        "Print <code>long_names</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: null, output: "['MARS', 'VENUS', 'EARTH']" }
      ],
      tests: [
        {
          label: "Filtered and upper-cased",
          expected: "['MARS', 'VENUS', 'EARTH']",
          expectedVars: { long_names: ["MARS", "VENUS", "EARTH"] }
        }
      ],
      astConstraints: [
        { kind: "require_node", node: "ListComp", message: "Use a list comprehension." }
      ],
      hints: [
        "The expression is <code>name.upper()</code>, and the condition is <code>len(name) &gt;= 4</code>."
      ],
      solution: {
        code: "names = [\"Mars\", \"venus\", \"io\", \"EARTH\", \"Sun\"]\nlong_names = [name.upper() for name in names if len(name) >= 4]\nprint(long_names)",
        explain: [
          "The condition is tested on the original name; only names that pass are upper-cased."
        ]
      }
    }
  },

  {
    id: "s2-1.2",
    chapterId: "s2-ch1",
    number: "1.2",
    title: "enumerate & zip",
    pin: "<code>for i, x in enumerate(items, start=1):</code> · <code>for a, b in zip(list_a, list_b):</code>",
    body: [
      {
        type: "p",
        html: "<strong>Why <code>enumerate</code>?</strong> Sometimes you need each item and its position, for example to print a numbered list. <code>enumerate(items)</code> gives the loop one pair at a time: <code>(0, first_item)</code>, then <code>(1, second_item)</code>, and so on."
      },
      {
        type: "p",
        html: "Unpack each pair into two names, just like tuple unpacking in Stage 1. Passing <code>start=1</code> starts the counter at 1:"
      },
      {
        type: "code",
        code: "planets = [\"Mercury\", \"Venus\", \"Earth\"]\nfor i, name in enumerate(planets, start=1):\n    print(i, name)"
      },
      { type: "break" },
      {
        type: "p",
        html: "<strong>Why <code>zip</code>?</strong> Data often arrives as parallel lists whose matching positions belong together, such as planet names in one list and distances in another. <code>zip(a, b)</code> pairs the first item of <code>a</code> with the first item of <code>b</code>, then the second with the second."
      },
      {
        type: "code",
        code: "names = [\"Mercury\", \"Venus\", \"Earth\"]\ndistances = [0.39, 0.72, 1.00]\nfor name, d in zip(names, distances):\n    print(name, d, \"AU\")"
      },
      { type: "break" },
      {
        type: "p",
        html: "When the lists have different lengths, <code>zip</code> stops as soon as the shorter one runs out. <code>list(...)</code> collects the pairs into a list so you can inspect them together:"
      },
      {
        type: "predict",
        question: "What does this print?",
        code: "print(list(zip([\"a\", \"b\", \"c\"], [1, 2])))",
        options: [
          "[('a', 1), ('b', 2)]",
          "[('a', 1), ('b', 2), ('c', None)]",
          "[('a', 'b', 'c'), (1, 2)]",
          "Error"
        ],
        correctIndex: 0,
        explanation: "The second list has only two items, so <code>zip</code> produces two pairs. <code>\"c\"</code> has no partner and is skipped without an error."
      }
    ],
    task: {
      title: "Kepler's Third Law",
      prompt: "For planets orbiting the Sun, Kepler's third law gives the orbital period <code>T = a ** 1.5</code>, with <code>T</code> in years and the semi-major axis <code>a</code> in AU. Pair each planet with its orbit and print its period.",
      specs: [
        "Start with <code>planets = [\"Mercury\", \"Venus\", \"Earth\", \"Mars\"]</code> and <code>a_au = [0.39, 0.72, 1.00, 1.52]</code>.",
        "Loop over both lists together with <code>zip</code>.",
        "For each planet print <code>&lt;name&gt;: &lt;T&gt; yr</code>, with <code>T</code> to 2 decimal places."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: null, output: "Mercury: 0.24 yr\nVenus: 0.61 yr\nEarth: 1.00 yr\nMars: 1.87 yr" }
      ],
      tests: [
        {
          label: "Four planets",
          expected: "Mercury: 0.24 yr\nVenus: 0.61 yr\nEarth: 1.00 yr\nMars: 1.87 yr"
        }
      ],
      astConstraints: [
        { kind: "require_call", name: "zip", message: "Use zip() to loop over both lists together." }
      ],
      hints: [
        "Unpack each pair in the loop header: <code>for name, a in zip(planets, a_au):</code>.",
        "<code>f\"{a ** 1.5:.2f}\"</code> computes and formats the period."
      ],
      solution: {
        code: "planets = [\"Mercury\", \"Venus\", \"Earth\", \"Mars\"]\na_au = [0.39, 0.72, 1.00, 1.52]\nfor name, a in zip(planets, a_au):\n    period = a ** 1.5\n    print(f\"{name}: {period:.2f} yr\")",
        explain: [
          "<code>a ** 1.5</code> is a<sup>3/2</sup>, which solves Kepler's T<sup>2</sup> = a<sup>3</sup> for T."
        ]
      }
    },
    variant: {
      title: "Numbered Results",
      prompt: "Print a numbered list of race finishers.",
      specs: [
        "Start with <code>finishers = [\"Lin\", \"Ada\", \"Kai\", \"Noor\"]</code>.",
        "Use <code>enumerate</code> so the numbering starts at 1, and print each line as <code>&lt;place&gt;. &lt;name&gt;</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: null, output: "1. Lin\n2. Ada\n3. Kai\n4. Noor" }
      ],
      tests: [
        { label: "Numbered from 1", expected: "1. Lin\n2. Ada\n3. Kai\n4. Noor" }
      ],
      astConstraints: [
        { kind: "require_call", name: "enumerate", message: "Use enumerate() for the numbering." }
      ],
      hints: [
        "<code>for place, name in enumerate(finishers, start=1):</code>"
      ],
      solution: {
        code: "finishers = [\"Lin\", \"Ada\", \"Kai\", \"Noor\"]\nfor place, name in enumerate(finishers, start=1):\n    print(f\"{place}. {name}\")",
        explain: [
          "Without <code>start=1</code>, the numbering would begin at 0."
        ]
      }
    }
  },

  {
    id: "s2-1.3",
    chapterId: "s2-ch1",
    number: "1.3",
    title: "Sorting with key & lambda",
    pin: "<code>sorted(items, key=lambda x: x[1])</code> · <code>key=lambda x: (-x[1], x[0])</code> · <code>max(items, key=...)</code>",
    body: [
      {
        type: "p",
        html: "<code>sorted()</code> puts numbers and strings in their natural order. A list of <code>(name, distance)</code> tuples, though, gets sorted by name, because Python compares tuples starting from their first element."
      },
      {
        type: "p",
        html: "To sort by distance instead, give <code>sorted()</code> a <code>key</code>: a function that receives one item and returns the value to compare. Write <code>key=distance</code> without parentheses so <code>sorted()</code> calls it once per item."
      },
      {
        type: "code",
        code: "stars = [(\"Vega\", 25.0), (\"Sirius\", 8.6), (\"Altair\", 16.7)]\n\ndef distance(star):\n    return star[1]\n\nprint(sorted(stars))\nprint(sorted(stars, key=distance))"
      },
      { type: "break" },
      {
        type: "p",
        html: "Writing a full <code>def</code> for a one-line key is bulky, so Python provides <code>lambda</code>. <code>lambda star: star[1]</code> builds the same unnamed function inline; the expression after the colon is returned automatically. <code>reverse=True</code> sorts largest first, and <code>max()</code>/<code>min()</code> accept a <code>key</code> too:"
      },
      {
        type: "code",
        code: "stars = [(\"Vega\", 25.0), (\"Sirius\", 8.6), (\"Altair\", 16.7)]\nprint(sorted(stars, key=lambda star: star[1], reverse=True))\nprint(max(stars, key=lambda star: star[1]))"
      },
      { type: "break" },
      {
        type: "p",
        html: "<strong>Breaking ties with a tuple key:</strong> What if you want highest score first, and alphabetical order on ties? Return a <em>tuple</em> from your key, negating numeric fields that should go descending: <code>key=lambda row: (-row[1], row[0])</code>. Python compares the first element first, and uses the second only when tied:"
      },
      {
        type: "code",
        code: "scores = [(\"Kai\", 90), (\"Ada\", 90), (\"Lin\", 95)]\nprint(sorted(scores, key=lambda row: (-row[1], row[0])))"
      },
      { type: "break" },
      {
        type: "p",
        html: "<code>key</code> can also be a built-in function like <code>len</code>:"
      },
      {
        type: "predict",
        question: "What does this print?",
        code: "words = [\"kiwi\", \"fig\", \"banana\"]\nprint(sorted(words, key=len))",
        options: [
          "['fig', 'kiwi', 'banana']",
          "['banana', 'fig', 'kiwi']",
          "['banana', 'kiwi', 'fig']",
          "Error"
        ],
        correctIndex: 0,
        explanation: "The lengths are 4, 3, and 6, so the order is fig, kiwi, banana. Without <code>key</code>, alphabetical order gives the second option."
      }
    ],
    task: {
      title: "Nearest Stars",
      prompt: "Print the three stars closest to the Sun from a small list.",
      specs: [
        "Start with <code>stars = [(\"Sirius\", 8.6), (\"Alpha Centauri\", 4.37), (\"Barnard's Star\", 5.96), (\"Proxima Centauri\", 4.24), (\"Wolf 359\", 7.86)]</code>, where each number is distance in light-years.",
        "Sort by distance with <code>sorted(..., key=lambda ...)</code> and keep the first three.",
        "Print each as <code>&lt;name&gt;: &lt;distance&gt; ly</code>, nearest first."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: null, output: "Proxima Centauri: 4.24 ly\nAlpha Centauri: 4.37 ly\nBarnard's Star: 5.96 ly" }
      ],
      tests: [
        {
          label: "Three nearest, in order",
          expected: "Proxima Centauri: 4.24 ly\nAlpha Centauri: 4.37 ly\nBarnard's Star: 5.96 ly"
        }
      ],
      astConstraints: [
        { kind: "require_call", name: "sorted", message: "Use sorted() with a key." }
      ],
      hints: [
        "The key returns the distance: <code>key=lambda star: star[1]</code>.",
        "Slice with <code>[:3]</code> to keep the first three items."
      ],
      solution: {
        code: "stars = [(\"Sirius\", 8.6), (\"Alpha Centauri\", 4.37), (\"Barnard's Star\", 5.96), (\"Proxima Centauri\", 4.24), (\"Wolf 359\", 7.86)]\nnearest = sorted(stars, key=lambda star: star[1])[:3]\nfor name, distance in nearest:\n    print(f\"{name}: {distance} ly\")",
        explain: [
          "<code>sorted()</code> returns a new list; <code>stars</code> keeps its original order."
        ]
      }
    },
    variant: {
      title: "Longest Words",
      prompt: "Use <code>key=len</code> with <code>max()</code> and <code>sorted()</code>.",
      specs: [
        "Start with <code>words = [\"comet\", \"sun\", \"asteroid\", \"moon\"]</code>.",
        "Line 1: print the longest word, found with <code>max()</code>.",
        "Line 2: print the list sorted from longest to shortest."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: null, output: "asteroid\n['asteroid', 'comet', 'moon', 'sun']" }
      ],
      tests: [
        { label: "Longest word and sorted list", expected: "asteroid\n['asteroid', 'comet', 'moon', 'sun']" }
      ],
      astConstraints: [
        { kind: "require_call", name: "max", message: "Find the longest word with max()." }
      ],
      hints: [
        "<code>max(words, key=len)</code> compares the words by length.",
        "Add <code>reverse=True</code> to <code>sorted()</code> for longest first."
      ],
      solution: {
        code: "words = [\"comet\", \"sun\", \"asteroid\", \"moon\"]\nprint(max(words, key=len))\nprint(sorted(words, key=len, reverse=True))",
        explain: [
          "<code>len</code> is passed without parentheses, just like a function you define yourself."
        ]
      }
    }
  },

  {
    id: "s2-1.4",
    chapterId: "s2-ch1",
    number: "1.4",
    title: "Dict & Set Comprehensions",
    pin: "<code>{k: v for k, v in pairs if cond}</code> · <code>{expr for x in items}</code> · <code>a if cond else b</code>",
    body: [
      {
        type: "p",
        html: "<strong>Why extend comprehensions beyond lists?</strong> Many tasks build a lookup table (a <code>dict</code>) or collect unique values (a <code>set</code>) from existing data. Curly braces work the same way as square brackets: include a colon <code>key: value</code> for a dictionary, or a single expression for a set."
      },
      {
        type: "code",
        code: "words = [\"mars\", \"moon\", \"mercury\", \"mars\"]\nlengths = {w: len(w) for w in words}\nfirst_letters = {w[0] for w in words}\nprint(lengths)\nprint(sorted(first_letters))"
      },
      { type: "break" },
      {
        type: "p",
        html: "Dict comprehensions work cleanly with <code>.items()</code> to filter or transform an existing dictionary. You can also pick between two values inline using a <strong>conditional expression</strong>: <code>\"pass\" if score &gt;= 60 else \"fail\"</code>."
      },
      {
        type: "p",
        html: "Notice the difference in placement: a filter <code>if</code> goes at the <em>end</em> of a comprehension (skipping items), while an <code>if ... else</code> goes in the <em>value expression</em> (transforming every item)."
      },
      {
        type: "code",
        code: "temps_c = {\"Lab A\": 21.5, \"Lab B\": 28.0, \"Lab C\": 19.0}\nhot = {k: v for k, v in temps_c.items() if v >= 22}\nstatus = {k: (\"warm\" if v >= 22 else \"cool\") for k, v in temps_c.items()}\nprint(hot)\nprint(status)"
      },
      { type: "break" },
      {
        type: "p",
        html: "Check how a set comprehension handles duplicate results:"
      },
      {
        type: "predict",
        question: "What does this print?",
        code: "nums = [-3, -2, 2, 3]\nsquares = {n * n for n in nums}\nprint(len(squares))",
        options: ["2", "4", "3", "Error"],
        correctIndex: 0,
        explanation: "<code>(-3)**2</code> and <code>3**2</code> are both <code>9</code>, and <code>(-2)**2</code> and <code>2**2</code> are both <code>4</code>. A set keeps unique values only: <code>{4, 9}</code>, so its length is 2."
      }
    ],
    task: {
      title: "Filter & Label Sensor Readings",
      prompt: "Write a function <code>classify_sensors(readings, threshold)</code> that returns a dictionary mapping only active sensors (reading strictly above <code>0</code>) to <code>\"HIGH\"</code> if their reading is at least <code>threshold</code>, otherwise <code>\"OK\"</code>.",
      specs: [
        "Define <code>classify_sensors(readings, threshold)</code> where <code>readings</code> is a dict of <code>{sensor_id: value}</code>.",
        "Ignore any sensor whose value is <code>&lt;= 0</code>.",
        "Map each kept sensor to <code>\"HIGH\"</code> if <code>value &gt;= threshold</code>, else <code>\"OK\"</code>.",
        "Build the returned dictionary using a dict comprehension."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "classify_sensors({'S1': 12.0, 'S2': 0.0, 'S3': 25.5}, 20.0)", output: "{'S1': 'OK', 'S3': 'HIGH'}" }
      ],
      tests: [
        {
          label: "Mixed readings",
          call: "classify_sensors",
          args: [{ S1: 12.0, S2: 0.0, S3: 25.5, S4: -1.0 }, 20.0],
          expectedReturn: { S1: "OK", S3: "HIGH" }
        },
        {
          label: "Boundary equals threshold",
          call: "classify_sensors",
          args: [{ A: 10, B: 9.9 }, 10],
          expectedReturn: { A: "HIGH", B: "OK" }
        },
        {
          label: "All inactive",
          call: "classify_sensors",
          args: [{ A: 0, B: -5 }, 1],
          expectedReturn: {}
        }
      ],
      astConstraints: [
        { kind: "require_node", node: "DictComp", message: "Use a dict comprehension to build the result." }
      ],
      hints: [
        "Iterate over <code>readings.items()</code> and filter with <code>if val &gt; 0</code> at the end.",
        "Use a conditional expression for the value: <code>\"HIGH\" if val &gt;= threshold else \"OK\"</code>."
      ],
      solution: {
        code: "def classify_sensors(readings, threshold):\n    return {\n        sid: (\"HIGH\" if val >= threshold else \"OK\")\n        for sid, val in readings.items()\n        if val > 0\n    }",
        explain: [
          "The trailing <code>if val &gt; 0</code> drops inactive sensors; the value expression chooses between <code>\"HIGH\"</code> and <code>\"OK\"</code> for every kept entry."
        ]
      }
    },
    variant: {
      title: "Unique Normalized Domains",
      prompt: "Write <code>unique_domains(emails)</code> that extracts the domain part after <code>@</code> from each email, lowercased, and returns them as a <code>set</code> using a set comprehension.",
      specs: [
        "Define <code>unique_domains(emails)</code> accepting a list of email strings.",
        "Extract everything after <code>\"@\"</code>, strip spaces, and lowercase it.",
        "Return a <code>set</code> built with a set comprehension."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "unique_domains(['Ada@Lab.org', 'kai@lab.org', 'lin@uni.edu'])", output: "{'lab.org', 'uni.edu'}" }
      ],
      tests: [
        {
          label: "Deduplicates case-insensitively",
          call: "unique_domains",
          args: [["Ada@Lab.org", "kai@lab.org", "lin@uni.edu "]],
          expectedReturnPy: "{'lab.org', 'uni.edu'}"
        },
        {
          label: "Empty list",
          call: "unique_domains",
          args: [[]],
          expectedReturnPy: "set()"
        }
      ],
      astConstraints: [
        { kind: "require_node", node: "SetComp", message: "Use a set comprehension." }
      ],
      hints: [
        "<code>email.strip().split(\"@\")[1].lower()</code> extracts the normalized domain."
      ],
      solution: {
        code: "def unique_domains(emails):\n    return {email.strip().split(\"@\")[1].lower() for email in emails}",
        explain: [
          "A set comprehension automatically collapses duplicate domains after lowercasing."
        ]
      }
    }
  },

  {
    id: "s2-1.5",
    chapterId: "s2-ch1",
    number: "1.5",
    title: "Generators, any/all & *args/**kwargs",
    pin: "<code>sum(x*x for x in xs)</code> · <code>any(...)</code> / <code>all(...)</code> · <code>def f(*args, **kwargs):</code>",
    body: [
      {
        type: "p",
        html: "<strong>Why generator expressions?</strong> Writing <code>sum([x * x for x in range(100000)])</code> builds a 100,000-element list in memory just to add it up and throw it away. Drop the square brackets—<code>sum(x * x for x in range(100000))</code>—and Python creates a <strong>generator expression</strong> that computes one value at a time on demand."
      },
      {
        type: "code",
        code: "nums = [2, 4, 6, 8]\nprint(\"Sum of squares:\", sum(x * x for x in nums))\nprint(\"Max halved:\", max(x / 2 for x in nums))"
      },
      { type: "break" },
      {
        type: "p",
        html: "Two built-in functions pair naturally with generators: <strong><code>any(...)</code></strong> returns <code>True</code> if at least one item is truthy, and <strong><code>all(...)</code></strong> returns <code>True</code> only if every item is truthy. Both <strong>short-circuit</strong>—stopping the instant the answer is decided:"
      },
      {
        type: "code",
        code: "readings = [18.5, 21.0, 24.2, 19.8]\nprint(\"All positive:\", all(x > 0 for x in readings))\nprint(\"Any over 23:\", any(x > 23 for x in readings))"
      },
      { type: "break" },
      {
        type: "p",
        html: "<strong>Why <code>*args</code> and <code>**kwargs</code>?</strong> Libraries like Matplotlib accept flexible numbers of arguments (for instance <code>print(a, b, c)</code> or <code>ax.plot(x, y, color=\"red\", alpha=0.5)</code>). In a function header, <code>*args</code> collects extra positional arguments into a <code>tuple</code>, and <code>**kwargs</code> collects extra keyword arguments into a <code>dict</code>."
      },
      {
        type: "p",
        html: "In a function <em>call</em>, <code>*seq</code> and <code>**mapping</code> work in reverse—unpacking items out into separate arguments:"
      },
      {
        type: "code",
        code: "def summarize(*values, unit=\"m\"):\n    return f\"{len(values)} values, total={sum(values)} {unit}\"\n\nprint(summarize(3, 5, 7))\nopts = {\"unit\": \"km\"}\nprint(summarize(*[10, 20], **opts))"
      },
      { type: "break" },
      {
        type: "p",
        html: "Check how <code>all()</code> behaves on an empty sequence (there are zero counterexamples):"
      },
      {
        type: "predict",
        question: "What does this print?",
        code: "nums = [2, 4, 5, 8]\nprint(all(n % 2 == 0 for n in nums), any(n % 2 == 1 for n in nums))",
        options: ["False True", "True False", "True True", "False False"],
        correctIndex: 0,
        explanation: "<code>5</code> is odd, so <code>all(... == 0)</code> stops at 5 and returns <code>False</code>, while <code>any(... == 1)</code> returns <code>True</code>."
      }
    ],
    task: {
      title: "Flexible Data Checkers",
      prompt: "Write two concise helpers using generator expressions, <code>all()</code>/<code>any()</code>, and <code>*args</code>.",
      specs: [
        "Define <code>all_in_range(values, lo, hi)</code> returning <code>True</code> if every number in <code>values</code> satisfies <code>lo &lt;= x &lt;= hi</code> (using <code>all(...)</code>).",
        "Define <code>mean_of(*nums)</code> accepting any number of numeric arguments (via <code>*nums</code>) and returning their average as a <code>float</code>, or <code>0.0</code> if no numbers were passed."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "mean_of(10, 20, 30)  |  all_in_range([2, 5, 9], 0, 10)", output: "20.0  |  True" }
      ],
      tests: [
        {
          label: "all_in_range checks bounds",
          testCode: "_result = (all_in_range([2, 5, 10], 0, 10), all_in_range([2, 11], 0, 10))",
          expectedReturnPy: "(True, False)"
        },
        {
          label: "mean_of accepts variable positional arguments",
          testCode: "_result = (mean_of(10, 20, 30), mean_of(5), mean_of())",
          expectedReturnPy: "(20.0, 5.0, 0.0)"
        }
      ],
      astConstraints: [
        { kind: "require_call", name: "all", message: "Use all() in all_in_range." }
      ],
      hints: [
        "<code>return all(lo &lt;= x &lt;= hi for x in values)</code> checks every element lazily.",
        "Inside <code>def mean_of(*nums):</code>, <code>nums</code> is a tuple, so return <code>sum(nums) / len(nums)</code> when <code>nums</code> is non-empty."
      ],
      solution: {
        code: "def all_in_range(values, lo, hi):\n    return all(lo <= x <= hi for x in values)\n\n\ndef mean_of(*nums):\n    if not nums:\n        return 0.0\n    return sum(nums) / len(nums)",
        explain: [
          "<code>*nums</code> packs any number of positional arguments into a tuple, so callers write <code>mean_of(10, 20, 30)</code> without wrapping values in a list."
        ]
      }
    },
    variant: {
      title: "Build Formatted Tag with **kwargs",
      prompt: "Write <code>format_meta(name, **attrs)</code> that formats a label plus any keyword attributes sorted alphabetically by key.",
      specs: [
        "Define <code>format_meta(name, **attrs)</code>.",
        "If no keyword attributes are given, return <code>name</code>.",
        "Otherwise return <code>\"&lt;name&gt; (k1=v1, k2=v2)\"</code> with keys sorted alphabetically."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "format_meta('Sirius', mag=-1.46, dist=8.6)", output: "'Sirius (dist=8.6, mag=-1.46)'" }
      ],
      tests: [
        {
          label: "Formats sorted keyword pairs",
          testCode: "_result = format_meta('Sirius', mag=-1.46, dist=8.6)",
          expectedReturn: "Sirius (dist=8.6, mag=-1.46)"
        },
        {
          label: "No extra keyword args",
          testCode: "_result = format_meta('Vega')",
          expectedReturn: "Vega"
        }
      ],
      astConstraints: [],
      hints: [
        "Build parts with <code>[f\"{k}={attrs[k]}\" for k in sorted(attrs)]</code> and join with <code>\", \"</code>."
      ],
      solution: {
        code: "def format_meta(name, **attrs):\n    if not attrs:\n        return name\n    pairs = \", \".join(f\"{k}={attrs[k]}\" for k in sorted(attrs))\n    return f\"{name} ({pairs})\"",
        explain: [
          "<code>**attrs</code> captures arbitrary keyword arguments into a dictionary."
        ]
      }
    }
  },

  {
    id: "s2-1.6",
    chapterId: "s2-ch1",
    number: "1.6",
    title: "Docstrings, Type Hints & Hidden State Bugs",
    body: [
      {
        type: "p",
        html: "<strong>Why do readable interfaces matter as programs grow?</strong> Once a file passes 50 lines, you cannot keep every function's internals in your head. Two lightweight habits make functions self-documenting: a <strong>docstring</strong> (triple-quoted summary right under <code>def</code>) and <strong>type hints</strong> (<code>def speed(d: float, t: float) -&gt; float:</code>). Python does not enforce type hints at runtime, yet editors and readers use them immediately:"
      },
      {
        type: "code",
        code: "def kinetic_energy(mass_kg: float, speed_ms: float) -> float:\n    \"\"\"Return translational kinetic energy in joules.\"\"\"\n    return 0.5 * mass_kg * speed_ms ** 2\n\nprint(kinetic_energy(2.0, 3.0))\nprint(kinetic_energy.__doc__)"
      },
      { type: "break" },
      {
        type: "p",
        html: "<strong>Gotcha 1: Mutable default arguments.</strong> Python evaluates default parameter values <em>once</em>, when <code>def</code> runs—not on every call. If you write <code>def add(x, items=[]):</code>, every call that omits <code>items</code> mutates the exact same list object!"
      },
      {
        type: "p",
        html: "Always default mutable parameters to <code>None</code> and build a fresh list inside the function body: <code>if items is None: items = []</code>."
      },
      {
        type: "predict",
        question: "What does this buggy code print on the second line?",
        code: "def log_event(event, history=[]):\n    history.append(event)\n    return history\n\nprint(log_event(\"start\"))\nprint(log_event(\"stop\"))",
        options: [
          "['start', 'stop']",
          "['stop']",
          "['stop', 'start']",
          "Error"
        ],
        correctIndex: 0,
        explanation: "Because <code>[]</code> was created once at <code>def</code> time, both calls append to the exact same list, so the second call returns <code>['start', 'stop']</code>."
      },
      { type: "break" },
      {
        type: "p",
        html: "<strong>Gotcha 2: Shallow vs. deep copy.</strong> In Stage 1 you learned <code>nums.copy()</code> avoids aliasing on a flat list. On a <em>nested</em> list (a list of lists) or nested dict, <code>.copy()</code> only copies the outer container—both outer lists still point to the exact same inner lists!"
      },
      {
        type: "p",
        html: "When nested data must be edited independently, use <code>copy.deepcopy(data)</code> to duplicate every level:"
      },
      {
        type: "code",
        code: "import copy\n\norig = [[1, 2], [3, 4]]\nshallow = orig.copy()\ndeep = copy.deepcopy(orig)\nshallow[0][0] = 99\ndeep[1][1] = -1\nprint(\"orig:\", orig)\nprint(\"deep:\", deep)"
      }
    ],
    task: {
      title: "Fix Two Hidden State Bugs",
      prompt: "The starter code has two classic Python bugs: a shared mutable default argument in <code>record_reading</code> and a shallow copy in <code>patch_grid</code>. Fix both so calls never leak state into each other or mutate caller inputs.",
      specs: [
        "<code>record_reading(value, log=None)</code> must create a fresh list when <code>log</code> is omitted, append <code>value</code>, and return the list.",
        "<code>patch_grid(grid, row, col, value)</code> must return a new 2D list with <code>result[row][col] = value</code> while leaving the caller's <code>grid</code> completely unchanged."
      ],
      starterCode: "def record_reading(value, log=[]):\n    log.append(value)\n    return log\n\n\ndef patch_grid(grid, row, col, value):\n    out = grid.copy()\n    out[row][col] = value\n    return out\n",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "record_reading(10), then record_reading(20)", output: "[10], then [20]" }
      ],
      tests: [
        {
          label: "Separate calls do not share default list",
          testCode: "a = record_reading(10)\nb = record_reading(20)\n_result = (a, b)",
          expectedReturnPy: "([10], [20])"
        },
        {
          label: "Explicit log list is still appended",
          testCode: "mine = [1]\nout = record_reading(2, mine)\n_result = out",
          expectedReturn: [1, 2]
        },
        {
          label: "patch_grid does not mutate original nested list",
          testCode: "g = [[0, 0], [0, 0]]\np = patch_grid(g, 1, 0, 7)\n_result = (p, g)",
          expectedReturnPy: "([[0, 0], [7, 0]], [[0, 0], [0, 0]])"
        }
      ],
      astConstraints: [],
      hints: [
        "In <code>record_reading</code>, change <code>log=[]</code> to <code>log=None</code>, then add <code>if log is None: log = []</code>.",
        "In <code>patch_grid</code>, <code>import copy</code> and use <code>copy.deepcopy(grid)</code>."
      ],
      solution: {
        code: "import copy\n\n\ndef record_reading(value, log=None):\n    if log is None:\n        log = []\n    log.append(value)\n    return log\n\n\ndef patch_grid(grid, row, col, value):\n    out = copy.deepcopy(grid)\n    out[row][col] = value\n    return out",
        explain: [
          "Using <code>None</code> guarantees every call without an explicit list gets its own fresh list.",
          "<code>copy.deepcopy(grid)</code> duplicates both the outer list and every inner row."
        ]
      }
    },
    variant: {
      title: "Safe Config Override",
      prompt: "Write <code>with_setting(config, section, key, value)</code> that returns a deep copy of a nested dictionary <code>config</code> with <code>result[section][key] = value</code>, leaving <code>config</code> untouched.",
      specs: [
        "Define <code>with_setting(config, section, key, value)</code>.",
        "Do not mutate the input <code>config</code> or any of its nested dictionaries.",
        "If <code>section</code> is not yet in the copy, create an empty dict for it before setting <code>key</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "with_setting({'ui': {'theme': 'light'}}, 'ui', 'theme', 'dark')", output: "{'ui': {'theme': 'dark'}} (original unchanged)" }
      ],
      tests: [
        {
          label: "Updates nested dict without mutating original",
          call: "with_setting",
          args: [{ ui: { theme: "light" }, net: { timeout: 5 } }, "ui", "theme", "dark"],
          expectedReturn: { ui: { theme: "dark" }, net: { timeout: 5 } },
          checkUnmutated: true
        },
        {
          label: "Creates missing section cleanly",
          call: "with_setting",
          args: [{ ui: { theme: "light" } }, "plot", "dpi", 150],
          expectedReturn: { ui: { theme: "light" }, plot: { dpi: 150 } },
          checkUnmutated: true
        }
      ],
      astConstraints: [],
      hints: [
        "Start with <code>out = copy.deepcopy(config)</code>.",
        "Use <code>if section not in out: out[section] = {}</code> before assigning <code>out[section][key] = value</code>."
      ],
      solution: {
        code: "import copy\n\n\ndef with_setting(config, section, key, value):\n    out = copy.deepcopy(config)\n    if section not in out:\n        out[section] = {}\n    out[section][key] = value\n    return out",
        explain: [
          "<code>copy.deepcopy</code> isolates all nested dicts so updating a key never leaks back into the caller's config."
        ]
      }
    }
  },

  {
    id: "s2-1.7",
    chapterId: "s2-ch1",
    number: "1.7",
    title: "Chapter 1 Review",
    body: [],
    task: {
      title: "Ranked Experiment Leaderboard",
      prompt: "Combine parallel lists of trials, filter out invalid runs, and produce a ranked summary.",
      specs: [
        "Define <code>rank_trials(names, efficiencies)</code> where <code>names</code> and <code>efficiencies</code> are parallel lists.",
        "Keep only trials with efficiency strictly between <code>0</code> and <code>100</code> (exclusive).",
        "Sort the kept trials from highest efficiency to lowest (break ties alphabetically by name).",
        "Return a list of strings formatted as <code>\"1. TrialA (88.5%)\"</code>, numbered from 1, with 1 decimal place."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "rank_trials(['B', 'A', 'Bad', 'C'], [80.0, 92.4, -5.0, 80.0])", output: "['1. A (92.4%)', '2. B (80.0%)', '3. C (80.0%)']" }
      ],
      tests: [
        {
          label: "Filters invalid runs and breaks ties alphabetically",
          call: "rank_trials",
          args: [["B", "A", "Bad", "C", "Over"], [80.0, 92.4, -5.0, 80.0, 100.0]],
          expectedReturn: ["1. A (92.4%)", "2. B (80.0%)", "3. C (80.0%)"]
        },
        {
          label: "Empty when no valid trials",
          call: "rank_trials",
          args: [["X", "Y"], [0.0, 105.0]],
          expectedReturn: []
        }
      ],
      astConstraints: [],
      hints: [
        "Pair items with <code>zip(names, efficiencies)</code> and filter with <code>0 &lt; eff &lt; 100</code>.",
        "Sort descending by efficiency and ascending by name with <code>key=lambda p: (-p[1], p[0])</code>.",
        "Use <code>enumerate(..., start=1)</code> to format the ranked strings."
      ],
      solution: {
        code: "def rank_trials(names, efficiencies):\n    valid = [(name, eff) for name, eff in zip(names, efficiencies) if 0 < eff < 100]\n    ordered = sorted(valid, key=lambda pair: (-pair[1], pair[0]))\n    return [f\"{rank}. {name} ({eff:.1f}%)\" for rank, (name, eff) in enumerate(ordered, start=1)]",
        explain: [
          "Negating the numeric score inside a tuple key <code>(-pair[1], pair[0])</code> sorts highest score first while keeping alphabetical tie-breaking."
        ]
      }
    },
    variant: {
      title: "Index of Long Words",
      prompt: "Build a dictionary mapping each unique word of at least 4 letters (lowercased) to its character count, excluding a set of stop words.",
      specs: [
        "Define <code>word_lengths(sentence, stop_words=None)</code>.",
        "If <code>stop_words</code> is omitted, treat it as an empty set (avoid mutable defaults).",
        "Split <code>sentence</code> on whitespace, lowercase each word, keep words of length <code>&gt;= 4</code> that are not in <code>stop_words</code>, and return <code>{word: len(word)}</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "word_lengths('The bright star is a bright beacon', {'bright'})", output: "{'star': 4, 'beacon': 6}" }
      ],
      tests: [
        {
          label: "With stop words",
          call: "word_lengths",
          args: ["The bright star is a bright beacon", ["bright"]],
          expectedReturn: { star: 4, beacon: 6 }
        },
        {
          label: "Without stop words",
          call: "word_lengths",
          args: ["Orbit around Mars orbit"],
          expectedReturn: { orbit: 5, around: 6, mars: 4 }
        }
      ],
      astConstraints: [],
      hints: [
        "Convert <code>stop_words</code> to a lowercased <code>set</code> when provided, or <code>set()</code> when <code>None</code>.",
        "Build the result with a dict comprehension over <code>sentence.lower().split()</code>."
      ],
      solution: {
        code: "def word_lengths(sentence, stop_words=None):\n    blocked = {w.lower() for w in stop_words} if stop_words is not None else set()\n    return {\n        w: len(w)\n        for w in sentence.lower().split()\n        if len(w) >= 4 and w not in blocked\n    }",
        explain: [
          "Converting <code>stop_words</code> to a set makes every membership check fast and keeps the default safe."
        ]
      }
    }
  }
];
