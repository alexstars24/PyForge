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
      4: "报错位置指出哪一步失败了，起因可能更早。用下面能正常运行的例子来复现表格里的错误。",
      5: {
        headers: ["报错片段", "含义"],
        rows: [
          ["line 6, in <module>", "程序在这里调用函数。"],
          ["line 3, in last", "失败的操作发生在 last 函数里。"],
          ["IndexError: list index out of range", "要读取的位置不存在。"]
        ]
      },
      7: "这个版本能运行。在练习场中删掉第 2 行的 <code>- 1</code>。报错指向第 3 行，但错误的下标是在上一行算出来的。"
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
        "把 <code>\"Ada:92\"</code> 拆成两段后，下标 1 对应文本 <code>\"92\"</code>。转成整数才能往总和里加 92。",
        "再读到 80，总和变为 172，平均数为 86。空列表会让分母为零，所以提前返回。"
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
      3: "跟着下面三个值走一遍。<code>42</code> 可以转换。读到 <code>oops</code> 时，<code>int</code> 抛出 <code>ValueError</code>，于是跳过 <code>try</code> 剩余部分，进入匹配的 <code>except</code>。循环仍然会执行到 <code>7</code>。其他类型的异常需要对应的处理分支。",
      6: "转换出错后，哪些数据还会被处理？把 <code>try</code> 放在循环里，每项可以分别处理。下面反过来把循环放在 <code>try</code> 里面。<code>pass</code> 用来占位，让异常处理部分符合语法，本身不做任何事。",
      7: {
        question: "这段代码会输出什么？",
        explanation: "<code>pass</code> 表示不执行任何操作。异常处理结束后继续执行下方的代码。循环在已经退出的 <code>try</code> 块内，所以 <code>\"5\"</code> 没有被处理。"
      }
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
        "<code>\"six\"</code> 在转换时失败。<code>\"0\"</code> 能转换成功，但用作除数时才出错。",
        "异常类型区分了失败的步骤。转换成功且除数非零时，直接在 <code>try</code> 中返回商。"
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
        "对于 <code>[\"3\", \"x\", \"5\"]</code>，首次转换加入 3，第二次引发 <code>ValueError</code>，第三次仍能加入 5。",
        "异常处理在循环内部，只跳过出错的这一项，结果为 <code>[3, 5]</code>。"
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
      },
      8: "和列表一样，两个名字可以指向同一个实例。再调用一次类，即使初始值相同，也会创建另一个实例。",
      10: "<code>b.tick()</code> 修改的是 <code>a</code> 和 <code>b</code> 共用的对象，所以输出 <code>1 1 0</code>。把 <code>b = a</code> 换成 <code>b = Counter()</code>，第一个数就会改变。"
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
        "初始余额为 100。取 120 会在改变余额前返回 <code>False</code>，接着取 40 时余额仍是 100，取完剩 60。",
        "每个方法需要检查两件事：返回的布尔值，以及账户保存的余额。"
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
      explain: ["宽 3、高 5 时，面积为 15，周长为 16。", "两个方法读取同一组属性，返回计算结果，不改变矩形尺寸。"],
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
        "余量 20 时请求消耗 25 会失败，仍剩 20。容量为 100 时再补给 90，最终得到 100 而非 110。",
        "<code>burn</code> 拒绝无法执行的请求，<code>refuel</code> 只补到容量上限。调用 <code>__str__</code> 时读取的是更新后的数值。"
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
        "第一轮骑士把对方生命值从 30 降至 15，自己受到 10 点伤害。第二轮对方还没行动，生命值就到了零。",
        "辅助函数的第一个参数是行动方。两次行动之间检查生命值，就不会让落败方继续行动。回合上限则处理无法分出胜负的情况。"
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
        "<code>\"4,bad,8\"</code> 中只有 4 和 8 进入列表。分母是两个有效项，所以平均数为 6。",
        "空列表没有平均数。用 <code>None</code> 可以区分无有效数据和平均数恰好为零。"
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
        "<code>(3, 4)</code> 的长度是 5。加上 <code>(1, -2)</code> 得到坐标 <code>(4, 2)</code>。",
        "<code>add</code> 创建新向量，原来两个向量的坐标不变。<code>__str__</code> 把格式化后的文本返回给调用者。"
      ],
      testLabels: [
        "(3, 4) 的模长",
        "add 返回新向量且不改动原向量",
        "str() 格式化输出"
      ]
    }
  }
};
