/* Stage 3 · Track 2: 数据分析与可视化（简体中文翻译覆盖层） */

export const ZH_S3_DATA = {
  /* ------------------------------------------------------------------ 2.1 */
  "s3-2.1": {
    title: "Series、DataFrame 与加载 CSV",
    pin: "<code>import pandas as pd</code> · <code>pd.read_csv()</code> · <code>df.shape</code> · <code>df['col']</code>",
    body: {
      0: "在 Stage 2 中，你曾用 <code>csv.DictReader</code> 逐行读取 CSV 文件，并手动把每个文本单元格转换成 <code>float</code>。一旦数据集扩展到成千上万行且各列数据类型不一，手动维护多条平行列表很快就会变得繁琐且容易出错。",
      1: "<strong>pandas</strong>（名称源自 <em>panel data</em>，面板数据，通常以 <code>pd</code> 导入）用两种核心结构存储表格。<strong><code>Series</code></strong> 是一维带标签的单列数据，所有元素共享同一种 <code>dtype</code>；<strong><code>DataFrame</code></strong>（常简称为 <code>df</code>）是由多列对齐组成的二维表格，共享同一个行<strong>索引（index）</strong>。",
      4: "留意 <code>pd.read_csv()</code> 自动把文本解析成了字符串、把数字解析成了 <code>float64</code>。使用方括号索引列时，传入单个列名还是列名列表，返回的类型不同：",
      5: {
        headers: ["表达式", "结果类型", "返回内容"],
        rows: [
          ["df[\"temp_c\"]", "Series", "单列数据（支持 .mean()、.max()、.unique() 等方法）"],
          ["df[[\"city\", \"temp_c\"]]", "DataFrame", "仅包含所选列的二维子表"],
          ["df.shape", "tuple (rows, cols)", "行数与列数"],
          ["df.columns.tolist()", "list[str]", "普通 Python 列表形式的全部列名"]
        ]
      },
      6: {
        question: "对于一个包含 1 行表头、4 行数据、3 列的 CSV 文件，`df.shape` 会打印什么？",
        options: ["(4, 3)", "(5, 3)", "(3, 4)", "4"],
        explanation: "表头行会被解析为列名，不计入数据行，因此表格剩下 4 行和 3 列。"
      }
    },
    task: {
      title: "检查气象站 CSV 数据",
      prompt: "使用 <code>pandas</code> 加载一份气象观测 CSV 文件，并返回结构化的汇总字典。",
      specs: [
        "定义 <code>inspect_station_csv(filename)</code>，接收包含列 <code>city,temp_c,rain_mm</code> 的 CSV 文件路径。",
        "返回包含四个键的字典：<code>\"rows\"</code>（int）、<code>\"cols\"</code>（int）、<code>\"cities\"</code>（按字母排序的去重城市名列表）和 <code>\"max_temp\"</code>（Python <code>float</code>）。",
        "正确处理包含重复城市名以及零下温度的 CSV 文件。"
      ],
      hints: [
        "用 <code>df = pd.read_csv(filename)</code> 加载表格，再用 <code>rows, cols = df.shape</code> 解包行列数。",
        "使用 <code>sorted(df[\"city\"].unique().tolist())</code> 和 <code>float(df[\"temp_c\"].max())</code>，确保返回值都是标准 Python 类型。"
      ],
      explain: [
        "用 <code>int()</code> 和 <code>float()</code> 把 NumPy/pandas 标量转成标准 Python 类型，可以避免后续 JSON 序列化或字典比对时出现类型差异。"
      ],
      testLabels: [
        "汇总多城市气象数据表",
        "正确处理零下温度与单一城市"
      ]
    }
  },

  /* ------------------------------------------------------------------ 2.2 */
  "s3-2.2": {
    title: "条件过滤、.loc / .iloc 与缺失值处理",
    pin: "<code>df.loc[mask, cols]</code> · <code>df.iloc[0]</code> · <code>.notna()</code> · <code>.dropna()</code> · <code>.fillna()</code>",
    body: {
      0: "真实数据集几乎总夹杂着无关记录和空白单元格。当 <code>pd.read_csv()</code> 遇到空的数值单元格时，会自动填入 <strong><code>NaN</code></strong>（Not a Number，非数字），这是一个表示“缺失值”的浮点标记。",
      1: "过滤行的方法和 NumPy 一样，先构造布尔掩码。组合多个条件时使用逐元素运算符 <code>&amp;</code>（与）、<code>|</code>（或）和 <code>~</code>（非），并把每个比较用括号括起来，因为按位运算符的优先级高于比较运算符：",
      4: "过滤之后，保留下来的行索引标签往往不再连续（例如只剩下 <code>0, 3</code>）。为此，<code>pandas</code> 专门提供了两种显式索引器，避免“按标签查找”与“按整数位置查找”发生冲突：",
      5: {
        headers: ["方法", "选取方式", "示例"],
        rows: [
          [".loc[rows, cols]", "label-location（按标签定位）：按行/列名或布尔掩码选取", "df.loc[df[\"pm25\"] > 15, [\"station\", \"pm25\"]]"],
          [".iloc[rows, cols]", "integer-location（按整数位置定位）：按从 0 开始的位置下标选取", "df.iloc[0]  （无论索引标签是什么，都取第一行）"],
          [".dropna(subset=[...])", "丢弃关键列存在缺失值的行", "df.dropna(subset=[\"pm25\"])"],
          [".fillna(value)", "用备用值填补 NaN", "df[\"humidity\"].fillna(avg_hum)"]
        ]
      },
      6: "过滤后紧接着调用 <code>.copy()</code> 会生成一张独立的新表，后续修改其中的列时不会触发链式赋值警告。",
      8: {
        question: "对 `s` 调用 `.fillna()` 之后，这段代码打印的均值与缺失数是多少？",
        options: ["15.0 0", "7.5 0", "15.0 2", "报错（Error）"],
        explanation: "<code>s.mean()</code> 会跳过 <code>NaN</code> 算出 15.0；用 15.0 填补缺失项后，均值仍保持 15.0，且剩余缺失项变为 0 个。"
      }
    },
    task: {
      title: "清洗空气质量传感器日志",
      prompt: "过滤掉故障传感器的读数，剔除缺失 PM2.5 的记录，并用有效记录的均值填补缺失的湿度值。",
      specs: [
        "定义 <code>clean_air_quality(filename)</code>，读取包含列 <code>station,pm25,humidity,status</code> 的 CSV 文件。",
        "只保留 <code>status == \"ok\"</code> 且 <code>pm25</code> 不缺失的行。",
        "在保留下来的行中，用这些行里非缺失 <code>humidity</code> 的平均值填补所有缺失的 <code>humidity</code> 值。",
        "返回三元组 <code>(kept_count, mean_pm25, mean_humidity)</code>，类型为 <code>(int, float, float)</code>，两个浮点数均四舍五入保留 2 位小数。"
      ],
      hints: [
        "构造布尔掩码 <code>(df[\"status\"] == \"ok\") &amp; df[\"pm25\"].notna()</code>，并对过滤后的表调用 <code>.copy()</code>。",
        "用 <code>clean[\"humidity\"] = clean[\"humidity\"].fillna(clean[\"humidity\"].mean())</code> 填补缺失湿度。"
      ],
      explain: [
        "先过滤故障行再计算 <code>avg_hum</code>，可以确保异常传感器的读数不会污染用来填补缺口的湿度均值。"
      ],
      testLabels: [
        "过滤故障行、丢弃缺失 pm25 并填补湿度",
        "当湿度无缺失值时同样正常工作"
      ]
    }
  },

  /* ------------------------------------------------------------------ 2.3 */
  "s3-2.3": {
    title: "派生列、排序与汇总统计",
    pin: "<code>df['new'] = df['a'] / df['b']</code> · <code>.sort_values()</code> · <code>.value_counts()</code>",
    body: {
      0: "原始表格很少直接给出你关心的全部指标。不必逐行循环，你可以像操作 NumPy 数组一样，用一条向量化表达式为整张表算出新的一列。",
      1: "有了新指标之后，用 <code>.sort_values(by=[...], ascending=[...])</code> 按多级规则给行排名并明确平局决胜方式，用 <code>.value_counts()</code> 统计每个类别出现的次数：",
      4: "想要快速浏览数值列的整体分布，调用 <code>df.describe()</code> 一次就能输出计数、均值、标准差（相对均值的典型离散程度）、最小值、四分位数（25%、50% 中位数、75% 分位点）和最大值。传入 <code>ascending=[False, True]</code> 表示第一排序键降序、遇到平局时按第二排序键升序排列。",
      5: {
        question: "按 `['eff', 'model']` 且 `ascending=[False, True]` 排序后，排在第一行的是哪款车型？",
        options: ["Alpha", "Zeta", "Beta", "报错（Error）"],
        explanation: "<code>Alpha</code> 与 <code>Zeta</code> 在 <code>eff = 5.0</code> 处构成平局，随后第二排序键 <code>model</code> 按字母升序排列，因此 <code>Alpha</code> 排在前面。"
      }
    },
    task: {
      title: "电动车队能效排名",
      prompt: "计算电动车队每款车的能效（km/kWh），排名前若干车型，并统计各类别的车辆数量。",
      specs: [
        "定义 <code>top_efficiency_vehicles(filename, k)</code>，读取包含列 <code>model,category,distance_km,energy_kwh</code> 的 CSV 文件。",
        "按 <code>distance_km / energy_kwh</code> 计算能效。",
        "返回二元组 <code>(top_models, category_counts)</code>。",
        "<code>top_models</code> 是能效最高的前 <code>k</code> 个车型名称列表（能效相同时按 <code>model</code> 字母升序打破平局）；<code>category_counts</code> 是普通 Python 字典 <code>dict[str, int]</code>，记录每个类别的行数。"
      ],
      hints: [
        "添加派生列 <code>df[\"eff\"] = df[\"distance_km\"] / df[\"energy_kwh\"]</code>，再以 <code>by=[\"eff\", \"model\"], ascending=[False, True]</code> 排序。",
        "通过 <code>{k: int(v) for k, v in df[\"category\"].value_counts().items()}</code> 把计数转为普通 Python 整数。"
      ],
      explain: [
        "向量化除法配合多键排序，只需三行代码就能替代手写循环与自定义排序元组。"
      ],
      testLabels: [
        "排名前 k 车型（平局按字母序）并统计各类别数量",
        "跨类别平局时同样按字母序排列"
      ]
    }
  },

  /* ------------------------------------------------------------------ 2.4 */
  "s3-2.4": {
    title: "分组与聚合（groupby）",
    pin: "<code>df.groupby('key').agg(out=('col', 'sum'))</code> · <code>.reset_index()</code>",
    body: {
      0: "对整张表只求一个总均值，常常会掩盖不同子群体之间的差异。例如，全店总营收看不出究竟是某个大区拉动了大部分销量，还是另一个大区明显落后。",
      1: "<strong><code>groupby</code></strong> 搭配 <code>.agg()</code>（<em>aggregate</em> 的缩写，聚合）用<strong>拆分–应用–合并（split-apply-combine）</strong>的流程解决这一问题：按键把行拆成若干组，对每组应用汇总函数（<code>sum</code>、<code>mean</code>、<code>count</code>、<code>min</code>、<code>max</code>），再把结果合并成一张新表：",
      4: "观察这段输出中的两个细节。传入 <code>orders=(\"units\", \"count\")</code> 这样的命名元组，可以在一次分组遍历里算出多项不同指标并直接指定整洁的输出列名。此外，分组键（<code>region</code>）会变成新表的行索引；如果需要把它变回普通数据列，调用 <code>.reset_index()</code> 即可。",
      5: {
        question: "这段分组查询代码会打印什么？",
        options: ["85.0", "90.0", "88.33", "KeyError"],
        explanation: "两行 Math 成绩（80 和 90）的平均分是 85.0，且 <code>\"Math\"</code> 正是分组后 Series 索引中的一个标签。"
      }
    },
    task: {
      title: "按大区聚合订单数据",
      prompt: "先计算每笔订单的营收，再按大区聚合订单数、总件数与总营收。",
      specs: [
        "定义 <code>summarize_orders(filename)</code>，读取包含列 <code>region,channel,units,unit_price</code> 的 CSV 文件。",
        "每行的营收等于 <code>units * unit_price</code>。",
        "返回一个字典，将每个 <code>region</code> 字符串映射到 <code>{\"orders\": int, \"total_units\": int, \"total_revenue\": float}</code>，其中 <code>total_revenue</code> 四舍五入保留 2 位小数。"
      ],
      hints: [
        "分组前先生成营收列：<code>df[\"revenue\"] = df[\"units\"] * df[\"unit_price\"]</code>。",
        "使用 <code>grouped = df.groupby(\"region\").agg(orders=(\"units\", \"count\"), total_units=(\"units\", \"sum\"), total_revenue=(\"revenue\", \"sum\"))</code>，再遍历 <code>grouped.iterrows()</code> 组装字典。"
      ],
      explain: [
        "命名聚合可以在一次分组扫描中把每个大区的三项指标全部算齐。"
      ],
      testLabels: [
        "按大区聚合订单数、总件数与总营收",
        "正确处理三个大区与小数单价"
      ]
    }
  },

  /* ------------------------------------------------------------------ 2.5 */
  "s3-2.5": {
    title: "表连接与重塑（merge 与 pivot_table）",
    pin: "<code>pd.merge(left, right, on='id', how='left')</code> · <code>df.pivot_table(...)</code>",
    body: {
      0: "真实业务数据很少全部塞在一张巨大的 CSV 表里。为了不在每一行重复抄写相同的元信息，数据库会把数据拆成多张表——例如一张客流流水表只存 <code>station_id</code>，另一张站点字典表负责把 <code>station_id</code> 映射到 <code>district</code>。",
      1: "<strong><code>pd.merge(left, right, on=\"key\", how=...)</code></strong> 按共享列把两张表连接起来。当 <code>how=\"inner\"</code>（默认值，内连接）时，只有两张表同时存在的键才会保留；当 <code>how=\"left\"</code>（左连接）时，<code>left</code> 表的每一行都会保留，右侧匹配不到的键对应的列会填入 <code>NaN</code>：",
      4: "表连接之后，你常常需要一张二维交叉统计表——一个类别放在行方向，另一个类别放在列方向。<strong><code>pivot_table()</code></strong>（透视表）可以把长表重塑成这样的二维网格，并自动对重复组合做聚合：",
      7: {
        question: "这里的 `inner` 连接和 `left` 连接分别返回多少行？",
        options: ["2 3", "3 3", "2 4", "4 3"],
        explanation: "<code>inner</code> 只保留两边共有的 id（2 和 3），共 2 行；<code>left</code> 保留 <code>left</code> 表的全部 3 行（id 为 1 的右侧列填 <code>NaN</code>）。"
      }
    },
    task: {
      title: "站点片区客流交叉统计",
      prompt: "将公交出行记录与站点目录表做左连接，把未匹配到的站点标记为 <code>\"Unknown\"</code>，再按片区与日期类型透视汇总总客流量。",
      specs: [
        "定义 <code>merge_and_pivot(trips_file, stations_file)</code>。",
        "<code>trips_file</code> 包含列 <code>trip_id,station_id,day_type,riders</code>；<code>stations_file</code> 包含列 <code>station_id,district</code>。",
        "按 <code>station_id</code> 做左连接，并将缺失的 <code>district</code> 填补为 <code>\"Unknown\"</code>。",
        "对每组 <code>(district, day_type)</code> 对 <code>riders</code> 求和（缺失组合填 <code>0</code>），返回嵌套 Python 字典 <code>{district: {day_type: int}}</code>。"
      ],
      hints: [
        "先用 <code>merged = pd.merge(trips, stations, on=\"station_id\", how=\"left\")</code> 连接，再执行 <code>merged[\"district\"] = merged[\"district\"].fillna(\"Unknown\")</code>。",
        "构造 <code>piv = merged.pivot_table(index=\"district\", columns=\"day_type\", values=\"riders\", aggfunc=\"sum\", fill_value=0)</code>，随后逐行转为 <code>{col: int(row[col]) for col in piv.columns}</code>。"
      ],
      explain: [
        "使用左连接可以保住尚未录入站点目录表的新开站点的客流数据，不至于在连接时被静默丢弃。"
      ],
      testLabels: [
        "左连接、填补 Unknown，并透视求和（缺失组合补 0）",
        "全部站点都能匹配时同样正确处理"
      ]
    }
  },

  /* ------------------------------------------------------------------ 2.6 */
  "s3-2.6": {
    title: "综合项目：城市公交客流与天气分析",
    pin: "清洗 → <code>pd.merge</code> → <code>groupby</code> → <code>plt.subplots(1, 2)</code> 双面板图",
    body: {
      0: "真实的数据分析会把清洗、连接、分组与可视化串联进同一份可复现脚本。在这个压轴项目中，你将分析一份合成的城市公交网络数据，探究降雨天气是否会明显拉低客流量。",
      1: "沙箱中预置了两份 CSV 文件：<code>transit_daily.csv</code> 记录各线路的每日客流量（其中混有几条缺失或负值的损坏记录），<code>weather_daily.csv</code> 记录每日气温与降雨量（毫米）：",
      2: {
        headers: ["阶段", "操作", "为什么重要"],
        rows: [
          ["1. 清洗", "丢弃 riders 缺失或为负值的行", "防止传感器异常记录拉低整体均值"],
          ["2. 连接", "按 date 将公交表与天气表做内连接", "为每条公交记录补全当天的降雨量与气温"],
          ["3. 分组", "对比雨天（>= 5 mm）与非雨天均值，并按线路汇总总量", "量化天气对客流的影响，并找出最繁忙的线路"],
          ["4. 绘图", "绘制左右并排的 2 面板 Matplotlib 柱状图", "让两组对比结论一目了然"]
        ]
      },
      4: "使用 <code>fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(9, 3.8))</code>，Matplotlib 会在同一张图里左右并排创建两个独立的坐标轴。分别调用 <code>ax1.bar(...)</code> 和 <code>ax2.bar(...)</code>，就能在一张图里清晰展示两个视角："
    },
    task: {
      title: "搭建公交与天气数据分析流水线",
      prompt: "清洗 <code>transit_daily.csv</code>，与 <code>weather_daily.csv</code> 连接，汇总天气和线路指标，并绘制左右两面板对比柱状图。",
      specs: [
        "定义 <code>analyze_transit(transit_file=\"transit_daily.csv\", weather_file=\"weather_daily.csv\")</code>。",
        "丢弃 <code>transit_file</code> 中 <code>riders</code> 缺失或严格小于零（<code>riders &lt; 0</code>）的行。",
        "按 <code>date</code> 将清洗后的公交表与 <code>weather_file</code> 做内连接，并把满足 <code>rain_mm &gt;= 5.0</code> 的日期归类为雨天。",
        "返回包含以下键的字典：<code>\"clean_rows\"</code>（int）、<code>\"rainy_mean_riders\"</code>（float，保留 1 位小数）、<code>\"dry_mean_riders\"</code>（float，保留 1 位小数）以及 <code>\"top_line\"</code>（str，总客流量最高的线路名）。",
        "在脚本顶层调用 <code>analyze_transit()</code>，并绘制一张 <code>1</code> 行 <code>2</code> 列的 Matplotlib 双面板柱状图（带坐标轴标签）：左面板展示非雨天与雨天的日均客流，右面板展示各线路总客流。"
      ],
      hints: [
        "用 <code>transit = transit[transit[\"riders\"].notna() &amp; (transit[\"riders\"] &gt;= 0)].copy()</code> 完成过滤。",
        "按 <code>\"date\"</code> 合并后，添加 <code>df[\"is_rainy\"] = df[\"rain_mm\"] &gt;= 5.0</code>，并用 <code>df.groupby(\"line\")[\"riders\"].sum().idxmax()</code> 找出 <code>top_line</code>。",
        "在脚本顶层创建 <code>fig, (ax1, ax2) = plt.subplots(1, 2)</code>，分别用 <code>ax1.bar(...)</code> 和 <code>ax2.bar(...)</code> 画出带标签的柱状图。"
      ],
      explain: [
        "将 <code>load_and_merge</code> 从 <code>analyze_transit</code> 中拆出，能让汇总指标计算与绘图代码复用完全一致的清洗结果。"
      ],
      testLabels: [
        "完成清洗、合并、汇总，并绘制双面板 Matplotlib 柱状图"
      ],
      openExploration: {
        title: "自由探索 — 没有唯一标准答案",
        intro: "核心测试全部通过后，自由扩展脚本，向这份合并后的数据提出更深入的问题：",
        prompts: [
          "用 <code>pivot_table</code> 按 <code>day_type</code>（<code>weekday</code> 与 <code>weekend</code>）拆分雨天与非雨天对比。周末出行更具弹性，下雨造成的客流降幅在周末是不是更大？",
          "做一次阈值敏感度检验：把雨天判定标准从 <code>5.0 mm</code> 改成 <code>2.0 mm</code> 或 <code>10.0 mm</code>，看看平均客流差值会移动多少。",
          "再加第三块面板，以 <code>temp_c</code> 为横轴、<code>riders</code> 为纵轴按 <code>line</code> 着色绘制散点图，并用 <code>df['temp_c'].corr(df['riders'])</code> 计算两者的相关系数。"
        ]
      }
    }
  }
};
