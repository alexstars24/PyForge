/* Stage 2 · Chapter 2: Simplified Chinese Overlay (s2-2.1 to s2-2.8) */

export const ZH_S2_CH2 = {
  "s2-2.1": {
    title: "读取文本与 CSV 文件",
    pin: "<code>with open(\"data.csv\", encoding=\"utf-8\") as f:</code> · <code>f.readline()</code> · <code>for line in f:</code>",
    body: {
      0: "到目前为止，程序拿到的数据都来自 <code>input()</code> 或写死在代码里的列表。真实的测量数据和星表都保存在磁盘文件里，以原始<strong>字节（bytes）</strong>（0 到 255 之间的整数）存储。",
      1: "调用 <code>open(\"planets.txt\", encoding=\"utf-8\")</code> 会向<strong>操作系统</strong>（macOS、Windows 或 Linux）申请一个<strong>文件句柄（file handle）</strong>。它维护一个从第 0 字节开始的读取游标，并按标准文本编码 UTF-8 把字节解码成字符。把 <code>open(...)</code> 放进 <code>with</code> 代码块中，代码块结束时会自动关闭文件句柄：",
      4: "文本文件的每一行都以不可见的换行符结尾，写作 <code>\\n</code>（<strong>newline</strong>，换行符，正如 <code>\\t</code> 表示制表符）。每次从 <code>f</code> 读取数据，游标就会在文件中逐行向前推进。",
      5: "在 <strong>CSV 文件</strong>（comma-separated values，逗号分隔值）中，第 1 行通常是标明各列名称的表头。先调用一次 <code>f.readline()</code> 跳过表头，随后的 <code>for line in f:</code> 循环就能逐行流式读取数据行，而不必把大文件一次性全部载入 RAM：",
      8: "从文本文件读出的每个字符都是 <code>str</code>，和 <code>input()</code> 一样。看看如果忘记把数字列转换成数值类型就做运算会发生什么：",
      9: {
        question: "这段代码会打印什么？",
        options: ["50.0", "25.025.0", "报错", "Vega,25.0Vega,25.0"],
        explanation: "<code>parts[1]</code> 是字符串 <code>\"25.0\"</code>，因此 <code>* 2</code> 会把字符重复一遍。先用 <code>float(parts[1])</code> 转换后才能得到 <code>50.0</code>。"
      }
    },
    task: {
      title: "计算实验读数均值",
      prompt: "预置文件 <code>readings.csv</code> 记录了一次实验的温度测量值。统计读数个数并计算它们的平均值。",
      specs: [
        "<code>readings.csv</code> 以表头 <code>time_s,temp_c</code> 开头，后跟一行或多行数据。",
        "第 1 行打印 <code>Readings: &lt;n&gt;</code>，第 2 行打印 <code>Average: &lt;value&gt; C</code>，平均值保留 2 位小数。",
        "代码必须适用于任意行数（点击“检查”时会用多份不同的文件来测试）。"
      ],
      hints: [
        "在进入 <code>for line in f:</code> 循环前先调用一次 <code>f.readline()</code> 跳过表头。",
        "去掉每行首尾空白后按 <code>\",\"</code> 切分，并用 <code>float(...)</code> 转换第 1 列。"
      ],
      explain: [
        "先用 <code>f.readline()</code> 读过表头，剩下的循环就只需处理纯数值数据行。"
      ],
      testLabels: [
        "四条读数",
        "另一份含两条读数的文件"
      ]
    },
    variant: {
      title: "找出文件中最亮的恒星",
      prompt: "在天文学中，星等数值越小代表恒星越亮，最亮的恒星甚至具有负星等。找出 <code>stars.csv</code> 中最亮的恒星。",
      specs: [
        "<code>stars.csv</code> 以表头 <code>name,magnitude</code> 开头，后跟一颗或多颗恒星。",
        "找出数值星等最小的那颗恒星，打印 <code>Brightest: &lt;name&gt; (&lt;magnitude&gt;)</code>。",
        "不要假设最亮的恒星一定出现在固定某一行。"
      ],
      hints: [
        "先令 <code>best_mag = None</code>，每当 <code>best_mag is None or mag &lt; best_mag</code> 时更新记录。"
      ],
      explain: [
        "用 <code>None</code> 作为初值，即使文件中所有星等都是负数也能正确工作。"
      ],
      testLabels: [
        "天狼星（Sirius）星表",
        "最亮恒星位于最后一行"
      ]
    }
  },

  "s2-2.2": {
    title: "写入与追加文件",
    pin: "<code>with open(name, \"w\") as f: f.write(\"line\\n\")</code> · <code>\"a\"</code> 追加写入且不清空原内容",
    body: {
      0: "用 <code>print()</code> 打印到控制台的输出会在程序结束后立刻消失。要把清洗好的数据或日志保留下来供其他脚本后续读取，就需要把它们写入磁盘文件。",
      1: "向 <code>open()</code> 的第二个参数传入模式字符串：<code>\"r\"</code> 表示读取（默认），<code>\"w\"</code> 表示创建或覆盖写入，<code>\"a\"</code> 表示在文件末尾追加。与 <code>print()</code> 不同，<code>f.write(text)</code> 不会自动添加换行符，需要自己显式加上 <code>\\n</code>：",
      4: "模式 <code>\"w\"</code> 会在写入任何内容前先把已有文件截断清零。如果要在日志文件末尾新增记录而不丢失之前的内容，应改用模式 <code>\"a\"</code> 打开文件：",
      7: "追踪同一个文件连续两次以 <code>\"w\"</code> 模式打开时会发生什么：",
      8: {
        question: "这段代码会打印什么？",
        options: ["second", "first\nsecond", "first", "报错"],
        explanation: "第二次调用 <code>open(\"log.txt\", \"w\")</code> 会在写入 <code>\"second\\n\"</code> 前清空原有内容。想保留之前的行，请使用模式 <code>\"a\"</code>。"
      }
    },
    task: {
      title: "筛选并保存有效读数",
      prompt: "读取 <code>raw.txt</code>（每行一个数字，可能夹杂空行或代表出错的负数），只把有效读数保存到 <code>clean.txt</code>。",
      specs: [
        "忽略空行以及所有严格小于 <code>0</code> 的读数。",
        "按原顺序把每个保留下来的读数各占一行写入 <code>clean.txt</code>，保留 1 位小数。",
        "如果没有保留任何读数，创建一个空的 <code>clean.txt</code>。",
        "打印 <code>Saved &lt;count&gt; values</code>。"
      ],
      hints: [
        "对每行去掉首尾空白，如果为空串就跳过，再去调用 <code>float(...)</code>。",
        "以模式 <code>\"w\"</code> 打开 <code>clean.txt</code>，写入每个格式化后的数字并加上 <code>\"\\n\"</code>。"
      ],
      explain: [
        "先跳过空行可以避免 <code>float(\"\")</code> 抛出 <code>ValueError</code>，而以 <code>\"w\"</code> 模式打开文件能保证即便 0 条通过也会生成 <code>clean.txt</code>。"
      ],
      testLabels: [
        "过滤空行和负数",
        "全为负数时生成空文件"
      ]
    },
    variant: {
      title: "追加日志条目",
      prompt: "编写 <code>append_log(filename, message)</code>，在不清空已有内容的前提下追加一行日志，并返回更新后的总行数。",
      specs: [
        "把 <code>message</code> 作为新的一行追加到 <code>filename</code> 末尾（文件不存在时自动创建）。",
        "以 <code>int</code> 类型返回 <code>filename</code> 中当前的总行数。"
      ],
      hints: [
        "以模式 <code>\"a\"</code> 打开 <code>filename</code> 并写入 <code>message + \"\\n\"</code>，再重新读取并用 <code>.splitlines()</code> 统计行数。"
      ],
      explain: [
        "模式 <code>\"a\"</code> 对已有文件会追加到末尾，对不存在的文件会自动新建。"
      ],
      testLabels: [
        "向已有文件追加",
        "文件不存在时新建文件"
      ]
    }
  },

  "s2-2.3": {
    title: "用 pathlib 处理文件路径",
    pin: "<code>from pathlib import Path</code> · <code>p / \"file.csv\"</code> · <code>.stem</code> <code>.suffix</code> <code>.exists()</code> <code>.read_text()</code>",
    body: {
      0: "程序经常需要检查文件名、替换扩展名（例如把 <code>run01.csv</code> 改成 <code>run01_clean.txt</code>），或者把目录名和文件名拼在一起。靠字符串切片和 <code>+ \"/\" +</code> 来拼路径既脆弱，又容易在不同操作系统间出错。",
      1: "Python 标准库 <code>pathlib</code>（<em>path library</em>，路径库）提供 <code>Path</code> 类，把文件路径当作结构化对象来处理。可以用 <code>/</code> 拼接文件夹和文件名，通过 <code>.parent</code>（父目录）、<code>.name</code>（完整文件名）、<code>.stem</code>（不含扩展名的主干名）、<code>.suffix</code>（扩展名）或 <code>.as_posix()</code>（Unix/POSIX 风格的正斜杠路径）读取各个部分：",
      4: "对于较小的文本文件，<code>Path</code> 还自带快捷方法，省去写多行 <code>with open(...)</code> 代码块。用 <code>.exists()</code> 检查文件是否存在，用 <code>.read_text(encoding=\"utf-8\")</code> 一次性读成字符串，用 <code>.write_text(text, encoding=\"utf-8\")</code> 写入并自动关闭：",
      7: "观察 <code>.stem</code> 和 <code>.suffix</code> 如何在最后一个点号处拆分文件名：",
      8: {
        question: "这段代码会打印什么？",
        explanation: "<code>.stem</code> 会去掉目录路径以及最后一个扩展名（得到 <code>sensor.v2</code>），<code>.suffix</code> 则保留前导点号（得到 <code>.csv</code>）。"
      }
    },
    task: {
      title: "构造清晰的输出路径并安全读取",
      prompt: "使用 <code>pathlib.Path</code> 编写两个路径处理辅助函数。",
      specs: [
        "定义 <code>make_output_path(input_path, suffix_tag, new_ext)</code>，接收路径字符串（如 <code>\"data/run1.csv\"</code>）、标签（如 <code>\"clean\"</code>）和新扩展名（如 <code>\".txt\"</code>）。",
        "返回位于同一父目录下的 POSIX 路径字符串，文件名为 <code>&lt;stem&gt;_&lt;suffix_tag&gt;&lt;new_ext&gt;</code>（例如 <code>\"data/run1_clean.txt\"</code>；若无父目录则返回 <code>\"run1_clean.txt\"</code>）。",
        "定义 <code>read_or_default(filename, default=\"\")</code>：若磁盘上存在 <code>filename</code> 则返回其文本内容，否则返回 <code>default</code>。"
      ],
      hints: [
        "用 <code>p = Path(input_path)</code> 构造路径，再返回 <code>(p.parent / f\"{p.stem}_{suffix_tag}{new_ext}\").as_posix()</code>。",
        "在 <code>read_or_default</code> 中先检查 <code>if p.exists(): return p.read_text(encoding=\"utf-8\")</code>。"
      ],
      explain: [
        "顶层文件的 <code>Path.parent</code> 是 <code>.</code>，因此 <code>p.parent / name</code> 转为 POSIX 字符串后不会多出多余的前导斜杠。"
      ],
      testLabels: [
        "make_output_path 保留父目录并正确处理顶层文件",
        "read_or_default 读取已有文件并在缺失时返回默认值"
      ]
    },
    variant: {
      title: "统计文件扩展名",
      prompt: "编写 <code>extension_counts(paths)</code>，返回一个字典，将每个转为小写的文件扩展名（如 <code>\".py\"</code>，无扩展名则为 <code>\"\"</code>）映射到对应的文件数量。",
      specs: [
        "接收一个包含大小写混合路径字符串的列表。",
        "返回一个普通 <code>dict</code>，键为小写扩展名（包含前导点号；无扩展名时为 <code>\"\"</code>），值为出现次数。"
      ],
      hints: [
        "把 <code>Path(p).suffix.lower()</code> 与第 1 章的 <code>Counter</code> 结合使用，最后用 <code>dict(...)</code> 包装返回。"
      ],
      explain: [
        "<code>Path(p).suffix</code> 会自动处理目录前缀和无扩展名的文件名。"
      ],
      testLabels: [
        "忽略大小写统计扩展名（含无扩展名文件）",
        "空列表 -> {}"
      ]
    }
  },

  "s2-2.4": {
    title: "用 csv 模块读写 CSV 文件",
    pin: "<code>csv.DictReader(f)</code> · <code>csv.writer(f)</code> · <code>open(..., newline=\"\")</code>",
    body: {
      0: "用 <code>.split(\",\")</code> 切分行只对简单样例管用。真实的 CSV 表格里，单个文本单元格内部可能带有被引号包起来的逗号——例如 <code>\"Kepler-186, f\",1.17</code>，盲目按逗号切分会把这个单元格错误地劈成两列。",
      1: "Python 内置的 <code>csv</code> 模块会自动处理引号和转义字符。<code>csv.DictReader(f)</code> 会把第 1 行当作表头列名，并把之后的每一行数据产出为以列名为键的字典：",
      4: "写入 CSV 文件时，请向 <code>open()</code> 传入 <code>newline=\"\"</code>，让 <code>csv</code> 模块在不同操作系统上统一管理换行符。使用 <code>csv.writer(f)</code> 时，任何包含逗号的字段都会被自动加上引号：",
      7: "即便使用 <code>csv.DictReader</code>，CSV 文件本身依然不携带数据类型标签。看看读出来的每个字段是什么类型：",
      8: {
        question: "这段代码会打印什么？",
        options: ["str False", "int True", "str True", "报错"],
        explanation: "<code>csv.DictReader</code> 读出的每个单元格最初都是 <code>str</code>，所以在用 <code>int(...)</code> 转换之前，<code>\"12\" == 12</code> 的结果是 <code>False</code>。"
      }
    },
    task: {
      title: "筛选并导出在役任务 CSV",
      prompt: "读取 <code>missions.csv</code>，只保留在役（active）任务，并将其名称和发射年份导出到 <code>active.csv</code>。",
      specs: [
        "<code>missions.csv</code> 包含列 <code>name,agency,year,status</code>；机构名称字段中可能带有引号包裹的逗号。",
        "按原顺序保留 <code>status</code> 等于 <code>\"active\"</code> 的行。",
        "写出 <code>active.csv</code>，第 1 行为表头 <code>name,year</code>，后跟保留下来的数据行。",
        "打印 <code>Exported &lt;count&gt; missions</code>。"
      ],
      hints: [
        "用 <code>csv.DictReader(f)</code> 读取 <code>missions.csv</code>，当 <code>row[\"status\"] == \"active\"</code> 时收集 <code>[row[\"name\"], row[\"year\"]]</code>。",
        "用 <code>writer.writerow(...)</code> 先写出表头 <code>[\"name\", \"year\"]</code>，再依次写出每一条保留记录。"
      ],
      explain: [
        "<code>csv.DictReader</code> 会把像 <code>\"NASA, JPL\"</code> 这样带引号的字段正确解析为单个列值。"
      ],
      testLabels: [
        "正确处理机构列中的引号逗号并写出 active.csv",
        "没有在役任务时仅写出表头"
      ]
    },
    variant: {
      title: "按类别汇总金额列",
      prompt: "编写 <code>category_totals(filename)</code>，读取含 <code>category,amount</code> 两列的 CSV 文件，返回每个类别四舍五入后的总金额。",
      specs: [
        "对 <code>filename</code> 中每个不同的 <code>category</code> 累加数值型 <code>amount</code>。",
        "返回字典 <code>{category: total}</code>，每个总额保留 2 位小数。"
      ],
      hints: [
        "用 <code>defaultdict(float)</code>（或 <code>totals.get(cat, 0.0)</code>）累加金额，最后用字典推导式对每个总和四舍五入。"
      ],
      explain: [
        "<code>csv.DictReader</code> 搭配 <code>defaultdict(float)</code> 可以干净地按任意类别汇总数值。"
      ],
      testLabels: [
        "正确分组并汇总金额"
      ]
    }
  },

  "s2-2.5": {
    title: "用 JSON 处理嵌套数据",
    pin: "<code>json.load(f)</code> / <code>json.dump(obj, f, indent=2)</code> · <code>json.loads(s)</code> / <code>json.dumps(obj)</code>",
    body: {
      0: "CSV 适合扁平的行列二维表，但真实的配置项和数据常常会在字典里嵌套列表。运行中的 Python 对象只存在于 RAM 里，程序一退出就会消失。",
      1: "要把嵌套结构存到磁盘或传给其他软件，需要将其<strong>序列化（serialize）</strong>成标准文本格式，后续再<strong>反序列化（deserialize）</strong>回内存对象。<strong>JSON</strong>（JavaScript Object Notation，JavaScript 对象表示法）正是嵌套数据的通用文本格式，与 Python 类型几乎一一对应：",
      2: {
        headers: ["Python", "JSON", "关键细节"],
        rows: [
          ["dict", "{ \"key\": value }", "键必须是双引号包裹的字符串"],
          ["list / tuple", "[1, 2, 3]", "两者都会变成 JSON 数组（读回后都是 list）"],
          ["True / False / None", "true / false / null", "JSON 中全部使用小写字面量"],
          ["int / float / str", "42 / 3.14 / \"hi\"", "往返读写后类型完整保留（不同于 CSV）"]
        ]
      },
      4: "Python 的 <code>json</code> 模块提供两对函数。<code>json.dumps</code> 和 <code>json.loads</code>（其中的 <code>s</code> 代表 <em>string</em>，字符串）在内存中完成 Python 对象与 JSON 字符串的互转；传入 <code>indent=2</code> 可以按多行缩进排版，方便阅读：",
      7: "第二对函数 <code>json.dump</code> 和 <code>json.load</code>（不带 <code>s</code>）直接向已打开的文件句柄写入，或直接从文件句柄读取：",
      10: "把 JSON 读回后的类型与 CSV 字符串做个对比：",
      11: {
        question: "这段代码会打印什么？",
        options: ["int True None", "str True None", "int true null", "报错"],
        explanation: "JSON 会保留原始类型：<code>3</code> 解析为 Python 的 <code>int</code>，<code>true</code> 解析为 <code>True</code>，<code>null</code> 解析为 <code>None</code>。"
      }
    },
    task: {
      title: "从 CSV 生成 JSON 汇总报告",
      prompt: "读取 <code>missions.csv</code>，并在 <code>summary.json</code> 中生成结构化的在役任务 JSON 汇总。",
      specs: [
        "<code>missions.csv</code> 包含列 <code>name,agency,year,status</code>。",
        "向 <code>summary.json</code> 写入一个包含两个键的 JSON 对象：<code>\"active_count\"</code>（在役任务数量的整数）和 <code>\"missions\"</code>（按文件顺序排列的在役任务名称列表）。",
        "打印 <code>Active: &lt;active_count&gt;</code>。"
      ],
      hints: [
        "用 <code>csv.DictReader</code> 收集所有在役任务的名称。",
        "构造 <code>summary = {\"active_count\": len(active), \"missions\": active}</code>，再用 <code>json.dump(summary, out, indent=2)</code> 写入文件。"
      ],
      explain: [
        "读取表格形式的 CSV 并导出嵌套结构的 JSON 报告，是数据处理流水线中常见的标准步骤。"
      ],
      testLabels: [
        "写出准确的 summary.json",
        "没有在役任务"
      ]
    },
    variant: {
      title: "计算嵌套 JSON 团队平均分",
      prompt: "编写 <code>team_averages(json_text)</code>，解析包含多支队伍记录的 JSON 列表，返回每支队伍四舍五入后的平均分。",
      specs: [
        "<code>json_text</code> 表示一个 JSON 对象数组，每个对象包含字符串字段 <code>\"name\"</code> 和非空数值列表字段 <code>\"scores\"</code>。",
        "返回一个字典，将每支队伍名称映射到其平均分并保留 2 位小数（空数组返回 <code>{}</code>）。"
      ],
      hints: [
        "先调用 <code>teams = json.loads(json_text)</code>，再用字典推导式生成结果。"
      ],
      explain: [
        "<code>json.loads</code> 直接把 JSON 字符串还原为 Python 的列表、字典和数值。"
      ],
      testLabels: [
        "两支队伍",
        "空列表"
      ]
    }
  },

  "s2-2.6": {
    title: "正则表达式入门（re）",
    pin: "<code>re.findall(r\"\\d+\", text)</code> · <code>m = re.search(r\"...\", text)</code> · <code>m.group(1)</code>",
    body: {
      0: "仪器日志和网页抓取下来的文本很少是规整的 CSV 或 JSON——你经常会遇到像 <code>\"[12:04] Sensor A7: temp=23.4C, status=OK\"</code> 这样的行。只要标点或空格稍有变化，靠空格和冒号硬切就会出错。",
      1: "Python 的 <code>re</code> 模块（<em>regular expressions</em> 的缩写，常简称 <em>regex</em>，即正则表达式）可以按文本模式检索字符串。给模式加上前缀 <code>r\"...\"</code>（<strong>raw string</strong>，原始字符串），能让 <code>\\d</code> 之类的反斜杠原封不动传给 <code>re</code>，而不被 Python 当作 <code>\\n</code> 那样的转义字符处理：",
      2: {
        headers: ["元字符", "匹配内容", "示例"],
        rows: [
          ["\\d  /  \\w  /  \\s", "数字 / 单词字符 / 空白字符", "r\"\\d+\" 匹配 42"],
          ["[A-Z]  /  [0-9]", "范围或集合中的任意单个字符", "r\"[A-Z]\\d+\" 匹配 A7"],
          ["+  /  *  /  ?", "1 次及以上 / 0 次及以上 / 可选（0 或 1 次）", "r\"-?\\d+\" 匹配 -7 或 7"],
          ["{n}  /  \\.  /  (...)", "精确重复 n 次 / 字面小数点 / 捕获分组", "r\"id=(\\d{4})\" 捕获 2028"]
        ]
      },
      4: "<code>re.findall(pattern, text)</code> 会扫描整个字符串，并以列表形式返回全部匹配结果：",
      7: "如果需要从首次匹配中提取结构化字段，可以调用 <code>re.search(pattern, text)</code>。它会返回一个匹配对象（若未匹配则返回 <code>None</code>，所以务必先判断 <code>if m:</code>）。把想提取的片段用圆括号 <code>(...)</code> 括起来，再用 <code>m.group(1)</code>、<code>m.group(2)</code> 读取：",
      10: "当传给 <code>re.findall</code> 的模式里包含一个捕获分组 <code>(...)</code> 时，观察它返回的是什么：",
      11: {
        question: "这段代码会打印什么？",
        explanation: "模式中包含单个捕获分组 <code>(\\d+)</code> 时，<code>re.findall</code> 只返回分组捕获到的子串——在显式转换之前，它们仍然是字符串。"
      }
    },
    task: {
      title: "从日志文本中提取温度",
      prompt: "编写 <code>extract_temps(log_text)</code>，从杂乱的日志文本中提取所有形如 <code>temp=&lt;number&gt;C</code> 的温度读数。",
      specs: [
        "能匹配整数、小数和负数读数，例如 <code>temp=24.5C</code>、<code>temp=-3C</code> 和 <code>temp=0.0C</code>。",
        "忽略无关的数值字段，如 <code>pressure=101kPa</code> 或 <code>voltage=3.3V</code>。",
        "按出现顺序返回 <code>float</code> 列表（无匹配时返回 <code>[]</code>）。"
      ],
      hints: [
        "用 <code>-?</code> 匹配可选负号，<code>\\d+</code> 匹配数字，<code>\\.?\\d*</code> 匹配可选的小数部分。",
        "模式 <code>r\"temp=(-?\\d+\\.?\\d*)C\"</code> 只捕获数字文本，再把每个匹配项用 <code>float(x)</code> 转换。"
      ],
      explain: [
        "捕获分组把 <code>temp=...C</code> 中间的带符号数值单独提取出来，再通过列表推导式逐个转为 <code>float</code>。"
      ],
      testLabels: [
        "混合正负整数与小数温度",
        "无匹配温度"
      ]
    },
    variant: {
      title: "解析 ISO 日期",
      prompt: "编写 <code>parse_date(text)</code>，提取 <code>text</code> 中首次出现的 <code>YYYY-MM-DD</code> 日期。",
      specs: [
        "查找第一个满足“4 位数字 + 连字符 + 2 位数字 + 连字符 + 2 位数字”格式的子串。",
        "以整数元组形式返回 <code>(year, month, day)</code>；若未找到日期则返回 <code>None</code>。"
      ],
      hints: [
        "用三个指定位数的捕获分组：<code>r\"(\\d{4})-(\\d{2})-(\\d{2})\"</code>。",
        "先检查 <code>if not m: return None</code>，再把 <code>m.group(1)</code>、<code>m.group(2)</code>、<code>m.group(3)</code> 转为 <code>int</code>。"
      ],
      explain: [
        "<code>\\d{4}</code> 与 <code>\\d{2}</code> 严格约束了 <code>YYYY-MM-DD</code> 各段的位数。"
      ],
      testLabels: [
        "提取日期元组",
        "无日期时返回 None"
      ]
    }
  },

  "s2-2.7": {
    title: "星表分析器",
    pin: "<code>import math, csv</code> · <code>M = m - 5 * math.log10(d / 10)</code> · <code>sorted(..., key=...)</code>",
    body: {
      0: "天文学家用<strong>星等（magnitude）</strong>表示恒星的亮度，数值越小表示恒星越亮。<strong>视星等（apparent magnitude）</strong> <code>m</code> 描述恒星从地球看上去有多亮，它同时受到恒星本身发光功率与距离的影响。",
      1: "为了在统一基准下比较恒星本身的光度，<strong>绝对星等（absolute magnitude）</strong> <code>M</code> 定义为把恒星放到 10 <strong>秒差距（parsec）</strong>（1 parsec ≈ 3.26 光年）处时的视星等：<code>M = m - 5 * math.log10(d / 10)</code>。太阳的绝对星等是 4.83："
    },
    task: {
      title: "星表分析器",
      prompt: "读取 <code>catalog.csv</code>，计算每颗恒星的绝对星等，并将星表按真实光度从高到低排序。",
      specs: [
        "定义 <code>absolute_magnitude(m, d)</code>，返回 <code>m - 5 * math.log10(d / 10)</code>。",
        "读取 <code>catalog.csv</code>（列为 <code>name,apparent_mag,distance_pc</code>），按绝对星等 <code>M</code> 从小到大（即光度从高到低）对所有恒星排序。",
        "从 1 开始按 <code>&lt;rank&gt;. &lt;name&gt;: &lt;M&gt;</code> 打印每颗恒星，<code>M</code> 保留 2 位小数。",
        "最后一行打印 <code>Brighter than the Sun: &lt;count&gt;</code>，统计满足 <code>M &lt; 4.83</code> 的恒星数量。"
      ],
      hints: [
        "用 <code>csv.DictReader</code> 解析 <code>catalog.csv</code>，收集 <code>(name, absolute_magnitude(m, d))</code> 二元组。",
        "用 <code>key=lambda star: star[1]</code> 排序，再用 <code>enumerate(..., start=1)</code> 打印排名。",
        "用 <code>sum(1 for _, M in stars if M &lt; 4.83)</code> 统计比太阳更亮的恒星数。"
      ],
      explain: [
        "参宿七（Rigel）从地球看上去比天狼星（Sirius）暗，但它远在大约 100 倍的距离之外，算出的绝对星等立刻显露出它远超天狼星的真实光度。"
      ],
      testLabels: [
        "计算 absolute_magnitude(-1.46, 2.64)",
        "五颗恒星的星表",
        "另一份星表"
      ]
    }
  },

  "s2-2.8": {
    title: "第 2 章复习",
    body: {},
    task: {
      title: "天文台日志转 JSON 报告",
      prompt: "解析原始天文台文本日志，导出按观测目标汇总的曝光时间 JSON 报告。",
      specs: [
        "定义 <code>summarize_log(log_path, out_path)</code>。",
        "读取 <code>log_path</code>（其中混杂各类日志行）；有效观测行同时包含 <code>target=&lt;word&gt;</code> 和 <code>exp=&lt;integer&gt;s</code>（缺少任一字段的行直接忽略）。",
        "累加每个目标的总曝光秒数，并把目标名到整数总曝光秒数的映射作为 JSON 对象写入 <code>out_path</code>。",
        "返回该结果字典。"
      ],
      hints: [
        "逐行读取 <code>log_path</code>，用 <code>re.search(r\"target=(\\w+).*?exp=(\\d+)s\", line)</code>（或分别做两次正则搜索）提取字段。",
        "用 <code>defaultdict(int)</code> 累加曝光秒数，转成 <code>dict(...)</code> 后用 <code>json.dump</code> 写入 <code>out_path</code>。"
      ],
      explain: [
        "分别独立搜索 <code>target=</code> 和 <code>exp=</code>，即便这两个字段在行内先后顺序对调也能正确解析。"
      ],
      testLabels: [
        "提取有效观测、忽略干扰行并写出 JSON",
        "无匹配行时写出空 JSON 对象"
      ]
    },
    variant: {
      title: "合并并去重 CSV 星表",
      prompt: "把两份 CSV 星表合并成一份按编号升序排列且不含重复 ID 的 CSV 文件。",
      specs: [
        "定义 <code>merge_catalogs(file_a, file_b, out_file)</code>。",
        "两份输入 CSV 都以 <code>id,name</code> 为表头。若同一个 <code>id</code> 同时出现在两份文件中，保留 <code>file_a</code> 中的记录。",
        "写出 <code>out_file</code>，包含表头 <code>id,name</code> 及按 <code>id</code> 升序排列的全部去重记录。",
        "返回写入的唯一记录总数。"
      ],
      hints: [
        "先把 <code>file_a</code> 读入字典 <code>{id: name}</code>，再遍历 <code>file_b</code>，仅当 <code>row[\"id\"] not in entries</code> 时写入。",
        "使用 <code>csv.writer</code> 按 <code>sorted(entries)</code> 的顺序写出所有行。"
      ],
      explain: [
        "先读 <code>file_a</code> 再跳过已在 <code>entries</code> 中的键，就能在编号冲突时保留 <code>file_a</code> 的条目。"
      ],
      testLabels: [
        "合并、冲突时优先保留 file_a 并按 id 排序"
      ]
    }
  }
};
