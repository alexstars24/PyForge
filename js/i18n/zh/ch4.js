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
      "6": "定义函数时还不会执行函数体。在 <code>kelvin_to_celsius(300)</code> 这次调用中，传入的实参 <code>300</code> 成为参数 <code>k</code> 的值。<code>return</code> 把计算结果交回调用处，外层的 <code>print</code> 才把它显示出来。",
      "9": "只定义函数不会产生输出。练习里的“运行示例”会用题目给出的参数调用你的函数。旁边的“单步”可以逐行跟踪这次调用。两者都不改动草稿。“检查”还会测试其他情况。",
      "10": {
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
      "prompt": "一个调节器只接受指定范围内的数。给定一个数，返回距离它最近的允许值。",
      "specs": [
        "<code>clamp(value, low, high)</code> 接收三个数，且 <code>low &lt;= high</code>。",
        "范围内的值（包括两个端点）保持不变。范围外的值变为离它较近的端点。"
      ],
      "syntaxNote": "<code>def</code> 定义函数，调用时传入 3 和 4。<code>return</code> 把 12 交回给 <code>print</code>。",
      "reflection": [
        "两个边界都是 5 呢？",
        "允许的值只剩 5，原来是多少都不影响结果。"
      ],
      "hints": [
        "恰好等于上限时，返回值是多少？"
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
        "摄氏度和华氏度在 −40 度相同。你的结果符合吗？"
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
      "12": "最后一行输出 <code>None 8</code>。要求返回值的题目会检查调用者拿到的值，即使控制台上已经有了正确的数字。",
      "13": "下一题会用到以前报时的想法。除以 60 能分出整分钟和剩余的秒；把 47 除以 10，又能分出什么？因为 <code>47 = 4 * 10 + 7</code>，商表示有几个十，余数就是个位数字。"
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
        "只看完一位就返回，剩下的数字会怎样？"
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
        "某一位不匹配，能说明其他位也不匹配吗？"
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
      "5": "调用函数时，还可以按参数名传值——称为<strong>关键字参数</strong>（keyword arguments）——这样你就能直接覆盖第三个参数，而不必把第二个参数重打一遍：",
      "6": "第二次调用点名给 <code>punctuation</code> 传值，<code>greeting</code> 仍用默认值。如果写 <code>greet(\"Ada\", \".\")</code>，句点会按位置交给第二个参数，改掉的是问候语本身。不写名字时，顺序就很重要。"
    },
    "task": {
      "title": "灵活的价格格式化函数",
      "prompt": "生成一个带货币符号的含税价格标签。",
      "specs": [
        "<code>format_price(amount, currency=\"$\", tax_rate=0.0)</code> 接收税前价格。税率 <code>0.08</code> 表示税额是税前价格的 8%。",
        "返回一个字符串：货币符号后紧跟含税价格，固定显示两位小数。"
      ],
      "syntaxNote": "省略 <code>mark</code> 时默认用 <code>!</code>。这里按参数名传入 <code>?</code>，覆盖了默认值。",
      "reflection": [
        "省略可选参数和传入零一样吗？",
        "不一样。省略才选择默认值，零是明确给出的值。"
      ],
      "hints": [
        "两个可选参数都省略时，<code>format_price(5)</code> 应该返回什么？"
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
      "prompt": "求一个等差数列的和。",
      "specs": [
        "<code>sum_range(stop, start=0, step=1)</code> 从 <code>start</code> 出发，每次移动 <code>step</code>。步长可以是负数，但不能为零。",
        "沿移动方向到达或越过 <code>stop</code> 前就结束，不含终点。空数列的和为零。"
      ],
      "syntaxNote": "省略 <code>mark</code> 时默认用 <code>!</code>。这里按参数名传入 <code>?</code>，覆盖了默认值。",
      "hints": [
        "比较从 5 每次减 2 向 0 走，和从 0 每次加 2 向 5 走。"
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
      "0": "你算到一半调用了一个函数，碰巧写函数的人也用了变量名 <code>x</code>。调用结束后，你原来的数还在吗？一个名字在程序中的哪些地方能用，说的就是它的作用域（scope）。",
      "1": "在 <code>test</code> 里面赋值得到的是仅供这次调用使用的局部变量。函数外的赋值属于主程序。函数结束后，从 <code>test()</code> 下一行继续执行，此处的 <code>x</code> 仍然是 100。",
      "4": "参数也只在这次调用中有效。执行 <code>y = advance(x)</code> 时，Python 先读取外面的 <code>x</code>，再把它的值交给恰好也叫 <code>x</code> 的参数。注意最后是谁接收了返回值。",
      "6": "每次调用都有新的局部变量 <code>x</code>，初值都是 5。赋值只改变这次调用中的 <code>x</code>，外面的 <code>x</code> 仍然是 5，所以输出 <code>5 6 6</code>。把第二次调用改为 <code>advance(y)</code> 试试。"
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
        "本金 100，年利率 10%，第二年的利息是 10 还是 11？"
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
      "prompt": "按给定的时间间隔模拟运动，经过若干步后物体在哪里？",
      "specs": [
        "<code>position_after(x0, v0, a, dt, steps)</code> 的初始位置是 <code>x0</code>，初速度是 <code>v0</code>，加速度 <code>a</code> 恒定。",
        "每个时间段长度为 <code>dt</code>。这段时间的位移等于该段初速度乘以 <code>dt</code>，段末速度变化量为 <code>a × dt</code>。",
        "返回最终位置，舍入到小数点后四位。"
      ],
      "syntaxNote": "每次调用都有自己的 <code>x</code>。<code>advance(3, 2)</code> 返回 <code>7</code>。",
      "hints": [
        "按这道题的规则，初速度为零时，第一段的位移是多少？"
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
      "0": "数偶数需要回答两个问题：当前这个数是偶数吗？到目前为止，有几次答案为真？把第一个问题写成独立的辅助函数，就可以单独检查它，不用每次都跑完整个计数过程。",
      "1": "跟着 <code>count_evens(3)</code> 走一遍。它依次用 1、2、3 调用 <code>is_even</code>。得到的回答分别是 <code>False</code>、<code>True</code>、<code>False</code>，所以计数只变了一次。那 <code>count_evens(10)</code> 会返回多少？",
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
      "prompt": "日历需要判断闰年，并给出指定月份的天数。",
      "specs": [
        "<code>is_leap_year(year)</code> 返回布尔值。能被 4 整除的年份是闰年，但整百年还必须能被 400 整除。",
        "<code>days_in_month(year, month)</code> 返回该月天数，月份为 1–12。闰年 2 月有 29 天，平年 2 月有 28 天。4、6、9、11 月各有 30 天，其他月份有 31 天。"
      ],
      "syntaxNote": "<code>cost(2)</code> 调用 <code>square(2)</code> 得到 4，然后返回 <code>12</code>。",
      "reflection": [
        "闰年判断出错会影响四月吗？",
        "不会。二月天数随年份变化，四月始终是 30 天。"
      ],
      "hints": [
        "哪个月的天数会随年份变化？"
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
      "prompt": "一段旅程可能跨过午夜，一共用了多少分钟？",
      "specs": [
        "<code>minutes(h, m)</code> 返回从零点起经过的分钟数。小时取 0 到 23，分钟取 0 到 59。",
        "<code>elapsed(h1, m1, h2, m2)</code> 返回旅程持续的分钟数。用时不到一天，两个时刻相同表示用时为零。"
      ],
      "syntaxNote": "<code>areas(2, 3)</code> 两次调用辅助函数，返回的 4 和 9 相加得到 13。",
      "hints": [
        "从 23:59 到下一个 00:00 还差几分钟？"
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
      "0": "怎么给一个字母加 3？凯撒密码让每个字母沿字母表移动，标点和空格不变。先给每个字母的位置编号。还记得时钟的例子吗？绕完一整圈后，余数就告诉我们最后停在哪儿。",
      "1": "<code>ord</code> 把字符转成编码。<code>\"a\"</code> 的编码是 97，<code>\"y\"</code> 是 121。都减去 97，就从 0 开始编号，y 在第 24 号位置。前进三步到 27。用 <code>27 % 26</code> 绕回位置 1，加回 97 得到编码 98。<code>chr</code> 把这个编码转回字母 <code>\"b\"</code>。",
      "4": "大写字母有自己的起始编号，<code>ord(\"A\")</code> 是 65。试着把 <code>Z</code> 向后移一位。空格或数字移位后应该是什么样子？",
      "5": "Python 比较单个字符时看的是字符编码。英文大写字母的编码连续，小写字母也各自连续。下面的判断只检查大写字母的范围，标点不在其中。"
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
        "在这套规则中，<code>z</code> 之后是哪个字母？",
        "移动 26 位后，整条消息应当不变。"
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
        "2 后面的质数是多少？可以返回 2 本身吗？"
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
        "只传入温度时，默认要转换到哪种温标？"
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
