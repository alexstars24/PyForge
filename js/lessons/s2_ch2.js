/* Stage 2 · Chapter 2: Files & Data Formats (s2-2.1 to s2-2.5) */

export const S2_CH2_LESSONS = [
  {
    id: "s2-2.1",
    chapterId: "s2-ch2",
    number: "2.1",
    title: "Reading Text & CSV Files",
    pin: "<code>with open(\"data.csv\") as f:</code> · <code>f.readline()</code> · <code>for line in f:</code> · <code>line.strip().split(\",\")</code>",
    body: [
      {
        type: "p",
        html: "<strong>Why read files?</strong> Real data—such as a star catalog or lab measurements—lives in files on disk so programs can process new datasets without editing code. <code>with open(\"planets.txt\") as f:</code> opens a file and assigns it to <code>f</code>; when the indented block finishes, Python closes the file automatically."
      },
      {
        type: "p",
        html: "<code>for line in f:</code> reads one line at a time as a <code>str</code>. Each line still ends with a newline character, which <code>.strip()</code> removes:"
      },
      {
        type: "code",
        code: "with open(\"planets.txt\") as f:\n    for line in f:\n        name = line.strip()\n        print(name, len(name))",
        files: { "planets.txt": "Mercury\nVenus\nEarth\n" }
      },
      { type: "break" },
      {
        type: "p",
        html: "A <strong>CSV file</strong> (comma-separated values) stores a table as plain text: each line is one row, commas separate columns, and the first line usually holds the column headers."
      },
      {
        type: "p",
        html: "Read the header once with <code>f.readline()</code> so the <code>for</code> loop begins on the first data row. Split each row on commas and convert numbers with <code>float()</code>, because everything read from a file starts as text:"
      },
      {
        type: "code",
        code: "with open(\"stars.csv\") as f:\n    header = f.readline()\n    for line in f:\n        parts = line.strip().split(\",\")\n        name = parts[0]\n        distance = float(parts[1])\n        print(f\"{name} is {distance} light-years away\")",
        files: { "stars.csv": "name,distance_ly\nSirius,8.6\nVega,25.0\nAltair,16.7\n" }
      },
      { type: "break" },
      {
        type: "p",
        html: "A common mistake with file data is forgetting the numeric conversion. Here the value is still a string:"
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
        code: "total = 0\ncount = 0\nwith open(\"readings.csv\") as f:\n    f.readline()\n    for line in f:\n        temp = float(line.strip().split(\",\")[1])\n        total += temp\n        count += 1\nprint(f\"Readings: {count}\")\nprint(f\"Average: {total / count:.2f} C\")",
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
        code: "best_name = None\nbest_mag = None\nwith open(\"stars.csv\") as f:\n    f.readline()\n    for line in f:\n        parts = line.strip().split(\",\")\n        mag = float(parts[1])\n        if best_mag is None or mag < best_mag:\n            best_name = parts[0]\n            best_mag = mag\nprint(f\"Brightest: {best_name} ({best_mag})\")",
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
    pin: "<code>with open(name, \"w\") as f: f.write(...)</code> · <code>from pathlib import Path</code> · <code>Path(p).read_text()</code>",
    body: [
      {
        type: "p",
        html: "<strong>Why write files?</strong> Printed output vanishes when a program exits. Saving cleaned data or analysis reports to disk lets later scripts or plots reuse the results. Pass a mode string to <code>open()</code>: <code>\"w\"</code> creates or overwrites a file, while <code>\"a\"</code> appends to the end."
      },
      {
        type: "p",
        html: "Unlike <code>print()</code>, <code>f.write(text)</code> does <em>not</em> add a newline automatically, so include <code>\\n</code> explicitly at the end of each line:"
      },
      {
        type: "code",
        code: "with open(\"report.txt\", \"w\") as f:\n    f.write(\"Trial 1: OK\\n\")\n    f.write(\"Trial 2: OK\\n\")\n\nwith open(\"report.txt\") as f:\n    print(f.read().strip())"
      },
      { type: "break" },
      {
        type: "p",
        html: "<strong>Why <code>pathlib</code>?</strong> Building file paths with string gluing (<code>folder + \"/\" + name</code>) breaks across operating systems and gets messy fast. Python's standard <code>Path</code> object handles folders, extensions, existence checks, and quick full-file reads or writes cleanly."
      },
      {
        type: "code",
        code: "from pathlib import Path\n\np = Path(\"notes.txt\")\np.write_text(\"Line A\\nLine B\\n\", encoding=\"utf-8\")\nprint(\"Exists:\", p.exists(), \"Suffix:\", p.suffix)\nprint(p.read_text(encoding=\"utf-8\").splitlines())"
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
        "Collect the kept formatted strings and write them with <code>with open(\"clean.txt\", \"w\") as out:</code> or <code>Path(\"clean.txt\").write_text(...)</code>."
      ],
      solution: {
        code: "kept = []\nwith open(\"raw.txt\") as f:\n    for line in f:\n        text = line.strip()\n        if not text:\n            continue\n        val = float(text)\n        if val >= 0:\n            kept.append(f\"{val:.1f}\")\n\nwith open(\"clean.txt\", \"w\") as out:\n    for item in kept:\n        out.write(item + \"\\n\")\n\nprint(f\"Saved {len(kept)} values\")",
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
    title: "Structured Data: csv & json",
    pin: "<code>csv.DictReader(f)</code> · <code>json.load(f)</code> · <code>json.dump(obj, f, indent=2)</code>",
    body: [
      {
        type: "p",
        html: "<strong>Why not just use <code>.split(\",\")</code>?</strong> Real CSV files can contain commas inside quoted fields like <code>\"Kepler-186, f\",582</code>. Splitting blindly on commas breaks the columns. Python's built-in <code>csv</code> module handles quotes properly, and <code>csv.DictReader(f)</code> turns every row into a dictionary keyed by its header name:"
      },
      {
        type: "code",
        code: "import csv\n\nwith open(\"exoplanets.csv\") as f:\n    for row in csv.DictReader(f):\n        print(row[\"name\"], \"->\", float(row[\"radius_earth\"]))",
        files: { "exoplanets.csv": "name,radius_earth\n\"Kepler-186, f\",1.17\nTRAPPIST-1e,0.92\n" }
      },
      { type: "break" },
      {
        type: "p",
        html: "<strong>Why JSON?</strong> CSV only fits flat tables. When data is nested—like a spacecraft mission with a list of instruments and a dictionary of settings—<strong>JSON</strong> (JavaScript Object Notation) maps directly onto Python dicts, lists, strings, numbers, booleans, and <code>None</code>."
      },
      {
        type: "p",
        html: "Use <code>json.load(f)</code> / <code>json.dump(obj, f)</code> for files, and <code>json.loads(text)</code> / <code>json.dumps(obj)</code> for strings:"
      },
      {
        type: "code",
        code: "import json\n\nmission = {\"name\": \"Voyager 1\", \"launched\": 1977, \"active\": True, \"targets\": [\"Jupiter\", \"Saturn\"]}\ntext = json.dumps(mission, indent=2)\nprint(text)\nrestored = json.loads(text)\nprint(restored[\"targets\"][0])"
      },
      { type: "break" },
      {
        type: "p",
        html: "Remember what type every value inside a <code>csv.DictReader</code> row has:"
      },
      {
        type: "predict",
        question: "What does this print?",
        code: "import json\ndata = json.loads('{\"count\": 3, \"ok\": true}')\nprint(type(data[\"count\"]).__name__, data[\"ok\"])",
        options: ["int True", "str True", "int true", "Error"],
        correctIndex: 0,
        explanation: "Unlike CSV (where every cell is a string), JSON preserves types: <code>3</code> becomes Python <code>int</code> and JSON <code>true</code> becomes Python <code>True</code>."
      }
    ],
    task: {
      title: "Convert CSV Catalog to JSON Summary",
      prompt: "Read <code>missions.csv</code> using <code>csv.DictReader</code>, keep only active missions (<code>status == \"active\"</code>), and save a JSON summary file <code>summary.json</code>.",
      specs: [
        "Read <code>missions.csv</code> with <code>csv.DictReader</code> (columns: <code>name,agency,year,status</code>).",
        "Build a dictionary with two keys: <code>\"active_count\"</code> (an <code>int</code>) and <code>\"missions\"</code> (a list of active mission names in file order).",
        "Write that dictionary to <code>summary.json</code> using <code>json.dump(..., indent=2)</code>.",
        "Print <code>Active: &lt;active_count&gt;</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: null, output: "Active: 2\n(summary.json has active_count=2 and missions=['Voyager 1', 'JWST'])" }
      ],
      tests: [
        {
          label: "Handles quoted agency names and writes valid JSON",
          files: {
            "missions.csv": "name,agency,year,status\nVoyager 1,\"NASA, JPL\",1977,active\nCassini,NASA/ESA,1997,ended\nJWST,\"NASA, ESA, CSA\",2021,active\n"
          },
          expected: "Active: 2",
          expectedFiles: {
            "summary.json": "{\"active_count\": 2, \"missions\": [\"Voyager 1\", \"JWST\"]}"
          }
        },
        {
          label: "No active missions",
          files: {
            "missions.csv": "name,agency,year,status\nApollo 11,NASA,1969,ended\n"
          },
          expected: "Active: 0",
          expectedFiles: {
            "summary.json": "{\"active_count\": 0, \"missions\": []}"
          }
        }
      ],
      astConstraints: [
        { kind: "require_call", name: "DictReader", message: "Use csv.DictReader to parse the CSV safely." },
        { kind: "require_call", name: "dump", message: "Use json.dump() to write summary.json." }
      ],
      hints: [
        "Inside <code>for row in csv.DictReader(f):</code>, check <code>if row[\"status\"] == \"active\":</code> and append <code>row[\"name\"]</code>.",
        "Open <code>summary.json</code> in <code>\"w\"</code> mode and call <code>json.dump(summary, out, indent=2)</code>."
      ],
      solution: {
        code: "import csv\nimport json\n\nactive = []\nwith open(\"missions.csv\", encoding=\"utf-8\") as f:\n    for row in csv.DictReader(f):\n        if row[\"status\"] == \"active\":\n            active.append(row[\"name\"])\n\nsummary = {\"active_count\": len(active), \"missions\": active}\nwith open(\"summary.json\", \"w\", encoding=\"utf-8\") as out:\n    json.dump(summary, out, indent=2)\n\nprint(f\"Active: {len(active)}\")",
        explain: [
          "<code>csv.DictReader</code> parses quoted commas like <code>\"NASA, JPL\"</code> into a single column automatically."
        ]
      },
      sampleFiles: {
        "missions.csv": "name,agency,year,status\nVoyager 1,\"NASA, JPL\",1977,active\nCassini,NASA/ESA,1997,ended\nJWST,\"NASA, ESA, CSA\",2021,active\n"
      }
    },
    variant: {
      title: "Average Nested JSON Scores",
      prompt: "Write <code>team_averages(json_text)</code> that parses a JSON string representing a list of teams (each with <code>\"name\"</code> and a list of numeric <code>\"scores\"</code>) and returns <code>{name: rounded_average}</code> (rounded to 2 decimals).",
      specs: [
        "Define <code>team_averages(json_text)</code> using <code>json.loads</code>.",
        "Return a dictionary mapping each team's <code>\"name\"</code> to <code>round(sum(scores) / len(scores), 2)</code>."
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
        "Parse first with <code>teams = json.loads(json_text)</code>, then use a dict comprehension."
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
    id: "s2-2.4",
    chapterId: "s2-ch2",
    number: "2.4",
    title: "Pattern Matching with re",
    pin: "<code>re.findall(r\"\\d+\", text)</code> · <code>m = re.search(r\"...\", text)</code> · <code>m.group(1)</code>",
    body: [
      {
        type: "p",
        html: "<strong>Why regular expressions?</strong> Not all text arrives in neat CSV columns. Instrument logs, web pages, and emails mix words, punctuation, and numbers like <code>\"[12:04] Sensor A7: temp=23.4C\"</code>. Plain <code>.split()</code> becomes fragile fast."
      },
      {
        type: "p",
        html: "Python's <code>re</code> module matches <strong>patterns</strong>. Always write patterns as <strong>raw strings</strong> (<code>r\"...\"</code>) so backslashes reach <code>re</code> untouched. Common building blocks: <code>\\d</code> (digit), <code>\\w</code> (letter/digit/underscore), <code>+</code> (one or more), <code>\\.</code> (literal dot)."
      },
      {
        type: "code",
        code: "import re\n\nlog = \"[12:04] Sensor A7: temp=23.4C, humidity=48%\"\nprint(re.findall(r\"\\d+\\.?\\d*\", log))\nprint(re.findall(r\"[A-Z]\\d+\", log))"
      },
      { type: "break" },
      {
        type: "p",
        html: "Use <code>re.search(pattern, text)</code> to find the first match, and wrap the parts you want to extract in parentheses <code>(...)</code>—called <strong>capture groups</strong>. Always check <code>if m:</code> because <code>re.search</code> returns <code>None</code> when nothing matches:"
      },
      {
        type: "code",
        code: "import re\n\nline = \"OBS target=M31 exp=120s filter=R\"\nm = re.search(r\"target=(\\w+)\\s+exp=(\\d+)s\", line)\nif m:\n    print(\"Target:\", m.group(1), \"Exposure:\", int(m.group(2)))"
      },
      { type: "break" },
      {
        type: "p",
        html: "Notice how <code>re.findall</code> behaves when a pattern contains one capture group:"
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
        explanation: "When a pattern has one capture group <code>(\\d+)</code>, <code>re.findall</code> returns a list of the captured strings—still strings, not ints."
      }
    ],
    task: {
      title: "Extract Measurements from Log Lines",
      prompt: "Write <code>extract_temps(log_text)</code> that finds every temperature reading written as <code>temp=&lt;number&gt;C</code> (including negative numbers and optional decimals) and returns them as a list of <code>float</code>s.",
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
        "An optional minus sign is <code>-?</code>, digits are <code>\\d+</code>, and an optional decimal part is <code>(?:\\.\\d+)?</code>.",
        "Pattern: <code>r\"temp=(-?\\d+(?:\\.\\d+)?)C\"</code>, then convert each match with <code>float()</code>."
      ],
      solution: {
        code: "import re\n\n\ndef extract_temps(log_text):\n    matches = re.findall(r\"temp=(-?\\d+(?:\\.\\d+)?)C\", log_text)\n    return [float(x) for x in matches]",
        explain: [
          "<code>(?:\\.\\d+)?</code> is a non-capturing group for the optional decimal part so the outer parentheses capture the entire number."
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
    id: "s2-2.5",
    chapterId: "s2-ch2",
    number: "2.5",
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
        html: "To compare stars fairly, the <strong>absolute magnitude</strong> <code>M</code> gives the magnitude a star would have at 10 parsecs: <code>M = m - 5 * log10(d / 10)</code>, with <code>d</code> in parsecs. The Sun's absolute magnitude is about 4.83."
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
        "Start with <code>import math</code> and <code>import csv</code> (or split lines after <code>f.readline()</code>), appending <code>(name, absolute_magnitude(m, d))</code> to a list.",
        "<code>sorted(stars, key=lambda star: star[1])</code> puts the smallest <code>M</code> first; <code>enumerate(..., start=1)</code> gives the ranks.",
        "Count bright stars with <code>len([s for s in stars if s[1] &lt; 4.83])</code>."
      ],
      solution: {
        code: "import csv\nimport math\n\n\ndef absolute_magnitude(m, d):\n    return m - 5 * math.log10(d / 10)\n\n\nstars = []\nwith open(\"catalog.csv\", encoding=\"utf-8\") as f:\n    for row in csv.DictReader(f):\n        name = row[\"name\"]\n        m = float(row[\"apparent_mag\"])\n        d = float(row[\"distance_pc\"])\n        stars.append((name, absolute_magnitude(m, d)))\n\nranked = sorted(stars, key=lambda star: star[1])\nfor rank, (name, M) in enumerate(ranked, start=1):\n    print(f\"{rank}. {name}: {M:.2f}\")\n\nbrighter = len([star for star in stars if star[1] < 4.83])\nprint(f\"Brighter than the Sun: {brighter}\")",
        explain: [
          "<code>csv.DictReader</code> accesses columns by name, making the parsing resilient to column order.",
          "Rigel looks dimmer than Sirius from Earth, yet it sits roughly 100 times farther away, so its absolute magnitude reveals far greater luminosity."
        ]
      },
      sampleFiles: {
        "catalog.csv": "name,apparent_mag,distance_pc\nSirius,-1.46,2.64\nVega,0.03,7.68\nRigel,0.13,264\nProxima Centauri,11.13,1.30\nPolaris,1.98,133\n"
      }
    },
    variant: null
  }
];
