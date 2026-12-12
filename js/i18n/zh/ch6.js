/* Chapter 6: Dictionaries, Tuples & Sets — Simplified Chinese Overlay (Lessons 6.1–6.6) */

export const ZH_CH6 = {
  "6.1": {
    title: "字典与哈希查找",
    body: {
      0: "列表是按数字位置（<code>0, 1, 2</code>）查找元素的。但如果你想按行星<em>名称</em>查找它的质量，或者统计每个单词出现了几次，每次都从头到尾扫描列表既别扭又慢。",
      2: "字典把键和值配在一起。<code>{\"Mars\": 0.107}</code> 中，名称是键，<code>0.107</code> 是对应的值。Python 借助一个叫哈希值的数字缩小查找范围。字符串和数字可以作为键，列表不行。",
      5: "键 <code>\"z\"</code> 不存在时，读取 <code>d[\"z\"]</code> 会报 <code>KeyError</code>。<code>d.get(\"z\", 0)</code> 则给出备用值。字典本身会改变吗？",
      6: {question: "第二行输出是什么？", explanation: "<code>get</code> 返回 0，但不会新增键。字典里仍然只有 <code>\"a\"</code>，所以判断结果是假。"},
      8: "把 <code>.get(key, 0) + 1</code> 组合起来，就得到了 Python 中最简洁的计数写法：如果某个字母此前没出现过，<code>.get</code> 会让它从 <code>0</code> 起步再加 <code>1</code>："
    },
    task: {
      title: "词频统计器",
      prompt: "每个单词出现了多少次？",
      specs: ["<code>word_counts(text)</code> 返回字典，键是小写单词，值是出现次数。单词由空白字符分隔，标点保留。", "空白文字返回 <code>{}</code>。"],
      syntaxNote: "键不存在时，<code>get</code> 返回备用值 <code>0</code>。最后的赋值才会添加新条目。",
      hints: ["<code>Sun sun SUN</code> 应该怎样计数？"],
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
      prompt: "哪个单词出现次数最多？",
      specs: [
        "<code>most_common_word(text)</code> 返回出现最多的单词，结果为小写。单词由空白字符分隔，忽略大小写，保留标点。",
        "并列时返回最先出现的那个词。空白文字返回 <code>None</code>。"
      ],
      syntaxNote: "键不存在时，<code>get</code> 返回备用值 <code>0</code>。最后的赋值才会添加新条目。",
      hints: [
        "<code>z a a z</code> 中两个词并列，哪个先出现？"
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
    body: {
      0: "直接遍历字典（<code>for k in d:</code>）时，Python 给到你的是<strong>键</strong>。如果只需要值，可以遍历 <code>d.values()</code>。最常见的情况是同时需要键和值，这时遍历 <strong><code>d.items()</code></strong>：",
      3: "键对应的值也可以是列表。下面的 <code>cat</code> 建立了第一组 <code>\"c\"</code>。读到 <code>car</code> 时，组已经存在。此时 <code>groups[\"c\"]</code> 取出的就是将要添加 <code>car</code> 的那个列表。"
    },
    task: {
      title: "按首字母分组单词",
      prompt: "把首字母相同的单词分到一起。",
      specs: [
        "<code>group_by_letter(words)</code> 返回字典。键是小写首字母，值是按输入顺序排列的原单词列表。",
        "跳过空字符串。组内保留原拼写、大小写和重复项。"
      ],
      syntaxNote: "键 <code>\"red\"</code> 对应的是一个列表，添加后变为 <code>[\"A\", \"B\"]</code>。",
      hints: ["空字符串有没有首字母？"],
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
      prompt: "哪些人达到了及格线？",
      specs: ["<code>passing_scores(scores, cutoff=60)</code> 接收姓名与分数的字典，返回新字典，包含分数达到或超过及格线的姓名及其分数。", "原字典保持不变。"],
      syntaxNote: "每轮 <code>items()</code> 提供一个键和对应的值。",
      hints: [
        "正好等于及格线的分数算及格吗？"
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
    body: {
      0: "元组把有关联的值放在固定位置，例如 <code>(3, 4)</code>。元组中的项不能被替换。只有当每一项本身都能当字典键时，整个元组才能当键。例如 <code>(3, 4)</code> 可以，<code>([3], 4)</code> 含有列表，所以不行。",
      1: "<strong>容易忽略的细节：</strong>真正构成元组的是<strong>逗号</strong>，而不是圆括号——因此单元素元组末尾必须带一个逗号：<code>(5,)</code> 是元组，而 <code>(5)</code> 只是普通整数 <code>5</code>。",
      3: "<strong>解包（unpacking）</strong>可以把元组里的各个元素在一行里直接赋给多个有名字的变量，代码更清晰："
    },
    task: {
      title: "汇总统计元组",
      prompt: "求一组非空数据的最小值、最大值和平均值。",
      specs: [
        "<code>stats(nums)</code> 按这个顺序返回一个元组。只将平均值舍入到小数点后两位。"
      ],
      syntaxNote: "元组中的两项用逗号分隔，结果是 <code>(3, 15)</code>。",
      hints: [
        "列表中只有一个数时，三个结果有什么关系？"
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
      prompt: "求平面上两点之间的中点。",
      specs: [
        "<code>midpoint(p1, p2)</code> 接收两个 <code>(x, y)</code> 元组，按相同格式返回中点坐标，不舍入。"
      ],
      syntaxNote: "解包后 x 为 <code>4</code>，y 为 <code>7</code>。这里输出 <code>(7, 4)</code>。",
      hints: [
        "两点横坐标相同时，中点的横坐标应该是多少？"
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
    body: {
      0: "集合中每个不同的元素只保留一份。<code>set(\"book\")</code> 包含 b、o、k 三个字母。和字典的键一样，集合元素也能快速查找。集合的显示顺序没有保证。",
      1: "注意：创建空集合必须写 <code>set()</code>——一对空花括号 <code>{}</code> 始终创建的是空字典。",
      3: "<code>A &lt;= B</code> 判断 A 的每个元素是否也在 B 中。下表的运算会得到新的集合。<code>sorted(A)</code> 则返回一个升序列表。",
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
      title: "比较两个列表",
      prompt: "哪些值在两个列表中都出现了，哪些值只出现在第一个列表里？",
      specs: [
        "<code>compare_lists(list_a, list_b)</code> 返回由两个列表组成的元组，先是共有的值，再是仅在 <code>list_a</code> 中的值。",
        "两个列表均按升序排列，每个值只出现一次。"
      ],
      syntaxNote: "<code>&amp;</code> 求交集，<code>b - a</code> 保留 b 中有而 a 中没有的值。",
      hints: [
        "交换两个输入后，哪份结果会变化？"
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
      prompt: "这段文字是否包含全部 26 个英文字母？",
      specs: [
        "<code>is_pangram(text)</code> 返回 <code>True</code> 或 <code>False</code>。只考虑 a–z，忽略大小写。"
      ],
      syntaxNote: "<code>set</code> 只保留不同字符。<code>&lt;=</code> 判断左边的每一项是否都在右边。",
      hints: [
        "数字能补上缺少的字母吗？"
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
    body: {
      0: "先看两张牌 2 和 5。同样做减法，一种顺序得到 −3，另一种顺序得到 3。一种排法叫一个排列。换成四张牌后，顺序不同会影响算式能否得到 24。",
      1: "<code>from itertools import permutations</code> 导入排列函数，之后可以直接用函数名调用。每种排列是一个元组。如果两张牌点数相同，互换后得到的数列一样，集合可以去掉这些重复排列。",
      4: "四个数之间有三个运算符，表中 <code>o1</code>、<code>o2</code>、<code>o3</code> 分别代表一个运算符。括号决定先算哪部分。例如 <code>(2 + 3) * 4</code> 得到 20，<code>2 + (3 * 4)</code> 却得到 14。四个数共有五种分组方式。",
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
      7: "很多分数只能以近似值存进浮点数。数学上 <code>8 / (3 - 8 / 3)</code> 等于 24，Python 算出的结果却可能略小于 24。<code>abs</code> 取差值的绝对值。<code>1e-6</code> 表示百万分之一。",
      10: "<code>8 / (3 - 3)</code> 会怎样？括号内的差是零，这个除法没有定义。辅助函数可以用 <code>None</code> 表示本次结果无效。后续运算如果收到这个标记，也就没有可供计算的数字了。"
    },
    task: {
      title: "24 点求解器与必有解发牌器",
      prompt: "四张牌能否算出 24？另外还要能随机发出一手有解的牌。",
      specs: [
        "<code>solve_24(nums)</code> 接收四个 1 到 13 的整数，返回一个算式字符串，无解返回 <code>None</code>。每张牌恰好用一次，相同点数的牌也要分别使用。",
        "只允许 <code>+</code>、<code>-</code>、<code>*</code>、<code>/</code> 和括号。结果与 24 的差的绝对值要小于 <code>0.000001</code>，不能除以零。",
        "<code>deal_24()</code> 返回 <code>(cards, expression)</code>，即四个随机点数组成的列表及其有效算式。正确算式可以和样例不同。"
      ],
      syntaxNote: "两种顺序得到不同的差。f 字符串显示算式，后面的算术表达式算出它的值。",
      hints: ["只改变括号位置，结果会改变吗？", "某个算式的除数为零，能说明整手牌都无解吗？"],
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
      prompt: "出现次数最多的是哪个词？出现了几次？",
      specs: [
        "<code>most_common_word(text)</code> 返回 <code>(单词, 次数)</code>。按空白分词，忽略大小写和每个词两端的 <code>.,!?</code>。去掉标点后为空的部分不算单词。",
        "返回小写单词，并列时选字母顺序最靠前的。没有单词时返回 <code>None</code>。"
      ],
      syntaxNote: "键不存在时，<code>get</code> 返回备用值 <code>0</code>。最后的赋值才会添加新条目。",
      hints: ["对 <code>Zoo! ant zoo ANT.</code>，这次按字母顺序选出的词和按首次出现顺序选出的一样吗？"],
      explain: [
        "使用 <code>&gt;</code> 而不是 <code>&gt;=</code>，能在词频相等时保留按字母表排在最前面的词。"
      ],
      testLabels: ["简单句子", "大小写与标点", "次数并列按字母顺序取前", "单个单词", "没有剩余单词", "忽略全是标点的片段"]
    },
    variant: {
      title: "共同成员与独有成员",
      prompt: "两个社团想知道哪些人同时参加了两个社团，哪些人只参加了一个。",
      specs: ["<code>compare(a, b)</code> 接收两份名单，返回由两个列表组成的元组：先是共同成员，再是只参加一个社团的人。", "两份结果都按字母顺序排列，每个姓名只出现一次。"],
      syntaxNote: "<code>^</code> 保留只在一个集合中出现的值。这里输出 <code>[1, 3]</code>。",
      hints: ["某个名字在一个社团中重复两次，在另一个社团里没有出现，应该放在哪里？"],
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
