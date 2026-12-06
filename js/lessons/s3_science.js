/* Stage 3 · Track 1: Math, Physics & Astrophysics (s3-1.1 to s3-1.9) */

export const S3_SCIENCE_LESSONS = [
  {
    id: "s3-1.1",
    chapterId: "track-science",
    number: "1.1",
    title: "NumPy Arrays, Vectorization & Masks",
    pin: "<code>import numpy as np</code> · <code>np.linspace(a, b, n)</code> · <code>arr[(arr &gt; a) &amp; (arr &lt; b)]</code>",
    body: [
      {
        type: "p",
        html: "<strong>Why NumPy exists — memory layout from first principles:</strong> A Python <code>list</code> can hold mixed types (<code>[1, \"hi\", True]</code>) because each slot only stores a pointer to a separate, independently allocated Python object scattered in memory. Looping over 100,000 numbers forces the interpreter to chase pointers and re-check object types on every iteration."
      },
      {
        type: "p",
        html: "A NumPy <strong><code>ndarray</code></strong> trades away mixed types for speed: every element has the same fixed type (<code>dtype</code>, usually <code>float64</code>—64 binary digits ≈ 16 decimal digits) packed side-by-side in one <strong>contiguous block of memory</strong>. Operations like <code>0.5 * g * t ** 2</code> run in pre-compiled C code (translated directly into fast processor instructions) instead of Python loops (<strong>vectorization</strong>):"
      },
      {
        type: "code",
        code: "import numpy as np\n\nt = np.linspace(0, 4, 5)   # 5 evenly spaced values from 0 to 4 (inclusive)\ng = 9.81\ny = 0.5 * g * t ** 2       # compiled C loop across all 5 elements at once\nprint(\"t:\", t, \"shape:\", t.shape, \"dtype:\", t.dtype)\nprint(\"y:\", np.round(y, 2))"
      },
      { type: "break" },
      {
        type: "p",
        html: "<strong>Array creation &amp; broadcasting:</strong> Use <code>np.array([...])</code> (or <code>np.asarray(..., dtype=float)</code>) to wrap sequences, <code>np.linspace(a, b, n)</code> for <code>n</code> evenly spaced points, and <code>np.arange(a, b, step)</code> for fixed spacing."
      },
      {
        type: "p",
        html: "When an operation combines arrays of different shapes—such as <code>a * b + 1</code> where <code>1</code> is a <strong>scalar</strong> (a single number)—NumPy uses <strong>broadcasting</strong>: it aligns dimensions from the right and treats any dimension of size 1 (or a scalar) as stretched to match, without copying memory:"
      },
      {
        type: "code",
        code: "import numpy as np\n\na = np.array([1.0, 2.0, 3.0])\nb = np.array([10.0, 20.0, 30.0])\nprint(\"a * b + 1:\", a * b + 1)\n# .std() = standard deviation (spread around mean); argmax = index of largest value\nprint(\"mean:\", a.mean(), \"std:\", round(float(a.std()), 3), \"argmax:\", int(np.argmax(b)))"
      },
      { type: "break" },
      {
        type: "p",
        html: "<strong>Boolean masking &amp; why Python's <code>and</code> fails on arrays:</strong> Comparing an array (<code>speeds &gt;= 15</code>) produces a boolean array of <code>True</code>/<code>False</code> flags. Indexing with that mask (<code>speeds[mask]</code>) extracts every element where the flag is <code>True</code>."
      },
      {
        type: "p",
        html: "Why does <code>(speeds &gt;= 15) and (speeds &lt;= 20)</code> crash? Python's <code>and</code> expects <em>one</em> boolean truth value, whereas an array has many. Always use element-wise <strong><code>&amp;</code></strong> (and), <strong><code>|</code></strong> (or), and <strong><code>~</code></strong> (not), wrapped in parentheses because <code>&amp;</code> binds tighter than <code>&gt;=</code>:"
      },
      {
        type: "code",
        code: "import numpy as np\n\nspeeds = np.array([12.0, 18.5, 9.2, 24.0, 15.3])\nmask = (speeds >= 15.0) & (speeds <= 20.0)\nprint(\"Mask:\", mask)\nprint(\"Kept values:\", speeds[mask])\nprint(\"Count >= 15:\", int(np.sum(speeds >= 15.0)))"
      },
      { type: "break" },
      {
        type: "p",
        html: "Trace element-wise masking on this array:"
      },
      {
        type: "predict",
        question: "What does this print?",
        code: "import numpy as np\nx = np.array([-2, 0, 3, 5, 8])\nprint(x[(x > 0) & (x < 6)])",
        options: ["[3 5]", "[0 3 5]", "[3 5 8]", "Error"],
        correctIndex: 0,
        explanation: "<code>(x &gt; 0) &amp; (x &lt; 6)</code> produces <code>[False, False, True, True, False]</code>, so indexing keeps only 3 and 5: <code>[3 5]</code>."
      }
    ],
    task: {
      title: "Escape Velocities of Planets",
      prompt: "Setting kinetic energy equal to gravitational binding energy (<code>0.5 * m * v² = G * M * m / R</code>, where <code>G</code> is Newton's gravitational constant) gives surface escape velocity <code>v_esc = sqrt(2 * G * M / R)</code>—the minimum launch speed needed to escape a planet's gravity without further thrust. Compute it for multiple worlds using NumPy vectorization.",
      specs: [
        "Define <code>escape_velocities(masses_kg, radii_m)</code> using <code>G = 6.6743e-11</code>.",
        "Convert inputs with <code>np.asarray(..., dtype=float)</code> and return a NumPy array of escape velocities in <strong>km/s</strong> (divide m/s by 1000).",
        "Define <code>high_escape_count(masses_kg, radii_m, min_kms)</code> returning the <code>int</code> count of worlds with escape velocity strictly above <code>min_kms</code> using boolean masking."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "Earth: M=5.972e24 kg, R=6.371e6 m", output: "~11.186 km/s" }
      ],
      tests: [
        {
          label: "Earth, Moon, and Mars escape velocities (km/s)",
          call: "escape_velocities",
          args: [[5.972e24, 7.342e22, 6.417e23], [6.371e6, 1.737e6, 3.390e6]],
          expectedReturn: [11.186, 2.376, 5.027],
          floatTol: 0.01
        },
        {
          label: "Count worlds above 5.0 km/s",
          call: "high_escape_count",
          args: [[5.972e24, 7.342e22, 6.417e23], [6.371e6, 1.737e6, 3.390e6], 5.0],
          expectedReturn: 2
        }
      ],
      astConstraints: [
        { kind: "require_call", name: "sqrt", message: "Use np.sqrt() for vectorized square roots." }
      ],
      hints: [
        "<code>np.sqrt(2 * G * m / r) / 1000</code> computes all escape velocities in one vectorized expression.",
        "In <code>high_escape_count</code>, <code>int(np.sum(v &gt; min_kms))</code> counts how many entries are <code>True</code>."
      ],
      solution: {
        code: "import numpy as np\n\nG = 6.6743e-11\n\n\ndef escape_velocities(masses_kg, radii_m):\n    m = np.asarray(masses_kg, dtype=float)\n    r = np.asarray(radii_m, dtype=float)\n    return np.sqrt(2.0 * G * m / r) / 1000.0\n\n\ndef high_escape_count(masses_kg, radii_m, min_kms):\n    v = escape_velocities(masses_kg, radii_m)\n    return int(np.sum(v > min_kms))",
        explain: [
          "<code>np.asarray(..., dtype=float)</code> accepts lists or arrays cleanly, and <code>v &gt; min_kms</code> produces a boolean array whose sum counts matches."
        ]
      }
    },
    variant: {
      title: "Outlier-Trimmed Mean",
      prompt: "<strong>Standard deviation (<code>std</code>)</strong> measures the typical spread of data around its mean. Write <code>clean_mean(values)</code> that drops glitches more than 2 standard deviations away from the raw mean (<code>|x - mean| &lt;= 2 * std</code>) and returns the mean of the remaining values as a Python <code>float</code>.",
      specs: [
        "Define <code>clean_mean(values)</code> using NumPy.",
        "Compute <code>mu = arr.mean()</code> and <code>sigma = arr.std()</code>.",
        "Mask with <code>np.abs(arr - mu) &lt;= 2 * sigma</code> and return <code>float(kept.mean())</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "clean_mean([10.0, 10.2, 9.8, 10.1, 9.9, 50.0])", output: "10.0" }
      ],
      tests: [
        {
          label: "Removes single extreme glitch",
          call: "clean_mean",
          args: [[10.0, 10.2, 9.8, 10.1, 9.9, 50.0]],
          expectedReturn: 10.0,
          floatTol: 0.01
        },
        {
          label: "No outliers keeps all values",
          call: "clean_mean",
          args: [[4.0, 5.0, 6.0]],
          expectedReturn: 5.0,
          floatTol: 0.001
        }
      ],
      astConstraints: [],
      hints: [
        "Use <code>np.abs(arr - mu) &lt;= 2 * sigma</code> to build the boolean mask."
      ],
      solution: {
        code: "import numpy as np\n\n\ndef clean_mean(values):\n    arr = np.asarray(values, dtype=float)\n    mu = arr.mean()\n    sigma = arr.std()\n    kept = arr[np.abs(arr - mu) <= 2.0 * sigma]\n    return float(kept.mean())",
        explain: [
          "Sigma clipping is standard in experimental physics and astronomy to reject cosmic-ray spikes or sensor glitches."
        ]
      }
    }
  },

  {
    id: "s3-1.2",
    chapterId: "track-science",
    number: "1.2",
    title: "2D Arrays, Slicing & Linear Algebra",
    pin: "<code>M[row, col]</code> · <code>M[:, 0]</code> · <code>A @ v</code> · <code>np.linalg.solve(A, b)</code>",
    body: [
      {
        type: "p",
        html: "<strong>2D memory, indexing &amp; views:</strong> A 2D NumPy array has <code>shape = (rows, cols)</code>. Index both dimensions inside one pair of brackets: <code>M[row, col]</code>. Use a colon <code>:</code> to select an entire axis—<code>M[0, :]</code> is row 0, <code>M[:, 1]</code> is column 1, and <code>M[0, -1]</code> is the last element of row 0."
      },
      {
        type: "p",
        html: "Important difference from Python lists: slicing a NumPy array returns a <strong>view</strong> pointing into the same underlying memory block (fast, zero copying), so editing a slice modifies the original unless you call <code>.copy()</code>:"
      },
      {
        type: "code",
        code: "import numpy as np\n\nM = np.array([[10, 20, 30], [40, 50, 60]])\nprint(\"Shape:\", M.shape)\nprint(\"Row 0, last col:\", M[0, -1])\nprint(\"All rows, col 1:\", M[:, 1])"
      },
      { type: "break" },
      {
        type: "p",
        html: "<strong>The exact rule for <code>axis=0</code> vs. <code>axis=1</code>:</strong> Never guess which way an axis points—just remember <strong><code>axis=k</code> is the shape dimension that collapses away</strong>. On a <code>(3, 2)</code> array (3 trials × 2 sensors), collapsing <code>axis=0</code> removes the 3, leaving shape <code>(2,)</code> (one mean per sensor). Collapsing <code>axis=1</code> removes the 2, leaving shape <code>(3,)</code> (one mean per trial):"
      },
      {
        type: "code",
        code: "import numpy as np\n\ndata = np.array([[20.0, 21.0], [22.0, 23.0], [24.0, 25.0]])   # shape (3, 2)\nprint(\"axis=0 -> shape\", data.mean(axis=0).shape, data.mean(axis=0))\nprint(\"axis=1 -> shape\", data.mean(axis=1).shape, data.mean(axis=1))"
      },
      { type: "break" },
      {
        type: "p",
        html: "<strong>Element-wise <code>*</code> vs. matrix multiplication <code>@</code>:</strong> In NumPy, <code>A * B</code> multiplies matching entries element by element. For linear algebra—dot products, rotating a vector <code>R @ v</code> (where a 2D rotation matrix's columns are simply where <code>(1, 0)</code> and <code>(0, 1)</code> land: <code>[[cos θ, -sin θ], [sin θ, cos θ]]</code>), and matrix equations <code>A @ x = b</code>—use <strong><code>@</code></strong>."
      },
      {
        type: "p",
        html: "In physics, balancing horizontal and vertical forces (<code>ΣF_x = 0</code>, <code>ΣF_y = 0</code>) produces a linear system <code>A @ x = b</code>, where each row of <code>A</code> holds one equation's coefficients. Always solve with <code>np.linalg.solve(A, b)</code> rather than <code>inv(A) @ b</code>: eliminating variables directly is faster and more numerically accurate:"
      },
      {
        type: "code",
        code: "import numpy as np\n\n# Solve: 2x + y = 5  and  x - y = 1\nA = np.array([[2.0, 1.0], [1.0, -1.0]])\nb = np.array([5.0, 1.0])\nx = np.linalg.solve(A, b)\nprint(\"x =\", x, \"Check A @ x =\", A @ x)"
      },
      { type: "break" },
      {
        type: "p",
        html: "Apply the shape-collapse rule to a <code>(2, 3)</code> matrix:"
      },
      {
        type: "predict",
        question: "What does this print?",
        code: "import numpy as np\nM = np.array([[1, 2, 3], [4, 5, 6]])\nprint(M.sum(axis=1))",
        options: ["[ 6 15]", "[5 7 9]", "21", "[[6], [15]]"],
        correctIndex: 0,
        explanation: "<code>M</code> has shape <code>(2, 3)</code>. Collapsing <code>axis=1</code> removes the 3 columns inside each row, leaving shape <code>(2,)</code>: <code>[1+2+3, 4+5+6] = [6, 15]</code>."
      }
    ],
    task: {
      title: "2D Rotation & Linear Force Balance",
      prompt: "Implement two linear-algebra helpers: rotating a 2D vector by an angle, and solving a 2-cable static tension equilibrium.",
      specs: [
        "Define <code>rotate_2d(point, angle_deg)</code> that rotates a 2-element vector <code>[x, y]</code> counterclockwise by <code>angle_deg</code> using the 2x2 rotation matrix <code>[[cos θ, -sin θ], [sin θ, cos θ]]</code> and <code>@</code>, returning the rotated NumPy array.",
        "Define <code>solve_tensions(weight_n, theta1_deg, theta2_deg)</code> that solves for cable tensions <code>(T1, T2)</code> holding a hanging mass in static equilibrium: <code>-T1 cos(θ1) + T2 cos(θ2) = 0</code> and <code>T1 sin(θ1) + T2 sin(θ2) = weight_n</code>, returning <code>(float(T1), float(T2))</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "rotate_2d([1, 0], 90)", output: "[0.0, 1.0]" }
      ],
      tests: [
        {
          label: "Rotate [1, 0] by 90 degrees",
          call: "rotate_2d",
          args: [[1.0, 0.0], 90.0],
          expectedReturn: [0.0, 1.0],
          floatTol: 1e-6
        },
        {
          label: "Rotate [3, 4] by 180 degrees",
          call: "rotate_2d",
          args: [[3.0, 4.0], 180.0],
          expectedReturn: [-3.0, -4.0],
          floatTol: 1e-6
        },
        {
          label: "Symmetric 30/30 deg cables hold 100 N",
          call: "solve_tensions",
          args: [100.0, 30.0, 30.0],
          expectedReturnPy: "(100.0, 100.0)",
          floatTol: 1e-4
        },
        {
          label: "Asymmetric 30/60 deg cables hold 100 N",
          call: "solve_tensions",
          args: [100.0, 30.0, 60.0],
          expectedReturnPy: "(50.0, 86.60254)",
          floatTol: 1e-3
        }
      ],
      astConstraints: [
        { kind: "require_call", name: "solve", message: "Use np.linalg.solve() to solve the equilibrium system." }
      ],
      hints: [
        "Convert degrees to radians with <code>np.deg2rad(angle_deg)</code>.",
        "For equilibrium, build <code>A = np.array([[-np.cos(t1), np.cos(t2)], [np.sin(t1), np.sin(t2)]])</code> and <code>b = np.array([0.0, weight_n])</code>."
      ],
      solution: {
        code: "import numpy as np\n\n\ndef rotate_2d(point, angle_deg):\n    rad = np.deg2rad(angle_deg)\n    R = np.array([\n        [np.cos(rad), -np.sin(rad)],\n        [np.sin(rad),  np.cos(rad)],\n    ])\n    return R @ np.asarray(point, dtype=float)\n\n\ndef solve_tensions(weight_n, theta1_deg, theta2_deg):\n    t1 = np.deg2rad(theta1_deg)\n    t2 = np.deg2rad(theta2_deg)\n    A = np.array([\n        [-np.cos(t1), np.cos(t2)],\n        [ np.sin(t1), np.sin(t2)],\n    ])\n    b = np.array([0.0, float(weight_n)])\n    sol = np.linalg.solve(A, b)\n    return (float(sol[0]), float(sol[1]))",
        explain: [
          "<code>np.linalg.solve(A, b)</code> solves exact linear systems directly without manual algebraic substitution."
        ]
      }
    },
    variant: {
      title: "Angle Between Two Vectors",
      prompt: "Write <code>angle_between_deg(u, v)</code> returning the angle in degrees between two non-zero vectors using <code>u @ v = |u| |v| cos θ</code>.",
      specs: [
        "Define <code>angle_between_deg(u, v)</code> using <code>np.linalg.norm(v)</code> (vector length <code>|v|</code>) and <code>@</code> (dot product).",
        "Clamp the cosine to <code>[-1.0, 1.0]</code> with <code>np.clip(val, -1.0, 1.0)</code> before <code>np.arccos</code> (inverse cosine) to prevent floating-point domain errors.",
        "Convert radians to degrees with <code>np.rad2deg</code> and return a Python <code>float</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "angle_between_deg([1, 0, 0], [0, 1, 0])", output: "90.0" }
      ],
      tests: [
        {
          label: "Orthogonal 3D vectors",
          call: "angle_between_deg",
          args: [[1, 0, 0], [0, 1, 0]],
          expectedReturn: 90.0,
          floatTol: 1e-5
        },
        {
          label: "Parallel vectors (handles floating-point clamp)",
          call: "angle_between_deg",
          args: [[3, 4], [6, 8]],
          expectedReturn: 0.0,
          floatTol: 1e-5
        },
        {
          label: "Opposite vectors",
          call: "angle_between_deg",
          args: [[1, -1], [-1, 1]],
          expectedReturn: 180.0,
          floatTol: 1e-5
        }
      ],
      astConstraints: [],
      hints: [
        "<code>cos_theta = np.clip((u @ v) / (np.linalg.norm(u) * np.linalg.norm(v)), -1.0, 1.0)</code>."
      ],
      solution: {
        code: "import numpy as np\n\n\ndef angle_between_deg(u, v):\n    u = np.asarray(u, dtype=float)\n    v = np.asarray(v, dtype=float)\n    cos_t = np.clip((u @ v) / (np.linalg.norm(u) * np.linalg.norm(v)), -1.0, 1.0)\n    return float(np.rad2deg(np.arccos(cos_t)))",
        explain: [
          "Clamping to <code>[-1, 1]</code> guards against values like <code>1.0000000000000002</code> that would make <code>arccos</code> return <code>nan</code>."
        ]
      }
    }
  },

  {
    id: "s3-1.3",
    chapterId: "track-science",
    number: "1.3",
    title: "Scientific Plotting with Matplotlib",
    pin: "<code>fig, ax = plt.subplots()</code> · <code>ax.errorbar(x, y, yerr=dy, fmt=\"o\")</code> · <code>ax.set_xlabel(...)</code>",
    body: [
      {
        type: "p",
        html: "<strong>Matplotlib's object hierarchy (why <code>fig, ax = plt.subplots()</code>):</strong> Every Matplotlib graphic is a strict tree of three layers: a top-level <strong><code>Figure</code></strong> (the full image canvas of size <code>figsize=(width, height)</code> in inches), one or more <strong><code>Axes</code></strong> inside it (each <code>Axes</code> is one complete coordinate plot area—not just a single x- or y-line), and <strong>Artists</strong> (lines, markers, ticks, labels) drawn onto that <code>Axes</code>."
      },
      {
        type: "p",
        html: "Calling methods directly on <code>ax</code> (the <strong>Object-Oriented interface</strong>) instead of global <code>plt.plot()</code> makes it unambiguous which subplot you are editing as soon as a figure has more than one panel:"
      },
      {
        type: "code",
        code: "import numpy as np\nimport matplotlib.pyplot as plt\n\nt = np.linspace(0, 10, 100)\ny = np.exp(-0.3 * t) * np.cos(2 * t)   # e^(-0.3t) shrinks the cosine amplitude\n\nfig, ax = plt.subplots(figsize=(5.5, 3.0))\nax.plot(t, y, label=\"Damped oscillation\")\nax.set_xlabel(\"Time (s)\")\nax.set_ylabel(\"Displacement (m)\")\nax.set_title(\"Damped Harmonic Oscillator\")\nax.grid(True, alpha=0.3)\nax.legend()"
      },
      { type: "break" },
      {
        type: "p",
        html: "<strong>Experimental data vs. theoretical models:</strong> Real lab measurements always carry uncertainty, so connecting noisy measurements with straight line segments misleads the eye. Standard scientific convention is discrete points with error bars via <code>ax.errorbar(x, y, yerr=dy, fmt=\"o\", capsize=3)</code> overlaid with a continuous theoretical curve via <code>ax.plot(...)</code>:"
      },
      {
        type: "code",
        code: "import numpy as np\nimport matplotlib.pyplot as plt\n\nt_lab = np.array([0, 2, 4, 6, 8])\nT_lab = np.array([82.0, 65.5, 53.0, 44.2, 37.8])\nt_smooth = np.linspace(0, 8, 100)\nT_model = 22.0 + 60.0 * np.exp(-0.165 * t_smooth)\n\nfig, ax = plt.subplots(figsize=(5.5, 3.0))\nax.errorbar(t_lab, T_lab, yerr=1.5, fmt=\"o\", capsize=3, label=\"Lab data\")\nax.plot(t_smooth, T_model, \"--\", label=\"Cooling model\")\nax.set_xlabel(\"Time (min)\")\nax.set_ylabel(\"Temperature (C)\")\nax.grid(True, alpha=0.3)\nax.legend()"
      },
      { type: "break" },
      {
        type: "p",
        html: "<strong>Multi-panel figures:</strong> Passing <code>plt.subplots(2, 1, sharex=True)</code> returns one <code>Figure</code> and a 2-element array of <code>Axes</code> objects—unpack them as <code>(ax1, ax2)</code>. Setting <code>sharex=True</code> locks both horizontal axes together so you can compare position above velocity, or a curve above its <strong>residuals</strong> (the differences <code>y_measured - y_model</code>):"
      },
      {
        type: "code",
        code: "import numpy as np\nimport matplotlib.pyplot as plt\n\nx = np.linspace(0, 2 * np.pi, 80)\nfig, (ax1, ax2) = plt.subplots(2, 1, sharex=True, figsize=(5.2, 3.6))\nax1.plot(x, np.sin(x))\nax1.set_ylabel(\"sin(x)\")\nax1.grid(True, alpha=0.3)\nax2.plot(x, np.cos(x))\nax2.set_ylabel(\"cos(x)\")\nax2.set_xlabel(\"x (rad)\")\nax2.grid(True, alpha=0.3)"
      },
      { type: "break" },
      {
        type: "p",
        html: "Check how <code>ax.legend()</code> collects labels for each plotted artist:"
      },
      {
        type: "predict",
        question: "What causes a curve to appear inside ax.legend()?",
        code: "ax.plot(x, y, label=\"Model\")\nax.legend()",
        options: [
          "Passing label=\"...\" to plot/errorbar/scatter",
          "Calling ax.set_title(\"...\")",
          "Calling ax.set_ylabel(\"...\")",
          "Passing figsize=(...)"
        ],
        correctIndex: 0,
        verify: false,
        explanation: "<code>ax.legend()</code> scans the artists attached to <code>ax</code> and lists every artist that was given a <code>label=</code> string."
      }
    ],
    task: {
      title: "Cooling Curve with Error Bars",
      prompt: "By <strong>Newton's law of cooling</strong>, an object cools at a rate proportional to its temperature excess above room temperature (<code>T - T_env</code>), giving exponential decay <code>T(t) = T_env + ΔT · e^(-k t)</code>. Plot experimental cooling data with vertical error bars alongside this theoretical curve in the <strong>Plot</strong> tab (click the plot to zoom).",
      specs: [
        "Plot lab points <code>t = [0, 1, 2, 3, 4, 5]</code>, <code>T = [90.0, 74.5, 62.0, 52.8, 45.1, 39.6]</code> with error bars <code>yerr = 1.2</code> using <code>ax.errorbar(..., fmt=\"o\", label=\"Measured\")</code>.",
        "Overlay a smooth curve (at least 50 points from 0 to 5) for <code>T_model = 22.0 + 68.0 * np.exp(-0.27 * t_smooth)</code> with <code>ax.plot(..., label=\"Model\")</code>.",
        "Set non-empty <code>xlabel</code>, <code>ylabel</code>, <code>title</code>, and call <code>ax.legend()</code> and <code>ax.grid(True)</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: null, output: "Renders a labeled error-bar + model curve plot in the Plot tab." }
      ],
      tests: [
        {
          label: "Creates labeled figure with model curve and error bars",
          testCode: "import matplotlib.pyplot as plt\nfnums = plt.get_fignums()\nif not fnums:\n    _result = False\n    _fail_reason = 'No Matplotlib figure was created. Call fig, ax = plt.subplots().'\nelse:\n    ax = plt.figure(fnums[-1]).axes[0]\n    has_labels = bool(ax.get_xlabel().strip() and ax.get_ylabel().strip() and ax.get_title().strip())\n    has_legend = ax.get_legend() is not None\n    has_curve = any(len(line.get_xdata()) >= 50 for line in ax.lines)\n    has_err = len(ax.containers) >= 1\n    _result = bool(has_labels and has_legend and has_curve and has_err)\n    if not has_err: _fail_reason = 'Plot the measured points with ax.errorbar(...).'\n    elif not has_curve: _fail_reason = 'Overlay a smooth model curve with at least 50 points.'\n    elif not has_labels: _fail_reason = 'Set xlabel, ylabel, and title on ax.'\n    elif not has_legend: _fail_reason = 'Call ax.legend() so both series are labeled.'",
          expectedReturn: true
        }
      ],
      astConstraints: [
        { kind: "require_call", name: "errorbar", message: "Use ax.errorbar() for the experimental points." }
      ],
      hints: [
        "Create the axes with <code>fig, ax = plt.subplots()</code>.",
        "Use <code>t_smooth = np.linspace(0, 5, 100)</code> for the smooth model curve."
      ],
      solution: {
        code: "import numpy as np\nimport matplotlib.pyplot as plt\n\nt = np.array([0, 1, 2, 3, 4, 5], dtype=float)\nT = np.array([90.0, 74.5, 62.0, 52.8, 45.1, 39.6])\n\nt_smooth = np.linspace(0, 5, 100)\nT_model = 22.0 + 68.0 * np.exp(-0.27 * t_smooth)\n\nfig, ax = plt.subplots(figsize=(6, 3.6))\nax.errorbar(t, T, yerr=1.2, fmt=\"o\", capsize=3, label=\"Measured\")\nax.plot(t_smooth, T_model, label=\"Model\")\nax.set_xlabel(\"Time (min)\")\nax.set_ylabel(\"Temperature (C)\")\nax.set_title(\"Newton's Law of Cooling\")\nax.grid(True, alpha=0.3)\nax.legend()",
        explain: [
          "Plotting error bars with discrete markers and the model as a continuous line distinguishes raw measurements from theory."
        ]
      }
    },
    variant: {
      title: "Two-Panel Kinematics Plot",
      prompt: "Create a 2-row stacked figure (<code>fig, (ax1, ax2) = plt.subplots(2, 1, sharex=True)</code>) plotting vertical position <code>y(t) = 20*t - 0.5*9.81*t**2</code> on top and velocity <code>v(t) = 20 - 9.81*t</code> on the bottom for <code>t</code> in <code>[0, 4]</code>.",
      specs: [
        "Use <code>fig, (ax1, ax2) = plt.subplots(2, 1, sharex=True)</code>.",
        "Plot <code>y(t)</code> on <code>ax1</code> and <code>v(t)</code> on <code>ax2</code> with at least 50 points.",
        "Label <code>ax1</code> ylabel, <code>ax2</code> ylabel, and <code>ax2</code> xlabel."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: null, output: "Renders a 2-panel position & velocity plot sharing the time axis." }
      ],
      tests: [
        {
          label: "Two stacked subplots with curves and labels",
          testCode: "import matplotlib.pyplot as plt\nfnums = plt.get_fignums()\naxes = plt.figure(fnums[-1]).axes if fnums else []\n_result = len(axes) == 2 and all(len(a.lines) >= 1 and a.get_ylabel().strip() for a in axes) and bool(axes[1].get_xlabel().strip())",
          expectedReturn: true
        }
      ],
      astConstraints: [],
      hints: [
        "<code>sharex=True</code> aligns the time axis cleanly between both panels so you only need an xlabel on <code>ax2</code>."
      ],
      solution: {
        code: "import numpy as np\nimport matplotlib.pyplot as plt\n\nt = np.linspace(0, 4, 100)\ny = 20.0 * t - 0.5 * 9.81 * t ** 2\nv = 20.0 - 9.81 * t\n\nfig, (ax1, ax2) = plt.subplots(2, 1, sharex=True, figsize=(6, 4.5))\nax1.plot(t, y)\nax1.set_ylabel(\"Height y (m)\")\nax1.set_title(\"Vertical Launch Kinematics\")\nax1.grid(True, alpha=0.3)\n\nax2.plot(t, v)\nax2.set_xlabel(\"Time (s)\")\nax2.set_ylabel(\"Velocity v (m/s)\")\nax2.grid(True, alpha=0.3)",
        explain: [
          "Stacked shared-axis subplots show immediately that <code>y(t)</code> peaks right where <code>v(t)</code> crosses zero."
        ]
      }
    }
  },

  {
    id: "s3-1.4",
    chapterId: "track-science",
    number: "1.4",
    title: "Numerical Integration with SciPy",
    pin: "<code>scipy.integrate.trapezoid(y, x)</code> · <code>val, err = scipy.integrate.quad(f, a, b)</code>",
    body: [
      {
        type: "p",
        html: "<strong>Why integrate numerically?</strong> A definite integral <code>∫ f(x) dx</code> measures the signed area under a curve. In real physics and astronomy, either you only have <strong>sampled sensor readings</strong> (no formula at all), or the formula has no elementary antiderivative, like the bell curve <code>e^(-x^2)</code>."
      },
      {
        type: "p",
        html: "For discrete data arrays, <code>scipy.integrate.trapezoid(y, x)</code> approximates the area between each adjacent pair of points as a trapezoid of area <code>0.5 * (y_i + y_{i+1}) * (x_{i+1} - x_i)</code> and sums them—directly generalizing Riemann sums. Watch the argument order: <strong><code>y</code> comes first, <code>x</code> comes second</strong>:"
      },
      {
        type: "code",
        code: "import numpy as np\nfrom scipy.integrate import trapezoid\n\n# Distance traveled under constant acceleration v(t) = 5t from t=0 to 4 s\nt = np.array([0.0, 1.0, 2.0, 3.0, 4.0])\nv = 5.0 * t\ndist = trapezoid(v, t)\nprint(f\"Distance = {dist:.2f} m (exact triangle = 40.00 m)\")"
      },
      { type: "break" },
      {
        type: "p",
        html: "When you have a Python function <code>f(x)</code>, <code>scipy.integrate.quad(f, a, b)</code> adaptively places extra sample points wherever the curve bends sharply. It returns a 2-tuple <strong><code>(value, error_estimate)</code></strong>:"
      },
      {
        type: "code",
        code: "import numpy as np\nfrom scipy.integrate import quad\n\ndef gaussian(x):\n    return np.exp(-x ** 2)\n\narea, err = quad(gaussian, -1, 1)\nprint(f\"Integral = {area:.8f} +/- {err:.1e}\")"
      },
      { type: "break" },
      {
        type: "p",
        html: "For short one-line formulas, you can either pass a regular <code>def</code> function or a compact unnamed function written with <code>lambda x: ...</code> (for example, <code>quad(lambda x: x ** 2, 0, 3)</code>). You can even integrate out to infinity using <code>np.inf</code>:"
      },
      {
        type: "code",
        code: "import numpy as np\nfrom scipy.integrate import quad\n\nval, _ = quad(lambda x: np.exp(-x), 0, np.inf)\nprint(f\"Integral of exp(-x) on [0, inf) = {val:.6f}\")"
      },
      { type: "break" },
      {
        type: "p",
        html: "Check what happens if you forget that <code>quad()</code> returns a tuple of two numbers:"
      },
      {
        type: "predict",
        question: "What does this print?",
        code: "from scipy.integrate import quad\nres = quad(lambda x: 2 * x, 0, 3)\nprint(round(res[0], 1), len(res))",
        options: ["9.0 2", "9.0 1", "6.0 2", "Error"],
        correctIndex: 0,
        explanation: "The integral of 2x from 0 to 3 is 3² = 9.0, and <code>quad</code> returns <code>(value, error_estimate)</code>—a tuple of length 2."
      }
    ],
    task: {
      title: "Work Done by a Variable Force & Sampled Distance",
      prompt: "In mechanics, <strong>work</strong> is the area under force vs. position (<code>W = ∫ F(x) dx</code>) and <strong>distance</strong> is the area under speed vs. time (<code>d = ∫ v(t) dt</code>). Implement <code>work_done(force_fn, x_start, x_end)</code> with <code>quad</code> and <code>distance_traveled(times, speeds)</code> with <code>trapezoid</code>.",
      specs: [
        "Define <code>work_done(force_fn, x_start, x_end)</code> returning <code>∫ force_fn(x) dx</code> as a Python <code>float</code> via <code>scipy.integrate.quad</code>.",
        "Define <code>distance_traveled(times, speeds)</code> returning the numerical integral of <code>speeds</code> with respect to <code>times</code> as a Python <code>float</code> via <code>scipy.integrate.trapezoid</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "work_done(lambda x: 3 * x**2, 0, 2)  |  distance_traveled([0, 2, 4], [0, 10, 20])", output: "8.0  |  40.0" }
      ],
      tests: [
        {
          label: "Integrates polynomial force accurately",
          testCode: "_result = work_done(lambda x: 3.0 * x ** 2 + 2.0, 0.0, 2.0)",
          expectedReturn: 12.0,
          floatTol: 1e-5
        },
        {
          label: "Integrates non-elementary Gaussian",
          testCode: "import numpy as np\n_result = work_done(lambda x: np.exp(-x ** 2), -1.0, 1.0)",
          expectedReturn: 1.493648,
          floatTol: 1e-4
        },
        {
          label: "Trapezoid rule handles uniform and non-uniform times",
          testCode: "_result = (distance_traveled([0, 2, 4], [0, 10, 20]), distance_traveled([0, 1, 5], [10, 10, 10]))",
          expectedReturnPy: "(40.0, 50.0)",
          floatTol: 1e-5
        }
      ],
      astConstraints: [
        { kind: "require_call", name: "quad", message: "Use scipy.integrate.quad()." },
        { kind: "require_call", name: "trapezoid", message: "Use scipy.integrate.trapezoid()." }
      ],
      hints: [
        "Unpack <code>val, _ = quad(force_fn, x_start, x_end)</code> and return <code>float(val)</code>.",
        "In <code>trapezoid(speeds, times)</code>, remember <code>y</code> (speeds) goes first and <code>x</code> (times) goes second."
      ],
      solution: {
        code: "from scipy.integrate import quad, trapezoid\n\n\ndef work_done(force_fn, x_start, x_end):\n    val, _ = quad(force_fn, x_start, x_end)\n    return float(val)\n\n\ndef distance_traveled(times, speeds):\n    return float(trapezoid(speeds, times))",
        explain: [
          "<code>quad</code> handles continuous functions to machine precision, while <code>trapezoid</code> handles discrete experimental arrays."
        ]
      }
    },
    variant: {
      title: "Impulse from a Force Pulse",
      prompt: "A rocket thruster fires a smooth force pulse <code>F(t) = F_peak * exp(-((t - t0) / width) ** 2)</code>. Write <code>rocket_impulse(f_peak, t0, width, t_end)</code> integrating <code>F(t)</code> from <code>0</code> to <code>t_end</code> using <code>quad</code>.",
      specs: [
        "Define <code>rocket_impulse(f_peak, t0, width, t_end)</code> using <code>scipy.integrate.quad</code>.",
        "Return the impulse (in N·s) as a Python <code>float</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "rocket_impulse(100.0, 5.0, 1.0, 10.0)", output: "~177.25 N·s" }
      ],
      tests: [
        {
          label: "Gaussian thrust pulse matches sqrt(pi) * F_peak * width",
          call: "rocket_impulse",
          args: [100.0, 5.0, 1.0, 10.0],
          expectedReturn: 177.245,
          floatTol: 0.1
        }
      ],
      astConstraints: [
        { kind: "require_call", name: "quad", message: "Use quad() to integrate the force pulse." }
      ],
      hints: [
        "Define <code>def force(t): return f_peak * np.exp(-((t - t0) / width) ** 2)</code> inside <code>rocket_impulse</code> and integrate from <code>0</code> to <code>t_end</code>."
      ],
      solution: {
        code: "import numpy as np\nfrom scipy.integrate import quad\n\n\ndef rocket_impulse(f_peak, t0, width, t_end):\n    def force(t):\n        return f_peak * np.exp(-((t - t0) / width) ** 2)\n    val, _ = quad(force, 0.0, t_end)\n    return float(val)",
        explain: [
          "Impulse is the time integral of force; <code>quad</code> integrates Gaussian pulses directly without analytic error functions."
        ]
      }
    }
  },

  {
    id: "s3-1.5",
    chapterId: "track-science",
    number: "1.5",
    title: "Curve Fitting & Uncertainties",
    pin: "<code>popt, pcov = curve_fit(model, x, y, p0=[...])</code> · <code>perr = np.sqrt(np.diag(pcov))</code>",
    body: [
      {
        type: "p",
        html: "<strong>What nonlinear least squares optimizes:</strong> Given data <code>(x_i, y_i)</code> and a physics model <code>f(x; p)</code> with unknown parameters <code>p</code>, <code>scipy.optimize.curve_fit</code> sums the squared misses <code>S(p) = Σ(y_i - f(x_i; p))²</code> (squaring prevents positive and negative misses from canceling) and steps iteratively downhill from your starting guess <code>p0</code> to the minimum."
      },
      {
        type: "p",
        html: "Your model function must accept the independent variable <code>x</code> as its <em>first</em> argument, followed by every parameter you want SciPy to fit. Always supply a sensible <code>p0</code> (otherwise SciPy starts every parameter at <code>1.0</code>, which can overflow exponentials or converge to the wrong valley):"
      },
      {
        type: "code",
        code: "import numpy as np\nfrom scipy.optimize import curve_fit\n\ndef decay(t, A, k):\n    return A * np.exp(-k * t)\n\nt = np.array([0.0, 1.0, 2.0, 3.0, 4.0, 5.0])\ny = np.array([10.1, 6.0, 3.7, 2.2, 1.35, 0.82])\npopt, pcov = curve_fit(decay, t, y, p0=[10.0, 0.5])\nprint(\"Best-fit [A, k]:\", np.round(popt, 3))"
      },
      { type: "break" },
      {
        type: "p",
        html: "<strong>Understanding <code>pcov</code> (the covariance matrix) from first principles:</strong> Near the best fit, <code>S(p)</code> forms a bowl. If the bowl is steep and narrow, nudging a parameter slightly ruins the fit—so you know that parameter tightly (small variance). If the bowl is wide and flat, many parameter values fit almost equally well (large variance)."
      },
      {
        type: "p",
        html: "<code>pcov</code> is a <code>k × k</code> matrix measuring that curvature and data scatter: <code>np.diag(pcov)</code> extracts its diagonal entries (each parameter's variance <code>σ²</code>), so <strong><code>perr = np.sqrt(np.diag(pcov))</code></strong> gives the standard <strong>1-sigma uncertainty</strong> (~68% confidence interval in the parameter's own units). Off-diagonal entries measure how two parameters trade off:"
      },
      {
        type: "code",
        code: "import numpy as np\nimport matplotlib.pyplot as plt\nfrom scipy.optimize import curve_fit\n\ndef cooling(t, dT, k):\n    return 22.0 + dT * np.exp(-k * t)\n\nt = np.array([0.0, 2.0, 4.0, 6.0, 8.0, 10.0])\nT = np.array([82.4, 65.1, 52.8, 44.0, 37.9, 33.4])\npopt, pcov = curve_fit(cooling, t, T, p0=[60.0, 0.15])\nperr = np.sqrt(np.diag(pcov))\nprint(f\"dT = {popt[0]:.2f} +/- {perr[0]:.2f} C | k = {popt[1]:.4f} +/- {perr[1]:.4f} /min\")\n\nt_s = np.linspace(0, 10, 100)\nfig, ax = plt.subplots(figsize=(5.5, 3.0))\nax.errorbar(t, T, yerr=1.0, fmt=\"o\", capsize=3, label=\"Measured\")\nax.plot(t_s, cooling(t_s, *popt), label=\"Best fit\")\nax.set_xlabel(\"Time (min)\")\nax.set_ylabel(\"Temp (C)\")\nax.grid(True, alpha=0.3)\nax.legend()"
      },
      { type: "break" },
      {
        type: "p",
        html: "Notice <code>cooling(t_s, *popt)</code> above: the <code>*</code> unpacking operator from Stage 2 feeds every fitted parameter directly into <code>cooling(t_s, dT, k)</code>. Check the shape of <code>popt</code> and <code>pcov</code>:"
      },
      {
        type: "predict",
        question: "If model is def f(x, a, b, c): ..., what is len(popt)?",
        code: "popt, pcov = curve_fit(f, x_data, y_data, p0=[1, 2, 3])",
        options: ["3", "4", "2", "len(x_data)"],
        correctIndex: 0,
        verify: false,
        explanation: "<code>x</code> is the independent variable; the 3 remaining parameters (<code>a, b, c</code>) are fitted, so <code>popt</code> has length 3 and <code>pcov</code> is a <code>3 × 3</code> matrix."
      }
    ],
    task: {
      title: "Fit Newton's Law of Cooling",
      prompt: "Write <code>fit_cooling(t_data, T_data, T_env)</code> that fits <code>T(t) = T_env + dT * exp(-k * t)</code> using <code>curve_fit</code> and returns <code>(dT, k, dT_err, k_err)</code> as Python <code>float</code>s.",
      specs: [
        "Define <code>fit_cooling(t_data, T_data, T_env)</code>.",
        "Fit <code>model(t, dT, k) = T_env + dT * np.exp(-k * t)</code> with <code>curve_fit</code> and initial guess <code>p0=[T_data[0] - T_env, 0.1]</code>.",
        "Compute 1-sigma uncertainties with <code>perr = np.sqrt(np.diag(pcov))</code>.",
        "Return <code>(float(popt[0]), float(popt[1]), float(perr[0]), float(perr[1]))</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "Exact data with dT=60, k=0.25", output: "(60.0, 0.25, ~0.0, ~0.0)" }
      ],
      tests: [
        {
          label: "Recovers exact cooling parameters with tiny uncertainty",
          testCode: "import numpy as np\nt = np.linspace(0, 10, 11)\nT = 22.0 + 60.0 * np.exp(-0.25 * t)\ndT, k, edT, ek = fit_cooling(t, T, 22.0)\n_result = (round(dT, 2), round(k, 3), edT < 1e-6, ek < 1e-6)",
          expectedReturnPy: "(60.0, 0.25, True, True)"
        },
        {
          label: "Fits noisy lab data and reports positive uncertainties",
          testCode: "import numpy as np\nt = np.array([0.0, 2.0, 4.0, 6.0, 8.0, 10.0])\nT = np.array([82.4, 65.1, 52.8, 44.0, 37.9, 33.4])\ndT, k, edT, ek = fit_cooling(t, T, 22.0)\n_result = bool(59.0 < dT < 61.5 and 0.15 < k < 0.18 and edT > 0 and ek > 0)",
          expectedReturn: true
        }
      ],
      astConstraints: [
        { kind: "require_call", name: "curve_fit", message: "Use scipy.optimize.curve_fit()." }
      ],
      hints: [
        "Define <code>def model(t, dT, k): return T_env + dT * np.exp(-k * t)</code> inside <code>fit_cooling</code>.",
        "Use <code>perr = np.sqrt(np.diag(pcov))</code> for the parameter uncertainties."
      ],
      solution: {
        code: "import numpy as np\nfrom scipy.optimize import curve_fit\n\n\ndef fit_cooling(t_data, T_data, T_env):\n    def model(t, dT, k):\n        return T_env + dT * np.exp(-k * t)\n    t_arr = np.asarray(t_data, dtype=float)\n    T_arr = np.asarray(T_data, dtype=float)\n    popt, pcov = curve_fit(model, t_arr, T_arr, p0=[float(T_arr[0] - T_env), 0.1])\n    perr = np.sqrt(np.diag(pcov))\n    return (float(popt[0]), float(popt[1]), float(perr[0]), float(perr[1]))",
        explain: [
          "Returning both the best-fit parameters and their 1-sigma uncertainties matches standard experimental physics reporting."
        ]
      }
    },
    variant: {
      title: "Power-Law Fit (Kepler's Third Law)",
      prompt: "Write <code>fit_power_law(x_data, y_data)</code> fitting <code>y = c * x ** p</code> and returning <code>(float(c), float(p))</code>.",
      specs: [
        "Define <code>fit_power_law(x_data, y_data)</code> using <code>curve_fit</code> with <code>p0=[1.0, 1.0]</code>.",
        "Return <code>(float(c), float(p))</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "Planetary periods vs semi-major axes", output: "(~1.0, ~1.5)" }
      ],
      tests: [
        {
          label: "Recovers Kepler's exponent p = 1.5",
          call: "fit_power_law",
          args: [[0.387, 0.723, 1.0, 1.524, 5.203], [0.241, 0.615, 1.0, 1.881, 11.862]],
          expectedReturnPy: "(1.0, 1.5)",
          floatTol: 0.01
        }
      ],
      astConstraints: [
        { kind: "require_call", name: "curve_fit", message: "Use curve_fit()." }
      ],
      hints: [
        "Define <code>def model(x, c, p): return c * np.power(x, p)</code>."
      ],
      solution: {
        code: "import numpy as np\nfrom scipy.optimize import curve_fit\n\n\ndef fit_power_law(x_data, y_data):\n    def model(x, c, p):\n        return c * np.power(x, p)\n    popt, _ = curve_fit(model, np.asarray(x_data, dtype=float), np.asarray(y_data, dtype=float), p0=[1.0, 1.0])\n    return (float(popt[0]), float(popt[1]))",
        explain: [
          "Fitting planetary orbits directly from data recovers Kepler's power law T ∝ a<sup>1.5</sup>."
        ]
      }
    }
  },

  {
    id: "s3-1.6",
    chapterId: "track-science",
    number: "1.6",
    title: "ODEs: Projectile with Air Drag",
    pin: "<code>state = [x, y, vx, vy]</code> · <code>solve_ivp(deriv, (t0, tf), y0, events=hit, max_step=0.05)</code>",
    body: [
      {
        type: "p",
        html: "<strong>How numerical ODE solvers work:</strong> An <strong>ordinary differential equation (ODE)</strong> gives a quantity's rate of change <code>dy/dt = f(t, y)</code> rather than <code>y(t)</code> directly. Euler's step advances <code>y(t + Δt) ≈ y(t) + Δt · f(t, y)</code>, solving problems with no exact algebraic formula—like air drag, where magnitude <code>k|v|²</code> along opposite unit vector <code>-v_vec/|v|</code> cancels one <code>|v|</code> to give <strong><code>a_drag = -k · |v| · v_vec</code></strong>."
      },
      {
        type: "p",
        html: "<code>scipy.integrate.solve_ivp(deriv, (t0, tf), y0)</code> uses adaptive Runge-Kutta (RK45) steps that sample the slope multiple times per step for far higher accuracy. Always pass <code>y0</code> as a list; <code>sol.y</code> comes back as a 2D array with one row per state variable:"
      },
      {
        type: "code",
        code: "import numpy as np\nfrom scipy.integrate import solve_ivp\n\n# Solve dy/dt = -0.5 * y starting from y(0) = 10\nsol = solve_ivp(lambda t, y: [-0.5 * y[0]], (0, 4), [10.0], max_step=0.1)\nprint(\"sol.y shape:\", sol.y.shape)\nprint(f\"y(4) numerical = {sol.y[0, -1]:.4f} | exact = {10 * np.exp(-2):.4f}\")"
      },
      { type: "break" },
      {
        type: "p",
        html: "<strong>The State-Vector Method (reducing 2nd-order Newton's law to 1st-order):</strong> Every ODE solver only knows how to advance <em>first</em> derivatives <code>dy/dt</code>, whereas Newton's 2nd law gives <em>second</em> derivatives (<code>d²x/dt² = ax</code>). The universal solution in physics is to pack every position <em>and</em> velocity needed to specify the system right now into one <strong>state vector</strong>: <code>s = [x, y, vx, vy]</code>."
      },
      {
        type: "p",
        html: "Take its time derivative element by element: <code>dx/dt = vx</code>, <code>dy/dt = vy</code>, <code>dvx/dt = ax</code>, <code>dvy/dt = ay</code>—four coupled 1st-order equations! In <code>sol.y</code> (shape <code>(4, N)</code>), row 0 is all <code>x</code> values and <code>sol.y[0, -1]</code> is the final <code>x</code>:"
      },
      {
        type: "code",
        code: "import numpy as np\nfrom scipy.integrate import solve_ivp\n\ndef vac_deriv(t, s):\n    x, y, vx, vy = s\n    return [vx, vy, 0.0, -9.81]\n\nsol = solve_ivp(vac_deriv, (0, 2.0), [0.0, 0.0, 20.0, 20.0], max_step=0.05)\nprint(f\"At t=2s: x={sol.y[0, -1]:.2f} m, y={sol.y[1, -1]:.2f} m\")"
      },
      { type: "break" },
      {
        type: "p",
        html: "<strong>Stopping accurately at ground impact with <code>events</code>:</strong> With drag, flight time is unknown ahead of time. Pass an event function <code>hit(t, s)</code> returning <code>s[1]</code> (height <code>y</code>). When <code>hit</code> crosses 0, <code>solve_ivp</code> pinpoints the exact landing state in <code>sol.y_events[0][0]</code> (event #0, crossing #0; append <code>[0]</code> for its <code>x</code>). Set <code>hit.terminal = True</code> to stop there, and <code>hit.direction = -1</code> to ignore launching upward:"
      },
      {
        type: "code",
        code: "import numpy as np\nimport matplotlib.pyplot as plt\nfrom scipy.integrate import solve_ivp\n\ndef sim(v0, angle_deg, drag_k):\n    rad = np.deg2rad(angle_deg)\n    y0 = [0.0, 0.0, v0 * np.cos(rad), v0 * np.sin(rad)]\n    def deriv(t, s):\n        x, y, vx, vy = s\n        spd = np.hypot(vx, vy)   # sqrt(vx**2 + vy**2)\n        return [vx, vy, -drag_k * spd * vx, -9.81 - drag_k * spd * vy]\n    def hit(t, s): return s[1]\n    hit.terminal = True\n    hit.direction = -1\n    return solve_ivp(deriv, (0, 20), y0, events=hit, max_step=0.05)\n\nvac = sim(35, 45, 0.0)\nair = sim(35, 45, 0.015)\nprint(f\"Vacuum: {vac.y_events[0][0][0]:.1f} m | Drag: {air.y_events[0][0][0]:.1f} m\")\nfig, ax = plt.subplots(figsize=(5.5, 2.8))\nax.plot(vac.y[0], vac.y[1], \"--\", label=\"Vacuum\")\nax.plot(air.y[0], air.y[1], label=\"Quadratic drag\")\nax.set_xlabel(\"x (m)\")\nax.set_ylabel(\"y (m)\")\nax.legend()\nax.grid(True, alpha=0.3)"
      },
      { type: "break" },
      {
        type: "p",
        html: "Confirm why <code>hit_ground.direction = -1</code> is essential when launching from ground level:"
      },
      {
        type: "predict",
        question: "Why do we set hit_ground.direction = -1 when launching from y = 0?",
        code: "def hit_ground(t, s):\n    return s[1]\nhit_ground.terminal = True\nhit_ground.direction = -1",
        options: [
          "So it triggers only when y crosses 0 going downward (landing), not upward at launch",
          "Because gravity points downward at -9.81",
          "So time runs backward",
          "To reverse the x-axis"
        ],
        correctIndex: 0,
        verify: false,
        explanation: "At launch <code>y</code> rises through 0 (positive crossing); on landing <code>y</code> falls through 0 (negative crossing <code>-1</code>)."
      }
    ],
    task: {
      title: "Projectile Range with Quadratic Drag",
      prompt: "Write <code>projectile_range(v0, angle_deg, drag_k)</code> using <code>scipy.integrate.solve_ivp</code> to simulate a projectile launched from <code>(0, 0)</code> with quadratic drag <code>a_drag = -drag_k * |v| * v</code> and <code>g = 9.81</code>, stopping on landing.",
      specs: [
        "Define <code>projectile_range(v0, angle_deg, drag_k)</code> returning the horizontal landing distance <code>x</code> (in meters) as a Python <code>float</code>.",
        "Use state <code>[x, y, vx, vy]</code> and a terminal downward event (<code>terminal = True</code>, <code>direction = -1</code>).",
        "Use a wide enough time span like <code>(0, 100)</code> and <code>max_step=0.05</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "projectile_range(30.0, 45.0, 0.0)", output: "~91.74 m (matches v0^2 * sin(2θ) / g)" }
      ],
      tests: [
        {
          label: "Zero drag matches analytic vacuum formula v0^2 / g",
          call: "projectile_range",
          args: [30.0, 45.0, 0.0],
          expectedReturn: 91.743,
          floatTol: 0.1
        },
        {
          label: "Quadratic drag shortens range cleanly",
          call: "projectile_range",
          args: [30.0, 45.0, 0.02],
          expectedReturn: 41.55,
          floatTol: 0.3
        },
        {
          label: "Higher drag reduces range further",
          testCode: "r1 = projectile_range(40.0, 40.0, 0.01)\nr2 = projectile_range(40.0, 40.0, 0.03)\n_result = bool(r1 > r2 > 0)",
          expectedReturn: true
        }
      ],
      astConstraints: [
        { kind: "require_call", name: "solve_ivp", message: "Use scipy.integrate.solve_ivp()." }
      ],
      hints: [
        "Set <code>hit_ground.direction = -1</code> so the event only fires on landing.",
        "Read the exact root-found landing distance from <code>sol.y_events[0][0][0]</code>."
      ],
      solution: {
        code: "import numpy as np\nfrom scipy.integrate import solve_ivp\n\n\ndef projectile_range(v0, angle_deg, drag_k):\n    g = 9.81\n    rad = np.deg2rad(angle_deg)\n    y0 = [0.0, 0.0, v0 * np.cos(rad), v0 * np.sin(rad)]\n\n    def deriv(t, s):\n        x, y, vx, vy = s\n        speed = np.hypot(vx, vy)\n        return [vx, vy, -drag_k * speed * vx, -g - drag_k * speed * vy]\n\n    def hit_ground(t, s):\n        return s[1]\n    hit_ground.terminal = True\n    hit_ground.direction = -1\n\n    sol = solve_ivp(deriv, (0.0, 100.0), y0, events=hit_ground, max_step=0.05)\n    return float(sol.y_events[0][0][0])",
        explain: [
          "<code>sol.y_events[0][0][0]</code> gives the exact interpolated landing x-coordinate where height crosses zero downward."
        ]
      }
    },
    variant: {
      title: "Optimal Launch Angle Under Drag",
      prompt: "In vacuum, 45° maximizes projectile range; with air drag, the optimal angle drops below 45°. Write <code>best_angle(v0, drag_k)</code> that tests integer angles from <code>20</code> to <code>50</code> degrees (inclusive) and returns the angle giving maximum range.",
      specs: [
        "Define <code>best_angle(v0, drag_k)</code> returning an <code>int</code> angle in <code>20..50</code>.",
        "Reuse your ODE projectile range simulation for each angle."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "best_angle(35.0, 0.02)", output: "~36-38 deg (significantly below 45°)" }
      ],
      tests: [
        {
          label: "Vacuum optimal angle is 45 degrees",
          call: "best_angle",
          args: [30.0, 0.0],
          expectedReturn: 45
        },
        {
          label: "Strong drag shifts optimal angle clearly below 45 degrees",
          testCode: "ang = best_angle(35.0, 0.02)\n_result = bool(32 <= ang <= 40)",
          expectedReturn: true
        }
      ],
      astConstraints: [],
      hints: [
        "Compute the range for each <code>deg in range(20, 51)</code> and pick <code>max(range(20, 51), key=...)</code>."
      ],
      solution: {
        code: "import numpy as np\nfrom scipy.integrate import solve_ivp\n\n\ndef projectile_range(v0, angle_deg, drag_k):\n    rad = np.deg2rad(angle_deg)\n    y0 = [0.0, 0.0, v0 * np.cos(rad), v0 * np.sin(rad)]\n    def deriv(t, s):\n        x, y, vx, vy = s\n        spd = np.hypot(vx, vy)\n        return [vx, vy, -drag_k * spd * vx, -9.81 - drag_k * spd * vy]\n    def hit(t, s): return s[1]\n    hit.terminal = True\n    hit.direction = -1\n    sol = solve_ivp(deriv, (0.0, 100.0), y0, events=hit, max_step=0.1)\n    return float(sol.y_events[0][0][0])\n\n\ndef best_angle(v0, drag_k):\n    return max(range(20, 51), key=lambda deg: projectile_range(v0, deg, drag_k))",
        explain: [
          "Launching slightly lower reduces flight time so air drag has less time to bleed horizontal speed."
        ]
      }
    }
  },

  {
    id: "s3-1.7",
    chapterId: "track-science",
    number: "1.7",
    title: "Gravitational Orbits (2-Body ODE)",
    pin: "<code>mu = 4 * np.pi ** 2</code> · <code>ax = -mu * x / r**3</code> · <code>rtol=1e-9, atol=1e-9</code>",
    body: [
      {
        type: "p",
        html: "<strong>Step 1 — Choose natural astronomical units:</strong> In metric SI units (m, kg, s), <code>G ≈ 6.67×10⁻¹¹</code> and <code>M_sun ≈ 1.99×10³⁰</code> span 41 orders of magnitude. Measure distance in <strong>AU</strong> (Astronomical Units, Earth–Sun distance) and time in <strong>years</strong> instead: Earth orbits at <code>r = 1 AU</code> with speed <code>v = 2π AU/yr</code>, so centripetal acceleration <code>v²/r = GM/r²</code> gives <strong><code>μ = GM = 4π²</code></strong> directly:"
      },
      {
        type: "code",
        code: "import numpy as np\n\nmu = 4 * np.pi ** 2\nv_circ = np.sqrt(mu / 1.0)\nv_esc = np.sqrt(2 * mu / 1.0)\nprint(f\"mu = {mu:.4f} AU^3/yr^2 | v_circ(1 AU) = {v_circ:.3f} | v_esc = {v_esc:.3f} AU/yr\")"
      },
      { type: "break" },
      {
        type: "p",
        html: "<strong>Step 2 — Vector gravity without trigonometry:</strong> Gravity pulls toward the Sun at <code>(0, 0)</code> with magnitude <code>μ / r²</code> along the inward unit vector <code>-r_vec / r</code>. Multiplying gives <code>a_vec = -μ · r_vec / r³</code>, so <code>ax = -mu * x / r³</code> and <code>ay = -mu * y / r³</code>—clean Cartesian math with zero <code>sin</code>/<code>cos</code> calls:"
      },
      {
        type: "code",
        code: "import numpy as np\n\nmu = 4 * np.pi ** 2\nx, y = 0.6, 0.8              # distance r = 1.0 AU\nr3 = (x ** 2 + y ** 2) ** 1.5\nprint(f\"a = ({-mu * x / r3:.2f}, {-mu * y / r3:.2f}) AU/yr^2\")"
      },
      { type: "break" },
      {
        type: "p",
        html: "<strong>Step 3 — Numerical drift vs. physical invariants:</strong> General solvers make tiny per-step errors that accumulate, so default tolerances (relative <code>rtol=1e-3</code>) make orbits spiral artificially. Divide orbital energy (<code>½mv² - GMm/r</code>) by mass <code>m</code> to get <strong>specific energy</strong> <code>E = 0.5 * v² - μ / r</code> (<code>E &lt; 0</code> bound ellipse; <code>E &gt;= 0</code> escape). Tightening relative/absolute tolerances to <code>rtol=1e-9, atol=1e-9</code> keeps <code>E</code> flat:"
      },
      {
        type: "code",
        code: "import numpy as np\nimport matplotlib.pyplot as plt\nfrom scipy.integrate import solve_ivp\n\nmu = 4 * np.pi ** 2\ny0 = [0.6, 0.0, 0.0, 9.2]   # start at closest point to Sun (perihelion)\n\ndef deriv(t, s):\n    x, y, vx, vy = s\n    r3 = (x ** 2 + y ** 2) ** 1.5\n    return [vx, vy, -mu * x / r3, -mu * y / r3]\n\nsol = solve_ivp(deriv, (0, 2.5), y0, max_step=0.01, rtol=1e-9, atol=1e-9)\nx, y, vx, vy = sol.y\nE = 0.5 * (vx ** 2 + vy ** 2) - mu / np.hypot(x, y)\nprint(f\"Max energy drift: {np.max(np.abs(E - E[0])):.2e}\")\n\nfig, ax = plt.subplots(figsize=(4.0, 4.0))\nax.plot(x, y, label=\"Orbit\")\nax.scatter([0], [0], color=\"orange\", s=90, label=\"Sun\")\nax.set_aspect(\"equal\")\nax.set_xlabel(\"x (AU)\")\nax.set_ylabel(\"y (AU)\")\nax.grid(True, alpha=0.3)\nax.legend()"
      },
      { type: "break" },
      {
        type: "p",
        html: "Notice <code>ax.set_aspect(\"equal\")</code> above—without it, a circular orbit gets stretched into an oval! Check how initial speed sets orbit shape:"
      },
      {
        type: "predict",
        question: "A probe starts at (1 AU, 0) moving perpendicular to the Sun with speed v0 = 2*pi AU/yr. What is its specific energy E = 0.5*v0^2 - mu/r0?",
        code: "import numpy as np\nmu = 4 * np.pi ** 2\nE = 0.5 * (2 * np.pi) ** 2 - mu / 1.0\nprint(round(E / (np.pi ** 2), 1))",
        options: ["-2.0", "0.0", "2.0", "-4.0"],
        correctIndex: 0,
        explanation: "<code>0.5 * 4π² - 4π² = -2π²</code>. Negative total energy means a bound orbit; <code>E &gt;= 0</code> means the object escapes the Sun."
      }
    ],
    task: {
      title: "Simulate an Elliptical Orbit & Check Energy",
      prompt: "Write <code>simulate_orbit(r0, v0, t_end)</code> in AU and years (<code>mu = 4 * np.pi ** 2</code>) starting at <code>(r0, 0)</code> with velocity <code>(0, v0)</code>, and return <code>(r_min, r_max, energy_drift)</code>.",
      specs: [
        "Use <code>mu = 4 * np.pi ** 2</code> and state <code>[x, y, vx, vy]</code> with initial condition <code>[r0, 0.0, 0.0, v0]</code>.",
        "Integrate from <code>0</code> to <code>t_end</code> using <code>solve_ivp(..., max_step=0.01, rtol=1e-9, atol=1e-9)</code>.",
        "Compute radial distance <code>r = np.hypot(x, y)</code> and specific energy <code>E = 0.5 * (vx**2 + vy**2) - mu / r</code>.",
        "Return <code>(float(r.min()), float(r.max()), float(np.max(np.abs(E - E[0]))))</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "Circular Earth orbit: simulate_orbit(1.0, 2*pi, 1.0)", output: "(1.0, 1.0, ~1e-10)" }
      ],
      tests: [
        {
          label: "Circular orbit keeps constant radius and energy",
          testCode: "import numpy as np\nr_min, r_max, drift = simulate_orbit(1.0, 2 * np.pi, 1.0)\n_result = bool(abs(r_min - 1.0) < 1e-3 and abs(r_max - 1.0) < 1e-3 and drift < 1e-5)",
          expectedReturn: true
        },
        {
          label: "Elliptical orbit matches vis-viva aphelion",
          testCode: "import numpy as np\nmu = 4 * np.pi ** 2\nE0 = 0.5 * 7.2 ** 2 - mu / 1.0\nexpected_aphelion = 2 * (-mu / (2 * E0)) - 1.0\nr_min, r_max, drift = simulate_orbit(1.0, 7.2, 2.5)\n_result = bool(abs(r_min - 1.0) < 1e-2 and abs(r_max - expected_aphelion) < 0.03 and drift < 1e-5)",
          expectedReturn: true
        }
      ],
      astConstraints: [
        { kind: "require_call", name: "solve_ivp", message: "Use solve_ivp() to integrate the orbit." }
      ],
      hints: [
        "Set <code>r3 = (x ** 2 + y ** 2) ** 1.5</code> inside <code>deriv(t, s)</code>.",
        "Tight tolerances <code>rtol=1e-9, atol=1e-9</code> keep energy drift well below <code>1e-5</code>."
      ],
      solution: {
        code: "import numpy as np\nfrom scipy.integrate import solve_ivp\n\n\ndef simulate_orbit(r0, v0, t_end):\n    mu = 4.0 * np.pi ** 2\n    y0 = [float(r0), 0.0, 0.0, float(v0)]\n\n    def deriv(t, s):\n        x, y, vx, vy = s\n        r3 = (x ** 2 + y ** 2) ** 1.5\n        return [vx, vy, -mu * x / r3, -mu * y / r3]\n\n    sol = solve_ivp(deriv, (0.0, float(t_end)), y0, max_step=0.01, rtol=1e-9, atol=1e-9)\n    x, y, vx, vy = sol.y\n    r = np.hypot(x, y)\n    E = 0.5 * (vx ** 2 + vy ** 2) - mu / r\n    drift = np.max(np.abs(E - E[0]))\n    return (float(r.min()), float(r.max()), float(drift))",
        explain: [
          "Verifying conserved quantities like energy catches bugs in equations of motion and step sizes immediately."
        ]
      }
    },
    variant: {
      title: "Verify Kepler's Second Law (Angular Momentum)",
      prompt: "Kepler's equal-areas law is conservation of specific angular momentum <code>L = x * vy - y * vx</code>. Write <code>angular_momentum_drift(r0, v0, t_end)</code> returning <code>max(|L - L[0]|)</code> along the orbit.",
      specs: [
        "Integrate the same 2-body orbit with <code>rtol=1e-9, atol=1e-9</code>.",
        "Compute <code>L = x * vy - y * vx</code> at every time step and return <code>float(np.max(np.abs(L - L[0])))</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "angular_momentum_drift(0.6, 9.2, 2.0)", output: "< 1e-6" }
      ],
      tests: [
        {
          label: "Angular momentum stays conserved along elliptical orbit",
          testCode: "drift = angular_momentum_drift(0.6, 9.2, 2.0)\n_result = bool(drift < 1e-5)",
          expectedReturn: true
        }
      ],
      astConstraints: [
        { kind: "require_call", name: "solve_ivp", message: "Use solve_ivp()." }
      ],
      hints: [
        "<code>L = x * vy - y * vx</code> is the z-component of <code>r × v</code>."
      ],
      solution: {
        code: "import numpy as np\nfrom scipy.integrate import solve_ivp\n\n\ndef angular_momentum_drift(r0, v0, t_end):\n    mu = 4.0 * np.pi ** 2\n    def deriv(t, s):\n        x, y, vx, vy = s\n        r3 = (x ** 2 + y ** 2) ** 1.5\n        return [vx, vy, -mu * x / r3, -mu * y / r3]\n    sol = solve_ivp(deriv, (0.0, float(t_end)), [float(r0), 0.0, 0.0, float(v0)], max_step=0.01, rtol=1e-9, atol=1e-9)\n    x, y, vx, vy = sol.y\n    L = x * vy - y * vx\n    return float(np.max(np.abs(L - L[0])))",
        explain: [
          "Because gravity is a central force, torque is zero and <code>x * vy - y * vx</code> remains constant everywhere along the ellipse."
        ]
      }
    }
  },

  {
    id: "s3-1.8",
    chapterId: "track-science",
    number: "1.8",
    title: "Units & Constants with Astropy",
    pin: "<code>import astropy.units as u</code> · <code>import astropy.constants as const</code> · <code>q.to(u.km)</code>",
    body: [
      {
        type: "p",
        html: "<strong>Why attach units directly to numbers?</strong> Unit mix-ups (meters vs. kilometers, AU vs. parsecs) cause real-world mission failures, including the 1999 Mars Climate Orbiter loss. <code>astropy.units</code> pairs every number with its physical unit into a <strong>Quantity</strong>, converts cleanly with <code>.to(...)</code>, and lets you read the plain number via <code>.value</code>:"
      },
      {
        type: "code",
        code: "import astropy.units as u\nimport astropy.constants as const\n\nd = 1.0 * u.AU\nlight_time = (d / const.c).to(u.min)\nprint(\"1 AU in km:\", d.to(u.km))\nprint(\"Light travel time Sun -> Earth:\", round(light_time.value, 2), light_time.unit)"
      },
      { type: "break" },
      {
        type: "p",
        html: "<strong>Built-in astrophysical constants &amp; unit cancellation:</strong> <code>astropy.constants</code> provides exact constants (<code>const.G</code>, <code>const.c</code>, <code>const.M_sun</code>, <code>const.R_sun</code>, <code>const.M_earth</code>, <code>const.R_earth</code>, <code>const.sigma_sb</code>) already carrying units. Use <code>.si</code> or <code>.decompose()</code> to simplify messy compound units automatically:"
      },
      {
        type: "code",
        code: "import astropy.units as u\nimport astropy.constants as const\n\n# Schwarzschild radius r_s = 2GM/c^2 (where escape speed reaches light speed c)\nr_s = (2 * const.G * const.M_sun / const.c ** 2).to(u.km)\ng_earth = (const.G * const.M_earth / const.R_earth ** 2).si\nprint(f\"Solar Schwarzschild radius: {r_s.value:.2f} {r_s.unit}\")\nprint(f\"Earth surface gravity: {g_earth.value:.2f} {g_earth.unit}\")"
      },
      { type: "break" },
      {
        type: "p",
        html: "<strong>Automatic dimensional safety:</strong> If you ever accidentally add a distance to a time, Astropy catches the physical impossibility immediately with <code>UnitConversionError</code>—before it can corrupt a result:"
      },
      {
        type: "predict",
        question: "What does this print?",
        code: "import astropy.units as u\ntotal = (1.5 * u.km + 500 * u.m).to(u.km)\nprint(total.value)",
        options: ["2.0", "501.5", "2000.0", "Error"],
        correctIndex: 0,
        explanation: "Astropy converts <code>500 m</code> to <code>0.5 km</code> automatically before adding, giving <code>2.0 km</code>."
      }
    ],
    task: {
      title: "Stellar Luminosity & Schwarzschild Radius",
      prompt: "The <strong>Schwarzschild radius</strong> (<code>r_s = 2GM / c²</code>) is the event-horizon radius where escape velocity reaches the speed of light <code>c</code>. The <strong>Stefan-Boltzmann law</strong> (<code>L = 4π R² σ T⁴</code>) multiplies a star's spherical surface area by the power radiated per unit area at temperature <code>T</code>. Compute both using <code>astropy.units</code> and <code>astropy.constants</code>.",
      specs: [
        "Define <code>schwarzschild_km(mass_solar)</code> taking mass in solar masses (<code>mass_solar * const.M_sun</code>) and returning <code>2 * G * M / c**2</code> converted to <code>u.km</code> as a Python <code>float</code>.",
        "Define <code>stellar_luminosity_lsun(radius_rsun, temp_k)</code> using the Stefan-Boltzmann law <code>L = 4 * pi * R**2 * sigma_sb * T**4</code> (with <code>R = radius_rsun * const.R_sun</code> and <code>T = temp_k * u.K</code>) converted to <code>u.L_sun</code> as a Python <code>float</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "schwarzschild_km(1.0)  |  stellar_luminosity_lsun(1.0, 5772)", output: "~2.95 km  |  ~1.0 L_sun" }
      ],
      tests: [
        {
          label: "10 solar-mass black hole Schwarzschild radius",
          call: "schwarzschild_km",
          args: [10.0],
          expectedReturn: 29.5325,
          floatTol: 0.05
        },
        {
          label: "Sun luminosity check (1 R_sun, 5772 K)",
          call: "stellar_luminosity_lsun",
          args: [1.0, 5772.0],
          expectedReturn: 1.0,
          floatTol: 0.02
        },
        {
          label: "Hot giant star (2 R_sun, 10000 K)",
          call: "stellar_luminosity_lsun",
          args: [2.0, 10000.0],
          expectedReturn: 36.04,
          floatTol: 0.5
        }
      ],
      astConstraints: [],
      hints: [
        "Use <code>const.G</code>, <code>const.c</code>, <code>const.M_sun</code>, <code>const.R_sun</code>, and <code>const.sigma_sb</code>.",
        "Finish each calculation with <code>.to(u.km).value</code> and <code>.to(u.L_sun).value</code>, wrapped in <code>float(...)</code>."
      ],
      solution: {
        code: "import numpy as np\nimport astropy.units as u\nimport astropy.constants as const\n\n\ndef schwarzschild_km(mass_solar):\n    M = mass_solar * const.M_sun\n    r_s = 2 * const.G * M / (const.c ** 2)\n    return float(r_s.to(u.km).value)\n\n\ndef stellar_luminosity_lsun(radius_rsun, temp_k):\n    R = radius_rsun * const.R_sun\n    T = temp_k * u.K\n    L = 4 * np.pi * (R ** 2) * const.sigma_sb * (T ** 4)\n    return float(L.to(u.L_sun).value)",
        explain: [
          "Astropy cancels SI units internally and converts directly into <code>u.L_sun</code> without manual power-of-10 bookkeeping."
        ]
      }
    },
    variant: {
      title: "Circular Orbital Speed Around the Sun",
      prompt: "Write <code>orbital_speed_kms(distance_au)</code> using <code>const.G</code>, <code>const.M_sun</code>, and <code>u.AU</code> to compute circular orbital speed <code>sqrt(G * M_sun / r)</code> in <code>u.km / u.s</code> as a Python <code>float</code>.",
      specs: [
        "Define <code>orbital_speed_kms(distance_au)</code> using Astropy units and constants.",
        "Convert the result with <code>.to(u.km / u.s).value</code> and return as <code>float</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "orbital_speed_kms(1.0)", output: "~29.78 km/s (Earth's orbital speed)" }
      ],
      tests: [
        {
          label: "Earth at 1 AU moves at ~29.78 km/s",
          call: "orbital_speed_kms",
          args: [1.0],
          expectedReturn: 29.785,
          floatTol: 0.05
        },
        {
          label: "Jupiter at 5.2 AU moves at ~13.06 km/s",
          call: "orbital_speed_kms",
          args: [5.2],
          expectedReturn: 13.06,
          floatTol: 0.05
        }
      ],
      astConstraints: [],
      hints: [
        "<code>np.sqrt(const.G * const.M_sun / (distance_au * u.AU)).to(u.km / u.s).value</code>."
      ],
      solution: {
        code: "import numpy as np\nimport astropy.units as u\nimport astropy.constants as const\n\n\ndef orbital_speed_kms(distance_au):\n    r = distance_au * u.AU\n    v = np.sqrt(const.G * const.M_sun / r)\n    return float(v.to(u.km / u.s).value)",
        explain: [
          "<code>np.sqrt</code> preserves Astropy units, turning <code>m²/s²</code> cleanly into <code>m/s</code> before converting to <code>km/s</code>."
        ]
      }
    }
  },

  {
    id: "s3-1.9",
    chapterId: "track-science",
    number: "1.9",
    title: "Capstone: H-R Diagram & Exoplanet Transit",
    isMiniProgram: true,
    pin: "<code>d_pc = 1000 / parallax_mas</code> · <code>M = m - 5*np.log10(d_pc/10)</code> · <code>ax.invert_yaxis()</code>",
    body: [
      {
        type: "p",
        html: "<strong>Step 1 — From parallax to true luminosity:</strong> As Earth orbits the Sun, nearby stars appear to shift slightly against distant background stars. One <strong>parsec</strong> (pc) is defined as the distance at which that parallax angle equals 1 arcsecond. Because the Gaia spacecraft reports parallax in milliarcseconds (<code>mas</code>), distance is simply <code>d_pc = 1000 / parallax_mas</code>."
      },
      {
        type: "p",
        html: "Brightness falls off as <code>1 / d²</code> (inverse-square law), and astronomical magnitude is a logarithmic scale where 5 magnitudes equals a 100× brightness ratio. Converting apparent magnitude <code>g_mag</code> to <strong>absolute magnitude</strong> at a standard 10 pc (<code>M_G = g_mag - 5 * log10(d_pc / 10)</code>) removes distance so stars can be compared fairly:"
      },
      {
        type: "code",
        code: "import numpy as np\n\n# Sirius: parallax = 379.21 mas, apparent G = -1.09\nd_pc = 1000.0 / 379.21\nM_G = -1.09 - 5.0 * np.log10(d_pc / 10.0)\nprint(f\"Distance: {d_pc:.2f} pc | Absolute M_G: {M_G:.2f}\")"
      },
      { type: "break" },
      {
        type: "p",
        html: "<strong>Step 2 — Pipeline from CSV to NumPy arrays:</strong> Combining Stage 2 file parsing with Stage 3 vectorization is the standard data-analysis workflow: stream rows from a CSV with <code>csv.DictReader</code>, discard invalid negative parallaxes (measurement noise on very distant stars), and pack clean columns into NumPy arrays for vectorized math:"
      },
      {
        type: "code",
        code: "import csv\n\nwith open(\"mini_gaia.csv\", encoding=\"utf-8\") as f:\n    for row in csv.DictReader(f):\n        print(row[\"name\"], float(row[\"parallax_mas\"]))",
        files: { "mini_gaia.csv": "name,parallax_mas\nSirius A,379.21\nVega,130.23\n" }
      },
      { type: "break" },
      {
        type: "p",
        html: "<strong>Step 3 — Reading the Hertzsprung-Russell diagram:</strong> Gaia's color index <code>bp_rp</code> increases from hot blue stars (near 0) to cool red stars (above 2). Because smaller magnitude means <em>brighter</em>, astronomers call <strong><code>ax.invert_yaxis()</code></strong> so luminous Red Giants sit at top-right and dim, hot White Dwarfs sit at bottom-left:"
      },
      {
        type: "predict",
        question: "In an H-R diagram (x = bp_rp, inverted y = M_G), where does a cool, very luminous Red Giant appear?",
        code: "# Red = large bp_rp (> 1.0)\n# Luminous = small or negative M_G (< 2.0)",
        options: [
          "Top right",
          "Bottom left",
          "Top left",
          "Bottom right"
        ],
        correctIndex: 0,
        verify: false,
        explanation: "Large <code>bp_rp</code> places it on the right, and small/negative <code>M_G</code> on an inverted y-axis places it near the top."
      }
    ],
    task: {
      title: "Gaia-Style H-R Diagram",
      prompt: "Read the preloaded catalog <code>gaia_sample.csv</code>, compute distance and absolute magnitude for every valid star, classify Giants vs. White Dwarfs, and plot an inverted-y-axis H-R diagram in the <strong>Plot</strong> tab.",
      specs: [
        "Read <code>gaia_sample.csv</code> (columns: <code>name,parallax_mas,g_mag,bp_rp</code>) and skip any row with <code>parallax_mas &lt;= 0</code>.",
        "Compute <code>d_pc = 1000.0 / parallax_mas</code> and <code>M_G = g_mag - 5.0 * np.log10(d_pc / 10.0)</code> as NumPy arrays.",
        "Define <code>summary_counts(bp_rp, M_G)</code> returning <code>(n_giants, n_white_dwarfs)</code> as Python <code>int</code>s where Giants satisfy <code>(bp_rp &gt; 1.0) &amp; (M_G &lt; 2.0)</code>, and White Dwarfs satisfy <code>(bp_rp &lt; 0.6) &amp; (M_G &gt; 10.0)</code>.",
        "Plot <code>ax.scatter(bp_rp, M_G, c=bp_rp, cmap=\"coolwarm\")</code> (<code>c</code> colors each dot by <code>bp_rp</code> using the blue-to-red <code>coolwarm</code> palette), call <code>ax.invert_yaxis()</code>, label both axes and title, and print <code>Giants: &lt;g&gt;, White dwarfs: &lt;wd&gt;</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: null, output: "Giants: 4, White dwarfs: 2\n(plus an inverted-y H-R diagram in the Plot tab)" }
      ],
      tests: [
        {
          label: "Classifies giants and white dwarfs and draws inverted-y H-R diagram",
          files: {
            "gaia_sample.csv": "name,parallax_mas,g_mag,bp_rp\nSirius A,379.21,-1.09,0.00\nSirius B,379.21,8.52,-0.03\nProcyon B,284.56,10.70,0.45\nVega,130.23,0.03,0.00\nAltair,194.95,0.76,0.29\nSun-like,100.00,4.67,0.82\nAlpha Cen B,747.10,1.10,1.05\nBarnard,546.98,8.19,2.83\nProxima,768.07,8.98,3.80\nArcturus,88.83,-0.31,1.43\nAldebaran,48.94,0.42,1.85\nBetelgeuse,5.95,-0.55,2.20\nPollux,96.54,0.92,1.18\nBadRow,-1.20,12.0,1.0\n"
          },
          testCode: "import matplotlib.pyplot as plt\nfnums = plt.get_fignums()\nax = plt.figure(fnums[-1]).axes[0] if fnums else None\ninverted = bool(ax and ax.yaxis_inverted())\nhas_scatter = bool(ax and len(ax.collections) >= 1)\nhas_labels = bool(ax and ax.get_xlabel().strip() and ax.get_ylabel().strip())\ncounts = summary_counts(bp_rp, M_G)\n_result = (counts, inverted, has_scatter, has_labels)\nif not inverted: _fail_reason = 'Call ax.invert_yaxis() so brighter (smaller M_G) stars appear at the top.'\nelif not has_scatter: _fail_reason = 'Plot the stars with ax.scatter(bp_rp, M_G, ...).'",
          expectedReturnPy: "((4, 2), True, True, True)"
        }
      ],
      astConstraints: [
        { kind: "require_call", name: "invert_yaxis", message: "Invert the y-axis with ax.invert_yaxis()." }
      ],
      hints: [
        "Read the CSV with <code>csv.DictReader</code>, filtering <code>if plx &gt; 0:</code> before converting to NumPy arrays.",
        "In <code>summary_counts</code>, combine NumPy boolean masks with <code>&amp;</code>: <code>(bp_rp &gt; 1.0) &amp; (M_G &lt; 2.0)</code>."
      ],
      solution: {
        code: "import csv\nimport numpy as np\nimport matplotlib.pyplot as plt\n\n\ndef summary_counts(bp_rp, M_G):\n    bp_rp = np.asarray(bp_rp, dtype=float)\n    M_G = np.asarray(M_G, dtype=float)\n    giants = int(np.sum((bp_rp > 1.0) & (M_G < 2.0)))\n    white_dwarfs = int(np.sum((bp_rp < 0.6) & (M_G > 10.0)))\n    return (giants, white_dwarfs)\n\n\nplx_list, g_list, color_list = [], [], []\nwith open(\"gaia_sample.csv\", encoding=\"utf-8\") as f:\n    for row in csv.DictReader(f):\n        plx = float(row[\"parallax_mas\"])\n        if plx <= 0:\n            continue\n        plx_list.append(plx)\n        g_list.append(float(row[\"g_mag\"]))\n        color_list.append(float(row[\"bp_rp\"]))\n\nd_pc = 1000.0 / np.array(plx_list)\nM_G = np.array(g_list) - 5.0 * np.log10(d_pc / 10.0)\nbp_rp = np.array(color_list)\n\ngiants, wds = summary_counts(bp_rp, M_G)\nprint(f\"Giants: {giants}, White dwarfs: {wds}\")\n\nfig, ax = plt.subplots(figsize=(6, 4.2))\nax.scatter(bp_rp, M_G, c=bp_rp, cmap=\"coolwarm\", s=55, edgecolors=\"#222\", linewidths=0.5)\nax.invert_yaxis()\nax.set_xlabel(\"Color index (BP - RP)\")\nax.set_ylabel(\"Absolute magnitude M_G\")\nax.set_title(\"Gaia-Style Hertzsprung-Russell Diagram\")\nax.grid(True, alpha=0.3)",
        explain: [
          "Inverting the y-axis places luminous giants near the top right and faint, hot white dwarfs at the bottom left."
        ]
      },
      sampleFiles: {
        "gaia_sample.csv": "name,parallax_mas,g_mag,bp_rp\nSirius A,379.21,-1.09,0.00\nSirius B,379.21,8.52,-0.03\nProcyon B,284.56,10.70,0.45\nVega,130.23,0.03,0.00\nAltair,194.95,0.76,0.29\nSun-like,100.00,4.67,0.82\nAlpha Cen B,747.10,1.10,1.05\nBarnard,546.98,8.19,2.83\nProxima,768.07,8.98,3.80\nArcturus,88.83,-0.31,1.43\nAldebaran,48.94,0.42,1.85\nBetelgeuse,5.95,-0.55,2.20\nPollux,96.54,0.92,1.18\nBadRow,-1.20,12.0,1.0\n"
      }
    },
    variant: {
      title: "Exoplanet Transit Depth & Radius",
      prompt: "When a planet of radius <code>R_p</code> crosses in front of a star of radius <code>R_star</code>, the fraction of starlight blocked equals the ratio of their circular disk areas: <code>depth = (π R_p²) / (π R_star²) = (R_p / R_star) ** 2</code>. Write <code>measure_planet_radius(time_hr, flux, r_star_rearth=109.1)</code> to deduce the planet radius from brightness measurements (<strong>photometry</strong>)—or plot <code>transit.csv</code> in Run.",
      specs: [
        "Define <code>measure_planet_radius(time_hr, flux, r_star_rearth=109.1)</code>.",
        "Estimate out-of-transit baseline flux as the <strong>median</strong> (middle sorted value, less sensitive to stray spikes than mean) of points with <code>|time_hr| &gt; 2.0</code>, and in-transit flux as the median of points with <code>|time_hr| &lt; 1.0</code>.",
        "Compute <code>depth = 1.0 - (f_in / f_out)</code> and return <code>float(r_star_rearth * np.sqrt(depth))</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "1% flux dip around a 1 R_sun star", output: "~10.91 Earth radii (a hot Jupiter)" }
      ],
      tests: [
        {
          label: "Measures hot-Jupiter radius from transit dip",
          testCode: "import numpy as np\nt = np.array([-3.0, -2.5, -2.2, -0.8, -0.4, 0.0, 0.4, 0.8, 2.2, 2.5, 3.0])\nf = np.array([1.000, 1.001, 0.999, 0.990, 0.990, 0.989, 0.990, 0.991, 1.000, 0.999, 1.001])\n_result = round(measure_planet_radius(t, f, 109.1), 2)",
          expectedReturn: 10.91,
          floatTol: 0.15
        },
        {
          label: "Measures mini-Neptune radius (0.09% dip)",
          testCode: "import numpy as np\nt = np.array([-3.0, -2.5, -0.5, 0.0, 0.5, 2.5, 3.0])\nf = np.array([100.0, 100.0, 99.91, 99.91, 99.91, 100.0, 100.0])\n_result = round(measure_planet_radius(t, f, 109.1), 2)",
          expectedReturn: 3.27,
          floatTol: 0.1
        }
      ],
      astConstraints: [],
      hints: [
        "Use <code>np.median(flux[np.abs(time_hr) &gt; 2.0])</code> for the baseline and <code>np.median(flux[np.abs(time_hr) &lt; 1.0])</code> for the dip."
      ],
      solution: {
        code: "import numpy as np\n\n\ndef measure_planet_radius(time_hr, flux, r_star_rearth=109.1):\n    t = np.asarray(time_hr, dtype=float)\n    f = np.asarray(flux, dtype=float)\n    f_out = np.median(f[np.abs(t) > 2.0])\n    f_in = np.median(f[np.abs(t) < 1.0])\n    depth = 1.0 - (f_in / f_out)\n    return float(r_star_rearth * np.sqrt(depth))",
        explain: [
          "Using medians rather than means makes baseline and transit-floor estimates robust against single-frame photometry noise."
        ]
      },
      sampleFiles: {
        "transit.csv": "time_hr,flux\n-3.0,1.0002\n-2.5,0.9998\n-2.2,1.0001\n-1.5,0.9950\n-0.8,0.9901\n-0.4,0.9899\n0.0,0.9900\n0.4,0.9902\n0.8,0.9898\n1.5,0.9952\n2.2,0.9999\n2.5,1.0003\n3.0,0.9997\n"
      }
    }
  }
];
