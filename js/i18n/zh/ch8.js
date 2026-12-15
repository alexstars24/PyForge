/* Chapter 8: Mixed Practice — Simplified Chinese Overlay (Lessons 8.1–8.5) */

export const ZH_CH8 = {
  "8.1": {
    title: "游程编码压缩器",
    body: {},
    task: {
      title: "压缩连续重复字符",
      prompt:
        "显示屏上一排符号经常连续重复。从左到右描述这排符号，每段连续相同的符号只记录一次。",
      specs: [
        "<code>compress(text)</code> 按原顺序返回每组的字符和连续出现次数。只出现一次也要写 1。相同字符隔开后再次出现时算新的一组。",
        "区分大小写。空字符串返回 <code>\"\"</code>。"
      ],
      syntaxNote: "引号里，<code>{label}</code> 填入 A，<code>{size}</code> 把 3 作为文字填进去。冒号和空格在花括号外，原样保留。去掉冒号后的空格就会得到 <code>Box A:3</code>。",
      reflection: ["字符总数一样，为什么压缩结果还会不同？", "<code>aab</code> 和 <code>aba</code> 都有两个 a，但只有前者的 a 连在一起。"],
      hints: ["<code>aabaa</code> 中的两组 <code>a</code> 是被什么分开的？"],
      explain: [
        "在 <code>\"aaba\"</code> 中，第一个 b 让 <code>a2</code> 这一段结束。接下来的 a 让 <code>b1</code> 结束并另开一段，即使之前已经出现过 a。",
        "最后一段没有下一个字符来触发保存，所以循环结束后还要补上它，得到 <code>\"a2b1a1\"</code>。空串则没有首字符可读。"
      ],
      testLabels: ["常规连续字符", "空字符串", "单个字符", "区分大小写", "同一字符稍后再次出现", "较长连续段", "同一个字符再次出现"]
    }
  },

  "8.2": {
    title: "括号匹配检查",
    body: {},
    task: {
      title: "校验嵌套括号是否匹配",
      prompt:
        "编辑器需要提醒你括号有没有放错。即使左右括号数量相等，顺序也可能不对。给定文本里的括号是否配对且嵌套正确？",
      specs: [
        "<code>is_balanced(text)</code> 返回 <code>True</code> 或 <code>False</code>。只考虑 <code>()</code>、<code>[]</code> 和 <code>{}</code>。每个右括号都要匹配最近一个尚未闭合的左括号。",
        "所有左括号最后都要闭合。没有括号的文字也算配对正确。"
      ],
      syntaxNote: "读取 <code>letters[-1]</code> 不会改变列表，所以 <code>pop()</code> 还能找到 y。它交回 y 并从列表移除它，因此最后只剩 x。这两种操作都要求列表非空。",
      reflection: ["<code>([)]</code> 每个括号都有另一半，为什么还错？", "读到右圆括号时，里面的方括号还没闭合。应当先关里面的一层。"],
      hints: ["<code>([)]</code> 的左右括号数量相等，为什么仍然不合法？"],
      explain: [
        "在 <code>\"([)]\"</code> 中，未闭合的依次是 <code>(</code> 和 <code>[</code>。接下来 <code>)</code> 需要 <code>(</code>，最近的却是 <code>[</code>。只看数量会漏掉这个错误。",
        "列表在这里作为栈，<code>pop()</code> 取走最近加入的左括号。空栈无法提供配对，最后仍有左括号剩余也不合格。"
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
      syntaxNote: "<code>sorted</code> 得到字符列表，两个 e 都保留。<code>.join</code> 前面的字符串会放在相邻字符之间。把 <code>\"-\"</code> 换成空字符串 <code>\"\"</code>，结果就是 <code>\"bee\"</code>。",
      reflection: ["只看字母集合能区分 <code>abb</code> 和 <code>aab</code> 吗？", "不能。都有 a 和 b，但重复的是哪个字母很重要。"],
      hints: ["<code>eat</code> 和 <code>tea</code> 有什么共同点，而 <code>teat</code> 不满足？"],
      explain: [
        "<code>eat</code>、<code>tea</code> 和 <code>ate</code> 排序后都得到 <code>aet</code>。<code>abb</code> 和 <code>aab</code> 却得到不同的键。集合会丢失重复次数。",
        "字典记住键首次出现的顺序。往对应列表追加原单词，既保留原拼写，也保留组内顺序。"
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
        "成绩表里有些记录不完整。只根据有效记录计算每个学生的平均分。缺考分数留空和实际考了零分是两回事。",
      specs: [
        "<code>summarize_scores(lines)</code> 接收格式为 <code>姓名,分数</code> 的字符串列表。有效行恰有一个逗号，姓名非空，分数是数字。忽略字段两端的空白和无效行。",
        "返回字典，键为姓名，值为舍入到小数点后两位的平均分。没有有效记录时返回 <code>{}</code>。"
      ],
      syntaxNote: "<code>split(\":\")</code> 去掉分隔符，保留空格，得到 <code>[\" A \", \" 12 \"]</code>。第一个字段去掉两端空格后是 <code>\"A\"</code>，第二个转为数值，不再是字符串。",
      reflection: ["丢弃一行和当作零分有什么区别？", "总分可能一样，但算作零分会使求平均的分母变大。"],
      hints: ["一名学生有两条有效成绩和一条无效记录，平均分的分母是多少？"],
      explain: [
        "Ava 的 90 和 95 平均为 92.5。Ben 的 <code>N/A</code> 转换失败，只有 80 进入列表。若记成零，平均数会被错误地减半。",
        "先确认字段数再取下标。转换成功后才建组，就不会出现只有无效分数的名字。"
      ],
      testLabels: ["有效行与异常行混合", "四舍五入保留 2 位小数", "跳过空姓名与多余逗号", "全部无效", "空输入", "多余字段、缺失姓名和有效零分"]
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
        "<code>str(inventory)</code> 返回 <code>Inventory(N items, M total)</code>。N 是有库存的商品种类数，M 是总件数。",
        "正数入库时在原库存上累加。入库数量为零或负数时忽略这次操作。最后一件出库后，该商品不再计入缺货清单和库存汇总。"
      ],
      syntaxNote: "<code>lamp = Lamp(\"red\")</code> 创建对象并保存颜色。调用 <code>lamp.label()</code> 时，点号前的对象自动传给 <code>self</code>，所以括号里不用再写参数。方法返回颜色，再由 <code>print</code> 显示。",
      reflection: ["一笔被拒绝的订单会改变下一份库存报告吗？", "不会。除了返回失败，保存的库存量也必须保持不变。"],
      hints: ["库存降到零的商品，还要出现在两种报告中吗？"],
      explain: [
        "从 10 个螺栓中取走 3 个，剩 7 个。再取 8 个会失败，仍剩 7 个。返回值和保存的数量都要正确。",
        "数量为零的商品不算在库。7 个螺栓和 2 个螺母合计两种、九件。阈值为 2 时，只有螺母上报为低库存。"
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
