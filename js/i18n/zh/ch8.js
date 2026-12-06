/* Chapter 8: Mixed Practice — Simplified Chinese Overlay (Lessons 8.1–8.5) */

export const ZH_CH8 = {
  "8.1": {
    title: "游程编码压缩器",
    body: {},
    task: {
      title: "压缩连续重复字符",
      prompt:
        "编写函数 <code>compress(text)</code>，将连续重复出现的相同字符压缩成“该字符 + 连续出现次数”的形式。",
      specs: [
        "定义 <code>compress(text)</code>，接收一个字符串并返回压缩后的字符串。",
        "每一段连续相同的字符压缩为 <code>&lt;char&gt;&lt;count&gt;</code>（例如 <code>\"aaabbc\"</code> 变为 <code>\"a3b2c1\"</code>）。",
        "空字符串返回 <code>\"\"</code>；单个字符（如 <code>\"x\"</code>）返回 <code>\"x1\"</code>。",
        "区分大小写：<code>\"AAa\"</code> 变为 <code>\"A2a1\"</code>。"
      ],
      hints: [
        "先处理 <code>text == \"\"</code>，这样之后就能安全地初始化 <code>current = text[0]</code> 和 <code>count = 1</code>。",
        "遍历 <code>text[1:]</code>：若 <code>ch == current</code>，将 <code>count</code> 加 1；否则把 <code>f\"{current}{count}\"</code> 追加到片段列表，并重置 <code>current</code> 和 <code>count</code>。",
        "循环结束后别忘了把最后一段字符也追加进列表，最后用 <code>\"\".join(parts)</code> 拼成结果。"
      ],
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
        "编写函数 <code>is_balanced(text)</code>，检查 <code>text</code> 中所有的 <code>()</code>、<code>[]</code> 和 <code>{}</code> 是否都正确配对且合法嵌套。",
      specs: [
        "定义 <code>is_balanced(text)</code>：括号全部正确配对时返回 <code>True</code>，否则返回 <code>False</code>。",
        "忽略所有不属于 <code>()[]{}</code> 的字符（字母、数字、运算符、空格）。",
        "每个右括号必须与最近一个尚未闭合的左括号相匹配。",
        "空字符串或不含任何括号的字符串返回 <code>True</code>。"
      ],
      hints: [
        "用栈（借助 Python 列表的 <code>.append()</code> 和 <code>.pop()</code>）：遇到左括号就压入栈。",
        "用字典记录配对关系：<code>pairs = {\")\": \"(\", \"]\": \"[\", \"}\": \"{\"}</code>。",
        "遇到右括号时，如果栈为空或 <code>stack.pop() != pairs[ch]</code> 就立刻返回 <code>False</code>；遍历结束后返回 <code>len(stack) == 0</code>。"
      ],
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
        "编写函数 <code>group_anagrams(words)</code>，将由完全相同字母（顺序不限）组成的字符串归入同一个子列表。",
      specs: [
        "定义 <code>group_anagrams(words)</code>，接收小写字符串列表，返回由分组子列表构成的列表。",
        "保持各个分组首次出现的顺序，同时保持每个分组内部单词的相对顺序。",
        "输入为空列表时返回 <code>[]</code>。"
      ],
      hints: [
        "两个单词互为字母异位词，当且仅当它们按字母排序后的结果完全一致：<code>\"\".join(sorted(word))</code>。",
        "用这个排序后的签名作为字典键，对应的值是属于同一组的单词列表。",
        "Python 字典会保留插入顺序，所以 <code>list(groups.values())</code> 会按各组首次出现的顺序返回结果。"
      ],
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
        "编写函数 <code>summarize_scores(lines)</code>，解析一组 <code>\"name,score\"</code> 格式的字符串，跳过格式异常的行，并返回每位学生四舍五入保留 2 位小数的平均分。",
      specs: [
        "定义 <code>summarize_scores(lines)</code>，接收字符串列表，返回字典：键为去掉首尾空白的学生姓名，值为平均分（<code>round(avg, 2)</code>）。",
        "跳过空行、不含唯一一个逗号的行、姓名为空的行，以及分数无法用 <code>float()</code> 转换的行。",
        "如果没有任何有效行，返回 <code>{}</code>。"
      ],
      hints: [
        "按逗号 <code>\",\"</code> 切分每一行；若 <code>len(parts) != 2</code>，用 <code>continue</code> 跳过。",
        "分别对两部分调用 <code>.strip()</code>，若 <code>name == \"\"</code> 就跳过；分数转换放进 <code>try: score = float(raw_score)</code> / <code>except ValueError: continue</code>。",
        "用“姓名 → 分数列表”的字典收集成绩（<code>scores[name].append(score)</code>），再为每位学生计算 <code>round(sum(vals) / len(vals), 2)</code>。"
      ],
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
        "设计一个 <code>Inventory</code> 类，用来记录商品数量、防止出库数量超出当前库存、筛选低库存商品，并格式化输出库存摘要。",
      specs: [
        "定义 <code>class Inventory</code>，其 <code>__init__(self)</code> 初始化为空的库存记录。",
        "<code>add(self, item, qty)</code>：当 <code>qty &gt; 0</code> 时为 <code>item</code> 增加 <code>qty</code> 件库存（忽略非正数）。",
        "<code>remove(self, item, qty)</code>：仅当 <code>qty &gt; 0</code> 且 <code>item</code> 当前库存不少于 <code>qty</code> 时，扣减 <code>qty</code> 并返回 <code>True</code>；否则保持库存不变并返回 <code>False</code>。",
        "<code>stock(self, item)</code> 返回 <code>item</code> 的当前库存数量（从未入库则返回 <code>0</code>）。",
        "<code>low_stock(self, threshold)</code> 返回按名称升序排列的列表，包含所有当前库存严格大于 <code>0</code> 且小于等于 <code>threshold</code> 的商品名。",
        "<code>__str__(self)</code> 返回 <code>\"Inventory(N items, M total)\"</code>，其中 <code>N</code> 是库存大于 0 的商品种类数，<code>M</code> 是所有商品的总件数。"
      ],
      hints: [
        "在 <code>__init__</code> 中用 <code>self._counts = {}</code> 保存各商品数量，并用 <code>self._counts.get(item, 0)</code> 安全查询库存。",
        "在 <code>remove</code> 中，扣减前先判断 <code>if qty &lt;= 0 or self.stock(item) &lt; qty: return False</code>。",
        "在 <code>low_stock</code> 和 <code>__str__</code> 中，跳过库存已经降为 <code>0</code> 的商品。"
      ],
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
