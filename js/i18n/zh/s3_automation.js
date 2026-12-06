/* Stage 3 · Track 4: Web Scraping & Automation — Simplified Chinese Overlay */

export const ZH_S3_AUTOMATION = {
  /* ------------------------------------------------------------------ 4.1 */
  "s3-4.1": {
    title: "HTTP、状态码与公开 JSON API",
    pin: "<code>urllib.parse.urlencode</code> · 状态码（2xx / 4xx / 5xx）· 防御性 JSON 解析",
    body: {
      0: "每当程序从网络 <strong>API</strong>（Application Programming Interface，应用程序接口——返回结构化数据的服务端端点）获取实时天气、汇率或天文星表时，底层使用的都是 <strong>HTTP</strong>（Hypertext Transfer Protocol，超文本传输协议）。你的脚本发送一条<strong>请求（request）</strong>（包含 <code>GET</code> 等方法、<strong>URL</strong> 网址和查询参数），服务器则返回一条包含状态码和正文的<strong>响应（response）</strong>。",
      1: "永远不要用手工拼接字符串来构造查询参数：空格、重音符号和 <code>&amp;</code> 都会破坏 URL 结构。应使用 <code>urllib.parse.urlencode()</code> 对特殊字符做<strong>百分号编码（percent-encoding）</strong>（把空格转成 <code>+</code>、把 <code>&amp;</code> 转成 <code>%26</code> 等安全编码）：",
      4: "读取响应正文之前，必须先检查 HTTP 状态码，防止失败的请求悄悄产出脏数据：",
      5: {
        headers: ["状态码范围", "含义", "脚本应如何处理"],
        rows: [
          ["200–299（如 200 OK）", "请求成功", "安全解析 JSON 或文本正文"],
          ["301 / 302", "重定向到另一个 URL", "HTTP 客户端通常会自动跟随跳转"],
          ["400 / 401 / 404", "客户端错误（参数有误、未认证、资源不存在）", "修正请求或跳过，不要盲目重试"],
          ["429 Too Many Requests", "超出访问频率限制", "暂停等待后再发送下一次请求"],
          ["500 / 503", "服务器内部错误或临时不可用", "记录失败，或按逐步延长的间隔重试（退避 backoff）"],
        ],
      },
      6: {
        question: "`urlencode({'q': 'a & b', 'page': 2})` 会生成什么字符串？",
        options: [
          "q=a+%26+b&page=2",
          "q=a & b&page=2",
          "?q=a&b&page=2",
          "报错（Error）",
        ],
        explanation: "<code>urlencode</code> 会把空格编码为 <code>+</code>，把保留字符 <code>&amp;</code> 编码为 <code>%26</code>，这样服务器收到的就是干净的两个参数，而不会被误拆成三个。",
      },
      8: "在你的 Terminal 中用 <code>requests</code> 请求一个免费、无需密钥的公开天气 API（务必传入 <code>timeout=10</code>，避免服务器无响应时脚本无限卡住）：",
      9: {
        title: "从公开 API 获取实时 JSON 数据",
        intro: "为 Track 4 新建隔离的 <code>~/.venvs/web</code> 虚拟环境，并用 <code>requests.get</code> 测试公开的 Open-Meteo API。",
        steps: [
          {
            text: "创建 <code>~/.venvs/web</code> 并安装 <code>requests</code> 和 <code>beautifulsoup4</code>。",
            expect: "Successfully installed beautifulsoup4-... ... requests-...",
          },
          {
            text: "按一组经纬度获取实时天气 JSON，打印状态码与当前气温。",
            expect: "输出 200 及随后的摄氏温度数值",
          },
        ],
      },
    },
    task: {
      title: "构造安全的 API URL 并解析嵌套响应",
      prompt: "编写规范的查询字符串构造器，以及带 HTTP 状态码校验的防御性 JSON 提取函数。",
      specs: [
        "定义 <code>build_api_url(base_url, params)</code>，接收基础 URL 字符串和字典 <code>params</code>。",
        "忽略 <code>params</code> 中值为 <code>None</code> 的键，将剩余键按字母顺序排序后进行百分号编码生成查询字符串。",
        "去掉 <code>base_url</code> 末尾可能多余的 <code>\"?\"</code>，再拼接 <code>\"?\" + query</code>（若过滤后没有非 <code>None</code> 参数，则直接返回清理后的 <code>base_url</code>）。",
        "定义 <code>extract_api_records(response)</code>，接收包含键 <code>\"status\"</code>（整数）和 <code>\"data\"</code>（内含 <code>\"items\"</code> 列表的字典）的字典。",
        "若 <code>status</code> 不在 <code>200..299</code> 区间内，抛出 <code>ValueError</code>；否则遍历 <code>data[\"items\"]</code> 中的字典，对每一项同时具备非 <code>None</code> 的 <code>\"id\"</code> 以及去掉首尾空白后非空的字符串 <code>\"name\"</code> 的记录，返回 <code>(item_id, name)</code> 元组列表。",
      ],
      hints: [
        "用 <code>pairs = sorted((k, v) for k, v in params.items() if v is not None)</code> 过滤并排序参数，再交给 <code>urllib.parse.urlencode(pairs)</code> 编码。",
        "在 <code>extract_api_records</code> 中先检查 <code>if not (200 &lt;= response.get(\"status\", 0) &lt;= 299): raise ValueError(...)</code>，并用 <code>.get()</code> 防范缺失字段。",
      ],
      explain: [
        "对查询参数按键排序能让生成的 URL 具有确定性，便于缓存和排查问题；防御性的 <code>.get()</code> 检查则可防止残缺的 API 记录让整条流水线崩溃。",
      ],
      testLabels: [
        "生成按字母排序且正确编码的查询串并丢弃 None 参数",
        "参数全为 None 或为空时返回基础 URL",
        "提取有效记录并跳过残缺条目",
        "遇到 HTTP 429 或 500 状态码时抛出 ValueError",
      ],
    },
  },

  /* ------------------------------------------------------------------ 4.2 */
  "s3-4.2": {
    title: "HTML DOM 树与合规网页解析",
    pin: "<code>robots.txt</code> 与访问限速 · <code>HTMLParser</code> / <code>BeautifulSoup</code> · <code>urljoin</code>",
    body: {
      0: "当网站没有提供 JSON API 时，页面内容会以 <strong>HTML</strong>（HyperText Markup Language，超文本标记语言）的形式返回——嵌套的标签构成一棵称为 <strong>DOM</strong>（Document Object Model，文档对象模型）的树。例如，<code>&lt;a href=\"/docs/intro\"&gt;Guide&lt;/a&gt;</code> 就是一个带 <code>href</code> 属性和内部文本的链接元素。",
      1: "抓取任何网站之前都要遵守基本的网络礼仪。如果站点提供官方 API，优先使用 API；先查看 <code>/robots.txt</code>（网站用纯文本声明爬虫应当跳过的路径规则）。在请求头中发送如实标识脚本身份的 <code>User-Agent</code>，并在请求之间主动停顿（<code>time.sleep(1)</code>），避免给服务器造成过载。",
      2: "不要用脆弱的正则表达式硬拆 HTML。哪怕只用 Python 标准库，内置的 <code>html.parser.HTMLParser</code> 也能在遍历起始标签、文本片段和结束标签时有序触发回调：",
      5: "要提取标签<em>内部</em>的文本，需要配合三个回调：在 <code>handle_starttag</code> 中标记标签打开，在 <code>handle_data</code> 中收集文本，在 <code>handle_endtag</code> 中输出整理好的完整文本。",
      6: "收集文本时应把片段依次追加到列表（例如 <code>self._chunks</code>），而不要反复覆盖同一个字符串，因为嵌套子标签会把一个元素的文字拆成多次 <code>handle_data</code> 调用：",
      9: "注意 <code>urljoin(\"https://ex.org/blog/\", \"/news/1\")</code> 会把相对链接解析成完整 URL，同时保持原本的绝对 URL 不变。在本机开发中，<code>BeautifulSoup</code> 也会构建同一棵 DOM 树，并支持用 <strong>CSS</strong>（Cascading Style Sheets，层叠样式表）选择器查询标签，例如 <code>soup.select(\"article h2 a\")</code>（选取 <code>article</code> 内 <code>h2</code> 里的全部链接）。",
      10: {
        question: "`urljoin('https://site.org/docs/guide.html', '../api.html')` 返回什么？",
        explanation: "<code>urljoin</code> 会相对于基础路径解析上级目录片段（<code>..</code>），生成规范化后的绝对 URL。",
      },
      12: "在本机练习查看 <code>robots.txt</code>，并用 <code>BeautifulSoup</code> 解析一个公开的练习网页：",
      13: {
        title: "查看 robots.txt 并用 BeautifulSoup 解析 HTML",
        intro: "在 Terminal 中使用第 4.1 课创建的 <code>~/.venvs/web</code> 虚拟环境运行以下两条命令。",
        steps: [
          {
            text: "从公开的 HTTP 测试服务获取 <code>robots.txt</code>，查看自动爬虫被禁止访问哪些路径。",
            expect: "Status: 200，随后显示 User-agent: * 与 Disallow: /deny",
          },
          {
            text: "用 <code>BeautifulSoup</code> 解析公开的爬虫练习沙盒 <code>https://books.toscrape.com/</code>，打印页面主标题和前三个链接。",
            expect: "输出 All products，随后是包含三个 (href, text) 元组的列表",
          },
        ],
      },
    },
    task: {
      title: "从 HTML 提取规范化链接与标签文本",
      prompt: "使用 Python 内置的 <code>html.parser.HTMLParser</code> 和 <code>urllib.parse.urljoin</code>，干净地从 HTML 中提取链接和元素文本。",
      specs: [
        "定义 <code>extract_links(html_text, base_url=None)</code>：对每个拥有非空且不以 <code>\"#\"</code> 开头的 <code>href</code> 属性的 <code>&lt;a&gt;</code> 元素，返回 <code>(url, text)</code> 元组列表。",
        "当提供了 <code>base_url</code> 时，用 <code>urljoin(base_url, href)</code> 解析每个 <code>href</code>。将链接文本内部连续的空白字符折叠为单个空格，并去掉首尾空格。",
        "定义 <code>extract_tag_texts(html_text, tag_name)</code>：返回每个匹配的 <code>&lt;tag_name&gt;</code> 元素内部经空白规范化后的非空文本列表（标签名匹配不区分大小写）。",
      ],
      hints: [
        "编写 <code>extract_links</code> 时沿用上面的三回调模式：在 <code>handle_starttag</code> 遇到 <code>\"a\"</code> 时保存解析后的 <code>href</code>（跳过空链接或 <code>\"#\"</code> 锚点）并重置 <code>self._chunks = []</code>；在 <code>handle_data</code> 中追加文本；在 <code>handle_endtag</code> 中产出 <code>(href, text)</code>。",
        "用 <code>\" \".join(\"\".join(chunks).split())</code> 一步完成首尾去空白与内部连续空白折叠。",
        "编写 <code>extract_tag_texts(html_text, tag_name)</code> 时，比较 <code>tag.lower() == self.target</code> 并维护嵌套计数 <code>self.depth</code>（起始标签加 1，结束标签减 1，当深度回到 <code>0</code> 时产出非空文本）。",
      ],
      explain: [
        "在起始标签与结束标签之间分段收集文本，能够正确处理像 <code>&lt;a&gt;Read &lt;span&gt;more&lt;/span&gt;&lt;/a&gt;</code> 这样带嵌套子元素的标签。",
      ],
      testLabels: [
        "解析相对链接、保留绝对链接、跳过 # 锚点和缺失 href 的标签",
        "当 base_url 为 None 时保留原始 href 并收集嵌套 span 文本",
        "不区分大小写地提取匹配标签文本并跳过空标签",
      ],
    },
  },

  /* ------------------------------------------------------------------ 4.3 */
  "s3-4.3": {
    title: "批量文件整理与 Markdown 报表",
    pin: "移动文件前先做干跑（dry-run）规划 · 防重名命名 · Markdown 表格",
    body: {
      0: "凡是会移动、重命名或覆盖文件的脚本，一旦有 bug 未经检查就直接运行，就可能毁掉数小时的工作成果。工程中的自动化工具常用<strong>干跑模式（dry-run pattern）</strong>规避风险：先纯逻辑计算出一份 <code>(source, destination)</code> 操作清单，检查或测通方案后再真正读写磁盘。",
      1: "批量文件脚本中另一个高发 bug 是<strong>文件名冲突</strong>。如果 <code>day1/chart.png</code> 和 <code>day2/chart.png</code> 都要移进 <code>images/</code>，粗糙的写法会悄悄覆盖前一个文件。应使用集合记录已经占用的目标路径，发生重名时在扩展名前依次追加 <code>_1</code>、<code>_2</code>……：",
      4: "可以看到，<code>PurePosixPath</code> 无需访问真实文件系统就能干净地拆出 <code>.name</code>、<code>.stem</code> 和 <code>.suffix</code>。批处理完成后，再输出一张纯文本 Markdown 表格，就能留下一份可在任意编辑器打开、也可提交到 Git 的清晰操作记录：",
      5: {
        question: "对于 `PurePosixPath('logs/Run_01.CSV')`，`p.stem` 和 `p.suffix` 分别是什么？",
        explanation: "<code>.stem</code> 是去掉目录和最后一个扩展名后的文件名主干，<code>.suffix</code> 则保留前导点号和原始大小写。",
      },
      7: "在一个随时可删的临时目录 <code>/tmp/pyforge-sort-demo</code> 中安全演练干跑工作流：",
      8: {
        title: "在 /tmp 中安全测试干跑文件夹整理脚本",
        intro: "在把批量文件脚本指向真实目录之前，务必先用一次性的测试文件演练一遍。",
        steps: [
          {
            text: "创建一个临时文件夹，并在其中生成三个不同扩展名的空白测试文件。",
            expect: "（静默成功；在 /tmp/pyforge-sort-demo 中创建 3 个空文件）",
          },
          {
            text: "用 <code>pathlib</code> 执行一次只读干跑检查，预览目标目录映射而不移动任何文件。",
            expect: "打印每个文件名映射到 data/、images/ 或 other/ 的计划，且不改动磁盘",
          },
          {
            text: "清理临时演练文件夹。",
            expect: "（静默成功；删除 /tmp/pyforge-sort-demo）",
          },
        ],
      },
    },
    task: {
      title: "防重名文件规划器与 Markdown 表格生成器",
      prompt: "实现支持重名冲突处理的干跑文件整理规划函数，以及规范的 Markdown 表格生成函数。",
      specs: [
        "定义 <code>plan_folder_organization(filenames, rules)</code>，接收 POSIX 路径字符串列表和字典 <code>rules</code>（将小写扩展名如 <code>\".png\"</code> 映射到目标文件夹名）。",
        "按顺序处理每个输入路径：将其扩展名转为小写后在 <code>rules</code> 中查找目标文件夹（找不到则默认用 <code>\"other\"</code>），映射为 <code>\"&lt;folder&gt;/&lt;basename&gt;\"</code>。",
        "若该目标路径已被前面的文件占用，则在原扩展名之前依次追加 <code>_1</code>、<code>_2</code>……直到唯一。返回 <code>(original_path, target_path)</code> 元组列表。",
        "定义 <code>build_markdown_report(rows, headers)</code>，接收行字典列表和表头列名列表。",
        "返回 Markdown 表格字符串，包含表头行（<code>| h1 | h2 |</code>）、分隔行（<code>| --- | --- |</code>），以及每个字典对应的一行数据（缺失的键按 <code>\"\"</code> 处理）。",
      ],
      hints: [
        "使用 <code>from pathlib import PurePosixPath</code>，这样即使面对没有扩展名的文件，<code>p.name</code>、<code>p.stem</code> 和 <code>p.suffix</code> 也能准确工作。",
        "生成 Markdown 表格时，每行按 <code>\"| \" + \" | \".join(cells) + \" |\"</code> 拼接，最后用 <code>\"\\n\"</code> 连接各行。",
      ],
      explain: [
        "先把移动计划生成为纯数据，就能在真正对真实文件夹调用 <code>Path.rename()</code> 之前，把各种重名规则彻底测通。",
      ],
      testLabels: [
        "按不区分大小写的扩展名归类并解决重名文件冲突",
        "正确处理无扩展名文件的重名冲突",
        "格式化 Markdown 报表表格并为空缺字段回退空串",
      ],
    },
  },

  /* ------------------------------------------------------------------ 4.4 */
  "s3-4.4": {
    title: "项目：自动抓取—清洗—报表流水线",
    pin: "校验 HTTP → 解析 HTML → 清洗去重 → 导出 CSV 与 Markdown",
    body: {
      0: "真实的自动化工具会把 Track 4 学到的每个环节串联成一条健壮的流水线。某个页面返回 HTTP 503 时爬虫应能继续运行，遇到格式损坏的记录应跳过而不崩溃，跨页面重复出现的商品要自动去重，并最终生成干净的输出文件。",
      1: "在这个综合项目中，你的流水线需要处理一批商品目录页面，其中每件商品都位于一个 HTML <code>&lt;li class=\"item\" data-id=\"...\"&gt;</code> 元素内，并包含 <code>&lt;span class=\"title\"&gt;</code> 和 <code>&lt;span class=\"price\"&gt;</code>：",
      2: {
        headers: ["阶段", "输入", "输出 / 保证"],
        rows: [
          ["1. 校验", "模拟 HTTP 页面（url、status、html）", "跳过状态码不在 200–299 的页面，并记入 failed_urls"],
          ["2. 解析与清洗", "HTML <li class='item'> 元素", "去除货币符号（$、€）与逗号；无效行计入 skipped_items"],
          ["3. 去重", "解析出的 (id, title, price) 记录", "每个 data-id 仅保留首次出现的有效记录"],
          ["4. 排序与导出", "去重后的有效记录", "按 (price, id) 排序；写出 catalog.csv 与 report.md"],
        ],
      },
      4: "解析像 <code>\" $1,249.50 \"</code> 或 <code>\"€19.90\"</code> 这样杂乱的价格字符串，最稳妥的做法是写一个小辅助函数：先去掉空白、逗号和货币符号，再在 <code>try/except ValueError</code> 中调用 <code>float()</code> 转换：",
      7: "因为每件商品在一个 <code>&lt;li&gt;</code> 里嵌套了两个 <code>&lt;span&gt;</code> 标签，解析器需要跟踪两项状态：当前是否正处于某件商品内，以及当前正在读取哪个内部字段。",
      8: "HTML 元素的 <code>class</code> 属性可以同时列出多个以空格分隔的类名（例如 <code>class=\"item featured\"</code>），因此在判断 <code>\"item\" in classes</code> 之前，要先调用 <code>attr_map.get(\"class\", \"\").split()</code>：",
      11: "为了在 Terminal 中直接传入 <code>--out-dir</code> 之类的选项而不用每次修改源码，Python 标准库提供了 <code>argparse</code>（<em>argument parser</em>，命令行参数解析器）模块，可以把命令行标志解析成对象上的具名属性：",
      13: {
        title: "将流水线作为本机命令行工具运行",
        intro: "选好你的项目目录（例如 <code>~/Desktop/Coding</code>；路径不同请自行替换），在其中创建 <code>pyforge-automation/</code>，并用 <code>argparse</code> 和礼貌限速包装 <code>run_pipeline</code>。",
        steps: [
          {
            text: "在项目目录中创建 <code>pyforge-automation</code> 文件夹，进入该目录，并将通过测试的 <code>run_pipeline</code> 代码保存进 <code>pipeline.py</code>。",
            expect: "（静默成功；在你的项目目录中创建 pipeline.py）",
          },
          {
            text: "添加 <code>if __name__ == '__main__':</code> 入口块，用 <code>argparse</code> 接收 <code>--out-dir</code> 参数，通过 <code>requests.get(url, headers={'User-Agent': 'PyForgeBot/1.0'}, timeout=10)</code> 抓取页面，每次请求间停顿 <code>time.sleep(1.0)</code>，将响应传入 <code>run_pipeline</code>，然后在该目录运行它。",
            expect: "打印流水线汇总字典，并在 /tmp/pf-report 中生成 catalog.csv 与 report.md",
          },
        ],
      },
    },
    task: {
      title: "构建抓取—清洗—报表流水线",
      prompt: "解析 HTML 商品目录页面，过滤错误与重复项，对有效商品排序，并同时导出 CSV 文件和 Markdown 汇总表。",
      specs: [
        "定义 <code>run_pipeline(pages, out_csv=\"catalog.csv\", out_md=\"report.md\")</code>，其中 <code>pages</code> 是形如 <code>{\"url\": str, \"status\": int, \"html\": str}</code> 的字典列表。",
        "对于 <code>status</code> 不在 <code>200..299</code> 范围内的页面，跳过其 HTML 解析，并将其 <code>url</code> 追加到 <code>failed_urls</code>。",
        "在正常页面上，解析每个包含 <code>&lt;span class=\"title\"&gt;</code> 和 <code>&lt;span class=\"price\"&gt;</code> 的 <code>&lt;li class=\"item\" data-id=\"...\"&gt;</code> 块。",
        "清洗价格时先去掉空格、逗号以及开头可能出现的 <code>$</code>、<code>€</code> 或 <code>£</code>，再转为 <code>float</code>；丢弃负价格、非数字价格、缺失 id 或空标题的条目，每丢弃一条就把 <code>skipped_items</code> 加 1。",
        "按 <code>data-id</code> 去重并保留第一条有效记录；将保留下来的记录按 <code>(price, id)</code> 升序排列。",
        "写出表头为 <code>id,title,price</code> 的 <code>out_csv</code>，以及相同列结构的 Markdown 表格文件 <code>out_md</code>，所有价格统一格式化为保留 2 位小数。",
        "返回 <code>{\"saved\": int, \"skipped_items\": int, \"failed_urls\": list[str], \"avg_price\": float}</code>，其中 <code>avg_price</code> 四舍五入保留 2 位小数（若没有保存任何条目则为 <code>0.0</code>）。",
      ],
      hints: [
        "第 1 步 — 在你的 <code>HTMLParser</code> 子类中维护 <code>self._in_item</code>、<code>self._item_id</code>、<code>self._field</code>（<code>\"title\"</code> 或 <code>\"price\"</code>），以及各自独立的片段列表 <code>self._title</code> 和 <code>self._price</code>；遇到闭合标签 <code>&lt;/li&gt;</code> 时产出一条原始元组。",
        "第 2 步 — 跳过满足 <code>not (200 &lt;= status &lt;= 299)</code> 的页面（把 <code>url</code> 记入 <code>failed_urls</code>）。在正常页面中校验每条记录的 id、标题与解析后的价格（无效行累加 <code>skipped_items</code>），并用集合 <code>seen_ids</code> 去重。",
        "第 3 步 — 用 <code>records.sort(key=lambda r: (r[2], r[0]))</code> 对保留的元组排序，并用 <code>csv.writer(f, lineterminator=\"\\n\")</code> 写入 <code>out_csv</code>，保证跨平台换行符一致。",
        "第 4 步 — 按表头 <code>| id | title | price |</code>、分隔行 <code>| --- | --- | --- |</code> 及每条记录一行写入 <code>out_md</code>；当 <code>records</code> 为空时将 <code>avg_price</code> 设为 <code>0.0</code>。",
      ],
      explain: [
        "把 HTTP 校验、HTML 提取、价格规范化、去重和文件导出拆分为彼此独立的步骤，能让每个环节都易于单独测试和扩展。",
      ],
      testLabels: [
        "处理 HTTP 失败、脏价格与重复项，并导出排序后的 CSV 与 Markdown",
        "全部页面均失败时妥善处理并返回 0.0 平均价格",
      ],
      openExploration: {
        title: "自由探索 — 没有唯一标准答案",
        intro: "把你的本机流水线进一步用到真实的公开数据源或数据集上：",
        prompts: [
          "专门针对 HTTP <code>429</code> 和 <code>503</code> 响应加入指数退避自动重试（依次等待 1 s、2 s、4 s），同时对 <code>404</code> 保持快速失败。",
          "在多次运行之间把已见过的 <code>data-id</code> 保存到本机 <code>seen.json</code> 文件中，使脚本每天只输出新增的商品条目。",
          "编写一个轻量变更检测脚本，把今天生成的 CSV 与昨天的 CSV 做对比，高亮标出价格下降超过 10% 的商品。",
        ],
      },
    },
  },
};
