/* Stage 2 · Chapter 6: Stage 2 Mixed Practice (s2-6.1 to s2-6.5) */
/* Blank-canvas synthesis across Stage 2: comprehensions, collections, recursion, files/JSON/re, dataclasses, validation, binary search. */

export const S2_CH6_LESSONS = [
  /* ------------------------------------------------------------------ 6.1 */
  {
    id: "s2-6.1",
    chapterId: "s2-ch6",
    number: "6.1",
    title: "Nested Config Diff",
    body: [],
    task: {
      title: "Compare Arbitrarily Nested Dictionaries",
      prompt: "Write <code>changed_keys(old_cfg, new_cfg)</code> returning a sorted list of dot-separated paths whose values differ between two arbitrarily nested configuration dictionaries.",
      specs: [
        "<code>old_cfg</code> and <code>new_cfg</code> are dictionaries whose values may be plain values (numbers, strings, booleans, <code>None</code>) or further nested dictionaries.",
        "Report every leaf path that was added, removed, or changed in value (such as <code>\"plot.dpi\"</code> or <code>\"ui.theme\"</code>).",
        "If one side holds a dictionary and the other holds a non-dictionary at the same key, report that key path itself.",
        "Return a sorted list of unique path strings (<code>[]</code> when both dictionaries are equal)."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "changed_keys({'ui': {'theme': 'light', 'font': 14}}, {'ui': {'theme': 'dark', 'font': 14}, 'debug': True})", output: "['debug', 'ui.theme']" }
      ],
      tests: [
        {
          label: "Finds nested edits, additions, and removals",
          call: "changed_keys",
          args: [
            { ui: { theme: "light", font: 14 }, net: { retries: 3, host: "a" } },
            { ui: { theme: "dark", font: 14 }, net: { retries: 3 }, debug: true }
          ],
          expectedReturn: ["debug", "net.host", "ui.theme"]
        },
        {
          label: "Handles dict vs non-dict type change and equal dicts",
          testCode: "_result = (changed_keys({'a': {'x': 1}}, {'a': 5}), changed_keys({'k': {'m': 2}}, {'k': {'m': 2}}))",
          expectedReturnPy: "(['a'], [])"
        }
      ],
      astConstraints: [],
      hints: [
        "Write a recursive helper carrying a <code>prefix</code> string: recurse only when a key exists in both dicts and both values are dicts.",
        "For keys missing on one side (or differing non-dict values), emit <code>f\"{prefix}.{k}\"</code> (or <code>k</code> at top level)."
      ],
      solution: {
        code: "def changed_keys(old_cfg, new_cfg):\n    diffs = []\n\n    def walk(a, b, prefix):\n        for key in set(a) | set(b):\n            path = f\"{prefix}.{key}\" if prefix else key\n            if key not in a or key not in b:\n                diffs.append(path)\n            elif isinstance(a[key], dict) and isinstance(b[key], dict):\n                walk(a[key], b[key], path)\n            elif a[key] != b[key]:\n                diffs.append(path)\n\n    walk(old_cfg, new_cfg, \"\")\n    return sorted(diffs)",
        explain: [
          "Recursion handles configuration trees of arbitrary nesting depth cleanly."
        ]
      }
    },
    variant: null
  },

  /* ------------------------------------------------------------------ 6.2 */
  {
    id: "s2-6.2",
    chapterId: "s2-ch6",
    number: "6.2",
    title: "Log Anomaly Detector",
    body: [],
    task: {
      title: "Rank Failing Sensors from Raw Logs",
      prompt: "Read a raw text log file and rank sensors with errors by error count.",
      specs: [
        "Define <code>top_error_sensors(log_path, limit=3)</code>.",
        "Each error line in <code>log_path</code> contains <code>ERROR</code> and a sensor tag <code>sensor=&lt;id&gt;</code> (alphanumeric/underscore). Ignore non-error lines (such as <code>INFO</code> or <code>WARN</code>).",
        "Return up to <code>limit</code> tuples <code>(sensor_id, count)</code> sorted by highest count first, breaking ties alphabetically by <code>sensor_id</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { kind: "contract", input: "top_error_sensors(filename, limit=2)", output: "[(<sensor_id: str>, <error_count: int>), ...]" }
      ],
      tests: [
        {
          label: "Filters ERROR lines, counts, and breaks ties alphabetically",
          files: {
            "run.log": "INFO sensor=S1 ok\nERROR sensor=S2 timeout\nERROR sensor=S1 spike\nWARN sensor=S2 drift\nERROR sensor=S3 spike\nERROR sensor=S2 timeout\nERROR sensor=S1 spike\n"
          },
          call: "top_error_sensors",
          args: ["run.log", 2],
          expectedReturnPy: "[('S1', 2), ('S2', 2)]"
        },
        {
          label: "No errors returns empty list",
          files: { "clean.log": "INFO sensor=A1 ok\nWARN sensor=B2 low\n" },
          call: "top_error_sensors",
          args: ["clean.log"],
          expectedReturn: []
        }
      ],
      astConstraints: [],
      hints: [
        "Match lines containing <code>ERROR</code> and extract the sensor ID with <code>re.search(r\"sensor=(\\w+)\", line)</code>.",
        "Count matches with <code>Counter</code>, then sort <code>counts.items()</code> with <code>key=lambda item: (-item[1], item[0])</code> and slice <code>[:limit]</code>."
      ],
      solution: {
        code: "import re\nfrom collections import Counter\n\n\ndef top_error_sensors(log_path, limit=3):\n    counts = Counter()\n    with open(log_path, encoding=\"utf-8\") as f:\n        for line in f:\n            if \"ERROR\" not in line:\n                continue\n            m = re.search(r\"sensor=(\\w+)\", line)\n            if m:\n                counts[m.group(1)] += 1\n    ranked = sorted(counts.items(), key=lambda item: (-item[1], item[0]))\n    return ranked[:limit]",
        explain: [
          "Combining <code>re.search</code>, <code>Counter</code>, and a multi-key sort handles noisy logs with deterministic tie-breaking."
        ]
      },
      sampleFiles: {
        "run.log": "INFO sensor=S1 ok\nERROR sensor=S2 timeout\nERROR sensor=S1 spike\nWARN sensor=S2 drift\nERROR sensor=S3 spike\nERROR sensor=S2 timeout\nERROR sensor=S1 spike\n"
      }
    },
    variant: null
  },

  /* ------------------------------------------------------------------ 6.3 */
  {
    id: "s2-6.3",
    chapterId: "s2-ch6",
    number: "6.3",
    title: "Time-Series Window Aggregator",
    body: [],
    task: {
      title: "Query & Average Sorted Telemetry Samples",
      prompt: "Build a validated <code>Sample</code> store that supports fast time-window statistics.",
      specs: [
        "Define <code>@dataclass class Sample</code> with fields <code>t: float</code> and <code>val: float</code>.",
        "Define <code>class Series</code> with <code>append(sample)</code> raising <code>ValueError</code> if <code>sample.t</code> is strictly less than the previous sample's timestamp.",
        "<code>window_mean(t_lo, t_hi)</code> raises <code>ValueError</code> if <code>t_lo &gt; t_hi</code>, and uses binary search to locate samples with <code>t_lo &lt;= s.t &lt;= t_hi</code>.",
        "Return their average rounded to 2 decimals, or <code>None</code> if no samples fall inside the window."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "s.window_mean(2.0, 5.0)", output: "15.0" }
      ],
      tests: [
        {
          label: "Computes exact window mean and handles empty window",
          testCode: "s = Series()\nfor t, v in [(1.0, 5.0), (2.0, 10.0), (3.5, 20.0), (6.0, 40.0)]:\n    s.append(Sample(t, v))\n_result = (s.window_mean(2.0, 5.0), s.window_mean(10.0, 20.0))",
          expectedReturnPy: "(15.0, None)"
        },
        {
          label: "Rejects decreasing timestamps and inverted windows",
          testCode: "s = Series()\ns.append(Sample(5.0, 1.0))\nerrs = 0\nfor op in (lambda: s.append(Sample(4.0, 2.0)), lambda: s.window_mean(5.0, 1.0)):\n    try:\n        op()\n    except ValueError:\n        errs += 1\n_result = errs",
          expectedReturn: 2
        }
      ],
      astConstraints: [],
      hints: [
        "Store parallel lists <code>self._times</code> and <code>self._vals</code>; in <code>append(sample)</code>, check <code>if self._times and sample.t &lt; self._times[-1]: raise ValueError(...)</code>.",
        "In <code>window_mean(t_lo, t_hi)</code>, validate <code>t_lo &lt;= t_hi</code>, then slice <code>chunk = self._vals[bisect.bisect_left(self._times, t_lo):bisect.bisect_right(self._times, t_hi)]</code>.",
        "If <code>chunk</code> is empty, return <code>None</code>; otherwise return <code>round(sum(chunk) / len(chunk), 2)</code>."
      ],
      solution: {
        code: "import bisect\nfrom dataclasses import dataclass\n\n\n@dataclass\nclass Sample:\n    t: float\n    val: float\n\n\nclass Series:\n    def __init__(self):\n        self._times = []\n        self._vals = []\n\n    def append(self, sample):\n        if self._times and sample.t < self._times[-1]:\n            raise ValueError(\"Timestamps must be non-decreasing\")\n        self._times.append(sample.t)\n        self._vals.append(sample.val)\n\n    def window_mean(self, t_lo, t_hi):\n        if t_lo > t_hi:\n            raise ValueError(\"t_lo must be <= t_hi\")\n        left = bisect.bisect_left(self._times, t_lo)\n        right = bisect.bisect_right(self._times, t_hi)\n        chunk = self._vals[left:right]\n        if not chunk:\n            return None\n        return round(sum(chunk) / len(chunk), 2)",
        explain: [
          "Parallel time and value arrays allow O(log n) window lookup via <code>bisect</code>."
        ]
      }
    },
    variant: null
  },

  /* ------------------------------------------------------------------ 6.4 */
  {
    id: "s2-6.4",
    chapterId: "s2-ch6",
    number: "6.4",
    title: "CSV-to-JSON Gradebook Pipeline",
    body: [],
    task: {
      title: "Clean CSV Grades & Export Nested JSON",
      prompt: "Read a messy CSV file of student quiz scores, skip malformed rows, and write a structured JSON summary.",
      specs: [
        "Define <code>build_gradebook(csv_path, json_path)</code>.",
        "<code>csv_path</code> has header <code>student,score</code>; student names may have extra whitespace or quoted commas (such as <code>\"Doe, Ada\"</code>).",
        "Skip rows with blank names, non-numeric scores, or scores outside <code>0 &lt;= score &lt;= 100</code>.",
        "Write a JSON object to <code>json_path</code> mapping each cleaned student name to <code>{\"count\": n, \"average\": round(avg, 2)}</code> (sorted alphabetically by student name).",
        "Return the written dictionary."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { kind: "contract", input: "build_gradebook(csv_path, json_path)", output: "{<student: str>: {'count': <int>, 'average': <float>}, ...}\n(also written to json_path)" }
      ],
      tests: [
        {
          label: "Handles quoted names, skips bad rows, and writes JSON",
          files: {
            "grades.csv": "student,score\n\"Doe, Ada\",90\nBen,105\n\"Doe, Ada\",95\nBen,80\nBen,N/A\n"
          },
          call: "build_gradebook",
          args: ["grades.csv", "report.json"],
          expectedReturn: { Ben: { count: 1, average: 80.0 }, "Doe, Ada": { count: 2, average: 92.5 } },
          expectedFiles: { "report.json": "{\"Ben\": {\"count\": 1, \"average\": 80.0}, \"Doe, Ada\": {\"count\": 2, \"average\": 92.5}}" }
        }
      ],
      astConstraints: [],
      hints: [
        "Open <code>csv_path</code> with <code>csv.DictReader</code> (so quoted commas like <code>\"Doe, Ada\"</code> parse cleanly), strip each student name, and convert scores inside <code>try / except ValueError</code>.",
        "Group valid scores (<code>0 &lt;= score &lt;= 100</code>) with <code>defaultdict(list)</code>, then build <code>report</code> by iterating over <code>sorted(grouped.items())</code>.",
        "Write <code>report</code> to <code>json_path</code> with <code>json.dump(report, out, indent=2)</code> and return <code>report</code>."
      ],
      solution: {
        code: "import csv\nimport json\nfrom collections import defaultdict\n\n\ndef build_gradebook(csv_path, json_path):\n    grouped = defaultdict(list)\n    with open(csv_path, encoding=\"utf-8\", newline=\"\") as f:\n        for row in csv.DictReader(f):\n            name = (row.get(\"student\") or \"\").strip()\n            if not name:\n                continue\n            try:\n                score = float((row.get(\"score\") or \"\").strip())\n            except ValueError:\n                continue\n            if 0 <= score <= 100:\n                grouped[name].append(score)\n\n    report = {\n        name: {\"count\": len(vals), \"average\": round(sum(vals) / len(vals), 2)}\n        for name, vals in sorted(grouped.items())\n    }\n    with open(json_path, \"w\", encoding=\"utf-8\") as out:\n        json.dump(report, out, indent=2)\n    return report",
        explain: [
          "Combining <code>csv.DictReader</code>, exception guarding, <code>defaultdict</code>, and <code>json.dump</code> handles realistic dirty tables cleanly."
        ]
      },
      sampleFiles: {
        "grades.csv": "student,score\n\"Doe, Ada\",90\nBen,105\n\"Doe, Ada\",95\nBen,80\nBen,N/A\n"
      }
    },
    variant: null
  },

  /* ------------------------------------------------------------------ 6.5 */
  {
    id: "s2-6.5",
    chapterId: "s2-ch6",
    number: "6.5",
    title: "Dependency Order Resolver",
    body: [],
    task: {
      title: "Resolve Build Dependencies with Cycle Detection",
      prompt: "Given a mapping from each module to the list of modules it depends on, compute a valid load order so every dependency loads before the modules that need it.",
      specs: [
        "Define <code>load_order(deps, target)</code> where <code>deps</code> is <code>{name: [dep1, dep2, ...]}</code> and <code>target</code> is the starting module name.",
        "Return a list of unique module names ending with <code>target</code> such that every dependency of a module appears earlier than that module (visit dependencies in their listed order).",
        "Raise <code>ValueError</code> if a circular dependency cycle is reachable from <code>target</code> (e.g., A depends on B and B depends on A)."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "load_order({'app': ['ui', 'math'], 'ui': ['math'], 'math': []}, 'app')", output: "['math', 'ui', 'app']" }
      ],
      tests: [
        {
          label: "Resolves diamond dependency without duplicates",
          call: "load_order",
          args: [{ app: ["ui", "math"], ui: ["math"], math: [] }, "app"],
          expectedReturn: ["math", "ui", "app"]
        },
        {
          label: "Detects circular dependency with ValueError",
          call: "load_order",
          args: [{ a: ["b"], b: ["c"], c: ["a"] }, "a"],
          expectedException: "ValueError"
        },
        {
          label: "Leaf module with no dependencies",
          call: "load_order",
          args: [{ core: [] }, "core"],
          expectedReturn: ["core"]
        }
      ],
      astConstraints: [],
      hints: [
        "Track two sets during a recursive depth-first walk: <code>visiting</code> (currently active on the call stack) and <code>done</code> (already added to output).",
        "If you reach a node already in <code>visiting</code>, you found a cycle—raise <code>ValueError</code>. After visiting all dependencies of a node, move it from <code>visiting</code> to <code>done</code> and append it to the output."
      ],
      solution: {
        code: "def load_order(deps, target):\n    order = []\n    visiting = set()\n    done = set()\n\n    def visit(node):\n        if node in done:\n            return\n        if node in visiting:\n            raise ValueError(f\"Circular dependency at {node}\")\n        visiting.add(node)\n        for child in deps.get(node, []):\n            visit(child)\n        visiting.remove(node)\n        done.add(node)\n        order.append(node)\n\n    visit(target)\n    return order",
        explain: [
          "Tracking active call-stack nodes in <code>visiting</code> detects cycles in O(1), and appending on unwind places every dependency before its dependents."
        ]
      }
    },
    variant: null
  }
];
