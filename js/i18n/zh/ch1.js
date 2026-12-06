/* 第 1 章：入门起步（课程 1.1–1.5、1.6 小项目、1.7 章末复习） */

export const ZH_CH1 = {
  "1.1": {
    title: "什么是 Python 与你的第一个程序",
    pin: "<code>print(\"text\")</code> · <code>print(24 * 60)</code> · <code># comment</code>（注释）",
    body: {
      0: "计算机的处理器底层只能对数字执行简单的电子运算。<strong>编程语言</strong>让我们能用结构化的文本写出精确、分步的指令；由这些指令排成的清单，就是一个<strong>程序</strong>。",
      1: "<strong>Python</strong> 是一门通用编程语言，它的<strong>解释器</strong>（interpreter）会读取你写的代码，并替你逐条执行。人们用它做自动化脚本、网站、数据分析、科学计算、人工智能以及各种日常工具。点击下方的<strong>运行</strong>：",
      4: "点击<strong>运行</strong>后，Python 会按顺序做两件事。第一步，它会先扫描整份代码，检查语法（<strong>syntax</strong>）是否合法。只要某一行拼写有误或漏了引号，Python 就会在执行第 1 行之前直接停下来报错。",
      5: "语法检查通过后，Python 就会严格按照<strong>从上到下</strong>的顺序，一次执行一行指令。",
      6: {
        question: "print(\"2 + 3\") 会显示什么？",
        options: ["5", "2 + 3", "2 + 3 = 5", "报错（Error）"],
        explanation: "因为 <code>\"2 + 3\"</code> 被引号包起来了，Python 会把它当作普通文本原样输出，而不会做算术计算。去掉引号写成 <code>print(2 + 3)</code>，才会算出 <code>5</code>。"
      },
      8: "<code>print(...)</code> 是你接触的第一个内置命令（即<strong>函数</strong>）：把想显示的值放进圆括号 <code>(...)</code> 里即可；如果要一次打印多个值，用逗号隔开，Python 会自动在它们之间加一个空格。引号（<code>\"...\"</code> 或 <code>'...'</code>）表示字面文本；不加引号的算式会先算出结果再打印。",
      9: "<code>#</code> 后面的所有内容都是<strong>注释</strong>（comment）——这是写给人看的说明，Python 运行时会直接忽略它。点击下方的<strong>运行</strong>：",
      11: "在右侧编辑器中，<strong>运行</strong>会直接执行你的代码，<strong>单步</strong>可以逐行追踪执行过程，<strong>检查</strong>会用测试用例检验你的解法是否满足练习要求。想查语法时，随时可以点顶部栏的<strong>语法速查</strong>。"
    },
    task: {
      title: "首次三行输出",
      prompt: "写一个三行 Python 程序，打印两行文本和一次算术计算的结果。",
      specs: [
        "第 1 行：打印 <code>Python is ready.</code>",
        "第 2 行：打印 <code>Seconds in an hour:</code>",
        "第 3 行：计算并打印 <code>60 * 60</code>（输出 <code>3600</code>）。"
      ],
      hints: [
        "写三条独立的 <code>print(...)</code> 语句，每条占一行。",
        "给两段文本加上引号；<code>60 * 60</code> 不要加引号，这样 Python 才会把它相乘。",
        "<pre>print(\"Python is ready.\")\nprint(\"Seconds in an hour:\")\nprint(60 * 60)</pre>"
      ],
      explain: [
        "解释器会从上到下依次执行每个 <code>print()</code> 调用。",
        "<code>60 * 60</code> 会先算出 <code>3600</code>，再打印出来。"
      ],
      testLabels: [
        "精确输出三行内容"
      ]
    },
    variant: {
      title: "文本中包含引号",
      prompt: "当文本内部本身含有双引号时，可以在外层用单引号把字符串包起来。",
      specs: [
        "原样打印：<code>Einstein said, \"Keep it simple.\"</code>"
      ],
      hints: [
        "外层使用单引号：<code>'...'</code>。",
        "<pre>print('Einstein said, \"Keep it simple.\"')</pre>"
      ],
      explain: [
        "外层用单引号时，里面的双引号会被当作普通文本字符处理。"
      ],
      testLabels: [
        "输出结果包含双引号"
      ]
    }
  },

  "1.2": {
    title: "变量与数据类型",
    pin: "<code>name = value</code> · <code>int</code> <code>float</code> <code>str</code> <code>bool</code> · <code>type(x)</code>",
    body: {
      0: "假设你要算一笔购物小计，并在三个地方用到这个小计：算税费、算折扣、打印最终小票。如果把同一段算式手打三遍，不仅容易出错，以后只要改一个商品价格，就得把三处全部改一遍。",
      1: "<strong>变量</strong>（variable）用 <code>=</code> 给一个值起一个可重复使用的名字。写下 <code>price = 19.99</code> 之后，下面任何地方都可以直接写 <code>price</code>。",
      3: "<strong><code>=</code> 的含义（它不是数学里的等式）：</strong>在数学课上，<code>score = score + 15</code> 根本不成立。但在 Python 里，<code>=</code> 表示一个赋值动作：<em>先算出右边的结果，再把左边的名字指向这个新结果</em>。",
      4: "所以如果 <code>score</code> 原来是 <code>50</code>，运行 <code>score = score + 15</code> 会先算出 <code>65</code>，再把名字 <code>score</code> 改指到 <code>65</code>。因为更新变量非常常见，Python 提供了简写运算符：<code>score += 15</code> 等价于 <code>score = score + 15</code>（同理还有 <code>-=</code>、<code>*=</code>、<code>/=</code>）。赋值只在执行到那一行时发生一次——之后再修改变量，并不会回过头去重新计算之前赋过值的其他变量。",
      5: {
        question: "这段代码会打印什么？",
        options: ["20 20", "20 10", "10 10", "报错（Error）"],
        explanation: "执行 <code>b = a</code> 时，<code>b</code> 指向了当时的值 <code>10</code>。后面重新赋值 <code>a = 20</code> 只改变了 <code>a</code> 的指向，<code>b</code> 依然指向 <code>10</code>。"
      },
      7: "人可以凭上下文判断 <code>5</code> 是用来相加的数量，还是门牌号里的一个数字。计算机不会猜——它必须知道手里存的是<em>哪一种</em>值，才能决定哪些运算是合法的。",
      8: "比如，两个数字相加（<code>5 + 3</code>）得到 <code>8</code>，而两段文本相加（<code>\"5\" + \"3\"</code>）会把它们首尾拼成 <code>\"53\"</code>。把两段文本相乘没有意义，Python 会直接报错。",
      10: "Python 里的每个值都有自己的<strong>数据类型</strong>（data type）。下面 4 种核心类型你会反复用到，随时可以用 <code>type(x)</code> 查看任意值的类型：",
      11: {
        headers: ["类型", "英文全称", "示例", "用途"],
        rows: [
          ["int", "integer（整数）", "0, 42, -7", "任意大小的整数（不带小数点）"],
          ["float", "floating-point number（浮点数）", "3.14, -0.5, 1e6", "小数或科学计数法（小数点位置可“浮动”；1e6 = 1 × 10^6）"],
          ["str", "string（字符串）", "\"hello\", 'A-01'", "文本（用引号包起来的一“串”字符）"],
          ["bool", "boolean（布尔值，以 George Boole 命名）", "True, False", "表示是/否的逻辑值（首字母 T 和 F 必须大写）"]
        ]
      }
    },
    task: {
      title: "自由落体距离",
      prompt: "用变量计算自由落体距离 <code>d = 0.5 * g * t * t</code> 在两个不同时刻的值。",
      specs: [
        "设 <code>g = 9.8</code>、<code>t = 2</code>。计算 <code>d = 0.5 * g * t * t</code> 并打印 <code>d</code>。",
        "重新赋值 <code>t = 4</code>，重新计算 <code>d = 0.5 * g * t * t</code>，并打印新的 <code>d</code>。"
      ],
      hints: [
        "执行 <code>t = 4</code> 后，<code>d</code> 不会自动更新，必须再次执行 <code>d = 0.5 * g * t * t</code>。",
        "<pre>g = 9.8\nt = 2\nd = 0.5 * g * t * t\nprint(d)\n\nt = 4\nd = 0.5 * g * t * t\nprint(d)</pre>"
      ],
      explain: [
        "每条赋值语句都会在执行到该行时按当前变量值重新算一次结果。"
      ],
      testLabels: [
        "t=2 时落距 19.6 m，t=4 时落距 78.4 m"
      ]
    },
    variant: {
      title: "交换两个变量的值",
      prompt: "干净利落地交换两个变量的值，同时不丢失其中任何一个。",
      specs: [
        "初始设为 <code>first = \"Earth\"</code> 和 <code>second = \"Mars\"</code>。",
        "用 <code>first, second = second, first</code>（或借助临时变量）交换它们的值。",
        "分两行依次打印 <code>first</code> 和 <code>second</code>。"
      ],
      hints: [
        "在 <code>first, second = second, first</code> 中，Python 会先同时取出右边两个变量的值，再重新绑定到左边。"
      ],
      explain: [
        "同步赋值会先求值右边的 <code>second</code> 和 <code>first</code>，然后再一并更新左边的两个名字。"
      ],
      testLabels: [
        "交换后先输出 Mars，再输出 Earth"
      ]
    }
  },

  "1.3": {
    title: "算术运算符",
    pin: "<code>/</code> 浮点除 · <code>//</code> 向下取整除 · <code>%</code> 取余 · <code>**</code> 乘方 · <code>import math</code> → <code>math.sqrt(x)</code>, <code>math.pi</code>",
    body: {
      0: "加（<code>+</code>）、减（<code>-</code>）、乘（<code>*</code>）以及圆括号 <code>(...)</code> 的用法和数学里一致，同样遵循先乘除后加减、括号优先的运算顺序。乘方（幂运算）写作 <code>**</code>（例如 <code>3 ** 2</code> 等于 <code>9</code>）。",
      1: "Python 有两种除法符号，对应两种常见需求。有时你需要精确的小数商（<code>7 / 2</code> 得 <code>3.5</code>）；有时你想知道<em>一共能凑出多少个完整份</em>（比如 <code>135</code> 分钟里有 <code>2</code> 个整小时）——这时用<strong>向下取整除法</strong>（floor division，<code>//</code>）。",
      3: "和向下取整除法天生搭档的是<strong>取模运算</strong>（modulo，<code>%</code>），它给出<em>整除后剩下的余数</em>。配合使用：<code>135 // 60</code> 得到 <code>2</code> 个整小时，<code>135 % 60</code> 得到剩下的 <code>15</code> 分钟。取模也是判断整除的标准写法：如果 <code>n % 2</code> 等于 <code>0</code>，<code>n</code> 就是偶数。",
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
      prompt: "把一个总分钟数拆成整小时数和剩余分钟数。",
      specs: [
        "设 <code>total_minutes = 195</code>。",
        "计算 <code>hours = total_minutes // 60</code> 和 <code>minutes = total_minutes % 60</code>。",
        "第 1 行打印 <code>hours</code>，第 2 行打印 <code>minutes</code>。"
      ],
      hints: [
        "用 <code>// 60</code> 求整小时数，用 <code>% 60</code> 求剩余分钟数。",
        "<pre>total_minutes = 195\nhours = total_minutes // 60\nminutes = total_minutes % 60\nprint(hours)\nprint(minutes)</pre>"
      ],
      explain: [
        "<code>195 // 60</code> 得 <code>3</code>，<code>195 % 60</code> 得 <code>15</code>。"
      ],
      testLabels: [
        "195 分钟 -> 3 小时 15 分钟"
      ]
    },
    variant: {
      title: "整天数与剩余小时",
      prompt: "把 <code>100</code> 小时拆成完整的 24 小时整天数和剩余小时数。",
      specs: [
        "设 <code>total_hours = 100</code>。",
        "用 <code>//</code> 和 <code>%</code> 算出 <code>days</code> 与 <code>hours</code>，再分两行打印出来。"
      ],
      hints: [
        "用 <code>total_hours</code> 对 <code>24</code> 分别做 <code>//</code> 和 <code>%</code> 运算。"
      ],
      explain: [
        "<code>100 // 24</code> 得 <code>4</code> 个整天，余下 <code>4</code> 小时。"
      ],
      testLabels: [
        "100 小时 -> 4 天 4 小时"
      ]
    }
  },

  "1.4": {
    title: "用户输入与类型转换",
    pin: "<code>input()</code> 返回 <code>str</code> · 用 <code>int()</code> 或 <code>float()</code> 转换类型",
    body: {
      0: "到目前为止，程序里所有数值都是写死在代码中的，每次运行输出都一模一样。调用 <code>input()</code> 会让程序暂停并读取用户输入的一行内容，这样同一份程序就能处理任意数据。",
      1: "<strong>关键细节：</strong>键盘输入的一切字符都以文本形式到达程序，所以 <strong><code>input()</code> 返回的永远是 <code>str</code>（字符串）</strong>——即使用户输入的是 <code>42</code> 也一样。Python 不会替你猜 <code>\"007\"</code> 是数字还是编号。",
      3: {
        question: "既然 input() 返回的是文本，下面这段代码会打印什么？",
        explanation: "对两个字符串使用 <code>+</code> 会把字符直接拼成 <code>\"53\"</code>。要做数学计算，必须先把文本转换成数字。"
      },
      5: "把整数文本转成整数用 <code>int(...)</code>，小数文本转成浮点数用 <code>float(...)</code>，把数字转回文本用 <code>str(...)</code>。通常可以直接在读取输入的那一行顺手转换：<code>price = float(input())</code>。内置函数 <code>round(value, 2)</code> 可以把数值四舍五入到 2 位小数。",
      6: "点击<strong>运行</strong>带有 <code>input()</code> 的练习时，你既可以在<strong>输出</strong>面板里交互式逐行输入，也可以提前填在 <code>input():</code> 输入框里（多个输入用 <code>|</code> 隔开），方便反复重跑："
    },
    task: {
      title: "聚餐账单均摊",
      prompt: "读入餐费、小费百分比和用餐人数，打印每人应分摊的金额。",
      specs: [
        "按顺序读入三个输入：<code>bill</code>（float）、<code>tip_percent</code>（int）和 <code>people</code>（int）。",
        "计算总价 <code>total = bill * (1 + tip_percent / 100)</code>，再除以 <code>people</code>。",
        "用 <code>round(share, 2)</code> 把每人应付金额四舍五入到 2 位小数后打印。"
      ],
      hints: [
        "读入时立即转换类型：<code>bill = float(input())</code>、<code>tip_percent = int(input())</code>、<code>people = int(input())</code>。",
        "<pre>bill = float(input())\ntip_percent = int(input())\npeople = int(input())\ntotal = bill * (1 + tip_percent / 100)\nprint(round(total / people, 2))</pre>"
      ],
      explain: [
        "把输入的字符串转换成数值后，就可以正常进行算术计算。"
      ],
      testLabels: [
        "$80 加 15% 小费，4 人均摊",
        "$62.40 加 15% 小费，3 人均摊",
        "$120 加 18% 小费，5 人均摊"
      ]
    },
    variant: {
      title: "光的传播时间",
      prompt: "读入一段距离（单位：千米），打印光走完这段距离需要多少秒（光速 <code>c = 299792.458</code> km/s）。",
      specs: [
        "读入 <code>distance_km = float(input())</code>。",
        "除以 <code>299792.458</code>，四舍五入保留 2 位小数后打印。"
      ],
      hints: [
        "将 <code>distance_km</code> 除以 <code>299792.458</code>，再用 <code>round(..., 2)</code> 包起来。"
      ],
      explain: [
        "<code>float(input())</code> 既能处理整数距离，也能处理带小数的距离。"
      ],
      testLabels: [
        "地球到月球（384,400 km）",
        "地球到太阳（1 AU）"
      ]
    }
  },

  "1.5": {
    title: "F-String 与输出格式化",
    pin: "<code>f\"{val:.2f}\"</code>（固定小数位） · <code>f\"{val:,.1f}\"</code>（千位逗号）",
    body: {
      0: "用 <code>+</code> 把文本和变量拼在一起非常麻烦：每个数字都得先包一层 <code>str(...)</code>，还要手动补空格——否则写 <code>\"Total: \" + 13.5</code> 会直接触发 <code>TypeError</code> 崩溃。",
      1: "<strong>f-string</strong>（格式化字符串字面量）省去了这些麻烦：只要在左引号紧前面加一个 <code>f</code>，花括号 <code>{...}</code> 里的任何 Python 表达式都会先算出结果，再自动嵌入文本中。",
      3: "<code>round(13.5, 2)</code> 返回的是数值 <code>13.5</code>，末尾的零会被省掉；但收据上往往需要显示成 <code>$13.50</code>。在 f-string 的变量名后加上冒号和 <code>.2f</code>（即 <code>:.2f</code>）可以强制显示两位小数，而 <code>:,.1f</code> 还能加上千位分隔逗号：",
      6: "格式化只改变显示出来的文本样子，变量本身存储的数值依然保持完整精度。留意上面 <code>0.1 + 0.2</code> 末尾多出的微小尾数：计算机用<strong>二进制</strong>（base 2，只有 0 和 1）存小数，<code>0.1</code> 在二进制下是无限循环小数，就像十进制里的 <code>1/3 = 0.333...</code> 一样。格式化能让展示给人的数字干净整洁。"
    },
    task: {
      title: "收据单行格式化",
      prompt: "读入商品名称、单价和数量，按指定格式打印一行收据明细。",
      specs: [
        "读入 <code>item</code>（str）、<code>price</code>（float）和 <code>qty</code>（int）。",
        "计算 <code>total = price * qty</code>。",
        "原样打印：<code>&lt;qty&gt; x &lt;item&gt; = $&lt;total&gt;</code>，金额固定保留 2 位小数。"
      ],
      hints: [
        "把字面字符 <code>$</code> 直接放在 <code>{total:.2f}</code> 前面。",
        "<pre>item = input()\nprice = float(input())\nqty = int(input())\ntotal = price * qty\nprint(f\"{qty} x {item} = ${total:.2f}\")</pre>"
      ],
      explain: [
        "<code>:.2f</code> 会自动补齐末尾的零，让 <code>13.5</code> 显示为 <code>13.50</code>。"
      ],
      testLabels: [
        "3 杯 Espresso（单价 $4.50）",
        "2 本 Notebook（单价 $12）",
        "5 个 Apple（单价 $0.75）"
      ]
    },
    variant: {
      title: "平均速度报告",
      prompt: "读入一段行程的路程（km）和用时（小时），以 2 位小数打印平均速度。",
      specs: [
        "读入 <code>distance</code>（float）和 <code>hours</code>（float）。",
        "原样打印：<code>Average speed: &lt;speed&gt; km/h</code>（保留 2 位小数）。"
      ],
      hints: [
        "算出 <code>speed = distance / hours</code>，再用 <code>{speed:.2f}</code> 格式化打印。"
      ],
      explain: [
        "用 f-string 的格式说明符可以准确控制输出的小数位数。"
      ],
      testLabels: [
        "145 km 用时 2 h -> 72.50 km/h",
        "100 km 用时 3 h -> 33.33 km/h"
      ]
    }
  },

  "1.6": {
    title: "深空任务简报",
    pin: "<code>//</code> 整除商 · <code>%</code> 余数 · <code>f\"{val:.2f}\"</code>",
    body: {
      0: "把第 1 章的全部工具组合起来——<code>input()</code>、数值转换、算术运算（<code>/</code>、<code>//</code>、<code>%</code>）和 f-string——做一个小型<strong>深空任务简报</strong>生成器。",
      1: "给定目标天体、距离（单位：百万千米）和巡航速度（km/s），你的程序要算出总航行时间（拆成整天数和剩余小时数）以及单程无线电光速延迟。"
    },
    task: {
      title: "深空任务简报",
      prompt: "读入任务参数，打印一份格式工整的四行任务简报。",
      specs: [
        "按顺序读入三个输入：<code>target</code>（str）、<code>distance_mkm</code>（float，单位为百万千米）和 <code>speed_kms</code>（float，单位为 km/s）。",
        "把距离换算成千米：<code>distance_km = distance_mkm * 1_000_000</code>（Python 会忽略数字内部的下划线，让大数更易读）。",
        "计算总航行整小时数：<code>total_hours = int((distance_km / speed_kms) // 3600)</code>（因为浮点数做 <code>//</code> 仍返回浮点，用 <code>int()</code> 去掉末尾的 <code>.0</code>）。",
        "把 <code>total_hours</code> 拆成整天数和剩余小时：<code>days = total_hours // 24</code>、<code>hours = total_hours % 24</code>。",
        "计算单程无线电延迟（分钟）：<code>signal_min = (distance_km / 299792.458) / 60</code>。",
        "原样打印 4 行：<code>Mission: &lt;target&gt;</code>、<code>Distance: &lt;distance_mkm:.1f&gt; million km</code>、<code>Cruise time: &lt;days&gt; days, &lt;hours&gt; hours</code> 和 <code>Signal delay: &lt;signal_min:.2f&gt; min</code>。"
      ],
      hints: [
        "Python 允许在大数字里加下划线提高可读性：<code>1_000_000</code> 和 <code>1000000</code> 完全相等。",
        "先算 <code>total_seconds = distance_km / speed_kms</code>，再算 <code>total_hours = int(total_seconds // 3600)</code>，最后对 <code>total_hours</code> 用 <code>// 24</code> 和 <code>% 24</code> 拆分。",
        "<pre>target = input()\ndistance_mkm = float(input())\nspeed_kms = float(input())\n\ndistance_km = distance_mkm * 1_000_000\ntotal_hours = int((distance_km / speed_kms) // 3600)\ndays = total_hours // 24\nhours = total_hours % 24\nsignal_min = (distance_km / 299792.458) / 60</pre>"
      ],
      explain: [
        "组合使用 <code>//</code> 和 <code>%</code> 能把总小时数干净地拆成整天数和余下小时数。",
        "把距离除以光速（<code>299792.458</code> km/s）再除以 <code>60</code>，即得单程信号延迟的分钟数。"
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
      prompt: "读入一个圆的半径，打印它的面积和周长。",
      specs: [
        "用 <code>input()</code> 读入一个数并转换为 <code>float</code>。",
        "第 1 行：<code>Area: &lt;value&gt;</code>，面积公式为 πr<sup>2</sup>。",
        "第 2 行：<code>Circumference: &lt;value&gt;</code>，周长公式为 2πr。",
        "用 <code>math.pi</code> 表示 π，两个结果都精确显示 2 位小数。"
      ],
      hints: [
        "<code>input()</code> 返回的是文本，做算术前要先用 <code>float(...)</code> 转换。",
        "在第一行写 <code>import math</code>，并用 <code>r ** 2</code> 表示 r<sup>2</sup>。",
        "在 f-string 里用 <code>{area:.2f}</code> 把数字格式化为 2 位小数。"
      ],
      explain: [
        "<code>float(input())</code> 将输入的文本转换为浮点数。",
        "<code>:.2f</code> 只控制输出显示格式，内存中保存的数值仍保留完整精度。"
      ],
      testLabels: [
        "r = 5",
        "r = 1.5",
        "r = 0"
      ]
    },
    variant: {
      title: "秒数换算为时、分、秒",
      prompt: "读入一个整数秒数，把它拆成小时、分钟和秒。",
      specs: [
        "用 <code>input()</code> 读入一个整数秒数。",
        "按 <code>&lt;h&gt; h &lt;m&gt; min &lt;s&gt; s</code> 的格式打印一行，其中分钟和秒都小于 60。"
      ],
      hints: [
        "1 小时有 3600 秒，<code>total // 3600</code> 给出完整小时数。",
        "<code>total % 3600</code> 是扣掉整小时后剩下的秒数，再用同样的方法对 60 做 <code>//</code> 和 <code>%</code> 拆成分钟与秒。"
      ],
      explain: [
        "每次用 <code>//</code> 取出高一级的完整单位，再用对应的 <code>%</code> 把余数留给下一级更小的单位。"
      ],
      testLabels: [
        "3725 秒",
        "59 秒",
        "86399 秒",
        "7200 秒"
      ]
    }
  }
};
