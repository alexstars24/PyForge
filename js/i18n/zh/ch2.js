/* 第 2 章：条件分支（课程 2.1–2.5、2.6 小项目、2.7 章末复习） */

export const ZH_CH2 = {
  "2.1": {
    "title": "比较运算与 if / else",
    "body": {
      "0": "程序通过判断条件是 <code>True</code> 还是 <code>False</code> 来做决定。比如电量严格低于 20% 时才触发低电量提醒（<code>19</code> 会触发，<code>20</code> 不会）。",
      "2": "注意区分 <code>=</code> 和 <code>==</code>：单等号 <code>=</code> 用来给变量赋值，双等号 <code>==</code> 用来判断两个值是否相等。每次比较都会得到一个布尔值：<code>True</code> 或 <code>False</code>。",
      "3": "当 <code>battery = 20</code> 时，<code>battery &lt; 20</code> 是 <code>False</code>（20 不严格小于 20），而 <code>battery == 20</code> 是 <code>True</code>。点击<strong>试一试</strong>把第 1 行改成 <code>19</code>，就能看到两个结果对调。",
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
      "11": "<code>if</code> 语句根据 <code>True</code>/<code>False</code> 条件决定是否执行下面的缩进代码块。<code>if</code> 行尾必须加英文冒号（<code>:</code>），块里的每一行统一缩进 <strong>4 个空格</strong>。",
      "12": "加上可选的 <code>else:</code> 分支，用来写条件为 <code>False</code> 时执行的代码。运行下面的示例，分别输入 <code>19</code> 和 <code>20</code> 试试：",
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
      "15": "注意最后一行 <code>print(\"Check complete\")</code> 没有缩进。它不在 <code>if</code> 或 <code>else</code> 的代码块里，所以无论走哪条分支，结束后都会执行到这一行。",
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
      "prompt": "读入车速和限速，判断是否超速以及超出了多少。",
      "specs": [
        "输入（2 行）：<code>speed</code>（车速）和 <code>limit</code>（限速），均为整数（单位 km/h）。",
        "若 <code>speed &lt;= limit</code>，输出 <code>OK</code>；否则输出 <code>Over by &lt;speed - limit&gt; km/h</code>。"
      ],
      "syntaxNote": "冒号后面是一组语句，缩进标出哪些行属于这一组。",
      "reflection": [
        "车速刚好等于限速时算超速吗？",
        "不算。相等恰好是 <code>&gt;</code> 和 <code>&gt;=</code> 结果不同的情况。"
      ],
      "hints": [
        "刚好等于限速不算超速，安全分支应包含等号（<code>speed &lt;= limit</code> 输出 <code>OK</code>）。"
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
      "prompt": "读入一个摄氏温度，判断是结冰还是零上。",
      "specs": [
        "输入（1 行）：摄氏温度（小数）。",
        "若 <code>temp &lt;= 0</code>，输出 <code>Freezing</code>；若 <code>temp &gt; 0</code>，输出 <code>Above freezing</code>。"
      ],
      "syntaxNote": "小数请用 <code>float(input())</code>。冒号后面是缩进的代码块。",
      "hints": [
        "用 <code>float(input())</code> 保留小数部分，并把 <code>0</code> 归入 <code>Freezing</code>（用 <code>&lt;= 0</code>）。"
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
      "0": "有时程序需要在多个档位里<strong>只选一个</strong>结果（比如成绩等级）。如果把多个条件写成各自独立的 <code>if</code>，像 95 分这样同时满足多个条件的数就会触发 bug：",
      "2": "这段代码会同时打印 <code>A</code> 和 <code>B</code>，因为每个 <code>if</code> 都是独立判断：即使 <code>score &gt;= 90</code> 已经成立，Python 仍然会继续判断 <code>score &gt;= 80</code>。",
      "4": "只要结果互斥（只能进一个分支），就用 <code>elif</code>（“else if”的缩写）。Python <strong>只有</strong>在前面所有条件都为 <code>False</code> 时，才会去检查下一个 <code>elif</code>。",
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
        "explanation": "第一个条件已经包含 95，只有低于 60 的分数才会走到 <code>elif</code>，因此没人能拿到 <code>Honors</code>。应当把更严格的条件（<code>score &gt;= 90</code>）放在前面。"
      },
      "13": "什么时候用两个独立的 <code>if</code>，什么时候用 <code>if / elif</code>，取决于多个结果能不能同时成立。这里 20 岁既能入场又能投票，所以写两个独立的 <code>if</code>：",
      "15": "两行都会输出，因为两个 <code>if</code> 互不影响。如果把第二个 <code>if</code> 改成 <code>elif</code>，20 岁在满足 <code>age &gt;= 16</code> 后整条分支链就结束了，永远不会输出 <code>\"Can vote\"</code>。"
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
        "先拦截无效分数（<code>score &lt; 0 or score &gt; 100</code>），否则像 105 这样的分数会先匹配到 <code>score &gt;= 90</code>。"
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
        "用 <code>&gt;=</code> 从最高档 <code>30000</code> 一路降序判断到 <code>3700</code>，最后用 <code>else</code> 处理 <code>M</code>。"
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
      "0": "当一个条件需要同时满足两项要求时（例如时间在 18 到 21 点之间，含两端），用 <code>and</code> 连接。只有<strong>两边都为 <code>True</code></strong>，整个表达式才是 <code>True</code>。",
      "2": "第 3 行是<strong>链式比较</strong>（<code>18 &lt;= hour &lt;= 21</code>），这是 Python 里 <code>hour &gt;= 18 and hour &lt;= 21</code> 的简写。对 <code>19</code>（以及边界 <code>18</code> 和 <code>21</code>）两种写法都返回 <code>True</code>；换成 <code>22</code> 时，因为 <code>22 &lt;= 21</code> 不成立，两者都返回 <code>False</code>。",
      "4": "只要<strong>至少有一项</strong>成立就可以通过时，用 <code>or</code>（两项都成立结果也是 <code>True</code>）。<code>not</code> 用来把真假取反（<code>True</code> 变 <code>False</code>，<code>False</code> 变 <code>True</code>）。",
      "5": {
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
      "7": "这里 <code>ticket or member_pass</code> 计算的是 <code>False or True</code>，结果为 <code>True</code>，所以 <code>allowed</code> 保存了 <code>True</code>。最后一行打印 <code>not allowed</code>（即 <code>False</code>），但不会改变 <code>allowed</code> 本身的值。",
      "9": "同一个表达式里混用 <code>and</code> 和 <code>or</code> 时，Python 会<strong>先算 <code>and</code>，再算 <code>or</code></strong>（就像数学里先乘除后加减）。为了避免歧义，混用时请始终加上圆括号 <code>()</code> 明确分组。",
      "10": {
        "question": "预测 open_now 为 False 时，a 和 b 分别打印什么：",
        "explanation": "不加括号时，<code>a</code> 按 <code>(open_now and ticket) or member_pass</code> 计算，也就是 <code>False or True</code> 得 <code>True</code>（闭馆时居然仅凭通行证就放行了）。加上括号后，<code>b</code> 计算 <code>False and True</code>，正确得到 <code>False</code>。"
      },
      "12": "假设你想判断 <code>10 / count &gt; 1</code>，但 <code>count</code> 有可能是 <code>0</code>——直接除以 0 会触发 <code>ZeroDivisionError</code> 崩溃。把防错条件写在 <code>and</code> 左边，就能避开这次崩溃：",
      "14": "Python 从左往右计算 <code>and</code>。这里左边的 <code>count != 0</code> 是 <code>False</code>；因为 <code>and</code> 要求两边都为 <code>True</code>，所以整个表达式的结果已经确定是 <code>False</code>——Python 会立刻停下来，<strong>根本不会去执行右边的 <code>10 / count &gt; 1</code></strong>。",
      "15": "左边已经足以决定结果、从而跳过右边不执行，这种规则叫<strong>短路求值</strong>（short-circuiting）。<code>or</code> 同理：如果 <code>A or B</code> 的左边 <code>A</code> 已经是 <code>True</code>，整个表达式必然为 <code>True</code>，Python 就会跳过 <code>B</code> 不执行。"
    },
    "task": {
      "title": "闰年判断",
      "prompt": "读入一个年份，输出它是闰年还是平年。",
      "specs": [
        "输入（1 行）：正整数年份 <code>year</code>。",
        "满足以下任一条件即为<strong>闰年</strong>：能被 400 整除，<strong>或者</strong>能被 4 整除且<em>不能</em>被 100 整除（例如 2024、2000 是闰年；1900、2026 是平年）。",
        "输出 <code>Leap year</code> 或 <code>Common year</code>。"
      ],
      "syntaxNote": "<code>and</code> 两侧都成立时结果才为真。<code>!=</code> 表示不相等。",
      "reflection": [
        "1900 年和 2000 年为什么结果不同？",
        "都能被 100 整除，但只有 2000 还能被 400 整除。"
      ],
      "hints": [
        "用 <code>%</code>、<code>and</code>、<code>or</code> 和括号组合：能被 400 整除，或者（能被 4 整除且不能被 100 整除）。"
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
      "prompt": "读入三条边长，判断它们能否构成一个合法三角形。",
      "specs": [
        "输入（3 行）：三条边长（小数），每行一个。",
        "三条边都严格大于 0（<code>&gt; 0</code>），且任意两边之和严格大于第三边时输出 <code>Valid</code>；否则输出 <code>Invalid</code>。"
      ],
      "syntaxNote": "只有两次比较都成立，结果才是 <code>True</code>。",
      "hints": [
        "同时检查三条边都大于 0，以及三组两边之和都严格大于第三边（因为最长边可能出现在任意一行）。"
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
      "0": "在 Python 里，<code>\" YES \" == \"yes\"</code> 是 <code>False</code>，因为空格和大小写都算不同字符。比较用户输入前，先用字符串<strong>方法</strong>（用点号加在值后面的函数）清理：<code>.strip()</code> 去掉首尾空白，<code>.lower()</code> 把字母全转成小写。",
      "2": "这两个方法都不会改动原来的 <code>raw</code>，而是各自返回一个清理后的新副本。你可以把它们连写成一行 <code>raw.strip().lower()</code>，Python 会从左往右先去空白、再转小写。",
      "4": "<code>if</code> 也可以直接判断一个字符串（称为<strong>真值性</strong>，truthiness）：空字符串 <code>\"\"</code> 视为 <code>False</code>，而<em>任何</em>非空字符串——哪怕是 <code>\"0\"</code> 或 <code>\"no\"</code>——都视为 <code>True</code>。",
      "5": {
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
      "7": "如果用户只输入了空格，<code>.strip()</code> 会得到 <code>\"\"</code>（假值），于是 <code>not reply</code> 为 <code>True</code>，输出 <code>Blank</code>。如果输入 <code>\"Y\"</code>，清理后得到 <code>\"y\"</code>，正好匹配 <code>(\"yes\", \"y\")</code> 里的选项。",
      "9": "新手最常踩的一个坑是写成 <code>if cmd == \"start\" or \"s\":</code>。Python 会把它读成 <code>(cmd == \"start\") or (\"s\")</code>；因为 <code>\"s\"</code> 是非空字符串，永远为真，所以无论 <code>cmd</code> 是什么，这个条件<strong>永远成立</strong>：",
      "10": {
        "question": "当 cmd 的值是 \"quit\" 时，会显示哪条消息？",
        "explanation": "<code>cmd == \"start\"</code> 为 <code>False</code>，但右边单独一个非空字符串 <code>\"s\"</code> 是真值。正确写法是重复写变量（<code>cmd == \"start\" or cmd == \"s\"</code>），或直接写 <code>cmd in (\"start\", \"s\")</code>。"
      },
      "12": "注意 <code>in</code> 右边放的东西不同，含义也不同：右边是<strong>字符串</strong>（<code>\"es\" in \"yes\"</code>）时，检查它是否作为子串出现在任意位置；右边是<strong>选项元组</strong>（<code>\"es\" in (\"yes\", \"no\")</code>）时，必须和其中某一项完全相等才算匹配。",
      "13": {
        "question": "这段代码会输出什么？",
        "explanation": "<code>yes</code> 中连续出现了 <code>es</code>，但两个候选值都不等于 <code>es</code>。"
      }
    },
    "task": {
      "title": "简易命令菜单",
      "prompt": "读入一行命令（忽略大小写和首尾空格），输出对应的响应。",
      "specs": [
        "空行或全为空格 → 输出 <code>Empty</code>。",
        "<code>start</code> 或 <code>s</code> → 输出 <code>Starting</code>；<code>quit</code> 或 <code>q</code> → 输出 <code>Stopping</code>。",
        "其他任何内容（包括像 <code>sta</code> 这样的不完整单词）→ 输出 <code>Unknown</code>。"
      ],
      "syntaxNote": "输入 <code> Y </code>，先去掉两端空格，再把 <code>Y</code> 转成 <code>y</code>，最后输出 <code>True</code>。",
      "reflection": [
        "一个空格和空字符串一样吗？",
        "空格是一个字符。一行空格去掉两端空白之后才是空字符串。"
      ],
      "hints": [
        "先用 <code>input().strip().lower()</code> 清理输入；全是空格的行会变成 <code>\"\"</code>，用 <code>if not cmd:</code> 就能最先处理。"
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
        "先用 <code>.strip().lower()</code> 清理，再用 <code>.endswith((\".py\", \".txt\"))</code> 只检查结尾（不要用 <code>in</code>，否则会把 <code>notes.txt.bak</code> 误判成通过）。"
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
      "prompt": "修复初始代码里的两处 bug，使它算出正确的折后价。",
      "specs": [
        "输入（2 行）：订单金额 <code>amount</code>（小数）和顾客类别（字符串，忽略大小写和首尾空格）。",
        "基础折扣：<code>amount &gt;= 100</code> 为 <code>20%</code>，<code>50 &lt;= amount &lt; 100</code> 为 <code>10%</code>，其余为 <code>0%</code>。",
        "会员加成：类别为 <code>member</code> 或 <code>vip</code> 时，折扣再加 <code>5%</code>（例如 20% 变为 25%）。",
        "输出最终价格，格式为 <code>$&lt;价格&gt;</code>，固定保留 2 位小数。"
      ],
      "syntaxNote": "<code>+= 2</code> 在原值上加 2，最后输出 <code>10</code>。",
      "reflection": [
        "怎样只检查会员优惠？",
        "金额保持一样，只换顾客身份。两种折扣率应相差五个百分点。"
      ],
      "hints": [
        "Bug 1：<code>if / elif</code> 里把 <code>amount &gt;= 50</code> 写在了 <code>amount &gt;= 100</code> 前面，导致满 100 的订单进不了 20% 分支。",
        "Bug 2：<code>tier == \"member\" or \"vip\"</code> 永远为真（非空字符串 <code>\"vip\"</code> 是真值），应改成 <code>tier in (\"member\", \"vip\")</code>。"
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
      "0": "想让电脑每局随机出不同的招，可以先用 <code>import random</code> 加载 Python 自带的 <code>random</code> 模块，再对选项列表调用 <code>random.choice(...)</code>：",
      "2": "方括号 <code>[...]</code> 把三个选项放进一个列表，<code>random.choice(moves)</code> 每次随机返回其中一项。每次随机抽取彼此独立，连续两次抽到同一个招也很正常。",
      "4": "如果第二个判断只在第一个判断的某条分支里才有意义，就把里面的 <code>if / else</code> 再缩进一级（称为<strong>嵌套分支</strong>）：",
      "6": "<code>not in</code> 在 <code>reply</code> 不属于任何候选项时为 <code>True</code>。缩进决定了每个 <code>else</code> 配对哪个 <code>if</code>：只有输入 <code>\"no\"</code> 时，才会跳过外层 <code>if</code> 进入外层 <code>else</code>，再因为不等于 <code>\"yes\"</code> 而走到内层 <code>else</code>（打印 <code>Later</code>）。"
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
        "先用 <code>not in (\"rock\", \"paper\", \"scissors\")</code> 拦截非法输入，合法时再调用 <code>random.choice(...)</code>。",
        "先判断 <code>player == cpu</code> 为平局，再列出玩家获胜的三种组合输出 <code>You win</code>，其余情况走 <code>else</code> 输出 <code>You lose</code>。"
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
      "prompt": "读入小时数和票种，输出公交票价或 Invalid。",
      "specs": [
        "输入（2 行）：整数小时 <code>hour</code> 和票种（字符串，忽略大小写和首尾空格）。",
        "合法小时为 <code>0</code> 到 <code>23</code>，合法票种为 <code>adult</code> 和 <code>student</code>；只要有一项不合法，输出 <code>Invalid</code>。",
        "白天（<code>6 &lt;= hour &lt;= 21</code>）：<code>adult</code> 为 <code>4</code>，<code>student</code> 为 <code>2</code>。夜间（<code>hour &lt; 6</code> 或 <code>hour &gt;= 22</code>）：一律为 <code>6</code>。输出整数票价。"
      ],
      "syntaxNote": "<code>strip()</code> 去掉两端空格，再用 <code>lower()</code> 把 RED 转为 red。第一个判断检查整个词是否在选项里。第二个判断要求 <code>2 &lt;= 5</code> 和 <code>5 &lt; 5</code> 同时成立，实际上只有前一项成立。",
      "reflection": [
        "怎样检验 22 点的票价变化？",
        "乘客条件不变，分别测试切换前最后一个小时 21 点和刚切换的 22 点。"
      ],
      "hints": [
        "先检查小时不在 <code>0..23</code> 或票种不是 <code>adult</code>/<code>student</code>，直接输出 <code>Invalid</code>，再区分夜间和白天票价。"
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
      "prompt": "读入三条边长，判断三角形的类型。",
      "specs": [
        "输入（3 行）：三条边长（小数），每行一个。",
        "若有任意一边 <code>&lt;= 0</code>，或任意两边之和 <code>&lt;=</code> 第三边，输出 <code>Not a triangle</code>。",
        "否则输出 <code>Equilateral</code>（三边相等）、<code>Isosceles</code>（恰好两边相等）或 <code>Scalene</code>（三边均不等）。"
      ],
      "syntaxNote": "第一行比较要求三个值都相等，第二行比较只要求 x 等于另一个值。",
      "hints": [
        "先判断 <code>Not a triangle</code>（有边 <code>&lt;= 0</code> 或任意两边和 <code>&lt;=</code> 第三边），再先判断等边（三边相等），最后判断等腰和不等边。"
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
