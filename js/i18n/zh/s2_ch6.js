/* Stage 2 · 第 6 章：Stage 2 综合实战（s2-6.1 至 s2-6.5） */

export const ZH_S2_CH6 = {
  /* ------------------------------------------------------------------ 6.1 */
  "s2-6.1": {
    title: "嵌套配置差异对比",
    body: {},
    task: {
      title: "比较任意深度嵌套的字典",
      prompt: "编写 <code>changed_keys(old_cfg, new_cfg)</code>，比较两个任意深度嵌套的配置字典，返回所有值发生变化的点分隔路径（按字母排序）。",
      specs: [
        "<code>old_cfg</code> 和 <code>new_cfg</code> 是字典，其中的值可以是普通值（数字、字符串、布尔值、<code>None</code>），也可以是继续嵌套的字典。",
        "报告所有被新增、删除或值发生变化的叶子路径（例如 <code>\"plot.dpi\"</code> 或 <code>\"ui.theme\"</code>）。",
        "如果在同一个键下，一边是字典而另一边是非字典，则直接报告该键的路径本身。",
        "返回一个排序后的去重路径字符串列表（两个字典完全相同时返回 <code>[]</code>）。"
      ],
      hints: [
        "写一个带 <code>prefix</code> 前缀字符串的递归辅助函数：只有当某个键同时存在于两边、且两边对应的值都是字典时，才继续递归。",
        "对于只在单边出现的键，或值不相等的非字典项，输出 <code>f\"{prefix}.{k}\"</code>（顶层直接输出 <code>k</code>）。"
      ],
      explain: [
        "递归能够自然地处理任意嵌套深度的配置树。"
      ],
      testLabels: [
        "找出嵌套修改、新增与删除的键",
        "正确处理字典与非字典类型变化及相等字典"
      ]
    }
  },

  /* ------------------------------------------------------------------ 6.2 */
  "s2-6.2": {
    title: "日志异常检测器",
    body: {},
    task: {
      title: "从原始日志中排序故障传感器",
      prompt: "读取原始文本日志文件，按报错次数对出现故障的传感器排序。",
      specs: [
        "定义 <code>top_error_sensors(log_path, limit=3)</code>。",
        "<code>log_path</code> 中每条错误日志都包含 <code>ERROR</code> 以及形如 <code>sensor=&lt;id&gt;</code>（字母、数字或下划线）的传感器标签。忽略非错误行（例如 <code>INFO</code> 或 <code>WARN</code>）。",
        "返回最多 <code>limit</code> 个 <code>(sensor_id, count)</code> 二元组：按报错次数从高到低排序，次数相同时按 <code>sensor_id</code> 字母升序打破平局。"
      ],
      hints: [
        "筛选包含 <code>ERROR</code> 的行，并用 <code>re.search(r\"sensor=(\\w+)\", line)</code> 提取传感器 ID。",
        "用 <code>Counter</code> 计数，再以 <code>key=lambda item: (-item[1], item[0])</code> 对 <code>counts.items()</code> 排序并切片 <code>[:limit]</code>。"
      ],
      explain: [
        "将 <code>re.search</code>、<code>Counter</code> 和多键排序组合起来，可以稳定地清洗带噪声的日志并保证并列排序结果确定。"
      ],
      testLabels: [
        "筛选 ERROR 行、计数并按字母序打破平局",
        "无错误日志时返回空列表"
      ]
    }
  },

  /* ------------------------------------------------------------------ 6.3 */
  "s2-6.3": {
    title: "时间序列窗口聚合器",
    body: {},
    task: {
      title: "查询并计算有序遥测样本的均值",
      prompt: "构建一个带校验的 <code>Sample</code> 存储结构，支持高效的时间窗口统计查询。",
      specs: [
        "定义 <code>@dataclass class Sample</code>，包含字段 <code>t: float</code> 和 <code>val: float</code>。",
        "定义 <code>class Series</code>，其 <code>append(sample)</code> 方法在 <code>sample.t</code> 严格小于上一条样本时间戳时抛出 <code>ValueError</code>。",
        "<code>window_mean(t_lo, t_hi)</code> 在 <code>t_lo &gt; t_hi</code> 时抛出 <code>ValueError</code>，并使用二分查找定位满足 <code>t_lo &lt;= s.t &lt;= t_hi</code> 的所有样本。",
        "返回窗口内样本值的平均数（四舍五入保留 2 位小数）；若窗口内没有样本则返回 <code>None</code>。"
      ],
      hints: [
        "用两个平行列表 <code>self._times</code> 和 <code>self._vals</code> 分别保存时间戳与数值；在 <code>append(sample)</code> 中检查 <code>if self._times and sample.t &lt; self._times[-1]: raise ValueError(...)</code>。",
        "在 <code>window_mean(t_lo, t_hi)</code> 中先校验 <code>t_lo &lt;= t_hi</code>，再切片 <code>chunk = self._vals[bisect.bisect_left(self._times, t_lo):bisect.bisect_right(self._times, t_hi)]</code>。",
        "如果 <code>chunk</code> 为空则返回 <code>None</code>，否则返回 <code>round(sum(chunk) / len(chunk), 2)</code>。"
      ],
      explain: [
        "平行存放时间戳和数值两个数组，就可以借助 <code>bisect</code> 实现 O(log n) 的时间窗口查询。"
      ],
      testLabels: [
        "准确计算窗口均值并处理空窗口",
        "拒绝倒退的时间戳与上下界颠倒的窗口"
      ]
    }
  },

  /* ------------------------------------------------------------------ 6.4 */
  "s2-6.4": {
    title: "CSV 到 JSON 成绩单流水线",
    body: {},
    task: {
      title: "清洗 CSV 成绩并导出嵌套 JSON",
      prompt: "读取一份格式杂乱的学生测验成绩 CSV 文件，跳过异常行，并输出结构化的 JSON 汇总文件。",
      specs: [
        "定义 <code>build_gradebook(csv_path, json_path)</code>。",
        "<code>csv_path</code> 的表头为 <code>student,score</code>；学生姓名可能带多余空格或含引号包裹的逗号（例如 <code>\"Doe, Ada\"</code>）。",
        "跳过姓名为空、成绩非数字，或成绩不在 <code>0 &lt;= score &lt;= 100</code> 范围内的行。",
        "向 <code>json_path</code> 写入一个 JSON 对象，将每个清理后的学生姓名映射到 <code>{\"count\": n, \"average\": round(avg, 2)}</code>（按学生姓名字母顺序排序）。",
        "返回写入的字典。"
      ],
      hints: [
        "用 <code>csv.DictReader</code> 打开 <code>csv_path</code>（这样像 <code>\"Doe, Ada\"</code> 这类带引号的逗号才能被正确解析），去除姓名首尾空白，并在 <code>try / except ValueError</code> 中转换分数。",
        "用 <code>defaultdict(list)</code> 按学生收集有效成绩（<code>0 &lt;= score &lt;= 100</code>），再遍历 <code>sorted(grouped.items())</code> 构造 <code>report</code>。",
        "用 <code>json.dump(report, out, indent=2)</code> 将 <code>report</code> 写入 <code>json_path</code> 并返回 <code>report</code>。"
      ],
      explain: [
        "把 <code>csv.DictReader</code>、异常防护、<code>defaultdict</code> 和 <code>json.dump</code> 串联起来，可以稳妥地处理真实世界里的脏表格数据。"
      ],
      testLabels: [
        "处理带引号的姓名、跳过坏行并写出 JSON"
      ]
    }
  },

  /* ------------------------------------------------------------------ 6.5 */
  "s2-6.5": {
    title: "依赖顺序解析器",
    body: {},
    task: {
      title: "解析构建依赖并检测循环依赖",
      prompt: "给定每个模块到其依赖模块列表的映射，计算一个合法的加载顺序，使每个依赖都在需要它的模块之前加载。",
      specs: [
        "定义 <code>load_order(deps, target)</code>，其中 <code>deps</code> 形如 <code>{name: [dep1, dep2, ...]}</code>，<code>target</code> 是目标入口模块名。",
        "返回一个无重复模块名且以 <code>target</code> 结尾的列表，保证每个模块的所有依赖都排在它前面（按列表中列出的顺序访问依赖）。",
        "如果从 <code>target</code> 出发能到达循环依赖（例如 A 依赖 B 且 B 依赖 A），则抛出 <code>ValueError</code>。"
      ],
      hints: [
        "在递归深度优先遍历时维护两个集合：<code>visiting</code>（当前正处于调用栈中的节点）和 <code>done</code>（已经加入输出结果的节点）。",
        "如果遇到已经在 <code>visiting</code> 中的节点，说明发现了环——立刻抛出 <code>ValueError</code>。访问完某个节点的全部依赖后，把它从 <code>visiting</code> 移入 <code>done</code> 并追加到结果列表。"
      ],
      explain: [
        "用 <code>visiting</code> 追踪当前调用栈上的活跃节点能在 O(1) 内检出环路，而在递归回溯时追加节点能保证所有依赖都排在依赖它的模块之前。"
      ],
      testLabels: [
        "正确解析菱形依赖且不重复",
        "遇到循环依赖时抛出 ValueError",
        "无依赖的叶子模块直接返回自身"
      ]
    }
  }
};
