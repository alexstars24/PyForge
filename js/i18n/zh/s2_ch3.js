/* Stage 2 · Chapter 3: Simplified Chinese Overlay (s2-3.1 to s2-3.7) */

export const ZH_S2_CH3 = {
  "s2-3.1": {
    title: "实用 OOP：__repr__、__eq__ 与 @dataclass",
    pin: "<code>from dataclasses import dataclass</code> · <code>@dataclass</code> · <code>def __repr__(self):</code>",
    body: {
      0: "在 Stage 1 中，你已经用 <code>__init__</code> 和 <code>__str__</code> 写过基础的类——这是 <strong>OOP</strong>（Object-Oriented Programming，面向对象编程）的起点。但只要一开始比较两个实例或者打印对象列表，两个默认行为就会带来不便。",
      1: "默认情况下，<code>a == b</code> 只检查两个变量名是否指向内存里的同一个对象，而不检查它们的字段值是否相同。打印对象列表时，显示的也是像 <code>&lt;PlainStar object at 0x...&gt;</code> 这样的内存地址：",
      4: "Python 会把各种内置行为交给类上的双下划线方法来处理。定义 <code>__repr__(self)</code>（<em>representation</em> 的缩写，意为表示形式）可以控制对象在列表和调试器中的显示方式（<code>{self.name!r}</code> 会通过 <code>repr()</code> 给字符串加上引号）。",
      5: "定义 <code>__eq__(self, other)</code>（<em>equal</em> 的缩写，意为相等判断）可以控制 <code>a == b</code> 的返回值。先用内置函数 <code>isinstance(other, Star)</code>（意为“是……的实例”）确认 <code>other</code> 确实是 <code>Star</code>，再去读取它的字段：",
      8: "给每个数据类手动编写 <code>__init__</code>、<code>__repr__</code> 和 <code>__eq__</code> 非常重复。要看懂 Python 如何把这件事自动化，需要先认识一个小特性：<strong>装饰器（decorator）</strong>。",
      9: "因为类和函数一样都是普通对象，你可以把一个类传给辅助函数，让它返回一个修改后的类。在 <code>class C:</code> 正上方写上 <code>@wrap</code>，Python 就会在创建完 <code>C</code> 之后立刻执行 <code>C = wrap(C)</code>：",
      12: "标准库 <code>dataclasses</code> 提供的 <code>@dataclass</code> 就是一个装饰器函数。它会读取类里的字段类型标注（<code>Star.__annotations__</code>），并自动替你生成 <code>__init__</code>、<code>__repr__</code> 和 <code>__eq__</code>：",
      15: "看看 <code>@dataclass</code> 如何把字段默认值和按值相等判断结合在一起：",
      16: {
        question: "这段代码会打印什么？",
        options: ["True", "False", "Point(x=3, y=0.0)", "报错"],
        explanation: "<code>Point(3)</code> 会自动补上默认值 <code>y=0.0</code>，自动生成的 <code>__eq__</code> 按字段值逐项比较，因此返回 <code>True</code>。"
      }
    },
    task: {
      title: "粒子数据类（Particle）",
      prompt: "创建一个 <code>Particle</code> 数据类，用来存储物理属性并计算动量和动能。",
      specs: [
        "定义 <code>@dataclass</code> 类 <code>Particle</code>，包含字段 <code>name: str</code>、<code>mass: float</code> 和 <code>speed: float = 0.0</code>。",
        "添加方法 <code>momentum(self)</code>，返回质量乘以速率。",
        "添加方法 <code>kinetic_energy(self)</code>，返回二分之一质量乘以速率平方。",
        "字段相同的两个粒子必须满足 <code>==</code> 为真，并生成标准 dataclass 格式的 <code>repr()</code>。"
      ],
      hints: [
        "从 <code>dataclasses</code> 导入 <code>dataclass</code>，并把 <code>@dataclass</code> 直接写在 <code>class Particle:</code> 上方。",
        "在类体顶部声明带类型标注的字段（<code>name: str</code>、<code>mass: float</code>、<code>speed: float = 0.0</code>），下面照常写普通方法。"
      ],
      explain: [
        "<code>@dataclass</code> 根据字段类型标注自动生成 <code>__init__</code>、<code>__repr__</code> 和 <code>__eq__</code>。"
      ],
      testLabels: [
        "默认速率与按值相等判断",
        "动量与动能计算",
        "dataclass 自动生成的可读 repr"
      ]
    },
    variant: {
      title: "为 Vector2D 自定义 + 运算符",
      prompt: "构建一个 <code>Vector2D</code> 数据类，支持用 <code>+</code> 做向量加法以及标量缩放。",
      specs: [
        "定义 <code>@dataclass class Vector2D</code>，包含字段 <code>x: float</code> 和 <code>y: float</code>。",
        "支持 <code>v1 + v2</code> 返回分量相加后的新 <code>Vector2D</code>，且不改动原来的两个向量。",
        "添加方法 <code>scale(self, factor)</code>，返回各分量乘以 <code>factor</code> 后的新 <code>Vector2D</code>。"
      ],
      hints: [
        "Python 在计算 <code>a + b</code> 时会自动调用 <code>a.__add__(b)</code>。"
      ],
      explain: [
        "定义 <code>__add__</code> 可以让 <code>Vector2D</code> 直接配合 Python 标准的 <code>+</code> 运算符使用。"
      ],
      testLabels: [
        "使用 + 运算符做向量加法",
        "scale 返回新向量且不修改原向量"
      ]
    }
  },

  "s2-3.2": {
    title: "继承与组合",
    pin: "<code>class Child(Parent):</code> · <code>super().__init__(...)</code> · <code>isinstance(obj, Parent)</code>",
    body: {
      0: "假设你已经写好了一个通用的 <code>Sensor</code> 类用来记录读数，现在还需要一个带温度单位的专用类 <code>TempSensor</code>。如果把所有方法复制粘贴到第二个类里，以后修一个 bug 就得同时改两处。",
      1: "写成 <code>class TempSensor(Sensor):</code> 就把子类和父类关联起来了。当你对一个对象调用方法时，Python 会沿着一条固定的查找链依次寻找，称为<strong>方法解析顺序（Method Resolution Order，MRO）</strong>：先看实例本身，再看它所属的类，接着看父类，一直到 <code>object</code>。调用 <code>super().__init__(...)</code> 会执行父类的初始化方法：",
      4: "因为 Python 在 MRO 中先查子类再查父类，在子类里定义同名方法就会<strong>重写（override）</strong>父类的版本。",
      5: "在重写后的方法内部，调用 <code>super().label()</code> 可以直接复用父类版本，让子类在父类结果的基础上做扩展，而不必从头重写：",
      8: "继承会把子类和父类紧密绑定在一起：修改父类可能会破坏子类。只有当子类确实是父类的一种特化——即真正的 <strong>is-a（是一种）</strong> 关系，子类能无缝替换父类出现的任何地方——才适合用继承。",
      9: "当一个对象<strong>包含</strong>其他对象时（例如一个 <code>Station</code> 观测站里装着多个 <code>Sensor</code> 传感器），直接把它们存进属性即可。这种设计方式叫作<strong>组合（composition）</strong>，它能让每个类保持精简、彼此独立：",
      12: "运用 MRO 查找规则判断下面这段代码：当 <code>Sub().show()</code> 执行 <code>Base.show</code> 时，其中的 <code>self</code> 属于哪个类？",
      13: {
        question: "这段代码会打印什么？",
        options: ["[sub]", "[base]", "sub", "报错"],
        explanation: "<code>Sub</code> 从 <code>Base</code> 继承了 <code>show()</code>，但运行时的 <code>self</code> 仍是 <code>Sub</code> 的实例。查找 <code>self.tag()</code> 会从 <code>Sub</code> 开始，因此返回 <code>\"sub\"</code>。"
      }
    },
    task: {
      title: "天体基类与绕日行星子类",
      prompt: "编写基类 <code>Body</code> 以及继承自 <code>Body</code> 的特化子类 <code>Planet</code>。",
      specs: [
        "<code>Body(name, mass_kg)</code> 保存 <code>name</code> 和 <code>mass_kg</code>；其 <code>describe()</code> 返回 <code>\"&lt;name&gt; (&lt;mass&gt; kg)\"</code>，其中质量采用保留 2 位小数的科学计数法（如 <code>5.97e+24</code>）。",
        "<code>Planet(name, mass_kg, orbit_au)</code> 继承自 <code>Body</code>，并额外保存 <code>orbit_au</code>。",
        "<code>Planet.period_years()</code> 返回开普勒公转周期 <code>orbit_au ** 1.5</code>。",
        "<code>Planet.describe()</code> 在 <code>Body.describe()</code> 的基础上扩展，返回 <code>\"&lt;body description&gt; at &lt;orbit_au&gt; AU\"</code>。"
      ],
      hints: [
        "用 <code>{self.mass_kg:.2e}</code> 将质量格式化为保留 2 位小数的科学计数法。",
        "在 <code>Planet.__init__</code> 中调用 <code>super().__init__(name, mass_kg)</code>，在 <code>Planet.describe</code> 中调用 <code>super().describe()</code>。"
      ],
      explain: [
        "<code>Planet</code> 通过 <code>super()</code> 把公共属性存储和基础格式化逻辑委托给 <code>Body</code>。"
      ],
      testLabels: [
        "基类 Body 的 describe()",
        "Planet 继承 Body 并计算公转周期"
      ]
    },
    variant: {
      title: "组合模式：传感器观测站",
      prompt: "使用组合模式构建持有多个 <code>Sensor</code> 实例的 <code>Station</code> 类。",
      specs: [
        "定义 <code>Sensor(sid, value)</code>，保存 <code>sid</code> 和 <code>value</code>。",
        "定义 <code>Station(name)</code>，初始不含任何传感器；提供 <code>add(sensor)</code> 添加一个 <code>Sensor</code>，以及 <code>average()</code> 返回所有传感器读数的平均值（为空时返回 <code>0.0</code>）。"
      ],
      hints: [
        "在 <code>Station.__init__</code> 中初始化 <code>self.sensors = []</code>，除以 <code>len(self.sensors)</code> 之前先处理列表为空的情况。"
      ],
      explain: [
        "组合让 <code>Sensor</code> 和 <code>Station</code> 保持松耦合，也更容易分别测试。"
      ],
      testLabels: [
        "计算已添加传感器的平均值",
        "空观测站返回 0.0"
      ]
    }
  },

  "s2-3.3": {
    title: "用 raise 做防御性校验",
    pin: "<code>raise ValueError(\"message\")</code> · <code>except ValueError as e:</code>",
    body: {
      0: "悄无声息算错的结果，比立刻崩溃的程序更难排查。如果一个物理函数收到负质量或低于绝对零度的温度却继续往下算，这个错误数值就会一路污染后续所有步骤。",
      1: "与其返回 <code>-1</code> 之类含糊的特殊值，不如在函数开头先校验输入，遇到非法调用立刻用 <code>raise ValueError(\"...\")</code> 拦住。调用方可以用 <code>except ValueError as e:</code> 捕获该异常对象并读取报错信息：",
      4: "选用恰当的内置异常类型，能让调用方清楚究竟出了什么错，并精确捕获对应的故障：",
      5: {
        headers: ["异常类型", "何时抛出"],
        rows: [
          ["ValueError", "类型正确但数值非法（如负质量、空列表）"],
          ["TypeError", "传入了错误的类型（如需要数字却传了字符串）"],
          ["KeyError / IndexError", "查找的键不存在或下标越界"]
        ]
      },
      7: "看看当显式参数校验放在算术运算之前时，最终会触发哪一种异常：",
      8: {
        question: "这段代码会打印什么？",
        options: ["VE", "ZDE", "None", "报错"],
        explanation: "前置检查 <code>if x == 0: raise ValueError(...)</code> 在执行到 <code>1 / x</code> 之前就触发了，因此会由 <code>except ValueError</code> 分支捕获。"
      }
    },
    task: {
      title: "安全的万有引力计算",
      prompt: "编写 <code>gravity_force(m1, m2, r)</code> 计算牛顿万有引力，同时拒绝不合物理实际的输入。",
      specs: [
        "使用万有引力常量 <code>G = 6.674e-11</code> 和公式 <code>G * m1 * m2 / r ** 2</code>。",
        "只要任意质量或距离不是正数（<code>m1 &lt;= 0</code>、<code>m2 &lt;= 0</code> 或 <code>r &lt;= 0</code>），就抛出 <code>ValueError</code>。",
        "输入合法时以 <code>float</code> 返回万有引力大小。"
      ],
      hints: [
        "先用 <code>if m1 &lt;= 0 or m2 &lt;= 0 or r &lt;= 0: raise ValueError(...)</code> 校验输入，确保 <code>r == 0</code> 不会进入除法。",
        "校验通过后，使用 <code>G = 6.674e-11</code> 返回 <code>G * m1 * m2 / (r ** 2)</code>。"
      ],
      explain: [
        "把全部输入校验放在最前面，就能将零距离和负质量统一拦截为一条清晰的 <code>ValueError</code>。"
      ],
      testLabels: [
        "地球表面 1 kg 物体的重力",
        "距离为零时抛出 ValueError",
        "负质量时抛出 ValueError"
      ]
    },
    variant: {
      title: "带严格校验的加权平均",
      prompt: "编写 <code>weighted_mean(values, weights)</code> 计算加权平均值，同时严格校验全部前置条件。",
      specs: [
        "若任一序列为空、两者长度不等、存在负权重，或权重总和为 <code>0</code>，均抛出 <code>ValueError</code>。",
        "否则返回加权平均值 <code>sum(v * w) / sum(w)</code>。"
      ],
      hints: [
        "做除法前依次检查是否为空及长度一致、是否存在负权重（<code>any(w &lt; 0 for w in weights)</code>）以及 <code>sum(weights) == 0</code>。"
      ],
      explain: [
        "显式校验可以在坏的实验输入算出误导性结果之前将其及时拦下。"
      ],
      testLabels: [
        "合法的加权平均",
        "长度不一致时抛出 ValueError",
        "出现负权重时抛出 ValueError",
        "总权重为零时抛出 ValueError"
      ]
    }
  },

  "s2-3.4": {
    title: "用 assert 编写自动测试",
    pin: "<code>assert actual == expected, \"context\"</code> · 覆盖常规、边界与异常情况",
    body: {
      0: "靠肉眼看几行 <code>print()</code> 输出来验证函数，一旦一周后改了代码就会失效——修好一个情况时，很可能会悄无声息地破坏原先能跑通的旧情况。",
      1: "Python 的 <code>assert condition, \"message\"</code> 会自动检验条件：为真时安静通过，为假时立刻抛出 <code>AssertionError</code> 中断运行。把断言写进 <code>test_*()</code> 函数里，就能一键重新验证全部场景：",
      4: "扎实的测试通常覆盖三类场景：常规输入、<strong>边界情况（boundary cases）</strong>（0、空列表、恰好落在阈值上），以及非法输入必须抛出异常的<strong>错误情况（error cases）</strong>。",
      5: "观察如何只用普通的 <code>assert</code> 和 <code>try/except</code> 验证某个函数确实抛出了 <code>ValueError</code>（另外别忘了比较浮点数时要用像 <code>abs(a - b) &lt; 1e-6</code> 这样的容差，而不是 <code>==</code>）：",
      8: "看看测试函数内部的一条断言失败后会发生什么：",
      9: {
        question: "这段代码会打印什么？",
        options: ["caught: wrong sum", "after", "caught: AssertionError", "无输出"],
        explanation: "失败的 <code>assert</code> 会立刻抛出 <code>AssertionError(\"wrong sum\")</code>，跳过后面的 <code>print(\"after\")</code>。"
      }
    },
    task: {
      title: "编写能抓出 Bug 的测试套件",
      prompt: "编写测试函数 <code>test_normalize(fn)</code>，验证任意候选实现 <code>normalize(nums)</code> 是否正确——该函数应按 <code>(x - lo) / (hi - lo)</code> 把非空数字列表缩放到 <code>[0.0, 1.0]</code>，并在输入为空或所有元素相等时抛出 <code>ValueError</code>。",
      specs: [
        "定义 <code>test_normalize(fn)</code>，接收一个候选函数 <code>fn</code>。",
        "传入正确的 <code>normalize</code> 实现时，测试必须静默通过（不抛出任何异常）。",
        "如果 <code>fn</code> 对常规列表（如 <code>[10, 20, 30]</code>）或含负数的列表（如 <code>[-10, 0, 10]</code>）算出的缩放结果不对，必须抛出 <code>AssertionError</code>。",
        "如果 <code>fn</code> 在空列表（<code>[]</code>）或常数列表（如 <code>[5, 5]</code>）上忘记抛出 <code>ValueError</code>，也必须抛出 <code>AssertionError</code>。"
      ],
      hints: [
        "逐元素带浮点容差比较结果列表：<code>assert all(abs(a - b) &lt; 1e-6 for a, b in zip(got, want))</code>。",
        "同时测试 <code>[10, 20, 30]</code> → <code>[0.0, 0.5, 1.0]</code> 和 <code>[-10, 0, 10]</code> → <code>[0.0, 0.5, 1.0]</code>。",
        "用一小段 <code>try / except ValueError:</code> 搭配 <code>assert raised</code>，验证 <code>fn([])</code> 和 <code>fn([5, 5])</code> 都会抛出 <code>ValueError</code>。"
      ],
      explain: [
        "专门针对边界条件和异常路径去测试另一个函数，正是真实项目中写 <code>pytest</code> 测试套件的核心习惯。"
      ],
      testLabels: [
        "对正确的 normalize 实现顺利通过",
        "捕获错误的缩放公式",
        "捕获空输入未抛 ValueError 的缺陷",
        "捕获常数列表未抛 ValueError 的缺陷"
      ]
    }
  },

  "s2-3.5": {
    title: "算法效率（Big-O）与二分查找",
    pin: "<code>x in set_items</code> → O(1) · <code>lo, hi = 0, len(a) - 1</code> · <code>mid = (lo + hi) // 2</code>",
    body: {
      0: "用毫秒数去衡量一段脚本快不快，结果取决于你的电脑处理器。<strong>大 O 记号（Big-O notation）</strong>撇开硬件速度，直接描述随着输入规模 <em>n</em> 增大，执行步数如何增长。",
      1: "当 <em>n</em> 翻倍时：O(n) 的线性扫描步数翻倍（2 倍），O(n²) 的嵌套循环步数变成 4 倍，而 O(log n) 的查找仅仅多出 1 步：",
      2: {
        headers: ["增长量级", "n = 100,000 时的步数", "常见 Python 操作"],
        rows: [
          ["O(1)", "约 1 步", "d[key]、x in my_set、list[i]"],
          ["O(log n)", "约 17 步", "有序列表上的二分查找"],
          ["O(n)", "100,000 步", "x in my_list、单层 for 循环"],
          ["O(n log n)", "约 170 万步", "sorted(items)"],
          ["O(n^2)", "100 亿步", "嵌套循环，或在循环内做列表查找"]
        ]
      },
      4: "<code>list</code> 只按位置存元素，没有按值建立索引，因此 <code>x in my_list</code> 只能从下标 0 开始逐个扫描——时间复杂度为 O(n)。而 <code>set</code> 和 <code>dict</code> 会计算 <code>x</code> 的<strong>哈希值（hash）</strong>，大约只需 1 步就能直接跳到对应的内存槽位——时间复杂度为 O(1)：",
      7: "哈希表擅长精确匹配查找，却无法回答带顺序的查询（例如“找出第一个 &gt;= 200 的时间戳”）。在<em>已排序</em>的列表上，<strong>二分查找（binary search）</strong>用下标 <code>lo</code> 和 <code>hi</code> 夹住候选区间，并检查中点 <code>mid = (lo + hi) // 2</code>。",
      8: "每比较一次就能排除掉剩下元素的一半。不断对半折减最多只需 <strong>log₂(n)</strong> 次检查（即 <em>n</em> 能连续除以 2 多少次），因此 20 次检查就能覆盖超过一百万个元素。Python 的标准库 <code>bisect</code> 模块提供了内置的二分查找：",
      11: "验证一下不断对半折减把 1,024 缩到 0 只需要几步：",
      12: {
        question: "对 n = 1024 反复整除 2 直到变为 0，一共需要多少步？",
        explanation: "因为 2<sup>10</sup> = 1024，反复对半折减只需 11 步就能减到 0，而不必逐个扫描 1,024 项。"
      }
    },
    task: {
      title: "首个大于等于目标值的下标（下界查找）",
      prompt: "使用二分查找编写 <code>lower_bound(sorted_nums, target)</code>，找出 <code>target</code> 在有序列表中首次出现（或应当插入）的位置。",
      specs: [
        "返回满足 <code>sorted_nums[i] &gt;= target</code> 的最小下标 <code>i</code>。",
        "当 <code>target</code> 出现多次时，返回它<em>第一次</em>出现的下标。",
        "如果所有元素都小于 <code>target</code> 或列表为空，返回 <code>len(sorted_nums)</code>。",
        "必须使用二分查找，在 O(log n) 时间内完成。"
      ],
      hints: [
        "维护半开查找区间 <code>lo, hi = 0, len(sorted_nums)</code>，循环条件写作 <code>while lo &lt; hi:</code>。",
        "若 <code>sorted_nums[mid] &lt; target</code>，排除左半区设 <code>lo = mid + 1</code>；否则保留 <code>mid</code> 设 <code>hi = mid</code>。"
      ],
      explain: [
        "在 <code>sorted_nums[mid] &gt;= target</code> 时收紧为 <code>hi = mid</code>，区间最终会收敛到最左侧的合法下标，与 <code>bisect.bisect_left</code> 行为一致。"
      ],
      testLabels: [
        "找出重复元素的首次出现位置",
        "位于两个值之间的插入点",
        "目标小于全部元素、大于全部元素或列表为空"
      ]
    },
    variant: {
      title: "快速找出两份星表的公共编号",
      prompt: "编写 <code>common_ids(list_a, list_b)</code>，返回一个排好序的列表，包含同时出现在两份列表中的唯一编号，且在数万条数据下依然迅速。",
      specs: [
        "返回同时出现在 <code>list_a</code> 和 <code>list_b</code> 中的去重元素，按升序排列。",
        "避免 O(n²) 的嵌套扫描，使包含 20,000 个元素的列表几乎瞬间跑完。"
      ],
      hints: [
        "<code>sorted(set(list_a) &amp; set(list_b))</code> 可以在线性时间内算出交集。"
      ],
      explain: [
        "基于哈希表的集合交集避免了反复线性扫描 <code>list_b</code>。"
      ],
      testLabels: [
        "基础交集",
        "大规模输入依然快速完成"
      ]
    }
  },

  "s2-3.6": {
    title: "观测日志引擎",
    pin: "<code>@dataclass</code> · <code>raise ValueError</code> · <code>dict</code> 索引 · <code>bisect.bisect_left</code> / <code>bisect_right</code>",
    body: {
      0: "把本章学到的概念整合成一个小型科学数据引擎：用 <code>@dataclass</code> 定义结构化记录，用 <code>raise ValueError</code> 严格校验输入，并同时支持按目标名称和按时间窗口快速查询。",
      1: "Python 标准库的 <code>bisect</code> 模块可以在 O(log n) 时间内定位有序列表上闭区间的左右端点：<code>bisect_left</code> 找到第一个 <code>&gt;= start</code> 的下标，<code>bisect_right</code> 找到第一个 <code>&gt; end</code> 的下标："
    },
    task: {
      title: "观测日志引擎",
      prompt: "编写 <code>Observation</code> 数据类与 <code>ObsLog</code> 存储类，支持带校验的插入、按目标快速查找以及闭区间时间窗口查询。",
      specs: [
        "定义 <code>@dataclass class Observation</code>，包含字段 <code>time_s: int</code>、<code>target: str</code>、<code>flux: float</code>。",
        "定义 <code>class ObsLog</code>，其 <code>add(obs)</code> 拒绝负流量（<code>flux &lt; 0</code>）以及严格早于最近一条记录的时间戳，遇到非法输入抛出 <code>ValueError</code>。",
        "<code>by_target(target)</code> 以 O(1) 查找时间返回一个新列表，包含 <code>target</code> 的所有观测记录（不存在则返回 <code>[]</code>）。",
        "<code>in_window(t_start, t_end)</code> 以 O(log n) 查找时间返回所有满足 <code>t_start &lt;= obs.time_s &lt;= t_end</code> 的观测记录。"
      ],
      hints: [
        "在 <code>ObsLog</code> 内部维护三个属性：观测记录列表、平行的有序时间戳列表，以及从目标名称映射到其记录列表的字典。",
        "在 <code>by_target</code> 中返回 <code>list(self.index.get(target, []))</code>，防止调用方误改内部索引。",
        "对时间戳列表调用 <code>bisect.bisect_left</code> 和 <code>bisect.bisect_right</code>，再用得到的区间切片 <code>self.records[left:right]</code>。"
      ],
      explain: [
        "平行的时间戳列表可直接交给 <code>bisect</code> 完成 O(log n) 窗口切片，而字典索引提供 O(1) 的按目标查询。"
      ],
      testLabels: [
        "拒绝负流量与乱序时间戳",
        "按目标名称快速查找",
        "时间窗口查询返回精确切片"
      ]
    }
  },

  "s2-3.7": {
    title: "第 3 章复习",
    body: {},
    task: {
      title: "带校验的交易账本",
      prompt: "设计 <code>Trade</code> 记录类与 <code>Ledger</code> 账本类，确保每笔交易合法并支持按代码快速查询。",
      specs: [
        "定义 <code>Trade</code> 数据类，包含字段 <code>symbol: str</code>、<code>qty: int</code> 和 <code>price: float</code>。",
        "定义 <code>Ledger</code>，其 <code>record(trade)</code> 在 <code>trade.qty &lt;= 0</code> 或 <code>trade.price &lt;= 0</code> 时抛出 <code>ValueError</code>。",
        "<code>total_value(symbol)</code> 返回该代码所有交易的 <code>qty * price</code> 总和（保留 2 位小数；未出现过则返回 <code>0.0</code>），且查询时不能每次都扫描全部交易。",
        "<code>symbols()</code> 返回所有已记录代码的升序列表。"
      ],
      hints: [
        "在 <code>record(trade)</code> 中先校验 <code>if trade.qty &lt;= 0 or trade.price &lt;= 0: raise ValueError(...)</code>，再更新状态。",
        "维护一个累计字典 <code>self._totals = {}</code>，在 <code>record(trade)</code> 中实时更新，这样 <code>total_value(symbol)</code> 就是 O(1)，<code>symbols()</code> 返回 <code>sorted(self._totals)</code>。"
      ],
      explain: [
        "插入时就同步累计每个代码的总金额，既让每次查询达到 O(1)，又能在改动状态前拦截非法交易。"
      ],
      testLabels: [
        "准确追踪各代码总金额与有序代码列表",
        "拒绝非正数量或非正价格"
      ]
    },
    variant: {
      title: "有序数据的区间计数",
      prompt: "编写 <code>count_in_range(sorted_nums, lo, hi)</code>，在 O(log n) 时间内统计落入闭区间 <code>[lo, hi]</code> 的元素个数。",
      specs: [
        "如果 <code>lo &gt; hi</code>，抛出 <code>ValueError</code>。",
        "返回 <code>sorted_nums</code> 中满足 <code>lo &lt;= x &lt;= hi</code> 的元素 <code>x</code> 的个数。"
      ],
      hints: [
        "用 <code>bisect.bisect_right(sorted_nums, hi)</code> 减去 <code>bisect.bisect_left(sorted_nums, lo)</code>。"
      ],
      explain: [
        "两次二分查找即可在 O(log n) 时间内直接算出精确个数，无需遍历切片。"
      ],
      testLabels: [
        "正确统计重复值与边界值",
        "超出范围时返回 0",
        "无效区间抛出 ValueError"
      ]
    }
  }
};
