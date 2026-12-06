/* Stage 2 · Chapter 4: Modules, Terminal & venv (s2-4.1 to s2-4.4) */

export const S2_CH4_LESSONS = [
  {
    id: "s2-4.1",
    chapterId: "s2-ch4",
    number: "4.1",
    title: "Modules, import & sys.path",
    pin: "<code>import mod</code> · <code>from mod import fn</code> · <code>import mod as m</code> · <code>sys.path</code>",
    body: [
      {
        type: "p",
        html: "<strong>Why split a program across multiple <code>.py</code> files?</strong> Putting 500 lines of physics equations, file parsing, and plotting into one file makes it hard to read and impossible to reuse in your next project. In Python, <em>every</em> <code>.py</code> file is already a <strong>module</strong>—any other file in the same project can load its functions and constants with <code>import</code>."
      },
      {
        type: "p",
        html: "When Python executes <code>import units</code>, it does three steps: (1) searches the folders in <code>sys.path</code> (your script's folder, then Python's built-in <strong>standard library</strong> like <code>math</code>/<code>csv</code>, then separately installed <strong>third-party packages</strong> like <code>numpy</code>), (2) runs <code>units.py</code> top-to-bottom <em>once</em> and caches it in <code>sys.modules</code>, and (3) binds <code>units</code> in your file:"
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
        html: "<strong>Three import forms — and when to use each:</strong>"
      },
      {
        type: "table",
        headers: ["Syntax", "How you call it", "Best used when"],
        rows: [
          ["import units", "units.au_to_km(1)", "Default choice: always clear which module owns a name"],
          ["from units import au_to_km", "au_to_km(1)", "You call one or two specific helpers frequently"],
          ["import numpy as np", "np.linspace(0, 1, 5)", "Long package name with a standard community alias"]
        ]
      },
      { type: "break" },
      {
        type: "p",
        html: "<strong>Two common multi-file bugs:</strong> First, never name your own file the same as a standard library module (like <code>random.py</code> or <code>math.py</code>)—because Python searches your project folder <em>first</em> in <code>sys.path</code>, your file will shadow the real standard library! Second, avoid <code>from mod import *</code> because it dumps unknown names into your file and hides where bugs come from."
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
        html: "Check how <code>sys.modules</code> caching behaves if two files both write <code>import config</code>:"
      },
      {
        type: "predict",
        question: "What does this print?",
        code: "import counter\nimport counter\nprint(counter.N)",
        files: { "counter.py": "print('loaded')\nN = 1\n" },
        options: ["loaded\n1", "loaded\nloaded\n1", "1", "Error"],
        correctIndex: 0,
        verify: false,
        explanation: "Python executes <code>counter.py</code> only on the first <code>import</code> and caches it in <code>sys.modules</code>; the second <code>import counter</code> reuses the cached module immediately."
      }
    ],
    task: {
      title: "Use a Local Physics Module",
      prompt: "A companion module <code>astro_math.py</code> sits alongside your code. Import it and use its functions to build a planetary report.",
      specs: [
        "Inspect the preloaded <code>astro_math.py</code> below (it provides <code>escape_speed_kms(mass_kg, radius_m)</code> and <code>orbital_period_yr(a_au)</code>).",
        "Import <code>astro_math</code> in your script.",
        "Define <code>planet_summary(name, mass_kg, radius_m, a_au)</code> returning <code>f\"{name}: v_esc={v:.2f} km/s, T={T:.2f} yr\"</code> by calling the functions from <code>astro_math</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "planet_summary('Earth', 5.972e24, 6.371e6, 1.0)", output: "'Earth: v_esc=11.19 km/s, T=1.00 yr'" }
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
        "Start with <code>import astro_math</code> (or <code>from astro_math import escape_speed_kms, orbital_period_yr</code>).",
        "Format both floats to 2 decimal places with <code>:.2f</code>."
      ],
      solution: {
        code: "import astro_math\n\n\ndef planet_summary(name, mass_kg, radius_m, a_au):\n    v = astro_math.escape_speed_kms(mass_kg, radius_m)\n    t = astro_math.orbital_period_yr(a_au)\n    return f\"{name}: v_esc={v:.2f} km/s, T={t:.2f} yr\"",
        explain: [
          "Keeping physics formulas in <code>astro_math.py</code> lets any script reuse them without duplicating equations."
        ]
      },
      sampleFiles: {
        "astro_math.py": "import math\nG = 6.6743e-11\n\ndef escape_speed_kms(mass_kg, radius_m):\n    return math.sqrt(2 * G * mass_kg / radius_m) / 1000.0\n\ndef orbital_period_yr(a_au):\n    return a_au ** 1.5\n"
      }
    },
    variant: null
  },

  {
    id: "s2-4.2",
    chapterId: "s2-ch4",
    number: "4.2",
    title: "__name__ == \"__main__\" & Packages",
    pin: "<code>if __name__ == \"__main__\":</code> · <code>pkg/__init__.py</code> · <code>from pkg.mod import fn</code>",
    body: [
      {
        type: "p",
        html: "<strong>The mystery line every Python programmer sees:</strong> Why do real Python files end with <code>if __name__ == \"__main__\":</code>? Remember from 4.1 that importing a file executes all its top-level code. If <code>converter.py</code> has <code>print(c_to_k(25))</code> sitting at the bottom, importing <code>converter</code> from another script unexpectedly prints <code>298.15</code>!"
      },
      {
        type: "p",
        html: "Python solves this by setting a built-in variable <strong><code>__name__</code></strong> on every file automatically: when you run a file directly (<code>python3 converter.py</code>), Python sets <code>__name__ = \"__main__\"</code>. When another file imports it, Python sets <code>__name__ = \"converter\"</code> (the module's filename):"
      },
      {
        type: "code",
        code: "import helper_demo\n\nprint(\"Inside main script, __name__ is:\", __name__)\nprint(\"Inside imported module, __name__ is:\", helper_demo.WHO_AM_I)\nprint(\"Calling imported helper:\", helper_demo.double(21))",
        files: {
          "helper_demo.py": "WHO_AM_I = __name__\n\ndef double(x):\n    return x * 2\n\nif __name__ == \"__main__\":\n    print(\"This demo line ONLY runs when executed directly!\")\n"
        }
      },
      { type: "break" },
      {
        type: "p",
        html: "<strong>Why this pattern is so clean:</strong> Putting demo code or command-line (Terminal) entry points inside <code>if __name__ == \"__main__\":</code> lets a single <code>.py</code> file act as <em>both</em> a runnable script and a quiet, reusable library that tests (like <code>pytest</code>) can import without triggering side effects."
      },
      {
        type: "p",
        html: "<strong>Organizing larger projects into packages:</strong> A <strong>package</strong> is simply a directory of <code>.py</code> modules (optionally containing an <code>__init__.py</code> file). You import from it using dots that mirror the folder tree:"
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
        html: "Trace what executes when <code>app.py</code> runs <code>import toolkit</code>:"
      },
      {
        type: "predict",
        question: "If toolkit.py is imported by another file, what prints?",
        code: "# inside toolkit.py\nprint(\"A\")\nif __name__ == \"__main__\":\n    print(\"B\")",
        options: ["A", "A\nB", "B", "(nothing)"],
        correctIndex: 0,
        verify: false,
        explanation: "<code>print(\"A\")</code> is unguarded top-level code, so it runs on import. Inside <code>toolkit.py</code>, <code>__name__</code> is <code>\"toolkit\"</code> (not <code>\"__main__\"</code>), so <code>print(\"B\")</code> is skipped."
      }
    ],
    task: {
      title: "Dual-Purpose Module (Importable + Runnable)",
      prompt: "Write a clean module that defines <code>celsius_to_kelvin(c)</code> and only prints its demo output when executed directly—NOT when imported by another file!",
      specs: [
        "Define <code>celsius_to_kelvin(c)</code> returning <code>c + 273.15</code>.",
        "Inside <code>if __name__ == \"__main__\":</code>, print <code>25 C = 298.15 K</code> (using your function).",
        "Check verifies BOTH: running your script prints <code>25 C = 298.15 K</code>, AND importing your code as a module prints <em>nothing</em> while exposing <code>celsius_to_kelvin</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "Run directly  |  import as module", output: "Prints '25 C = 298.15 K'  |  Prints nothing" }
      ],
      tests: [
        {
          label: "Running directly prints demo line",
          expected: "25 C = 298.15 K"
        },
        {
          label: "Importing as a module produces zero stdout and exposes function",
          testCode: "import io, sys, importlib\nwith open('_student_check_mod.py', 'w', encoding='utf-8') as f:\n    f.write(_user_code)\nimportlib.invalidate_caches()\nbuf = io.StringIO()\nold_out = sys.stdout\nsys.stdout = buf\ntry:\n    mod = importlib.import_module('_student_check_mod')\nfinally:\n    sys.stdout = old_out\n_result = (buf.getvalue().strip(), round(mod.celsius_to_kelvin(0), 2))\nif buf.getvalue().strip():\n    _fail_reason = 'Importing your file printed output! Put print() inside if __name__ == \"__main__\":.'",
          expectedReturnPy: "('', 273.15)"
        }
      ],
      astConstraints: [],
      hints: [
        "Put <code>if __name__ == \"__main__\":</code> at the bottom of your file and indent the <code>print(...)</code> call inside it."
      ],
      solution: {
        code: "def celsius_to_kelvin(c):\n    return c + 273.15\n\n\nif __name__ == \"__main__\":\n    k = celsius_to_kelvin(25)\n    print(f\"25 C = {k:.2f} K\")",
        explain: [
          "Guarding script output with <code>if __name__ == \"__main__\":</code> keeps your module quiet and clean whenever tests or other files import it."
        ]
      }
    },
    variant: null
  },

  {
    id: "s2-4.3",
    chapterId: "s2-ch4",
    number: "4.3",
    title: "Terminal, PATH, venv & pip",
    pin: "<code>python3 -m venv .venv</code> · <code>source .venv/bin/activate</code> · <code>pip install ...</code>",
    body: [
      {
        type: "p",
        html: "<strong>What Terminal, shell, and <code>$PATH</code> are:</strong> Instead of clicking icons in Finder, the <strong>Terminal</strong> lets you control your computer by typing text commands; the program running those commands is the <strong>shell</strong> (<code>zsh</code> on macOS)."
      },
      {
        type: "p",
        html: "When you type <code>python3 script.py</code>, the shell checks an <strong>environment variable</strong> (a named shell setting) called <strong><code>PATH</code></strong>—a colon-separated list of folders—from left to right, and runs the first matching program file (<strong>executable</strong>) it finds. Everyday commands: <code>pwd</code> (current folder), <code>ls</code> (list files), <code>cd folder</code> (move into folder), <code>which python3</code> (show which executable <code>PATH</code> found)."
      },
      {
        type: "table",
        headers: ["Command", "What it actually does"],
        rows: [
          ["python3 -m venv .venv", "Creates a self-contained folder .venv/ with its own python3 and site-packages/"],
          ["source .venv/bin/activate", "Prepends .venv/bin to the FRONT of $PATH so python3 and pip use .venv"],
          ["pip install numpy pytest", "Downloads packages from PyPI (Python's public package index) into the active environment"],
          ["pip freeze > requirements.txt", "Writes exact installed versions into requirements.txt (> redirects output to a file)"]
        ]
      },
      { type: "break" },
      {
        type: "p",
        html: "<strong>Why virtual environments (<code>venv</code>) are essential:</strong> Without a <code>venv</code>, <code>pip install</code> puts every library into one global folder. Soon Project A needs <code>numpy 1.26</code> while Project B needs <code>numpy 2.0</code>, and installing one breaks the other."
      },
      {
        type: "p",
        html: "A virtual environment is an ordinary directory (<code>.venv/</code>) containing a lightweight link (shortcut) to your Python interpreter plus its own private <code>site-packages/</code> folder for libraries. Activating it puts <code>.venv/bin</code> first in <code>$PATH</code>:"
      },
      {
        type: "code",
        code: "# Simulating how zsh resolves `python3` using $PATH (left-to-right priority)\npath_dirs = [\".venv/bin\", \"/opt/homebrew/bin\", \"/usr/bin\"]\ninstalled = {\n    \".venv/bin\": {\"python3\", \"pip\"},\n    \"/opt/homebrew/bin\": {\"python3\", \"git\", \"node\"},\n    \"/usr/bin\": {\"python3\", \"ls\"},\n}\nfor cmd in [\"python3\", \"git\"]:\n    # next(..., None) returns the first match or None if nothing matches\n    found = next((f\"{d}/{cmd}\" for d in path_dirs if cmd in installed[d]), None)\n    print(cmd, \"->\", found)"
      },
      { type: "break" },
      {
        type: "p",
        html: "<strong>Your local macOS Lab (in Terminal inside <code>my-projects/</code>; <code>&amp;&amp;</code> runs the next command only if the first succeeds, and <code>&gt;</code> saves output to a file):</strong><br>1. <code>mkdir -p my-projects/demo &amp;&amp; cd my-projects/demo</code><br>2. <code>python3 -m venv .venv &amp;&amp; source .venv/bin/activate</code><br>3. <code>which python3</code> (confirm it points inside <code>.venv/bin/python3</code>)<br>4. <code>pip install pytest &amp;&amp; pip freeze &gt; requirements.txt</code><br>5. Type <code>deactivate</code> when finished."
      },
      {
        type: "predict",
        question: "Why does running `source .venv/bin/activate` make `python3` use your virtual environment?",
        code: "# Before: PATH=/opt/homebrew/bin:/usr/bin\n# After:  PATH=/project/.venv/bin:/opt/homebrew/bin:/usr/bin",
        options: [
          "It puts .venv/bin first in $PATH so the shell finds .venv's python3 before the system one",
          "It uninstalls the system Python temporarily",
          "It copies your entire macOS disk into .venv",
          "It uploads your packages to the cloud"
        ],
        correctIndex: 0,
        verify: false,
        explanation: "The shell searches <code>$PATH</code> from left to right. Putting <code>.venv/bin</code> first redirects <code>python3</code> and <code>pip</code> cleanly to the isolated folder."
      }
    ],
    task: {
      title: "Build a PATH Resolver & requirements.txt Parser",
      prompt: "Solidify both mental models by implementing two compact utilities: a shell <code>$PATH</code> command resolver and a <code>requirements.txt</code> parser.",
      specs: [
        "Define <code>resolve_cmd(cmd, path_dirs, dir_contents)</code> where <code>path_dirs</code> is a list of directory strings in priority order and <code>dir_contents</code> maps each directory to a set/list of executable names. Return <code>f\"{d}/{cmd}\"</code> for the first directory containing <code>cmd</code>, or <code>None</code> if not found.",
        "Define <code>parse_requirements(text)</code> that reads lines of a <code>requirements.txt</code> string, skips blank lines and comment lines starting with <code>#</code>, splits <code>pkg==ver</code> lines, and returns <code>{pkg_lower: ver}</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "parse_requirements('# deps\\nNumPy==2.0.2\\npytest==8.3.0\\n')", output: "{'numpy': '2.0.2', 'pytest': '8.3.0'}" }
      ],
      tests: [
        {
          label: "PATH lookup picks earliest directory first",
          call: "resolve_cmd",
          args: ["python3", [".venv/bin", "/usr/bin"], { ".venv/bin": ["python3"], "/usr/bin": ["python3", "ls"] }],
          expectedReturn: ".venv/bin/python3"
        },
        {
          label: "PATH lookup returns None for unknown command",
          call: "resolve_cmd",
          args: ["nonexistent", [".venv/bin", "/usr/bin"], { ".venv/bin": ["python3"], "/usr/bin": ["ls"] }],
          expectedReturn: null
        },
        {
          label: "Parses requirements.txt ignoring blanks and comments",
          call: "parse_requirements",
          args: ["# scientific stack\n\nNumPy==2.0.2\nscipy==1.14.1  \n# test runner\npytest==8.3.2\n"],
          expectedReturn: { numpy: "2.0.2", scipy: "1.14.1", pytest: "8.3.2" }
        }
      ],
      astConstraints: [],
      hints: [
        "In <code>resolve_cmd</code>, loop through <code>d in path_dirs</code> and check <code>if cmd in dir_contents.get(d, ()):</code>.",
        "In <code>parse_requirements</code>, strip each line, skip if empty or starting with <code>\"#\"</code>, split on <code>\"==\"</code>, and lowercase the package name."
      ],
      solution: {
        code: "def resolve_cmd(cmd, path_dirs, dir_contents):\n    for d in path_dirs:\n        if cmd in dir_contents.get(d, ()):\n            return f\"{d}/{cmd}\"\n    return None\n\n\ndef parse_requirements(text):\n    deps = {}\n    for raw in text.splitlines():\n        line = raw.strip()\n        if not line or line.startswith(\"#\"):\n            continue\n        if \"==\" in line:\n            pkg, ver = line.split(\"==\", 1)\n            deps[pkg.strip().lower()] = ver.strip()\n    return deps",
        explain: [
          "Once you write the 4-line loop for <code>$PATH</code> lookup yourself, command-not-found and wrong-Python issues in Terminal become immediately transparent."
        ]
      }
    },
    variant: null
  },

  {
    id: "s2-4.4",
    chapterId: "s2-ch4",
    number: "4.4",
    title: "VS Code Debugger & pytest Suites",
    pin: "<code>pytest</code> discovers <code>test_*.py</code> · <code>assert actual == expected</code> · breakpoints pause live frames",
    body: [
      {
        type: "p",
        html: "<strong>Why a breakpoint debugger beats scattered <code>print()</code> statements:</strong> Printing variables forces you to edit your code, re-run, guess which variable mattered, and clean up prints afterward. A <strong>breakpoint debugger</strong> (in VS Code, click in the left margin next to a line number to place a red dot, then choose <em>Debug Python File</em>) pauses Python <em>in place</em> so you can inspect every local variable and the full call stack live—just like PyForge's <strong>Step</strong> button."
      },
      {
        type: "table",
        headers: ["Debugger control", "What it does"],
        rows: [
          ["Continue (F5)", "Run normally until the next breakpoint"],
          ["Step Over (F10)", "Run the current line as one step (do not dive inside helper calls)"],
          ["Step Into (F11)", "Jump inside the function being called on this line"],
          ["Call Stack", "Shows the chain of active function calls that reached this line"]
        ]
      },
      { type: "break" },
      {
        type: "p",
        html: "<strong>How <code>pytest</code> works under the hood:</strong> In a real project, you keep tests in separate <code>test_*.py</code> files (for example <code>test_physics.py</code>) containing functions named <code>test_*()</code>. When you run <code>pytest</code> in your terminal, it automatically imports every <code>test_*.py</code> file, calls every <code>test_*()</code> function one by one inside a <code>try/except</code>, catches any <code>AssertionError</code> or crash, and prints a clean pass/fail summary!"
      },
      {
        type: "code",
        code: "# A miniature pytest runner in 12 lines of Python:\ndef run_tests(funcs):\n    passed = 0\n    for fn in funcs:\n        try:\n            fn()\n            print(f\"PASS  {fn.__name__}\")\n            passed += 1\n        except AssertionError as e:\n            print(f\"FAIL  {fn.__name__}: {e}\")\n    print(f\"{passed}/{len(funcs)} passed\")\n\ndef test_ok(): assert 2 + 2 == 4\ndef test_bad(): assert 2 + 2 == 5, 'math mismatch'\nrun_tests([test_ok, test_bad])"
      },
      { type: "break" },
      {
        type: "p",
        html: "Notice how testing an expected exception works in <code>pytest</code>: you verify that bad input actually triggers <code>ValueError</code> (in local <code>pytest</code> you write <code>with pytest.raises(ValueError): ...</code>). Check this tracing question:"
      },
      {
        type: "predict",
        question: "In a VS Code debugger, you are paused on `y = compute(x)` and you trust `compute()` is bug-free. Which step button moves to the next line without entering `compute()`?",
        code: "x = load_data()\ny = compute(x)   # <-- paused here\nz = format_out(y)",
        options: ["Step Over", "Step Into", "Step Out", "Restart"],
        correctIndex: 0,
        verify: false,
        explanation: "<strong>Step Over</strong> executes <code>compute(x)</code> completely and pauses on <code>z = format_out(y)</code>; <strong>Step Into</strong> would dive inside <code>compute</code>'s first line."
      }
    ],
    task: {
      title: "Build a Mini pytest Runner",
      prompt: "Write <code>run_suite(test_funcs)</code> that runs a list of zero-argument test functions and categorizes each as passed, failed (<code>AssertionError</code>), or errored (any other exception).",
      specs: [
        "Define <code>run_suite(test_funcs)</code> accepting a list of callables.",
        "Call each function inside <code>try / except</code>.",
        "Return a dictionary <code>{\"passed\": [...], \"failed\": [...], \"errors\": [...]}</code> containing the <code>fn.__name__</code> strings in execution order.",
        "An <code>AssertionError</code> goes into <code>\"failed\"</code>; any other <code>Exception</code> goes into <code>\"errors\"</code>; returning without raising goes into <code>\"passed\"</code>."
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
        "Put <code>except AssertionError:</code> BEFORE <code>except Exception:</code> (because <code>AssertionError</code> is a subclass of <code>Exception</code>!)."
      ],
      solution: {
        code: "def run_suite(test_funcs):\n    report = {\"passed\": [], \"failed\": [], \"errors\": []}\n    for fn in test_funcs:\n        try:\n            fn()\n            report[\"passed\"].append(fn.__name__)\n        except AssertionError:\n            report[\"failed\"].append(fn.__name__)\n        except Exception:\n            report[\"errors\"].append(fn.__name__)\n    return report",
        explain: [
          "Catching <code>AssertionError</code> before general <code>Exception</code> distinguishes a failed test expectation from an unexpected runtime crash—the exact split real test runners report."
        ]
      }
    },
    variant: null
  }
];
