/* 第 4 章：函数抽象（课程 4.1–4.5、4.6 小项目、4.7 章末复习） */

export const ZH_CH4 = {
  "4.1": {
    "title": "定义函数与参数",
    "body": {
      "0": "你已经会调用 <code>print</code> 等函数。现在自己定义一个。希望 <code>double(4)</code> 得到 8，<code>double(7)</code> 得到 14。两次运算的规则相同，变化的只是传进来的数字。",
      "1": "<code>def double(n):</code> 的意思是“定义函数 double，它有一个名叫 n 的参数”。参数是给调用时传进来的值起的名字。冒号后缩进的部分是函数体。<code>return</code> 把算出的值送回调用它的位置。",
      "2": {
        "title": "定义与调用函数",
        "items": [
          [
            "def",
            "关键字（define 的缩写），用来定义函数；行尾必须加冒号 :。"
          ],
          [
            "param1, param2",
            "形参名；函数不需要输入时，括号留空写成 def f():。"
          ],
          [
            "return result",
            "把计算结果交还给调用处，并立刻结束本次函数调用。"
          ]
        ]
      },
      "4": "在 <code>double(4)</code> 中，4 是实参，也就是实际交给 <code>n</code> 的值。调用结果是 8，外层就相当于 <code>print(8)</code>。下一次调用重新开始，这次 <code>n</code> 是 7。",
      "6": "定义函数只是把它存进内存——缩进的函数体在被真正调用之前<strong>不会</strong>执行。运行下面的示例，观察每次调用怎样把新的实参交给形参 <code>k</code>：",
      "8": "调用 <code>kelvin_to_celsius(300)</code> 时，<code>k</code> 收到 <code>300</code>，<code>return</code> 把 <code>26.85</code> 交回调用处，再由 <code>print</code> 显示。下一行用 <code>k = 273.15</code> 再次调用同一函数，返回 <code>0.0</code>。",
      "10": "只定义函数不会产生输出。练习里的“运行示例”会用题目给出的参数调用你的函数。旁边的“单步”可以逐行跟踪这次调用。两者都不改动草稿。“检查”还会测试其他情况。",
      "11": {
        "headers": [
          "代码",
          "实际发生的事"
        ],
        "rows": [
          [
            "def double(n): …",
            "定义函数，还没有调用。"
          ],
          [
            "answer = double(4)",
            "n 取值 4。若返回 8，answer 就得到 8。"
          ],
          [
            "print(answer)",
            "显示 8。"
          ]
        ]
      }
    },
    "task": {
      "title": "将数值钳制在区间内",
      "prompt": "编写 clamp(value, low, high)，把数值限制在区间 [low, high] 内。",
      "specs": [
        "<code>clamp(value, low, high)</code> 接收三个数，满足 <code>low &lt;= high</code>。",
        "若 <code>value &lt; low</code> 返回 <code>low</code>；若 <code>value &gt; high</code> 返回 <code>high</code>；若 <code>low &lt;= value &lt;= high</code> 则原样返回 <code>value</code>。"
      ],
      "syntaxNote": "<code>def</code> 定义函数，调用时传入 3 和 4。<code>return</code> 把 12 交回给 <code>print</code>。",
      "reflection": [
        "两个边界都是 5 呢？",
        "允许的值只剩 5，原来是多少都不影响结果。"
      ],
      "hints": [
        "分别判断 <code>value &lt; low</code>（返回 <code>low</code>）和 <code>value &gt; high</code>（返回 <code>high</code>），其余情况直接返回 <code>value</code>。"
      ],
      "explain": [
        "<code>clamp(12, 0, 10)</code> 没有低于下限，却超过上限，因此返回 10。",
        "7 不满足前面两个条件，最后一行原样返回 7。执行返回语句就结束本次调用。"
      ],
      "testLabels": [
        "高于上界",
        "低于下界",
        "落在区间内",
        "恰好在边界上",
        "负浮点数区间",
        "两个边界相同"
      ]
    },
    "variant": {
      "title": "摄氏度转华氏度",
      "prompt": "把摄氏温度转换为华氏温度。",
      "specs": [
        "<code>c_to_f(celsius)</code> 返回华氏温度，不舍入。换算关系为 °F = °C × 9/5 + 32。"
      ],
      "syntaxNote": "<code>def</code> 定义函数，调用时传入 3 和 4。<code>return</code> 把 12 交回给 <code>print</code>。",
      "hints": [
        "直接返回 <code>celsius * 9 / 5 + 32</code>，不要四舍五入（可用 <code>-40</code> 验算，结果应为 <code>-40.0</code>）。"
      ],
      "explain": [
        "10 摄氏度先按 <code>9 / 5</code> 换算得到 18，再加偏移量得到 50。",
        "偏移量在换算后再加。代入零摄氏度可核对结果是否为 32。"
      ],
      "testLabels": [
        "0 °C -> 32.0 °F",
        "100 °C -> 212.0 °F",
        "-40 °C -> -40.0 °F"
      ]
    }
  },
  "4.2": {
    "title": "return 与 print 的区别及提前返回",
    "body": {
      "0": "假设你想先把一个数翻倍，再给结果加 1。屏幕上的 <code>10</code> 是给你看的，下一行代码需要拿到数字本身。",
      "1": "<strong><code>return</code></strong> 会把一个值交还给调用方，并立刻退出当前函数。如果函数执行到末尾也没有遇到 <code>return</code>，Python 会自动交回 <code>None</code>：",
      "2": {
        "question": "这段代码第二行会打印什么？",
        "options": [
          "result is: 10",
          "result is: None",
          "result is: 5",
          "报错（Error）"
        ],
        "explanation": "<code>double(5)</code> 在控制台打印出 <code>10</code>，随后执行到函数末尾却没有 <code>return</code> 语句，因此 <code>result</code> 收到的是 <code>None</code>。"
      },
      "4": "把下面的代码和前一页比较。即使在循环内，<code>return</code> 也会直接结束整个函数。第二个函数的最后一行只在循环没有找到匹配项时才执行。",
      "7": "循环试过 10、11、12、13 后找到 14。此时 <code>return n</code> 结束整次调用，连 15 都不会检查。若换成 <code>break</code>，只会离开循环，接着就会执行最后的 <code>return None</code>。",
      "9": "控制台显示的内容和调用者拿到的值可能不同。比较下面两次调用，它们的参数相同。",
      "11": {
        "headers": [
          "语句",
          "调用期间的输出",
          "保存的值"
        ],
        "rows": [
          [
            "a = show(4)",
            "8",
            "None"
          ],
          [
            "b = give(4)",
            "无",
            "8"
          ]
        ]
      },
      "12": "最后一行输出 <code>None 8</code>。当题目要求函数<strong>返回</strong>某个值时，测试检查的是返回值；如果只 <code>print</code> 到屏幕上而不 <code>return</code>，函数会返回 <code>None</code> 导致检查不通过。"
    },
    "task": {
      "title": "各位数字之和",
      "prompt": "一个整数的各位数字之和是多少？",
      "specs": [
        "<code>sum_digits(n)</code> 返回整数，负号不参与求和。零的各位数字之和为零。"
      ],
      "syntaxNote": "<code>abs</code> 去掉负号，<code>% 10</code> 取出最后一位数字（<code>7</code>），<code>// 10</code> 去掉最后一位（<code>4</code>）。<code>return</code> 把结果交回给调用处。",
      "reflection": [
        "如果只打印数字和，不返回，会怎样？",
        "调用处想把结果再加 1 时，得到的是 <code>None</code>，不是那个和。"
      ],
      "hints": [
        "先取 <code>n = abs(n)</code> 去掉负号，再用 <code>while n &gt; 0:</code> 不断用 <code>n % 10</code> 取末位累加、用 <code>n //= 10</code> 去掉末位。"
      ],
      "explain": [
        "<code>abs(-305)</code> 得到 305。每次对 10 取余得到末位，依次为 5、0、3。",
        "整除 10 去掉该位。循环结束时总和为 8。若初值为零，总和的初值已经是答案。"
      ],
      "testLabels": [
        "405 -> 9",
        "-99 -> 18",
        "0 -> 0",
        "123456 -> 21"
      ]
    },
    "variant": {
      "title": "整数中是否有这个数字？",
      "prompt": "一个整数中是否出现过指定的数字？",
      "specs": [
        "<code>has_digit(n, digit)</code> 返回 <code>True</code> 或 <code>False</code>。<code>digit</code> 是 0 到 9 中的一个数字，忽略 <code>n</code> 的正负号。",
        "整数 <code>0</code> 包含一个数字，就是零。"
      ],
      "syntaxNote": "比较会产生布尔值。这里函数返回 <code>True</code>。",
      "hints": [
        "单独处理 <code>n == 0</code>（返回 <code>digit == 0</code>）。其余情况逐位检查，一匹配就立刻返回 <code>True</code>，全部查完没找到再返回 <code>False</code>。"
      ],
      "explain": [
        "在 305 中找 0，先看到 5，再看到 0。一旦找到就可以直接返回。",
        "一次不匹配只能排除一位。所有位都不匹配才能返回 <code>False</code>。数字 0 不会进入循环，需要单独判断。"
      ],
      "testLabels": [
        "405 包含 0",
        "405 不含 7",
        "0 包含 0",
        "-82 包含 8"
      ]
    }
  },
  "4.3": {
    "title": "默认参数与关键字参数",
    "body": {
      "0": "假设一个问候函数里，绝大多数调用方都想用 <code>\"Hello\"</code> 和 <code>\"!\"</code>，只有少数人想自定义。如果强制每次调用都传齐全部三个参数，调用代码会显得冗长。",
      "1": "默认值是调用者省略某个参数时自动采用的值。<code>def greet(name, mark=\"!\"):</code> 中，<code>name</code> 必填，<code>mark</code> 可选。必填的位置参数写在前面。",
      "2": {
        "title": "默认参数与关键字参数",
        "items": [
          [
            "param=default",
            "带默认值的可选参数；必填参数必须写在可选参数前面。"
          ],
          [
            "name=value",
            "调用时按参数名传值，可以跳过前面的可选参数，直接指定某一项。"
          ]
        ]
      },
      "5": "调用函数时，还可以按形参名传值（称为<strong>关键字参数</strong>），这样就能直接修改后面的可选参数，而不必重填前面的参数：",
      "7": "第二次调用点名传入 <code>punctuation=\".\"</code>，所以 <code>greeting</code> 保持默认值 <code>\"Hello\"</code>。如果不写参数名而直接写 <code>greet(\"Ada\", \".\")</code>，句点会按位置填给第二个参数（<code>greeting</code>），结果就会变成 <code>\"., Ada!\"</code>。"
    },
    "task": {
      "title": "灵活的价格格式化函数",
      "prompt": "编写 format_price(amount, currency=\"$\", tax_rate=0.0)，返回带货币符号的含税价格字符串。",
      "specs": [
        "<code>amount</code> 是税前价，<code>tax_rate</code> 是小数税率（例如 <code>0.08</code> 表示 8% 税率，含税总价为 <code>amount * (1 + tax_rate)</code>）。",
        "返回字符串：货币符号 <code>currency</code> 后紧跟含税总价，固定保留 2 位小数（例如 <code>\"$10.80\"</code>）。"
      ],
      "syntaxNote": "省略 <code>mark</code> 时默认用 <code>!</code>。这里按参数名传入 <code>?</code>，覆盖了默认值。",
      "reflection": [
        "省略可选参数和传入零一样吗？",
        "不一样。省略才选择默认值，零是明确给出的值。"
      ],
      "hints": [
        "在 <code>def</code> 函数头里写上默认参数 <code>currency=\"$\"</code> 和 <code>tax_rate=0.0</code>，算出含税价后用带 <code>:.2f</code> 的 f-string 返回。"
      ],
      "explain": [
        "<code>format_price(20)</code> 使用两个默认值，得到 <code>\"$20.00\"</code>。",
        "<code>format_price(20, tax_rate=0.1)</code> 只修改税率，货币符号不变，结果为 <code>\"$22.00\"</code>。"
      ],
      "testLabels": [
        "默认货币且 0% 税率",
        "仅用关键字传入 tax_rate",
        "自定义货币与税率",
        "金额为零"
      ]
    },
    "variant": {
      "title": "可配置步长的区间求和",
      "prompt": "编写 sum_range(stop, start=0, step=1)，求从 start 到 stop 的等差数列之和。",
      "specs": [
        "从 <code>start</code> 出发，每次按非零步长 <code>step</code>（可正可负）移动，在到达或越过 <code>stop</code> 之前停止——与 <code>range(start, stop, step)</code> 的规则完全一致。",
        "返回整数总和；数列为空时返回 <code>0</code>。"
      ],
      "syntaxNote": "省略 <code>mark</code> 时默认用 <code>!</code>。这里按参数名传入 <code>?</code>，覆盖了默认值。",
      "hints": [
        "直接用内置的 <code>range(start, stop, step)</code> 遍历求和（注意 <code>range</code> 的参数顺序和函数头 <code>sum_range(stop, start=0, step=1)</code> 不同）。"
      ],
      "explain": [
        "<code>sum_range(8, start=2, step=2)</code> 依次取 2、4、6，总和为 12。",
        "函数的首个参数是 <code>stop</code>，而 <code>range</code> 的首个参数是 <code>start</code>。终点不包含在内。"
      ],
      "testLabels": [
        "sum_range(5) -> 10",
        "sum_range(10, start=2, step=2) -> 20",
        "sum_range(5, 5) -> 0"
      ]
    }
  },
  "4.4": {
    "title": "作用域与局部变量",
    "body": {
      "0": "变量的<strong>作用域</strong>（scope）指这个名字在程序里的可见范围。在函数内部赋值的变量都是<strong>局部变量</strong>，和函数外面同名的变量完全独立：",
      "2": "在 <code>test()</code> 里执行 <code>x = 5</code> 创建的是局部变量，函数结束就消失了。外面的 <code>x</code> 始终是 <code>100</code>，所以程序先后输出 <code>inside: 5</code> 和 <code>outside: 100</code>。",
      "4": "函数的形参同样是局部变量。每次调用都会拿到一份独立的参数值，在函数里修改它不会影响外面的变量：",
      "6": "两次调用都从外面的 <code>x</code> 读入 <code>5</code>，各自把局部 <code>x</code> 加 1 后返回 <code>6</code>。外面的 <code>x</code> 依然是 <code>5</code>，所以输出 <code>5 6 6</code>。如果想把更新后的结果接着传给第二次调用，就写成 <code>z = advance(y)</code>。"
    },
    "task": {
      "title": "复利增长计算器",
      "prompt": "一笔存款按年复利计息，几年后余额是多少？",
      "specs": [
        "<code>compound_amount(principal, annual_rate, years)</code> 的初始余额是本金。每年的利息按当年年初余额计算，包含之前的利息。<code>0.05</code> 表示年利率 5%。",
        "返回最终余额，舍入到小数点后两位。存零年时没有利息。"
      ],
      "syntaxNote": "每次调用都有自己的 <code>x</code>。<code>advance(3, 2)</code> 返回 <code>7</code>。",
      "reflection": [
        "第二次用相同参数调用，应该从上一次的余额接着算吗？",
        "不会。每次从本次参数开始。想继续，就把上次结果传过去。"
      ],
      "hints": [
        "循环 <code>years</code> 次，每年把余额乘以 <code>(1 + annual_rate)</code>，只在最后返回时舍入到两位小数。"
      ],
      "explain": [
        "本金 100、年利率 0.1，第一年末为 110。第二年以 110 为基数，增加 11。",
        "每次调用都重新设定金额。零年时本金不变。全部年份算完才舍入。"
      ],
      "testLabels": [
        "1000 元，年利率 5%，2 年",
        "0 年 -> 500.0",
        "1000 元，年利率 7%，10 年"
      ]
    },
    "variant": {
      "title": "一维运动步进器",
      "prompt": "编写 position_after(x0, v0, a, dt, steps)，按离散时间步模拟一维运动。",
      "specs": [
        "初始位置 <code>x = x0</code>，初速度 <code>v = v0</code>，恒定加速度 <code>a</code>。",
        "重复 <code>steps</code> 次：先更新位置（<code>x += v * dt</code>），再更新速度（<code>v += a * dt</code>）。",
        "返回最终的 <code>x</code>，舍入到小数点后 4 位。"
      ],
      "syntaxNote": "每次调用都有自己的 <code>x</code>。<code>advance(3, 2)</code> 返回 <code>7</code>。",
      "hints": [
        "循环里务必先更新位置（<code>x += v * dt</code>），再更新速度（<code>v += a * dt</code>），顺序颠倒会算错。"
      ],
      "explain": [
        "若 <code>x = 0</code>、<code>v = 2</code>、<code>a = 1</code>、<code>dt = 1</code>，第一步位置为 2，新速度为 3。",
        "第二步位置为 5。若先更新速度，就会把下一步的速度提前用于当前步。"
      ],
      "testLabels": [
        "匀速运动",
        "匀加速运动",
        "0 步 -> 保持 x0"
      ]
    }
  },
  "4.5": {
    "title": "辅助函数与问题拆解",
    "body": {
      "0": "如果一个问题包含两项独立工作——比如“判断一个数是不是偶数”和“统计范围内有几个偶数”——可以把小任务拆成<strong>辅助函数</strong>。这样每个函数都短小清晰，也方便单独测试：",
      "2": "<code>count_evens(10)</code> 依次遍历 <code>1..10</code>，每次调用 <code>is_even(i)</code>。每当 <code>is_even(i)</code> 返回 <code>True</code>（即 <code>2, 4, 6, 8, 10</code>），<code>count</code> 就加 1，最终返回 <code>5</code>。",
      "4": "一个函数调用另一个函数时，调用者先暂停。单看 <code>count_evens(3)</code> 的第二轮。",
      "5": {
        "headers": [
          "当前调用",
          "局部变量",
          "接下来"
        ],
        "rows": [
          [
            "count_evens(3)",
            "i = 2, count = 0",
            "调用 is_even(2)"
          ],
          [
            "is_even(2)",
            "n = 2",
            "返回 True"
          ],
          [
            "count_evens(3)",
            "i = 2, count = 0",
            "把 count 加到 1"
          ]
        ]
      },
      "6": "<code>if is_even(i):</code> 需要一个真假值。<code>i = 2</code> 时，辅助函数返回 <code>True</code>，调用处就相当于 <code>if True:</code>。这时辅助函数已经结束，外面的计数循环却还没结束。"
    },
    "task": {
      "title": "日历助手：某月有多少天",
      "prompt": "编写两个日历函数：判断闰年，以及返回指定月份的天数。",
      "specs": [
        "<code>is_leap_year(year)</code>：如果 <code>year</code> 能被 400 整除，<strong>或者</strong>能被 4 整除且不能被 100 整除，返回 <code>True</code>；否则返回 <code>False</code>。",
        "<code>days_in_month(year, month)</code>（月份 <code>1</code>–<code>12</code>）：2 月在闰年返回 <code>29</code>（平年返回 <code>28</code>），<code>4、6、9、11</code> 月返回 <code>30</code>，其余月份返回 <code>31</code>。"
      ],
      "syntaxNote": "<code>cost(2)</code> 调用 <code>square(2)</code> 得到 4，然后返回 <code>12</code>。",
      "reflection": [
        "闰年判断出错会影响四月吗？",
        "不会。二月天数随年份变化，四月始终是 30 天。"
      ],
      "hints": [
        "在 <code>days_in_month</code> 里处理 <code>month == 2</code> 时直接调用 <code>is_leap_year(year)</code>；4、6、9、11 月返回 <code>30</code>，其余返回 <code>31</code>。"
      ],
      "explain": [
        "只有二月的天数取决于年份。辅助函数对 1900 返回 <code>False</code>，对 2000 返回 <code>True</code>。",
        "二月已经返回 28 或 29，接下来四个小月返回 30。其余有效月份都有 31 天。"
      ],
      "testLabels": [
        "is_leap_year(2024) -> True",
        "is_leap_year(1900) -> False",
        "2024 年 2 月 -> 29",
        "1900 年 2 月 -> 28",
        "2000 年 2 月 -> 29",
        "4 月 -> 30",
        "12 月 -> 31"
      ]
    },
    "variant": {
      "title": "经过的分钟数",
      "prompt": "编写两个时间函数，计算两个时刻之间经过了多少分钟（可能跨午夜）。",
      "specs": [
        "<code>minutes(h, m)</code>：返回从 <code>00:00</code> 起经过的总分钟数（<code>h</code> 为 0–23，<code>m</code> 为 0–59）。",
        "<code>elapsed(h1, m1, h2, m2)</code>：返回从 <code>(h1, m1)</code> 到 <code>(h2, m2)</code> 的分钟数；如果结束时刻早于开始时刻，说明跨过了午夜（加上 24 小时）；时刻相同返回 <code>0</code>。"
      ],
      "syntaxNote": "<code>areas(2, 3)</code> 两次调用辅助函数，返回的 4 和 9 相加得到 13。",
      "hints": [
        "先用 <code>minutes(h, m)</code>（<code>60 * h + m</code>）把两个时刻都转成分钟数；如果 <code>end &lt; start</code>，给 <code>end</code> 加上 <code>24 * 60</code> 再减 <code>start</code>。"
      ],
      "explain": [
        "23:50 是第 1430 分钟。次日 00:10 放在同一条时间线上就是第 1450 分钟。",
        "相减得到 20。只有结束时刻更早才补一天，相同时不补。"
      ],
      "testLabels": [
        "零点",
        "最后一分钟",
        "同一小时",
        "跨正午",
        "跨午夜",
        "相同时刻"
      ]
    }
  },
  "4.6": {
    "title": "凯撒密码",
    "body": {
      "0": "凯撒密码把每个英文字母在 26 个字母表里向前或向后移动固定位数（超过 <code>z</code> 就绕回 <code>a</code>），空格和标点保持不变。为了对字母做加减，用 <code>ord()</code> 和 <code>chr()</code> 在字符和数字编码之间互相转换。",
      "1": "<code>ord(\"a\")</code> 是 <code>97</code>，<code>ord(\"y\")</code> 是 <code>121</code>。先减去 <code>97</code> 让字母对应 <code>0..25</code>（<code>y</code> 是 <code>24</code>），加上偏移量（<code>24 + 3 = 27</code>），用 <code>27 % 26 = 1</code> 绕回字母表开头，加回 <code>97</code> 得 <code>98</code>，再用 <code>chr(98)</code> 转回字母 <code>\"b\"</code>：",
      "4": "大写字母也有连续的编码，起点是 <code>ord(\"A\") == 65</code>（处理大写时改用 <code>base = ord(\"A\")</code>）。Python 按编码比较单个字符，因此 <code>\"A\" &lt;= ch &lt;= \"Z\"</code> 只对大写字母为 <code>True</code>，对小写字母、数字和标点都是 <code>False</code>："
    },
    "task": {
      "title": "凯撒密码加密与解密器",
      "prompt": "把消息中的每个英文字母沿字母表移动，越过一端就从另一端接着数。",
      "specs": [
        "<code>shift_char(ch, shift)</code> 返回一个字符。正数向后移，负数向前移。例如 <code>Z</code> 移动 1 位得到 <code>A</code>。",
        "<code>caesar(text, shift)</code> 返回移动后的整条消息。保留大小写，A–Z 和 a–z 之外的字符保持原样。"
      ],
      "syntaxNote": "<code>ord</code> 把字符转成编号，<code>chr</code> 把编号转回字符。这里输出 <code>66 C</code>。",
      "reflection": [
        "移动 26 位会发生什么？",
        "每个字母正好绕一圈回到原位，就像时针走完 12 个小时。"
      ],
      "hints": [
        "小写用 <code>base = ord(\"a\")</code>、大写用 <code>base = ord(\"A\")</code>，用 <code>(ord(ch) - base + shift) % 26</code> 处理越界绕回。",
        "在 <code>caesar(text, shift)</code> 里遍历 <code>text</code> 的每个字符，逐个调用 <code>shift_char(ch, shift)</code> 拼成结果。"
      ],
      "explain": [
        "<code>Z</code> 的编码减去 <code>A</code> 的编码得到位置 25。右移 2 得到 27，<code>27 % 26</code> 回到位置 1，也就是 <code>B</code>。",
        "处理小写字母时换一个起始编码。其他字符原样返回，所以空格仍在原位。"
      ],
      "testLabels": [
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
    "title": "第 4 章复习",
    "body": {},
    "task": {
      "title": "质数判断与下一个质数",
      "prompt": "给定一个整数，判断它是不是质数，并找出下一个质数。",
      "specs": [
        "<code>is_prime(n)</code> 返回布尔值。大于 1 且正因数只有 1 和自身的整数是质数。",
        "<code>next_prime(n)</code> 返回严格大于 <code>n</code> 的最小质数，即使 <code>n</code> 本身是质数也一样。"
      ],
      "syntaxNote": "最后一行用 2 调用 <code>cost</code>。它先等 <code>square(2)</code> 返回 4，再计算 <code>3 * 4</code>。最终结果交给 <code>print</code>。",
      "reflection": [
        "为什么测 9 和测 7 不一样？",
        "9 的一个因数恰好是它的平方根。如果跳过边界，就会漏掉 3。"
      ],
      "hints": [
        "<code>is_prime(n)</code> 先排除 <code>n &lt; 2</code>，只要找到一个能整除 <code>n</code> 的因子就立刻返回 <code>False</code>；<code>next_prime(n)</code> 从 <code>n + 1</code> 开始往上找。"
      ],
      "explain": [
        "找到一个因数就足以否决候选数。要判定为素数，则需要检查完还没找到因数。小于 2 的数先排除。",
        "13 之后的 14、15、16 都不符合，首个符合的是 17。从 14 开始避免把 13 本身返回。"
      ],
      "testLabels": [
        "is_prime(1)",
        "is_prime(2)",
        "is_prime(15)",
        "is_prime(97)",
        "next_prime(13)",
        "next_prime(0)",
        "next_prime(89)"
      ]
    },
    "variant": {
      "title": "温度转换器",
      "prompt": "将摄氏温度转换成指定温标。",
      "specs": [
        "<code>convert(celsius, to=\"F\")</code> 在目标为 <code>\"F\"</code> 时返回华氏温度（°C × 9/5 + 32），目标为 <code>\"K\"</code> 时返回开尔文温度（°C + 273.15）。",
        "其他温标返回 <code>None</code>。"
      ],
      "syntaxNote": "省略 <code>mark</code> 时默认用 <code>!</code>。这里按参数名传入 <code>?</code>，覆盖了默认值。",
      "hints": [
        "给参数写默认值 <code>to=\"F\"</code>，分别处理 <code>\"F\"</code> 和 <code>\"K\"</code>，其他情况返回 <code>None</code>。"
      ],
      "explain": [
        "零摄氏度对应 32 华氏度或 273.15 开尔文。不传目标单位时采用华氏度。",
        "未知单位会执行最后的返回语句。<code>None</code> 能和有效的零度区分开。"
      ],
      "testLabels": [
        "convert(100)",
        "convert(-40, \"F\")",
        "convert(0, to=\"K\")",
        "convert(25, to=\"X\")"
      ]
    }
  }
};
