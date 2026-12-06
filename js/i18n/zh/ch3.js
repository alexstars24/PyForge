/* 第 3 章：循环控制（课程 3.1–3.5、3.6 小项目、3.7 章末复习） */

export const ZH_CH3 = {
  "3.1": {
    title: "while 循环与循环状态",
    pin: "<code>while cond:</code> · 循环前初始化状态 → 循环内更新状态",
    body: {
      0: "假如你想打印从 <code>n</code> 到 <code>1</code> 的倒计时。手写 100 行 <code>print()</code> 既不现实，而且当 <code>n</code> 来自 <code>input()</code> 时，你事先根本不知道要打印多少行。",
      1: "<strong><code>while</code> 循环</strong>会在条件保持 <code>True</code> 期间反复执行缩进的代码块。每跑完一轮，Python 会跳回 <code>while</code> 那一行重新检查条件。",
      3: "一个能正常结束的 <code>while</code> 循环必须包含三部分：（1）循环前设好的<strong>初始状态</strong>，（2）语句头里的<strong>终止条件</strong>，以及（3）循环体内部朝终止方向推进的<strong>状态更新</strong>。",
      4: "如果忘了写更新，条件就会永远为 <code>True</code>，形成<strong>死循环</strong>（遇到时请点工具栏的<strong>停止</strong>按钮）。如果第一轮开始前条件就已经是 <code>False</code>，循环体一次也不会执行："
    },
    task: {
      title: "火箭发射倒计时",
      prompt: "读入一个正整数 <code>n</code>，用 <code>while</code> 循环倒数到 <code>1</code>，最后打印 <code>Liftoff!</code>。",
      specs: [
        "读入一个正整数 <code>n</code>。",
        "当 <code>n &gt; 0</code> 时，打印 <code>n</code> 并将 <code>n</code> 减 <code>1</code>。",
        "循环结束后，打印 <code>Liftoff!</code>。"
      ],
      hints: [
        "在 <code>while n &gt; 0:</code> 内部先打印 <code>n</code>，再执行 <code>n -= 1</code>。",
        "把 <code>print(\"Liftoff!\")</code> 取消缩进放在循环外面，这样它只会在循环结束后执行一次。"
      ],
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
      prompt: "统计 <code>value</code> 需要翻倍多少次才能达到或超过 <code>target</code>。",
      specs: [
        "读入两个正浮点数：<code>value</code> 和 <code>target</code>。",
        "当 <code>value &lt; target</code> 时，将 <code>value</code> 乘以 <code>2</code>，并将 <code>count</code> 加 1。",
        "打印 <code>count</code>。"
      ],
      hints: [
        "先初始化 <code>count = 0</code>，再用 <code>while value &lt; target:</code> 循环。"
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
    pin: "<code>while True:</code> · <code>break</code>（退出循环） · <code>continue</code>（跳到下一轮）",
    body: {
      0: "很多时候，循环该不该停<em>要等读入下一个输入之后才知道</em>——例如不断读取数字，直到用户输入一个结束标记（称为<strong>哨兵值</strong> / sentinel value，比如 <code>\"done\"</code> 或 <code>0</code>）。",
      1: "<code>while True:</code> 的意思是“一直重复，直到我在循环内部明确退出”。有两个关键字用来控制流程：<strong><code>break</code></strong> 会立刻结束整个循环；<strong><code>continue</code></strong> 会跳过<em>当前这一轮</em>剩下的代码，直接进入下一轮。",
      3: "要在多轮循环中累加求和或计数，请使用<strong>累加器模式</strong>（accumulator pattern）：在循环<em>外面</em>先建好初始变量（例如 <code>total = 0</code>），再在循环里不断更新它。如果把 <code>total = 0</code> 错写进循环里面，每一轮都会被清零重置。",
      4: "点击下方的<strong>运行</strong>，观察 <code>continue</code> 如何跳过奇数、<code>break</code> 如何在遇到哨兵 <code>6</code> 时停止："
    },
    task: {
      title: "带噪声过滤的均值计算",
      prompt: "持续读取传感器读数直到输入 <code>\"done\"</code>，忽略所有负数读数，最后打印平均值。",
      specs: [
        "循环读取 <code>raw = input().strip().lower()</code>。",
        "如果 <code>raw == \"done\"</code>，用 <code>break</code> 退出循环。",
        "将其转为 <code>float</code>；如果 <code>&lt; 0</code>，用 <code>continue</code> 跳过本轮。",
        "循环结束后，如果有效计数为 0 则打印 <code>No data</code>，否则打印保留 2 位小数的平均值。"
      ],
      hints: [
        "务必在调用 <code>float(raw)</code> 之前先检查 <code>if raw == \"done\": break</code>。",
        "循环结束后先用 <code>if count == 0:</code> 防护，避免除以 0。"
      ],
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
      prompt: "持续读入整数直到遇到 <code>0</code>，跳过奇数，打印所有读到的偶数之和。",
      specs: [
        "用 <code>while True:</code> 循环读取 <code>n = int(input())</code>。",
        "遇到 <code>n == 0</code> 退出，<code>n % 2 != 0</code> 跳过，其余累加到 <code>total</code>。"
      ],
      hints: [
        "先判断 <code>if n == 0: break</code>，再判断 <code>if n % 2 != 0: continue</code>。"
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
    pin: "<code>for x in sequence:</code> · <code>range(start, stop, step)</code>",
    body: {
      0: "写 <code>while</code> 循环时，你得自己建计数器、写判断、还得记得递增。如果手里已经有一个明确的序列——一段数字范围、字符串里的字符或列表里的元素——<strong><code>for</code> 循环</strong>会自动按顺序每次取出一个元素，帮你跑完整个序列。",
      1: "遍历数字时，把 <code>for</code> 和 <code>range(...)</code> 配对使用。注意 <code>range(5)</code> 从 <code>0</code> 开始，在 <code>5</code> <em>之前</em>停下，正好给出 5 个数（<code>0, 1, 2, 3, 4</code>）——这和 Python 从 0 开始编号的习惯一致：",
      2: {
        headers: ["调用", "生成的数字", "规则"],
        rows: [
          ["range(5)", "0, 1, 2, 3, 4", "从 0 开始，到 5 之前停止（共 5 个数）"],
          ["range(1, 6)", "1, 2, 3, 4, 5", "从 1 开始，到 6 之前停止"],
          ["range(0, 10, 2)", "0, 2, 4, 6, 8", "步长为 +2"],
          ["range(5, 0, -1)", "5, 4, 3, 2, 1", "倒数，到 0 之前停止"]
        ]
      },
      4: "因为 <code>range()</code> 会在终点前一个数停下来，很容易出现差一错误（off-by-one）。测测你的直觉：",
      5: {
        question: "这个循环最后打印出来的数字是多少？",
        explanation: "<code>range(start, stop)</code> 包含 <code>start</code>（1），在 <code>stop</code> 前一个数（4）停止。如果想把 <code>n</code> 也包含进去，必须写成 <code>range(1, n + 1)</code>。"
      },
      6: "<code>for</code> 循环也可以直接遍历字符串，每轮交给你一个字符。如果只是想把某件事重复 <code>n</code> 次而用不到循环变量，Python 习惯把这个占位变量命名为下划线 <code>_</code>（如 <code>for _ in range(3):</code>）："
    },
    task: {
      title: "倍数求和",
      prompt: "计算 <code>1</code> 到 <code>n</code>（含 <code>n</code>）之间所有能被 <code>3</code> 或 <code>5</code> 整除的整数之和。",
      specs: [
        "读入一个正整数 <code>n</code>。",
        "遍历 <code>range(1, n + 1)</code>。",
        "每个能被 <code>3</code> 或 <code>5</code> 整除的数只加一次到 <code>total</code>，最后打印 <code>total</code>。"
      ],
      hints: [
        "用 <code>range(1, n + 1)</code> 才能包含 <code>n</code> 本身。",
        "写成一个条件 <code>if i % 3 == 0 or i % 5 == 0:</code>，就不会把 15 的倍数重复加两次。"
      ],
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
      prompt: "统计某个目标字母在一段字符串中出现的次数（忽略大小写）。",
      specs: [
        "读入 <code>text</code> 和 <code>target</code>，全部转为小写，用 <code>for ch in text:</code> 遍历并打印出现次数。"
      ],
      hints: [
        "在进入 <code>for ch in text:</code> 循环前，先把两个字符串都转成小写。"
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
    pin: "<code>best = None</code> · <code>if best is None or x &gt; best:</code>",
    body: {
      0: "求最大值时如果图省事设初值 <code>high = 0</code>，一遇到全负数数据就会出错。假设你测到的冬天气温全在零下（<code>-12.5, -3.0, -8.2</code>）：没有一个数大于 <code>0</code>，程序最后会错误地把 <code>0</code> 当成最高温度。",
      1: "为了准确表示“目前还没有记录到任何值”，而不必瞎编一个假数字，Python 提供了特殊值 <strong><code>None</code></strong>。整个 Python 里只有一个 <code>None</code> 对象，检查它时务必使用 <code>is None</code> 或 <code>is not None</code>。",
      3: "处理第一条读数时，<code>high is None</code> 为 <code>True</code>，<code>or</code> 的短路特性会直接接受这第一个值，根本不会去比较 <code>temp &gt; None</code>。之后的每一条读数再正常与 <code>high</code> 比较："
    },
    task: {
      title: "最高与最低气温",
      prompt: "读入 <code>n</code> 个气温值，报告其中的最低值和最高值。",
      specs: [
        "先读入整数 <code>n</code>（至少为 1），再读入 <code>n</code> 个浮点数。",
        "将 <code>low = None</code> 和 <code>high = None</code> 作为初值，确保全负数数据也能正常工作。",
        "打印 <code>Min: &lt;low&gt; | Max: &lt;high&gt;</code>，两个数值各保留 1 位小数。"
      ],
      hints: [
        "用两条独立的 <code>if</code>（不要用 <code>elif</code>），这样第一条读数就能同时初始化 <code>low</code> 和 <code>high</code>。",
        "<pre>if low is None or temp &lt; low:\n    low = temp\nif high is None or temp &gt; high:\n    high = temp</pre>"
      ],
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
      prompt: "扫描 <code>n</code> 个整数，打印第一个负数出现的位置（从 1 开始编号）；如果没有负数则打印 <code>None</code>。",
      specs: [
        "读入 <code>n</code>，再依次读入 <code>n</code> 个整数。",
        "追踪 <code>first_pos = None</code>，仅在 <code>val &lt; 0 and first_pos is None</code> 时记录当前位置 <code>pos</code>。"
      ],
      hints: [
        "用 <code>for pos in range(1, n + 1):</code> 遍历，并用 <code>first_pos is None</code> 守住赋值条件，防止后面的负数覆盖结果。"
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
    pin: "外层循环 = 行 · 每进入一行，内层循环都从头跑到尾",
    body: {
      0: "每当问题有两个维度——表格的行和列、网格上的坐标，或者两两比较所有元素——单层循环一次只能沿一个方向前进。",
      1: "在<strong>嵌套循环</strong>（nested loop）里，外层循环每走<em>一步</em>，内层循环都要从头到尾完整跑完一遍。点击<strong>运行</strong>，观察 <code>row</code> 停在 <code>1</code> 时 <code>col</code> 如何依次跑完 <code>1, 2, 3</code>：",
      4: "留意两个细节：每次进入新的一行时都要在最前面把 <code>line = \"\"</code> 清空，防止前后几行叠在一起；而 <code>print(line)</code> 缩进在外层循环里（紧跟在内层循环结束后）。此外，还可以用 <code>*</code> 重复字符（例如 <code>\"#\" * 4</code> 得到 <code>\"####\"</code>）。"
    },
    task: {
      title: "乘法网格表",
      prompt: "用嵌套 <code>for</code> 循环打印一个 <code>n × n</code> 乘法表，每行数值以单个空格隔开。",
      specs: [
        "读入一个正整数 <code>n</code>。",
        "外层循环让行号 <code>r</code> 从 <code>1</code> 到 <code>n</code>，内层循环让列号 <code>c</code> 从 <code>1</code> 到 <code>n</code>。",
        "每行用单个空格拼接各个乘积（行末不能有多余空格），然后打印整行。"
      ],
      hints: [
        "在外层每一行开始时重置 <code>line = \"\"</code>。",
        "在内层遍历 <code>c</code> 时，只在 <code>c &gt; 1</code> 时往 <code>str(r * c)</code> 前面加一个空格。"
      ],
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
      prompt: "按给定高度打印一个用 <code>#</code> 组成的右对齐阶梯。",
      specs: [
        "读入一个正整数 <code>height</code>。",
        "对于第 <code>r</code> 行（从 <code>1</code> 到 <code>height</code>），打印 <code>height - r</code> 个空格，紧接着打印 <code>r</code> 个井号（<code>#</code>）。"
      ],
      hints: [
        "用 <code>for r in range(1, height + 1):</code> 遍历行号。",
        "直接打印 <code>\" \" * (height - r) + \"#\" * r</code>。"
      ],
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
    pin: "<code>random.randint(1, 100)</code>（包含两端 1 和 100）",
    body: {
      0: "把 <code>random.randint(1, 100)</code>（与 <code>range(1, 100)</code> 不同，<code>randint</code> 同时包含 1 和 100 两个端点）、<code>while True:</code> 循环和计数器组合起来，编写一个<strong>智能猜数字游戏</strong>。",
      1: "点击<strong>运行</strong>时，清空 <code>input():</code> 输入框就可以在<strong>输出</strong>面板里实时和随机生成的秘密数字逐轮对局（也可以预先填入一组猜测，例如 <code>50 | 75 | 63</code>）。点击<strong>检查</strong>时，PyForge 会自动测试你的提示语、计数和评级。"
    },
    task: {
      title: "智能猜数字游戏",
      prompt: "在 1 到 100 之间随机选定一个秘密整数，不断给出高低提示直到玩家猜中，并对成绩评级。",
      specs: [
        "导入 <code>random</code> 并生成 <code>secret = random.randint(1, 100)</code>。",
        "初始化 <code>tries = 0</code>，循环用 <code>int(input())</code> 读取玩家猜测，每次猜测都把 <code>tries</code> 加 1。",
        "如果 <code>guess &lt; secret</code>，打印 <code>Too low</code>；如果 <code>guess &gt; secret</code>，打印 <code>Too high</code>。",
        "当 <code>guess == secret</code> 时，先打印一行 <code>Correct in &lt;tries&gt; tries!</code>。",
        "下一行根据次数打印评级：<code>Rating: Sharp</code>（<code>tries &lt;= 5</code>）、<code>Rating: Solid</code>（<code>tries &lt;= 8</code>）或 <code>Rating: Keep practicing</code>（<code>&gt; 8</code>），然后 <code>break</code> 结束循环。"
      ],
      hints: [
        "在循环之前设好 <code>secret = random.randint(1, 100)</code> 和 <code>tries = 0</code>。",
        "在 <code>while True:</code> 内读入 <code>guess = int(input())</code>，随即执行 <code>tries += 1</code>。",
        "使用 <code>if guess &lt; secret:</code> / <code>elif guess &gt; secret:</code> / <code>else:</code>（打印猜中提示和评级后执行 <code>break</code>）。"
      ],
      explain: [
        "采用二分策略时，1 到 100 里的任何数字最多只需 7 次就能稳稳猜中（2^7 = 128）。"
      ],
      testLabels: [
        "秘密数字 63，3 次猜中 -> Sharp",
        "秘密数字 10，第 1 次就猜中 -> Sharp",
        "6 次猜中 -> Solid",
        "9 次猜中 -> Keep practicing"
      ]
    }
  },

  "3.7": {
    title: "第 3 章复习",
    body: {},
    task: {
      title: "考拉兹步数（Collatz）",
      prompt: "从一个正整数出发，反复执行同一条变换规则直到数值变成 1，统计总共执行的步数。",
      specs: [
        "用 <code>input()</code> 读入一个正整数 <code>n</code>。",
        "规则：如果 <code>n</code> 是偶数，替换为 <code>n // 2</code>；如果 <code>n</code> 是奇数，替换为 <code>3 * n + 1</code>。",
        "打印 <code>n</code> 变成 1 之前总共执行了多少次规则。对于 <code>n = 1</code>，答案是 <code>0</code>。"
      ],
      hints: [
        "事先不知道需要走多少步，所以 <code>while</code> 循环比 <code>for</code> 更合适。",
        "在 <code>n != 1</code> 时循环：每轮执行一次变换规则，并把计数器加 1。"
      ],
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
      prompt: "持续读取数字直到用户输入 <code>done</code>，然后输出统计报告。",
      specs: [
        "不断用 <code>input()</code> 读取每一行，直到忽略首尾空格和大小写后等于 <code>done</code>（因此 <code> Done </code> 也会停止）。",
        "其余每一行都是数字，用 <code>float()</code> 转换。",
        "循环结束后打印三行：<code>Count: &lt;n&gt;</code>、<code>Average: &lt;value&gt;</code> 和 <code>Max: &lt;value&gt;</code>，平均值与最大值均保留 2 位小数。",
        "如果一个数字都没输入，只打印 <code>No numbers</code>。"
      ],
      hints: [
        "用 <code>while True:</code> 循环，当清理后的文本等于 <code>done</code> 时 <code>break</code>。",
        "同步维护 <code>total</code> 和 <code>count</code>。将 <code>largest</code> 初始化为 <code>None</code>，这样第一个数一定会替换它；如果初始化成 0，在所有数都是负数时会出错。"
      ],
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
