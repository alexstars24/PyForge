/* 第 1 章：入门起步（课程 1.1–1.5、1.6 小项目、1.7 章末复习） */

export const ZH_CH1 = {
  "1.1": {
    "title": "什么是 Python 与你的第一个程序",
    "body": {
      "0": "Python 程序是一组从上到下依次执行的指令。要把结果显示在屏幕上，就调用 Python 内置的 <code>print</code> 函数。点击示例下方的<strong>运行</strong>——每段示例独立运行，不影响右侧编辑器里的代码。",
      "1": "<strong>函数</strong>（function）是有名字的操作。在函数名后加上圆括号 <code>()</code> 表示让 Python 执行它（称为<strong>调用函数</strong>），括号里填的就是交给它处理的内容。",
      "2": {
        "title": "用 print() 输出内容",
        "items": [
          [
            "print(...)",
            "内置函数；名字后的圆括号 () 表示让 Python 执行它。"
          ],
          [
            "\"...\" 或 '...'",
            "成对的引号标出原样显示的文字（字符串）。"
          ],
          [
            ",",
            "在同一行输出多个值，中间自动留一个空格。"
          ],
          [
            "#",
            "引号外的 # 开始一段注释，Python 会跳过该行后面的内容。"
          ]
        ]
      },
      "4": "输出是 <code>Hello, Python!</code>。引号告诉 Python 消息从哪里开始、在哪里结束，显示的只有中间的文字。默认情况下，每次 <code>print</code> 输出完都会换行。",
      "6": "包在引号里的文字叫<strong>字符串</strong>（string）。单引号（<code>'...'</code>）和双引号（<code>\"...\"</code>）都可以，但必须成对匹配。少了结尾引号会触发 <code>SyntaxError</code>（语法错误），程序还没开始执行就会被拦下。",
      "7": "是否加引号决定了 Python 是做计算还是原样显示文字。不加引号时，<code>print(2 + 3)</code> 先算出 <code>5</code> 再显示 <code>5</code>。预测一下加上引号会输出什么：",
      "8": {
        "question": "print(\"2 + 3\") 会显示什么？",
        "options": [
          "5",
          "2 + 3",
          "2 + 3 = 5",
          "报错（Error）"
        ],
        "explanation": "因为 <code>\"2 + 3\"</code> 被引号包起来了，Python 会把它当作普通文本原样输出，而不会做算术计算。去掉引号写成 <code>print(2 + 3)</code>，才会算出 <code>5</code>。"
      },
      "10": "用逗号可以给 <code>print</code> 一次传多个值，Python 会把它们显示在同一行，中间自动留一个空格。在引号外面，<code>#</code> 开始一段<strong>注释</strong>，Python 会忽略这一行后面的内容（而在引号里面，<code>#</code> 只是普通字符）。",
      "12": "第 1 行里，<code>#1</code> 在引号内会正常显示，而 <code># A label</code> 在引号外会被忽略。第 2 行里，加引号的 <code>\"24 * 60 =\"</code> 原样输出，不加引号的 <code>24 * 60</code> 会算出 <code>1440</code>。点击<strong>试一试</strong>可以在演练场里自由修改实验。"
    },
    "task": {
      "title": "首次三行输出",
      "prompt": "输出三行文字，显示一小时有多少秒。",
      "specs": [
        "第 1 行：<code>Python is ready.</code>",
        "第 2 行：<code>Seconds in an hour:</code>",
        "第 3 行：60 分钟对应的秒数（由 Python 算出，不带文字标签）。"
      ],
      "syntaxNote": "引号内的文字原样输出。第二行输出 <code>24</code>。",
      "reflection": [
        "给 <code>60 * 60</code> 加上引号有什么变化？",
        "原样显示算式，不再计算。引号本身不显示。"
      ],
      "hints": [
        "每行内容用一次 <code>print()</code>。原样显示的文字加引号，需要 Python 计算的算式不加引号。"
      ],
      "explain": [
        "每次 <code>print</code> 都先结束本行，才执行下一次调用。",
        "前两行的消息有引号，最后的 <code>60 * 60</code> 没有引号，所以 Python 会算出 3600。"
      ],
      "testLabels": [
        "精确输出三行内容"
      ]
    },
    "variant": {
      "title": "文本中包含引号",
      "prompt": "显示下面这句话，保留其中的双引号。",
      "specs": [
        "<code>Einstein said, \"Keep it simple.\"</code>"
      ],
      "syntaxNote": "外面的单引号标出字符串的范围，里面的双引号会显示出来。",
      "hints": [
        "检查逗号和句号的位置。"
      ],
      "explain": [
        "Python 从开头的单引号一直读到结尾的单引号。",
        "中间的双引号属于消息本身。外层的单引号只界定文本范围。"
      ],
      "testLabels": [
        "输出结果包含双引号"
      ]
    }
  },
  "1.2": {
    "title": "变量与数据类型",
    "body": {
      "0": "代码里直接写 <code>4 * 30</code> 这样的裸数字，看不出每个数代表什么，以后要改也很容易漏掉。给每个值起清楚的名字，就能同时解决这两个问题。",
      "1": "<strong>变量</strong>（variable）是指向某个值的名字。把 <code>frames = 4</code> 读作“把数值 4 赋给变量名 <code>frames</code>”。之后写 <code>frames</code>（不加引号）就会取出 <code>4</code>，而加了引号的 <code>\"frames\"</code> 只是普通文本。",
      "2": {
        "title": "变量赋值与更新",
        "items": [
          [
            "name",
            "你自己起的变量名（可用字母、数字、下划线，不能以数字开头）。"
          ],
          [
            "=",
            "先算出等号右边的值，再把它赋给左边的变量名。"
          ],
          [
            "+=",
            "把变量当前的值加上右边的数，再存回这个变量。"
          ]
        ]
      },
      "4": "第 3 行取出两个名字对应的值，计算 <code>4 * 30</code>，再把结果赋给 <code>total</code>。赋值本身不会显示任何内容。只有最后一行才输出 <code>120</code>。",
      "6": "读赋值语句要<strong>从右往左</strong>看：Python 先用变量当前的值算出等号右边的结果，再把这个结果绑定到左边的变量名上。",
      "7": "例如 <code>frames = frames + 1</code> 会先读出 <code>frames</code> 原来的值，加 1，再存回 <code>frames</code>（简写为 <code>frames += 1</code>）。更新一个变量时，之前用它算过的其他变量<strong>不会</strong>自动重新计算。",
      "8": {
        "question": "这段代码会打印什么？",
        "options": [
          "20 20",
          "20 10",
          "10 10",
          "报错（Error）"
        ],
        "explanation": "输出是 <code>20 10</code>。执行 <code>b = a</code> 时，<code>a</code> 的值是 <code>10</code>，所以 <code>b</code> 拿到 <code>10</code>。后来把 <code>a</code> 改成 <code>20</code> 只会影响 <code>a</code>，<code>b</code> 里存的依然是 <code>10</code>。"
      },
      "10": "Python 里的每个值都有<strong>数据类型</strong>，类型决定了 <code>+</code> 这类运算符的行为：对数字来说，<code>5 + 3</code> 做加法得到 <code>8</code>；对字符串来说，<code>\"5\" + \"3\"</code> 把两段文字拼在一起得到 <code>\"53\"</code>。",
      "11": "类型也决定了值怎么保存：像 <code>\"007\"</code> 这样的编号存成字符串就能保留开头的两个零；如果存成整数 <code>7</code>，开头的零就会消失。",
      "13": "前两行分别输出 <code>8</code> 和 <code>53</code>。引号决定这些数字字符表示数值还是文本。像 <code>\"007\"</code> 这样的编号用文本保存，就能保留开头的两个零。",
      "15": "类型就是值的类别。读 <code>print(type(7))</code> 时先看内层，<code>type(7)</code> 找出 7 的类型；外层负责把它显示为 <code>&lt;class 'int'&gt;</code>。先看引号里的名字就好，<code>int</code> 表示整数。",
      "16": {
        "headers": [
          "类型",
          "英文全称",
          "示例",
          "用途"
        ],
        "rows": [
          [
            "int",
            "integer（整数）",
            "0, 42, -7",
            "任意大小的整数（不带小数点）"
          ],
          [
            "float",
            "floating-point number（浮点数）",
            "3.14, -0.5, 1e6",
            "小数或科学计数法（小数点位置可“浮动”；1e6 = 1 × 10^6）"
          ],
          [
            "str",
            "string（字符串）",
            "\"hello\", 'A-01'",
            "文本（用引号包起来的一“串”字符）"
          ],
          [
            "bool",
            "boolean（布尔值，以 George Boole 命名）",
            "True, False",
            "表示是/否的逻辑值（首字母 T 和 F 必须大写）"
          ]
        ]
      },
      "18": "注意第一行输出的是 <code>5 120</code>，而不是 <code>5 150</code>。第 3 行计算 <code>total</code> 时，<code>frames</code> 当时是 <code>4</code>，所以 <code>total</code> 算成了 <code>120</code>；第 4 行把 <code>frames</code> 加到 5 之后，只有再算一次 <code>total = frames * seconds</code>，<code>total</code> 才会更新。",
      "20": "要安全地交换两个变量的值，直接写 <code>left, right = right, left</code>：Python 会先把等号右边的两个值都读出来，再一起赋给左边的两个变量。如果拆成两行分别赋值，第一行就会先把 <code>left</code> 原来的值覆盖掉：",
      "22": "第一次 <code>print</code> 输出 <code>7 2</code>。下面错误的两行交换里，<code>left = right</code> 先把 <code>left</code> 从 <code>7</code> 改成了 <code>2</code>，接着 <code>right = left</code> 只是把 <code>2</code> 又赋回给 <code>right</code>，所以输出 <code>2 2</code>。"
    },
    "task": {
      "title": "自由落体距离",
      "prompt": "物体从静止开始下落。第 2 秒末和第 4 秒末分别离起点多远？",
      "specs": [
        "使用公式 <code>0.5 * g * t * t</code>（其中 <code>g = 9.8</code>，<code>t</code> 是下落时间，单位为秒）。忽略空气阻力。",
        "第一行输出 <code>t = 2</code> 时的距离，第二行输出 <code>t = 4</code> 时的距离。"
      ],
      "syntaxNote": "右边两次取出 <code>side</code> 当前的值，相乘后把 9 存入 <code>area</code>。以后只改 <code>side</code> 不会重新计算 <code>area</code>。",
      "reflection": [
        "时间变成两倍，距离也变成两倍吗？",
        "公式里时间乘了两次。两个因子都加倍，距离变成四倍。"
      ],
      "hints": [
        "一个变量的值变化后，之前的算式会自动重新计算吗？"
      ],
      "explain": [
        "当 <code>t = 2</code> 时，乘积为 <code>0.5 * 9.8 * 4</code>，得到 19.6。只改变 <code>t</code>，<code>d</code> 仍是 19.6。",
        "再次计算公式时，<code>2 * 2</code> 变为 <code>4 * 4</code>。时间加倍，距离变为原来的四倍，即 78.4。"
      ],
      "testLabels": [
        "t=2 与 t=4 时的自由落体距离"
      ]
    },
    "variant": {
      "title": "交换两个变量的值",
      "prompt": "交换两个变量的值。",
      "specs": [
        "初始值为 <code>first = \"Earth\"</code> 和 <code>second = \"Mars\"</code>。每个星球的名字在代码中只出现一次。",
        "依次输出交换后的 <code>first</code> 和 <code>second</code>，各占一行。"
      ],
      "syntaxNote": "先读完右侧两个值，再给左侧赋值。第一个值交给 <code>a</code>，第二个交给 <code>b</code>。",
      "hints": [
        "用同时赋值（<code>a, b = b, a</code>），避免第一条赋值把后面还要用的原值覆盖掉。"
      ],
      "explain": [
        "右侧先读出 <code>\"Mars\"</code> 和 <code>\"Earth\"</code>，此时两个名字都还没变。",
        "如果单独执行 <code>first = second</code>，第二次赋值前就已经丢失了 <code>first</code> 原来的值。"
      ],
      "testLabels": [
        "交换后先输出 Mars，再输出 Earth"
      ]
    }
  },
  "1.3": {
    "title": "算术运算符",
    "body": {
      "0": "Python 用 <code>+</code>、<code>-</code>、<code>*</code> 表示加、减、乘，用双星号 <code>**</code> 表示乘方（所以 <code>3 ** 2</code> 是 <code>3 * 3 = 9</code>，不是 <code>3 * 2</code>）。",
      "1": "和数学里一样，Python 先算乘方 <code>**</code>，再算乘除 <code>*</code>、<code>/</code>，最后算加减 <code>+</code>、<code>-</code>。需要改变运算顺序时，直接加圆括号 <code>()</code>：",
      "3": "第 1 行先算乘法（<code>3 * 4 = 12</code>，再 <code>2 + 12 = 14</code>）。第 2 行先算内层括号里的加法（<code>2 + 3 = 5</code>，再 <code>5 * 4 = 20</code>）；最外面那对括号属于 <code>print()</code>。",
      "5": "普通除法（<code>/</code>）的结果始终是小数（<code>float</code>）：<code>135 / 60</code> 得到 <code>2.25</code> 分钟（2 分钟加四分之一分钟，也就是 15 秒，而不是 25 秒）。",
      "6": "想要分别得到“整组数”和“余数”，就用<strong>整除</strong>（<code>//</code>）和<strong>取余</strong>（<code>%</code>）：<code>135 // 60</code> 得到 <code>2</code> 个整分钟，<code>135 % 60</code> 得到剩下的 <code>15</code> 秒。",
      "7": {
        "headers": [
          "表达式",
          "结果",
          "含义"
        ],
        "rows": [
          [
            "7 / 2",
            "3.5",
            "普通除法 — 结果始终返回 float（浮点数）"
          ],
          [
            "7 // 2",
            "3",
            "向下取整除法 — 向负无穷方向取整（-7 // 2 得 -4）"
          ],
          [
            "7 % 2",
            "1",
            "取模 — 向下取整除法后剩下的余数"
          ],
          [
            "2 ** 5",
            "32",
            "乘方（幂运算）— 2 的 5 次方"
          ]
        ]
      },
      "9": "即使两个整数刚好能整除，<code>/</code> 和 <code>//</code> 返回的类型也不同。预测一下输出：",
      "10": {
        "question": "这一行代码会打印什么？",
        "explanation": "单个 <code>/</code> 即使刚好整除也始终返回 <code>float</code>（<code>5.0</code>）；两个整数用 <code>//</code> 相除则得到 <code>int</code>（<code>5</code>）。"
      },
      "12": "上面的示例里，<code>135 // 60</code> 得到 <code>2</code>，<code>135 % 60</code> 得到 <code>15</code>。倒回去验算 <code>2 * 60 + 15</code> 又还原成了 <code>135</code>，正好把总秒数无损拆开。",
      "14": "<strong>平方根、π 和三角函数怎么写？</strong>它们不是内置运算符，而是放在 Python 的 <strong>math 模块</strong>里。<strong>模块</strong>（module）就是一个写好了现成代码的 Python 文件，可以按需加载到你的程序中使用。",
      "15": "在文件开头写一次 <code>import math</code>，之后就可以用 <code>math.</code> 加上所需名称来调用：如 <code>math.sqrt(x)</code>、<code>math.pi</code>、<code>math.sin(x)</code>。注意三角函数接收的角度单位是弧度（radian）。",
      "16": {
        "title": "加载并使用 math 模块",
        "items": [
          [
            "import math",
            "在文件开头写一次，加载 Python 自带的 math 数学模块。"
          ],
          [
            "math.",
            "点号表示从模块里取出某个函数或常数。"
          ],
          [
            "math.sqrt(x)",
            "函数要加圆括号传入参数；像 math.pi 这样的常数不用加括号。"
          ]
        ]
      },
      "18": "点号表示从模块中取出某个名字对应的东西。<code>math.pi</code> 本身就是一个数，不用加括号。<code>math.sqrt</code> 是函数，<code>math.sqrt(16)</code> 中的圆括号告诉它要对哪个数开平方。"
    },
    "task": {
      "title": "分钟换算为小时与分钟",
      "prompt": "195 分钟相当于多少整小时，还剩多少分钟？",
      "specs": [
        "每小时有 60 分钟。分两行输出整数，第一行是完整的小时数，第二行是剩余的分钟数。"
      ],
      "syntaxNote": "每包 5 张，<code>//</code> 得到 3 整包，<code>%</code> 得到剩下的 2 张。",
      "reflection": [
        "刚好 180 分钟会怎样？",
        "三个整小时把时间用完了，余数是 0，不是 60。"
      ],
      "hints": [
        "用整除 <code>// 60</code> 求整小时数，用取余 <code>% 60</code> 求剩下的分钟数。"
      ],
      "explain": [
        "195 分钟里，三个完整小时用掉 180 分钟。剩下的 15 分钟不够一小时。",
        "<code>//</code> 给出完整的组数，<code>%</code> 给出余数。用 <code>3 * 60 + 15</code> 可以还原总分钟数。"
      ],
      "testLabels": [
        "195 分钟拆分为整小时与剩余分钟"
      ]
    },
    "variant": {
      "title": "整天数与剩余小时",
      "prompt": "100 小时相当于多少整天，还剩多少小时？",
      "specs": [
        "每天有 24 小时。分两行输出整数，第一行是完整的天数，第二行是剩余的小时数。"
      ],
      "syntaxNote": "每包 5 张，<code>//</code> 得到 3 整包，<code>%</code> 得到剩下的 2 张。",
      "hints": [
        "用整除 <code>// 24</code> 求整天数，用取余 <code>% 24</code> 求剩下的小时数。"
      ],
      "explain": [
        "四天用去 96 小时，还剩 4 小时。",
        "这次两个结果碰巧都是 4。若换成 101 小时，商仍是 4，余数就变成 5。"
      ],
      "testLabels": [
        "100 小时拆分为整天数与剩余小时"
      ]
    }
  },
  "1.4": {
    "title": "用户输入与类型转换",
    "body": {
      "0": "把数据直接写死在代码里，每次换输入都得改程序。改用 <code>input()</code>，就能在程序运行时由用户输入数据。",
      "1": "每次调用 <code>input()</code> 都会暂停等待用户输入一行文字，并把这一行作为字符串（<code>str</code>）<strong>返回</strong>。括号里可选的提示语只用来提示用户，不会算进返回的文字里。点击<strong>运行</strong>并输入 <code>007</code>（不要加引号）：",
      "3": "“返回”指的是这次调用在原来的位置给出一个值。输入 <code>007</code> 后，第一行就相当于 <code>label = \"007\"</code>。下一行因此可以使用这个值。",
      "5": "下面 <code>input()</code> 的圆括号是空的，表示不显示提问，但仍会等你输入。按下 Enter 后，输入的文字才赋给 <code>a</code>。然后程序才执行下一行，等你输入 <code>b</code>。",
      "6": {
        "question": "输入 5 按 Enter，再输入 3 按 Enter。程序会打印什么？",
        "explanation": "对两个字符串使用 <code>+</code> 会把字符直接拼成 <code>\"53\"</code>。要做数学计算，必须先把文本转换成数字。"
      },
      "8": "从内往外读 <code>int(input())</code>。先由 <code>input()</code> 返回文本，比如 <code>\"007\"</code>，再由 <code>int</code> 把它转成整数 <code>7</code>。像 <code>\"7.5\"</code> 这样带小数点的文本用 <code>float</code> 转换。把数字转回文本则用 <code>str</code>。",
      "9": "<code>int(raw)</code> 会给你一个新的整数，原来的 <code>raw</code> 仍然是文本。输入一次 <code>007</code>，对比三次计算。",
      "10": {
        "title": "读取输入与类型转换",
        "items": [
          [
            "input()",
            "等待用户输入一行文字，返回值始终是字符串（str）。"
          ],
          [
            "int(...) / float(...)",
            "把数字文字转换成整数（int）或小数（float）。"
          ],
          [
            "str(...)",
            "需要拼接文字时，把数字转回字符串。"
          ]
        ]
      },
      "12": "输入 <code>007</code>，第一次相加拼接两份文本，得到 <code>007007</code>。第二次相加用的是两个整数，得到 14。最后把两个值交给 <code>round</code>：要舍入的数 <code>7 / 3</code> 和要保留的小数位数 2。它返回 <code>2.33</code>。",
      "14": "每执行一次 <code>input()</code> 就读一整行。即使一行有几个数字，三次调用仍然需要三行输入。运行示例，依次输入 <code>Blue</code>、<code>4</code> 和 <code>1.5</code>，每次输入后按 Enter。",
      "16": {
        "headers": [
          "输入的一行",
          "input() 读到的文本",
          "保存的值"
        ],
        "rows": [
          [
            "Blue",
            "\"Blue\"",
            "label = \"Blue\""
          ],
          [
            "4",
            "\"4\"",
            "count = 4"
          ],
          [
            "1.5",
            "\"1.5\"",
            "size = 1.5"
          ]
        ]
      },
      "17": "在编辑器里点“运行”，预填的输入用完后，程序会等你输入。“检查”会提供另一组输入，核对你打印的内容。做题时不用打印输入提示语。"
    },
    "task": {
      "title": "聚餐账单均摊",
      "prompt": "读入餐费、小费百分比和用餐人数，输出每人应付金额。",
      "specs": [
        "输入（3 行）：餐费金额（小数）、小费百分比（整数，例如 <code>15</code> 表示 15%）、用餐人数（正整数）。",
        "含小费总额为 <code>bill * (1 + tip_percent / 100)</code>。由用餐人数均摊后输出，舍入到小数点后 2 位（<code>12.5</code> 和 <code>12.50</code> 均可）。"
      ],
      "syntaxNote": "<code>input()</code> 读到的是文字。分两行输入 <code>3</code> 和 <code>1.256</code>，<code>int</code> 把第一行转成整数，<code>float</code> 把第二行转成小数，最后输出 <code>1.26</code>。",
      "reflection": [
        "输入 <code>05</code> 时，前面的零在哪一步消失了？",
        "刚读入的文本里还有零。转成整数后才变为 5，因为零不影响数量。"
      ],
      "hints": [
        "先算含小费总额（<code>bill * (1 + tip_percent / 100)</code>），再除以人数，只在最后调用一次 <code>round(..., 2)</code>。"
      ],
      "explain": [
        "输入 <code>80</code>、<code>15</code>、<code>4</code> 时，小费是 <code>80 * 0.15 = 12</code>，合计 92。乘数 <code>1 + 15 / 100</code> 中的 1 对应原账单，后面那项对应小费。",
        "92 除以 4，每人付 23。只在最后舍入，避免中间的舍入影响结果。"
      ],
      "testLabels": [
        "$80 加 15% 小费，4 人均摊",
        "$62.40 加 15% 小费，3 人均摊",
        "$120 加 18% 小费，5 人均摊"
      ]
    },
    "variant": {
      "title": "光的传播时间",
      "prompt": "光走完给定的距离需要多少秒？",
      "specs": [
        "输入一行距离，单位是千米，可以带小数。光速为每秒 299,792.458 千米。",
        "输出所需秒数，结果舍入到小数点后两位。"
      ],
      "syntaxNote": "输入 <code>7.456</code>，第一行把它存成数，第二行输出 <code>7.46</code>。",
      "hints": [
        "时间等于 <code>distance / speed</code>。用 <code>float(input())</code> 读入小数距离，最后对结果保留 2 位小数。"
      ],
      "explain": [
        "距离为 299792.458 千米时，光正好走一秒。距离加倍，时间也加倍。",
        "距离用千米，速度用千米每秒，相除就得到秒数。"
      ],
      "testLabels": [
        "地球到月球（384,400 km）",
        "地球到太阳（1 AU）"
      ]
    }
  },
  "1.5": {
    "title": "F-String 与输出格式化",
    "body": {
      "0": "<code>print(\"Item:\", item)</code> 能显示一张标签。可如果想把整张标签存成一段文字，稍后再用呢？先试试把变量名也放进引号里。",
      "2": "第一次输出 <code>Item: {item}</code>，花括号和里面的字母全都照抄。第二次在左引号前紧贴着写了一个 <code>f</code>，这就叫格式化字符串，简称 f-string。现在 <code>{item}</code> 表示这里要填入一个值。",
      "3": "Python 查到 <code>item</code> 的值是 <code>\"Tea\"</code>，先拼出文本 <code>Item: Tea</code>，然后 <code>print</code> 才显示它。<code>Item</code> 后面的冒号和空格都是原样保留的文字。",
      "5": "现在把整张价签存到 <code>message</code> 里。即使不打印，价签也已经生成了。从左向右读，遇到普通文字就照抄，遇到一对花括号就把里面的表达式算出来，填入结果。",
      "7": {
        "headers": [
          "片段",
          "Python 做什么",
          "填入的内容"
        ],
        "rows": [
          [
            "{item}",
            "取出变量的值",
            "Tea"
          ],
          [
            ": $",
            "照抄冒号、空格和美元符号",
            ": $"
          ],
          [
            "{price}",
            "取出数值并写成文本",
            "3.5"
          ]
        ]
      },
      "8": "第一行输出 <code>Tea: $3.5</code>。美元符号只是普通文字，不是 Python 语法。最后一行花括号里放了算式 <code>price * 2</code>，先算出 7.0，所以输出 <code>Two cups: $7.0</code>。",
      "9": {
        "question": "这段代码会输出什么？",
        "explanation": "花括号里的计算只是给标签提供一个值。没有给 <code>cost</code> 重新赋值，所以它仍然是 4。和 <code>cost = cost + 1</code> 比较一下。"
      },
      "11": "怎么把 <code>3.5</code> 显示成 <code>3.50</code>？在花括号里面，冒号把两部分分开：左边是要显示的值，右边是显示这个值的规则。",
      "12": {
        "title": "f-string 与小数位数格式",
        "items": [
          [
            "f\"...\"",
            "在左引号前紧贴着写 f（中间不留空格），才能启用花括号替换。"
          ],
          [
            "{expression}",
            "先算出花括号里的变量或算式，再把结果填入字符串。"
          ],
          [
            ":.2f",
            "花括号里的冒号引出格式规则；.2f 表示固定显示两位小数。"
          ]
        ]
      },
      "14": {
        "headers": [
          "引号里的内容",
          "含义",
          "输出"
        ],
        "rows": [
          [
            "{price}",
            "按默认方式显示",
            "3.5"
          ],
          [
            "{price:.1f}",
            "小数点后固定一位",
            "3.5"
          ],
          [
            "{price:.2f}",
            "小数点后固定两位",
            "3.50"
          ]
        ]
      },
      "15": "两个 <code>f</code> 分工不同。引号前的 <code>f</code> 让花括号可以填值。<code>.2f</code> 末尾的 <code>f</code> 表示用定点小数显示，<code>.2</code> 指定小数点后留两位。花括号内的冒号不会出现在输出中。",
      "17": "小数位太多时，格式化会把显示的结果舍入；太少时则补零。那么原来的数值有没有改变？",
      "19": "标签是字符串 <code>\"3.57\"</code>，但 <code>price</code> 仍然是数值 <code>3.567</code>。后面要继续计算就用原数值，要给人看两位小数就用标签。",
      "20": {
        "question": "这段代码会输出什么？",
        "explanation": "<code>round</code> 给出的是数值，默认显示成 <code>4.5</code>。f-string 生成的是规定了两位小数的文本，所以末尾的零会保留。"
      }
    },
    "task": {
      "title": "收据单行格式化",
      "prompt": "收据上有一行要显示商品数量、名称和总价。",
      "specs": [
        "输入三行：商品名、单价和购买数量（整数）。",
        "输出格式为 <code>&lt;数量&gt; x &lt;商品名&gt; = $&lt;总价&gt;</code>，总价固定显示两位小数。"
      ],
      "syntaxNote": "第一行保留为文本，第二行由 <code>float</code> 转成数值。<code>{label}:</code> 的冒号在括号外，所以会显示出来。<code>{mass:.2f}</code> 的冒号在括号内，表示按右边的规则显示质量，保留两位小数。空格和 <code>kg</code> 都照抄。",
      "reflection": [
        "为什么不把格式化后的总价直接拿去继续计算？",
        "<code>f\"{total:.2f}\"</code> 生成的是文本。继续运算要保留原数，避免丢掉精度。"
      ],
      "hints": [
        "先把单价（<code>float</code>）乘以数量（<code>int</code>）算出总价，再在 f-string 里用 <code>:.2f</code> 格式化。"
      ],
      "explain": [
        "单价 4.5，三件共 13.5。先用数值形式的单价和数量相乘。",
        "花括号内的 <code>:.2f</code> 把金额显示为 <code>13.50</code>，花括号外的美元符号原样显示。"
      ],
      "testLabels": [
        "3 杯 Espresso（单价 $4.50）",
        "2 本 Notebook（单价 $12）",
        "5 个 Apple（单价 $0.75）",
        "带空格的商品名，单价为零"
      ]
    },
    "variant": {
      "title": "平均速度报告",
      "prompt": "这段旅程的平均速度是多少？",
      "specs": [
        "输入两行：路程（千米）和时间（小时）。两者都可带小数，时间为正。",
        "输出 <code>Average speed: &lt;速度&gt; km/h</code>，速度固定显示两位小数。"
      ],
      "syntaxNote": "<code>float</code> 得到数值 3.0。开头的 <code>f</code> 启用替换，<code>:.2f</code> 把这个数显示为两位小数。单位写在花括号外。",
      "hints": [
        "平均速度是 <code>distance / hours</code>，在 f-string 里用 <code>:.2f</code> 保留两位小数。"
      ],
      "explain": [
        "两小时走 90 千米，平均速度为 <code>90 / 2</code>，即每小时 45 千米。",
        "格式化后商显示为 <code>45.00</code>，单位写在花括号外。"
      ],
      "testLabels": [
        "145 km 用时 2 小时",
        "100 km 用时 3 小时"
      ]
    }
  },
  "1.6": {
    "title": "深空任务简报",
    "body": {
      "0": "这个小项目要为同一段距离计算两个时间：航天器巡航需要的天数，以及无线电信号以光速传播的延迟分钟数。",
      "1": "只要距离和速度的单位统一成千米，时间就是 <code>distance / speed</code>。算出总小时数后，除以 <code>24</code> 就能拆出完整的天数和剩下的小时数。",
      "3": "在 Python 代码中，数字之间可以用下划线分组，方便阅读。<code>1_000_000</code> 和 <code>1000000</code> 表示同一个整数。",
      "5": "这里 1,500 千米要走 25.0 小时。第二行输出 <code>1 1</code>，即一天又一小时。参与运算的数有浮点数时，连 <code>//</code> 也可能得到 <code>1.0</code>。外层的 <code>int</code> 将它转成整数，显示时就没有小数点。",
      "6": {
        "question": "这段代码会输出什么？",
        "explanation": "第一天用掉 24 小时，剩下的 23.9 小时还不够第二天。丢掉不足一小时的部分，剩 23，不是 24。"
      }
    },
    "task": {
      "title": "深空任务简报",
      "prompt": "读入任务目标、距离和巡航速度，输出四行深空任务简报。",
      "specs": [
        "输入（3 行）：目标名称（文本）、距离（单位为<strong>百万千米</strong>的小数，例如 <code>2.5</code> = 2,500,000 km）、巡航速度（单位为 <strong>km/s</strong> 的正小数）。",
        "把距离换算成千米（<code>distance_mkm * 1_000_000</code>），两次时间计算都使用这个未舍入的精确值。",
        "飞船巡航时间：先算完整小时数（1 小时 = 3,600 秒，舍去不足一小时的小数部分），再拆成整天数（每天 24 小时）和剩余整小时数。",
        "单程无线电信号延迟：光速取 <code>299,792.458 km/s</code>，把秒换算成分钟，保留两位小数。",
        "按下方格式输出 4 行（其中距离以百万千米为单位，保留 1 位小数）。"
      ],
      "syntaxNote": "<code>:.1f</code> 只显示一位小数，<code>size</code> 里保存的值保持不变。",
      "reflection": [
        "只把飞船速度提高到两倍，哪段时间会变？",
        "航行时间减半。距离和信号传播速度没变，所以信号延迟不变。"
      ],
      "hints": [
        "先乘以 <code>1_000_000</code> 把“百万千米”换算成千米，再除以单位为 km/s 的速度。",
        "用 <code>// 3600</code> 把巡航秒数转成完整小时数（舍去不足一小时的部分），再用 <code>// 24</code> 和 <code>% 24</code> 拆成天和小时。"
      ],
      "explain": [
        "先把百万千米换成千米，再分别除以两种速度。得到的两个时间都以秒为单位。",
        "例如 49.8 小时只保留 49 个完整小时。<code>49 // 24</code> 得到 2 天，<code>49 % 24</code> 得到 1 小时。信号延迟则保留不足一分钟的部分。"
      ],
      "testLabels": [
        "火星任务（2.25 亿 km，12.5 km/s）",
        "木星任务（6.287 亿 km，20 km/s）",
        "地月短途（38.44 万 km，1.5 km/s）",
        "用未舍入的距离计算两段时间"
      ]
    }
  },
  "1.7": {
    "title": "第 1 章复习",
    "body": {},
    "task": {
      "title": "由半径求圆的面积与周长",
      "prompt": "读入圆的半径，输出它的面积和周长。",
      "specs": [
        "输入（1 行）：半径 <code>r</code>（非负小数）。用 <code>math.pi</code> 表示 π（面积 = πr²，周长 = 2πr）。",
        "第 1 行输出 <code>Area: &lt;数值&gt;</code>，第 2 行输出 <code>Circumference: &lt;数值&gt;</code>，均固定保留 2 位小数。"
      ],
      "syntaxNote": "<code>math.pi</code> 提供圆周率。花括号里先除以 2，再按 <code>:.2f</code> 显示结果。第二行单独输出输入数的平方，不属于前面那段格式化文本。",
      "reflection": [
        "半径变成三倍，哪个结果会变成九倍？",
        "面积中半径乘了两次，所以变成九倍。周长只乘一次，变成三倍。"
      ],
      "hints": [
        "先写 <code>import math</code> 才能使用 <code>math.pi</code>。分别算出面积和周长后，用 <code>:.2f</code> 输出两位小数。"
      ],
      "explain": [
        "半径为 3 时，面积为 <code>9 * math.pi</code>，周长为 <code>6 * math.pi</code>。",
        "两次计算都用原半径，只在输出时显示成 <code>28.27</code> 和 <code>18.85</code>。"
      ],
      "testLabels": [
        "r = 5",
        "r = 1.5",
        "r = 0"
      ]
    },
    "variant": {
      "title": "秒数换算为时、分、秒",
      "prompt": "把总秒数换算成小时、分钟和秒。",
      "specs": [
        "输入（1 行）：非负整数总秒数。",
        "输出 <code>&lt;h&gt; h &lt;m&gt; min &lt;s&gt; s</code>，其中分钟 <code>m</code> 和秒 <code>s</code> 都在 0 到 59 之间。"
      ],
      "syntaxNote": "输出 <code>4 5</code>，表示每组 6 个，分成 4 整组，还剩 5 个。",
      "hints": [
        "1 小时是 3,600 秒：先用 <code>// 3600</code> 求小时、<code>% 3600</code> 求剩余秒数，再对剩余秒数用 <code>// 60</code> 和 <code>% 60</code> 求分和秒。"
      ],
      "explain": [
        "3661 秒包含一整个小时。余下的 61 秒包含一分钟和一秒。",
        "若用原来的 3661 算分钟，会把第一个小时再算一遍，得到 61 分钟。"
      ],
      "testLabels": [
        "3725 秒",
        "59 秒",
        "86399 秒",
        "7200 秒"
      ]
    }
  }
};
