/* 第 4 章：函数抽象（课程 4.1–4.5、4.6 小项目、4.7 章末复习） */

export const ZH_CH4 = {
  "4.1": {
    title: "定义函数与参数",
    pin: "<code>def name(params):</code> · <code>return value</code>",
    body: {
      0: "假设你的程序需要在五个不同的地方把开尔文温度换算成摄氏温度。把 <code>k - 273.15</code> 复制粘贴五遍会让代码显得杂乱——以后一旦公式改动，你还得把五处全找出来改一遍。",
      1: "<strong>函数</strong>（function）把一段可复用的步骤封装在一个名字底下，带有输入（称为<strong>形参 / parameters</strong>）和输出。写法是先写 <code>def</code>（<em>define</em> 的缩写，意为“定义”），接着写函数名、圆括号里的参数、冒号 <code>:</code>，以及缩进的函数体。",
      3: "<strong>要点：</strong>运行一段 <code>def</code> 语句块只是把这份配方<em>存起来</em>，里面的代码此时还不会执行。只有当你传入具体数值（称为<strong>实参 / arguments</strong>）去<strong>调用</strong>（call）这个函数时，函数体才会运行，而整个调用表达式的值就是函数返回的结果：",
      6: "从这一章开始，大多数练习都会要求你定义函数，而不再调用 <code>input()</code>。点击<strong>检查</strong>时，PyForge 会直接用多组测试参数调用你的函数；你自己点击<strong>运行</strong>或<strong>单步</strong>调试时，可以在代码底部临时加一行 <code>print(...)</code> 来查看结果。"
    },
    task: {
      title: "将数值钳制在区间内",
      prompt: "编写函数 <code>clamp(value, low, high)</code>，把一个数限制在闭区间 <code>[low, high]</code> 内。",
      specs: [
        "定义 <code>def clamp(value, low, high):</code>。",
        "若 <code>value &lt; low</code> 则返回 <code>low</code>，若 <code>value &gt; high</code> 则返回 <code>high</code>，否则返回 <code>value</code>。"
      ],
      hints: [
        "每条分支都必须使用 <code>return</code>，切勿使用 <code>print</code>。",
        "<pre>def clamp(value, low, high):\n    if value &lt; low:\n        return low\n    if value &gt; high:\n        return high\n    return value</pre>"
      ],
      explain: [
        "因为 <code>return</code> 会立刻结束函数，代码只要能走到最后一行，就说明 <code>value</code> 一定已经落在区间内。"
      ],
      testLabels: [
        "高于上界",
        "低于下界",
        "落在区间内",
        "恰好在边界上",
        "负浮点数区间"
      ]
    },
    variant: {
      title: "摄氏度转华氏度",
      prompt: "编写函数 <code>c_to_f(celsius)</code>，返回 <code>celsius * 9 / 5 + 32</code>。",
      specs: [
        "定义 <code>def c_to_f(celsius):</code>，直接返回浮点计算结果，不要四舍五入。"
      ],
      hints: [
        "直接返回 <code>celsius * 9 / 5 + 32</code>。"
      ],
      explain: [
        "把结果返回给调用者，就能把 <code>c_to_f</code> 自由嵌入其他表达式中复用。"
      ],
      testLabels: [
        "0 °C -> 32.0 °F",
        "100 °C -> 212.0 °F",
        "-40 °C -> -40.0 °F"
      ]
    }
  },

  "4.2": {
    title: "return 与 print 的区别及提前返回",
    pin: "<code>return value</code> 立即退出函数，并把结果交还给调用者",
    body: {
      0: "<code>print()</code> 只是把文字显示在屏幕上给人看——程序的其余部分既无法保存它，也不能拿它继续做计算。",
      1: "<strong><code>return</code></strong> 会把一个值交还给调用方，并立刻退出当前函数。如果函数执行到末尾也没有遇到 <code>return</code>，Python 会自动交回 <code>None</code>：",
      2: {
        question: "这段代码第二行会打印什么？",
        options: ["result is: 10", "result is: None", "result is: 5", "报错（Error）"],
        explanation: "<code>double(5)</code> 在控制台打印出 <code>10</code>，随后执行到函数末尾却没有 <code>return</code> 语句，因此 <code>result</code> 收到的是 <code>None</code>。"
      },
      4: "因为 <code>return</code> 一执行就会马上离开函数，你在循环里只要找到答案就可以直接提前返回——不需要额外的 <code>break</code> 或标记变量："
    },
    task: {
      title: "各位数字之和",
      prompt: "编写函数 <code>sum_digits(n)</code>，返回整数 <code>n</code> 的十进制各位数字之和（忽略负号）。",
      specs: [
        "定义 <code>def sum_digits(n):</code>，开头先做 <code>n = abs(n)</code>（内置函数 <code>abs()</code>，即 <em>absolute</em>，返回非负绝对值）。",
        "用 <code>while</code> 循环配合 <code>% 10</code>（取出末位数字）和 <code>// 10</code>（去掉末位数字）累加，最后 <code>return</code> 总和。"
      ],
      hints: [
        "先用 <code>n = abs(n)</code> 处理负数输入，并在循环前初始化 <code>total = 0</code>。",
        "当 <code>n &gt; 0</code> 时，把 <code>n % 10</code> 加到 <code>total</code>，再更新 <code>n //= 10</code>，循环结束后 <code>return total</code>。"
      ],
      explain: [
        "<code>n % 10</code> 剥出个位数字，<code>n //= 10</code> 把其余各位整体右移一位。"
      ],
      testLabels: [
        "405 -> 9",
        "-99 -> 18",
        "0 -> 0",
        "123456 -> 21"
      ]
    },
    variant: {
      title: "提前返回：是否包含指定数字",
      prompt: "编写函数 <code>has_digit(n, digit)</code>，如果十进制数 <code>n</code> 中出现过数字 <code>digit</code> 则返回 <code>True</code>。",
      specs: [
        "定义 <code>def has_digit(n, digit):</code>（注意正确处理 <code>n == 0</code> 的情况）。",
        "只要某一位匹配就立刻返回 <code>True</code>；整轮循环结束仍未找到再返回 <code>False</code>。"
      ],
      hints: [
        "开头先特判 <code>if n == 0: return digit == 0</code>。"
      ],
      explain: [
        "一旦发现目标数字，提前 <code>return True</code> 就会立刻中止循环。"
      ],
      testLabels: [
        "405 包含 0",
        "405 不含 7",
        "0 包含 0",
        "-82 包含 8"
      ]
    }
  },

  "4.3": {
    title: "默认参数与关键字参数",
    pin: "<code>def f(req, opt=default):</code> · 关键字调用：<code>f(10, opt=2)</code>",
    body: {
      0: "假设一个问候函数里，绝大多数调用方都想用 <code>\"Hello\"</code> 和 <code>\"!\"</code>，只有少数人想自定义。如果强制每次调用都传齐全部三个参数，调用代码会显得冗长。",
      1: "在 <code>def</code> 语句头里给参数指定一个固定的<strong>默认值</strong>（如数字、字符串或 <code>None</code>——不要用列表这类可变容器当默认值，原因会在 Stage 2 讲到），调用时就可以省略该参数。没有默认值的必填参数必须始终排在前面。",
      3: "调用函数时，还可以按参数名传值——称为<strong>关键字参数</strong>（keyword arguments）——这样你就能直接覆盖第三个参数，而不必把第二个参数重打一遍："
    },
    task: {
      title: "灵活的价格格式化函数",
      prompt: "编写函数 <code>format_price(amount, currency=\"$\", tax_rate=0.0)</code>，返回计入税率后的格式化价格字符串。",
      specs: [
        "定义 <code>def format_price(amount, currency=\"$\", tax_rate=0.0):</code>。",
        "计算 <code>total = amount * (1 + tax_rate)</code>，并返回 <code>f\"{currency}{total:.2f}\"</code>。"
      ],
      hints: [
        "参数名必须严格写为 <code>amount, currency=\"$\", tax_rate=0.0</code>，关键字调用才能正确匹配。"
      ],
      explain: [
        "设置默认值后，调用方可以只按关键字覆盖 <code>tax_rate</code>，同时沿用默认的 <code>\"$\"</code>。"
      ],
      testLabels: [
        "默认货币且 0% 税率",
        "仅用关键字传入 tax_rate",
        "自定义货币与税率",
        "金额为零"
      ]
    },
    variant: {
      title: "可配置步长的区间求和",
      prompt: "编写函数 <code>sum_range(stop, start=0, step=1)</code>，返回 <code>range(start, stop, step)</code> 的总和。",
      specs: [
        "定义 <code>def sum_range(stop, start=0, step=1):</code> 并返回累加和。"
      ],
      hints: [
        "遍历 <code>range(start, stop, step)</code> 并累加到 <code>total</code> 中。"
      ],
      explain: [
        "必填参数 <code>stop</code> 位于两个带默认值的可选参数之前。"
      ],
      testLabels: [
        "sum_range(5) -> 10",
        "sum_range(10, start=2, step=2) -> 20",
        "sum_range(5, 5) -> 0"
      ]
    }
  },

  "4.4": {
    title: "作用域与局部变量",
    pin: "在 <code>def</code> 内赋值的变量都是局部的 · 数据通过参数传入、通过 <code>return</code> 传出",
    body: {
      0: "设想如果一份 1000 行的程序里所有变量都全局共享：你调用了一个辅助函数，里面恰好也用到了名为 <code>total</code> 的循环变量，你的 <code>total</code> 就会被悄悄覆盖掉。",
      1: "为了避免名字冲突，每次函数调用都会获得一块专属的独立工作区——称为<strong>局部栈帧</strong>（local frame）——用来存放自己的参数和变量。在函数内部写 <code>x = 5</code> 只会创建一个独立的局部 <code>x</code>，外层的全局 <code>x</code> 丝毫不受影响：",
      4: "在函数里读取外层常量（例如 <code>G = 6.674e-11</code>）完全没问题，但有一条细微规则必须留意：Python 在<em>运行函数之前</em>就已经确定好每个名字的作用域。只要函数体内任何位置给某个名字赋了值，Python 就会把它在整个函数内都视作局部变量——如果在赋值之前先读取它，就会报 <code>UnboundLocalError</code>。对于会变化的数据，始终通过参数传进去、通过 <code>return</code> 传出来。"
    },
    task: {
      title: "复利增长计算器",
      prompt: "编写一个自包含的函数 <code>compound_amount(principal, annual_rate, years)</code>，只使用自身的形参和局部变量。",
      specs: [
        "定义 <code>def compound_amount(principal, annual_rate, years):</code>。",
        "令 <code>amount = float(principal)</code>，对 <code>range(years)</code> 中的每一年都乘以 <code>(1 + annual_rate)</code>。",
        "返回 <code>round(amount, 2)</code>。"
      ],
      hints: [
        "在函数内部初始化局部变量 <code>amount = float(principal)</code>。",
        "用 <code>for _ in range(years):</code> 循环执行 <code>amount *= (1 + annual_rate)</code>，最后返回 <code>round(amount, 2)</code>。"
      ],
      explain: [
        "使用局部状态能保证反复调用函数时，前后两次调用之间不会互相污染数值。"
      ],
      testLabels: [
        "1000 元，年利率 5%，2 年",
        "0 年 -> 500.0",
        "1000 元，年利率 7%，10 年"
      ]
    },
    variant: {
      title: "一维运动步进器",
      prompt: "编写函数 <code>position_after(x0, v0, a, dt, steps)</code>，连续 <code>steps</code> 步依次更新 <code>x += v * dt</code> 和 <code>v += a * dt</code>。",
      specs: [
        "定义 <code>def position_after(x0, v0, a, dt, steps):</code> 并返回 <code>round(x, 4)</code>。"
      ],
      hints: [
        "在 <code>for _ in range(steps):</code> 中先更新 <code>x</code>，再更新 <code>v</code>。"
      ],
      explain: [
        "局部变量让每次模拟运行彼此隔离，互不干扰。"
      ],
      testLabels: [
        "匀速运动",
        "匀加速运动",
        "0 步 -> 保持 x0"
      ]
    }
  },

  "4.5": {
    title: "辅助函数与问题拆解",
    pin: "一个辅助函数只做一件事 · 直接返回布尔表达式（<code>return n % 2 == 0</code>）",
    body: {
      0: "把一个多步骤问题全塞进一整段长代码里，出了错很难定位。<strong>问题拆解</strong>（decomposition）把任务分成若干个小辅助函数，每个函数只负责一件清晰且能单独测试的小事，再在更高层的函数里把它们组合起来。",
      1: "留意下面的 <code>is_even(n)</code> 直接返回布尔比较表达式 <code>n % 2 == 0</code>（它本身就已经是 <code>True</code> 或 <code>False</code>），而 <code>count_evens</code> 读起来就像一句直白的自然语言："
    },
    task: {
      title: "日历助手：某月有多少天",
      prompt: "编写辅助函数 <code>is_leap_year(year)</code>，再编写调用它的 <code>days_in_month(year, month)</code>。",
      specs: [
        "定义 <code>def is_leap_year(year):</code>，返回 <code>True</code> 或 <code>False</code>。",
        "定义 <code>def days_in_month(year, month):</code>：4、6、9、11 月返回 <code>30</code>；2 月通过 <code>is_leap_year</code> 判断返回 <code>29</code> 或 <code>28</code>；其余月份返回 <code>31</code>。"
      ],
      hints: [
        "在 <code>is_leap_year</code> 中直接返回 <code>year % 4 == 0 and (year % 100 != 0 or year % 400 == 0)</code>。",
        "在 <code>if month == 2:</code> 分支里调用 <code>is_leap_year(year)</code>。"
      ],
      explain: [
        "把闰年规则抽离进独立的辅助函数，能让 <code>days_in_month</code> 既清晰又容易测试。"
      ],
      testLabels: [
        "is_leap_year(2024) -> True",
        "is_leap_year(1900) -> False",
        "2024 年 2 月 -> 29",
        "1900 年 2 月 -> 28",
        "2000 年 2 月 -> 29",
        "4 月 -> 30",
        "12 月 -> 31"
      ]
    },
    variant: {
      title: "借助辅助函数统计质数",
      prompt: "编写 <code>is_prime(n)</code> 和 <code>count_primes(limit)</code>，统计 <code>2</code> 到 <code>limit</code>（含）之间的质数个数。",
      specs: [
        "定义 <code>def is_prime(n):</code>，只需检查从 <code>2</code> 到 <code>int(n ** 0.5)</code> 的因子。",
        "定义 <code>def count_primes(limit):</code>，在内部调用 <code>is_prime</code>。"
      ],
      hints: [
        "当 <code>n &lt; 2</code>，或 <code>range(2, int(n ** 0.5) + 1)</code> 中有任意 <code>d</code> 能整除 <code>n</code> 时，立刻返回 <code>False</code>。"
      ],
      explain: [
        "试除到 √n 就已经足够，因为大于 √n 的因子必定会配对一个小于 √n 的因子。"
      ],
      testLabels: [
        "is_prime(1) -> False",
        "is_prime(2) -> True",
        "is_prime(9) -> False",
        "count_primes(10) -> 4",
        "count_primes(30) -> 10"
      ]
    }
  },

  "4.6": {
    title: "凯撒密码",
    pin: "<code>ord(ch)</code> → Unicode 码点 · <code>chr(code)</code> → 字符 · <code>(pos + shift) % 26</code>",
    body: {
      0: "<strong>凯撒密码</strong>（Caesar cipher）通过把文本中的每个字母在字母表里向后移动 <code>shift</code> 位来加密（超过 <code>z</code> 时绕回 <code>a</code>），同时保留空格和标点不动。按 <code>-shift</code> 再移回去就能解密。",
      1: "计算机内存只存数字，因此 <strong>Unicode</strong> 标准为每个字符分配了唯一的整数编号（<code>'a'</code> 是 97，<code>'A'</code> 是 65）。有两个内置函数负责它们之间的转换：<code>ord(ch)</code>（<em>ordinal</em> 的缩写，即序号编号）返回字符对应的整数码，<code>chr(code)</code>（<em>character</em> 的缩写，即字符）把整数码转回字符：",
      4: "把程序干净地拆成两个函数：负责单个字符移位的辅助函数 <code>shift_char(ch, shift)</code>，以及处理整段消息的 <code>caesar(text, shift)</code>。"
    },
    task: {
      title: "凯撒密码加密与解密器",
      prompt: "编写凯撒密码函数，分别保持大小写字母不变，非字母字符原样保留。",
      specs: [
        "定义 <code>def shift_char(ch, shift):</code>。",
        "若 <code>'a' &lt;= ch &lt;= 'z'</code>，用 <code>% 26</code> 在小写 <code>a</code>–<code>z</code> 之间循环移位；若 <code>'A' &lt;= ch &lt;= 'Z'</code>，在大写 <code>A</code>–<code>Z</code> 之间循环移位；否则原样返回 <code>ch</code>。",
        "定义 <code>def caesar(text, shift):</code>，对 <code>text</code> 中的每个字符调用 <code>shift_char(ch, shift)</code> 并返回拼接后的结果字符串。"
      ],
      hints: [
        "小写字母的做法：设 <code>base = ord('a')</code>，然后 <code>return chr(base + (ord(ch) - base + shift) % 26)</code>。Python 的 <code>%</code> 会自动正确处理负移位。",
        "大写字母把基准换成 <code>ord('A')</code>，公式完全相同。",
        "在 <code>caesar(text, shift)</code> 里，用 <code>for ch in text:</code> 循环累加 <code>out += shift_char(ch, shift)</code>。"
      ],
      explain: [
        "Python 的取模 <code>% 26</code> 总能把负数偏移规整地回绕到 <code>0..25</code> 范围内，因此加密（<code>+shift</code>）和解密（<code>-shift</code>）可以共用同一个函数。"
      ],
      testLabels: [
        "小写回绕：z + 2 -> b",
        "大写回绕：A - 1 -> Z",
        "非字母字符原样保留",
        "加密 'Hello, Mars!' (+3)",
        "解密还原 (-3)",
        "大位移量（+29 等价于 +3）"
      ]
    }
  },

  "4.7": {
    title: "第 4 章复习",
    body: {},
    task: {
      title: "质数判断与下一个质数",
      prompt: "编写两个函数：一个用来判断整数是不是质数，另一个用来找给定整数之后的下一个质数。",
      specs: [
        "<code>is_prime(n)</code>：若 <code>n</code> 是质数返回 <code>True</code>，否则返回 <code>False</code>。质数是大于 1 且除了 1 和自身之外没有其他正因子的整数。",
        "<code>next_prime(n)</code>：返回严格大于 <code>n</code> 的最小质数。",
        "<code>next_prime</code> 应当调用 <code>is_prime</code>，不要把判断逻辑再写一遍。"
      ],
      hints: [
        "在 <code>is_prime</code> 开头，遇到 <code>n &lt; 2</code> 直接返回 <code>False</code>。",
        "然后尝试从 2 到 <code>n - 1</code> 的每个除数 <code>d</code>；只要 <code>n % d == 0</code> 就返回 <code>False</code>。如果整个循环跑完都没整除，返回 <code>True</code>。",
        "在 <code>next_prime</code> 里从 <code>n + 1</code> 开始，每次加 1，直到 <code>is_prime</code> 返回 True。"
      ],
      explain: [
        "循环内一旦找到一个因子就提前 <code>return False</code>，不用再继续试除。",
        "实际上只需试除到 √n 即可，因为较大的因子必定与较小的因子成对出现；那种写法速度更快，但返回结果完全一致。"
      ],
      testLabels: [
        "is_prime(1)",
        "is_prime(2)",
        "is_prime(15)",
        "is_prime(97)",
        "next_prime(13)",
        "next_prime(0)",
        "next_prime(89)"
      ]
    },
    variant: {
      title: "温度转换器",
      prompt: "编写一个函数，把摄氏温度转换为华氏度或开尔文，默认转换为华氏度。",
      specs: [
        "定义 <code>convert(celsius, to=\"F\")</code>。",
        "<code>to=\"F\"</code> 返回 <code>celsius * 9 / 5 + 32</code>；<code>to=\"K\"</code> 返回 <code>celsius + 273.15</code>。",
        "<code>to</code> 为其他任意值时返回 <code>None</code>。",
        "函数只返回数值，不要打印任何内容。"
      ],
      hints: [
        "默认值直接写在参数列表里：<code>def convert(celsius, to=\"F\"):</code>。",
        "对 <code>to</code> 使用 <code>if</code> / <code>elif</code>，每个分支各自 <code>return</code>。函数走到末尾未遇到 <code>return</code> 时会自动返回 <code>None</code>。"
      ],
      explain: [
        "末尾的 <code>return None</code> 虽然可以省略（Python 默认也会返回 None），但显式写出来能让意图更清楚。"
      ],
      testLabels: [
        "convert(100)",
        "convert(-40, \"F\")",
        "convert(0, to=\"K\")",
        "convert(25, to=\"X\")"
      ]
    }
  }
};
