/* Stage 2 · Chapter 4: Modules, Terminal, venv & Testing (s2-4.1 to s2-4.7) */

export const S2_CH4_LESSONS = [
  /* ------------------------------------------------------------------ 4.1 */
  {
    id: "s2-4.1",
    chapterId: "s2-ch4",
    number: "4.1",
    title: "Modules, import & sys.path",
    pin: "<code>import mod</code> · <code>from mod import fn</code> · <code>import mod as m</code> · <code>sys.path</code>",
    body: [
      {
        type: "p",
        html: "Putting 500 lines of physics equations, file parsing, and plotting into one file makes code hard to read and hard to reuse. In Python, every <code>.py</code> file is already a <strong>module</strong> whose functions and constants any other file can load with <code>import</code>."
      },
      {
        type: "p",
        html: "When Python executes <code>import units</code>, it searches the folders in <code>sys.path</code> (<code>sys</code> is short for <em>system</em>). It checks your script's folder first, then the built-in <strong>standard library</strong> (such as <code>math</code> and <code>csv</code>), then installed <strong>third-party packages</strong> (such as <code>numpy</code>)."
      },
      {
        type: "p",
        html: "Once found, Python executes <code>units.py</code> top to bottom once, caches the resulting module object in <code>sys.modules</code>, and binds the name <code>units</code> in your file:"
      },
      {
        type: "code",
        code: "import sys\nimport units\n\nprint(\"1 AU in km:\", units.au_to_km(1.0))\nprint(\"Light-year in AU:\", round(units.LY_IN_AU, 1))\nprint(\"Cached in sys.modules:\", \"units\" in sys.modules)",
        files: {
          "units.py": "AU_KM = 149_597_870.7\nLY_IN_AU = 63_241.077\n\ndef au_to_km(au):\n    return au * AU_KM\n"
        }
      },
      { type: "break" },
      {
        type: "p",
        html: "Three import forms cover almost every case:"
      },
      {
        type: "table",
        headers: ["Syntax", "How you call it", "When to prefer it"],
        rows: [
          ["import units", "units.au_to_km(1)", "Default: always clear which module owns each name"],
          ["from units import au_to_km", "au_to_km(1)", "You call one or two specific helpers often"],
          ["import numpy as np", "np.linspace(0, 1, 5)", "Long library name with a standard short alias"]
        ]
      },
      { type: "break" },
      {
        type: "p",
        html: "Watch two multi-file pitfalls. Never name your own file after a standard module (like <code>random.py</code> or <code>math.py</code>)—because your script's folder comes first in <code>sys.path</code>, your file shadows the real standard library."
      },
      {
        type: "p",
        html: "Also avoid <code>from mod import *</code>, which dumps every name into your file and hides where bugs came from:"
      },
      {
        type: "code",
        code: "from units import au_to_km, AU_KM\n\nprint(\"Earth-Sun km:\", AU_KM)\nprint(\"Mars-Sun km:\", round(au_to_km(1.524)))",
        files: {
          "units.py": "AU_KM = 149_597_870.7\n\ndef au_to_km(au):\n    return au * AU_KM\n"
        }
      },
      { type: "break" },
      {
        type: "p",
        html: "Trace how <code>sys.modules</code> caching behaves when a module is imported twice:"
      },
      {
        type: "predict",
        question: "What does this print?",
        code: "import counter\nimport counter\nprint(counter.N)",
        files: { "counter.py": "print('loaded')\nN = 1\n" },
        options: ["loaded\n1", "loaded\nloaded\n1", "1", "Error"],
        correctIndex: 0,
        verify: false,
        explanation: "Python runs <code>counter.py</code> only on the first <code>import</code> and caches it in <code>sys.modules</code>; the second import reuses the cached module."
      }
    ],
    task: {
      title: "Use a Local Physics Module",
      prompt: "A companion module <code>astro_math.py</code> sits alongside your script. Import its helpers to build a formatted planet summary.",
      specs: [
        "Inspect the preloaded <code>astro_math.py</code> below to see its exported functions and signatures.",
        "Define <code>planet_summary(name, mass_kg, radius_m, a_au)</code> returning <code>\"&lt;name&gt;: v_esc=&lt;v&gt; km/s, T=&lt;T&gt; yr\"</code> with both numbers formatted to 2 decimal places.",
        "Compute both numbers by calling the functions in <code>astro_math</code> rather than retyping formulas."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { kind: "contract", input: "planet_summary(name, mass_kg, radius_m, a_au)", output: "'<name>: v_esc=<2 decimals> km/s, T=<2 decimals> yr'" }
      ],
      tests: [
        {
          label: "Imports astro_math and formats Earth summary",
          files: {
            "astro_math.py": "import math\nG = 6.6743e-11\n\ndef escape_speed_kms(mass_kg, radius_m):\n    return math.sqrt(2 * G * mass_kg / radius_m) / 1000.0\n\ndef orbital_period_yr(a_au):\n    return a_au ** 1.5\n"
          },
          call: "planet_summary",
          args: ["Earth", 5.972e24, 6.371e6, 1.0],
          expectedReturn: "Earth: v_esc=11.19 km/s, T=1.00 yr"
        },
        {
          label: "Works with Mars parameters",
          files: {
            "astro_math.py": "import math\nG = 6.6743e-11\n\ndef escape_speed_kms(mass_kg, radius_m):\n    return math.sqrt(2 * G * mass_kg / radius_m) / 1000.0\n\ndef orbital_period_yr(a_au):\n    return a_au ** 1.5\n"
          },
          call: "planet_summary",
          args: ["Mars", 6.417e23, 3.390e6, 1.524],
          expectedReturn: "Mars: v_esc=5.03 km/s, T=1.88 yr"
        }
      ],
      astConstraints: [],
      hints: [
        "Start with <code>import astro_math</code>, then call <code>astro_math.escape_speed_kms(mass_kg, radius_m)</code> and <code>astro_math.orbital_period_yr(a_au)</code>."
      ],
      solution: {
        code: "import astro_math\n\n\ndef planet_summary(name, mass_kg, radius_m, a_au):\n    v = astro_math.escape_speed_kms(mass_kg, radius_m)\n    t = astro_math.orbital_period_yr(a_au)\n    return f\"{name}: v_esc={v:.2f} km/s, T={t:.2f} yr\"",
        explain: [
          "Separating physics formulas into <code>astro_math.py</code> lets multiple scripts share one tested implementation."
        ]
      },
      sampleFiles: {
        "astro_math.py": "import math\nG = 6.6743e-11\n\ndef escape_speed_kms(mass_kg, radius_m):\n    return math.sqrt(2 * G * mass_kg / radius_m) / 1000.0\n\ndef orbital_period_yr(a_au):\n    return a_au ** 1.5\n"
      }
    },
    variant: null
  },

  /* ------------------------------------------------------------------ 4.2 */
  {
    id: "s2-4.2",
    chapterId: "s2-ch4",
    number: "4.2",
    title: "__name__ == \"__main__\" & Packages",
    pin: "<code>if __name__ == \"__main__\":</code> · <code>pkg/__init__.py</code> · <code>from pkg.mod import fn</code>",
    body: [
      {
        type: "p",
        html: "Because <code>import</code> executes top-level code in a module, leaving test <code>print()</code> lines at the bottom of <code>converter.py</code> prints unexpected text every time another file imports it."
      },
      {
        type: "p",
        html: "Python automatically sets a variable named <code>__name__</code> in every file. When you run a file directly, <code>__name__</code> is <code>\"__main__\"</code>; when another file imports it, <code>__name__</code> is the module's filename:"
      },
      {
        type: "code",
        code: "import helper_demo\n\nprint(\"Inside main script, __name__ is:\", __name__)\nprint(\"Inside imported module, __name__ is:\", helper_demo.WHO_AM_I)\nprint(\"Calling imported helper:\", helper_demo.double(21))",
        files: {
          "helper_demo.py": "WHO_AM_I = __name__\n\ndef double(x):\n    return x * 2\n\nif __name__ == \"__main__\":\n    print(\"This demo line runs only when executed directly\")\n"
        }
      },
      { type: "break" },
      {
        type: "p",
        html: "Putting script entry points inside <code>if __name__ == \"__main__\":</code> lets one file serve both as a runnable command-line script and as a quiet library that tests can import safely."
      },
      {
        type: "p",
        html: "Once a project has several modules, group related files inside a folder called a <strong>package</strong> (usually with an <code>__init__.py</code> file). Dots in an import mirror that folder structure:"
      },
      {
        type: "code",
        code: "from labtools.stats import mean\n\nprint(\"Mean from package:\", mean([10, 20, 30]))",
        files: {
          "labtools/__init__.py": "",
          "labtools/stats.py": "def mean(xs):\n    return sum(xs) / len(xs)\n"
        }
      },
      { type: "break" },
      {
        type: "p",
        html: "Trace what prints when another file executes <code>import toolkit</code>:"
      },
      {
        type: "predict",
        question: "If toolkit.py is imported by another file, what prints?",
        code: "# inside toolkit.py\nprint(\"A\")\nif __name__ == \"__main__\":\n    print(\"B\")",
        options: ["A", "A\nB", "B", "(nothing)"],
        correctIndex: 0,
        verify: false,
        explanation: "<code>print(\"A\")</code> is unguarded top-level code, so it runs on import. Inside <code>toolkit.py</code>, <code>__name__</code> is <code>\"toolkit\"</code>, so <code>print(\"B\")</code> is skipped."
      }
    ],
    task: {
      title: "Dual-Purpose Module",
      prompt: "Write a file that exposes <code>celsius_to_kelvin(c)</code> quietly when imported and prints a demo line only when run directly.",
      specs: [
        "Define <code>celsius_to_kelvin(c)</code> returning <code>c + 273.15</code>.",
        "When run directly, print <code>25 C = 298.15 K</code>.",
        "When imported as a module by another script, print nothing while still exposing <code>celsius_to_kelvin</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { kind: "format", output: "Run directly: 25 C = <K (2 decimals)> K\nImport as module: (no stdout)" }
      ],
      tests: [
        {
          label: "Running directly prints demo line",
          expected: "25 C = 298.15 K"
        },
        {
          label: "Importing as a module produces zero stdout and exposes function",
          testCode: "import io, sys, importlib\nwith open('_student_check_mod.py', 'w', encoding='utf-8') as f:\n    f.write(_user_code)\nimportlib.invalidate_caches()\nbuf = io.StringIO()\nold_out = sys.stdout\nsys.stdout = buf\ntry:\n    mod = importlib.import_module('_student_check_mod')\nfinally:\n    sys.stdout = old_out\n_result = (buf.getvalue().strip(), round(mod.celsius_to_kelvin(0), 2))\nif buf.getvalue().strip():\n    _fail_reason = 'Importing your file printed output. Guard print() with if __name__ == \"__main__\":.'",
          expectedReturnPy: "('', 273.15)"
        }
      ],
      astConstraints: [],
      hints: [
        "Place the <code>print(...)</code> inside <code>if __name__ == \"__main__\":</code> at the bottom of the file."
      ],
      solution: {
        code: "def celsius_to_kelvin(c):\n    return c + 273.15\n\n\nif __name__ == \"__main__\":\n    k = celsius_to_kelvin(25)\n    print(f\"25 C = {k:.2f} K\")",
        explain: [
          "The <code>__name__ == \"__main__\"</code> guard keeps imports free of side effects."
        ]
      }
    },
    variant: null
  },

  /* ------------------------------------------------------------------ 4.3 */
  {
    id: "s2-4.3",
    chapterId: "s2-ch4",
    number: "4.3",
    title: "Terminal & $PATH",
    pin: "<code>pwd</code> · <code>ls</code> · <code>cd folder</code> · <code>which python3</code> · <code>echo $PATH</code>",
    body: [
      {
        type: "p",
        html: "Running Python scripts on your own computer happens in the <strong>Terminal</strong>—a text interface where you type commands instead of clicking icons in Finder. The program that reads and runs those commands is called the <strong>shell</strong> (<code>zsh</code> on macOS)."
      },
      {
        type: "p",
        html: "Four commands handle daily navigation, and one command reveals which program file (<strong>executable</strong>) the shell will run:"
      },
      {
        type: "table",
        headers: ["Command", "Stands for", "What it does"],
        rows: [
          ["pwd", "print working directory", "Print the full path of your current folder"],
          ["ls", "list", "List files and subfolders in the current folder"],
          ["cd folder / cd ..", "change directory", "Move into a subfolder / move up one folder"],
          ["mkdir / rm", "make directory / remove", "Create a new folder / delete files or folders"],
          ["which python3", "locate command", "Show the exact executable path the shell runs"]
        ]
      },
      { type: "break" },
      {
        type: "p",
        html: "When you type <code>python3 script.py</code>, how does the shell know where <code>python3</code> lives? It reads an <strong>environment variable</strong> (a named shell setting) called <strong><code>PATH</code></strong>—a colon-separated list of folders."
      },
      {
        type: "p",
        html: "The shell searches those folders strictly from left to right and runs the first matching executable it finds. Watch the exact lookup rule in Python:"
      },
      {
        type: "code",
        code: "# How zsh resolves a command using $PATH (left-to-right priority)\npath_dirs = [\"/opt/homebrew/bin\", \"/usr/bin\"]\ninstalled = {\n    \"/opt/homebrew/bin\": {\"python3\", \"git\"},\n    \"/usr/bin\": {\"python3\", \"ls\"},\n}\nfor cmd in [\"python3\", \"ls\", \"unknown\"]:\n    found = next((f\"{d}/{cmd}\" for d in path_dirs if cmd in installed[d]), None)\n    print(cmd, \"->\", found)"
      },
      { type: "break" },
      {
        type: "p",
        html: "Try these four read-only commands in your own Terminal to see your real working directory and <code>$PATH</code>:"
      },
      {
        type: "lab",
        id: "lab-terminal-path",
        title: "Inspect Your Shell & $PATH",
        intro: "Open macOS Terminal and run each command below, comparing your output to the expected pattern.",
        steps: [
          {
            text: "Print your current working folder.",
            cmd: "pwd",
            expect: "/Users/<your-username> (or whichever folder Terminal opened in)"
          },
          {
            text: "Check which <code>python3</code> executable your shell finds first, and verify its version.",
            cmd: "which python3 && python3 --version",
            expect: "A path like /Library/Frameworks/Python.framework/.../python3 or /opt/homebrew/bin/python3 followed by Python 3.x.y"
          },
          {
            text: "Print your shell's <code>$PATH</code> search list (colon-separated folders searched left to right).",
            cmd: "echo $PATH",
            expect: "Folders separated by colons, e.g. /opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin"
          }
        ]
      }
    ],
    task: {
      title: "Build a $PATH Command Resolver",
      prompt: "Implement the shell's left-to-right <code>$PATH</code> lookup algorithm in Python.",
      specs: [
        "Define <code>resolve_cmd(cmd, path_dirs, dir_contents)</code>.",
        "<code>path_dirs</code> is a list of directory strings in search order; <code>dir_contents</code> maps directory strings to collections of executable names.",
        "Return <code>\"&lt;dir&gt;/&lt;cmd&gt;\"</code> for the first directory in <code>path_dirs</code> containing <code>cmd</code>, or <code>None</code> if no directory contains it (handle directories missing from <code>dir_contents</code> without crashing)."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "resolve_cmd('python3', ['/opt/bin', '/usr/bin'], {'/opt/bin': ['python3'], '/usr/bin': ['python3']})", output: "'/opt/bin/python3'" }
      ],
      tests: [
        {
          label: "Picks earliest directory first",
          call: "resolve_cmd",
          args: ["python3", [".venv/bin", "/usr/bin"], { ".venv/bin": ["python3"], "/usr/bin": ["python3", "ls"] }],
          expectedReturn: ".venv/bin/python3"
        },
        {
          label: "Skips directories missing from dir_contents",
          call: "resolve_cmd",
          args: ["ls", ["/empty/dir", "/usr/bin"], { "/usr/bin": ["ls"] }],
          expectedReturn: "/usr/bin/ls"
        },
        {
          label: "Returns None for unknown command",
          call: "resolve_cmd",
          args: ["nonexistent", [".venv/bin", "/usr/bin"], { ".venv/bin": ["python3"], "/usr/bin": ["ls"] }],
          expectedReturn: null
        }
      ],
      astConstraints: [],
      hints: [
        "Loop through <code>d in path_dirs</code> and check <code>if cmd in dir_contents.get(d, ()):</code>."
      ],
      solution: {
        code: "def resolve_cmd(cmd, path_dirs, dir_contents):\n    for d in path_dirs:\n        if cmd in dir_contents.get(d, ()):\n            return f\"{d}/{cmd}\"\n    return None",
        explain: [
          "Left-to-right scanning explains why placing a virtual environment first in <code>$PATH</code> overrides the system Python."
        ]
      }
    },
    variant: null
  },

  /* ------------------------------------------------------------------ 4.4 */
  {
    id: "s2-4.4",
    chapterId: "s2-ch4",
    number: "4.4",
    title: "Virtual Environments (venv) & pip",
    pin: "<code>python3 -m venv &lt;dir&gt;</code> · <code>source &lt;dir&gt;/bin/activate</code> · <code>pip install</code>",
    body: [
      {
        type: "p",
        html: "If you install every third-party library into one global Python folder, projects eventually collide: Project A needs version 1 of a library while Project B needs version 2."
      },
      {
        type: "p",
        html: "A <strong>virtual environment</strong> (<code>venv</code>) solves this cleanly. It is an ordinary folder containing a lightweight link to your Python interpreter plus its own private <code>site-packages/</code> directory for libraries. Activating it prepends its <code>bin/</code> folder to the front of <code>$PATH</code>:"
      },
      {
        type: "table",
        headers: ["Command", "What it does"],
        rows: [
          ["python3 -m venv myenv", "Create an isolated environment folder named myenv/"],
          ["source myenv/bin/activate", "Put myenv/bin first in $PATH so python3 and pip use myenv"],
          ["pip install pytest", "Run pip (Python's package installer) to download a library from PyPI (Python Package Index)"],
          ["pip freeze > requirements.txt", "Save exact installed versions into a text file (> redirects output)"],
          ["deactivate", "Restore your shell's original $PATH"]
        ]
      },
      { type: "break" },
      {
        type: "p",
        html: "Check why activating a virtual environment changes which <code>python3</code> runs:"
      },
      {
        type: "predict",
        question: "Why does `source myenv/bin/activate` make `python3` use the virtual environment?",
        code: "# Before: PATH=/opt/homebrew/bin:/usr/bin\n# After:  PATH=/path/to/myenv/bin:/opt/homebrew/bin:/usr/bin",
        options: [
          "It prepends myenv/bin to $PATH so the shell finds myenv's python3 first",
          "It deletes the system Python temporarily",
          "It copies your entire disk into myenv",
          "It requires an internet connection on every run"
        ],
        correctIndex: 0,
        verify: false,
        explanation: "Because the shell searches <code>$PATH</code> left to right, putting <code>myenv/bin</code> first redirects both <code>python3</code> and <code>pip</code> into that isolated folder."
      },
      { type: "break" },
      {
        type: "p",
        html: "Walk through creating, activating, inspecting, and cleaning up a tiny practice environment in your Terminal (<code>&amp;&amp;</code> runs the next command only if the previous one succeeds):"
      },
      {
        type: "lab",
        id: "lab-venv-pip",
        title: "Create & Inspect a Temporary venv",
        intro: "Creating a per-project <code>.venv</code> folder is standard practice, and you can delete the demo folder below right afterward. For long-lived environments shared across projects, store them in one central folder outside any project (such as <code>~/.venvs/&lt;name&gt;</code>) and choose the environment per project in VS Code via <strong>Python: Select Interpreter</strong>.",
        steps: [
          {
            text: "Create a small throwaway environment in <code>/tmp/pyforge-demo-venv</code>.",
            cmd: "python3 -m venv /tmp/pyforge-demo-venv",
            expect: "(silent success; creates /tmp/pyforge-demo-venv/)"
          },
          {
            text: "Activate it and check <code>which python3</code> to verify <code>$PATH</code> changed.",
            cmd: "source /tmp/pyforge-demo-venv/bin/activate && which python3",
            expect: "/tmp/pyforge-demo-venv/bin/python3 (and your shell prompt shows (pyforge-demo-venv))"
          },
          {
            text: "List installed packages inside the fresh environment, then deactivate and delete the temporary folder.",
            cmd: "pip list && deactivate && rm -rf /tmp/pyforge-demo-venv",
            expect: "Shows only pip (fresh isolated environment), then returns to your normal prompt"
          }
        ]
      }
    ],
    task: {
      title: "Parse & Compare requirements.txt",
      prompt: "Write a parser and version-diff checker for standard <code>requirements.txt</code> files produced by <code>pip freeze</code>.",
      specs: [
        "Define <code>parse_requirements(text)</code> reading lines from a <code>requirements.txt</code> string, ignoring blank lines and comment lines starting with <code>#</code>.",
        "Parse <code>package==version</code> lines and return <code>{package_lower: version}</code> with outer spaces stripped.",
        "Define <code>version_mismatches(required_text, installed_text)</code> returning a sorted list of lowercased package names from <code>required_text</code> that are missing from <code>installed_text</code> or have a different version."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "parse_requirements('# deps\\nNumPy==2.0.2\\npytest==8.3.0\\n')", output: "{'numpy': '2.0.2', 'pytest': '8.3.0'}" }
      ],
      tests: [
        {
          label: "Parses requirements ignoring comments and blank lines",
          call: "parse_requirements",
          args: ["# scientific stack\n\nNumPy==2.0.2\nscipy==1.14.1  \n# tests\npytest==8.3.2\n"],
          expectedReturn: { numpy: "2.0.2", scipy: "1.14.1", pytest: "8.3.2" }
        },
        {
          label: "Finds missing and mismatched packages",
          call: "version_mismatches",
          args: ["numpy==2.0.2\nscipy==1.14.1\npytest==8.3.0\n", "numpy==2.0.2\nscipy==1.13.0\n"],
          expectedReturn: ["pytest", "scipy"]
        },
        {
          label: "Returns empty list when environment matches",
          call: "version_mismatches",
          args: ["numpy==2.0.2\n", "NumPy==2.0.2\nextra==1.0\n"],
          expectedReturn: []
        }
      ],
      astConstraints: [],
      hints: [
        "Split each non-comment line on <code>\"==\"</code> with <code>line.split(\"==\", 1)</code>.",
        "In <code>version_mismatches</code>, parse both strings and keep every <code>pkg</code> in <code>req</code> where <code>inst.get(pkg) != ver</code>."
      ],
      solution: {
        code: "def parse_requirements(text):\n    deps = {}\n    for raw in text.splitlines():\n        line = raw.strip()\n        if not line or line.startswith(\"#\"):\n            continue\n        if \"==\" in line:\n            pkg, ver = line.split(\"==\", 1)\n            deps[pkg.strip().lower()] = ver.strip()\n    return deps\n\n\ndef version_mismatches(required_text, installed_text):\n    req = parse_requirements(required_text)\n    inst = parse_requirements(installed_text)\n    return sorted(pkg for pkg, ver in req.items() if inst.get(pkg) != ver)",
        explain: [
          "Comparing pinned versions in <code>requirements.txt</code> against an environment catches version drift before code breaks."
        ]
      }
    },
    variant: null
  },

  /* ------------------------------------------------------------------ 4.5 */
  {
    id: "s2-4.5",
    chapterId: "s2-ch4",
    number: "4.5",
    title: "VS Code Breakpoint Debugger",
    pin: "Breakpoint pauses live execution · <code>Step Over (F10)</code> · <code>Step Into (F11)</code> · inspect Call Stack",
    body: [
      {
        type: "p",
        html: "Adding temporary <code>print()</code> lines forces you to edit your code, re-run, guess which variable mattered, and clean up prints afterward. When a bug hides inside a loop or nested function calls, guessing gets slow."
      },
      {
        type: "p",
        html: "A <strong>breakpoint debugger</strong> pauses Python right on the line you choose—just like PyForge's <strong>Step</strong> button—so you can inspect every local variable and the live <strong>call stack</strong> (the chain of active function calls) without modifying code:"
      },
      {
        type: "table",
        headers: ["Debugger control", "What it does"],
        rows: [
          ["Continue (F5)", "Run normally until the next breakpoint"],
          ["Step Over (F10)", "Run the current line as one step without entering helper calls"],
          ["Step Into (F11)", "Jump inside the function being called on the current line"],
          ["Step Out (Shift+F11)", "Finish the current function and return to its caller"]
        ]
      },
      { type: "break" },
      {
        type: "p",
        html: "Check which stepping button keeps you focused at the right level of detail:"
      },
      {
        type: "predict",
        question: "Paused on `y = compute(x)`, you trust `compute()` is bug-free and want to move straight to `z = format_out(y)`. Which button do you press?",
        code: "x = load_data()\ny = compute(x)   # <-- paused here\nz = format_out(y)",
        options: ["Step Over", "Step Into", "Step Out", "Restart"],
        correctIndex: 0,
        verify: false,
        explanation: "<strong>Step Over</strong> runs <code>compute(x)</code> to completion and pauses on <code>z = format_out(y)</code>; <strong>Step Into</strong> would jump inside <code>compute</code>'s first line."
      },
      { type: "break" },
      {
        type: "lab",
        id: "lab-vscode-debugger",
        title: "Pause & Inspect a Loop in VS Code",
        intro: "Practice setting a real breakpoint in VS Code on any small script in your local workspace.",
        steps: [
          {
            text: "Create a scratch file <code>debug_demo.py</code> with a short loop, then open it in VS Code.",
            cmd: "printf 'total = 0\\nfor x in [2, 4, 6]:\\n    total += x\\nprint(total)\\n' > /tmp/debug_demo.py && code /tmp/debug_demo.py",
            expect: "Opens /tmp/debug_demo.py in VS Code"
          },
          {
            text: "Click in the left margin next to line 3 (<code>total += x</code>) to place a red breakpoint dot, then click the play menu at top right and choose <strong>Python Debugger: Debug Python File</strong>.",
            expect: "Execution pauses on line 3; the left Variables panel displays x = 2 and total = 0"
          },
          {
            text: "Press <strong>Continue (F5)</strong> twice to watch <code>x</code> and <code>total</code> update each pass, then remove the scratch file when done.",
            cmd: "rm -f /tmp/debug_demo.py",
            expect: "total updates 0 -> 2 -> 6 -> 12 without adding a single print()"
          }
        ]
      }
    ],
    task: {
      title: "Trace & Fix Two Subtle Loop Bugs",
      prompt: "The starter code in the editor aims to compute a moving average over consecutive windows of length <code>k</code>, but contains two subtle bugs. Click <strong>Step</strong> (just like a debugger) to watch the variables line by line, then fix both bugs.",
      specs: [
        "<code>moving_average(values, k)</code> returns a list of averages of every contiguous window of length <code>k</code>, each rounded to 2 decimal places.",
        "Raise <code>ValueError</code> if <code>k &lt;= 0</code> or <code>k &gt; len(values)</code>.",
        "The result for a list of length <code>n</code> must have length <code>n - k + 1</code>."
      ],
      starterCode: "def moving_average(values, k):\n    if k <= 0 or k > len(values):\n        raise ValueError(\"invalid window size\")\n    out = []\n    for i in range(len(values) - k):\n        window = values[i : i + k]\n        out.append(round(sum(window) / len(values), 2))\n    return out\n",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "moving_average([10, 20, 30, 40], 2)", output: "[15.0, 25.0, 35.0]" }
      ],
      tests: [
        { label: "Window size 2 includes final window", call: "moving_average", args: [[10, 20, 30, 40], 2], expectedReturn: [15.0, 25.0, 35.0] },
        { label: "Window size equals list length", call: "moving_average", args: [[2, 4, 6], 3], expectedReturn: [4.0] },
        { label: "Invalid k raises ValueError", call: "moving_average", args: [[1, 2], 3], expectedException: "ValueError" }
      ],
      astConstraints: [],
      hints: [
        "Bug 1 (off-by-one): <code>range(len(values) - k)</code> stops one window too early; use <code>len(values) - k + 1</code>.",
        "Bug 2 (wrong denominator): divide <code>sum(window)</code> by <code>k</code>, not by <code>len(values)</code>."
      ],
      solution: {
        code: "def moving_average(values, k):\n    if k <= 0 or k > len(values):\n        raise ValueError(\"invalid window size\")\n    out = []\n    for i in range(len(values) - k + 1):\n        window = values[i : i + k]\n        out.append(round(sum(window) / k, 2))\n    return out",
        explain: [
          "Stepping through one call exposes both the missing final window and the wrong divisor immediately."
        ]
      }
    },
    variant: null
  },

  /* ------------------------------------------------------------------ 4.6 */
  {
    id: "s2-4.6",
    chapterId: "s2-ch4",
    number: "4.6",
    title: "Testing Suites with pytest",
    pin: "<code>pytest</code> discovers <code>test_*.py</code> · <code>def test_*(): assert ...</code> · <code>pytest.raises(ValueError)</code>",
    body: [
      {
        type: "p",
        html: "In Chapter 3 you wrote <code>test_*()</code> functions using <code>assert</code> and called them manually. Once a project grows to ten modules, calling every test function by hand—and stopping on the very first failure—gets tedious."
      },
      {
        type: "p",
        html: "<code>pytest</code> is Python's standard test runner. When you run <code>pytest</code> in Terminal, it automatically finds every <code>test_*.py</code> file, calls every <code>test_*()</code> function inside a <code>try/except</code>, catches failures without aborting remaining tests, and prints a full summary:"
      },
      {
        type: "code",
        code: "# A miniature pytest runner in 12 lines of Python:\ndef run_tests(funcs):\n    passed = 0\n    for fn in funcs:\n        try:\n            fn()\n            print(f\"PASS  {fn.__name__}\")\n            passed += 1\n        except AssertionError as e:\n            print(f\"FAIL  {fn.__name__}: {e}\")\n    print(f\"{passed}/{len(funcs)} passed\")\n\ndef test_ok(): assert 2 + 2 == 4\ndef test_bad(): assert 2 + 2 == 5, 'math mismatch'\nrun_tests([test_ok, test_bad])"
      },
      { type: "break" },
      {
        type: "p",
        html: "In local <code>pytest</code> files, testing an expected exception is one clean block: <code>with pytest.raises(ValueError): gravity_force(-1, 1, 1)</code>. Notice that test runners distinguish two failure kinds: a failed expectation (<code>AssertionError</code>) versus an unexpected crash (such as <code>ZeroDivisionError</code>)."
      },
      {
        type: "lab",
        id: "lab-pytest-run",
        title: "Run pytest on a Real Test File",
        intro: "Run <code>pytest</code> inside a temporary virtual environment in <code>/tmp/</code> so nothing stays behind when you finish.",
        steps: [
          {
            text: "Create a temporary virtual environment and install <code>pytest</code> into it.",
            cmd: "python3 -m venv /tmp/pyforge-pytest-venv && /tmp/pyforge-pytest-venv/bin/pip install pytest",
            expect: "Successfully installed ... pytest-..."
          },
          {
            text: "Create a temporary test file containing two test functions (later try changing <code>== 3</code> to <code>== 4</code> to watch pytest's failure diff).",
            cmd: "printf 'def test_add():\\n    assert 2 + 2 == 4\\n\\ndef test_edge():\\n    assert 10 // 3 == 3\\n' > /tmp/test_demo_pf.py",
            expect: "Creates /tmp/test_demo_pf.py"
          },
          {
            text: "Run <code>pytest</code> on that file using the temporary environment's Python.",
            cmd: "/tmp/pyforge-pytest-venv/bin/python -m pytest /tmp/test_demo_pf.py",
            expect: "2 passed in 0.0Xs"
          },
          {
            text: "Remove both the temporary test file and the temporary virtual environment.",
            cmd: "rm -rf /tmp/test_demo_pf.py /tmp/pyforge-pytest-venv",
            expect: "(temporary files removed)"
          }
        ]
      }
    ],
    task: {
      title: "Build a Mini pytest Runner",
      prompt: "Write <code>run_suite(test_funcs)</code> that executes a list of zero-argument test functions and categorizes every outcome.",
      specs: [
        "Call each function in <code>test_funcs</code> in order without letting one failure stop later tests.",
        "Return a dictionary <code>{\"passed\": [...], \"failed\": [...], \"errors\": [...]}</code> storing each function's <code>__name__</code> string in execution order.",
        "Place functions raising <code>AssertionError</code> in <code>\"failed\"</code>, functions raising any other <code>Exception</code> in <code>\"errors\"</code>, and functions returning normally in <code>\"passed\"</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "run_suite([test_a, test_b_fails, test_c_crashes])", output: "{'passed': ['test_a'], 'failed': ['test_b_fails'], 'errors': ['test_c_crashes']}" }
      ],
      tests: [
        {
          label: "Separates passed, failed assertions, and unexpected errors",
          testCode: "def t_pass(): assert 3 * 3 == 9\ndef t_fail(): assert 1 == 2\ndef t_err(): return 1 / 0\n_result = run_suite([t_pass, t_fail, t_err])",
          expectedReturn: { passed: ["t_pass"], failed: ["t_fail"], errors: ["t_err"] }
        },
        {
          label: "Empty suite returns empty lists",
          call: "run_suite",
          args: [[]],
          expectedReturn: { passed: [], failed: [], errors: [] }
        }
      ],
      astConstraints: [
        { kind: "require_node", node: "Try", message: "Catch exceptions with try/except." }
      ],
      hints: [
        "Create <code>report = {\"passed\": [], \"failed\": [], \"errors\": []}</code> and wrap each <code>fn()</code> call inside its own <code>try / except</code> block.",
        "Catch <code>except AssertionError:</code> before <code>except Exception:</code> (since <code>AssertionError</code> is a subclass of <code>Exception</code>) and append <code>fn.__name__</code> to the matching list."
      ],
      solution: {
        code: "def run_suite(test_funcs):\n    report = {\"passed\": [], \"failed\": [], \"errors\": []}\n    for fn in test_funcs:\n        try:\n            fn()\n            report[\"passed\"].append(fn.__name__)\n        except AssertionError:\n            report[\"failed\"].append(fn.__name__)\n        except Exception:\n            report[\"errors\"].append(fn.__name__)\n    return report",
        explain: [
          "Separating <code>AssertionError</code> from other exceptions mirrors how <code>pytest</code> separates test failures from runtime crashes."
        ]
      }
    },
    variant: null
  },

  /* ------------------------------------------------------------------ 4.7 */
  {
    id: "s2-4.7",
    chapterId: "s2-ch4",
    number: "4.7",
    title: "Chapter 4 Review",
    body: [],
    task: {
      title: "Import, Validate & Guard a Metrics Script",
      prompt: "Import helper functions from the preloaded package <code>metrics/calc.py</code>, expose a summary function quietly on import, and print a demo report only when run directly.",
      specs: [
        "Inspect the preloaded <code>metrics/calc.py</code> (contains <code>mean(xs)</code> and <code>spread(xs)</code>).",
        "Define <code>report_line(label, values)</code> raising <code>ValueError</code> on empty <code>values</code> and otherwise returning <code>\"&lt;label&gt;: mean=&lt;m&gt;, spread=&lt;s&gt;\"</code> with both values formatted to 2 decimal places.",
        "When executed directly (not when imported), print <code>report_line(\"Lab\", [10, 14, 16])</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { kind: "contract", input: "report_line(label, values)", output: "'<label>: mean=<2 decimals>, spread=<2 decimals>'" }
      ],
      tests: [
        {
          label: "Running directly prints expected report line",
          files: {
            "metrics/__init__.py": "",
            "metrics/calc.py": "def mean(xs):\n    return sum(xs) / len(xs)\n\ndef spread(xs):\n    return max(xs) - min(xs)\n"
          },
          expected: "Lab: mean=13.33, spread=6.00"
        },
        {
          label: "Importing prints nothing and rejects empty values",
          files: {
            "metrics/__init__.py": "",
            "metrics/calc.py": "def mean(xs):\n    return sum(xs) / len(xs)\n\ndef spread(xs):\n    return max(xs) - min(xs)\n"
          },
          testCode: "import io, sys, importlib\nwith open('_s2_ch4_rev_mod.py', 'w', encoding='utf-8') as f:\n    f.write(_user_code)\nimportlib.invalidate_caches()\nbuf = io.StringIO()\nold = sys.stdout\nsys.stdout = buf\ntry:\n    mod = importlib.import_module('_s2_ch4_rev_mod')\nfinally:\n    sys.stdout = old\nraised = False\ntry:\n    mod.report_line('X', [])\nexcept ValueError:\n    raised = True\n_result = (buf.getvalue().strip(), mod.report_line('A', [2, 6]), raised)",
          expectedReturnPy: "('', 'A: mean=4.00, spread=4.00', True)"
        }
      ],
      astConstraints: [],
      hints: [
        "Import with <code>from metrics.calc import mean, spread</code>.",
        "Guard the demo <code>print(...)</code> inside <code>if __name__ == \"__main__\":</code>."
      ],
      solution: {
        code: "from metrics.calc import mean, spread\n\n\ndef report_line(label, values):\n    if not values:\n        raise ValueError(\"values cannot be empty\")\n    return f\"{label}: mean={mean(values):.2f}, spread={spread(values):.2f}\"\n\n\nif __name__ == \"__main__\":\n    print(report_line(\"Lab\", [10, 14, 16]))",
        explain: [
          "Combining package imports, input validation, and the <code>__main__</code> guard produces clean, testable multi-file scripts."
        ]
      },
      sampleFiles: {
        "metrics/__init__.py": "",
        "metrics/calc.py": "def mean(xs):\n    return sum(xs) / len(xs)\n\ndef spread(xs):\n    return max(xs) - min(xs)\n"
      }
    },
    variant: null
  }
];
