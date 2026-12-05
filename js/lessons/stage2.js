/* Stage 2 lessons built so far: Ch 1 Writing Python Concisely (1.1–1.3), Ch 2 Files & Data Formats (2.1–2.2) */

export const S2_LESSONS = [
  {
    id: "s2-1.1",
    chapterId: "s2-ch1",
    number: "1.1",
    title: "List Comprehensions",
    pin: "<code>[expr for x in items]</code> · <code>[expr for x in items if condition]</code>",
    body: [
      {
        type: "p",
        html: "<strong>Why another way to build lists?</strong> Science code turns one list into another all the time: convert every temperature, square every measurement, keep only the bright stars. With the tools from Stage 1, this takes an empty list, a loop and <code>.append()</code>:"
      },
      {
        type: "code",
        code: "celsius = [-10, 0, 25]\nkelvin = []\nfor c in celsius:\n    kelvin.append(c + 273)   # 273.15, rounded to keep the output short\nprint(kelvin)"
      },
      {
        type: "break"
      },
      {
        type: "p",
        html: "A <strong>list comprehension</strong> writes the same loop in one line: <code>[c + 273 for c in celsius]</code>. Read it from left to right: the value <code>c + 273</code>, for each <code>c</code> in <code>celsius</code>."
      },
      {
        type: "p",
        html: "Python runs the loop for you and collects every result into a new list. The original list is not changed:"
      },
      {
        type: "code",
        code: "celsius = [-10, 0, 25]\nkelvin = [c + 273 for c in celsius]\nsquares = [n ** 2 for n in range(1, 6)]\nprint(kelvin)\nprint(squares)\nprint(celsius)"
      },
      {
        type: "break"
      },
      {
        type: "p",
        html: "To keep only some items, add <code>if</code> at the end: <code>[x for x in values if x &gt; 0]</code>. For each item, Python tests the condition first. Only the items that pass go through the expression and into the new list."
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
        explanation: "<code>range(5)</code> gives 0 to 4. The condition keeps the even numbers 0, 2 and 4, and the expression squares them: 0, 4, 16."
      }
    ],
    task: {
      title: "Temperature Lists",
      prompt: "Use list comprehensions to convert a list of Celsius readings and to pick out the warm ones.",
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
        {
          input: null,
          output: "[23.0, 54.5, 86.0, 64.4, 9.5]\n[30.0, 18.0]"
        }
      ],
      tests: [
        {
          label: "Converted and filtered lists",
          expected: "[23.0, 54.5, 86.0, 64.4, 9.5]\n[30.0, 18.0]",
          expectedVars: {
            temps_f: [
              23.0,
              54.5,
              86.0,
              64.4,
              9.5
            ],
            warm: [
              30.0,
              18.0
            ]
          }
        }
      ],
      astConstraints: [
        {
          kind: "require_node",
          node: "ListComp",
          message: "Build the lists with list comprehensions."
        }
      ],
      hints: [
        "The conversion has the shape <code>[expression for c in temps_c]</code>.",
        "The filter keeps <code>c</code> itself, so its expression is just <code>c</code>: <code>[c for c in temps_c if ...]</code>."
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
        {
          input: null,
          output: "['MARS', 'VENUS', 'EARTH']"
        }
      ],
      tests: [
        {
          label: "Filtered and upper-cased",
          expected: "['MARS', 'VENUS', 'EARTH']",
          expectedVars: {
            long_names: [
              "MARS",
              "VENUS",
              "EARTH"
            ]
          }
        }
      ],
      astConstraints: [
        {
          kind: "require_node",
          node: "ListComp",
          message: "Use a list comprehension."
        }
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
        html: "<strong>Why <code>enumerate</code>?</strong> Sometimes you need each item and also its position, for example to print a numbered list. <code>enumerate(items)</code> gives the loop one pair at a time: <code>(0, first_item)</code>, then <code>(1, second_item)</code>, and so on."
      },
      {
        type: "p",
        html: "You unpack each pair into two names, as with tuple unpacking in Stage 1. <code>start=1</code> makes the count begin at 1:"
      },
      {
        type: "code",
        code: "planets = [\"Mercury\", \"Venus\", \"Earth\"]\nfor i, name in enumerate(planets, start=1):\n    print(i, name)"
      },
      {
        type: "break"
      },
      {
        type: "p",
        html: "<strong>Why <code>zip</code>?</strong> Data often comes as separate lists whose positions belong together, such as names in one list and distances in another. <code>zip(a, b)</code> pairs the first item of <code>a</code> with the first item of <code>b</code>, the second with the second, and so on."
      },
      {
        type: "code",
        code: "names = [\"Mercury\", \"Venus\", \"Earth\"]\ndistances = [0.39, 0.72, 1.00]\nfor name, d in zip(names, distances):\n    print(name, d, \"AU\")"
      },
      {
        type: "break"
      },
      {
        type: "p",
        html: "When the lists have different lengths, <code>zip</code> stops as soon as the shorter one runs out. <code>list(...)</code> collects the pairs into a list so they can be printed together:"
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
        explanation: "The second list has only two items, so <code>zip</code> makes two pairs. <code>\"c\"</code> has no partner and is left out, without an error."
      }
    ],
    task: {
      title: "Kepler's Third Law",
      prompt: "For planets orbiting the Sun, Kepler's third law gives the orbital period <code>T = a ** 1.5</code>, with <code>T</code> in years and the orbit's semi-major axis <code>a</code> in AU. Pair each planet with its orbit and print its period.",
      specs: [
        "Start with <code>planets = [\"Mercury\", \"Venus\", \"Earth\", \"Mars\"]</code> and <code>a_au = [0.39, 0.72, 1.00, 1.52]</code>.",
        "Loop over both lists together with <code>zip</code>.",
        "For each planet print <code>&lt;name&gt;: &lt;T&gt; yr</code>, with <code>T</code> to 2 decimal places."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        {
          input: null,
          output: "Mercury: 0.24 yr\nVenus: 0.61 yr\nEarth: 1.00 yr\nMars: 1.87 yr"
        }
      ],
      tests: [
        {
          label: "Four planets",
          expected: "Mercury: 0.24 yr\nVenus: 0.61 yr\nEarth: 1.00 yr\nMars: 1.87 yr"
        }
      ],
      astConstraints: [
        {
          kind: "require_call",
          name: "zip",
          message: "Use zip() to loop over both lists together."
        }
      ],
      hints: [
        "Unpack each pair in the loop header: <code>for name, a in zip(planets, a_au):</code>.",
        "<code>f\"{a ** 1.5:.2f}\"</code> computes and formats the period in one place."
      ],
      solution: {
        code: "planets = [\"Mercury\", \"Venus\", \"Earth\", \"Mars\"]\na_au = [0.39, 0.72, 1.00, 1.52]\nfor name, a in zip(planets, a_au):\n    period = a ** 1.5\n    print(f\"{name}: {period:.2f} yr\")",
        explain: [
          "<code>a ** 1.5</code> is a<sup>3/2</sup>, the same as <code>(a ** 3) ** 0.5</code>, which is Kepler's T<sup>2</sup> = a<sup>3</sup> solved for T."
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
        {
          input: null,
          output: "1. Lin\n2. Ada\n3. Kai\n4. Noor"
        }
      ],
      tests: [
        {
          label: "Numbered from 1",
          expected: "1. Lin\n2. Ada\n3. Kai\n4. Noor"
        }
      ],
      astConstraints: [
        {
          kind: "require_call",
          name: "enumerate",
          message: "Use enumerate() for the numbering."
        }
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
    pin: "<code>sorted(items, key=lambda x: x[1])</code> · <code>reverse=True</code> · <code>max(items, key=...)</code>",
    body: [
      {
        type: "p",
        html: "<code>sorted()</code> puts numbers and strings in their natural order. A list of <code>(name, distance)</code> tuples, though, gets sorted by name, because Python compares tuples starting from their first element."
      },
      {
        type: "p",
        html: "To sort by distance instead, give <code>sorted()</code> a <code>key</code>: a function that receives one item and returns the value to compare. Note that <code>key=distance</code> has no parentheses, because you pass the function itself and <code>sorted()</code> calls it once per item."
      },
      {
        type: "code",
        code: "stars = [(\"Vega\", 25.0), (\"Sirius\", 8.6), (\"Altair\", 16.7)]\n\ndef distance(star):\n    return star[1]\n\nprint(sorted(stars))\nprint(sorted(stars, key=distance))"
      },
      {
        type: "break"
      },
      {
        type: "p",
        html: "Writing a whole <code>def</code> for a one-line function is long, so Python has <code>lambda</code>. <code>lambda star: star[1]</code> creates the same function right where you need it, without a name. The value after the colon is returned automatically."
      },
      {
        type: "p",
        html: "<code>reverse=True</code> sorts from largest to smallest, and <code>max()</code> and <code>min()</code> accept a <code>key</code> as well:"
      },
      {
        type: "code",
        code: "stars = [(\"Vega\", 25.0), (\"Sirius\", 8.6), (\"Altair\", 16.7)]\nprint(sorted(stars, key=lambda star: star[1], reverse=True))\nprint(max(stars, key=lambda star: star[1]))"
      },
      {
        type: "break"
      },
      {
        type: "p",
        html: "<code>key</code> can also be a built-in function. With <code>key=len</code>, strings are compared by their length:"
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
        explanation: "The lengths are 4, 3 and 6, so the order is fig, kiwi, banana. Without <code>key</code>, the words would be sorted alphabetically, which gives the second option."
      }
    ],
    task: {
      title: "Nearest Stars",
      prompt: "Print the three stars closest to the Sun from a small list.",
      specs: [
        "Start with <code>stars = [(\"Sirius\", 8.6), (\"Alpha Centauri\", 4.37), (\"Barnard's Star\", 5.96), (\"Proxima Centauri\", 4.24), (\"Wolf 359\", 7.86)]</code>, where each number is the distance in light-years.",
        "Sort by distance with <code>sorted(..., key=lambda ...)</code> and keep the first three.",
        "Print each as <code>&lt;name&gt;: &lt;distance&gt; ly</code>, nearest first."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        {
          input: null,
          output: "Proxima Centauri: 4.24 ly\nAlpha Centauri: 4.37 ly\nBarnard's Star: 5.96 ly"
        }
      ],
      tests: [
        {
          label: "Three nearest, in order",
          expected: "Proxima Centauri: 4.24 ly\nAlpha Centauri: 4.37 ly\nBarnard's Star: 5.96 ly"
        }
      ],
      astConstraints: [
        {
          kind: "require_call",
          name: "sorted",
          message: "Use sorted() with a key."
        }
      ],
      hints: [
        "The key returns the distance: <code>key=lambda star: star[1]</code>.",
        "Slicing with <code>[:3]</code> keeps the first three items of the sorted list."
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
      prompt: "Use <code>key=len</code> with <code>max()</code> and with <code>sorted()</code>.",
      specs: [
        "Start with <code>words = [\"comet\", \"sun\", \"asteroid\", \"moon\"]</code>.",
        "Line 1: print the longest word, found with <code>max()</code>.",
        "Line 2: print the list sorted from longest to shortest."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        {
          input: null,
          output: "asteroid\n['asteroid', 'comet', 'moon', 'sun']"
        }
      ],
      tests: [
        {
          label: "Longest word and sorted list",
          expected: "asteroid\n['asteroid', 'comet', 'moon', 'sun']"
        }
      ],
      astConstraints: [
        {
          kind: "require_call",
          name: "max",
          message: "Find the longest word with max()."
        }
      ],
      hints: [
        "<code>max(words, key=len)</code> compares the words by length.",
        "For longest first, add <code>reverse=True</code> to <code>sorted()</code>."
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
    id: "s2-2.1",
    chapterId: "s2-ch2",
    number: "2.1",
    title: "Reading Files & CSV Data",
    pin: "<code>with open(\"data.csv\") as f:</code> · <code>f.readline()</code> · <code>for line in f:</code> · <code>line.strip().split(\",\")</code>",
    body: [
      {
        type: "p",
        html: "<strong>Why read files?</strong> Real data, such as a star catalog or a series of lab measurements, is stored in files instead of being typed into your code. <code>with open(\"planets.txt\") as f:</code> opens a file and gives it the name <code>f</code>. When the indented block ends, Python closes the file for you."
      },
      {
        type: "p",
        html: "<code>for line in f:</code> reads one line at a time as a <code>str</code>. Each line still ends with a newline character, which <code>.strip()</code> removes. This page has a file <code>planets.txt</code> with three lines:"
      },
      {
        type: "code",
        code: "with open(\"planets.txt\") as f:\n    for line in f:\n        name = line.strip()\n        print(name, len(name))",
        files: {
          "planets.txt": "Mercury\nVenus\nEarth\n"
        }
      },
      {
        type: "break"
      },
      {
        type: "p",
        html: "A <strong>CSV file</strong> (comma-separated values) stores a table as plain text. Each line is one row, commas separate the columns, and the first line usually holds the column names."
      },
      {
        type: "p",
        html: "Read the header once with <code>f.readline()</code>; the <code>for</code> loop then continues from the next line. Split each row with <code>.split(\",\")</code>, and convert numbers with <code>float()</code>, because everything read from a file is text:"
      },
      {
        type: "code",
        code: "with open(\"stars.csv\") as f:\n    header = f.readline()\n    for line in f:\n        parts = line.strip().split(\",\")\n        name = parts[0]\n        distance = float(parts[1])\n        print(f\"{name} is {distance} light-years away\")",
        files: {
          "stars.csv": "name,distance_ly\nSirius,8.6\nVega,25.0\nAltair,16.7\n"
        }
      },
      {
        type: "break"
      },
      {
        type: "p",
        html: "A common mistake with file data is forgetting the conversion. Here the value is still a string:"
      },
      {
        type: "predict",
        question: "What does this print?",
        code: "line = \"Vega,25.0\\n\"\nparts = line.strip().split(\",\")\nprint(parts[1] * 2)",
        options: [
          "50.0",
          "25.025.0",
          "Error",
          "Vega,25.0Vega,25.0"
        ],
        correctIndex: 1,
        explanation: "<code>parts[1]</code> is the string <code>\"25.0\"</code>, and <code>* 2</code> on a string repeats it. <code>float(parts[1]) * 2</code> gives <code>50.0</code>."
      }
    ],
    task: {
      title: "Average Lab Reading",
      prompt: "The file <code>readings.csv</code> holds temperature measurements taken during an experiment. Report how many there are and their average.",
      specs: [
        "Open <code>readings.csv</code> with <code>with open(...)</code>. Its first line is the header <code>time_s,temp_c</code>.",
        "For every other line, take the second column as a <code>float</code>.",
        "Print <code>Readings: &lt;n&gt;</code> on line 1 and <code>Average: &lt;value&gt; C</code> on line 2, with the average to 2 decimal places.",
        "Your code must work for any number of rows, since Check uses a different file too."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        {
          input: null,
          output: "Readings: 4\nAverage: 26.00 C"
        }
      ],
      tests: [
        {
          label: "Four readings",
          files: {
            "readings.csv": "time_s,temp_c\n0,20.0\n30,24.5\n60,28.0\n90,31.5\n"
          },
          expected: "Readings: 4\nAverage: 26.00 C"
        },
        {
          label: "A different file with two readings",
          files: {
            "readings.csv": "time_s,temp_c\n0,15.5\n10,16.5\n"
          },
          expected: "Readings: 2\nAverage: 16.00 C"
        }
      ],
      astConstraints: [
        {
          kind: "require_node",
          node: "With",
          message: "Open the file with a with block."
        }
      ],
      hints: [
        "Skip the header with <code>f.readline()</code> before the loop.",
        "Inside the loop, <code>float(line.strip().split(\",\")[1])</code> is the temperature. Keep a running total and a count."
      ],
      solution: {
        code: "total = 0\ncount = 0\nwith open(\"readings.csv\") as f:\n    f.readline()\n    for line in f:\n        temp = float(line.strip().split(\",\")[1])\n        total += temp\n        count += 1\nprint(f\"Readings: {count}\")\nprint(f\"Average: {total / count:.2f} C\")",
        explain: [
          "The header is read and thrown away, so the loop only sees data rows."
        ]
      },
      sampleFiles: {
        "readings.csv": "time_s,temp_c\n0,20.0\n30,24.5\n60,28.0\n90,31.5\n"
      }
    },
    variant: {
      title: "Brightest Star in a File",
      prompt: "In astronomy, a smaller magnitude means a brighter star, and very bright stars have negative magnitudes. Find the brightest star in <code>stars.csv</code>.",
      specs: [
        "Read <code>stars.csv</code>; its header is <code>name,magnitude</code>.",
        "Print <code>Brightest: &lt;name&gt; (&lt;magnitude&gt;)</code> for the star with the smallest magnitude.",
        "Check uses a second file, so do not rely on the order of the rows."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        {
          input: null,
          output: "Brightest: Sirius (-1.46)"
        }
      ],
      tests: [
        {
          label: "Sirius file",
          files: {
            "stars.csv": "name,magnitude\nVega,0.03\nSirius,-1.46\nPolaris,1.98\n"
          },
          expected: "Brightest: Sirius (-1.46)"
        },
        {
          label: "Brightest star in the last row",
          files: {
            "stars.csv": "name,magnitude\nCapella,0.08\nRigel,0.13\nArcturus,-0.05\n"
          },
          expected: "Brightest: Arcturus (-0.05)"
        }
      ],
      astConstraints: [
        {
          kind: "require_node",
          node: "With",
          message: "Open the file with a with block."
        }
      ],
      hints: [
        "Track the best star so far, starting with <code>None</code>, as when tracking a maximum in Stage 1.",
        "Replace it whenever a row's magnitude is smaller than the best one."
      ],
      solution: {
        code: "best_name = None\nbest_mag = None\nwith open(\"stars.csv\") as f:\n    f.readline()\n    for line in f:\n        parts = line.strip().split(\",\")\n        mag = float(parts[1])\n        if best_mag is None or mag < best_mag:\n            best_name = parts[0]\n            best_mag = mag\nprint(f\"Brightest: {best_name} ({best_mag})\")",
        explain: [
          "Comparing with <code>&lt;</code> finds the smallest magnitude, which is the brightest star."
        ]
      },
      sampleFiles: {
        "stars.csv": "name,magnitude\nVega,0.03\nSirius,-1.46\nPolaris,1.98\n"
      }
    }
  },

  {
    id: "s2-2.2",
    chapterId: "s2-ch2",
    number: "2.2",
    title: "Star Catalog Analyzer",
    isMiniProgram: true,
    pin: "<code>import math</code> · <code>math.log10(x)</code> · <code>M = m - 5 * math.log10(d / 10)</code>",
    body: [
      {
        type: "p",
        html: "Astronomers measure brightness in <strong>magnitudes</strong>: a smaller number means brighter. The <strong>apparent magnitude</strong> <code>m</code> is how bright a star looks from Earth, so it depends on both the star's real brightness and its distance."
      },
      {
        type: "p",
        html: "To compare stars fairly, the <strong>absolute magnitude</strong> <code>M</code> gives the magnitude the star would have at a distance of 10 parsecs: <code>M = m - 5 * log10(d / 10)</code>, with <code>d</code> in parsecs. <code>math.log10(x)</code> is the base-10 logarithm. The Sun's absolute magnitude is about 4.83."
      },
      {
        type: "code",
        code: "import math\n\nm = -1.46   # Sirius, apparent magnitude\nd = 2.64    # distance in parsecs\nM = m - 5 * math.log10(d / 10)\nprint(round(M, 2))"
      }
    ],
    task: {
      title: "Star Catalog Analyzer",
      prompt: "Read a small star catalog, compute each star's absolute magnitude, and rank the stars from most to least luminous.",
      specs: [
        "Define <code>absolute_magnitude(m, d)</code> that returns <code>m - 5 * math.log10(d / 10)</code>.",
        "Read <code>catalog.csv</code> (header <code>name,apparent_mag,distance_pc</code>) and build a list of <code>(name, M)</code> tuples.",
        "Sort the list so the smallest <code>M</code> (most luminous) comes first, and print numbered lines <code>&lt;rank&gt;. &lt;name&gt;: &lt;M&gt;</code>, with <code>M</code> to 2 decimal places.",
        "Last line: <code>Brighter than the Sun: &lt;count&gt;</code>, counting the stars with <code>M</code> below 4.83."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        {
          input: null,
          output: "1. Rigel: -6.98\n2. Polaris: -3.64\n3. Vega: 0.60\n4. Sirius: 1.43\n5. Proxima Centauri: 15.56\nBrighter than the Sun: 4"
        }
      ],
      tests: [
        {
          label: "absolute_magnitude(-1.46, 2.64)",
          files: {
            "catalog.csv": "name,apparent_mag,distance_pc\nSirius,-1.46,2.64\nVega,0.03,7.68\nRigel,0.13,264\nProxima Centauri,11.13,1.30\nPolaris,1.98,133\n"
          },
          call: "absolute_magnitude",
          args: [
            -1.46,
            2.64
          ],
          expectedReturn: 1.43198,
          floatTol: 0.001
        },
        {
          label: "Five-star catalog",
          files: {
            "catalog.csv": "name,apparent_mag,distance_pc\nSirius,-1.46,2.64\nVega,0.03,7.68\nRigel,0.13,264\nProxima Centauri,11.13,1.30\nPolaris,1.98,133\n"
          },
          expected: "1. Rigel: -6.98\n2. Polaris: -3.64\n3. Vega: 0.60\n4. Sirius: 1.43\n5. Proxima Centauri: 15.56\nBrighter than the Sun: 4"
        },
        {
          label: "A different catalog",
          files: {
            "catalog.csv": "name,apparent_mag,distance_pc\nAlpha Centauri A,0.01,1.34\nBarnard's Star,9.51,1.83\nDeneb,1.25,802\n"
          },
          expected: "1. Deneb: -8.27\n2. Alpha Centauri A: 4.37\n3. Barnard's Star: 13.20\nBrighter than the Sun: 2"
        }
      ],
      astConstraints: [
        {
          kind: "require_node",
          node: "FunctionDef",
          message: "Define absolute_magnitude(m, d)."
        },
        {
          kind: "require_node",
          node: "With",
          message: "Read catalog.csv with a with block."
        },
        {
          kind: "require_call",
          name: "sorted",
          message: "Rank the stars with sorted()."
        }
      ],
      hints: [
        "Start with <code>import math</code> and the function, then read the file as in 2.1, appending <code>(name, absolute_magnitude(m, d))</code> to a list.",
        "<code>sorted(stars, key=lambda star: star[1])</code> puts the smallest <code>M</code> first; <code>enumerate(..., start=1)</code> gives the ranks.",
        "For the count, a list comprehension works: <code>len([s for s in stars if s[1] &lt; 4.83])</code>."
      ],
      solution: {
        code: "import math\n\n\ndef absolute_magnitude(m, d):\n    return m - 5 * math.log10(d / 10)\n\n\nstars = []\nwith open(\"catalog.csv\") as f:\n    f.readline()\n    for line in f:\n        parts = line.strip().split(\",\")\n        name = parts[0]\n        m = float(parts[1])\n        d = float(parts[2])\n        stars.append((name, absolute_magnitude(m, d)))\n\nranked = sorted(stars, key=lambda star: star[1])\nfor rank, (name, M) in enumerate(ranked, start=1):\n    print(f\"{rank}. {name}: {M:.2f}\")\n\nbrighter = len([star for star in stars if star[1] < 4.83])\nprint(f\"Brighter than the Sun: {brighter}\")",
        explain: [
          "<code>for rank, (name, M) in enumerate(ranked, start=1):</code> unpacks two levels at once: <code>enumerate</code> gives <code>(rank, star)</code>, and the parentheses unpack <code>star</code> into <code>name</code> and <code>M</code>.",
          "Rigel looks dimmer than Sirius from Earth, but it is about 100 times farther away, so its absolute magnitude shows it is far more luminous."
        ]
      },
      sampleFiles: {
        "catalog.csv": "name,apparent_mag,distance_pc\nSirius,-1.46,2.64\nVega,0.03,7.68\nRigel,0.13,264\nProxima Centauri,11.13,1.30\nPolaris,1.98,133\n"
      }
    },
    variant: null
  }
];
