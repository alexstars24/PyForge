/* Chapter 7: Errors & Basic Classes — Simplified Chinese Overlay (Lessons 7.1–7.6) */

export const ZH_CH7 = {
  "7.1": {
    title: "读懂报错信息（Traceback）与调试",
    pin: "从下往上读 traceback：异常类型与原因 → 出错的代码行",
    body: {
      0: "每个程序员都会遇到报错——报错信息其实是 Python 递给你的一张诊断地图。当程序通过了语法检查、在<strong>运行时（runtime）</strong>发生崩溃，Python 会打印一份<strong>调用栈追踪（traceback）</strong>，列出导致出错行的一连串函数调用。",
      1: "<strong>快速读懂 traceback 的方法：</strong>从<strong>最底下一行</strong>开始读。最后一行写明了确切的异常类型和原因，紧挨着它的上一行就指向触发问题的那行代码：",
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
      4: "编辑器里的初始函数 <code>average_scores(entries)</code> 藏着<strong>三个真实常见的 bug</strong>。点击<strong>检查</strong>读懂第一份 traceback，每次修一个问题再重新运行，直到全部测试通过。"
    },
    task: {
      title: "修复 average_scores 中的三个 Bug",
      prompt: "修复初始函数，使其能从一组 <code>\"name:score\"</code> 格式的字符串中算出保留两位小数的平均分。",
      specs: [
        "<code>entries</code> 是形如 <code>[\"Ada:92\", \"Bob:80\"]</code> 的字符串列表。",
        "若 <code>entries</code> 为空，返回 <code>0.0</code>。",
        "否则解析冒号 <code>\":\"</code> 后的整数分数，返回 <code>round(total / len(entries), 2)</code>。"
      ],
      hints: [
        "Bug 1（<code>IndexError</code>）：<code>parts</code> 只有两个元素，下标分别是 <code>0</code> 和 <code>1</code>，没有 <code>2</code>。",
        "Bug 2（<code>TypeError</code>）：<code>parts[1]</code> 是字符串，累加到 <code>total</code> 前必须用 <code>int(parts[1])</code> 转成整数。",
        "Bug 3（<code>ZeroDivisionError</code>）：先用 <code>if not entries: return 0.0</code> 拦截空列表。"
      ],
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
    pin: "<code>try:</code> ... <code>except SpecificError:</code>（不要写不带异常类型的裸 <code>except:</code>）",
    body: {
      0: "你可以掌控自己的代码逻辑，却无法控制外部输入——用户可能在需要填数字的地方输入 <code>\"ten\"</code>，或者表格里混进一行空数据。如果不加处理，一条脏数据就会让整个程序直接崩溃。",
      1: "把可能出错的语句放进 <strong><code>try / except</code></strong>，相当于告诉 Python：“先试着运行这段代码；如果触发了这里指定的异常，就跳到恢复分支继续处理，不要崩溃。”",
      3: "务必写明<strong>具体的异常类型</strong>（如 <code>except ValueError:</code> 或 <code>except ZeroDivisionError:</code>），并且让 <code>try</code> 块尽量短小。不写类型的裸 <code>except:</code> 会把所有错误一股脑吞掉，连拼写错误和无关的 bug 也会被悄悄掩盖："
    },
    task: {
      title: "安全的字符串除法",
      prompt: "编写函数 <code>safe_divide(a_str, b_str)</code>，将两个字符串转为浮点数并安全相除。",
      specs: [
        "定义 <code>def safe_divide(a_str, b_str):</code>。",
        "用 <code>float()</code> 转换两个字符串，并返回 <code>round(a / b, 4)</code>。",
        "捕获 <code>ValueError</code> 并返回 <code>\"invalid number\"</code>。",
        "捕获 <code>ZeroDivisionError</code> 并返回 <code>\"division by zero\"</code>。"
      ],
      hints: [
        "将 <code>a = float(a_str)</code>、<code>b = float(b_str)</code> 和 <code>return round(a / b, 4)</code> 放进 <code>try:</code> 块。",
        "分别写两个具体的异常分支：<code>except ValueError:</code> 和 <code>except ZeroDivisionError:</code>。"
      ],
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
      prompt: "编写函数 <code>parse_ints(items)</code>，返回一个列表，收集 <code>items</code> 中所有能顺利转为 <code>int</code> 的字符串，跳过无效条目。",
      specs: [
        "定义 <code>def parse_ints(items):</code>，使用 <code>try / except ValueError</code> 处理无效条目。"
      ],
      hints: [
        "在循环里把 <code>nums.append(int(item))</code> 放进 <code>try:</code>，在 <code>except ValueError:</code> 中用 <code>continue</code> 跳过。"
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
    pin: "<code>class Name:</code> 定义类 · <code>def __init__(self, ...): self.attr = ...</code> 初始化属性",
    body: {
      0: "假设你要同时管理五个银行账户或五个太空探测器，每个对象都有自己的数据（名称、燃料）和规则（燃料不能降到零以下）。如果只靠零散的字典和外部函数到处读写，随便一段代码都可能破坏这些规则。",
      1: "你已经用过 <code>str</code>、<code>list</code> 这类内置类型，它们都把数据和操作方法打包在一起。用 <strong><code>class</code></strong> 可以定义自己的数据类型，将对象的数据（<strong>属性，attribute</strong>）和专属函数（<strong>方法，method</strong>）封装成一个整体；用这个类创建出来的具体对象称为<strong>实例（instance）</strong>。",
      3: "<strong><code>__init__</code> 和 <code>self</code> 的工作原理：</strong>调用 <code>Probe(\"Voyager\", 80)</code> 时，Python 会创建一个新的空对象，并自动调用 <strong><code>__init__(self, ...)</code></strong>（<code>initialize</code>，初始化），把这个新对象作为 <code>self</code> 传进去。类里的每个方法同样会自动把所属对象当作 <code>self</code> 传入（例如 <code>p1.burn(10)</code> 会把 <code>p1</code> 传给 <code>self</code>）：",
      6: {
        question: "如果接着执行 p1.fuel -= 30，此时 p2.fuel 的值是多少？",
        options: ["20", "50", "80", "报错"],
        explanation: "每个实例都在各自的 <code>self</code> 上保存独立的属性。修改 <code>p1.fuel</code> 不会影响 <code>p2.fuel</code>，它依然是 <code>50</code>。"
      }
    },
    task: {
      title: "BankAccount 银行账户类",
      prompt: "编写一个 <code>BankAccount</code> 类，安全地记录户主和账户余额。",
      specs: [
        "定义 <code>class BankAccount:</code>，编写 <code>def __init__(self, owner, balance=0):</code> 保存 <code>self.owner</code> 和 <code>self.balance</code>。",
        "添加 <code>deposit(self, amount)</code>：若 <code>amount &gt; 0</code>，将其加到 <code>self.balance</code> 并返回 <code>True</code>；否则返回 <code>False</code>。",
        "添加 <code>withdraw(self, amount)</code>：若 <code>0 &lt; amount &lt;= self.balance</code>，从余额扣除并返回 <code>True</code>；否则保持 <code>self.balance</code> 不变并返回 <code>False</code>。"
      ],
      hints: [
        "每个方法都以 <code>self</code> 作为第一个参数，并通过 <code>self.balance</code> 读写余额。",
        "参考写法：<pre>def deposit(self, amount):\n    if amount &lt;= 0:\n        return False\n    self.balance += amount\n    return True</pre>"
      ],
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
      prompt: "定义 <code>class Rectangle:</code>，保存 <code>width</code> 和 <code>height</code>，并提供 <code>area()</code> 与 <code>perimeter()</code> 方法。",
      specs: [
        "定义 <code>__init__(self, width, height)</code>、<code>area(self)</code> 和 <code>perimeter(self)</code>。"
      ],
      hints: [
        "在 <code>area(self)</code> 中返回 <code>self.width * self.height</code>，在 <code>perimeter(self)</code> 中返回 <code>2 * (self.width + self.height)</code>。"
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
    pin: "<code>def __str__(self): return \"...\"</code> · 方法可接收其他实例 <code>other</code>",
    body: {
      0: "如果你直接把自定义对象传给 <code>print()</code> 而没定义显示格式，Python 只会打印一串内存地址，如 <code>&lt;__main__.Battery object at 0x...&gt;</code>。定义 <strong><code>__str__(self)</code></strong>（<code>string</code>，字符串）——和 <code>__init__</code> 一样，属于双下划线“dunder”（<code>double-underscore</code>）特殊方法——就能告诉 Python 在调用 <code>print()</code> 和 <code>str()</code> 时该返回怎样易读的文字。",
      2: "方法还可以把<strong>另一个对象</strong>当作参数接收（通常命名为 <code>other</code>），让两个实例之间直接协作，而不必让外部代码伸手去改它们的内部数据：",
      5: "注意一个常见错误：<code>__str__</code> 必须<strong>返回（<code>return</code>）</strong>一个字符串，而不是在里面调用 <code>print()</code>。看看下面两个对象交互时会输出什么：",
      6: {
        question: "这段代码会打印什么？",
        options: ["Box(7) Box(7)", "Box(10) Box(7)", "Box(7) Box(4)", "报错"],
        explanation: "<code>x.give(y, 3)</code> 从 <code>x.n</code> 减掉 3（10 → 7）并给 <code>y.n</code> 加上 3（4 → 7），然后 <code>print</code> 分别调用两者的 <code>__str__</code>。"
      }
    },
    task: {
      title: "轨道探测器类 SpaceProbe",
      prompt: "编写 <code>SpaceProbe</code> 类，实现燃料点火消耗、补充燃料和清晰的 <code>__str__</code> 显示。",
      specs: [
        "定义 <code>class SpaceProbe:</code>，包含 <code>__init__(self, name, fuel, max_fuel=100)</code>。",
        "添加 <code>burn(self, amount)</code>：若 <code>amount &gt; self.fuel</code>，保持燃料不变并返回 <code>False</code>；否则减去 <code>amount</code> 并返回 <code>True</code>。",
        "添加 <code>refuel(self, amount)</code>：将 <code>amount</code> 加到 <code>self.fuel</code>，但不超过上限 <code>self.max_fuel</code>。",
        "添加 <code>__str__(self)</code>，返回 <code>f\"{self.name} ({self.fuel}/{self.max_fuel} fuel)\"</code>。"
      ],
      hints: [
        "在 <code>refuel</code> 中，用 <code>self.fuel = min(self.max_fuel, self.fuel + amount)</code> 就能简洁地卡住上限。",
        "确认 <code>__str__(self)</code> 用的是 <code>return</code> 而不是 <code>print</code>。"
      ],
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
    pin: "用 <code>max(0, ...)</code> 和 <code>min(self.max_hp, ...)</code> 限制生命值范围",
    body: {
      0: "用<strong>回合制战斗模拟器</strong>收尾第 7 章，核心是 <code>Fighter</code> 类。每位战士都记录自己的名称、当前生命值（<code>hp</code>，限制在 <code>[0, max_hp]</code> 区间）、攻击力和治疗量。",
      1: "接着编写 <code>run_battle(f1, f2)</code> 让双方轮流行动，直到一方生命值归零。例如 Knight（50 HP，15 攻击）对阵 Goblin（30 HP，10 攻击），会在第 2 回合 Goblin 倒下时立刻结束：",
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
      prompt: "实现 <code>Fighter</code> 类和 <code>run_battle(f1, f2)</code> 战斗模拟函数。",
      specs: [
        "定义 <code>class Fighter:</code>，编写 <code>__init__(self, name, max_hp, attack, heal_amount)</code>，保存 <code>self.name</code>、<code>self.max_hp</code>、<code>self.attack</code>、<code>self.heal_amount</code>，并将 <code>self.hp</code> 初始化为 <code>max_hp</code>。",
        "添加 <code>is_alive(self)</code>，返回 <code>self.hp &gt; 0</code>。",
        "添加 <code>hit(self, other)</code>：使 <code>other.hp</code> 减少 <code>self.attack</code>，下限为 <code>0</code>（<code>other.hp = max(0, other.hp - self.attack)</code>）。",
        "添加 <code>heal(self)</code>：使 <code>self.hp</code> 增加 <code>self.heal_amount</code>，上限为 <code>self.max_hp</code>。",
        "定义 <code>def run_battle(f1, f2):</code>，每回合 <code>f1</code> 先行动，若 <code>f2</code> 仍存活则轮到 <code>f2</code> 行动。",
        "轮到某位战士行动时：若 <code>hp &lt;= max_hp * 0.25</code> 且 <code>heal_amount &gt; 0</code>，调用 <code>heal()</code>；否则对对手调用 <code>hit()</code>。",
        "每当 <code>f1</code> 开始一次行动即记为新的一回合（回合数加 1）；一旦任意一方倒下就立刻停止并返回 <code>(winner_name, rounds)</code>；若双方打满 100 回合都还存活，返回 <code>(\"Draw\", 100)</code>。"
      ],
      hints: [
        "在 <code>run_battle</code> 内部写一个小辅助函数 <code>take_turn(actor, target)</code>，让两位战士共用完全相同的“治疗还是攻击”判断逻辑。",
        "每轮循环先将 <code>rounds += 1</code>，执行 <code>f1</code> 行动并检查 <code>if not f2.is_alive(): return (f1.name, rounds)</code>，再执行 <code>f2</code> 行动并检查 <code>if not f1.is_alive(): return (f2.name, rounds)</code>。",
        "循环条件加上 <code>rounds &lt; 100</code>；如果循环结束时双方仍存活，返回 <code>(\"Draw\", rounds)</code>。"
      ],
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
      prompt: "传感器日志发来一行逗号分隔的数据，其中混有损坏的条目。请计算所有有效数字的平均值。",
      specs: [
        "定义 <code>parse_average(text)</code>。",
        "按逗号拆分 <code>text</code>，尝试用 <code>float()</code> 转换每一项；遇到抛出 <code>ValueError</code> 的条目（包括空条目）直接跳过。",
        "返回所有有效数字的平均值；如果没有任何有效数字，返回 <code>None</code>。"
      ],
      hints: [
        "<code>float(\" 7\")</code> 可以正常转换：<code>float()</code> 会自动忽略数字前后的空格，不必手动 strip。",
        "只把类型转换放进 <code>try</code> 块，在 <code>except ValueError:</code> 中用 <code>continue</code> 跳过该项。"
      ],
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
      prompt: "编写一个表示二维向量的类，类似于力学中的速度向量或位移向量。",
      specs: [
        "定义 <code>class Vector2</code>，在 <code>__init__(self, x, y)</code> 中保存 <code>x</code> 和 <code>y</code>。",
        "<code>length()</code> 返回向量的模长 √(x<sup>2</sup> + y<sup>2</sup>)。",
        "<code>add(other)</code> 返回一个表示两者之和的<strong>新</strong> <code>Vector2</code> 对象，原有两个向量保持不变。",
        "<code>__str__</code> 返回形如 <code>(3, 4)</code> 的字符串。"
      ],
      hints: [
        "<code>add</code> 末尾应返回 <code>return Vector2(..., ...)</code>，分量分别为 <code>self.x + other.x</code> 和 <code>self.y + other.y</code>。",
        "求平方根可以用 <code>math.sqrt()</code>（先写 <code>import math</code>），或者用 <code>** 0.5</code>。"
      ],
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
