/* Chapter 6: Dictionaries, Tuples & Sets — Simplified Chinese Overlay (Lessons 6.1–6.6) */

export const ZH_CH6 = {
  "6.1": {
    title: "字典与哈希查找",
    pin: "<code>d = {key: val}</code> 键值对 · <code>d[key]</code> 取值 · <code>d.get(key, default)</code> 安全默认值",
    body: {
      0: "列表是按数字位置（<code>0, 1, 2</code>）查找元素的。但如果你想按行星<em>名称</em>查找它的质量，或者统计每个单词出现了几次，每次都从头到尾扫描列表既别扭又慢。",
      2: "<strong>字典</strong>（<code>dict</code>，<code>dictionary</code>）按插入顺序把每个<strong>键（key）</strong>与对应的<strong>值（value）</strong>成对存放：<code>masses = {\"Earth\": 1.0, \"Mars\": 0.107}</code>。Python 会根据键算出一个数字指纹（<strong>哈希值，hash</strong>），直接跳到对应的内存槽位。因为可变的键在存入后如果被改动就会改变指纹，所以键必须是不可变的（<strong>可哈希，hashable</strong>：如 <code>str</code>、<code>int</code> 或第 6.3 课的元组，不能是可变的 <code>list</code>）。",
      5: "新手常遇到的一个意外是查找尚不存在的键：",
      6: {
        question: "用 d['z'] 和 d.get('z', 0) 查找不存在的键时，分别会发生什么？",
        options: [
          "两者都返回 0",
          "d['z'] 抛出 KeyError；d.get('z', 0) 返回 0",
          "d['z'] 返回 None；d.get('z', 0) 返回 0",
          "两者都抛出 KeyError"
        ],
        explanation: "直接用方括号 <code>d[key]</code> 查找不存在的键会抛出 <code>KeyError</code>。只要某个键可能还不存在，就应该改用 <code>d.get(key, default)</code>。"
      },
      8: "把 <code>.get(key, 0) + 1</code> 组合起来，就得到了 Python 中最简洁的计数写法：如果某个字母此前没出现过，<code>.get</code> 会让它从 <code>0</code> 起步再加 <code>1</code>："
    },
    task: {
      title: "词频统计器",
      prompt: "编写函数 <code>word_counts(text)</code>，返回一个字典，将每个小写单词映射到它出现的次数。",
      specs: [
        "定义 <code>def word_counts(text):</code>。",
        "用 <code>text.lower().split()</code> 拆分小写单词。",
        "空白文本返回 <code>{}</code>。"
      ],
      hints: [
        "先建一个空字典 <code>counts = {}</code>，再用 <code>text.lower().split()</code> 拆分小写单词。",
        "在循环里用 <code>counts[word] = counts.get(word, 0) + 1</code> 更新每个词的计数。"
      ],
      explain: [
        "<code>.get(word, 0)</code> 让首次出现的单词从 <code>0</code> 开始计数，然后再加 <code>1</code>。"
      ],
      testLabels: [
        "大小写混合句子",
        "包含多余空白",
        "空白输入 -> {}"
      ]
    },
    variant: {
      title: "出现次数最多的单词",
      prompt: "编写函数 <code>most_common_word(text)</code>，返回出现次数最多的小写单词（空白输入返回 <code>None</code>；次数并列时返回最先出现的单词）。",
      specs: [
        "定义 <code>def most_common_word(text):</code>。",
        "先用字典统计词频，再选出计数严格最大的单词。"
      ],
      hints: [
        "维护 <code>best_word = None</code> 和 <code>best_count = 0</code>；仅在严格满足 <code>count &gt; best_count</code> 时更新。"
      ],
      explain: [
        "Python 字典会保留键的插入顺序，因此用严格大于 <code>&gt;</code> 比较时，并列情况自然会保留最先出现的那个词。"
      ],
      testLabels: [
        "明确胜出 -> red",
        "并列时保留先出现的词",
        "空白输入 -> None"
      ]
    }
  },

  "6.2": {
    title: "遍历字典与按类别分组",
    pin: "<code>for k, v in d.items():</code> 遍历键值 · 分组：<code>if k not in g: g[k] = []</code>",
    body: {
      0: "直接遍历字典（<code>for k in d:</code>）时，Python 给到你的是<strong>键</strong>。如果只需要值，可以遍历 <code>d.values()</code>。最常见的情况是同时需要键和值，这时遍历 <strong><code>d.items()</code></strong>：",
      3: "字典还可以用来按类别<strong>分组</strong>，做法是让每个键对应的值都是一个<em>列表</em>：某个类别键第一次出现时，先初始化 <code>groups[key] = []</code>，再调用 <code>groups[key].append(item)</code>。注意不要在直接遍历字典的同时增删它的键："
    },
    task: {
      title: "按首字母分组单词",
      prompt: "编写函数 <code>group_by_letter(words)</code>，将非空单词按小写首字母分组存入字典。",
      specs: [
        "定义 <code>def group_by_letter(words):</code>。",
        "跳过空字符串，将键 <code>word[0].lower()</code> 映射到按原有顺序排列的原始单词列表。"
      ],
      hints: [
        "先用 <code>if not word: continue</code> 跳过空字符串，防止 <code>word[0]</code> 触发 <code>IndexError</code>。",
        "算出 <code>first = word[0].lower()</code>；如果 <code>first not in groups:</code> 就设 <code>groups[first] = []</code>，再把 <code>word</code> 追加进去。"
      ],
      explain: [
        "首次遇到某个首字母时先创建空列表，后续所有同首字母的单词就能直接追加到这个列表里。"
      ],
      testLabels: [
        "行星与卫星名",
        "跳过空字符串",
        "空列表 -> {}"
      ]
    },
    variant: {
      title: "按分数线筛选字典",
      prompt: "编写函数 <code>passing_scores(scores, cutoff=60)</code>，返回一个新字典，只保留满足 <code>score &gt;= cutoff</code> 的记录。",
      specs: [
        "定义 <code>def passing_scores(scores, cutoff=60):</code>，且不能修改原字典 <code>scores</code>。"
      ],
      hints: [
        "遍历 <code>scores.items()</code>，把达标的键值对放进一个新建的字典。"
      ],
      explain: [
        "新建字典来存放筛选结果，可以避免在遍历期间修改调用方的原字典。"
      ],
      testLabels: [
        "默认分数线 60",
        "自定义分数线 80",
        "无人及格 -> {}"
      ]
    }
  },

  "6.3": {
    title: "元组与解包",
    pin: "<code>x, y = pair</code>（解包）· 逗号构成元组 · 单元素元组：<code>(5,)</code>",
    body: {
      0: "数据集合会增删变化时用列表；而对于一组固定搭配的值（例如坐标，或函数返回的多个结果），适合用<strong>元组（<code>tuple</code>）</strong>，如 <code>point = (3, 4)</code>。由于元组是<strong>不可变的</strong>，不会被意外改坏，也能用作字典的键。",
      1: "<strong>容易忽略的细节：</strong>真正构成元组的是<strong>逗号</strong>，而不是圆括号——因此单元素元组末尾必须带一个逗号：<code>(5,)</code> 是元组，而 <code>(5)</code> 只是普通整数 <code>5</code>。",
      3: "<strong>解包（unpacking）</strong>可以把元组里的各个元素在一行里直接赋给多个有名字的变量，代码更清晰："
    },
    task: {
      title: "汇总统计元组",
      prompt: "编写函数 <code>stats(nums)</code>，接收一个非空数字列表，返回三元组 <code>(min_val, max_val, round(avg, 2))</code>。",
      specs: [
        "定义 <code>def stats(nums):</code>，返回包含最小值、最大值和四舍五入保留 2 位小数的平均值的三元组。"
      ],
      hints: [
        "返回 <code>(min(nums), max(nums), round(sum(nums) / len(nums), 2))</code>。"
      ],
      explain: [
        "返回元组后，调用方可以用一条赋值语句一次性解包拿到三项统计值。"
      ],
      testLabels: [
        "[10, 20, 30]",
        "[2, 5, 7]",
        "负数 [-8, -2, -5]",
        "单元素 [4]"
      ]
    },
    variant: {
      title: "二维中点坐标",
      prompt: "编写函数 <code>midpoint(p1, p2)</code>，接收两个 <code>(x, y)</code> 元组并返回它们的中点坐标元组。",
      specs: [
        "先解包 <code>x1, y1 = p1</code> 与 <code>x2, y2 = p2</code>，再返回 <code>((x1 + x2) / 2, (y1 + y2) / 2)</code>。"
      ],
      hints: [
        "先把两个坐标元组解包成独立变量，中点公式写起来会清楚得多。"
      ],
      explain: [
        "元组解包用有含义的变量名取代了晦涩的下标访问（如 <code>p1[0]</code>）。"
      ],
      testLabels: [
        "(0, 0) 与 (4, 6)",
        "(-2, 5) 与 (6, -1)"
      ]
    }
  },

  "6.4": {
    title: "集合与快速成员检测",
    pin: "空集合 <code>set()</code> · <code>A | B</code> 并集 · <code>A &amp; B</code> 交集 · <code>A - B</code> 差集",
    body: {
      0: "有两件事用列表来做要么慢、要么繁琐：去重，以及判断某个元素是否出现过（列表只能从头逐项扫描）。<strong>集合（<code>set</code>）</strong>基于哈希表只存不重复的可哈希元素，因此重复项会自动消失，而且 <code>x in my_set</code> 几乎瞬间完成。",
      1: "注意：创建空集合必须写 <code>set()</code>——一对空花括号 <code>{}</code> 始终创建的是空字典。",
      3: "集合还支持用单个运算符直接完成两组数据之间的数学集合运算：",
      4: {
        headers: ["表达式", "含义", "当 A={1,2,3}, B={2,3,4} 时"],
        rows: [
          ["A | B", "并集（在 A 或 B 中）", "{1, 2, 3, 4}"],
          ["A & B", "交集（同时在 A 和 B 中）", "{2, 3}"],
          ["A - B", "差集（在 A 中，但不在 B 中）", "{1}"],
          ["A ^ B", "对称差集（只在 A 或只在 B 中）", "{1, 4}"]
        ]
      }
    },
    task: {
      title: "用集合比较两个列表",
      prompt: "编写函数 <code>compare_lists(list_a, list_b)</code>，返回二元组 <code>(common_sorted, only_in_a_sorted)</code>。",
      specs: [
        "定义 <code>def compare_lists(list_a, list_b):</code>。",
        "返回 <code>(common, only_in_a)</code>，其中两个元素均为去重后升序排列的列表。"
      ],
      hints: [
        "集合本身是无序的，所以要把 <code>a &amp; b</code> 和 <code>a - b</code> 包在 <code>sorted(...)</code> 里。"
      ],
      explain: [
        "集合运算符能一步完成去重与交集/差集计算。"
      ],
      testLabels: [
        "含重复项的数字列表",
        "字符串列表",
        "没有交集",
        "空列表"
      ]
    },
    variant: {
      title: "全字母句判断（Pangram）",
      prompt: "编写函数 <code>is_pangram(text)</code>：如果 <code>text</code> 包含全部 26 个英文字母 <code>a</code>–<code>z</code>，返回 <code>True</code>。",
      specs: [
        "定义 <code>def is_pangram(text):</code>，忽略大小写差异、空格、数字和标点符号。"
      ],
      hints: [
        "对集合而言，<code>A &lt;= B</code> 用于判断 <code>A</code> 是否是 <code>B</code> 的子集。"
      ],
      explain: [
        "子集运算符会自动忽略多余的空格、数字和标点符号。"
      ],
      testLabels: [
        "经典全字母句 -> True",
        "缺少字母 -> False",
        "全大写字母表 -> True"
      ]
    }
  },

  "6.5": {
    title: "24 点发牌与求解器",
    pin: "<code>set(permutations(nums))</code> 去重排列 · 5 种括号结构 · <code>abs(val - 24) &lt; 1e-6</code>",
    body: {
      0: "编写一个完整的 <strong>24 点</strong>程序：随机发 4 张牌（<code>1</code>–<code>13</code>），保证这手牌一定能用 <code>+ - * /</code> 和括号凑出 24，并能按需给出精确算式。",
      1: "<code>from module import name</code> 可以直接导入模块里的某一个工具，调用时不必写模块前缀。这里用 <code>from itertools import permutations</code> 生成 4 张牌的所有排列顺序，再用 <code>set(permutations(nums))</code> 去掉有重复牌时的重复排列：",
      4: "对任意 4 张牌 <code>(a, b, c, d)</code>，所有合法的四则运算表达式只对应 <strong>5 种括号组合结构</strong>：",
      5: {
        headers: ["编号", "括号结构"],
        rows: [
          ["1", "((a o1 b) o2 c) o3 d"],
          ["2", "(a o1 (b o2 c)) o3 d"],
          ["3", "(a o1 b) o2 (c o3 d)"],
          ["4", "a o1 ((b o2 c) o3 d)"],
          ["5", "a o1 (b o2 (c o3 d))"]
        ]
      },
      7: "注意一个浮点数细节：在二进制浮点运算中，<code>8 / (3 - 8 / 3)</code> 的结果是 <code>23.999999999999996</code>。所以判断是否等于 24 时要用 <code>abs(val - 24) &lt; 1e-6</code>，而不是 <code>val == 24</code>：",
      10: "把求解器拆成三个小函数：安全运算辅助函数 <code>apply_op(x, op, y)</code>、搜索函数 <code>solve_24(nums)</code> 和发牌函数 <code>deal_24()</code>。让 <code>apply_op</code> 在任一输入为 <code>None</code> 或除数接近 0 时返回 <code>None</code>，这样多层嵌套调用遇到除零就会顺畅失败，不会崩溃："
    },
    task: {
      title: "24 点求解器与必有解发牌器",
      prompt: "实现 <code>solve_24(nums)</code> 和 <code>deal_24()</code>，然后直接在下方的交互式 24 点牌桌上试玩你的程序。",
      specs: [
        "定义 <code>def solve_24(nums):</code>，接收包含 4 个整数（<code>1</code>–<code>13</code>）的列表。遍历所有不重复排列、所有来自 <code>('+', '-', '*', '/')</code> 的三元运算符组合以及全部 5 种括号结构。",
        "返回一条合法算式字符串，每个给定数字恰好使用一次且计算结果等于 <code>24</code>（误差小于 <code>1e-6</code>）；若无解则返回 <code>None</code>。",
        "定义 <code>def deal_24():</code>，循环随机抽取 4 个 <code>1</code> 到 <code>13</code> 的整数，直到 <code>solve_24(cards)</code> 找到解法，然后返回二元组 <code>(cards, solution)</code>。"
      ],
      hints: [
        "第 1 步 — 编写 <code>apply_op(x, op, y)</code>：若 <code>x is None or y is None</code>，或 <code>op == '/' and abs(y) &lt; 1e-9</code>，返回 <code>None</code>；否则执行对应的 <code>+</code>、<code>-</code>、<code>*</code>、<code>/</code> 运算。",
        "第 2 步 — 在 <code>solve_24(nums)</code> 中，用 <code>for a, b, c, d in set(permutations(nums)):</code> 遍历排列，再用三层嵌套循环遍历 <code>('+', '-', '*', '/')</code> 中的 <code>o1, o2, o3</code>。",
        "第 3 步 — 对每组排列与运算符，把 5 种结构写成 <code>(value, expr_string)</code> 二元组列表——例如结构 1 为 <code>(apply_op(apply_op(apply_op(a, o1, b), o2, c), o3, d), f\"(({a} {o1} {b}) {o2} {c}) {o3} {d}\")</code>——一旦发现 <code>val is not None and abs(val - 24) &lt; 1e-6</code> 就立即返回 <code>expr</code>。",
        "第 4 步 — 在 <code>deal_24()</code> 中写 <code>while True:</code>，调用 4 次 <code>random.randint(1, 13)</code> 组成 <code>cards</code>，算出 <code>sol = solve_24(cards)</code>，当 <code>sol is not None</code> 时返回 <code>(cards, sol)</code>。"
      ],
      explain: [
        "用 <code>set(permutations(nums))</code> 去除重复排列后，像 <code>[3, 3, 8, 8]</code> 这样带重复牌的手牌求解速度会快 4 倍。",
        "在 <code>apply_op</code> 中返回 <code>None</code> 可以把除零情况平滑地向上传递而不会中断搜索，同时 <code>abs(val - 24) &lt; 1e-6</code> 正确处理了像 <code>8 / (3 - 8 / 3)</code> 这样的分数算式。"
      ],
      testLabels: [
        "经典分数牌型 [3, 3, 8, 8]",
        "分数牌型 [1, 3, 4, 6]",
        "常规牌型 [4, 7, 8, 8]",
        "无解牌型 [1, 1, 1, 1] -> None",
        "deal_24() 连续发出 5 副保证有解的牌"
      ]
    }
  },

  "6.6": {
    title: "第 6 章复习",
    body: {},
    task: {
      title: "出现频率最高的词",
      prompt: "编写一个函数，找出一段文本中出现次数最多的单词。",
      specs: [
        "定义 <code>most_common_word(text)</code>，返回二元组 <code>(word, count)</code>。",
        "忽略单词的大小写差异，并去掉每个词两端的标点符号 <code>.,!?</code>。",
        "如果有多个词并列最高频，返回按字母表顺序排在最前面的那一个。"
      ],
      hints: [
        "用 <code>word.lower().strip(\".,!?\")</code> 清洗每个单词，并用字典累计次数。",
        "处理并列时，遍历 <code>sorted(counts)</code>：键会按字母顺序依次到达，因此只在当前计数严格大于最大值时替换结果即可。"
      ],
      explain: [
        "使用 <code>&gt;</code> 而不是 <code>&gt;=</code>，能在词频相等时保留按字母表排在最前面的词。"
      ],
      testLabels: [
        "简单句子",
        "大小写与标点",
        "次数并列按字母顺序取前",
        "单个单词"
      ]
    },
    variant: {
      title: "共同成员与独有成员",
      prompt: "两个社团各自有一份成员名单（名单里可能有重复名字），请比较两份名单。",
      specs: [
        "定义 <code>compare(a, b)</code>，接收两个姓名列表。",
        "返回一个包含两个列表的元组：第一个列表是同时出现在两份名单中的名字，第二个列表是只出现在其中一份名单中的名字。",
        "结果中的两个列表都需去重，并按字母顺序排序。"
      ],
      hints: [
        "先把两个列表分别转成集合，这一步会顺便完成去重。",
        "集合恰好有对应这两个问题的运算符：<code>&amp;</code>（交集，两边都有）和 <code>^</code>（对称差集，只在一边出现）。再用 <code>sorted()</code> 把集合转成有序列表。"
      ],
      explain: [
        "<code>set_a ^ set_b</code> 表示对称差集：包含所有只属于其中一个集合、但不同时属于两个集合的元素。"
      ],
      testLabels: [
        "含重复项的重叠名单",
        "其中一份名单为空",
        "单份名单内部有重复"
      ]
    }
  }
};
