/* 第 2 章：条件分支（课程 2.1–2.5、2.6 小项目、2.7 章末复习） */

export const ZH_CH2 = {
  "2.1": {
    "title": "比较运算与 if / else",
    "body": {
      "0": "电量低于 20% 时才提醒。刚好剩 20% 呢？先让 Python 判断条件是否成立。",
      "2": "<code>=</code> 给变量赋值，<code>==</code> 比较两个值是否相等。每次比较都会得到一个布尔值：<code>True</code> 或 <code>False</code>。点<strong>试一试</strong>，只把第一行的 20 改成 19。",
      "3": "电量为 20 时，先问“严格小于 20 吗？”得到 <code>False</code>，再问“等于 20 吗？”得到 <code>True</code>。只改第一行，改变的是电量，两个判断的分界值仍是 20。",
      "5": "条件可能在某个数值前后发生变化，这个值叫作<strong>边界</strong>。“至少 20%”就包含 20% 本身。",
      "6": {
        "headers": [
          "比较一",
          "比较二",
          "分别读作"
        ],
        "rows": [
          [
            "x == 20",
            "x != 20",
            "等于 / 不等于"
          ],
          [
            "x < 20",
            "x <= 20",
            "小于 / 不超过"
          ],
          [
            "x > 20",
            "x >= 20",
            "大于 / 至少"
          ]
        ]
      },
      "8": "分别判断两个比较是否包含相等的情况。输出顺序和比较的顺序相同。",
      "9": {
        "question": "温度正好为零时，程序会输出什么？",
        "explanation": "零不大于零，但等于零。只有第二个条件包含相等的情况。"
      },
      "11": "<code>if</code> 根据条件决定是否执行下面的代码。冒号后面是一组属于该分支的语句，叫作<strong>代码块</strong>。块内的每一行都缩进四个空格。",
      "12": "条件不成立时，程序会执行 <code>else</code> 下的代码。没有其他事情要做时，可以省略 <code>else</code>。分别输入 19 和 20，哪一行两次都会出现？",
      "13": {
        "title": "if / else 分支结构",
        "items": [
          [
            "condition",
            "任意结果为 True 或 False 的条件，例如 battery < 20。"
          ],
          [
            ":",
            "if 行和 else 行末尾都必须加英文冒号。"
          ],
          [
            "4 spaces",
            "缩进 4 个空格，标明哪些语句属于对应分支。"
          ]
        ]
      },
      "15": "最后一行与 <code>if</code> 左对齐，已经离开两个分支。无论走哪条路径，都会执行到这里。",
      "16": {
        "headers": [
          "输入",
          "判断",
          "执行的缩进行",
          "离开分支后"
        ],
        "rows": [
          [
            "19",
            "19 < 20 → True",
            "Low battery",
            "Check complete"
          ],
          [
            "20",
            "20 < 20 → False",
            "Battery OK",
            "Check complete"
          ]
        ]
      }
    },
    "task": {
      "title": "限速检查器",
      "prompt": "司机超速了吗？如果超速，超出了多少？",
      "specs": [
        "输入两行整数：实际速度和限速，单位都是 km/h。",
        "没有超过限速时输出 <code>OK</code>。否则输出 <code>Over by &lt;超出值&gt; km/h</code>。"
      ],
      "syntaxNote": "冒号后面是一组语句，缩进标出哪些行属于这一组。",
      "reflection": [
        "车速刚好等于限速时算超速吗？",
        "不算。相等恰好是 <code>&gt;</code> 和 <code>&gt;=</code> 结果不同的情况。"
      ],
      "hints": [
        "车速正好等于限速时，应该显示什么？"
      ],
      "explain": [
        "限速 60 时，59 和 60 都满足 <code>speed &lt;= limit</code>。",
        "另一条分支只会处理更高的速度，所以 74 对应超出 <code>74 - 60 = 14</code>。"
      ],
      "testLabels": [
        "低于限速（限速 60，车速 55）",
        "恰好等于限速（限速 60，车速 60）",
        "超速（限速 60，车速 74）",
        "车速和限速位数不同"
      ]
    },
    "variant": {
      "title": "冰点警报",
      "prompt": "判断水温是否高于冰点。",
      "specs": [
        "读入一个摄氏温度，可能带有小数。",
        "零度或以下输出 <code>Freezing</code>，零度以上输出 <code>Above freezing</code>。"
      ],
      "syntaxNote": "小数请用 <code>float(input())</code>。冒号后面是缩进的代码块。",
      "hints": [
        "零度属于哪一类？"
      ],
      "explain": [
        "恰好为零时，<code>temp_c &lt;= 0</code> 成立。严格小于会漏掉这个边界。",
        "像 0.1 这样的正小数保留了小数部分，会进入第二条分支。"
      ],
      "testLabels": [
        "-1.5 °C -> Freezing",
        "0 °C -> Freezing",
        "4.2 °C -> Above freezing",
        "略高于零度"
      ]
    }
  },
  "2.2": {
    "title": "用 elif 做多路分支",
    "body": {
      "0": "每位学生只应该得到一个等级。用 95 分运行下面的代码，为什么会出现两个等级？",
      "2": "每个 <code>if</code> 都会开始一次新的判断。即使第一个条件成立，第二个条件也会照常检查。",
      "4": "当你只需要一个结果时，可以用 <code>elif</code>，它是“否则，如果”的缩写。只有前面的条件不成立，Python 才会检查这一项。",
      "5": {
        "title": "if / elif / else 多路分支",
        "items": [
          [
            "elif",
            "是 else if 的缩写；可以按需要连续写多个 elif。"
          ],
          [
            "从上到下",
            "Python 只执行第一个条件为 True 的分支，跳过其余分支。"
          ]
        ]
      },
      "7": "先输入 95，再试 84。执行到 <code>elif</code> 时，已经知道分数小于 90，所以判断 B 时只需再检查下限。",
      "8": {
        "headers": [
          "分数",
          "至少 90？",
          "至少 80？",
          "输出"
        ],
        "rows": [
          [
            "95",
            "True",
            "不再判断",
            "A"
          ],
          [
            "84",
            "False",
            "True",
            "B"
          ],
          [
            "79",
            "False",
            "False",
            "Below B"
          ]
        ]
      },
      "10": "从上往下逐个判断，找到第一个成立的条件就停。",
      "11": {
        "question": "95 分会得到哪条消息？",
        "explanation": "第一个条件已经包含 95。只有低于 60 的分数才会到达 <code>elif</code>，因此没人能获得 <code>Honors</code>。哪一个条件应该放在前面？"
      },
      "13": "同一个人能同时收到两条消息吗？两个独立的 <code>if</code> 会分别判断。<code>if</code> / <code>elif</code> 连在一起时，第一个满足条件的分支执行完就结束了。",
      "15": "把第二个 <code>if</code> 改成 <code>elif</code>。第一项已经成立，所以第二条消息消失了。交换两个判断的顺序，能让两条消息都出现吗？"
    },
    "task": {
      "title": "成绩等级判定",
      "prompt": "输入一行整数分数，输出对应的等级。分数超出范围时，输出无效标记。",
      "specs": [
        "低于 0 或高于 100：<code>Invalid</code>。",
        "90–100 分：<code>A</code>；80–89 分：<code>B</code>；70–79 分：<code>C</code>。",
        "60–69 分：<code>D</code>；0–59 分：<code>F</code>。每个区间都包含两端。"
      ],
      "syntaxNote": "只执行第一个条件成立的分支。<code>==</code> 用来比较两个值。",
      "reflection": [
        "交换两个范围有重叠的等级判断，结果可能改变吗？",
        "会。<code>elif</code> 链遇到第一个成立的条件就停，后面的条件即使也成立也不会执行。"
      ],
      "hints": [
        "比较 <code>89</code>、<code>90</code> 和 <code>101</code>。它们都应该得到字母等级吗？"
      ],
      "explain": [
        "先排除 101 这样的无效成绩，否则它也满足 A 的分数线。",
        "85 没达到 90，却达到了 80。判断到此停止，不会再被更低的分数线改写。"
      ],
      "testLabels": [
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
    "variant": {
      "title": "恒星光谱型分类",
      "prompt": "按这张简化的温度分级表，给恒星分配一个光谱型。",
      "specs": [
        "读入一个正整数温度，单位为开尔文。输出一个大写字母。",
        "30,000 及以上：<code>O</code>；10,000–29,999：<code>B</code>；7,500–9,999：<code>A</code>。",
        "6,000–7,499：<code>F</code>；5,200–5,999：<code>G</code>；3,700–5,199：<code>K</code>；低于 3,700：<code>M</code>。"
      ],
      "syntaxNote": "只执行第一个条件成立的分支。<code>==</code> 用来比较两个值。",
      "hints": [
        "试试刚好在分界线上的温度，再试低一度的温度。"
      ],
      "explain": [
        "6000 K 不满足前三个门槛。第四个门槛包含等号，因此得到 F。",
        "5999 K 连第四个门槛也没达到，下一档给出 G。"
      ],
      "testLabels": [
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
    "title": "组合条件（and、or、not）",
    "body": {
      "0": "天文台允许在 18 点到 21 点之间入场，包括两端。到达的时间必须同时符合两个条件，这时用 <code>and</code>。",
      "2": "第二种写法把两个比较连在了一起。两种写法都包含 18 和 21。把时间改成 22 再试。",
      "3": "22 点时，<code>22 &gt;= 18</code> 成立，<code>22 &lt;= 21</code> 不成立。<code>and</code> 要求两者同时成立，因此不能参观。连写比较只是把同样的两个问题写得更短。",
      "5": "有票或持有通行证都可以入场。<code>or</code> 要求至少一个条件成立，两个都成立也可以。<code>not</code> 则把真假颠倒。",
      "6": {
        "title": "用 and、or、not 组合条件",
        "items": [
          [
            "优先级",
            "Python 按 not → and → or 的顺序计算；混用 and/or 时用括号标明分组。"
          ],
          [
            "短路求值",
            "左边已经能决定整个结果时，直接跳过右边不再计算。"
          ]
        ]
      },
      "8": "赋值语句右侧相当于 <code>False or True</code>。有通行证就够了，所以 <code>allowed</code> 得到 <code>True</code>。最后一行打印相反的值 <code>False</code>，并没有改写 <code>allowed</code>。",
      "10": "不加括号时，先算 <code>open_now and ticket</code>，再把结果和 <code>member_pass</code> 用 <code>or</code> 连接。第二种写法用括号把两种入场凭证放在一起。比较一下，闭馆时能不能只凭通行证进门？",
      "11": {
        "question": "哪一行符合闭馆规定？依次预测两个结果。",
        "explanation": "在 <code>a</code> 中，有通行证就能通过。在 <code>b</code> 中，括号内的入场凭证是一项要求，正在开放是另一项。两项都必须满足。"
      },
      "13": "如果第二项判断可能报错呢？Python 先判断左边。对于 <code>and</code>，只要左边为假，整个判断就已经有结果了。",
      "15": "这里不会执行除法。这种一旦确定结果就跳过后续判断的行为叫作<strong>短路求值</strong>。对于 <code>or</code>，左边为真时就可以跳过右边。",
      "16": "还记得计时器里的余数吗？余数为零意味着这些秒刚好凑成整分钟。同理，<code>year % 4 == 0</code> 问的是年份能不能被 4 整除。读一读下一题的规则，只靠这一项判断够吗？"
    },
    "task": {
      "title": "闰年判断",
      "prompt": "判断给定年份的二月是否多出一天。",
      "specs": [
        "读入一个正整数年份。",
        "能被 4 整除的年份一般是闰年。末两位为 00 的年份还要能被 400 整除。",
        "输出 <code>Leap year</code> 或 <code>Common year</code>。"
      ],
      "syntaxNote": "<code>and</code> 两侧都成立时结果才为真。<code>!=</code> 表示不相等。",
      "reflection": [
        "1900 年和 2000 年为什么结果不同？",
        "都能被 100 整除，但只有 2000 还能被 400 整除。"
      ],
      "hints": [
        "1900 和 2000 都是整百年，差别在哪里？"
      ],
      "explain": [
        "1900 能被 4 整除，但括号中的两项都不成立：它是整百年，且不能被 400 整除。",
        "2000 也是整百年，但它除以 400 的余数为零，所以符合条件。"
      ],
      "testLabels": [
        "2024 -> Leap year",
        "1900 -> Common year",
        "2000 -> Leap year",
        "2026 -> Common year"
      ]
    },
    "variant": {
      "title": "合法三角形检查",
      "prompt": "三条边能否围成一个面积大于零的三角形？",
      "specs": [
        "分三行读入三条边长，可以有小数。",
        "每条边都必须大于零，且小于另外两边之和。输出 <code>Valid</code> 或 <code>Invalid</code>。"
      ],
      "syntaxNote": "只有两次比较都成立，结果才是 <code>True</code>。",
      "hints": [
        "把最长边放在第一行，答案会变吗？"
      ],
      "explain": [
        "边长为 2、3、5 时，两条短边拼起来正好等于最长边，围不出三角形。",
        "最长边可能出现在任意位置，所以每一对边长之和都要用严格的 <code>&gt;</code> 判断。"
      ],
      "testLabels": [
        "3, 4, 5 -> Valid",
        "1, 2, 3 -> Invalid",
        "-2, 4, 4 -> Invalid",
        "最长边在最前面",
        "最长边在中间"
      ]
    }
  },
  "2.4": {
    "title": "清理文本与真值（Truthiness）",
    "body": {
      "0": "回答 <code>\" YES \"</code> 和 <code>\"yes\"</code> 的人意思一样，为什么程序会走不同分支？比较字符串时，空格和大小写都算。输入两端带空格的 <code> YES </code> 试试。用点号在一个值上调用的函数叫方法。<code>strip()</code> 去掉两端空白，<code>lower()</code> 把字母转成小写。",
      "2": "方括号让空格容易辨认。每个方法都会返回一段文字，下一步可以继续处理它。<code>raw.strip().lower()</code> 就是把这两步从左到右连起来写。",
      "3": "<code>raw.strip()</code> 表示让 <code>raw</code> 里的文本给出一份去掉首尾空白的副本。空括号说明这次调用不用再提供其他信息。<code>trimmed.lower()</code> 处理的是这份副本，原来的 <code>raw</code> 仍然带空格。",
      "5": "<code>if</code> 可以直接判断字符串。空字符串被当作假，非空字符串被当作真，哪怕内容是 <code>\"0\"</code> 或 <code>\"no\"</code>。这就是值在条件中的<strong>真假性</strong>。",
      "6": {
        "title": "清理文本与成员判断",
        "items": [
          [
            ".strip() / .lower()",
            "字符串方法会返回清理后的新副本，可以从左到右连着写。"
          ],
          [
            "if not reply:",
            "空字符串 \"\" 在条件中视为 False，任何非空字符串都视为 True。"
          ],
          [
            "x in (\"a\", \"b\")",
            "检查 x 是否与括号里列出的某个完整选项相等。"
          ]
        ]
      },
      "8": "<code>in</code> 检查一个值是否与候选项中的某一项相等。分别试试空行、<code>Y</code> 和 <code>no</code>。",
      "9": "只输入空格时，<code>strip()</code> 得到 <code>\"\"</code>，它被当成假，因此 <code>not reply</code> 成立。输入 <code>Y</code> 时，清理后得到 <code>\"y\"</code>。这次第一项不成立，第二项刚好匹配。",
      "11": "把 <code>or</code> 两侧分开读。哪一侧真的拿一个值和 <code>cmd</code> 比较了？",
      "12": {
        "question": "当 cmd 的值是 \"quit\" 时，会显示哪条消息？",
        "explanation": "右边只有 <code>\"s\"</code>，非空字符串会被当作真。要判断两种完整写法，可以用 <code>cmd in (\"start\", \"s\")</code>。"
      },
      "14": "<code>in</code> 右边的内容会改变判断方式。如果右侧是字符串，Python 会查找其中是否含有左侧这段文本。如果右侧是一组候选值，就要和其中某一个完整匹配。",
      "15": {
        "question": "这段代码会输出什么？",
        "explanation": "<code>yes</code> 中连续出现了 <code>es</code>，但两个候选值都不等于 <code>es</code>。"
      }
    },
    "task": {
      "title": "简易命令菜单",
      "prompt": "菜单收到一行文字，应该显示哪条回复？忽略大小写和首尾空白。",
      "specs": [
        "空行或只有空格：<code>Empty</code>。",
        "<code>start</code> 或 <code>s</code>：<code>Starting</code>。<code>quit</code> 或 <code>q</code>：<code>Stopping</code>。",
        "其他输入：<code>Unknown</code>。只有完整命令才算匹配。"
      ],
      "syntaxNote": "输入 <code> Y </code>，先去掉两端空格，再把 <code>Y</code> 转成 <code>y</code>，最后输出 <code>True</code>。",
      "reflection": [
        "一个空格和空字符串一样吗？",
        "空格是一个字符。一行空格去掉两端空白之后才是空字符串。"
      ],
      "hints": [
        "一行只有空格的文字，去掉两端空白后还剩什么？"
      ],
      "explain": [
        "<code>\" S \"</code> 去掉首尾空格并转成小写后是 <code>\"s\"</code>，与 <code>\"start\"</code> 走同一分支。",
        "全是空白的输入会变成空字符串，真值为假，由第一条分支单独处理。"
      ],
      "testLabels": [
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
    "variant": {
      "title": "文件后缀检查",
      "prompt": "根据文件名的结尾辨认两种文本格式。",
      "specs": [
        "读入一个文件名，忽略两端的空白和字母大小写。",
        "以 <code>.py</code> 或 <code>.txt</code> 结尾就输出 <code>Text file</code>，否则输出 <code>Other</code>。"
      ],
      "syntaxNote": "<code>name.endswith(\".png\")</code> 只检查结尾，不检查中间。允许两种后缀时写 <code>name.endswith((\".png\", \".jpg\"))</code>。里面一对括号把选项组成一组，外面一对用来调用方法。",
      "hints": [
        "<code>notes.txt.bak</code> 算文本文件吗？"
      ],
      "explain": [
        "<code>\"Notes.TXT \"</code> 变成 <code>\"notes.txt\"</code>，两个后缀中有一个匹配就可以。",
        "<code>\"notes.txt.bak\"</code> 虽然含有 <code>.txt</code>，但结尾是 <code>.bak</code>，因此不匹配。"
      ],
      "testLabels": [
        "script.py -> Text file",
        "NOTES.TXT -> Text file",
        "photo.png -> Other",
        "扩展名在中间"
      ]
    }
  },
  "2.5": {
    "title": "排错练习：商店折扣计算",
    "body": {
      "0": "编辑器中的折扣程序有两处错误。为了分别定位问题，每次只改变订单中的一个条件。",
      "1": {
        "headers": [
          "金额",
          "顾客",
          "基础折扣 + 额外折扣"
        ],
        "rows": [
          [
            "40",
            "guest",
            "0% + 0%"
          ],
          [
            "120",
            "guest",
            "20% + 0%"
          ],
          [
            "120",
            "member",
            "20% + 5%"
          ]
        ]
      },
      "2": "进入练习，填入 40 和 <code>guest</code> 这组样例，点<strong>单步</strong>。观察 <code>discount</code> 在哪一行变了。再试 120 和 <code>guest</code>，单独检查金额规则。",
      "3": "高亮的行是接下来要执行的语句。先看 <code>discount</code> 的值，前进一步再比较。如果之前已经算对，后来才变错，就回头检查后面那次赋值。"
    },
    "task": {
      "title": "修复折扣计算器",
      "prompt": "修复编辑器里的程序。每位顾客只享受一档基础折扣，还可能有额外优惠。",
      "specs": [
        "先读入金额，再读入顾客类别。类别忽略大小写和两端空白。",
        "满 100 减 20%；满 50 但不足 100 减 10%；其余不打折。",
        "<code>member</code> 和 <code>vip</code> 额外减五个百分点，例如 20% 变为 25%。",
        "输出最终价格，带美元符号并保留两位小数。"
      ],
      "syntaxNote": "<code>+= 2</code> 在原值上加 2，最后输出 <code>10</code>。",
      "reflection": [
        "怎样只检查会员优惠？",
        "金额保持一样，只换顾客身份。两种折扣率应相差五个百分点。"
      ],
      "hints": [
        "普通顾客消费正好 100 时，程序给了多少折扣？",
        "同样消费 40，普通顾客和会员应该相差多少？"
      ],
      "explain": [
        "金额 120 时基础折扣为 20%，会员另加 5 个百分点，实付 <code>120 * 0.75 = 90</code>。",
        "消费 40 的普通顾客没有折扣。明确检查会员身份，避免 <code>\"vip\"</code> 这个非空字符串让所有人都享受优惠。"
      ],
      "testLabels": [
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
    "title": "石头剪刀布",
    "body": {
      "0": "如果电脑永远出石头，你很快就知道怎么赢了。能不能不改代码，也让电脑每次都有机会出不同的招？和 <code>math</code> 一样，<code>random</code> 是 Python 自带的模块，先用 <code>import random</code> 把它加载进来。",
      "2": "方括号里的几个选项组成一个列表。<code>random.choice</code> 从中选出一项并返回。多运行几次，连续两次选中同一项也很正常。",
      "4": "有时只有做完第一个判断，第二个判断才有意义。把一个 <code>if</code> 缩进到另一个分支中，就构成了<strong>嵌套判断</strong>。",
      "6": "<code>not in</code> 表示所有候选项都不匹配。内层的 <code>else</code> 和内层的 <code>if</code> 对齐。哪些输入能走到这里？",
      "7": "输入 <code>\"no\"</code>，因为它属于允许的选项，外层 <code>not in</code> 不成立。进入外层 <code>else</code> 后还要再判断。<code>reply == \"yes\"</code> 不成立，只有这条路径会进入内层 <code>else</code>。"
    },
    "task": {
      "title": "石头剪刀布",
      "prompt": "和电脑玩一轮。运行时电脑随机出拳，检查时每个测试都固定了电脑的出拳，所以运行结果可能和样例不同。",
      "specs": [
        "读入 <code>rock</code>、<code>paper</code> 或 <code>scissors</code>，忽略大小写和两端的空白。",
        "输入不合法时，只输出 <code>Invalid move</code>。",
        "出拳合法时，第一行输出 <code>Computer: &lt;电脑出拳&gt;</code>。电脑从三种出拳中随机选一种，检查时通过 <code>random.choice</code> 固定结果。",
        "第二行输出 <code>Tie</code>、<code>You win</code> 或 <code>You lose</code>。石头胜剪刀，剪刀胜布，布胜石头。"
      ],
      "syntaxNote": "每次调用 <code>choice</code>，都会从列表中随机取出一个值。",
      "reflection": [
        "电脑连续出两次石头就说明程序有错吗？",
        "不一定，随机结果也会重复。判题时固定电脑出招，才方便单独检查某一种胜负。"
      ],
      "hints": [
        "九种出拳组合中有几种平局？",
        "把获胜时双方的出拳交换，结果会怎样？"
      ],
      "explain": [
        "排除无效手势后，只剩三种结果。双方相同是平局，获胜的三种组合都从玩家角度判断。",
        "玩家出布、电脑出剪刀时，双方不同，也没有匹配任何获胜组合，所以最后判负。"
      ],
      "testLabels": [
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
    "title": "第 2 章复习",
    "body": {},
    "task": {
      "title": "夜班车票价",
      "prompt": "在指定时刻乘车，一次要付多少钱？",
      "specs": [
        "第一行是整数小时，第二行是票种。忽略票种两端的空白和字母大小写。",
        "小时范围为 0 到 23。票种只有 <code>adult</code> 和 <code>student</code>。小时或票种无效时输出 <code>Invalid</code>。",
        "从 6 点起到 22 点前，成人票价为 4，学生票价为 2。其余时段一律为 6。只输出整数票价。"
      ],
      "syntaxNote": "<code>strip()</code> 去掉两端空格，再用 <code>lower()</code> 把 RED 转为 red。第一个判断检查整个词是否在选项里。第二个判断要求 <code>2 &lt;= 5</code> 和 <code>5 &lt; 5</code> 同时成立，实际上只有前一项成立。",
      "reflection": [
        "怎样检验 22 点的票价变化？",
        "乘客条件不变，分别测试切换前最后一个小时 21 点和刚切换的 22 点。"
      ],
      "hints": [
        "学生票从 21 点到 22 点有什么变化？"
      ],
      "explain": [
        "夜间也必须有有效票种。先检查有效性，就不会给 23 点的未知票种报出票价。",
        "夜间跨越午夜。5 点满足前一项，22 点满足后一项。只有白天的乘车记录才会继续判断学生优惠。"
      ],
      "testLabels": [
        "日间起点",
        "日间最后一小时",
        "夜间起点",
        "清晨",
        "午夜",
        "当天最后一小时",
        "夜间无效票种",
        "小时过大",
        "小时为负",
        "大小写混合"
      ]
    },
    "variant": {
      "title": "三角形分类器",
      "prompt": "根据三条边的长度判断三角形的类型。如果不能组成三角形，也要指出。",
      "specs": [
        "输入三行，每行一个长度，可以带小数。",
        "任一长度不为正，或较短两边之和不大于最长边，输出 <code>Not a triangle</code>。",
        "否则，三边相等输出 <code>Equilateral</code>，恰好两边相等输出 <code>Isosceles</code>，三边各不相等输出 <code>Scalene</code>。"
      ],
      "syntaxNote": "第一行比较要求三个值都相等，第二行比较只要求 x 等于另一个值。",
      "hints": [
        "<code>1, 1, 2</code> 虽然有两条边相等，但能组成三角形吗？"
      ],
      "explain": [
        "1、1、2 虽有两边相等，却不能构成三角形。",
        "确认有效后，先判断三边是否相等。否则 3、3、3 也会命中两边相等的条件。"
      ],
      "testLabels": [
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
