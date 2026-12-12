/* 第 3 章：循环控制（课程 3.1–3.5、3.6 小项目、3.7 章末复习） */

export const ZH_CH3 = {
  "3.1": {
    title: "while 循环与循环状态",
    body: {
      0: "假如你想打印从 <code>n</code> 到 <code>1</code> 的倒计时。手写 100 行 <code>print()</code> 既不现实，而且当 <code>n</code> 来自 <code>input()</code> 时，你事先根本不知道要打印多少行。",
      1: "<strong><code>while</code> 循环</strong>会在条件保持 <code>True</code> 期间反复执行缩进的代码块。每跑完一轮，Python 会跳回 <code>while</code> 那一行重新检查条件。",
      3: "跟着下面的程序走一轮。开始时 <code>n</code> 是 20，所以 <code>n &gt;= 1</code> 成立。执行完两行缩进语句，<code>n</code> 变成 10，<code>steps</code> 变成 1。Python 接着用 10 重新判断条件。",
      4: "如果 <code>n</code> 一开始是 <code>0.5</code> 呢？循环可能一次都不执行。反过来，条件一直成立会导致循环无法结束，这时可以点击“停止”。"
    },
    task: {
      title: "火箭发射倒计时",
      prompt: "为火箭发射倒计时。",
      specs: ["输入一个正整数 <code>n</code>。", "从 <code>n</code> 倒数到 1，每个数字占一行。最后另起一行输出 <code>Liftoff!</code>。"],
      syntaxNote: "当 <code>lap</code> 为 1、2、3 时执行缩进的两行。变成 4 时条件不成立，循环结束。",
      hints: ["倒计时再长，哪一行也只该出现一次？"],
      explain: [
        "每次执行 <code>n -= 1</code> 都会把 <code>n</code> 推向 <code>0</code>，保证循环一定会停止。"
      ],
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
      explain: [
        "当初始的 <code>value == target</code> 时，循环体执行 0 次，直接打印 <code>0</code>。"
      ],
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
      0: "不知道要读多少行时，可以约定一个特殊值表示结束，这就是结束标记。在下面的例子中先输入 <code>3</code>，再输入 <code>end</code>。<code>end</code> 不是数字，<code>float(\"end\")</code> 会报错。",
      1: "<code>while True:</code> 的意思是“一直重复，直到我在循环内部明确退出”。有两个关键字用来控制流程：<strong><code>break</code></strong> 会立刻结束整个循环；<strong><code>continue</code></strong> 会跳过<em>当前这一轮</em>剩下的代码，直接进入下一轮。",
      4: "要在多轮循环中累加求和或计数，请使用<strong>累加器模式</strong>（accumulator pattern）：在循环<em>外面</em>先建好初始变量（例如 <code>total = 0</code>），再在循环里不断更新它。如果把 <code>total = 0</code> 错写进循环里面，每一轮都会被清零重置。",
      5: "点击下方的<strong>运行</strong>，观察 <code>continue</code> 如何跳过奇数、<code>break</code> 如何在遇到哨兵 <code>6</code> 时停止："
    },
    task: {
      title: "带噪声过滤的均值计算",
      prompt: "传感器偶尔会给出负数。有效读数的平均值是多少？",
      specs: ["每行是一个数字或结束标记 <code>done</code>。标记忽略大小写和两端空格。", "零和正数有效。输出平均值，固定显示两位小数。没有有效数据时输出 <code>No data</code>。"],
      syntaxNote: "<code>break</code> 结束整个循环。<code>continue</code> 跳过本轮剩余的语句，开始下一轮。",
      hints: ["输入 <code>-4</code>、<code>0</code>、<code>8</code>、<code>done</code> 时，应该用几个数求平均？"],
      explain: [
        "在 <code>float(raw)</code> 之前先拦截 <code>\"done\"</code>，可以避免触发 <code>ValueError</code>。"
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
      explain: [
        "最先检查 <code>n == 0</code> 能保证遇到哨兵值时立刻干净退出。"
      ],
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
      0: "<code>for</code> 循环每轮从一组值中取一项。执行 <code>for i in range(3):</code> 时，Python 先让 <code>i</code> 等于 0，执行缩进的语句，再让它依次等于 1 和 2，重复执行。",
      1: "<code>range(start, stop, step)</code> 从 <code>start</code> 开始，每次加上 <code>step</code>，不包含终点 <code>stop</code>。步长为负时倒着数。只写一个参数时，它是终点，起点默认为 0，步长默认为 1。",
      2: {
        headers: ["调用", "生成的数字", "规则"],
        rows: [
          ["range(5)", "0, 1, 2, 3, 4", "从 0 开始，到 5 之前停止（共 5 个数）"],
          ["range(1, 6)", "1, 2, 3, 4, 5", "从 1 开始，到 6 之前停止"],
          ["range(0, 10, 2)", "0, 2, 4, 6, 8", "步长为 +2"],
          ["range(5, 0, -1)", "5, 4, 3, 2, 1", "倒数，到 0 之前停止"]
        ]
      },
      4: "终点很容易看错。下面的循环实际会经过哪些数？",
      5: {
        question: "这个循环最后打印出来的数字是多少？",
        explanation: "<code>range(1, 5)</code> 依次给出 1、2、3、4。下一个值是终点 5，不包含在内。"
      },
      6: "<code>for</code> 循环也可以直接遍历字符串，每轮交给你一个字符。如果只是想把某件事重复 <code>n</code> 次而用不到循环变量，Python 习惯把这个占位变量命名为下划线 <code>_</code>（如 <code>for _ in range(3):</code>）："
    },
    task: {
      title: "倍数求和",
      prompt: "求 1 到 <code>n</code> 中所有能被 3 或 5 整除的整数之和。",
      specs: ["输入一个正整数 <code>n</code>，范围包含 <code>n</code> 本身。", "输出总和。同时能被 3 和 5 整除的数只算一次。"],
      syntaxNote: "<code>range(起点, 终点, 步长)</code> 不包含终点。这里依次输出 <code>2</code>、<code>4</code>、<code>6</code>。",
      hints: ["当 <code>n</code> 是 15 时，15 自己贡献了几次？"],
      explain: [
        "<code>range(1, n + 1)</code> 包含 <code>n</code>，用 <code>or</code> 连接能保证像 15 这样的公倍数只累加一次。"
      ],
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
      explain: [
        "遍历字符串时，循环每走一轮会依次取出一个字符。"
      ],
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
      1: "为了准确表示“目前还没有记录到任何值”，而不必瞎编一个假数字，Python 提供了特殊值 <strong><code>None</code></strong>。整个 Python 里只有一个 <code>None</code> 对象，检查它时务必使用 <code>is None</code> 或 <code>is not None</code>。",
      3: "Python 从左到右判断 <code>or</code>。只要左边为真，右边就无法改变结果，因此会被跳过。这样第一次读数时就不会拿数字和 <code>None</code> 比大小。下面的方括号里有三个读数。"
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
        "变量名 <code>_</code> 表示“重复 <code>n</code> 次，但循环内不需要用到计数编号”。",
        "两条独立的 <code>if</code> 确保第一轮循环就能同时给最小值和最大值赋上初值。"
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
        "加上 <code>first_pos is None</code> 判断后，程序既能继续读完剩余输入，又能稳稳保留第一个负数的位置。"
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
      4: "<code>line = \"\"</code> 开始新的一行。<code>print(line)</code> 与内层 <code>for</code> 对齐，所以会等这一行的列都处理完再执行。试试把它向右多缩进一级。文字也可以重复：<code>\"#\" * 4</code> 得到 <code>\"####\"</code>。"
    },
    task: {
      title: "乘法网格表",
      prompt: "输出一张 <code>n</code> 行 <code>n</code> 列的乘法表。",
      specs: ["输入一个正整数 <code>n</code>。行号和列号都从 1 开始，每个格子里的数是行号与列号的乘积。", "每行数字用一个空格隔开，行首和行末不留空格。"],
      syntaxNote: "每行的内层循环执行三次。最后的 <code>print</code> 每行只执行一次。",
      hints: ["只有一个格子的表格里，应该在哪里出现空格？"],
      explain: [
        "外层循环负责逐行推进，内层循环走遍该行的每一列；仅在 <code>c &gt; 1</code> 时补空格可以自然避免行尾多出空格。"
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
      explain: [
        "第 <code>r</code> 行在 <code>r</code> 个方块前放 <code>height - r</code> 个空格，使所有行右边缘对齐。"
      ],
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
      0: "<code>random.randint(1, 6)</code> 的结果包含两端，就像掷六面骰子。每调用一次就重新抽取一次。打印两次同一个已保存的点数，和掷两次骰子有什么区别？",
      2: "点击“运行”开始游戏，在输出区按提示逐次输入猜测。“检查”为每个测试指定了秘密数，才能核对每次反馈。自己运行时，即使猜的数和样例一样，反馈也可能不同。"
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
      explain: [
        "采用二分策略时，1 到 100 里的任何数字最多只需 7 次就能稳稳猜中（2^7 = 128）。"
      ],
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
      explain: [
        "从 6 出发依次经过 3、10、5、16、8、4、2、1，共执行了 8 次变换。"
      ],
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
      syntaxNote: "只有条件成立时才会把文字转为数值。",
      hints: ["试一组全是负数的输入。"],
      explain: [
        "做除法前先检查 <code>count == 0</code>，可以防止触发 <code>ZeroDivisionError</code>。"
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
