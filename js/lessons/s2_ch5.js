/* Stage 2 · Chapter 5: Git & GitHub from First Principles (s2-5.1 to s2-5.3) */

export const S2_CH5_LESSONS = [
  {
    id: "s2-5.1",
    chapterId: "s2-ch5",
    number: "5.1",
    title: "How Git Works: Three Areas & Snapshots",
    pin: "<code>git status</code> · <code>git add file</code> · <code>git commit -m \"msg\"</code> · <code>git log --oneline</code>",
    body: [
      {
        type: "p",
        html: "<strong>What Git is &amp; why snapshots matter:</strong> Saving copies named <code>project_v2_final.py</code> breaks down as soon as a project grows. <strong>Git</strong> is a <strong>version control</strong> tool that records the complete history of a project folder (a <strong>repository</strong>, or <strong>repo</strong>) so you can safely experiment, compare edits, undo mistakes, and share code."
      },
      {
        type: "p",
        html: "Underneath, each Git <strong>commit</strong> stores a complete, immutable <strong>snapshot</strong> of your project's files, labeled by a unique <strong>hash ID</strong> (a fingerprint computed from the snapshot's contents) and pointing back to its parent commit. Files move through <strong>three areas</strong>:"
      },
      {
        type: "table",
        headers: ["Area", "What lives there", "Command to move forward"],
        rows: [
          ["1. Working Tree", "Your live files on disk that you edit in VS Code", "Edit normally"],
          ["2. Staging Area (Index)", "The exact draft of what will go into your NEXT snapshot", "git add file.py"],
          ["3. Repository History", "Permanent chain of committed snapshots inside .git/", "git commit -m \"...\""]
        ]
      },
      { type: "break" },
      {
        type: "p",
        html: "<strong>Why does the Staging Area exist?</strong> Suppose you fixed a calculation bug in <code>orbit.py</code> AND started experimenting with plot colors in <code>plot.py</code>. Without staging, committing would lump both unrelated changes together. With <code>git add orbit.py</code> followed by <code>git commit</code>, you record one clean, focused snapshot for the bug fix while leaving <code>plot.py</code> untouched in your working tree."
      },
      {
        type: "p",
        html: "<code>git status</code> compares all three areas (Working Tree vs. Staging vs. last Commit) so you always see what is untracked, modified, or staged:"
      },
      {
        type: "code",
        code: "# Seeing the 3 areas as plain Python dictionaries:\nlast_commit = {\"main.py\": \"v1\", \"readme.md\": \"v1\"}\nstaging     = {\"main.py\": \"v2\", \"readme.md\": \"v1\"}   # git add main.py\nworking     = {\"main.py\": \"v2\", \"readme.md\": \"v2\"}   # edited readme.md, not staged\n\nprint(\"Staged to commit:\", [f for f in staging if staging[f] != last_commit.get(f)])\nprint(\"Modified not staged:\", [f for f in working if working[f] != staging.get(f)])"
      },
      { type: "break" },
      {
        type: "p",
        html: "Check what happens if you run <code>git add main.py</code> and then edit <code>main.py</code> again before committing:"
      },
      {
        type: "predict",
        question: "You run `git add main.py` (when it contains v2), then edit main.py to v3, then run `git commit -m \"update\"` WITHOUT running `git add` again. Which version is saved in the commit?",
        code: "# Working: v3 | Staging: v2 | Last commit: v1\n# -> git commit reads ONLY from Staging!",
        options: [
          "v2 (the version you staged with git add)",
          "v3 (the latest version on disk)",
          "v1 (the previous commit)",
          "Git refuses to commit"
        ],
        correctIndex: 0,
        verify: false,
        explanation: "<code>git commit</code> snapshots the <strong>Staging Area</strong>, not the Working Tree. That is why <code>git status</code> can show the same file as both staged and modified at the same time."
      }
    ],
    task: {
      title: "Simulate Git's Three Areas",
      prompt: "Build a compact <code>MiniRepo</code> class that models Git's three areas (<code>working</code>, <code>staging</code>, and <code>commits</code>) so the snapshot workflow becomes completely concrete.",
      specs: [
        "<code>MiniRepo.__init__(self)</code> initializes <code>self.staging = {}</code> and <code>self.commits = []</code> (each commit is a dict <code>{\"message\": msg, \"files\": snapshot_dict}</code>).",
        "<code>stage(self, filename, content)</code> records <code>self.staging[filename] = content</code>.",
        "<code>commit(self, message)</code> saves a <em>copy</em> of <code>self.staging</code> (<code>dict(self.staging)</code>) into <code>self.commits</code> so later staging edits never alter old snapshots, and returns the 1-based commit number (<code>len(self.commits)</code>).",
        "<code>status(self, working_files)</code> returns <code>{\"staged\": [...], \"modified\": [...]}</code> (sorted lists of filenames) where <code>staged</code> are files whose staged content differs from the latest commit (or all staged files if no commits yet), and <code>modified</code> are files in <code>working_files</code> whose content differs from <code>self.staging</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "stage('a.py', 'v1') -> commit('init') -> status({'a.py': 'v2'})", output: "{'staged': [], 'modified': ['a.py']}" }
      ],
      tests: [
        {
          label: "Snapshots stay immutable after later stage() calls",
          testCode: "r = MiniRepo()\nr.stage('a.py', 'v1')\nc1 = r.commit('init')\nr.stage('a.py', 'v2')\nc2 = r.commit('update')\n_result = (c1, c2, r.commits[0]['files']['a.py'], r.commits[1]['files']['a.py'])",
          expectedReturnPy: "(1, 2, 'v1', 'v2')"
        },
        {
          label: "status() accurately separates staged vs modified files",
          testCode: "r = MiniRepo()\nr.stage('a.py', 'v1')\nr.stage('b.py', 'v1')\nr.commit('init')\nr.stage('a.py', 'v2')\n_result = r.status({'a.py': 'v2', 'b.py': 'v2', 'c.py': 'new'})",
          expectedReturn: { staged: ["a.py"], modified: ["b.py", "c.py"] }
        }
      ],
      astConstraints: [
        { kind: "require_node", node: "ClassDef", message: "Define MiniRepo as a class." }
      ],
      hints: [
        "In <code>commit</code>, store <code>self.staging.copy()</code> so future <code>stage()</code> calls do not mutate older commit dictionaries.",
        "In <code>status</code>, let <code>head_files = self.commits[-1][\"files\"] if self.commits else {}</code>."
      ],
      solution: {
        code: "class MiniRepo:\n    def __init__(self):\n        self.staging = {}\n        self.commits = []\n\n    def stage(self, filename, content):\n        self.staging[filename] = content\n\n    def commit(self, message):\n        self.commits.append({\"message\": message, \"files\": self.staging.copy()})\n        return len(self.commits)\n\n    def status(self, working_files):\n        head = self.commits[-1][\"files\"] if self.commits else {}\n        staged = sorted(f for f, c in self.staging.items() if head.get(f) != c)\n        modified = sorted(f for f, c in working_files.items() if self.staging.get(f) != c)\n        return {\"staged\": staged, \"modified\": modified}",
        explain: [
          "Copying <code>self.staging</code> on commit mirrors Git's immutable snapshots: history never shifts when you keep editing."
        ]
      }
    },
    variant: null
  },

  {
    id: "s2-5.2",
    chapterId: "s2-ch5",
    number: "5.2",
    title: "Branches, Merging & .gitignore",
    pin: "<code>git switch -c feat</code> · <code>git switch main</code> · <code>git merge feat</code> · <code>.gitignore</code>",
    body: [
      {
        type: "p",
        html: "<strong>What a Git branch actually is:</strong> A branch is a tiny <strong>movable label (pointer)</strong> storing a single commit hash—and <strong><code>HEAD</code></strong> is a pointer to whichever branch is currently active in your working folder."
      },
      {
        type: "p",
        html: "Creating a branch (<code>git switch -c experiment</code>) is instantaneous because Git just writes one 41-byte file pointing to your current commit. When you commit on <code>experiment</code>, only the <code>experiment</code> pointer advances; <code>main</code> stays safely behind:"
      },
      {
        type: "code",
        code: "# Branches are just pointers inside a dict of commit IDs:\nbranches = {\"main\": \"c2\", \"experiment\": \"c2\"}\nHEAD = \"experiment\"\n# Making a new commit c3 advances ONLY the active branch:\nbranches[HEAD] = \"c3\"\nprint(\"Branches:\", branches, \"| HEAD ->\", HEAD)"
      },
      { type: "break" },
      {
        type: "p",
        html: "<strong>Merging &amp; merge conflicts:</strong> When you switch back to <code>main</code> and run <code>git merge experiment</code>, two things can happen: if <code>main</code> had no new commits, Git simply moves the <code>main</code> pointer forward (<strong>fast-forward merge</strong>). If both branches diverged, Git finds their <strong>common ancestor</strong> and combines both sets of changes (<strong>3-way merge</strong>). A <strong>merge conflict</strong> happens only when both branches edited the exact same lines—Git marks both versions in the file so you choose the right one."
      },
      {
        type: "p",
        html: "<strong>Why <code>.gitignore</code> belongs in commit #1:</strong> Never commit generated caches, giant virtual environments (<code>.venv/</code>), OS junk (<code>.DS_Store</code>), or private keys. List their patterns in a plain text file named <code>.gitignore</code> at your repo root so Git ignores them automatically:"
      },
      {
        type: "table",
        headers: [".gitignore entry", "What it excludes"],
        rows: [
          [".venv/", "Entire local virtual environment directory"],
          ["__pycache__/  and  *.pyc", "Python's internal pre-processed cache files (.pyc)"],
          [".DS_Store", "macOS Finder folder metadata"],
          [".env  /  my-projects/", "Local secrets or personal scratch directories"]
        ]
      },
      { type: "break" },
      {
        type: "p",
        html: "Verify how branch pointers behave when you switch branches:"
      },
      {
        type: "predict",
        question: "You are on `main` at commit c2. You run `git switch -c feat`, make commit c3, then run `git switch main`. Which commit is your Working Tree restored to?",
        code: "# main -> c2\n# feat -> c3 (parent: c2)\n# git switch main  =>  HEAD now points to main",
        options: [
          "c2 (main never moved; c3 is safely kept on feat)",
          "c3 (switching branches merges automatically)",
          "c3 is deleted permanently",
          "Git raises a merge conflict"
        ],
        correctIndex: 0,
        verify: false,
        explanation: "<code>main</code> still points to <code>c2</code>, so switching back updates your files to snapshot <code>c2</code> while <code>feat</code> safely keeps <code>c3</code>."
      }
    ],
    task: {
      title: "Implement a .gitignore Matcher",
      prompt: "Write <code>is_ignored(path, ignore_text)</code> that checks whether a relative file path (using <code>/</code> separators) matches any rule in a <code>.gitignore</code> string.",
      specs: [
        "Define <code>is_ignored(path, ignore_text)</code> returning <code>True</code> or <code>False</code>.",
        "Ignore blank lines and comment lines starting with <code>#</code> in <code>ignore_text</code>.",
        "Support three core rules: (1) directory rules ending in <code>/</code> (e.g. <code>.venv/</code> matches <code>.venv/bin/python</code> or <code>sub/.venv/a.py</code>), (2) wildcard rules using Python's built-in <code>fnmatch.fnmatch(text, pattern)</code> (where <code>*</code> matches any characters, e.g. <code>*.pyc</code> matches <code>src/app.pyc</code>) on either the full path or the filename, and (3) exact filename matches (e.g. <code>.DS_Store</code> matches <code>data/.DS_Store</code>)."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "is_ignored('src/mod.pyc', '.venv/\\n*.pyc\\n')", output: "True" }
      ],
      tests: [
        {
          label: "Matches directory rules, wildcards, and exact filenames",
          testCode: "rules = '# Python\\n.venv/\\n__pycache__/\\n*.pyc\\n.DS_Store\\n'\n_result = [\n    is_ignored('.venv/bin/python', rules),\n    is_ignored('pkg/__pycache__/a.cpython.pyc', rules),\n    is_ignored('sub/.DS_Store', rules),\n    is_ignored('src/main.py', rules),\n]",
          expectedReturn: [true, true, true, false]
        },
        {
          label: "Directory rule does not match similar filename prefix",
          testCode: "_result = (is_ignored('.venv_notes.txt', '.venv/\\n'), is_ignored('a/.venv/x.py', '.venv/\\n'))",
          expectedReturnPy: "(False, True)"
        }
      ],
      astConstraints: [],
      hints: [
        "Use <code>import fnmatch</code> and split the path into segments with <code>parts = path.split(\"/\")</code>.",
        "For a directory rule <code>pat.endswith(\"/\")</code>, strip the trailing slash (<code>d = pat[:-1]</code>) and check if <code>d in parts[:-1]</code> (any parent folder equals <code>d</code>).",
        "Otherwise check <code>fnmatch.fnmatch(path, pat) or fnmatch.fnmatch(parts[-1], pat)</code>."
      ],
      solution: {
        code: "import fnmatch\n\n\ndef is_ignored(path, ignore_text):\n    parts = path.strip(\"/\").split(\"/\")\n    filename = parts[-1]\n    for raw in ignore_text.splitlines():\n        pat = raw.strip()\n        if not pat or pat.startswith(\"#\"):\n            continue\n        if pat.endswith(\"/\"):\n            folder = pat[:-1]\n            if folder in parts[:-1]:\n                return True\n        elif fnmatch.fnmatch(path, pat) or fnmatch.fnmatch(filename, pat):\n            return True\n    return False",
        explain: [
          "Checking <code>folder in parts[:-1]</code> guarantees <code>.venv/</code> matches files inside any <code>.venv</code> directory without accidentally ignoring <code>.venv_notes.txt</code>."
        ]
      }
    },
    variant: null
  },

  {
    id: "s2-5.3",
    chapterId: "s2-ch5",
    number: "5.3",
    title: "Remotes, GitHub & Solo Workflow",
    pin: "<code>git status</code> → <code>git diff</code> → <code>git add</code> → <code>git commit</code> → <code>git push</code>",
    body: [
      {
        type: "p",
        html: "<strong>Local repo vs. GitHub (<code>origin</code>):</strong> <strong>GitHub</strong> is a website that hosts online copies of Git repositories for backup and collaboration. Because Git is <em>distributed</em>, your Mac holds a full, standalone repo with the complete history, and GitHub holds another copy (conventionally nicknamed <strong><code>origin</code></strong>). Syncing transfers missing commit snapshots between them:"
      },
      {
        type: "table",
        headers: ["Command", "What it does"],
        rows: [
          ["git clone <url>", "Downloads a full copy of a GitHub repo and names it origin"],
          ["git push origin main", "Uploads your local commits on main to GitHub"],
          ["git pull", "Fetches new commits from GitHub and merges them into your branch"],
          ["git diff  /  git restore <file>", "Inspect unstaged edits / discard broken edits back to last commit"]
        ]
      },
      { type: "break" },
      {
        type: "p",
        html: "<strong>How Git merges diverged histories (finding the Merge Base):</strong> Because every commit points backward to its older parent commit (never in a loop), your history forms a one-way branching chain called a <strong>DAG</strong> (directed acyclic graph). When two branches diverge and you run <code>git merge</code>, Git walks backward from both tips to find their most recent <strong>common ancestor</strong> (the merge base)—then combines both sets of edits relative to that shared snapshot:"
      },
      {
        type: "code",
        code: "# Commit graph: c1 <- c2 <- c3 (main)  and  c2 <- c4 (feature)\nparents = {\"c1\": None, \"c2\": \"c1\", \"c3\": \"c2\", \"c4\": \"c2\"}\n\ndef ancestors(node):\n    seen = []\n    while node is not None:\n        seen.append(node)\n        node = parents[node]\n    return seen\n\nprint(\"main lineage:\", ancestors(\"c3\"))\nprint(\"feat lineage:\", ancestors(\"c4\"))"
      },
      { type: "break" },
      {
        type: "p",
        html: "<strong>Your Local Capstone Lab (do this once on your Mac without AI):</strong><br>1. Create a folder in <code>my-projects/git-lab</code> and run <code>git init</code>.<br>2. Add a <code>.gitignore</code> (excluding <code>.venv/</code>, <code>__pycache__/</code>, <code>.DS_Store</code>) and a <code>hello.py</code>; run <code>git status</code>, <code>git add .</code>, and <code>git commit -m \"Initial commit\"</code>.<br>3. Run <code>git switch -c feat</code>, edit <code>hello.py</code>, commit, switch back to <code>main</code>, and run <code>git merge feat</code>.<br>4. Create an empty repo on GitHub, link it with <code>git remote add origin &lt;url&gt;</code>, and run <code>git push -u origin main</code> (<code>-u</code> remembers the link so future pushes only need <code>git push</code>)."
      },
      {
        type: "predict",
        question: "Before running `git add` and `git commit`, which two commands let you verify exactly what changed and prevent accidentally committing secrets or .venv/?",
        code: "# Safe daily solo workflow before every commit",
        options: [
          "git status and git diff",
          "git push and git clone",
          "git init and git merge",
          "git branch and git pull"
        ],
        correctIndex: 0,
        verify: false,
        explanation: "<code>git status</code> lists every changed and untracked file, and <code>git diff</code> shows line-by-line edits before you stage and commit."
      }
    ],
    task: {
      title: "Find Git's Merge Base (Common Ancestor)",
      prompt: "Write <code>find_merge_base(parents, commit_a, commit_b)</code> that finds the most recent common ancestor of two commits in a linear/branching commit history—the exact first step of a 3-way <code>git merge</code>.",
      specs: [
        "<code>parents</code> is a dict mapping each commit ID to its parent commit ID (or <code>None</code> for the root commit).",
        "Walk backward from <code>commit_a</code> to collect all its ancestors (including <code>commit_a</code> itself) into a <code>set</code>.",
        "Walk backward from <code>commit_b</code> (starting at <code>commit_b</code> itself) and return the first commit ID that appears in <code>commit_a</code>'s ancestor set, or <code>None</code> if they share no history."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "c1 <- c2 <- c3 (main), c2 <- c4 (feat): find_merge_base(parents, 'c3', 'c4')", output: "'c2'" }
      ],
      tests: [
        {
          label: "Diverged branches find exact fork point",
          call: "find_merge_base",
          args: [{ c1: null, c2: "c1", c3: "c2", c4: "c2", c5: "c4" }, "c3", "c5"],
          expectedReturn: "c2"
        },
        {
          label: "Fast-forward case where one commit is ancestor of the other",
          call: "find_merge_base",
          args: [{ c1: null, c2: "c1", c3: "c2" }, "c2", "c3"],
          expectedReturn: "c2"
        },
        {
          label: "Unrelated histories return None",
          call: "find_merge_base",
          args: [{ a1: null, b1: null }, "a1", "b1"],
          expectedReturn: null
        }
      ],
      astConstraints: [],
      hints: [
        "Walk <code>cur = commit_a</code> while <code>cur is not None</code>, adding <code>cur</code> to a set and moving <code>cur = parents.get(cur)</code>.",
        "Then walk <code>cur = commit_b</code> and immediately <code>return cur</code> as soon as <code>cur in seen</code>."
      ],
      solution: {
        code: "def find_merge_base(parents, commit_a, commit_b):\n    seen = set()\n    cur = commit_a\n    while cur is not None:\n        seen.add(cur)\n        cur = parents.get(cur)\n\n    cur = commit_b\n    while cur is not None:\n        if cur in seen:\n            return cur\n        cur = parents.get(cur)\n    return None",
        explain: [
          "Using a <code>set</code> makes the ancestor membership check O(1), so finding the merge base runs in linear time along the branch lengths."
        ]
      }
    },
    variant: null
  }
];
