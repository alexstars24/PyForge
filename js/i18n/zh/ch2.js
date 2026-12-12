/* 第 2 章：条件分支（课程 2.1–2.5、2.6 小项目、2.7 章末复习） */

export const ZH_CH2 = {
  "2.1": {
    title: "比较运算与 if / else",
    body: {
      0: "电量低于 20% 时才提醒。刚好剩 20% 呢？先让 Python 判断条件是否成立。",
      2: "<code>=</code> 给变量赋值，<code>==</code> 比较两个值是否相等。每次比较都会得到一个布尔值：<code>True</code> 或 <code>False</code>。点<strong>试一试</strong>，只把第一行的 20 改成 19。",
      4: "条件可能在某个数值前后发生变化，这个值叫作<strong>边界</strong>。“至少 20%”就包含 20% 本身。",
      5: {
        headers: ["比较一", "比较二", "分别读作"],
        rows: [
          ["x == 20", "x != 20", "等于 / 不等于"],
          ["x < 20", "x <= 20", "小于 / 不超过"],
          ["x > 20", "x >= 20", "大于 / 至少"]
        ]
      },
      7: "分别判断两个比较是否包含相等的情况。输出顺序和比较的顺序相同。",
      8: {question: "温度正好为零时，程序会输出什么？", explanation: "零不大于零，但等于零。只有第二个条件包含相等的情况。"},
      10: "<code>if</code> 根据条件决定是否执行下面的代码。冒号后面是一组属于该分支的语句，叫作<strong>代码块</strong>。块内的每一行都缩进四个空格。",
      11: "条件不成立时，程序会执行 <code>else</code> 下的代码。没有其他事情要做时，可以省略 <code>else</code>。分别输入 19 和 20，哪一行两次都会出现？",
      13: "最后一行与 <code>if</code> 左对齐，已经离开两个分支。无论走哪条路径，都会执行到这里。"
    },
    task: {
      title: "限速检查器",
      prompt: "司机超速了吗？如果超速，超出了多少？",
      specs: ["输入两行整数：实际速度和限速，单位都是 km/h。", "没有超过限速时输出 <code>OK</code>。否则输出 <code>Over by &lt;超出值&gt; km/h</code>。"],
      syntaxNote: "冒号后面是一组语句，缩进标出哪些行属于这一组。",
      hints: ["车速正好等于限速时，应该显示什么？"],
      explain: [
        "使用 <code>speed &lt;= limit</code> 可以把刚好等于限速的情况也算作 <code>OK</code>。"
      ],
      testLabels: ["低于限速（限速 60，车速 55）", "恰好等于限速（限速 60，车速 60）", "超速（限速 60，车速 74）", "车速和限速位数不同"]
    },
    variant: {
      title: "冰点警报",
      prompt: "判断水温是否高于冰点。",
      specs: [
        "读入一个摄氏温度，可能带有小数。",
        "零度或以下输出 <code>Freezing</code>，零度以上输出 <code>Above freezing</code>。"
      ],
      syntaxNote: "冒号后面是一组语句，缩进标出哪些行属于这一组。",
      hints: [
        "零度属于哪一类？"
      ],
      explain: [
        "<code>&lt;=</code> 判断把 <code>0.0</code> 也包含在了结冰分支里。"
      ],
      testLabels: ["-1.5 °C -> Freezing", "0 °C -> Freezing", "4.2 °C -> Above freezing", "略高于零度"]
    }
  },

  "2.2": {
    title: "用 elif 做多路分支",
    body: {
      0: "每位学生只应该得到一个等级。用 95 分运行下面的代码，为什么会出现两个等级？",
      2: "每个 <code>if</code> 都会开始一次新的判断。即使第一个条件成立，第二个条件也会照常检查。",
      4: "当你只需要一个结果时，可以用 <code>elif</code>，它是“否则，如果”的缩写。只有前面的条件不成立，Python 才会检查这一项。",
      6: "先输入 95，再试 84。执行到 <code>elif</code> 时，已经知道分数小于 90，所以判断 B 时只需再检查下限。",
      8: "从上往下逐个判断，找到第一个成立的条件就停。",
      9: {
        question: "95 分会得到哪条消息？",
        explanation: "第一个条件已经包含 95。只有低于 60 的分数才会到达 <code>elif</code>，因此没人能获得 <code>Honors</code>。哪一个条件应该放在前面？"
      }
    },
    task: {
      title: "成绩等级判定",
      prompt: "输入一行整数分数，输出对应的等级。分数超出范围时，输出无效标记。",
      specs: [
        "低于 0 或高于 100：<code>Invalid</code>。",
        "90–100 分：<code>A</code>；80–89 分：<code>B</code>；70–79 分：<code>C</code>。",
        "60–69 分：<code>D</code>；0–59 分：<code>F</code>。每个区间都包含两端。"
      ],
      syntaxNote: "只执行第一个条件成立的分支。<code>==</code> 用来比较两个值。",
      hints: ["比较 <code>89</code>、<code>90</code> 和 <code>101</code>。它们都应该得到字母等级吗？"],
      explain: [
        "先检查越界分数，可以防止 105 落进 <code>&gt;= 90</code> 分支（到 2.3 课你会用 <code>or</code> 把前两个条件合二为一）。"
      ],
      testLabels: [
        "A 的下限",
        "B 的区间内",
        "C 的下限",
        "D 的区间内",
        "未达及格线",
        "低于最低分",
        "超过最高分",
        "分数：0",
        "分数：59",
        "分数：60",
        "分数：80",
        "分数：89",
        "分数：100"
      ]
    },
    variant: {
      title: "恒星光谱型分类",
      prompt: "按这张简化的温度分级表，给恒星分配一个光谱型。",
      specs: [
        "读入一个正整数温度，单位为开尔文。输出一个大写字母。",
        "30,000 及以上：<code>O</code>；10,000–29,999：<code>B</code>；7,500–9,999：<code>A</code>。",
        "6,000–7,499：<code>F</code>；5,200–5,999：<code>G</code>；3,700–5,199：<code>K</code>；低于 3,700：<code>M</code>。"
      ],
      syntaxNote: "只执行第一个条件成立的分支。<code>==</code> 用来比较两个值。",
      hints: [
        "试试刚好在分界线上的温度，再试低一度的温度。"
      ],
      explain: [
        "按降序排列阈值，每颗恒星都会准确落入对应的光谱型字母。"
      ],
      testLabels: [
        "5,778 K",
        "9,940 K",
        "3,500 K",
        "35,000 K",
        "30000 K",
        "10000 K",
        "7500 K",
        "6000 K",
        "5200 K",
        "3700 K"
      ]
    }
  },

  "2.3": {
    title: "组合条件（and、or、not）",
    body: {
      0: "天文台允许在 18 点到 21 点之间入场，包括两端。到达的时间必须同时符合两个条件，这时用 <code>and</code>。",
      2: "第二种写法把两个比较连在了一起。两种写法都包含 18 和 21。把时间改成 22 再试。",
      4: "有票或持有通行证都可以入场。<code>or</code> 要求至少一个条件成立，两个都成立也可以。<code>not</code> 则把真假颠倒。",
      7: "天文台已经闭馆，持通行证也不能进。<code>and</code> 比 <code>or</code> 结合得更紧，下面两行其实在检查不同的规则。",
      8: {
        question: "哪一行符合闭馆规定？依次预测两个结果。",
        explanation: "在 <code>a</code> 中，有通行证就能通过。在 <code>b</code> 中，括号内的入场凭证是一项要求，正在开放是另一项。两项都必须满足。"
      },
      10: "如果第二项判断可能报错呢？Python 先判断左边。对于 <code>and</code>，只要左边为假，整个判断就已经有结果了。",
      12: "这里不会执行除法。这种一旦确定结果就跳过后续判断的行为叫作<strong>短路求值</strong>。对于 <code>or</code>，左边为真时就可以跳过右边。"
    },
    task: {
      title: "闰年判断",
      prompt: "判断给定年份的二月是否多出一天。",
      specs: [
        "读入一个正整数年份。",
        "能被 4 整除的年份一般是闰年。末两位为 00 的年份还要能被 400 整除。",
        "输出 <code>Leap year</code> 或 <code>Common year</code>。"
      ],
      syntaxNote: "<code>and</code> 两侧都成立时结果才为真。<code>!=</code> 表示不相等。",
      hints: ["1900 和 2000 都是整百年，差别在哪里？"],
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
      prompt: "三条边能否围成一个面积大于零的三角形？",
      specs: [
        "分三行读入三条边长，可以有小数。",
        "每条边都必须大于零，且小于另外两边之和。输出 <code>Valid</code> 或 <code>Invalid</code>。"
      ],
      syntaxNote: "只有两次比较都成立，结果才是 <code>True</code>。",
      hints: [
        "把最长边放在第一行，答案会变吗？"
      ],
      explain: [
        "同时检查正数条件和三组两边之和，可以拦住零边、负边以及退化成直线的“扁平”三角形。"
      ],
      testLabels: ["3, 4, 5 -> Valid", "1, 2, 3 -> Invalid", "-2, 4, 4 -> Invalid", "最长边在最前面", "最长边在中间"]
    }
  },

  "2.4": {
    title: "清理文本与真值（Truthiness）",
    body: {
      0: "输入两边带空格的 <code>  YES  </code>。用点号在一个值上调用的函数叫作<strong>方法</strong>。<code>strip()</code> 去掉两端的空白，<code>lower()</code> 把字母变成小写。",
      2: "方括号让空格容易辨认。每个方法都会返回一段文字，下一步可以继续处理它。<code>raw.strip().lower()</code> 就是把这两步从左到右连起来写。",
      4: "<code>if</code> 可以直接判断字符串。空字符串被当作假，非空字符串被当作真，哪怕内容是 <code>\"0\"</code> 或 <code>\"no\"</code>。这就是值在条件中的<strong>真假性</strong>。",
      6: "<code>in</code> 检查一个值是否与候选项中的某一项相等。分别试试空行、<code>Y</code> 和 <code>no</code>。",
      8: "把 <code>or</code> 两侧分开读。哪一侧真的拿一个值和 <code>cmd</code> 比较了？",
      9: {
        question: "当命令是 quit 时，输出什么？",
        explanation: "右边只有 <code>\"s\"</code>，非空字符串会被当作真。要判断两种完整写法，可以用 <code>cmd in (\"start\", \"s\")</code>。"
      }
    },
    task: {
      title: "简易命令菜单",
      prompt: "菜单收到一行文字，应该显示哪条回复？忽略大小写和首尾空白。",
      specs: [
        "空行或只有空格：<code>Empty</code>。",
        "<code>start</code> 或 <code>s</code>：<code>Starting</code>。<code>quit</code> 或 <code>q</code>：<code>Stopping</code>。",
        "其他输入：<code>Unknown</code>。只有完整命令才算匹配。"
      ],
      syntaxNote: "输入 <code> Y </code>，先去掉两端空格，再把 <code>Y</code> 转成 <code>y</code>，最后输出 <code>True</code>。",
      hints: ["一行只有空格的文字，去掉两端空白后还剩什么？"],
      explain: [
        "使用 <code>in (...)</code> 可以避开 <code>or \"s\"</code> 的真值陷阱。"
      ],
      testLabels: [
        "'  START ' -> Starting",
        "'s' -> Starting",
        "quit 大小写混合且带首尾空格",
        "'Q' -> Stopping",
        "'   ' -> Empty",
        "'help' -> Unknown",
        "不完整的命令",
        "文字形式的零"
      ]
    },
    variant: {
      title: "文件后缀检查",
      prompt: "根据文件名的结尾辨认两种文本格式。",
      specs: [
        "读入一个文件名，忽略两端的空白和字母大小写。",
        "以 <code>.py</code> 或 <code>.txt</code> 结尾就输出 <code>Text file</code>，否则输出 <code>Other</code>。"
      ],
      syntaxNote: "<code>endswith</code> 只检查字符串结尾。<code>a.png.old</code> 的结果是 <code>False</code>。",
      hints: [
        "<code>notes.txt.bak</code> 算文本文件吗？"
      ],
      explain: [
        "先统一转为小写，就能让 <code>.TXT</code> 和 <code>.txt</code> 命中同一条判断。"
      ],
      testLabels: ["script.py -> Text file", "NOTES.TXT -> Text file", "photo.png -> Other", "扩展名在中间"]
    }
  },

  "2.5": {
    title: "排错练习：商店折扣计算",
    body: {
      0: "编辑器中的折扣程序有两处错误。为了分别定位问题，每次只改变订单中的一个条件。",
      1: {
        headers: ["金额", "顾客", "基础折扣 + 额外折扣"],
        rows: [["40", "guest", "0% + 0%"], ["120", "guest", "20% + 0%"], ["120", "member", "20% + 5%"]]
      },
      2: "进入练习，填入 40 和 <code>guest</code> 这组样例，点<strong>单步</strong>。观察 <code>discount</code> 在哪一行变了。再试 120 和 <code>guest</code>，单独检查金额规则。"
    },
    task: {
      title: "修复折扣计算器",
      prompt: "修复编辑器里的程序。每位顾客只享受一档基础折扣，还可能有额外优惠。",
      specs: [
        "先读入金额，再读入顾客类别。类别忽略大小写和两端空白。",
        "满 100 减 20%；满 50 但不足 100 减 10%；其余不打折。",
        "<code>member</code> 和 <code>vip</code> 额外减五个百分点，例如 20% 变为 25%。",
        "输出最终价格，带美元符号并保留两位小数。"
      ],
      syntaxNote: "<code>+= 2</code> 在原值上加 2，最后输出 <code>10</code>。",
      hints: [
        "普通顾客消费正好 100 时，程序给了多少折扣？",
        "同样消费 40，普通顾客和会员应该相差多少？"
      ],
      explain: [
        "先判断 <code>&gt;= 100</code> 才能让大额订单拿到 20% 折扣；改用 <code>tier in (\"member\", \"vip\")</code> 才不会把普通访客（guest）误算进去。"
      ],
      testLabels: [
        "$120 会员 -> 总折扣 25%（$90.00）",
        "$120 访客 -> 总折扣 20%（$96.00）",
        "$60 VIP -> 总折扣 15%（$51.00）",
        "$40 访客 -> 无折扣（$40.00）",
        "第一档折扣的起点",
        "第二档折扣的起点和类别清理"
      ]
    }
  },

  "2.6": {
    title: "石头剪刀布",
    body: {
      0: "一轮游戏需要电脑出拳。Python 自带的 <code>random</code> 模块里有随机选择工具。写上 <code>import random</code>，这个程序就能使用其中的函数。",
      2: "方括号里的几个选项组成一个列表。<code>random.choice</code> 从中选出一项并返回。多运行几次，连续两次选中同一项也很正常。",
      4: "有时只有做完第一个判断，第二个判断才有意义。把一个 <code>if</code> 缩进到另一个分支中，就构成了<strong>嵌套判断</strong>。",
      6: "<code>not in</code> 表示所有候选项都不匹配。内层的 <code>else</code> 和内层的 <code>if</code> 对齐。哪些输入能走到这里？"
    },
    task: {
      title: "石头剪刀布",
      prompt: "和电脑玩一轮。运行时电脑随机出拳，检查时每个测试都固定了电脑的出拳，所以运行结果可能和样例不同。",
      specs: [
        "读入 <code>rock</code>、<code>paper</code> 或 <code>scissors</code>，忽略大小写和两端的空白。",
        "输入不合法时，只输出 <code>Invalid move</code>。",
        "出拳合法时，第一行输出 `Computer: <电脑出拳>`。电脑从三种出拳中随机选一种，检查时通过 `random.choice` 固定结果。",
        "第二行输出 <code>Tie</code>、<code>You win</code> 或 <code>You lose</code>。石头胜剪刀，剪刀胜布，布胜石头。"
      ],
      syntaxNote: "每次调用 <code>choice</code>，都会从列表中随机取出一个值。",
      hints: ["九种出拳组合中有几种平局？", "把获胜时双方的出拳交换，结果会怎样？"],
      explain: [
        "在调用 <code>random.choice</code> 之前先拦截非法输入，能让错误处理保持干净。",
        "用 <code>or</code> 列出三种赢的情况后，其余所有非平局组合自然都归入 <code>else</code> 的失败分支。"
      ],
      testLabels: [
        "rock 对 scissors -> You win",
        "paper 对 paper -> Tie",
        "scissors 对 rock -> You lose",
        "paper 对 rock -> You win",
        "非法出招被拒绝",
        "rock 对 rock",
        "scissors 对 scissors",
        "scissors 对 paper",
        "rock 对 paper",
        "paper 对 scissors",
        "空白输入"
      ]
    }
  },

  "2.7": {
    title: "第 2 章复习",
    body: {},
    task: {
      title: "闰年判定",
      prompt: "这一年有 366 天吗？",
      specs: [
        "输入一个正整数年份。能被 4 整除的年份是闰年，但整百年必须能被 400 整除才是闰年。",
        "输出 <code>Leap year</code> 或 <code>Not a leap year</code>。"
      ],
      syntaxNote: "余数为零表示能整除。这里依次输出 <code>True</code> 和 <code>False</code>。",
      hints: ["1900、2000 和 2100 中只有一个闰年，是哪一个？"],
      explain: [
        "400 的倍数一定也是 4 的倍数。这里加括号能让整百年的例外规则更清楚。对这个判断来说，去掉括号恰好也会得到相同结果。"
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
      prompt: "根据三条边的长度判断三角形的类型。如果不能组成三角形，也要指出。",
      specs: [
        "输入三行，每行一个长度，可以带小数。",
        "任一长度不为正，或较短两边之和不大于最长边，输出 <code>Not a triangle</code>。",
        "否则，三边相等输出 <code>Equilateral</code>，恰好两边相等输出 <code>Isosceles</code>，三边各不相等输出 <code>Scalene</code>。"
      ],
      syntaxNote: "第一行比较要求三个值都相等，第二行比较只要求 x 等于另一个值。",
      hints: ["<code>1, 1, 2</code> 虽然有两条边相等，但能组成三角形吗？"],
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
        "10, 2, 3",
        "第一和第三条边相等"
      ]
    }
  }
};
