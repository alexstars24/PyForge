/* Chapter 8: Mixed Practice — Simplified Chinese Overlay (Lessons 8.1–8.5) */

export const ZH_CH8 = {
  "8.1": {
    title: "游程编码压缩器",
    body: {},
    task: {
      title: "压缩连续重复字符",
      prompt:
        "把相邻且相同的字符合并，记录每一组的长度。",
      specs: [
        "<code>compress(text)</code> 按原顺序返回每组的字符和连续出现次数。只出现一次也要写 1。相同字符隔开后再次出现时算新的一组。",
        "区分大小写。空字符串返回 <code>\"\"</code>。"
      ],
      syntaxNote: "同一个 f 字符串里可以放文字和整数。这里输出 <code>Box A: 3</code>。",
      hints: ["<code>aabaa</code> 中的两组 <code>a</code> 是被什么分开的？"],
      explain: [
        "从左到右扫描时，始终记录当前连续段的字符以及它已连续出现的次数。",
        "每当字符发生变化，就把刚结束的那一段输出并开启新的一段；循环结束后补上最后一段。"
      ],
      testLabels: [
        "常规连续字符",
        "空字符串",
        "单个字符",
        "区分大小写",
        "同一字符稍后再次出现",
        "较长连续段"
      ]
    }
  },

  "8.2": {
    title: "括号匹配检查",
    body: {},
    task: {
      title: "校验嵌套括号是否匹配",
      prompt:
        "所有括号是否配对且嵌套正确？",
      specs: [
        "<code>is_balanced(text)</code> 返回 <code>True</code> 或 <code>False</code>。只考虑 <code>()</code>、<code>[]</code> 和 <code>{}</code>。每个右括号都要匹配最近一个尚未闭合的左括号。",
        "所有左括号最后都要闭合。没有括号的文字也算配对正确。"
      ],
      syntaxNote: "<code>[-1]</code> 读取最后一项，<code>pop()</code> 返回这一项并将它移除。",
      hints: ["<code>([)]</code> 的左右括号数量相等，为什么仍然不合法？"],
      explain: [
        "把列表当作栈来用，可以按“后进先出”的顺序保存所有尚未闭合的左括号。",
        "只要出现括号不匹配、提前多出右括号，或遍历结束时还有未闭合的左括号，就返回 False。"
      ],
      testLabels: [
        "合法嵌套表达式",
        "交叉错位括号",
        "缺少右括号",
        "多余右括号",
        "不含括号的文本",
        "空字符串"
      ]
    }
  },

  "8.3": {
    title: "字母异位词分组",
    body: {},
    task: {
      title: "按字母异位词分组单词",
      prompt:
        "把字母种类和每种字母的数量都相同的单词分到一起，字母顺序不限。<code>abb</code> 和 <code>ab</code> 属于不同组。",
      specs: [
        "<code>group_anagrams(words)</code> 接收小写单词列表，返回由多个列表组成的列表，保留重复单词。",
        "按每组第一个单词的出现顺序排列各组。组内单词保持原顺序。空输入返回 <code>[]</code>。"
      ],
      syntaxNote: "<code>sorted</code> 返回列表并保留重复项，<code>join</code> 返回字符串。",
      hints: ["<code>eat</code> 和 <code>tea</code> 有什么共同点，而 <code>teat</code> 不满足？"],
      explain: [
        "把单词里的字符排序后，所有互为异位词的单词都会映射到同一个标准键。",
        "用字典分组能同时保留各组首次出现的顺序以及每组内部的单词顺序。"
      ],
      testLabels: [
        "混合异位词",
        "空列表",
        "没有互为异位词的词",
        "保留重复单词",
        "单个单词"
      ]
    }
  },

  "8.4": {
    title: "成绩表清洗汇总",
    body: {},
    task: {
      title: "安全解析含脏数据的成绩行",
      prompt:
        "成绩记录中有些行已损坏。求每个学生的平均分。",
      specs: [
        "<code>summarize_scores(lines)</code> 接收格式为 <code>姓名,分数</code> 的字符串列表。有效行恰有一个逗号，姓名非空，分数是数字。忽略字段两端的空白和无效行。",
        "返回字典，键为姓名，值为舍入到小数点后两位的平均分。没有有效记录时返回 <code>{}</code>。"
      ],
      syntaxNote: "<code>split</code> 拆出各个字段，<code>strip</code> 去掉一个字段两端的空白。",
      hints: ["一名学生有两条有效成绩和一条无效记录，平均分的分母是多少？"],
      explain: [
        "先校验行结构（恰好由一个逗号分成两部分，且姓名非空），再用 try/except ValueError 保护浮点数转换。",
        "把每位学生的有效成绩按姓名归类后，再统一计算保留两位小数的平均值。"
      ],
      testLabels: [
        "有效行与异常行混合",
        "四舍五入保留 2 位小数",
        "跳过空姓名与多余逗号",
        "全部无效",
        "空输入"
      ]
    }
  },

  "8.5": {
    title: "库存台账类",
    body: {},
    task: {
      title: "用类管理商品库存",
      prompt:
        "管理商店库存，拒绝无效订单，并列出库存偏低的商品。",
      specs: [
        "<code>Inventory()</code> 初始为空。<code>stock(item)</code> 返回当前数量，未知商品的数量为零。",
        "<code>add(item, qty)</code> 只接受正数。<code>remove(item, qty)</code> 在数量为正且库存足够时扣减库存并返回 <code>True</code>，否则库存不变并返回 <code>False</code>。",
        "<code>low_stock(threshold)</code> 按字母顺序返回库存大于零且不超过阈值的商品名列表。",
        "<code>str(inventory)</code> 返回 <code>Inventory(N items, M total)</code>。N 是有库存的商品种类数，M 是总件数。"
      ],
      syntaxNote: "调用时先创建一盏灯，再读取它的标签。Python 会自动传入 <code>self</code>。",
      hints: ["库存降到零的商品，还要出现在两种报告中吗？"],
      explain: [
        "把库存字典封装在 <code>Inventory</code> 类内部，可以确保任何商品的库存都不会变成负数。",
        "过滤 <code>count &gt; 0</code> 可以把已经出清的商品排除在 <code>low_stock()</code> 和 <code>__str__()</code> 的有效商品种类计数之外。"
      ],
      testLabels: [
        "入库、查库存与 __str__",
        "合法与非法出库数量",
        "low_stock 排除 0 库存并按名称排序",
        "耗尽的商品不计入 __str__ 种类数",
        "多个库存实例相互独立"
      ]
    }
  }
};
