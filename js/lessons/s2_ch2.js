/* Stage 2 · Chapter 2: Files & Data Formats (s2-2.1 to s2-2.6) */

export const S2_CH2_LESSONS = [
  {
    id: "s2-2.1",
    chapterId: "s2-ch2",
    number: "2.1",
    title: "Reading Text & CSV Files",
    pin: "<code>with open(\"data.csv\", encoding=\"utf-8\") as f:</code> · <code>f.readline()</code> · <code>for line in f:</code>",
    body: [
      {
        type: "p",
        html: "<strong>What happens when Python opens a file?</strong> Files on disk store raw <strong>bytes</strong> (integers 0–255). Calling <code>open(\"planets.txt\", encoding=\"utf-8\")</code> asks your <strong>operating system</strong> (macOS/Windows/Linux) for a <strong>file handle</strong>—an object holding a moving <strong>read cursor</strong> starting at byte 0 that decodes bytes into text using UTF-8 (the standard byte-to-character mapping)."
      },
      {
        type: "p",
        html: "Wrapping <code>open(...)</code> in a <strong><code>with</code> block</strong> guarantees Python closes that OS handle as soon as the indented block ends, even if an error crashes halfway through:"
      },
      {
        type: "code",
        code: "with open(\"planets.txt\", encoding=\"utf-8\") as f:\n    for line in f:\n        name = line.strip()\n        print(name, len(name))",
        files: { "planets.txt": "Mercury\nVenus\nEarth\n" }
      },
      { type: "break" },
      {
        type: "p",
        html: "<strong>How the file cursor explains every file method:</strong> Lines in a text file end with an invisible line-break character written <strong><code>\\n</code></strong> (a <em>newline</em>, just as <code>\\t</code> writes a tab). Calling <code>f.readline()</code> reads up to the first <code>\\n</code> and leaves the cursor at line 2; <code>for line in f:</code> then streams remaining lines one at a time without loading a huge file into RAM."
      },
      {
        type: "p",
        html: "In a <strong>CSV file</strong> (comma-separated values), line 1 is the column header, so <code>f.readline()</code> skips it cleanly. Every character read from a text file arrives as a <code>str</code>, so numeric columns must be converted with <code>float()</code> or <code>int()</code>:"
      },
      {
        type: "code",
        code: "with open(\"stars.csv\", encoding=\"utf-8\") as f:\n    header = f.readline().strip()\n    print(\"Header:\", header)\n    for line in f:\n        parts = line.strip().split(\",\")\n        name, distance = parts[0], float(parts[1])\n        print(f\"{name} is {distance} light-years away\")",
        files: { "stars.csv": "name,distance_ly\nSirius,8.6\nVega,25.0\nAltair,16.7\n" }
      },
      { type: "break" },
      {
        type: "p",
        html: "Watch what happens if you forget to convert text read from a file into a number:"
      },
      {
        type: "predict",
        question: "What does this print?",
        code: "line = \"Vega,25.0\\n\"\nparts = line.strip().split(\",\")\nprint(parts[1] * 2)",
        options: ["50.0", "25.025.0", "Error", "Vega,25.0Vega,25.0"],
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
        "Your code must work for any number of rows, since Check uses a second file too."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: null, output: "Readings: 4\nAverage: 26.00 C" }
      ],
      tests: [
        {
          label: "Four readings",
          files: { "readings.csv": "time_s,temp_c\n0,20.0\n30,24.5\n60,28.0\n90,31.5\n" },
          expected: "Readings: 4\nAverage: 26.00 C"
        },
        {
          label: "A different file with two readings",
          files: { "readings.csv": "time_s,temp_c\n0,15.5\n10,16.5\n" },
          expected: "Readings: 2\nAverage: 16.00 C"
        }
      ],
      astConstraints: [
        { kind: "require_node", node: "With", message: "Open the file with a with block." }
      ],
      hints: [
        "Skip the header with <code>f.readline()</code> before the loop.",
        "Inside the loop, <code>float(line.strip().split(\",\")[1])</code> is the temperature. Keep a running total and a count."
      ],
      solution: {
        code: "total = 0\ncount = 0\nwith open(\"readings.csv\", encoding=\"utf-8\") as f:\n    f.readline()\n    for line in f:\n        temp = float(line.strip().split(\",\")[1])\n        total += temp\n        count += 1\nprint(f\"Readings: {count}\")\nprint(f\"Average: {total / count:.2f} C\")",
        explain: [
          "The header is consumed once before the loop so only data rows are parsed."
        ]
      },
      sampleFiles: { "readings.csv": "time_s,temp_c\n0,20.0\n30,24.5\n60,28.0\n90,31.5\n" }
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
        { input: null, output: "Brightest: Sirius (-1.46)" }
      ],
      tests: [
        {
          label: "Sirius file",
          files: { "stars.csv": "name,magnitude\nVega,0.03\nSirius,-1.46\nPolaris,1.98\n" },
          expected: "Brightest: Sirius (-1.46)"
        },
        {
          label: "Brightest star in the last row",
          files: { "stars.csv": "name,magnitude\nCapella,0.08\nRigel,0.13\nArcturus,-0.05\n" },
          expected: "Brightest: Arcturus (-0.05)"
        }
      ],
      astConstraints: [
        { kind: "require_node", node: "With", message: "Open the file with a with block." }
      ],
      hints: [
        "Track the best star so far, starting with <code>None</code>.",
        "Replace it whenever a row's magnitude is smaller than the best one."
      ],
      solution: {
        code: "best_name = None\nbest_mag = None\nwith open(\"stars.csv\", encoding=\"utf-8\") as f:\n    f.readline()\n    for line in f:\n        parts = line.strip().split(\",\")\n        mag = float(parts[1])\n        if best_mag is None or mag < best_mag:\n            best_name = parts[0]\n            best_mag = mag\nprint(f\"Brightest: {best_name} ({best_mag})\")",
        explain: [
          "Comparing with <code>&lt;</code> finds the smallest magnitude, which is the brightest star."
        ]
      },
      sampleFiles: { "stars.csv": "name,magnitude\nVega,0.03\nSirius,-1.46\nPolaris,1.98\n" }
    }
  },

  {
    id: "s2-2.2",
    chapterId: "s2-ch2",
    number: "2.2",
    title: "Writing Files & pathlib",
    pin: "<code>with open(name, \"w\") as f: f.write(...)</code> · <code>\"a\"</code> append · <code>Path(p).read_text()</code>",
    body: [
      {
        type: "p",
        html: "<strong>Why write files?</strong> Printed output vanishes when a program exits. Saving cleaned data or reports to disk lets later scripts or plots reuse your results. Pass a mode string to <code>open()</code>: <code>\"w\"</code> creates or overwrites a file, while <code>\"a\"</code> appends to the end."
      },
      {
        type: "p",
        html: "Unlike <code>print()</code>, <code>f.write(text)</code> does <em>not</em> add a newline automatically, so include <code>\\n</code> explicitly at the end of each line:"
      },
      {
        type: "code",
        code: "with open(\"report.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"Trial 1: OK\\n\")\n    f.write(\"Trial 2: OK\\n\")\n\nwith open(\"report.txt\", encoding=\"utf-8\") as f:\n    print(f.read().strip())"
      },
      { type: "break" },
      {
        type: "p",
        html: "<strong>Why <code>pathlib</code>?</strong> Gluing paths as strings (<code>folder + \"/\" + name</code>) breaks across operating systems and gets messy fast. Python's <code>Path</code> object joins directories with <code>/</code>, inspects extensions (<code>.suffix</code>, <code>.stem</code>), checks <code>.exists()</code>, and offers one-line <code>.read_text()</code> / <code>.write_text()</code> helpers:"
      },
      {
        type: "code",
        code: "from pathlib import Path\n\np = Path(\"data\") / \"notes.txt\"\nprint(\"Parts:\", p.parent, p.stem, p.suffix)\n\nlocal = Path(\"notes.txt\")\nlocal.write_text(\"Line A\\nLine B\\n\", encoding=\"utf-8\")\nprint(\"Exists:\", local.exists(), local.read_text(encoding=\"utf-8\").splitlines())"
      },
      { type: "break" },
      {
        type: "p",
        html: "Pay careful attention to what opening an existing file in <code>\"w\"</code> mode does:"
      },
      {
        type: "predict",
        question: "What does this print?",
        code: "with open(\"log.txt\", \"w\") as f:\n    f.write(\"first\\n\")\nwith open(\"log.txt\", \"w\") as f:\n    f.write(\"second\\n\")\nwith open(\"log.txt\") as f:\n    print(f.read().strip())",
        options: ["second", "first\nsecond", "first", "Error"],
        correctIndex: 0,
        explanation: "Opening an existing file with mode <code>\"w\"</code> erases its previous contents first. To keep earlier lines and add more, open with mode <code>\"a\"</code> (append)."
      }
    ],
    task: {
      title: "Filter & Save Clean Readings",
      prompt: "Read <code>raw.txt</code> (one number per line, possibly with blank lines or negative error codes) and write only the non-negative numbers—formatted to 1 decimal place—to <code>clean.txt</code>.",
      specs: [
        "Read lines from <code>raw.txt</code>.",
        "Skip blank lines and any value strictly below <code>0</code>.",
        "Write each kept value on its own line to <code>clean.txt</code>, formatted to 1 decimal place (<code>f\"{val:.1f}\\n\"</code>).",
        "Print <code>Saved &lt;count&gt; values</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: null, output: "Saved 3 values\n(clean.txt contains: 12.5, 0.0, 18.2)" }
      ],
      tests: [
        {
          label: "Filters blanks and negatives",
          files: { "raw.txt": "12.5\n\n-99.0\n0\n18.24\n" },
          expected: "Saved 3 values",
          expectedFiles: { "clean.txt": "12.5\n0.0\n18.2\n" }
        },
        {
          label: "All negative values produces empty file",
          files: { "raw.txt": "-1\n-5.5\n" },
          expected: "Saved 0 values",
          expectedFiles: { "clean.txt": "" }
        }
      ],
      astConstraints: [],
      hints: [
        "Use <code>line.strip()</code> and skip the line if it is empty before calling <code>float(...)</code>.",
        "Collect the kept formatted strings and write them with <code>with open(\"clean.txt\", \"w\") as out:</code>."
      ],
      solution: {
        code: "kept = []\nwith open(\"raw.txt\", encoding=\"utf-8\") as f:\n    for line in f:\n        text = line.strip()\n        if not text:\n            continue\n        val = float(text)\n        if val >= 0:\n            kept.append(f\"{val:.1f}\")\n\nwith open(\"clean.txt\", \"w\", encoding=\"utf-8\") as out:\n    for item in kept:\n        out.write(item + \"\\n\")\n\nprint(f\"Saved {len(kept)} values\")",
        explain: [
          "Skipping empty lines prevents <code>ValueError</code> from <code>float(\"\")</code>, and writing each kept value with <code>\\n</code> creates one line per reading."
        ]
      },
      sampleFiles: { "raw.txt": "12.5\n\n-99.0\n0\n18.24\n" }
    },
    variant: {
      title: "Append Log Entries",
      prompt: "Write a function <code>append_log(filename, message)</code> that appends <code>message</code> as a new line to <code>filename</code> without erasing existing lines, and returns the total number of lines now in the file.",
      specs: [
        "Define <code>append_log(filename, message)</code>.",
        "Open <code>filename</code> in append mode (<code>\"a\"</code>) and write <code>message + \"\\n\"</code>.",
        "Read the file back (for example with <code>Path(filename).read_text().splitlines()</code>) and return the line count."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "append_log('events.log', 'boot'), then append_log('events.log', 'ready')", output: "1, then 2" }
      ],
      tests: [
        {
          label: "Appends to existing file",
          files: { "events.log": "init\n" },
          call: "append_log",
          args: ["events.log", "sensor ok"],
          expectedReturn: 2,
          expectedFiles: { "events.log": "init\nsensor ok\n" }
        },
        {
          label: "Creates new file when missing",
          call: "append_log",
          args: ["fresh.log", "started"],
          expectedReturn: 1,
          expectedFiles: { "fresh.log": "started\n" }
        }
      ],
      astConstraints: [],
      hints: [
        "<code>with open(filename, \"a\") as f: f.write(message + \"\\n\")</code> preserves prior lines and creates the file if it does not exist yet."
      ],
      solution: {
        code: "from pathlib import Path\n\n\ndef append_log(filename, message):\n    with open(filename, \"a\", encoding=\"utf-8\") as f:\n        f.write(message + \"\\n\")\n    return len(Path(filename).read_text(encoding=\"utf-8\").splitlines())",
        explain: [
          "Mode <code>\"a\"</code> appends safely without truncating existing log entries."
        ]
      }
    }
  },

  {
    id: "s2-2.3",
    chapterId: "s2-ch2",
    number: "2.3",
    title: "CSV Files with the csv Module",
    pin: "<code>csv.DictReader(f)</code> · <code>csv.writer(f)</code> · <code>open(..., newline=\"\")</code>",
    body: [
      {
        type: "p",
        html: "<strong>Why does <code>.split(\",\")</code> fail on real CSV files?</strong> A single field can contain a comma inside quotes, such as <code>\"Kepler-186, f\",1.17</code>. Splitting blindly on commas cuts that name in half and shifts every column after it."
      },
      {
        type: "p",
        html: "Python's built-in <code>csv</code> module understands quotes and escaping automatically. <code>csv.DictReader(f)</code> reads the first row as headers and yields each data row as a dictionary keyed by column name:"
      },
      {
        type: "code",
        code: "import csv\n\nwith open(\"exoplanets.csv\", encoding=\"utf-8\", newline=\"\") as f:\n    for row in csv.DictReader(f):\n        print(row[\"name\"], \"->\", float(row[\"radius_earth\"]))",
        files: { "exoplanets.csv": "name,radius_earth\n\"Kepler-186, f\",1.17\nTRAPPIST-1e,0.92\n" }
      },
      { type: "break" },
      {
        type: "p",
        html: "<strong>Writing clean CSV files:</strong> When writing tables back to disk, pass <code>newline=\"\"</code> to <code>open()</code> (so the <code>csv</code> module manages line endings cleanly across macOS and Windows) and use <code>csv.writer(f)</code>. If a field contains a comma, <code>writer.writerow(...)</code> quotes it for you:"
      },
      {
        type: "code",
        code: "import csv\n\nwith open(\"out.csv\", \"w\", encoding=\"utf-8\", newline=\"\") as f:\n    w = csv.writer(f)\n    w.writerow([\"mission\", \"agencies\"])\n    w.writerow([\"JWST\", \"NASA, ESA, CSA\"])\n\nwith open(\"out.csv\", encoding=\"utf-8\") as f:\n    print(f.read().strip())"
      },
      { type: "break" },
      {
        type: "p",
        html: "Even with <code>csv.DictReader</code>, remember what type every cell value starts as:"
      },
      {
        type: "predict",
        question: "What does this print?",
        code: "import csv\nlines = [\"item,qty\", \"bolts,12\"]\nrow = next(csv.DictReader(lines))\nprint(type(row[\"qty\"]).__name__, row[\"qty\"] == 12)",
        options: ["str False", "int True", "str True", "Error"],
        correctIndex: 0,
        explanation: "CSV stores plain text with no type tags, so <code>csv.DictReader</code> always returns strings. Convert with <code>int(row[\"qty\"])</code> or <code>float(...)</code> before comparing numerically."
      }
    ],
    task: {
      title: "Filter & Export Active Missions CSV",
      prompt: "Read <code>missions.csv</code> using <code>csv.DictReader</code>, keep only rows where <code>status == \"active\"</code>, and write a cleaned CSV <code>active.csv</code> containing columns <code>name,year</code>.",
      specs: [
        "Read <code>missions.csv</code> with <code>csv.DictReader</code> (headers: <code>name,agency,year,status</code>).",
        "Write <code>active.csv</code> using <code>csv.writer</code> with header <code>name,year</code> followed by each active mission in original order.",
        "Print <code>Exported &lt;count&gt; missions</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: null, output: "Exported 2 missions\n(active.csv has header name,year plus Voyager 1 and JWST)" }
      ],
      tests: [
        {
          label: "Handles quoted commas in agency column and writes active.csv",
          files: {
            "missions.csv": "name,agency,year,status\nVoyager 1,\"NASA, JPL\",1977,active\nCassini,NASA/ESA,1997,ended\nJWST,\"NASA, ESA, CSA\",2021,active\n"
          },
          expected: "Exported 2 missions",
          expectedFiles: { "active.csv": "name,year\nVoyager 1,1977\nJWST,2021\n" }
        },
        {
          label: "No active missions writes header only",
          files: { "missions.csv": "name,agency,year,status\nApollo 11,NASA,1969,ended\n" },
          expected: "Exported 0 missions",
          expectedFiles: { "active.csv": "name,year\n" }
        }
      ],
      astConstraints: [
        { kind: "require_call", name: "DictReader", message: "Use csv.DictReader to read missions.csv." },
        { kind: "require_call", name: "writer", message: "Use csv.writer to write active.csv." }
      ],
      hints: [
        "Collect matching <code>[row[\"name\"], row[\"year\"]]</code> pairs while iterating over <code>csv.DictReader(f)</code>.",
        "Write the header first: <code>w.writerow([\"name\", \"year\"])</code>, then each kept row."
      ],
      solution: {
        code: "import csv\n\nkept = []\nwith open(\"missions.csv\", encoding=\"utf-8\", newline=\"\") as f:\n    for row in csv.DictReader(f):\n        if row[\"status\"] == \"active\":\n            kept.append([row[\"name\"], row[\"year\"]])\n\nwith open(\"active.csv\", \"w\", encoding=\"utf-8\", newline=\"\") as out:\n    w = csv.writer(out)\n    w.writerow([\"name\", \"year\"])\n    for item in kept:\n        w.writerow(item)\n\nprint(f\"Exported {len(kept)} missions\")",
        explain: [
          "<code>csv.DictReader</code> parses quoted fields like <code>\"NASA, JPL\"</code> safely into one column, and <code>csv.writer</code> formats clean rows."
        ]
      },
      sampleFiles: {
        "missions.csv": "name,agency,year,status\nVoyager 1,\"NASA, JPL\",1977,active\nCassini,NASA/ESA,1997,ended\nJWST,\"NASA, ESA, CSA\",2021,active\n"
      }
    },
    variant: {
      title: "Sum Column by Category",
      prompt: "Write <code>category_totals(filename)</code> that reads a CSV with columns <code>category,amount</code> using <code>csv.DictReader</code> and returns <code>{category: total_float}</code> rounded to 2 decimals.",
      specs: [
        "Define <code>category_totals(filename)</code> using <code>csv.DictReader</code>.",
        "Sum <code>float(row[\"amount\"])</code> per <code>row[\"category\"]</code> and round each total to 2 decimal places."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "category_totals('expenses.csv')", output: "{'optics': 57.5, 'lab': 12.0}" }
      ],
      tests: [
        {
          label: "Groups and sums amounts cleanly",
          files: { "expenses.csv": "category,amount\noptics,35.0\nlab,12.0\noptics,22.5\n" },
          call: "category_totals",
          args: ["expenses.csv"],
          expectedReturn: { optics: 57.5, lab: 12.0 }
        }
      ],
      astConstraints: [
        { kind: "require_call", name: "DictReader", message: "Use csv.DictReader." }
      ],
      hints: [
        "Accumulate with <code>totals[cat] = totals.get(cat, 0.0) + float(row[\"amount\"])</code>, then round each value."
      ],
      solution: {
        code: "import csv\n\n\ndef category_totals(filename):\n    totals = {}\n    with open(filename, encoding=\"utf-8\", newline=\"\") as f:\n        for row in csv.DictReader(f):\n            cat = row[\"category\"]\n            totals[cat] = totals.get(cat, 0.0) + float(row[\"amount\"])\n    return {k: round(v, 2) for k, v in totals.items()}",
        explain: [
          "Combining <code>csv.DictReader</code> with dictionary accumulation handles arbitrary grouping keys cleanly."
        ]
      }
    }
  },

  {
    id: "s2-2.4",
    chapterId: "s2-ch2",
    number: "2.4",
    title: "Nested Data with JSON",
    pin: "<code>json.load(f)</code> / <code>json.dump(obj, f, indent=2)</code> · <code>json.loads(s)</code> / <code>json.dumps(obj)</code>",
    body: [
      {
        type: "p",
        html: "<strong>Why JSON exists — the idea of serialization:</strong> Live Python dicts, lists, and booleans exist only inside memory while your program runs. To save nested data to disk or send it over the network to another program, you must <strong>serialize</strong> it into a standardized plain-text format—and later <strong>deserialize</strong> that text back into Python objects."
      },
      {
        type: "p",
        html: "CSV only represents flat 2D grids. <strong>JSON</strong> (JavaScript Object Notation) is the universal text format for nested structures, mapping almost 1-to-1 onto Python's core types:"
      },
      {
        type: "table",
        headers: ["Python", "JSON", "Key detail"],
        rows: [
          ["dict", "{ \"key\": value }", "Keys must be double-quoted strings"],
          ["list / tuple", "[1, 2, 3]", "Both serialize to JSON arrays (always loads back as list)"],
          ["True / False / None", "true / false / null", "Lowercase literals in JSON"],
          ["int / float / str", "42 / 3.14 / \"hi\"", "Unlike CSV, numeric and bool types survive round-trip"]
        ]
      },
      { type: "break" },
      {
        type: "p",
        html: "Python's <code>json</code> module exposes two symmetric pairs: <strong><code>json.dumps</code> / <code>json.loads</code></strong> (the <code>s</code> stands for <em>string</em>) convert between Python objects and JSON strings in memory; <strong><code>json.dump</code> / <code>json.load</code></strong> write to and read from open file handles. Passing <code>indent=2</code> pretty-prints for human readers:"
      },
      {
        type: "code",
        code: "import json\n\nmission = {\"name\": \"Voyager 1\", \"launched\": 1977, \"active\": True, \"targets\": [\"Jupiter\", \"Saturn\"]}\ntext = json.dumps(mission, indent=2)\nprint(text)\nrestored = json.loads(text)\nprint(restored[\"targets\"][0], type(restored[\"launched\"]).__name__)"
      },
      { type: "break" },
      {
        type: "p",
        html: "Combining <code>with open(...)</code> with <code>json.dump</code> and <code>json.load</code> lets any program save structured state and restore it cleanly later:"
      },
      {
        type: "code",
        code: "import json\n\nconfig = {\"theme\": \"obsidian\", \"retries\": 3}\nwith open(\"settings.json\", \"w\", encoding=\"utf-8\") as f:\n    json.dump(config, f, indent=2)\n\nwith open(\"settings.json\", encoding=\"utf-8\") as f:\n    loaded = json.load(f)\nprint(loaded[\"theme\"], loaded[\"retries\"] + 1)"
      },
      { type: "break" },
      {
        type: "p",
        html: "Compare JSON deserialization against CSV parsing:"
      },
      {
        type: "predict",
        question: "What does this print?",
        code: "import json\ndata = json.loads('{\"count\": 3, \"ok\": true, \"note\": null}')\nprint(type(data[\"count\"]).__name__, data[\"ok\"], data[\"note\"])",
        options: ["int True None", "str True None", "int true null", "Error"],
        correctIndex: 0,
        explanation: "Because JSON encodes data types explicitly, <code>3</code> loads as Python <code>int</code>, <code>true</code> as <code>True</code>, and <code>null</code> as <code>None</code>."
      }
    ],
    task: {
      title: "Build a JSON Summary from CSV",
      prompt: "Read <code>missions.csv</code> (with <code>csv.DictReader</code>) and write a nested JSON report to <code>summary.json</code> containing active mission count and names.",
      specs: [
        "Read <code>missions.csv</code> (columns: <code>name,agency,year,status</code>).",
        "Build a dictionary with <code>\"active_count\"</code> (an <code>int</code>) and <code>\"missions\"</code> (list of active mission names in file order).",
        "Save that dictionary to <code>summary.json</code> with <code>json.dump(..., indent=2)</code>.",
        "Print <code>Active: &lt;active_count&gt;</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: null, output: "Active: 2\n(summary.json contains {\"active_count\": 2, \"missions\": [\"Voyager 1\", \"JWST\"]})" }
      ],
      tests: [
        {
          label: "Writes accurate summary.json",
          files: {
            "missions.csv": "name,agency,year,status\nVoyager 1,\"NASA, JPL\",1977,active\nCassini,NASA/ESA,1997,ended\nJWST,\"NASA, ESA, CSA\",2021,active\n"
          },
          expected: "Active: 2",
          expectedFiles: {
            "summary.json": "{\"active_count\": 2, \"missions\": [\"Voyager 1\", \"JWST\"]}"
          }
        },
        {
          label: "Zero active missions",
          files: { "missions.csv": "name,agency,year,status\nApollo 11,NASA,1969,ended\n" },
          expected: "Active: 0",
          expectedFiles: { "summary.json": "{\"active_count\": 0, \"missions\": []}" }
        }
      ],
      astConstraints: [
        { kind: "require_call", name: "dump", message: "Use json.dump() to write summary.json." }
      ],
      hints: [
        "Build <code>summary = {\"active_count\": len(active), \"missions\": active}</code>, then pass it to <code>json.dump(summary, out, indent=2)</code>."
      ],
      solution: {
        code: "import csv\nimport json\n\nactive = []\nwith open(\"missions.csv\", encoding=\"utf-8\", newline=\"\") as f:\n    for row in csv.DictReader(f):\n        if row[\"status\"] == \"active\":\n            active.append(row[\"name\"])\n\nsummary = {\"active_count\": len(active), \"missions\": active}\nwith open(\"summary.json\", \"w\", encoding=\"utf-8\") as out:\n    json.dump(summary, out, indent=2)\n\nprint(f\"Active: {len(active)}\")",
        explain: [
          "Converting tabular CSV rows into a structured JSON summary is a common real-world data pipeline step."
        ]
      },
      sampleFiles: {
        "missions.csv": "name,agency,year,status\nVoyager 1,\"NASA, JPL\",1977,active\nCassini,NASA/ESA,1997,ended\nJWST,\"NASA, ESA, CSA\",2021,active\n"
      }
    },
    variant: {
      title: "Average Nested JSON Scores",
      prompt: "Write <code>team_averages(json_text)</code> that parses a JSON string representing a list of teams (each with <code>\"name\"</code> and numeric list <code>\"scores\"</code>) and returns <code>{name: rounded_average}</code>.",
      specs: [
        "Define <code>team_averages(json_text)</code> using <code>json.loads</code>.",
        "Return <code>{name: round(sum(scores) / len(scores), 2)}</code> for each team."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "team_averages('[{\"name\": \"Alpha\", \"scores\": [8, 9, 10]}]')", output: "{'Alpha': 9.0}" }
      ],
      tests: [
        {
          label: "Two teams",
          call: "team_averages",
          args: ["[{\"name\": \"Alpha\", \"scores\": [8, 9, 10]}, {\"name\": \"Beta\", \"scores\": [7, 8]}]"],
          expectedReturn: { Alpha: 9.0, Beta: 7.5 }
        },
        {
          label: "Empty list",
          call: "team_averages",
          args: ["[]"],
          expectedReturn: {}
        }
      ],
      astConstraints: [
        { kind: "require_call", name: "loads", message: "Parse the JSON string with json.loads()." }
      ],
      hints: [
        "Parse first with <code>teams = json.loads(json_text)</code>, then build the result with a dict comprehension."
      ],
      solution: {
        code: "import json\n\n\ndef team_averages(json_text):\n    teams = json.loads(json_text)\n    return {t[\"name\"]: round(sum(t[\"scores\"]) / len(t[\"scores\"]), 2) for t in teams}",
        explain: [
          "<code>json.loads</code> turns the JSON string directly into Python lists, dicts, and numbers."
        ]
      }
    }
  },

  {
    id: "s2-2.5",
    chapterId: "s2-ch2",
    number: "2.5",
    title: "Intro to Regular Expressions (re)",
    pin: "<code>re.findall(r\"\\d+\", text)</code> · <code>m = re.search(r\"...\", text)</code> · <code>m.group(1)</code>",
    body: [
      {
        type: "p",
        html: "<strong>Why regular expressions?</strong> Instrument logs, emails, and scraped text rarely come in clean CSV columns—you might see <code>\"[12:04] Sensor A7: temp=23.4C, status=OK\"</code>. Splitting by spaces or colons breaks the moment punctuation shifts. Python's <code>re</code> module matches <strong>text patterns</strong> directly."
      },
      {
        type: "p",
        html: "Always prefix regex strings with <code>r\"...\"</code> (a <strong>raw string</strong>) so backslashes like <code>\\d</code> pass straight to <code>re</code> instead of acting as Python escape sequences like <code>\\n</code>:"
      },
      {
        type: "table",
        headers: ["Token", "Matches", "Example"],
        rows: [
          ["\\d  /  \\w  /  \\s", "Digit / word char / whitespace", "r\"\\d+\" matches 42"],
          ["[A-Z]  /  [0-9]", "Any one char in a range or set", "r\"[A-Z]\\d+\" matches A7"],
          ["+  /  *  /  ?", "1+ times / 0+ times / optional (0 or 1)", "r\"-?\\d+\" matches -7 or 7"],
          ["{n}  /  \\.  /  (...)", "Exact repeat / literal dot / capture group", "r\"id=(\\d{4})\" captures 2028"]
        ]
      },
      { type: "break" },
      {
        type: "p",
        html: "<strong><code>re.findall(pattern, text)</code></strong> returns a list of every match in the string. Try running these two patterns on a realistic sensor log:"
      },
      {
        type: "code",
        code: "import re\n\nlog = \"[12:04] Sensor A7: temp=23.4C, humidity=48%\"\nprint(\"Numbers:\", re.findall(r\"\\d+\\.?\\d*\", log))\nprint(\"Sensor IDs:\", re.findall(r\"[A-Z]\\d+\", log))"
      },
      { type: "break" },
      {
        type: "p",
        html: "<strong><code>re.search(pattern, text)</code></strong> finds the <em>first</em> match and returns a match object (or <code>None</code> if nothing matched—always check <code>if m:</code>!). Wrap parts you want to pull out in parentheses <code>(...)</code> and read them with <code>m.group(1)</code>, <code>m.group(2)</code>:"
      },
      {
        type: "code",
        code: "import re\n\nline = \"OBS target=M31 exp=120s filter=R\"\nm = re.search(r\"target=(\\w+)\\s+exp=(\\d+)s\", line)\nif m:\n    print(\"Target:\", m.group(1), \"Exposure:\", int(m.group(2)))"
      },
      { type: "break" },
      {
        type: "p",
        html: "Notice what <code>re.findall</code> returns when a pattern contains one capture group <code>(...)</code>:"
      },
      {
        type: "predict",
        question: "What does this print?",
        code: "import re\ntext = \"id=42, id=7, id=105\"\nprint(re.findall(r\"id=(\\d+)\", text))",
        options: [
          "['42', '7', '105']",
          "['id=42', 'id=7', 'id=105']",
          "[42, 7, 105]",
          "['4', '2', '7', '1', '0', '5']"
        ],
        correctIndex: 0,
        explanation: "When a pattern has one capture group <code>(\\d+)</code>, <code>re.findall</code> returns only the captured substrings—still strings, not ints."
      }
    ],
    task: {
      title: "Extract Temperatures from Log Text",
      prompt: "Write <code>extract_temps(log_text)</code> that finds every temperature reading written as <code>temp=&lt;number&gt;C</code> (supporting negative numbers and decimals) and returns them as a list of <code>float</code>s.",
      specs: [
        "Define <code>extract_temps(log_text)</code> using <code>re.findall</code>.",
        "Match patterns like <code>temp=24.5C</code>, <code>temp=-3C</code>, or <code>temp=0.0C</code>.",
        "Return a list of <code>float</code> values in order of appearance."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "extract_temps('A: temp=21.5C ok; B: temp=-4C warn; pressure=101kPa')", output: "[21.5, -4.0]" }
      ],
      tests: [
        {
          label: "Mixed positive, negative, integer, and decimal temperatures",
          call: "extract_temps",
          args: ["A: temp=21.5C ok; B: temp=-4C warn; pressure=101kPa; C: temp=0.0C"],
          expectedReturn: [21.5, -4.0, 0.0]
        },
        {
          label: "No matching temperatures",
          call: "extract_temps",
          args: ["status=OK voltage=3.3V"],
          expectedReturn: []
        }
      ],
      astConstraints: [
        { kind: "require_call", name: "findall", message: "Use re.findall() to extract the temperatures." }
      ],
      hints: [
        "An optional minus sign is <code>-?</code>, digits are <code>\\d+</code>, and an optional dot + digits can be matched with <code>\\.?\\d*</code>.",
        "Pattern: <code>r\"temp=(-?\\d+\\.?\\d*)C\"</code> captures the full number, then convert each match with <code>float(x)</code>."
      ],
      solution: {
        code: "import re\n\n\ndef extract_temps(log_text):\n    matches = re.findall(r\"temp=(-?\\d+\\.?\\d*)C\", log_text)\n    return [float(x) for x in matches]",
        explain: [
          "<code>-?\\d+\\.?\\d*</code> matches optional minus, one or more digits, optional decimal point, and trailing digits—keeping the pattern readable."
        ]
      }
    },
    variant: {
      title: "Parse ISO Date",
      prompt: "Write <code>parse_date(text)</code> that finds the first date in <code>YYYY-MM-DD</code> format inside <code>text</code> and returns <code>(year, month, day)</code> as integers, or <code>None</code> if no date is found.",
      specs: [
        "Define <code>parse_date(text)</code> using <code>re.search</code>.",
        "Match 4 digits, a hyphen, 2 digits, a hyphen, and 2 digits.",
        "Return <code>(int(y), int(m), int(d))</code> or <code>None</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "parse_date('Launch scheduled for 2028-09-15 UTC')", output: "(2028, 9, 15)" }
      ],
      tests: [
        {
          label: "Extracts date tuple",
          call: "parse_date",
          args: ["Launch scheduled for 2028-09-15 UTC"],
          expectedReturnPy: "(2028, 9, 15)"
        },
        {
          label: "Returns None when absent",
          call: "parse_date",
          args: ["No date here"],
          expectedReturn: null
        }
      ],
      astConstraints: [
        { kind: "require_call", name: "search", message: "Use re.search()." }
      ],
      hints: [
        "Use three capture groups: <code>r\"(\\d{4})-(\\d{2})-(\\d{2})\"</code>.",
        "Return <code>None</code> if <code>m is None</code>; otherwise convert <code>m.group(1)</code>, <code>m.group(2)</code>, <code>m.group(3)</code> to <code>int</code>."
      ],
      solution: {
        code: "import re\n\n\ndef parse_date(text):\n    m = re.search(r\"(\\d{4})-(\\d{2})-(\\d{2})\", text)\n    if not m:\n        return None\n    return (int(m.group(1)), int(m.group(2)), int(m.group(3)))",
        explain: [
          "<code>\\d{4}</code> matches exactly four digits, keeping the date format strict."
        ]
      }
    }
  },

  {
    id: "s2-2.6",
    chapterId: "s2-ch2",
    number: "2.6",
    title: "Star Catalog Analyzer",
    isMiniProgram: true,
    pin: "<code>import math, csv</code> · <code>M = m - 5 * math.log10(d / 10)</code> · <code>sorted(..., key=...)</code>",
    body: [
      {
        type: "p",
        html: "Astronomers measure brightness in <strong>magnitudes</strong>: a smaller number means a brighter star. The <strong>apparent magnitude</strong> <code>m</code> is how bright a star looks from Earth, so it depends on both the star's true luminosity and its distance."
      },
      {
        type: "p",
        html: "To compare stars fairly, the <strong>absolute magnitude</strong> <code>M</code> gives the magnitude a star would have at 10 <strong>parsecs</strong> (1 parsec ≈ 3.26 light-years): <code>M = m - 5 * math.log10(d / 10)</code>, where <code>math.log10</code> is the base-10 logarithm. The Sun's absolute magnitude is about 4.83."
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
          args: [-1.46, 2.64],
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
        { kind: "require_node", node: "FunctionDef", message: "Define absolute_magnitude(m, d)." },
        { kind: "require_node", node: "With", message: "Read catalog.csv with a with block." },
        { kind: "require_call", name: "sorted", message: "Rank the stars with sorted()." }
      ],
      hints: [
        "Use <code>csv.DictReader</code> (or <code>f.readline()</code> + <code>split(\",\")</code>) and append <code>(name, absolute_magnitude(m, d))</code> to a list.",
        "<code>sorted(stars, key=lambda star: star[1])</code> puts the smallest <code>M</code> first; <code>enumerate(..., start=1)</code> gives the ranks.",
        "Count bright stars with <code>sum(1 for _, M in stars if M &lt; 4.83)</code>."
      ],
      solution: {
        code: "import csv\nimport math\n\n\ndef absolute_magnitude(m, d):\n    return m - 5 * math.log10(d / 10)\n\n\nstars = []\nwith open(\"catalog.csv\", encoding=\"utf-8\", newline=\"\") as f:\n    for row in csv.DictReader(f):\n        name = row[\"name\"]\n        m = float(row[\"apparent_mag\"])\n        d = float(row[\"distance_pc\"])\n        stars.append((name, absolute_magnitude(m, d)))\n\nranked = sorted(stars, key=lambda star: star[1])\nfor rank, (name, M) in enumerate(ranked, start=1):\n    print(f\"{rank}. {name}: {M:.2f}\")\n\nbrighter = sum(1 for _, M in stars if M < 4.83)\nprint(f\"Brighter than the Sun: {brighter}\")",
        explain: [
          "<code>csv.DictReader</code> accesses columns by name, making parsing resilient to column order.",
          "Rigel looks dimmer than Sirius from Earth, yet sits roughly 100 times farther away, so its absolute magnitude reveals far greater luminosity."
        ]
      },
      sampleFiles: {
        "catalog.csv": "name,apparent_mag,distance_pc\nSirius,-1.46,2.64\nVega,0.03,7.68\nRigel,0.13,264\nProxima Centauri,11.13,1.30\nPolaris,1.98,133\n"
      }
    },
    variant: null
  }
];
