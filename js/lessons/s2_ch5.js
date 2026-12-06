/* Stage 2 · Chapter 5: Git & GitHub from First Principles (s2-5.1 to s2-5.5) */

export const S2_CH5_LESSONS = [
  /* ------------------------------------------------------------------ 5.1 */
  {
    id: "s2-5.1",
    chapterId: "s2-ch5",
    number: "5.1",
    title: "How Git Works: Three Areas & Snapshots",
    pin: "<code>git status</code> · <code>git add file</code> · <code>git commit -m \"msg\"</code> · <code>git log --oneline</code>",
    body: [
      {
        type: "p",
        html: "Keeping backup copies named <code>orbit_v2_final.py</code> breaks down as soon as a project grows. <strong>Git</strong> is a <strong>version control</strong> tool that records the complete history of a project folder (a <strong>repository</strong>, or <strong>repo</strong>) so you can experiment, compare edits, and undo mistakes cleanly."
      },
      {
        type: "p",
        html: "Underneath, each Git <strong>commit</strong> stores an immutable <strong>snapshot</strong> of all tracked files, identified by a unique <strong>hash ID</strong> (a fingerprint computed from its contents) and pointing back to its parent commit. Files move through three areas:"
      },
      {
        type: "table",
        headers: ["Area", "What lives there", "Command to advance"],
        rows: [
          ["1. Working Tree", "Live files on disk that you edit in VS Code", "Edit normally"],
          ["2. Staging Area (Index)", "Exact draft of what goes into the next snapshot", "git add file.py"],
          ["3. Repository History", "Permanent chain of committed snapshots inside .git/", "git commit -m \"...\""]
        ]
      },
      { type: "break" },
      {
        type: "p",
        html: "The Staging Area lets you split unrelated edits into separate commits. Suppose you fixed a math bug in <code>orbit.py</code> and also tweaked colors in <code>plot.py</code>: running <code>git add orbit.py</code> and committing records only the bug fix while leaving <code>plot.py</code> untouched in your working tree."
      },
      {
        type: "p",
        html: "<code>git status</code> compares Working Tree against Staging, and Staging against the last Commit, so you always see what is staged or modified:"
      },
      {
        type: "code",
        code: "# Seeing Git's 3 areas as plain Python dictionaries:\nlast_commit = {\"main.py\": \"v1\", \"readme.md\": \"v1\"}\nstaging     = {\"main.py\": \"v2\", \"readme.md\": \"v1\"}   # git add main.py\nworking     = {\"main.py\": \"v2\", \"readme.md\": \"v2\"}   # edited readme.md, not staged\n\nprint(\"Staged to commit:\", [f for f in staging if staging[f] != last_commit.get(f)])\nprint(\"Modified not staged:\", [f for f in working if working[f] != staging.get(f)])"
      },
      { type: "break" },
      {
        type: "p",
        html: "Trace what happens if you stage a file and then edit it again before committing:"
      },
      {
        type: "predict",
        question: "You stage main.py (v2), then edit main.py to v3, then run `git commit -m \"update\"` without staging again. Which version is committed?",
        code: "# Working: v3 | Staging: v2 | Last commit: v1\n# git commit reads ONLY from Staging",
        options: [
          "v2 (the staged version)",
          "v3 (the latest version on disk)",
          "v1 (the previous commit)",
          "Git refuses to commit"
        ],
        correctIndex: 0,
        verify: false,
        explanation: "<code>git commit</code> snapshots the <strong>Staging Area</strong> rather than the Working Tree, which is why one file can appear as both staged and modified in <code>git status</code>."
      },
      { type: "break" },
      {
        type: "lab",
        id: "lab-git-three-areas",
        title: "Make Your First Two Git Snapshots",
        intro: "Always run <code>git init</code> in a folder outside any existing repository (never inside a subfolder of another repo) so you never wonder which repository a Git command acts on. Here we use a throwaway folder in <code>/tmp/</code>.",
        steps: [
          {
            text: "Create a temporary repository outside any existing repo and initialize Git with default branch <code>main</code>.",
            cmd: "mkdir -p /tmp/git-lab-1 && cd /tmp/git-lab-1 && git init -b main",
            expect: "Initialized empty Git repository in /tmp/git-lab-1/.git/"
          },
          {
            text: "Create a file, check <code>git status</code>, stage it, and record your first commit.",
            cmd: "echo 'print(1)' > app.py && git status -s && git add app.py && git commit -m \"Initial commit\"",
            expect: "?? app.py (untracked), followed by [main (root-commit) ...] Initial commit"
          },
          {
            text: "Edit <code>app.py</code>, inspect the difference with <code>git diff</code>, stage, commit, and view history with <code>git log --oneline</code>.",
            cmd: "echo 'print(2)' >> app.py && git diff && git add app.py && git commit -m \"Add second print\" && git log --oneline",
            expect: "Shows +print(2) in diff and two commits listed in git log --oneline"
          },
          {
            text: "Remove the temporary practice repo when finished.",
            cmd: "cd ~ && rm -rf /tmp/git-lab-1",
            expect: "(temporary folder removed)"
          }
        ]
      }
    ],
    task: {
      title: "Simulate Git's Three Areas",
      prompt: "Build a <code>MiniRepo</code> class modeling Git's staging area, immutable commit snapshots, and status reporting.",
      specs: [
        "<code>MiniRepo()</code> starts with an empty staging area and no commits.",
        "<code>stage(filename, content)</code> records <code>content</code> for <code>filename</code> in the staging area.",
        "<code>commit(message)</code> saves an immutable snapshot of the current staging area along with <code>message</code> (later <code>stage()</code> calls must never alter earlier snapshots), and returns the 1-based commit count.",
        "Expose <code>self.commits</code> as a list of dicts <code>{\"message\": msg, \"files\": snapshot_dict}</code>.",
        "<code>status(working_files)</code> takes a <code>{filename: content}</code> dict of disk files and returns <code>{\"staged\": [...], \"modified\": [...]}</code> as sorted filename lists.",
        "Include in <code>staged</code> every file in staging whose content differs from the latest commit (or all staged files before commit 1); include in <code>modified</code> every file in <code>working_files</code> whose content differs from staging."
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
        "Store an independent copy of the staging dictionary on every commit (<code>self.staging.copy()</code>) so future edits do not mutate past commits.",
        "In <code>status</code>, treat the latest committed files as <code>self.commits[-1][\"files\"]</code> when commits exist, else <code>{}</code>."
      ],
      solution: {
        code: "class MiniRepo:\n    def __init__(self):\n        self.staging = {}\n        self.commits = []\n\n    def stage(self, filename, content):\n        self.staging[filename] = content\n\n    def commit(self, message):\n        self.commits.append({\"message\": message, \"files\": self.staging.copy()})\n        return len(self.commits)\n\n    def status(self, working_files):\n        head = self.commits[-1][\"files\"] if self.commits else {}\n        staged = sorted(f for f, c in self.staging.items() if head.get(f) != c)\n        modified = sorted(f for f, c in working_files.items() if self.staging.get(f) != c)\n        return {\"staged\": staged, \"modified\": modified}",
        explain: [
          "Copying <code>self.staging</code> on commit mirrors Git's immutable snapshot model."
        ]
      }
    },
    variant: null
  },

  /* ------------------------------------------------------------------ 5.2 */
  {
    id: "s2-5.2",
    chapterId: "s2-ch5",
    number: "5.2",
    title: "Branches & Merging",
    pin: "<code>git switch -c feat</code> · <code>git switch main</code> · <code>git merge feat</code>",
    body: [
      {
        type: "p",
        html: "When trying a risky rewrite, you want your working version on <code>main</code> to stay untouched until the new idea works. A Git <strong>branch</strong> is a tiny movable pointer storing one commit ID, and <strong><code>HEAD</code></strong> points to whichever branch is currently active in your folder."
      },
      {
        type: "p",
        html: "Creating a branch with <code>git switch -c experiment</code> writes one 41-byte pointer file to the current commit. Committing on <code>experiment</code> advances only <code>experiment</code> while <code>main</code> stays behind:"
      },
      {
        type: "code",
        code: "# Branches are pointers inside a dict of commit IDs:\nbranches = {\"main\": \"c2\", \"experiment\": \"c2\"}\nHEAD = \"experiment\"\n# Making a new commit c3 advances only the active branch:\nbranches[HEAD] = \"c3\"\nprint(\"Branches:\", branches, \"| HEAD ->\", HEAD)"
      },
      { type: "break" },
      {
        type: "p",
        html: "Once the experiment works, switch back to <code>main</code> and run <code>git merge experiment</code>. If <code>main</code> has no new commits since the branch split, Git simply moves the <code>main</code> pointer forward (a <strong>fast-forward merge</strong>)."
      },
      {
        type: "p",
        html: "If both branches added new commits, Git finds their shared ancestor and combines both edits (a <strong>3-way merge</strong>). A <strong>merge conflict</strong> happens only when both branches modified the same lines—Git marks both versions in the file so you choose the final lines."
      },
      {
        type: "predict",
        question: "On `main` at c2, you run `git switch -c feat`, commit c3, then run `git switch main`. Which snapshot is now in your Working Tree?",
        code: "# main -> c2\n# feat -> c3 (parent: c2)\n# git switch main  =>  HEAD points to main",
        options: [
          "c2 (main stayed at c2; c3 stays safely on feat)",
          "c3 (switching branches merges automatically)",
          "c3 is deleted",
          "Git raises a merge conflict"
        ],
        correctIndex: 0,
        verify: false,
        explanation: "<code>main</code> still points to <code>c2</code>, so switching back restores snapshot <code>c2</code> while <code>feat</code> preserves <code>c3</code>."
      },
      { type: "break" },
      {
        type: "lab",
        id: "lab-git-branches",
        title: "Branch, Commit & Fast-Forward Merge Locally",
        intro: "Test creating a branch, switching back to see your file revert, and merging the branch into <code>main</code>.",
        steps: [
          {
            text: "Create a scratch repo with one commit on <code>main</code>.",
            cmd: "mkdir -p /tmp/git-lab-2 && cd /tmp/git-lab-2 && git init -b main && echo 'v1' > data.txt && git add data.txt && git commit -m \"Base\"",
            expect: "Creates root commit on main"
          },
          {
            text: "Create and switch to branch <code>feat</code>, update <code>data.txt</code>, and commit.",
            cmd: "git switch -c feat && echo 'v2' > data.txt && git add data.txt && git commit -m \"Update on feat\"",
            expect: "Switched to a new branch 'feat', followed by 1 commit on feat"
          },
          {
            text: "Switch back to <code>main</code> and inspect <code>data.txt</code>—notice it reverts to <code>v1</code>.",
            cmd: "git switch main && cat data.txt",
            expect: "v1"
          },
          {
            text: "Merge <code>feat</code> into <code>main</code>, verify <code>data.txt</code> is now <code>v2</code>, and remove the scratch folder.",
            cmd: "git merge feat && cat data.txt && cd ~ && rm -rf /tmp/git-lab-2",
            expect: "Fast-forward merge, prints v2, then removes /tmp/git-lab-2"
          }
        ]
      }
    ],
    task: {
      title: "Branch Pointer Simulator",
      prompt: "Model Git's branch pointers and <code>HEAD</code> in a small <code>BranchTable</code> class.",
      specs: [
        "<code>BranchTable(initial_commit)</code> starts with branch <code>\"main\"</code> pointing to <code>initial_commit</code> and <code>self.head = \"main\"</code>.",
        "<code>create_branch(name)</code> creates branch <code>name</code> pointing to the current commit (raise <code>ValueError</code> if <code>name</code> already exists) without switching <code>self.head</code>.",
        "<code>switch(name)</code> sets <code>self.head = name</code> (raise <code>ValueError</code> if <code>name</code> does not exist).",
        "<code>commit(new_id)</code> advances only the active branch (<code>self.head</code>) to <code>new_id</code>.",
        "<code>current_commit()</code> returns the commit ID pointed to by <code>self.head</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "bt = BranchTable('c1'); bt.create_branch('feat'); bt.switch('feat'); bt.commit('c2'); bt.switch('main'); bt.current_commit()", output: "'c1'" }
      ],
      tests: [
        {
          label: "Switching branches isolates commits on each pointer",
          testCode: "bt = BranchTable('c1')\nbt.create_branch('feat')\nbt.switch('feat')\nbt.commit('c2')\nfeat_tip = bt.current_commit()\nbt.switch('main')\nmain_tip = bt.current_commit()\n_result = (feat_tip, main_tip)",
          expectedReturnPy: "('c2', 'c1')"
        },
        {
          label: "Rejects duplicate branch creation and unknown branch switch",
          testCode: "bt = BranchTable('c1')\nerrs = 0\nfor op in (lambda: bt.create_branch('main'), lambda: bt.switch('ghost')):\n    try:\n        op()\n    except ValueError:\n        errs += 1\n_result = errs",
          expectedReturn: 2
        }
      ],
      astConstraints: [
        { kind: "require_node", node: "ClassDef", message: "Define BranchTable as a class." }
      ],
      hints: [
        "Store <code>self.branches = {\"main\": initial_commit}</code> and <code>self.head = \"main\"</code>; <code>current_commit()</code> returns <code>self.branches[self.head]</code>.",
        "Check <code>if name in self.branches:</code> in <code>create_branch</code> and <code>if name not in self.branches:</code> in <code>switch</code> to raise <code>ValueError</code> on invalid names."
      ],
      solution: {
        code: "class BranchTable:\n    def __init__(self, initial_commit):\n        self.branches = {\"main\": initial_commit}\n        self.head = \"main\"\n\n    def create_branch(self, name):\n        if name in self.branches:\n            raise ValueError(f\"Branch {name} already exists\")\n        self.branches[name] = self.branches[self.head]\n\n    def switch(self, name):\n        if name not in self.branches:\n            raise ValueError(f\"Unknown branch {name}\")\n        self.head = name\n\n    def commit(self, new_id):\n        self.branches[self.head] = new_id\n\n    def current_commit(self):\n        return self.branches[self.head]",
        explain: [
          "Representing branches as a dictionary of pointers makes switching and branching concrete."
        ]
      }
    },
    variant: null
  },

  /* ------------------------------------------------------------------ 5.3 */
  {
    id: "s2-5.3",
    chapterId: "s2-ch5",
    number: "5.3",
    title: "Ignoring Files with .gitignore",
    pin: "<code>.gitignore</code> excludes <code>.venv/</code>, <code>__pycache__/</code>, <code>*.pyc</code>, <code>.DS_Store</code>, <code>.env</code>",
    body: [
      {
        type: "p",
        html: "Every Python folder accumulates generated clutter: Python's pre-processed cache files (<code>.pyc</code> files inside <code>__pycache__/</code>), macOS Finder metadata (<code>.DS_Store</code>), virtual environments, or local secret keys. Committing those files bloats your history and can accidentally leak private credentials on GitHub."
      },
      {
        type: "p",
        html: "Placing a plain text file named <strong><code>.gitignore</code></strong> at the root of your repository tells Git which files and folders to skip automatically before you even run <code>git add</code>:"
      },
      {
        type: "table",
        headers: [".gitignore pattern", "What it excludes"],
        rows: [
          [".venv/", "Any folder named .venv/ and everything inside it"],
          ["__pycache__/  and  *.pyc", "Python's internal pre-processed cache files (.pyc)"],
          [".DS_Store", "macOS Finder folder metadata files"],
          [".env  /  my-projects/", "Local secret keys or private scratch folders"]
        ]
      },
      { type: "break" },
      {
        type: "p",
        html: "One important rule: <code>.gitignore</code> only ignores <em>untracked</em> files. If you already committed a secret or cache file before adding it to <code>.gitignore</code>, Git keeps tracking it until you remove it from staging with <code>git rm --cached &lt;file&gt;</code>."
      },
      {
        type: "predict",
        question: "Which entry in .gitignore prevents macOS metadata and Python cache folders from ever showing up in `git status`?",
        code: "# .gitignore\n__pycache__/\n*.pyc\n.DS_Store",
        options: [
          "Both __pycache__/ and .DS_Store (already shown above)",
          "Only .DS_Store",
          "Adding a comment # ignore caches",
          "Running git init a second time"
        ],
        correctIndex: 0,
        verify: false,
        explanation: "A trailing slash (<code>__pycache__/</code>) matches any directory with that name, and <code>.DS_Store</code> matches that exact filename anywhere in the repo."
      },
      { type: "break" },
      {
        type: "lab",
        id: "lab-gitignore",
        title: "Verify .gitignore Hides Untracked Clutter",
        intro: "See how Git stops showing ignored files the instant <code>.gitignore</code> is in place.",
        steps: [
          {
            text: "Create a scratch repo with a real script and a generated <code>debug.log</code> file.",
            cmd: "mkdir -p /tmp/git-lab-3 && cd /tmp/git-lab-3 && git init -b main && touch main.py debug.log && git status -s",
            expect: "Shows both ?? debug.log and ?? main.py"
          },
          {
            text: "Add <code>*.log</code> to <code>.gitignore</code> and re-check <code>git status -s</code>.",
            cmd: "echo '*.log' > .gitignore && git status -s",
            expect: "debug.log disappears; only ?? .gitignore and ?? main.py appear"
          },
          {
            text: "Remove the scratch folder.",
            cmd: "cd ~ && rm -rf /tmp/git-lab-3",
            expect: "(temporary folder removed)"
          }
        ]
      }
    ],
    task: {
      title: "Implement a .gitignore Matcher",
      prompt: "Write <code>is_ignored(path, ignore_text)</code> testing whether a relative file path matches any rule in a <code>.gitignore</code> file.",
      specs: [
        "<code>path</code> uses forward slashes (such as <code>\"src/pkg/app.pyc\"</code>); return <code>True</code> if any active rule matches, else <code>False</code>.",
        "Skip blank lines and comment lines starting with <code>#</code> inside <code>ignore_text</code>.",
        "Directory rules ending with <code>/</code> (such as <code>.venv/</code>) match files inside any folder with that exact name, without matching similarly prefixed filenames like <code>.venv_notes.txt</code>.",
        "Other rules match either the full path or the bare filename using simple shell wildcards (<code>*</code> matches any characters, e.g. <code>*.pyc</code> or exact names like <code>.DS_Store</code>)."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "is_ignored('src/mod.pyc', '.venv/\\n*.pyc\\n')", output: "True" },
        { input: "is_ignored('.venv_notes.txt', '.venv/\\n')", output: "False" }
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
        "Python's standard <code>fnmatch.fnmatch(text, pattern)</code> handles <code>*</code> wildcards cleanly.",
        "Split <code>path.strip(\"/\")</code> on <code>\"/\"</code> into <code>parts</code>: parent folders are <code>parts[:-1]</code> and the filename is <code>parts[-1]</code>.",
        "For a directory rule <code>pat.endswith(\"/\")</code>, check <code>pat[:-1] in parts[:-1]</code>; otherwise test <code>fnmatch.fnmatch(path, pat) or fnmatch.fnmatch(parts[-1], pat)</code>."
      ],
      solution: {
        code: "import fnmatch\n\n\ndef is_ignored(path, ignore_text):\n    parts = path.strip(\"/\").split(\"/\")\n    filename = parts[-1]\n    for raw in ignore_text.splitlines():\n        pat = raw.strip()\n        if not pat or pat.startswith(\"#\"):\n            continue\n        if pat.endswith(\"/\"):\n            folder = pat[:-1]\n            if folder in parts[:-1]:\n                return True\n        elif fnmatch.fnmatch(path, pat) or fnmatch.fnmatch(filename, pat):\n            return True\n    return False",
        explain: [
          "Checking <code>folder in parts[:-1]</code> guarantees directory rules match only parent folders, never filenames sharing a prefix."
        ]
      }
    },
    variant: null
  },

  /* ------------------------------------------------------------------ 5.4 */
  {
    id: "s2-5.4",
    chapterId: "s2-ch5",
    number: "5.4",
    title: "Remotes, GitHub & Solo Workflow",
    pin: "<code>git status</code> → <code>git diff</code> → <code>git add</code> → <code>git commit</code> → <code>git push</code>",
    body: [
      {
        type: "p",
        html: "<strong>GitHub</strong> hosts remote copies of Git repositories online for backup and collaboration. Because Git is distributed, your laptop holds a complete standalone repository with full history, and GitHub holds another copy conventionally named <strong><code>origin</code></strong>:"
      },
      {
        type: "table",
        headers: ["Command", "What it does"],
        rows: [
          ["git clone <url>", "Download a full copy of a GitHub repo and name it origin"],
          ["git push origin main", "Upload your local commits on main to GitHub"],
          ["git pull", "Fetch new commits from GitHub and merge into your active branch"],
          ["git diff  /  git restore <file>", "Inspect unstaged edits / discard broken edits back to last commit"]
        ]
      },
      { type: "break" },
      {
        type: "p",
        html: "Every commit points backward to its older parent commit (never in a loop), forming a one-way branching history called a <strong>DAG</strong> (directed acyclic graph)."
      },
      {
        type: "p",
        html: "When two branches diverge and you run <code>git merge</code>, Git walks backward from both branch tips to locate their most recent shared ancestor—the <strong>merge base</strong>—and combines both branches' edits relative to that shared snapshot:"
      },
      {
        type: "code",
        code: "# Commit graph: c1 <- c2 <- c3 (main)  and  c2 <- c4 (feature)\nparents = {\"c1\": None, \"c2\": \"c1\", \"c3\": \"c2\", \"c4\": \"c2\"}\n\ndef ancestors(node):\n    seen = []\n    while node is not None:\n        seen.append(node)\n        node = parents[node]\n    return seen\n\nprint(\"main lineage:\", ancestors(\"c3\"))\nprint(\"feat lineage:\", ancestors(\"c4\"))"
      },
      { type: "break" },
      {
        type: "lab",
        id: "lab-git-solo-workflow",
        title: "Daily Solo Git & GitHub Checklist",
        intro: "Run this workflow whenever you start or update a real project locally (never publish secrets or virtual environments).",
        steps: [
          {
            text: "Inspect what changed before staging anything.",
            cmd: "git status && git diff",
            expect: "Lists modified/untracked files and exact line-by-line changes"
          },
          {
            text: "Stage specific files and commit with a short message explaining why.",
            cmd: "git add <files> && git commit -m \"Short clear message\"",
            expect: "[main <hash>] Short clear message"
          },
          {
            text: "Push your local commits to GitHub (add <code>-u origin main</code> the first time so later pushes only need <code>git push</code>).",
            cmd: "git push",
            expect: "Uploads new commits to origin/main cleanly"
          }
        ]
      }
    ],
    task: {
      title: "Find Git's Merge Base",
      prompt: "Write <code>find_merge_base(parents, commit_a, commit_b)</code> finding the most recent common ancestor of two commits in a commit history.",
      specs: [
        "<code>parents</code> maps each commit ID to its single parent commit ID (or <code>None</code> for a root commit).",
        "A commit counts as an ancestor of itself (so if <code>commit_a</code> is an ancestor of <code>commit_b</code>, return <code>commit_a</code>).",
        "Return the closest common ancestor of <code>commit_a</code> and <code>commit_b</code>, or <code>None</code> if the two commits share no common history."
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
        "Walk backward from <code>commit_a</code> storing every visited commit ID in a <code>set</code>.",
        "Then walk backward from <code>commit_b</code> and return the very first commit ID present in that set."
      ],
      solution: {
        code: "def find_merge_base(parents, commit_a, commit_b):\n    seen = set()\n    cur = commit_a\n    while cur is not None:\n        seen.add(cur)\n        cur = parents.get(cur)\n\n    cur = commit_b\n    while cur is not None:\n        if cur in seen:\n            return cur\n        cur = parents.get(cur)\n    return None",
        explain: [
          "Storing <code>commit_a</code>'s ancestors in a <code>set</code> makes each check O(1) while walking back from <code>commit_b</code>."
        ]
      }
    },
    variant: null
  },

  /* ------------------------------------------------------------------ 5.5 */
  {
    id: "s2-5.5",
    chapterId: "s2-ch5",
    number: "5.5",
    title: "Chapter 5 Review",
    body: [],
    task: {
      title: "Compare Two Commit Snapshots",
      prompt: "Write <code>diff_snapshots(old_files, new_files)</code> summarizing which files were added, removed, or modified between two Git commits.",
      specs: [
        "<code>old_files</code> and <code>new_files</code> are dictionaries mapping filename strings to file content strings.",
        "Return <code>{\"added\": [...], \"removed\": [...], \"modified\": [...]}</code> where each list is sorted alphabetically.",
        "Unchanged files must not appear in any list."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "diff_snapshots({'a.py': 'v1', 'b.py': 'x'}, {'a.py': 'v2', 'c.py': 'y'})", output: "{'added': ['c.py'], 'removed': ['b.py'], 'modified': ['a.py']}" }
      ],
      tests: [
        {
          label: "Detects added, removed, modified, and ignores unchanged",
          call: "diff_snapshots",
          args: [{ "a.py": "v1", "b.py": "x", "same.py": "ok" }, { "a.py": "v2", "c.py": "y", "same.py": "ok" }],
          expectedReturn: { added: ["c.py"], removed: ["b.py"], modified: ["a.py"] }
        },
        {
          label: "Identical snapshots return empty lists",
          call: "diff_snapshots",
          args: [{ "a.py": "v1" }, { "a.py": "v1" }],
          expectedReturn: { added: [], removed: [], modified: [] }
        }
      ],
      astConstraints: [],
      hints: [
        "Use set operations on <code>set(old_files)</code> and <code>set(new_files)</code> to find added (<code>new - old</code>), removed (<code>old - new</code>), and shared (<code>old &amp; new</code>) filenames.",
        "Keep only shared keys where <code>old_files[k] != new_files[k]</code> for <code>modified</code>, and wrap all three lists with <code>sorted(...)</code>."
      ],
      solution: {
        code: "def diff_snapshots(old_files, new_files):\n    old_keys = set(old_files)\n    new_keys = set(new_files)\n    added = sorted(new_keys - old_keys)\n    removed = sorted(old_keys - new_keys)\n    modified = sorted(k for k in (old_keys & new_keys) if old_files[k] != new_files[k])\n    return {\"added\": added, \"removed\": removed, \"modified\": modified}",
        explain: [
          "Because Git commits store full snapshots, computing a diff between any two commits is a direct comparison of their file maps."
        ]
      }
    },
    variant: null
  }
];
