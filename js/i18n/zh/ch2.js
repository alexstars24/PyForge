/* 第 2 章：条件分支（课程 2.1–2.5、2.6 小项目、2.7 章末复习） */

export const ZH_CH2 = {
  "2.1": {
    title: "比较运算与 if / else",
    pin: "<code>==</code> <code>!=</code> <code>&lt;</code> <code>&lt;=</code> <code>&gt;</code> <code>&gt;=</code> · <code>if cond:</code> / <code>else:</code>（缩进 4 空格）",
    body: {
      0: "在第 1 章里，文件里的每一行代码每次运行都会被执行。真实程序必须能根据数据做出反应——例如只在电量低时发出警告，或者拒绝错误的密码。",
      1: "要做判断，Python 会先求值一个<strong>比较表达式</strong>，得到 <code>True</code> 或 <code>False</code>（即 <code>bool</code> 布尔值）。Python 有六种比较运算符：<code>==</code>（等于）、<code>!=</code>（不等于）、<code>&lt;</code>、<code>&lt;=</code>、<code>&gt;</code> 和 <code>&gt;=</code>。",
      3: "<strong>常见混淆——为什么用 <code>==</code> 而不是 <code>=</code>？</strong>单个 <code>=</code> 已经表示“给变量赋值”（<code>x = 5</code>）。两个等号 <code>==</code> 才是提出一个是非问题：“这两个值相等吗？”（<code>x == 5</code>）。",
      4: "还要注意边界值：当 <code>temp = 0</code> 时，<code>temp &gt; 0</code> 是 <code>False</code>，而 <code>temp &gt;= 0</code> 才是 <code>True</code>。",
      5: {
        question: "这段代码会打印什么？",
        explanation: "<code>0 &gt; 0</code> 为 <code>False</code>（严格大于），而 <code>0 &gt;= 0</code> 为 <code>True</code>（大于或等于）。"
      },
      7: "<code>if</code> 语句只在条件为 <code>True</code> 时执行它的<strong>代码块</strong>（一组缩进对齐的语句）；可选的 <code>else</code> 代码块则在条件为 <code>False</code> 时执行。两个语句头末尾都要加冒号 <code>:</code>，每个分支里的代码都要缩进 <strong>4 个空格</strong>。",
      8: "Python 靠缩进来判断哪些行属于分支<em>内部</em>、分支又在哪里结束。留意下面这行 <code>print(\"Check complete\")</code> 没有缩进，所以不管 <code>battery</code> 是多少，它都会执行："
    },
    task: {
      title: "限速检查器",
      prompt: "读入车速和道路限速，报告驾驶员是否在限速范围内。",
      specs: [
        "按顺序读入两个整数：<code>speed</code> 和 <code>limit</code>。",
        "如果 <code>speed &lt;= limit</code>，打印 <code>OK</code>。",
        "否则打印 <code>Over by &lt;diff&gt; km/h</code>，其中 <code>diff</code> 等于 <code>speed - limit</code>。"
      ],
      hints: [
        "用 <code>int(input())</code> 读入两个整数，并用 <code>if speed &lt;= limit:</code> 判断。",
        "<pre>if speed &lt;= limit:\n    print(\"OK\")\nelse:\n    print(f\"Over by {speed - limit} km/h\")</pre>"
      ],
      explain: [
        "使用 <code>speed &lt;= limit</code> 可以把刚好等于限速的情况也算作 <code>OK</code>。"
      ],
      testLabels: [
        "低于限速（限速 60，车速 55）",
        "恰好等于限速（限速 60，车速 60）",
        "超速（限速 60，车速 74）"
      ]
    },
    variant: {
      title: "冰点警报",
      prompt: "读入摄氏水温（float），如果 <code>&lt;= 0</code> 打印 <code>Freezing</code>，否则打印 <code>Above freezing</code>。",
      specs: [
        "读入 <code>temp_c = float(input())</code>。",
        "当 <code>temp_c &lt;= 0</code> 时打印 <code>Freezing</code>，否则打印 <code>Above freezing</code>。"
      ],
      hints: [
        "使用 <code>&lt;= 0</code>，这样边界值 <code>0.0</code> 也会归入结冰分支。"
      ],
      explain: [
        "<code>&lt;=</code> 判断把 <code>0.0</code> 也包含在了结冰分支里。"
      ],
      testLabels: [
        "-1.5 °C -> Freezing",
        "0 °C -> Freezing",
        "4.2 °C -> Above freezing"
      ]
    }
  },

  "2.2": {
    title: "用 elif 做多路分支",
    pin: "<code>if</code> / <code>elif</code> / <code>else</code> · 只执行第一个 <code>True</code> 分支",
    body: {
      0: "假设分数 <code>95</code> 只应该评为 <code>A</code>。如果你把 <code>if score &gt;= 90:</code> 和 <code>if score &gt;= 80:</code> 写成两条独立的 <code>if</code> 语句，<em>两个</em>条件都会成立，Python 就会把 <code>A</code> 和 <code>B</code> 都打印出来。",
      1: "在 <code>if</code> 和 <code>else</code> 之间加上 <code>elif</code>（<em>else if</em> 的缩写，意为“否则如果”），就能把多个选项串成同一条分支链：Python 从上往下逐一检查，<strong>只执行第一个为 <code>True</code> 的分支</strong>，然后跳过后面所有分支。",
      4: "因为 Python 遇到第一个匹配就会停下，<strong>分支的排列顺序至关重要</strong>。把宽松条件写在严格条件前面，会把本该走下面分支的情况提前截走：",
      5: {
        question: "当 score 是 95 时，这条有问题的分支链会打印什么？",
        options: ["Honors", "Pass", "先打印 Pass，再打印 Honors", "什么都不打印"],
        explanation: "因为程序先检查 <code>95 &gt;= 60</code> 并且结果为 <code>True</code>，Python 打印完 <code>Pass</code> 就会直接跳过后面的 <code>elif</code>。务必把更严格的阈值（以及非法输入检查）放在最上面。"
      }
    },
    task: {
      title: "成绩等级判定",
      prompt: "把百分制数字分数转换成字母等级，同时拦截 0–100 之外的非法输入。",
      specs: [
        "读入一个整数 <code>score</code>。",
        "如果 <code>score &lt; 0</code> 或 <code>score &gt; 100</code>，打印 <code>Invalid</code>。",
        "否则按区间打印：<code>A</code>（90–100）、<code>B</code>（80–89）、<code>C</code>（70–79）、<code>D</code>（60–69）或 <code>F</code>（0–59）。"
      ],
      hints: [
        "先在最前面用两个分支过滤非法分数：<code>if score &lt; 0:</code> 和 <code>elif score &gt; 100:</code>。",
        "后面的分数阈值从高到低排：90、80、70、60，最后用 <code>else</code> 输出 F。"
      ],
      explain: [
        "先检查越界分数，可以防止 105 落进 <code>&gt;= 90</code> 分支（到 2.3 课你会用 <code>or</code> 把前两个条件合二为一）。"
      ],
      testLabels: [
        "90 -> A",
        "84 -> B",
        "70 -> C",
        "61 -> D",
        "42 -> F",
        "-5 -> Invalid",
        "105 -> Invalid"
      ]
    },
    variant: {
      title: "恒星光谱型分类",
      prompt: "根据恒星表面温度（单位：开尔文 K），判断它所属的光谱型（O、B、A、F、G、K、M）。",
      specs: [
        "读入一个整数 <code>temp_k</code>。",
        "按温度打印：<code>O</code>（&gt;= 30000）、<code>B</code>（&gt;= 10000）、<code>A</code>（&gt;= 7500）、<code>F</code>（&gt;= 6000）、<code>G</code>（&gt;= 5200）、<code>K</code>（&gt;= 3700）或 <code>M</code>（&lt; 3700）。"
      ],
      hints: [
        "阈值从 30000 一路降到 3700，最后把 <code>M</code> 放进 <code>else</code>。"
      ],
      explain: [
        "按降序排列阈值，每颗恒星都会准确落入对应的光谱型字母。"
      ],
      testLabels: [
        "太阳（5778 K）-> G",
        "天狼星（9940 K）-> A",
        "参宿四（3500 K）-> M",
        "蓝巨星（35000 K）-> O"
      ]
    }
  },

  "2.3": {
    title: "组合条件（and、or、not）",
    pin: "<code>not</code> → <code>and</code> → <code>or</code> · 链式比较：<code>0 &lt;= x &lt;= 100</code>",
    body: {
      0: "很多时候单次比较远远不够——比如判断一个数是否落在某个区间内，或者检查用户是否已登录<em>并且</em>拥有权限。Python 用三个关键字组合布尔判断：<code>and</code>（两边都为 True 才成立）、<code>or</code>（至少一边为 True 即成立）和 <code>not</code>（把 True/False 取反）。",
      1: "就像数学里乘法优先于加法一样，Python 的逻辑优先级是先算 <code>not</code>，再算 <code>and</code>，最后算 <code>or</code>。只要同时混用了 <code>and</code> 和 <code>or</code>，就加上圆括号，让意图一目了然。",
      3: "检查数值范围时，Python 支持像数学一样的链式比较：<code>0 &lt;= x &lt;= 100</code> 就是 <code>0 &lt;= x and x &lt;= 100</code> 的简洁写法。",
      4: "<code>and</code> 和 <code>or</code> 还具备<strong>短路求值</strong>（short-circuit evaluation）机制：Python 从左往右计算，一旦结果已经确定就立刻停下，不再计算右边。下面因为 <code>x != 0</code> 是 <code>False</code>，Python 根本不会去执行 <code>10 / x</code>，从而避免了除零崩溃："
    },
    task: {
      title: "闰年判断",
      prompt: "判断一个公历年份是不是闰年。",
      specs: [
        "读入一个整数 <code>year</code>。",
        "闰年规则：能被 <code>4</code> 整除，并且（不能被 <code>100</code> 整除，或者能被 <code>400</code> 整除）。",
        "打印 <code>Leap year</code> 或 <code>Common year</code>。"
      ],
      hints: [
        "能被 <code>n</code> 整除写作 <code>year % n == 0</code>。",
        "用括号把整百年判断括起来：<code>year % 4 == 0 and (year % 100 != 0 or year % 400 == 0)</code>。"
      ],
      explain: [
        "圆括号确保 <code>and</code> 作用在整个 <code>or</code> 组合条件上。"
      ],
      testLabels: [
        "2024 -> Leap year",
        "1900 -> Common year",
        "2000 -> Leap year",
        "2026 -> Common year"
      ]
    },
    variant: {
      title: "合法三角形检查",
      prompt: "读入三条边长 <code>a</code>、<code>b</code>、<code>c</code>（float），若三边均为正数且满足三角形不等式，打印 <code>Valid</code>，否则打印 <code>Invalid</code>。",
      specs: [
        "读入三个浮点数：<code>a</code>、<code>b</code>、<code>c</code>。",
        "要求三条边全部 <code>&gt; 0</code>，且同时满足 <code>a + b &gt; c</code>、<code>a + c &gt; b</code> 和 <code>b + c &gt; a</code>。"
      ],
      hints: [
        "可以把整条 <code>and</code> 表达式先存进布尔变量 <code>ok</code> 里，代码更清楚。"
      ],
      explain: [
        "同时检查正数条件和三组两边之和，可以拦住零边、负边以及退化成直线的“扁平”三角形。"
      ],
      testLabels: [
        "3, 4, 5 -> Valid",
        "1, 2, 3 -> Invalid",
        "-2, 4, 4 -> Invalid"
      ]
    }
  },

  "2.4": {
    title: "清理文本与真值（Truthiness）",
    pin: "<code>input().strip().lower()</code> · <code>cmd in (\"a\", \"b\")</code>",
    body: {
      0: "在 Python 眼里，<code>\"YES\"</code>、<code>\"yes \"</code> 和 <code>\"yes\"</code> 是三个互不相同的字符串。真实用户经常会不小心多打空格或大写字母，所以程序在做比较前通常会先清理文本。",
      1: "字符串自带一批称为<strong>方法</strong>（method）的内置操作，通过点号调用：<code>.strip()</code> 去掉首尾空白，<code>.lower()</code> 返回全小写副本。连写 <code>input().strip().lower()</code> 可以一步清理杂乱输入，而 <code>in (\"yes\", \"y\")</code> 可以检查一个值是否匹配某组选项中的任意一个：",
      4: "在 <code>if</code> 里并不总是需要写 <code>==</code>，因为 Python 会按<strong>真值规则</strong>（truthiness）评估任意对象。表示“空”或“零”的值会被当作 <code>False</code>（称为<strong>假值 / falsy</strong>）：<code>False</code>、<code>0</code>、<code>0.0</code>、<code>\"\"</code>、<code>None</code>（表示“无值”，第 3 章详讲）以及空容器（<code>[]</code>、<code>{}</code>，第 5–6 章详讲）。",
      5: "所有非空字符串——哪怕内容是 <code>\"no\"</code> 或 <code>\"0\"</code>——都会被当作 <code>True</code>（称为<strong>真值 / truthy</strong>）。因此 <code>if not cmd:</code> 是检查空字符串的简洁写法。",
      7: "留心一个经典陷阱：写成 <code>if cmd == \"start\" or \"s\":</code> <em>并不会</em>检查 <code>cmd</code> 是否等于两个词之一。Python 会把它解析成 <code>(cmd == \"start\") or \"s\"</code>，而 <code>\"s\"</code> 是非空字符串（真值），导致条件永远成立。正确写法是 <code>cmd in (\"start\", \"s\")</code>。",
      8: {
        question: "当 cmd 是 \"quit\" 时，这段有问题的判断会打印什么？",
        options: ["Other", "Starting", "报错（Error）", "什么都不打印"],
        explanation: "<code>cmd == \"start\"</code> 为 <code>False</code>，于是 Python 继续求值右边的 <code>\"s\"</code>——它是一个非空字符串（truthy），所以依然会进入 <code>if</code> 分支。"
      }
    },
    task: {
      title: "简易命令菜单",
      prompt: "清理用户输入的命令，并区分空输入、启动、退出与未知命令。",
      specs: [
        "用 <code>input().strip().lower()</code> 读入并清理一行文本。",
        "空字符串 <code>\"\"</code> 打印 <code>Empty</code>，<code>\"start\"</code> / <code>\"s\"</code> 打印 <code>Starting</code>，<code>\"quit\"</code> / <code>\"q\"</code> 打印 <code>Stopping</code>，其余打印 <code>Unknown</code>。"
      ],
      hints: [
        "先清理输入：<code>cmd = input().strip().lower()</code>。",
        "用 <code>if not cmd:</code> 判断空字符串，用 <code>cmd in (\"start\", \"s\")</code> 匹配命令。"
      ],
      explain: [
        "使用 <code>in (...)</code> 可以避开 <code>or \"s\"</code> 的真值陷阱。"
      ],
      testLabels: [
        "'  START ' -> Starting",
        "'s' -> Starting",
        "'Q' -> Stopping",
        "'   ' -> Empty",
        "'help' -> Unknown"
      ]
    },
    variant: {
      title: "文件后缀检查",
      prompt: "读入一个文件名，去掉首尾空格并转小写；如果以 <code>.py</code> 或 <code>.txt</code> 结尾就打印 <code>Text file</code>，否则打印 <code>Other</code>。",
      specs: [
        "读入 <code>name = input().strip().lower()</code>。",
        "用 <code>name.endswith((\".py\", \".txt\"))</code> 做判断。"
      ],
      hints: [
        "<code>.endswith()</code> 可以直接接收一个用圆括号括起来的后缀元组：<code>(\".py\", \".txt\")</code>。"
      ],
      explain: [
        "先统一转为小写，就能让 <code>.TXT</code> 和 <code>.txt</code> 命中同一条判断。"
      ],
      testLabels: [
        "script.py -> Text file",
        "NOTES.TXT -> Text file",
        "photo.png -> Other"
      ]
    }
  },

  "2.5": {
    title: "排错练习：商店折扣计算",
    body: {
      0: "右侧编辑器里已经写好了一段简短的折扣计算程序，但其中藏着本章的<strong>两个经典条件分支 Bug</strong>。",
      1: "保留默认输入 <code>120 | member</code>，点击<strong>单步</strong>观察 Python 实际走进了哪一条分支，然后把两个 Bug 都修好。"
    },
    task: {
      title: "修复折扣计算器",
      prompt: "修复初始代码，让商店的阶梯折扣和会员额外优惠按规则准确计算。",
      specs: [
        "读入 <code>amount</code>（float）和 <code>tier</code>（用 <code>.strip().lower()</code> 清理）。",
        "基础折扣：<code>amount &gt;= 100</code> 减 <code>20%</code>，<code>amount &gt;= 50</code> 减 <code>10%</code>，其余 <code>0%</code>。",
        "如果 <code>tier</code> 是 <code>\"member\"</code> 或 <code>\"vip\"</code>，折扣率再增加 <code>5%</code>。",
        "按 <code>f\"${amount * (1 - discount / 100):.2f}\"</code> 打印折后金额。"
      ],
      hints: [
        "Bug 1：<code>amount &gt;= 50</code> 排在了 <code>amount &gt;= 100</code> 前面，把 120 提前截走了。",
        "Bug 2：<code>tier == \"member\" or \"vip\"</code> 永远为 True，因为 <code>\"vip\"</code> 是真值（truthy）。"
      ],
      explain: [
        "先判断 <code>&gt;= 100</code> 才能让大额订单拿到 20% 折扣；改用 <code>tier in (\"member\", \"vip\")</code> 才不会把普通访客（guest）误算进去。"
      ],
      testLabels: [
        "$120 会员 -> 总折扣 25%（$90.00）",
        "$120 访客 -> 总折扣 20%（$96.00）",
        "$60 VIP -> 总折扣 15%（$51.00）",
        "$40 访客 -> 无折扣（$40.00）"
      ]
    }
  },

  "2.6": {
    title: "石头剪刀布",
    pin: "<code>import random</code> · <code>random.choice([\"rock\", \"paper\", \"scissors\"])</code>",
    body: {
      0: "你不需要事事从零造轮子。Python 自带许多装满现成工具的内置<strong>模块</strong>（module）。写 <code>import random</code> 加载 <code>random</code> 模块后，就可以用 <code>random.choice([...])</code> 从方括号里的<strong>列表</strong>（第 5 章会深入学习）中随机抽一项：",
      3: "多点几次上面的<strong>运行</strong>，看电脑的出招如何随机变化。现在把输入清理、<code>if/elif/else</code> 和 <code>random.choice</code> 结合起来，写一局完整的<strong>石头剪刀布</strong>。"
    },
    task: {
      title: "石头剪刀布",
      prompt: "读入玩家出招，用 <code>random.choice</code> 为电脑随机出招，并判定胜负。",
      specs: [
        "导入 <code>random</code>，读入 <code>player = input().strip().lower()</code>。",
        "如果 <code>player</code> 不在 <code>(\"rock\", \"paper\", \"scissors\")</code> 中，打印 <code>Invalid move</code> 并结束。",
        "否则用 <code>cpu = random.choice([\"rock\", \"paper\", \"scissors\"])</code> 随机抽取电脑出招，并打印 <code>Computer: &lt;cpu&gt;</code>。",
        "第 2 行打印 <code>Tie</code>、<code>You win</code> 或 <code>You lose</code>（rock 赢 scissors，scissors 赢 paper，paper 赢 rock）。"
      ],
      hints: [
        "先用 <code>if player not in (\"rock\", \"paper\", \"scissors\"):</code> 校验 <code>player</code>。",
        "把三种获胜组合写进一个条件：<code>(player == \"rock\" and cpu == \"scissors\") or (player == \"scissors\" and cpu == \"paper\") or (player == \"paper\" and cpu == \"rock\")</code>。",
        "<pre>import random\nplayer = input().strip().lower()\nif player not in (\"rock\", \"paper\", \"scissors\"):\n    print(\"Invalid move\")\nelse:\n    cpu = random.choice([\"rock\", \"paper\", \"scissors\"])\n    print(f\"Computer: {cpu}\")</pre>"
      ],
      explain: [
        "在调用 <code>random.choice</code> 之前先拦截非法输入，能让错误处理保持干净。",
        "用 <code>or</code> 列出三种赢的情况后，其余所有非平局组合自然都归入 <code>else</code> 的失败分支。"
      ],
      testLabels: [
        "rock 对 scissors -> You win",
        "paper 对 paper -> Tie",
        "scissors 对 rock -> You lose",
        "paper 对 rock -> You win",
        "非法出招被拒绝"
      ]
    }
  },

  "2.7": {
    title: "第 2 章复习",
    body: {},
    task: {
      title: "闰年判定",
      prompt: "读入一个年份，按公历（格里高利历）规则判断它是不是闰年。",
      specs: [
        "用 <code>input()</code> 读入一个整数。",
        "闰年规则：能被 4 整除的年份是闰年；但其中能被 100 整除的整百年例外，只有同时能被 400 整除时才是闰年。",
        "原样打印 <code>Leap year</code> 或 <code>Not a leap year</code>。"
      ],
      hints: [
        "能被 4 整除写作 <code>year % 4 == 0</code>。",
        "把整条规则写成单个条件：能被 4 整除 <code>and</code>（不能被 100 整除 <code>or</code> 能被 400 整除）。括号不可省略。"
      ],
      explain: [
        "如果不加括号，<code>and</code> 会优先于 <code>or</code> 求值，从而改变整条规则的含义。"
      ],
      testLabels: [
        "2024",
        "2023",
        "1900（能被 100 整除）",
        "2000（能被 400 整除）"
      ]
    },
    variant: {
      title: "三角形分类器",
      prompt: "读入三条边长，判断它们能否构成三角形并分类。",
      specs: [
        "通过三次 <code>input()</code> 读入三个数，转换为 <code>float</code>。",
        "如果任意一条边小于等于 0，或较短两边之和不大于最长边，打印 <code>Not a triangle</code>。",
        "否则打印 <code>Equilateral</code>（三边相等）、<code>Isosceles</code>（恰好两边相等）或 <code>Scalene</code>（三边互不相等）。"
      ],
      hints: [
        "先把不合法的情况拦截在最前面，后面的分支就只需处理真正的三角形。",
        "你不必提前找出哪条边最长：只要同时满足 <code>a + b &gt; c</code>、<code>a + c &gt; b</code> 和 <code>b + c &gt; a</code>，就一定能构成三角形。",
        "判断类型时把最具体的条件放在最前面：先判三边全等，再判任意两边相等。"
      ],
      explain: [
        "<code>elif</code> 分支的顺序很关键：等边三角形同样满足“有两边相等”，必须先判断等边。"
      ],
      testLabels: [
        "3, 3, 3",
        "3, 3, 5",
        "5, 3, 3（相等的两边在后面）",
        "3, 4, 5",
        "1, 2, 3（共线退化）",
        "0, 1, 1",
        "10, 2, 3"
      ]
    }
  }
};
