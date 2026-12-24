/* Chapter 5: Strings & Lists (Lessons 5.1–5.5 + 5.6 Mini-Program) */

export const CH5_LESSONS = [
  {
    id: "5.1",
    chapterId: "ch5",
    number: "5.1",
    title: "Indexing & Slicing",
    body: [
      {
        type: "p",
        html: "A loop can visit every letter of <code>\"ORBIT\"</code>. What if you need only the first and last letters? An index is a position. In <code>word[0]</code>, the square brackets request one character and 0 means the first position. <code>len(word)</code> counts all the characters."
      },
      {
        type: "table",
        headers: ["Character", "O", "R", "B", "I", "T"],
        rows: [["Index", "0", "1", "2", "3", "4"], ["From the end", "-5", "-4", "-3", "-2", "-1"]]
      },
      {type: "code", code: "word = \"ORBIT\"\nprint(len(word), word[0], word[-1])"},
      {
        type: "p",
        html: "There are five characters but the last index is 4, because counting starts at 0. A negative index counts from the other end: <code>word[-1]</code> and <code>word[4]</code> both give <code>\"T\"</code>."
      },
      {type: "break"},
      {
        type: "p",
        html: "A slice selects several positions. In <code>word[1:4]</code> start at index 1 and stop just before index 4. The included positions are 1, 2 and 3, so the result is <code>\"RBI\"</code>."
      },
      {
        type: "p",
        html: "Omit the start in <code>[:2]</code> to read from the beginning. Omit the stop in <code>[2:]</code> to continue to the end. A second colon introduces a step. In <code>[::-1]</code> both ends are omitted and the step is −1, so Python traverses the entire string backward."
      },
      {
        type: "syntax",
        title: "Indexing & slicing sequences",
        code: "s[index]\ns[start:stop]\ns[:stop]   /   s[start:]\ns[start:stop:step]   /   s[::-1]",
        items: [
          ["0-based", "First item is index 0; last item is index -1 (or len(s) - 1)."],
          ["stop excluded", "s[1:4] takes indices 1, 2, 3 and stops before 4."]
        ]
      },
      {
        type: "code",
        code: "word = \"ORBIT\"\nprint(word[0], word[-1])    # O T\nprint(word[1:4])            # RBI\nprint(word[:2] + word[2:])  # ORBIT\nprint(word[::-1])           # TIBRO"
      },
      {type: "break"},
      {
        type: "p",
        html: "Indexing past the end of a string (such as <code>\"ORBIT\"[10]</code>) crashes with an <code>IndexError</code>. Slicing, however, stops safely at the end without crashing: <code>\"ORBIT\"[2:99]</code> simply returns <code>\"BIT\"</code>."
      },
      {
        type: "p",
        html: "To substitute or delete characters inside a string, use <code>.replace(old, new)</code>. Passing an empty string <code>\"\"</code> as <code>new</code> removes every occurrence of <code>old</code> (and leaves the original string unchanged):"
      },
      {type: "code", code: "name = \"A-B-C\"\nprint(name.replace(\"-\", \"\"))\nprint(name)"}
    ],
    task: {
      title: "Palindrome Checker",
      prompt: "Write is_palindrome(text) to check whether text reads the same forwards and backwards.",
      specs: [
        "Return <code>True</code> or <code>False</code>. Ignore spaces and letter case, but keep punctuation (so commas or symbols still count).",
        "An empty string or a string of spaces only returns <code>True</code>."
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
      syntax: "word = \"Ab Cd\"\nprint(word.lower().replace(\" \", \"\"))\nprint(word[::-1])",
      syntaxNote: "<code>lower()</code> lowercases letters and <code>replace(\" \", \"\")</code> removes spaces, giving <code>abcd</code>. <code>[::-1]</code> reverses a string.",
      syntaxOutput: "abcd\ndC bA",
      reflection: [
        "Does reversing twice recover the original string?",
        "Yes. Each character moves to the opposite position and then back again."
      ],
      hints: [
        "Clean the string with <code>text.lower().replace(\" \", \"\")</code> (leaving punctuation intact), then compare it to its reverse <code>cleaned[::-1]</code>."
      ],
      solution: {
        code: "def is_palindrome(text):\n    cleaned = text.lower().replace(\" \", \"\")\n    return cleaned == cleaned[::-1]",
        explain: [
          "<code>\"Never odd or even\"</code> becomes <code>\"neveroddoreven\"</code> once case and spaces are removed.",
          "The slice with step −1 reads the cleaned characters backward. Compare the two cleaned directions so spacing cannot affect the verdict."
        ]
      }
    },
    variant: {
      title: "Mask Card Digits",
      prompt: "Hide all but the last four digits of a card number.",
      specs: [
        "<code>mask_card(number)</code> takes a string and returns one of the same length. Each hidden digit appears as <code>*</code>.",
        "A number with four or fewer digits stays unchanged."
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
      syntax: "tag = \"ABCDEF\"\nprint(tag[-2:])\nprint(\"?\" * 3)",
      syntaxNote: "<code>[-2:]</code> gives the last two characters, <code>EF</code>. Repetition gives <code>???</code>.",
      syntaxOutput: "EF\n???",
      hints: [
        "If <code>len(number) &lt;= 4</code>, return <code>number</code> unchanged. Otherwise combine <code>\"*\" * (len(number) - 4)</code> with the last four characters <code>number[-4:]</code>."
      ],
      solution: {
        code: "def mask_card(number):\n    if len(number) <= 4:\n        return number\n    return \"*\" * (len(number) - 4) + number[-4:]",
        explain: [
          "For <code>\"123456\"</code>, the final four characters are <code>\"3456\"</code>. The remaining two positions become stars.",
          "Shorter inputs have no hidden positions. Keeping the value as text also preserves leading zeros."
        ]
      }
    }
  },

  {
    id: "5.2",
    chapterId: "ch5",
    number: "5.2",
    title: "String Immutability, split() & join()",
    body: [
      {
        type: "p",
        html: "Strings are <strong>immutable</strong>: you cannot modify a string's characters in place. Methods like <code>.upper()</code> (ALL CAPS) and <code>.title()</code> (Capitalize Each Word) always return a <strong>new</strong> string and leave the original untouched:"
      },
      {type: "code", code: "word = \"aDa\"\nprint(word.title())\nprint(word)"},
      {
        type: "p",
        html: "Line 2 passes the new string <code>\"Ada\"</code> straight to <code>print</code> without saving it, so <code>word</code> is still <code>\"aDa\"</code> on line 3. To keep the modified text, assign it to a variable: <code>fixed = word.title()</code>."
      },
      {type: "break"},
      {
        type: "p",
        html: "<code>split()</code> treats consecutive spaces or tabs as one separator. With an explicit separator, <code>\"a,,b\".split(\",\")</code> keeps the empty middle field. <code>\"-\".join(words)</code> puts a hyphen between neighboring strings."
      },
      {
        type: "syntax",
        title: "Splitting and joining strings",
        code: "words = text.split()\nfields = text.split(\",\")\n\"-\".join(words)\ntext.strip(\"!?\")",
        items: [
          ["sep.join(list)", "Separator goes before .join(); every item in the list must be a str."],
          ["Immutable", "String methods return a new value; assign it if you want to keep it."]
        ]
      },
      {
        type: "code",
        code: "messy = \"  ada   lovelace  \"\nwords = messy.split()\nprint(words)\nprint(\"-\".join(words))\nprint(\"a,b,c\".split(\",\"))"
      },
      {
        type: "p",
        html: "Read <code>\"-\".join(words)</code> from the dot outwards. On the left is the separator. In parentheses are the pieces. Two words have one gap, so one hyphen appears. With <code>\"\".join(words)</code> the separator is empty and the words touch."
      },
      {type: "break"},
      {
        type: "p",
        html: "When a user enters several numbers on one line (such as <code>12 5</code>), <code>input()</code> still returns one string. Call <code>.split()</code> to break it into a list of string pieces, then convert each piece before doing math:"
      },
      {
        type: "code",
        code: "parts = input().split()\nprint(parts)\nprint(parts[0] + parts[1])\na = int(parts[0])\nb = int(parts[1])\nprint(a + b)",
        inputs: ["12  5"]
      },
      {
        type: "p",
        html: "With <code>12  5</code>, <code>parts</code> is <code>[\"12\", \"5\"]</code>. Because both elements are still strings, <code>parts[0] + parts[1]</code> joins them into <code>\"125\"</code>; converting each with <code>int()</code> gives the sum <code>17</code>."
      },
      {
        type: "p",
        html: "You can also pass specific characters to <code>.strip(...)</code> to remove them from both ends of a string while leaving characters in the middle untouched:"
      },
      {type: "code", code: "print(\"!?How?Yes!!\".strip(\"!?\"))"}
    ],
    task: {
      title: "Normalize Full Name",
      prompt: "Write normalize_name(raw) to clean spacing and capitalization in a full name.",
      specs: [
        "Remove leading/trailing whitespace and replace any run of spaces or tabs between words with a single space.",
        "Capitalize the first letter of each word and lowercase the rest. Return <code>\"\"</code> if the input is blank."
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
      syntax: "parts = \" red   fox \".split()\nprint(\"-\".join(parts))\nprint(\"bLUE\".title())",
      syntaxNote: "<code>split()</code> gives a list of words. <code>join</code> puts a separator between them. <code>title()</code> gives <code>Blue</code>.",
      syntaxOutput: "red-fox\nBlue",
      reflection: [
        "Can splitting and rejoining preserve the exact original spacing?",
        "Not with default <code>split()</code>. One space and several spaces can produce the same list of words."
      ],
      hints: [
        "<code>raw.split()</code> splits on any run of spaces/tabs and strips both ends; rejoin with <code>\" \".join(...)</code> and apply <code>.title()</code>."
      ],
      solution: {
        code: "def normalize_name(raw):\n    return \" \".join(raw.split()).title()",
        explain: [
          "Splitting <code>\"  aDA   loVELAce \"</code> gives two words. Joining them inserts exactly one space and no space at either end.",
          "<code>title()</code> returns <code>\"Ada Lovelace\"</code>. A blank input has no words, so joining produces an empty string."
        ]
      }
    },
    variant: {
      title: "Initials Extractor",
      prompt: "Turn a full name into initials.",
      specs: [
        "<code>initials(full_name)</code> returns the first letter of each word in uppercase, each followed by a period. Keep the original word order.",
        "Extra spaces have no effect. A blank name gives <code>\"\"</code>."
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
      syntax: "word = \"river\"\nprint(word[0].upper())\nprint(\" \".join([\"A\", \"B\"]))",
      syntaxNote: "Index <code>0</code> selects the first character. The two lines print <code>R</code> and <code>A B</code>.",
      syntaxOutput: "R\nA B",
      hints: [
        "Split into words with <code>full_name.split()</code>, take <code>word[0].upper() + \".\"</code> for each word, and join them."
      ],
      solution: {
        code: "def initials(full_name):\n    result = \"\"\n    for word in full_name.split():\n        result += word[0].upper() + \".\"\n    return result",
        explain: [
          "<code>\"ada  lovelace\"</code> splits into two nonempty words. Each contributes its first uppercase letter and a period.",
          "The period belongs to every word, including the last one. An empty input leaves the starting string unchanged."
        ]
      }
    }
  },

  {
    id: "5.3",
    chapterId: "ch5",
    number: "5.3",
    title: "Lists & Transforming Collections",
    body: [
      {
        type: "p",
        html: "Tracking 100 quiz scores or a growing shopping cart with separate variables (<code>score1</code>, <code>score2</code>, ..., <code>score100</code>) is unworkable. A <strong>list</strong> stores an ordered collection of values under one name in square brackets: <code>scores = [88, 92, 79]</code>."
      },
      {
        type: "p",
        html: "<code>scores[0]</code> reads the first score. <code>len(scores)</code> counts the scores, <code>sum(scores)</code> adds them, and <code>min</code> and <code>max</code> give the smallest and largest values. Slices work just as they did for strings."
      },
      {
        type: "syntax",
        title: "List creation, reading & editing",
        code: "xs = [8, 6, 7]\nxs[0] = 9\nxs.append(5)\nlast = xs.pop()\ngrid[row][col]",
        items: [
          ["Mutable", "Lists change in place; never write xs = xs.append(5)."],
          ["len / sum / min / max", "Built-in functions that summarize any list of numbers."]
        ]
      },
      {
        type: "code",
        code: "scores = [8, 6, 7]\nprint(scores[0], len(scores))\nprint(sum(scores), min(scores), max(scores))"
      },
      {type: "break"},
      {
        type: "p",
        html: "Unlike strings, <strong>lists are mutable</strong> — you can edit them in place: replace an item (<code>scores[0] = 95</code>), add to the end (<code>scores.append(100)</code>), or remove and return the last item (<code>scores.pop()</code>)."
      },
      {
        type: "code",
        code: "scores = [8, 6]\nscores[0] = 9\nscores.append(7)\nprint(scores)\nlast = scores.pop()\nprint(last, scores)"
      },
      {
        type: "p",
        html: "Replacing position 0 changes 8 to 9. Appending 7 makes the list longer. <code>pop()</code> takes that 7 out again and returns it, so <code>last</code> holds 7 and the list ends at 6."
      },
      {
        type: "p",
        html: "Changing a list and returning a value are separate actions. What does the assignment below store in <code>nums</code>?"
      },
      {
        type: "predict",
        question: "What does this buggy snippet print?",
        code: "nums = [1, 2]\nnums = nums.append(3)\nprint(nums)",
        options: ["[1, 2, 3]", "[1, 2]", "None", "Error"],
        correctIndex: 2,
        explanation: "<code>nums.append(3)</code> modifies the list in place and returns <code>None</code>, so assigning the result back replaces <code>nums</code> with <code>None</code>."
      },
      {type: "break"},
      {
        type: "p",
        html: "Loop directly over elements with <code>for x in nums:</code> and collect matching results into a new list:"
      },
      {
        type: "code",
        code: "nums = [4, 12, 7, 19]\nnums.append(3)\nprint(\"Mean:\", sum(nums) / len(nums))\n\nbig = []\nfor x in nums:\n    if x >= 10:\n        big.append(x)\nprint(\"At least 10:\", big)"
      },
      {
        type: "p",
        html: "<code>big = []</code> creates one empty list before the loop. The value 4 changes nothing. When <code>x</code> is 12, the list becomes <code>[12]</code>. The next qualifying value is 19. The final 3 stays in <code>nums</code> but never enters <code>big</code>."
      },
      {type: "break"},
      {
        type: "p",
        html: "A table can be a list of rows. Each row is itself a list. In <code>grid[1][0]</code> the first index selects a row, then the second selects an item from that row."
      },
      {
        type: "code",
        code: "grid = [[3, 5, 7], [2, 4, 6]]\nrow = grid[1]\nprint(row)\nprint(row[0], grid[1][0])\nfor row in grid:\n    print(sum(row))"
      },
      {
        type: "p",
        html: "This table has 2 rows and 3 columns: <code>len(grid)</code> is <code>2</code> (number of rows), while <code>len(grid[0])</code> is <code>3</code> (number of columns). To reach <code>7</code> (row 0, column 2), write <code>grid[0][2]</code>."
      },
      {
        type: "predict",
        question: "What does this print?",
        code: "grid = [[6, 1, 8], [4, 2, 9]]\nprint(grid[0][1], grid[1][0])",
        options: ["6 2", "1 4", "4 1"],
        correctIndex: 1,
        explanation: "Read one pair of brackets at a time. <code>grid[0]</code> gives the first row, whose second item is 1. <code>grid[1]</code> gives the second row, whose first item is 4."
      }
    ],
    task: {
      title: "Filter Above Average",
      prompt: "Which values are strictly above the average?",
      specs: [
        "<code>above_average(nums)</code> returns a new list in the original order. Keep repeated values if they qualify.",
        "For an empty input, return <code>[]</code>."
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
      syntax: "data = [2, 4, 6]\nprint(sum(data), len(data))\ndata.append(8)",
      syntaxNote: "The first two calls give the total and the number of entries. <code>append</code> adds one item to the end.",
      syntaxOutput: "12 3",
      reflection: [
        "Can every value be above the average?",
        "No. If all values are equal, none is strictly above it. Otherwise at least one lies below it."
      ],
      hints: [
        "Handle empty input (<code>if not nums: return []</code>) before computing <code>sum(nums) / len(nums)</code>, then collect items strictly greater than the mean (<code>&gt;</code>)."
      ],
      solution: {
        code: "def above_average(nums):\n    if not nums:\n        return []\n    mean = sum(nums) / len(nums)\n    result = []\n    for x in nums:\n        if x > mean:\n            result.append(x)\n    return result",
        explain: [
          "For <code>[2, 4, 6]</code>, the mean is 4. Only 6 is strictly above it.",
          "The threshold uses the whole input before any filtering. Empty input has no mean, so the early return avoids dividing by zero."
        ]
      }
    },
    variant: {
      title: "Running Cumulative Sum",
      prompt: "What is the total so far after each number arrives?",
      specs: [
        "<code>running_sum(nums)</code> returns one value per input number. Each result is the sum from the beginning through that position.",
        "An empty list gives <code>[]</code>."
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
      syntax: "squares = []\nfor x in [2, 3]:\n    squares.append(x ** 2)\nprint(squares)",
      syntaxNote: "Each call adds one value. The final list is <code>[4, 9]</code>.",
      syntaxOutput: "[4, 9]",
      hints: [
        "Keep a running <code>total = 0</code> and an output list; on each element, add to <code>total</code> and append the updated <code>total</code> to the list."
      ],
      solution: {
        code: "def running_sum(nums):\n    total = 0\n    out = []\n    for x in nums:\n        total += x\n        out.append(total)\n    return out",
        explain: [
          "With <code>[3, -1, 5]</code> the running total takes values 3, 2 and 7.",
          "Appending after each update saves those three intermediate results. Appending only after the loop would give just 7."
        ]
      }
    }
  },

  {
    id: "5.4",
    chapterId: "ch5",
    number: "5.4",
    title: "Mutability, Aliasing & Safe Copying",
    body: [
      {
        type: "p",
        html: "Suppose <code>a</code> is your original shopping list. You write <code>b = a</code> so you can experiment with <code>b</code>. Is the original safe? With strings, a method like <code>lower()</code> gave you new text. A list method like <code>append</code> behaves differently."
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
        explanation: "Both names refer to one list, so both see the added item. <code>b = a.copy()</code> makes a new outer list. If a list contains other lists, the inner ones are still shared."
      },
      {type: "break"},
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
        html: "After removing −1, the list is <code>[1, -2, 3]</code>. The loop has just visited index 1, so it moves to index 2 and sees 3. The −2 has shifted into the position already visited. Collecting results in a separate list avoids that shift."
      },
      {type: "break"},
      {
        type: "p",
        html: "<code>b = a.copy()</code> creates a separate outer list, so appending to a flat list <code>b</code> leaves <code>a</code> untouched:"
      },
      {
        type: "syntax",
        title: "Avoiding aliasing & safe filtering",
        code: "b = a.copy()\n\nkept = []\nfor x in nums:\n    if x >= 0:\n        kept.append(x)",
        items: [
          ["b = a vs b = a.copy()", "b = a shares one list; .copy() creates a new outer list."],
          ["Safe filtering", "Collect matching items in a new list so looping never skips elements."]
        ]
      },
      {type: "code", code: "a = [1, 2]\nb = a.copy()\nb.append(3)\nprint(a, b)"},
      {
        type: "p",
        html: "However, <code>.copy()</code> is a <strong>shallow copy</strong>: if the list contains inner lists (rows), both outer lists still point to the <em>same</em> inner row objects. Editing inside a row (<code>b[0][1] = 9</code>) changes <code>a</code> too, whereas replacing a whole slot (<code>b[1] = [7, 8]</code>) affects only <code>b</code>:"
      },
      {
        type: "predict",
        question: "What does this print?",
        code: "a = [[1, 2], [3, 4]]\nb = a.copy()\nb[0][1] = 9\nb[1] = [7, 8]\nprint(a)",
        options: ["[[1, 9], [3, 4]]", "[[1, 2], [3, 4]]", "[[1, 9], [7, 8]]"],
        correctIndex: 0,
        explanation: "The first assignment edits a shared row. The second replaces one row in <code>b</code> only."
      },
      {type: "break"},
      {
        type: "p",
        html: "Repeating a list repeats references to its items. In <code>[[0, 0]] * 3</code>, all three positions refer to the same row. Build a fresh row on each pass to make independent rows."
      },
      {
        type: "code",
        code: "shared = [[0, 0]] * 3\nseparate = []\nfor _ in range(3):\n    separate.append([0, 0])\nshared[0][1] = 7\nseparate[0][1] = 7\nprint(shared)\nprint(separate)"
      }
    ],
    task: {
      title: "Remove Negatives Without Mutating",
      prompt: "Return the readings that are zero or positive.",
      specs: [
        "<code>remove_negatives(nums)</code> returns a new list in the original order. The input list must remain unchanged."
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
      syntax: "kept = []\nfor x in [4, -1, 6]:\n    if x > 0:\n        kept.append(x)\nprint(kept)",
      syntaxNote: "Collecting into a new list leaves the original untouched and avoids skipping elements. This prints <code>[4, 6]</code>.",
      syntaxOutput: "[4, 6]",
      reflection: [
        "How can two different lists look identical?",
        "Equality compares contents. Editing one and checking the other can reveal whether they share the same list."
      ],
      hints: [
        "Do not call <code>.remove()</code> while looping over <code>nums</code>—create a new list and append every item <code>&gt;= 0</code>."
      ],
      solution: {
        code: "def remove_negatives(nums):\n    kept = []\n    for x in nums:\n        if x >= 0:\n            kept.append(x)\n    return kept",
        explain: [
          "For <code>[-2, -1, 0, 3]</code>, only 0 and 3 enter the new list.",
          "Nothing is removed from the list being read. Consecutive negatives cannot shift past the loop, and the caller keeps the original list."
        ]
      }
    },
    variant: {
      title: "Deduplicate Preserving Order",
      prompt: "Keep the first appearance of each item and discard later repeats.",
      specs: [
        "<code>unique_in_order(items)</code> returns a new list in order of first appearance. Leave the input list unchanged."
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
      syntax: "seen = [1, 4]\nprint(4 in seen)\nprint(2 not in seen)",
      syntaxNote: "Both membership tests print <code>True</code>.",
      syntaxOutput: "True\nTrue",
      hints: [
        "Build a new <code>result = []</code> list and append each item only when <code>item not in result</code>."
      ],
      solution: {
        code: "def unique_in_order(items):\n    result = []\n    for item in items:\n        if item not in result:\n            result.append(item)\n    return result",
        explain: [
          "For <code>[3, 1, 3, 2]</code>, the second 3 is already present. Only 2 is appended after 1.",
          "Checking against the growing result keeps first appearances in their original order."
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
        html: "What if you need both the original finish order and a sorted list of times? <code>sorted(a)</code> gives a new list. If the original order no longer matters, <code>a.sort()</code> rearranges the existing list instead."
      },
      {type: "code", code: "a = [8, 2, 5]\nb = sorted(a)\nprint(a, b)\nresult = a.sort()\nprint(a, result)"},
      {
        type: "p",
        html: "The first <code>print</code> shows <code>a</code> is still <code>[8, 2, 5]</code> because <code>sorted(a)</code> returned a new list. The second shows <code>a</code> is now <code>[2, 5, 8]</code> and <code>result</code> is <code>None</code> because <code>a.sort()</code> modified <code>a</code> in place. Use <code>sorted(a)</code> whenever you need to keep <code>a</code> unchanged."
      },
      {
        type: "p",
        html: "Step through the starter code with the first example. At which value of <code>i</code> does <code>nums[i + 1]</code> first refer to a missing item? Check also compares the input list before and after the call."
      },
      {type: "break"}
    ],
    task: {
      title: "Fix sorted_gaps(nums)",
      prompt: "Fix the bugs in sorted_gaps(nums) so it returns the differences between adjacent numbers after sorting.",
      specs: [
        "Sort the values from smallest to largest <strong>without modifying</strong> the original <code>nums</code> list, then return a list of differences between consecutive items (e.g. <code>[3, 7, 10]</code> → <code>[4, 3]</code>; equal neighbors give <code>0</code>).",
        "Return <code>[]</code> if <code>nums</code> has fewer than 2 items."
      ],
      starterCode: "def sorted_gaps(nums):\n    nums.sort()\n    gaps = []\n    for i in range(len(nums)):\n        gaps.append(nums[i + 1] - nums[i])\n    return gaps\n",
      examples: [
        { input: "sorted_gaps([10, 3, 7, 15])", output: "[4, 3, 5]" },
        { input: "sorted_gaps([5])", output: "[]" }
      ],
      usesInput: false,
      defaultSampleInputs: [],
      tests: [
        {
          label: "[10, 3, 7, 15] -> [4, 3, 5]",
          call: "sorted_gaps",
          args: [[10, 3, 7, 15]],
          expectedReturn: [4, 3, 5],
          checkUnmutated: true
        },
        {
          label: "Single item -> []",
          call: "sorted_gaps",
          args: [[5]],
          expectedReturn: [],
          checkUnmutated: true
        },
        {label: "Empty -> []", call: "sorted_gaps", args: [[]], expectedReturn: [], checkUnmutated: true},
        {
          label: "Equal neighbors",
          call: "sorted_gaps",
          args: [[4, 1, 1, 3]],
          expectedReturn: [0, 2, 1],
          checkUnmutated: true
        }
      ],
      astConstraints: [],
      syntax: "a = [8, 3, 5]\nprint(sorted(a))\nprint(a)",
      syntaxNote: "The two lines print <code>[3, 5, 8]</code> and <code>[8, 3, 5]</code>.",
      syntaxOutput: "[3, 5, 8]\n[8, 3, 5]",
      reflection: [
        "Why are there fewer gaps than numbers in a nonempty list?",
        "The first number has no predecessor. Each later number completes exactly one neighboring pair."
      ],
      hints: [
        "Bug 1: <code>nums.sort()</code> mutates the caller's list; use <code>s = sorted(nums)</code> instead.",
        "Bug 2: <code>range(len(s))</code> makes <code>s[i + 1]</code> go out of bounds on the last index; use <code>range(len(s) - 1)</code>."
      ],
      solution: {
        code: "def sorted_gaps(nums):\n    s = sorted(nums)\n    gaps = []\n    for i in range(len(s) - 1):\n        gaps.append(s[i + 1] - s[i])\n    return gaps",
        explain: [
          "<code>sorted([9, 2, 5])</code> creates <code>[2, 5, 9]</code> without touching the caller’s list. The gaps are 3 and 4.",
          "Three values have only two adjacent pairs. The last valid left index is 1, so its neighbor is still in the list."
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
    body: [
      {
        type: "p",
        html: "If the word is <code>moon</code> and the player guesses <code>o</code> once, both middle positions become visible. Guessing <code>z</code> twice still costs just one wrong guess. Positions in the word and distinct guesses measure different things."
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
      },
      {
        type: "p",
        html: "Read a row as one snapshot of a game. For <code>python</code>, the two z guesses appear twice in the history but count as one distinct mistake. A letter present in the history is visible wherever it occurs in the word."
      },
      {type: "break"}
    ],
    task: {
      title: "Hangman Engine",
      prompt: "Implement two functions for a lowercase Hangman game (<code>secret</code> is a string, <code>guessed</code> is a list of guessed lowercase letters).",
      specs: [
        "<code>mask_word(secret, guessed)</code>: for each character in <code>secret</code>, show the letter if it is in <code>guessed</code> or <code>_</code> otherwise, joined by single spaces.",
        "<code>game_status(secret, guessed, max_wrong=6)</code>: return <code>\"won\"</code> first if every letter of <code>secret</code> appears in <code>guessed</code> (even if wrong guesses also reached <code>max_wrong</code>).",
        "Otherwise count <strong>distinct</strong> letters in <code>guessed</code> that are not in <code>secret</code> (duplicate guesses count only once): return <code>\"lost\"</code> if that count is <code>&gt;= max_wrong</code>, or <code>\"playing\"</code> if fewer."
      ],
      examples: [
        { input: "mask_word('python', ['p', 't', 'h', 'n'])", output: "'p _ t h _ n'" },
        { input: "game_status('mars', ['m', 'a', 'r', 's'])", output: "'won'" },
        { input: "game_status('mars', ['x', 'y', 'z'], max_wrong=3)", output: "'lost'" }
      ],
      usesInput: false,
      defaultSampleInputs: [],
      tests: [
        {
          label: "Partial mask",
          call: "mask_word",
          args: ["python", ["p", "t", "h", "n"]],
          expectedReturn: "p _ t h _ n"
        },
        {label: "No matches yet", call: "mask_word", args: ["orbit", ["a", "e"]], expectedReturn: "_ _ _ _ _"},
        {
          label: "Repeated letters revealed together",
          call: "mask_word",
          args: ["stellar", ["l", "s"]],
          expectedReturn: "s _ _ l l _ _"
        },
        {
          label: "All letters found -> won",
          call: "game_status",
          args: ["mars", ["m", "x", "a", "r", "s"]],
          expectedReturn: "won"
        },
        {
          label: "Reached max_wrong -> lost",
          call: "game_status",
          args: ["mars", ["x", "y", "z"], 3],
          expectedReturn: "lost"
        },
        {
          label: "Duplicate wrong guess counted once",
          call: "game_status",
          args: ["mars", ["x", "x", "y"], 3],
          expectedReturn: "playing"
        },
        {
          label: "Still in progress -> playing",
          call: "game_status",
          args: ["mars", ["m", "x"]],
          expectedReturn: "playing"
        },
        {
          label: "Completed word at the limit",
          call: "game_status",
          args: ["moon", ["z", "x", "m", "o", "n"], 2],
          expectedReturn: "won"
        }
      ],
      astConstraints: [],
      syntax: "letters = [\"b\", \"a\", \"b\"]\nprint(\"a\" in letters)\nprint(\"-\".join(letters))",
      syntaxNote: "The first line of output is <code>True</code>. The second is <code>b-a-b</code>.",
      syntaxOutput: "True\nb-a-b",
      reflection: [
        "In <code>moon</code>, how many positions and distinct letters are there?",
        "Four positions but three distinct letters. Guessing o once reveals two positions."
      ],
      hints: [
        "In <code>mask_word</code>, build a list of characters (<code>ch</code> if <code>ch in guessed</code> else <code>\"_\"</code>) and join with <code>\" \"</code>.",
        "In <code>game_status</code>, check whether all letters of <code>secret</code> are in <code>guessed</code> first (<code>\"won\"</code>); then collect unique wrong guesses into a list (skipping duplicates) and compare its length to <code>max_wrong</code>."
      ],
      solution: {
        code: "def mask_word(secret, guessed):\n    pieces = []\n    for ch in secret:\n        if ch in guessed:\n            pieces.append(ch)\n        else:\n            pieces.append(\"_\")\n    return \" \".join(pieces)\n\ndef game_status(secret, guessed, max_wrong=6):\n    all_found = True\n    for ch in secret:\n        if ch not in guessed:\n            all_found = False\n            break\n    if all_found:\n        return \"won\"\n\n    wrong = []\n    for g in guessed:\n        if g not in secret and g not in wrong:\n            wrong.append(g)\n    if len(wrong) >= max_wrong:\n        return \"lost\"\n    return \"playing\"",
        explain: [
          "For <code>\"moon\"</code> with guesses <code>\"o\"</code>, <code>\"x\"</code>, <code>\"x\"</code>, both copies of o appear. The repeated x costs only one mistake.",
          "The mask follows positions in the word. The loss test instead counts distinct wrong guesses. A fully visible word wins before that test."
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
      title: "Column Totals",
      prompt: "A table arrives as lines of text. What is the total in each column?",
      specs: [
        "<code>column_totals(lines)</code> receives a list of strings. Each string is one row of integers separated by whitespace. All rows have the same positive number of entries.",
        "Return a list of integer totals from left to right. An empty table gives <code>[]</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        {input: "column_totals([\"2 3 5\", \"1 4 0\"])", output: "[3, 7, 5]"},
        {input: "column_totals([\"-2\", \"7\"])", output: "[5]"}
      ],
      tests: [
        {label: "Wide table", call: "column_totals", args: [["2 3 5", "1 4 0"]], expectedReturn: [3, 7, 5]},
        {label: "One column", call: "column_totals", args: [["-2", "7"]], expectedReturn: [5]},
        {
          label: "Extra whitespace",
          call: "column_totals",
          args: [[" 2  4", "  3\t-5 ", "0  1"]],
          expectedReturn: [5, 0]
        },
        {label: "One row", call: "column_totals", args: [["09 0 -3"]], expectedReturn: [9, 0, -3]},
        {label: "No rows", call: "column_totals", args: [[]], expectedReturn: []}
      ],
      astConstraints: [],
      syntax: "row = \"7  12\".split()\nprint(row[0])\nprint(int(row[1]) + 1)\nprint([0] * 3)",
      syntaxNote: "<code>split()</code> ignores runs of whitespace. Index 0 gives the text <code>\"7\"</code>. Index 1 gives <code>\"12\"</code>, which must become a number before adding 1. Repeating a one-item list with <code>* 3</code> makes three entries.",
      syntaxOutput: "7\n13\n[0, 0, 0]",
      reflection: [
        "What changes if you reverse the order of the rows?",
        "Column totals stay the same. Reversing the entries inside every row would instead reverse the order of the totals."
      ],
      hints: [
        "If <code>lines</code> is empty return <code>[]</code>; otherwise initialize <code>totals = [0] * num_cols</code> and add <code>int(row[i])</code> into <code>totals[i]</code> for each row."
      ],
      solution: {
        code: "def column_totals(lines):\n    if not lines:\n        return []\n    totals = [0] * len(lines[0].split())\n    for line in lines:\n        row = line.split()\n        for i in range(len(row)):\n            totals[i] += int(row[i])\n    return totals",
        explain: [
          "The first row has three entries, so three totals start at zero. Reading <code>\"2 3 5\"</code> changes them to <code>[2, 3, 5]</code>.",
          "The next row adds 1, 4 and 0 to the same positions. Converting each piece to an integer gives <code>[3, 7, 5]</code> instead of concatenated text."
        ]
      }
    },
    variant: {
      title: "Trim the Extremes",
      prompt: "Write trimmed(values) to return a new list with one minimum and one maximum removed.",
      specs: [
        "Leave <code>values</code> unchanged. Remove only the <strong>first</strong> occurrence of the minimum and the <strong>first</strong> occurrence of the maximum, keeping the remaining items in their original order (if all values are equal, two copies are removed).",
        "Return <code>[]</code> if <code>values</code> has fewer than 3 items."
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
      syntax: "a = [2, 3, 2]\nb = a.copy()\nb.remove(2)\nprint(b)",
      syntaxNote: "<code>remove</code> deletes the first matching value. This prints <code>[3, 2]</code>.",
      syntaxOutput: "[3, 2]",
      hints: [
        "If <code>len(values) &lt; 3</code> return <code>[]</code>; otherwise make a copy (<code>values.copy()</code>) and remove one <code>min</code> and one <code>max</code> with <code>.remove(...)</code>."
      ],
      solution: {
        code: "def trimmed(values):\n    if len(values) < 3:\n        return []\n    result = values.copy()\n    result.remove(min(result))\n    result.remove(max(result))\n    return result",
        explain: [
          "In <code>[4, 1, 1, 6]</code> removing one 1 and one 6 leaves <code>[4, 1]</code>. Removing every minimum would lose the second 1.",
          "<code>remove</code> deletes just the first matching item. Working on a copy protects the caller’s list and preserves the order of the survivors."
        ]
      }
    }
  }
];
