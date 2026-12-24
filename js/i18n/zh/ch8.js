/* Chapter 8: Mixed Practice — Simplified Chinese Overlay (Lessons 8.1–8.5) */

export const ZH_CH8 = {
  "8.1": {
    "title": "游程编码压缩器",
    "body": {},
    "task": {
      "title": "压缩连续重复字符",
      "prompt": "编写 compress(text)，把每段连续相同的字符压缩成 <字符><连续次数>。",
      "specs": [
        "从左到右扫描 <code>text</code>，把每段连续相同的字符替换为“该字符 + 连续个数”（个数为 <code>1</code> 也要写；后面再次出现相同字符算新的一段，例如 <code>\"aaba\"</code> → <code>\"a2b1a1\"</code>）。",
        "区分大小写（<code>'A'</code> 和 <code>'a'</code> 不同）；空字符串返回 <code>\"\"</code>。"
      ],
      "syntaxNote": "引号里，<code>{label}</code> 填入 A，<code>{size}</code> 把 3 作为文字填进去。冒号和空格在花括号外，原样保留。去掉冒号后的空格就会得到 <code>Box A:3</code>。",
      "reflection": [
        "字符总数一样，为什么压缩结果还会不同？",
        "<code>aab</code> 和 <code>aba</code> 都有两个 a，但只有前者的 a 连在一起。"
      ],
      "hints": [
        "从左到右扫描时记录当前字符和连续次数；一旦字符变化就把刚结束的一段记下来并把计数重置为 1，循环结束后别忘了把最后一段也加上。"
      ],
      "explain": [
        "在 <code>\"aaba\"</code> 中，第一个 b 让 <code>a2</code> 这一段结束。接下来的 a 让 <code>b1</code> 结束并另开一段，即使之前已经出现过 a。",
        "最后一段没有下一个字符来触发保存，所以循环结束后还要补上它，得到 <code>\"a2b1a1\"</code>。空串则没有首字符可读。"
      ],
      "testLabels": [
        "常规连续字符",
        "空字符串",
        "单个字符",
        "区分大小写",
        "同一字符稍后再次出现",
        "较长连续段",
        "同一个字符再次出现"
      ]
    }
  },
  "8.2": {
    "title": "括号匹配检查",
    "body": {},
    "task": {
      "title": "校验嵌套括号是否匹配",
      "prompt": "编写 is_balanced(text)，检查所有括号 ()、[]、{} 是否按正确顺序成对闭合。",
      "specs": [
        "忽略除 <code>()</code>、<code>[]</code>、<code>{}</code> 之外的所有字符。每个右括号必须与最近一个尚未闭合的左括号匹配，且结束时不能有未闭合的左括号。",
        "返回 <code>True</code> 或 <code>False</code>（不含任何括号的文本返回 <code>True</code>）。"
      ],
      "syntaxNote": "读取 <code>letters[-1]</code> 不会改变列表，所以 <code>pop()</code> 还能找到 y。它交回 y 并从列表移除它，因此最后只剩 x。这两种操作都要求列表非空。",
      "reflection": [
        "<code>([)]</code> 每个括号都有另一半，为什么还错？",
        "读到右圆括号时，里面的方括号还没闭合。应当先关里面的一层。"
      ],
      "hints": [
        "把列表当栈用：遇到左括号就 <code>append</code> 入栈，遇到右括号就检查栈非空且 <code>pop()</code> 弹出的左括号刚好配对，最后确认栈已清空。"
      ],
      "explain": [
        "在 <code>\"([)]\"</code> 中，未闭合的依次是 <code>(</code> 和 <code>[</code>。接下来 <code>)</code> 需要 <code>(</code>，最近的却是 <code>[</code>。只看数量会漏掉这个错误。",
        "列表在这里作为栈，<code>pop()</code> 取走最近加入的左括号。空栈无法提供配对，最后仍有左括号剩余也不合格。"
      ],
      "testLabels": [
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
    "title": "字母异位词分组",
    "body": {},
    "task": {
      "title": "按字母异位词分组单词",
      "prompt": "把字母种类和每种字母的数量都相同的单词分到一起，字母顺序不限。<code>abb</code> 和 <code>ab</code> 属于不同组。",
      "specs": [
        "<code>group_anagrams(words)</code> 接收小写单词列表，返回由多个列表组成的列表，保留重复单词。",
        "按每组第一个单词的出现顺序排列各组。组内单词保持原顺序。空输入返回 <code>[]</code>。"
      ],
      "syntaxNote": "<code>sorted</code> 得到字符列表，两个 e 都保留。<code>.join</code> 前面的字符串会放在相邻字符之间。把 <code>\"-\"</code> 换成空字符串 <code>\"\"</code>，结果就是 <code>\"bee\"</code>。",
      "reflection": [
        "只看字母集合能区分 <code>abb</code> 和 <code>aab</code> 吗？",
        "不能。都有 a 和 b，但重复的是哪个字母很重要。"
      ],
      "hints": [
        "两个词互为变位词当且仅当字母排序后完全相同（<code>\"\".join(sorted(word))</code>）。用这个排序后的字符串当字典的键来分组即可。"
      ],
      "explain": [
        "<code>eat</code>、<code>tea</code> 和 <code>ate</code> 排序后都得到 <code>aet</code>。<code>abb</code> 和 <code>aab</code> 却得到不同的键。集合会丢失重复次数。",
        "字典记住键首次出现的顺序。往对应列表追加原单词，既保留原拼写，也保留组内顺序。"
      ],
      "testLabels": [
        "混合异位词",
        "空列表",
        "没有互为异位词的词",
        "保留重复单词",
        "单个单词"
      ]
    }
  },
  "8.4": {
    "title": "成绩表清洗汇总",
    "body": {},
    "task": {
      "title": "安全解析含脏数据的成绩行",
      "prompt": "编写 summarize_scores(lines)，从含噪声的 CSV 风格行里计算每位学生的平均分。",
      "specs": [
        "<code>lines</code> 中每行格式应为 <code>name,score</code>。只有满足“<strong>恰好一个逗号</strong>、去掉空白后姓名非空、分数能转成合法浮点数”的行才有效；无效行直接跳过（不能当 0 分算）。",
        "返回字典：键为清理后的学生姓名，值为平均分（舍入到小数点后 2 位）；没有任何有效行时返回 <code>{}</code>。"
      ],
      "syntaxNote": "<code>split(\":\")</code> 去掉分隔符，保留空格，得到 <code>[\" A \", \" 12 \"]</code>。第一个字段去掉两端空格后是 <code>\"A\"</code>，第二个转为数值，不再是字符串。",
      "reflection": [
        "丢弃一行和当作零分有什么区别？",
        "总分可能一样，但算作零分会使求平均的分母变大。"
      ],
      "hints": [
        "依次校验 <code>len(parts) == 2</code>、去空白后姓名非空、用 <code>try / except ValueError</code> 解析分数，全部通过后再把分数加入该学生的列表。"
      ],
      "explain": [
        "Ava 的 90 和 95 平均为 92.5。Ben 的 <code>N/A</code> 转换失败，只有 80 进入列表。若记成零，平均数会被错误地减半。",
        "先确认字段数再取下标。转换成功后才建组，就不会出现只有无效分数的名字。"
      ],
      "testLabels": [
        "有效行与异常行混合",
        "四舍五入保留 2 位小数",
        "跳过空姓名与多余逗号",
        "全部无效",
        "空输入",
        "多余字段、缺失姓名和有效零分"
      ]
    }
  },
  "8.5": {
    "title": "库存台账类",
    "body": {},
    "task": {
      "title": "用类管理商品库存",
      "prompt": "实现 Inventory 类，记录商品库存、拒绝非法出库并查询低库存商品。",
      "specs": [
        "<code>Inventory()</code>：初始为空。<code>stock(item)</code> 返回 <code>item</code> 的当前库存，未知商品返回 <code>0</code>。",
        "<code>add(item, qty)</code>：若 <code>qty &gt; 0</code>，把 <code>qty</code> 加到该商品库存中；忽略 <code>qty &lt;= 0</code>。",
        "<code>remove(item, qty)</code>：若 <code>qty &gt; 0</code> 且当前库存足够，扣除 <code>qty</code> 并返回 <code>True</code>；否则库存不变并返回 <code>False</code>。",
        "<code>low_stock(threshold)</code>：返回所有满足 <code>0 &lt; 库存 &lt;= threshold</code> 的商品名列表，按字母升序排列（不含库存已清零的商品）。",
        "<code>__str__()</code>：返回 <code>Inventory(N items, M total)</code>，其中 <code>N</code> 是库存 <code>&gt; 0</code> 的商品种类数，<code>M</code> 是所有商品的总件数。"
      ],
      "syntaxNote": "<code>lamp = Lamp(\"red\")</code> 创建对象并保存颜色。调用 <code>lamp.label()</code> 时，点号前的对象自动传给 <code>self</code>，所以括号里不用再写参数。方法返回颜色，再由 <code>print</code> 显示。",
      "reflection": [
        "一笔被拒绝的订单会改变下一份库存报告吗？",
        "不会。除了返回失败，保存的库存量也必须保持不变。"
      ],
      "hints": [
        "用字典（<code>self._counts</code>）记录库存，在 <code>low_stock</code> 和 <code>__str__</code> 里都只统计 <code>count &gt; 0</code> 的商品，自然就能排除已清零的商品。"
      ],
      "explain": [
        "从 10 个螺栓中取走 3 个，剩 7 个。再取 8 个会失败，仍剩 7 个。返回值和保存的数量都要正确。",
        "数量为零的商品不算在库。7 个螺栓和 2 个螺母合计两种、九件。阈值为 2 时，只有螺母上报为低库存。"
      ],
      "testLabels": [
        "入库、查库存与 __str__",
        "合法与非法出库数量",
        "low_stock 排除 0 库存并按名称排序",
        "耗尽的商品不计入 __str__ 种类数",
        "多个库存实例相互独立"
      ]
    }
  }
};
