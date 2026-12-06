/* Stage 3 · Track 1: 数学、物理与天体物理（简体中文翻译覆盖层） */

export const ZH_S3_SCIENCE = {
  /* ------------------------------------------------------------------ 1.1 */
  "s3-1.1": {
    title: "NumPy 数组、向量化与布尔掩码",
    pin: "<code>import numpy as np</code> · <code>np.linspace(a, b, n)</code> · <code>arr[(arr &gt; a) &amp; (arr &lt; b)]</code>",
    body: {
      0: "在写下第一行 NumPy 代码之前，先了解这些科学计算库是如何直接在这个网页里运行的。PyForge 底层使用 <strong>Pyodide</strong>：它把真正的 Python 解释器以及 NumPy、SciPy、Matplotlib、Astropy、pandas 等 C 语言扩展库编译成了 <strong>WebAssembly</strong>——现代浏览器内置的一种高速二进制格式。",
      1: "代码第一次 <code>import</code> 某个库时，浏览器会下载并缓存对应的 WebAssembly 文件，之后所有计算都在你自己的电脑本地完成，不经过远程服务器。不过与本地虚拟环境相比，浏览器沙箱仍有边界：",
      2: {
        headers: ["运行环境", "擅长场景", "局限性 / 何时切换"],
        rows: [
          [
            "浏览器（Pyodide）",
            "零配置；在标签页内本地运行 NumPy、Matplotlib、SciPy、Astropy、pandas",
            "无法读取硬盘文件、使用 Terminal，也不适合耗时数分钟的大型计算"
          ],
          [
            "本地虚拟环境（VS Code）",
            "可读取真实本地数据集、使用 Terminal 与 Git、胜任高强度计算",
            "当项目需要你自己的本地文件、本地硬件或长时间运行时切换到这里"
          ]
        ]
      },
      4: "Python 的 <code>list</code> 可以混放不同类型，例如 <code>[1, \"hi\", True]</code>，因为每个槽位存的都是指向独立对象的内存地址。遍历十万个数字时，Python 每一步都要顺着指针查找对象并检查类型。",
      5: "<strong>NumPy</strong>（<em>Numerical Python</em>，数值计算 Python 库，通常以 <code>np</code> 导入）的 <strong><code>ndarray</code></strong>（<em>N-dimensional array</em>，N 维数组）为了速度舍弃了混合类型。数组里所有元素共享同一种固定数据类型（<code>dtype</code>，通常是 <code>float64</code>——64 位浮点数，约 16 位十进制有效数字），并在内存中紧挨着连续存放。",
      6: "这样一来，像 \\(\\tfrac{1}{2} g t^2\\) 这样的数学表达式就能直接在预编译的 C 循环里执行（即<strong>向量化</strong>，vectorization），避开缓慢的 Python 逐项循环：",
      9: "创建数组的常用方式包括 <code>np.array([...])</code>、<code>np.asarray(..., dtype=float)</code>、<code>np.linspace(a, b, n)</code>（<em>linearly spaced</em>，线性等距：生成 <code>n</code> 个等间距点）以及 <code>np.arange(a, b, step)</code>（<em>array range</em>，按固定步长生成区间数组）。",
      10: "当数组与单个数值（<strong>标量</strong>，scalar）一起运算（例如 <code>a * b + 1</code>）时，NumPy 会自动启用<strong>广播</strong>（<strong>broadcasting</strong>）：从最右侧维度对齐形状，把该标量应用到每个元素上，而无需额外复制内存：",
      13: "对数组做比较运算（如 <code>speeds &gt;= 15</code>）会得到一个由 <code>True</code> 和 <code>False</code> 构成的布尔数组。用这个布尔掩码（mask）做索引（<code>speeds[mask]</code>），就能只保留对应位置为 <code>True</code> 的元素。",
      14: "Python 的 <code>and</code> 只能判断单个真值，直接用于数组会报错。组合多个数组条件时，要使用逐元素运算符 <code>&amp;</code>（与）、<code>|</code>（或）和 <code>~</code>（非），并给每个比较加上括号，因为 <code>&amp;</code> 的优先级高于 <code>&gt;=</code>：",
      17: "追踪下面数组上的逐元素掩码筛选：",
      18: {
        question: "这段代码会打印什么？",
        options: ["[3 5]", "[0 3 5]", "[3 5 8]", "报错（Error）"],
        explanation: "<code>(x &gt; 0) &amp; (x &lt; 6)</code> 生成 <code>[False, False, True, True, False]</code>，从而选出 <code>[3 5]</code>。"
      }
    },
    task: {
      title: "行星的逃逸速度",
      prompt: "令动能等于引力束缚能（\\(\\tfrac{1}{2} m v^2 = \\frac{G M m}{R}\\)，其中 \\(G = 6.6743 \\times 10^{-11}\\,\\text{m}^3\\text{kg}^{-1}\\text{s}^{-2}\\)），即可得到天体表面逃逸速度 $$v_{\\text{esc}} = \\sqrt{\\frac{2 G M}{R}}$$ 请使用 NumPy 批量计算多个天体的逃逸速度。",
      specs: [
        "定义 <code>escape_velocities(masses_kg, radii_m)</code>，返回单位为 <strong>km/s</strong> 的逃逸速度 NumPy 数组（需同时兼容 Python 列表和 NumPy 数组作为输入）。",
        "定义 <code>high_escape_count(masses_kg, radii_m, min_kms)</code>，返回逃逸速度严格大于 <code>min_kms</code> 的天体数量（Python <code>int</code>）。"
      ],
      hints: [
        "先用 <code>np.asarray(..., dtype=float)</code> 转换输入，再把 <code>np.sqrt(2 * G * m / r)</code> 除以 <code>1000.0</code> 换算为 km/s。",
        "在 <code>high_escape_count</code> 中直接对布尔掩码求和：<code>int(np.sum(v &gt; min_kms))</code>。"
      ],
      explain: [
        "<code>np.asarray(..., dtype=float)</code> 能同时处理列表与数组，<code>np.sum(v &gt; min_kms)</code> 则可直接统计满足条件的元素个数。"
      ],
      testLabels: [
        "地球、月球与火星的逃逸速度（km/s）",
        "统计逃逸速度大于 5.0 km/s 的天体数量"
      ]
    },
    variant: {
      title: "剔除异常值后的均值",
      prompt: "标准差 \\(\\sigma\\) 衡量数据围绕均值 \\(\\mu\\) 的典型离散程度。请编写 <code>clean_mean(values)</code>，剔除满足 \\(|x - \\mu| &gt; 2\\sigma\\) 的测量值，并返回保留数据的平均值。",
      specs: [
        "计算 <code>values</code> 的均值与标准差，只保留落在均值 2 倍标准差以内的元素，并以 Python <code>float</code> 返回它们的均值。"
      ],
      hints: [
        "用布尔掩码筛选：<code>kept = arr[np.abs(arr - arr.mean()) &lt;= 2.0 * arr.std()]</code>。"
      ],
      explain: [
        "这种按标准差截断（sigma clipping）的方法可以在求最终均值前剔除传感器毛刺。"
      ],
      testLabels: [
        "剔除单个极端异常值",
        "无异常值时保留全部数据"
      ]
    }
  },

  /* ------------------------------------------------------------------ 1.2 */
  "s3-1.2": {
    title: "二维数组、切片与线性代数",
    pin: "<code>M[row, col]</code> · <code>M[:, 0]</code> · <code>A @ v</code> · <code>np.linalg.solve(A, b)</code>",
    body: {
      0: "实验数据表、图像与矩阵都是 <code>shape = (rows, cols)</code> 的二维数组。在一对方括号内同时指定两个轴即可索引：<code>M[row, col]</code>，用 <code>:</code> 表示选取整行或整列。",
      1: "与 Python 列表切片会新建副本不同，NumPy 数组切片返回的是指向同一块底层内存的<strong>视图</strong>（<strong>view</strong>）。除非显式调用 <code>.copy()</code>，否则修改切片会同时改写原数组：",
      4: "用 <code>.mean(axis=k)</code> 或 <code>.sum(axis=k)</code> 沿轴归约二维数组时，记住一条规则就不再混淆：<strong><code>axis=k</code> 就是结果形状中坍缩消去的那一维</strong>。",
      5: "对一个 <code>(3, 2)</code> 数组（3 次实验 × 2 个传感器）而言，沿 <code>axis=0</code> 归约会消去 3，剩下形状 <code>(2,)</code>（每个传感器的均值）；沿 <code>axis=1</code> 归约会消去 2，剩下形状 <code>(3,)</code>（每次实验的均值）：",
      8: "在 NumPy 中，<code>A * B</code> 执行的是逐元素对应相乘。做线性代数运算——包括点积、向量旋转 \\(\\mathbf{R}\\mathbf{v}\\) 和矩阵乘法——应使用 <strong><code>@</code></strong> 运算符。",
      9: "二维逆时针旋转矩阵的两列分别记录了基向量 \\((1, 0)\\) 和 \\((0, 1)\\) 旋转后的位置：$$\\mathbf{R}(\\theta) = \\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}$$ 求解线性方程组 \\(\\mathbf{A}\\mathbf{x} = \\mathbf{b}\\)（如静力平衡方程 \\(\\Sigma F_x = 0, \\Sigma F_y = 0\\)）时，应直接调用 <code>np.linalg.solve(A, b)</code>，而不要先对 \\(\\mathbf{A}\\) 求逆：",
      12: "把维度坍缩规则用到下面这个 <code>(2, 3)</code> 数组上：",
      13: {
        question: "这段代码会打印什么？",
        options: ["[ 6 15]", "[5 7 9]", "21", "[[6], [15]]"],
        explanation: "<code>M</code> 的形状是 <code>(2, 3)</code>。沿 <code>axis=1</code> 求和会消去每行的 3 列，留下形状为 <code>(2,)</code> 的结果：<code>[6, 15]</code>。"
      }
    },
    task: {
      title: "二维旋转与线性静力平衡求解",
      prompt: "实现一个二维向量旋转函数和一个双缆绳静力平衡求解器。",
      specs: [
        "定义 <code>rotate_2d(point, angle_deg)</code>，将二维向量 <code>[x, y]</code> 逆时针旋转 <code>angle_deg</code> 度，返回旋转后的一维 NumPy 数组。",
        "定义 <code>solve_tensions(weight_n, theta1_deg, theta2_deg)</code>，求解静力平衡方程 \\(-T_1 \\cos\\theta_1 + T_2 \\cos\\theta_2 = 0\\) 与 \\(T_1 \\sin\\theta_1 + T_2 \\sin\\theta_2 = W\\)，返回 <code>(float(T1), float(T2))</code>。"
      ],
      hints: [
        "用 <code>np.deg2rad(angle_deg)</code> 将角度转为弧度，再计算 <code>R @ np.asarray(point, dtype=float)</code>。",
        "构造系数矩阵 <code>A = np.array([[-np.cos(t1), np.cos(t2)], [np.sin(t1), np.sin(t2)]])</code> 和右端项 <code>b = np.array([0.0, weight_n])</code>。"
      ],
      explain: [
        "<code>np.linalg.solve</code> 可以直接求解线性静力平衡方程组，无需手动消元。"
      ],
      testLabels: [
        "将 [1, 0] 逆时针旋转 90 度",
        "将 [3, 4] 逆时针旋转 180 度",
        "对称 30°/30° 缆绳悬挂 100 N 重物",
        "非对称 30°/60° 缆绳悬挂 100 N 重物"
      ]
    },
    variant: {
      title: "两向量之间的夹角",
      prompt: "根据 \\(\\mathbf{u} \\cdot \\mathbf{v} = |\\mathbf{u}||\\mathbf{v}|\\cos\\theta\\)，编写 <code>angle_between_deg(u, v)</code>，返回两个非零向量之间的夹角（角度制）。",
      specs: [
        "支持任意维度（二维、三维或更高维），且面对平行或反向向量时不能出现浮点定义域错误。",
        "以 Python <code>float</code> 返回角度制夹角。"
      ],
      hints: [
        "用 <code>np.linalg.norm</code> 计算向量模长，用 <code>np.clip</code> 把余弦值截断在 <code>[-1.0, 1.0]</code> 内，再调用 <code>np.rad2deg(np.arccos(...))</code>。"
      ],
      explain: [
        "<code>np.clip</code> 可以防止浮点舍入产生类似 <code>1.0000000000000002</code> 的值，避免 <code>arccos</code> 返回 <code>nan</code>。"
      ],
      testLabels: [
        "正交三维向量",
        "平行向量（验证浮点截断处理）",
        "反向向量"
      ]
    }
  },

  /* ------------------------------------------------------------------ 1.3 */
  "s3-1.3": {
    title: "使用 Matplotlib 绘制科学图表",
    pin: "<code>fig, ax = plt.subplots()</code> · <code>ax.errorbar(x, y, yerr=dy, fmt=\"o\")</code> · <code>ax.set_xlabel(...)</code>",
    body: {
      0: "纯数字数组往往掩盖了变化趋势与异常点，画成图才能一眼看清。Matplotlib 将每张图组织为三层树状结构，最外层是 <strong><code>Figure</code></strong>（画布），尺寸通过 <code>figsize=(width, height)</code> 按英寸指定。",
      1: "画布内部包含一个或多个 <strong><code>Axes</code></strong> 对象——每个 <code>Axes</code> 都是一个独立的坐标绘图面板，里面装着各种 <strong>Artists</strong>（线条、数据标记、刻度、标签）。直接对 <code>ax</code> 调用绘图方法，在多子图布局下也能准确无误：",
      4: "实验测量必然带有不确定度，用折线直接把离散测点连起来会误导视觉判断。规范的科学图表用 <code>ax.errorbar(x, y, yerr=dy, fmt=\"o\", capsize=3)</code> 把实验数据画成带误差棒的散点，用 <code>ax.plot(...)</code> 把理论模型画成连续曲线：",
      7: "要上下对齐堆叠两张面板，调用 <code>fig, (ax1, ax2) = plt.subplots(2, 1, sharex=True)</code>。设置 <code>sharex=True</code> 会锁定两张图的横轴——非常适合把位置图放在速度图上方，或把拟合曲线放在<strong>残差</strong>（<strong>residuals</strong>，\\(y_{\\text{measured}} - y_{\\text{model}}\\)）图上方：",
      10: "看看 <code>ax.legend()</code> 是如何决定图例里要显示哪些项目的：",
      11: {
        question: "怎样才能让一条曲线出现在 `ax.legend()` 的图例中？",
        options: [
          "在 plot/errorbar/scatter 中传入 label=\"...\"",
          "调用 ax.set_title(\"...\")",
          "调用 ax.set_ylabel(\"...\")",
          "传入 figsize=(...)"
        ],
        explanation: "<code>ax.legend()</code> 会收集挂载在 <code>ax</code> 上、且设置了 <code>label=</code> 字符串的所有绘图元素。"
      }
    },
    task: {
      title: "带误差棒的冷却曲线",
      prompt: "根据牛顿冷却定律，热物体的散热速率与它高出室温的温差成正比，由此得到 $$T(t) = T_{\\text{env}} + \\Delta T \\, e^{-k t}$$ 请将带误差棒的实验冷却数据与这条理论曲线画在同一张图上（可在<strong>绘图</strong>标签页中点击图像放大查看）。",
      specs: [
        "绘制离散实验点 <code>t = [0, 1, 2, 3, 4, 5]</code> 与 <code>T = [90.0, 74.5, 62.0, 52.8, 45.1, 39.6]</code>，并加上竖直误差棒 <code>yerr = 1.2</code>。",
        "叠加一条平滑模型曲线 \\(T_{\\text{model}}(t) = 22.0 + 68.0\\,e^{-0.27 t}\\)（在 0 到 5 区间内至少采样 50 个点）。",
        "添加非空的 x/y 轴标签、图表标题、能区分两条数据系列的图例以及背景网格。"
      ],
      hints: [
        "用 <code>fig, ax = plt.subplots()</code> 创建图表，用 <code>ax.errorbar(t, T, yerr=1.2, fmt=\"o\", label=\"Measured\")</code> 画测点，再用 <code>t_smooth = np.linspace(0, 5, 100)</code> 采样平滑曲线。",
        "用 <code>ax.plot(t_smooth, T_model, label=\"Model\")</code> 叠加模型曲线，随后调用 <code>ax.set_xlabel(...)</code>、<code>ax.set_ylabel(...)</code>、<code>ax.set_title(...)</code>、<code>ax.grid(True)</code> 和 <code>ax.legend()</code>。"
      ],
      explain: [
        "带误差棒的离散标记配合连续模型曲线，能清楚区分原始测量数据与理论预测。"
      ],
      testLabels: [
        "创建包含完整标签、模型曲线与误差棒的图表"
      ]
    },
    variant: {
      title: "双面板运动学图表",
      prompt: "在 \\(t \\in [0, 4]\\) 区间内创建一个共享时间轴的两行堆叠图表，上方绘制高度 \\(y(t) = 20t - \\tfrac{1}{2}(9.81)t^2\\)，下方绘制速度 \\(v(t) = 20 - 9.81t\\)。",
      specs: [
        "创建上下两个共享 x 轴的面板，每条曲线至少包含 50 个采样点。",
        "为两个面板的 y 轴以及底部面板的 x 轴设置标签。"
      ],
      hints: [
        "使用 <code>fig, (ax1, ax2) = plt.subplots(2, 1, sharex=True)</code> 创建双面板。"
      ],
      explain: [
        "共享时间轴可以让高度最高点与速度过零点在竖直方向上精确对齐。"
      ],
      testLabels: [
        "两行堆叠子图包含曲线与完整坐标轴标签"
      ]
    }
  },

  /* ------------------------------------------------------------------ 1.4 */
  "s3-1.4": {
    title: "使用 SciPy 进行数值积分",
    pin: "<code>scipy.integrate.trapezoid(y, x)</code> · <code>val, err = scipy.integrate.quad(f, a, b)</code>",
    body: {
      0: "定积分 \\(\\int_a^b f(x)\\,dx\\) 表示曲线下方的有向面积。在真实物理问题中，你往往只有离散的传感器采样数据（没有解析式），或者遇到像 \\(e^{-x^2}\\) 这样没有初等原函数的表达式。",
      1: "面对离散数组，<code>scipy.integrate.trapezoid(y, x)</code> 会把相邻两点之间的切片近似为面积 \\(\\tfrac{1}{2}(y_i + y_{i+1})(x_{i+1} - x_i)\\) 的梯形再求和。注意参数顺序是 <code>y</code> 在前、<code>x</code> 在后：",
      4: "当你手头有 Python 函数 <code>f(x)</code> 时，<code>scipy.integrate.quad(f, a, b)</code>（<code>SciPy</code> = <em>Scientific Python</em>，科学计算 Python 库；<code>quad</code> = <em>quadrature</em>，数值求积，面积积分的传统术语）会在曲线弯曲剧烈的区域自动加密采样点，并返回 <code>(value, error_estimate)</code>：",
      7: "简短的公式既可以用 <code>def</code> 定义函数，也可以写成 <code>lambda x: ...</code>，无穷积分限则用 <code>np.inf</code> 表示：",
      10: "检查 <code>quad()</code> 的返回值结构：",
      11: {
        question: "这段代码会打印什么？",
        options: ["9.0 2", "9.0 1", "6.0 2", "报错（Error）"],
        explanation: "\\(\\int_0^3 2x\\,dx = 9.0\\)，且 <code>quad</code> 返回包含 <code>(value, error_estimate)</code> 的二元组。"
      }
    },
    task: {
      title: "变力做功与采样速度积分路程",
      prompt: "在力学中，变力做功为 \\(W = \\int_{x_1}^{x_2} F(x)\\,dx\\)，位移路程为 \\(d = \\int v(t)\\,dt\\)。请分别实现一个连续函数积分器和一个离散采样积分器。",
      specs: [
        "定义 <code>work_done(force_fn, x_start, x_end)</code>，对可调用对象 <code>force_fn</code> 从 <code>x_start</code> 积分到 <code>x_end</code>，返回 Python <code>float</code>。",
        "定义 <code>distance_traveled(times, speeds)</code>，对（可能非均匀的）时间戳上的采样速度数组进行数值积分，返回 Python <code>float</code>。"
      ],
      hints: [
        "用 <code>val, _ = quad(force_fn, x_start, x_end)</code> 解包结果，再返回 <code>float(val)</code>。",
        "牢记 <code>trapezoid(speeds, times)</code> 的参数顺序是 <code>y</code> 在前、<code>x</code> 在后。"
      ],
      explain: [
        "<code>quad</code> 对连续可调用函数做自适应高精度求积，<code>trapezoid</code> 则适用于离散实验采样数组。"
      ],
      testLabels: [
        "精确积分多项式变力",
        "积分无初等原函数的高斯函数",
        "梯形法则兼容均匀与非均匀时间采样"
      ]
    },
    variant: {
      title: "推力脉冲的冲量",
      prompt: "一台推进器产生高斯形推力脉冲 \\(F(t) = F_{\\text{peak}} \\exp\\!\\left(-\\left(\\frac{t - t_0}{w}\\right)^2\\right)\\)。请编写 <code>rocket_impulse(f_peak, t0, width, t_end)</code> 计算 \\(\\int_0^{t_{\\text{end}}} F(t)\\,dt\\)。",
      specs: [
        "对 \\(F(t)\\) 从 <code>0</code> 积分到 <code>t_end</code>，以 Python <code>float</code> 返回单位为 N·s 的冲量。"
      ],
      hints: [
        "在 <code>rocket_impulse</code> 内部定义一个局部函数 <code>force(t)</code>，然后把它传给 <code>quad(force, 0.0, t_end)</code>。"
      ],
      explain: [
        "冲量等于力对时间的积分；无需借助特殊函数，<code>quad</code> 就能精确求出高斯脉冲的面积。"
      ],
      testLabels: [
        "高斯推力脉冲冲量与 sqrt(pi) * F_peak * width 吻合"
      ]
    }
  },

  /* ------------------------------------------------------------------ 1.5 */
  "s3-1.5": {
    title: "曲线拟合与参数不确定度",
    pin: "<code>popt, pcov = curve_fit(model, x, y, p0=[...])</code> · <code>perr = np.sqrt(np.diag(pcov))</code>",
    body: {
      0: "真实测量总带有噪声，理论曲线不可能同时穿过每一个数据点。给定数据点 \\((x_i, y_i)\\) 和模型 \\(f(x; \\mathbf{p})\\)，<code>scipy.optimize.curve_fit</code> 会寻找一组参数 \\(\\mathbf{p}\\) 来最小化残差平方和：$$S(\\mathbf{p}) = \\sum_i \\bigl(y_i - f(x_i; \\mathbf{p})\\bigr)^2$$ 取平方可以避免正负偏差相互抵消。",
      1: "从你给出的初始猜测 <code>p0</code>（<em>parameters at step 0</em>，第 0 步初始参数）出发，<code>curve_fit</code> 沿下降方向迭代寻优，返回 <code>popt</code>（<em>optimal parameters</em>，最优参数）与 <code>pcov</code>（<em>parameter covariance</em>，参数协方差矩阵）。模型函数的第一个参数必须是自变量 <code>x</code>，后面紧跟所有待拟合参数：",
      4: "在最优解附近，\\(S(\\mathbf{p})\\) 的形状像一只朝上弯曲的碗。碗壁陡峭狭窄，说明稍微改动参数就会明显破坏拟合（不确定度小）；碗底宽平，说明一片范围内的参数拟合效果都差不多（不确定度大）。",
      5: "第二个返回值 <code>pcov</code> 是一个 \\(k \\times k\\) 的<strong>协方差矩阵</strong>，刻画了这种曲率与数据离散度。<code>np.diag(pcov)</code> 提取出每个参数的方差 \\(\\sigma^2\\)，因此 <code>perr = np.sqrt(np.diag(pcov))</code> 就是各参数的标准 \\(1\\sigma\\) 不确定度（约 68% 置信区间）：",
      8: "留意上面的 <code>cooling(t_s, *popt)</code>：Stage 2 学过的 <code>*</code> 解包运算符把所有拟合参数直接传入了 <code>cooling</code>。检查下面输出的长度：",
      9: {
        question: "如果模型定义为 `def f(x, a, b, c): ...`，那么 `len(popt)` 是多少？",
        options: ["3", "4", "2", "len(x_data)"],
        explanation: "<code>x</code> 是自变量，因此 <code>curve_fit</code> 拟合的是剩余的 3 个参数（<code>a, b, c</code>），结果 <code>len(popt) == 3</code>，<code>pcov</code> 为 3×3 矩阵。"
      }
    },
    task: {
      title: "拟合牛顿冷却定律",
      prompt: "编写 <code>fit_cooling(t_data, T_data, T_env)</code>，对 \\(T(t) = T_{\\text{env}} + \\Delta T\\,e^{-k t}\\) 进行拟合，同时给出最优参数及其 \\(1\\sigma\\) 不确定度。",
      specs: [
        "接收数据序列 <code>t_data</code>、<code>T_data</code> 以及环境温度 <code>T_env</code>。",
        "返回由 4 个 Python <code>float</code> 组成的元组 <code>(dT, k, dT_err, k_err)</code>。"
      ],
      hints: [
        "在 <code>fit_cooling</code> 内定义 <code>def model(t, dT, k): return T_env + dT * np.exp(-k * t)</code>，并传入初值 <code>p0=[T_arr[0] - T_env, 0.1]</code>。",
        "通过 <code>perr = np.sqrt(np.diag(pcov))</code> 计算参数不确定度。"
      ],
      explain: [
        "同时报告拟合参数与 \\(1\\sigma\\) 不确定度，是实验物理数据分析的基本规范。"
      ],
      testLabels: [
        "对无噪声数据精确还原冷却参数且不确定度极小",
        "拟合带噪声实验数据并给出正的不确定度"
      ]
    },
    variant: {
      title: "幂律拟合（开普勒第三定律）",
      prompt: "编写 <code>fit_power_law(x_data, y_data)</code>，拟合幂律关系 \\(y = c\\,x^p\\) 并返回 <code>(float(c), float(p))</code>。",
      specs: [
        "对正值数据数组拟合 \\(y = c\\,x^p\\)，以 Python <code>float</code> 返回 <code>(c, p)</code>。"
      ],
      hints: [
        "定义 <code>def model(x, c, p): return c * np.power(x, p)</code>，传入 <code>p0=[1.0, 1.0]</code>。"
      ],
      explain: [
        "用公转周期对轨道半长轴做幂律拟合，可以直接从数据中还原开普勒定律 \\(T \\propto a^{1.5}\\)。"
      ],
      testLabels: [
        "还原开普勒定律指数 p = 1.5"
      ]
    }
  },

  /* ------------------------------------------------------------------ 1.6 */
  "s3-1.6": {
    title: "常微分方程（ODE）：带空气阻力的抛体运动",
    pin: "<code>state = [x, y, vx, vy]</code> · <code>solve_ivp(deriv, (t0, tf), y0, events=hit, max_step=0.05)</code>",
    body: {
      0: "<strong>常微分方程（ordinary differential equation，ODE）</strong>给出的是物理量的变化率 \\(\\frac{dy}{dt} = f(t, y)\\)，而不是直接给出 \\(y(t)\\) 的表达式。即使求不出解析解，也可以用欧拉近似 \\(y(t + \\Delta t) \\approx y(t) + \\Delta t\\,f(t, y)\\) 一步步向前推进轨迹。",
      1: "<code>scipy.integrate.solve_ivp(deriv, (t0, tf), y0)</code>（<em>Initial Value Problem</em>，初值问题：给定 ODE 及其初始状态）采用自适应 4/5 阶 Runge-Kutta 算法（<code>RK45</code>），在每一步内部多次采样斜率来提高精度。务必以列表形式传入 <code>y0</code>；返回的 <code>sol.y</code> 是二维数组，每一行对应一个状态变量：",
      4: "ODE 求解器只能推进一阶导数 \\(\\frac{dy}{dt}\\)，而牛顿第二定律给出的是二阶导数 \\(\\frac{d^2 x}{dt^2} = a_x\\)。为了衔接两者，把位置和速度打包进同一个<strong>状态向量</strong> \\(\\mathbf{s} = [x, y, v_x, v_y]\\)。",
      5: "逐分量求导就得到四个联立的一阶方程：\\(\\frac{dx}{dt} = v_x\\)、\\(\\frac{dy}{dt} = v_y\\)、\\(\\frac{dv_x}{dt} = a_x\\) 和 \\(\\frac{dv_y}{dt} = a_y\\)。在形状为 <code>(4, N)</code> 的 <code>sol.y</code> 中，第 0 行存放所有时刻的 <code>x</code> 值：",
      8: "平方空气阻力的大小为 \\(k|\\mathbf{v}|^2\\)，方向与速度相反，沿单位向量 \\(-\\mathbf{v}/|\\mathbf{v}|\\)。约去一个 \\(|\\mathbf{v}|\\) 因子即得 $$\\mathbf{a}_{\\text{drag}} = -k\\,|\\mathbf{v}|\\,\\mathbf{v}$$ 它通过速率 \\(|\\mathbf{v}| = \\sqrt{v_x^2 + v_y^2}\\) 把 \\(v_x\\) 与 \\(v_y\\) 耦合在一起。",
      9: "在空气阻力下无法提前算出落地时间，因此需要传入一个事件函数 <code>hit(t, s)</code> 返回当前高度 <code>s[1]</code>。在 Python 中函数本身也是对象，SciPy 允许直接在 <code>hit</code> 上挂载两个属性：<code>hit.terminal = True</code> 表示高度归零时终止积分，<code>hit.direction = -1</code> 表示只在向下穿越零点落地时触发（触发时刻的状态保存在 <code>sol.y_events[0][0]</code> 中）：",
      12: "确认从 \\(y = 0\\) 发射时，为什么必须设置 <code>hit_ground.direction = -1</code>：",
      13: {
        question: "从 `y = 0` 发射时，为什么要设置 `hit_ground.direction = -1`？",
        options: [
          "让事件只在 y 向下穿过 0（落地）时触发，而不在发射向上起飞时触发",
          "因为重力加速度是 -9.81",
          "让时间倒流",
          "翻转 x 轴方向"
        ],
        explanation: "发射瞬间 \\(y\\) 向上增大穿过 0（正方向穿越）；落地时 \\(y\\) 向下减小穿过 0（负方向穿越，即 <code>-1</code>）。"
      }
    },
    task: {
      title: "带平方空气阻力的抛体射程",
      prompt: "编写 <code>projectile_range(v0, angle_deg, drag_k)</code>，模拟从 \\((0, 0)\\) 出发、在重力 \\(g = 9.81\\,\\text{m/s}^2\\) 与平方空气阻力 \\(\\mathbf{a}_{\\text{drag}} = -k|\\mathbf{v}|\\mathbf{v}\\) 作用下的抛体运动。",
      specs: [
        "使用 <code>solve_ivp</code> 模拟二维轨迹，直到物体下降触地（\\(y = 0\\) 且向下穿过）。",
        "以 Python <code>float</code> 返回水平落点距离 \\(x\\)（单位：米）。",
        "当 <code>drag_k == 0</code> 时，结果必须与真空解析射程公式 \\(v_0^2 \\sin(2\\theta)/g\\) 吻合。"
      ],
      hints: [
        "使用状态向量 <code>[x, y, vx, vy]</code>、时间区间 <code>(0, 100)</code>、<code>max_step=0.05</code>，以及带有 <code>direction = -1</code> 的终止事件。",
        "从 <code>sol.y_events[0][0][0]</code> 读取插值得到的精确落地横坐标。"
      ],
      explain: [
        "<code>sol.y_events[0][0][0]</code> 能在积分步内插值定位高度向下归零时的精确 x 坐标。"
      ],
      testLabels: [
        "零阻力时与真空解析公式 v0^2 / g 一致",
        "平方空气阻力显著缩短射程",
        "阻力系数越大，射程越短"
      ]
    },
    variant: {
      title: "空气阻力下的最佳发射角",
      prompt: "在真空中 \\(45^\\circ\\) 的射程最远；存在空气阻力时，最佳发射角会小于 \\(45^\\circ\\)。请编写 <code>best_angle(v0, drag_k)</code>，在 <code>20..50</code> 度整数角度中找出使射程最大的角度。",
      specs: [
        "遍历 <code>20</code> 到 <code>50</code>（含端点）的每一个整数发射角，以 <code>int</code> 返回最佳角度。"
      ],
      hints: [
        "使用 <code>max(range(20, 51), key=lambda deg: projectile_range(v0, deg, drag_k))</code>。"
      ],
      explain: [
        "略微压低发射角可以缩短滞空时间，从而减少空气阻力消耗的水平动量。"
      ],
      testLabels: [
        "真空下最佳发射角为 45 度",
        "较强阻力下最佳发射角明显低于 45 度"
      ]
    }
  },

  /* ------------------------------------------------------------------ 1.7 */
  "s3-1.7": {
    title: "引力轨道模拟（二体 ODE）",
    pin: "<code>mu = 4 * np.pi ** 2</code> · <code>ax = -mu * x / r**3</code> · <code>rtol=1e-9, atol=1e-9</code>",
    body: {
      0: "在国际单位制（SI）下，\\(G \\approx 6.67\\times 10^{-11}\\) 与 \\(M_\\odot \\approx 1.99\\times 10^{30}\\) 相差 41 个数量级。改用<strong>天文单位 AU</strong>（日地平均距离）量度距离、用<strong>年</strong>量度时间，所有数值就会保持在 1 附近。",
      1: "地球在 \\(r = 1\\,\\text{AU}\\) 处以速度 \\(v = 2\\pi\\,\\text{AU/yr}\\) 绕日公转。令向心加速度等于引力加速度 \\(v^2/r = GM/r^2\\)，立刻得到 $$\\mu = G M_\\odot = 4\\pi^2\\,\\text{AU}^3/\\text{yr}^2$$",
      4: "太阳位于原点 \\((0, 0)\\)，引力加速度大小为 \\(\\mu / r^2\\)，方向沿指向原点的单位向量 \\(-\\mathbf{r}/r\\)。两者相乘即可直接写出直角坐标分量，完全不需要三角函数：$$\\mathbf{a} = -\\frac{\\mu\\,\\mathbf{r}}{r^3}, \\qquad a_x = -\\frac{\\mu x}{(x^2 + y^2)^{3/2}}, \\quad a_y = -\\frac{\\mu y}{(x^2 + y^2)^{3/2}}$$",
      7: "数值积分的每一步都会引入微小舍入漂移，默认误差容限下轨道会慢慢向内或向外螺旋偏离。我们可以用一个守恒物理量——<strong>比能量</strong>（specific energy）来检验数值精度：$$E = \\frac{1}{2} v^2 - \\frac{\\mu}{r}$$ 其中 \\(E &lt; 0\\) 对应束缚轨道，\\(E \\ge 0\\) 对应逃逸轨道。",
      8: "收紧相对误差容限（<code>rtol=1e-9</code>，控制相对比例精度）和绝对误差容限（<code>atol=1e-9</code>，控制接近零时的绝对精度）就能让 \\(E\\) 几乎保持恒定：",
      11: "注意上面代码里的 <code>ax.set_aspect(\"equal\")</code>——不加这句，圆形轨道会被坐标轴拉伸成椭圆。计算一下地球圆轨道的比能量：",
      12: {
        question: "探测器从 `(1 AU, 0)` 出发，沿垂直于日地连线的方向以 `v0 = 2*pi AU/yr` 运动，求 `E / pi^2`？",
        options: ["-2.0", "0.0", "2.0", "-4.0"],
        explanation: "\\(\\tfrac{1}{2}(4\\pi^2) - 4\\pi^2 = -2\\pi^2\\)。总能量为负表示天体处于束缚轨道。"
      }
    },
    task: {
      title: "模拟椭圆轨道并检验能量守恒",
      prompt: "编写 <code>simulate_orbit(r0, v0, t_end)</code>，以 AU 和年为单位（\\(\\mu = 4\\pi^2\\)）积分二维绕日轨道，并检查能量守恒情况。",
      specs: [
        "从初始位置 \\((r_0, 0)\\) 与初始速度 \\((0, v_0)\\) 出发，在 \\(t = 0\\) 到 <code>t_end</code> 间积分，误差容限须足够严格以保证能量漂移小于 \\(10^{-5}\\)。",
        "以 Python <code>float</code> 返回 <code>(r_min, r_max, energy_drift)</code>，其中 <code>energy_drift</code> 定义为 \\(\\max_i |E_i - E_0|\\)。"
      ],
      hints: [
        "在 <code>solve_ivp</code> 中设置 <code>max_step=0.01, rtol=1e-9, atol=1e-9</code>。",
        "用 <code>r = np.hypot(x, y)</code> 和 <code>E = 0.5 * (vx**2 + vy**2) - mu / r</code> 计算各时刻的比能量。"
      ],
      explain: [
        "追踪守恒的能量可以第一时间发现步长过大或运动方程中的符号错误。"
      ],
      testLabels: [
        "圆轨道保持半径恒定且能量守恒",
        "椭圆轨道远日点与活力公式（vis-viva）吻合"
      ]
    },
    variant: {
      title: "验证开普勒第二定律（角动量守恒）",
      prompt: "开普勒面积定律本质上是比角动量 \\(L = x v_y - y v_x\\) 守恒。请编写 <code>angular_momentum_drift(r0, v0, t_end)</code>，返回 \\(\\max_i |L_i - L_0|\\)。",
      specs: [
        "高精度积分同一个二体轨道，并以 Python <code>float</code> 返回 \\(L\\) 的最大绝对漂移量。"
      ],
      hints: [
        "沿整条轨迹计算 <code>L = x * vy - y * vx</code>，返回 <code>float(np.max(np.abs(L - L[0])))</code>。"
      ],
      explain: [
        "引力是有心力，对中心产生的力矩为零，因此 \\(x v_y - y v_x\\) 在整个椭圆轨道上保持不变。"
      ],
      testLabels: [
        "椭圆轨道上角动量保持守恒"
      ]
    }
  },

  /* ------------------------------------------------------------------ 1.8 */
  "s3-1.8": {
    title: "使用 Astropy 管理物理单位与常数",
    pin: "<code>import astropy.units as u</code> · <code>import astropy.constants as const</code> · <code>q.to(u.km)</code>",
    body: {
      0: "把米和千米、或者 AU 和秒差距混在一起算，很容易造成悄无声息的数量级错误。<code>astropy.units</code> 把物理单位直接绑定到数值上，构成带单位的物理量对象（<strong>Quantity</strong>）。",
      1: "调用 <code>.to(...)</code> 可做单位换算，访问 <code>.value</code> 则取出纯浮点数值：",
      4: "<code>astropy.constants</code> 内置了自带单位的物理常数，包括 <code>const.G</code>、<code>const.c</code>、<code>const.M_sun</code>、<code>const.R_sun</code>、<code>const.M_earth</code>、<code>const.R_earth</code> 和 <code>const.sigma_sb</code>。调用 <code>.si</code> 或 <code>.decompose()</code> 可以化简复合单位：",
      7: "把量纲不兼容的量相加（比如米加秒）会立刻触发 <code>UnitConversionError</code>，而同量纲的不同单位则会自动换算：",
      8: {
        question: "这段代码会打印什么？",
        options: ["2.0", "501.5", "2000.0", "报错（Error）"],
        explanation: "Astropy 会在相加前先把 <code>500 m</code> 换算成 <code>0.5 km</code>，得到 <code>2.0 km</code>。"
      }
    },
    task: {
      title: "恒星光度与史瓦西半径",
      prompt: "史瓦西半径 $$r_s = \\frac{2 G M}{c^2}$$ 是逃逸速度达到光速 \\(c\\) 时的事件视界半径。斯特藩–玻尔兹曼定律 $$L = 4\\pi R^2 \\sigma T^4$$ 用恒星表面积乘以单位面积辐射功率得到总光度。请用 Astropy 实现这两个计算。",
      specs: [
        "定义 <code>schwarzschild_km(mass_solar)</code>，输入以太阳质量为单位的质量，以 Python <code>float</code> 返回单位为千米的 \\(r_s\\)。",
        "定义 <code>stellar_luminosity_lsun(radius_rsun, temp_k)</code>，输入以太阳半径为单位的半径与开尔文温度，以 Python <code>float</code> 返回以太阳光度（\\(L_\\odot\\)）为单位的 \\(L\\)。"
      ],
      hints: [
        "先为输入附上 Astropy 单位：<code>M = mass_solar * const.M_sun</code>、<code>R = radius_rsun * const.R_sun</code> 以及 <code>T = temp_k * u.K</code>。",
        "结合 <code>const.G</code>、<code>const.c</code> 和 <code>const.sigma_sb</code> 计算后，用 <code>float(r_s.to(u.km).value)</code> 和 <code>float(L.to(u.L_sun).value)</code> 换算并取出纯浮点数。"
      ],
      explain: [
        "Astropy 会在内部自动消去 SI 复合单位，并直接换算成太阳光度 <code>u.L_sun</code>。"
      ],
      testLabels: [
        "10 倍太阳质量黑洞的史瓦西半径",
        "太阳光度校验（1 R_sun，5772 K）",
        "高温巨星光度（2 R_sun，10000 K）"
      ]
    },
    variant: {
      title: "绕日圆轨道公转速度",
      prompt: "使用 Astropy 编写 <code>orbital_speed_kms(distance_au)</code>，计算圆轨道公转速度 \\(v = \\sqrt{G M_\\odot / r}\\)（单位：km/s）。",
      specs: [
        "接收以 AU 为单位的轨道半径，以 Python <code>float</code> 返回 km/s 速度值。"
      ],
      hints: [
        "用 <code>np.sqrt(const.G * const.M_sun / (distance_au * u.AU)).to(u.km / u.s).value</code> 完成计算与换算。"
      ],
      explain: [
        "<code>np.sqrt</code> 会妥善保留 Astropy 物理量的单位，之后可直接转换到 <code>u.km / u.s</code>。"
      ],
      testLabels: [
        "地球在 1 AU 处公转速度约 29.78 km/s",
        "木星在 5.2 AU 处公转速度约 13.06 km/s"
      ]
    }
  },

  /* ------------------------------------------------------------------ 1.9 */
  "s3-1.9": {
    title: "Gaia 赫罗图（H-R 图）与系外行星凌星",
    pin: "<code>d_pc = 1000 / parallax_mas</code> · <code>M = m - 5*np.log10(d_pc/10)</code> · <code>ax.invert_yaxis()</code>",
    body: {
      0: "随着地球绕日公转，近邻恒星相对遥远背景恒星会产生微小的视差位移。1 <strong>秒差距</strong>（<strong>parsec</strong>，简写 pc）定义为周年视差为 1 角秒时的距离；由于 Gaia 星表以毫角秒（<code>mas</code>）报告视差 \\(p\\)，距离公式为 \\(d_{\\text{pc}} = 1000 / p\\)。",
      1: "由于亮度按 \\(1/d^2\\) 衰减，且每差 5 个星等对应 100 倍通量比，将视星等 \\(m\\) 折算为 10 pc 处的<strong>绝对星等</strong>可得 $$M_G = m_G - 5\\log_{10}\\!\\left(\\frac{d_{\\text{pc}}}{10}\\right)$$",
      4: "真实的天文星表通常存放在 CSV 或 <strong>FITS</strong>（Flexible Image Transport System，天文学标准文件格式）表格中，且常混有带噪声的异常行（例如负视差）。用 <code>csv.DictReader</code> 逐行读取，丢弃 \\(p \\le 0\\) 的记录，再把干净的列转成 NumPy 数组：",
      7: "在<strong>赫罗图（Hertzsprung–Russell diagram，简称 H-R 图）</strong>上，Gaia 色指数 <code>bp_rp</code> 从炽热蓝星（接近 0）向低温红星（大于 2）递增。因为星等数值越小代表越亮，调用 <code>ax.invert_yaxis()</code> 翻转纵轴后，高光度红巨星就会落在右上方，暗弱的白矮星落在左下方：",
      8: {
        question: "在 H-R 图（横轴 `bp_rp`，翻转后的纵轴 `M_G`）上，一颗温度较低、光度很高的红巨星会出现在哪里？",
        options: ["右上角", "左下角", "左上角", "右下角"],
        explanation: "较大的 <code>bp_rp</code> 使点靠右，而在翻转的 y 轴上，较小或为负的 <code>M_G</code> 使点靠上。"
      }
    },
    task: {
      title: "绘制 Gaia 风格 H-R 图",
      prompt: "加载预置星表 <code>gaia_sample.csv</code>，计算绝对星等，统计巨星与白矮星数量，并绘制翻转 y 轴的 H-R 图。",
      specs: [
        "读取 <code>gaia_sample.csv</code>（列为 <code>name,parallax_mas,g_mag,bp_rp</code>），跳过所有满足 <code>parallax_mas &lt;= 0</code> 的行。",
        "计算 NumPy 数组 <code>bp_rp</code> 和 <code>M_G</code>（利用 \\(d_{\\text{pc}} = 1000 / p\\) 与 \\(M_G = g_{\\text{mag}} - 5\\log_{10}(d_{\\text{pc}}/10)\\)）。",
        "定义 <code>summary_counts(bp_rp, M_G)</code>，返回 Python <code>int</code> 二元组 <code>(n_giants, n_white_dwarfs)</code>：巨星满足 <code>bp_rp &gt; 1.0</code> 且 <code>M_G &lt; 2.0</code>；白矮星满足 <code>bp_rp &lt; 0.6</code> 且 <code>M_G &gt; 10.0</code>。",
        "绘制 <code>M_G</code> 对 <code>bp_rp</code> 的散点图，翻转 y 轴并标注坐标轴，同时打印 <code>Giants: &lt;g&gt;, White dwarfs: &lt;wd&gt;</code>。"
      ],
      hints: [
        "用 <code>csv.DictReader</code> 遍历时先用 <code>if plx &gt; 0:</code> 过滤，再把收集好的列表转为 NumPy 数组，最后计算 <code>d_pc</code> 和 <code>M_G</code>。",
        "在 <code>summary_counts</code> 中用 NumPy 布尔掩码计数：<code>int(np.sum((bp_rp &gt; 1.0) &amp; (M_G &lt; 2.0)))</code> 与 <code>int(np.sum((bp_rp &lt; 0.6) &amp; (M_G &gt; 10.0)))</code>。",
        "用 <code>ax.scatter(bp_rp, M_G, c=bp_rp, cmap=\"coolwarm\")</code> 按颜色索引着色，然后调用 <code>ax.invert_yaxis()</code> 并设置 x/y 轴标签。"
      ],
      explain: [
        "翻转 y 轴后，高光度巨星自然位于右上方，暗弱的白矮星位于左下方。"
      ],
      testLabels: [
        "正确分类巨星与白矮星，并绘制翻转 y 轴的 H-R 图"
      ]
    },
    variant: {
      title: "系外行星凌星深度与半径",
      prompt: "当半径为 \\(R_p\\) 的行星从半径为 \\(R_*\\) 的恒星前方掠过时，被遮挡的星光比例等于两者圆盘面积之比：$$\\delta = \\frac{\\pi R_p^2}{\\pi R_*^2} = \\left(\\frac{R_p}{R_*}\\right)^2$$ 请根据亮度测量数据（<strong>测光</strong>，<strong>photometry</strong>）反推 \\(R_p\\)。",
      specs: [
        "定义 <code>measure_planet_radius(time_hr, flux, r_star_rearth=109.1)</code>。",
        "取 \\(|t| &gt; 2.0\\) 小时区间的<strong>中位数</strong>（median，排序后的中间值，能抵抗噪声毛刺）作为凌星外基线通量，取 \\(|t| &lt; 1.0\\) 小时区间的中位数作为凌星内通量。",
        "以 Python <code>float</code> 返回 \\(R_* \\sqrt{1 - f_{\\text{in}}/f_{\\text{out}}}\\)。"
      ],
      hints: [
        "使用 <code>np.median(f[np.abs(t) &gt; 2.0])</code> 和 <code>np.median(f[np.abs(t) &lt; 1.0])</code>。"
      ],
      explain: [
        "中位数能自动忽略孤立的测光毛刺，不会像普通均值那样被单点噪声拉偏。"
      ],
      testLabels: [
        "由凌星光变深度测算热木星半径",
        "测算迷你海王星半径（0.09% 亮度下降）"
      ]
    }
  },

  /* ------------------------------------------------------------------ 1.10 */
  "s3-1.10": {
    title: "项目 1：热冷却曲线分析流水线",
    pin: "<code>curve_fit</code> + 残差 \\(r_i = T_i - T_{\\text{fit}}(t_i)\\) + <code>sharex=True</code> 双子图",
    body: {
      0: "现在从孤立练习进阶到完整的多步骤物理分析。当你把指数冷却模型 $$T(t) = T_{\\text{env}} + \\Delta T \\, e^{-k t}$$ 拟合到实验数据时，一条肉眼看着很贴合的曲线，底下仍可能隐藏着系统性漂移。",
      1: "物理学家总会在主拟合图下方加画一块<strong>残差</strong>（<strong>residuals</strong>）面板 \\(r_i = T_i - T_{\\text{fit}}(t_i)\\)，并计算均方根（root-mean-square，RMS）离散度：$$\\text{RMS} = \\sqrt{\\frac{1}{n}\\sum_{i=1}^n r_i^2}$$ 随机噪声会在零线上下均匀散布，而呈弯曲趋势的残差则暴露出模型遗漏了某些物理效应：",
      4: "当实验数据带有测量误差棒 <code>err</code> 时，应向 <code>curve_fit</code> 传入 <code>sigma=err, absolute_sigma=True</code>。设置 <code>sigma</code> 会按 \\(1/\\sigma_i^2\\) 给精度更高的测点赋予更大权重，而 <code>absolute_sigma=True</code> 会把真实的传感器不确定度直接传递到 <code>pcov</code> 中。",
      5: "要在同一时间轴下将拟合图与残差图上下叠放，调用 <code>fig, (ax1, ax2) = plt.subplots(2, 1, sharex=True)</code>，并用 <code>ax2.axhline(0, linestyle=\"--\")</code> 画出零残差参考线：",
      6: {
        headers: ["参数 / 调用", "作用"],
        rows: [
          ["sigma=err", "最小二乘拟合时按 1 / err^2 为每个测点加权"],
          ["absolute_sigma=True", "直接依据真实误差棒计算参数不确定度"],
          ["plt.subplots(2, 1, sharex=True)", "上下堆叠两块共享横轴的面板"],
          ["ax2.axhline(0, linestyle='--')", "绘制水平零残差参考线"]
        ]
      }
    },
    task: {
      title: "冷却曲线拟合与残差诊断",
      prompt: "针对预置的合成实验数据 <code>cooling_lab.csv</code>（室温 \\(T_{\\text{env}} = 21.5^\\circ\\text{C}\\)）搭建完整的三步分析流水线：读取 CSV、带权重拟合冷却定律并计算不确定度与 RMS 残差，最后绘制双面板诊断图。",
      specs: [
        "第 1 步 — 定义 <code>load_cooling_csv(path)</code>，读取 <code>time_min,temp_c,err_c</code> 并返回三个一维浮点 NumPy 数组 <code>(t, T, err)</code>。",
        "第 2 步 — 定义 <code>analyze_cooling(t, T, err, T_env=21.5)</code>，使用 <code>curve_fit(..., sigma=err, absolute_sigma=True)</code> 拟合 \\(T(t) = T_{\\text{env}} + \\Delta T\\,e^{-k t}\\)，返回包含键 <code>\"dT\"</code>、<code>\"k\"</code>、<code>\"dT_err\"</code>、<code>\"k_err\"</code> 和 <code>\"rms\"</code> 的字典（值均为 Python <code>float</code>）。",
        "第 3 步 — 在脚本顶层分析 <code>cooling_lab.csv</code>，并绘制共享 x 轴的两行图表：上面板显示带误差棒的数据点与平滑拟合曲线；下面板显示残差随时间的变化以及水平零参考线（<code>ax2.axhline(0, ...)</code>）。"
      ],
      hints: [
        "向 <code>curve_fit</code> 传入 <code>sigma=err, absolute_sigma=True</code>，让测量不确定度准确传递到 <code>pcov</code>。",
        "用 <code>res = T - model(t, *popt)</code> 和 <code>rms = float(np.sqrt(np.mean(res ** 2)))</code> 计算残差与 RMS。",
        "在 <code>ax2</code> 上用 <code>ax2.errorbar(t, res, yerr=err, fmt=\"o\")</code> 绘制残差，并调用 <code>ax2.axhline(0, linestyle=\"--\")</code>。"
      ],
      explain: [
        "按测量误差棒加权并核查残差面板，可以判断指数模型是否在实验不确定度范围内与数据相符。"
      ],
      testLabels: [
        "读取 CSV、准确拟合冷却参数，并绘制拟合+残差双面板图表"
      ],
      openExploration: {
        title: "设计你自己的后续对照实验",
        intro: "自动测试通过后，直接在编辑器中改参数做实验，观察<strong>绘图</strong>标签页的变化：",
        prompts: [
          "去掉最后 4 个测量点（只保留 \\(t \\le 5\\,\\text{min}\\)）。看看 \\(1\\sigma\\) 不确定度 <code>k_err</code> 增大了多少，思考背后的原因？",
          "把非线性 <code>curve_fit</code> 和对 \\(\\ln(T - T_{\\text{env}})\\) 关于 \\(t\\) 做直线拟合的方法对比一下。哪种方法处理接近室温的尾部数据点更稳健？",
          "给 \\(T_{\\text{env}}\\) 加上缓慢漂移（例如室温以 \\(0.1^\\circ\\text{C/min}\\) 升高），观察残差面板里会出现怎样的系统性图形。"
        ]
      }
    }
  },

  /* ------------------------------------------------------------------ 1.11 */
  "s3-1.11": {
    title: "项目 2：声学 FFT 频谱分析仪",
    pin: "<code>freqs = np.fft.rfftfreq(N, d=1/fs)</code> · <code>amps = 2 * np.abs(np.fft.rfft(y)) / N</code>",
    body: {
      0: "一段音频本质上是按采样率 \\(f_s\\)（每秒采样次数）记录下来的气压时间序列 \\(y[n]\\)。只看时域波形，很难直接分辨里面叠加了哪些音高或物理振动频率。",
      1: "<strong>离散傅里叶变换（Discrete Fourier Transform，DFT）</strong>可以把长度为 \\(N\\) 的信号分解成一系列离散频率上的纯正弦和余弦波。NumPy 的 <code>np.fft.rfft(y)</code>（<em>Real-input Fast Fourier Transform</em>，实数输入快速傅里叶变换，只保留实数信号的非负频率部分）能在 \\(O(N\\log N)\\) 时间内算出这份频谱：",
      4: "这条公式里有两个细节值得说清。第一，<code>rfft(y)</code> 返回的每个频点都把余弦权重 \\(a\\) 和正弦权重 \\(b\\) 打包成一个复数（同时记录了强度与相位偏移）。调用 <code>np.abs(...)</code> 计算 \\(\\sqrt{a^2 + b^2}\\)，就能取出直观的正振幅强度。",
      5: "第二，<code>rfft</code> 会对全部 \\(N\\) 个采样求和且只保留正频率一侧，因此乘以 \\(2/N\\) 才能还原出每个正弦分量的真实峰值振幅 \\(A_k\\)。与之配套的 <code>rfftfreq(N, d=1/fs)</code> 返回对应的频率坐标，最高到 <strong>Nyquist 极限</strong>（Nyquist limit）\\(f_s / 2\\)——即每个周期至少采样 2 个点所能测量的最高频率：",
      6: {
        headers: ["物理量", "公式 / 调用", "含义"],
        rows: [
          ["频率轴", "np.fft.rfftfreq(N, d=1/fs)", "从 0 到 fs / 2 的频点（Hz），相邻间隔为 fs / N"],
          ["振幅", "2 * np.abs(np.fft.rfft(y)) / N", "还原每个 A_k sin(2*pi*f_k*t) 分量的峰值振幅 A_k"],
          ["Nyquist 极限", "f_max = fs / 2", "更高的频率会折叠回频谱内形成虚假鬼峰（混叠 / aliasing）"]
        ]
      }
    },
    task: {
      title: "合成并分析多谐波声学信号",
      prompt: "搭建一台声学频谱分析仪：先合成一段干净的多谐波信号，再用 <code>np.fft.rfft</code> 提取最强的频率峰值，最后上下绘制时域波形与频谱图。",
      specs: [
        "第 1 步 — 定义 <code>synthesize_tone(duration_s, fs, components)</code>，其中 <code>components</code> 是由 <code>(freq_hz, amplitude)</code> 元组构成的列表。返回 <code>(t, y)</code>，满足 \\(t = 0, \\tfrac{1}{f_s}, \\dots\\) 且 \\(y(t) = \\sum A_k \\sin(2\\pi f_k t)\\)。",
        "第 2 步 — 定义 <code>find_peaks_fft(y, fs, min_amp=0.1)</code>，在单边振幅谱 \\(\\frac{2}{N}|\\text{rfft}(y)|\\) 中找出所有振幅不小于 <code>min_amp</code> 的局部极大值，返回按振幅降序排列的 <code>(freq_hz, amp)</code> 列表（元素均为 Python <code>float</code>）。",
        "第 3 步 — 在脚本顶层以 \\(f_s = 4000\\,\\text{Hz}\\) 合成一段时长 0.5 s、包含谐波 <code>[(440, 1.0), (880, 0.5), (1320, 0.25)]</code> 的信号，打印检测到的峰值，并在上面板绘制前 20 ms 波形、在下面板绘制 0–2000 Hz 频谱。"
      ],
      hints: [
        "第 1 步 — 用 <code>t = np.arange(0.0, duration_s, 1.0 / fs)</code> 生成时间网格，初始化 <code>y = np.zeros_like(t)</code>，再对每个分量累加 <code>amp * np.sin(2.0 * np.pi * freq * t)</code>。",
        "第 2 步 — 下标 <code>i</code>（从 <code>1</code> 到 <code>len(amps) - 2</code>）满足 <code>amps[i] &gt; amps[i - 1]</code>、<code>amps[i] &gt;= amps[i + 1]</code> 且 <code>amps[i] &gt;= min_amp</code> 时即为局部峰值。",
        "第 3 步 — 对检测到的 <code>(float(freqs[i]), float(amps[i]))</code> 按 <code>key=lambda p: -p[1]</code> 排序；4000 Hz 下前 20 ms 对应前 80 个采样点。"
      ],
      explain: [
        "FFT 把肉眼难以辨认的叠加波形转化成了准确落在各谐波频率处的尖锐谱峰。"
      ],
      testLabels: [
        "准确还原基频与泛音，并绘制波形+频谱双面板图表"
      ],
      openExploration: {
        title: "探索频谱泄漏、加窗与混叠",
        intro: "自由修改脚本，在<strong>绘图</strong>标签页中观察频谱变化：",
        prompts: [
          "把 440 Hz 改成 441.3 Hz（不再是 FFT 频率间隔的整数倍）。观察原本尖锐的谱峰如何向两侧拖尾扩散（<strong>频谱泄漏</strong>，spectral leakage），然后试着在调用 <code>rfft</code> 前给 <code>y</code> 乘上汉宁窗 <code>np.hanning(len(y))</code>。",
          "保持 \\(f_s = 4000\\,\\text{Hz}\\) 不变，加入一个 2600 Hz 的音调（超过 2000 Hz 的 Nyquist 极限）。虚假鬼峰会出现在哪个频率上？为什么？",
          "用 <code>np.random.default_rng(0).normal(0, 0.5, len(y))</code> 加入随机高斯噪声——当整个时域波形已经一片杂乱时，FFT 还能清晰找回那三个谐波吗？"
        ]
      }
    }
  },

  /* ------------------------------------------------------------------ 1.12 */
  "s3-1.12": {
    title: "项目 3：恒星聚变 Gamow 窗口",
    pin: "\\(G(E,T) = \\exp(-E/k_BT - \\sqrt{E_G/E})\\) · \\(E_0 = (\\tfrac{1}{2}k_BT\\sqrt{E_G})^{2/3}\\)",
    body: {
      0: "在约 \\(T \\approx 15\\,\\text{MK}\\) 的太阳核心内，典型热动能 \\(k_B T \\approx 1.3\\,\\text{keV}\\) 远远不足以把两个带正电的质子直接推过彼此间的静电库仑排斥势垒。",
      1: "核聚变之所以能够发生，源于两条陡峭指数曲线的拉锯：高能粒子的麦克斯韦–玻尔兹曼分布按 \\(e^{-E / k_B T}\\) 急速衰减，而量子隧穿概率按 \\(e^{-\\sqrt{E_G / E}}\\) 急剧上升（\\(E_G\\) 为该反应的 Gamow 特征能量）。",
      4: "两项相乘便形成一个狭窄的能量峰——<strong>Gamow 窗口</strong>（<strong>Gamow window</strong>），几乎全部核聚变都集中在这里：$$G(E, T) = \\exp\\!\\left(-\\frac{E}{k_B T} - \\sqrt{\\frac{E_G}{E}}\\right), \\qquad E_0 = \\left(\\frac{1}{2}\\,k_B T\\,\\sqrt{E_G}\\right)^{2/3}$$ 令 \\(\\frac{d}{dE}(-E/k_BT - \\sqrt{E_G/E}) = 0\\) 即可直接解出峰值能量 \\(E_0\\)。",
      5: "用 <code>quad</code> 数值积分 \\(\\int_0^\\infty G(E, T)\\,dE\\) 时要注意两个数值陷阱。直接在 \\(E = 0\\) 处计算 \\(\\sqrt{E_G / E}\\) 会触发除零错误，因此积分下限应取略大于零的值（例如 <code>1e-6</code>）。此外，由于 \\(E_0\\) 附近的峰既窄又矮，传入 <code>points=[E0]</code>（并将上限截断在 <code>20 * E0</code> 附近）可以防止 <code>quad</code> 一步跨过主峰：",
      6: {
        headers: ["数值陷阱", "会出现什么问题", "解决办法"],
        rows: [
          ["下限取 E = 0", "E_G / 0 触发 ZeroDivisionError", "从 E = 1e-6 keV 开始积分"],
          ["盲目积分 [0, np.inf]", "自适应采样可能直接跨过狭窄的 1e-6 量级窄峰", "传入 points=[E0] 并将积分上限设为约 20 * E0"]
        ]
      }
    },
    task: {
      title: "模拟并数值积分恒星 Gamow 窗口",
      prompt: "结合 NumPy、SciPy 数值积分与 Matplotlib 搭建 Gamow 窗口模拟程序：计算最佳聚变峰值能量、积分总反应率因子，并可视化核心温度如何移动聚变窗口。",
      specs: [
        "使用玻尔兹曼常数 <code>KB_KEV_MK = 0.086173</code>（单位：keV/MK）。",
        "第 1 步 — 定义 <code>gamow_integrand(E_keV, T_MK, E_G_keV)</code>，对标量或 NumPy 数组输入 <code>E_keV &gt; 0</code> 返回 \\(\\exp(-E / (k_B T) - \\sqrt{E_G / E})\\)。",
        "第 2 步 — 定义 <code>gamow_peak_and_area(T_MK, E_G_keV)</code>，返回 Python <code>float</code> 二元组 <code>(E0_keV, total_area)</code>，其中 <code>E0_keV</code> 为解析峰值能量，<code>total_area</code> 为用 <code>scipy.integrate.quad</code> 数值积分得到的 \\(\\int_0^\\infty G(E, T)\\,dE\\)。",
        "第 3 步 — 在脚本顶层针对 p–p 链反应（\\(E_G = 493\\,\\text{keV}\\)），在 \\(E \\in [0.5, 25]\\,\\text{keV}\\) 区间内将 \\(T = 15\\,\\text{MK}\\) 与 \\(T = 25\\,\\text{MK}\\) 的归一化 Gamow 曲线 \\(G(E, T) / G(E_0, T)\\) 画在同一张带标签和图例的图上。"
      ],
      hints: [
        "第 1 步 — 在 <code>gamow_integrand</code> 中先用 <code>E = np.asarray(E_keV, dtype=float)</code> 转换输入，同一套公式就能同时支持标量和 NumPy 数组。",
        "第 2 步 — 先算 <code>E0 = float((0.5 * KB_KEV_MK * T_MK * np.sqrt(E_G_keV)) ** (2.0 / 3.0))</code>，再在 <code>1e-6</code> 到 <code>20.0 * E0</code> 区间内配合 <code>points=[E0]</code> 积分。",
        "第 3 步 — 用 <code>gamow_integrand(E_grid, T, 493.0)</code> 除以 <code>gamow_integrand(E0, T, 493.0)</code> 完成归一化，使两条曲线共用 <code>[0, 1]</code> 的纵轴范围。"
      ],
      explain: [
        "传入 <code>points=[E0]</code> 能直接引导 <code>quad</code> 聚焦到狭窄的聚变峰，即使被积函数量级低至 \\(\\sim 10^{-6}\\) 也能保持数值积分精度。"
      ],
      testLabels: [
        "算出太阳 p-p 链 Gamow 峰值（约 5.91 keV）与积分面积，并绘制双温度对比图"
      ],
      openExploration: {
        title: "对比 p–p 链与 CNO 循环",
        intro: "扩展你的程序，直接探究恒星天体物理现象：",
        prompts: [
          "在 \\(15\\,\\text{MK}\\) 附近计算 p–p 链（\\(E_G = 493\\,\\text{keV}\\)）与 CNO 循环 p–\\(^{14}\\text{N}\\) 聚变（\\(E_G \\approx 45\\,000\\,\\text{keV}\\)）的温度敏感度指数 \\(\\nu = \\frac{\\ln(A(T_2)/A(T_1))}{\\ln(T_2/T_1)}\\)。为什么 CNO 循环对温度敏感得多？",
          "为两个积分乘上相对反应率比例因子，使 CNO 与 p–p 在 \\(T \\approx 17\\text{–}18\\,\\text{MK}\\) 左右相等，然后在对数纵轴（<code>ax.set_yscale(\"log\")</code>）上绘制两条反应率随温度变化的曲线，直观观察 p–p 与 CNO 的主导区间交点。"
        ]
      }
    }
  }
};
