/* Chapter 5: Strings & Lists — Simplified Chinese Overlay (Lessons 5.1–5.7) */

export const ZH_CH5 = {
  "5.1": {
    title: "索引与切片",
    pin: "<code>s[0]</code> 首字符 · <code>s[-1]</code> 末字符 · <code>s[start:stop:step]</code> 切片 · <code>s[::-1]</code> 反转",
    body: {
      0: "字符串是按顺序排列的字符序列，编程中经常需要取出其中某一部分，比如首字母、文件名的最后 4 个字符，或者反转后的单词。Python 从 <strong><code>0</code></strong> 开始给位置编号（表示相对开头的偏移量为 0），因此长度为 <code>n</code> 的字符串，有效索引范围是 <code>0</code> 到 <code>n - 1</code>。",
      1: "内置函数 <code>len(s)</code>（<code>length</code>，长度）返回 <code>s</code> 中的字符个数。负数索引从末尾倒着数，因此 <code>s[-1]</code> 始终表示最后一个字符，不必写成 <code>s[len(s) - 1]</code>。",
      3: "要截取一段连续字符，可以使用<strong>切片（slice）</strong>：<code>s[start:stop:step]</code> 会从 <code>start</code> 开始复制到 <code>stop</code> 之前（不含 <code>stop</code>）。不含 <code>stop</code> 的设计让切分结果能严丝合缝地拼回原串：<code>word[:2] + word[2:]</code> 始终等于完整的 <code>word</code>，不会多出重复字符。将步长设为 <code>step = -1</code> 会反向遍历（<code>s[::-1]</code> 即反转 <code>s</code>）：",
      6: "注意一个区别：单个索引越界（如 <code>word[10]</code>）会抛出 <code>IndexError</code> 导致程序中止，而切片会在字符串两端安全截断（<code>word[2:99]</code> 返回 <code>\"BIT\"</code>）。另一个常用字符串方法是 <code>s.replace(old, new)</code>，它会返回一个新字符串，把其中所有出现的 <code>old</code> 替换为 <code>new</code>。"
    },
    task: {
      title: "回文判断器",
      prompt: "编写函数 <code>is_palindrome(text)</code>：如果 <code>text</code> 正读和反读完全一致（忽略空格与大小写），返回 <code>True</code>，否则返回 <code>False</code>。",
      specs: [
        "定义 <code>def is_palindrome(text):</code>。",
        "忽略空格和大小写差异（空字符串视作回文）。",
        "返回 <code>True</code> 或 <code>False</code>。"
      ],
      hints: [
        "先清洗文本：<code>cleaned = text.lower().replace(\" \", \"\")</code>。",
        "直接返回 <code>cleaned == cleaned[::-1]</code>。"
      ],
      explain: [
        "<code>.replace(\" \", \"\")</code> 会把字符串中间的空格也一并去掉，再用 <code>[::-1]</code> 将清洗后的字符串反转后比较。"
      ],
      testLabels: [
        "Race car -> True",
        "level -> True",
        "Never odd or even -> True",
        "Python -> False",
        "空字符串 -> True"
      ]
    },
    variant: {
      title: "银行卡号脱敏",
      prompt: "编写函数 <code>mask_card(number)</code>，将除最后 4 位之外的每个字符都替换为 <code>*</code>。",
      specs: [
        "定义 <code>def mask_card(number):</code>。",
        "如果 <code>len(number) &lt;= 4</code>，原样返回 <code>number</code>；否则将前面部分替换为 <code>*</code>，再拼接 <code>number[-4:]</code>。"
      ],
      hints: [
        "长度超过 4 时，返回 <code>\"*\" * (len(number) - 4) + number[-4:]</code>。"
      ],
      explain: [
        "负数切片 <code>number[-4:]</code> 始终能准确取出最后四个字符。"
      ],
      testLabels: [
        "16 位卡号",
        "6 位编号",
        "4 位保持不变",
        "2 位保持不变"
      ]
    }
  },

  "5.2": {
    title: "字符串不可变性、split() 与 join()",
    pin: "字符串不可变（<code>s = s.upper()</code>）· <code>s.split()</code> 切分 · <code>sep.join(words)</code> 拼接",
    body: {
      0: "单独调用 <code>s.upper()</code> 并不会改变 <code>s</code> 本身，因为 Python 中的字符串是<strong>不可变（immutable）</strong>的——一旦创建，就无法就地修改其中的字符（写 <code>s[0] = \"X\"</code> 会触发 <code>TypeError</code>）。",
      1: "相反，每个字符串方法都会创建并返回一个<em>全新的</em>字符串。如果忘了把返回值重新赋给变量（<code>s = s.upper()</code>），原来的 <code>s</code> 就会保持原样。",
      3: "要把文本拆分成单词或数据列，可以使用 <code>.split()</code>：不传参数时，它会合并连续的空白字符并去掉首尾空白；传入分隔符（如 <code>.split(\",\")</code>）时，则会按每个精确的逗号切分（会保留空字段，例如 <code>\"a,,b\"</code>）。要把字符串列表重新拼接起来，调用 <code>sep.join(words)</code>："
    },
    task: {
      title: "规范化英文姓名",
      prompt: "编写函数 <code>normalize_name(raw)</code>，清理多余空白并将每个单词的首字母大写。",
      specs: [
        "定义 <code>def normalize_name(raw):</code>。",
        "将连续空格或制表符合并为单个空格，去掉首尾空白，并将每个单词首字母大写、其余字母小写（全空白输入返回 <code>\"\"</code>）。"
      ],
      hints: [
        "<code>\" \".join(raw.split()).title()</code> 能一次性处理制表符、多余空格和空白输入。"
      ],
      explain: [
        "<code>raw.split()</code> 会自动合并所有连续空白，且对全空白字符串返回空列表 <code>[]</code>。"
      ],
      testLabels: [
        "多余空格与大小写混杂",
        "全小写双词姓名",
        "制表符与多个空格",
        "空白输入 -> ''"
      ]
    },
    variant: {
      title: "提取姓名首字母缩写",
      prompt: "编写函数 <code>initials(full_name)</code>，返回用点号分隔的大写首字母缩写（例如 <code>'Albert Einstein'</code> → <code>'A.E.'</code>）。",
      specs: [
        "定义 <code>def initials(full_name):</code>，空白输入时返回 <code>\"\"</code>。"
      ],
      hints: [
        "遍历 <code>full_name.split()</code>，每次累加 <code>word[0].upper() + \".\"</code>。"
      ],
      explain: [
        "先用 <code>.split()</code> 拆分可以忽略任意多余空格，遇到空白字符串时循环不执行，直接返回 <code>\"\"</code>。"
      ],
      testLabels: [
        "Albert Einstein -> A.E.",
        "三个单词的姓名",
        "空白输入 -> ''"
      ]
    }
  },

  "5.3": {
    title: "列表与集合数据变换",
    pin: "<code>lst.append(x)</code>（返回 <code>None</code>）· <code>len()</code> <code>sum()</code> <code>min()</code> <code>max()</code>",
    body: {
      0: "如果要记录 100 份测验成绩或不断变化的购物车，给每个值单独起变量名（<code>score1</code>、<code>score2</code>、...、<code>score100</code>）根本行不通。<strong>列表（<code>list</code>）</strong>用方括号把一组有序数据收在一个变量名下：<code>scores = [88, 92, 79]</code>。",
      1: "之前学过的索引和切片语法同样适用于列表，此外还可以直接配合 <code>len()</code>、<code>sum()</code>、<code>min()</code> 和 <code>max()</code> 等内置函数使用。",
      3: "与字符串不同，<strong>列表是可变的（mutable）</strong>，你可以就地修改它的内容：替换指定位置的元素（<code>scores[0] = 95</code>）、在末尾追加元素（<code>scores.append(100)</code>），或移除并返回末尾元素（<code>scores.pop()</code>）。",
      4: "<strong>初学者常见错误：</strong>由于 <code>.append()</code> 是就地修改列表，它的返回值是 <code>None</code>。如果写成 <code>scores = scores.append(100)</code>，反而会把 <code>scores</code> 覆盖成 <code>None</code>——应该把 <code>scores.append(100)</code> 单独写在一行。",
      5: {
        question: "下面这段有 bug 的代码会打印什么？",
        options: ["[1, 2, 3]", "[1, 2]", "None", "报错"],
        explanation: "<code>nums.append(3)</code> 会就地修改列表并返回 <code>None</code>，再把返回值赋回给 <code>nums</code>，就把 <code>nums</code> 替换成了 <code>None</code>。"
      },
      7: "用 <code>for x in nums:</code> 直接遍历列表中的每个元素，并将符合条件的结果收集进新列表："
    },
    task: {
      title: "筛选高于平均值的数",
      prompt: "编写函数 <code>above_average(nums)</code>，返回一个新列表，包含所有严格大于列表平均值的元素。",
      specs: [
        "定义 <code>def above_average(nums):</code>。",
        "若 <code>nums</code> 为空，返回 <code>[]</code>（避免除以零）。",
        "否则按原有顺序返回所有严格大于 <code>sum(nums) / len(nums)</code> 的元素。"
      ],
      hints: [
        "在除以 <code>len(nums)</code> 之前，先用 <code>if not nums: return []</code> 处理空列表。",
        "先算 <code>mean = sum(nums) / len(nums)</code>，再遍历 <code>nums</code>，将满足 <code>x &gt; mean</code> 的元素追加到新列表。"
      ],
      explain: [
        "开头检查 <code>if not nums:</code> 可以防止空列表触发除零错误。"
      ],
      testLabels: [
        "[10, 20, 30, 40] -> [30, 40]",
        "全部相等 -> []",
        "负数 [-10, -2, -6] -> [-2]",
        "空列表 -> []"
      ]
    },
    variant: {
      title: "前缀累计和",
      prompt: "编写函数 <code>running_sum(nums)</code>，返回 <code>nums</code> 的前缀累计和列表。",
      specs: [
        "定义 <code>def running_sum(nums):</code>（例如 <code>[2, 5, -1, 4]</code> → <code>[2, 7, 6, 10]</code>）。"
      ],
      hints: [
        "每遍历一个元素就更新 <code>total += x</code>，并把当前的 <code>total</code> 追加到 <code>out</code> 中。"
      ],
      explain: [
        "一次遍历就能依次算出每个位置的累计和。"
      ],
      testLabels: [
        "[2, 5, -1, 4] -> [2, 7, 6, 10]",
        "单个元素",
        "空列表"
      ]
    }
  },

  "5.4": {
    title: "可变性、别名共享与安全拷贝",
    pin: "用 <code>a.copy()</code> / <code>list(a)</code> 复制列表 · 过滤元素时新建列表",
    body: {
      0: "在第 1.2 课中，改写 <code>a = 20</code> 不会影响 <code>b</code>（它仍为 <code>10</code>），因为赋值从不复制数据——它只是让变量名指向同一个对象，而数字本身无法就地修改。",
      1: "列表<em>可以</em>就地修改。当两个变量名指向同一个列表时（称为<strong>别名，aliasing</strong>），通过其中一个变量修改列表，另一个变量看到的也会跟着变：",
      2: {
        question: "这段代码会打印什么？",
        options: ["[1, 2]", "[1, 2, 3]", "[3]", "报错"],
        explanation: "<code>b = a</code> 让两个变量名指向内存里的同一个列表对象，因此 <code>b.append(3)</code> 也会改变 <code>a</code>。如果需要独立副本，可以用 <code>a.copy()</code> 或 <code>list(a)</code> 创建<strong>浅拷贝（shallow copy）</strong>（只复制外层列表）；嵌套列表的深拷贝会在 Stage 2 介绍。"
      },
      4: "第二个常见陷阱：<strong>永远不要在遍历一个列表的同时从这个列表里删除元素</strong>。当 <code>bad.remove(x)</code> 删掉第一个匹配的值 <code>x</code> 后，后面的每个元素都会向左挪一位，而 Python 的循环指针继续向右前进一步，导致紧接着的下一个元素被悄悄跳过：",
      6: "正确的做法是新建并返回一个列表——这样既不会跳过元素，也不会意外改坏调用方传入的原列表。"
    },
    task: {
      title: "不修改原列表地移除负数",
      prompt: "编写函数 <code>remove_negatives(nums)</code>，返回一个只保留 <code>&gt;= 0</code> 元素的新列表，且不修改原列表 <code>nums</code>。",
      specs: [
        "定义 <code>def remove_negatives(nums):</code>。",
        "保持原有顺序，并正确处理连续负数（如 <code>[-1, -2, -3]</code>）。",
        "不能改动调用方传入的原列表。"
      ],
      hints: [
        "不要对 <code>nums</code> 调用 <code>.remove()</code>，改为先建一个空列表 <code>kept = []</code>。",
        "写 <code>for x in nums:</code>，把每个满足 <code>x &gt;= 0</code> 的元素追加到 <code>kept</code>，最后返回 <code>kept</code>。"
      ],
      explain: [
        "新建列表既保持了原列表不被修改，也彻底避免了边遍历边删除导致的漏项。"
      ],
      testLabels: [
        "包含连续负数",
        "全是负数 -> []",
        "没有负数",
        "空列表"
      ]
    },
    variant: {
      title: "按原顺序去重",
      prompt: "编写函数 <code>unique_in_order(items)</code>，返回一个新列表，每个元素只保留第一次出现的那一项。",
      specs: [
        "定义 <code>def unique_in_order(items):</code>，且不能修改原列表 <code>items</code>。"
      ],
      hints: [
        "只有当 <code>item not in result</code> 时才把 <code>item</code> 追加进 <code>result</code>。"
      ],
      explain: [
        "通过判断 <code>item not in result</code>，既保留了首次出现的顺序，又不改动输入列表。"
      ],
      testLabels: [
        "整数列表",
        "字符串列表",
        "空列表"
      ]
    }
  },

  "5.5": {
    title: "排错练习：列表循环陷阱",
    body: {
      0: "Python 提供两种排序方式：<code>nums.sort()</code> 会就地重排列表（直接修改原列表并返回 <code>None</code>），而内置函数 <code>sorted(nums)</code> 会返回一个排好序的新列表，不改动原来的 <code>nums</code>。",
      1: "编辑器中的初始代码踩中了两个常见的列表 bug：在最后一个索引处访问 <code>nums[i + 1]</code>（引发 <code>IndexError</code>），以及用 <code>nums.sort()</code> 改坏了调用方的原列表。点击<strong>检查</strong>或<strong>单步</strong>观察报错位置，再把两个问题都修好。"
    },
    task: {
      title: "修复 sorted_gaps(nums)",
      prompt: "按升序计算相邻数值之间的差值，同时不能修改原列表 <code>nums</code>。",
      specs: [
        "用 <code>s = sorted(nums)</code> 对副本排序。",
        "将循环范围安全控制在 <code>range(len(s) - 1)</code> 内，并追加 <code>s[i + 1] - s[i]</code>。",
        "当 <code>nums</code> 少于 2 个元素时，返回 <code>[]</code>。"
      ],
      hints: [
        "把 <code>nums.sort()</code> 改成 <code>s = sorted(nums)</code>。",
        "把索引循环提前一步结束：<code>range(len(s) - 1)</code>。"
      ],
      explain: [
        "<code>sorted(nums)</code> 避免修改调用方的列表；<code>range(len(s) - 1)</code> 保证了 <code>i + 1</code> 不会越界（元素个数为 0 或 1 时，<code>range(-1)</code> 和 <code>range(0)</code> 都循环零次）。"
      ],
      testLabels: [
        "[10, 3, 7, 15] -> [4, 3, 5]",
        "单个元素 -> []",
        "空列表 -> []"
      ]
    }
  },

  "5.6": {
    title: "猜词游戏核心（Hangman）",
    pin: "<code>ch in guessed</code> · <code>\" \".join(pieces)</code> · 统计不重复的猜错字母数",
    body: {
      0: "综合运用字符串、列表与辅助函数，编写经典<strong>猜词游戏（Hangman）</strong>的核心逻辑引擎。",
      1: "这个游戏可以清晰地拆成两个函数：<code>mask_word(secret, guessed)</code> 负责生成当前已揭晓的字母掩码，<code>game_status(secret, guessed, max_wrong=6)</code> 负责统计不重复的猜错字母数，并报告 <code>\"won\"</code>、<code>\"lost\"</code> 或 <code>\"playing\"</code>：",
      2: {
        headers: ["secret", "guessed", "mask_word", "不重复猜错次数"],
        rows: [
          ["\"python\"", "['p', 'z', 't', 'z']", "\"p _ t _ _ _\"", "1（'z' 只计一次）"],
          ["\"mars\"", "['m', 'a', 'r', 's']", "\"m a r s\"", "0 -> \"won\""]
        ]
      }
    },
    task: {
      title: "Hangman 核心引擎",
      prompt: "实现猜词游戏的字母掩码显示函数和胜负状态判断函数。",
      specs: [
        "定义 <code>def mask_word(secret, guessed):</code>，其中 <code>secret</code> 是小写单词，<code>guessed</code> 是已猜小写字母列表。",
        "遍历 <code>secret</code> 的每个字符：如果该字符在 <code>guessed</code> 中就显示原字符，否则显示 <code>\"_\"</code>，最后用单个空格拼起来（如 <code>\"p _ t h _ n\"</code>）。",
        "定义 <code>def game_status(secret, guessed, max_wrong=6):</code>。",
        "如果 <code>secret</code> 中的每个字母都出现在 <code>guessed</code> 里，返回 <code>\"won\"</code>。",
        "否则统计 <code>guessed</code> 中有多少个<em>不重复</em>的字母不在 <code>secret</code> 里：若该数量 <code>&gt;= max_wrong</code> 返回 <code>\"lost\"</code>，否则返回 <code>\"playing\"</code>。"
      ],
      hints: [
        "在 <code>mask_word</code> 中，建一个列表 <code>pieces = []</code>，<code>ch in guessed</code> 时追加 <code>ch</code>，否则追加 <code>\"_\"</code>，最后返回 <code>\" \".join(pieces)</code>。",
        "在 <code>game_status</code> 中，先检查 <code>secret</code> 里的每个 <code>ch</code> 是否都在 <code>guessed</code> 里——如果全在，直接返回 <code>\"won\"</code>。",
        "统计不重复的猜错字母时，遍历 <code>guessed</code>，把满足 <code>g not in secret</code> 且 <code>g not in wrong</code> 的 <code>g</code> 加入 <code>wrong</code>，再判断 <code>len(wrong) &gt;= max_wrong</code>。"
      ],
      explain: [
        "把 <code>mask_word</code> 和 <code>game_status</code> 写成独立的纯逻辑函数，既便于自动测试，也能直接对接任何界面。"
      ],
      testLabels: [
        "部分字母已猜中",
        "尚未猜中任何字母",
        "重复字母同时揭晓",
        "所有字母均已猜中 -> won",
        "达到最大错误次数 -> lost",
        "重复猜错同一字母只计一次",
        "游戏仍在进行 -> playing"
      ]
    }
  },

  "5.7": {
    title: "第 5 章复习",
    body: {},
    task: {
      title: "姓名首字母缩写",
      prompt: "编写一个函数，把完整姓名转换为首字母缩写。",
      specs: [
        "定义 <code>initials(name)</code>，对 <code>\"Ada Lovelace\"</code> 这类输入返回 <code>\"A.L.\"</code>。",
        "每个单词取首字母并转为大写，后面紧跟一个点号。",
        "首尾或词间的多余空格不能产生空缩写。"
      ],
      hints: [
        "不带参数的 <code>name.split()</code> 会按任意连续空格切分，并自动忽略首尾空格。",
        "把形如 <code>\"A.\"</code> 的片段收进列表，最后用 <code>\"\".join(...)</code> 拼成结果。"
      ],
      explain: [
        "不带参数的 <code>.split()</code> 让多余空格不会造成干扰；如果写成 <code>.split(\" \")</code>，连续空格会切出空字符串。"
      ],
      testLabels: [
        "两个单词",
        "小写且带多余空格",
        "单个单词"
      ]
    },
    variant: {
      title: "去掉最高分与最低分",
      prompt: "编写一个函数，从一组测量值中去掉一个最小值和一个最大值，且不能改动原列表。",
      specs: [
        "定义 <code>trimmed(values)</code>，返回一个<strong>新</strong>列表。",
        "删除一份最小值和一份最大值（各删首次出现的那一个），其余元素保持原有顺序。",
        "如果列表少于 3 个元素，返回空列表。",
        "调用结束后，调用方的原列表必须保持不变。"
      ],
      hints: [
        "先用 <code>values.copy()</code> 或 <code>values[:]</code> 复制一份，所有修改都只操作这份副本。",
        "用 <code>min()</code> 和 <code>max()</code> 找出极值，再用 <code>.remove(x)</code> 删除首次出现的 <code>x</code>。"
      ],
      explain: [
        "如果写成 <code>result = values</code>，只是给同一个列表起了第二个名字，调用 <code>.remove()</code> 会连带修改调用方的原列表。"
      ],
      testLabels: [
        "[5, 1, 9, 3]",
        "最大值重复出现",
        "全部相等",
        "元素数量不足"
      ]
    }
  }
};
