/* 第 1 章：入门起步（课程 1.1–1.5、1.6 小项目、1.7 章末复习） */

export const ZH_CH1 = {
  "1.1": {
    title: "什么是 Python 与你的第一个程序",
    body: {
      0: "怎样让程序既显示问题，又给出计算结果？先让它显示一行文字。<strong>程序</strong>是一组指令，我们用 Python 这门语言来写这些指令。",
      1: "点击示例下方的<strong>运行</strong>。Python <strong>解释器</strong>负责执行指令。这里用内置函数 <code>print</code> 显示引号之间的文字。对比代码和输出，哪些符号没有出现在输出里？",
      4: "Python 在运行前会检查整个文件的语法。假如第 3 行的引号没有闭合，就会出现<strong>语法错误</strong>，连第 1 行也不会执行。",
      5: "通过语法检查后，这个程序从上到下执行。Python 先求出括号内的值，再交给 <code>print</code> 显示。下面的引号会对结果产生什么影响？",
      6: {
        question: "print(\"2 + 3\") 会显示什么？",
        options: ["5", "2 + 3", "2 + 3 = 5", "报错（Error）"],
        explanation: "因为 <code>\"2 + 3\"</code> 被引号包起来了，Python 会把它当作普通文本原样输出，而不会做算术计算。去掉引号写成 <code>print(2 + 3)</code>，才会算出 <code>5</code>。"
      },
      8: "对比下面两处 <code>24 * 60</code>。加引号时，字符会原样保留；去掉引号，Python 会计算乘积。在 <code>print</code> 里用逗号隔开两个值，就能把它们显示在同一行，中间留一个空格。",
      9: "引号外的 <code>#</code> 表示<strong>注释</strong>开始。Python 会忽略这一行后面的内容。引号里面的 <code>#</code> 又会怎样？",
      11: "点击<strong>试一试</strong>，在演练场里只改引号外的 <code>24</code>，再运行一次。做练习时，可以用<strong>单步</strong>逐行查看执行过程，用<strong>检查</strong>核对题目要求。"
    },
    task: {
      title: "首次三行输出",
      prompt: "显示一条三行消息，说明一小时有多少秒。",
      specs: ["第一行是 <code>Python is ready.</code>，第二行是 <code>Seconds in an hour:</code>。", "第三行只显示 60 分钟对应的秒数。"],
      syntaxNote: "引号内的文字原样输出。第二行输出 <code>24</code>。",
      hints: ["消息中哪一部分需要 Python 计算？"],
      explain: [
        "每次 <code>print</code> 都先结束本行，才执行下一次调用。",
        "前两行的消息有引号，最后的 <code>60 * 60</code> 没有引号，所以 Python 会算出 3600。"
      ],
      testLabels: [
        "精确输出三行内容"
      ]
    },
    variant: {
      title: "文本中包含引号",
      prompt: "显示下面这句话，保留其中的双引号。",
      specs: [
        "<code>Einstein said, \"Keep it simple.\"</code>"
      ],
      syntaxNote: "外面的单引号标出字符串的范围，里面的双引号会显示出来。",
      hints: ["检查逗号和句号的位置。"],
      explain: ["Python 从开头的单引号一直读到结尾的单引号。", "中间的双引号属于消息本身。外层的单引号只界定文本范围。"],
      testLabels: [
        "输出结果包含双引号"
      ]
    }
  },

  "1.2": {
    title: "变量与数据类型",
    body: {
      0: "望远镜要拍摄多张曝光时间相同的照片。修改曝光时间时，你希望后面的计算都使用新设置。先给这个值起个名字：<code>seconds = 30</code>。",
      1: "变量是给一个值起的名字。<code>frames = 4</code> 把数字 4 赋给 <code>frames</code>。这里的等号表示赋值。试着从上到下读下面的代码。",
      4: "读赋值语句时，先看等号右边。Python 用变量<strong>此刻的值</strong>算出结果，再把结果赋给左边的名字。",
      5: "例如，<code>frames = frames + 1</code> 先读出原来的张数，加一，再保存新张数。对数字来说，也可以简写成 <code>frames += 1</code>。想让之前的 <code>total</code> 跟着更新，需要再执行一次计算。",
      6: {
        question: "这段代码会打印什么？",
        options: ["20 20", "20 10", "10 10", "报错（Error）"],
        explanation: "执行 <code>b = a</code> 时，<code>b</code> 指向了当时的值 <code>10</code>。后面重新赋值 <code>a = 20</code> 只改变了 <code>a</code> 的指向，<code>b</code> 依然指向 <code>10</code>。"
      },
      8: "<code>007</code> 是数量，还是图像编号？数量可以相加，而编号需要保留开头的零。",
      9: "一个值的<strong>类型</strong>决定运算的含义。数字相加时，<code>5 + 3</code> 得到 <code>8</code>。文本相加时，<code>\"5\" + \"3\"</code> 把字符拼成 <code>\"53\"</code>。",
      11: "用 <code>type(x)</code> 查看值的类型。运行示例，再把计算 <code>total</code> 的那行移到 <code>frames += 1</code> 之后。哪一项输出变了？",
      12: {
        headers: ["类型", "英文全称", "示例", "用途"],
        rows: [
          ["int", "integer（整数）", "0, 42, -7", "任意大小的整数（不带小数点）"],
          ["float", "floating-point number（浮点数）", "3.14, -0.5, 1e6", "小数或科学计数法（小数点位置可“浮动”；1e6 = 1 × 10^6）"],
          ["str", "string（字符串）", "\"hello\", 'A-01'", "文本（用引号包起来的一“串”字符）"],
          ["bool", "boolean（布尔值，以 George Boole 命名）", "True, False", "表示是/否的逻辑值（首字母 T 和 F 必须大写）"]
        ]
      },
      15: "要交换两个变量的值，<code>left, right = right, left</code> 会先读完右侧的两个值，再给左侧的两个名字赋值。分两行赋值会有什么不同？",
      17: "交换后输出 <code>7 2</code>。接着第一行赋值就把 7 换成了 2。等执行到 <code>right = left</code>，两个变量的值已经都是 2 了。"
    },
    task: {
      title: "自由落体距离",
      prompt: "物体从静止开始下落。第 2 秒末和第 4 秒末分别离起点多远？",
      specs: [
        "忽略空气阻力。距离为 ½gt² 米，g = 9.8 m/s²，t 的单位是秒。",
        "按时间先后输出两个距离，每行一个数字。"
      ],
      syntaxNote: "<code>** 2</code> 表示平方。这里 <code>area</code> 的值是 <code>9</code>。",
      hints: ["一个变量的值变化后，之前的算式会自动重新计算吗？"],
      explain: [
        "当 <code>t = 2</code> 时，乘积为 <code>0.5 * 9.8 * 4</code>，得到 19.6。只改变 <code>t</code>，<code>d</code> 仍是 19.6。",
        "再次计算公式时，<code>2 * 2</code> 变为 <code>4 * 4</code>。时间加倍，距离变为原来的四倍，即 78.4。"
      ],
      testLabels: [
        "t=2 与 t=4 时的自由落体距离"
      ]
    },
    variant: {
      title: "交换两个变量的值",
      prompt: "交换两个变量的值。",
      specs: [
        "初始值为 <code>first = \"Earth\"</code> 和 <code>second = \"Mars\"</code>。每个星球的名字在代码中只出现一次。",
        "依次输出交换后的 <code>first</code> 和 <code>second</code>，各占一行。"
      ],
      syntaxNote: "给 <code>a</code> 重新赋值后，<code>b</code> 仍是 <code>4</code>。",
      hints: ["第一次覆盖变量时，哪个原来的值会丢失？"],
      explain: [
        "右侧先读出 <code>\"Mars\"</code> 和 <code>\"Earth\"</code>，此时两个名字都还没变。",
        "如果单独执行 <code>first = second</code>，第二次赋值前就已经丢失了 <code>first</code> 原来的值。"
      ],
      testLabels: [
        "交换后先输出 Mars，再输出 Earth"
      ]
    }
  },

  "1.3": {
    title: "算术运算符",
    body: {
      0: "加（<code>+</code>）、减（<code>-</code>）、乘（<code>*</code>）以及圆括号 <code>(...)</code> 的用法和数学里一致，同样遵循先乘除后加减、括号优先的运算顺序。乘方（幂运算）写作 <code>**</code>（例如 <code>3 ** 2</code> 等于 <code>9</code>）。",
      1: "一次曝光持续 135 秒。用分钟表示时，时长是 <code>135 / 60</code>。但计时器需要显示两个数：经过了多少整分钟，还剩多少秒？",
      3: "<code>135 / 60</code> 得到 <code>2.25</code> 分钟。整除 <code>135 // 60</code> 向下取整得到 2。因为 135 = 2 × 60 + 15，取余 <code>135 % 60</code> 得到 15。所以是 2 分 15 秒。",
      4: {
        headers: ["表达式", "结果", "含义"],
        rows: [
          ["7 / 2", "3.5", "普通除法 — 结果始终返回 float（浮点数）"],
          ["7 // 2", "3", "向下取整除法 — 向负无穷方向取整（-7 // 2 得 -4）"],
          ["7 % 2", "1", "取模 — 向下取整除法后剩下的余数"],
          ["2 ** 5", "32", "乘方（幂运算）— 2 的 5 次方"]
        ]
      },
      6: {
        question: "这一行代码会打印什么？",
        explanation: "单个 <code>/</code> 即使刚好整除也始终返回 <code>float</code>（<code>5.0</code>）；两个整数用 <code>//</code> 相除则得到 <code>int</code>（<code>5</code>）。"
      },
      9: "<strong>平方根、π 和三角函数怎么写？</strong>它们不是内置运算符，而是放在 Python 的 <strong>math 模块</strong>里。<strong>模块</strong>（module）就是一个写好了现成代码的 Python 文件，可以按需加载到你的程序中使用。",
      10: "在文件开头写一次 <code>import math</code>，之后就可以用 <code>math.</code> 加上所需名称来调用：如 <code>math.sqrt(x)</code>、<code>math.pi</code>、<code>math.sin(x)</code>。注意三角函数接收的角度单位是弧度（radian）。"
    },
    task: {
      title: "分钟换算为小时与分钟",
      prompt: "195 分钟相当于多少整小时，还剩多少分钟？",
      specs: ["每小时有 60 分钟。分两行输出整数，第一行是完整的小时数，第二行是剩余的分钟数。"],
      syntaxNote: "每包 5 张，<code>//</code> 得到 3 整包，<code>%</code> 得到剩下的 2 张。",
      hints: ["把两个答案换成同一种单位再相加，能还原原来的总时长吗？"],
      explain: [
        "195 分钟里，三个完整小时用掉 180 分钟。剩下的 15 分钟不够一小时。",
        "<code>//</code> 给出完整的组数，<code>%</code> 给出余数。用 <code>3 * 60 + 15</code> 可以还原总分钟数。"
      ],
      testLabels: [
        "195 分钟拆分为整小时与剩余分钟"
      ]
    },
    variant: {
      title: "整天数与剩余小时",
      prompt: "100 小时相当于多少整天，还剩多少小时？",
      specs: ["每天有 24 小时。分两行输出整数，第一行是完整的天数，第二行是剩余的小时数。"],
      syntaxNote: "每包 5 张，<code>//</code> 得到 3 整包，<code>%</code> 得到剩下的 2 张。",
      hints: ["把两个答案换成同一种单位再相加，能还原原来的总时长吗？"],
      explain: ["四天用去 96 小时，还剩 4 小时。", "这次两个结果碰巧都是 4。若换成 101 小时，商仍是 4，余数就变成 5。"],
      testLabels: [
        "100 小时拆分为整天数与剩余小时"
      ]
    }
  },

  "1.4": {
    title: "用户输入与类型转换",
    body: {
      0: "程序运行时也能向你要一个值。点<strong>运行</strong>，输入 <code>007</code>（不用加引号），按 Enter。再运行一次，这次输入你的名字。同一段代码，什么变了？",
      1: "每次执行 <code>input()</code>，程序都会等你输入一行，并把这一行作为字符串（<code>str</code>）返回。提示语告诉你要输入什么，返回的文字里不包含提示语和最后的换行符。",
      4: {
        question: "输入 5 按 Enter，再输入 3 按 Enter。程序会打印什么？",
        explanation: "对两个字符串使用 <code>+</code> 会把字符直接拼成 <code>\"53\"</code>。要做数学计算，必须先把文本转换成数字。"
      },
      6: "从内往外读 <code>int(input())</code>。先由 <code>input()</code> 返回文本，比如 <code>\"007\"</code>，再由 <code>int</code> 把它转成整数 <code>7</code>。像 <code>\"7.5\"</code> 这样带小数点的文本用 <code>float</code> 转换。把数字转回文本则用 <code>str</code>。",
      7: "再输入一次 <code>007</code>。为什么只有第一行保留了开头的零？最后一行用 <code>round(value, 2)</code> 把数值舍入到小数点后两位。",
      10: "每执行一次 <code>input()</code> 就读一整行。即使一行有几个数字，三次调用仍然需要三行输入。运行示例，依次输入 <code>Blue</code>、<code>4</code> 和 <code>1.5</code>，每次输入后按 Enter。",
      12: {
        headers: ["输入的一行", "input() 读到的文本", "保存的值"],
        rows: [
          ["Blue", "\"Blue\"", "label = \"Blue\""],
          ["4", "\"4\"", "count = 4"],
          ["1.5", "\"1.5\"", "size = 1.5"]
        ]
      },
      13: "在编辑器里点“运行”，预填的输入用完后，程序会等你输入。“检查”会提供另一组输入，核对你打印的内容。做题时不用打印输入提示语。"
    },
    task: {
      title: "聚餐账单均摊",
      prompt: "一桌人平摊餐费和小费，每人应付多少钱？",
      specs: [
        "输入共三行：餐费（可带小数）、小费百分比（整数，<code>15</code> 表示 15%）、用餐人数（正整数）。",
        "只输出每人应付的金额，舍入到小数点后两位。<code>12.5</code> 和 <code>12.50</code> 都可以。"
      ],
      syntaxNote: "<code>input()</code> 读到的是文字。分两行输入 <code>3</code> 和 <code>1.256</code>，<code>int</code> 把第一行转成整数，<code>float</code> 把第二行转成小数，最后输出 <code>1.26</code>。",
      hints: ["餐费 50，小费比例 10%，小费就是 5。这桌人一共要分摊多少钱？"],
      explain: [
        "输入 <code>80</code>、<code>15</code>、<code>4</code> 时，小费是 <code>80 * 0.15 = 12</code>，合计 92。乘数 <code>1 + 15 / 100</code> 中的 1 对应原账单，后面那项对应小费。",
        "92 除以 4，每人付 23。只在最后舍入，避免中间的舍入影响结果。"
      ],
      testLabels: [
        "$80 加 15% 小费，4 人均摊",
        "$62.40 加 15% 小费，3 人均摊",
        "$120 加 18% 小费，5 人均摊"
      ]
    },
    variant: {
      title: "光的传播时间",
      prompt: "光走完给定的距离需要多少秒？",
      specs: [
        "输入一行距离，单位是千米，可以带小数。光速为每秒 299,792.458 千米。",
        "输出所需秒数，结果舍入到小数点后两位。"
      ],
      syntaxNote: "输入 <code>7.456</code>，第一行把它存成数，第二行输出 <code>7.46</code>。",
      hints: ["距离加倍时，所需时间应该怎么变？"],
      explain: ["距离为 299792.458 千米时，光正好走一秒。距离加倍，时间也加倍。", "距离用千米，速度用千米每秒，相除就得到秒数。"],
      testLabels: [
        "地球到月球（384,400 km）",
        "地球到太阳（1 AU）"
      ]
    }
  },

  "1.5": {
    title: "F-String 与输出格式化",
    body: {
      0: "小票上要显示 <code>$13.50</code>，而 Python 通常会把这个数打印成 <code>13.5</code>。金额已经算对了，怎样控制它的显示方式？",
      1: "<strong>f-string</strong> 在开始的引号前加一个 <code>f</code>。Python 会计算花括号里的表达式，括号外的文字保持原样。对比下面两行输出。",
      4: "<code>round</code> 返回数值，格式化得到文字。<code>{price:.2f}</code> 中的冒号引出显示规则，<code>.2f</code> 表示小数点后固定显示两位，不足的位数补零。",
      7: "最后的 <code>print(price)</code> 仍显示原来的数值。把价格改为 <code>price = 13.567</code>。你会把哪一行印在小票上？计算十件商品的总价时，你会用哪个值？",
      9: "把数值舍入和指定显示格式是两件事。哪种写法会保留末尾的零？",
      11: "第二行输出的文本是 <code>2.50</code>。原来的数值仍然是 <code>2.5</code>，所以乘以 3 得到 <code>7.5</code>。"
    },
    task: {
      title: "收据单行格式化",
      prompt: "收据上有一行要显示商品数量、名称和总价。",
      specs: ["输入三行：商品名、单价和购买数量（整数）。", "输出格式为 <code>&lt;数量&gt; x &lt;商品名&gt; = $&lt;总价&gt;</code>，总价固定显示两位小数。"],
      syntaxNote: "依次输入 <code>Box</code>、<code>3.5</code>、<code>2</code>，输出 <code>Box: 3.50 kg</code>。引号前的 <code>f</code> 让花括号里的表达式生效。",
      hints: ["收据上应该显示一件的价格，还是全部商品的价格？"],
      explain: ["单价 4.5，三件共 13.5。先用数值形式的单价和数量相乘。", "花括号内的 <code>:.2f</code> 把金额显示为 <code>13.50</code>，花括号外的美元符号原样显示。"],
      testLabels: [
        "3 杯 Espresso（单价 $4.50）",
        "2 本 Notebook（单价 $12）",
        "5 个 Apple（单价 $0.75）"
      ]
    },
    variant: {
      title: "平均速度报告",
      prompt: "这段旅程的平均速度是多少？",
      specs: [
        "输入两行：路程（千米）和时间（小时）。两者都可带小数，时间为正。",
        "输出 <code>Average speed: &lt;速度&gt; km/h</code>，速度固定显示两位小数。"
      ],
      syntaxNote: "<code>:.2f</code> 让数字 <code>3</code> 在字符串里显示为 <code>3.00</code>。",
      hints: ["km/h 表示平均每小时走了多少千米。"],
      explain: ["两小时走 90 千米，平均速度为 <code>90 / 2</code>，即每小时 45 千米。", "格式化后商显示为 <code>45.00</code>，单位写在花括号外。"],
      testLabels: [
        "145 km 用时 2 小时",
        "100 km 用时 3 小时"
      ]
    }
  },

  "1.6": {
    title: "深空任务简报",
    body: {
      0: "飞船和无线电信号要走过同样的距离。飞船要飞很多天，消息可能几分钟就到了。两段旅程的用时分别由什么决定？",
      1: "假设目的地不动，飞船和信号都匀速前进。路程除以速度得到时间。例如以每小时 60 千米走 150 千米，需要 2.5 小时，即 2 整小时外加 30 分钟。简报需要哪些时间单位？",
      2: "在 Python 代码中，数字之间可以用下划线分组，方便阅读。<code>1_000_000</code> 和 <code>1000000</code> 表示同一个整数。"
    },
    task: {
      title: "深空任务简报",
      prompt: "生成一份四行简报，报告飞船抵达目的地所需的时间，以及无线电信号的单程延迟。",
      specs: [
        "分三行读入目的地、距离（百万千米）和正的巡航速度（千米每秒）。",
        "距离显示一位小数。计算两段用时时都要使用原始距离。",
        "航行时间用完整的天数和剩余的整小时数表示，不足一小时的部分舍去。",
        "无线电信号的传播速度为 299,792.458 千米每秒。单程延迟以分钟为单位，显示两位小数。"
      ],
      syntaxNote: "<code>:.1f</code> 只显示一位小数，<code>size</code> 里保存的值保持不变。",
      hints: ["距离和速度中的长度单位一致吗？", "最后不足一小时的部分不计入整天数和整小时数。"],
      explain: [
        "先把百万千米换成千米，再分别除以两种速度。得到的两个时间都以秒为单位。",
        "例如 49.8 小时只保留 49 个完整小时。<code>49 // 24</code> 得到 2 天，<code>49 % 24</code> 得到 1 小时。信号延迟则保留不足一分钟的部分。"
      ],
      testLabels: [
        "火星任务（2.25 亿 km，12.5 km/s）",
        "木星任务（6.287 亿 km，20 km/s）",
        "地月短途（38.44 万 km，1.5 km/s）"
      ]
    }
  },

  "1.7": {
    title: "第 1 章复习",
    body: {},
    task: {
      title: "由半径求圆的面积与周长",
      prompt: "已知半径 r，求圆的面积和周长。",
      specs: [
        "输入一行半径，可以带小数。面积为 πr²，周长为 2πr。",
        "分两行输出 <code>Area: &lt;面积&gt;</code> 和 <code>Circumference: &lt;周长&gt;</code>，都固定显示两位小数。"
      ],
      syntaxNote: "<code>math.pi</code> 是圆周率的数值，<code>x ** 2</code> 表示 x 的平方。",
      hints: ["半径翻倍时，哪个结果应该变成原来的四倍？"],
      explain: [
        "半径为 3 时，面积为 <code>9 * math.pi</code>，周长为 <code>6 * math.pi</code>。",
        "两次计算都用原半径，只在输出时显示成 <code>28.27</code> 和 <code>18.85</code>。"
      ],
      testLabels: [
        "r = 5",
        "r = 1.5",
        "r = 0"
      ]
    },
    variant: {
      title: "秒数换算为时、分、秒",
      prompt: "把一段时长表示成几小时几分几秒。",
      specs: [
        "输入一行非负整数，表示总秒数。",
        "输出 <code>&lt;小时&gt; h &lt;分钟&gt; min &lt;秒&gt; s</code>，分钟和秒都在 0 到 59 之间。"
      ],
      syntaxNote: "输出 <code>4 5</code>，表示每组 6 个，分成 4 整组，还剩 5 个。",
      hints: ["总秒数从 <code>3599</code> 变到 <code>3600</code>，哪些部分会变化？"],
      explain: ["3661 秒包含一整个小时。余下的 61 秒包含一分钟和一秒。", "若用原来的 3661 算分钟，会把第一个小时再算一遍，得到 61 分钟。"],
      testLabels: [
        "3725 秒",
        "59 秒",
        "86399 秒",
        "7200 秒"
      ]
    }
  }
};
