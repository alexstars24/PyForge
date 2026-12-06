/* Stage 2 · Chapter 2: Files & Data Formats (s2-2.1 to s2-2.8) */

export const S2_CH2_LESSONS = [
  /* ------------------------------------------------------------------ 2.1 */
  {
    id: "s2-2.1",
    chapterId: "s2-ch2",
    number: "2.1",
    title: "Reading Text & CSV Files",
    pin: "<code>with open(\"data.csv\", encoding=\"utf-8\") as f:</code> · <code>f.readline()</code> · <code>for line in f:</code>",
    body: [
      {
        type: "p",
        html: "So far every program received its data through <code>input()</code> or hard-coded lists. Real measurements and catalogs live in files on disk, stored as raw <strong>bytes</strong> (integers from 0 to 255)."
      },
      {
        type: "p",
        html: "Calling <code>open(\"planets.txt\", encoding=\"utf-8\")</code> asks your <strong>operating system</strong> (macOS, Windows, or Linux) for a <strong>file handle</strong>. That object keeps a read cursor starting at byte 0 and decodes bytes into characters using UTF-8, the standard text encoding. Wrapping <code>open(...)</code> in a <code>with</code> block closes the handle automatically when the block ends:"
      },
      {
        type: "code",
        code: "with open(\"planets.txt\", encoding=\"utf-8\") as f:\n    for line in f:\n        name = line.strip()\n        print(name, len(name))",
        files: { "planets.txt": "Mercury\nVenus\nEarth\n" }
      },
      { type: "break" },
      {
        type: "p",
        html: "Lines in a text file end with an invisible line-break character written <code>\\n</code> (a <strong>newline</strong>, just as <code>\\t</code> represents a tab). Reading from <code>f</code> advances the cursor forward through the file, one line at a time."
      },
      {
        type: "p",
        html: "In a <strong>CSV file</strong> (comma-separated values), row 1 is usually a header naming each column. Calling <code>f.readline()</code> once consumes that header so a <code>for line in f:</code> loop streams only the data rows—without loading a large file all into RAM:"
      },
      {
        type: "code",
        code: "with open(\"stars.csv\", encoding=\"utf-8\") as f:\n    header = f.readline().strip()\n    print(\"Header:\", header)\n    for line in f:\n        parts = line.strip().split(\",\")\n        name, distance = parts[0], float(parts[1])\n        print(f\"{name} is {distance} light-years away\")",
        files: { "stars.csv": "name,distance_ly\nSirius,8.6\nVega,25.0\nAltair,16.7\n" }
      },
      { type: "break" },
      {
        type: "p",
        html: "Every character read from a text file arrives as a <code>str</code>, just like <code>input()</code>. Check what happens if you forget to convert a numeric column before doing math:"
      },
      {
        type: "predict",
        question: "What does this print?",
        code: "line = \"Vega,25.0\\n\"\nparts = line.strip().split(\",\")\nprint(parts[1] * 2)",
        options: ["50.0", "25.025.0", "Error", "Vega,25.0Vega,25.0"],
        correctIndex: 1,
        explanation: "<code>parts[1]</code> is the string <code>\"25.0\"</code>, so <code>* 2</code> repeats the characters. Convert with <code>float(parts[1])</code> first to get <code>50.0</code>."
      }
    ],
    task: {
      title: "Average Lab Reading",
      prompt: "The preloaded file <code>readings.csv</code> stores temperature measurements from an experiment. Count the readings and compute their mean.",
      specs: [
        "<code>readings.csv</code> starts with header <code>time_s,temp_c</code>, followed by one or more data rows.",
        "Print <code>Readings: &lt;n&gt;</code> on line 1 and <code>Average: &lt;value&gt; C</code> on line 2, with the average formatted to 2 decimal places.",
        "Your script must work for any number of rows (Check runs it against multiple files)."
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
        { kind: "require_node", node: "With", message: "Open readings.csv inside a with block." }
      ],
      hints: [
        "Call <code>f.readline()</code> once before looping <code>for line in f:</code> to skip the header.",
        "Split each stripped line on <code>\",\"</code> and convert column 1 with <code>float(...)</code>."
      ],
      solution: {
        code: "total = 0.0\ncount = 0\nwith open(\"readings.csv\", encoding=\"utf-8\") as f:\n    f.readline()\n    for line in f:\n        temp = float(line.strip().split(\",\")[1])\n        total += temp\n        count += 1\nprint(f\"Readings: {count}\")\nprint(f\"Average: {total / count:.2f} C\")",
        explain: [
          "Advancing past the header with <code>f.readline()</code> leaves only numeric data rows for the loop."
        ]
      },
      sampleFiles: { "readings.csv": "time_s,temp_c\n0,20.0\n30,24.5\n60,28.0\n90,31.5\n" }
    },
    variant: {
      title: "Brightest Star in a File",
      prompt: "In astronomy, smaller magnitude values represent brighter stars, and the brightest stars have negative magnitudes. Find the brightest star in <code>stars.csv</code>.",
      specs: [
        "<code>stars.csv</code> starts with header <code>name,magnitude</code>, followed by one or more stars.",
        "Print <code>Brightest: &lt;name&gt; (&lt;magnitude&gt;)</code> for the star with the smallest numeric magnitude.",
        "Do not assume the brightest star appears in a fixed row."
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
        { kind: "require_node", node: "With", message: "Open stars.csv inside a with block." }
      ],
      hints: [
        "Start <code>best_mag = None</code> and replace it whenever <code>best_mag is None or mag &lt; best_mag</code>."
      ],
      solution: {
        code: "best_name = None\nbest_mag = None\nwith open(\"stars.csv\", encoding=\"utf-8\") as f:\n    f.readline()\n    for line in f:\n        parts = line.strip().split(\",\")\n        mag = float(parts[1])\n        if best_mag is None or mag < best_mag:\n            best_name = parts[0]\n            best_mag = mag\nprint(f\"Brightest: {best_name} ({best_mag})\")",
        explain: [
          "Initializing with <code>None</code> works properly even when all magnitudes are negative."
        ]
      },
      sampleFiles: { "stars.csv": "name,magnitude\nVega,0.03\nSirius,-1.46\nPolaris,1.98\n" }
    }
  },

  /* ------------------------------------------------------------------ 2.2 */
  {
    id: "s2-2.2",
    chapterId: "s2-ch2",
    number: "2.2",
    title: "Writing & Appending Files",
    pin: "<code>with open(name, \"w\") as f: f.write(\"line\\n\")</code> · <code>\"a\"</code> appends without erasing",
    body: [
      {
        type: "p",
        html: "Output sent to <code>print()</code> disappears as soon as a program exits. To keep cleaned data or logs for another script to read later, you write them to a file on disk."
      },
      {
        type: "p",
        html: "Pass a mode string as the second argument to <code>open()</code>: <code>\"r\"</code> reads (the default), <code>\"w\"</code> creates or overwrites a file, and <code>\"a\"</code> appends to the end. Unlike <code>print()</code>, <code>f.write(text)</code> adds no line break automatically, so include <code>\\n</code> explicitly:"
      },
      {
        type: "code",
        code: "with open(\"report.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"Trial 1: OK\\n\")\n    f.write(\"Trial 2: OK\\n\")\n\nwith open(\"report.txt\", encoding=\"utf-8\") as f:\n    print(f.read().strip())"
      },
      { type: "break" },
      {
        type: "p",
        html: "Mode <code>\"w\"</code> truncates an existing file down to zero bytes before writing anything. When adding new lines to a log file without losing earlier entries, open it with mode <code>\"a\"</code> instead:"
      },
      {
        type: "code",
        code: "with open(\"events.log\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"boot\\n\")\nwith open(\"events.log\", \"a\", encoding=\"utf-8\") as f:\n    f.write(\"ready\\n\")\n\nwith open(\"events.log\", encoding=\"utf-8\") as f:\n    print(f.read().strip())"
      },
      { type: "break" },
      {
        type: "p",
        html: "Trace what happens when the same filename is opened twice in <code>\"w\"</code> mode:"
      },
      {
        type: "predict",
        question: "What does this print?",
        code: "with open(\"log.txt\", \"w\") as f:\n    f.write(\"first\\n\")\nwith open(\"log.txt\", \"w\") as f:\n    f.write(\"second\\n\")\nwith open(\"log.txt\") as f:\n    print(f.read().strip())",
        options: ["second", "first\nsecond", "first", "Error"],
        correctIndex: 0,
        explanation: "The second <code>open(\"log.txt\", \"w\")</code> erases the previous contents before writing <code>\"second\\n\"</code>. Use mode <code>\"a\"</code> to preserve earlier lines."
      }
    ],
    task: {
      title: "Filter & Save Clean Readings",
      prompt: "Read <code>raw.txt</code> (one number per line, possibly containing blank lines or negative error codes) and save only the valid readings to <code>clean.txt</code>.",
      specs: [
        "Ignore blank lines and any reading strictly less than <code>0</code>.",
        "Write each kept reading on its own line in <code>clean.txt</code>, formatted to 1 decimal place (preserve original order).",
        "If no readings are kept, create an empty <code>clean.txt</code>.",
        "Print <code>Saved &lt;count&gt; values</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: null, output: "Saved 3 values\n(clean.txt contains 12.5, 0.0, 18.2 on separate lines)" }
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
        "Strip each line and skip it if empty before calling <code>float(...)</code>.",
        "Open <code>clean.txt</code> with mode <code>\"w\"</code> and write each formatted number followed by <code>\"\\n\"</code>."
      ],
      solution: {
        code: "kept = []\nwith open(\"raw.txt\", encoding=\"utf-8\") as f:\n    for line in f:\n        text = line.strip()\n        if not text:\n            continue\n        val = float(text)\n        if val >= 0:\n            kept.append(f\"{val:.1f}\")\n\nwith open(\"clean.txt\", \"w\", encoding=\"utf-8\") as out:\n    for item in kept:\n        out.write(item + \"\\n\")\n\nprint(f\"Saved {len(kept)} values\")",
        explain: [
          "Skipping empty lines avoids <code>ValueError</code> on <code>float(\"\")</code>, and opening in <code>\"w\"</code> mode always creates <code>clean.txt</code> even when zero values pass."
        ]
      },
      sampleFiles: { "raw.txt": "12.5\n\n-99.0\n0\n18.24\n" }
    },
    variant: {
      title: "Append Log Entries",
      prompt: "Write <code>append_log(filename, message)</code> to record a new line without erasing earlier lines and report the updated line count.",
      specs: [
        "Append <code>message</code> as one new line at the end of <code>filename</code> (creating the file if it does not exist yet).",
        "Return the total number of lines now stored in <code>filename</code> as an <code>int</code>."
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
        "Open <code>filename</code> in mode <code>\"a\"</code> and write <code>message + \"\\n\"</code>, then read it back and count lines with <code>.splitlines()</code>."
      ],
      solution: {
        code: "def append_log(filename, message):\n    with open(filename, \"a\", encoding=\"utf-8\") as f:\n        f.write(message + \"\\n\")\n    with open(filename, encoding=\"utf-8\") as f:\n        return len(f.read().splitlines())",
        explain: [
          "Mode <code>\"a\"</code> appends to existing files and creates new files automatically."
        ]
      }
    }
  },

  /* ------------------------------------------------------------------ 2.3 */
  {
    id: "s2-2.3",
    chapterId: "s2-ch2",
    number: "2.3",
    title: "Working with Paths (pathlib)",
    pin: "<code>from pathlib import Path</code> · <code>p / \"file.csv\"</code> · <code>.stem</code> <code>.suffix</code> <code>.exists()</code> <code>.read_text()</code>",
    body: [
      {
        type: "p",
        html: "Programs often inspect filenames, swap extensions (such as turning <code>run01.csv</code> into <code>run01_clean.txt</code>), or combine folder names with filenames. Doing that with string slicing and <code>+ \"/\" +</code> is fragile and breaks across operating systems."
      },
      {
        type: "p",
        html: "Python's standard <code>pathlib.Path</code> treats a file path as a structured object. Use <code>/</code> to join folders and filenames, and read parts directly with <code>.parent</code>, <code>.name</code>, <code>.stem</code> (name without extension), and <code>.suffix</code> (the extension):"
      },
      {
        type: "code",
        code: "from pathlib import Path\n\np = Path(\"data\") / \"trials\" / \"cooling_01.csv\"\nprint(\"parent:\", p.parent)\nprint(\"name:\", p.name, \"| stem:\", p.stem, \"| suffix:\", p.suffix)\nprint(\"renamed:\", p.with_suffix(\".json\"))"
      },
      { type: "break" },
      {
        type: "p",
        html: "For small text files, <code>Path</code> also provides direct helpers so you can skip a multi-line <code>with open(...)</code> block. Use <code>.exists()</code> to check whether a file is present, <code>.read_text(encoding=\"utf-8\")</code> to read it as one string, and <code>.write_text(text, encoding=\"utf-8\")</code> to write and close it:"
      },
      {
        type: "code",
        code: "from pathlib import Path\n\nnotes = Path(\"notes.txt\")\nprint(\"Before write:\", notes.exists())\nnotes.write_text(\"Line A\\nLine B\\n\", encoding=\"utf-8\")\nprint(\"After write:\", notes.exists(), notes.read_text(encoding=\"utf-8\").splitlines())"
      },
      { type: "break" },
      {
        type: "p",
        html: "Notice how <code>.stem</code> and <code>.suffix</code> split a filename at its last dot:"
      },
      {
        type: "predict",
        question: "What does this print?",
        code: "from pathlib import Path\np = Path(\"logs/sensor.v2.csv\")\nprint(p.stem, p.suffix)",
        options: [
          "sensor.v2 .csv",
          "sensor .v2.csv",
          "logs/sensor.v2 .csv",
          "sensor.v2 csv"
        ],
        correctIndex: 0,
        explanation: "<code>.stem</code> drops the folder and only the final extension (<code>sensor.v2</code>), and <code>.suffix</code> keeps the leading dot (<code>.csv</code>)."
      }
    ],
    task: {
      title: "Build Clean Output Paths & Read Safely",
      prompt: "Write two path helpers using <code>pathlib.Path</code>.",
      specs: [
        "Define <code>make_output_path(input_path, suffix_tag, new_ext)</code> taking a path string (like <code>\"data/run1.csv\"</code>), a tag (like <code>\"clean\"</code>), and an extension (like <code>\".txt\"</code>).",
        "Return a POSIX path string in the same parent folder named <code>&lt;stem&gt;_&lt;suffix_tag&gt;&lt;new_ext&gt;</code> (for example <code>\"data/run1_clean.txt\"</code>; if there is no parent folder, return <code>\"run1_clean.txt\"</code>).",
        "Define <code>read_or_default(filename, default=\"\")</code> returning the text of <code>filename</code> if it exists on disk, or <code>default</code> if the file is missing."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "make_output_path('data/run1.csv', 'clean', '.txt')", output: "'data/run1_clean.txt'" },
        { input: "read_or_default('missing.txt', 'N/A')", output: "'N/A'" }
      ],
      tests: [
        {
          label: "make_output_path preserves parent folder and handles top-level files",
          testCode: "_result = (make_output_path('data/run1.csv', 'clean', '.txt'), make_output_path('notes.md', 'backup', '.bak'))",
          expectedReturnPy: "('data/run1_clean.txt', 'notes_backup.bak')"
        },
        {
          label: "read_or_default reads existing file and falls back when missing",
          files: { "hello.txt": "hi there" },
          testCode: "_result = (read_or_default('hello.txt', 'none'), read_or_default('absent.txt', 'none'))",
          expectedReturnPy: "('hi there', 'none')"
        }
      ],
      astConstraints: [
        { kind: "require_call", name: "Path", message: "Use pathlib.Path in your helpers." }
      ],
      hints: [
        "Build the new path with <code>p = Path(input_path)</code> and <code>(p.parent / f\"{p.stem}_{suffix_tag}{new_ext}\").as_posix()</code>.",
        "In <code>read_or_default</code>, check <code>if p.exists(): return p.read_text(encoding=\"utf-8\")</code>."
      ],
      solution: {
        code: "from pathlib import Path\n\n\ndef make_output_path(input_path, suffix_tag, new_ext):\n    p = Path(input_path)\n    out = p.parent / f\"{p.stem}_{suffix_tag}{new_ext}\"\n    return out.as_posix()\n\n\ndef read_or_default(filename, default=\"\"):\n    p = Path(filename)\n    if p.exists():\n        return p.read_text(encoding=\"utf-8\")\n    return default",
        explain: [
          "<code>Path.parent</code> is <code>.</code> for a top-level file, so <code>p.parent / name</code> formats cleanly without a stray leading slash."
        ]
      }
    },
    variant: {
      title: "Count File Extensions",
      prompt: "Write <code>extension_counts(paths)</code> returning a dictionary mapping each lowercased file extension (such as <code>\".py\"</code>, or <code>\"\"</code> if none) to how many paths have it.",
      specs: [
        "Accept a list of file path strings with mixed letter cases.",
        "Return a plain <code>dict</code> mapping each lowercased extension (including the leading dot, or <code>\"\"</code> when a filename has no extension) to its count."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "extension_counts(['a.py', 'dir/B.PY', 'README', 'data.csv'])", output: "{'.py': 2, '': 1, '.csv': 1}" }
      ],
      tests: [
        {
          label: "Counts extensions case-insensitively including extensionless files",
          call: "extension_counts",
          args: [["a.py", "dir/B.PY", "README", "sub/data.csv"]],
          expectedReturn: { ".py": 2, "": 1, ".csv": 1 }
        },
        { label: "Empty list -> {}", call: "extension_counts", args: [[]], expectedReturn: {} }
      ],
      astConstraints: [
        { kind: "require_call", name: "Path", message: "Use Path(...).suffix to extract extensions." }
      ],
      hints: [
        "Combine <code>Path(p).suffix.lower()</code> with <code>Counter</code> from Chapter 1, then wrap in <code>dict(...)</code>."
      ],
      solution: {
        code: "from collections import Counter\nfrom pathlib import Path\n\n\ndef extension_counts(paths):\n    return dict(Counter(Path(p).suffix.lower() for p in paths))",
        explain: [
          "<code>Path(p).suffix</code> handles folders and filenames without extensions automatically."
        ]
      }
    }
  },

  /* ------------------------------------------------------------------ 2.4 */
  {
    id: "s2-2.4",
    chapterId: "s2-ch2",
    number: "2.4",
    title: "CSV Files with the csv Module",
    pin: "<code>csv.DictReader(f)</code> · <code>csv.writer(f)</code> · <code>open(..., newline=\"\")</code>",
    body: [
      {
        type: "p",
        html: "Splitting lines with <code>.split(\",\")</code> works only on toy files. In real CSV tables, a single text cell can contain commas wrapped in quotes—such as <code>\"Kepler-186, f\",1.17</code>—and splitting blindly on commas breaks that cell in two."
      },
      {
        type: "p",
        html: "Python's built-in <code>csv</code> module handles quotes and escaping automatically. <code>csv.DictReader(f)</code> reads row 1 as column headers and yields each data row as a dictionary keyed by column name:"
      },
      {
        type: "code",
        code: "import csv\n\nwith open(\"exoplanets.csv\", encoding=\"utf-8\", newline=\"\") as f:\n    for row in csv.DictReader(f):\n        print(row[\"name\"], \"->\", float(row[\"radius_earth\"]))",
        files: { "exoplanets.csv": "name,radius_earth\n\"Kepler-186, f\",1.17\nTRAPPIST-1e,0.92\n" }
      },
      { type: "break" },
      {
        type: "p",
        html: "When writing a CSV file, pass <code>newline=\"\"</code> to <code>open()</code> so the <code>csv</code> module manages line endings consistently across operating systems. Using <code>csv.writer(f)</code> quotes any field containing commas automatically:"
      },
      {
        type: "code",
        code: "import csv\n\nwith open(\"out.csv\", \"w\", encoding=\"utf-8\", newline=\"\") as f:\n    w = csv.writer(f)\n    w.writerow([\"mission\", \"agencies\"])\n    w.writerow([\"JWST\", \"NASA, ESA, CSA\"])\n\nwith open(\"out.csv\", encoding=\"utf-8\") as f:\n    print(f.read().strip())"
      },
      { type: "break" },
      {
        type: "p",
        html: "Even with <code>csv.DictReader</code>, CSV files carry no data-type tags. Check what type each value arrives as:"
      },
      {
        type: "predict",
        question: "What does this print?",
        code: "import csv\nlines = [\"item,qty\", \"bolts,12\"]\nrow = next(csv.DictReader(lines))\nprint(type(row[\"qty\"]).__name__, row[\"qty\"] == 12)",
        options: ["str False", "int True", "str True", "Error"],
        correctIndex: 0,
        explanation: "Every cell from <code>csv.DictReader</code> starts as a <code>str</code>, so <code>\"12\" == 12</code> is <code>False</code> until you convert with <code>int(...)</code>."
      }
    ],
    task: {
      title: "Filter & Export Active Missions CSV",
      prompt: "Read <code>missions.csv</code>, keep only active missions, and export their names and launch years to <code>active.csv</code>.",
      specs: [
        "<code>missions.csv</code> has columns <code>name,agency,year,status</code>; agency names may contain commas inside quotes.",
        "Keep rows whose <code>status</code> is <code>\"active\"</code>, preserving their original order.",
        "Write <code>active.csv</code> with header <code>name,year</code> followed by the kept rows.",
        "Print <code>Exported &lt;count&gt; missions</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: null, output: "Exported 2 missions\n(active.csv contains header name,year plus active rows)" }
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
        "Read <code>missions.csv</code> with <code>csv.DictReader(f)</code> and collect <code>[row[\"name\"], row[\"year\"]]</code> when <code>row[\"status\"] == \"active\"</code>.",
        "Write the header row <code>[\"name\", \"year\"]</code> first with <code>writer.writerow(...)</code>, then each kept row."
      ],
      solution: {
        code: "import csv\n\nkept = []\nwith open(\"missions.csv\", encoding=\"utf-8\", newline=\"\") as f:\n    for row in csv.DictReader(f):\n        if row[\"status\"] == \"active\":\n            kept.append([row[\"name\"], row[\"year\"]])\n\nwith open(\"active.csv\", \"w\", encoding=\"utf-8\", newline=\"\") as out:\n    w = csv.writer(out)\n    w.writerow([\"name\", \"year\"])\n    for item in kept:\n        w.writerow(item)\n\nprint(f\"Exported {len(kept)} missions\")",
        explain: [
          "<code>csv.DictReader</code> parses quoted fields like <code>\"NASA, JPL\"</code> as a single column."
        ]
      },
      sampleFiles: {
        "missions.csv": "name,agency,year,status\nVoyager 1,\"NASA, JPL\",1977,active\nCassini,NASA/ESA,1997,ended\nJWST,\"NASA, ESA, CSA\",2021,active\n"
      }
    },
    variant: {
      title: "Sum Column by Category",
      prompt: "Write <code>category_totals(filename)</code> reading a CSV with columns <code>category,amount</code> and returning each category's rounded total.",
      specs: [
        "Sum the numeric <code>amount</code> values for each distinct <code>category</code> in <code>filename</code>.",
        "Return a dictionary <code>{category: total}</code> with each total rounded to 2 decimal places."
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
        "Accumulate sums with a <code>defaultdict(float)</code> (or <code>totals.get(cat, 0.0)</code>), then round each value in a dict comprehension."
      ],
      solution: {
        code: "import csv\nfrom collections import defaultdict\n\n\ndef category_totals(filename):\n    totals = defaultdict(float)\n    with open(filename, encoding=\"utf-8\", newline=\"\") as f:\n        for row in csv.DictReader(f):\n            totals[row[\"category\"]] += float(row[\"amount\"])\n    return {k: round(v, 2) for k, v in totals.items()}",
        explain: [
          "Pairing <code>csv.DictReader</code> with <code>defaultdict(float)</code> sums arbitrary categories cleanly."
        ]
      }
    }
  },

  /* ------------------------------------------------------------------ 2.5 */
  {
    id: "s2-2.5",
    chapterId: "s2-ch2",
    number: "2.5",
    title: "Nested Data with JSON",
    pin: "<code>json.load(f)</code> / <code>json.dump(obj, f, indent=2)</code> · <code>json.loads(s)</code> / <code>json.dumps(obj)</code>",
    body: [
      {
        type: "p",
        html: "CSV fits flat tables of rows and columns, yet real settings and data often nest lists inside dictionaries. Live Python objects exist only in RAM while a program runs."
      },
      {
        type: "p",
        html: "To store nested data on disk or exchange it with other software, you <strong>serialize</strong> it into a standard text format and later <strong>deserialize</strong> it back. <strong>JSON</strong> (JavaScript Object Notation) is the standard text format for nested structures, mapping almost 1-to-1 onto Python types:"
      },
      {
        type: "table",
        headers: ["Python", "JSON", "Key detail"],
        rows: [
          ["dict", "{ \"key\": value }", "Keys must be double-quoted strings"],
          ["list / tuple", "[1, 2, 3]", "Both become JSON arrays (load back as list)"],
          ["True / False / None", "true / false / null", "Lowercase literals in JSON"],
          ["int / float / str", "42 / 3.14 / \"hi\"", "Types survive round-trip (unlike CSV)"]
        ]
      },
      { type: "break" },
      {
        type: "p",
        html: "Python's <code>json</code> module provides two pairs of functions. <code>json.dumps</code> and <code>json.loads</code> (the <code>s</code> stands for <em>string</em>) convert between Python objects and JSON strings in memory; passing <code>indent=2</code> formats output across multiple lines for readability:"
      },
      {
        type: "code",
        code: "import json\n\nmission = {\"name\": \"Voyager 1\", \"launched\": 1977, \"active\": True, \"targets\": [\"Jupiter\", \"Saturn\"]}\ntext = json.dumps(mission, indent=2)\nprint(text)\nrestored = json.loads(text)\nprint(restored[\"targets\"][0], type(restored[\"launched\"]).__name__)"
      },
      { type: "break" },
      {
        type: "p",
        html: "The second pair, <code>json.dump</code> and <code>json.load</code> (without <code>s</code>), writes directly to and reads directly from open file handles:"
      },
      {
        type: "code",
        code: "import json\n\nconfig = {\"theme\": \"obsidian\", \"retries\": 3}\nwith open(\"settings.json\", \"w\", encoding=\"utf-8\") as f:\n    json.dump(config, f, indent=2)\n\nwith open(\"settings.json\", encoding=\"utf-8\") as f:\n    loaded = json.load(f)\nprint(loaded[\"theme\"], loaded[\"retries\"] + 1)"
      },
      { type: "break" },
      {
        type: "p",
        html: "Compare JSON types after loading against CSV strings:"
      },
      {
        type: "predict",
        question: "What does this print?",
        code: "import json\ndata = json.loads('{\"count\": 3, \"ok\": true, \"note\": null}')\nprint(type(data[\"count\"]).__name__, data[\"ok\"], data[\"note\"])",
        options: ["int True None", "str True None", "int true null", "Error"],
        correctIndex: 0,
        explanation: "JSON preserves types: <code>3</code> becomes Python <code>int</code>, <code>true</code> becomes <code>True</code>, and <code>null</code> becomes <code>None</code>."
      }
    ],
    task: {
      title: "Build a JSON Summary from CSV",
      prompt: "Read <code>missions.csv</code> and write a structured JSON summary of active missions to <code>summary.json</code>.",
      specs: [
        "<code>missions.csv</code> has columns <code>name,agency,year,status</code>.",
        "Write a JSON object to <code>summary.json</code> with two keys: <code>\"active_count\"</code> (integer count of active missions) and <code>\"missions\"</code> (list of active mission names in file order).",
        "Print <code>Active: &lt;active_count&gt;</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: null, output: "Active: 2\n(summary.json holds {\"active_count\": 2, \"missions\": [\"Voyager 1\", \"JWST\"]})" }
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
        { kind: "require_call", name: "dump", message: "Write summary.json with json.dump()." }
      ],
      hints: [
        "Collect active mission names with <code>csv.DictReader</code>.",
        "Create <code>summary = {\"active_count\": len(active), \"missions\": active}</code> and save it with <code>json.dump(summary, out, indent=2)</code>."
      ],
      solution: {
        code: "import csv\nimport json\n\nactive = []\nwith open(\"missions.csv\", encoding=\"utf-8\", newline=\"\") as f:\n    for row in csv.DictReader(f):\n        if row[\"status\"] == \"active\":\n            active.append(row[\"name\"])\n\nsummary = {\"active_count\": len(active), \"missions\": active}\nwith open(\"summary.json\", \"w\", encoding=\"utf-8\") as out:\n    json.dump(summary, out, indent=2)\n\nprint(f\"Active: {len(active)}\")",
        explain: [
          "Reading tabular CSV rows and exporting a nested JSON report is a standard data-pipeline step."
        ]
      },
      sampleFiles: {
        "missions.csv": "name,agency,year,status\nVoyager 1,\"NASA, JPL\",1977,active\nCassini,NASA/ESA,1997,ended\nJWST,\"NASA, ESA, CSA\",2021,active\n"
      }
    },
    variant: {
      title: "Average Nested JSON Scores",
      prompt: "Write <code>team_averages(json_text)</code> parsing a JSON list of team records and returning each team's rounded average score.",
      specs: [
        "<code>json_text</code> encodes a JSON array of objects, each with string <code>\"name\"</code> and non-empty numeric list <code>\"scores\"</code>.",
        "Return a dictionary mapping each team name to its mean score rounded to 2 decimal places (<code>{}</code> for an empty array)."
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
        "Call <code>teams = json.loads(json_text)</code>, then build the output with a dict comprehension."
      ],
      solution: {
        code: "import json\n\n\ndef team_averages(json_text):\n    teams = json.loads(json_text)\n    return {t[\"name\"]: round(sum(t[\"scores\"]) / len(t[\"scores\"]), 2) for t in teams}",
        explain: [
          "<code>json.loads</code> converts the JSON string directly into Python lists, dicts, and numbers."
        ]
      }
    }
  },

  /* ------------------------------------------------------------------ 2.6 */
  {
    id: "s2-2.6",
    chapterId: "s2-ch2",
    number: "2.6",
    title: "Intro to Regular Expressions (re)",
    pin: "<code>re.findall(r\"\\d+\", text)</code> · <code>m = re.search(r\"...\", text)</code> · <code>m.group(1)</code>",
    body: [
      {
        type: "p",
        html: "Instrument logs and scraped text rarely come in tidy CSV or JSON form—you often face lines like <code>\"[12:04] Sensor A7: temp=23.4C, status=OK\"</code>. Splitting by spaces or colons breaks as soon as punctuation varies."
      },
      {
        type: "p",
        html: "Python's <code>re</code> module searches strings by <strong>text pattern</strong> (a regular expression). Prefix patterns with <code>r\"...\"</code> (a <strong>raw string</strong>) so backslashes like <code>\\d</code> reach <code>re</code> unchanged instead of acting as Python escapes like <code>\\n</code>:"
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
        html: "<code>re.findall(pattern, text)</code> scans the entire string and returns a list of every match:"
      },
      {
        type: "code",
        code: "import re\n\nlog = \"[12:04] Sensor A7: temp=23.4C, humidity=48%\"\nprint(\"Numbers:\", re.findall(r\"\\d+\\.?\\d*\", log))\nprint(\"Sensor IDs:\", re.findall(r\"[A-Z]\\d+\", log))"
      },
      { type: "break" },
      {
        type: "p",
        html: "When you want structured fields from the first match, call <code>re.search(pattern, text)</code>. It returns a match object (or <code>None</code> if nothing matched, so always check <code>if m:</code>). Wrap pieces you want to extract in parentheses <code>(...)</code> and read them with <code>m.group(1)</code>, <code>m.group(2)</code>:"
      },
      {
        type: "code",
        code: "import re\n\nline = \"OBS target=M31 exp=120s filter=R\"\nm = re.search(r\"target=(\\w+)\\s+exp=(\\d+)s\", line)\nif m:\n    print(\"Target:\", m.group(1), \"Exposure:\", int(m.group(2)))"
      },
      { type: "break" },
      {
        type: "p",
        html: "When a pattern passed to <code>re.findall</code> contains one capture group <code>(...)</code>, notice what gets returned:"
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
        explanation: "With one capture group <code>(\\d+)</code>, <code>re.findall</code> returns only the captured substrings—still as strings until converted."
      }
    ],
    task: {
      title: "Extract Temperatures from Log Text",
      prompt: "Write <code>extract_temps(log_text)</code> pulling every temperature reading of the form <code>temp=&lt;number&gt;C</code> out of noisy log text.",
      specs: [
        "Match integer, decimal, and negative readings such as <code>temp=24.5C</code>, <code>temp=-3C</code>, and <code>temp=0.0C</code>.",
        "Ignore unrelated numeric fields such as <code>pressure=101kPa</code> or <code>voltage=3.3V</code>.",
        "Return a list of <code>float</code> values in order of appearance (<code>[]</code> if none match)."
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
        { kind: "require_call", name: "findall", message: "Use re.findall() to extract the readings." }
      ],
      hints: [
        "Match optional minus with <code>-?</code>, digits with <code>\\d+</code>, and optional decimal part with <code>\\.?\\d*</code>.",
        "Pattern <code>r\"temp=(-?\\d+\\.?\\d*)C\"</code> captures just the numeric text; convert each match with <code>float(x)</code>."
      ],
      solution: {
        code: "import re\n\n\ndef extract_temps(log_text):\n    matches = re.findall(r\"temp=(-?\\d+\\.?\\d*)C\", log_text)\n    return [float(x) for x in matches]",
        explain: [
          "The capture group isolates the signed number inside <code>temp=...C</code>, and a list comprehension converts each match to <code>float</code>."
        ]
      }
    },
    variant: {
      title: "Parse ISO Date",
      prompt: "Write <code>parse_date(text)</code> extracting the first <code>YYYY-MM-DD</code> date found inside <code>text</code>.",
      specs: [
        "Find the first substring formatted as 4 digits, a hyphen, 2 digits, a hyphen, and 2 digits.",
        "Return <code>(year, month, day)</code> as integers, or <code>None</code> if no date appears."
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
        "Use three capture groups with exact digit counts: <code>r\"(\\d{4})-(\\d{2})-(\\d{2})\"</code>.",
        "Check <code>if not m: return None</code> before converting <code>m.group(1)</code>, <code>m.group(2)</code>, and <code>m.group(3)</code> to <code>int</code>."
      ],
      solution: {
        code: "import re\n\n\ndef parse_date(text):\n    m = re.search(r\"(\\d{4})-(\\d{2})-(\\d{2})\", text)\n    if not m:\n        return None\n    return (int(m.group(1)), int(m.group(2)), int(m.group(3)))",
        explain: [
          "<code>\\d{4}</code> and <code>\\d{2}</code> enforce the exact <code>YYYY-MM-DD</code> field widths."
        ]
      }
    }
  },

  /* ------------------------------------------------------------------ 2.7 */
  {
    id: "s2-2.7",
    chapterId: "s2-ch2",
    number: "2.7",
    title: "Star Catalog Analyzer",
    isMiniProgram: true,
    pin: "<code>import math, csv</code> · <code>M = m - 5 * math.log10(d / 10)</code> · <code>sorted(..., key=...)</code>",
    body: [
      {
        type: "p",
        html: "Astronomers express stellar brightness using <strong>magnitudes</strong>, where smaller numbers indicate brighter stars. <strong>Apparent magnitude</strong> <code>m</code> measures how bright a star looks from Earth, combining its true power and its distance."
      },
      {
        type: "p",
        html: "To compare stars on equal footing, <strong>absolute magnitude</strong> <code>M</code> asks how bright each star would appear from 10 <strong>parsecs</strong> (1 parsec ≈ 3.26 light-years): <code>M = m - 5 * math.log10(d / 10)</code>. The Sun's absolute magnitude is 4.83:"
      },
      {
        type: "code",
        code: "import math\n\nm = -1.46   # Sirius, apparent magnitude\nd = 2.64    # distance in parsecs\nM = m - 5 * math.log10(d / 10)\nprint(round(M, 2))"
      }
    ],
    task: {
      title: "Star Catalog Analyzer",
      prompt: "Read <code>catalog.csv</code>, compute each star's absolute magnitude, and rank the catalog from most luminous to least luminous.",
      specs: [
        "Define <code>absolute_magnitude(m, d)</code> returning <code>m - 5 * math.log10(d / 10)</code>.",
        "Read <code>catalog.csv</code> (columns: <code>name,apparent_mag,distance_pc</code>) and rank every star from smallest <code>M</code> (most luminous) to largest <code>M</code>.",
        "Print numbered lines <code>&lt;rank&gt;. &lt;name&gt;: &lt;M&gt;</code> starting at 1, with <code>M</code> formatted to 2 decimal places.",
        "On the final line, print <code>Brighter than the Sun: &lt;count&gt;</code> for stars with <code>M &lt; 4.83</code>."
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
        { kind: "require_node", node: "With", message: "Read catalog.csv inside a with block." },
        { kind: "require_call", name: "sorted", message: "Rank the stars with sorted()." }
      ],
      hints: [
        "Parse <code>catalog.csv</code> with <code>csv.DictReader</code> and collect <code>(name, absolute_magnitude(m, d))</code> pairs.",
        "Sort with <code>key=lambda star: star[1]</code> and print ranks using <code>enumerate(..., start=1)</code>.",
        "Count luminous stars with <code>sum(1 for _, M in stars if M &lt; 4.83)</code>."
      ],
      solution: {
        code: "import csv\nimport math\n\n\ndef absolute_magnitude(m, d):\n    return m - 5 * math.log10(d / 10)\n\n\nstars = []\nwith open(\"catalog.csv\", encoding=\"utf-8\", newline=\"\") as f:\n    for row in csv.DictReader(f):\n        name = row[\"name\"]\n        m = float(row[\"apparent_mag\"])\n        d = float(row[\"distance_pc\"])\n        stars.append((name, absolute_magnitude(m, d)))\n\nranked = sorted(stars, key=lambda star: star[1])\nfor rank, (name, M) in enumerate(ranked, start=1):\n    print(f\"{rank}. {name}: {M:.2f}\")\n\nbrighter = sum(1 for _, M in stars if M < 4.83)\nprint(f\"Brighter than the Sun: {brighter}\")",
        explain: [
          "Rigel looks dimmer than Sirius from Earth, yet sits roughly 100 times farther away, so its absolute magnitude reveals far greater luminosity."
        ]
      },
      sampleFiles: {
        "catalog.csv": "name,apparent_mag,distance_pc\nSirius,-1.46,2.64\nVega,0.03,7.68\nRigel,0.13,264\nProxima Centauri,11.13,1.30\nPolaris,1.98,133\n"
      }
    },
    variant: null
  },

  /* ------------------------------------------------------------------ 2.8 */
  {
    id: "s2-2.8",
    chapterId: "s2-ch2",
    number: "2.8",
    title: "Chapter 2 Review",
    body: [],
    task: {
      title: "Observatory Log to JSON Report",
      prompt: "Parse a raw observatory text log and export a structured JSON summary of exposure times per target.",
      specs: [
        "Define <code>summarize_log(log_path, out_path)</code>.",
        "Read <code>log_path</code>, which contains mixed lines; valid observation lines contain <code>target=&lt;word&gt;</code> and <code>exp=&lt;integer&gt;s</code> (ignore lines missing either field).",
        "Sum total exposure seconds per target and write a JSON object to <code>out_path</code> mapping each target name to its total integer exposure.",
        "Return the resulting dictionary."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "summarize_log('obs.log', 'totals.json')", output: "{'M31': 180, 'M42': 60} (and saved to totals.json)" }
      ],
      tests: [
        {
          label: "Extracts valid observations, ignores noise, and writes JSON",
          files: {
            "obs.log": "[21:00] dome opened\n[21:05] OBS target=M31 exp=120s filter=R\n[21:10] cloud warning\n[21:15] OBS target=M42 exp=60s filter=B\n[21:20] OBS target=M31 exp=60s filter=V\n"
          },
          call: "summarize_log",
          args: ["obs.log", "totals.json"],
          expectedReturn: { M31: 180, M42: 60 },
          expectedFiles: { "totals.json": "{\"M31\": 180, \"M42\": 60}" }
        },
        {
          label: "No matching lines writes empty JSON object",
          files: { "empty.log": "weather check ok\ncalibration complete\n" },
          call: "summarize_log",
          args: ["empty.log", "empty.json"],
          expectedReturn: {},
          expectedFiles: { "empty.json": "{}" }
        }
      ],
      astConstraints: [],
      hints: [
        "Read lines from <code>log_path</code> and match each line with <code>re.search(r\"target=(\\w+).*?exp=(\\d+)s\", line)</code> (or two separate searches).",
        "Accumulate exposure seconds in a <code>defaultdict(int)</code>, convert with <code>dict(...)</code>, and write to <code>out_path</code> with <code>json.dump</code>."
      ],
      solution: {
        code: "import json\nimport re\nfrom collections import defaultdict\n\n\ndef summarize_log(log_path, out_path):\n    totals = defaultdict(int)\n    with open(log_path, encoding=\"utf-8\") as f:\n        for line in f:\n            m_target = re.search(r\"target=(\\w+)\", line)\n            m_exp = re.search(r\"exp=(\\d+)s\", line)\n            if m_target and m_exp:\n                totals[m_target.group(1)] += int(m_exp.group(1))\n    result = dict(totals)\n    with open(out_path, \"w\", encoding=\"utf-8\") as out:\n        json.dump(result, out, indent=2)\n    return result",
        explain: [
          "Searching for <code>target=</code> and <code>exp=</code> independently works even if the two fields appear in either order."
        ]
      },
      sampleFiles: {
        "obs.log": "[21:00] dome opened\n[21:05] OBS target=M31 exp=120s filter=R\n[21:10] cloud warning\n[21:15] OBS target=M42 exp=60s filter=B\n[21:20] OBS target=M31 exp=60s filter=V\n"
      }
    },
    variant: {
      title: "Merge & Deduplicate CSV Catalogs",
      prompt: "Combine two CSV catalogs into one sorted CSV without duplicate IDs.",
      specs: [
        "Define <code>merge_catalogs(file_a, file_b, out_file)</code>.",
        "Both input CSVs have header <code>id,name</code>. If an <code>id</code> appears in both files, keep the row from <code>file_a</code>.",
        "Write <code>out_file</code> with header <code>id,name</code> and all unique rows sorted ascending by <code>id</code>.",
        "Return the total number of unique rows written."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "merge_catalogs('a.csv', 'b.csv', 'merged.csv')", output: "3 (merged.csv sorted by id)" }
      ],
      tests: [
        {
          label: "Merges, prefers file_a on duplicate id, and sorts by id",
          files: {
            "a.csv": "id,name\nM42,Orion Nebula\nM31,Andromeda\n",
            "b.csv": "id,name\nM31,Andromeda Duplicate\nM45,Pleiades\n"
          },
          call: "merge_catalogs",
          args: ["a.csv", "b.csv", "merged.csv"],
          expectedReturn: 3,
          expectedFiles: { "merged.csv": "id,name\nM31,Andromeda\nM42,Orion Nebula\nM45,Pleiades\n" }
        }
      ],
      astConstraints: [],
      hints: [
        "Read <code>file_a</code> into a dict <code>{id: name}</code>, then add rows from <code>file_b</code> only when <code>row[\"id\"] not in entries</code>.",
        "Write rows in <code>sorted(entries)</code> order using <code>csv.writer</code>."
      ],
      solution: {
        code: "import csv\n\n\ndef merge_catalogs(file_a, file_b, out_file):\n    entries = {}\n    for path in (file_a, file_b):\n        with open(path, encoding=\"utf-8\", newline=\"\") as f:\n            for row in csv.DictReader(f):\n                if row[\"id\"] not in entries:\n                    entries[row[\"id\"]] = row[\"name\"]\n    with open(out_file, \"w\", encoding=\"utf-8\", newline=\"\") as out:\n        w = csv.writer(out)\n        w.writerow([\"id\", \"name\"])\n        for cid in sorted(entries):\n            w.writerow([cid, entries[cid]])\n    return len(entries)",
        explain: [
          "Reading <code>file_a</code> first and skipping keys already in <code>entries</code> preserves <code>file_a</code> on collisions."
        ]
      }
    }
  }
];
