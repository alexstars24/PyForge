/* Chapter 5: Strings & Lists — Simplified Chinese Overlay (Lessons 5.1–5.7) */

export const ZH_CH5 = {
  "5.1": {
    "title": "索引与切片",
    "body": {
      "0": "循环可以逐个读完 <code>\"ORBIT\"</code>。可如果只想看首尾两个字母呢？用来标明位置的编号叫索引（index）。<code>word[0]</code> 里的方括号表示按位置取字符，0 代表第一个位置。<code>len(word)</code> 则告诉你总共有几个字符。",
      "1": {
        "headers": [
          "字符",
          "O",
          "R",
          "B",
          "I",
          "T"
        ],
        "rows": [
          [
            "下标",
            "0",
            "1",
            "2",
            "3",
            "4"
          ],
          [
            "从末尾数",
            "-5",
            "-4",
            "-3",
            "-2",
            "-1"
          ]
        ]
      },
      "3": "一共五个字符，但从 0 开始编号，所以最后一个下标是 4。负下标从另一端数：<code>word[-1]</code> 和 <code>word[4]</code> 取到的都是 <code>\"T\"</code>。",
      "5": "切片可以取出一段连续的字符。<code>word[1:4]</code> 从下标 1 开始，在下标 4 之前停下。实际取到的是 1、2、3 三个位置，结果为 <code>\"RBI\"</code>。",
      "6": "<code>[:2]</code> 省略起点，从头开始。<code>[2:]</code> 省略终点，一直取到末尾。第二个冒号后面是步长。<code>[::-1]</code> 省略了两端，步长为 −1，所以从最后一个字符开始，逐个向前读完整个字符串。",
      "7": {
        "title": "索引与切片格式",
        "items": [
          [
            "从 0 开始",
            "第一个元素下标是 0，最后一个元素下标是 -1（或 len(s) - 1）。"
          ],
          [
            "不含终点",
            "s[1:4] 取出下标 1、2、3，在 4 之前停下。"
          ]
        ]
      },
      "10": "单个下标越界（例如 <code>\"ORBIT\"[10]</code>）会触发 <code>IndexError</code> 报错；而切片遇到越界会自动停在末尾，不会报错，例如 <code>\"ORBIT\"[2:99]</code> 直接返回 <code>\"BIT\"</code>。",
      "11": "要在字符串里替换或删除字符，用 <code>.replace(old, new)</code>。把 <code>new</code> 写成空字符串 <code>\"\"</code> 就能删掉所有匹配的 <code>old</code>（原字符串保持不变）："
    },
    "task": {
      "title": "回文判断器",
      "prompt": "编写 is_palindrome(text)，判断字符串正读和倒读是否相同。",
      "specs": [
        "返回 <code>True</code> 或 <code>False</code>。忽略空格和大小写，但保留标点符号（逗号等标点参与比较）。",
        "空字符串或全空格字符串返回 <code>True</code>。"
      ],
      "syntaxNote": "<code>lower()</code> 把字母转成小写，<code>replace(\" \", \"\")</code> 去掉空格，得到 <code>abcd</code>。<code>[::-1]</code> 反转字符串。",
      "reflection": [
        "反转两次能还原原文吗？",
        "能。每个字符移到对面，再移回原位置。"
      ],
      "hints": [
        "先用 <code>text.lower().replace(\" \", \"\")</code> 去大小写和空格（保留标点），再和反转切片 <code>cleaned[::-1]</code> 比较。"
      ],
      "explain": [
        "<code>\"Never odd or even\"</code> 忽略大小写和空格后变成 <code>\"neveroddoreven\"</code>。",
        "步长为 −1 的切片逆序读取清理后的字符。比较清理后正反两个方向的文本，空格就不会影响结果。"
      ],
      "testLabels": [
        "Race car -> True",
        "level -> True",
        "Never odd or even -> True",
        "Python -> False",
        "空字符串 -> True"
      ]
    },
    "variant": {
      "title": "银行卡号脱敏",
      "prompt": "隐藏卡号中最后四位以外的所有数字。",
      "specs": [
        "<code>mask_card(number)</code> 接收字符串，返回同样长的字符串。每个隐藏的数字显示为 <code>*</code>。",
        "卡号不超过四位时原样返回。"
      ],
      "syntaxNote": "<code>[-2:]</code> 取最后两个字符 <code>EF</code>。重复三个问号得到 <code>???</code>。",
      "hints": [
        "若 <code>len(number) &lt;= 4</code> 直接返回原文；否则把 <code>\"*\" * (len(number) - 4)</code> 和末尾四位 <code>number[-4:]</code> 拼接起来。"
      ],
      "explain": [
        "<code>\"123456\"</code> 的末四位是 <code>\"3456\"</code>，前两个位置用星号替代。",
        "不足四位就没有要隐藏的位置。全程使用文本还可以保留开头的零。"
      ],
      "testLabels": [
        "16 位卡号",
        "6 位编号",
        "4 位保持不变",
        "2 位保持不变"
      ]
    }
  },
  "5.2": {
    "title": "字符串不可变性、split() 与 join()",
    "body": {
      "0": "字符串是<strong>不可变的</strong>（immutable）：你不能就地修改字符串里的字符。<code>.upper()</code>（全大写）和 <code>.title()</code>（每个词首字母大写）这类方法都会返回一个<strong>新字符串</strong>，原字符串保持不变：",
      "2": "第 2 行把新字符串 <code>\"Ada\"</code> 直接交给 <code>print</code> 而没有保存，所以第 3 行里 <code>word</code> 依然是 <code>\"aDa\"</code>。想保留修改后的文本，就赋给一个变量：<code>fixed = word.title()</code>。",
      "4": "<code>split()</code> 把连续的空格或制表符视为一个分隔符。指定了分隔符则不同，<code>\"a,,b\".split(\",\")</code> 会保留中间的空项。<code>\"-\".join(words)</code> 在相邻的字符串之间放入连字符。",
      "5": {
        "title": "拆分与拼接字符串",
        "items": [
          [
            "sep.join(list)",
            "分隔符写在 .join() 前面；列表中的每一项都必须是字符串。"
          ],
          [
            "不可变",
            "字符串方法会返回新文本，想保留结果需要赋给变量。"
          ]
        ]
      },
      "7": "读 <code>\"-\".join(words)</code> 时，以点号为界。左边是分隔符，括号里是要连接的各段文字。两个单词中间只有一个空隙，所以只出现一个连字符。换成 <code>\"\".join(words)</code>，分隔符为空，两个单词就紧贴在一起。",
      "9": "当用户在一行里输入多个数（例如 <code>12 5</code>）时，<code>input()</code> 依然只返回一个字符串。调用 <code>.split()</code> 把它拆成字符串列表，再把每一项转换成数字后做计算：",
      "11": "输入 <code>12  5</code> 后，<code>parts</code> 是 <code>[\"12\", \"5\"]</code>。因为两项都还是字符串，<code>parts[0] + parts[1]</code> 会拼接成 <code>\"125\"</code>；分别用 <code>int()</code> 转换后再相加才得到 <code>17</code>。",
      "12": "你也可以给 <code>.strip(...)</code> 传入指定字符，它会从字符串两端移除这些字符，但中间的字符不受影响："
    },
    "task": {
      "title": "规范化英文姓名",
      "prompt": "编写 normalize_name(raw)，清理姓名里的多余空白和大小写。",
      "specs": [
        "去掉首尾空白，并把单词之间任意连续的空格或制表符替换为单个空格。",
        "每个单词首字母大写、其余字母小写；空白输入返回 <code>\"\"</code>。"
      ],
      "syntaxNote": "<code>split()</code> 返回单词列表，<code>join</code> 在单词之间插入分隔符。<code>title()</code> 把 <code>bLUE</code> 变为 <code>Blue</code>。",
      "reflection": [
        "拆成单词再拼接，能恢复原来所有空格吗？",
        "默认的 <code>split()</code> 做不到。一个空格和多个空格都可能拆出同一组单词。"
      ],
      "hints": [
        "<code>raw.split()</code> 会自动按连续空格或制表符拆分并去掉两端空白，再用 <code>\" \".join(...)</code> 和 <code>.title()</code> 即可。"
      ],
      "explain": [
        "拆分 <code>\"  aDA   loVELAce \"</code> 得到两个单词，连接时只在两个单词中间放一个空格。",
        "<code>title()</code> 返回 <code>\"Ada Lovelace\"</code>。空白输入拆不出单词，连接结果就是空字符串。"
      ],
      "testLabels": [
        "多余空格与大小写混杂",
        "全小写双词姓名",
        "制表符与多个空格",
        "空白输入 -> ''"
      ]
    },
    "variant": {
      "title": "提取姓名首字母缩写",
      "prompt": "把姓名缩写成首字母。",
      "specs": [
        "<code>initials(full_name)</code> 按原顺序返回每个单词的大写首字母，每个字母后面都有一个英文句点。",
        "忽略多余空格。空白姓名返回 <code>\"\"</code>。"
      ],
      "syntaxNote": "下标 <code>0</code> 取第一个字符。两行分别输出 <code>R</code> 和 <code>A B</code>。",
      "hints": [
        "先用 <code>full_name.split()</code> 拆出单词，对每个单词取 <code>word[0].upper() + \".\"</code> 拼起来。"
      ],
      "explain": [
        "<code>\"ada  lovelace\"</code> 拆成两个非空单词，每个提供首字母的大写形式和一个句点。",
        "每个单词都带句点，包括最后一个。空输入则保留初始的空字符串。"
      ],
      "testLabels": [
        "Albert Einstein -> A.E.",
        "三个单词的姓名",
        "空白输入 -> ''"
      ]
    }
  },
  "5.3": {
    "title": "列表与集合数据变换",
    "body": {
      "0": "如果要记录 100 份测验成绩或不断变化的购物车，给每个值单独起变量名（<code>score1</code>、<code>score2</code>、...、<code>score100</code>）根本行不通。<strong>列表（<code>list</code>）</strong>用方括号把一组有序数据收在一个变量名下：<code>scores = [88, 92, 79]</code>。",
      "1": "<code>scores[0]</code> 读取第一个分数。<code>len(scores)</code> 统计个数，<code>sum(scores)</code> 求和，<code>min</code> 和 <code>max</code> 分别求最小值和最大值。列表切片的写法和字符串相同。",
      "2": {
        "title": "列表的创建、读取与修改",
        "items": [
          [
            "可变（mutable）",
            "列表会就地修改；切勿写成 xs = xs.append(5)，因为 append 返回 None。"
          ],
          [
            "len / sum / min / max",
            "常用的内置统计函数，可直接用于数字列表。"
          ]
        ]
      },
      "5": "与字符串不同，<strong>列表是可变的（mutable）</strong>，你可以就地修改它的内容：替换指定位置的元素（<code>scores[0] = 95</code>）、在末尾追加元素（<code>scores.append(100)</code>），或移除并返回末尾元素（<code>scores.pop()</code>）。",
      "7": "给位置 0 赋值把 8 换成了 9。追加 7 后列表变长。<code>pop()</code> 又取走末尾的 7 并返回它，所以 <code>last</code> 保存了 7，列表现在以 6 结尾。",
      "8": "改变列表和返回一个值是两件事。下面这次赋值会把什么存进 <code>nums</code>？",
      "9": {
        "question": "下面这段有 bug 的代码会打印什么？",
        "options": [
          "[1, 2, 3]",
          "[1, 2]",
          "None",
          "报错"
        ],
        "explanation": "<code>nums.append(3)</code> 会就地修改列表并返回 <code>None</code>，再把返回值赋回给 <code>nums</code>，就把 <code>nums</code> 替换成了 <code>None</code>。"
      },
      "11": "用 <code>for x in nums:</code> 直接遍历列表中的每个元素，并将符合条件的结果收集进新列表：",
      "13": "循环开始前用 <code>big = []</code> 建一个空列表。读到 4 时不变，读到 12 时变成 <code>[12]</code>。下一个符合条件的是 19。最后的 3 仍在 <code>nums</code> 中，却没有进入 <code>big</code>。",
      "15": "可以用一个列表存放表格的各行，每行本身也是列表。读 <code>grid[1][0]</code> 时，第一个下标先选一行，第二个下标再从这一行里选一个元素。",
      "17": "这张表有 2 行 3 列：<code>len(grid)</code> 是 <code>2</code>（行数），<code>len(grid[0])</code> 是 <code>3</code>（列数）。要取到 <code>7</code>（第 0 行第 2 列），写 <code>grid[0][2]</code>。",
      "18": {
        "question": "这段代码会输出什么？",
        "explanation": "一次只看一对方括号。<code>grid[0]</code> 给出第一行，这行的第二个数是 1。<code>grid[1]</code> 给出第二行，这行的第一个数是 4。"
      }
    },
    "task": {
      "title": "筛选高于平均值的数",
      "prompt": "哪些数严格大于整组数的平均值？",
      "specs": [
        "<code>above_average(nums)</code> 返回新列表。保留原来的顺序，符合条件的重复值也要保留。",
        "输入为空列表时返回 <code>[]</code>。"
      ],
      "syntaxNote": "前两个函数分别求总和和元素个数。<code>append</code> 在末尾添加一项。",
      "reflection": [
        "所有数能都高于平均值吗？",
        "不能。全相等时没有数严格大于平均值；不全相等时至少有一个低于平均值。"
      ],
      "hints": [
        "先判断空列表（<code>if not nums: return []</code>）避免除以零，算出平均值后再筛选严格大于（<code>&gt;</code>）平均值的项。"
      ],
      "explain": [
        "<code>[2, 4, 6]</code> 的平均数是 4，只有 6 严格大于它。",
        "先用全部数据得到比较标准，再筛选。空列表没有平均数，提前返回可以避免除以零。"
      ],
      "testLabels": [
        "[10, 20, 30, 40] -> [30, 40]",
        "全部相等 -> []",
        "负数 [-10, -2, -6] -> [-2]",
        "空列表 -> []"
      ]
    },
    "variant": {
      "title": "前缀累计和",
      "prompt": "每收到一个数，当前累计总和是多少？",
      "specs": [
        "<code>running_sum(nums)</code> 返回一个等长列表，每个位置的值等于从开头到该位置的所有数之和。",
        "空列表返回 <code>[]</code>。"
      ],
      "syntaxNote": "每次调用添加一个值。最后得到 <code>[4, 9]</code>。",
      "hints": [
        "维护一个累计和 <code>total = 0</code> 和结果列表；每读一个数就加到 <code>total</code> 里，并立刻把更新后的 <code>total</code> 追加进列表。"
      ],
      "explain": [
        "输入 <code>[3, -1, 5]</code> 时，累计值依次是 3、2、7。",
        "每次更新后就追加，能保存三个阶段的结果。若循环结束才追加，只剩下 7。"
      ],
      "testLabels": [
        "[2, 5, -1, 4] -> [2, 7, 6, 10]",
        "单个元素",
        "空列表"
      ]
    }
  },
  "5.4": {
    "title": "可变性、别名共享与安全拷贝",
    "body": {
      "0": "假设 <code>a</code> 是原始购物清单。你写了 <code>b = a</code>，打算在 <code>b</code> 上试着改几项。原清单就安全了吗？之前对字符串调用 <code>lower()</code> 会得到新文本，列表的 <code>append</code> 却不一样。",
      "1": "列表<em>可以</em>就地修改。当两个变量名指向同一个列表时（称为<strong>别名，aliasing</strong>），通过其中一个变量修改列表，另一个变量看到的也会跟着变：",
      "2": {
        "question": "这段代码会打印什么？",
        "options": [
          "[1, 2]",
          "[1, 2, 3]",
          "[3]",
          "报错"
        ],
        "explanation": "两个名字指向同一个列表，都能看到新添加的元素。<code>b = a.copy()</code> 新建一份外层列表。如果里面还有列表，内层列表仍是共用的。"
      },
      "4": "第二个常见陷阱：<strong>永远不要在遍历一个列表的同时从这个列表里删除元素</strong>。当 <code>bad.remove(x)</code> 删掉第一个匹配的值 <code>x</code> 后，后面的每个元素都会向左挪一位，而 Python 的循环指针继续向右前进一步，导致紧接着的下一个元素被悄悄跳过：",
      "6": "删除 −1 后，列表变为 <code>[1, -2, 3]</code>。循环刚访问过下标 1，接下来去下标 2，看到的是 3。−2 已移到刚访问过的位置，因此漏掉了。把结果收集到另一个列表就不会发生这种移动。",
      "8": "<code>b = a.copy()</code> 会新建一份独立的外层列表，所以对一维列表 <code>b</code> 做追加不会影响 <code>a</code>：",
      "9": {
        "title": "避免别名共享与安全筛选",
        "items": [
          [
            "b = a 与 b = a.copy()",
            "b = a 让两个名字指向同一个列表；.copy() 会创建独立的外层列表。"
          ],
          [
            "安全筛选",
            "把符合条件的元素收集到新列表里，避免边遍历边删除导致漏项。"
          ]
        ]
      },
      "11": "但 <code>.copy()</code> 是<strong>浅拷贝</strong>：如果列表里嵌套了内层列表（各行），两个外层列表指向的仍是<em>同一批</em>内层列表。修改某一行里面的元素（<code>b[0][1] = 9</code>）会同时改变 <code>a</code>，而替换整行（<code>b[1] = [7, 8]</code>）只会影响 <code>b</code>：",
      "12": {
        "question": "这段代码会输出什么？",
        "explanation": "第一次赋值修改了共用行中的一个元素。第二次赋值只替换了 <code>b</code> 的一整行。"
      },
      "14": "重复一个列表时，重复的是对元素的引用。<code>[[0, 0]] * 3</code> 的三个位置指向同一行。每次循环新建一行，才能让各行彼此独立。"
    },
    "task": {
      "title": "不修改原列表地移除负数",
      "prompt": "保留所有非负读数。",
      "specs": [
        "<code>remove_negatives(nums)</code> 按原顺序返回一个新列表，零也要保留。原列表保持不变。"
      ],
      "syntaxNote": "把符合条件的数收集到新列表里，原列表不受影响，也不会漏掉元素。这里输出 <code>[4, 6]</code>。",
      "reflection": [
        "两个不同列表怎么会看起来一样？",
        "相等比较的是内容。改动一份再看另一份，才能发现两个名字是不是指向同一个列表。"
      ],
      "hints": [
        "不要在遍历 <code>nums</code> 时调用 <code>.remove()</code>——新建一个空列表，把所有 <code>&gt;= 0</code> 的元素追加进去。"
      ],
      "explain": [
        "处理 <code>[-2, -1, 0, 3]</code> 时，只有 0 和 3 加入新列表。",
        "遍历时没有从原列表删除元素，连续负数不会因位置移动而漏掉，调用者的列表也保持不变。"
      ],
      "testLabels": [
        "包含连续负数",
        "全是负数 -> []",
        "没有负数",
        "空列表"
      ]
    },
    "variant": {
      "title": "按原顺序去重",
      "prompt": "每个元素只保留第一次出现的那一项。",
      "specs": [
        "<code>unique_in_order(items)</code> 返回新列表，顺序按元素首次出现的先后排列。原列表保持不变。"
      ],
      "syntaxNote": "两个成员判断都输出 <code>True</code>。",
      "hints": [
        "新建空列表 <code>result = []</code>，遍历原列表时只在 <code>item not in result</code> 时才追加。"
      ],
      "explain": [
        "处理 <code>[3, 1, 3, 2]</code> 时，第二个 3 已经出现过，所以 1 后面只加入 2。",
        "在已收集的结果中检查重复，就能保留首次出现的顺序。"
      ],
      "testLabels": [
        "整数列表",
        "字符串列表",
        "空列表"
      ]
    }
  },
  "5.5": {
    "title": "排错练习：列表循环陷阱",
    "body": {
      "0": "既想保留选手原来的完赛顺序，又想看按用时排序的结果，怎么办？<code>sorted(a)</code> 给你一份排好序的新列表。如果不再需要原顺序，<code>a.sort()</code> 可以直接把原列表重新排列。",
      "2": "第一次 <code>print</code> 里 <code>a</code> 仍是 <code>[8, 2, 5]</code>，因为 <code>sorted(a)</code> 返回了新列表；第二次 <code>a</code> 变成 <code>[2, 5, 8]</code> 且 <code>result</code> 为 <code>None</code>，因为 <code>a.sort()</code> 就地修改了原列表。只要需要保留原列表顺序，就用 <code>sorted(a)</code>。",
      "3": "用第一个示例单步运行初始代码。<code>i</code> 等于多少时，<code>nums[i + 1]</code> 第一次指向不存在的元素？“检查”还会比较调用前后的输入列表。"
    },
    "task": {
      "title": "修复 sorted_gaps(nums)",
      "prompt": "修复 sorted_gaps(nums) 中的 bug，返回排序后相邻元素的差值列表。",
      "specs": [
        "把数值从小到大排序（<strong>不得修改</strong>原列表 <code>nums</code>），然后返回每对相邻元素的差值列表（例如 <code>[3, 7, 10]</code> → <code>[4, 3]</code>，相等的相邻项差为 <code>0</code>）。",
        "元素少于 2 个时返回 <code>[]</code>。"
      ],
      "syntaxNote": "两行分别输出 <code>[3, 5, 8]</code> 和 <code>[8, 3, 5]</code>。",
      "reflection": [
        "非空列表为什么间隔比数字少一个？",
        "第一个数没有前一个数。从第二个开始，每多一个数就多一对邻居。"
      ],
      "hints": [
        "Bug 1：<code>nums.sort()</code> 会改坏原列表，应改用 <code>s = sorted(nums)</code> 生成新列表。",
        "Bug 2：<code>range(len(s))</code> 会导致最后一步访问 <code>s[i + 1]</code> 越界，应改为 <code>range(len(s) - 1)</code>。"
      ],
      "explain": [
        "<code>sorted([9, 2, 5])</code> 新建 <code>[2, 5, 9]</code>，不修改原列表。相邻差是 3 和 4。",
        "三个值只有两对相邻项。左端下标最大为 1，这时右邻居仍在列表里。"
      ],
      "testLabels": [
        "[10, 3, 7, 15] -> [4, 3, 5]",
        "单个元素 -> []",
        "空列表 -> []",
        "相邻值相同"
      ]
    }
  },
  "5.6": {
    "title": "猜词游戏核心（Hangman）",
    "body": {
      "0": "谜底是 <code>moon</code> 时，猜一次 <code>o</code>，中间两个位置都会显示。连续两次猜 <code>z</code> 只算一次错误。单词中的位置数和猜过的不同字母数是两个不同的量。",
      "1": "这个游戏可以清晰地拆成两个函数：<code>mask_word(secret, guessed)</code> 负责生成当前已揭晓的字母掩码，<code>game_status(secret, guessed, max_wrong=6)</code> 负责统计不重复的猜错字母数，并报告 <code>\"won\"</code>、<code>\"lost\"</code> 或 <code>\"playing\"</code>：",
      "2": {
        "headers": [
          "secret",
          "guessed",
          "mask_word",
          "不重复猜错次数"
        ],
        "rows": [
          [
            "\"python\"",
            "['p', 'z', 't', 'z']",
            "\"p _ t _ _ _\"",
            "1（'z' 只计一次）"
          ],
          [
            "\"mars\"",
            "['m', 'a', 'r', 's']",
            "\"m a r s\"",
            "0 -> \"won\""
          ]
        ]
      },
      "3": "每一行描述某一时刻的游戏状态。在 <code>python</code> 这行，猜测记录中 z 出现两次，却只算一种错误。只要一个字母猜中过，它在原词里的所有位置都会显示。"
    },
    "task": {
      "title": "Hangman 核心引擎",
      "prompt": "为小写字母猜词游戏（Hangman）实现两个核心函数（<code>secret</code> 是小写谜底字符串，<code>guessed</code> 是已猜过的小写字母列表）。",
      "specs": [
        "<code>mask_word(secret, guessed)</code>：逐位检查 <code>secret</code>，若字符在 <code>guessed</code> 中就显示该字母，否则显示 <code>_</code>，用单个空格连接成字符串返回。",
        "<code>game_status(secret, guessed, max_wrong=6)</code>：优先判断胜利——只要 <code>secret</code> 的每个字母都在 <code>guessed</code> 里，就返回 <code>\"won\"</code>（即使同时达到了错误上限）。",
        "否则统计 <code>guessed</code> 中不在 <code>secret</code> 里的<strong>不重复</strong>字母数（重复猜错同一字母只计一次）：若该数量 <code>&gt;= max_wrong</code> 返回 <code>\"lost\"</code>，否则返回 <code>\"playing\"</code>。"
      ],
      "syntaxNote": "第一行输出 <code>True</code>，第二行输出 <code>b-a-b</code>。",
      "reflection": [
        "<code>moon</code> 有几个位置、几种字母？",
        "四个位置，三种字母。猜一次 o 就会显示两个位置。"
      ],
      "hints": [
        "<code>mask_word</code> 里逐字符收集（在 <code>guessed</code> 里就放原字母，否则放 <code>\"_\"</code>），再用 <code>\" \"</code> 连接。",
        "<code>game_status</code> 里先检查 <code>secret</code> 的每个字母是否都在 <code>guessed</code> 中（返回 <code>\"won\"</code>），再把不重复的猜错字母收进列表，比较个数与 <code>max_wrong</code>。"
      ],
      "explain": [
        "单词是 <code>\"moon\"</code>，猜过 <code>\"o\"</code>、<code>\"x\"</code>、<code>\"x\"</code>，两个 o 都会显示，重复的 x 只算一次错误。",
        "遮盖结果按原单词的位置生成，判负则按不同的错误字母计数。若已全部猜出，就先判胜。"
      ],
      "testLabels": [
        "部分字母已猜中",
        "尚未猜中任何字母",
        "重复字母同时揭晓",
        "所有字母均已猜中 -> won",
        "达到最大错误次数 -> lost",
        "重复猜错同一字母只计一次",
        "游戏仍在进行 -> playing",
        "同时满足猜中与错误上限"
      ]
    }
  },
  "5.7": {
    "title": "第 5 章复习",
    "body": {},
    "task": {
      "title": "各列合计",
      "prompt": "收到一张按行记录的文本表格。每一列的总和是多少？",
      "specs": [
        "<code>column_totals(lines)</code> 的参数是字符串列表。每个字符串是一行由空白分隔的整数。每行的整数个数相同，且至少有一个。",
        "按从左到右的顺序返回各列整数和组成的列表。没有任何行时返回 <code>[]</code>。"
      ],
      "syntaxNote": "<code>split()</code> 合并连续空白。下标 0 取到文本 <code>\"7\"</code>，下标 1 取到 <code>\"12\"</code>，要先转成数才能加 1。最后用 <code>* 3</code> 重复只有一项的列表，得到三项。",
      "reflection": [
        "把所有行的先后顺序颠倒会怎样？",
        "各列总和不变。若颠倒每行内部的数字顺序，总和的排列才会反过来。"
      ],
      "hints": [
        "先处理空列表返回 <code>[]</code>；再按第一行的列数建 <code>totals = [0] * 列数</code>，逐行拆分后把 <code>int(row[i])</code> 累加到 <code>totals[i]</code>。"
      ],
      "explain": [
        "第一行有三项，所以先准备三个零。读完 <code>\"2 3 5\"</code> 后，累计值为 <code>[2, 3, 5]</code>。",
        "下一行在对应位置分别加 1、4、0。每一项先转成整数，得到 <code>[3, 7, 5]</code>，不会变成字符串拼接。"
      ],
      "testLabels": [
        "宽表",
        "单列",
        "多余空白",
        "单行",
        "没有行"
      ]
    },
    "variant": {
      "title": "去掉最高分与最低分",
      "prompt": "编写 trimmed(values)，返回去掉一个最小值和一个最大值后的新列表。",
      "specs": [
        "不得修改原列表 <code>values</code>。最小值和最大值各自只删除<strong>第一次</strong>出现的那一项，剩余元素保持原顺序（若全部元素相等，则删除两项）。",
        "元素少于 3 个时返回 <code>[]</code>。"
      ],
      "syntaxNote": "<code>remove</code> 删除第一个匹配的值。这里输出 <code>[3, 2]</code>。",
      "hints": [
        "不足 3 项返回 <code>[]</code>；否则先用 <code>values.copy()</code> 复制一份，再分别用 <code>.remove(min(...))</code> 和 <code>.remove(max(...))</code> 各删一次。"
      ],
      "explain": [
        "从 <code>[4, 1, 1, 6]</code> 删除一个 1 和一个 6，留下 <code>[4, 1]</code>。若删除所有最小值，就会多删一个 1。",
        "<code>remove</code> 只删除首个匹配项。在副本上操作，不改变原列表，也保留剩余项的顺序。"
      ],
      "testLabels": [
        "[5, 1, 9, 3]",
        "最大值重复出现",
        "全部相等",
        "元素数量不足"
      ]
    }
  }
};
