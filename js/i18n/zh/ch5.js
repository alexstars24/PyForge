/* Chapter 5: Strings & Lists — Simplified Chinese Overlay (Lessons 5.1–5.7) */

export const ZH_CH5 = {
  "5.1": {
    title: "索引与切片",
    body: {
      0: "字符串是按顺序排列的字符序列，编程中经常需要取出其中某一部分，比如首字母、文件名的最后 4 个字符，或者反转后的单词。Python 从 <strong><code>0</code></strong> 开始给位置编号（表示相对开头的偏移量为 0），因此长度为 <code>n</code> 的字符串，有效索引范围是 <code>0</code> 到 <code>n - 1</code>。",
      1: "内置函数 <code>len(s)</code>（<code>length</code>，长度）返回 <code>s</code> 中的字符个数。负数索引从末尾倒着数，因此 <code>s[-1]</code> 始终表示最后一个字符，不必写成 <code>s[len(s) - 1]</code>。",
      3: "要截取一段连续字符，可以使用<strong>切片（slice）</strong>：<code>s[start:stop:step]</code> 会从 <code>start</code> 开始复制到 <code>stop</code> 之前（不含 <code>stop</code>）。不含 <code>stop</code> 的设计让切分结果能严丝合缝地拼回原串：<code>word[:2] + word[2:]</code> 始终等于完整的 <code>word</code>，不会多出重复字符。将步长设为 <code>step = -1</code> 会反向遍历（<code>s[::-1]</code> 即反转 <code>s</code>）：",
      6: "对于 <code>word = \"ORBIT\"</code>，<code>word[10]</code> 会报 <code>IndexError</code>，因为那个位置没有字符。切片可以在末尾停下，<code>word[2:99]</code> 得到 <code>\"BIT\"</code>。<code>replace</code> 可以替换文字，替换成空字符串就能删除所有匹配的片段。"
    },
    task: {
      title: "回文判断器",
      prompt: "这段文字正着读和倒着读一样吗？",
      specs: [
        "<code>is_palindrome(text)</code> 返回 <code>True</code> 或 <code>False</code>。忽略空格和字母大小写，保留标点。",
        "空字符串和全是空格的字符串也算回文。"
      ],
      syntaxNote: "第一次输出 <code>AbCd</code>，第二次反转的是包含空格的原字符串。",
      hints: ["逗号也应该和空格一起被忽略吗？"],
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
      prompt: "隐藏卡号中最后四位以外的所有数字。",
      specs: [
        "<code>mask_card(number)</code> 接收字符串，返回同样长的字符串。每个隐藏的数字显示为 <code>*</code>。",
        "卡号不超过四位时原样返回。"
      ],
      syntaxNote: "<code>[-2:]</code> 取最后两个字符 <code>EF</code>。重复三个问号得到 <code>???</code>。",
      hints: [
        "五位卡号的结果一共应该有几个字符？"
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
    body: {
      0: "单独调用 <code>s.upper()</code> 并不会改变 <code>s</code> 本身，因为 Python 中的字符串是<strong>不可变（immutable）</strong>的——一旦创建，就无法就地修改其中的字符（写 <code>s[0] = \"X\"</code> 会触发 <code>TypeError</code>）。",
      1: "<code>s.upper()</code> 返回大写文字，<code>s.title()</code> 把每个单词的首字母变成大写。要保留结果，就赋给一个变量。方法的返回类型也可以不同：<code>s.split()</code> 返回列表，也就是用方括号表示的一串值。",
      4: "<code>split()</code> 把连续的空格或制表符视为一个分隔符。指定了分隔符则不同，<code>\"a,,b\".split(\",\")</code> 会保留中间的空项。<code>\"-\".join(words)</code> 在相邻的字符串之间放入连字符。"
    },
    task: {
      title: "规范化英文姓名",
      prompt: "把姓名整理成适合打印在邮寄标签上的格式。",
      specs: [
        "<code>normalize_name(raw)</code> 返回整理后的姓名。原文的单词由空格或制表符分隔，结果中单词间只有一个空格，首尾无空格。",
        "每个单词首字母大写，其余字母小写。空白输入返回 <code>\"\"</code>。"
      ],
      syntaxNote: "<code>split()</code> 返回单词列表，<code>join</code> 在单词之间插入分隔符。<code>title()</code> 把 <code>bLUE</code> 变为 <code>Blue</code>。",
      hints: [
        "原来由三个制表符隔开的两个单词之间，最后应该剩下什么？"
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
      prompt: "把姓名缩写成首字母。",
      specs: ["<code>initials(full_name)</code> 按原顺序返回每个单词的大写首字母，每个字母后面都有一个英文句点。", "忽略多余空格。空白姓名返回 <code>\"\"</code>。"],
      syntaxNote: "下标 <code>0</code> 取第一个字符。两行分别输出 <code>R</code> 和 <code>A B</code>。",
      hints: [
        "最后一个首字母后面也要有句点吗？"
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
    body: {
      0: "如果要记录 100 份测验成绩或不断变化的购物车，给每个值单独起变量名（<code>score1</code>、<code>score2</code>、...、<code>score100</code>）根本行不通。<strong>列表（<code>list</code>）</strong>用方括号把一组有序数据收在一个变量名下：<code>scores = [88, 92, 79]</code>。",
      1: "<code>scores[0]</code> 读取第一个分数。<code>len(scores)</code> 统计个数，<code>sum(scores)</code> 求和，<code>min</code> 和 <code>max</code> 分别求最小值和最大值。列表切片的写法和字符串相同。",
      3: "与字符串不同，<strong>列表是可变的（mutable）</strong>，你可以就地修改它的内容：替换指定位置的元素（<code>scores[0] = 95</code>）、在末尾追加元素（<code>scores.append(100)</code>），或移除并返回末尾元素（<code>scores.pop()</code>）。",
      4: "改变列表和返回一个值是两件事。下面这次赋值会把什么存进 <code>nums</code>？",
      5: {
        question: "下面这段有 bug 的代码会打印什么？",
        options: ["[1, 2, 3]", "[1, 2]", "None", "报错"],
        explanation: "<code>nums.append(3)</code> 会就地修改列表并返回 <code>None</code>，再把返回值赋回给 <code>nums</code>，就把 <code>nums</code> 替换成了 <code>None</code>。"
      },
      7: "用 <code>for x in nums:</code> 直接遍历列表中的每个元素，并将符合条件的结果收集进新列表："
    },
    task: {
      title: "筛选高于平均值的数",
      prompt: "哪些数严格大于整组数的平均值？",
      specs: ["<code>above_average(nums)</code> 返回新列表。保留原来的顺序，符合条件的重复值也要保留。", "输入为空列表时返回 <code>[]</code>。"],
      syntaxNote: "前两个函数分别求总和和元素个数。<code>append</code> 在末尾添加一项。",
      hints: ["三个数完全相同时，有几个数大于平均值？"],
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
      prompt: "每收到一个数，当前累计总和是多少？",
      specs: ["<code>running_sum(nums)</code> 返回一个等长列表，每个位置的值等于从开头到该位置的所有数之和。", "空列表返回 <code>[]</code>。"],
      syntaxNote: "每次调用添加一个值。最后得到 <code>[4, 9]</code>。",
      hints: [
        "累计总和有可能减小吗？"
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
    body: {
      0: "在第 1.2 课中，改写 <code>a = 20</code> 不会影响 <code>b</code>（它仍为 <code>10</code>），因为赋值从不复制数据——它只是让变量名指向同一个对象，而数字本身无法就地修改。",
      1: "列表<em>可以</em>就地修改。当两个变量名指向同一个列表时（称为<strong>别名，aliasing</strong>），通过其中一个变量修改列表，另一个变量看到的也会跟着变：",
      2: {
        question: "这段代码会打印什么？",
        options: ["[1, 2]", "[1, 2, 3]", "[3]", "报错"],
        explanation: "两个名字指向同一个列表，都能看到新添加的元素。<code>b = a.copy()</code> 新建一份外层列表。如果里面还有列表，内层列表仍是共用的。"
      },
      4: "第二个常见陷阱：<strong>永远不要在遍历一个列表的同时从这个列表里删除元素</strong>。当 <code>bad.remove(x)</code> 删掉第一个匹配的值 <code>x</code> 后，后面的每个元素都会向左挪一位，而 Python 的循环指针继续向右前进一步，导致紧接着的下一个元素被悄悄跳过：",
      6: "正确的做法是新建并返回一个列表——这样既不会跳过元素，也不会意外改坏调用方传入的原列表。"
    },
    task: {
      title: "不修改原列表地移除负数",
      prompt: "保留所有非负读数。",
      specs: ["<code>remove_negatives(nums)</code> 按原顺序返回一个新列表，零也要保留。原列表保持不变。"],
      syntaxNote: "<code>copy()</code> 生成另一个列表。原来的 <code>a</code> 仍是 <code>[4, 5]</code>。",
      hints: ["连续放两个负数，检查它们是否都消失了。"],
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
      prompt: "每个元素只保留第一次出现的那一项。",
      specs: [
        "<code>unique_in_order(items)</code> 返回新列表，顺序按元素首次出现的先后排列。原列表保持不变。"
      ],
      syntaxNote: "两个成员判断都输出 <code>True</code>。",
      hints: [
        "在 <code>[3, 1, 3]</code> 中，哪个 3 决定它在结果中的位置？"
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
      1: "点击“检查”查看失败的测试。想用“单步”跟踪调用，可以在函数定义下方另起一行写 <code>print(sorted_gaps([9, 2, 5]))</code>。只定义函数时，里面的循环不会运行。"
    },
    task: {
      title: "修复 sorted_gaps(nums)",
      prompt: "修好 <code>sorted_gaps(nums)</code>。把数从小到大排列后，相邻两数之间各差多少？",
      specs: ["按这个顺序返回差值列表。相等的两个数之间差为零。原列表保持不变。", "不足两个数时返回 <code>[]</code>。"],
      syntaxNote: "两行分别输出 <code>[3, 5, 8]</code> 和 <code>[8, 3, 5]</code>。",
      hints: [
        "三个数之间有几个间隔？",
        "函数返回后，哪个列表的顺序应该保持不变？"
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
    body: {
      0: "谜底是 <code>moon</code> 时，猜一次 <code>o</code>，中间两个位置都会显示。连续两次猜 <code>z</code> 只算一次错误。单词中的位置数和猜过的不同字母数是两个不同的量。",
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
      prompt: "猜词游戏中，哪些字母已经显示出来？游戏结束了吗？谜底是小写单词，<code>guessed</code> 是已猜过的小写字母列表。",
      specs: [
        "<code>mask_word(secret, guessed)</code> 返回用空格分隔的字符。猜中的字母在所有对应位置显示，其余位置显示 <code>_</code>。",
        "<code>game_status(secret, guessed, max_wrong=6)</code> 在所有字母都显示时返回 <code>\"won\"</code>。",
        "否则，猜错的不同字母达到 <code>max_wrong</code> 个时返回 <code>\"lost\"</code>，还有机会则返回 <code>\"playing\"</code>。重复猜同一个字母不重复扣分。"
      ],
      syntaxNote: "第一行输出 <code>True</code>，第二行输出 <code>b-a-b</code>。",
      hints: ["谜底是 <code>moon</code> 时，猜一次 <code>o</code> 会显示几个位置？", "重复猜错同一个字母时，机会数应该怎么变？"],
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
      prompt: "把姓名缩写成首字母。",
      specs: ["<code>initials(name)</code> 按原顺序返回每个单词的大写首字母，每个字母后面都有一个英文句点。", "忽略多余空格。空白姓名返回 <code>\"\"</code>。"],
      syntaxNote: "下标 <code>0</code> 取第一个字符。两行分别输出 <code>R</code> 和 <code>A B</code>。",
      hints: ["最后一个首字母后面也要有句点吗？"],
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
      prompt: "去掉一个最小值和一个最大值。",
      specs: [
        "<code>trimmed(values)</code> 按原顺序返回剩余数值的新列表。最小值和最大值各去掉第一次出现的那一项。如果所有数相同，去掉两项。",
        "原列表保持不变。不足三项时返回 <code>[]</code>。"
      ],
      syntaxNote: "<code>remove</code> 删除第一个匹配的值。这里输出 <code>[3, 2]</code>。",
      hints: ["<code>[7, 7, 7]</code> 最终应该剩下几项？"],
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
