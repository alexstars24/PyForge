/* Chapter 7: Errors & Basic Classes — Simplified Chinese Overlay (Lessons 7.1–7.6) */

export const ZH_CH7 = {
  "7.1": {
    title: "读懂报错信息（Traceback）与调试",
    body: {
      0: "回溯信息记录了程序出错前经过的调用。例如 <code>int(\"blue\")</code> 的语法正确，但实际运行时无法完成转换，错误类型是 <code>ValueError</code>。",
      1: "从底部往上看。最后一行给出异常类型和原因。往上找自己代码中的文件名和行号，就能找到出错的位置。下面是几种常见的异常：",
      2: {
        headers: ["异常类型", "含义"],
        rows: [
          ["NameError", "变量名或函数名未定义，或拼写有误"],
          ["TypeError", "运算使用了不兼容的类型（如 str + int 或 None + 1）"],
          ["ValueError", "类型正确但取值无效（如 int('abc')）"],
          ["IndexError / KeyError", "列表下标越界，或字典中不存在该键"],
          ["ZeroDivisionError", "除以零或对零取模"]
        ]
      },
      4: "如果最后一行写着 <code>IndexError: list index out of range</code>，而出错的代码是 <code>colors[2]</code>，说明程序想读取第三项。当时列表中到底有几项？点击“检查”，看看练习中的函数首先遇到了什么错误。"
    },
    task: {
      title: "修复 average_scores 中的三个 Bug",
      prompt: "修复给出的函数，让它能算出全班平均分。",
      specs: [
        "<code>average_scores(entries)</code> 接收一个字符串列表，每项格式为 <code>姓名:分数</code>，分数是整数。",
        "返回平均分，舍入到小数点后两位。空列表返回 <code>0.0</code>。"
      ],
      syntaxNote: "<code>split</code> 返回字符串列表，下标从零开始。",
      hints: ["一条记录拆开后有几项？", "刚拆开的分数是什么类型？"],
      explain: [
        "每次从最底行读起，就能按顺序精准定位 <code>IndexError</code>、<code>TypeError</code> 和 <code>ZeroDivisionError</code>。"
      ],
      testLabels: [
        "两条记录 -> 86.0",
        "三条记录 -> 84.33",
        "空列表 -> 0.0"
      ]
    }
  },

  "7.2": {
    title: "用 try / except 捕获异常",
    body: {
      0: "你可以掌控自己的代码逻辑，却无法控制外部输入——用户可能在需要填数字的地方输入 <code>\"ten\"</code>，或者表格里混进一行空数据。如果不加处理，一条脏数据就会让整个程序直接崩溃。",
      1: "把可能出错的语句放进 <strong><code>try / except</code></strong>，相当于告诉 Python：“先试着运行这段代码；如果触发了这里指定的异常，就跳到恢复分支继续处理，不要崩溃。”",
      3: "跟着下面三个值走一遍。<code>42</code> 可以转换。读到 <code>oops</code> 时，<code>int</code> 抛出 <code>ValueError</code>，于是跳过 <code>try</code> 剩余部分，进入匹配的 <code>except</code>。循环仍然会执行到 <code>7</code>。其他类型的异常需要对应的处理分支。"
    },
    task: {
      title: "安全的字符串除法",
      prompt: "计算器收到两个用文字表示的数。返回第一个数除以第二个数的结果，或相应的错误信息。",
      specs: [
        "<code>safe_divide(a_str, b_str)</code> 在两个数都有效且除数非零时返回商，舍入到小数点后四位。",
        "任一字符串不是数字时返回 <code>\"invalid number\"</code>。两个数都有效但除数是零时返回 <code>\"division by zero\"</code>。"
      ],
      syntaxNote: "转换失败后会跳过 <code>try</code> 的剩余语句，转去执行对应的 <code>except</code> 分支。",
      hints: ["用 <code>\"bad\"</code> 除以 <code>\"0\"</code> 时，应该报告数字无效还是除数为零？"],
      explain: [
        "分开写不同的 <code>except</code> 分支，可以让函数针对每种失败原因返回明确、对应的提示信息。"
      ],
      testLabels: [
        "10 / 4 -> 2.5",
        "1 / 3 -> 0.3333",
        "除以零",
        "分子格式无效",
        "分母格式无效"
      ]
    },
    variant: {
      title: "解析有效整数",
      prompt: "哪些字符串表示整数？",
      specs: [
        "<code>parse_ints(items)</code> 接收字符串列表，按原顺序返回其中有效的整数，保留重复项。",
        "允许正负号和首尾空格。跳过空字符串、单词和 <code>\"4.0\"</code> 这样的小数写法。"
      ],
      syntaxNote: "转换失败后会跳过 <code>try</code> 的剩余语句，转去执行对应的 <code>except</code> 分支。",
      hints: [
        "遇到一个无效项后，后面的有效项还应该出现吗？"
      ],
      explain: [
        "捕获 <code>ValueError</code> 能让合法整数顺利入表，同时安全跳过无法转换的字符串。"
      ],
      testLabels: [
        "有效项与无效项混杂",
        "全部无效 -> []"
      ]
    }
  },

  "7.3": {
    title: "类、__init__ 与 self",
    body: {
      0: "假设你要同时管理五个银行账户或五个太空探测器，每个对象都有自己的数据（名称、燃料）和规则（燃料不能降到零以下）。如果只靠零散的字典和外部函数到处读写，随便一段代码都可能破坏这些规则。",
      1: "你已经用过 <code>str</code>、<code>list</code> 这类内置类型，它们都把数据和操作方法打包在一起。用 <strong><code>class</code></strong> 可以定义自己的数据类型，将对象的数据（<strong>属性，attribute</strong>）和专属函数（<strong>方法，method</strong>）封装成一个整体；用这个类创建出来的具体对象称为<strong>实例（instance）</strong>。",
      3: "调用 <code>Probe(\"Voyager\", 80)</code> 时会创建一个对象。Python 把这个对象作为 <code>self</code> 传给 <code>__init__</code>，后面跟着 <code>\"Voyager\"</code> 和 <code>80</code>。在 <code>self.fuel = fuel</code> 中，右侧是传入的值，左侧则把这个值保存到这台探测器上。",
      6: {
        question: "如果接着执行 p1.fuel -= 30，此时 p2.fuel 的值是多少？",
        options: ["20", "50", "80", "报错"],
        explanation: "每个实例都在各自的 <code>self</code> 上保存独立的属性。修改 <code>p1.fuel</code> 不会影响 <code>p2.fuel</code>，它依然是 <code>50</code>。"
      }
    },
    task: {
      title: "BankAccount 银行账户类",
      prompt: "创建一个能存取款、不能透支的账户。",
      specs: [
        "<code>BankAccount(owner, balance=0)</code> 创建账户，可以读取 <code>owner</code> 和 <code>balance</code> 两个属性。",
        "<code>deposit(amount)</code> 只接受正数。<code>withdraw(amount)</code> 只接受不超过当前余额的正数。",
        "成功时更新余额并返回 <code>True</code>。失败时返回 <code>False</code>，余额保持不变。"
      ],
      syntaxNote: "调用时先创建一盏灯，再读取它的标签。Python 会自动传入 <code>self</code>。",
      hints: ["取款失败后，余额应该是多少？"],
      explain: [
        "把校验逻辑放进 <code>deposit</code> 和 <code>withdraw</code> 内部，就能保证账户余额永远不会变成负数。"
      ],
      testLabels: [
        "存款与合法取款",
        "拒绝透支与非正数存款",
        "两个账户相互独立"
      ]
    },
    variant: {
      title: "Rectangle 矩形类",
      prompt: "创建一个可以分别查询面积和周长的矩形对象。",
      specs: [
        "<code>Rectangle(width, height)</code> 把两条边长保存在 <code>width</code> 和 <code>height</code> 属性中。",
        "<code>area()</code> 返回面积，<code>perimeter()</code> 返回四条边的总长度。"
      ],
      syntaxNote: "调用时先创建一盏灯，再读取它的标签。Python 会自动传入 <code>self</code>。",
      hints: [
        "两个不同尺寸的矩形应该共用同一对边长吗？"
      ],
      explain: [
        "方法通过 <code>self</code> 读取当前实例保存的宽和高。"
      ],
      testLabels: [
        "3 x 4 -> 面积 12，周长 14",
        "2.5 x 4 -> 面积 10.0，周长 13.0"
      ]
    }
  },

  "7.4": {
    title: "方法、对象交互与 __str__",
    body: {
      0: "<code>print(battery)</code> 应该显示什么？默认情况下你可能只看到类型名和标识符。定义 <code>__str__(self)</code> 并返回一段可读文字，就能决定 <code>str(battery)</code> 和 <code>print(battery)</code> 展示的内容。",
      2: "调用 <code>a.transfer_to(b, 30)</code> 时，Python 自动把 <code>a</code> 作为 <code>self</code> 传入，后两个参数分别接收 <code>b</code> 和 <code>30</code>。所以一次调用就能改变两块电池的电量。",
      5: "注意一个常见错误：<code>__str__</code> 必须<strong>返回（<code>return</code>）</strong>一个字符串，而不是在里面调用 <code>print()</code>。看看下面两个对象交互时会输出什么：",
      6: {
        question: "这段代码会打印什么？",
        options: ["Box(7) Box(7)", "Box(10) Box(7)", "Box(7) Box(4)", "报错"],
        explanation: "<code>x.give(y, 3)</code> 从 <code>x.n</code> 减掉 3（10 → 7）并给 <code>y.n</code> 加上 3（4 → 7），然后 <code>print</code> 分别调用两者的 <code>__str__</code>。"
      }
    },
    task: {
      title: "轨道探测器类 SpaceProbe",
      prompt: "记录探测器的燃料余量，并显示当前状态。",
      specs: [
        "<code>SpaceProbe(name, fuel, max_fuel=100)</code> 保存这三个属性。消耗和补充的数量均为非负数。",
        "<code>burn(amount)</code> 在燃料足够时扣除相应数量并返回 <code>True</code>，否则返回 <code>False</code> 且余量不变。",
        "<code>refuel(amount)</code> 补充燃料，最多加到容量上限。<code>str(probe)</code> 显示 <code>&lt;名称&gt; (&lt;余量&gt;/&lt;容量&gt; fuel)</code>。"
      ],
      syntaxNote: "<code>print</code> 会显示 <code>__str__</code> 返回的字符串，这里是 <code>Seat 8</code>。",
      hints: ["燃料不足、消耗失败后，状态应该显示什么？"],
      explain: [
        "<code>min(self.max_fuel, self.fuel + amount)</code> 用一行代码就确保燃料不会超过油箱容量。"
      ],
      testLabels: [
        "点火消耗与 __str__ 输出",
        "拒绝超出剩余燃料的点火",
        "加注燃料不超过 max_fuel"
      ]
    }
  },

  "7.5": {
    title: "回合制战斗模拟器",
    body: {
      0: "一次行动属于一个角色。一回合从先手行动时开始，后手还在场才有机会行动。计算回合数时，这两个概念要分清。",
      1: "这个例子里双方都不会恢复。Knight 初始生命值 50，每次造成 15 点伤害。Goblin 初始生命值 30，每次造成 10 点伤害。为什么第二回合只有一次行动？",
      2: {
        headers: ["回合", "f1（Knight）行动", "f2（Goblin）行动", "回合结束时状态"],
        rows: [
          ["1", "攻击 Goblin (-15)", "攻击 Knight (-10)", "Knight 40, Goblin 15"],
          ["2", "攻击 Goblin (-15)", "（跳过 — 0 HP）", "返回 ('Knight', 2)"]
        ]
      }
    },
    task: {
      title: "Fighter 类与战斗模拟器",
      prompt: "模拟一场回合制对决，报告赢家和回合数。",
      specs: [
        "<code>Fighter(name, max_hp, attack, heal_amount)</code> 保存这四个属性。生命值 <code>hp</code> 初始为 <code>max_hp</code>。<code>is_alive()</code> 返回生命值是否大于零。",
        "<code>hit(other)</code> 使对方失去 <code>attack</code> 点生命值，最低为零。<code>heal()</code> 恢复 <code>heal_amount</code> 点生命值，最高不超过上限。",
        "在 <code>run_battle(f1, f2)</code> 中，每回合 <code>f1</code> 先行动，<code>f2</code> 还活着才行动。生命值不超过上限的 25% 且恢复量为正时选择恢复，否则攻击。",
        "一方生命值归零时立即返回 <code>(胜者姓名, 回合数)</code>，包含本回合。100 回合后双方都存活则返回 <code>(\"Draw\", 100)</code>。"
      ],
      syntaxNote: "在 <code>a.greet(b)</code> 中，<code>self</code> 是 <code>a</code>，<code>other</code> 是 <code>b</code>。",
      hints: ["回合中的第一次行动就结束了对决，还会发生什么？", "生命值刚好剩四分之一时，该做哪种动作？"],
      explain: [
        "把每位战士的生命值、攻击和治疗规则都封装在 <code>Fighter</code> 类里，能让 <code>run_battle</code> 的主流程保持短小清晰。",
        "设置 100 回合上限可以防止两个高治疗角色陷入死循环。"
      ],
      testLabels: [
        "hit() 将 HP 下限卡在 0 且更新 is_alive()",
        "heal() 不超过 max_hp 上限",
        "Knight 两回合击败 Goblin（无治疗）",
        "治疗型角色耗赢高攻脆皮",
        "势均力敌在第 100 回合判定平局 -> Draw"
      ]
    }
  },

  "7.6": {
    title: "第 7 章复习",
    body: {},
    task: {
      title: "计算有效读数的平均值",
      prompt: "一条传感器记录中混有数字和损坏的内容。有效数字的平均值是多少？",
      specs: [
        "<code>parse_average(text)</code> 接收一个用逗号分隔的字符串。空项和不能表示数值的项不参与计算。",
        "返回平均值，不舍入。没有有效数字时返回 <code>None</code>。"
      ],
      syntaxNote: "转换失败后会跳过 <code>try</code> 的剩余语句，转去执行对应的 <code>except</code> 分支。",
      hints: ["<code>4,,8</code> 中有几项参与平均值的计算？"],
      explain: [
        "只捕获 <code>ValueError</code> 可以确保其他真正的代码错误（比如变量名拼写错误）仍然暴露出来，不会被异常分支掩盖。"
      ],
      testLabels: [
        "含一条损坏数据",
        "小数与负数",
        "全部无效",
        "空文本"
      ]
    },
    variant: {
      title: "Vector2 二维向量类",
      prompt: "用一个对象表示二维向量，支持求长度和向量相加。",
      specs: [
        "<code>Vector2(x, y)</code> 保存坐标 <code>x</code> 和 <code>y</code>。<code>length()</code> 返回 √(x² + y²)。",
        "<code>add(other)</code> 返回一个新向量，坐标是对应分量之和。两个原向量保持不变。",
        "<code>str(v)</code> 显示 <code>(x, y)</code>，逗号后有一个空格。"
      ],
      syntaxNote: "<code>print</code> 会显示 <code>__str__</code> 返回的字符串，这里是 <code>Seat 8</code>。",
      hints: ["两个向量相加后，原向量的坐标应该怎样？"],
      explain: [
        "让 <code>add</code> 返回新对象可以保持 <code>a</code> 和 <code>b</code> 不变，就像计算 <code>a + b</code> 不会改变原本的两个数一样。"
      ],
      testLabels: [
        "(3, 4) 的模长",
        "add 返回新向量且不改动原向量",
        "str() 格式化输出"
      ]
    }
  }
};
