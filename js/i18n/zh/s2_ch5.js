/* Stage 2 · 第 5 章：从第一性原理理解 Git 与 GitHub（s2-5.1 至 s2-5.5） */

export const ZH_S2_CH5 = {
  /* ------------------------------------------------------------------ 5.1 */
  "s2-5.1": {
    title: "Git 的工作原理：三大区域与快照",
    pin: "<code>git status</code> · <code>git add file</code> · <code>git commit -m \"msg\"</code> · <code>git log --oneline</code>",
    body: {
      0: "靠手动复制出 <code>orbit_v2_final.py</code> 这样的备份文件，项目稍微一大就会失控。<strong>Git</strong> 是一个<strong>版本控制</strong>（version control）工具，它记录整个项目文件夹（称为<strong>仓库</strong>，repository，简称 <strong>repo</strong>）的完整历史，让你可以放心试验、对比修改，并在改坏时干净地撤回。",
      1: "在底层，Git 的每一次<strong>提交</strong>（commit）都会把所有受跟踪的文件存成一份不可变的<strong>快照</strong>（snapshot），用一个根据内容算出的唯一<strong>哈希 ID</strong>（hash ID，相当于内容指纹）来标识，并指向上一次父提交。文件会在三个区域之间流转：",
      2: {
        headers: ["区域", "存放内容", "推进到下一区域的操作"],
        rows: [
          ["1. 工作区（Working Tree）", "硬盘上你在 VS Code 里直接编辑的实时文件", "正常编辑文件"],
          ["2. 暂存区（Staging Area / Index）", "准备打包进下一次快照的精确草稿", "git add file.py"],
          ["3. 仓库历史（Repository History）", "保存在 .git/ 里的永久快照链", "git commit -m \"...\""]
        ]
      },
      4: "暂存区的作用，是让你把互不相干的改动拆成独立的提交。比如你同时修了 <code>orbit.py</code> 里的数学 bug，又顺手调了 <code>plot.py</code> 的配色：只需执行 <code>git add orbit.py</code> 再提交，就能只记录修 bug 的改动，同时让 <code>plot.py</code> 继续留在工作区里等待下次提交。",
      5: "<code>git status</code> 会把工作区和暂存区对比，再把暂存区和最近一次提交对比，让你随时看清哪些文件已暂存、哪些文件被修改：",
      8: "追踪一下如果先把文件暂存、在提交前又继续修改它，会发生什么：",
      9: {
        question: "你先把 main.py（v2）加入暂存区，接着又把 main.py 改成了 v3，没有再次暂存就直接执行 `git commit -m \"update\"`。最终提交的是哪个版本？",
        options: [
          "v2（暂存区里的版本）",
          "v3（硬盘上最新的版本）",
          "v1（上一次提交的版本）",
          "Git 会拒绝提交"
        ],
        explanation: "<code>git commit</code> 只给<strong>暂存区</strong>拍快照，而不会直接读取工作区，这也是为什么同一个文件有时会在 <code>git status</code> 里同时显示为已暂存和已修改。"
      },
      11: {
        title: "制作你的前两次 Git 快照",
        intro: "执行 <code>git init</code> 时，务必选在任何现有仓库之外的文件夹里（千万不要在另一个仓库的子目录里嵌套初始化），这样才不会搞混当前 Git 命令作用在哪个仓库上。这里我们在 <code>/tmp/</code> 里建一个用完即删的练习目录。",
        steps: [
          {
            text: "在现有仓库之外创建一个临时目录，并以默认分支 <code>main</code> 初始化 Git 仓库。",
            expect: "Initialized empty Git repository in /tmp/git-lab-1/.git/"
          },
          {
            text: "新建一个文件，用 <code>git status</code> 查看状态，将它暂存并记录你的第一次提交。",
            expect: "先显示 ?? app.py（未跟踪），随后显示 [main (root-commit) ...] Initial commit"
          },
          {
            text: "修改 <code>app.py</code>，用 <code>git diff</code> 查看差异，再暂存、提交，并用 <code>git log --oneline</code> 查看提交历史。",
            expect: "diff 中显示 +print(2)，git log --oneline 列出两条提交记录"
          },
          {
            text: "练习结束后删除这个临时仓库。",
            expect: "（临时文件夹已删除）"
          }
        ]
      }
    },
    task: {
      title: "模拟 Git 的三大区域",
      prompt: "编写一个 <code>MiniRepo</code> 类，模拟 Git 的暂存区、不可变提交快照以及状态报告功能。",
      specs: [
        "<code>MiniRepo()</code> 初始化时暂存区为空，且没有任何提交。",
        "<code>stage(filename, content)</code> 在暂存区中记录 <code>filename</code> 对应的内容 <code>content</code>。",
        "<code>commit(message)</code> 把当前暂存区保存为一份带 <code>message</code> 的不可变快照（之后再调用 <code>stage()</code> 绝不能改动早前的快照），并返回从 1 开始计数的总提交数。",
        "对外暴露 <code>self.commits</code>，类型为字典列表，每个元素形如 <code>{\"message\": msg, \"files\": snapshot_dict}</code>。",
        "<code>status(working_files)</code> 接收表示硬盘实时文件的 <code>{filename: content}</code> 字典，返回 <code>{\"staged\": [...], \"modified\": [...]}</code>，两个列表均按文件名排序。",
        "<code>staged</code> 包含暂存区中内容与最近一次提交不同的所有文件（首次提交前则包含全部已暂存文件）；<code>modified</code> 包含 <code>working_files</code> 中内容与暂存区不同的所有文件。"
      ],
      hints: [
        "每次提交时存一份暂存区字典的独立副本（<code>self.staging.copy()</code>），这样后续修改就不会污染历史提交。",
        "在 <code>status</code> 中，若已有提交就把最近一次提交的文件记作 <code>self.commits[-1][\"files\"]</code>，否则视作空字典 <code>{}</code>。"
      ],
      explain: [
        "在提交时复制 <code>self.staging</code>，正好复现了 Git 的不可变快照模型。"
      ],
      testLabels: [
        "后续调用 stage() 不会篡改历史快照",
        "status() 准确区分已暂存与已修改的文件"
      ]
    }
  },

  /* ------------------------------------------------------------------ 5.2 */
  "s2-5.2": {
    title: "分支（Branches）与合并（Merging）",
    pin: "<code>git switch -c feat</code> · <code>git switch main</code> · <code>git merge feat</code>",
    body: {
      0: "尝试一次有风险的重构时，你肯定希望 <code>main</code> 上原本能跑的版本先原封不动，等新方案跑通再合并进去。Git 的<strong>分支</strong>（branch）本质上只是一个轻巧的可移动指针，记录某一条提交 ID；而 <strong><code>HEAD</code></strong> 则指向当前工作目录正处于哪个分支。",
      1: "执行 <code>git switch -c experiment</code> 新建分支，只不过是在当前提交上写了一个 41 字节的指针文件。接下来在 <code>experiment</code> 分支上做新提交时，只有 <code>experiment</code> 指针会向前推进，<code>main</code> 则留在原地：",
      4: "等实验验证成功后，切回 <code>main</code> 并执行 <code>git merge experiment</code>。如果分叉之后 <code>main</code> 没有新增提交，Git 只需要把 <code>main</code> 指针直接往前挪到 <code>experiment</code> 的位置即可（这叫<strong>快进合并</strong>，fast-forward merge）。",
      5: "如果两条分支都各自有了新提交，Git 会找到它们最近的共同祖先，把两边的改动结合到一起（<strong>三方合并</strong>，3-way merge）。只有当两条分支修改了同一个文件的相同行时，才会触发<strong>合并冲突</strong>（merge conflict）——此时 Git 会在文件里同时标出两个版本，由你决定最终保留哪几行。",
      6: {
        question: "你原本在 `main` 的 c2 提交上，执行 `git switch -c feat` 后提交了 c3，然后执行 `git switch main`。此时工作区里的文件对应哪一份快照？",
        options: [
          "c2（main 仍停在 c2；c3 安全地保留在 feat 上）",
          "c3（切换分支会自动合并改动）",
          "c3 会被直接删除",
          "Git 会报合并冲突"
        ],
        explanation: "<code>main</code> 指针仍然指向 <code>c2</code>，所以切回 <code>main</code> 会把工作区还原为快照 <code>c2</code>，而 <code>c3</code> 依然完整保存在 <code>feat</code> 分支上。"
      },
      8: {
        title: "在本地建分支、提交并快进合并",
        intro: "亲手试一遍新建分支、切回主分支看文件回退、再把分支合并回 <code>main</code> 的完整过程。",
        steps: [
          {
            text: "创建一个临时仓库，并在 <code>main</code> 分支上记录第一次提交。",
            expect: "在 main 上创建了根提交（root commit）"
          },
          {
            text: "创建并切换到新分支 <code>feat</code>，更新 <code>data.txt</code> 并提交。",
            expect: "Switched to a new branch 'feat'，随后在 feat 上新增 1 条提交"
          },
          {
            text: "切回 <code>main</code> 并查看 <code>data.txt</code>——留意文件内容又变回了 <code>v1</code>。",
            expect: "v1"
          },
          {
            text: "把 <code>feat</code> 合并进 <code>main</code>，确认 <code>data.txt</code> 变成 <code>v2</code>，然后删掉临时文件夹。",
            expect: "执行快进合并（Fast-forward），输出 v2，随后删除 /tmp/git-lab-2"
          }
        ]
      }
    },
    task: {
      title: "分支指针模拟器",
      prompt: "写一个精简的 <code>BranchTable</code> 类，模拟 Git 的分支指针与 <code>HEAD</code>。",
      specs: [
        "<code>BranchTable(initial_commit)</code> 初始化时创建指向 <code>initial_commit</code> 的 <code>\"main\"</code> 分支，并设 <code>self.head = \"main\"</code>。",
        "<code>create_branch(name)</code> 创建一个指向当前提交的新分支 <code>name</code>（若 <code>name</code> 已存在则抛出 <code>ValueError</code>），且不改变 <code>self.head</code>。",
        "<code>switch(name)</code> 将 <code>self.head</code> 切换为 <code>name</code>（若 <code>name</code> 不存在则抛出 <code>ValueError</code>）。",
        "<code>commit(new_id)</code> 只将当前活跃分支（<code>self.head</code>）推进到 <code>new_id</code>。",
        "<code>current_commit()</code> 返回 <code>self.head</code> 当前指向的提交 ID。"
      ],
      hints: [
        "用 <code>self.branches = {\"main\": initial_commit}</code> 和 <code>self.head = \"main\"</code> 保存状态；<code>current_commit()</code> 直接返回 <code>self.branches[self.head]</code>。",
        "在 <code>create_branch</code> 里检查 <code>if name in self.branches:</code>，在 <code>switch</code> 里检查 <code>if name not in self.branches:</code>，不合法就抛出 <code>ValueError</code>。"
      ],
      explain: [
        "把分支表示为“分支名 → 提交 ID”的字典指针，能让建分支和切分支的底层机制变得一目了然。"
      ],
      testLabels: [
        "切换分支能将各指针上的提交相互隔离",
        "拒绝重复创建分支和切换到不存在的分支"
      ]
    }
  },

  /* ------------------------------------------------------------------ 5.3 */
  "s2-5.3": {
    title: "用 .gitignore 忽略无需跟踪的文件",
    pin: "<code>.gitignore</code> 排除 <code>.venv/</code>、<code>__pycache__/</code>、<code>*.pyc</code>、<code>.DS_Store</code>、<code>.env</code>",
    body: {
      0: "每个 Python 项目文件夹用久了都会冒出一堆自动生成的杂项文件：Python 预处理的缓存文件（<code>__pycache__/</code> 里的 <code>.pyc</code>）、macOS Finder 的目录元数据（<code>.DS_Store</code>）、虚拟环境目录，或是本地密钥文件。把它们提交进仓库既会让历史迅速膨胀，还可能不小心把私密凭据泄漏到 GitHub 上。",
      1: "在仓库根目录放一个名为 <strong><code>.gitignore</code></strong> 的纯文本文件，就能让 Git 在你执行 <code>git add</code> 之前自动跳过指定的文件和目录：",
      2: {
        headers: [".gitignore 规则", "排除的内容"],
        rows: [
          [".venv/", "任意名为 .venv/ 的文件夹及其内部所有内容"],
          ["__pycache__/  和  *.pyc", "Python 内部预处理的缓存文件（.pyc）"],
          [".DS_Store", "macOS Finder 生成的文件夹元数据文件"],
          [".env  /  my-projects/", "本地私密密钥文件或个人临时草稿目录"]
        ]
      },
      4: "有一条重要规则要牢记：<code>.gitignore</code> 只对<em>未被跟踪（untracked）</em>的文件生效。如果你在把它写进 <code>.gitignore</code> 之前就已经提交了某个密钥或缓存文件，Git 仍会继续跟踪它，直到你运行 <code>git rm --cached &lt;file&gt;</code> 把它从暂存追踪记录中移除。",
      5: {
        question: ".gitignore 中的哪些条目能防止 macOS 元数据文件和 Python 缓存文件夹出现在 `git status` 中？",
        options: [
          "__pycache__/ 和 .DS_Store 都需要（即上方示例所写）",
          "只需要 .DS_Store",
          "加一行注释 # ignore caches",
          "再运行一次 git init"
        ],
        explanation: "末尾带斜杠的规则（<code>__pycache__/</code>）会匹配任意同名的文件夹，而 <code>.DS_Store</code> 会匹配仓库中任何位置的同名文件。"
      },
      7: {
        title: "验证 .gitignore 隐藏未跟踪的杂项文件",
        intro: "看看放好 <code>.gitignore</code> 之后，Git 如何立刻把被忽略的文件从状态列表中隐藏掉。",
        steps: [
          {
            text: "创建一个临时仓库，里面放一个正常脚本和一个生成的 <code>debug.log</code> 文件。",
            expect: "同时显示 ?? debug.log 和 ?? main.py"
          },
          {
            text: "把 <code>*.log</code> 写进 <code>.gitignore</code>，再查看 <code>git status -s</code>。",
            expect: "debug.log 消失了；只剩 ?? .gitignore 和 ?? main.py"
          },
          {
            text: "删除临时文件夹。",
            expect: "（临时文件夹已删除）"
          }
        ]
      }
    },
    task: {
      title: "实现 .gitignore 匹配器",
      prompt: "编写 <code>is_ignored(path, ignore_text)</code>，判断一个相对文件路径是否命中 <code>.gitignore</code> 中的任意规则。",
      specs: [
        "<code>path</code> 使用正斜杠分隔（例如 <code>\"src/pkg/app.pyc\"</code>）；命中任意有效规则返回 <code>True</code>，否则返回 <code>False</code>。",
        "忽略 <code>ignore_text</code> 中的空行和以 <code>#</code> 开头的注释行。",
        "以 <code>/</code> 结尾的目录规则（如 <code>.venv/</code>）匹配位于任意同名父目录下的文件，但不能误匹配仅前缀相似的文件名（如 <code>.venv_notes.txt</code>）。",
        "其他规则用简单的 shell 通配符（<code>*</code> 匹配任意字符，如 <code>*.pyc</code> 或精确文件名 <code>.DS_Store</code>）去匹配完整路径或纯文件名。"
      ],
      hints: [
        "Python 标准库的 <code>fnmatch.fnmatch(text, pattern)</code> 可以直接处理 <code>*</code> 通配符匹配。",
        "把 <code>path.strip(\"/\")</code> 按 <code>\"/\"</code> 拆成 <code>parts</code>：父目录列表是 <code>parts[:-1]</code>，文件名是 <code>parts[-1]</code>。",
        "遇到目录规则 <code>pat.endswith(\"/\")</code> 时检查 <code>pat[:-1] in parts[:-1]</code>；否则判断 <code>fnmatch.fnmatch(path, pat) or fnmatch.fnmatch(parts[-1], pat)</code>。"
      ],
      explain: [
        "检查 <code>folder in parts[:-1]</code> 可以确保目录规则只匹配父级文件夹，而不会误伤名字前缀相近的文件。"
      ],
      testLabels: [
        "正确匹配目录规则、通配符和精确文件名",
        "目录规则不误匹配前缀相似的文件名"
      ]
    }
  },

  /* ------------------------------------------------------------------ 5.4 */
  "s2-5.4": {
    title: "远程仓库、GitHub 与个人工作流",
    pin: "<code>git status</code> → <code>git diff</code> → <code>git add</code> → <code>git commit</code> → <code>git push</code>",
    body: {
      0: "<strong>GitHub</strong> 在云端托管 Git 仓库的远程副本，方便备份与协作。由于 Git 是分布式的，你电脑本地保存着包含全部历史的完整仓库，GitHub 上保存着另一份副本，按惯例称作 <strong><code>origin</code></strong>：",
      1: {
        headers: ["命令", "作用"],
        rows: [
          ["git clone <url>", "从 GitHub 下载一份完整仓库副本，并默认将其命名为 origin"],
          ["git push origin main", "把你本地 main 分支的新提交上传到 GitHub"],
          ["git pull", "从 GitHub 拉取新提交并合并到当前活跃分支"],
          ["git diff  /  git restore <file>", "查看尚未暂存的改动 / 丢弃改坏的修改并恢复到最近一次提交"]
        ]
      },
      3: "每次提交都会指向更早的父提交（绝不形成环路），整条带分叉的提交历史构成了一个单向的 <strong>DAG</strong>（directed acyclic graph，有向无环图）。",
      4: "当两条分支产生分叉并执行 <code>git merge</code> 时，Git 会从两个分支末端各自向后回溯，找出它们最近的共同祖先——称为<strong>合并基点</strong>（merge base）——再以这份共同快照为基准，把两边的改动合并起来：",
      7: {
        title: "日常个人 Git 与 GitHub 检查清单",
        intro: "每次在本机启动或更新真实项目时，都可以按这套流程操作（切记不要把密钥或虚拟环境推送到网上）。",
        steps: [
          {
            text: "暂存任何文件之前，先检查到底改了哪些内容。",
            expect: "列出已修改或未跟踪的文件，并逐行显示具体改动"
          },
          {
            text: "精确暂存目标文件，并附上简短清晰的提交说明，写明为什么这样改。",
            expect: "[main <hash>] Short clear message"
          },
          {
            text: "把本地提交推送到 GitHub（第一次推送可加上 <code>-u origin main</code>，之后只需运行 <code>git push</code>）。",
            expect: "将新提交顺利上传至 origin/main"
          }
        ]
      }
    },
    task: {
      title: "查找 Git 的合并基点",
      prompt: "编写 <code>find_merge_base(parents, commit_a, commit_b)</code>，在提交历史中找出两条提交最近的共同祖先。",
      specs: [
        "<code>parents</code> 将每个提交 ID 映射到它唯一的父提交 ID（根提交映射到 <code>None</code>）。",
        "每个提交都算作自身的祖先（因此若 <code>commit_a</code> 是 <code>commit_b</code> 的祖先，应返回 <code>commit_a</code>）。",
        "返回 <code>commit_a</code> 和 <code>commit_b</code> 最近的共同祖先；若两者没有共同历史则返回 <code>None</code>。"
      ],
      hints: [
        "先从 <code>commit_a</code> 一路向父提交回溯，把经过的所有提交 ID 存进一个 <code>set</code>。",
        "再从 <code>commit_b</code> 向父提交回溯，遇到的第一个出现在该集合里的提交 ID 就是答案。"
      ],
      explain: [
        "把 <code>commit_a</code> 的全部祖先放进 <code>set</code> 后，从 <code>commit_b</code> 回溯时的每次查找都是 O(1)。"
      ],
      testLabels: [
        "分叉分支准确找到分叉基点",
        "快进情形下一方是另一方的祖先",
        "无共同历史时返回 None"
      ]
    }
  },

  /* ------------------------------------------------------------------ 5.5 */
  "s2-5.5": {
    title: "第 5 章复习",
    body: {},
    task: {
      title: "对比两次提交快照",
      prompt: "编写 <code>diff_snapshots(old_files, new_files)</code>，汇总两次 Git 提交之间哪些文件被新增、删除或修改。",
      specs: [
        "<code>old_files</code> 和 <code>new_files</code> 都是将文件名映射到文件内容的字典。",
        "返回 <code>{\"added\": [...], \"removed\": [...], \"modified\": [...]}</code>，其中三个列表均按字母顺序排好序。",
        "内容未变化的文件不得出现在任何列表中。"
      ],
      hints: [
        "对 <code>set(old_files)</code> 和 <code>set(new_files)</code> 做集合运算，即可得到新增（<code>new - old</code>）、删除（<code>old - new</code>）和共有（<code>old &amp; new</code>）的文件名。",
        "在共有键中筛出满足 <code>old_files[k] != new_files[k]</code> 的项作为 <code>modified</code>，最后对三个结果都套上 <code>sorted(...)</code>。"
      ],
      explain: [
        "正因为 Git 每次提交都保存完整快照，计算任意两次提交的差异就是直接对比两份文件映射。"
      ],
      testLabels: [
        "检出新增、删除、修改并忽略未变化文件",
        "完全相同的快照返回空列表"
      ]
    }
  }
};
