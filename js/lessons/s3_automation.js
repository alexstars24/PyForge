/* Stage 3 · Track 4: Web Scraping & Automation (Browser-tested parsing & pipelines + local labs) */

export const S3_AUTOMATION_LESSONS = [
  /* ------------------------------------------------------------------ 4.1 */
  {
    id: "s3-4.1",
    chapterId: "track-automation",
    number: "4.1",
    title: "HTTP, Status Codes & Public JSON APIs",
    pin: "<code>urllib.parse.urlencode</code> · status codes (2xx / 4xx / 5xx) · defensive JSON parsing",
    body: [
      {
        type: "p",
        html: "Whenever a program fetches live weather, exchange rates, or astronomy catalogs from a web <strong>API</strong> (Application Programming Interface—a server endpoint returning structured data), it speaks <strong>HTTP</strong> (Hypertext Transfer Protocol). Your script sends a <strong>request</strong> (a method like <code>GET</code>, a <strong>URL</strong> web address, and query parameters) and gets a <strong>response</strong> with a status code and body."
      },
      {
        type: "p",
        html: "Never build query strings with manual string concatenation: spaces, accents, and <code>&amp;</code> characters corrupt URLs. Use <code>urllib.parse.urlencode()</code> so special characters are <strong>percent-encoded</strong> (turned into safe codes like <code>+</code> for space and <code>%26</code> for <code>&amp;</code>):"
      },
      {
        type: "code",
        code: "from urllib.parse import urlencode\n\nparams = {\"city\": \"San Jose\", \"units\": \"metric\", \"days\": 5}\nurl = \"https://api.example.org/weather?\" + urlencode(params)\nprint(url)"
      },
      { type: "break" },
      {
        type: "p",
        html: "Before reading a response body, always inspect its HTTP status code so failed calls never silently produce corrupt data:"
      },
      {
        type: "table",
        headers: ["Status range", "Meaning", "How your script should react"],
        rows: [
          ["200–299 (e.g. 200 OK)", "Request succeeded", "Parse JSON or text body safely"],
          ["301 / 302", "Redirect to another URL", "HTTP clients usually follow automatically"],
          ["400 / 401 / 404", "Client error (bad query, auth, missing)", "Fix request or skip; do not blindly retry"],
          ["429 Too Many Requests", "Rate limit exceeded", "Pause and wait before sending another request"],
          ["500 / 503", "Server error or temporary outage", "Log failure or retry with increasing wait delays (backoff)"]
        ]
      },
      {
        type: "predict",
        question: "What does `urlencode({'q': 'a & b', 'page': 2})` produce?",
        code: "from urllib.parse import urlencode\nprint(urlencode({\"q\": \"a & b\", \"page\": 2}))",
        options: [
          "q=a+%26+b&page=2",
          "q=a & b&page=2",
          "?q=a&b&page=2",
          "Error"
        ],
        correctIndex: 0,
        explanation: "<code>urlencode</code> encodes spaces as <code>+</code> and reserved characters like <code>&amp;</code> as <code>%26</code> so the server parses two clean parameters instead of three."
      },
      { type: "break" },
      {
        type: "p",
        html: "In your own Terminal, query a free no-key public weather API with <code>requests</code> (always pass <code>timeout=10</code> so a stalled server cannot hang your script forever):"
      },
      {
        type: "lab",
        id: "lab-http-requests",
        title: "Fetch Live JSON from a Public API",
        intro: "Create an isolated <code>~/.venvs/web</code> environment for Track 4 and test <code>requests.get</code> against the public Open-Meteo API.",
        steps: [
          {
            text: "Create <code>~/.venvs/web</code> and install <code>requests</code> and <code>beautifulsoup4</code>.",
            cmd: "python3 -m venv ~/.venvs/web && ~/.venvs/web/bin/pip install requests beautifulsoup4",
            expect: "Successfully installed beautifulsoup4-... ... requests-..."
          },
          {
            text: "Fetch current weather JSON for a coordinate pair and print status code and temperature.",
            cmd: "~/.venvs/web/bin/python3 -c \"import requests; r = requests.get('https://api.open-meteo.com/v1/forecast', params={'latitude': 51.5, 'longitude': -0.12, 'current_weather': 'true'}, timeout=10); print(r.status_code, r.json()['current_weather']['temperature'])\"",
            expect: "200 followed by a numeric temperature in degrees Celsius"
          }
        ]
      }
    ],
    task: {
      title: "Build Safe API URLs & Parse Nested Responses",
      prompt: "Write a clean query-string builder and a defensive JSON response extractor that validates HTTP status codes.",
      specs: [
        "Define <code>build_api_url(base_url, params)</code> taking a base URL string and a dictionary <code>params</code>.",
        "Ignore any key in <code>params</code> whose value is <code>None</code>, then sort remaining keys alphabetically and percent-encode them into a query string.",
        "Strip any trailing <code>\"?\"</code> from <code>base_url</code> and append <code>\"?\" + query</code> (or return the cleaned <code>base_url</code> alone if no non-<code>None</code> parameters remain).",
        "Define <code>extract_api_records(response)</code> taking a dictionary with keys <code>\"status\"</code> (int) and <code>\"data\"</code> (dict containing <code>\"items\"</code> list).",
        "If <code>status</code> is outside <code>200..299</code>, raise <code>ValueError</code>. Otherwise return a list of <code>(item_id, name)</code> tuples for every dictionary in <code>data[\"items\"]</code> that has a non-<code>None</code> <code>\"id\"</code> and a non-empty stripped <code>\"name\"</code> string."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "build_api_url('https://api.test/v1', {'q': 'a b', 'page': 1, 'tag': None})", output: "'https://api.test/v1?page=1&q=a+b'" }
      ],
      tests: [
        {
          label: "Builds sorted, encoded query string and drops None params",
          call: "build_api_url",
          args: ["https://api.test/search?", { q: "dark matter", limit: 10, cursor: null }],
          expectedReturn: "https://api.test/search?limit=10&q=dark+matter"
        },
        {
          label: "Returns base URL when all parameters are None or empty",
          call: "build_api_url",
          args: ["https://api.test/items?", { a: null }],
          expectedReturn: "https://api.test/items"
        },
        {
          label: "Extracts valid records and skips incomplete items",
          call: "extract_api_records",
          args: [{
            status: 200,
            data: {
              items: [
                { id: 1, name: "  Kepler  " },
                { id: 2, name: "   " },
                { name: "NoId" },
                { id: 3, name: "Hubble" }
              ]
            }
          }],
          expectedReturnPy: "[(1, 'Kepler'), (3, 'Hubble')]"
        },
        {
          label: "Raises ValueError on HTTP 429 or 500 status",
          call: "extract_api_records",
          args: [{ status: 429, data: { items: [] } }],
          expectedException: "ValueError"
        }
      ],
      astConstraints: [],
      hints: [
        "Filter and sort parameters with <code>pairs = sorted((k, v) for k, v in params.items() if v is not None)</code> and encode with <code>urllib.parse.urlencode(pairs)</code>.",
        "In <code>extract_api_records</code>, check <code>if not (200 &lt;= response.get(\"status\", 0) &lt;= 299): raise ValueError(...)</code> and guard missing keys with <code>.get()</code>."
      ],
      solution: {
        code: "from urllib.parse import urlencode\n\n\ndef build_api_url(base_url, params):\n    clean_base = base_url.rstrip(\"?\")\n    pairs = sorted((k, v) for k, v in params.items() if v is not None)\n    if not pairs:\n        return clean_base\n    return f\"{clean_base}?{urlencode(pairs)}\"\n\n\ndef extract_api_records(response):\n    status = response.get(\"status\", 0)\n    if not (200 <= status <= 299):\n        raise ValueError(f\"HTTP error status: {status}\")\n    items = response.get(\"data\", {}).get(\"items\", [])\n    out = []\n    for item in items:\n        item_id = item.get(\"id\")\n        name = item.get(\"name\")\n        if item_id is not None and isinstance(name, str) and name.strip():\n            out.append((item_id, name.strip()))\n    return out",
        explain: [
          "Sorting query keys makes URLs deterministic for caching and debugging, while defensive <code>.get()</code> checks keep partial API records from crashing the pipeline."
        ]
      }
    },
    variant: null
  },

  /* ------------------------------------------------------------------ 4.2 */
  {
    id: "s3-4.2",
    chapterId: "track-automation",
    number: "4.2",
    title: "HTML DOM Trees & Ethical Web Parsing",
    pin: "<code>robots.txt</code> & rate limits · <code>HTMLParser</code> / <code>BeautifulSoup</code> · <code>urljoin</code>",
    body: [
      {
        type: "p",
        html: "When a website publishes information without a JSON API, the page arrives as <strong>HTML</strong> (HyperText Markup Language)—nested tags forming a tree called the <strong>DOM</strong> (Document Object Model). For example, <code>&lt;a href=\"/docs/intro\"&gt;Guide&lt;/a&gt;</code> is an anchor element with an <code>href</code> attribute and inner text."
      },
      {
        type: "p",
        html: "Before scraping any site, follow basic web etiquette. Prefer an official API if one exists, and read <code>/robots.txt</code> (a site's plain-text policy listing paths crawlers should skip). Send an honest <code>User-Agent</code> header identifying your script, and pause between requests (<code>time.sleep(1)</code>) so you never overload the server."
      },
      {
        type: "p",
        html: "Avoid parsing HTML with fragile regular expressions. Even Python's standard library includes <code>html.parser.HTMLParser</code>, which fires callbacks as it walks start tags, text chunks, and end tags cleanly:"
      },
      {
        type: "code",
        code: "from html.parser import HTMLParser\nfrom urllib.parse import urljoin\n\nclass LinkCollector(HTMLParser):\n    def __init__(self):\n        super().__init__()\n        self.hrefs = []\n    def handle_starttag(self, tag, attrs):\n        if tag == \"a\":\n            attr_map = dict(attrs)\n            if \"href\" in attr_map:\n                self.hrefs.append(attr_map[\"href\"])\n\np = LinkCollector()\np.feed('<a href=\"/news/1\">One</a><a href=\"https://ex.org/2\">Two</a>')\nprint([urljoin(\"https://ex.org/blog/\", h) for h in p.hrefs])"
      },
      { type: "break" },
      {
        type: "p",
        html: "To capture text <em>inside</em> a tag, implement three callbacks: mark when the tag opens in <code>handle_starttag</code>, collect text in <code>handle_data</code>, and emit the finished text in <code>handle_endtag</code>."
      },
      {
        type: "p",
        html: "Append text pieces into a list (such as <code>self._chunks</code>) rather than overwriting one string, because nested tags split an element's text across multiple <code>handle_data</code> calls:"
      },
      {
        type: "code",
        code: "from html.parser import HTMLParser\n\nclass HeadingReader(HTMLParser):\n    def __init__(self):\n        super().__init__()\n        self.in_h1, self._chunks, self.headings = False, [], []\n    def handle_starttag(self, tag, attrs):\n        if tag.lower() == \"h1\":\n            self.in_h1, self._chunks = True, []\n    def handle_data(self, data):\n        if self.in_h1:\n            self._chunks.append(data)\n    def handle_endtag(self, tag):\n        if tag.lower() == \"h1\" and self.in_h1:\n            self.headings.append(\" \".join(\"\".join(self._chunks).split()))\n            self.in_h1 = False\n\nr = HeadingReader()\nr.feed(\"<h1>  Welcome <span>Home</span> </h1>\")\nprint(r.headings)"
      },
      { type: "break" },
      {
        type: "p",
        html: "Notice how <code>urljoin(\"https://ex.org/blog/\", \"/news/1\")</code> resolves relative links into full URLs while leaving absolute URLs untouched. Locally, <code>BeautifulSoup</code> builds the same DOM tree and queries tags with <strong>CSS</strong> (Cascading Style Sheets) selectors like <code>soup.select(\"article h2 a\")</code> (every link inside an <code>h2</code> inside an <code>article</code>)."
      },
      {
        type: "predict",
        question: "What does `urljoin('https://site.org/docs/guide.html', '../api.html')` return?",
        code: "from urllib.parse import urljoin\nprint(urljoin(\"https://site.org/docs/guide.html\", \"../api.html\"))",
        options: [
          "https://site.org/api.html",
          "https://site.org/docs/../api.html",
          "https://site.org/docs/api.html",
          "../api.html"
        ],
        correctIndex: 0,
        explanation: "<code>urljoin</code> resolves parent-directory segments (<code>..</code>) against the base path, producing a normalized absolute URL."
      },
      { type: "break" },
      {
        type: "p",
        html: "Practice checking <code>robots.txt</code> and parsing a simple public web page locally with <code>BeautifulSoup</code>:"
      },
      {
        type: "lab",
        id: "lab-bs4-parse",
        title: "Inspect robots.txt & Parse HTML with BeautifulSoup",
        intro: "Run these two commands in Terminal using the <code>~/.venvs/web</code> environment created in Lesson 4.1.",
        steps: [
          {
            text: "Fetch <code>robots.txt</code> from a public HTTP test service to see which paths automated crawlers are disallowed from visiting.",
            cmd: "~/.venvs/web/bin/python3 -c \"import requests; r = requests.get('https://httpbin.org/robots.txt', timeout=10); print('Status:', r.status_code); print(r.text[:200])\"",
            expect: "Status: 200 followed by User-agent: * and Disallow: /deny"
          },
          {
            text: "Parse the public scraping sandbox <code>https://books.toscrape.com/</code> with <code>BeautifulSoup</code> and print the page heading and first three links.",
            cmd: "~/.venvs/web/bin/python3 -c \"import requests; from bs4 import BeautifulSoup; soup = BeautifulSoup(requests.get('https://books.toscrape.com/', timeout=10).text, 'html.parser'); print(soup.find('h1').get_text(strip=True)); print([(a.get('href'), a.get_text(strip=True)) for a in soup.find_all('a')[:3]])\"",
            expect: "All products followed by a list of three (href, text) link tuples"
          }
        ]
      }
    ],
    task: {
      title: "Extract Normalized Links & Tag Text from HTML",
      prompt: "Use Python's built-in <code>html.parser.HTMLParser</code> and <code>urllib.parse.urljoin</code> to extract links and element text cleanly from HTML.",
      specs: [
        "Define <code>extract_links(html_text, base_url=None)</code> returning a list of <code>(url, text)</code> tuples for every <code>&lt;a&gt;</code> element that has a non-empty <code>href</code> not starting with <code>\"#\"</code>.",
        "When <code>base_url</code> is provided, resolve each <code>href</code> with <code>urljoin(base_url, href)</code>. Collapse internal whitespace runs in link text into single spaces and strip outer spaces.",
        "Define <code>extract_tag_texts(html_text, tag_name)</code> returning a list of whitespace-normalized non-empty text strings inside every matching <code>&lt;tag_name&gt;</code> element (case-insensitive tag match)."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        {
          input: "extract_links('<a href=\"/about\">  About   Us </a>', 'https://ex.org/home')",
          output: "[('https://ex.org/about', 'About Us')]"
        }
      ],
      tests: [
        {
          label: "Resolves relative links, keeps absolute links, skips # anchors and missing href",
          call: "extract_links",
          args: [
            "<nav><a href=\"/docs/start\"> Start\n  Here </a><a href=\"#top\">Top</a><a>No link</a><a href=\"https://other.org/x\">External</a></nav>",
            "https://site.org/blog/post.html"
          ],
          expectedReturnPy: "[('https://site.org/docs/start', 'Start Here'), ('https://other.org/x', 'External')]"
        },
        {
          label: "Leaves hrefs raw when base_url is None and collects nested span text",
          call: "extract_links",
          args: ["<a href=\"page2.html\">Read <span>more</span></a>"],
          expectedReturnPy: "[('page2.html', 'Read more')]"
        },
        {
          label: "Extracts text from matching tags case-insensitively and skips empty tags",
          call: "extract_tag_texts",
          args: ["<H2>  First  Heading </H2><p>Body</p><h2>   </h2><h2>Second</h2>", "h2"],
          expectedReturn: ["First Heading", "Second"]
        }
      ],
      astConstraints: [],
      hints: [
        "For <code>extract_links</code>, follow the 3-callback pattern above: in <code>handle_starttag</code> on <code>\"a\"</code>, store the resolved <code>href</code> (skipping empty or <code>\"#\"</code> links) and reset <code>self._chunks = []</code>; append in <code>handle_data</code>; emit <code>(href, text)</code> in <code>handle_endtag</code>.",
        "Collapse runs of whitespace and strip edges cleanly with <code>\" \".join(\"\".join(chunks).split())</code>.",
        "For <code>extract_tag_texts(html_text, tag_name)</code>, compare <code>tag.lower() == self.target</code> using a <code>self.depth</code> counter (increment on start tag, decrement on end tag, and emit non-empty text when depth returns to <code>0</code>)."
      ],
      solution: {
        code: "from html.parser import HTMLParser\nfrom urllib.parse import urljoin\n\n\nclass _LinkParser(HTMLParser):\n    def __init__(self, base_url=None):\n        super().__init__()\n        self.base_url = base_url\n        self.links = []\n        self._href = None\n        self._chunks = []\n\n    def handle_starttag(self, tag, attrs):\n        if tag.lower() == \"a\":\n            href = dict(attrs).get(\"href\", \"\").strip()\n            if href and not href.startswith(\"#\"):\n                self._href = urljoin(self.base_url, href) if self.base_url else href\n                self._chunks = []\n            else:\n                self._href = None\n\n    def handle_data(self, data):\n        if self._href is not None:\n            self._chunks.append(data)\n\n    def handle_endtag(self, tag):\n        if tag.lower() == \"a\" and self._href is not None:\n            text = \" \".join(\"\".join(self._chunks).split())\n            self.links.append((self._href, text))\n            self._href = None\n            self._chunks = []\n\n\nclass _TagTextParser(HTMLParser):\n    def __init__(self, target):\n        super().__init__()\n        self.target = target.lower()\n        self.depth = 0\n        self._chunks = []\n        self.results = []\n\n    def handle_starttag(self, tag, attrs):\n        if tag.lower() == self.target:\n            if self.depth == 0:\n                self._chunks = []\n            self.depth += 1\n\n    def handle_data(self, data):\n        if self.depth > 0:\n            self._chunks.append(data)\n\n    def handle_endtag(self, tag):\n        if tag.lower() == self.target and self.depth > 0:\n            self.depth -= 1\n            if self.depth == 0:\n                text = \" \".join(\"\".join(self._chunks).split())\n                if text:\n                    self.results.append(text)\n                self._chunks = []\n\n\ndef extract_links(html_text, base_url=None):\n    parser = _LinkParser(base_url=base_url)\n    parser.feed(html_text)\n    return parser.links\n\n\ndef extract_tag_texts(html_text, tag_name):\n    parser = _TagTextParser(tag_name)\n    parser.feed(html_text)\n    return parser.results",
        explain: [
          "Collecting text chunks between start and end tags handles nested elements like <code>&lt;a&gt;Read &lt;span&gt;more&lt;/span&gt;&lt;/a&gt;</code> cleanly."
        ]
      }
    },
    variant: null
  },

  /* ------------------------------------------------------------------ 4.3 */
  {
    id: "s3-4.3",
    chapterId: "track-automation",
    number: "4.3",
    title: "Batch File Organization & Markdown Reports",
    pin: "Dry-run plan before moving files · collision-safe naming · Markdown tables",
    body: [
      {
        type: "p",
        html: "Scripts that move, rename, or overwrite files can destroy hours of work if a bug runs unchecked. Production automation avoids this with the <strong>dry-run pattern</strong>: first compute a pure list of <code>(source, destination)</code> actions, inspect or test the plan, and touch the disk only after the plan looks right."
      },
      {
        type: "p",
        html: "A second frequent bug in batch file scripts is <strong>filename collisions</strong>. If both <code>day1/chart.png</code> and <code>day2/chart.png</code> move into <code>images/</code>, naive code silently overwrites the first file. Track used destination paths in a set and append <code>_1</code>, <code>_2</code>, ... before the extension:"
      },
      {
        type: "code",
        code: "from pathlib import PurePosixPath\n\ndef unique_dest(folder, filename, seen):\n    p = PurePosixPath(filename)\n    candidate = f\"{folder}/{p.name}\"\n    n = 1\n    while candidate in seen:\n        candidate = f\"{folder}/{p.stem}_{n}{p.suffix}\"\n        n += 1\n    seen.add(candidate)\n    return candidate\n\nseen = set()\nfor src in [\"a/chart.png\", \"b/chart.png\", \"c/chart.png\"]:\n    print(src, \"->\", unique_dest(\"images\", src, seen))"
      },
      { type: "break" },
      {
        type: "p",
        html: "Notice how <code>PurePosixPath</code> separates <code>.name</code>, <code>.stem</code>, and <code>.suffix</code> cleanly without touching the filesystem. After running a batch job, emit a plain Markdown table so you have a readable audit trail you can open in any editor or commit to Git:"
      },
      {
        type: "predict",
        question: "What are `p.stem` and `p.suffix` for `PurePosixPath('logs/Run_01.CSV')`?",
        code: "from pathlib import PurePosixPath\np = PurePosixPath(\"logs/Run_01.CSV\")\nprint(p.stem, p.suffix)",
        options: [
          "Run_01 .CSV",
          "logs/Run_01 .csv",
          "Run_01 CSV",
          "Run_01.CSV "
        ],
        correctIndex: 0,
        explanation: "<code>.stem</code> is the filename without its folder or last extension, and <code>.suffix</code> preserves the leading dot and original capitalization."
      },
      { type: "break" },
      {
        type: "p",
        html: "Practice the dry-run workflow safely inside a throwaway <code>/tmp/pyforge-sort-demo</code> folder:"
      },
      {
        type: "lab",
        id: "lab-batch-dryrun",
        title: "Test a Dry-Run Folder Organizer Safely in /tmp",
        intro: "Always rehearse batch file scripts on disposable test files before pointing them at real folders.",
        steps: [
          {
            text: "Create a temporary folder containing three dummy files with different extensions.",
            cmd: "mkdir -p /tmp/pyforge-sort-demo && touch /tmp/pyforge-sort-demo/a.csv /tmp/pyforge-sort-demo/b.png /tmp/pyforge-sort-demo/notes.txt",
            expect: "(silent success; creates 3 empty files in /tmp/pyforge-sort-demo)"
          },
          {
            text: "Run a read-only dry-run audit using <code>pathlib</code> to preview destination folders without moving anything.",
            cmd: "python3 -c \"from pathlib import Path; rules={'.csv':'data','.png':'images'}; [print(p.name, '->', rules.get(p.suffix.lower(), 'other') + '/' + p.name) for p in sorted(Path('/tmp/pyforge-sort-demo').iterdir())]\"",
            expect: "Prints each filename mapped to data/, images/, or other/ without modifying disk"
          },
          {
            text: "Clean up the temporary demo folder.",
            cmd: "rm -rf /tmp/pyforge-sort-demo",
            expect: "(silent success; removes /tmp/pyforge-sort-demo)"
          }
        ]
      }
    ],
    task: {
      title: "Collision-Safe File Planner & Markdown Table Generator",
      prompt: "Implement a dry-run file organization planner with collision handling and a clean Markdown table builder.",
      specs: [
        "Define <code>plan_folder_organization(filenames, rules)</code> taking a list of POSIX path strings and a dictionary <code>rules</code> mapping lowercase extensions (such as <code>\".png\"</code>) to folder names.",
        "For each input path in order, look up its lowercased suffix in <code>rules</code> (defaulting to <code>\"other\"</code> if absent) and map it to <code>\"&lt;folder&gt;/&lt;basename&gt;\"</code>.",
        "If that target path was already assigned to an earlier file, append <code>_1</code>, <code>_2</code>, ... right before the original suffix until unique. Return a list of <code>(original_path, target_path)</code> tuples.",
        "Define <code>build_markdown_report(rows, headers)</code> taking a list of row dicts and a list of header column names.",
        "Return a Markdown table string with a header row (<code>| h1 | h2 |</code>), a separator row (<code>| --- | --- |</code>), and one row per dict (missing keys become <code>\"\"</code>)."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        {
          input: "plan_folder_organization(['a/img.png', 'b/img.png'], {'.png': 'images'})",
          output: "[('a/img.png', 'images/img.png'), ('b/img.png', 'images/img_1.png')]"
        }
      ],
      tests: [
        {
          label: "Organizes by case-insensitive suffix and resolves duplicate basenames",
          call: "plan_folder_organization",
          args: [
            ["inbox/plot.PNG", "drafts/plot.PNG", "README", "raw/data.csv"],
            { ".png": "images", ".csv": "data" }
          ],
          expectedReturnPy: "[('inbox/plot.PNG', 'images/plot.PNG'), ('drafts/plot.PNG', 'images/plot_1.PNG'), ('README', 'other/README'), ('raw/data.csv', 'data/data.csv')]"
        },
        {
          label: "Handles collisions on extensionless files cleanly",
          call: "plan_folder_organization",
          args: [["a/LICENSE", "b/LICENSE", "c/LICENSE"], {}],
          expectedReturnPy: "[('a/LICENSE', 'other/LICENSE'), ('b/LICENSE', 'other/LICENSE_1'), ('c/LICENSE', 'other/LICENSE_2')]"
        },
        {
          label: "Formats a Markdown report table with missing-key fallback",
          call: "build_markdown_report",
          args: [
            [{ file: "a.csv", status: "ok" }, { file: "b.png" }],
            ["file", "status"]
          ],
          expectedReturn: "| file | status |\n| --- | --- |\n| a.csv | ok |\n| b.png |  |"
        }
      ],
      astConstraints: [],
      hints: [
        "Use <code>from pathlib import PurePosixPath</code> so <code>p.name</code>, <code>p.stem</code>, and <code>p.suffix</code> work cleanly even for files with no extension.",
        "For the Markdown table, build each row with <code>\"| \" + \" | \".join(cells) + \" |\"</code> and join lines with <code>\"\\n\"</code>."
      ],
      solution: {
        code: "from pathlib import PurePosixPath\n\n\ndef plan_folder_organization(filenames, rules):\n    seen = set()\n    plan = []\n    for src in filenames:\n        p = PurePosixPath(src)\n        folder = rules.get(p.suffix.lower(), \"other\")\n        target = f\"{folder}/{p.name}\"\n        idx = 1\n        while target in seen:\n            target = f\"{folder}/{p.stem}_{idx}{p.suffix}\"\n            idx += 1\n        seen.add(target)\n        plan.append((src, target))\n    return plan\n\n\ndef build_markdown_report(rows, headers):\n    lines = [\n        \"| \" + \" | \".join(str(h) for h in headers) + \" |\",\n        \"| \" + \" | \".join(\"---\" for _ in headers) + \" |\",\n    ]\n    for row in rows:\n        cells = [str(row.get(h, \"\")) for h in headers]\n        lines.append(\"| \" + \" | \".join(cells) + \" |\")\n    return \"\\n\".join(lines)",
        explain: [
          "Generating the move plan as pure data lets you test collision rules thoroughly before calling <code>Path.rename()</code> on real folders."
        ]
      }
    },
    variant: null
  },

  /* ------------------------------------------------------------------ 4.4 */
  {
    id: "s3-4.4",
    chapterId: "track-automation",
    number: "4.4",
    title: "Project: Automated Fetch-Clean-Report Pipeline",
    isMiniProgram: true,
    pin: "Validate HTTP → parse HTML → clean & deduplicate → export CSV + Markdown",
    body: [
      {
        type: "p",
        html: "Real automation tools chain every piece you learned in Track 4 into one resilient pipeline. A scraper should keep running when one page returns HTTP 503, skip malformed records without crashing, deduplicate items that appear on multiple pages, and write clean output files automatically."
      },
      {
        type: "p",
        html: "In this capstone project, your pipeline processes a batch of catalog pages where each product sits inside an HTML <code>&lt;li class=\"item\" data-id=\"...\"&gt;</code> element containing <code>&lt;span class=\"title\"&gt;</code> and <code>&lt;span class=\"price\"&gt;</code>:"
      },
      {
        type: "table",
        headers: ["Stage", "Input", "Output / Guarantee"],
        rows: [
          ["1. Validate", "Simulated HTTP pages (url, status, html)", "Skip status outside 200–299 and record failed_urls"],
          ["2. Parse & clean", "HTML <li class='item'> elements", "Strip currency symbols ($, €) & commas; count invalid rows in skipped_items"],
          ["3. Deduplicate", "Parsed (id, title, price) rows", "Keep the first valid occurrence of each data-id"],
          ["4. Sort & export", "Unique valid rows", "Sort by (price, id); write catalog.csv and report.md"]
        ]
      },
      { type: "break" },
      {
        type: "p",
        html: "Parsing dirty price strings like <code>\" $1,249.50 \"</code> or <code>\"€19.90\"</code> is safest inside a small helper that strips currency symbols, whitespace, and commas, then converts with <code>float()</code> inside <code>try/except ValueError</code>:"
      },
      {
        type: "code",
        code: "def parse_price(raw):\n    cleaned = raw.strip().replace(\",\", \"\").lstrip(\"$€£\")\n    try:\n        val = float(cleaned)\n    except ValueError:\n        return None\n    return val if val >= 0 else None\n\nfor s in [\"$1,249.50\", \" €19.90 \", \"N/A\", \"-5.00\"]:\n    print(f\"{s!r:12} -> {parse_price(s)}\")"
      },
      { type: "break" },
      {
        type: "p",
        html: "Because each product wraps two <code>&lt;span&gt;</code> tags inside one <code>&lt;li&gt;</code> tag, track two pieces of parser state: whether you are inside an item, and which inner field is active."
      },
      {
        type: "p",
        html: "HTML elements can list multiple space-separated class names (such as <code>class=\"item featured\"</code>), so call <code>attr_map.get(\"class\", \"\").split()</code> before testing <code>\"item\" in classes</code>:"
      },
      {
        type: "code",
        code: "from html.parser import HTMLParser\n\nclass TagTrace(HTMLParser):\n    def handle_starttag(self, tag, attrs):\n        m = dict(attrs)\n        classes = m.get(\"class\", \"\").split()\n        if tag == \"li\" and \"item\" in classes:\n            print(\"OPEN item id =\", m.get(\"data-id\"))\n        elif tag == \"span\":\n            print(\"  SPAN field =\", classes)\n\nTagTrace().feed('<li class=\"item\" data-id=\"B2\"><span class=\"title\">Lens</span><span class=\"price\">$15</span></li>')"
      },
      { type: "break" },
      {
        type: "p",
        html: "To pass options like <code>--out-dir</code> from Terminal without editing code each run, Python includes the standard <code>argparse</code> (<em>argument parser</em>) module. It parses command-line flags into named attributes on an object:"
      },
      {
        type: "code",
        code: "import argparse\n\nparser = argparse.ArgumentParser()\nparser.add_argument(\"--out-dir\", default=\"reports\")\nargs = parser.parse_args([\"--out-dir\", \"/tmp/pf-report\"])\nprint(\"Output directory:\", args.out_dir)"
      },
      {
        type: "lab",
        id: "lab-pipeline-local",
        title: "Run Your Pipeline as a Local CLI Tool",
        intro: "Pick your projects folder (for example <code>~/Desktop/Coding</code>; substitute your own folder if different), create <code>pyforge-automation/</code> inside it, and wrap <code>run_pipeline</code> with <code>argparse</code> and polite rate limiting.",
        steps: [
          {
            text: "Create <code>pyforge-automation</code> inside your projects folder, enter it, and save your passing <code>run_pipeline</code> code inside <code>pipeline.py</code>.",
            cmd: "mkdir -p ~/Desktop/Coding/pyforge-automation && cd ~/Desktop/Coding/pyforge-automation && touch pipeline.py",
            expect: "(silent success; creates pipeline.py inside your projects folder)"
          },
          {
            text: "Add an <code>if __name__ == '__main__':</code> block using <code>argparse</code> (<code>--out-dir</code>) that fetches URLs with <code>requests.get(url, headers={'User-Agent': 'PyForgeBot/1.0'}, timeout=10)</code>, pauses <code>time.sleep(1.0)</code> between calls, passes responses into <code>run_pipeline</code>, and run it from that folder.",
            cmd: "~/.venvs/web/bin/python3 pipeline.py --out-dir /tmp/pf-report && ls -l /tmp/pf-report",
            expect: "Prints the pipeline summary dict and creates catalog.csv and report.md in /tmp/pf-report"
          }
        ]
      }
    ],
    task: {
      title: "Build the Fetch-Clean-Report Pipeline",
      prompt: "Parse HTML catalog pages, filter errors and duplicates, sort valid products, and export both a CSV file and a Markdown summary table.",
      specs: [
        "Define <code>run_pipeline(pages, out_csv=\"catalog.csv\", out_md=\"report.md\")</code> where <code>pages</code> is a list of dicts <code>{\"url\": str, \"status\": int, \"html\": str}</code>.",
        "For any page whose <code>status</code> is outside <code>200..299</code>, skip its HTML and append its <code>url</code> to <code>failed_urls</code>.",
        "On healthy pages, parse every <code>&lt;li class=\"item\" data-id=\"...\"&gt;</code> block containing <code>&lt;span class=\"title\"&gt;</code> and <code>&lt;span class=\"price\"&gt;</code>.",
        "Clean prices by stripping spaces, commas, and leading <code>$</code>, <code>€</code>, or <code>£</code> before converting to <code>float</code>; reject negative prices, non-numeric prices, missing ids, or empty titles, counting each rejected item in <code>skipped_items</code>.",
        "Deduplicate by <code>data-id</code> keeping the first valid item; sort surviving items by <code>(price, id)</code> ascending.",
        "Write <code>out_csv</code> with headers <code>id,title,price</code> and <code>out_md</code> as a Markdown table with the same columns, formatting every price to 2 decimal places.",
        "Return <code>{\"saved\": int, \"skipped_items\": int, \"failed_urls\": list[str], \"avg_price\": float}</code> with <code>avg_price</code> rounded to 2 decimals (or <code>0.0</code> if no items are saved)."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        {
          kind: "contract",
          input: 'run_pipeline(pages, out_csv="catalog.csv", out_md="report.md")',
          output: '{"saved": int, "skipped_items": int, "failed_urls": [str, ...], "avg_price": float}\n(also writes out_csv and out_md)'
        }
      ],
      tests: [
        {
          label: "Handles HTTP failures, dirty prices, duplicates, and exports sorted CSV + Markdown",
          testCode: "pages = [\n    {\n        'url': 'https://shop.test/p1',\n        'status': 200,\n        'html': (\n            '<ul>'\n            '<li class=\"item\" data-id=\"B2\"><span class=\"title\">  Lens Cap </span><span class=\"price\">$15.00</span></li>'\n            '<li class=\"item\" data-id=\"A1\"><span class=\"title\">Tripod</span><span class=\"price\">€1,100.00</span></li>'\n            '<li class=\"item\" data-id=\"BAD\"><span class=\"title\">Broken</span><span class=\"price\">N/A</span></li>'\n            '</ul>'\n        ),\n    },\n    {'url': 'https://shop.test/p2', 'status': 503, 'html': ''},\n    {\n        'url': 'https://shop.test/p3',\n        'status': 200,\n        'html': (\n            '<ul>'\n            '<li class=\"item\" data-id=\"B2\"><span class=\"title\">Lens Cap Dup</span><span class=\"price\">$12.00</span></li>'\n            '<li class=\"item\" data-id=\"A2\"><span class=\"title\">Filter</span><span class=\"price\">$15.00</span></li>'\n            '</ul>'\n        ),\n    },\n]\nsummary = run_pipeline(pages, out_csv='out.csv', out_md='out.md')\nwith open('out.csv', encoding='utf-8') as f: csv_txt = f.read().strip().replace('\\r\\n', '\\n')\nwith open('out.md', encoding='utf-8') as f: md_txt = f.read().strip()\nexp_csv = 'id,title,price\\nA2,Filter,15.00\\nB2,Lens Cap,15.00\\nA1,Tripod,1100.00'\nexp_md = '| id | title | price |\\n| --- | --- | --- |\\n| A2 | Filter | 15.00 |\\n| B2 | Lens Cap | 15.00 |\\n| A1 | Tripod | 1100.00 |'\n_result = (summary, csv_txt == exp_csv, md_txt == exp_md)\nif csv_txt != exp_csv: _fail_reason = f'CSV mismatch:\\n{csv_txt}'\nelif md_txt != exp_md: _fail_reason = f'Markdown mismatch:\\n{md_txt}'",
          expectedReturnPy: "({'saved': 3, 'skipped_items': 1, 'failed_urls': ['https://shop.test/p2'], 'avg_price': 376.67}, True, True)"
        },
        {
          label: "Handles all-failed pages cleanly with 0.0 avg_price",
          testCode: "summary = run_pipeline([{'url': 'https://x.test/1', 'status': 404, 'html': ''}], 'e.csv', 'e.md')\nwith open('e.csv', encoding='utf-8') as f: csv_txt = f.read().strip()\n_result = (summary, csv_txt)\n",
          expectedReturnPy: "({'saved': 0, 'skipped_items': 0, 'failed_urls': ['https://x.test/1'], 'avg_price': 0.0}, 'id,title,price')"
        }
      ],
      astConstraints: [],
      hints: [
        "Step 1 — In your <code>HTMLParser</code> subclass, track <code>self._in_item</code>, <code>self._item_id</code>, <code>self._field</code> (<code>\"title\"</code> or <code>\"price\"</code>), and separate chunk lists <code>self._title</code> and <code>self._price</code>; emit a raw tuple when <code>&lt;/li&gt;</code> closes.",
        "Step 2 — Skip pages where <code>not (200 &lt;= status &lt;= 299)</code> (appending <code>url</code> to <code>failed_urls</code>). On healthy pages, validate each item's id, title, and parsed price (incrementing <code>skipped_items</code> on bad rows) and deduplicate with a <code>seen_ids</code> set.",
        "Step 3 — Sort surviving tuples with <code>records.sort(key=lambda r: (r[2], r[0]))</code> and write <code>out_csv</code> using <code>csv.writer(f, lineterminator=\"\\n\")</code> so line endings stay consistent across platforms.",
        "Step 4 — Write <code>out_md</code> with header <code>| id | title | price |</code>, separator <code>| --- | --- | --- |</code>, and one formatted line per record; guard <code>avg_price = 0.0</code> when <code>records</code> is empty."
      ],
      solution: {
        code: "import csv\nfrom html.parser import HTMLParser\n\n\nclass _CatalogParser(HTMLParser):\n    def __init__(self):\n        super().__init__()\n        self.raw_items = []\n        self._in_item = False\n        self._item_id = \"\"\n        self._field = None\n        self._title = []\n        self._price = []\n\n    def handle_starttag(self, tag, attrs):\n        attr_map = dict(attrs)\n        classes = attr_map.get(\"class\", \"\").split()\n        if tag.lower() == \"li\" and \"item\" in classes:\n            self._in_item = True\n            self._item_id = attr_map.get(\"data-id\", \"\").strip()\n            self._title = []\n            self._price = []\n            self._field = None\n        elif self._in_item and tag.lower() == \"span\":\n            if \"title\" in classes:\n                self._field = \"title\"\n            elif \"price\" in classes:\n                self._field = \"price\"\n\n    def handle_data(self, data):\n        if self._in_item and self._field == \"title\":\n            self._title.append(data)\n        elif self._in_item and self._field == \"price\":\n            self._price.append(data)\n\n    def handle_endtag(self, tag):\n        if tag.lower() == \"span\" and self._in_item:\n            self._field = None\n        elif tag.lower() == \"li\" and self._in_item:\n            self.raw_items.append((\n                self._item_id,\n                \" \".join(\"\".join(self._title).split()),\n                \"\".join(self._price).strip(),\n            ))\n            self._in_item = False\n\n\ndef _parse_price(raw):\n    cleaned = raw.strip().replace(\",\", \"\").lstrip(\"$€£\")\n    try:\n        val = float(cleaned)\n    except ValueError:\n        return None\n    return val if val >= 0 else None\n\n\ndef run_pipeline(pages, out_csv=\"catalog.csv\", out_md=\"report.md\"):\n    failed_urls = []\n    skipped_items = 0\n    seen_ids = set()\n    records = []\n\n    for page in pages:\n        status = page.get(\"status\", 0)\n        if not (200 <= status <= 299):\n            failed_urls.append(page.get(\"url\", \"\"))\n            continue\n        parser = _CatalogParser()\n        parser.feed(page.get(\"html\", \"\"))\n        for item_id, title, raw_price in parser.raw_items:\n            price = _parse_price(raw_price)\n            if not item_id or not title or price is None:\n                skipped_items += 1\n                continue\n            if item_id in seen_ids:\n                continue\n            seen_ids.add(item_id)\n            records.append((item_id, title, price))\n\n    records.sort(key=lambda r: (r[2], r[0]))\n\n    with open(out_csv, \"w\", encoding=\"utf-8\", newline=\"\") as f:\n        writer = csv.writer(f, lineterminator=\"\\n\")\n        writer.writerow([\"id\", \"title\", \"price\"])\n        for item_id, title, price in records:\n            writer.writerow([item_id, title, f\"{price:.2f}\"])\n\n    md_lines = [\n        \"| id | title | price |\",\n        \"| --- | --- | --- |\",\n    ]\n    for item_id, title, price in records:\n        md_lines.append(f\"| {item_id} | {title} | {price:.2f} |\")\n    with open(out_md, \"w\", encoding=\"utf-8\") as f:\n        f.write(\"\\n\".join(md_lines) + \"\\n\")\n\n    avg_price = round(sum(r[2] for r in records) / len(records), 2) if records else 0.0\n    return {\n        \"saved\": len(records),\n        \"skipped_items\": skipped_items,\n        \"failed_urls\": failed_urls,\n        \"avg_price\": avg_price,\n    }",
        explain: [
          "Isolating HTTP validation, HTML extraction, price normalization, deduplication, and file output makes each stage easy to test and extend."
        ]
      },
      openExploration: {
        title: "Open Exploration — No Single Right Answer",
        intro: "Take your local pipeline further on real public feeds or datasets:",
        prompts: [
          "Add automatic retry with exponential backoff (wait 1 s, 2 s, 4 s) specifically for HTTP <code>429</code> and <code>503</code> responses while still failing fast on <code>404</code>.",
          "Save seen <code>data-id</code> values into a local <code>seen.json</code> file between runs so your script prints only newly added items each day.",
          "Write a small change-detector that compares today's CSV against yesterday's CSV and highlights any item whose price dropped by more than 10%."
        ]
      }
    },
    variant: null
  }
];
