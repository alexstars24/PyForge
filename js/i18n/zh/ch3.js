/* 第 3 章：循环控制（课程 3.1–3.5、3.6 小项目、3.7 章末复习） */

export const ZH_CH3 = {
  "3.1": {
    "title": "while 循环与循环状态",
    "body": {
      "0": "<code>if</code> 代码块最多只执行一次。需要反复执行直到条件变为 <code>False</code> 时，就用 <code>while</code> 循环：每次跑完缩进的循环体（称为一次<strong>迭代</strong>），Python 都会回到顶部重新检查条件。",
      "1": {
        "title": "while 循环的三要素",
        "items": [
          [
            "while condition:",
            "只要条件为 True，就不断重复执行缩进的代码块。"
          ],
          [
            "循环内更新",
            "必须在循环体里更新条件用到的变量，否则循环永远不会结束。"
          ]
        ]
      },
      "3": "逐步跟踪：<code>1 &lt;= 2</code> 为 <code>True</code> → 打印 <code>1</code> 并把 <code>lap</code> 改为 <code>2</code>；再检查 <code>2 &lt;= 2</code> 为 <code>True</code> → 打印 <code>2</code> 并改为 <code>3</code>；再检查 <code>3 &lt;= 2</code> 为 <code>False</code> → 退出循环，打印 <code>Done</code>。",
      "5": "<code>while</code> 在每一轮开始<em>之前</em>都会先检查条件——如果一开始条件就是 <code>False</code>（例如把下面的 <code>n</code> 改成 <code>0.5</code>），循环体一次都不会执行。相反，如果条件永远不变为 <code>False</code>，就会变成死循环（点<strong>停止</strong>即可中断）。",
      "7": "第一轮里，<code>n</code> 是 <code>20</code>（满足 <code>&gt;= 1</code>），循环体把它减半成 <code>10.0</code> 并把 <code>steps</code> 加到 <code>1</code>。Python 会不断重复，直到 <code>n</code> 小于 <code>1</code>。",
      "9": "每轮开始时，条件判断用的是上一轮留下的值。下表是刚才那段程序的最后几轮，每行从判断条件前开始。",
      "10": {
        "headers": [
          "判断前的 n",
          "n >= 1",
          "执行后的 n",
          "执行后的 steps"
        ],
        "rows": [
          [
            "5.0",
            "True",
            "2.5",
            "3"
          ],
          [
            "2.5",
            "True",
            "1.25",
            "4"
          ],
          [
            "1.25",
            "True",
            "0.625",
            "5"
          ],
          [
            "0.625",
            "False",
            "不执行",
            "5（不变）"
          ]
        ]
      },
      "11": "最后一次判断不成立。循环体执行了五次，条件却判断了六次。",
      "12": "对于数字，<code>n -= 1</code> 相当于 <code>n = n - 1</code>。同理，<code>n *= 2</code> 把当前值加倍。下一轮判断用的是更新后的值。"
    },
    "task": {
      "title": "火箭发射倒计时",
      "prompt": "为火箭发射倒计时。",
      "specs": [
        "输入一个正整数 <code>n</code>。",
        "从 <code>n</code> 倒数到 1，每个数字占一行。最后另起一行输出 <code>Liftoff!</code>。"
      ],
      "syntaxNote": "当 <code>lap</code> 为 1、2、3 时执行缩进的两行。变成 4 时条件不成立，循环结束。",
      "reflection": [
        "计数不变时会发生什么？",
        "从正数开始，条件一直成立，屏幕上就会反复出现同一个数。"
      ],
      "hints": [
        "把 <code>print(\"Liftoff!\")</code> 写在循环外面（不缩进），让它在倒计时结束后只输出一次。"
      ],
      "explain": [
        "<code>n = 2</code> 时，循环依次打印 2 和 1。再减一得到 0，下次判断不成立。",
        "最后一句没有缩进。即使循环体一次都没执行，它也会执行一次。"
      ],
      "testLabels": [
        "n = 3",
        "n = 1",
        "n = 5"
      ]
    },
    "variant": {
      "title": "翻倍直到达标",
      "prompt": "读入起始值和目标值，输出需要翻倍多少次才能达到或超过目标值。",
      "specs": [
        "输入（2 行）：起始值 <code>start</code> 和目标值 <code>target</code>（均为正小数）。",
        "不断把当前值乘以 2，直到 <code>&gt;= target</code>，输出翻倍的次数；如果一开始就已经 <code>start &gt;= target</code>，输出 <code>0</code>。"
      ],
      "syntaxNote": "<code>*= 2</code> 每轮把 <code>value</code> 翻倍，直到达到或超过 10。",
      "hints": [
        "把计数器初始化为 <code>0</code>，循环条件写 <code>while value &lt; target:</code>——如果初始值已经达标，循环不会执行，直接输出 <code>0</code>。"
      ],
      "explain": [
        "从 3 开始，目标为 10，变化是 <code>3 → 6 → 12</code>。两次变化就是翻倍两次。",
        "初值不算一步。如果它已经达到目标，次数就是零。"
      ],
      "testLabels": [
        "1 -> 10 需要翻倍 4 次",
        "初始已达标 -> 0 次",
        "2.5 -> 20 需要翻倍 3 次"
      ]
    }
  },
  "3.2": {
    "title": "哨兵循环、break 与 continue",
    "body": {
      "0": "事先不知道用户会输入多少行数据时，用<strong>哨兵循环</strong>（sentinel loop）：用 <code>while True:</code> 持续循环，直到读到约定好的结束标记（哨兵值，例如 <code>\"end\"</code>）才退出。",
      "1": "在任意循环里都可以用两个关键字控制流程：<strong><code>break</code></strong> 会立刻结束整个循环；<strong><code>continue</code></strong> 会跳过本轮剩下的代码，直接回到循环顶部开始下一轮。",
      "2": {
        "title": "哨兵循环与 break / continue",
        "items": [
          [
            "while True:",
            "一直重复，直到循环内部遇到 break 才退出。"
          ],
          [
            "break",
            "立刻跳出整个循环，继续执行循环后面的代码。"
          ],
          [
            "continue",
            "跳过本轮剩下的代码，直接开始下一轮。"
          ]
        ]
      },
      "4": "一定要在转成数字<em>之前</em>先检查是不是结束标记：输入 <code>3</code> 时跳过 <code>if</code>、打印 <code>6.0</code>；输入 <code>end</code> 时触发 <code>break</code> 立刻退出循环，根本不会去执行 <code>float(\"end\")</code>（否则会报 <code>ValueError</code> 崩溃）。",
      "6": "要在多轮循环中累加求和或计数，请使用<strong>累加器模式</strong>（accumulator pattern）：在循环<em>外面</em>先建好初始变量（例如 <code>total = 0</code>），再在循环里不断更新它。如果把 <code>total = 0</code> 错写进循环里面，每一轮都会被清零重置。",
      "7": "点击下方的<strong>运行</strong>，观察 <code>continue</code> 如何跳过奇数、<code>break</code> 如何在遇到哨兵 <code>6</code> 时停止：",
      "9": "遇到 1，<code>continue</code> 跳过加法。遇到 2，程序走到 <code>total += n</code>，总和变为 2。遇到 4，总和变成 6。等 <code>n</code> 本身变成 6 时，<code>break</code> 在加法之前就结束了循环。",
      "11": "只跟踪可能改变 <code>total</code> 的语句。跳过这一轮和终止整个循环都可能让总数不变，但接下来执行的位置不同。",
      "12": {
        "question": "这段代码会输出什么？",
        "explanation": "只有 1 和 3 被加进总数。遇到 2，<code>continue</code> 回到循环条件；遇到 4，<code>break</code> 直接跳到循环外的 <code>print</code>。"
      }
    },
    "task": {
      "title": "带噪声过滤的均值计算",
      "prompt": "持续读入传感器数值直到遇到 \"done\"，跳过负数，输出有效读数的平均值。",
      "specs": [
        "输入：逐行读入直到遇到 <code>done</code>（忽略 <code>done</code> 的大小写和首尾空格），其余每行是一个数字（小数）。",
        "跳过 <code>&lt; 0</code> 的数，保留所有 <code>&gt;= 0</code> 的数（0 有效）。输出平均值并固定保留 2 位小数；如果没有有效读数，输出 <code>No data</code>。"
      ],
      "syntaxNote": "<code>break</code> 结束整个循环。<code>continue</code> 跳过本轮剩余的语句，开始下一轮。",
      "reflection": [
        "平均值是零说明没有有效读数吗？",
        "不是。有效的零也算一个读数。完全没有有效读数时，分母才是零。"
      ],
      "hints": [
        "先判断是不是 <code>\"done\"</code> 再转 <code>float</code>；用 <code>continue</code> 跳过 <code>&lt; 0</code> 的数（<code>0</code> 要保留）；最后先判断 <code>count == 0</code> 避免除以零。"
      ],
      "explain": [
        "依次输入 <code>4, -1, 0, done</code> 时，负数不影响总和或个数。零有效，所以总和为 4，个数为 2。",
        "平均数为 <code>2.00</code>。若没有有效值，单独处理空数据就不会除以零。"
      ],
      "testLabels": [
        "混合有效读数与负数",
        "小数读数",
        "全是负数 -> No data",
        "直接输入 done -> No data",
        "零也要计入个数"
      ]
    },
    "variant": {
      "title": "遇零停止的偶数求和",
      "prompt": "求第一个零之前所有偶数的和。",
      "specs": [
        "每行输入一个整数，可以是负数。输入以 <code>0</code> 结束。",
        "输出一个整数。如果零之前没有偶数，输出 <code>0</code>。"
      ],
      "syntaxNote": "<code>break</code> 结束整个循环。<code>continue</code> 跳过本轮剩余的语句，开始下一轮。",
      "hints": [
        "先判断 <code>if n == 0: break</code>，再判断奇偶（<code>n % 2 == 0</code>），这样读到 <code>0</code> 就会立刻结束循环。"
      ],
      "explain": [
        "依次输入 <code>2, 3, 4, 0</code>，只累加 2 和 4，得到 6。",
        "零也是偶数，但在这道题里表示结束，读到它后不能再要求输入。"
      ],
      "testLabels": [
        "奇偶混合",
        "遇到 0 前只有奇数",
        "包含负偶数"
      ]
    }
  },
  "3.3": {
    "title": "for 循环与 range()",
    "body": {
      "0": "需要重复固定次数，或者依次访问序列中的每一项时，直接用 <code>for</code> 循环——Python 会在每轮自动更新循环变量。下面 <code>range(3)</code> 依次提供 <code>0</code>、<code>1</code>、<code>2</code>：",
      "1": {
        "title": "for 循环与 range()",
        "items": [
          [
            "for var in ...:",
            "依次取出每一项赋给 var，并执行一次缩进的代码块。"
          ],
          [
            "不含终点",
            "range 停在 stop 之前；要包含 n 本身，需写成 range(1, n + 1)。"
          ]
        ]
      },
      "3": "一个数时，<code>range(5)</code> 从零开始。两个数时，<code>range(1, 5)</code> 改为从 1 开始。第三个数是步长，每次加上它得到下一个数。到达或越过终点之前就停。",
      "4": {
        "headers": [
          "调用",
          "生成的数字",
          "规则"
        ],
        "rows": [
          [
            "range(5)",
            "0, 1, 2, 3, 4",
            "从 0 开始，到 5 之前停止（共 5 个数）"
          ],
          [
            "range(1, 6)",
            "1, 2, 3, 4, 5",
            "从 1 开始，到 6 之前停止"
          ],
          [
            "range(0, 10, 2)",
            "0, 2, 4, 6, 8",
            "步长为 +2"
          ],
          [
            "range(5, 0, -1)",
            "5, 4, 3, 2, 1",
            "倒数，到 0 之前停止"
          ]
        ]
      },
      "6": "终点很容易看错。下面的循环实际会经过哪些数？",
      "7": {
        "question": "这个循环最后打印出来的数字是多少？",
        "explanation": "<code>range(1, 5)</code> 依次给出 1、2、3、4。下一个值是终点 5，不包含在内。"
      },
      "8": "<code>for</code> 后面的名字会自动拿到下一项。遍历字符串时每次拿到一个字符。这里 <code>ch</code> 依次得到 <code>\"S\"</code>、<code>\"U\"</code>、<code>\"N\"</code>，不需要手动更新计数器。",
      "10": "只关心重复次数时可以写 <code>for _ in range(3):</code>。下划线也是合法的变量名，用它表示循环体里不需要这个变量的值。"
    },
    "task": {
      "title": "倍数求和",
      "prompt": "求 1 到 <code>n</code> 中所有能被 3 或 5 整除的整数之和。",
      "specs": [
        "输入一个正整数 <code>n</code>，范围包含 <code>n</code> 本身。",
        "输出总和。同时能被 3 和 5 整除的数只算一次。"
      ],
      "syntaxNote": "<code>range(起点, 终点, 步长)</code> 不包含终点。这里依次输出 <code>2</code>、<code>4</code>、<code>6</code>。",
      "reflection": [
        "15 应该加几次？",
        "一次。两项判断都成立，但 15 仍然只是一个数。"
      ],
      "hints": [
        "用 <code>range(1, n + 1)</code> 包含 <code>n</code> 本身，在一个 <code>if</code> 里用 <code>or</code> 合并整除 3 和整除 5，这样 15 的倍数只加一次。"
      ],
      "explain": [
        "终点写成 <code>n + 1</code>，这样最后访问的数才是 <code>n</code>。",
        "15 同时满足两个整除条件，但分支里只加一次。分开累加会把 15 加两遍。"
      ],
      "testLabels": [
        "n = 10 -> 33",
        "n = 15（15 只计一次）-> 60",
        "n = 2 -> 0",
        "n = 100 -> 2418"
      ]
    },
    "variant": {
      "title": "字符计数器",
      "prompt": "指定字母在这段文字中出现了多少次？",
      "specs": [
        "第一行输入文字，第二行输入一个字母。",
        "输出出现次数，同一字母的大小写合并计算。"
      ],
      "syntaxNote": "遍历字符串时，每轮取一个字符。这里依次输出 <code>a</code>、<code>b</code>、<code>c</code>。",
      "hints": [
        "在遍历之前，先把整行文字和目标字母都用 <code>.lower()</code> 转成小写。"
      ],
      "explain": [
        "把两份输入都转为小写后，<code>A</code> 在 <code>Banana</code> 中匹配三次。",
        "只在匹配时增加计数，没出现的字母对应零。"
      ],
      "testLabels": [
        "Astronomy 中找 'o' -> 2",
        "Mississippi 中找 'S' -> 4",
        "Python 中找 'z' -> 0"
      ]
    }
  },
  "3.4": {
    "title": "用 None 安全追踪极值",
    "body": {
      "0": "求最大值时如果图省事设初值 <code>high = 0</code>，一遇到全负数数据就会出错。假设你测到的冬天气温全在零下（<code>-12.5, -3.0, -8.2</code>）：没有一个数大于 <code>0</code>，程序最后会错误地把 <code>0</code> 当成最高温度。",
      "1": "用 <code>None</code> 表示“还没读到数据”。这个特殊值既不是数字 0，也不是文本 <code>\"None\"</code>。比较温度大小前，先用 <code>high is None</code> 判断是否还没有记录。读到第一个数就可以把它存进去。",
      "3": "利用 <code>or</code> 从左往右的短路求值（2.3 课），把 <code>high is None</code> 放在前面就非常安全：读第一个数时，<code>high is None</code> 为 <code>True</code>，Python 直接跳过右边的 <code>temp &gt; high</code>（拿数字和 <code>None</code> 比大小会报 <code>TypeError</code>），把第一个温度存进 <code>high</code>：",
      "4": {
        "title": "用 None 安全追踪极值",
        "items": [
          [
            "best = None",
            "表示“还没读到任何数”（即使数据全是负数也不会出错）。"
          ],
          [
            "best is None",
            "判断 None 用 is / is not；写在 or 左边可触发短路，避免和 None 比大小。"
          ]
        ]
      },
      "6": {
        "headers": [
          "读数",
          "之前的最高值",
          "原因",
          "新的最高值"
        ],
        "rows": [
          [
            "-12.5",
            "None",
            "第一次读数",
            "-12.5"
          ],
          [
            "-3.0",
            "-12.5",
            "-3.0 > -12.5",
            "-3.0"
          ],
          [
            "-8.2",
            "-3.0",
            "-8.2 < -3.0",
            "-3.0"
          ]
        ]
      }
    },
    "task": {
      "title": "最高与最低气温",
      "prompt": "报告记录中的最低温和最高温。",
      "specs": [
        "第一行是记录条数，至少有一条。随后每行一个温度，可以是负数或小数。",
        "输出 <code>Min: &lt;最低温&gt; | Max: &lt;最高温&gt;</code>，两个值都固定显示一位小数。"
      ],
      "syntaxNote": "<code>None</code> 表示还没有值。数字 <code>0</code> 本身就是一个值。",
      "reflection": [
        "第一条读数能同时是最大和最小值吗？",
        "可以。只有一个值时，还没有比它更大或更小的值。"
      ],
      "hints": [
        "把 <code>low</code> 和 <code>high</code> 都初始化为 <code>None</code>（不能设成 <code>0</code>，否则全负数会出错），并用 <code>is None or ...</code> 更新。"
      ],
      "explain": [
        "首个读数同时成为最小值和最大值。<code>is None</code> 成立后，<code>or</code> 就停止判断，不会把数字与 <code>None</code> 比大小。",
        "依次读到 −8 和 −3，第二次只更新最大值。若初值用零，就会把未出现的温度当成最大值。"
      ],
      "testLabels": [
        "全部为零下温度",
        "全部为零上温度",
        "仅有一条测量值"
      ]
    },
    "variant": {
      "title": "首个负数的位置",
      "prompt": "先读入个数 n，再读入 n 个整数，输出第一个负数出现的位置。",
      "specs": [
        "输入：第 1 行是整数 <code>n</code>，接着分 <code>n</code> 行输入 <code>n</code> 个整数（位置从 1 开始编号：<code>1, 2, ..., n</code>）。",
        "输出第一个 <code>&lt; 0</code> 的数所在的位置（从 1 起算）；如果所有数都 <code>&gt;= 0</code>，输出 <code>None</code>。"
      ],
      "syntaxNote": "<code>None</code> 表示还没有值。数字 <code>0</code> 本身就是一个值。",
      "hints": [
        "初始化 <code>first_pos = None</code>，只在 <code>val &lt; 0 and first_pos is None</code> 时记录位置，防止后面的负数覆盖掉第一个位置。"
      ],
      "explain": [
        "在 <code>4, -2, -7</code> 中，首个负数位于第 2 个位置。后面的负数不能覆盖已经记录的位置。",
        "循环仍读完余下各行。若没有负数，初值 <code>None</code> 会保留到最后。"
      ],
      "testLabels": [
        "首个负数在第 3 位",
        "全部非负 -> None",
        "首个负数就在第 1 位"
      ]
    }
  },
  "3.5": {
    "title": "嵌套循环与图案打印",
    "body": {
      "0": "要处理带行和列的二维表格，把一个循环放进另一个循环里（<strong>嵌套循环</strong>）。外层循环固定某一行 <code>row</code>，内层循环则从头到尾跑完这一行的所有列 <code>col</code>：",
      "1": {
        "title": "嵌套循环（缩进决定执行时机）",
        "items": [
          [
            "缩进 8 格",
            "在内层循环里，对每一对 (row, col) 都会执行。"
          ],
          [
            "缩进 4 格",
            "与内层 for 对齐的代码，每一行（row）只执行一次。"
          ]
        ]
      },
      "3": "因为 <code>line = \"\"</code> 和 <code>print(line)</code> 缩进 4 格（与内层 <code>for</code> 对齐），每换一行都会重新清空 <code>line</code>，等这一行的 3 列都拼完后再统一打印一次。缩进 8 格的 <code>line += ...</code> 在内层循环里，把每个格子接在当前行后面。",
      "5": "缩进层级决定了每行代码执行几次：<code>print(line)</code> 缩进 4 格时运行 3 次（每行一次）；如果多缩进到 8 格，就会跑进内层循环里打印 9 次（每格一次）。另外，字符串乘以整数可以直接重复字符，比如 <code>\"#\" * 4</code> 得到 <code>\"####\"</code>。",
      "6": {
        "headers": [
          "行号",
          "依次取到的列号",
          "打印次数"
        ],
        "rows": [
          [
            "1",
            "1, 2, 3",
            "1"
          ],
          [
            "2",
            "1, 2, 3",
            "1"
          ],
          [
            "3",
            "1, 2, 3",
            "1"
          ]
        ]
      },
      "7": {
        "question": "这段代码会输出什么？",
        "explanation": "第一轮只加 1。后两轮先加横线，再加新的数字。文本从 <code>\"1\"</code> 变成 <code>\"1-2\"</code>，再变成 <code>\"1-2-3\"</code>。最后一个字符是数字。"
      }
    },
    "task": {
      "title": "乘法网格表",
      "prompt": "输出一张 <code>n</code> 行 <code>n</code> 列的乘法表。",
      "specs": [
        "输入一个正整数 <code>n</code>。行号和列号都从 1 开始，每个格子里的数是行号与列号的乘积。",
        "每行数字用一个空格隔开，行首和行末不留空格。"
      ],
      "syntaxNote": "每行的内层循环执行三次。最后的 <code>print</code> 每行只执行一次。",
      "reflection": [
        "为什么第二行从 2 开始，而不是接着第一行往下数？",
        "列号重新从 1 开始。横着走时列号变化，行号固定在 2。"
      ],
      "hints": [
        "在内层循环里拼接当前行，从第 2 列起才在数字前加空格（<code>if col &gt; 1:</code>），避免行末多出空格。"
      ],
      "explain": [
        "行号固定为 2 时，列号 1、2、3 分别产生 <code>2</code>、<code>4</code>、<code>6</code>。外层循环每换一行都要清空文本。",
        "从第二列起才在数字前补空格，两端就没有多余空格。"
      ],
      "testLabels": [
        "n = 1",
        "n = 3",
        "n = 4"
      ]
    },
    "variant": {
      "title": "右对齐阶梯",
      "prompt": "读入高度，打印一个右对齐的 # 阶梯。",
      "specs": [
        "输入（1 行）：正整数 <code>height</code>。",
        "共打印 <code>height</code> 行，每行总宽度为 <code>height</code>：第 1 行最右侧 1 个 <code>#</code>，第 2 行 2 个 <code>#</code>，依此类推到底行 <code>height</code> 个 <code>#</code>，左侧空位用空格补齐。"
      ],
      "syntaxNote": "<code>*</code> 重复文字，<code>+</code> 将两段拼成 <code>...XX</code>。",
      "hints": [
        "每行总宽度固定为 <code>height</code>：第 <code>r</code> 行（从 1 到 <code>height</code>）由 <code>height - r</code> 个空格接上 <code>r</code> 个 <code>\"#\"</code> 组成。"
      ],
      "explain": [
        "高度为 4 时，第 2 行先放两个空格，再放两个井号。",
        "下一行少一个空格、多一个井号，宽度保持不变，右端就对齐了。"
      ],
      "testLabels": [
        "height = 1",
        "height = 3",
        "height = 4"
      ]
    }
  },
  "3.6": {
    "title": "智能猜数字游戏",
    "body": {
      "0": "<code>random.randint(a, b)</code> 返回 <code>a</code> 到 <code>b</code> 之间的一个随机整数，<strong>包含两端</strong>。写猜数字游戏时，必须在循环<em>之前</em>只调用一次，这样秘密数字在玩家反复猜测期间才不会变：",
      "2": "这里 <code>random.randint(1, 6)</code> 只执行了一次并存入 <code>roll</code>，所以打印出的两个数相同。练习时，点击<strong>运行</strong>每局会重新随机抽数，而<strong>检查</strong>会为每个测试用例固定目标数。"
    },
    "task": {
      "title": "智能猜数字游戏",
      "prompt": "玩家猜一个 1 到 100 之间的秘密整数。每猜一次都给出反馈，猜中后给出评级。",
      "specs": [
        "每局用 <code>random.randint(1, 100)</code> 抽取一个秘密数。每行输入一次整数猜测。样例的秘密数是 63，运行时会重新抽取。",
        "猜小了输出 <code>Too low</code>，猜大了输出 <code>Too high</code>。猜中时输出 <code>Correct in &lt;次数&gt; tries!</code>，次数包含猜中的这次。",
        "最后一行按次数评级：1–5 次为 <code>Rating: Sharp</code>，6–8 次为 <code>Rating: Solid</code>，9 次及以上为 <code>Rating: Keep practicing</code>。"
      ],
      "syntaxNote": "两端的数都有可能抽到。再次读取 <code>roll</code> 时，得到的仍是之前存下的数。",
      "reflection": [
        "什么错误会让一次猜中却显示用了零次？",
        "只统计没猜中的次数。猜中的那一次也算一次尝试。"
      ],
      "hints": [
        "在循环前只调用一次 <code>random.randint(1, 100)</code> 生成秘密数；每次猜都把 <code>tries</code> 加 1（包括猜中的那次）。",
        "猜中时依次打印次数和评级（<code>&lt;= 5</code> Sharp，<code>&lt;= 8</code> Solid，其余 Keep practicing），然后 <code>break</code> 退出循环。"
      ],
      "explain": [
        "只在开局选一次目标数。目标为 63 时，依次猜 50、70、63，分别得到偏低、偏高、正确。",
        "比较前就增加次数，因此最后一次猜中也计入。只有猜中的分支会打印评级并结束游戏。"
      ],
      "testLabels": [
        "秘密数字 63，3 次猜中 -> Sharp",
        "秘密数字 10，第 1 次就猜中 -> Sharp",
        "第 5 次猜中",
        "6 次猜中 -> Solid",
        "第 8 次猜中",
        "9 次猜中 -> Keep practicing"
      ]
    }
  },
  "3.7": {
    "title": "第 3 章复习",
    "body": {},
    "task": {
      "title": "考拉兹步数（Collatz）",
      "prompt": "读入正整数 n，输出经过多少步考拉兹变换能到达 1。",
      "specs": [
        "输入（1 行）：正整数 <code>n</code>。",
        "不断重复直到 <code>n == 1</code>：若 <code>n</code> 是偶数，替换为 <code>n // 2</code>；若 <code>n</code> 是奇数，替换为 <code>3 * n + 1</code>。",
        "输出总共进行的步数（如果 <code>n</code> 一开始就是 <code>1</code>，输出 <code>0</code>）。"
      ],
      "syntaxNote": "<code>n //= 2</code> 把整除的结果重新存入 <code>n</code>。",
      "reflection": [
        "初始值是 1 时为什么是零步？",
        "一开始就满足停止条件，还没有执行任何变换。"
      ],
      "hints": [
        "用 <code>while n != 1:</code>，每做一次变换就把 <code>steps</code> 加 1；如果初始就是 <code>1</code>，循环不执行，<code>steps</code> 保持 <code>0</code>。"
      ],
      "explain": [
        "从 6 开始得到 <code>6 → 3 → 10 → 5 → 16 → 8 → 4 → 2 → 1</code>。",
        "九个值之间只有八次变化。初值就是 1 时不用变化，步数为零。"
      ],
      "testLabels": [
        "n = 6",
        "n = 1",
        "n = 7",
        "n = 27"
      ]
    },
    "variant": {
      "title": "读数直到 done",
      "prompt": "统计一组数的个数、平均值和最大值。",
      "specs": [
        "每行是一个数或结束标记 <code>done</code>。标记忽略大小写和两端空白。",
        "输出三行：<code>Count: &lt;个数&gt;</code>、<code>Average: &lt;平均值&gt;</code> 和 <code>Max: &lt;最大值&gt;</code>。后两项固定显示两位小数。",
        "没有数字时只输出 <code>No numbers</code>。"
      ],
      "syntaxNote": "<code>raw</code> 是文本。先和 <code>\"stop\"</code> 比较，再决定要不要转换。花括号里先用 <code>float(raw)</code> 得到数值，再按 <code>:.2f</code> 显示两位小数。",
      "hints": [
        "用 <code>largest = None</code>（不要用 <code>0</code>）以兼容全负数输入，求平均前先检查 <code>count == 0</code>。"
      ],
      "explain": [
        "读入 −5 和 −3 后，总和为 −8，个数为 2，最大值为 −3。用第一个数初始化最大值。",
        "先判断 <code>done</code> 再转换，就不会把结束标记当成数字。若首行就是它，则没有平均数可算。"
      ],
      "testLabels": [
        "4, 1, 7",
        "全部为负数",
        "未输入任何数字",
        "带空格和大写的停止词"
      ]
    }
  }
};
