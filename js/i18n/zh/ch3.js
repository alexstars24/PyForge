/* 第 3 章：循环控制（课程 3.1–3.5、3.6 小项目、3.7 章末复习） */

export const ZH_CH3 = {
  "3.1": {
    title: "while 循环与循环状态",
    body: {
      0: "假设你在记圈数。<code>if</code> 可以判断还要不要跑一圈，可跑完以后，谁再判断一次呢？<code>while</code> 循环执行完缩进的几行后，会自动回到条件那里再判断。执行一遍这些行就叫一次迭代。",
      2: "第一次判断 <code>1 &lt;= 2</code>，成立，打印 1 并把 <code>lap</code> 改成 2。回到条件，仍成立，打印 2 并改成 3。现在 <code>3 &lt;= 2</code> 不成立，才继续执行循环后面的语句。",
      4: "跟着下面的程序走一轮。开始时 <code>n</code> 是 20，所以 <code>n &gt;= 1</code> 成立。执行完两行缩进语句，<code>n</code> 变成 10，<code>steps</code> 变成 1。Python 接着用 10 重新判断条件。",
      5: "如果 <code>n</code> 一开始是 <code>0.5</code> 呢？循环可能一次都不执行。反过来，条件一直成立会导致循环无法结束，这时可以点击“停止”。",
      8: "每轮开始时，条件判断用的是上一轮留下的值。下表是刚才那段程序的最后几轮，每行从判断条件前开始。",
      9: {
        headers: ["判断前的 n", "n >= 1", "执行后的 n", "执行后的 steps"],
        rows: [
          ["5.0", "True", "2.5", "3"],
          ["2.5", "True", "1.25", "4"],
          ["1.25", "True", "0.625", "5"],
          ["0.625", "False", "不执行", "5（不变）"]
        ]
      },
      10: "最后一次判断不成立。循环体执行了五次，条件却判断了六次。",
      11: "对于数字，<code>n -= 1</code> 相当于 <code>n = n - 1</code>。同理，<code>n *= 2</code> 把当前值加倍。下一轮判断用的是更新后的值。"
    },
    task: {
      title: "火箭发射倒计时",
      prompt: "为火箭发射倒计时。",
      specs: ["输入一个正整数 <code>n</code>。", "从 <code>n</code> 倒数到 1，每个数字占一行。最后另起一行输出 <code>Liftoff!</code>。"],
      syntaxNote: "当 <code>lap</code> 为 1、2、3 时执行缩进的两行。变成 4 时条件不成立，循环结束。",
      hints: ["倒计时再长，哪一行也只该出现一次？"],
      explain: ["<code>n = 2</code> 时，循环依次打印 2 和 1。再减一得到 0，下次判断不成立。", "最后一句没有缩进。即使循环体一次都没执行，它也会执行一次。"],
      testLabels: [
        "n = 3",
        "n = 1",
        "n = 5"
      ]
    },
    variant: {
      title: "翻倍直到达标",
      prompt: "一个数至少要翻倍多少次，才能达到或超过目标值？",
      specs: ["输入两行，分别是初始值和目标值，都是正数，可以带小数。", "输出最少翻倍次数。初始值已达标时输出 <code>0</code>。"],
      syntaxNote: "当 <code>lap</code> 为 1、2、3 时执行缩进的两行。变成 4 时条件不成立，循环结束。",
      hints: [
        "初始值还没达标时，它本身算一次翻倍吗？"
      ],
      explain: ["从 3 开始，目标为 10，变化是 <code>3 → 6 → 12</code>。两次变化就是翻倍两次。", "初值不算一步。如果它已经达到目标，次数就是零。"],
      testLabels: [
        "1 -> 10 需要翻倍 4 次",
        "初始已达标 -> 0 次",
        "2.5 -> 20 需要翻倍 3 次"
      ]
    }
  },

  "3.2": {
    title: "哨兵循环、break 与 continue",
    body: {
      0: "刚才跑几圈事先就知道了。如果让人陆续输入测量值，不知道会有几次，怎么判断输入结束了？可以约定一个结束标记（sentinel）。先输 <code>3</code> 再输 <code>end</code>。要在转换之前认出这个标记，因为 <code>float(\"end\")</code> 会失败。",
      1: "<code>while True:</code> 的意思是“一直重复，直到我在循环内部明确退出”。有两个关键字用来控制流程：<strong><code>break</code></strong> 会立刻结束整个循环；<strong><code>continue</code></strong> 会跳过<em>当前这一轮</em>剩下的代码，直接进入下一轮。",
      3: "输入 <code>3</code> 后判断不成立，程序把 3 加倍，再次等你输入。输入 <code>end</code> 后判断成立，<code>break</code> 跳到整个循环之后，转换也被跳过，不再调用 <code>input()</code>。",
      5: "要在多轮循环中累加求和或计数，请使用<strong>累加器模式</strong>（accumulator pattern）：在循环<em>外面</em>先建好初始变量（例如 <code>total = 0</code>），再在循环里不断更新它。如果把 <code>total = 0</code> 错写进循环里面，每一轮都会被清零重置。",
      6: "点击下方的<strong>运行</strong>，观察 <code>continue</code> 如何跳过奇数、<code>break</code> 如何在遇到哨兵 <code>6</code> 时停止：",
      8: "遇到 1，<code>continue</code> 跳过加法。遇到 2，程序走到 <code>total += n</code>，总和变为 2。遇到 4，总和变成 6。等 <code>n</code> 本身变成 6 时，<code>break</code> 在加法之前就结束了循环。",
      10: "只跟踪可能改变 <code>total</code> 的语句。跳过这一轮和终止整个循环都可能让总数不变，但接下来执行的位置不同。",
      11: {
        question: "这段代码会输出什么？",
        explanation: "只有 1 和 3 被加进总数。遇到 2，<code>continue</code> 回到循环条件；遇到 4，<code>break</code> 直接跳到循环外的 <code>print</code>。"
      }
    },
    task: {
      title: "带噪声过滤的均值计算",
      prompt: "传感器偶尔会给出负数。有效读数的平均值是多少？",
      specs: ["每行是一个数字或结束标记 <code>done</code>。标记忽略大小写和两端空格。", "零和正数有效。输出平均值，固定显示两位小数。没有有效数据时输出 <code>No data</code>。"],
      syntaxNote: "<code>break</code> 结束整个循环。<code>continue</code> 跳过本轮剩余的语句，开始下一轮。",
      hints: ["输入 <code>-4</code>、<code>0</code>、<code>8</code>、<code>done</code> 时，应该用几个数求平均？"],
      explain: [
        "依次输入 <code>4, -1, 0, done</code> 时，负数不影响总和或个数。零有效，所以总和为 4，个数为 2。",
        "平均数为 <code>2.00</code>。若没有有效值，单独处理空数据就不会除以零。"
      ],
      testLabels: [
        "混合有效读数与负数",
        "小数读数",
        "全是负数 -> No data",
        "直接输入 done -> No data"
      ]
    },
    variant: {
      title: "遇零停止的偶数求和",
      prompt: "求第一个零之前所有偶数的和。",
      specs: [
        "每行输入一个整数，可以是负数。输入以 <code>0</code> 结束。",
        "输出一个整数。如果零之前没有偶数，输出 <code>0</code>。"
      ],
      syntaxNote: "<code>break</code> 结束整个循环。<code>continue</code> 跳过本轮剩余的语句，开始下一轮。",
      hints: [
        "哪个值会结束整组输入？哪些值只是不参与求和？"
      ],
      explain: ["依次输入 <code>2, 3, 4, 0</code>，只累加 2 和 4，得到 6。", "零也是偶数，但在这道题里表示结束，读到它后不能再要求输入。"],
      testLabels: [
        "奇偶混合",
        "遇到 0 前只有奇数",
        "包含负偶数"
      ]
    }
  },

  "3.3": {
    title: "for 循环与 range()",
    body: {
      0: "如果只要玩三轮，可以用 <code>while</code>，但得记得更新计数器。能让 Python 自己数吗？<code>for</code> 循环每次取一个值。这里 <code>range(3)</code> 依次提供 0、1、2。Python 每取一个值，就把它赋给 <code>i</code>，再执行一次缩进的那行。",
      2: "一个数时，<code>range(5)</code> 从零开始。两个数时，<code>range(1, 5)</code> 改为从 1 开始。第三个数是步长，每次加上它得到下一个数。到达或越过终点之前就停。",
      3: {
        headers: ["调用", "生成的数字", "规则"],
        rows: [
          ["range(5)", "0, 1, 2, 3, 4", "从 0 开始，到 5 之前停止（共 5 个数）"],
          ["range(1, 6)", "1, 2, 3, 4, 5", "从 1 开始，到 6 之前停止"],
          ["range(0, 10, 2)", "0, 2, 4, 6, 8", "步长为 +2"],
          ["range(5, 0, -1)", "5, 4, 3, 2, 1", "倒数，到 0 之前停止"]
        ]
      },
      5: "终点很容易看错。下面的循环实际会经过哪些数？",
      6: {question: "这个循环最后打印出来的数字是多少？", explanation: "<code>range(1, 5)</code> 依次给出 1、2、3、4。下一个值是终点 5，不包含在内。"},
      7: "<code>for</code> 后面的名字会自动拿到下一项。遍历字符串时每次拿到一个字符。这里 <code>ch</code> 依次得到 <code>\"S\"</code>、<code>\"U\"</code>、<code>\"N\"</code>，不需要手动更新计数器。",
      9: "只关心重复次数时可以写 <code>for _ in range(3):</code>。下划线也是合法的变量名，用它表示循环体里不需要这个变量的值。"
    },
    task: {
      title: "倍数求和",
      prompt: "求 1 到 <code>n</code> 中所有能被 3 或 5 整除的整数之和。",
      specs: ["输入一个正整数 <code>n</code>，范围包含 <code>n</code> 本身。", "输出总和。同时能被 3 和 5 整除的数只算一次。"],
      syntaxNote: "<code>range(起点, 终点, 步长)</code> 不包含终点。这里依次输出 <code>2</code>、<code>4</code>、<code>6</code>。",
      hints: ["当 <code>n</code> 是 15 时，15 自己贡献了几次？"],
      explain: ["终点写成 <code>n + 1</code>，这样最后访问的数才是 <code>n</code>。", "15 同时满足两个整除条件，但分支里只加一次。分开累加会把 15 加两遍。"],
      testLabels: [
        "n = 10 -> 33",
        "n = 15（15 只计一次）-> 60",
        "n = 2 -> 0",
        "n = 100 -> 2418"
      ]
    },
    variant: {
      title: "字符计数器",
      prompt: "指定字母在这段文字中出现了多少次？",
      specs: ["第一行输入文字，第二行输入一个字母。", "输出出现次数，同一字母的大小写合并计算。"],
      syntaxNote: "遍历字符串时，每轮取一个字符。这里依次输出 <code>a</code>、<code>b</code>、<code>c</code>。",
      hints: [
        "试试在全小写的文字里查找大写字母。"
      ],
      explain: ["把两份输入都转为小写后，<code>A</code> 在 <code>Banana</code> 中匹配三次。", "只在匹配时增加计数，没出现的字母对应零。"],
      testLabels: [
        "Astronomy 中找 'o' -> 2",
        "Mississippi 中找 'S' -> 4",
        "Python 中找 'z' -> 0"
      ]
    }
  },

  "3.4": {
    title: "用 None 安全追踪极值",
    body: {
      0: "求最大值时如果图省事设初值 <code>high = 0</code>，一遇到全负数数据就会出错。假设你测到的冬天气温全在零下（<code>-12.5, -3.0, -8.2</code>）：没有一个数大于 <code>0</code>，程序最后会错误地把 <code>0</code> 当成最高温度。",
      1: "用 <code>None</code> 表示“还没读到数据”。这个特殊值既不是数字 0，也不是文本 <code>\"None\"</code>。比较温度大小前，先用 <code>high is None</code> 判断是否还没有记录。读到第一个数就可以把它存进去。",
      3: "Python 从左到右判断 <code>or</code>。只要左边为真，右边就无法改变结果，因此会被跳过。这样第一次读数时就不会拿数字和 <code>None</code> 比大小。下面的方括号里有三个读数。",
      5: {
        headers: ["读数", "之前的最高值", "原因", "新的最高值"],
        rows: [
          ["-12.5", "None", "第一次读数", "-12.5"],
          ["-3.0", "-12.5", "-3.0 > -12.5", "-3.0"],
          ["-8.2", "-3.0", "-8.2 < -3.0", "-3.0"]
        ]
      }
    },
    task: {
      title: "最高与最低气温",
      prompt: "报告记录中的最低温和最高温。",
      specs: [
        "第一行是记录条数，至少有一条。随后每行一个温度，可以是负数或小数。",
        "输出 <code>Min: &lt;最低温&gt; | Max: &lt;最高温&gt;</code>，两个值都固定显示一位小数。"
      ],
      syntaxNote: "<code>None</code> 表示还没有值。数字 <code>0</code> 本身就是一个值。",
      hints: ["当所有温度都是负数时，零可能是最高温吗？"],
      explain: [
        "首个读数同时成为最小值和最大值。<code>is None</code> 成立后，<code>or</code> 就停止判断，不会把数字与 <code>None</code> 比大小。",
        "依次读到 −8 和 −3，第二次只更新最大值。若初值用零，就会把未出现的温度当成最大值。"
      ],
      testLabels: [
        "全部为零下温度",
        "全部为零上温度",
        "仅有一条测量值"
      ]
    },
    variant: {
      title: "首个负数的位置",
      prompt: "第一个负数出现在什么位置？",
      specs: [
        "第一行输入数量 <code>n</code>，随后每行一个整数，共 <code>n</code> 个。第一个数的位置是 1。",
        "输出第一个负数的位置。如果没有负数，输出 <code>None</code>。"
      ],
      syntaxNote: "<code>None</code> 表示还没有值。数字 <code>0</code> 本身就是一个值。",
      hints: [
        "两个负数连续出现时，应该保留哪个位置？"
      ],
      explain: [
        "在 <code>4, -2, -7</code> 中，首个负数位于第 2 个位置。后面的负数不能覆盖已经记录的位置。",
        "循环仍读完余下各行。若没有负数，初值 <code>None</code> 会保留到最后。"
      ],
      testLabels: [
        "首个负数在第 3 位",
        "全部非负 -> None",
        "首个负数就在第 1 位"
      ]
    }
  },

  "3.5": {
    title: "嵌套循环与图案打印",
    body: {
      0: "表格中每个格子都有行号和列号。从左到右走完第一行时，哪个编号应该保持不变？",
      1: "在<strong>嵌套循环</strong>（nested loop）里，外层循环每走<em>一步</em>，内层循环都要从头到尾完整跑完一遍。点击<strong>运行</strong>，观察 <code>row</code> 停在 <code>1</code> 时 <code>col</code> 如何依次跑完 <code>1, 2, 3</code>：",
      3: "这里 <code>line</code> 是文本，<code>+=</code> 每次都在末尾接上一段。行号为 1 时，前两段分别是 <code>\"(1,1) \"</code> 和 <code>\"(1,2) \"</code>。右括号后的空格用来隔开相邻的坐标。",
      5: "<code>line = \"\"</code> 开始新的一行。<code>print(line)</code> 和内层的 <code>for</code> 对齐，所以这一行的所有列都处理完后才打印。要重复文本，<code>\"#\" * 4</code> 会得到 <code>\"####\"</code>。",
      6: {
        headers: ["行号", "依次取到的列号", "打印次数"],
        rows: [["1", "1, 2, 3", "1"], ["2", "1, 2, 3", "1"], ["3", "1, 2, 3", "1"]]
      },
      7: "把 <code>print(line)</code> 多缩进一级，它就要执行九次。每填好一个格子就打印一次，所以同一行的构建过程会分三次显示。"
    },
    task: {
      title: "乘法网格表",
      prompt: "输出一张 <code>n</code> 行 <code>n</code> 列的乘法表。",
      specs: ["输入一个正整数 <code>n</code>。行号和列号都从 1 开始，每个格子里的数是行号与列号的乘积。", "每行数字用一个空格隔开，行首和行末不留空格。"],
      syntaxNote: "每行的内层循环执行三次。最后的 <code>print</code> 每行只执行一次。",
      hints: ["只有一个格子的表格里，应该在哪里出现空格？"],
      explain: [
        "行号固定为 2 时，列号 1、2、3 分别产生 <code>2</code>、<code>4</code>、<code>6</code>。外层循环每换一行都要清空文本。",
        "从第二列起才在数字前补空格，两端就没有多余空格。"
      ],
      testLabels: [
        "n = 1",
        "n = 3",
        "n = 4"
      ]
    },
    variant: {
      title: "右对齐阶梯",
      prompt: "画一个右边缘对齐的阶梯。",
      specs: [
        "输入一个正整数作为高度。第一行有一个 <code>#</code>，往下每行多一个，最后一行全部是 <code>#</code>。",
        "每行宽度等于阶梯高度，空位用空格填充。"
      ],
      syntaxNote: "<code>*</code> 重复文字，<code>+</code> 将两段拼成 <code>...XX</code>。",
      hints: ["每行中哪个量始终不变？"],
      explain: ["高度为 4 时，第 2 行先放两个空格，再放两个井号。", "下一行少一个空格、多一个井号，宽度保持不变，右端就对齐了。"],
      testLabels: [
        "height = 1",
        "height = 3",
        "height = 4"
      ]
    }
  },

  "3.6": {
    title: "智能猜数字游戏",
    body: {
      0: "石头剪刀布每轮都可以重新出招。可猜数字时，如果你每猜一次，答案就变一次，之前的“太大了”还有用吗？要分清重新抽取和再次读取。<code>random.randint(1, 6)</code> 随机抽取 1 到 6 之间的整数，包括 1 和 6。",
      2: "这里的示例只掷一次骰子，两个输出都来自同一次投掷。进入练习后，运行你自己写的程序，再按提示逐次输入猜测。“检查”为每个用例指定目标数，“运行”则可以每次重新选择。"
    },
    task: {
      title: "智能猜数字游戏",
      prompt: "玩家猜一个 1 到 100 之间的秘密整数。每猜一次都给出反馈，猜中后给出评级。",
      specs: [
        "每局用 <code>random.randint(1, 100)</code> 抽取一个秘密数。每行输入一次整数猜测。样例的秘密数是 63，运行时会重新抽取。",
        "猜小了输出 <code>Too low</code>，猜大了输出 <code>Too high</code>。猜中时输出 <code>Correct in &lt;次数&gt; tries!</code>，次数包含猜中的这次。",
        "最后一行按次数评级：1–5 次为 <code>Rating: Sharp</code>，6–8 次为 <code>Rating: Solid</code>，9 次及以上为 <code>Rating: Keep practicing</code>。"
      ],
      syntaxNote: "两端的数都有可能抽到。再次读取 <code>roll</code> 时，得到的仍是之前存下的数。",
      hints: ["每次猜测之间，什么应该保持不变，什么应该改变？", "比较第 5 次和第 6 次猜中的评级。"],
      explain: ["只在开局选一次目标数。目标为 63 时，依次猜 50、70、63，分别得到偏低、偏高、正确。", "比较前就增加次数，因此最后一次猜中也计入。只有猜中的分支会打印评级并结束游戏。"],
      testLabels: [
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
    title: "第 3 章复习",
    body: {},
    task: {
      title: "考拉兹步数（Collatz）",
      prompt: "从一个正整数开始，按规则变换多少次会第一次得到 1？",
      specs: ["输入一个正整数。每次变换，偶数减半，奇数变为原来的三倍加一。", "输出变换次数。初始值为 <code>1</code> 时次数为零。"],
      syntaxNote: "<code>n //= 2</code> 把整除的结果重新存入 <code>n</code>。",
      hints: ["在 <code>4 → 2 → 1</code> 中，要数的是数字还是箭头？"],
      explain: ["从 6 开始得到 <code>6 → 3 → 10 → 5 → 16 → 8 → 4 → 2 → 1</code>。", "九个值之间只有八次变化。初值就是 1 时不用变化，步数为零。"],
      testLabels: [
        "n = 6",
        "n = 1",
        "n = 7",
        "n = 27"
      ]
    },
    variant: {
      title: "读数直到 done",
      prompt: "统计一组数的个数、平均值和最大值。",
      specs: [
        "每行是一个数或结束标记 <code>done</code>。标记忽略大小写和两端空白。",
        "输出三行：<code>Count: &lt;个数&gt;</code>、<code>Average: &lt;平均值&gt;</code> 和 <code>Max: &lt;最大值&gt;</code>。后两项固定显示两位小数。",
        "没有数字时只输出 <code>No numbers</code>。"
      ],
      syntaxNote: "<code>raw</code> 是文本。先和 <code>\"stop\"</code> 比较，再决定要不要转换。花括号里先用 <code>float(raw)</code> 得到数值，再按 <code>:.2f</code> 显示两位小数。",
      hints: ["试一组全是负数的输入。"],
      explain: [
        "读入 −5 和 −3 后，总和为 −8，个数为 2，最大值为 −3。用第一个数初始化最大值。",
        "先判断 <code>done</code> 再转换，就不会把结束标记当成数字。若首行就是它，则没有平均数可算。"
      ],
      testLabels: [
        "4, 1, 7",
        "全部为负数",
        "未输入任何数字",
        "带空格和大写的停止词"
      ]
    }
  }
};
