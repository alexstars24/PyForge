/* Stage 3 · Track 1: Math, Physics & Astrophysics
 * Part A (s3-1.1 to s3-1.9): Scientific Computing Tools (NumPy, Matplotlib, SciPy, Astropy)
 * Part B (s3-1.10 to s3-1.12): Multi-Step Open Projects (Cooling Fit, Acoustic FFT, Gamow Window)
 */

export const S3_SCIENCE_LESSONS = [
  /* ------------------------------------------------------------------ 1.1 */
  {
    id: "s3-1.1",
    chapterId: "track-science",
    number: "1.1",
    title: "NumPy Arrays, Vectorization & Masks",
    pin: "<code>import numpy as np</code> · <code>np.linspace(a, b, n)</code> · <code>arr[(arr &gt; a) &amp; (arr &lt; b)]</code>",
    body: [
      {
        type: "p",
        html: "Before writing your first NumPy line, it helps to know how these scientific libraries run right inside this web page. PyForge uses <strong>Pyodide</strong>: the real Python interpreter plus libraries like NumPy, SciPy, Matplotlib, Astropy, and pandas compiled from C into <strong>WebAssembly</strong>—a fast binary format built into modern browsers."
      },
      {
        type: "p",
        html: "The first time your code imports a library, your browser downloads and caches its WebAssembly files and then runs every calculation locally on your own computer rather than on a remote server. A browser sandbox still has limits compared to a local virtual environment:"
      },
      {
        type: "table",
        headers: ["Environment", "What it does well", "What it cannot do / when to switch"],
        rows: [
          ["Browser (Pyodide)", "Zero setup; runs NumPy, Matplotlib, SciPy, Astropy, pandas locally in-tab", "Cannot read files on your disk, use Terminal, or run long multi-minute jobs"],
          ["Local venv (VS Code)", "Reads real local datasets, uses Terminal/Git, handles heavy computations", "Switch here once a project needs your own files, local hardware, or long runs"]
        ]
      },
      { type: "break" },
      {
        type: "p",
        html: "A Python <code>list</code> can mix types like <code>[1, \"hi\", True]</code> because each slot holds a memory address pointing to a separate object. Looping over 100,000 numbers forces Python to chase pointers and check types on every pass."
      },
      {
        type: "p",
        html: "A <strong>NumPy</strong> (<em>Numerical Python</em>, usually imported as <code>np</code>) <strong><code>ndarray</code></strong> (<em>N-dimensional array</em>) gives up mixed types for speed. Every element shares one fixed data type (<code>dtype</code>, usually <code>float64</code>—64-bit float, about 16 decimal digits) packed side by side in memory."
      },
      {
        type: "p",
        html: "Math expressions like \\(\\tfrac{1}{2} g t^2\\) then run inside pre-compiled C loops (<strong>vectorization</strong>) rather than slow Python loops:"
      },
      {
        type: "code",
        code: "import numpy as np\n\nt = np.linspace(0, 4, 5)   # 5 evenly spaced values from 0 to 4 (inclusive)\ng = 9.81\ny = 0.5 * g * t ** 2       # vectorized math across all 5 elements\nprint(\"t:\", t, \"shape:\", t.shape, \"dtype:\", t.dtype)\nprint(\"y:\", np.round(y, 2))"
      },
      { type: "break" },
      {
        type: "p",
        html: "Create arrays with <code>np.array([...])</code>, <code>np.asarray(..., dtype=float)</code>, <code>np.linspace(a, b, n)</code> (<em>linearly spaced</em>: <code>n</code> evenly spaced points), or <code>np.arange(a, b, step)</code> (<em>array range</em>: fixed step)."
      },
      {
        type: "p",
        html: "When an operation combines an array with a single number (a <strong>scalar</strong>) such as <code>a * b + 1</code>, NumPy uses <strong>broadcasting</strong>. It aligns shapes from the right and applies the scalar across every element without extra copies:"
      },
      {
        type: "code",
        code: "import numpy as np\n\na = np.array([1.0, 2.0, 3.0])\nb = np.array([10.0, 20.0, 30.0])\nprint(\"a * b + 1:\", a * b + 1)\n# .std() = standard deviation (spread around mean); argmax = index of max\nprint(\"mean:\", a.mean(), \"std:\", round(float(a.std()), 3), \"argmax:\", int(np.argmax(b)))"
      },
      { type: "break" },
      {
        type: "p",
        html: "Comparing an array such as <code>speeds &gt;= 15</code> produces a boolean array of <code>True</code> and <code>False</code> flags. Indexing with that mask (<code>speeds[mask]</code>) keeps only elements where the flag is <code>True</code>."
      },
      {
        type: "p",
        html: "Python's <code>and</code> fails on arrays because it expects one truth value rather than many. Combine array masks with element-wise <code>&amp;</code> (and), <code>|</code> (or), and <code>~</code> (not), using parentheses because <code>&amp;</code> binds tighter than <code>&gt;=</code>:"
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
        explanation: "<code>(x &gt; 0) &amp; (x &lt; 6)</code> produces <code>[False, False, True, True, False]</code>, selecting <code>[3 5]</code>."
      }
    ],
    task: {
      title: "Escape Velocities of Planets",
      prompt: "Setting kinetic energy equal to gravitational binding energy (\\(\\tfrac{1}{2} m v^2 = \\frac{G M m}{R}\\), with \\(G = 6.6743 \\times 10^{-11}\\,\\text{m}^3\\text{kg}^{-1}\\text{s}^{-2}\\)) gives surface escape velocity $$v_{\\text{esc}} = \\sqrt{\\frac{2 G M}{R}}$$ Compute escape velocities across multiple worlds with NumPy.",
      specs: [
        "Define <code>escape_velocities(masses_kg, radii_m)</code> returning a NumPy array of escape velocities in <strong>km/s</strong> (accept both Python lists and NumPy arrays).",
        "Define <code>high_escape_count(masses_kg, radii_m, min_kms)</code> returning the Python <code>int</code> count of worlds whose escape velocity is strictly above <code>min_kms</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { kind: "contract", input: "escape_velocities(masses_kg, radii_m)", output: "1D np.ndarray of floats (km/s)" },
        { kind: "contract", input: "high_escape_count(masses_kg, radii_m, min_kms)", output: "int" }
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
        "Convert inputs with <code>np.asarray(..., dtype=float)</code>, then divide <code>np.sqrt(2 * G * m / r)</code> by <code>1000.0</code>.",
        "In <code>high_escape_count</code>, sum the boolean mask: <code>int(np.sum(v &gt; min_kms))</code>."
      ],
      solution: {
        code: "import numpy as np\n\nG = 6.6743e-11\n\n\ndef escape_velocities(masses_kg, radii_m):\n    m = np.asarray(masses_kg, dtype=float)\n    r = np.asarray(radii_m, dtype=float)\n    return np.sqrt(2.0 * G * m / r) / 1000.0\n\n\ndef high_escape_count(masses_kg, radii_m, min_kms):\n    v = escape_velocities(masses_kg, radii_m)\n    return int(np.sum(v > min_kms))",
        explain: [
          "<code>np.asarray(..., dtype=float)</code> accepts lists or arrays, and <code>np.sum(v &gt; min_kms)</code> counts true flags directly."
        ]
      }
    },
    variant: {
      title: "Outlier-Trimmed Mean",
      prompt: "Standard deviation \\(\\sigma\\) measures typical spread around the mean \\(\\mu\\). Write <code>clean_mean(values)</code> dropping measurements with \\(|x - \\mu| &gt; 2\\sigma\\) and returning the mean of the kept values.",
      specs: [
        "Compute the mean and standard deviation of <code>values</code>, keep only entries within 2 standard deviations of the mean, and return their mean as a Python <code>float</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { kind: "contract", input: "clean_mean(values)", output: "float (mean of values within 2 std of overall mean)" }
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
        "Mask with <code>kept = arr[np.abs(arr - arr.mean()) &lt;= 2.0 * arr.std()]</code>."
      ],
      solution: {
        code: "import numpy as np\n\n\ndef clean_mean(values):\n    arr = np.asarray(values, dtype=float)\n    mu = arr.mean()\n    sigma = arr.std()\n    kept = arr[np.abs(arr - mu) <= 2.0 * sigma]\n    return float(kept.mean())",
        explain: [
          "Sigma clipping rejects sensor spikes before computing a final average."
        ]
      }
    }
  },

  /* ------------------------------------------------------------------ 1.2 */
  {
    id: "s3-1.2",
    chapterId: "track-science",
    number: "1.2",
    title: "2D Arrays, Slicing & Linear Algebra",
    pin: "<code>M[row, col]</code> · <code>M[:, 0]</code> · <code>A @ v</code> · <code>np.linalg.solve(A, b)</code>",
    body: [
      {
        type: "p",
        html: "Experimental tables, images, and matrices are 2D arrays with <code>shape = (rows, cols)</code>. Index both axes inside one pair of brackets: <code>M[row, col]</code>, using <code>:</code> to select an entire row or column."
      },
      {
        type: "p",
        html: "Unlike slicing a Python list, slicing a NumPy array returns a <strong>view</strong> pointing into the same underlying memory block. Modifying a slice changes the original array unless you call <code>.copy()</code>:"
      },
      {
        type: "code",
        code: "import numpy as np\n\nM = np.array([[10, 20, 30], [40, 50, 60]])\nprint(\"Shape:\", M.shape)\nprint(\"Row 0, last col:\", M[0, -1])\nprint(\"All rows, col 1:\", M[:, 1])"
      },
      { type: "break" },
      {
        type: "p",
        html: "When reducing a 2D array with <code>.mean(axis=k)</code> or <code>.sum(axis=k)</code>, one rule removes all guesswork: <strong><code>axis=k</code> is the shape dimension that collapses away</strong>."
      },
      {
        type: "p",
        html: "On a <code>(3, 2)</code> array (3 trials by 2 sensors), collapsing <code>axis=0</code> removes the 3 and leaves shape <code>(2,)</code> (one mean per sensor). Collapsing <code>axis=1</code> removes the 2 and leaves shape <code>(3,)</code> (one mean per trial):"
      },
      {
        type: "code",
        code: "import numpy as np\n\ndata = np.array([[20.0, 21.0], [22.0, 23.0], [24.0, 25.0]])   # shape (3, 2)\nprint(\"axis=0 -> shape\", data.mean(axis=0).shape, data.mean(axis=0))\nprint(\"axis=1 -> shape\", data.mean(axis=1).shape, data.mean(axis=1))"
      },
      { type: "break" },
      {
        type: "p",
        html: "In NumPy, <code>A * B</code> multiplies matching entries element by element. For linear algebra—dot products, vector rotations \\(\\mathbf{R}\\mathbf{v}\\), and matrix products—use the <strong><code>@</code></strong> operator."
      },
      {
        type: "p",
        html: "A counterclockwise 2D rotation matrix puts where \\((1, 0)\\) and \\((0, 1)\\) land into its two columns: $$\\mathbf{R}(\\theta) = \\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}$$ To solve a linear system \\(\\mathbf{A}\\mathbf{x} = \\mathbf{b}\\) (such as static force balance \\(\\Sigma F_x = 0, \\Sigma F_y = 0\\)), call <code>np.linalg.solve(A, b)</code> rather than inverting \\(\\mathbf{A}\\):"
      },
      {
        type: "code",
        code: "import numpy as np\n\n# Solve: 2x + y = 5  and  x - y = 1\nA = np.array([[2.0, 1.0], [1.0, -1.0]])\nb = np.array([5.0, 1.0])\nx = np.linalg.solve(A, b)\nprint(\"x =\", x, \"Check A @ x =\", A @ x)"
      },
      { type: "break" },
      {
        type: "p",
        html: "Apply the axis-collapse rule to a <code>(2, 3)</code> array:"
      },
      {
        type: "predict",
        question: "What does this print?",
        code: "import numpy as np\nM = np.array([[1, 2, 3], [4, 5, 6]])\nprint(M.sum(axis=1))",
        options: ["[ 6 15]", "[5 7 9]", "21", "[[6], [15]]"],
        correctIndex: 0,
        explanation: "<code>M</code> has shape <code>(2, 3)</code>. Collapsing <code>axis=1</code> sums across the 3 columns of each row, leaving shape <code>(2,)</code>: <code>[6, 15]</code>."
      }
    ],
    task: {
      title: "2D Rotation & Linear Force Balance",
      prompt: "Implement a 2D vector rotation and a two-cable static equilibrium solver.",
      specs: [
        "Define <code>rotate_2d(point, angle_deg)</code> rotating a 2-element vector <code>[x, y]</code> counterclockwise by <code>angle_deg</code> degrees and returning the rotated 1D NumPy array.",
        "Define <code>solve_tensions(weight_n, theta1_deg, theta2_deg)</code> solving the static equilibrium equations \\(-T_1 \\cos\\theta_1 + T_2 \\cos\\theta_2 = 0\\) and \\(T_1 \\sin\\theta_1 + T_2 \\sin\\theta_2 = W\\), returning <code>(float(T1), float(T2))</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { kind: "contract", input: "rotate_2d([x, y], angle_deg)", output: "1D np.ndarray [x', y'] (counterclockwise, degrees)" },
        { kind: "contract", input: "solve_tensions(weight_n, theta1_deg, theta2_deg)", output: "(T1: float, T2: float)" }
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
        { kind: "require_call", name: "solve", message: "Use np.linalg.solve() for the equilibrium system." }
      ],
      hints: [
        "Convert degrees to radians using <code>np.deg2rad(angle_deg)</code>, then multiply <code>R @ np.asarray(point, dtype=float)</code>.",
        "Build <code>A = np.array([[-np.cos(t1), np.cos(t2)], [np.sin(t1), np.sin(t2)]])</code> and <code>b = np.array([0.0, weight_n])</code>."
      ],
      solution: {
        code: "import numpy as np\n\n\ndef rotate_2d(point, angle_deg):\n    rad = np.deg2rad(angle_deg)\n    R = np.array([\n        [np.cos(rad), -np.sin(rad)],\n        [np.sin(rad),  np.cos(rad)],\n    ])\n    return R @ np.asarray(point, dtype=float)\n\n\ndef solve_tensions(weight_n, theta1_deg, theta2_deg):\n    t1 = np.deg2rad(theta1_deg)\n    t2 = np.deg2rad(theta2_deg)\n    A = np.array([\n        [-np.cos(t1), np.cos(t2)],\n        [ np.sin(t1), np.sin(t2)],\n    ])\n    b = np.array([0.0, float(weight_n)])\n    sol = np.linalg.solve(A, b)\n    return (float(sol[0]), float(sol[1]))",
        explain: [
          "<code>np.linalg.solve</code> solves linear equilibrium systems directly without manual algebraic elimination."
        ]
      }
    },
    variant: {
      title: "Angle Between Two Vectors",
      prompt: "Write <code>angle_between_deg(u, v)</code> returning the angle in degrees between two non-zero vectors from \\(\\mathbf{u} \\cdot \\mathbf{v} = |\\mathbf{u}||\\mathbf{v}|\\cos\\theta\\).",
      specs: [
        "Handle arbitrary dimensions (2D, 3D, or higher) and parallel or opposite vectors without floating-point domain errors.",
        "Return the angle in degrees as a Python <code>float</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { kind: "contract", input: "angle_between_deg(u, v)", output: "float (degrees in [0.0, 180.0])" }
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
        "Use <code>np.linalg.norm</code> for vector lengths, clamp the cosine into <code>[-1.0, 1.0]</code> with <code>np.clip</code>, then apply <code>np.rad2deg(np.arccos(...))</code>."
      ],
      solution: {
        code: "import numpy as np\n\n\ndef angle_between_deg(u, v):\n    u = np.asarray(u, dtype=float)\n    v = np.asarray(v, dtype=float)\n    cos_t = np.clip((u @ v) / (np.linalg.norm(u) * np.linalg.norm(v)), -1.0, 1.0)\n    return float(np.rad2deg(np.arccos(cos_t)))",
        explain: [
          "<code>np.clip</code> guards against values like <code>1.0000000000000002</code> that would make <code>arccos</code> return <code>nan</code>."
        ]
      }
    }
  },

  /* ------------------------------------------------------------------ 1.3 */
  {
    id: "s3-1.3",
    chapterId: "track-science",
    number: "1.3",
    title: "Scientific Plotting with Matplotlib",
    pin: "<code>fig, ax = plt.subplots()</code> · <code>ax.errorbar(x, y, yerr=dy, fmt=\"o\")</code> · <code>ax.set_xlabel(...)</code>",
    body: [
      {
        type: "p",
        html: "Raw arrays of numbers hide trends and outliers until you plot them. Matplotlib structures every graphic as a three-layer tree, starting with an outer <strong><code>Figure</code></strong> canvas sized in inches by <code>figsize=(width, height)</code>."
      },
      {
        type: "p",
        html: "Inside it sit one or more <strong><code>Axes</code></strong> objects—each <code>Axes</code> is one complete coordinate plot panel holding <strong>Artists</strong> (lines, markers, ticks, labels). Calling methods directly on <code>ax</code> stays unambiguous as soon as a figure has multiple panels:"
      },
      {
        type: "code",
        code: "import numpy as np\nimport matplotlib.pyplot as plt\n\nt = np.linspace(0, 10, 100)\ny = np.exp(-0.3 * t) * np.cos(2 * t)   # e^(-0.3t) shrinks the cosine amplitude\n\nfig, ax = plt.subplots(figsize=(5.5, 3.0))\nax.plot(t, y, label=\"Damped oscillation\")\nax.set_xlabel(\"Time (s)\")\nax.set_ylabel(\"Displacement (m)\")\nax.set_title(\"Damped Harmonic Oscillator\")\nax.grid(True, alpha=0.3)\nax.legend()"
      },
      { type: "break" },
      {
        type: "p",
        html: "Lab measurements always carry uncertainty, so connecting discrete measurements with straight line segments misleads the eye. Scientific plots show data as markers with error bars via <code>ax.errorbar(x, y, yerr=dy, fmt=\"o\", capsize=3)</code> and theoretical models as continuous lines via <code>ax.plot(...)</code>:"
      },
      {
        type: "code",
        code: "import numpy as np\nimport matplotlib.pyplot as plt\n\nt_lab = np.array([0, 2, 4, 6, 8])\nT_lab = np.array([82.0, 65.5, 53.0, 44.2, 37.8])\nt_smooth = np.linspace(0, 8, 100)\nT_model = 22.0 + 60.0 * np.exp(-0.165 * t_smooth)\n\nfig, ax = plt.subplots(figsize=(5.5, 3.0))\nax.errorbar(t_lab, T_lab, yerr=1.5, fmt=\"o\", capsize=3, label=\"Lab data\")\nax.plot(t_smooth, T_model, \"--\", label=\"Cooling model\")\nax.set_xlabel(\"Time (min)\")\nax.set_ylabel(\"Temperature (C)\")\nax.grid(True, alpha=0.3)\nax.legend()"
      },
      { type: "break" },
      {
        type: "p",
        html: "To stack two aligned panels, call <code>fig, (ax1, ax2) = plt.subplots(2, 1, sharex=True)</code>. Setting <code>sharex=True</code> locks both horizontal axes together—ideal for position above velocity, or a fit above its <strong>residuals</strong> (\\(y_{\\text{measured}} - y_{\\text{model}}\\)):"
      },
      {
        type: "code",
        code: "import numpy as np\nimport matplotlib.pyplot as plt\n\nx = np.linspace(0, 2 * np.pi, 80)\nfig, (ax1, ax2) = plt.subplots(2, 1, sharex=True, figsize=(5.2, 3.6))\nax1.plot(x, np.sin(x))\nax1.set_ylabel(\"sin(x)\")\nax1.grid(True, alpha=0.3)\nax2.plot(x, np.cos(x))\nax2.set_ylabel(\"cos(x)\")\nax2.set_xlabel(\"x (rad)\")\nax2.grid(True, alpha=0.3)"
      },
      { type: "break" },
      {
        type: "p",
        html: "Check how <code>ax.legend()</code> decides which items to list:"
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
        explanation: "<code>ax.legend()</code> collects every artist attached to <code>ax</code> that was given a <code>label=</code> string."
      }
    ],
    task: {
      title: "Cooling Curve with Error Bars",
      prompt: "By Newton's law of cooling, a warm object loses heat at a rate proportional to its temperature excess above room temperature, yielding $$T(t) = T_{\\text{env}} + \\Delta T \\, e^{-k t}$$ Plot experimental cooling data with error bars alongside this theoretical curve (click the rendered figure in the <strong>Plot</strong> tab to zoom).",
      specs: [
        "Plot discrete lab points <code>t = [0, 1, 2, 3, 4, 5]</code> and <code>T = [90.0, 74.5, 62.0, 52.8, 45.1, 39.6]</code> with vertical error bars <code>yerr = 1.2</code>.",
        "Overlay a smooth model curve (at least 50 sampled points from 0 to 5) for \\(T_{\\text{model}}(t) = 22.0 + 68.0\\,e^{-0.27 t}\\).",
        "Include non-empty x/y axis labels, a title, a legend identifying both series, and a background grid."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { kind: "format", output: "Renders a labeled error-bar + model curve figure in the Plot tab." }
      ],
      tests: [
        {
          label: "Creates labeled figure with model curve and error bars",
          testCode: "import matplotlib.pyplot as plt\nfnums = plt.get_fignums()\nif not fnums:\n    _result = False\n    _fail_reason = 'No Matplotlib figure was created. Call fig, ax = plt.subplots().'\nelse:\n    ax = plt.figure(fnums[-1]).axes[0]\n    has_labels = bool(ax.get_xlabel().strip() and ax.get_ylabel().strip() and ax.get_title().strip())\n    has_legend = ax.get_legend() is not None\n    has_curve = any(len(line.get_xdata()) >= 50 for line in ax.lines)\n    has_err = len(ax.containers) >= 1\n    _result = bool(has_labels and has_legend and has_curve and has_err)\n    if not has_err: _fail_reason = 'Plot the measured points with ax.errorbar(...).'\n    elif not has_curve: _fail_reason = 'Overlay a smooth model curve with at least 50 points.'\n    elif not has_labels: _fail_reason = 'Set xlabel, ylabel, and title on ax.'\n    elif not has_legend: _fail_reason = 'Call ax.legend() so both series are labeled.'",
          expectedReturn: true
        }
      ],
      astConstraints: [
        { kind: "require_call", name: "errorbar", message: "Use ax.errorbar() for the measured points." }
      ],
      hints: [
        "Create the figure with <code>fig, ax = plt.subplots()</code>, plot data with <code>ax.errorbar(t, T, yerr=1.2, fmt=\"o\", label=\"Measured\")</code>, and sample the curve with <code>t_smooth = np.linspace(0, 5, 100)</code>.",
        "Overlay the model with <code>ax.plot(t_smooth, T_model, label=\"Model\")</code>, then call <code>ax.set_xlabel(...)</code>, <code>ax.set_ylabel(...)</code>, <code>ax.set_title(...)</code>, <code>ax.grid(True)</code>, and <code>ax.legend()</code>."
      ],
      solution: {
        code: "import numpy as np\nimport matplotlib.pyplot as plt\n\nt = np.array([0, 1, 2, 3, 4, 5], dtype=float)\nT = np.array([90.0, 74.5, 62.0, 52.8, 45.1, 39.6])\n\nt_smooth = np.linspace(0, 5, 100)\nT_model = 22.0 + 68.0 * np.exp(-0.27 * t_smooth)\n\nfig, ax = plt.subplots(figsize=(6, 3.6))\nax.errorbar(t, T, yerr=1.2, fmt=\"o\", capsize=3, label=\"Measured\")\nax.plot(t_smooth, T_model, label=\"Model\")\nax.set_xlabel(\"Time (min)\")\nax.set_ylabel(\"Temperature (C)\")\nax.set_title(\"Newton's Law of Cooling\")\nax.grid(True, alpha=0.3)\nax.legend()",
        explain: [
          "Discrete markers with error bars plus a continuous model line clearly distinguish raw data from theory."
        ]
      }
    },
    variant: {
      title: "Two-Panel Kinematics Plot",
      prompt: "Create a 2-row stacked figure sharing the time axis over \\(t \\in [0, 4]\\), plotting height \\(y(t) = 20t - \\tfrac{1}{2}(9.81)t^2\\) above velocity \\(v(t) = 20 - 9.81t\\).",
      specs: [
        "Create two vertically stacked panels sharing the x-axis, with at least 50 points per curve.",
        "Label both y-axes and the bottom x-axis."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { kind: "format", output: "Renders a 2-panel position and velocity figure sharing the time axis." }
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
        "Create panels with <code>fig, (ax1, ax2) = plt.subplots(2, 1, sharex=True)</code>."
      ],
      solution: {
        code: "import numpy as np\nimport matplotlib.pyplot as plt\n\nt = np.linspace(0, 4, 100)\ny = 20.0 * t - 0.5 * 9.81 * t ** 2\nv = 20.0 - 9.81 * t\n\nfig, (ax1, ax2) = plt.subplots(2, 1, sharex=True, figsize=(6, 4.5))\nax1.plot(t, y)\nax1.set_ylabel(\"Height y (m)\")\nax1.set_title(\"Vertical Launch Kinematics\")\nax1.grid(True, alpha=0.3)\n\nax2.plot(t, v)\nax2.set_xlabel(\"Time (s)\")\nax2.set_ylabel(\"Velocity v (m/s)\")\nax2.grid(True, alpha=0.3)",
        explain: [
          "Sharing the time axis aligns the height maximum directly above the velocity zero crossing."
        ]
      }
    }
  },

  /* ------------------------------------------------------------------ 1.4 */
  {
    id: "s3-1.4",
    chapterId: "track-science",
    number: "1.4",
    title: "Numerical Integration with SciPy",
    pin: "<code>scipy.integrate.trapezoid(y, x)</code> · <code>val, err = scipy.integrate.quad(f, a, b)</code>",
    body: [
      {
        type: "p",
        html: "A definite integral \\(\\int_a^b f(x)\\,dx\\) measures the signed area under a curve. In real physics, either you only have sampled sensor readings (no formula), or the formula has no elementary antiderivative, like \\(e^{-x^2}\\)."
      },
      {
        type: "p",
        html: "For discrete data arrays, <code>scipy.integrate.trapezoid(y, x)</code> approximates each adjacent slice as a trapezoid of area \\(\\tfrac{1}{2}(y_i + y_{i+1})(x_{i+1} - x_i)\\) and sums them. Note the argument order: <code>y</code> comes first, <code>x</code> comes second:"
      },
      {
        type: "code",
        code: "import numpy as np\nfrom scipy.integrate import trapezoid\n\n# Distance traveled under constant acceleration v(t) = 5t from t=0 to 4 s\nt = np.array([0.0, 1.0, 2.0, 3.0, 4.0])\nv = 5.0 * t\ndist = trapezoid(v, t)\nprint(f\"Distance = {dist:.2f} m (exact triangle = 40.00 m)\")"
      },
      { type: "break" },
      {
        type: "p",
        html: "When you have a Python function <code>f(x)</code>, <code>scipy.integrate.quad(f, a, b)</code> (<code>SciPy</code> = <em>Scientific Python</em>; <code>quad</code> = <em>quadrature</em>, the classical term for area integration) places extra points wherever the curve bends sharply. It returns <code>(value, error_estimate)</code>:"
      },
      {
        type: "code",
        code: "import numpy as np\nfrom scipy.integrate import quad\n\ndef gaussian(x):\n    return np.exp(-x ** 2)\n\narea, err = quad(gaussian, -1, 1)\nprint(f\"Integral = {area:.8f} +/- {err:.1e}\")"
      },
      { type: "break" },
      {
        type: "p",
        html: "Short formulas can be passed as a <code>def</code> function or a <code>lambda x: ...</code>, and infinite bounds use <code>np.inf</code>:"
      },
      {
        type: "code",
        code: "import numpy as np\nfrom scipy.integrate import quad\n\nval, _ = quad(lambda x: np.exp(-x), 0, np.inf)\nprint(f\"Integral of exp(-x) on [0, inf) = {val:.6f}\")"
      },
      { type: "break" },
      {
        type: "p",
        html: "Verify the return shape of <code>quad()</code>:"
      },
      {
        type: "predict",
        question: "What does this print?",
        code: "from scipy.integrate import quad\nres = quad(lambda x: 2 * x, 0, 3)\nprint(round(res[0], 1), len(res))",
        options: ["9.0 2", "9.0 1", "6.0 2", "Error"],
        correctIndex: 0,
        explanation: "\\(\\int_0^3 2x\\,dx = 9.0\\), and <code>quad</code> returns <code>(value, error_estimate)</code>, a 2-tuple."
      }
    ],
    task: {
      title: "Work Done by a Variable Force & Sampled Distance",
      prompt: "In mechanics, work is \\(W = \\int_{x_1}^{x_2} F(x)\\,dx\\) and distance is \\(d = \\int v(t)\\,dt\\). Implement one continuous integrator and one sampled-data integrator.",
      specs: [
        "Define <code>work_done(force_fn, x_start, x_end)</code> integrating the Python callable <code>force_fn</code> from <code>x_start</code> to <code>x_end</code> and returning a Python <code>float</code>.",
        "Define <code>distance_traveled(times, speeds)</code> integrating sampled speeds over (possibly non-uniform) timestamps and returning a Python <code>float</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { kind: "contract", input: "work_done(force_fn, x_start, x_end)", output: "float" },
        { kind: "contract", input: "distance_traveled(times, speeds)", output: "float" }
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
        "Remember <code>trapezoid(speeds, times)</code> puts <code>y</code> first and <code>x</code> second."
      ],
      solution: {
        code: "from scipy.integrate import quad, trapezoid\n\n\ndef work_done(force_fn, x_start, x_end):\n    val, _ = quad(force_fn, x_start, x_end)\n    return float(val)\n\n\ndef distance_traveled(times, speeds):\n    return float(trapezoid(speeds, times))",
        explain: [
          "<code>quad</code> integrates continuous callables adaptively, while <code>trapezoid</code> handles discrete experimental arrays."
        ]
      }
    },
    variant: {
      title: "Impulse from a Force Pulse",
      prompt: "A thruster fires a Gaussian force pulse \\(F(t) = F_{\\text{peak}} \\exp\\!\\left(-\\left(\\frac{t - t_0}{w}\\right)^2\\right)\\). Write <code>rocket_impulse(f_peak, t0, width, t_end)</code> returning \\(\\int_0^{t_{\\text{end}}} F(t)\\,dt\\).",
      specs: [
        "Integrate \\(F(t)\\) from <code>0</code> to <code>t_end</code> and return the impulse in N·s as a Python <code>float</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { kind: "contract", input: "rocket_impulse(F_peak, t_center, width, t_end)", output: "float (impulse in N·s)" }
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
        { kind: "require_call", name: "quad", message: "Use quad() to integrate the pulse." }
      ],
      hints: [
        "Define a local <code>force(t)</code> function inside <code>rocket_impulse</code> and pass it to <code>quad(force, 0.0, t_end)</code>."
      ],
      solution: {
        code: "import numpy as np\nfrom scipy.integrate import quad\n\n\ndef rocket_impulse(f_peak, t0, width, t_end):\n    def force(t):\n        return f_peak * np.exp(-((t - t0) / width) ** 2)\n    val, _ = quad(force, 0.0, t_end)\n    return float(val)",
        explain: [
          "Impulse equals the time integral of force; <code>quad</code> evaluates Gaussian pulses accurately without special functions."
        ]
      }
    }
  },

  /* ------------------------------------------------------------------ 1.5 */
  {
    id: "s3-1.5",
    chapterId: "track-science",
    number: "1.5",
    title: "Curve Fitting & Uncertainties",
    pin: "<code>popt, pcov = curve_fit(model, x, y, p0=[...])</code> · <code>perr = np.sqrt(np.diag(pcov))</code>",
    body: [
      {
        type: "p",
        html: "Real measurements contain noise, so a theoretical curve never passes through every point. Given pairs \\((x_i, y_i)\\) and a model \\(f(x; \\mathbf{p})\\), <code>scipy.optimize.curve_fit</code> finds parameters \\(\\mathbf{p}\\) minimizing the sum of squared residuals: $$S(\\mathbf{p}) = \\sum_i \\bigl(y_i - f(x_i; \\mathbf{p})\\bigr)^2$$ Squaring stops positive and negative misses from canceling out."
      },
      {
        type: "p",
        html: "Starting from your initial guess <code>p0</code> (<em>parameters at step 0</em>), <code>curve_fit</code> steps downhill and returns <code>popt</code> (<em>optimal parameters</em>) and <code>pcov</code> (<em>parameter covariance</em>). Your model must take <code>x</code> first, followed by every fitted parameter:"
      },
      {
        type: "code",
        code: "import numpy as np\nfrom scipy.optimize import curve_fit\n\ndef decay(t, A, k):\n    return A * np.exp(-k * t)\n\nt = np.array([0.0, 1.0, 2.0, 3.0, 4.0, 5.0])\ny = np.array([10.1, 6.0, 3.7, 2.2, 1.35, 0.82])\npopt, pcov = curve_fit(decay, t, y, p0=[10.0, 0.5])\nprint(\"Best-fit [A, k]:\", np.round(popt, 3))"
      },
      { type: "break" },
      {
        type: "p",
        html: "Near the best fit, \\(S(\\mathbf{p})\\) curves upward like a bowl. A steep narrow bowl means nudging a parameter ruins the fit (small uncertainty); a wide flat bowl means many values fit nearly as well (large uncertainty)."
      },
      {
        type: "p",
        html: "The second return value, <code>pcov</code>, is a \\(k \\times k\\) <strong>covariance matrix</strong> measuring that curvature and data scatter. <code>np.diag(pcov)</code> extracts each parameter's variance \\(\\sigma^2\\), so <code>perr = np.sqrt(np.diag(pcov))</code> gives standard \\(1\\sigma\\) uncertainties (roughly 68% confidence):"
      },
      {
        type: "code",
        code: "import numpy as np\nimport matplotlib.pyplot as plt\nfrom scipy.optimize import curve_fit\n\ndef cooling(t, dT, k):\n    return 22.0 + dT * np.exp(-k * t)\n\nt = np.array([0.0, 2.0, 4.0, 6.0, 8.0, 10.0])\nT = np.array([82.4, 65.1, 52.8, 44.0, 37.9, 33.4])\npopt, pcov = curve_fit(cooling, t, T, p0=[60.0, 0.15])\nperr = np.sqrt(np.diag(pcov))\nprint(f\"dT = {popt[0]:.2f} +/- {perr[0]:.2f} C | k = {popt[1]:.4f} +/- {perr[1]:.4f} /min\")\n\nt_s = np.linspace(0, 10, 100)\nfig, ax = plt.subplots(figsize=(5.5, 3.0))\nax.errorbar(t, T, yerr=1.0, fmt=\"o\", capsize=3, label=\"Measured\")\nax.plot(t_s, cooling(t_s, *popt), label=\"Best fit\")\nax.set_xlabel(\"Time (min)\")\nax.set_ylabel(\"Temp (C)\")\nax.grid(True, alpha=0.3)\nax.legend()"
      },
      { type: "break" },
      {
        type: "p",
        html: "Notice <code>cooling(t_s, *popt)</code> above: the <code>*</code> unpacking operator from Stage 2 feeds all fitted parameters straight into <code>cooling</code>. Check the output sizes:"
      },
      {
        type: "predict",
        question: "If model is def f(x, a, b, c): ..., what is len(popt)?",
        code: "popt, pcov = curve_fit(f, x_data, y_data, p0=[1, 2, 3])",
        options: ["3", "4", "2", "len(x_data)"],
        correctIndex: 0,
        verify: false,
        explanation: "<code>x</code> is the independent variable, so <code>curve_fit</code> fits the remaining 3 parameters (<code>a, b, c</code>), giving <code>len(popt) == 3</code> and a 3×3 <code>pcov</code>."
      }
    ],
    task: {
      title: "Fit Newton's Law of Cooling",
      prompt: "Write <code>fit_cooling(t_data, T_data, T_env)</code> fitting \\(T(t) = T_{\\text{env}} + \\Delta T\\,e^{-k t}\\) and reporting both best-fit parameters and their \\(1\\sigma\\) uncertainties.",
      specs: [
        "Accept sequences <code>t_data</code>, <code>T_data</code>, and ambient temperature <code>T_env</code>.",
        "Return a 4-tuple <code>(dT, k, dT_err, k_err)</code> of Python <code>float</code>s."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { kind: "contract", input: "fit_cooling(t_data, T_data, T_env)", output: "(dT: float, k: float, dT_err: float, k_err: float)" }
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
        "Define <code>def model(t, dT, k): return T_env + dT * np.exp(-k * t)</code> inside <code>fit_cooling</code> and supply <code>p0=[T_arr[0] - T_env, 0.1]</code>.",
        "Compute uncertainties via <code>perr = np.sqrt(np.diag(pcov))</code>."
      ],
      solution: {
        code: "import numpy as np\nfrom scipy.optimize import curve_fit\n\n\ndef fit_cooling(t_data, T_data, T_env):\n    def model(t, dT, k):\n        return T_env + dT * np.exp(-k * t)\n    t_arr = np.asarray(t_data, dtype=float)\n    T_arr = np.asarray(T_data, dtype=float)\n    popt, pcov = curve_fit(model, t_arr, T_arr, p0=[float(T_arr[0] - T_env), 0.1])\n    perr = np.sqrt(np.diag(pcov))\n    return (float(popt[0]), float(popt[1]), float(perr[0]), float(perr[1]))",
        explain: [
          "Reporting both fitted parameters and \\(1\\sigma\\) uncertainties follows standard experimental physics practice."
        ]
      }
    },
    variant: {
      title: "Power-Law Fit (Kepler's Third Law)",
      prompt: "Write <code>fit_power_law(x_data, y_data)</code> fitting \\(y = c\\,x^p\\) and returning <code>(float(c), float(p))</code>.",
      specs: [
        "Fit \\(y = c\\,x^p\\) to positive data arrays and return <code>(c, p)</code> as Python <code>float</code>s."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { kind: "contract", input: "fit_power_law(x, y)", output: "(c: float, p: float)" }
      ],
      tests: [
        {
          label: "Recovers Kepler's power-law parameters",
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
        "Define <code>def model(x, c, p): return c * np.power(x, p)</code> and pass <code>p0=[1.0, 1.0]</code>."
      ],
      solution: {
        code: "import numpy as np\nfrom scipy.optimize import curve_fit\n\n\ndef fit_power_law(x_data, y_data):\n    def model(x, c, p):\n        return c * np.power(x, p)\n    popt, _ = curve_fit(model, np.asarray(x_data, dtype=float), np.asarray(y_data, dtype=float), p0=[1.0, 1.0])\n    return (float(popt[0]), float(popt[1]))",
        explain: [
          "Fitting orbital periods against semi-major axes recovers Kepler's \\(T \\propto a^{1.5}\\) law directly from data."
        ]
      }
    }
  },

  /* ------------------------------------------------------------------ 1.6 */
  {
    id: "s3-1.6",
    chapterId: "track-science",
    number: "1.6",
    title: "ODEs: Projectile with Air Drag",
    pin: "<code>state = [x, y, vx, vy]</code> · <code>solve_ivp(deriv, (t0, tf), y0, events=hit, max_step=0.05)</code>",
    body: [
      {
        type: "p",
        html: "An <strong>ordinary differential equation (ODE)</strong> specifies a quantity's rate of change \\(\\frac{dy}{dt} = f(t, y)\\) rather than giving \\(y(t)\\) directly. Even without an algebraic formula, stepping forward via Euler's approximation \\(y(t + \\Delta t) \\approx y(t) + \\Delta t\\,f(t, y)\\) traces the trajectory."
      },
      {
        type: "p",
        html: "<code>scipy.integrate.solve_ivp(deriv, (t0, tf), y0)</code> (<em>Initial Value Problem</em>: an ODE plus its starting state) uses adaptive 4th/5th-order Runge-Kutta (<code>RK45</code>) steps that sample the slope several times per step. Always pass <code>y0</code> as a list; <code>sol.y</code> is a 2D array with one row per variable:"
      },
      {
        type: "code",
        code: "import numpy as np\nfrom scipy.integrate import solve_ivp\n\n# Solve dy/dt = -0.5 * y starting from y(0) = 10\nsol = solve_ivp(lambda t, y: [-0.5 * y[0]], (0, 4), [10.0], max_step=0.1)\nprint(\"sol.y shape:\", sol.y.shape)\nprint(f\"y(4) numerical = {sol.y[0, -1]:.4f} | exact = {10 * np.exp(-2):.4f}\")"
      },
      { type: "break" },
      {
        type: "p",
        html: "ODE solvers advance first derivatives \\(\\frac{dy}{dt}\\), while Newton's second law gives second derivatives \\(\\frac{d^2 x}{dt^2} = a_x\\). To bridge that gap, pack both position and velocity into one <strong>state vector</strong> \\(\\mathbf{s} = [x, y, v_x, v_y]\\)."
      },
      {
        type: "p",
        html: "Differentiating element by element gives four first-order equations: \\(\\frac{dx}{dt} = v_x\\), \\(\\frac{dy}{dt} = v_y\\), \\(\\frac{dv_x}{dt} = a_x\\), and \\(\\frac{dv_y}{dt} = a_y\\). In <code>sol.y</code> (shape <code>(4, N)</code>), row 0 holds all <code>x</code> values:"
      },
      {
        type: "code",
        code: "import numpy as np\nfrom scipy.integrate import solve_ivp\n\ndef vac_deriv(t, s):\n    x, y, vx, vy = s\n    return [vx, vy, 0.0, -9.81]\n\nsol = solve_ivp(vac_deriv, (0, 2.0), [0.0, 0.0, 20.0, 20.0], max_step=0.05)\nprint(f\"At t=2s: x={sol.y[0, -1]:.2f} m, y={sol.y[1, -1]:.2f} m\")"
      },
      { type: "break" },
      {
        type: "p",
        html: "Quadratic air drag has magnitude \\(k|\\mathbf{v}|^2\\) pointing opposite velocity along \\(-\\mathbf{v}/|\\mathbf{v}|\\). Canceling one factor of \\(|\\mathbf{v}|\\) gives $$\\mathbf{a}_{\\text{drag}} = -k\\,|\\mathbf{v}|\\,\\mathbf{v}$$ which couples \\(v_x\\) and \\(v_y\\) through speed \\(|\\mathbf{v}| = \\sqrt{v_x^2 + v_y^2}\\)."
      },
      {
        type: "p",
        html: "Because flight time is unknown under drag, pass an event function <code>hit(t, s)</code> returning height <code>s[1]</code>. In Python, functions are objects, so SciPy lets you attach two settings onto <code>hit</code>: <code>hit.terminal = True</code> stops integration at zero height, and <code>hit.direction = -1</code> triggers only on downward landing (saved in <code>sol.y_events[0][0]</code>):"
      },
      {
        type: "code",
        code: "import numpy as np\nimport matplotlib.pyplot as plt\nfrom scipy.integrate import solve_ivp\n\ndef sim(v0, angle_deg, drag_k):\n    rad = np.deg2rad(angle_deg)\n    y0 = [0.0, 0.0, v0 * np.cos(rad), v0 * np.sin(rad)]\n    def deriv(t, s):\n        x, y, vx, vy = s\n        spd = np.hypot(vx, vy)   # sqrt(vx**2 + vy**2)\n        return [vx, vy, -drag_k * spd * vx, -9.81 - drag_k * spd * vy]\n    def hit(t, s): return s[1]\n    hit.terminal = True\n    hit.direction = -1\n    return solve_ivp(deriv, (0, 20), y0, events=hit, max_step=0.05)\n\nvac = sim(35, 45, 0.0)\nair = sim(35, 45, 0.015)\nprint(f\"Vacuum: {vac.y_events[0][0][0]:.1f} m | Drag: {air.y_events[0][0][0]:.1f} m\")\nfig, ax = plt.subplots(figsize=(5.5, 2.8))\nax.plot(vac.y[0], vac.y[1], \"--\", label=\"Vacuum\")\nax.plot(air.y[0], air.y[1], label=\"Quadratic drag\")\nax.set_xlabel(\"x (m)\")\nax.set_ylabel(\"y (m)\")\nax.legend()\nax.grid(True, alpha=0.3)"
      },
      { type: "break" },
      {
        type: "p",
        html: "Confirm why <code>hit_ground.direction = -1</code> matters when launching from \\(y = 0\\):"
      },
      {
        type: "predict",
        question: "Why do we set hit_ground.direction = -1 when launching from y = 0?",
        code: "def hit_ground(t, s):\n    return s[1]\nhit_ground.terminal = True\nhit_ground.direction = -1",
        options: [
          "So it fires only when y crosses 0 going downward (landing), not upward at launch",
          "Because gravity is -9.81",
          "So time runs backward",
          "To flip the x-axis"
        ],
        correctIndex: 0,
        verify: false,
        explanation: "At launch \\(y\\) increases through 0 (positive crossing); at landing \\(y\\) falls through 0 (negative crossing <code>-1</code>)."
      }
    ],
    task: {
      title: "Projectile Range with Quadratic Drag",
      prompt: "Write <code>projectile_range(v0, angle_deg, drag_k)</code> simulating a projectile launched from \\((0, 0)\\) with \\(g = 9.81\\,\\text{m/s}^2\\) and quadratic drag \\(\\mathbf{a}_{\\text{drag}} = -k|\\mathbf{v}|\\mathbf{v}\\).",
      specs: [
        "Simulate the 2D trajectory from launch until ground impact (\\(y = 0\\) descending) using <code>solve_ivp</code>.",
        "Return the horizontal landing distance \\(x\\) in meters as a Python <code>float</code>.",
        "Must match the vacuum formula \\(v_0^2 \\sin(2\\theta)/g\\) when <code>drag_k == 0</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { kind: "contract", input: "projectile_range(v0, angle_deg, drag_k)", output: "float (horizontal landing distance in meters)" }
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
        "Use state <code>[x, y, vx, vy]</code>, time span <code>(0, 100)</code>, <code>max_step=0.05</code>, and a terminal event with <code>direction = -1</code>.",
        "Read the interpolated landing x-coordinate from <code>sol.y_events[0][0][0]</code>."
      ],
      solution: {
        code: "import numpy as np\nfrom scipy.integrate import solve_ivp\n\n\ndef projectile_range(v0, angle_deg, drag_k):\n    g = 9.81\n    rad = np.deg2rad(angle_deg)\n    y0 = [0.0, 0.0, v0 * np.cos(rad), v0 * np.sin(rad)]\n\n    def deriv(t, s):\n        x, y, vx, vy = s\n        speed = np.hypot(vx, vy)\n        return [vx, vy, -drag_k * speed * vx, -g - drag_k * speed * vy]\n\n    def hit_ground(t, s):\n        return s[1]\n    hit_ground.terminal = True\n    hit_ground.direction = -1\n\n    sol = solve_ivp(deriv, (0.0, 100.0), y0, events=hit_ground, max_step=0.05)\n    return float(sol.y_events[0][0][0])",
        explain: [
          "<code>sol.y_events[0][0][0]</code> pinpoints the exact x-coordinate where height crosses zero downward."
        ]
      }
    },
    variant: {
      title: "Optimal Launch Angle Under Drag",
      prompt: "In vacuum, \\(45^\\circ\\) maximizes range; with air drag, the optimal angle drops below \\(45^\\circ\\). Write <code>best_angle(v0, drag_k)</code> finding the integer angle in <code>20..50</code> degrees giving maximum range.",
      specs: [
        "Evaluate every integer launch angle from <code>20</code> to <code>50</code> inclusive and return the best angle as an <code>int</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { kind: "contract", input: "best_angle(v0, drag_k)", output: "int (optimal integer launch angle in 20..50 deg)" }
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
        "Use <code>max(range(20, 51), key=lambda deg: projectile_range(v0, deg, drag_k))</code>."
      ],
      solution: {
        code: "import numpy as np\nfrom scipy.integrate import solve_ivp\n\n\ndef projectile_range(v0, angle_deg, drag_k):\n    rad = np.deg2rad(angle_deg)\n    y0 = [0.0, 0.0, v0 * np.cos(rad), v0 * np.sin(rad)]\n    def deriv(t, s):\n        x, y, vx, vy = s\n        spd = np.hypot(vx, vy)\n        return [vx, vy, -drag_k * spd * vx, -9.81 - drag_k * spd * vy]\n    def hit(t, s): return s[1]\n    hit.terminal = True\n    hit.direction = -1\n    sol = solve_ivp(deriv, (0.0, 100.0), y0, events=hit, max_step=0.1)\n    return float(sol.y_events[0][0][0])\n\n\ndef best_angle(v0, drag_k):\n    return max(range(20, 51), key=lambda deg: projectile_range(v0, deg, drag_k))",
        explain: [
          "A slightly flatter launch shortens flight time so drag removes less horizontal momentum."
        ]
      }
    }
  },

  /* ------------------------------------------------------------------ 1.7 */
  {
    id: "s3-1.7",
    chapterId: "track-science",
    number: "1.7",
    title: "Gravitational Orbits (2-Body ODE)",
    pin: "<code>mu = 4 * np.pi ** 2</code> · <code>ax = -mu * x / r**3</code> · <code>rtol=1e-9, atol=1e-9</code>",
    body: [
      {
        type: "p",
        html: "In metric SI units, \\(G \\approx 6.67\\times 10^{-11}\\) and \\(M_\\odot \\approx 1.99\\times 10^{30}\\) span 41 orders of magnitude. Measuring distance in <strong>AU</strong> (Earth–Sun distance) and time in <strong>years</strong> keeps every number near 1."
      },
      {
        type: "p",
        html: "Earth orbits at \\(r = 1\\,\\text{AU}\\) with speed \\(v = 2\\pi\\,\\text{AU/yr}\\). Equating centripetal and gravitational acceleration \\(v^2/r = GM/r^2\\) immediately gives $$\\mu = G M_\\odot = 4\\pi^2\\,\\text{AU}^3/\\text{yr}^2$$"
      },
      {
        type: "code",
        code: "import numpy as np\n\nmu = 4 * np.pi ** 2\nv_circ = np.sqrt(mu / 1.0)\nv_esc = np.sqrt(2 * mu / 1.0)\nprint(f\"mu = {mu:.4f} AU^3/yr^2 | v_circ(1 AU) = {v_circ:.3f} | v_esc = {v_esc:.3f} AU/yr\")"
      },
      { type: "break" },
      {
        type: "p",
        html: "Gravity pulls toward the Sun at \\((0, 0)\\) with magnitude \\(\\mu / r^2\\) along inward unit vector \\(-\\mathbf{r}/r\\). Multiplying gives Cartesian acceleration with zero trigonometry: $$\\mathbf{a} = -\\frac{\\mu\\,\\mathbf{r}}{r^3}, \\qquad a_x = -\\frac{\\mu x}{(x^2 + y^2)^{3/2}}, \\quad a_y = -\\frac{\\mu y}{(x^2 + y^2)^{3/2}}$$"
      },
      {
        type: "code",
        code: "import numpy as np\n\nmu = 4 * np.pi ** 2\nx, y = 0.6, 0.8              # distance r = 1.0 AU\nr3 = (x ** 2 + y ** 2) ** 1.5\nprint(f\"a = ({-mu * x / r3:.2f}, {-mu * y / r3:.2f}) AU/yr^2\")"
      },
      { type: "break" },
      {
        type: "p",
        html: "Every numerical step introduces tiny rounding drift, so default tolerances make orbits spiral slowly. You can audit accuracy with a conserved physical quantity—<strong>specific energy</strong> $$E = \\frac{1}{2} v^2 - \\frac{\\mu}{r}$$ where \\(E &lt; 0\\) stays bound and \\(E \\ge 0\\) escapes."
      },
      {
        type: "p",
        html: "Tightening relative tolerance (<code>rtol=1e-9</code>, fractional precision) and absolute tolerance (<code>atol=1e-9</code>, precision near zero) keeps \\(E\\) flat:"
      },
      {
        type: "code",
        code: "import numpy as np\nimport matplotlib.pyplot as plt\nfrom scipy.integrate import solve_ivp\n\nmu = 4 * np.pi ** 2\ny0 = [0.6, 0.0, 0.0, 9.2]   # start at closest point to Sun (perihelion)\n\ndef deriv(t, s):\n    x, y, vx, vy = s\n    r3 = (x ** 2 + y ** 2) ** 1.5\n    return [vx, vy, -mu * x / r3, -mu * y / r3]\n\nsol = solve_ivp(deriv, (0, 2.5), y0, max_step=0.01, rtol=1e-9, atol=1e-9)\nx, y, vx, vy = sol.y\nE = 0.5 * (vx ** 2 + vy ** 2) - mu / np.hypot(x, y)\nprint(f\"Max energy drift: {np.max(np.abs(E - E[0])):.2e}\")\n\nfig, ax = plt.subplots(figsize=(4.0, 4.0))\nax.plot(x, y, label=\"Orbit\")\nax.scatter([0], [0], color=\"orange\", s=90, label=\"Sun\")\nax.set_aspect(\"equal\")\nax.set_xlabel(\"x (AU)\")\nax.set_ylabel(\"y (AU)\")\nax.grid(True, alpha=0.3)\nax.legend()"
      },
      { type: "break" },
      {
        type: "p",
        html: "Notice <code>ax.set_aspect(\"equal\")</code> above—without it, a circular orbit gets stretched into an oval. Check the specific energy of Earth's circular orbit:"
      },
      {
        type: "predict",
        question: "A probe starts at (1 AU, 0) moving perpendicular to the Sun at v0 = 2*pi AU/yr. What is E / pi^2?",
        code: "import numpy as np\nmu = 4 * np.pi ** 2\nE = 0.5 * (2 * np.pi) ** 2 - mu / 1.0\nprint(round(E / (np.pi ** 2), 1))",
        options: ["-2.0", "0.0", "2.0", "-4.0"],
        correctIndex: 0,
        explanation: "\\(\\tfrac{1}{2}(4\\pi^2) - 4\\pi^2 = -2\\pi^2\\). Negative total energy indicates a bound orbit."
      }
    ],
    task: {
      title: "Simulate an Elliptical Orbit & Check Energy",
      prompt: "Write <code>simulate_orbit(r0, v0, t_end)</code> integrating a 2D orbit around the Sun in AU and years (\\(\\mu = 4\\pi^2\\)) and measuring energy conservation.",
      specs: [
        "Start at position \\((r_0, 0)\\) with velocity \\((0, v_0)\\) and integrate from \\(t = 0\\) to <code>t_end</code> with tight enough tolerances that energy drift stays below \\(10^{-5}\\).",
        "Return <code>(r_min, r_max, energy_drift)</code> as Python <code>float</code>s, where <code>energy_drift</code> is \\(\\max_i |E_i - E_0|\\)."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { kind: "contract", input: "simulate_orbit(r0, v0, t_end)", output: "(r_min: float, r_max: float, energy_drift: float)" }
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
        "Use <code>max_step=0.01, rtol=1e-9, atol=1e-9</code> inside <code>solve_ivp</code>.",
        "Compute <code>r = np.hypot(x, y)</code> and <code>E = 0.5 * (vx**2 + vy**2) - mu / r</code>."
      ],
      solution: {
        code: "import numpy as np\nfrom scipy.integrate import solve_ivp\n\n\ndef simulate_orbit(r0, v0, t_end):\n    mu = 4.0 * np.pi ** 2\n    y0 = [float(r0), 0.0, 0.0, float(v0)]\n\n    def deriv(t, s):\n        x, y, vx, vy = s\n        r3 = (x ** 2 + y ** 2) ** 1.5\n        return [vx, vy, -mu * x / r3, -mu * y / r3]\n\n    sol = solve_ivp(deriv, (0.0, float(t_end)), y0, max_step=0.01, rtol=1e-9, atol=1e-9)\n    x, y, vx, vy = sol.y\n    r = np.hypot(x, y)\n    E = 0.5 * (vx ** 2 + vy ** 2) - mu / r\n    drift = np.max(np.abs(E - E[0]))\n    return (float(r.min()), float(r.max()), float(drift))",
        explain: [
          "Checking conserved energy catches step-size errors or sign bugs in equations of motion immediately."
        ]
      }
    },
    variant: {
      title: "Verify Kepler's Second Law (Angular Momentum)",
      prompt: "Kepler's equal-areas law is conservation of specific angular momentum \\(L = x v_y - y v_x\\). Write <code>angular_momentum_drift(r0, v0, t_end)</code> returning \\(\\max_i |L_i - L_0|\\).",
      specs: [
        "Integrate the same 2-body orbit accurately and return the maximum absolute drift in \\(L\\) as a Python <code>float</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { kind: "contract", input: "angular_momentum_drift(r0, v0, t_end)", output: "float (max |L_i - L_0| along trajectory)" }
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
        "Compute <code>L = x * vy - y * vx</code> across the trajectory and return <code>float(np.max(np.abs(L - L[0])))</code>."
      ],
      solution: {
        code: "import numpy as np\nfrom scipy.integrate import solve_ivp\n\n\ndef angular_momentum_drift(r0, v0, t_end):\n    mu = 4.0 * np.pi ** 2\n    def deriv(t, s):\n        x, y, vx, vy = s\n        r3 = (x ** 2 + y ** 2) ** 1.5\n        return [vx, vy, -mu * x / r3, -mu * y / r3]\n    sol = solve_ivp(deriv, (0.0, float(t_end)), [float(r0), 0.0, 0.0, float(v0)], max_step=0.01, rtol=1e-9, atol=1e-9)\n    x, y, vx, vy = sol.y\n    L = x * vy - y * vx\n    return float(np.max(np.abs(L - L[0])))",
        explain: [
          "Because gravity is a central force, torque vanishes and \\(x v_y - y v_x\\) stays constant along the ellipse."
        ]
      }
    }
  },

  /* ------------------------------------------------------------------ 1.8 */
  {
    id: "s3-1.8",
    chapterId: "track-science",
    number: "1.8",
    title: "Units & Constants with Astropy",
    pin: "<code>import astropy.units as u</code> · <code>import astropy.constants as const</code> · <code>q.to(u.km)</code>",
    body: [
      {
        type: "p",
        html: "Mixing meters with kilometers or AU with parsecs causes silent order-of-magnitude mistakes. <code>astropy.units</code> attaches physical units directly to numbers to form a <strong>Quantity</strong>."
      },
      {
        type: "p",
        html: "Convert units with <code>.to(...)</code> and extract the bare floating-point number with <code>.value</code>:"
      },
      {
        type: "code",
        code: "import astropy.units as u\nimport astropy.constants as const\n\nd = 1.0 * u.AU\nlight_time = (d / const.c).to(u.min)\nprint(\"1 AU in km:\", d.to(u.km))\nprint(\"Light travel time Sun -> Earth:\", round(light_time.value, 2), light_time.unit)"
      },
      { type: "break" },
      {
        type: "p",
        html: "<code>astropy.constants</code> provides physical constants already carrying units: <code>const.G</code>, <code>const.c</code>, <code>const.M_sun</code>, <code>const.R_sun</code>, <code>const.M_earth</code>, <code>const.R_earth</code>, and <code>const.sigma_sb</code>. Call <code>.si</code> or <code>.decompose()</code> to cancel compound units:"
      },
      {
        type: "code",
        code: "import astropy.units as u\nimport astropy.constants as const\n\n# Schwarzschild radius r_s = 2GM / c^2 (where escape speed reaches light speed c)\nr_s = (2 * const.G * const.M_sun / const.c ** 2).to(u.km)\ng_earth = (const.G * const.M_earth / const.R_earth ** 2).si\nprint(f\"Solar Schwarzschild radius: {r_s.value:.2f} {r_s.unit}\")\nprint(f\"Earth surface gravity: {g_earth.value:.2f} {g_earth.unit}\")"
      },
      { type: "break" },
      {
        type: "p",
        html: "Adding incompatible dimensions (like meters plus seconds) raises <code>UnitConversionError</code> immediately, while compatible units convert automatically:"
      },
      {
        type: "predict",
        question: "What does this print?",
        code: "import astropy.units as u\ntotal = (1.5 * u.km + 500 * u.m).to(u.km)\nprint(total.value)",
        options: ["2.0", "501.5", "2000.0", "Error"],
        correctIndex: 0,
        explanation: "Astropy converts <code>500 m</code> into <code>0.5 km</code> before adding, producing <code>2.0 km</code>."
      }
    ],
    task: {
      title: "Stellar Luminosity & Schwarzschild Radius",
      prompt: "The Schwarzschild radius $$r_s = \\frac{2 G M}{c^2}$$ is the event-horizon radius where escape speed reaches \\(c\\). The Stefan–Boltzmann law $$L = 4\\pi R^2 \\sigma T^4$$ multiplies a star's surface area by radiated power per unit area. Implement both using Astropy.",
      specs: [
        "Define <code>schwarzschild_km(mass_solar)</code> taking mass in solar masses and returning \\(r_s\\) in kilometers as a Python <code>float</code>.",
        "Define <code>stellar_luminosity_lsun(radius_rsun, temp_k)</code> taking radius in solar radii and temperature in Kelvin and returning \\(L\\) in solar luminosities (\\(L_\\odot\\)) as a Python <code>float</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { kind: "contract", input: "schwarzschild_km(mass_solar)", output: "float (km)" },
        { kind: "contract", input: "stellar_luminosity_lsun(radius_rsun, temp_k)", output: "float (L_sun)" }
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
        "Attach Astropy units first: <code>M = mass_solar * const.M_sun</code>, <code>R = radius_rsun * const.R_sun</code>, and <code>T = temp_k * u.K</code>.",
        "Apply <code>const.G</code>, <code>const.c</code>, and <code>const.sigma_sb</code>, then convert and unwrap to plain floats with <code>float(r_s.to(u.km).value)</code> and <code>float(L.to(u.L_sun).value)</code>."
      ],
      solution: {
        code: "import numpy as np\nimport astropy.units as u\nimport astropy.constants as const\n\n\ndef schwarzschild_km(mass_solar):\n    M = mass_solar * const.M_sun\n    r_s = 2 * const.G * M / (const.c ** 2)\n    return float(r_s.to(u.km).value)\n\n\ndef stellar_luminosity_lsun(radius_rsun, temp_k):\n    R = radius_rsun * const.R_sun\n    T = temp_k * u.K\n    L = 4 * np.pi * (R ** 2) * const.sigma_sb * (T ** 4)\n    return float(L.to(u.L_sun).value)",
        explain: [
          "Astropy cancels SI units internally and converts directly into <code>u.L_sun</code>."
        ]
      }
    },
    variant: {
      title: "Circular Orbital Speed Around the Sun",
      prompt: "Write <code>orbital_speed_kms(distance_au)</code> computing circular orbital speed \\(v = \\sqrt{G M_\\odot / r}\\) in km/s using Astropy.",
      specs: [
        "Take orbital radius in AU and return speed in km/s as a Python <code>float</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { kind: "contract", input: "orbital_speed_kms(r_au)", output: "float (km/s)" }
      ],
      tests: [
        {
          label: "Earth circular orbital speed at 1 AU",
          call: "orbital_speed_kms",
          args: [1.0],
          expectedReturn: 29.785,
          floatTol: 0.05
        },
        {
          label: "Jupiter circular orbital speed at 5.2 AU",
          call: "orbital_speed_kms",
          args: [5.2],
          expectedReturn: 13.06,
          floatTol: 0.05
        }
      ],
      astConstraints: [],
      hints: [
        "Convert with <code>np.sqrt(const.G * const.M_sun / (distance_au * u.AU)).to(u.km / u.s).value</code>."
      ],
      solution: {
        code: "import numpy as np\nimport astropy.units as u\nimport astropy.constants as const\n\n\ndef orbital_speed_kms(distance_au):\n    r = distance_au * u.AU\n    v = np.sqrt(const.G * const.M_sun / r)\n    return float(v.to(u.km / u.s).value)",
        explain: [
          "<code>np.sqrt</code> preserves Astropy units cleanly before conversion to <code>u.km / u.s</code>."
        ]
      }
    }
  },

  /* ------------------------------------------------------------------ 1.9 */
  {
    id: "s3-1.9",
    chapterId: "track-science",
    number: "1.9",
    title: "Gaia H-R Diagram & Exoplanet Transit",
    pin: "<code>d_pc = 1000 / parallax_mas</code> · <code>M = m - 5*np.log10(d_pc/10)</code> · <code>ax.invert_yaxis()</code>",
    body: [
      {
        type: "p",
        html: "As Earth orbits the Sun, nearby stars shift slightly against distant background stars. One <strong>parsec</strong> (pc) is the distance at which that parallax angle is 1 arcsecond; because Gaia reports parallax \\(p\\) in milliarcseconds (<code>mas</code>), distance is \\(d_{\\text{pc}} = 1000 / p\\)."
      },
      {
        type: "p",
        html: "Because brightness falls as \\(1/d^2\\) and 5 magnitudes equal a 100× flux ratio, converting apparent magnitude \\(m\\) to <strong>absolute magnitude</strong> at 10 pc gives $$M_G = m_G - 5\\log_{10}\\!\\left(\\frac{d_{\\text{pc}}}{10}\\right)$$"
      },
      {
        type: "code",
        code: "import numpy as np\n\n# Sirius: parallax = 379.21 mas, apparent G = -1.09\nd_pc = 1000.0 / 379.21\nM_G = -1.09 - 5.0 * np.log10(d_pc / 10.0)\nprint(f\"Distance: {d_pc:.2f} pc | Absolute M_G: {M_G:.2f}\")"
      },
      { type: "break" },
      {
        type: "p",
        html: "Real astronomy catalogs live in CSV or <strong>FITS</strong> (Flexible Image Transport System, astronomy's standard file format) tables and contain noisy rows, including negative parallaxes. Stream rows with <code>csv.DictReader</code>, discard \\(p \\le 0\\), and convert clean columns into NumPy arrays:"
      },
      {
        type: "code",
        code: "import csv\n\nwith open(\"mini_gaia.csv\", encoding=\"utf-8\") as f:\n    for row in csv.DictReader(f):\n        print(row[\"name\"], float(row[\"parallax_mas\"]))",
        files: { "mini_gaia.csv": "name,parallax_mas\nSirius A,379.21\nVega,130.23\n" }
      },
      { type: "break" },
      {
        type: "p",
        html: "On a <strong>Hertzsprung–Russell (H-R) diagram</strong>, Gaia's color index <code>bp_rp</code> increases from hot blue stars (near 0) to cool red stars (above 2). Because smaller magnitude means brighter, calling <code>ax.invert_yaxis()</code> places bright giants at top-right and dim white dwarfs at bottom-left:"
      },
      {
        type: "predict",
        question: "On an H-R diagram (x = bp_rp, inverted y = M_G), where does a cool, very luminous Red Giant appear?",
        code: "# Red = large bp_rp (> 1.0)\n# Luminous = small or negative M_G (< 2.0)",
        options: ["Top right", "Bottom left", "Top left", "Bottom right"],
        correctIndex: 0,
        verify: false,
        explanation: "Large <code>bp_rp</code> moves right, and small or negative <code>M_G</code> on an inverted y-axis moves upward."
      }
    ],
    task: {
      title: "Gaia-Style H-R Diagram",
      prompt: "Load the preloaded catalog <code>gaia_sample.csv</code>, compute absolute magnitudes, classify giants and white dwarfs, and draw an inverted-y H-R diagram.",
      specs: [
        "Read <code>gaia_sample.csv</code> (columns <code>name,parallax_mas,g_mag,bp_rp</code>) and skip any row with <code>parallax_mas &lt;= 0</code>.",
        "Compute NumPy arrays <code>bp_rp</code> and <code>M_G</code> (using \\(d_{\\text{pc}} = 1000 / p\\) and \\(M_G = g_{\\text{mag}} - 5\\log_{10}(d_{\\text{pc}}/10)\\)).",
        "Define <code>summary_counts(bp_rp, M_G)</code> returning <code>(n_giants, n_white_dwarfs)</code> as Python <code>int</code>s: giants satisfy <code>bp_rp &gt; 1.0</code> and <code>M_G &lt; 2.0</code>; white dwarfs satisfy <code>bp_rp &lt; 0.6</code> and <code>M_G &gt; 10.0</code>.",
        "Draw a scatter plot of <code>M_G</code> vs. <code>bp_rp</code> with an inverted y-axis and labeled axes, and print <code>Giants: &lt;g&gt;, White dwarfs: &lt;wd&gt;</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { kind: "format", output: "Giants: <n_giants>, White dwarfs: <n_white_dwarfs>\n(plus an inverted-y H-R diagram in the Plot tab)" }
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
        "Filter <code>if plx &gt; 0:</code> while reading <code>csv.DictReader</code>, then convert the collected lists to NumPy arrays before computing <code>d_pc</code> and <code>M_G</code>.",
        "In <code>summary_counts</code>, count with NumPy boolean masks: <code>int(np.sum((bp_rp &gt; 1.0) &amp; (M_G &lt; 2.0)))</code> and <code>int(np.sum((bp_rp &lt; 0.6) &amp; (M_G &gt; 10.0)))</code>.",
        "Color dots from blue to red using <code>ax.scatter(bp_rp, M_G, c=bp_rp, cmap=\"coolwarm\")</code>, then call <code>ax.invert_yaxis()</code> and set x/y labels."
      ],
      solution: {
        code: "import csv\nimport numpy as np\nimport matplotlib.pyplot as plt\n\n\ndef summary_counts(bp_rp, M_G):\n    bp_rp = np.asarray(bp_rp, dtype=float)\n    M_G = np.asarray(M_G, dtype=float)\n    giants = int(np.sum((bp_rp > 1.0) & (M_G < 2.0)))\n    white_dwarfs = int(np.sum((bp_rp < 0.6) & (M_G > 10.0)))\n    return (giants, white_dwarfs)\n\n\nplx_list, g_list, color_list = [], [], []\nwith open(\"gaia_sample.csv\", encoding=\"utf-8\") as f:\n    for row in csv.DictReader(f):\n        plx = float(row[\"parallax_mas\"])\n        if plx <= 0:\n            continue\n        plx_list.append(plx)\n        g_list.append(float(row[\"g_mag\"]))\n        color_list.append(float(row[\"bp_rp\"]))\n\nd_pc = 1000.0 / np.array(plx_list)\nM_G = np.array(g_list) - 5.0 * np.log10(d_pc / 10.0)\nbp_rp = np.array(color_list)\n\ngiants, wds = summary_counts(bp_rp, M_G)\nprint(f\"Giants: {giants}, White dwarfs: {wds}\")\n\nfig, ax = plt.subplots(figsize=(6, 4.2))\nax.scatter(bp_rp, M_G, c=bp_rp, cmap=\"coolwarm\", s=55, edgecolors=\"#222\", linewidths=0.5)\nax.invert_yaxis()\nax.set_xlabel(\"Color index (BP - RP)\")\nax.set_ylabel(\"Absolute magnitude M_G\")\nax.set_title(\"Gaia-Style Hertzsprung-Russell Diagram\")\nax.grid(True, alpha=0.3)",
        explain: [
          "Inverting the y-axis puts luminous giants at top-right and faint white dwarfs at bottom-left."
        ]
      },
      sampleFiles: {
        "gaia_sample.csv": "name,parallax_mas,g_mag,bp_rp\nSirius A,379.21,-1.09,0.00\nSirius B,379.21,8.52,-0.03\nProcyon B,284.56,10.70,0.45\nVega,130.23,0.03,0.00\nAltair,194.95,0.76,0.29\nSun-like,100.00,4.67,0.82\nAlpha Cen B,747.10,1.10,1.05\nBarnard,546.98,8.19,2.83\nProxima,768.07,8.98,3.80\nArcturus,88.83,-0.31,1.43\nAldebaran,48.94,0.42,1.85\nBetelgeuse,5.95,-0.55,2.20\nPollux,96.54,0.92,1.18\nBadRow,-1.20,12.0,1.0\n"
      }
    },
    variant: {
      title: "Exoplanet Transit Depth & Radius",
      prompt: "When a planet of radius \\(R_p\\) crosses a star of radius \\(R_*\\), the blocked light fraction equals the ratio of disk areas: $$\\delta = \\frac{\\pi R_p^2}{\\pi R_*^2} = \\left(\\frac{R_p}{R_*}\\right)^2$$ Deduce \\(R_p\\) from brightness measurements (<strong>photometry</strong>).",
      specs: [
        "Define <code>measure_planet_radius(time_hr, flux, r_star_rearth=109.1)</code>.",
        "Estimate out-of-transit flux as the <strong>median</strong> (middle sorted value, robust to noise spikes) where \\(|t| &gt; 2.0\\) hr, and in-transit flux as the median where \\(|t| &lt; 1.0\\) hr.",
        "Return \\(R_* \\sqrt{1 - f_{\\text{in}}/f_{\\text{out}}}\\) as a Python <code>float</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { kind: "contract", input: "measure_planet_radius(time_hr, flux, r_star_rearth=109.1)", output: "float (planet radius in Earth radii)" }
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
        "Use <code>np.median(f[np.abs(t) &gt; 2.0])</code> and <code>np.median(f[np.abs(t) &lt; 1.0])</code>."
      ],
      solution: {
        code: "import numpy as np\n\n\ndef measure_planet_radius(time_hr, flux, r_star_rearth=109.1):\n    t = np.asarray(time_hr, dtype=float)\n    f = np.asarray(flux, dtype=float)\n    f_out = np.median(f[np.abs(t) > 2.0])\n    f_in = np.median(f[np.abs(t) < 1.0])\n    depth = 1.0 - (f_in / f_out)\n    return float(r_star_rearth * np.sqrt(depth))",
        explain: [
          "Medians ignore isolated photometry glitches that would distort a plain average."
        ]
      },
      sampleFiles: {
        "transit.csv": "time_hr,flux\n-3.0,1.0002\n-2.5,0.9998\n-2.2,1.0001\n-1.5,0.9950\n-0.8,0.9901\n-0.4,0.9899\n0.0,0.9900\n0.4,0.9902\n0.8,0.9898\n1.5,0.9952\n2.2,0.9999\n2.5,1.0003\n3.0,0.9997\n"
      }
    }
  },

  /* ================================================================== PART B: MULTI-STEP OPEN PROJECTS */

  /* ------------------------------------------------------------------ 1.10 */
  {
    id: "s3-1.10",
    chapterId: "track-science",
    number: "1.10",
    title: "Project 1: Thermal Cooling Curve Pipeline",
    isMiniProgram: true,
    pin: "<code>curve_fit</code> + residuals \\(r_i = T_i - T_{\\text{fit}}(t_i)\\) + 2-panel <code>sharex=True</code> plot",
    body: [
      {
        type: "p",
        html: "Now move from isolated exercises to a real multi-step physics analysis. When you fit an exponential cooling model $$T(t) = T_{\\text{env}} + \\Delta T \\, e^{-k t}$$ to lab data, a curve that looks close by eye can still hide systematic drift."
      },
      {
        type: "p",
        html: "Physicists always inspect the <strong>residuals</strong> \\(r_i = T_i - T_{\\text{fit}}(t_i)\\) in a lower panel below the main fit, along with the root-mean-square (RMS) scatter: $$\\text{RMS} = \\sqrt{\\frac{1}{n}\\sum_{i=1}^n r_i^2}$$ Random noise scatters evenly around zero, while a curved residual pattern reveals physics missing from the model:"
      },
      {
        type: "code",
        code: "import numpy as np\n\nr = np.array([0.3, -0.4, 0.2, -0.1, 0.0])\nrms = np.sqrt(np.mean(r ** 2))\nprint(f\"RMS residual: {rms:.3f} C\")"
      },
      { type: "break" },
      {
        type: "p",
        html: "When your data includes measurement error bars <code>err</code>, pass <code>sigma=err, absolute_sigma=True</code> to <code>curve_fit</code>. Setting <code>sigma</code> weights precise measurements more heavily (by \\(1/\\sigma_i^2\\)), and <code>absolute_sigma=True</code> propagates your actual sensor uncertainties straight into <code>pcov</code>."
      },
      {
        type: "p",
        html: "To stack the fit plot above its residuals on one aligned time axis, call <code>fig, (ax1, ax2) = plt.subplots(2, 1, sharex=True)</code> and draw a zero reference line with <code>ax2.axhline(0, linestyle=\"--\")</code>:"
      },
      {
        type: "table",
        headers: ["Option", "What it does"],
        rows: [
          ["sigma=err", "Weights each point by 1 / err^2 during least-squares fitting"],
          ["absolute_sigma=True", "Computes parameter uncertainties directly from your real error bars"],
          ["plt.subplots(2, 1, sharex=True)", "Stacks two panels sharing the same horizontal axis"],
          ["ax2.axhline(0, linestyle='--')" , "Draws a horizontal zero-residual reference line"]
        ]
      }
    ],
    task: {
      title: "Cooling Curve Fit & Residual Diagnostics",
      prompt: "Build a complete three-step analysis pipeline on the preloaded synthetic dataset <code>cooling_lab.csv</code> (room temperature \\(T_{\\text{env}} = 21.5^\\circ\\text{C}\\)): load the CSV, fit the cooling law with uncertainties and RMS residual, and draw a 2-panel diagnostic figure.",
      specs: [
        "Step 1 — Define <code>load_cooling_csv(path)</code> reading <code>time_min,temp_c,err_c</code> into three 1D float NumPy arrays <code>(t, T, err)</code>.",
        "Step 2 — Define <code>analyze_cooling(t, T, err, T_env=21.5)</code> fitting \\(T(t) = T_{\\text{env}} + \\Delta T\\,e^{-k t}\\) with <code>curve_fit(..., sigma=err, absolute_sigma=True)</code> and returning a dict with keys <code>\"dT\"</code>, <code>\"k\"</code>, <code>\"dT_err\"</code>, <code>\"k_err\"</code>, and <code>\"rms\"</code> (all Python <code>float</code>s).",
        "Step 3 — At script level, analyze <code>cooling_lab.csv</code> and create a 2-row shared-x figure: top panel shows error bars plus smooth fitted curve; bottom panel shows residuals vs. time with a horizontal zero line (<code>ax2.axhline(0, ...)</code>)."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { kind: "format", output: 'analyze_cooling(t, T, err, T_env=21.5) -> {"dT": float, "k": float, "dT_err": float, "k_err": float, "rms": float}\n(plus a 2-panel fit + residual plot in the Plot tab)' }
      ],
      tests: [
        {
          label: "Loads CSV, fits cooling parameters accurately, and draws 2-panel fit + residual figure",
          files: {
            "cooling_lab.csv": "time_min,temp_c,err_c\n0,83.8,0.5\n1,75.1,0.5\n2,68.2,0.5\n3,61.6,0.5\n4,56.3,0.5\n5,51.4,0.5\n6,47.5,0.5\n8,41.1,0.5\n10,36.2,0.5\n12,32.4,0.5\n15,28.6,0.5\n"
          },
          testCode: "import matplotlib.pyplot as plt\nt, T, err = load_cooling_csv('cooling_lab.csv')\nstats = analyze_cooling(t, T, err, 21.5)\nfnums = plt.get_fignums()\naxes = plt.figure(fnums[-1]).axes if fnums else []\nok_stats = (60.0 < stats['dT'] < 64.0 and 0.13 < stats['k'] < 0.16 and stats['k_err'] > 0 and 0.0 <= stats['rms'] < 1.0)\nok_plot = (len(axes) == 2 and len(axes[0].containers) >= 1 and len(axes[0].lines) >= 1 and bool(axes[1].get_xlabel().strip()))\n_result = bool(ok_stats and ok_plot)\nif not ok_stats: _fail_reason = f'Unexpected fit stats: {stats}'\nelif not ok_plot: _fail_reason = 'Create a 2-panel plot (fit with errorbars on top, residuals on bottom with xlabel).'",
          expectedReturn: true
        }
      ],
      astConstraints: [
        { kind: "require_call", name: "curve_fit", message: "Use curve_fit() to estimate cooling parameters." }
      ],
      hints: [
        "Pass <code>sigma=err, absolute_sigma=True</code> to <code>curve_fit</code> so measurement uncertainties propagate accurately into <code>pcov</code>.",
        "Compute residuals with <code>res = T - model(t, *popt)</code> and <code>rms = float(np.sqrt(np.mean(res ** 2)))</code>.",
        "Plot residuals on <code>ax2</code> with <code>ax2.errorbar(t, res, yerr=err, fmt=\"o\")</code> and <code>ax2.axhline(0, linestyle=\"--\")</code>."
      ],
      solution: {
        code: "import csv\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom scipy.optimize import curve_fit\n\n\ndef load_cooling_csv(path):\n    t, T, err = [], [], []\n    with open(path, encoding=\"utf-8\", newline=\"\") as f:\n        for row in csv.DictReader(f):\n            t.append(float(row[\"time_min\"]))\n            T.append(float(row[\"temp_c\"]))\n            err.append(float(row[\"err_c\"]))\n    return np.array(t), np.array(T), np.array(err)\n\n\ndef analyze_cooling(t, T, err, T_env=21.5):\n    def model(time, dT, k):\n        return T_env + dT * np.exp(-k * time)\n    popt, pcov = curve_fit(\n        model, t, T, p0=[float(T[0] - T_env), 0.1],\n        sigma=err, absolute_sigma=True,\n    )\n    perr = np.sqrt(np.diag(pcov))\n    res = T - model(t, *popt)\n    rms = float(np.sqrt(np.mean(res ** 2)))\n    return {\n        \"dT\": float(popt[0]),\n        \"k\": float(popt[1]),\n        \"dT_err\": float(perr[0]),\n        \"k_err\": float(perr[1]),\n        \"rms\": rms,\n    }\n\n\nt, T, err = load_cooling_csv(\"cooling_lab.csv\")\nstats = analyze_cooling(t, T, err, 21.5)\nprint(f\"dT = {stats['dT']:.2f} +/- {stats['dT_err']:.2f} C\")\nprint(f\"k  = {stats['k']:.4f} +/- {stats['k_err']:.4f} /min | RMS = {stats['rms']:.3f} C\")\n\nt_smooth = np.linspace(t.min(), t.max(), 120)\nT_fit = 21.5 + stats[\"dT\"] * np.exp(-stats[\"k\"] * t_smooth)\nres = T - (21.5 + stats[\"dT\"] * np.exp(-stats[\"k\"] * t))\n\nfig, (ax1, ax2) = plt.subplots(2, 1, sharex=True, figsize=(6, 4.6), gridspec_kw={\"height_ratios\": [2.2, 1]})\nax1.errorbar(t, T, yerr=err, fmt=\"o\", capsize=3, label=\"Measured\")\nax1.plot(t_smooth, T_fit, label=\"Exponential fit\")\nax1.set_ylabel(\"Temperature (C)\")\nax1.set_title(\"Thermal Cooling Fit & Residuals\")\nax1.grid(True, alpha=0.3)\nax1.legend()\n\nax2.axhline(0, color=\"#666\", linestyle=\"--\", linewidth=1)\nax2.errorbar(t, res, yerr=err, fmt=\"o\", capsize=3)\nax2.set_xlabel(\"Time (min)\")\nax2.set_ylabel(\"Residual (C)\")\nax2.grid(True, alpha=0.3)",
        explain: [
          "Weighting by measurement error bars and checking the residual panel confirms whether the exponential model matches the data within uncertainty."
        ]
      },
      sampleFiles: {
        "cooling_lab.csv": "time_min,temp_c,err_c\n0,83.8,0.5\n1,75.1,0.5\n2,68.2,0.5\n3,61.6,0.5\n4,56.3,0.5\n5,51.4,0.5\n6,47.5,0.5\n8,41.1,0.5\n10,36.2,0.5\n12,32.4,0.5\n15,28.6,0.5\n"
      },
      openExploration: {
        title: "Design Your Own Follow-Up Experiments",
        intro: "Once your automated checks pass, experiment directly in the editor and watch how the Plot tab responds:",
        prompts: [
          "Drop the last 4 measurements (keeping only \\(t \\le 5\\,\\text{min}\\)). How much does the \\(1\\sigma\\) uncertainty <code>k_err</code> grow, and why?",
          "Compare nonlinear <code>curve_fit</code> against fitting a straight line to \\(\\ln(T - T_{\\text{env}})\\) vs. \\(t\\). Which approach handles points near room temperature better?",
          "Add a slight slow drift to \\(T_{\\text{env}}\\) (e.g. room warming by \\(0.1^\\circ\\text{C/min}\\)) and inspect the shape it creates in the residual panel."
        ]
      }
    },
    variant: null
  },

  /* ------------------------------------------------------------------ 1.11 */
  {
    id: "s3-1.11",
    chapterId: "track-science",
    number: "1.11",
    title: "Project 2: Acoustic FFT Spectrum Analyzer",
    isMiniProgram: true,
    pin: "<code>freqs = np.fft.rfftfreq(N, d=1/fs)</code> · <code>amps = 2 * np.abs(np.fft.rfft(y)) / N</code>",
    body: [
      {
        type: "p",
        html: "A sound recording is a time series of air-pressure samples \\(y[n]\\) captured at a sampling rate \\(f_s\\) (samples per second). Looking only at the waveform hides which musical or physical frequencies are vibrating inside it."
      },
      {
        type: "p",
        html: "The <strong>Discrete Fourier Transform (DFT)</strong> breaks an \\(N\\)-point signal into pure sine and cosine waves at discrete frequencies. NumPy's <code>np.fft.rfft(y)</code> (<em>Real-input Fast Fourier Transform</em>, keeping only non-negative frequencies of a real signal) computes that spectrum in \\(O(N\\log N)\\) time:"
      },
      {
        type: "code",
        code: "import numpy as np\n\nfs = 4000.0                           # 4000 samples/second\nt = np.arange(0, 0.5, 1.0 / fs)       # 0.5 s -> N = 2000 samples\ny = 1.0 * np.sin(2 * np.pi * 220 * t) + 0.4 * np.sin(2 * np.pi * 660 * t)\n\nfreqs = np.fft.rfftfreq(len(y), d=1.0 / fs)\namps = 2.0 * np.abs(np.fft.rfft(y)) / len(y)\npeak_f = freqs[np.argmax(amps)]\nprint(f\"Dominant frequency: {peak_f:.1f} Hz (amp {amps.max():.2f})\")"
      },
      { type: "break" },
      {
        type: "p",
        html: "Two details in that formula deserve a plain explanation. First, each bin returned by <code>rfft(y)</code> stores both the cosine weight \\(a\\) and sine weight \\(b\\) packed into one complex number (capturing both strength and timing offset). Calling <code>np.abs(...)</code> computes \\(\\sqrt{a^2 + b^2}\\), giving a plain positive strength."
      },
      {
        type: "p",
        html: "Second, <code>rfft</code> sums across all \\(N\\) samples and keeps only positive frequencies, so multiplying by \\(2/N\\) recovers each sine wave's exact amplitude \\(A_k\\). Meanwhile <code>rfftfreq(N, d=1/fs)</code> returns the matching frequencies up to the <strong>Nyquist limit</strong> \\(f_s / 2\\)—the highest frequency measurable with at least 2 samples per cycle:"
      },
      {
        type: "table",
        headers: ["Quantity", "Formula / Call", "Meaning"],
        rows: [
          ["Frequency axis", "np.fft.rfftfreq(N, d=1/fs)", "Bin frequencies in Hz from 0 up to fs / 2 (spaced by fs / N)"],
          ["Amplitude", "2 * np.abs(np.fft.rfft(y)) / N", "Recovers peak amplitude A_k of each A_k sin(2*pi*f_k*t) component"],
          ["Nyquist limit", "f_max = fs / 2", "Higher tones fold back as false ghost peaks (aliasing)"]
        ]
      }
    ],
    task: {
      title: "Synthesize & Analyze a Multi-Harmonic Acoustic Signal",
      prompt: "Build an acoustic spectrum analyzer: synthesize a clean multi-harmonic signal, extract its strongest frequency peaks with <code>np.fft.rfft</code>, and plot the time waveform above the frequency spectrum.",
      specs: [
        "Step 1 — Define <code>synthesize_tone(duration_s, fs, components)</code> where <code>components</code> is a list of <code>(freq_hz, amplitude)</code> tuples. Return <code>(t, y)</code> with \\(t = 0, \\tfrac{1}{f_s}, \\dots\\) and \\(y(t) = \\sum A_k \\sin(2\\pi f_k t)\\).",
        "Step 2 — Define <code>find_peaks_fft(y, fs, min_amp=0.1)</code> returning a list of <code>(freq_hz, amp)</code> tuples (Python <code>float</code>s, sorted by descending amplitude) for every local maximum in the single-sided amplitude spectrum \\(\\frac{2}{N}|\\text{rfft}(y)|\\) whose amplitude is at least <code>min_amp</code>.",
        "Step 3 — At script level, synthesize a 0.5 s signal at \\(f_s = 4000\\,\\text{Hz}\\) with harmonics <code>[(440, 1.0), (880, 0.5), (1320, 0.25)]</code>, print the detected peaks, and plot the first 20 ms of waveform on top and the spectrum (0–2000 Hz) on the bottom."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { kind: "contract", input: "find_peaks_fft(y, fs, min_amp=0.1)", output: "[(freq_hz: float, amp: float), ...] (sorted by descending amp)\n(plus a 2-panel waveform + spectrum plot in the Plot tab)" }
      ],
      tests: [
        {
          label: "Recovers fundamental and overtones accurately and draws 2-panel waveform + spectrum",
          testCode: "import matplotlib.pyplot as plt\nt, y = synthesize_tone(0.5, 4000.0, [(300, 1.2), (900, 0.45)])\npeaks = find_peaks_fft(y, 4000.0, 0.2)\nfnums = plt.get_fignums()\naxes = plt.figure(fnums[-1]).axes if fnums else []\nok_peaks = (len(peaks) == 2 and abs(peaks[0][0] - 300.0) < 3.0 and abs(peaks[0][1] - 1.2) < 0.05 and abs(peaks[1][0] - 900.0) < 3.0)\nok_plot = (len(axes) == 2 and all(len(a.lines) >= 1 and a.get_ylabel().strip() for a in axes))\n_result = bool(ok_peaks and ok_plot)\nif not ok_peaks: _fail_reason = f'Expected peaks near 300 Hz and 900 Hz, got {peaks}'\nelif not ok_plot: _fail_reason = 'Plot both waveform and frequency spectrum in a 2-panel figure.'",
          expectedReturn: true
        }
      ],
      astConstraints: [
        { kind: "require_call", name: "rfft", message: "Use np.fft.rfft() to compute the frequency spectrum." }
      ],
      hints: [
        "Step 1 — Build the time grid with <code>t = np.arange(0.0, duration_s, 1.0 / fs)</code>, start <code>y = np.zeros_like(t)</code>, and add <code>amp * np.sin(2.0 * np.pi * freq * t)</code> for each component.",
        "Step 2 — A bin index <code>i</code> (from <code>1</code> to <code>len(amps) - 2</code>) is a local peak when <code>amps[i] &gt; amps[i - 1]</code> and <code>amps[i] &gt;= amps[i + 1]</code> and <code>amps[i] &gt;= min_amp</code>.",
        "Step 3 — Sort detected <code>(float(freqs[i]), float(amps[i]))</code> pairs with <code>key=lambda p: -p[1]</code>, and plot the first 80 samples (20 ms at 4000 Hz) above the spectrum."
      ],
      solution: {
        code: "import numpy as np\nimport matplotlib.pyplot as plt\n\n\ndef synthesize_tone(duration_s, fs, components):\n    t = np.arange(0.0, duration_s, 1.0 / fs)\n    y = np.zeros_like(t)\n    for freq, amp in components:\n        y += amp * np.sin(2.0 * np.pi * freq * t)\n    return t, y\n\n\ndef find_peaks_fft(y, fs, min_amp=0.1):\n    arr = np.asarray(y, dtype=float)\n    n = len(arr)\n    freqs = np.fft.rfftfreq(n, d=1.0 / fs)\n    amps = 2.0 * np.abs(np.fft.rfft(arr)) / n\n    peaks = []\n    for i in range(1, len(amps) - 1):\n        if amps[i] >= min_amp and amps[i] > amps[i - 1] and amps[i] >= amps[i + 1]:\n            peaks.append((float(freqs[i]), float(amps[i])))\n    return sorted(peaks, key=lambda p: -p[1])\n\n\nt, y = synthesize_tone(0.5, 4000.0, [(440, 1.0), (880, 0.5), (1320, 0.25)])\npeaks = find_peaks_fft(y, 4000.0, 0.1)\nprint(\"Detected peaks (Hz, amp):\", [(round(f, 1), round(a, 2)) for f, a in peaks])\n\nfreqs = np.fft.rfftfreq(len(y), d=1.0 / 4000.0)\namps = 2.0 * np.abs(np.fft.rfft(y)) / len(y)\n\nfig, (ax1, ax2) = plt.subplots(2, 1, figsize=(6, 4.6))\nax1.plot(t[:80] * 1000, y[:80])\nax1.set_xlabel(\"Time (ms)\")\nax1.set_ylabel(\"Amplitude\")\nax1.set_title(\"Synthesized Waveform & FFT Spectrum\")\nax1.grid(True, alpha=0.3)\n\nax2.plot(freqs, amps)\nax2.set_xlim(0, 2000)\nax2.set_xlabel(\"Frequency (Hz)\")\nax2.set_ylabel(\"Amplitude\")\nax2.grid(True, alpha=0.3)",
        explain: [
          "The FFT converts a complex superposed waveform into sharp spikes at the exact underlying harmonic frequencies."
        ]
      },
      openExploration: {
        title: "Explore Spectral Leakage, Windowing & Aliasing",
        intro: "Modify the script freely and observe the Plot tab:",
        prompts: [
          "Change 440 Hz to 441.3 Hz (no longer an exact FFT bin multiple). Watch how the sharp spike spreads into side lobes (<strong>spectral leakage</strong>), then multiply <code>y</code> by a Hann window <code>np.hanning(len(y))</code> before calling <code>rfft</code>.",
          "Add a tone at 2600 Hz while keeping \\(f_s = 4000\\,\\text{Hz}\\) (above the 2000 Hz Nyquist limit). Where does the ghost peak appear in the spectrum, and why?",
          "Add random Gaussian noise with <code>np.random.default_rng(0).normal(0, 0.5, len(y))</code>—even when the time waveform looks messy, can the FFT still recover all three harmonics?"
        ]
      }
    },
    variant: null
  },

  /* ------------------------------------------------------------------ 1.12 */
  {
    id: "s3-1.12",
    chapterId: "track-science",
    number: "1.12",
    title: "Project 3: Stellar Fusion Gamow Window",
    isMiniProgram: true,
    pin: "\\(G(E,T) = \\exp(-E/k_BT - \\sqrt{E_G/E})\\) · \\(E_0 = (\\tfrac{1}{2}k_BT\\sqrt{E_G})^{2/3}\\)",
    body: [
      {
        type: "p",
        html: "Inside a star's core at \\(T \\approx 15\\,\\text{MK}\\), the typical thermal energy \\(k_B T \\approx 1.3\\,\\text{keV}\\) is far too small to push two positively charged protons over their electrostatic repulsion barrier."
      },
      {
        type: "p",
        html: "Fusion happens through the tug-of-war of two steep exponentials: the Maxwell–Boltzmann distribution of fast particles falls off as \\(e^{-E / k_B T}\\), while quantum tunneling probability rises sharply as \\(e^{-\\sqrt{E_G / E}}\\) (where \\(E_G\\) is the reaction's Gamow energy scale)."
      },
      {
        type: "code",
        code: "import numpy as np\n\nkB = 0.086173    # keV per million Kelvin (MK)\nT = 15.0         # Solar core temperature (MK)\nE_G = 493.0      # p-p chain Gamow energy (keV)\nE0 = (0.5 * kB * T * np.sqrt(E_G)) ** (2.0 / 3.0)\nprint(f\"Thermal kB*T = {kB * T:.2f} keV | Gamow peak E0 = {E0:.2f} keV\")"
      },
      { type: "break" },
      {
        type: "p",
        html: "Multiplying those two factors produces a sharp peak—the <strong>Gamow window</strong>—where nearly all fusion occurs: $$G(E, T) = \\exp\\!\\left(-\\frac{E}{k_B T} - \\sqrt{\\frac{E_G}{E}}\\right), \\qquad E_0 = \\left(\\frac{1}{2}\\,k_B T\\,\\sqrt{E_G}\\right)^{2/3}$$ Setting \\(\\frac{d}{dE}(-E/k_BT - \\sqrt{E_G/E}) = 0\\) yields \\(E_0\\) directly."
      },
      {
        type: "p",
        html: "Watch two numerical traps when integrating \\(\\int_0^\\infty G(E, T)\\,dE\\) with <code>quad</code>. Evaluating \\(\\sqrt{E_G / E}\\) right at \\(E = 0\\) divides by zero, so start just above zero (such as <code>1e-6</code>). Also, because the peak near \\(E_0\\) is narrow and tiny, passing <code>points=[E0]</code> (or capping the upper bound at <code>20 * E0</code>) stops <code>quad</code> from stepping right over it:"
      },
      {
        type: "table",
        headers: ["Trap", "What goes wrong", "Fix"],
        rows: [
          ["Lower limit E = 0", "E_G / 0 triggers ZeroDivisionError", "Integrate starting at E = 1e-6 keV"],
          ["Blind [0, np.inf] interval", "Adaptive sampler can step right past a narrow 1e-6 peak", "Pass points=[E0] and integrate up to ~20 * E0"]
        ]
      }
    ],
    task: {
      title: "Simulate & Integrate the Stellar Gamow Window",
      prompt: "Build a Gamow-window simulation using NumPy, SciPy integration, and Matplotlib to compute peak fusion energies, integrate total reaction factors, and visualize how temperature shifts the fusion window.",
      specs: [
        "Use Boltzmann constant <code>KB_KEV_MK = 0.086173</code> (keV/MK).",
        "Step 1 — Define <code>gamow_integrand(E_keV, T_MK, E_G_keV)</code> returning \\(\\exp(-E / (k_B T) - \\sqrt{E_G / E})\\) for scalar or NumPy array <code>E_keV &gt; 0</code>.",
        "Step 2 — Define <code>gamow_peak_and_area(T_MK, E_G_keV)</code> returning <code>(E0_keV, total_area)</code> as Python <code>float</code>s, where <code>E0_keV</code> is the analytic peak energy and <code>total_area</code> is \\(\\int_0^\\infty G(E, T)\\,dE\\) integrated numerically with <code>scipy.integrate.quad</code>.",
        "Step 3 — At script level, plot normalized Gamow curves \\(G(E, T) / G(E_0, T)\\) over \\(E \\in [0.5, 25]\\,\\text{keV}\\) for the p–p reaction (\\(E_G = 493\\,\\text{keV}\\)) at \\(T = 15\\,\\text{MK}\\) and \\(T = 25\\,\\text{MK}\\) on one labeled figure with a legend."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { kind: "contract", input: "gamow_peak_and_area(T_MK, E_G_keV)", output: "(E0_keV: float, total_area: float)\n(plus a 2-temperature normalized Gamow window plot in the Plot tab)" }
      ],
      tests: [
        {
          label: "Computes solar p-p Gamow peak, rate area, and draws 2-temperature comparison plot",
          testCode: "import matplotlib.pyplot as plt\ne15, a15 = gamow_peak_and_area(15.0, 493.0)\ne25, a25 = gamow_peak_and_area(25.0, 493.0)\nfnums = plt.get_fignums()\nax = plt.figure(fnums[-1]).axes[0] if fnums else None\nok_phys = (5.8 < e15 < 6.0 and 8.0 < e25 < 8.5 and a25 > 10 * a15 and a15 > 0)\nok_plot = bool(ax and len(ax.lines) >= 2 and ax.get_legend() is not None and ax.get_xlabel().strip())\n_result = bool(ok_phys and ok_plot)\nif not ok_phys: _fail_reason = f'Check E0 and integral: T=15 -> ({e15}, {a15}), T=25 -> ({e25}, {a25})'\nelif not ok_plot: _fail_reason = 'Plot both T=15 MK and T=25 MK normalized Gamow windows with labels and legend.'",
          expectedReturn: true
        }
      ],
      astConstraints: [
        { kind: "require_call", name: "quad", message: "Integrate the Gamow window numerically with quad()." }
      ],
      hints: [
        "Step 1 — Convert <code>E = np.asarray(E_keV, dtype=float)</code> inside <code>gamow_integrand</code> so the exact same formula works for both scalars and NumPy arrays.",
        "Step 2 — Compute <code>E0 = float((0.5 * KB_KEV_MK * T_MK * np.sqrt(E_G_keV)) ** (2.0 / 3.0))</code>, then integrate from <code>1e-6</code> to <code>20.0 * E0</code> with <code>points=[E0]</code>.",
        "Step 3 — Normalize each plotted curve by dividing <code>gamow_integrand(E_grid, T, 493.0)</code> by <code>gamow_integrand(E0, T, 493.0)</code> so both temperatures share the vertical scale <code>[0, 1]</code>."
      ],
      solution: {
        code: "import numpy as np\nimport matplotlib.pyplot as plt\nfrom scipy.integrate import quad\n\nKB_KEV_MK = 0.086173\n\n\ndef gamow_integrand(E_keV, T_MK, E_G_keV):\n    E = np.asarray(E_keV, dtype=float)\n    return np.exp(-E / (KB_KEV_MK * T_MK) - np.sqrt(E_G_keV / E))\n\n\ndef gamow_peak_and_area(T_MK, E_G_keV):\n    E0 = float((0.5 * KB_KEV_MK * T_MK * np.sqrt(E_G_keV)) ** (2.0 / 3.0))\n    area, _ = quad(lambda E: float(gamow_integrand(E, T_MK, E_G_keV)), 1e-6, 20.0 * E0, points=[E0])\n    return (E0, float(area))\n\n\nE_grid = np.linspace(0.5, 25.0, 400)\nfig, ax = plt.subplots(figsize=(6, 3.6))\nfor T in (15.0, 25.0):\n    E0, area = gamow_peak_and_area(T, 493.0)\n    curve = gamow_integrand(E_grid, T, 493.0) / gamow_integrand(E0, T, 493.0)\n    ax.plot(E_grid, curve, label=f\"T = {T:.0f} MK (E0 = {E0:.2f} keV)\")\n    print(f\"T = {T:.0f} MK -> E0 = {E0:.2f} keV, area = {area:.3e}\")\n\nax.set_xlabel(\"Collision Energy E (keV)\")\nax.set_ylabel(\"Normalized Gamow Factor\")\nax.set_title(\"Stellar p-p Gamow Window Across Core Temperatures\")\nax.grid(True, alpha=0.3)\nax.legend()",
        explain: [
          "Passing <code>points=[E0]</code> guides <code>quad</code> directly to the narrow fusion peak so the numerical integral stays accurate even when the integrand is \\(\\sim 10^{-6}\\)."
        ]
      },
      openExploration: {
        title: "Compare the p–p Chain vs. the CNO Cycle",
        intro: "Extend your code to investigate stellar astrophysics directly:",
        prompts: [
          "Compute the temperature sensitivity exponent \\(\\nu = \\frac{\\ln(A(T_2)/A(T_1))}{\\ln(T_2/T_1)}\\) near \\(15\\,\\text{MK}\\) for p–p (\\(E_G = 493\\,\\text{keV}\\)) versus CNO p–\\(^{14}\\text{N}\\) fusion (\\(E_G \\approx 45\\,000\\,\\text{keV}\\)). Why is CNO far more sensitive to temperature?",
          "Multiply each integral by a relative reaction-rate scale factor so CNO equals p–p around \\(T \\approx 17\\text{–}18\\,\\text{MK}\\), and plot both reaction rates vs. temperature on a log-y axis (<code>ax.set_yscale(\"log\")</code>) to visualize the p–p/CNO crossover."
        ]
      }
    },
    variant: null
  }
];
