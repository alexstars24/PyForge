/* Stage 3 · Track 1: Math, Physics & Astrophysics (s3-1.1 to s3-1.8) */

export const S3_SCIENCE_LESSONS = [
  {
    id: "s3-1.1",
    chapterId: "track-science",
    number: "1.1",
    title: "NumPy Arrays & Vectorization",
    pin: "<code>import numpy as np</code> · <code>np.array([...])</code> · <code>np.linspace(a, b, n)</code> · <code>arr[arr &gt; 0]</code>",
    body: [
      {
        type: "p",
        html: "<strong>Why NumPy instead of Python lists?</strong> In Python, <code>[1, 2, 3] * 2</code> repeats the list instead of doubling each number, so doing physics math on 10,000 data points requires slow Python loops. A <strong>NumPy array</strong> (<code>ndarray</code>) stores numbers tightly in memory and applies math to every element at once (<strong>vectorization</strong>)."
      },
      {
        type: "code",
        code: "import numpy as np\n\nt = np.linspace(0, 4, 5)   # 5 evenly spaced points from 0 to 4\ng = 9.81\ny = 0.5 * g * t ** 2       # free-fall distance at every time t\nprint(\"t:\", t)\nprint(\"y:\", np.round(y, 2))"
      },
      { type: "break" },
      {
        type: "p",
        html: "<strong>Boolean masking</strong> lets you filter an array without loops. Comparing an array (<code>temps &gt; 20</code>) returns a boolean array of <code>True</code>/<code>False</code> values; indexing with that mask keeps only the <code>True</code> entries. Built-in summaries like <code>arr.mean()</code>, <code>arr.std()</code>, and <code>np.argmax(arr)</code> work across the whole array:"
      },
      {
        type: "code",
        code: "import numpy as np\n\nspeeds = np.array([12.0, 18.5, 9.2, 24.0, 15.3])\nfast = speeds[speeds >= 15.0]\nprint(\"Fast:\", fast)\nprint(\"Mean:\", round(float(fast.mean()), 2), \"Max index:\", int(np.argmax(speeds)))"
      },
      { type: "break" },
      {
        type: "p",
        html: "Check how element-wise operations behave when two NumPy arrays are combined:"
      },
      {
        type: "predict",
        question: "What does this print?",
        code: "import numpy as np\na = np.array([1, 2, 3])\nb = np.array([10, 20, 30])\nprint(a * b + 1)",
        options: ["[11 21 31]", "[11 41 91]", "[10 40 90]", "Error"],
        correctIndex: 1,
        explanation: "<code>a * b</code> multiplies element by element (<code>[10, 40, 90]</code>), and <code>+ 1</code> broadcasts across every element to give <code>[11 41 91]</code>."
      }
    ],
    task: {
      title: "Escape Velocities of Planets",
      prompt: "Compute the surface escape velocity <code>v_esc = sqrt(2 * G * M / R)</code> for multiple worlds at once using NumPy vectorization, then filter to worlds exceeding a threshold.",
      specs: [
        "Define <code>escape_velocities(masses_kg, radii_m)</code> using <code>G = 6.6743e-11</code>.",
        "Convert inputs with <code>np.asarray(..., dtype=float)</code> and return a NumPy array of escape velocities in <strong>km/s</strong> (divide m/s by 1000).",
        "Define <code>high_escape_count(masses_kg, radii_m, min_kms)</code> returning the <code>int</code> count of worlds with escape velocity strictly above <code>min_kms</code> using boolean masking (no Python loops)."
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
        "<code>np.sqrt(2 * G * m / r) / 1000</code> computes all escape velocities in one vectorized line.",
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
      prompt: "Write <code>clean_mean(values)</code> that drops any reading more than 2 standard deviations away from the raw mean (<code>|x - mean| &lt;= 2 * std</code>) and returns the mean of the remaining values as a Python <code>float</code>.",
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
        "Use <code>np.abs(arr - mu) &lt;= 2 * sigma</code> to create the boolean mask."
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
    title: "2D Arrays & Linear Algebra",
    pin: "<code>A @ v</code> (matrix multiply) · <code>np.linalg.solve(A, b)</code> · <code>M.mean(axis=0)</code>",
    body: [
      {
        type: "p",
        html: "<strong>Why 2D arrays and matrix operations?</strong> Physics and geometry rely on vectors, coordinate rotations, and systems of linear equations. In NumPy, a 2D array has <code>shape = (rows, cols)</code>. Use <code>axis=0</code> to collapse down each column and <code>axis=1</code> to collapse across each row:"
      },
      {
        type: "code",
        code: "import numpy as np\n\n# 3 trials (rows) x 2 sensors (columns)\ndata = np.array([[20.0, 21.0], [22.0, 23.0], [24.0, 25.0]])\nprint(\"Shape:\", data.shape)\nprint(\"Per sensor (axis=0):\", data.mean(axis=0))\nprint(\"Per trial  (axis=1):\", data.mean(axis=1))"
      },
      { type: "break" },
      {
        type: "p",
        html: "In NumPy, <code>*</code> multiplies element by element, while <code>@</code> performs true matrix/vector multiplication (dot product). To solve a linear system <strong>Ax = b</strong>—like Kirchhoff's circuit equations or static force balance—call <code>np.linalg.solve(A, b)</code> rather than inverting <code>A</code> by hand:"
      },
      {
        type: "code",
        code: "import numpy as np\n\n# Solve: 2x + y = 5  and  x - y = 1\nA = np.array([[2.0, 1.0], [1.0, -1.0]])\nb = np.array([5.0, 1.0])\nx = np.linalg.solve(A, b)\nprint(\"x =\", x, \"Check A@x =\", A @ x)"
      },
      { type: "break" },
      {
        type: "p",
        html: "Verify the difference between <code>axis=0</code> and <code>axis=1</code> on a 2x3 matrix:"
      },
      {
        type: "predict",
        question: "What does this print?",
        code: "import numpy as np\nM = np.array([[1, 2, 3], [4, 5, 6]])\nprint(M.sum(axis=1))",
        options: ["[ 6 15]", "[5 7 9]", "21", "[[6], [15]]"],
        correctIndex: 0,
        explanation: "<code>axis=1</code> sums across columns inside each row: <code>1+2+3 = 6</code> and <code>4+5+6 = 15</code>."
      }
    ],
    task: {
      title: "2D Rotation & Linear Force Balance",
      prompt: "Implement two linear-algebra helpers: rotating a set of 2D vectors by an angle, and solving a 2-cable static tension equilibrium.",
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
          "<code>np.linalg.solve(A, b)</code> solves exact linear systems directly without algebraic substitution errors."
        ]
      }
    },
    variant: {
      title: "Unit Vector & Angle Between Vectors",
      prompt: "Write <code>angle_between_deg(u, v)</code> returning the angle in degrees between two non-zero vectors using <code>u @ v = |u| |v| cos θ</code>.",
      specs: [
        "Define <code>angle_between_deg(u, v)</code> using <code>np.linalg.norm</code> and <code>@</code>.",
        "Clamp the cosine to <code>[-1.0, 1.0]</code> with <code>np.clip</code> before <code>np.arccos</code> to prevent floating-point domain errors.",
        "Return a Python <code>float</code> in degrees."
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
          "Clamping to <code>[-1, 1]</code> guards against values like <code>1.0000000000000002</code> that would otherwise make <code>arccos</code> return <code>nan</code>."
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
        html: "<strong>Why plot data instead of printing numbers?</strong> Trends, curvature, outliers, and model mismatches jump out visually in seconds. In Matplotlib, always start with <code>fig, ax = plt.subplots()</code>: <code>fig</code> is the whole image, and <code>ax</code> is the coordinate axes where you draw curves, set labels with units, and turn on a grid."
      },
      {
        type: "code",
        code: "import numpy as np\nimport matplotlib.pyplot as plt\n\nt = np.linspace(0, 10, 100)\ny = np.exp(-0.3 * t) * np.cos(2 * t)\n\nfig, ax = plt.subplots(figsize=(5.5, 3.2))\nax.plot(t, y, label=\"Damped oscillation\")\nax.set_xlabel(\"Time (s)\")\nax.set_ylabel(\"Displacement (m)\")\nax.set_title(\"Damped Harmonic Oscillator\")\nax.grid(True, alpha=0.3)\nax.legend()"
      },
      { type: "break" },
      {
        type: "p",
        html: "<strong>Real lab measurements always have uncertainty.</strong> Instead of connecting noisy lab points with jagged lines, plot measurements with <code>ax.errorbar(x, y, yerr=dy, fmt=\"o\", capsize=3)</code> and overlay a smooth theoretical curve with <code>ax.plot(...)</code>. Click <strong>Run</strong> below to see the chart render inline:"
      },
      {
        type: "code",
        code: "import numpy as np\nimport matplotlib.pyplot as plt\n\nt_lab = np.array([0, 2, 4, 6, 8])\nT_lab = np.array([82.0, 65.5, 53.0, 44.2, 37.8])\nT_err = np.full_like(T_lab, 1.5)\n\nt_smooth = np.linspace(0, 8, 100)\nT_model = 22.0 + 60.0 * np.exp(-0.165 * t_smooth)\n\nfig, ax = plt.subplots(figsize=(5.5, 3.2))\nax.errorbar(t_lab, T_lab, yerr=T_err, fmt=\"o\", capsize=3, label=\"Lab data\")\nax.plot(t_smooth, T_model, label=\"Newton's cooling model\")\nax.set_xlabel(\"Time (min)\")\nax.set_ylabel(\"Temperature (C)\")\nax.set_title(\"Cooling Curve with Error Bars\")\nax.grid(True, alpha=0.3)\nax.legend()"
      }
    ],
    task: {
      title: "Cooling Curve with Error Bars",
      prompt: "Plot experimental cooling data with vertical error bars alongside a smooth theoretical curve, complete with axis labels, title, and legend. Click <strong>Run</strong> to inspect your chart in the <strong>Plot</strong> tab!",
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
          "Plotting error bars with discrete markers and the model as a continuous line clearly distinguishes raw measurements from theory."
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
          "Stacked shared-axis subplots let you read off immediately that <code>y(t)</code> peaks right where <code>v(t)</code> crosses zero."
        ]
      }
    }
  },

  {
    id: "s3-1.4",
    chapterId: "track-science",
    number: "1.4",
    title: "Numerical Integration & Curve Fitting",
    pin: "<code>scipy.integrate.quad(f, a, b)</code> · <code>trapezoid(y, x)</code> · <code>curve_fit(model, x, y, p0=[...])</code>",
    body: [
      {
        type: "p",
        html: "<strong>Why numerical calculus?</strong> Many real physics integrals—like a Gaussian bell curve or raw sensor readings—have no neat closed-form antiderivative. <code>scipy.integrate.quad(f, a, b)</code> integrates a Python function accurately (returning <code>(value, error_est)</code>), while <code>scipy.integrate.trapezoid(y, x)</code> integrates sampled data arrays:"
      },
      {
        type: "code",
        code: "import numpy as np\nfrom scipy.integrate import quad, trapezoid\n\narea, err = quad(lambda x: np.exp(-x ** 2), -1, 1)\nx = np.linspace(0, np.pi, 200)\napprox_sin = trapezoid(np.sin(x), x)\nprint(f\"Gaussian integral: {area:.6f} (err ~ {err:.1e})\")\nprint(f\"Trapezoid sin(0..pi): {approx_sin:.6f}\")"
      },
      { type: "break" },
      {
        type: "p",
        html: "<strong>Fitting nonlinear models to noisy data:</strong> Linear regression only fits straight lines. <code>scipy.optimize.curve_fit(model, x, y, p0=...)</code> finds the best-fit parameters <code>popt</code> (and covariance matrix <code>pcov</code>, whose diagonal square roots give 1-sigma uncertainties) for any function <code>model(x, a, b, ...)</code>:"
      },
      {
        type: "code",
        code: "import numpy as np\nfrom scipy.optimize import curve_fit\n\ndef decay(t, A, k):\n    return A * np.exp(-k * t)\n\nt = np.array([0.0, 1.0, 2.0, 3.0, 4.0, 5.0])\ny = np.array([10.1, 6.0, 3.7, 2.2, 1.35, 0.82])\npopt, pcov = curve_fit(decay, t, y, p0=[10.0, 0.5])\nperr = np.sqrt(np.diag(pcov))\nprint(f\"A = {popt[0]:.2f} +/- {perr[0]:.2f}, k = {popt[1]:.3f} +/- {perr[1]:.3f}\")"
      }
    ],
    task: {
      title: "Fit Newton's Cooling Constant & Integrate Heat Loss",
      prompt: "Fit an exponential cooling model <code>T(t) = T_env + dT * exp(-k * t)</code> to lab measurements using <code>curve_fit</code>, and compute the numerical work done by a variable force using <code>quad</code>.",
      specs: [
        "Define <code>fit_cooling(t_data, T_data, T_env)</code> that fits <code>T_env + dT * np.exp(-k * t)</code> with <code>curve_fit</code> and returns <code>(float(dT), float(k))</code>.",
        "Define <code>work_done(force_fn, x_start, x_end)</code> that uses <code>scipy.integrate.quad</code> to return the work integral <code>∫ force_fn(x) dx</code> as a Python <code>float</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "work_done(lambda x: 3 * x ** 2, 0, 2)", output: "8.0" }
      ],
      tests: [
        {
          label: "Fits cooling parameters accurately",
          testCode: "import numpy as np\nt = np.linspace(0, 10, 11)\nT = 22.0 + 60.0 * np.exp(-0.25 * t)\ndT, k = fit_cooling(t, T, 22.0)\n_result = (round(dT, 2), round(k, 3))",
          expectedReturnPy: "(60.0, 0.25)"
        },
        {
          label: "Integrates variable force with quad",
          testCode: "_result = work_done(lambda x: 3.0 * x ** 2 + 2.0, 0.0, 2.0)",
          expectedReturn: 12.0,
          floatTol: 1e-5
        }
      ],
      astConstraints: [
        { kind: "require_call", name: "curve_fit", message: "Use scipy.optimize.curve_fit()." },
        { kind: "require_call", name: "quad", message: "Use scipy.integrate.quad()." }
      ],
      hints: [
        "Inside <code>fit_cooling</code>, define a nested <code>def model(t, dT, k): return T_env + dT * np.exp(-k * t)</code> and pass an initial guess like <code>p0=[T_data[0] - T_env, 0.1]</code>.",
        "<code>quad(force_fn, x_start, x_end)[0]</code> returns the integral value."
      ],
      solution: {
        code: "import numpy as np\nfrom scipy.integrate import quad\nfrom scipy.optimize import curve_fit\n\n\ndef fit_cooling(t_data, T_data, T_env):\n    def model(t, dT, k):\n        return T_env + dT * np.exp(-k * t)\n    t_arr = np.asarray(t_data, dtype=float)\n    T_arr = np.asarray(T_data, dtype=float)\n    popt, _ = curve_fit(model, t_arr, T_arr, p0=[float(T_arr[0] - T_env), 0.1])\n    return (float(popt[0]), float(popt[1]))\n\n\ndef work_done(force_fn, x_start, x_end):\n    val, _ = quad(force_fn, x_start, x_end)\n    return float(val)",
        explain: [
          "Supplying a reasonable initial guess <code>p0</code> helps nonlinear least squares converge reliably every time."
        ]
      }
    },
    variant: {
      title: "Distance from Sampled Velocity",
      prompt: "Write <code>distance_traveled(times, speeds)</code> using <code>scipy.integrate.trapezoid</code> to compute total distance from discrete speedometer samples.",
      specs: [
        "Define <code>distance_traveled(times, speeds)</code> returning a Python <code>float</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "distance_traveled([0, 2, 4], [0, 10, 20])", output: "40.0" }
      ],
      tests: [
        {
          label: "Constant acceleration triangle",
          call: "distance_traveled",
          args: [[0, 2, 4], [0, 10, 20]],
          expectedReturn: 40.0,
          floatTol: 1e-5
        },
        {
          label: "Non-uniform time spacing",
          call: "distance_traveled",
          args: [[0, 1, 5], [10, 10, 10]],
          expectedReturn: 50.0,
          floatTol: 1e-5
        }
      ],
      astConstraints: [
        { kind: "require_call", name: "trapezoid", message: "Use scipy.integrate.trapezoid()." }
      ],
      hints: [
        "Notice the argument order: <code>trapezoid(y, x)</code> takes values first and coordinates second."
      ],
      solution: {
        code: "from scipy.integrate import trapezoid\n\n\ndef distance_traveled(times, speeds):\n    return float(trapezoid(speeds, times))",
        explain: [
          "<code>trapezoid(y, x)</code> handles both uniform and non-uniform sample intervals automatically."
        ]
      }
    }
  },

  {
    id: "s3-1.5",
    chapterId: "track-science",
    number: "1.5",
    title: "ODEs: Projectile with Air Drag",
    pin: "<code>solve_ivp(deriv, (t0, tf), y0, events=hit_ground, max_step=0.05)</code>",
    body: [
      {
        type: "p",
        html: "<strong>Why numerical ODE solvers?</strong> With quadratic air drag <code>F_d = -c * |v| * v</code>, Newton's second law couples horizontal and vertical speeds in a way you cannot solve on paper. Any 2nd-order equation splits into a 1st-order state vector: <code>state = [x, y, vx, vy]</code>, whose derivative is <code>[vx, vy, ax, ay]</code>."
      },
      {
        type: "p",
        html: "Pass that derivative function and initial state to <code>scipy.integrate.solve_ivp</code>. An optional <code>event</code> function with <code>event.terminal = True</code> stops integration the instant the projectile hits the ground (<code>y == 0</code>):"
      },
      {
        type: "code",
        code: "import numpy as np\nimport matplotlib.pyplot as plt\nfrom scipy.integrate import solve_ivp\n\ndef simulate(v0, angle_deg, drag_k):\n    g = 9.81\n    rad = np.deg2rad(angle_deg)\n    y0 = [0.0, 0.0, v0 * np.cos(rad), v0 * np.sin(rad)]\n\n    def deriv(t, s):\n        x, y, vx, vy = s\n        speed = np.hypot(vx, vy)\n        return [vx, vy, -drag_k * speed * vx, -g - drag_k * speed * vy]\n\n    def hit_ground(t, s): return s[1]\n    hit_ground.terminal = True\n    hit_ground.direction = -1\n    return solve_ivp(deriv, (0, 20), y0, events=hit_ground, max_step=0.05)\n\nvac = simulate(35, 45, 0.0)\nair = simulate(35, 45, 0.015)\nprint(f\"Vacuum range: {vac.y[0, -1]:.1f} m | With drag: {air.y[0, -1]:.1f} m\")\n\nfig, ax = plt.subplots(figsize=(5.5, 3.0))\nax.plot(vac.y[0], vac.y[1], \"--\", label=\"Vacuum\")\nax.plot(air.y[0], air.y[1], label=\"Quadratic drag\")\nax.set_xlabel(\"x (m)\"); ax.set_ylabel(\"y (m)\"); ax.legend(); ax.grid(True, alpha=0.3)"
      }
    ],
    task: {
      title: "Projectile Range with Quadratic Drag",
      prompt: "Write <code>projectile_range(v0, angle_deg, drag_k)</code> using <code>scipy.integrate.solve_ivp</code> to simulate a projectile launched from <code>(0, 0)</code> with quadratic drag <code>a_drag = -drag_k * |v| * v</code> and gravity <code>g = 9.81</code>, stopping when it lands back at <code>y = 0</code>.",
      specs: [
        "Define <code>projectile_range(v0, angle_deg, drag_k)</code> returning the horizontal landing distance <code>x</code> (in meters) as a Python <code>float</code>.",
        "Use state <code>[x, y, vx, vy]</code> and a terminal downward zero-crossing event (<code>hit_ground.terminal = True</code>, <code>hit_ground.direction = -1</code>).",
        "Use a sufficiently long time span like <code>(0, 100)</code> and <code>max_step=0.05</code> so the trajectory is accurate."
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
        "Setting <code>hit_ground.direction = -1</code> prevents the event from triggering at launch (<code>t = 0</code>, where <code>y</code> is going upward).",
        "Read the exact landing x-coordinate from <code>sol.y_events[0][0][0]</code> (or <code>sol.y[0, -1]</code>)."
      ],
      solution: {
        code: "import numpy as np\nfrom scipy.integrate import solve_ivp\n\n\ndef projectile_range(v0, angle_deg, drag_k):\n    g = 9.81\n    rad = np.deg2rad(angle_deg)\n    y0 = [0.0, 0.0, v0 * np.cos(rad), v0 * np.sin(rad)]\n\n    def deriv(t, s):\n        x, y, vx, vy = s\n        speed = np.hypot(vx, vy)\n        return [vx, vy, -drag_k * speed * vx, -g - drag_k * speed * vy]\n\n    def hit_ground(t, s):\n        return s[1]\n    hit_ground.terminal = True\n    hit_ground.direction = -1\n\n    sol = solve_ivp(deriv, (0.0, 100.0), y0, events=hit_ground, max_step=0.05)\n    return float(sol.y_events[0][0][0])",
        explain: [
          "<code>sol.y_events[0][0][0]</code> gives the root-found exact landing x-coordinate where <code>y</code> crosses zero downward."
        ]
      }
    },
    variant: null
  },

  {
    id: "s3-1.6",
    chapterId: "track-science",
    number: "1.6",
    title: "Gravitational Orbits (2-Body ODE)",
    pin: "<code>ax, ay = -mu * x / r**3, -mu * y / r**3</code> · <code>E = 0.5*v**2 - mu/r</code> · <code>rtol=1e-9</code>",
    body: [
      {
        type: "p",
        html: "<strong>Simulating planetary motion in astronomical units:</strong> When distance is in AU and time is in years, the Sun's gravitational parameter is simply <code>mu = 4 * pi**2</code> (because a circular orbit at <code>r = 1 AU</code> has speed <code>2*pi AU/yr</code> and period <code>1 yr</code>). Newton's gravity gives <code>a = -mu * r_vec / r**3</code>."
      },
      {
        type: "p",
        html: "A crucial check for any physics simulation is <strong>energy conservation</strong>: specific orbital energy <code>E = 0.5 * v**2 - mu / r</code> must stay constant along the whole orbit. Setting tight solver tolerances (<code>rtol=1e-9, atol=1e-9</code>) keeps drift tiny:"
      },
      {
        type: "code",
        code: "import numpy as np\nimport matplotlib.pyplot as plt\nfrom scipy.integrate import solve_ivp\n\nmu = 4 * np.pi ** 2\n# Start at perihelion r = 0.6 AU with faster-than-circular speed -> elliptical orbit\ny0 = [0.6, 0.0, 0.0, 9.2]\n\ndef deriv(t, s):\n    x, y, vx, vy = s\n    r3 = (x ** 2 + y ** 2) ** 1.5\n    return [vx, vy, -mu * x / r3, -mu * y / r3]\n\nsol = solve_ivp(deriv, (0, 2.5), y0, max_step=0.01, rtol=1e-9, atol=1e-9)\nx, y, vx, vy = sol.y\nE = 0.5 * (vx ** 2 + vy ** 2) - mu / np.hypot(x, y)\nprint(f\"Max energy drift: {np.max(np.abs(E - E[0])):.2e}\")\n\nfig, ax = plt.subplots(figsize=(4.2, 4.2))\nax.plot(x, y, label=\"Orbit\")\nax.scatter([0], [0], color=\"orange\", s=90, label=\"Sun\")\nax.set_aspect(\"equal\"); ax.set_xlabel(\"x (AU)\"); ax.set_ylabel(\"y (AU)\")\nax.grid(True, alpha=0.3); ax.legend()"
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
          testCode: "import numpy as np\n# Start at r0 = 1.0 AU with v0 = 7.2 AU/yr -> a = -mu / (2E), aphelion = 2a - r0\nmu = 4 * np.pi ** 2\nE0 = 0.5 * 7.2 ** 2 - mu / 1.0\nexpected_aphelion = 2 * (-mu / (2 * E0)) - 1.0\nr_min, r_max, drift = simulate_orbit(1.0, 7.2, 2.5)\n_result = bool(abs(r_min - 1.0) < 1e-2 and abs(r_max - expected_aphelion) < 0.03 and drift < 1e-5)",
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
          "Verifying conserved quantities like energy catches bugs in equations of motion and solver step sizes immediately."
        ]
      }
    },
    variant: null
  },

  {
    id: "s3-1.7",
    chapterId: "track-science",
    number: "1.7",
    title: "Units & Constants with Astropy",
    pin: "<code>import astropy.units as u</code> · <code>import astropy.constants as const</code> · <code>q.to(u.km)</code>",
    body: [
      {
        type: "p",
        html: "<strong>Why attach units directly to numbers?</strong> Unit mix-ups (meters vs. kilometers, AU vs. parsecs) cause infamous real-world failures, including the 1999 Mars Climate Orbiter loss. <code>astropy.units</code> pairs every value with its physical unit, converts automatically with <code>.to(...)</code>, and raises <code>UnitConversionError</code> if you ever try to add incompatible quantities like meters and seconds."
      },
      {
        type: "code",
        code: "import astropy.units as u\nimport astropy.constants as const\n\nd = 1.0 * u.AU\nlight_time = (d / const.c).to(u.min)\nprint(\"1 AU in km:\", d.to(u.km))\nprint(\"Light travel time Sun -> Earth:\", round(light_time.value, 2), light_time.unit)"
      },
      { type: "break" },
      {
        type: "p",
        html: "<code>astropy.constants</code> provides standard astrophysical constants (<code>const.G</code>, <code>const.c</code>, <code>const.M_sun</code>, <code>const.R_sun</code>, <code>const.sigma_sb</code>) already carrying exact units. Use <code>.to(target_unit)</code> or <code>.si</code> to simplify compound units cleanly:"
      },
      {
        type: "code",
        code: "import astropy.units as u\nimport astropy.constants as const\n\n# Schwarzschild radius of a 1 solar-mass black hole: r_s = 2 G M / c^2\nr_s = (2 * const.G * const.M_sun / const.c ** 2).to(u.km)\nprint(f\"Solar Schwarzschild radius: {r_s.value:.2f} {r_s.unit}\")"
      },
      { type: "break" },
      {
        type: "p",
        html: "Check what happens when you add two compatible Astropy quantities with different units:"
      },
      {
        type: "predict",
        question: "What does this print?",
        code: "import astropy.units as u\ntotal = (1.5 * u.km + 500 * u.m).to(u.km)\nprint(total.value)",
        options: ["2.0", "501.5", "2000.0", "Error"],
        correctIndex: 0,
        explanation: "Astropy automatically converts <code>500 m</code> to <code>0.5 km</code> before adding, giving <code>2.0 km</code>."
      }
    ],
    task: {
      title: "Stellar Luminosity & Schwarzschild Radius",
      prompt: "Use <code>astropy.units</code> and <code>astropy.constants</code> to compute a black hole's Schwarzschild radius in km and a star's luminosity in solar luminosities (<code>u.L_sun</code>).",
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
    variant: null
  },

  {
    id: "s3-1.8",
    chapterId: "track-science",
    number: "1.8",
    title: "Capstone: H-R Diagram & Exoplanet Transit",
    isMiniProgram: true,
    pin: "<code>d_pc = 1000 / parallax_mas</code> · <code>M = m - 5*np.log10(d_pc/10)</code> · <code>ax.invert_yaxis()</code>",
    body: [
      {
        type: "p",
        html: "<strong>Putting scientific Python together on real astrophysics data:</strong> The Gaia space telescope measures stellar <strong>parallax</strong> in milliarcseconds (<code>mas</code>), giving distance <code>d_pc = 1000 / parallax_mas</code>, apparent magnitude <code>g_mag</code>, and color index <code>bp_rp</code> (smaller = hotter/bluer, larger = cooler/redder)."
      },
      {
        type: "p",
        html: "Plotting absolute magnitude <code>M_G</code> against color <code>bp_rp</code> with an <strong>inverted y-axis</strong> (<code>ax.invert_yaxis()</code>, so brighter stars sit at the top) reveals the Hertzsprung-Russell diagram: Main Sequence, Red Giants, and White Dwarfs."
      },
      {
        type: "code",
        code: "import numpy as np\n\n# Distance and absolute magnitude for Sirius (parallax = 379.2 mas, G = -1.09)\nd_pc = 1000.0 / 379.2\nM_G = -1.09 - 5.0 * np.log10(d_pc / 10.0)\nprint(f\"Distance: {d_pc:.2f} pc | Absolute M_G: {M_G:.2f}\")"
      }
    ],
    task: {
      title: "Gaia-Style H-R Diagram",
      prompt: "Read the preloaded catalog <code>gaia_sample.csv</code>, compute distance and absolute magnitude for every star, classify White Dwarfs vs. Giants, and plot an inverted-y-axis H-R diagram in the <strong>Plot</strong> tab.",
      specs: [
        "Read <code>gaia_sample.csv</code> (columns: <code>name,parallax_mas,g_mag,bp_rp</code>) and skip any row with <code>parallax_mas &lt;= 0</code>.",
        "Compute <code>d_pc = 1000.0 / parallax_mas</code> and <code>M_G = g_mag - 5.0 * np.log10(d_pc / 10.0)</code> as NumPy arrays.",
        "Define <code>summary_counts(bp_rp, M_G)</code> returning <code>(n_giants, n_white_dwarfs)</code> as Python <code>int</code>s where Giants satisfy <code>bp_rp &gt; 1.0</code> and <code>M_G &lt; 2.0</code>, and White Dwarfs satisfy <code>bp_rp &lt; 0.6</code> and <code>M_G &gt; 10.0</code>.",
        "Plot <code>ax.scatter(bp_rp, M_G, c=bp_rp, cmap=\"coolwarm\")</code>, call <code>ax.invert_yaxis()</code>, label both axes and title, and print <code>Giants: &lt;g&gt;, White dwarfs: &lt;wd&gt;</code>."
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
      prompt: "When a planet crosses in front of its star, the measured brightness dips by <code>depth = (R_p / R_star) ** 2</code>. Read <code>transit.csv</code> (<code>time_hr,flux</code>), measure the transit depth, compute the planet radius in Earth radii for a Sun-sized star (<code>R_star = 109.1 R_earth</code>), and plot the light curve.",
      specs: [
        "Define <code>measure_planet_radius(time_hr, flux, r_star_rearth=109.1)</code>.",
        "Estimate out-of-transit baseline flux as the median of points with <code>|time_hr| &gt; 2.0</code>, and in-transit flux as the median of points with <code>|time_hr| &lt; 1.0</code>.",
        "Compute <code>depth = 1.0 - (f_in / f_out)</code> and return <code>float(r_star_rearth * np.sqrt(depth))</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "1% flux dip around a 1 R_sun star", output: "~10.91 Earth radii (a hot Jupiter!)" }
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
      }
    }
  }
];
