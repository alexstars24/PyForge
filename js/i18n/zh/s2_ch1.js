/* Stage 2 · Chapter 1: Simplified Chinese Overlay (s2-1.1 to s2-1.10) */

export const ZH_S2_CH1 = {
  "s2-1.1": {
    title: "列表推导式",
    pin: "<code>[expr for x in items]</code> · <code>[expr for x in items if cond]</code>",
    body: {
      0: "在 Stage 1 中，把一个列表转换成另一个列表总是要写同样的四行：创建空列表、遍历输入、计算新值，再逐个追加进去。",
      1: "因为这种写法在几乎所有程序里都会反复出现，Python 为它提供了专门的简写。先对照下面这段 Stage 1 风格的循环：",
      4: "<strong>列表推导式（list comprehension）</strong>把这整个循环直接放进方括号里：<code>[c + 273 for c in celsius]</code>。",
      5: "Python 会按相同的顺序执行同样的循环，每次迭代计算左侧的表达式，再把所有结果收集进一个新列表。原列表保持不变：",
      8: "很多时候你只想保留满足条件的元素。只需在末尾加上 <code>if condition</code>：<code>[expr for x in items if condition]</code>。",
      9: "Python 对每个元素都会先检查条件，结果为 <code>False</code> 就直接跳过。由于过滤发生在计算左侧表达式之前，在 <code>if x &gt; 0</code> 之后对 <code>x</code> 做除法永远不会除以零：",
      12: "如果你的目标是在可读的一行代码里构造新列表，就用列表推导式。如果循环需要打印输出、写文件，或者每个元素需要多步处理，普通的 <code>for</code> 循环更清晰。",
      13: {
        question: "这段代码会打印什么？",
        explanation: "<code>range(5)</code> 生成 0、1、2、3、4。条件保留偶数（0、2、4），再由 <code>n * n</code> 逐个平方，得到 <code>[0, 4, 16]</code>。"
      }
    },
    task: {
      title: "温度列表转换",
      prompt: "将一组摄氏度读数转换为华氏度，并提取出偏暖的读数。",
      specs: [
        "先定义 <code>temps_c = [-5.0, 12.5, 30.0, 18.0, -12.5]</code>。",
        "创建 <code>temps_f</code>，存放每个读数换算后的华氏温度（<code>F = C * 9 / 5 + 32</code>）。",
        "创建 <code>warm</code>，按原始顺序只保留严格大于 <code>15</code> 的原摄氏温度读数。",
        "第 1 行打印 <code>temps_f</code>，第 2 行打印 <code>warm</code>。"
      ],
      hints: [
        "换算温度使用 <code>[c * 9 / 5 + 32 for c in temps_c]</code>。",
        "在末尾加上过滤条件来筛选偏暖读数：<code>[c for c in temps_c if c &gt; 15]</code>。"
      ],
      explain: [
        "每条列表推导式都会生成一个新列表，不会改变原列表 <code>temps_c</code>。"
      ],
      testLabels: [
        "转换后与筛选后的列表"
      ]
    },
    variant: {
      title: "筛选长名称并转为大写",
      prompt: "一步完成列表的过滤与转换。",
      specs: [
        "先定义 <code>names = [\"Mars\", \"venus\", \"io\", \"EARTH\", \"Sun\"]</code>。",
        "创建 <code>long_names</code>，按原顺序包含长度至少为 4 个字符的名称，并全部转为大写。",
        "打印 <code>long_names</code>。"
      ],
      hints: [
        "把 <code>name.upper()</code> 写在左侧，把 <code>if len(name) &gt;= 4</code> 写在末尾。"
      ],
      explain: [
        "长度检查会先执行，只有满足条件的字符串才会被转为大写。"
      ],
      testLabels: [
        "筛选并转为大写"
      ]
    }
  },

  "s2-1.2": {
    title: "enumerate 与 zip",
    pin: "<code>for i, x in enumerate(items, start=1):</code> · <code>for a, b in zip(xs, ys):</code>",
    body: {
      0: "普通的 <code>for name in planets:</code> 循环只能拿到每个元素，拿不到它的位置。想要带编号的列表时，手动维护 <code>i = 1</code> 和 <code>i += 1</code> 会让代码显得杂乱。",
      1: "<code>enumerate(items)</code>（意为“逐项枚举并编号”）会把每个元素和它的索引逐对配好：<code>(0, first)</code>、<code>(1, second)</code>，以此类推。传入 <code>start=1</code> 可以从 1 开始编号，再用元组解包直接在循环头部把两个名字分别赋好值：",
      4: "另一种常见情况是相互对应的数据分别存放在两个列表里，例如行星名称在一个列表，轨道距离在另一个列表。",
      5: "不必用 <code>range(len(names))</code> 拿到下标 <code>i</code> 再去分别索引两个列表，直接把它们传给 <code>zip(names, distances)</code>，它会自动把相同位置的元素并排配对：",
      8: "如果序列长度不同，<code>zip</code> 会在最短的序列耗尽时立即停止。用 <code>list(...)</code> 包住 <code>zip(...)</code> 可以把生成的所有配对收集成一个列表：",
      9: {
        question: "这段代码会打印什么？",
        options: [
          "[('a', 1), ('b', 2)]",
          "[('a', 1), ('b', 2), ('c', None)]",
          "[('a', 'b', 'c'), (1, 2)]",
          "报错"
        ],
        explanation: "第二个列表只有两个元素，因此 <code>zip</code> 配完两对就会停止，多出来的 <code>\"c\"</code> 会被忽略。"
      }
    },
    task: {
      title: "开普勒第三定律",
      prompt: "对于绕太阳运行的行星，开普勒第三定律给出的公转周期为 <code>T = a ** 1.5</code>，其中 <code>T</code> 的单位是年，半长轴 <code>a</code> 的单位是 AU（天文单位）。将每颗行星与它的距离配对并打印公转周期。",
      specs: [
        "先定义 <code>planets = [\"Mercury\", \"Venus\", \"Earth\", \"Mars\"]</code> 和 <code>a_au = [0.39, 0.72, 1.00, 1.52]</code>。",
        "对每颗行星打印 <code>&lt;name&gt;: &lt;T&gt; yr</code>，其中 <code>T</code> 保留 2 位小数。"
      ],
      hints: [
        "用 <code>for name, a in zip(planets, a_au):</code> 解包每组配对。",
        "用 <code>f\"{name}: {a ** 1.5:.2f} yr\"</code> 格式化输出公转周期。"
      ],
      explain: [
        "<code>zip</code> 同步遍历两个列表，省去了手动按索引取值的步骤。"
      ],
      testLabels: [
        "四颗行星"
      ]
    },
    variant: {
      title: "带编号的比赛结果",
      prompt: "按从 1 开始的编号打印完赛选手名单。",
      specs: [
        "先定义 <code>finishers = [\"Lin\", \"Ada\", \"Kai\", \"Noor\"]</code>。",
        "每位选手打印一行，格式为 <code>&lt;place&gt;. &lt;name&gt;</code>，编号从 1 开始。"
      ],
      hints: [
        "传入 <code>start=1</code>：<code>for place, name in enumerate(finishers, start=1):</code>。"
      ],
      explain: [
        "<code>start=1</code> 将编号从 0 起始调整为从 1 开始。"
      ],
      testLabels: [
        "从 1 开始编号"
      ]
    }
  },

  "s2-1.3": {
    title: "用 key 与 lambda 排序",
    pin: "<code>sorted(items, key=fn)</code> · <code>lambda x: expr</code> · <code>key=lambda x: (-x[1], x[0])</code>",
    body: {
      0: "对元组列表调用 <code>sorted()</code> 时，Python 默认比较每个元组的第 0 个元素。因此对 <code>[(\"Vega\", 25.0), (\"Sirius\", 8.6)]</code> 排序会按名称的字母顺序排，而不是按距离排。",
      1: "要告诉 <code>sorted()</code> 改按什么比较，需要把一个函数传给它。在 Python 中，函数是普通对象：<code>distance(star)</code> 表示调用函数，而不加括号的 <code>distance</code> 表示把函数对象本身传递出去：",
      4: "在 <code>sorted(items, key=distance)</code> 内部，Python 会对每个元素调用一次 <code>distance(item)</code> 计算排序依据，按这些依据排序，最后按排好的顺序返回原元素。",
      5: "当键函数只是一条简短表达式且只用在这一处时，专门写一整段 <code>def</code> 会很冗余。<code>lambda params: expression</code>（得名于数学中表示匿名函数的 lambda 记号）可以就地创建同一个匿名函数，并自动返回表达式的值。<code>sorted()</code> 与 <code>max()</code>/<code>min()</code> 都支持传入任意键函数：",
      8: "有时单一排序条件会出现并列，需要第二条规则打破平局——例如先按分数从高到低排，分数相同再按姓名字母顺序排。",
      9: "Python 比较元组时会从左到右逐项比对，只有第 0 项相等时才会继续比较第 1 项。让 <code>key</code> 返回一个元组就能同时指定多条规则；对数值字段取负号，可以只把这一项改为降序：",
      12: "像 <code>len</code> 这样的内置函数也是对象，可以直接作为 <code>key</code> 传入：",
      13: {
        question: "这段代码会打印什么？",
        options: [
          "['fig', 'kiwi', 'banana']",
          "['banana', 'fig', 'kiwi']",
          "['banana', 'kiwi', 'fig']",
          "报错"
        ],
        explanation: "<code>sorted</code> 对每个单词计算 <code>len(w)</code>（4、3、6），再按长度排列原字符串，得到 fig、kiwi、banana。"
      }
    },
    task: {
      title: "最近的恒星",
      prompt: "从 <code>(name, distance_ly)</code> 元组列表中找出距离太阳最近的三颗恒星并打印。",
      specs: [
        "先定义 <code>stars = [(\"Sirius\", 8.6), (\"Alpha Centauri\", 4.37), (\"Barnard's Star\", 5.96), (\"Proxima Centauri\", 4.24), (\"Wolf 359\", 7.86)]</code>。",
        "选出最近的三颗恒星，按由近到远排列。",
        "每颗按 <code>&lt;name&gt;: &lt;distance&gt; ly</code> 打印一行。"
      ],
      hints: [
        "向 <code>sorted()</code> 传入 <code>key=lambda star: star[1]</code>，即可按距离排序。",
        "对排序结果切片 <code>[:3]</code>，只保留前三颗。"
      ],
      explain: [
        "<code>sorted()</code> 返回按距离排好序的新列表，同时保持原列表 <code>stars</code> 不变。"
      ],
      testLabels: [
        "由近到远的前三颗恒星"
      ]
    },
    variant: {
      title: "最长的单词",
      prompt: "找出最长的单词，并将所有单词按长度从长到短排列。",
      specs: [
        "先定义 <code>words = [\"comet\", \"sun\", \"asteroid\", \"moon\"]</code>。",
        "第 1 行：打印最长的那个单词。",
        "第 2 行：打印按长度从长到短排序后的单词列表。"
      ],
      hints: [
        "直接传入内置函数 <code>len</code>：<code>max(words, key=len)</code>。",
        "用 <code>sorted(words, key=len, reverse=True)</code> 按从长到短排序。"
      ],
      explain: [
        "内置函数 <code>len</code> 可以直接传递，不必再包一层 <code>lambda</code>。"
      ],
      testLabels: [
        "最长单词与降序列表"
      ]
    }
  },

  "s2-1.4": {
    title: "字典与集合推导式",
    pin: "<code>{k: v for k, v in pairs if cond}</code> · <code>{expr for x in items}</code> · <code>a if cond else b</code>",
    body: {
      0: "前面已经用列表推导式一行构建了列表。把方括号换成花括号，同样的语法就能用来构建字典或集合。",
      1: "花括号内带冒号（<code>key: value</code>）会生成字典，只写单个表达式则会生成包含不重复元素的集合：",
      4: "需要过滤或转换已有字典时，字典推导式与 <code>.items()</code> 搭配起来非常自然。",
      5: "要在一行内根据条件在两个输出值之间二选一，可以使用 Python 的<strong>条件表达式（conditional expression）</strong>：<code>\"warm\" if v &gt;= 22 else \"cool\"</code>。末尾的 <code>if</code> 用来筛掉元素，写在值位置的 <code>if ... else</code> 则用来转换每个保留下来的元素：",
      8: "观察下面这段集合推导式如何处理算出相同结果的多个输入：",
      9: {
        question: "这段代码会打印什么？",
        options: ["2", "4", "3", "报错"],
        explanation: "-3 和 3 的平方都是 9，-2 和 2 的平方都是 4。集合只保留不重复的值（<code>{4, 9}</code>），因此长度为 2。"
      }
    },
    task: {
      title: "筛选并标记传感器读数",
      prompt: "编写 <code>classify_sensors(readings, threshold)</code>，过滤掉未工作的传感器，并为每个正常工作的传感器贴上标签。",
      specs: [
        "<code>readings</code> 是一个字典，将传感器编号映射为数值读数。",
        "排除读数小于或等于 <code>0</code> 的传感器。",
        "将保留下来的每个传感器编号映射为 <code>\"HIGH\"</code>（读数至少为 <code>threshold</code>）或 <code>\"OK\"</code>（否则）。",
        "保持输入的原字典不变。"
      ],
      hints: [
        "遍历 <code>readings.items()</code>，并在末尾加上 <code>if val &gt; 0</code> 排除未工作的条目。",
        "值表达式使用条件表达式：<code>\"HIGH\" if val &gt;= threshold else \"OK\"</code>。"
      ],
      explain: [
        "末尾的 <code>if val &gt; 0</code> 跳过未工作的条目，条件表达式为每个保留下来的传感器分配对应标签。"
      ],
      testLabels: [
        "混合读数",
        "边界值恰好等于阈值",
        "全部未工作"
      ]
    },
    variant: {
      title: "提取去重并规范化的域名",
      prompt: "编写 <code>unique_domains(emails)</code>，从邮箱地址列表中提取去重且全部转为小写的域名集合。",
      specs: [
        "<code>emails</code> 是由邮箱字符串组成的列表（首尾可能带空白字符，大小写可能混合）。",
        "提取每个地址中 <code>@</code> 后面的部分，去掉首尾空格并转为小写，返回一个 <code>set</code>。",
        "输入为空列表时返回空集合。"
      ],
      hints: [
        "在集合推导式里用 <code>email.strip().split(\"@\")[1].lower()</code> 提取并规范化每个域名。"
      ],
      explain: [
        "集合推导式收集规范化后的域名，并自动合并重复项。"
      ],
      testLabels: [
        "忽略大小写去重",
        "空列表"
      ]
    }
  },

  "s2-1.5": {
    title: "生成器、any 与 all",
    pin: "<code>(expr for x in items)</code> · <code>sum(expr for x in xs)</code> · <code>any(...)</code> / <code>all(...)</code>",
    body: {
      0: "假设你要计算前一百万个整数的平方和。如果写成 <code>sum([x * x for x in range(1_000_000)])</code>，程序会先在 <strong>RAM</strong>（计算机运行时的工作内存）里建出一个百万元素的列表，加完之后又立刻把整个列表扔掉。",
      1: "把方括号换成圆括号，就会创建<strong>生成器表达式（generator expression）</strong>：<code>(x * x for x in range(1_000_000))</code>。生成器不会提前把所有结果都算出来，而是在 <code>next(gen)</code> 或循环取值时才按需算出下一个值：",
      4: "注意上面的最后一行输出：由于生成器不保存产出过的值，它只能<strong>单次遍历（single-pass）</strong>。一旦耗尽，再次遍历它就拿不到任何内容。",
      5: "需要下标访问（<code>a[0]</code>）、<code>len()</code> 或多次遍历时用列表；把数据送给 <code>sum()</code>、<code>max()</code>、<code>any()</code>、<code>all()</code> 这类一次性消费函数时用生成器。当生成器是函数的唯一参数时，Python 允许省去外层多余的圆括号：",
      8: "如果所有元素都为真值，<code>all(...)</code> 返回 <code>True</code>；如果至少有一个元素为真值，<code>any(...)</code> 返回 <code>True</code>。搭配生成器使用时，两者都会<strong>短路（short-circuit）</strong>：一旦答案确定，就立刻停止继续取值。",
      9: {
        question: "这段代码会打印什么？",
        explanation: "读到 <code>5</code> 时，<code>all()</code> 看到 <code>False</code> 立即停止；<code>any()</code> 看到 <code>True</code> 也立即停止。"
      }
    },
    task: {
      title: "传感器数据质量检查",
      prompt: "编写一组辅助函数，在不构建中间列表的情况下检查一组数值读数。",
      specs: [
        "定义 <code>all_in_range(values, lo, hi)</code>：若每个值都满足 <code>lo &lt;= x &lt;= hi</code> 则返回 <code>True</code>，否则返回 <code>False</code>（空序列返回 <code>True</code>）。",
        "定义 <code>has_spike(values, limit)</code>：若存在绝对值严格大于 <code>limit</code> 的值则返回 <code>True</code>，否则返回 <code>False</code>。",
        "定义 <code>sum_of_squares(values)</code>：返回所有元素的平方和（空序列返回 <code>0</code>）。"
      ],
      hints: [
        "每个函数都可以只写一条 <code>return</code> 语句，把生成器表达式直接传给 <code>all()</code>、<code>any()</code> 或 <code>sum()</code>。",
        "在 <code>has_spike</code> 中把 <code>abs(x) &gt; limit</code> 放进 <code>any(...)</code> 里。"
      ],
      explain: [
        "每个辅助函数都按需惰性流式处理元素，无需在内存中分配临时列表。"
      ],
      testLabels: [
        "all_in_range 正确处理范围内、越界与空序列",
        "has_spike 能检测正向和负向尖峰",
        "sum_of_squares 正确处理常规与空输入"
      ]
    },
    variant: {
      title: "用 next() 查找首个匹配值",
      prompt: "编写 <code>first_above(values, threshold)</code>，返回第一个严格大于 <code>threshold</code> 的数；若不存在则返回 <code>None</code>。",
      specs: [
        "返回 <code>values</code> 中第一个满足 <code>x &gt; threshold</code> 的元素 <code>x</code>。",
        "若没有任何元素超过 <code>threshold</code> 或 <code>values</code> 为空，返回 <code>None</code>。"
      ],
      hints: [
        "<code>next(generator, None)</code> 返回生成器产出的第一项，若生成器未产出任何项则返回 <code>None</code>。"
      ],
      explain: [
        "<code>next(..., None)</code> 找到第一个匹配项就会立刻停止扫描，没有匹配时平稳返回 <code>None</code>。"
      ],
      testLabels: [
        "找到首个超过阈值的元素",
        "无匹配时返回 None",
        "空序列"
      ]
    }
  },

  "s2-1.6": {
    title: "可变参数（*args 与 **kwargs）",
    pin: "<code>def f(*args, **kwargs):</code>（打包） · <code>f(*seq, **mapping)</code>（解包）",
    body: {
      0: "你已经调用过可以接收任意个参数的函数，例如 <code>print(a, b, c)</code> 或 <code>max(2, 9, 4, 7)</code>。而用普通形参写 <code>def f(a, b):</code> 时，参数个数是固定的。",
      1: "在形参名前加单星号 <code>*</code>，会把多余的位置参数打包成一个 <code>tuple</code>；加双星号 <code>**</code>，会把多余的关键字参数打包成一个 <code>dict</code>。<code>args</code>（<em>arguments</em>，位置参数）和 <code>kwargs</code>（<em>keyword arguments</em>，关键字参数）只是惯用名称，真正起作用的是星号本身：",
      4: "在函数<em>调用</em>处写 <code>*</code> 和 <code>**</code> 则是反向操作。<code>*seq</code> 会把列表或元组解包成独立的位置参数，<code>**mapping</code> 会把字典解包成关键字参数。",
      5: "这种写法在科学计算库里非常常见：当曲线拟合函数返回拟合参数数组 <code>popt</code> 时，写 <code>model(x, *popt)</code> 就能把所有参数直接送进你的模型函数：",
      8: "对比直接传入一个列表与用 <code>*</code> 解包后传入的区别：",
      9: {
        question: "这段代码会打印什么？",
        options: ["1 3", "3 3", "3 1", "报错"],
        explanation: "<code>count_args(vals)</code> 传入了 1 个参数（列表本身），所以 <code>items</code> 是 <code>([10, 20, 30],)</code>。<code>count_args(*vals)</code> 则把列表解包成了 3 个独立参数。"
      }
    },
    task: {
      title: "灵活求均值与标签格式化",
      prompt: "编写两个函数，分别接收任意数量的位置参数或关键字参数。",
      specs: [
        "定义 <code>mean_of(*nums)</code>，接收任意个数值位置参数并返回平均值（<code>float</code>）；未传参数时返回 <code>0.0</code>。",
        "定义 <code>format_meta(name, **attrs)</code>，接收一个名称标签以及任意个关键字属性。",
        "若未传入关键字属性，原样返回 <code>name</code>；否则按键名字母序排列，返回 <code>\"&lt;name&gt; (k1=v1, k2=v2)\"</code>。"
      ],
      hints: [
        "在 <code>def mean_of(*nums):</code> 内部，<code>nums</code> 是一个元组——计算 <code>sum(nums) / len(nums)</code> 前先判断为空的情况。",
        "在 <code>def format_meta(name, **attrs):</code> 内部，遍历 <code>sorted(attrs)</code>，用 <code>\", \"</code> 拼接 <code>f\"{k}={attrs[k]}\"</code>。"
      ],
      explain: [
        "<code>*nums</code> 将位置参数打包成元组，<code>**attrs</code> 将关键字参数打包成字典。"
      ],
      testLabels: [
        "mean_of 正确处理 0 个、1 个或多个位置参数",
        "format_meta 按字母顺序排列关键字属性"
      ]
    },
    variant: {
      title: "带参数转发的调用包装器",
      prompt: "编写 <code>apply_twice(fn, *args, **kwargs)</code>，将全部参数转发给 <code>fn</code> 调用两次，并以元组返回两次结果。",
      specs: [
        "接收一个函数 <code>fn</code>，以及随后的任意位置参数和关键字参数。",
        "用这些完全相同的参数调用 <code>fn</code> 两次，返回 <code>(first_result, second_result)</code>。"
      ],
      hints: [
        "在函数头用 <code>*args, **kwargs</code> 打包参数，并在每次调用时用 <code>fn(*args, **kwargs)</code> 解包传入。"
      ],
      explain: [
        "在 <code>def</code> 中打包、在调用处解包，可以让包装函数转发任意参数签名。"
      ],
      testLabels: [
        "完整转发位置参数和关键字参数",
        "确实调用 fn 两次而非一次"
      ]
    }
  },

  "s2-1.7": {
    title: "collections：Counter 与 defaultdict",
    pin: "<code>from collections import Counter, defaultdict</code> · <code>Counter(seq).most_common(n)</code> · <code>defaultdict(list)</code>",
    body: {
      0: "在 Stage 1 第 6 章中，统计频次需要写 <code>counts[k] = counts.get(k, 0) + 1</code>，而按类分组需要在每轮循环中检查 <code>if k not in groups: groups[k] = []</code>。",
      1: "Python 标准库的 <code>collections</code> 模块提供了两种专为此类模式设计的字典。首先是 <code>Counter(sequence)</code>，它能一步统计所有元素的频次，访问不存在的键时返回 <code>0</code> 而不会抛出 <code>KeyError</code>，还提供 <code>.most_common(n)</code> 方法：",
      4: "要把元素归类到列表或集合中，可以使用 <code>defaultdict(factory)</code>。传入一个无参<strong>工厂函数（factory function）</strong>（如 <code>list</code>、<code>set</code> 或 <code>int</code>，不加括号），Python 就会在首次访问缺失键时自动创建一个全新的默认容器：",
      7: "使用 <code>defaultdict</code> 时要留意一个细节：仅仅用方括号读取 <code>groups[\"z\"]</code>，也会顺手把 <code>\"z\": []</code> 插入字典。如果想在不改动字典的前提下检查键是否存在，请用 <code>\"z\" in groups</code> 或 <code>groups.get(\"z\")</code>。",
      8: {
        question: "这段代码会打印什么？",
        options: [
          "['a', 'missing']",
          "['a']",
          "['a', 'missing', 0]",
          "报错"
        ],
        explanation: "访问 <code>d[\"missing\"]</code> 会调用 <code>int()</code> 得到 <code>0</code>，并将 <code>\"missing\": 0</code> 存入 <code>d</code> 中。"
      }
    },
    task: {
      title: "日志词频与分组",
      prompt: "用 <code>Counter</code> 和 <code>defaultdict</code> 编写两个辅助函数汇总事件日志。",
      specs: [
        "定义 <code>top_words(text, n)</code>，按空白分词并忽略大小写，返回 <code>text</code> 中出现次数最多的前 <code>n</code> 个小写单词组成的 <code>(word, count)</code> 元组列表。",
        "定义 <code>group_by_length(words)</code>，返回一个普通 <code>dict</code>，将每个单词长度映射到该长度的所有单词列表，并保持输入顺序。"
      ],
      hints: [
        "<code>Counter(text.lower().split()).most_common(n)</code> 一行就能完成 <code>top_words</code>。",
        "用 <code>defaultdict(list)</code> 构造分组，返回前用 <code>dict(groups)</code> 转成普通字典。"
      ],
      explain: [
        "返回前用 <code>dict(groups)</code> 把 <code>defaultdict</code> 转回普通字典，可以避免调用方之后查询不存在的键时意外写入空条目。"
      ],
      testLabels: [
        "top_words 忽略大小写统计词频",
        "group_by_length 返回保持顺序的普通 dict",
        "正确处理空输入"
      ]
    },
    variant: {
      title: "用 Counter 判断变位词",
      prompt: "编写 <code>are_anagrams(a, b)</code>，当两个字符串在忽略空格与大小写后包含完全相同的字母及相同数量时返回 <code>True</code>。",
      specs: [
        "比较 <code>a</code> 和 <code>b</code> 时忽略空格与大小写。",
        "若两者字符频次完全相同返回 <code>True</code>，否则返回 <code>False</code>。"
      ],
      hints: [
        "用 <code>s.lower().replace(\" \", \"\")</code> 去掉空格并转为小写，再用 <code>==</code> 比较两个 <code>Counter</code> 对象。"
      ],
      explain: [
        "当每个键的计数都一致时两个 <code>Counter</code> 对象即相等，无需做 O(n log n) 排序。"
      ],
      testLabels: [
        "变位词 Astronomer / Moon starer -> True",
        "字母计数不同 -> False",
        "空字符串 -> True"
      ]
    }
  },

  "s2-1.8": {
    title: "递归（重访 24 点）",
    pin: "基准情形终止递归 · 递归步骤严格缩小输入 · 每次调用拥有独立的局部帧",
    body: {
      0: "有些问题内部包含着规模更小的同类问题——比如文件夹里套着文件夹、列表里套着列表，或者把 4 张牌先合成 3 张、再合成 2 张。",
      1: "<strong>递归函数（recursive function）</strong>通过在更小的输入上调用自身来解决这类问题。回顾 Stage 1：每次函数调用都有自己独立的局部帧，外层调用会暂停等待内层调用返回，然后再继续执行：",
      4: "每个能正常终止的递归都包含两部分：直接返回而不继续调用自身的<strong>基准情形（base case）</strong>，以及严格向基准情形逼近的<strong>递归步骤（recursive step）</strong>。缺少基准情形会导致无限调用，直到 Python 抛出 <code>RecursionError</code>。",
      5: "当嵌套深度事先未知时，递归尤为顺手——比如对任意嵌套深度的列表求和，你无法提前确定要嵌套几层 <code>for</code> 循环（内置函数 <code>isinstance(item, (int, float))</code> 用于检查 <code>item</code> 是否是数字）：",
      8: "追踪调用栈逐层回退时，被暂停的各次调用按什么顺序完成打印：",
      9: {
        question: "这段代码会打印什么？",
        explanation: "<code>echo(3)</code> 在打印前先暂停并调用 <code>echo(2)</code>，后者继续调用 <code>echo(1)</code> 与 <code>echo(0)</code>。调用栈逐层展开返回时，依次打印 <code>1</code>、<code>2</code>、<code>3</code>。"
      },
      11: "现在回头看 Stage 1 的 24 点求解器。当时为了 4 张牌，你不得不写死 5 种括号结构和 3 层嵌套运算符循环，而且一换成 5 张牌就会失效。",
      12: "用递归来表达，整条规则只需一句话：任选两个数 <code>a</code> 和 <code>b</code>，用 <code>+</code>、<code>-</code>、<code>*</code> 或 <code>/</code> 合成一个值 <code>v</code>，再递归询问更小的列表 <code>rest + [v]</code> 能否凑出 24："
    },
    task: {
      title: "递归目标数求解器",
      prompt: "将递归版 24 点思路推广到任意列表长度和任意目标值。",
      specs: [
        "定义 <code>can_make(nums, target)</code>，接收一个非空数字列表和数值型 <code>target</code>。",
        "若能将 <code>nums</code> 中的所有数字（每个恰好用一次）通过 <code>+</code>、<code>-</code>、<code>*</code>、<code>/</code> 及任意括号组合得到与 <code>target</code> 误差在 <code>1e-6</code> 以内的结果，返回 <code>True</code>；否则返回 <code>False</code>。",
        "需适用于长度 1 到 5 的任意列表（包括需要分数中间值的组合，如 <code>[3, 3, 8, 8]</code> 凑 <code>24</code>），且不得出现除以零错误。"
      ],
      hints: [
        "基准情形：当 <code>len(nums) == 1</code> 时，返回 <code>abs(nums[0] - target) &lt; 1e-6</code>。",
        "枚举满足 <code>i != j</code> 的有序下标对 <code>(i, j)</code>，确保不满足交换律的 <code>a - b</code> 和 <code>a / b</code> 两个方向都会被尝试。",
        "把除 <code>i</code> 和 <code>j</code> 之外的元素组成 <code>rest</code>，做除法前先判断 <code>abs(b) &gt; 1e-9</code>，然后对 <code>rest + [v]</code> 递归调用。"
      ],
      explain: [
        "每次递归调用都会把列表长度减少 1，从而对任意数量的牌都能自动覆盖所有合法的加括号方式。"
      ],
      testLabels: [
        "分数 24 点牌型 [3, 3, 8, 8] -> 24",
        "无解牌型 [1, 1, 1, 1] -> 24",
        "3 个数 [2, 3, 5] -> 25（(2 + 3) * 5）",
        "单元素基准情形",
        "5 个数 [1, 2, 3, 4, 5] -> 100"
      ]
    },
    variant: {
      title: "展平任意嵌套列表",
      prompt: "编写 <code>flatten(items)</code>，把任意嵌套深度的列表展平为单个一维列表。",
      specs: [
        "按从左到右的顺序返回一个新的扁平列表，包含所有非列表元素。",
        "正确处理空列表与深层嵌套子列表，且不修改原输入。"
      ],
      hints: [
        "遍历 <code>items</code>：若 <code>isinstance(x, list)</code>，用 <code>flatten(x)</code> 扩展结果列表；否则直接追加 <code>x</code>。"
      ],
      explain: [
        "递归只需一个简短函数就能处理任意嵌套深度，无需写死多层嵌套循环。"
      ],
      testLabels: [
        "深层嵌套整数列表",
        "字符串与混合嵌套",
        "空嵌套列表 -> []"
      ]
    }
  },

  "s2-1.9": {
    title: "文档字符串、类型标注与隐藏状态陷阱",
    body: {
      0: "代码文件超过 50 行后，很难把每个函数的实现细节全记在脑子里。两个轻量特性可以直接在函数头写明约定：<strong>文档字符串（docstring）</strong>（函数体第 1 行的三引号字符串，保存在 <code>fn.__doc__</code> 中）和<strong>类型标注（type hints）</strong>（如 <code>mass_kg: float</code>、<code>-&gt; float</code>）。",
      1: "Python 运行时不会拒绝不匹配的类型——它把类型标注作为元数据保存在 <code>fn.__annotations__</code> 中，供开发者、编辑器以及 <code>@dataclass</code> 等工具使用（第 3 章会介绍）：",
      4: "再来看两个处理可变数据时几乎人人都会踩到的坑。第一个：在 Python 中，<code>def</code> 是一条可执行语句，会在文件加载时运行一次。",
      5: "那一刻 Python 会对所有默认参数求值一次，并把结果对象保存在 <code>func.__defaults__</code> 中。如果默认参数是 <code>history=[]</code> 这样的可变列表，之后每次省略该参数的调用都会修改这同一个保存下来的列表：",
      8: "为避免多次调用共享状态，应使用不可变的 <code>None</code> 作为默认值，在参数为 <code>None</code> 时再于函数体内创建新列表。检查下面这段有 bug 的写法：",
      9: {
        question: "下面这段有 bug 的代码会在第二行打印什么？",
        options: [
          "['start', 'stop']",
          "['stop']",
          "['stop', 'start']",
          "报错"
        ],
        explanation: "执行 <code>def</code> 时创建的唯一列表一直保存在 <code>log_event.__defaults__</code> 中，因此第二次调用继续往里追加，返回 <code>['start', 'stop']</code>。"
      },
      11: "第二个隐藏状态陷阱出现在复制嵌套容器时。Python 列表的每个位置保存的是指向元素的<strong>内存地址</strong>，而非元素本身，因此 <code>orig.copy()</code> 只是新建了一个装着相同地址的外层列表。",
      12: "对于二维列表 <code>[[1, 2], [3, 4]]</code>，两个外层列表仍指向相同的两个内层行——修改 <code>shallow[0][0]</code> 会同时改掉 <code>orig[0][0]</code>。调用 <code>copy.deepcopy(orig)</code> 才会逐层复制每一个嵌套容器："
    },
    task: {
      title: "修复两处隐藏状态 Bug",
      prompt: "初始代码中的 <code>record_reading</code> 会在多次调用间泄漏状态，<code>patch_grid</code> 会误改调用方的嵌套网格。请修复这两处 bug。",
      specs: [
        "<code>record_reading(value, log=None)</code> 将 <code>value</code> 追加到 <code>log</code>（省略 <code>log</code> 时追加到一个新列表）并返回该列表。多次省略 <code>log</code> 的调用必须彼此独立。",
        "<code>patch_grid(grid, row, col, value)</code> 返回一个新的二维列表，将位置 <code>(row, col)</code> 设为 <code>value</code>，同时保持调用方传入的 <code>grid</code> 不变。"
      ],
      hints: [
        "在 <code>record_reading</code> 中把 <code>log=[]</code> 改为 <code>log=None</code>，并在函数体内判断 <code>log is None</code> 时再赋 <code>log = []</code>。",
        "在 <code>patch_grid</code> 中导入 <code>copy</code> 并使用 <code>copy.deepcopy(grid)</code>。"
      ],
      explain: [
        "使用 <code>None</code> 作为默认值，确保每次未显式传入列表的调用都得到各自全新的列表。",
        "<code>copy.deepcopy(grid)</code> 会同时复制外层列表以及内部的每一行。"
      ],
      testLabels: [
        "多次独立调用不共享默认列表",
        "显式传入的 log 列表仍可正常追加",
        "patch_grid 不修改原嵌套列表"
      ]
    },
    variant: {
      title: "安全覆盖嵌套配置",
      prompt: "编写 <code>with_setting(config, section, key, value)</code>，返回更新后的嵌套配置字典副本，且不修改原字典。",
      specs: [
        "<code>config</code> 将分组名映射到保存具体设置的内层字典。",
        "返回一个新的嵌套字典，使 <code>result[section][key] == value</code>（分组尚不存在时自动创建）。",
        "保持 <code>config</code> 及其所有内层字典不变。"
      ],
      hints: [
        "先用 <code>out = copy.deepcopy(config)</code> 隔离所有嵌套字典。",
        "若 <code>section not in out</code>，先赋 <code>out[section] = {}</code>，再设置 <code>out[section][key] = value</code>。"
      ],
      explain: [
        "<code>copy.deepcopy</code> 隔离了所有嵌套字典，更新任意键值都不会影响调用方的原始配置。"
      ],
      testLabels: [
        "更新嵌套字典且不修改原字典",
        "自动创建缺失分组"
      ]
    }
  },

  "s2-1.10": {
    title: "第 1 章复习",
    body: {},
    task: {
      title: "实验效率排行榜",
      prompt: "合并并行的实验记录列表，过滤无效实验，并生成按排名排列的汇总结果。",
      specs: [
        "定义 <code>rank_trials(names, efficiencies)</code>，接收两个并行列表。",
        "仅保留效率严格介于 <code>0</code> 和 <code>100</code> 之间的实验。",
        "将保留下来的实验按效率从高到低排序，效率相同时按名称字母顺序升序排列。",
        "返回格式为 <code>\"1. TrialA (88.5%)\"</code> 的字符串列表，排名从 1 开始，效率保留 1 位小数。"
      ],
      hints: [
        "用 <code>zip(names, efficiencies)</code> 配对，并用 <code>0 &lt; eff &lt; 100</code> 过滤。",
        "用 <code>key=lambda p: (-p[1], p[0])</code> 按效率降序、名称升序排序。",
        "用 <code>enumerate(..., start=1)</code> 生成带序号的字符串。"
      ],
      explain: [
        "在元组键 <code>(-pair[1], pair[0])</code> 中对分数取负，可以同时实现高分在前与按名称字母打破平局。"
      ],
      testLabels: [
        "过滤无效记录并按字母顺序打破平局",
        "无有效实验时返回空列表"
      ]
    },
    variant: {
      title: "长单词长度索引",
      prompt: "构建字典将句子中每个去重后的长单词映射到其长度，并支持排除可选停用词。",
      specs: [
        "定义 <code>word_lengths(sentence, stop_words=None)</code>。",
        "按空白切分 <code>sentence</code> 并转为小写，保留长度至少为 4 且不在 <code>stop_words</code>（忽略大小写比较）中的单词。",
        "返回 <code>{word: len(word)}</code>；多次不传 <code>stop_words</code> 的调用必须彼此独立。"
      ],
      hints: [
        "传入 <code>stop_words</code> 时将其规范化为全小写的 <code>set</code>，为 <code>None</code> 时用 <code>set()</code>。",
        "遍历 <code>sentence.lower().split()</code>，用字典推导式构建结果。"
      ],
      explain: [
        "将 <code>stop_words</code> 转为集合既能实现 O(1) 查找，又避免了可变默认参数陷阱。"
      ],
      testLabels: [
        "传入停用词",
        "不传停用词"
      ]
    }
  }
};
