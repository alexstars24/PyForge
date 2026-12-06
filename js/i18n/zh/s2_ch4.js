/* Stage 2 · 第 4 章：模块、终端、venv 与 pytest（s2-4.1 至 s2-4.7） */

export const ZH_S2_CH4 = {
  /* ------------------------------------------------------------------ 4.1 */
  "s2-4.1": {
    title: "模块、import 与 sys.path",
    pin: "<code>import mod</code> · <code>from mod import fn</code> · <code>import mod as m</code> · <code>sys.path</code>",
    body: {
      0: "把 500 行物理公式、文件解析和绘图代码全塞进同一个文件里，既难阅读，也难复用。在 Python 中，每个 <code>.py</code> 文件天然就是一个<strong>模块</strong>（module），里面的函数和常量都可以被其他文件用 <code>import</code> 载入。",
      1: "当 Python 执行 <code>import units</code> 时，会按顺序搜索 <code>sys.path</code> 中的文件夹（<code>sys</code> 是 <em>system</em> 的缩写，意为系统）。它会先检查当前脚本所在的文件夹，再检查内置的<strong>标准库</strong>（standard library，如 <code>math</code> 和 <code>csv</code>），最后检查已安装的<strong>第三方包</strong>（third-party packages，如 <code>numpy</code>）。",
      2: "找到之后，Python 会把 <code>units.py</code> 从上到下执行一次，把得到的模块对象缓存在 <code>sys.modules</code> 中，并在当前文件里绑定名字 <code>units</code>：",
      5: "下面三种导入写法基本覆盖了日常所有场景：",
      6: {
        headers: ["语法", "调用方式", "什么时候优先用"],
        rows: [
          ["import units", "units.au_to_km(1)", "默认首选：一眼就能看出每个名字属于哪个模块"],
          ["from units import au_to_km", "au_to_km(1)", "需要频繁调用其中一两个辅助函数时"],
          ["import numpy as np", "np.linspace(0, 1, 5)", "库名较长且有通用简短别名时"]
        ]
      },
      8: "多文件项目要避开两个常见坑。第一，千万不要把自己的文件命名成标准库模块的名字（例如 <code>random.py</code> 或 <code>math.py</code>）——因为脚本所在文件夹排在 <code>sys.path</code> 最前面，你自己的文件会把真正的标准库遮蔽掉。",
      9: "第二，尽量不要写 <code>from mod import *</code>，它会把模块里的全部名字一股脑倒进当前文件，出了 bug 很难追踪来源：",
      12: "追踪一下同一个模块被导入两次时，<code>sys.modules</code> 缓存的行为：",
      13: {
        question: "这段代码会打印什么？",
        options: ["loaded\n1", "loaded\nloaded\n1", "1", "报错（Error）"],
        explanation: "Python 只在第一次 <code>import</code> 时执行 <code>counter.py</code>，并把它缓存在 <code>sys.modules</code> 里；第二次导入会直接复用已缓存的模块对象。"
      }
    },
    task: {
      title: "使用本地物理模块",
      prompt: "脚本旁边预置了一个配套模块 <code>astro_math.py</code>。请导入其中的辅助函数，生成格式化的行星摘要信息。",
      specs: [
        "先查看下方预置的 <code>astro_math.py</code>，确认它导出的函数名和参数列表。",
        "定义 <code>planet_summary(name, mass_kg, radius_m, a_au)</code>，返回 <code>\"&lt;name&gt;: v_esc=&lt;v&gt; km/s, T=&lt;T&gt; yr\"</code>，两个数值均保留 2 位小数。",
        "直接调用 <code>astro_math</code> 里的函数计算这两个数值，不要重新手写公式。"
      ],
      hints: [
        "先写 <code>import astro_math</code>，再分别调用 <code>astro_math.escape_speed_kms(mass_kg, radius_m)</code> 和 <code>astro_math.orbital_period_yr(a_au)</code>。"
      ],
      explain: [
        "把物理公式单独放进 <code>astro_math.py</code> 后，多个脚本就能共享同一份经过测试的实现。"
      ],
      testLabels: [
        "导入 astro_math 并格式化地球摘要",
        "使用火星参数正确计算"
      ]
    }
  },

  /* ------------------------------------------------------------------ 4.2 */
  "s2-4.2": {
    title: "__name__ == \"__main__\" 与包结构",
    pin: "<code>if __name__ == \"__main__\":</code> · <code>pkg/__init__.py</code> · <code>from pkg.mod import fn</code>",
    body: {
      0: "因为 <code>import</code> 会执行模块里的顶层代码，如果你在 <code>converter.py</code> 底部留了几行测试用的 <code>print()</code>，以后每当别的文件导入它时，屏幕都会冒出意料之外的输出。",
      1: "Python 会自动为每个文件设置一个名为 <code>__name__</code> 的变量。直接运行文件时，<code>__name__</code> 的值是 <code>\"__main__\"</code>；被其他文件导入时，<code>__name__</code> 则是该模块的文件名：",
      4: "把脚本的运行入口放进 <code>if __name__ == \"__main__\":</code> 里，就能让同一个文件兼顾两种角色：既能当作命令行脚本直接运行，又能当作安静的库文件被测试代码安全导入。",
      5: "当项目包含多个模块时，可以把相关的文件放进同一个文件夹组成<strong>包</strong>（package，通常会包含一个 <code>__init__.py</code> 文件）。导入语句里的点号与文件夹层级一一对应：",
      8: "追踪一下当别的文件执行 <code>import toolkit</code> 时会打印什么：",
      9: {
        question: "如果 toolkit.py 被另一个文件导入，会打印什么？",
        options: ["A", "A\nB", "B", "（无输出）"],
        explanation: "<code>print(\"A\")</code> 是未加保护的顶层代码，导入时会直接执行。在 <code>toolkit.py</code> 内部，此时的 <code>__name__</code> 是 <code>\"toolkit\"</code>，所以 <code>print(\"B\")</code> 会被跳过。"
      }
    },
    task: {
      title: "双用途模块",
      prompt: "编写一个文件：被其他脚本导入时只安静地提供 <code>celsius_to_kelvin(c)</code> 函数，不打印任何内容；直接运行时才打印一行演示结果。",
      specs: [
        "定义 <code>celsius_to_kelvin(c)</code>，返回 <code>c + 273.15</code>。",
        "直接运行本文件时，打印 <code>25 C = 298.15 K</code>。",
        "被其他脚本作为模块导入时，不产生任何打印输出，同时正常导出 <code>celsius_to_kelvin</code>。"
      ],
      hints: [
        "把 <code>print(...)</code> 放进文件底部的 <code>if __name__ == \"__main__\":</code> 代码块中。"
      ],
      explain: [
        "用 <code>__name__ == \"__main__\"</code> 保护入口代码，可以避免模块被导入时产生多余的副作用。"
      ],
      testLabels: [
        "直接运行时打印演示输出",
        "作为模块导入时无标准输出且正确导出函数"
      ]
    }
  },

  /* ------------------------------------------------------------------ 4.3 */
  "s2-4.3": {
    title: "终端（Terminal）与 $PATH",
    pin: "<code>pwd</code> · <code>ls</code> · <code>cd folder</code> · <code>which python3</code> · <code>echo $PATH</code>",
    body: {
      0: "在自己电脑上运行 Python 脚本通常要在 <strong>Terminal</strong>（终端）里进行——它是一个纯文本界面，你通过输入命令来操作系统，而不是在 Finder 里点图标。负责读取并执行这些命令的程序叫作 <strong>shell</strong>（macOS 默认使用 <code>zsh</code>）。",
      1: "日常目录切换主要靠下面四条命令，另外一条命令可以查看 shell 实际会运行哪个程序文件（<strong>可执行文件</strong>，executable）：",
      2: {
        headers: ["命令", "英文全称", "作用"],
        rows: [
          ["pwd", "print working directory（打印工作目录）", "打印当前所在文件夹的完整路径"],
          ["ls", "list（列出）", "列出当前文件夹中的文件和子文件夹"],
          ["cd folder / cd ..", "change directory（切换目录）", "进入指定子文件夹 / 返回上一级文件夹"],
          ["mkdir / rm", "make directory / remove（新建目录 / 删除）", "新建文件夹 / 删除文件或文件夹"],
          ["which python3", "locate command（定位命令）", "显示 shell 实际会执行的精确可执行文件路径"]
        ]
      },
      4: "当你输入 <code>python3 script.py</code> 时，shell 是怎么知道 <code>python3</code> 藏在硬盘哪个位置里的？它会读取一个名为 <strong><code>PATH</code></strong> 的<strong>环境变量</strong>（environment variable，即带名字的 shell 配置项）——里面保存着用冒号分隔的一串文件夹路径。",
      5: "shell 会严格按照从左到右的顺序依次搜索这些文件夹，找到第一个同名的可执行文件就立刻运行。用 Python 可以把这套查找规则写得清清楚楚：",
      8: "在自己的 Terminal 里试试下面这四条只读命令，查看你电脑上真实的工作目录和 <code>$PATH</code>：",
      9: {
        title: "查看你的 Shell 与 $PATH",
        intro: "打开 macOS 的 Terminal，依次运行下面每条命令，把输出和预期格式对照一下。",
        steps: [
          {
            text: "打印你当前所在的工作文件夹。",
            expect: "/Users/<your-username>（或 Terminal 打开时所在的文件夹）"
          },
          {
            text: "查看 shell 最先找到的是哪个 <code>python3</code> 可执行文件，并确认它的版本号。",
            expect: "类似 /Library/Frameworks/Python.framework/.../python3 或 /opt/homebrew/bin/python3 的路径，紧接着是 Python 3.x.y"
          },
          {
            text: "打印 shell 的 <code>$PATH</code> 搜索列表（按冒号分隔、从左到右查找的文件夹）。",
            expect: "用冒号分隔的文件夹列表，例如 /opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin"
          }
        ]
      }
    },
    task: {
      title: "实现 $PATH 命令解析器",
      prompt: "用 Python 实现 shell 从左到右搜索 <code>$PATH</code> 的命令查找算法。",
      specs: [
        "定义 <code>resolve_cmd(cmd, path_dirs, dir_contents)</code>。",
        "<code>path_dirs</code> 是按搜索顺序排列的目录路径列表；<code>dir_contents</code> 是将目录路径映射到该目录下可执行文件集合的字典。",
        "找到 <code>path_dirs</code> 中第一个包含 <code>cmd</code> 的目录并返回 <code>\"&lt;dir&gt;/&lt;cmd&gt;\"</code>；如果所有目录都没有找到，则返回 <code>None</code>（若某个目录不在 <code>dir_contents</code> 中，也不要报错崩溃）。"
      ],
      hints: [
        "用 <code>for d in path_dirs:</code> 依次遍历，再判断 <code>if cmd in dir_contents.get(d, ()):</code>。"
      ],
      explain: [
        "从左到右顺序扫描正是虚拟环境生效的原因：只要把虚拟环境的目录插到 <code>$PATH</code> 最前面，就会优先选中它而不是系统自带的 Python。"
      ],
      testLabels: [
        "优先选择排在前面的目录",
        "跳过 dir_contents 中缺失的目录",
        "找不到命令时返回 None"
      ]
    }
  },

  /* ------------------------------------------------------------------ 4.4 */
  "s2-4.4": {
    title: "虚拟环境（venv）与 pip",
    pin: "<code>python3 -m venv &lt;dir&gt;</code> · <code>source &lt;dir&gt;/bin/activate</code> · <code>pip install</code>",
    body: {
      0: "如果把所有第三方库都装进同一个全局 Python 目录里，不同项目迟早会打架：项目 A 需要某个库的 v1 版本，而项目 B 需要 v2 版本。",
      1: "<strong>虚拟环境</strong>（virtual environment，<code>venv</code>）能把这个问题隔离干净。本质上它只是一个普通文件夹，里面放着指向 Python 解释器的轻量链接，以及一套独立的 <code>site-packages/</code> 库目录。激活虚拟环境时，shell 会把它的 <code>bin/</code> 目录插入 <code>$PATH</code> 的最前面：",
      2: {
        headers: ["命令", "作用"],
        rows: [
          ["python3 -m venv myenv", "创建一个名为 myenv/ 的独立虚拟环境文件夹"],
          ["source myenv/bin/activate", "把 myenv/bin 放到 $PATH 最前面，让 python3 和 pip 都指向 myenv"],
          ["pip install pytest", "调用 pip（Python 的包安装器）从 PyPI（Python Package Index）下载安装库"],
          ["pip freeze > requirements.txt", "将当前已安装的精确版本号导出到文本文件（> 表示输出重定向）"],
          ["deactivate", "退出虚拟环境，恢复 shell 原来的 $PATH"]
        ]
      },
      4: "检验一下你是否理解了激活虚拟环境为何会改变 <code>python3</code> 的指向：",
      5: {
        question: "为什么执行 `source myenv/bin/activate` 会让 `python3` 改用这个虚拟环境？",
        options: [
          "它把 myenv/bin 插到 $PATH 最前面，使 shell 先找到 myenv 里的 python3",
          "它会临时删除系统自带的 Python",
          "它会把整块硬盘里的文件都复制到 myenv",
          "它每次运行脚本都需要联网"
        ],
        explanation: "因为 shell 按从左到右的顺序查找 <code>$PATH</code>，把 <code>myenv/bin</code> 放到最前面后，<code>python3</code> 和 <code>pip</code> 都会被导向这个隔离文件夹。"
      },
      7: "在 Terminal 里动手走一遍创建、激活、查看并清理小型练习环境的完整流程（<code>&amp;&amp;</code> 表示只有前一条命令成功时才继续执行下一条）：",
      8: {
        title: "创建并检查一个临时 venv",
        intro: "为单个项目在目录内建一个 <code>.venv</code> 是常见做法，而下面这个演示目录做完就可以直接删除。对于多个项目共用的长期环境，可以把它们集中存放在项目目录之外的统一文件夹（例如 <code>~/.venvs/&lt;name&gt;</code>），并在 VS Code 中通过 <strong>Python: Select Interpreter</strong> 为每个项目选中对应环境。",
        steps: [
          {
            text: "在 <code>/tmp/pyforge-demo-venv</code> 创建一个用完即删的临时虚拟环境。",
            expect: "（无输出即成功；创建了 /tmp/pyforge-demo-venv/ 目录）"
          },
          {
            text: "激活这个环境并运行 <code>which python3</code>，验证 <code>$PATH</code> 已发生变化。",
            expect: "/tmp/pyforge-demo-venv/bin/python3（同时终端提示符前会出现 (pyforge-demo-venv)）"
          },
          {
            text: "查看这个全新环境中已安装的包，随后退出环境并删除临时文件夹。",
            expect: "只显示 pip（说明是干净的隔离环境），随后恢复正常的终端提示符"
          }
        ]
      }
    },
    task: {
      title: "解析并比对 requirements.txt",
      prompt: "为 <code>pip freeze</code> 生成的标准 <code>requirements.txt</code> 文件编写解析器和版本差异检查器。",
      specs: [
        "定义 <code>parse_requirements(text)</code>，逐行读取 <code>requirements.txt</code> 字符串，忽略空行和以 <code>#</code> 开头的注释行。",
        "解析 <code>package==version</code> 格式的行，去除两端空白后返回 <code>{package_lower: version}</code>（包名统一转小写）。",
        "定义 <code>version_mismatches(required_text, installed_text)</code>，返回排好序的小写包名列表，包含 <code>required_text</code> 中所有在 <code>installed_text</code> 里缺失或版本号不一致的包。"
      ],
      hints: [
        "对每一条非注释行，用 <code>line.split(\"==\", 1)</code> 按 <code>\"==\"</code> 切分包名与版本。",
        "在 <code>version_mismatches</code> 中先解析两份文本，再筛出 <code>req</code> 里满足 <code>inst.get(pkg) != ver</code> 的所有 <code>pkg</code>。"
      ],
      explain: [
        "将 <code>requirements.txt</code> 中锁定的版本号与当前环境逐一比对，可以在代码因版本漂移出错前提前发现差异。"
      ],
      testLabels: [
        "解析依赖文件并忽略注释和空行",
        "找出缺失和版本不匹配的包",
        "环境完全匹配时返回空列表"
      ]
    }
  },

  /* ------------------------------------------------------------------ 4.5 */
  "s2-4.5": {
    title: "VS Code 断点调试器",
    pin: "断点暂停实时运行 · <code>Step Over (F10)</code> · <code>Step Into (F11)</code> · 检查 Call Stack",
    body: {
      0: "靠临时加 <code>print()</code> 来排错，你得反复改代码、重运行、猜哪个变量出了问题，修完还得把打印语句全删掉。当 bug 藏在循环或嵌套函数调用里时，这种盲猜效率很低。",
      1: "<strong>断点调试器</strong>（breakpoint debugger）可以直接把 Python 暂停在你指定的某一行——就像 PyForge 的<strong>单步（Step）</strong>按钮一样——让你在不改动代码的前提下，直接查看每一个局部变量和当前的<strong>调用栈</strong>（call stack，即当前一层层活跃的函数调用链）：",
      2: {
        headers: ["调试器控制", "作用"],
        rows: [
          ["Continue (F5)", "恢复正常运行，直到碰到下一个断点"],
          ["Step Over (F10)", "把当前行当作一步执行完，不进入被调用的辅助函数内部"],
          ["Step Into (F11)", "跳进当前行正在调用的函数内部"],
          ["Step Out (Shift+F11)", "跑完当前函数的剩余部分，返回到它的调用处"]
        ]
      },
      4: "测一下你能否选出合适粒度的单步按钮：",
      5: {
        question: "程序暂停在 `y = compute(x)` 这一行，你确信 `compute()` 本身没有 bug，想直接推进到 `z = format_out(y)`。应该按哪个按钮？",
        options: ["Step Over", "Step Into", "Step Out", "Restart"],
        explanation: "<strong>Step Over</strong> 会把 <code>compute(x)</code> 完整执行完，直接暂停在 <code>z = format_out(y)</code>；而 <strong>Step Into</strong> 会跳进 <code>compute</code> 函数内部的第一行。"
      },
      7: {
        title: "在 VS Code 中暂停并检查循环",
        intro: "在本机工作区的任意小脚本上，练习在 VS Code 里设置真正的断点。",
        steps: [
          {
            text: "创建一个包含简短循环的临时文件 <code>debug_demo.py</code>，并用 VS Code 打开它。",
            expect: "在 VS Code 中打开 /tmp/debug_demo.py"
          },
          {
            text: "点击第 3 行（<code>total += x</code>）行号左侧的空白边栏打上一个红色断点圆点，再点击右上角播放按钮旁的下拉菜单，选择 <strong>Python Debugger: Debug Python File</strong>。",
            expect: "程序暂停在第 3 行；左侧 Variables 面板显示 x = 2 且 total = 0"
          },
          {
            text: "连续按两次 <strong>Continue (F5)</strong>，观察每轮循环中 <code>x</code> 和 <code>total</code> 的实时更新，完成后删掉这个临时文件。",
            expect: "不用写一行 print()，就能看到 total 依次变化为 0 -> 2 -> 6 -> 12"
          }
        ]
      }
    },
    task: {
      title: "追踪并修复两个隐蔽的循环 Bug",
      prompt: "编辑器里的起始代码本意是计算长度为 <code>k</code> 的连续滑动窗口平均值，但里面藏着两个隐蔽的 bug。请点击<strong>单步（Step）</strong>（就像用调试器一样）逐行观察变量值，再把两处 bug 都修好。",
      specs: [
        "<code>moving_average(values, k)</code> 返回每个长度为 <code>k</code> 的连续窗口的平均值列表，每个平均值四舍五入保留 2 位小数。",
        "若 <code>k &lt;= 0</code> 或 <code>k &gt; len(values)</code>，抛出 <code>ValueError</code>。",
        "对于长度为 <code>n</code> 的列表，结果列表的长度必须为 <code>n - k + 1</code>。"
      ],
      hints: [
        "Bug 1（差一错误）：<code>range(len(values) - k)</code> 少算了最后一个窗口，应改为 <code>len(values) - k + 1</code>。",
        "Bug 2（分母写错）：应该用 <code>sum(window)</code> 除以 <code>k</code>，而不是除以 <code>len(values)</code>。"
      ],
      explain: [
        "单步追踪一次调用，就能立刻看清漏掉最后一个窗口和除数用错这两个问题。"
      ],
      testLabels: [
        "窗口大小为 2 时包含最后一个窗口",
        "窗口大小等于列表总长度",
        "非法 k 抛出 ValueError"
      ]
    }
  },

  /* ------------------------------------------------------------------ 4.6 */
  "s2-4.6": {
    title: "用 pytest 编写测试套件",
    pin: "<code>pytest</code> 自动发现 <code>test_*.py</code> · <code>def test_*(): assert ...</code> · <code>pytest.raises(ValueError)</code>",
    body: {
      0: "在第 3 章里，你用 <code>assert</code> 写了 <code>test_*()</code> 测试函数并手动逐个调用。可一旦项目增长到十个模块，手动调用每个测试——而且碰到第一个失败就整个中断——会非常麻烦。",
      1: "<code>pytest</code> 是 Python 社区标准的测试运行器。在 Terminal 里运行 <code>pytest</code> 时，它会自动扫描所有 <code>test_*.py</code> 文件，把每个 <code>test_*()</code> 函数放进 <code>try/except</code> 中依次执行，捕获失败而不中断后续测试，最后打印完整的汇总报告：",
      4: "在本机的 <code>pytest</code> 测试文件里，验证函数是否按预期抛出异常只需要一行清爽的上下文语句：<code>with pytest.raises(ValueError): gravity_force(-1, 1, 1)</code>。注意测试运行器会区分两类失败：断言未通过（<code>AssertionError</code>）与程序意外崩溃（例如 <code>ZeroDivisionError</code>）。",
      5: {
        title: "在真实测试文件上运行 pytest",
        intro: "在 <code>/tmp/</code> 下建一个临时虚拟环境来体验 <code>pytest</code>，完成后一并清理，不在本机留下残留。",
        steps: [
          {
            text: "创建一个临时虚拟环境，并在其中安装 <code>pytest</code>。",
            expect: "Successfully installed ... pytest-..."
          },
          {
            text: "创建一个包含两个测试函数的临时测试文件（之后可以试着把 <code>== 3</code> 改成 <code>== 4</code>，看看 pytest 报出的失败对比信息）。",
            expect: "创建了 /tmp/test_demo_pf.py"
          },
          {
            text: "使用临时环境中的 Python 在该文件上运行 <code>pytest</code>。",
            expect: "2 passed in 0.0Xs"
          },
          {
            text: "删除临时测试文件和临时虚拟环境。",
            expect: "（临时文件已删除）"
          }
        ]
      }
    },
    task: {
      title: "构建迷你 pytest 运行器",
      prompt: "编写 <code>run_suite(test_funcs)</code>，依次执行一组无参数测试函数，并把每个测试的结果分类汇总。",
      specs: [
        "按顺序调用 <code>test_funcs</code> 中的每个函数，不能让单个测试的失败中断后面的测试。",
        "返回字典 <code>{\"passed\": [...], \"failed\": [...], \"errors\": [...]}</code>，按执行顺序保存每个函数的 <code>__name__</code> 字符串。",
        "抛出 <code>AssertionError</code> 的函数放入 <code>\"failed\"</code>，抛出其他任何 <code>Exception</code> 的函数放入 <code>\"errors\"</code>，正常返回的函数放入 <code>\"passed\"</code>。"
      ],
      hints: [
        "先初始化 <code>report = {\"passed\": [], \"failed\": [], \"errors\": []}</code>，再把每次 <code>fn()</code> 调用包在各自的 <code>try / except</code> 里。",
        "把 <code>except AssertionError:</code> 写在 <code>except Exception:</code> 前面（因为 <code>AssertionError</code> 是 <code>Exception</code> 的子类），然后把 <code>fn.__name__</code> 追加进对应的列表。"
      ],
      explain: [
        "把 <code>AssertionError</code> 和其他异常分开记录，正好对应了 <code>pytest</code> 区分测试断言失败与运行时崩溃的做法。"
      ],
      testLabels: [
        "准确区分通过、断言失败与意外报错",
        "空测试套件返回空列表"
      ]
    }
  },

  /* ------------------------------------------------------------------ 4.7 */
  "s2-4.7": {
    title: "第 4 章复习",
    body: {},
    task: {
      title: "导入、校验并保护指标统计脚本",
      prompt: "从预置包 <code>metrics/calc.py</code> 中导入辅助函数，导出一个在被导入时保持安静的汇总函数，并仅在直接运行时打印演示报告。",
      specs: [
        "查看预置的 <code>metrics/calc.py</code>（内含 <code>mean(xs)</code> 和 <code>spread(xs)</code>）。",
        "定义 <code>report_line(label, values)</code>：当 <code>values</code> 为空时抛出 <code>ValueError</code>，否则返回 <code>\"&lt;label&gt;: mean=&lt;m&gt;, spread=&lt;s&gt;\"</code>，两个数值均保留 2 位小数。",
        "仅在直接运行本脚本时（被导入时不执行），打印 <code>report_line(\"Lab\", [10, 14, 16])</code>。"
      ],
      hints: [
        "使用 <code>from metrics.calc import mean, spread</code> 导入所需函数。",
        "把演示用的 <code>print(...)</code> 放进 <code>if __name__ == \"__main__\":</code> 保护块中。"
      ],
      explain: [
        "把包导入、输入校验和 <code>__main__</code> 入口保护结合起来，就能写出整洁且易于测试的多文件脚本。"
      ],
      testLabels: [
        "直接运行时打印预期报告行",
        "作为模块导入时无输出且拒绝空数据"
      ]
    }
  }
};
