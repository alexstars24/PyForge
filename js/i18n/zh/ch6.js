/* Chapter 6: Dictionaries, Tuples & Sets — Simplified Chinese Overlay (Lessons 6.1–6.6) */

export const ZH_CH6 = {
  "6.1": {
    "title": "字典与哈希查找",
    "body": {
      "0": "列表可以按下标 0 取值。如果知道的是名字，而不是位置呢？字典允许你自己选择查找的依据，这个依据叫键。下面用键 <code>\"tea\"</code> 查找价格。",
      "2": "花括号包住整个字典。冒号连接键和值，逗号分隔不同的键值对。<code>prices</code> 后面的方括号用于取值。注意引号：<code>\"tea\"</code> 是文本，<code>tea</code> 则会被当成变量名。",
      "4": "字典是可变的：你可以按键读取对应的值、添加新的键值对、覆盖已有键的值，或用 <code>in</code> 检查某个键是否存在：",
      "5": {
        "title": "字典的创建、查找与更新",
        "items": [
          [
            "{key: value}",
            "冒号连接键和值，逗号分隔多对键值；{} 表示空字典。"
          ],
          [
            "d.get(k, default)",
            "键不存在时返回默认值，且不会修改原字典。"
          ]
        ]
      },
      "7": "第 2 行新增了键 <code>\"Venus\"</code>（如果键已存在，就会覆盖原来的值）。<code>\"Venus\" in masses</code> 检查的是<strong>键</strong>而不是值，底层通过哈希表快速定位。",
      "9": "键 <code>\"z\"</code> 不存在时，读取 <code>d[\"z\"]</code> 会报 <code>KeyError</code>。<code>d.get(\"z\", 0)</code> 则给出备用值。字典本身会改变吗？",
      "10": {
        "question": "第二行输出是什么？",
        "explanation": "<code>get</code> 返回 0，但不会新增键。字典里仍然只有 <code>\"a\"</code>，所以判断结果是假。"
      },
      "12": "<code>counts = {}</code> 建立空字典。更新时先读右侧：找出这个字母上次的计数，不存在就从零开始，然后加一。左侧的赋值把新计数写回字典。",
      "14": {
        "headers": [
          "字母",
          "之前的次数",
          "写回的次数"
        ],
        "rows": [
          [
            "b",
            "不存在 → 0",
            "1"
          ],
          [
            "a",
            "不存在 → 0",
            "1"
          ],
          [
            "n",
            "不存在 → 0",
            "1"
          ],
          [
            "a",
            "1",
            "2"
          ]
        ]
      }
    },
    "task": {
      "title": "词频统计器",
      "prompt": "每个单词出现了多少次？",
      "specs": [
        "<code>word_counts(text)</code> 返回字典，键是小写单词，值是出现次数。单词由空白字符分隔，标点保留。",
        "空白文字返回 <code>{}</code>。"
      ],
      "syntaxNote": "键不存在时，<code>get</code> 返回备用值 <code>0</code>。最后的赋值才会添加新条目。",
      "reflection": [
        "用 <code>get</code> 查了新键但没有赋值，会怎样？",
        "这次查询能得到默认值，但字典里仍然没有这个键。"
      ],
      "hints": [
        "先用 <code>text.lower().split()</code> 转小写并分词，再用 <code>counts[word] = counts.get(word, 0) + 1</code> 累加计数。"
      ],
      "explain": [
        "在 <code>\"Red blue red\"</code> 中，两种大小写都变成同一个键。首次读取用默认值 0，写回的次数是 1。",
        "再次出现时 <code>get</code> 读到 1，赋值写回 2。单独读取默认值不会改变字典。"
      ],
      "testLabels": [
        "大小写混合句子",
        "包含多余空白",
        "空白输入 -> {}"
      ]
    },
    "variant": {
      "title": "购物篮",
      "prompt": "编写 basket_total(prices, items)，计算购物篮的总价（单位：分）。",
      "specs": [
        "<code>prices</code> 是“商品名 → 整数价格（分）”的字典（<code>0</code> 是合法价格）；<code>items</code> 是商品名列表（每出现一次就计一次价）。",
        "返回整数总价（<code>items</code> 为空时返回 <code>0</code>）；如果 <code>items</code> 中有任何商品不在 <code>prices</code> 里，返回 <code>None</code>。"
      ],
      "syntaxNote": "<code>in</code> 判断键是否存在。即使存的值是 <code>0</code>，第一行输出仍是 <code>True</code>。",
      "hints": [
        "用 <code>if item not in prices: return None</code> 检查商品是否存在（不要用 <code>if not prices.get(item):</code>，否则会把合法的 <code>0</code> 元商品误判为缺失）。"
      ],
      "explain": [
        "单价 40 分的笔买两支，就加两次 40。遍历的是购物篮里的每一项，而非价格表中不重复的键。",
        "缺少键就结束计算。键存在但标价为零时，只是总价不增加，仍能继续计算。"
      ],
      "testLabels": [
        "重复商品",
        "免费商品",
        "缺失价格",
        "空订单"
      ]
    }
  },
  "6.2": {
    "title": "遍历字典与按类别分组",
    "body": {
      "0": "字典能查一种饮料的价格。可如果事先不知道有哪些饮料，要怎样打印整张菜单？<code>for item in prices:</code> 只给出键，也就是饮料名。<code>prices.values()</code> 只提供价格。菜单需要名字和对应的价格一起出现，<code>prices.items()</code> 正好提供这样的配对。",
      "1": {
        "title": "遍历字典",
        "items": [
          [
            "d.items()",
            "每次提供一对 (键, 值)，可以直接在一行里解包使用。"
          ]
        ]
      },
      "3": "第一轮 <code>items()</code> 给出一对值 <code>(\"water\", 150)</code>。前者赋给 <code>item</code>，后者赋给 <code>cents</code>。将 150 除以 100 得到 1.5，再按两位小数显示，输出 <code>water: $1.50</code>。",
      "5": "字典里键对应的值也可以是<strong>列表</strong>——这样就能轻松按类别分组。第一次遇到某个键时先给它建一个空列表，再把元素追加进去：",
      "6": {
        "title": "用“值为列表的字典”分组",
        "items": [
          [
            "if key not in groups:",
            "只在第一次遇到某个键时建立空列表，之后往里追加，避免覆盖已有数据。"
          ]
        ]
      },
      "8": "处理 <code>\"cat\"</code> 时，键 <code>\"c\"</code> 还不在 <code>groups</code> 里，第 5 行先建 <code>groups[\"c\"] = []</code>，第 6 行追加 <code>\"cat\"</code>。轮到 <code>\"car\"</code> 时，<code>\"c\"</code> 已经存在，跳过第 5 行直接往同一个列表里追加（如果少了这个 <code>if</code> 判断，<code>\"car\"</code> 就会把 <code>\"cat\"</code> 覆盖掉）。",
      "9": {
        "headers": [
          "单词",
          "键",
          "添加后这个键对应的值"
        ],
        "rows": [
          [
            "cat",
            "c",
            "[\"cat\"]"
          ],
          [
            "car",
            "c",
            "[\"cat\", \"car\"]"
          ],
          [
            "dog",
            "d",
            "[\"dog\"]"
          ]
        ]
      }
    },
    "task": {
      "title": "按首字母分组单词",
      "prompt": "把首字母相同的单词分到一起。",
      "specs": [
        "<code>group_by_letter(words)</code> 返回字典。键是小写首字母，值是按输入顺序排列的原单词列表。",
        "跳过空字符串。组内保留原拼写、大小写和重复项。"
      ],
      "syntaxNote": "键 <code>\"red\"</code> 对应的是一个列表，添加后变为 <code>[\"A\", \"B\"]</code>。",
      "reflection": [
        "每次读到新词都替换整组，会怎样？",
        "每个首字母最后只剩一个词，也就是最后出现的那个。"
      ],
      "hints": [
        "先用 <code>if not word: continue</code> 跳过空字符串，再用 <code>word[0].lower()</code> 作键；首次遇到该键时先建空列表，再追加原单词。"
      ],
      "explain": [
        "<code>\"Cat\"</code> 对应新键 <code>\"c\"</code>，先给它一个空列表。<code>\"car\"</code> 使用同一个键，列表变为 <code>[\"Cat\", \"car\"]</code>。",
        "只把键转成小写。先跳过空字符串再读取位置 0，就不会越界。"
      ],
      "testLabels": [
        "行星与卫星名",
        "跳过空字符串",
        "空列表 -> {}"
      ]
    },
    "variant": {
      "title": "按分数线筛选字典",
      "prompt": "哪些人达到了及格线？",
      "specs": [
        "<code>passing_scores(scores, cutoff=60)</code> 接收姓名与分数的字典，返回新字典，包含分数达到或超过及格线的姓名及其分数。",
        "原字典保持不变。"
      ],
      "syntaxNote": "每轮 <code>items()</code> 提供一个键和对应的值。",
      "hints": [
        "新建一个空字典，遍历 <code>scores.items()</code>，把满足 <code>score &gt;= cutoff</code>（含等于）的键值对放进新字典。"
      ],
      "explain": [
        "分界为 60 时，60 分会保留，59 分被跳过。",
        "<code>items()</code> 同时提供名字和分数，新字典仍把原来的名字与对应分数配对。"
      ],
      "testLabels": [
        "默认分数线 60",
        "自定义分数线 80",
        "无人及格 -> {}"
      ]
    }
  },
  "6.3": {
    "title": "元组与解包",
    "body": {
      "0": "菜单把名字和价格配成一对。地图上的点也需要两个值：横坐标和纵坐标。交换它们，可能就到了另一个地方。元组（tuple）<code>(3, 4)</code> 按顺序保存这两个值。与列表不同，元组里的某一项不能被直接替换。",
      "1": "元组也像列表一样按位置读取。只放一项时要保留逗号：<code>(5,)</code> 是元组，而 <code>(5)</code> 只是数字 5。两个数构成的元组可以当字典的键，含有列表的元组则不行。",
      "2": {
        "title": "元组、解包与 map()",
        "items": [
          [
            "(5,)",
            "决定元组的是逗号；(5) 没有逗号，只是普通整数 5。"
          ],
          [
            "map(int, seq)",
            "传入函数名 int（不加括号！），在解包时依次转换每一项。"
          ]
        ]
      },
      "5": "<strong>解包（unpacking）</strong>可以把元组里的各个元素在一行里直接赋给多个有名字的变量，代码更清晰：",
      "7": "返回语句把商和余数组成 <code>(3, 2)</code>。解包按位置将 3 赋给 <code>q</code>，将 2 赋给 <code>r</code>。前面 <code>for item, cents in prices.items()</code> 用的就是这条规则。",
      "9": "列表也能解包。如果一行输入是 <code>12 5</code>，可以直接给拆出的两段文本命名，再转成数字。",
      "11": "两个名字正好需要两个值。只有一个或有三个都会引发 <code>ValueError</code>。如果数量不固定，可以保留整个列表。",
      "13": "想把一行输入拆分并一次性转成整数，可以把 <code>map(int, ...)</code> 和解包合用。注意传入的是函数名 <code>int</code> 本身——不要写成 <code>int()</code>，否则会立刻调用它：",
      "15": "从内往外读第 1 行：输入 <code>12 5</code> 时，<code>input().split()</code> 先拆出 <code>[\"12\", \"5\"]</code>，<code>map(int, ...)</code> 在解包取值时把每一项转成整数，最后 <code>a</code> 得到 <code>12</code>、<code>b</code> 得到 <code>5</code>。",
      "16": "注意 <code>map</code> 对象只能被读取<strong>一次</strong>。第二次对它调用 <code>list(values)</code> 时，里面已经没有剩余项，会返回空列表 <code>[]</code>："
    },
    "task": {
      "title": "汇总统计元组",
      "prompt": "编写 stats(nums)，返回非空数字列表的最小值、最大值和平均值。",
      "specs": [
        "按固定顺序返回三元组 <code>(min_val, max_val, avg)</code>，只对 <code>avg</code> 舍入到小数点后 2 位。"
      ],
      "syntaxNote": "<code>return (a, b)</code> 返回一个元组。这里输出 <code>(2, 8)</code>。",
      "reflection": [
        "每个数都增加 2，平均值也增加 2 吗？",
        "会。比如三个数的总和增加 6，分母仍然是 3。"
      ],
      "hints": [
        "算出 <code>avg = sum(nums) / len(nums)</code> 后，返回 <code>(min(nums), max(nums), round(avg, 2))</code>。"
      ],
      "explain": [
        "<code>[2, 3, 5]</code> 的总和为 10，平均数舍入后是 3.33。",
        "元组的三个位置含义不同。返回 <code>(2, 5, 3.33)</code> 后，调用者可以按 <code>low, high, mean</code> 解包。"
      ],
      "testLabels": [
        "[10, 20, 30]",
        "[2, 5, 7]",
        "负数 [-8, -2, -5]",
        "单元素 [4]"
      ]
    },
    "variant": {
      "title": "二维中点坐标",
      "prompt": "求平面上两点之间的中点。",
      "specs": [
        "<code>midpoint(p1, p2)</code> 接收两个 <code>(x, y)</code> 元组，按相同格式返回中点坐标，不舍入。"
      ],
      "syntaxNote": "解包后 x 为 <code>4</code>，y 为 <code>7</code>。这里输出 <code>(7, 4)</code>。",
      "hints": [
        "先解包两个点（<code>x1, y1 = p1</code>、<code>x2, y2 = p2</code>），再返回 <code>((x1 + x2) / 2, (y1 + y2) / 2)</code>。"
      ],
      "explain": [
        "对于 <code>(2, 8)</code> 和 <code>(6, 4)</code>，2 与 6 配对，8 与 4 配对。",
        "中点是 <code>(4.0, 6.0)</code>。解包给坐标命名后，能看清每次求平均用的是两点的同一坐标。"
      ],
      "testLabels": [
        "(0, 0) 与 (4, 6)",
        "(-2, 5) 与 (6, -1)"
      ]
    }
  },
  "6.4": {
    "title": "集合与快速成员检测",
    "body": {
      "0": "还记得猜词游戏里猜错两次 z 只算一种错误吗？如果只想知道出现过哪些字母，不在乎重复几次，怎么记录？集合（set）只保留每种元素一份。像查询字典的键一样，可以快速查一个元素在不在集合里。集合的显示顺序没有保证。",
      "1": "注意：创建空集合必须写 <code>set()</code>——一对空花括号 <code>{}</code> 始终创建的是空字典。",
      "2": {
        "title": "集合的创建与常用操作",
        "items": [
          [
            "set()",
            "创建空集合必须写 set()；空花括号 {} 是空字典。"
          ],
          [
            "无序去重",
            "集合自动去重且不保证顺序；需要固定顺序时套一层 sorted(s)。"
          ]
        ]
      },
      "4": "字符串有四个字符，但只有三种。集合排序后得到 <code>['b', 'k', 'o']</code>。如果重复次数或原来的顺序很重要，就用列表。",
      "6": "<code>A &lt;= B</code> 判断 A 的每个元素是否也在 B 中。下表的运算会得到新的集合。<code>sorted(A)</code> 则返回一个升序列表。",
      "7": {
        "headers": [
          "表达式",
          "含义",
          "当 A={1,2,3}, B={2,3,4} 时"
        ],
        "rows": [
          [
            "A | B",
            "并集（在 A 或 B 中）",
            "{1, 2, 3, 4}"
          ],
          [
            "A & B",
            "交集（同时在 A 和 B 中）",
            "{2, 3}"
          ],
          [
            "A - B",
            "差集（在 A 中，但不在 B 中）",
            "{1}"
          ],
          [
            "A ^ B",
            "对称差集（只在 A 或只在 B 中）",
            "{1, 4}"
          ]
        ]
      },
      "9": "既可以把列表传给 <code>set([...])</code> 建集合（自动去掉重复项），也可以直接用花括号 <code>{...}</code> 写出不重复的元素。运行下面代码，观察交集（<code>&amp;</code>）和差集（<code>-</code>）：",
      "11": "可以看到 <code>\"Vega\"</code> 在 <code>a</code> 里只保留了一份；<code>a &amp; b</code> 只保留两边共有的 <code>{\"Vega\"}</code>，而 <code>a - b</code> 从 <code>a</code> 里去掉 <code>\"Vega\"</code> 后剩下 <code>{\"Sirius\", \"Rigel\"}</code>。"
    },
    "task": {
      "title": "比较两个列表",
      "prompt": "编写 compare_lists(list_a, list_b)，找出两个列表共有的值和只在 list_a 里出现的值。",
      "specs": [
        "返回二元组 <code>(shared, only_in_a)</code>，两项都是升序排列且不含重复项的列表。"
      ],
      "syntaxNote": "<code>&amp;</code> 求交集，<code>b - a</code> 保留 b 中有而 a 中没有的值。",
      "reflection": [
        "把某个数多写一遍，会改变两个列表共有的值吗？",
        "不会。判断成员只关心出现过没有，不关心出现几次。"
      ],
      "hints": [
        "先把两个列表转成集合（<code>a = set(list_a)</code>、<code>b = set(list_b)</code>），再返回 <code>(sorted(a &amp; b), sorted(a - b))</code>。"
      ],
      "explain": [
        "对于 <code>[3, 1, 3]</code> 和 <code>[1, 2]</code>，共有的是 1。从第一组去掉第二组的元素后只剩 3。",
        "转成集合时去重，再排序得到顺序确定的列表。"
      ],
      "testLabels": [
        "含重复项的数字列表",
        "字符串列表",
        "没有交集",
        "空列表"
      ]
    },
    "variant": {
      "title": "全字母句判断（Pangram）",
      "prompt": "这段文字是否包含全部 26 个英文字母？",
      "specs": [
        "<code>is_pangram(text)</code> 返回 <code>True</code> 或 <code>False</code>。只考虑 a–z，忽略大小写。"
      ],
      "syntaxNote": "<code>set</code> 只保留不同字符。<code>&lt;=</code> 判断左边的每一项是否都在右边。",
      "hints": [
        "判断 26 个英文字母集合是否是转小写后字符集合的子集：<code>set(\"abcdefghijklmnopqrstuvwxyz\") &lt;= set(text.lower())</code>。"
      ],
      "explain": [
        "左侧集合包含全部必需字母，右侧包含转为小写后实际出现的不同字符。",
        "<code>&lt;=</code> 允许多出的数字和空格。但缺一个字母就不满足，其他字母出现多少次都没用。"
      ],
      "testLabels": [
        "经典全字母句 -> True",
        "缺少字母 -> False",
        "全大写字母表 -> True"
      ]
    }
  },
  "6.5": {
    "title": "两张牌凑目标数",
    "body": {
      "0": "桌上有三张牌：4、4、7。能挑两张加起来得到 8 吗？拿走一张 4 后，牌面点数的集合仍然是 <code>{4, 7}</code>。为什么答案却变了？",
      "2": "左列的编号表示你拿的是哪一张牌，右列是牌面点数。位置 0 和 1 各有一张 4。两张牌可以各用一次，但不能把位置 0 的同一张牌用两次。",
      "4": "怎么知道有没有漏掉某种搭配？想象你先按住一张牌，再沿着这一行看还能选哪张。三张牌只有三种位置组合。",
      "5": {
        "headers": [
          "位置",
          "点数",
          "和"
        ],
        "rows": [
          [
            "0, 1",
            "4 + 4",
            "8"
          ],
          [
            "0, 2",
            "4 + 7",
            "11"
          ],
          [
            "1, 2",
            "4 + 7",
            "11"
          ]
        ]
      },
      "6": "位置组合 <code>(0, 2)</code> 和 <code>(1, 2)</code> 拿的是不同的两张牌，总和都是 11，但点数配对都是同一个 <code>(4, 7)</code>。把结果放进 <code>set</code>（集合）里，就能保证每种点数组合只保留一次。",
      "8": "元组有个细节：顺序不同就算不同的元组，所以 <code>(5, 2) == (2, 5)</code> 是 <code>False</code>。为了让同一对点数不管先后顺序都能对齐，统一用 <code>(min(a, b), max(a, b))</code> 把较小的数放前面：",
      "10": "两种顺序都统一成 <code>(2, 5)</code> 后，集合就会自动去重只留一份。最后调用 <code>sorted(routes)</code> 会返回一个按第一项升序（第一项相同再按第二项）排列的列表：<code>[(1, 8), (2, 5)]</code>。",
      "12": "先看两张牌 2 和 5。同样做减法，一种顺序得到 −3，另一种顺序得到 3。一种排法叫一个排列。换成四张牌后，顺序不同会影响算式能否得到 24。",
      "13": "<code>from itertools import permutations</code> 导入排列函数，之后可以直接用函数名调用。每种排列是一个元组。如果两张牌点数相同，互换后得到的数列一样，集合可以去掉这些重复排列。",
      "16": "四个数之间有三个运算符，表中 <code>o1</code>、<code>o2</code>、<code>o3</code> 分别代表一个运算符。括号决定先算哪部分。例如 <code>(2 + 3) * 4</code> 得到 20，<code>2 + (3 * 4)</code> 却得到 14。四个数共有五种分组方式。",
      "17": {
        "headers": [
          "编号",
          "括号结构"
        ],
        "rows": [
          [
            "1",
            "((a o1 b) o2 c) o3 d"
          ],
          [
            "2",
            "(a o1 (b o2 c)) o3 d"
          ],
          [
            "3",
            "(a o1 b) o2 (c o3 d)"
          ],
          [
            "4",
            "a o1 ((b o2 c) o3 d)"
          ],
          [
            "5",
            "a o1 (b o2 (c o3 d))"
          ]
        ]
      },
      "19": "很多分数只能以近似值存进浮点数。数学上 <code>8 / (3 - 8 / 3)</code> 等于 24，Python 算出的结果却可能略小于 24。<code>abs</code> 取差值的绝对值。<code>1e-6</code> 表示百万分之一。",
      "21": "先减 24，再用 <code>abs</code> 取绝对值，得到的就是与目标的距离。比 24 略大或略小都可以，重要的是相差多少，而不是偏向哪边。",
      "23": "<code>8 / (3 - 3)</code> 会怎样？括号内的差是零，这个除法没有定义。辅助函数可以用 <code>None</code> 表示本次结果无效。后续运算如果收到这个标记，也就没有可供计算的数字了。",
      "25": "试试 <code>safe_div(8, 2)</code>：三个判断都不成立，返回 4.0。换成 <code>safe_div(8, 0)</code>，最后一项成立，根本不会执行除法。如果后续计算依赖这个无效结果，也应该视为无效。",
      "27": "先试一个小问题：只用加减法，两张牌能凑出 7 吗？每个候选式都要有一个用于判断的数值和一段用于展示的文本。把它们放在同一个二元组里。",
      "29": "当 <code>a</code> 为 2、<code>b</code> 为 9 时，第一对是 <code>(11, \"2 + 9\")</code>。循环把 11 交给 <code>value</code>、算式文本交给 <code>text</code>。这样既能比较数值，又能保留可能需要显示的算式。",
      "30": "只有 <code>9 - 2</code> 成立。两张牌不用决定括号的位置。换成三张牌，即使数字和运算符顺序固定，也可能算出不同的结果。",
      "32": {
        "headers": [
          "算式",
          "先算",
          "再算"
        ],
        "rows": [
          [
            "(9 - 5) - 2",
            "9 - 5 = 4",
            "4 - 2 = 2"
          ],
          [
            "9 - (5 - 2)",
            "5 - 2 = 3",
            "9 - 3 = 6"
          ]
        ]
      },
      "33": "看四张牌最后一次运算的左右两边各用了几张牌。左一右三时，右边三张有两种括号放法；左三右一也有两种。左右各两张时只有一种。合起来就是前面的五种。",
      "34": "某个算式除以零，只说明这个算式不可用。说整手牌无解，就需要确认所有可能的算式都不成立。"
    },
    "task": {
      "title": "找出所有符合条件的点数组合",
      "prompt": "编写 target_pairs(cards, target)，找出所有和等于 target 的不同牌面对。",
      "specs": [
        "<code>cards</code> 是整数列表，<code>target</code> 是目标整数。必须选取 <code>cards</code> 里两个<strong>不同位置</strong>的牌（所以像 <code>(4, 4)</code> 这样相等的牌对，手里至少要有两张 <code>4</code>）。",
        "每对按 <code>(较小值, 较大值)</code> 排列，去掉重复的数值对，按升序以列表形式返回。",
        "没有符合条件的组合时返回 <code>[]</code>，且不得修改原列表 <code>cards</code>。"
      ],
      "syntaxNote": "内层括号把两个数配成一个元组，外层括号把这个元组传给 <code>add</code>。<code>sorted</code> 返回列表，不是集合。",
      "hints": [
        "用双层下标循环，内层 <code>j</code> 从 <code>i + 1</code> 开始，保证不会把同一张牌用两次。",
        "把符合条件的牌对统一整理成 <code>(min(a, b), max(a, b))</code> 放进集合去重，最后返回 <code>sorted(pairs)</code>。"
      ],
      "explain": [
        "手牌为 <code>[7, 3, 3]</code>，目标是 10。位置 0 能配位置 1 或 2。从 <code>i + 1</code> 开始找第二张，保证两个位置不同。",
        "两种拿法都把小数值放前面，得到 <code>(3, 7)</code>，集合只保留一份。两张 3 相加只有 6，不计入答案。",
        "最后才把结果排成列表，原来的手牌没有被排序，也没有被取走。"
      ],
      "testLabels": [
        "重复组合与相同点数",
        "不能重复使用同一张牌",
        "三张相同的牌只有一种答案",
        "空手牌",
        "零和负数",
        "只有一张牌",
        "保持手牌原顺序"
      ],
      "reflection": [
        "为什么不能一开始就把手牌去重？",
        "两张 5 能凑成 10。先删掉一张就丢了合法选择。该去重的是答案。"
      ]
    },
    "variant": {
      "title": "24 点求解器与必有解发牌器",
      "prompt": "选做挑战：四张牌能否算出 24？挑战的第 1–6 页会分别讨论顺序、括号和除法对结果的影响。最后还要能随机发出一手有解的牌。",
      "specs": [
        "<code>solve_24(nums)</code> 接收四个 1 到 13 的整数，返回一个算式字符串，无解返回 <code>None</code>。每张牌恰好用一次，相同点数的牌也要分别使用。",
        "只允许 <code>+</code>、<code>-</code>、<code>*</code>、<code>/</code> 和括号。结果与 24 的差的绝对值要小于 <code>0.000001</code>，不能除以零。",
        "<code>deal_24()</code> 返回 <code>(cards, expression)</code>，即四个随机点数组成的列表及其有效算式。正确算式可以和样例不同。"
      ],
      "syntaxNote": "两种顺序得到不同的差。f 字符串显示算式，后面的算术表达式算出它的值。",
      "hints": [
        "遍历 <code>set(permutations(nums))</code>、三层运算符 <code>(\"+\", \"-\", \"*\", \"/\")</code>，并测试全部 5 种括号分组结构。",
        "写一个辅助函数 <code>apply_op(x, op, y)</code>：遇到除数为零或任一参数已是 <code>None</code> 时返回 <code>None</code>，这样只跳过当前无效算式。"
      ],
      "explain": [
        "在 <code>8 / (3 - (8 / 3))</code> 中，内层商约为 2.667。用 3 减去它余下约三分之一，8 再除以这个分数，得到的结果接近 24。",
        "每个候选项都同时保留数值和算式文本。无效除法只让当前候选式得到 <code>None</code>。找到匹配就返回文本，全部试完仍不成功才返回 <code>None</code>。",
        "每次发牌都重新抽四张。只有求解函数为这手牌找到了算式，才把牌和算式一起返回。"
      ],
      "testLabels": [
        "经典分数牌型 [3, 3, 8, 8]",
        "分数牌型 [1, 3, 4, 6]",
        "常规牌型 [4, 7, 8, 8]",
        "无解牌型 [1, 1, 1, 1] -> None",
        "deal_24() 连续发出 5 副保证有解的牌"
      ]
    }
  },
  "6.6": {
    "title": "第 6 章复习",
    "body": {},
    "task": {
      "title": "出现频率最高的词",
      "prompt": "编写 most_common_word(text)，找出出现次数最多的词及其次数。",
      "specs": [
        "按空白分词，把每个词转为小写并去掉两端的 <code>.,!?</code>（去掉后变空的直接跳过）。",
        "返回次数最高的 <code>(word, count)</code>；次数并列时按字母顺序取靠前的（例如 <code>'ant'</code> 胜过 <code>'zoo'</code>）。没有任何有效词时返回 <code>None</code>。"
      ],
      "syntaxNote": "<code>strip(\"!?\")</code> 只移除两端的这两种字符，不动中间。<code>get</code> 只读取值，给键赋值才会保存，所以第二次查询能读到新值。",
      "reflection": [
        "<code>zoo</code> 和 <code>ant</code> 次数相同时，谁先出现重要吗？",
        "不重要。按字母顺序决定，即使 <code>ant</code> 最后出现也选它。"
      ],
      "hints": [
        "先用 <code>word.lower().strip(\".,!?\")</code> 清理并跳过空串；找最大值时按 <code>sorted(counts)</code> 顺序遍历，且只在次数严格更大（<code>&gt;</code>）时更新，平局自然保留字母靠前的词。"
      ],
      "explain": [
        "<code>\"Zoo! apple zoo APPLE.\"</code> 清理后两个单词各出现两次。键排序后 <code>apple</code> 在前。",
        "只有更高的计数才替换当前结果，所以平局时保留排在前面的词。纯标点清理后为空，不计入次数。"
      ],
      "testLabels": [
        "简单句子",
        "大小写与标点",
        "次数并列按字母顺序取前",
        "单个单词",
        "没有剩余单词",
        "忽略全是标点的片段",
        "后出现的单词按字母顺序胜出"
      ]
    },
    "variant": {
      "title": "共同成员与独有成员",
      "prompt": "两个社团想知道哪些人同时参加了两个社团，哪些人只参加了一个。",
      "specs": [
        "<code>compare(a, b)</code> 接收两份名单，返回由两个列表组成的元组：先是共同成员，再是只参加一个社团的人。",
        "两份结果都按字母顺序排列，每个姓名只出现一次。"
      ],
      "syntaxNote": "<code>^</code> 保留只在一个集合中出现的值。这里输出 <code>[1, 3]</code>。",
      "hints": [
        "转成集合后，共同成员用交集 <code>set_a &amp; set_b</code>，只在一个社团里的成员用对称差 <code>set_a ^ set_b</code>。"
      ],
      "explain": [
        "对于 <code>[1, 2, 2]</code> 和 <code>[2, 3]</code>，只有 2 是共有的，1 和 3 都只出现在一侧。",
        "对称差包含两个方向。只做一次集合减法就会漏掉第二组里的 3。"
      ],
      "testLabels": [
        "含重复项的重叠名单",
        "其中一份名单为空",
        "单份名单内部有重复"
      ]
    }
  }
};
