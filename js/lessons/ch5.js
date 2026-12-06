/* Chapter 5: Strings & Lists (Lessons 5.1–5.5 + 5.6 Mini-Program) */

export const CH5_LESSONS = [
  {
    id: "5.1",
    chapterId: "ch5",
    number: "5.1",
    title: "Indexing & Slicing",
    pin: "<code>s[0]</code> first · <code>s[-1]</code> last · <code>s[start:stop:step]</code> · <code>s[::-1]</code> reversed",
    body: [
      {
        type: "p",
        html: "A string is an ordered sequence of characters, and you often need to inspect a specific piece — the first letter, the last 4 characters of a filename, or a reversed word. Python numbers positions from <strong><code>0</code></strong> (offset 0 from the start), so a string of length <code>n</code> has indices <code>0</code> through <code>n - 1</code>."
      },
      {
        type: "p",
        html: "Built-in <code>len(s)</code> (short for <em>length</em>) returns the number of characters in <code>s</code>. Negative indices count backward from the end, so <code>s[-1]</code> is always the last character without writing <code>s[len(s) - 1]</code>."
      },
      { type: "break" },
      {
        type: "p",
        html: "To grab a range of characters, use a <strong>slice</strong>: <code>s[start:stop:step]</code> copies from <code>start</code> up to (excluding) <code>stop</code>. Excluding <code>stop</code> makes splits fit cleanly: <code>word[:2] + word[2:]</code> always rebuilds <code>word</code> with no duplicate character. Setting <code>step = -1</code> walks backward (<code>s[::-1]</code> reverses <code>s</code>):"
      },
      {
        type: "code",
        code: "word = \"ORBIT\"\nprint(word[0], word[-1])    # O T\nprint(word[1:4])            # RBI\nprint(word[:2] + word[2:])  # ORBIT\nprint(word[::-1])           # TIBRO"
      },
      { type: "break" },
      {
        type: "p",
        html: "Watch one difference: asking for a single out-of-range index (<code>word[10]</code>) crashes with <code>IndexError</code>, whereas slicing stops safely at the ends (<code>word[2:99]</code> returns <code>\"BIT\"</code>). Another handy string method is <code>s.replace(old, new)</code>, which returns a copy with every match of <code>old</code> replaced by <code>new</code>."
      }
    ],
    task: {
      title: "Palindrome Checker",
      prompt: "Write <code>is_palindrome(text)</code> returning <code>True</code> if <code>text</code> reads the same forward and backward (ignoring spaces and case).",
      specs: [
        "Define <code>def is_palindrome(text):</code>.",
        "Ignore spaces and uppercase/lowercase differences (treat an empty string as a palindrome).",
        "Return <code>True</code> or <code>False</code>."
      ],
      examples: [
        { input: "is_palindrome('Race car')", output: "True" },
        { input: "is_palindrome('Python')", output: "False" }
      ],
      usesInput: false,
      defaultSampleInputs: [],
      tests: [
        { label: "Race car -> True", call: "is_palindrome", args: ["Race car"], expectedReturn: true },
        { label: "level -> True", call: "is_palindrome", args: ["level"], expectedReturn: true },
        { label: "Never odd or even -> True", call: "is_palindrome", args: ["Never odd or even"], expectedReturn: true },
        { label: "Python -> False", call: "is_palindrome", args: ["Python"], expectedReturn: false },
        { label: "Empty string -> True", call: "is_palindrome", args: [""], expectedReturn: true }
      ],
      astConstraints: [],
      hints: [
        "Clean first: <code>cleaned = text.lower().replace(\" \", \"\")</code>.",
        "Return <code>cleaned == cleaned[::-1]</code>."
      ],
      solution: {
        code: "def is_palindrome(text):\n    cleaned = text.lower().replace(\" \", \"\")\n    return cleaned == cleaned[::-1]",
        explain: [
          "<code>.replace(\" \", \"\")</code> removes interior spaces too, and <code>[::-1]</code> reverses the cleaned string."
        ]
      }
    },
    variant: {
      title: "Mask Card Digits",
      prompt: "Write <code>mask_card(number)</code> replacing every character except the last 4 with <code>*</code>.",
      specs: [
        "Define <code>def mask_card(number):</code>.",
        "If <code>len(number) &lt;= 4</code>, return <code>number</code> unchanged; else mask the prefix and append <code>number[-4:]</code>."
      ],
      examples: [
        { input: "mask_card('4111222233334444')", output: "'************4444'" }
      ],
      usesInput: false,
      defaultSampleInputs: [],
      tests: [
        { label: "16-digit card", call: "mask_card", args: ["4111222233334444"], expectedReturn: "************4444" },
        { label: "6-char code", call: "mask_card", args: ["998877"], expectedReturn: "**8877" },
        { label: "4 chars unchanged", call: "mask_card", args: ["1234"], expectedReturn: "1234" },
        { label: "2 chars unchanged", call: "mask_card", args: ["42"], expectedReturn: "42" }
      ],
      astConstraints: [],
      hints: [
        "Return <code>\"*\" * (len(number) - 4) + number[-4:]</code> when length exceeds 4."
      ],
      solution: {
        code: "def mask_card(number):\n    if len(number) <= 4:\n        return number\n    return \"*\" * (len(number) - 4) + number[-4:]",
        explain: [
          "Negative slice <code>number[-4:]</code> always captures the final four characters."
        ]
      }
    }
  },

  {
    id: "5.2",
    chapterId: "ch5",
    number: "5.2",
    title: "String Immutability, split() & join()",
    pin: "Strings are immutable (<code>s = s.upper()</code>) · <code>s.split()</code> · <code>sep.join(words)</code>",
    body: [
      {
        type: "p",
        html: "Calling <code>s.upper()</code> by itself leaves <code>s</code> unchanged because strings in Python are <strong>immutable</strong> — once created, their characters cannot be edited in place (writing <code>s[0] = \"X\"</code> raises <code>TypeError</code>)."
      },
      {
        type: "p",
        html: "Instead, every string method creates and returns a <em>brand-new</em> string. If you forget to save that returned string back into a variable (<code>s = s.upper()</code>), the original <code>s</code> stays unchanged."
      },
      { type: "break" },
      {
        type: "p",
        html: "To break text into words or columns, use <code>.split()</code>: with no argument it collapses runs of spaces and trims the ends; with a delimiter like <code>.split(\",\")</code> it splits on every exact comma (preserving empty fields like <code>\"a,,b\"</code>). To glue a list of strings back together, call <code>sep.join(words)</code>:"
      },
      {
        type: "code",
        code: "messy = \"  ada   lovelace  \"\nwords = messy.split()\nprint(words)\nprint(\"-\".join(words))\nprint(\"a,b,c\".split(\",\"))"
      }
    ],
    task: {
      title: "Normalize Full Name",
      prompt: "Write <code>normalize_name(raw)</code> removing extra whitespace and capitalizing each word.",
      specs: [
        "Define <code>def normalize_name(raw):</code>.",
        "Collapse runs of spaces or tabs into single spaces, remove outer whitespace, and capitalize the first letter of each word (return <code>\"\"</code> for blank input)."
      ],
      examples: [
        { input: "normalize_name('  ada   LOVELACE ')", output: "'Ada Lovelace'" }
      ],
      usesInput: false,
      defaultSampleInputs: [],
      tests: [
        { label: "Extra spaces & mixed case", call: "normalize_name", args: ["  ada   LOVELACE "], expectedReturn: "Ada Lovelace" },
        { label: "Lowercase two words", call: "normalize_name", args: ["marie curie"], expectedReturn: "Marie Curie" },
        { label: "Tabs & multiple spaces", call: "normalize_name", args: ["  carl\t edward   sagan "], expectedReturn: "Carl Edward Sagan" },
        { label: "Blank input -> ''", call: "normalize_name", args: ["   "], expectedReturn: "" }
      ],
      astConstraints: [],
      hints: [
        "<code>\" \".join(raw.split()).title()</code> handles tabs, extra spaces, and blank input cleanly."
      ],
      solution: {
        code: "def normalize_name(raw):\n    return \" \".join(raw.split()).title()",
        explain: [
          "<code>raw.split()</code> collapses all whitespace runs and produces <code>[]</code> for blank input."
        ]
      }
    },
    variant: {
      title: "Initials Extractor",
      prompt: "Write <code>initials(full_name)</code> returning dot-separated uppercase initials (e.g., <code>'Albert Einstein'</code> → <code>'A.E.'</code>).",
      specs: [
        "Define <code>def initials(full_name):</code> returning <code>\"\"</code> on blank input."
      ],
      examples: [
        { input: "initials('Albert Einstein')", output: "'A.E.'" }
      ],
      usesInput: false,
      defaultSampleInputs: [],
      tests: [
        { label: "Albert Einstein -> A.E.", call: "initials", args: ["Albert Einstein"], expectedReturn: "A.E." },
        { label: "Three names", call: "initials", args: ["  carl   edward sagan "], expectedReturn: "C.E.S." },
        { label: "Blank -> ''", call: "initials", args: ["   "], expectedReturn: "" }
      ],
      astConstraints: [],
      hints: [
        "Loop over <code>full_name.split()</code> and append <code>word[0].upper() + \".\"</code>."
      ],
      solution: {
        code: "def initials(full_name):\n    result = \"\"\n    for word in full_name.split():\n        result += word[0].upper() + \".\"\n    return result",
        explain: [
          "Splitting first handles arbitrary spaces and returns <code>\"\"</code> on blank strings."
        ]
      }
    }
  },

  {
    id: "5.3",
    chapterId: "ch5",
    number: "5.3",
    title: "Lists & Transforming Collections",
    pin: "<code>lst.append(x)</code> (returns <code>None</code>) · <code>len()</code> <code>sum()</code> <code>min()</code> <code>max()</code>",
    body: [
      {
        type: "p",
        html: "Tracking 100 quiz scores or a growing shopping cart with separate variables (<code>score1</code>, <code>score2</code>, ..., <code>score100</code>) is unworkable. A <strong>list</strong> stores an ordered collection of values under one name in square brackets: <code>scores = [88, 92, 79]</code>."
      },
      {
        type: "p",
        html: "Everything you learned about indexing and slicing works on lists too, plus built-ins like <code>len()</code>, <code>sum()</code>, <code>min()</code>, and <code>max()</code>."
      },
      { type: "break" },
      {
        type: "p",
        html: "Unlike strings, <strong>lists are mutable</strong> — you can edit them in place: replace an item (<code>scores[0] = 95</code>), add to the end (<code>scores.append(100)</code>), or remove and return the last item (<code>scores.pop()</code>)."
      },
      {
        type: "p",
        html: "<strong>Common beginner bug:</strong> because <code>.append()</code> edits the list in place, it returns <code>None</code>. Writing <code>scores = scores.append(100)</code> accidentally overwrites <code>scores</code> with <code>None</code> — just write <code>scores.append(100)</code> on its own line."
      },
      {
        type: "predict",
        question: "What does this buggy snippet print?",
        code: "nums = [1, 2]\nnums = nums.append(3)\nprint(nums)",
        options: ["[1, 2, 3]", "[1, 2]", "None", "Error"],
        correctIndex: 2,
        explanation: "<code>nums.append(3)</code> modifies the list in place and returns <code>None</code>, so assigning the result back replaces <code>nums</code> with <code>None</code>."
      },
      { type: "break" },
      {
        type: "p",
        html: "Loop directly over elements with <code>for x in nums:</code> and collect matching results into a new list:"
      },
      {
        type: "code",
        code: "nums = [4, 12, 7, 19]\nnums.append(3)\nprint(\"Mean:\", sum(nums) / len(nums))\n\nbig = []\nfor x in nums:\n    if x >= 10:\n        big.append(x)\nprint(\"At least 10:\", big)"
      }
    ],
    task: {
      title: "Filter Above Average",
      prompt: "Write <code>above_average(nums)</code> returning a new list of all numbers strictly greater than the list's mean.",
      specs: [
        "Define <code>def above_average(nums):</code>.",
        "Return <code>[]</code> if <code>nums</code> is empty (avoid division by zero).",
        "Otherwise return elements strictly greater than <code>sum(nums) / len(nums)</code> in original order."
      ],
      examples: [
        { input: "above_average([10, 20, 30, 40])", output: "[30, 40]" },
        { input: "above_average([])", output: "[]" }
      ],
      usesInput: false,
      defaultSampleInputs: [],
      tests: [
        { label: "[10, 20, 30, 40] -> [30, 40]", call: "above_average", args: [[10, 20, 30, 40]], expectedReturn: [30, 40] },
        { label: "All equal -> []", call: "above_average", args: [[5, 5, 5]], expectedReturn: [] },
        { label: "Negatives [-10, -2, -6] -> [-2]", call: "above_average", args: [[-10, -2, -6]], expectedReturn: [-2] },
        { label: "Empty -> []", call: "above_average", args: [[]], expectedReturn: [] }
      ],
      astConstraints: [],
      hints: [
        "Guard empty input with <code>if not nums: return []</code> before dividing by <code>len(nums)</code>.",
        "Compute <code>mean = sum(nums) / len(nums)</code>, then loop over <code>nums</code> and append each <code>x &gt; mean</code> to a new list."
      ],
      solution: {
        code: "def above_average(nums):\n    if not nums:\n        return []\n    mean = sum(nums) / len(nums)\n    result = []\n    for x in nums:\n        if x > mean:\n            result.append(x)\n    return result",
        explain: [
          "Checking <code>if not nums:</code> avoids dividing by zero on empty lists."
        ]
      }
    },
    variant: {
      title: "Running Cumulative Sum",
      prompt: "Write <code>running_sum(nums)</code> returning the prefix sums of <code>nums</code>.",
      specs: [
        "Define <code>def running_sum(nums):</code> (<code>[2, 5, -1, 4]</code> → <code>[2, 7, 6, 10]</code>)."
      ],
      examples: [
        { input: "running_sum([2, 5, -1, 4])", output: "[2, 7, 6, 10]" }
      ],
      usesInput: false,
      defaultSampleInputs: [],
      tests: [
        { label: "[2, 5, -1, 4] -> [2, 7, 6, 10]", call: "running_sum", args: [[2, 5, -1, 4]], expectedReturn: [2, 7, 6, 10] },
        { label: "Single item", call: "running_sum", args: [[9]], expectedReturn: [9] },
        { label: "Empty", call: "running_sum", args: [[]], expectedReturn: [] }
      ],
      astConstraints: [],
      hints: [
        "Update <code>total += x</code> on each pass and append <code>total</code> to <code>out</code>."
      ],
      solution: {
        code: "def running_sum(nums):\n    total = 0\n    out = []\n    for x in nums:\n        total += x\n        out.append(total)\n    return out",
        explain: [
          "One pass computes every cumulative sum cleanly."
        ]
      }
    }
  },

  {
    id: "5.4",
    chapterId: "ch5",
    number: "5.4",
    title: "Mutability, Aliasing & Safe Copying",
    pin: "Copy lists with <code>a.copy()</code> / <code>list(a)</code> · build a new list when filtering",
    body: [
      {
        type: "p",
        html: "In Lesson 1.2, changing <code>a = 20</code> left <code>b</code> at <code>10</code> because assignment never copies data — it points two names to the same object, and numbers cannot be edited in place."
      },
      {
        type: "p",
        html: "Lists <em>can</em> be edited in place. When two names point to the same list (called <strong>aliasing</strong>), mutating it through one name changes what the other name sees:"
      },
      {
        type: "predict",
        question: "What does this snippet print?",
        code: "a = [1, 2]\nb = a\nb.append(3)\nprint(a)",
        options: ["[1, 2]", "[1, 2, 3]", "[3]", "Error"],
        correctIndex: 1,
        explanation: "<code>b = a</code> makes both names point to the exact same list object in memory, so <code>b.append(3)</code> mutates <code>a</code> too. Make an independent <strong>shallow copy</strong> (copying only the outer list) with <code>a.copy()</code> or <code>list(a)</code>; nested lists need deep copying, covered in Stage 2."
      },
      { type: "break" },
      {
        type: "p",
        html: "A second trap: <strong>never remove items from a list while looping over that same list</strong>. When <code>bad.remove(x)</code> deletes the first matching value <code>x</code>, every later item slides one index left while Python's loop steps one index right — silently skipping the next item:"
      },
      {
        type: "code",
        code: "bad = [1, -1, -2, 3]\nfor x in bad:\n    if x < 0:\n        bad.remove(x)   # skips -2!\nprint(\"Buggy result:\", bad)"
      },
      {
        type: "p",
        html: "Build and return a brand-new list instead — it avoids both skipping elements and accidentally modifying a caller's input list."
      }
    ],
    task: {
      title: "Remove Negatives Without Mutating",
      prompt: "Write <code>remove_negatives(nums)</code> returning a new list containing only elements <code>&gt;= 0</code>, without mutating <code>nums</code>.",
      specs: [
        "Define <code>def remove_negatives(nums):</code>.",
        "Preserve order and handle consecutive negatives like <code>[-1, -2, -3]</code>.",
        "Leave the caller's original list untouched."
      ],
      examples: [
        { input: "remove_negatives([1, -1, -2, 0, 3])", output: "[1, 0, 3]" }
      ],
      usesInput: false,
      defaultSampleInputs: [],
      tests: [
        { label: "Consecutive negatives", call: "remove_negatives", args: [[1, -1, -2, 0, 3]], expectedReturn: [1, 0, 3], checkUnmutated: true },
        { label: "All negatives -> []", call: "remove_negatives", args: [[-5, -2, -9]], expectedReturn: [], checkUnmutated: true },
        { label: "No negatives", call: "remove_negatives", args: [[0, 4, 8]], expectedReturn: [0, 4, 8], checkUnmutated: true },
        { label: "Empty", call: "remove_negatives", args: [[]], expectedReturn: [], checkUnmutated: true }
      ],
      astConstraints: [],
      hints: [
        "Create an empty list <code>kept = []</code> instead of calling <code>.remove()</code> on <code>nums</code>.",
        "Loop <code>for x in nums:</code>, append every <code>x &gt;= 0</code> to <code>kept</code>, and return <code>kept</code>."
      ],
      solution: {
        code: "def remove_negatives(nums):\n    kept = []\n    for x in nums:\n        if x >= 0:\n            kept.append(x)\n    return kept",
        explain: [
          "Building a new list leaves the caller's list untouched and never skips elements."
        ]
      }
    },
    variant: {
      title: "Deduplicate Preserving Order",
      prompt: "Write <code>unique_in_order(items)</code> returning a new list keeping only the first occurrence of each item.",
      specs: [
        "Define <code>def unique_in_order(items):</code> without mutating <code>items</code>."
      ],
      examples: [
        { input: "unique_in_order([3, 1, 3, 2, 1])", output: "[3, 1, 2]" }
      ],
      usesInput: false,
      defaultSampleInputs: [],
      tests: [
        { label: "Integers", call: "unique_in_order", args: [[3, 1, 3, 2, 1]], expectedReturn: [3, 1, 2], checkUnmutated: true },
        { label: "Strings", call: "unique_in_order", args: [["a", "a", "b", "a"]], expectedReturn: ["a", "b"], checkUnmutated: true },
        { label: "Empty", call: "unique_in_order", args: [[]], expectedReturn: [], checkUnmutated: true }
      ],
      astConstraints: [],
      hints: [
        "Append <code>item</code> only when <code>item not in result</code>."
      ],
      solution: {
        code: "def unique_in_order(items):\n    result = []\n    for item in items:\n        if item not in result:\n            result.append(item)\n    return result",
        explain: [
          "Testing <code>item not in result</code> preserves first-seen order without touching the input."
        ]
      }
    }
  },

  {
    id: "5.5",
    chapterId: "ch5",
    number: "5.5",
    title: "Fix the Bug: List Loop Traps",
    body: [
      {
        type: "p",
        html: "Python offers two ways to sort: <code>nums.sort()</code> reorders a list in place (mutating the original and returning <code>None</code>), while built-in <code>sorted(nums)</code> returns a brand-new sorted list without touching <code>nums</code>."
      },
      {
        type: "p",
        html: "The starter code in the editor hits two common list bugs: accessing <code>nums[i + 1]</code> on the last index (<code>IndexError</code>), and mutating the caller's list with <code>nums.sort()</code>. Click <strong>Check</strong> or <strong>Step</strong> to inspect the failure, then fix both bugs."
      }
    ],
    task: {
      title: "Fix sorted_gaps(nums)",
      prompt: "Return the gaps between consecutive values in ascending order without mutating <code>nums</code>.",
      specs: [
        "Sort a copy with <code>s = sorted(nums)</code>.",
        "Loop safely up to <code>range(len(s) - 1)</code> and append <code>s[i + 1] - s[i]</code>.",
        "Return <code>[]</code> when <code>nums</code> has fewer than 2 items."
      ],
      starterCode: "def sorted_gaps(nums):\n    nums.sort()\n    gaps = []\n    for i in range(len(nums)):\n        gaps.append(nums[i + 1] - nums[i])\n    return gaps\n",
      examples: [
        { input: "sorted_gaps([10, 3, 7, 15])", output: "[4, 3, 5]" },
        { input: "sorted_gaps([5])", output: "[]" }
      ],
      usesInput: false,
      defaultSampleInputs: [],
      tests: [
        { label: "[10, 3, 7, 15] -> [4, 3, 5]", call: "sorted_gaps", args: [[10, 3, 7, 15]], expectedReturn: [4, 3, 5], checkUnmutated: true },
        { label: "Single item -> []", call: "sorted_gaps", args: [[5]], expectedReturn: [], checkUnmutated: true },
        { label: "Empty -> []", call: "sorted_gaps", args: [[]], expectedReturn: [], checkUnmutated: true }
      ],
      astConstraints: [],
      hints: [
        "Replace <code>nums.sort()</code> with <code>s = sorted(nums)</code>.",
        "Stop the index loop one step earlier: <code>range(len(s) - 1)</code>."
      ],
      solution: {
        code: "def sorted_gaps(nums):\n    s = sorted(nums)\n    gaps = []\n    for i in range(len(s) - 1):\n        gaps.append(s[i + 1] - s[i])\n    return gaps",
        explain: [
          "<code>sorted(nums)</code> avoids mutating the caller's list, and <code>range(len(s) - 1)</code> stays strictly within bounds (both <code>range(0)</code> and <code>range(-1)</code> loop zero times)."
        ]
      }
    },
    variant: null
  },

  {
    id: "5.6",
    chapterId: "ch5",
    number: "5.6",
    title: "Word Guessing Core (Hangman)",
    isMiniProgram: true,
    pin: "<code>ch in guessed</code> · <code>\" \".join(pieces)</code> · count unique wrong letters",
    body: [
      {
        type: "p",
        html: "Build the core logic engine behind a <strong>Hangman / Word Guessing</strong> game using strings, lists, and helper functions."
      },
      {
        type: "p",
        html: "A word game splits cleanly into two functions. <code>mask_word(secret, guessed)</code> formats the revealed letters, while <code>game_status(secret, guessed, max_wrong=6)</code> tracks unique wrong letters and reports <code>\"won\"</code>, <code>\"lost\"</code>, or <code>\"playing\"</code>:"
      },
      {
        type: "table",
        headers: ["secret", "guessed", "mask_word", "Unique wrong count"],
        rows: [
          ["\"python\"", "['p', 'z', 't', 'z']", "\"p _ t _ _ _\"", "1 ('z' counted once)"],
          ["\"mars\"", "['m', 'a', 'r', 's']", "\"m a r s\"", "0 -> \"won\""]
        ]
      }
    ],
    task: {
      title: "Hangman Engine",
      prompt: "Implement the display mask and win/loss status functions for a word guessing game.",
      specs: [
        "Define <code>def mask_word(secret, guessed):</code> where <code>secret</code> is a lowercase word and <code>guessed</code> is a list of lowercase guessed letters.",
        "For each character in <code>secret</code>, show the character if it is in <code>guessed</code>, otherwise <code>\"_\"</code>, and join them with single spaces (e.g., <code>\"p _ t h _ n\"</code>).",
        "Define <code>def game_status(secret, guessed, max_wrong=6):</code>.",
        "Return <code>\"won\"</code> if every letter of <code>secret</code> appears in <code>guessed</code>.",
        "Otherwise count how many unique letters in <code>guessed</code> do <em>not</em> appear in <code>secret</code>; return <code>\"lost\"</code> if that count is <code>&gt;= max_wrong</code>, else <code>\"playing\"</code>."
      ],
      examples: [
        { input: "mask_word('python', ['p', 't', 'h', 'n'])", output: "'p _ t h _ n'" },
        { input: "game_status('mars', ['m', 'a', 'r', 's'])", output: "'won'" },
        { input: "game_status('mars', ['x', 'y', 'z'], max_wrong=3)", output: "'lost'" }
      ],
      usesInput: false,
      defaultSampleInputs: [],
      tests: [
        { label: "Partial mask", call: "mask_word", args: ["python", ["p", "t", "h", "n"]], expectedReturn: "p _ t h _ n" },
        { label: "No matches yet", call: "mask_word", args: ["orbit", ["a", "e"]], expectedReturn: "_ _ _ _ _" },
        { label: "Repeated letters revealed together", call: "mask_word", args: ["stellar", ["l", "s"]], expectedReturn: "s _ _ l l _ _" },
        { label: "All letters found -> won", call: "game_status", args: ["mars", ["m", "x", "a", "r", "s"]], expectedReturn: "won" },
        { label: "Reached max_wrong -> lost", call: "game_status", args: ["mars", ["x", "y", "z"], 3], expectedReturn: "lost" },
        { label: "Duplicate wrong guess counted once", call: "game_status", args: ["mars", ["x", "x", "y"], 3], expectedReturn: "playing" },
        { label: "Still in progress -> playing", call: "game_status", args: ["mars", ["m", "x"]], expectedReturn: "playing" }
      ],
      astConstraints: [],
      hints: [
        "In <code>mask_word</code>, build a list <code>pieces = []</code> appending <code>ch</code> if <code>ch in guessed</code> else <code>\"_\"</code>, then return <code>\" \".join(pieces)</code>.",
        "In <code>game_status</code>, first check if every <code>ch</code> in <code>secret</code> is in <code>guessed</code> — if so, return <code>\"won\"</code>.",
        "To count unique wrong guesses, collect each <code>g</code> in <code>guessed</code> where <code>g not in secret</code> and <code>g not in wrong</code>, then compare <code>len(wrong) &gt;= max_wrong</code>."
      ],
      solution: {
        code: "def mask_word(secret, guessed):\n    pieces = []\n    for ch in secret:\n        if ch in guessed:\n            pieces.append(ch)\n        else:\n            pieces.append(\"_\")\n    return \" \".join(pieces)\n\ndef game_status(secret, guessed, max_wrong=6):\n    all_found = True\n    for ch in secret:\n        if ch not in guessed:\n            all_found = False\n            break\n    if all_found:\n        return \"won\"\n\n    wrong = []\n    for g in guessed:\n        if g not in secret and g not in wrong:\n            wrong.append(g)\n    if len(wrong) >= max_wrong:\n        return \"lost\"\n    return \"playing\"",
        explain: [
          "Keeping <code>mask_word</code> and <code>game_status</code> as self-contained functions makes the game logic easy to test and connect to any user interface."
        ]
      }
    },
    variant: null
  },

  /* ------------------------------------------------------------------ 5.7 Chapter review */
  {
    id: "5.7",
    chapterId: "ch5",
    number: "5.7",
    title: "Chapter 5 Review",
    body: [],
    task: {
      title: "Initials",
      prompt: "Write a function that turns a full name into its initials.",
      specs: [
        "Define <code>initials(name)</code> that returns a string such as <code>\"A.L.\"</code> for <code>\"Ada Lovelace\"</code>.",
        "Each word contributes its first letter in upper case, followed by a dot.",
        "Extra spaces at the ends or between words must not create empty initials."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        {
          input: "initials(\"Ada Lovelace\")",
          output: "\"A.L.\""
        }
      ],
      tests: [
        {
          label: "Two words",
          call: "initials",
          args: [
            "Ada Lovelace"
          ],
          expectedReturn: "A.L."
        },
        {
          label: "Lower case, extra spaces",
          call: "initials",
          args: [
            "  grace   brewster hopper "
          ],
          expectedReturn: "G.B.H."
        },
        {
          label: "One word",
          call: "initials",
          args: [
            "Feynman"
          ],
          expectedReturn: "F."
        }
      ],
      astConstraints: [],
      hints: [
        "<code>name.split()</code> with no argument splits on any run of spaces and ignores spaces at the ends.",
        "Build a list of pieces like <code>\"A.\"</code> and join them with <code>\"\".join(...)</code>."
      ],
      solution: {
        code: "def initials(name):\n    parts = []\n    for word in name.split():\n        parts.append(word[0].upper() + \".\")\n    return \"\".join(parts)",
        explain: [
          "<code>.split()</code> without an argument is what makes the extra spaces harmless; <code>.split(\" \")</code> would produce empty strings."
        ]
      }
    },
    variant: {
      title: "Trim the Extremes",
      prompt: "Write a function that removes the smallest and the largest value from a list of measurements, without changing the original list.",
      specs: [
        "Define <code>trimmed(values)</code> that returns a <strong>new</strong> list.",
        "Remove one copy of the smallest value and one copy of the largest value (the first occurrence of each). Keep the rest in their original order.",
        "If the list has fewer than 3 values, return an empty list.",
        "The caller's list must be unchanged afterwards."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        {
          input: "trimmed([5, 1, 9, 3])",
          output: "[5, 3]"
        }
      ],
      tests: [
        {
          label: "[5, 1, 9, 3]",
          call: "trimmed",
          args: [
            [
              5,
              1,
              9,
              3
            ]
          ],
          expectedReturn: [
            5,
            3
          ],
          checkUnmutated: true
        },
        {
          label: "Repeated largest value",
          call: "trimmed",
          args: [
            [
              4,
              8,
              1,
              8
            ]
          ],
          expectedReturn: [
            4,
            8
          ],
          checkUnmutated: true
        },
        {
          label: "All equal",
          call: "trimmed",
          args: [
            [
              2,
              2,
              2
            ]
          ],
          expectedReturn: [
            2
          ],
          checkUnmutated: true
        },
        {
          label: "Too short",
          call: "trimmed",
          args: [
            [
              1,
              2
            ]
          ],
          expectedReturn: [],
          checkUnmutated: true
        }
      ],
      astConstraints: [],
      hints: [
        "Make a copy first with <code>values.copy()</code> or <code>values[:]</code>, and only change the copy.",
        "<code>min()</code> and <code>max()</code> find the values; <code>.remove(x)</code> deletes the first occurrence of <code>x</code>."
      ],
      solution: {
        code: "def trimmed(values):\n    if len(values) < 3:\n        return []\n    result = values.copy()\n    result.remove(min(result))\n    result.remove(max(result))\n    return result",
        explain: [
          "<code>result = values</code> would only create a second name for the same list, so <code>.remove()</code> would change the caller's list too."
        ]
      }
    }
  }
];
