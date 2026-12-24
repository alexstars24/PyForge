/* Chapter 7: Errors & Basic Classes — Simplified Chinese Overlay (Lessons 7.1–7.6) */

export const ZH_CH7 = {
  "7.1": {
    "title": "读懂报错信息（Traceback）与调试",
    "body": {
      "0": "程序等着你输入数字，你却输入了 <code>\"blue\"</code>。假设中间调用了三个函数，究竟是哪一个在尝试 <code>int(\"blue\")</code>？Python 会把通向错误的调用过程列出来，这就是回溯信息（traceback）。这里写法合法，但值无法转换，Python 把这种错误叫作 <code>ValueError</code>。",
      "1": "从底部往上看。最后一行给出异常类型和原因。往上找自己代码中的文件名和行号，就能找到出错的位置。下面是几种常见的异常：",
      "2": {
        "headers": [
          "异常类型",
          "含义"
        ],
        "rows": [
          [
            "NameError",
            "变量名或函数名未定义，或拼写有误"
          ],
          [
            "TypeError",
            "运算使用了不兼容的类型（如 str + int 或 None + 1）"
          ],
          [
            "ValueError",
            "类型正确但取值无效（如 int('abc')）"
          ],
          [
            "IndexError / KeyError",
            "列表下标越界，或字典中不存在该键"
          ],
          [
            "ZeroDivisionError",
            "除以零或对零取模"
          ]
        ]
      },
      "4": "先运行下面这段正常工作的代码。然后点<strong>试一试</strong>，在演练场里删掉第 2 行的 <code>- 1</code>，触发一次 <code>IndexError</code>：",
      "6": "删掉 <code>- 1</code> 后，<code>index</code> 变成了 <code>2</code>——但 <code>colors</code> 只有下标 <code>0</code> 和 <code>1</code>。注意报错定位在第 3 行（<code>items[2]</code> 越界），而真正引入 bug 的是上一行：",
      "7": {
        "headers": [
          "报错片段",
          "含义"
        ],
        "rows": [
          [
            "line 6, in <module>",
            "程序在这里调用函数。"
          ],
          [
            "line 3, in last",
            "失败的操作发生在 last 函数里。"
          ],
          [
            "IndexError: list index out of range",
            "要读取的位置不存在。"
          ]
        ]
      }
    },
    "task": {
      "title": "修复 average_scores 中的三个 Bug",
      "prompt": "修复给出的函数，让它能算出全班平均分。",
      "specs": [
        "<code>average_scores(entries)</code> 接收一个字符串列表，每项格式为 <code>姓名:分数</code>，分数是整数。",
        "返回平均分，舍入到小数点后两位。空列表返回 <code>0.0</code>。"
      ],
      "syntaxNote": "<code>split</code> 返回字符串列表，下标从零开始。",
      "reflection": [
        "为什么报错的行不一定是该改的行？",
        "前一行可能算出了错误的索引，直到后一行真的去取值时才出错。"
      ],
      "hints": [
        "Bug 1 & 2：<code>entry.split(\":\")</code> 拆出两项，下标是 <code>0</code> 和 <code>1</code>（不是 <code>2</code>），且 <code>parts[1]</code> 是字符串，需要 <code>int(...)</code> 转换。",
        "Bug 3：除以 <code>len(entries)</code> 前先判断列表为空，直接返回 <code>0.0</code>，避免 <code>ZeroDivisionError</code>。"
      ],
      "explain": [
        "把 <code>\"Ada:92\"</code> 拆成两段后，下标 1 对应文本 <code>\"92\"</code>。转成整数才能往总和里加 92。",
        "再读到 80，总和变为 172，平均数为 86。空列表会让分母为零，所以提前返回。"
      ],
      "testLabels": [
        "两条记录 -> 86.0",
        "三条记录 -> 84.33",
        "空列表 -> 0.0"
      ]
    }
  },
  "7.2": {
    "title": "用 try / except 捕获异常",
    "body": {
      "0": "刚才我们靠回溯找到了失败的转换。但一长串成绩中只有一行写成了 <code>\"ten\"</code>，难道后面的成绩就都不读了吗？",
      "1": "<code>try</code> 标出要尝试执行的代码。<code>except ValueError</code> 说明遇到这种错误时改做什么。先看一条记录。",
      "2": {
        "title": "用 try / except 捕获异常",
        "items": [
          [
            "try:",
            "正常执行里面的代码；一旦报错就跳过 try 剩下的行。"
          ],
          [
            "except ErrorType:",
            "明确写出要捕获的异常类型，避免掩盖其他无关错误。"
          ]
        ]
      },
      "4": "<code>except</code> 和 <code>try</code> 对齐。缩进表示哪些语句归它们管。<code>\"ten\"</code> 转换失败，赋值还没完成就跳过了 <code>print(n)</code>。换成 <code>\"10\"</code>，会输出 10，跳过错误处理。不论哪条路径，最后都会输出 <code>Done</code>，因为最后一行已经退回到两个代码块之外。",
      "6": "如果想跳过无效数据、继续处理后面的条目，就把 <code>try / except</code> 写在循环<em>里面</em>：",
      "8": "<code>\"42\"</code> 正常转换并打印；遇到 <code>\"oops\"</code> 时，<code>int(raw)</code> 抛出 <code>ValueError</code>，Python 跳过第 4 行并进入 <code>except</code>。因为 <code>try / except</code> 在循环内部，循环随后继续处理 <code>\"7\"</code>。",
      "10": "转换出错后，哪些数据还会被处理？把 <code>try</code> 放在循环里，每项可以分别处理。下面反过来把循环放进了 <code>try</code> <em>里面</em>。<code>pass</code> 用来占位，让异常处理块符合语法，本身不做任何事。",
      "11": {
        "question": "这段代码会输出什么？",
        "explanation": "结果是 <code>[3]</code>。第一项 3 追加成功，接着 <code>int(\"x\")</code> 报错，Python 直接跳出整个循环进入 <code>except</code>，根本不会再处理 <code>\"5\"</code>。处理完异常不会回到出错那一行继续循环。"
      }
    },
    "task": {
      "title": "安全的字符串除法",
      "prompt": "编写 safe_divide(a_str, b_str)，对两个数字字符串做除法并在出错时返回明确的提示文本。",
      "specs": [
        "把 <code>a_str</code> 和 <code>b_str</code> 转成浮点数；只要任一个转换失败，返回 <code>\"invalid number\"</code>。",
        "若两个都有效但除数为 <code>0</code>，返回 <code>\"division by zero\"</code>；否则返回 <code>a / b</code> 舍入到小数点后 4 位的结果。"
      ],
      "syntaxNote": "<code>int(\"unknown\")</code> 在给 <code>age</code> 赋值前就失败了。Python 跳过 <code>print(age)</code>，转去执行 <code>except ValueError</code>。把 <code>\"unknown\"</code> 换成 <code>\"12\"</code>，就只会输出 12。",
      "reflection": [
        "除数是 <code>\"0\"</code> 和 <code>\"zero\"</code> 时，问题一样吗？",
        "不一样。前者转换成功，除法才出错。后者没到除法就已经转换失败了。"
      ],
      "hints": [
        "把两次 <code>float(...)</code> 转换和除法放进 <code>try:</code>，用 <code>except ValueError:</code> 返回 <code>\"invalid number\"</code>，用 <code>except ZeroDivisionError:</code> 返回 <code>\"division by zero\"</code>。"
      ],
      "explain": [
        "<code>\"six\"</code> 在转换时失败。<code>\"0\"</code> 能转换成功，但用作除数时才出错。",
        "异常类型区分了失败的步骤。转换成功且除数非零时，直接在 <code>try</code> 中返回商。"
      ],
      "testLabels": [
        "10 / 4 -> 2.5",
        "1 / 3 -> 0.3333",
        "除以零",
        "分子格式无效",
        "分母格式无效"
      ]
    },
    "variant": {
      "title": "解析有效整数",
      "prompt": "哪些字符串表示整数？",
      "specs": [
        "<code>parse_ints(items)</code> 接收字符串列表，按原顺序返回其中有效的整数，保留重复项。",
        "允许正负号和首尾空格。跳过空字符串、单词和 <code>\"4.0\"</code> 这样的小数写法。"
      ],
      "syntaxNote": "<code>int(\"unknown\")</code> 在给 <code>age</code> 赋值前就失败了。Python 跳过 <code>print(age)</code>，转去执行 <code>except ValueError</code>。把 <code>\"unknown\"</code> 换成 <code>\"12\"</code>，就只会输出 12。",
      "hints": [
        "把 <code>try / except ValueError</code> 写在 <code>for</code> 循环<em>内部</em>，这样跳过无效项后循环会继续处理后面的元素。"
      ],
      "explain": [
        "对于 <code>[\"3\", \"x\", \"5\"]</code>，首次转换加入 3，第二次引发 <code>ValueError</code>，第三次仍能加入 5。",
        "异常处理在循环内部，只跳过出错的这一项，结果为 <code>[3, 5]</code>。"
      ],
      "testLabels": [
        "有效项与无效项混杂",
        "全部无效 -> []"
      ]
    }
  },
  "7.3": {
    "title": "类、__init__ 与 self",
    "body": {
      "0": "两艘探测器各有名字，但我们希望用同一种方式创建它们。类（class）定义一种新类型，这里叫 <code>Probe</code>。用这个类创建出来的每一艘具体的探测器，都叫这个类的一个实例（instance）。",
      "1": "<code>class Probe:</code> 开始定义类。往里缩进一级定义的函数叫方法。特殊方法 <code>__init__</code>（两边各两个下划线）负责给新实例设置初始值。方法里的指令还要再缩进一级。",
      "2": {
        "title": "定义类、__init__ 与方法",
        "items": [
          [
            "class Name:",
            "类名通常采用首字母大写的驼峰写法（如 Probe、BankAccount）。"
          ],
          [
            "__init__(self, ...)",
            "两边各两个下划线，在创建新对象时设置初始属性。"
          ],
          [
            "self",
            "指代当前正在创建或调用方法的那个具体对象，由 Python 自动传入。"
          ]
        ]
      },
      "4": "执行 <code>Probe(\"Voyager\")</code> 时，Python 自动把新对象交给 <code>self</code>，把 <code>\"Voyager\"</code> 交给 <code>name</code>。<code>p</code> 指向这个新对象。<code>p.name</code> 的点号表示读取这个对象保存的名字，所以输出 <code>Voyager</code>。",
      "6": "一个类可以在 <code>self</code> 上保存任意多个属性；每次调用 <code>Probe(...)</code> 都会创建一个完全独立的新对象，各自保存自己的数据：",
      "8": "执行 <code>Probe(\"Voyager\", 80)</code> 时，Python 把新对象交给 <code>self</code>，把 <code>\"Voyager\"</code> 交给 <code>name</code>，把 <code>80</code> 交给 <code>fuel</code>。在 <code>self.name = name</code> 中，右边是本次调用的临时参数，左边则把它持久保存在这台对象上，因此 <code>p1</code> 和 <code>p2</code> 互不干扰。",
      "10": "两艘探测器的初始燃料不同。先看每个点号左边的名字。减法改的是哪一艘的燃料？最后一行问的又是哪一艘？",
      "11": {
        "question": "如果接着执行 p1.fuel -= 30，此时 p2.fuel 的值是多少？",
        "options": [
          "20",
          "50",
          "80",
          "报错"
        ],
        "explanation": "只有第一艘变了。现在两艘刚好都是 50，反而看不出区别。到演练场把减去的量改成 10，一起打印 <code>p1.fuel, p2.fuel</code>，会看到 <code>70 50</code>。"
      },
      "13": "和列表一样，两个名字可以指向同一个实例。再调用一次类，即使初始值相同，也会创建另一个实例。",
      "15": "<code>b.tick()</code> 修改的是 <code>a</code> 和 <code>b</code> 共用的对象，所以输出 <code>1 1 0</code>。把 <code>b = a</code> 换成 <code>b = Counter()</code>，第一个数就会改变。"
    },
    "task": {
      "title": "BankAccount 银行账户类",
      "prompt": "编写 BankAccount 类，支持存款与取款，并拒绝透支。",
      "specs": [
        "<code>BankAccount(owner, balance=0)</code>：保存 <code>self.owner</code> 和 <code>self.balance</code>。",
        "<code>deposit(amount)</code>：若 <code>amount &gt; 0</code>，加到 <code>balance</code> 并返回 <code>True</code>；否则余额不变并返回 <code>False</code>。",
        "<code>withdraw(amount)</code>：若 <code>0 &lt; amount &lt;= self.balance</code>，从余额扣除并返回 <code>True</code>；否则余额不变并返回 <code>False</code>。"
      ],
      "syntaxNote": "<code>lamp = Lamp(\"red\")</code> 创建对象并保存颜色。调用 <code>lamp.label()</code> 时，点号前的对象自动传给 <code>self</code>，所以括号里不用再写参数。方法返回颜色，再由 <code>print</code> 显示。",
      "reflection": [
        "两个账户初始余额相同，后来也会一起变化吗？",
        "不会。金额相同不代表两次独立创建的账户是同一个对象。"
      ],
      "hints": [
        "两个方法都先校验金额：存款 <code>amount &lt;= 0</code> 或取款 <code>amount &lt;= 0 or amount &gt; self.balance</code> 时，直接返回 <code>False</code>，不要修改 <code>self.balance</code>。"
      ],
      "explain": [
        "初始余额为 100。取 120 会在改变余额前返回 <code>False</code>，接着取 40 时余额仍是 100，取完剩 60。",
        "每个方法需要检查两件事：返回的布尔值，以及账户保存的余额。"
      ],
      "testLabels": [
        "存款与合法取款",
        "拒绝透支与非正数存款",
        "两个账户相互独立"
      ]
    },
    "variant": {
      "title": "Rectangle 矩形类",
      "prompt": "创建一个可以分别查询面积和周长的矩形对象。",
      "specs": [
        "<code>Rectangle(width, height)</code> 把两条边长保存在 <code>width</code> 和 <code>height</code> 属性中。",
        "<code>area()</code> 返回面积，<code>perimeter()</code> 返回四条边的总长度。"
      ],
      "syntaxNote": "<code>lamp = Lamp(\"red\")</code> 创建对象并保存颜色。调用 <code>lamp.label()</code> 时，点号前的对象自动传给 <code>self</code>，所以括号里不用再写参数。方法返回颜色，再由 <code>print</code> 显示。",
      "hints": [
        "在 <code>__init__</code> 里保存 <code>self.width</code> 和 <code>self.height</code>，再分别在 <code>area</code> 和 <code>perimeter</code> 里计算面积和周长并返回。"
      ],
      "explain": [
        "宽 3、高 5 时，面积为 15，周长为 16。",
        "两个方法读取同一组属性，返回计算结果，不改变矩形尺寸。"
      ],
      "testLabels": [
        "3 x 4 -> 面积 12，周长 14",
        "2.5 x 4 -> 面积 10.0，周长 13.0"
      ]
    }
  },
  "7.4": {
    "title": "方法、对象交互与 __str__",
    "body": {
      "0": "<code>print(battery)</code> 应该显示什么？默认情况下你可能只看到类型名和标识符。定义 <code>__str__(self)</code> 并返回一段可读文字，就能决定 <code>str(battery)</code> 和 <code>print(battery)</code> 展示的内容。",
      "1": {
        "title": "用 __str__ 自定义显示文本",
        "items": [
          [
            "__str__(self)",
            "在调用 str(obj) 或 print(obj) 时由 Python 自动调用。"
          ],
          [
            "return ...",
            "必须返回格式化好的字符串，不要在 __str__ 里面写 print()。"
          ]
        ]
      },
      "3": "<code>str(b)</code> 向电池对象要一段文字。<code>__str__</code> 拼出 <code>\"80%\"</code> 并交还给调用处。到最后一行才会显示 <code>Charge: 80%</code>。如果方法只打印而不返回，交回去的就是 <code>None</code>，不是这里必须返回的字符串。",
      "5": "调用 <code>a.transfer_to(b, 30)</code> 时，Python 自动把 <code>a</code> 作为 <code>self</code> 传入，后两个参数分别接收 <code>b</code> 和 <code>30</code>。所以一次调用就能改变两块电池的电量。",
      "7": "<code>min(80, 30)</code> 取较小的 30。Main 减去 30 剩 50，Backup 加上这 30 也变成 50。最后一行分别取两个对象的文字，显示 <code>Main: 50% | Backup: 50%</code>。",
      "9": "注意一个常见错误：<code>__str__</code> 必须<strong>返回（<code>return</code>）</strong>一个字符串，而不是在里面调用 <code>print()</code>。看看下面两个对象交互时会输出什么：",
      "10": {
        "question": "这段代码会打印什么？",
        "options": [
          "Box(7) Box(7)",
          "Box(10) Box(7)",
          "Box(7) Box(4)",
          "报错"
        ],
        "explanation": "<code>x.give(y, 3)</code> 从 <code>x.n</code> 减掉 3（10 → 7）并给 <code>y.n</code> 加上 3（4 → 7），然后 <code>print</code> 分别调用两者的 <code>__str__</code>。"
      }
    },
    "task": {
      "title": "轨道探测器类 SpaceProbe",
      "prompt": "编写 SpaceProbe 类，管理燃料余量并格式化状态字符串。",
      "specs": [
        "<code>SpaceProbe(name, fuel, max_fuel=100)</code>：保存 <code>self.name</code>、<code>self.fuel</code> 和 <code>self.max_fuel</code>（传入方法的数量均 <code>&gt;= 0</code>）。",
        "<code>burn(amount)</code>：若 <code>amount &lt;= self.fuel</code>，扣除 <code>amount</code> 并返回 <code>True</code>；否则燃料不变并返回 <code>False</code>。",
        "<code>refuel(amount)</code>：补充燃料但不超过 <code>self.max_fuel</code>。<code>__str__()</code>：返回 <code>&lt;name&gt; (&lt;fuel&gt;/&lt;max_fuel&gt; fuel)</code>。"
      ],
      "syntaxNote": "<code>print</code> 会显示 <code>__str__</code> 返回的字符串，这里是 <code>Seat 8</code>。",
      "reflection": [
        "为什么不用 <code>print</code> 时，<code>str(probe)</code> 也应该能工作？",
        "调用者可能想把描述存下来写报告，而不是马上显示。"
      ],
      "hints": [
        "<code>burn</code> 里若 <code>amount &gt; self.fuel</code> 直接返回 <code>False</code> 且不减燃料；<code>refuel</code> 里用 <code>min(self.max_fuel, self.fuel + amount)</code> 限制不超过上限。"
      ],
      "explain": [
        "余量 20 时请求消耗 25 会失败，仍剩 20。容量为 100 时再补给 90，最终得到 100 而非 110。",
        "<code>burn</code> 拒绝无法执行的请求，<code>refuel</code> 只补到容量上限。调用 <code>__str__</code> 时读取的是更新后的数值。"
      ],
      "testLabels": [
        "点火消耗与 __str__ 输出",
        "拒绝超出剩余燃料的点火",
        "加注燃料不超过 max_fuel"
      ]
    }
  },
  "7.5": {
    "title": "回合制战斗模拟器",
    "body": {
      "0": "一次行动属于一个角色。一回合从先手行动时开始，后手还在场才有机会行动。计算回合数时，这两个概念要分清。",
      "1": "这个例子里双方都不会恢复。Knight 初始生命值 50，每次造成 15 点伤害。Goblin 初始生命值 30，每次造成 10 点伤害。为什么第二回合只有一次行动？",
      "2": {
        "headers": [
          "回合",
          "f1（Knight）行动",
          "f2（Goblin）行动",
          "回合结束时状态"
        ],
        "rows": [
          [
            "1",
            "攻击 Goblin (-15)",
            "攻击 Knight (-10)",
            "Knight 40, Goblin 15"
          ],
          [
            "2",
            "攻击 Goblin (-15)",
            "（跳过 — 0 HP）",
            "返回 ('Knight', 2)"
          ]
        ]
      },
      "3": "第二轮的第一次行动使 Goblin 的生命值从 15 降到 0，游戏立刻结束，Knight 仍有 40 点生命值。总共行动三次，却只经过两轮，因为没打完的这一轮也算一轮。",
      "4": {
        "question": "这段代码会输出什么？",
        "explanation": "回合开始时还有 14 点生命值，但轮到自己行动时只有 10 点。40 的四分之一恰好是 10，等号也算，所以如果具有恢复能力，这时就会恢复。"
      }
    },
    "task": {
      "title": "Fighter 类与战斗模拟器",
      "prompt": "实现 Fighter 类和 run_battle(f1, f2)，模拟回合制对决。",
      "specs": [
        "<code>Fighter(name, max_hp, attack, heal_amount)</code>：保存这四个属性，同时设 <code>self.hp = max_hp</code>。<code>is_alive()</code> 返回 <code>self.hp &gt; 0</code>。",
        "<code>hit(other)</code>：把 <code>other.hp</code> 减去 <code>self.attack</code>（最低为 <code>0</code>）。<code>heal()</code>：把 <code>self.hp</code> 加上 <code>self.heal_amount</code>（最高不超过 <code>self.max_hp</code>）。",
        "<strong>行动规则</strong>（在<em>每位角色自己出手前</em>判断）：若 <code>hp &lt;= 0.25 * max_hp</code> 且 <code>heal_amount &gt; 0</code>，调用 <code>heal()</code>；否则调用 <code>hit(对手)</code>。",
        "<strong>回合循环</strong> <code>run_battle(f1, f2)</code>（最多 100 回合）：每回合先由 <code>f1</code> 行动——若 <code>f2</code> 已倒下，立刻返回 <code>(f1.name, rounds)</code>；否则由 <code>f2</code> 行动——若 <code>f1</code> 已倒下，立刻返回 <code>(f2.name, rounds)</code>。",
        "如果 100 回合后双方都存活，返回 <code>(\"Draw\", 100)</code>。"
      ],
      "syntaxNote": "在 <code>a.greet(b)</code> 中，<code>self</code> 是 <code>a</code>，<code>other</code> 是 <code>b</code>。",
      "reflection": [
        "一轮里只有一方行动，什么时候仍要算这一轮？",
        "第一方的行动结束了游戏。这一轮已经开始，只是第二方没有行动机会。"
      ],
      "hints": [
        "<code>f1</code> 行动后立刻检查 <code>if not f2.is_alive(): return (f1.name, rounds)</code>，避免已经倒下的 <code>f2</code> 再行动。",
        "回血条件是 <code>actor.hp &lt;= actor.max_hp * 0.25 and actor.heal_amount &gt; 0</code>（注意用 <code>&lt;=</code> 包含恰好 25%）。"
      ],
      "explain": [
        "第一轮骑士把对方生命值从 30 降至 15，自己受到 10 点伤害。第二轮对方还没行动，生命值就到了零。",
        "辅助函数的第一个参数是行动方。两次行动之间检查生命值，就不会让落败方继续行动。回合上限则处理无法分出胜负的情况。"
      ],
      "testLabels": [
        "hit() 将 HP 下限卡在 0 且更新 is_alive()",
        "heal() 不超过 max_hp 上限",
        "Knight 两回合击败 Goblin（无治疗）",
        "治疗型角色耗赢高攻脆皮",
        "势均力敌在第 100 回合判定平局 -> Draw"
      ]
    }
  },
  "7.6": {
    "title": "第 7 章复习",
    "body": {},
    "task": {
      "title": "计算有效读数的平均值",
      "prompt": "一条传感器记录中混有数字和损坏的内容。有效数字的平均值是多少？",
      "specs": [
        "<code>parse_average(text)</code> 接收一个用逗号分隔的字符串。空项和不能表示数值的项不参与计算。",
        "返回平均值，不舍入。没有有效数字时返回 <code>None</code>。"
      ],
      "syntaxNote": "<code>int(\"unknown\")</code> 在给 <code>age</code> 赋值前就失败了。Python 跳过 <code>print(age)</code>，转去执行 <code>except ValueError</code>。把 <code>\"unknown\"</code> 换成 <code>\"12\"</code>，就只会输出 12。",
      "reflection": [
        "一条损坏记录和有效的零有什么区别？",
        "零要计入读数个数。坏记录既不贡献数值，也不计入个数。"
      ],
      "hints": [
        "按逗号 <code>\",\"</code> 拆分，在循环里用 <code>try / except ValueError</code> 尝试 <code>float(entry)</code>，如果没有收集到任何有效数字就返回 <code>None</code>。"
      ],
      "explain": [
        "<code>\"4,bad,8\"</code> 中只有 4 和 8 进入列表。分母是两个有效项，所以平均数为 6。",
        "空列表没有平均数。用 <code>None</code> 可以区分无有效数据和平均数恰好为零。"
      ],
      "testLabels": [
        "含一条损坏数据",
        "小数与负数",
        "全部无效",
        "空文本"
      ]
    },
    "variant": {
      "title": "Vector2 二维向量类",
      "prompt": "用一个对象表示二维向量，支持求长度和向量相加。",
      "specs": [
        "<code>Vector2(x, y)</code> 保存坐标 <code>x</code> 和 <code>y</code>。<code>length()</code> 返回 √(x² + y²)。",
        "<code>add(other)</code> 返回一个新向量，坐标是对应分量之和。两个原向量保持不变。",
        "<code>str(v)</code> 显示 <code>(x, y)</code>，逗号后有一个空格。"
      ],
      "syntaxNote": "<code>print</code> 会显示 <code>__str__</code> 返回的字符串，这里是 <code>Seat 8</code>。",
      "hints": [
        "在 <code>add(self, other)</code> 里返回新建的 <code>Vector2(self.x + other.x, self.y + other.y)</code>，不要改动 <code>self</code> 或 <code>other</code> 原来的坐标。"
      ],
      "explain": [
        "<code>(3, 4)</code> 的长度是 5。加上 <code>(1, -2)</code> 得到坐标 <code>(4, 2)</code>。",
        "<code>add</code> 创建新向量，原来两个向量的坐标不变。<code>__str__</code> 把格式化后的文本返回给调用者。"
      ],
      "testLabels": [
        "(3, 4) 的模长",
        "add 返回新向量且不改动原向量",
        "str() 格式化输出"
      ]
    }
  }
};
