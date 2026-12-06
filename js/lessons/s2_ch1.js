/* Stage 2 · Chapter 1: Writing Python Concisely (s2-1.1 to s2-1.10) */

export const S2_CH1_LESSONS = [
  /* ------------------------------------------------------------------ 1.1 */
  {
    id: "s2-1.1",
    chapterId: "s2-ch1",
    number: "1.1",
    title: "List Comprehensions",
    pin: "<code>[expr for x in items]</code> · <code>[expr for x in items if cond]</code>",
    body: [
      {
        type: "p",
        html: "In Stage 1, transforming one list into another always took the same four lines: create an empty list, loop through the input, compute a new value, and append it."
      },
      {
        type: "p",
        html: "Because this pattern appears in almost every program, Python provides a dedicated shorthand for it. First compare the Stage 1 loop below:"
      },
      {
        type: "code",
        code: "celsius = [-10, 0, 25]\nkelvin = []\nfor c in celsius:\n    kelvin.append(c + 273)\nprint(kelvin)"
      },
      { type: "break" },
      {
        type: "p",
        html: "A <strong>list comprehension</strong> writes that exact loop inside square brackets: <code>[c + 273 for c in celsius]</code>."
      },
      {
        type: "p",
        html: "Python runs the same loop in the same order, evaluates the expression on the left once per item, and collects every result into a new list. The original list stays untouched:"
      },
      {
        type: "code",
        code: "celsius = [-10, 0, 25]\nkelvin = [c + 273 for c in celsius]\nsquares = [n ** 2 for n in range(1, 6)]\nprint(kelvin)\nprint(squares)\nprint(\"original:\", celsius)"
      },
      { type: "break" },
      {
        type: "p",
        html: "Often you want to keep only items that satisfy a condition. Append <code>if condition</code> at the end: <code>[expr for x in items if condition]</code>."
      },
      {
        type: "p",
        html: "For each item, Python checks the condition first and skips the item if it is <code>False</code>. Because the filter runs before the expression on the left, dividing by <code>x</code> after <code>if x &gt; 0</code> never divides by zero:"
      },
      {
        type: "code",
        code: "readings = [-4.0, 0.0, 12.5, 25.0]\ninverses = [round(100 / x, 2) for x in readings if x > 0]\nprint(inverses)"
      },
      { type: "break" },
      {
        type: "p",
        html: "Use a list comprehension when your goal is building a new list in one readable line. When a loop prints output, writes files, or needs several steps per item, a plain <code>for</code> loop is clearer."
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
        explanation: "<code>range(5)</code> produces 0, 1, 2, 3, 4. The condition keeps even numbers (0, 2, 4), and <code>n * n</code> squares each to produce <code>[0, 4, 16]</code>."
      }
    ],
    task: {
      title: "Temperature Lists",
      prompt: "Convert a list of Celsius readings to Fahrenheit and extract the warm readings.",
      specs: [
        "Start with <code>temps_c = [-5.0, 12.5, 30.0, 18.0, -12.5]</code>.",
        "Create <code>temps_f</code> holding each reading converted to Fahrenheit (<code>F = C * 9 / 5 + 32</code>).",
        "Create <code>warm</code> holding only the original Celsius readings strictly above <code>15</code>, in their original order.",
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
        "Use <code>[c * 9 / 5 + 32 for c in temps_c]</code> for the conversion.",
        "Add a trailing filter for warm readings: <code>[c for c in temps_c if c &gt; 15]</code>."
      ],
      solution: {
        code: "temps_c = [-5.0, 12.5, 30.0, 18.0, -12.5]\ntemps_f = [c * 9 / 5 + 32 for c in temps_c]\nwarm = [c for c in temps_c if c > 15]\nprint(temps_f)\nprint(warm)",
        explain: [
          "Each comprehension produces a new list and leaves <code>temps_c</code> unchanged."
        ]
      }
    },
    variant: {
      title: "Long Names in Capitals",
      prompt: "Filter and transform a list of names in one step.",
      specs: [
        "Start with <code>names = [\"Mars\", \"venus\", \"io\", \"EARTH\", \"Sun\"]</code>.",
        "Create <code>long_names</code> containing the names with at least 4 characters, converted to uppercase, in original order.",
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
        "Place <code>name.upper()</code> on the left and <code>if len(name) &gt;= 4</code> at the end."
      ],
      solution: {
        code: "names = [\"Mars\", \"venus\", \"io\", \"EARTH\", \"Sun\"]\nlong_names = [name.upper() for name in names if len(name) >= 4]\nprint(long_names)",
        explain: [
          "The length check runs first, and only matching strings are upper-cased."
        ]
      }
    }
  },

  /* ------------------------------------------------------------------ 1.2 */
  {
    id: "s2-1.2",
    chapterId: "s2-ch1",
    number: "1.2",
    title: "enumerate & zip",
    pin: "<code>for i, x in enumerate(items, start=1):</code> · <code>for a, b in zip(xs, ys):</code>",
    body: [
      {
        type: "p",
        html: "A plain <code>for name in planets:</code> loop gives you each item, but not its position. When you want a numbered list, managing a manual counter variable like <code>i = 1</code> and <code>i += 1</code> adds clutter."
      },
      {
        type: "p",
        html: "<code>enumerate(items)</code> (meaning \"number each item as you list it\") pairs each element with its index one at a time: <code>(0, first)</code>, <code>(1, second)</code>, and so on. Passing <code>start=1</code> begins numbering at 1, and tuple unpacking assigns both names directly in the loop header:"
      },
      {
        type: "code",
        code: "planets = [\"Mercury\", \"Venus\", \"Earth\"]\nfor i, name in enumerate(planets, start=1):\n    print(i, name)"
      },
      { type: "break" },
      {
        type: "p",
        html: "A related situation comes up when matching data lives in two separate lists—for example, planet names in one list and orbital distances in another."
      },
      {
        type: "p",
        html: "Instead of indexing both lists by <code>i</code> with <code>range(len(names))</code>, pass them to <code>zip(names, distances)</code>. It pairs matching positions side by side:"
      },
      {
        type: "code",
        code: "names = [\"Mercury\", \"Venus\", \"Earth\"]\ndistances = [0.39, 0.72, 1.00]\nfor name, d in zip(names, distances):\n    print(name, d, \"AU\")"
      },
      { type: "break" },
      {
        type: "p",
        html: "If the sequences have different lengths, <code>zip</code> stops as soon as the shortest sequence runs out. Wrapping <code>zip(...)</code> in <code>list(...)</code> collects all produced pairs into a list:"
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
        explanation: "The second list has two elements, so <code>zip</code> stops after two pairs and ignores the unmatched <code>\"c\"</code>."
      }
    ],
    task: {
      title: "Kepler's Third Law",
      prompt: "For planets orbiting the Sun, Kepler's third law gives orbital period <code>T = a ** 1.5</code>, where <code>T</code> is in years and semi-major axis <code>a</code> is in AU. Pair each planet with its distance and print its period.",
      specs: [
        "Start with <code>planets = [\"Mercury\", \"Venus\", \"Earth\", \"Mars\"]</code> and <code>a_au = [0.39, 0.72, 1.00, 1.52]</code>.",
        "For each planet, print <code>&lt;name&gt;: &lt;T&gt; yr</code> with <code>T</code> formatted to 2 decimal places."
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
        { kind: "require_call", name: "zip", message: "Use zip() to pair the two lists." }
      ],
      hints: [
        "Unpack each pair with <code>for name, a in zip(planets, a_au):</code>.",
        "Format the period with <code>f\"{name}: {a ** 1.5:.2f} yr\"</code>."
      ],
      solution: {
        code: "planets = [\"Mercury\", \"Venus\", \"Earth\", \"Mars\"]\na_au = [0.39, 0.72, 1.00, 1.52]\nfor name, a in zip(planets, a_au):\n    period = a ** 1.5\n    print(f\"{name}: {period:.2f} yr\")",
        explain: [
          "<code>zip</code> walks both lists together without manual index lookups."
        ]
      }
    },
    variant: {
      title: "Numbered Results",
      prompt: "Print a 1-based numbered list of race finishers.",
      specs: [
        "Start with <code>finishers = [\"Lin\", \"Ada\", \"Kai\", \"Noor\"]</code>.",
        "Print one line per finisher in the format <code>&lt;place&gt;. &lt;name&gt;</code>, starting at 1."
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
        "Pass <code>start=1</code>: <code>for place, name in enumerate(finishers, start=1):</code>."
      ],
      solution: {
        code: "finishers = [\"Lin\", \"Ada\", \"Kai\", \"Noor\"]\nfor place, name in enumerate(finishers, start=1):\n    print(f\"{place}. {name}\")",
        explain: [
          "<code>start=1</code> shifts the index from 0-based to 1-based numbering."
        ]
      }
    }
  },

  /* ------------------------------------------------------------------ 1.3 */
  {
    id: "s2-1.3",
    chapterId: "s2-ch1",
    number: "1.3",
    title: "Sorting with key & lambda",
    pin: "<code>sorted(items, key=fn)</code> · <code>lambda x: expr</code> · <code>key=lambda x: (-x[1], x[0])</code>",
    body: [
      {
        type: "p",
        html: "Calling <code>sorted()</code> on a list of tuples compares each tuple's first element—so sorting <code>[(\"Vega\", 25.0), (\"Sirius\", 8.6)]</code> orders them alphabetically by name rather than by distance."
      },
      {
        type: "p",
        html: "To tell <code>sorted()</code> what to compare instead, you pass a function into it. In Python, functions are ordinary objects: <code>distance(star)</code> calls the function, while <code>distance</code> without parentheses hands over the function object itself:"
      },
      {
        type: "code",
        code: "stars = [(\"Vega\", 25.0), (\"Sirius\", 8.6), (\"Altair\", 16.7)]\n\ndef distance(star):\n    return star[1]\n\nfn = distance          # no parentheses: fn points to the function object\nprint(fn(stars[0]))\nprint(sorted(stars))                  # compares star[0] (name)\nprint(sorted(stars, key=distance))    # compares distance(star) (star[1])"
      },
      { type: "break" },
      {
        type: "p",
        html: "Inside <code>sorted(items, key=distance)</code>, Python calls <code>distance(item)</code> once per item to compute a sort score, sorts by those scores, and returns the original items in that order."
      },
      {
        type: "p",
        html: "When a key function is one short expression used in only one place, writing a full <code>def</code> block is noisy. <code>lambda params: expression</code> (named after mathematical lambda notation for anonymous functions) builds the same unnamed function inline and returns the expression automatically. Both <code>sorted()</code> and <code>max()</code>/<code>min()</code> accept any key function:"
      },
      {
        type: "code",
        code: "stars = [(\"Vega\", 25.0), (\"Sirius\", 8.6), (\"Altair\", 16.7)]\nprint(sorted(stars, key=lambda star: star[1], reverse=True))\nprint(max(stars, key=lambda star: star[1]))"
      },
      { type: "break" },
      {
        type: "p",
        html: "Sometimes one criterion produces ties that need a second rule—such as highest score first, then alphabetical order by name."
      },
      {
        type: "p",
        html: "Python compares tuples left to right, moving to index 1 only when index 0 is equal. Returning a tuple from <code>key</code> ranks by multiple rules at once; negating a numeric field flips just that field to descending:"
      },
      {
        type: "code",
        code: "scores = [(\"Kai\", 90), (\"Ada\", 90), (\"Lin\", 95)]\n# Primary: highest score (-row[1]). Tie-breaker: A-Z by name (row[0]).\nprint(sorted(scores, key=lambda row: (-row[1], row[0])))"
      },
      { type: "break" },
      {
        type: "p",
        html: "Built-in functions such as <code>len</code> are objects too, so they can be passed directly as <code>key</code>:"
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
        explanation: "<code>sorted</code> computes <code>len(w)</code> for each word (4, 3, 6) and orders the original strings by those lengths: fig, kiwi, banana."
      }
    ],
    task: {
      title: "Nearest Stars",
      prompt: "Find and print the three stars closest to the Sun from a list of <code>(name, distance_ly)</code> tuples.",
      specs: [
        "Start with <code>stars = [(\"Sirius\", 8.6), (\"Alpha Centauri\", 4.37), (\"Barnard's Star\", 5.96), (\"Proxima Centauri\", 4.24), (\"Wolf 359\", 7.86)]</code>.",
        "Select the three nearest stars, ordered from closest to farthest.",
        "Print each as <code>&lt;name&gt;: &lt;distance&gt; ly</code>."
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
        { kind: "require_call", name: "sorted", message: "Sort the stars with sorted()." }
      ],
      hints: [
        "Pass <code>key=lambda star: star[1]</code> to <code>sorted()</code> so stars are ordered by distance.",
        "Slice the sorted list with <code>[:3]</code> to keep only the first three."
      ],
      solution: {
        code: "stars = [(\"Sirius\", 8.6), (\"Alpha Centauri\", 4.37), (\"Barnard's Star\", 5.96), (\"Proxima Centauri\", 4.24), (\"Wolf 359\", 7.86)]\nnearest = sorted(stars, key=lambda star: star[1])[:3]\nfor name, distance in nearest:\n    print(f\"{name}: {distance} ly\")",
        explain: [
          "<code>sorted()</code> returns a new list ordered by distance while leaving <code>stars</code> unchanged."
        ]
      }
    },
    variant: {
      title: "Longest Words",
      prompt: "Find the longest word and rank all words from longest to shortest.",
      specs: [
        "Start with <code>words = [\"comet\", \"sun\", \"asteroid\", \"moon\"]</code>.",
        "Line 1: print the single longest word.",
        "Line 2: print the list of words sorted from longest to shortest."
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
        "Pass the built-in function <code>len</code> directly: <code>max(words, key=len)</code>.",
        "Use <code>sorted(words, key=len, reverse=True)</code> for longest first."
      ],
      solution: {
        code: "words = [\"comet\", \"sun\", \"asteroid\", \"moon\"]\nprint(max(words, key=len))\nprint(sorted(words, key=len, reverse=True))",
        explain: [
          "Built-in <code>len</code> can be passed directly without wrapping it in a <code>lambda</code>."
        ]
      }
    }
  },

  /* ------------------------------------------------------------------ 1.4 */
  {
    id: "s2-1.4",
    chapterId: "s2-ch1",
    number: "1.4",
    title: "Dict & Set Comprehensions",
    pin: "<code>{k: v for k, v in pairs if cond}</code> · <code>{expr for x in items}</code> · <code>a if cond else b</code>",
    body: [
      {
        type: "p",
        html: "You already used list comprehensions to build lists in one line. The same syntax works with curly braces to build a dictionary or a set."
      },
      {
        type: "p",
        html: "Include a colon (<code>key: value</code>) to create a dictionary, or a single expression to create a set of unique values:"
      },
      {
        type: "code",
        code: "words = [\"mars\", \"moon\", \"mercury\", \"mars\"]\nlengths = {w: len(w) for w in words}\nfirst_letters = {w[0] for w in words}\nprint(lengths)\nprint(sorted(first_letters))"
      },
      { type: "break" },
      {
        type: "p",
        html: "Dict comprehensions pair naturally with <code>.items()</code> when filtering or transforming an existing dictionary."
      },
      {
        type: "p",
        html: "To choose between two output values inline, Python has a <strong>conditional expression</strong>: <code>\"warm\" if v &gt;= 22 else \"cool\"</code>. A trailing <code>if</code> filters items out; an <code>if ... else</code> in the value expression transforms every kept item:"
      },
      {
        type: "code",
        code: "temps_c = {\"Lab A\": 21.5, \"Lab B\": 28.0, \"Lab C\": 19.0}\nhot = {k: v for k, v in temps_c.items() if v >= 22}\nstatus = {k: (\"warm\" if v >= 22 else \"cool\") for k, v in temps_c.items()}\nprint(hot)\nprint(status)"
      },
      { type: "break" },
      {
        type: "p",
        html: "Trace how a set comprehension handles values that produce the same output:"
      },
      {
        type: "predict",
        question: "What does this print?",
        code: "nums = [-3, -2, 2, 3]\nsquares = {n * n for n in nums}\nprint(len(squares))",
        options: ["2", "4", "3", "Error"],
        correctIndex: 0,
        explanation: "Both -3 and 3 square to 9, and both -2 and 2 square to 4. A set keeps unique values only (<code>{4, 9}</code>), so its length is 2."
      }
    ],
    task: {
      title: "Filter & Label Sensor Readings",
      prompt: "Write <code>classify_sensors(readings, threshold)</code> to filter out inactive sensors and label each active sensor.",
      specs: [
        "<code>readings</code> is a dictionary mapping sensor IDs to numeric readings.",
        "Exclude any sensor with a reading less than or equal to <code>0</code>.",
        "Map every remaining sensor ID to <code>\"HIGH\"</code> if its reading is at least <code>threshold</code>, otherwise <code>\"OK\"</code>.",
        "Leave the input dictionary unchanged."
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
          expectedReturn: { S1: "OK", S3: "HIGH" },
          checkUnmutated: true
        },
        {
          label: "Boundary equals threshold",
          call: "classify_sensors",
          args: [{ A: 10, B: 9.9 }, 10],
          expectedReturn: { A: "HIGH", B: "OK" },
          checkUnmutated: true
        },
        {
          label: "All inactive",
          call: "classify_sensors",
          args: [{ A: 0, B: -5 }, 1],
          expectedReturn: {},
          checkUnmutated: true
        }
      ],
      astConstraints: [
        { kind: "require_node", node: "DictComp", message: "Use a dict comprehension to build the result." }
      ],
      hints: [
        "Loop over <code>readings.items()</code> and filter inactive entries with a trailing <code>if val &gt; 0</code>.",
        "Use a conditional expression for the value: <code>\"HIGH\" if val &gt;= threshold else \"OK\"</code>."
      ],
      solution: {
        code: "def classify_sensors(readings, threshold):\n    return {\n        sid: (\"HIGH\" if val >= threshold else \"OK\")\n        for sid, val in readings.items()\n        if val > 0\n    }",
        explain: [
          "The trailing <code>if val &gt; 0</code> skips inactive entries; the conditional expression assigns the label for each kept sensor."
        ]
      }
    },
    variant: {
      title: "Unique Normalized Domains",
      prompt: "Write <code>unique_domains(emails)</code> returning the set of unique lowercased domain names from a list of email addresses.",
      specs: [
        "<code>emails</code> is a list of email strings (possibly with outer whitespace or mixed letter case).",
        "Extract the part after <code>@</code> for each address, normalize it to lowercase without outer spaces, and return a <code>set</code>.",
        "Return an empty set for an empty input list."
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
        "<code>email.strip().split(\"@\")[1].lower()</code> extracts and normalizes each domain inside a set comprehension."
      ],
      solution: {
        code: "def unique_domains(emails):\n    return {email.strip().split(\"@\")[1].lower() for email in emails}",
        explain: [
          "A set comprehension collects normalized domains and collapses duplicates automatically."
        ]
      }
    }
  },

  /* ------------------------------------------------------------------ 1.5 */
  {
    id: "s2-1.5",
    chapterId: "s2-ch1",
    number: "1.5",
    title: "Generators, any & all",
    pin: "<code>(expr for x in items)</code> · <code>sum(expr for x in xs)</code> · <code>any(...)</code> / <code>all(...)</code>",
    body: [
      {
        type: "p",
        html: "Suppose you want the sum of the first million squares. Writing <code>sum([x * x for x in range(1_000_000)])</code> builds a million-element list in <strong>RAM</strong> (your computer's working memory), adds the numbers, and throws the list away."
      },
      {
        type: "p",
        html: "Replacing brackets with parentheses creates a <strong>generator expression</strong>: <code>(x * x for x in range(1_000_000))</code>. Instead of computing everything up front, a generator computes one value at a time only when <code>next(gen)</code> or a loop asks for it:"
      },
      {
        type: "code",
        code: "gen = (x * x for x in range(1, 5))\nprint(\"Type:\", type(gen).__name__)   # .__name__ prints 'generator'\nprint(\"First:\", next(gen), \"Second:\", next(gen))\nprint(\"Remaining:\", list(gen))\nprint(\"Second pass:\", list(gen))     # exhausted: cursor reached the end"
      },
      { type: "break" },
      {
        type: "p",
        html: "Look at the last output line above: because a generator does not store its values, it is <strong>single-pass</strong>. Once exhausted, looping over it again yields nothing."
      },
      {
        type: "p",
        html: "Use a list when you need indexing (<code>a[0]</code>), <code>len()</code>, or multiple passes. Use a generator when feeding a one-pass consumer such as <code>sum()</code>, <code>max()</code>, <code>any()</code>, or <code>all()</code>—Python lets you omit the extra parentheses when a generator is the only argument:"
      },
      {
        type: "code",
        code: "readings = [18.5, 21.0, 24.2, 19.8]\nprint(\"Sum of squares:\", sum(x * x for x in readings))\nprint(\"All positive:\", all(x > 0 for x in readings))\nprint(\"Any over 23:\", any(x > 23 for x in readings))"
      },
      { type: "break" },
      {
        type: "p",
        html: "<code>all(...)</code> returns <code>True</code> if every item is truthy, and <code>any(...)</code> returns <code>True</code> if at least one item is truthy. Paired with a generator, both <strong>short-circuit</strong>: they stop pulling values the moment the answer is decided."
      },
      {
        type: "predict",
        question: "What does this print?",
        code: "nums = [2, 4, 5, 8]\nprint(all(n % 2 == 0 for n in nums), any(n % 2 == 1 for n in nums))",
        options: ["False True", "True False", "True True", "False False"],
        correctIndex: 0,
        explanation: "At <code>5</code>, <code>all()</code> sees <code>False</code> and stops immediately; <code>any()</code> sees <code>True</code> and stops immediately."
      }
    ],
    task: {
      title: "Sensor Quality Checks",
      prompt: "Write two helpers that inspect a sequence of numeric readings without building intermediate lists.",
      specs: [
        "Define <code>all_in_range(values, lo, hi)</code> returning <code>True</code> if every value satisfies <code>lo &lt;= x &lt;= hi</code>, and <code>False</code> otherwise (return <code>True</code> for an empty sequence).",
        "Define <code>has_spike(values, limit)</code> returning <code>True</code> if any value has absolute magnitude strictly greater than <code>limit</code>, and <code>False</code> otherwise.",
        "Define <code>sum_of_squares(values)</code> returning the sum of squares of all elements (<code>0</code> for an empty sequence)."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "all_in_range([2, 5, 9], 0, 10)", output: "True" },
        { input: "has_spike([1.0, -12.5, 3.0], 10.0)", output: "True" },
        { input: "sum_of_squares([2, 3, 4])", output: "29" }
      ],
      tests: [
        {
          label: "all_in_range handles in-bounds, out-of-bounds, and empty",
          testCode: "_result = (all_in_range([2, 5, 10], 0, 10), all_in_range([2, 11], 0, 10), all_in_range([], 0, 10))",
          expectedReturnPy: "(True, False, True)"
        },
        {
          label: "has_spike checks positive and negative spikes",
          testCode: "_result = (has_spike([1, -12, 3], 10), has_spike([1, -10, 3], 10), has_spike([], 5))",
          expectedReturnPy: "(True, False, False)"
        },
        {
          label: "sum_of_squares handles normal and empty input",
          testCode: "_result = (sum_of_squares([2, 3, 4]), sum_of_squares([]))",
          expectedReturnPy: "(29, 0)"
        }
      ],
      astConstraints: [
        { kind: "require_call", name: "all", message: "Use all() in all_in_range." },
        { kind: "require_call", name: "any", message: "Use any() in has_spike." }
      ],
      hints: [
        "Each function can be written as a single return statement feeding a generator expression into <code>all()</code>, <code>any()</code>, or <code>sum()</code>.",
        "Use <code>abs(x) &gt; limit</code> inside <code>any(...)</code> for <code>has_spike</code>."
      ],
      solution: {
        code: "def all_in_range(values, lo, hi):\n    return all(lo <= x <= hi for x in values)\n\n\ndef has_spike(values, limit):\n    return any(abs(x) > limit for x in values)\n\n\ndef sum_of_squares(values):\n    return sum(x * x for x in values)",
        explain: [
          "Each helper streams values lazily without allocating a temporary list in memory."
        ]
      }
    },
    variant: {
      title: "First Matching Value with next()",
      prompt: "Write <code>first_above(values, threshold)</code> returning the first number strictly greater than <code>threshold</code>, or <code>None</code> if none exists.",
      specs: [
        "Return the first element <code>x</code> in <code>values</code> with <code>x &gt; threshold</code>.",
        "Return <code>None</code> if no element exceeds <code>threshold</code> or if <code>values</code> is empty."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "first_above([3, 7, 12, 20], 10)", output: "12" },
        { input: "first_above([1, 2, 3], 10)", output: "None" }
      ],
      tests: [
        { label: "Finds first element above threshold", call: "first_above", args: [[3, 7, 12, 20], 10], expectedReturn: 12 },
        { label: "Returns None when none match", call: "first_above", args: [[1, 2, 10], 10], expectedReturn: null },
        { label: "Empty sequence", call: "first_above", args: [[], 0], expectedReturn: null }
      ],
      astConstraints: [],
      hints: [
        "<code>next(generator, None)</code> returns the first generated item, or <code>None</code> if the generator yields nothing."
      ],
      solution: {
        code: "def first_above(values, threshold):\n    return next((x for x in values if x > threshold), None)",
        explain: [
          "<code>next(..., None)</code> stops scanning on the very first match and falls back to <code>None</code> cleanly."
        ]
      }
    }
  },

  /* ------------------------------------------------------------------ 1.6 */
  {
    id: "s2-1.6",
    chapterId: "s2-ch1",
    number: "1.6",
    title: "Variable Arguments (*args & **kwargs)",
    pin: "<code>def f(*args, **kwargs):</code> (pack) · <code>f(*seq, **mapping)</code> (unpack)",
    body: [
      {
        type: "p",
        html: "You have already called functions that accept any number of arguments—for example <code>print(a, b, c)</code> or <code>max(2, 9, 4, 7)</code>. With ordinary parameters like <code>def f(a, b):</code>, the count of arguments is fixed."
      },
      {
        type: "p",
        html: "Putting a single star <code>*</code> before a parameter name packs extra positional arguments into a <code>tuple</code>. Double stars <code>**</code> pack extra keyword arguments into a <code>dict</code>. The names <code>args</code> (<em>arguments</em>) and <code>kwargs</code> (<em>keyword arguments</em>) are convention; the stars do the work:"
      },
      {
        type: "code",
        code: "def inspect_call(first, *args, **kwargs):\n    print(\"first:\", first)\n    print(\"extra positional (tuple):\", args)\n    print(\"extra keyword (dict):\", kwargs)\n\ninspect_call(\"A\", 10, 20, 30, unit=\"km\", active=True)"
      },
      { type: "break" },
      {
        type: "p",
        html: "Using <code>*</code> and <code>**</code> inside a function <em>call</em> reverses that operation. <code>*seq</code> unpacks a list or tuple into separate positional arguments, and <code>**mapping</code> unpacks a dictionary into keyword arguments."
      },
      {
        type: "p",
        html: "This comes up constantly in scientific libraries: when a curve fitter returns an array <code>popt</code> of fitted parameters, writing <code>model(x, *popt)</code> feeds all of them straight into your model function:"
      },
      {
        type: "code",
        code: "def volume(w, h, d):\n    return w * h * d\n\ndims = [2, 3, 4]\nkw = {\"w\": 2, \"h\": 5, \"d\": 10}\nprint(volume(*dims), volume(**kw))"
      },
      { type: "break" },
      {
        type: "p",
        html: "Trace what happens when a list is passed directly versus unpacked with <code>*</code>:"
      },
      {
        type: "predict",
        question: "What does this print?",
        code: "def count_args(*items):\n    return len(items)\n\nvals = [10, 20, 30]\nprint(count_args(vals), count_args(*vals))",
        options: ["1 3", "3 3", "3 1", "Error"],
        correctIndex: 0,
        explanation: "<code>count_args(vals)</code> passes 1 argument (the list itself), so <code>items</code> is <code>([10, 20, 30],)</code>. <code>count_args(*vals)</code> unpacks the list into 3 separate arguments."
      }
    ],
    task: {
      title: "Flexible Averager & Tag Formatter",
      prompt: "Write two functions that accept arbitrary positional or keyword arguments.",
      specs: [
        "Define <code>mean_of(*nums)</code> accepting any number of numeric positional arguments and returning their average as a <code>float</code>, or <code>0.0</code> if called with no arguments.",
        "Define <code>format_meta(name, **attrs)</code> accepting a label and any number of keyword attributes.",
        "If no keyword attributes are given, return <code>name</code> unchanged; otherwise return <code>\"&lt;name&gt; (k1=v1, k2=v2)\"</code> with keys sorted alphabetically."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "mean_of(10, 20, 30)", output: "20.0" },
        { input: "format_meta('Sirius', mag=-1.46, dist=8.6)", output: "'Sirius (dist=8.6, mag=-1.46)'" }
      ],
      tests: [
        {
          label: "mean_of accepts 0, 1, or many positional numbers",
          testCode: "_result = (mean_of(10, 20, 30), mean_of(5), mean_of())",
          expectedReturnPy: "(20.0, 5.0, 0.0)"
        },
        {
          label: "format_meta sorts keyword attributes alphabetically",
          testCode: "_result = (format_meta('Sirius', mag=-1.46, dist=8.6), format_meta('Vega'))",
          expectedReturnPy: "('Sirius (dist=8.6, mag=-1.46)', 'Vega')"
        }
      ],
      astConstraints: [],
      hints: [
        "Inside <code>def mean_of(*nums):</code>, <code>nums</code> is a tuple—guard the empty case before computing <code>sum(nums) / len(nums)</code>.",
        "Inside <code>def format_meta(name, **attrs):</code>, iterate over <code>sorted(attrs)</code> and join <code>f\"{k}={attrs[k]}\"</code> with <code>\", \"</code>."
      ],
      solution: {
        code: "def mean_of(*nums):\n    if not nums:\n        return 0.0\n    return sum(nums) / len(nums)\n\n\ndef format_meta(name, **attrs):\n    if not attrs:\n        return name\n    pairs = \", \".join(f\"{k}={attrs[k]}\" for k in sorted(attrs))\n    return f\"{name} ({pairs})\"",
        explain: [
          "<code>*nums</code> packs positional arguments into a tuple, and <code>**attrs</code> packs keyword arguments into a dictionary."
        ]
      }
    },
    variant: {
      title: "Call Wrapper with Argument Forwarding",
      prompt: "Write <code>apply_twice(fn, *args, **kwargs)</code> that forwards all arguments to <code>fn</code> twice and returns a tuple of both results.",
      specs: [
        "Accept a function <code>fn</code> followed by arbitrary positional and keyword arguments.",
        "Call <code>fn</code> twice with those exact arguments and return <code>(first_result, second_result)</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "apply_twice(round, 3.14159, ndigits=2)", output: "(3.14, 3.14)" }
      ],
      tests: [
        {
          label: "Forwards positional and keyword arguments cleanly",
          testCode: "def tag(x, prefix='v'): return f'{prefix}{x}'\n_result = apply_twice(tag, 7, prefix='r')",
          expectedReturnPy: "('r7', 'r7')"
        },
        {
          label: "Calls fn twice rather than once",
          testCode: "calls = []\ndef bump(k): calls.append(k); return len(calls)\n_result = apply_twice(bump, 'a')",
          expectedReturnPy: "(1, 2)"
        }
      ],
      astConstraints: [],
      hints: [
        "Pack arguments in the header with <code>*args, **kwargs</code> and unpack them into each call with <code>fn(*args, **kwargs)</code>."
      ],
      solution: {
        code: "def apply_twice(fn, *args, **kwargs):\n    return (fn(*args, **kwargs), fn(*args, **kwargs))",
        explain: [
          "Combining packing in <code>def</code> with unpacking in the call lets wrapper functions forward any signature."
        ]
      }
    }
  },

  /* ------------------------------------------------------------------ 1.7 */
  {
    id: "s2-1.7",
    chapterId: "s2-ch1",
    number: "1.7",
    title: "collections: Counter & defaultdict",
    pin: "<code>from collections import Counter, defaultdict</code> · <code>Counter(seq).most_common(n)</code> · <code>defaultdict(list)</code>",
    body: [
      {
        type: "p",
        html: "In Stage 1 Chapter 6, counting items meant writing <code>counts[k] = counts.get(k, 0) + 1</code>, and grouping items meant checking <code>if k not in groups: groups[k] = []</code> on every loop pass."
      },
      {
        type: "p",
        html: "Python's standard library <code>collections</code> module gives you two specialized dictionaries built for those exact patterns. First, <code>Counter(sequence)</code> counts every element in one step, returns <code>0</code> for missing keys instead of raising <code>KeyError</code>, and provides <code>.most_common(n)</code>:"
      },
      {
        type: "code",
        code: "from collections import Counter\n\nstars = [\"G\", \"M\", \"M\", \"K\", \"M\", \"G\", \"A\"]\ncounts = Counter(stars)\nprint(counts)\nprint(\"Top 2:\", counts.most_common(2))\nprint(\"O-type count:\", counts[\"O\"])   # missing key -> 0, no KeyError"
      },
      { type: "break" },
      {
        type: "p",
        html: "For grouping items into lists or sets, use <code>defaultdict(factory)</code>. Pass a zero-argument <strong>factory function</strong> (such as <code>list</code>, <code>set</code>, or <code>int</code>—without parentheses) so Python creates a fresh default container the first time a missing key is accessed:"
      },
      {
        type: "code",
        code: "from collections import defaultdict\n\nwords = [\"Mars\", \"moon\", \"Venus\", \"Mercury\"]\ngroups = defaultdict(list)\nfor w in words:\n    groups[w[0].lower()].append(w)   # creates [] automatically on first sight\nprint(dict(groups))"
      },
      { type: "break" },
      {
        type: "p",
        html: "Watch one subtle detail with <code>defaultdict</code>: simply reading <code>groups[\"z\"]</code> with square brackets inserts <code>\"z\": []</code> into the dictionary. To check whether a key exists without modifying the dictionary, use <code>\"z\" in groups</code> or <code>groups.get(\"z\")</code>."
      },
      {
        type: "predict",
        question: "What does this print?",
        code: "from collections import defaultdict\nd = defaultdict(int)\nd[\"a\"] += 1\n_ = d[\"missing\"]\nprint(sorted(d.keys()))",
        options: [
          "['a', 'missing']",
          "['a']",
          "['a', 'missing', 0]",
          "Error"
        ],
        correctIndex: 0,
        explanation: "Accessing <code>d[\"missing\"]</code> calls <code>int()</code> (producing <code>0</code>) and stores <code>\"missing\": 0</code> inside <code>d</code>."
      }
    ],
    task: {
      title: "Log Frequency & Grouping",
      prompt: "Write two helpers using <code>Counter</code> and <code>defaultdict</code> to summarize event logs.",
      specs: [
        "Define <code>top_words(text, n)</code> returning a list of the <code>n</code> most frequent lowercase words in <code>text</code> as <code>(word, count)</code> tuples (whitespace-separated).",
        "Define <code>group_by_length(words)</code> returning a plain <code>dict</code> mapping each word's length to the list of words with that length, preserving input order."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "top_words('red blue red green red blue', 2)", output: "[('red', 3), ('blue', 2)]" },
        { input: "group_by_length(['sun', 'mars', 'io', 'moon'])", output: "{3: ['sun'], 4: ['mars', 'moon'], 2: ['io']}" }
      ],
      tests: [
        {
          label: "top_words counts case-insensitively",
          call: "top_words",
          args: ["Star star planet star moon planet", 2],
          expectedReturnPy: "[('star', 3), ('planet', 2)]"
        },
        {
          label: "group_by_length returns a plain dict preserving order",
          testCode: "out = group_by_length(['sun', 'mars', 'io', 'moon'])\n_result = (type(out) is dict, out)",
          expectedReturnPy: "(True, {3: ['sun'], 4: ['mars', 'moon'], 2: ['io']})"
        },
        {
          label: "Empty inputs handled cleanly",
          testCode: "_result = (top_words('', 3), group_by_length([]))",
          expectedReturnPy: "([], {})"
        }
      ],
      astConstraints: [
        { kind: "require_call", name: "Counter", message: "Use Counter in top_words." },
        { kind: "require_call", name: "defaultdict", message: "Use defaultdict in group_by_length." }
      ],
      hints: [
        "<code>Counter(text.lower().split()).most_common(n)</code> solves <code>top_words</code> in one line.",
        "Build groups with <code>defaultdict(list)</code>, then wrap the result in <code>dict(groups)</code> when returning."
      ],
      solution: {
        code: "from collections import Counter, defaultdict\n\n\ndef top_words(text, n):\n    return Counter(text.lower().split()).most_common(n)\n\n\ndef group_by_length(words):\n    groups = defaultdict(list)\n    for word in words:\n        groups[len(word)].append(word)\n    return dict(groups)",
        explain: [
          "Converting <code>defaultdict</code> back with <code>dict(groups)</code> prevents callers from accidentally creating empty entries later."
        ]
      }
    },
    variant: {
      title: "Check Anagrams with Counter",
      prompt: "Write <code>are_anagrams(a, b)</code> returning <code>True</code> if two strings contain the exact same letters with the same counts (ignoring spaces and letter case).",
      specs: [
        "Ignore spaces and capitalization when comparing <code>a</code> and <code>b</code>.",
        "Return <code>True</code> if both strings have identical character frequencies, else <code>False</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "are_anagrams('Astronomer', 'Moon starer')", output: "True" }
      ],
      tests: [
        { label: "Astronomer / Moon starer -> True", call: "are_anagrams", args: ["Astronomer", "Moon starer"], expectedReturn: true },
        { label: "Different letter counts -> False", call: "are_anagrams", args: ["aab", "abb"], expectedReturn: false },
        { label: "Empty strings -> True", call: "are_anagrams", args: ["  ", ""], expectedReturn: true }
      ],
      astConstraints: [
        { kind: "require_call", name: "Counter", message: "Use Counter to compare character counts." }
      ],
      hints: [
        "Remove spaces and lowercase each string with <code>s.lower().replace(\" \", \"\")</code>, then compare two <code>Counter</code> objects with <code>==</code>."
      ],
      solution: {
        code: "from collections import Counter\n\n\ndef are_anagrams(a, b):\n    clean_a = a.lower().replace(\" \", \"\")\n    clean_b = b.lower().replace(\" \", \"\")\n    return Counter(clean_a) == Counter(clean_b)",
        explain: [
          "Two <code>Counter</code> objects are equal when every key has the same count, avoiding O(n log n) sorting."
        ]
      }
    }
  },

  /* ------------------------------------------------------------------ 1.8 */
  {
    id: "s2-1.8",
    chapterId: "s2-ch1",
    number: "1.8",
    title: "Recursion (Revisiting 24-Point)",
    pin: "Base case stops recursion · recursive step strictly shrinks input · each call has its own local frame",
    body: [
      {
        type: "p",
        html: "Some problems contain smaller copies of the exact same problem—such as folders inside folders, lists inside lists, or combining 4 cards into 3 cards and then 2."
      },
      {
        type: "p",
        html: "A <strong>recursive function</strong> solves such problems by calling itself on a smaller input. Remember from Stage 1 that every function call gets its own private local frame: the outer call pauses until the inner call returns, then resumes:"
      },
      {
        type: "code",
        code: "def factorial(n):\n    print(\"  \" * (4 - n) + f\"enter factorial({n})\")\n    if n <= 1:                      # base case: stops immediately\n        return 1\n    ans = n * factorial(n - 1)      # recursive step: shrinks n\n    print(\"  \" * (4 - n) + f\"return {ans}\")\n    return ans\n\nprint(\"Result:\", factorial(4))"
      },
      { type: "break" },
      {
        type: "p",
        html: "Every working recursion has two parts: a <strong>base case</strong> that returns directly without calling itself, and a <strong>recursive step</strong> that moves strictly closer to that base case. Missing the base case causes infinite calls until Python raises <code>RecursionError</code>."
      },
      {
        type: "p",
        html: "Recursion shines when nesting depth is unknown in advance—for instance, summing numbers inside arbitrarily nested lists, where you cannot know how many <code>for</code> loops to nest (built-in <code>isinstance(item, (int, float))</code> checks whether <code>item</code> is a number):"
      },
      {
        type: "code",
        code: "def nested_sum(item):\n    if isinstance(item, (int, float)):\n        return item\n    return sum(nested_sum(child) for child in item)\n\nprint(nested_sum([1, [2, [3, 4]], 5]))"
      },
      { type: "break" },
      {
        type: "p",
        html: "Trace the order in which paused calls finish as the call stack unwinds:"
      },
      {
        type: "predict",
        question: "What does this print?",
        code: "def echo(n):\n    if n == 0:\n        return\n    echo(n - 1)\n    print(n)\n\necho(3)",
        options: ["1\n2\n3", "3\n2\n1", "0\n1\n2\n3", "3"],
        correctIndex: 0,
        explanation: "<code>echo(3)</code> pauses before printing to call <code>echo(2)</code>, which calls <code>echo(1)</code>, which calls <code>echo(0)</code>. As calls unwind, <code>1</code> prints first, then <code>2</code>, then <code>3</code>."
      },
      { type: "break" },
      {
        type: "p",
        html: "Now revisit Stage 1's 24-Point solver. There, 4 cards forced you to hardcode 5 parenthesization shapes and 3 nested operator loops—and the code broke on 5 cards."
      },
      {
        type: "p",
        html: "Recursively, the rule fits in one sentence. Pick any two numbers <code>a</code> and <code>b</code>, combine them into one value <code>v</code> using <code>+</code>, <code>-</code>, <code>*</code>, or <code>/</code>, and ask whether the smaller list <code>rest + [v]</code> can reach 24:"
      },
      {
        type: "code",
        code: "def can_make_24(nums):\n    if len(nums) == 1:\n        return abs(nums[0] - 24) < 1e-6\n    for i in range(len(nums)):\n        for j in range(len(nums)):\n            if i == j:\n                continue\n            rest = [nums[k] for k in range(len(nums)) if k != i and k != j]\n            a, b = nums[i], nums[j]\n            candidates = [a + b, a - b, a * b]\n            if abs(b) > 1e-9:\n                candidates.append(a / b)\n            if any(can_make_24(rest + [v]) for v in candidates):\n                return True\n    return False\n\nprint(\"[3,3,8,8]:\", can_make_24([3, 3, 8, 8]), \"| [1,1,1,1]:\", can_make_24([1, 1, 1, 1]))\nprint(\"3 cards [4, 5, 4]:\", can_make_24([4, 5, 4]))"
      }
    ],
    task: {
      title: "Recursive Target-Number Solver",
      prompt: "Generalize the recursive 24-Point idea to any list length and any target number.",
      specs: [
        "Define <code>can_make(nums, target)</code> taking a non-empty list of numbers and a numeric <code>target</code>.",
        "Return <code>True</code> if all numbers in <code>nums</code> can be combined (each used once) with <code>+</code>, <code>-</code>, <code>*</code>, <code>/</code> and any parenthesization to equal <code>target</code> within <code>1e-6</code>; otherwise return <code>False</code>.",
        "Must work for any list length from 1 to 5 (including fractions like <code>[3, 3, 8, 8]</code> for target <code>24</code>) without dividing by zero."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "can_make([3, 3, 8, 8], 24)", output: "True" },
        { input: "can_make([2, 3, 5], 25)", output: "True" },
        { input: "can_make([1, 1, 1, 1], 24)", output: "False" }
      ],
      tests: [
        { label: "Fraction 24-Point hand [3, 3, 8, 8] -> 24", call: "can_make", args: [[3, 3, 8, 8], 24], expectedReturn: true },
        { label: "Unsolvable [1, 1, 1, 1] -> 24", call: "can_make", args: [[1, 1, 1, 1], 24], expectedReturn: false },
        { label: "3 numbers [2, 3, 5] -> 25 ((2 + 3) * 5)", call: "can_make", args: [[2, 3, 5], 25], expectedReturn: true },
        { label: "Single number base case", testCode: "_result = (can_make([7], 7), can_make([7], 8))", expectedReturnPy: "(True, False)" },
        { label: "5 numbers [1, 2, 3, 4, 5] -> 100", call: "can_make", args: [[1, 2, 3, 4, 5], 100], expectedReturn: true }
      ],
      astConstraints: [
        { kind: "require_call", name: "can_make", message: "Solve this recursively by calling can_make() on smaller lists." }
      ],
      hints: [
        "Base case: when <code>len(nums) == 1</code>, return <code>abs(nums[0] - target) &lt; 1e-6</code>.",
        "Pick ordered pairs <code>(i, j)</code> with <code>i != j</code> so non-commutative <code>a - b</code> and <code>a / b</code> are both tried in either direction.",
        "Build <code>rest</code> from all indices except <code>i</code> and <code>j</code>, guard <code>abs(b) &gt; 1e-9</code> before dividing, and recurse on <code>rest + [v]</code>."
      ],
      solution: {
        code: "def can_make(nums, target):\n    if len(nums) == 1:\n        return abs(nums[0] - target) < 1e-6\n    for i in range(len(nums)):\n        for j in range(len(nums)):\n            if i == j:\n                continue\n            rest = [nums[k] for k in range(len(nums)) if k != i and k != j]\n            a, b = nums[i], nums[j]\n            candidates = [a + b, a - b, a * b]\n            if abs(b) > 1e-9:\n                candidates.append(a / b)\n            for v in candidates:\n                if can_make(rest + [v], target):\n                    return True\n    return False",
        explain: [
          "Each recursive call shrinks the list by 1, covering every valid parenthesization automatically for any number of cards."
        ]
      }
    },
    variant: {
      title: "Flatten Arbitrarily Nested Lists",
      prompt: "Write <code>flatten(items)</code> that turns a list nested to any depth into a single flat list.",
      specs: [
        "Return a new flat list containing every non-list element in left-to-right order.",
        "Handle empty lists and deeply nested sublists without mutating the input."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "flatten([1, [2, [3, 4], []], 5])", output: "[1, 2, 3, 4, 5]" }
      ],
      tests: [
        { label: "Deeply nested integers", call: "flatten", args: [[1, [2, [3, 4], []], 5]], expectedReturn: [1, 2, 3, 4, 5], checkUnmutated: true },
        { label: "Strings and mixed nesting", call: "flatten", args: [[["a"], "b", [["c", "d"]]]], expectedReturn: ["a", "b", "c", "d"], checkUnmutated: true },
        { label: "Empty nested lists -> []", call: "flatten", args: [[[], [[]]]], expectedReturn: [] }
      ],
      astConstraints: [
        { kind: "require_call", name: "flatten", message: "Use recursion by calling flatten() on nested sublists." }
      ],
      hints: [
        "Loop through <code>items</code>: if <code>isinstance(x, list)</code>, extend your result with <code>flatten(x)</code>; otherwise append <code>x</code>."
      ],
      solution: {
        code: "def flatten(items):\n    out = []\n    for x in items:\n        if isinstance(x, list):\n            out.extend(flatten(x))\n        else:\n            out.append(x)\n    return out",
        explain: [
          "Recursion handles any nesting depth with one small function instead of fixed nested loops."
        ]
      }
    }
  },

  /* ------------------------------------------------------------------ 1.9 */
  {
    id: "s2-1.9",
    chapterId: "s2-ch1",
    number: "1.9",
    title: "Docstrings, Type Hints & Hidden State Bugs",
    body: [
      {
        type: "p",
        html: "Once a file grows past 50 lines, you cannot keep every function's body in your head. Two lightweight features document a function's contract right at its header: a <strong>docstring</strong> (a triple-quoted string on line 1, stored in <code>fn.__doc__</code>) and <strong>type hints</strong> (<code>mass_kg: float</code>, <code>-&gt; float</code>)."
      },
      {
        type: "p",
        html: "Python does not reject mismatched types at runtime—it stores type hints as metadata in <code>fn.__annotations__</code> for humans, editors, and tools like <code>@dataclass</code> (covered in Chapter 3):"
      },
      {
        type: "code",
        code: "def kinetic_energy(mass_kg: float, speed_ms: float) -> float:\n    \"\"\"Return translational kinetic energy in joules.\"\"\"\n    return 0.5 * mass_kg * speed_ms ** 2\n\nprint(kinetic_energy(2.0, 3.0))\nprint(\"Doc:\", kinetic_energy.__doc__)\nprint(\"Annotations:\", kinetic_energy.__annotations__)"
      },
      { type: "break" },
      {
        type: "p",
        html: "Next, two bugs that catch nearly every Python programmer once their functions handle mutable data. First: in Python, <code>def</code> is an executable statement that runs once when your file loads."
      },
      {
        type: "p",
        html: "At that moment, Python evaluates every default argument once and stores those objects inside <code>func.__defaults__</code>. If a default is a mutable list like <code>history=[]</code>, every call that omits it mutates that same stored list:"
      },
      {
        type: "code",
        code: "def buggy_log(event, history=[]):\n    history.append(event)\n    return history\n\nprint(\"Before calls:\", buggy_log.__defaults__)\nbuggy_log(\"start\")\nprint(\"After 1 call:\", buggy_log.__defaults__)\nprint(\"2nd call returns:\", buggy_log(\"stop\"))"
      },
      { type: "break" },
      {
        type: "p",
        html: "To avoid sharing state across calls, use immutable <code>None</code> as the default and create a fresh list inside the function body whenever the argument is <code>None</code>. Check the buggy version below:"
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
        explanation: "The single list created when <code>def</code> ran persists inside <code>log_event.__defaults__</code>, so the second call appends to it and returns <code>['start', 'stop']</code>."
      },
      { type: "break" },
      {
        type: "p",
        html: "The second hidden-state bug happens when copying nested containers. A Python list cell stores the <strong>memory address</strong> pointing to each item rather than the item itself, so <code>orig.copy()</code> creates a new outer list of those same addresses."
      },
      {
        type: "p",
        html: "For a 2D list <code>[[1, 2], [3, 4]]</code>, both outer lists still point to the same two inner rows—editing <code>shallow[0][0]</code> mutates <code>orig[0][0]</code>. Calling <code>copy.deepcopy(orig)</code> copies every nested container at every depth:"
      },
      {
        type: "code",
        code: "import copy\n\norig = [[1, 2], [3, 4]]\nshallow = orig.copy()\ndeep = copy.deepcopy(orig)\nprint(\"Same inner row? shallow:\", shallow[0] is orig[0], \"| deep:\", deep[0] is orig[0])\nshallow[0][0] = 99\ndeep[1][1] = -1\nprint(\"orig:\", orig, \"| deep:\", deep)"
      }
    ],
    task: {
      title: "Fix Two Hidden State Bugs",
      prompt: "The starter code leaks state across calls in <code>record_reading</code> and mutates the caller's nested grid in <code>patch_grid</code>. Fix both bugs.",
      specs: [
        "<code>record_reading(value, log=None)</code> appends <code>value</code> to <code>log</code> (or to a new list when <code>log</code> is omitted) and returns that list. Repeated calls without <code>log</code> must stay independent.",
        "<code>patch_grid(grid, row, col, value)</code> returns a new 2D list with position <code>(row, col)</code> set to <code>value</code> while leaving the caller's <code>grid</code> untouched."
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
        "In <code>record_reading</code>, change <code>log=[]</code> to <code>log=None</code>, then initialize <code>log = []</code> inside the body when <code>log is None</code>.",
        "In <code>patch_grid</code>, use <code>copy.deepcopy(grid)</code> after importing <code>copy</code>."
      ],
      solution: {
        code: "import copy\n\n\ndef record_reading(value, log=None):\n    if log is None:\n        log = []\n    log.append(value)\n    return log\n\n\ndef patch_grid(grid, row, col, value):\n    out = copy.deepcopy(grid)\n    out[row][col] = value\n    return out",
        explain: [
          "Using <code>None</code> gives every call without an explicit list its own fresh list.",
          "<code>copy.deepcopy(grid)</code> duplicates both the outer list and every inner row."
        ]
      }
    },
    variant: {
      title: "Safe Config Override",
      prompt: "Write <code>with_setting(config, section, key, value)</code> returning an updated copy of a nested configuration dictionary without mutating the original.",
      specs: [
        "<code>config</code> maps section names to inner dictionaries of settings.",
        "Return a new nested dictionary where <code>result[section][key] == value</code> (creating the section if it does not yet exist).",
        "Leave <code>config</code> and all of its inner dictionaries unchanged."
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
        "Start with <code>out = copy.deepcopy(config)</code> so nested dictionaries are isolated.",
        "If <code>section not in out</code>, assign <code>out[section] = {}</code> before setting <code>out[section][key] = value</code>."
      ],
      solution: {
        code: "import copy\n\n\ndef with_setting(config, section, key, value):\n    out = copy.deepcopy(config)\n    if section not in out:\n        out[section] = {}\n    out[section][key] = value\n    return out",
        explain: [
          "<code>copy.deepcopy</code> isolates all nested dicts so updating a key never leaks into the caller's config."
        ]
      }
    }
  },

  /* ------------------------------------------------------------------ 1.10 */
  {
    id: "s2-1.10",
    chapterId: "s2-ch1",
    number: "1.10",
    title: "Chapter 1 Review",
    body: [],
    task: {
      title: "Ranked Experiment Leaderboard",
      prompt: "Combine parallel lists of trials, filter out invalid runs, and produce a ranked summary.",
      specs: [
        "Define <code>rank_trials(names, efficiencies)</code> taking two parallel lists.",
        "Keep only trials whose efficiency is strictly between <code>0</code> and <code>100</code>.",
        "Order kept trials from highest efficiency to lowest, breaking ties alphabetically by name.",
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
        "Use <code>enumerate(..., start=1)</code> to format the numbered strings."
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
      prompt: "Build a dictionary mapping each unique long word in a sentence to its length, excluding optional stop words.",
      specs: [
        "Define <code>word_lengths(sentence, stop_words=None)</code>.",
        "Split <code>sentence</code> on whitespace, lowercase each word, and keep words with length at least 4 that are not in <code>stop_words</code> (compared case-insensitively).",
        "Return <code>{word: len(word)}</code>; repeated calls without <code>stop_words</code> must stay independent."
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
          args: ["The bright star is a bright beacon", ["Bright"]],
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
        "Normalize <code>stop_words</code> into a lowercased <code>set</code> when provided, or <code>set()</code> when <code>None</code>.",
        "Build the result with a dict comprehension over <code>sentence.lower().split()</code>."
      ],
      solution: {
        code: "def word_lengths(sentence, stop_words=None):\n    blocked = {w.lower() for w in stop_words} if stop_words is not None else set()\n    return {\n        w: len(w)\n        for w in sentence.lower().split()\n        if len(w) >= 4 and w not in blocked\n    }",
        explain: [
          "Converting <code>stop_words</code> to a set makes membership checks O(1) and keeps the default argument safe."
        ]
      }
    }
  }
];
