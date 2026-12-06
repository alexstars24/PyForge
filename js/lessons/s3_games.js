/* Stage 3 · Track 3: Games (Browser-tested pure-Python engines + local terminal/pygame labs) */

export const S3_GAMES_LESSONS = [
  /* ------------------------------------------------------------------ 3.1 */
  {
    id: "s3-3.1",
    chapterId: "track-games",
    number: "3.1",
    title: "2048 Core Engine (Grid Transforms & Merge Rules)",
    pin: "Separate state engine from rendering · reverse & transpose for 4 directions",
    body: [
      {
        type: "p",
        html: "Every playable game separates two halves: the <strong>rendering layer</strong> draws pixels or text on screen, while the <strong>state engine</strong> updates positions, scores, and rules. Keeping the engine in pure functions lets you test tricky edge cases instantly before wiring up a keyboard loop."
      },
      {
        type: "p",
        html: "In 2048, sliding one row left follows three strict steps. First, pack all non-zero tiles to the left. Second, merge each adjacent equal pair <strong>at most once per move</strong> (so <code>[2, 2, 4, 0]</code> becomes <code>[4, 4, 0, 0]</code>, stopping before merging again into 8). Third, pad zeros on the right back to the original width:"
      },
      {
        type: "code",
        code: "def compress_and_merge(row):\n    tiles = [x for x in row if x != 0]\n    merged, score, i = [], 0, 0\n    while i < len(tiles):\n        if i + 1 < len(tiles) and tiles[i] == tiles[i + 1]:\n            val = tiles[i] * 2\n            merged.append(val)\n            score += val\n            i += 2\n        else:\n            merged.append(tiles[i])\n            i += 1\n    merged.extend([0] * (len(row) - len(merged)))\n    return merged, score\n\nprint(compress_and_merge([2, 2, 4, 0]))\nprint(compress_and_merge([2, 2, 2, 2]))"
      },
      { type: "break" },
      {
        type: "p",
        html: "Writing separate loops for left, right, up, and down duplicates bugs four times. Instead, reuse one left-slide helper by transforming the board before and after sliding:"
      },
      {
        type: "table",
        headers: ["Direction", "Transform before slide", "Transform after slide"],
        rows: [
          ["left", "none", "none"],
          ["right", "reverse each row (row[::-1])", "reverse each row back"],
          ["up", "transpose rows and columns (zip(*board))", "transpose back"],
          ["down", "transpose, then reverse each row", "reverse each row, then transpose back"]
        ]
      },
      {
        type: "code",
        code: "board = [[2, 4], [2, 0]]\ncols_as_rows = [list(col) for col in zip(*board)]\nprint(\"Transposed (columns become rows):\", cols_as_rows)"
      },
      {
        type: "predict",
        question: "What does `compress_and_merge([4, 0, 4, 8])` return?",
        code: "def compress_and_merge(row):\n    tiles = [x for x in row if x != 0]\n    out, pts, i = [], 0, 0\n    while i < len(tiles):\n        if i + 1 < len(tiles) and tiles[i] == tiles[i + 1]:\n            out.append(tiles[i] * 2); pts += tiles[i] * 2; i += 2\n        else:\n            out.append(tiles[i]); i += 1\n    return out + [0] * (len(row) - len(out)), pts\n\nprint(compress_and_merge([4, 0, 4, 8]))",
        options: [
          "([8, 8, 0, 0], 8)",
          "([16, 0, 0, 0], 24)",
          "([4, 4, 8, 0], 0)",
          "([8, 0, 8, 0], 8)"
        ],
        correctIndex: 0,
        explanation: "Packing removes the zero to get <code>[4, 4, 8]</code>; the two 4s merge once into 8 (scoring 8), and the newly formed 8 does not merge with the existing 8 on the same turn."
      },
      { type: "break" },
      {
        type: "p",
        html: "Once your browser tests pass, turn the engine into a playable terminal 2048 game on your machine:"
      },
      {
        type: "lab",
        id: "lab-2048-cli",
        title: "Play Your 2048 Engine in Terminal",
        intro: "Pick the folder where you keep coding projects (for example <code>~/Desktop/Coding</code>; substitute your own folder if different), create <code>pyforge-games/</code> inside it, and run from there.",
        steps: [
          {
            text: "Create a <code>pyforge-games</code> folder inside your projects folder, enter it, and create <code>game_2048.py</code>.",
            cmd: "mkdir -p ~/Desktop/Coding/pyforge-games && cd ~/Desktop/Coding/pyforge-games && touch game_2048.py",
            expect: "(silent success; creates game_2048.py inside your projects folder)"
          },
          {
            text: "Paste your tested <code>slide_row_left</code> and <code>move_board</code> into <code>game_2048.py</code>, add a helper that places a random 2 or 4 in an empty cell after each changed move, and run it from that folder.",
            cmd: "python3 game_2048.py",
            expect: "Displays a 4x4 board and updates tiles and score cleanly on w/a/s/d moves"
          }
        ]
      }
    ],
    task: {
      title: "Implement the 4-Direction 2048 Engine",
      prompt: "Write the single-row left merge rule and extend it to all four board directions without mutating the caller's grid.",
      specs: [
        "Define <code>slide_row_left(row)</code> taking a list of non-negative integers and returning <code>(new_row, points)</code>.",
        "Non-zero tiles pack left; each adjacent equal pair merges at most once per move into their sum, adding that sum to <code>points</code>; pad zeros on the right to keep the same length.",
        "Define <code>move_board(board, direction)</code> taking a square 2D list of integers and <code>direction</code> in <code>{\"left\", \"right\", \"up\", \"down\"}</code> (raise <code>ValueError</code> for any other direction).",
        "Return <code>(new_board, total_points)</code> without mutating the input <code>board</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "slide_row_left([2, 0, 2, 4])", output: "([4, 4, 0, 0], 4)" },
        { input: "move_board([[2, 2], [0, 2]], 'up')", output: "([[2, 4], [0, 0]], 4)" }
      ],
      tests: [
        {
          label: "Merges each tile at most once per move",
          call: "slide_row_left",
          args: [[2, 2, 2, 2]],
          expectedReturnPy: "([4, 4, 0, 0], 8)"
        },
        {
          label: "Slides right and does not mutate input board",
          call: "move_board",
          args: [[[2, 2, 4, 0], [0, 4, 0, 4], [2, 4, 8, 16], [0, 0, 0, 0]], "right"],
          checkUnmutated: true,
          expectedReturnPy: "([[0, 0, 4, 4], [0, 0, 0, 8], [2, 4, 8, 16], [0, 0, 0, 0]], 12)"
        },
        {
          label: "Slides up across columns",
          call: "move_board",
          args: [[[2, 0, 2], [2, 4, 0], [4, 4, 2]], "up"],
          checkUnmutated: true,
          expectedReturnPy: "([[4, 8, 4], [4, 0, 0], [0, 0, 0]], 16)"
        },
        {
          label: "Slides down across columns",
          call: "move_board",
          args: [[[2, 4], [2, 4]], "down"],
          expectedReturnPy: "([[0, 0], [4, 8]], 12)"
        },
        {
          label: "Raises ValueError on invalid direction",
          call: "move_board",
          args: [[[2, 0], [0, 0]], "diagonal"],
          expectedException: "ValueError"
        }
      ],
      astConstraints: [],
      hints: [
        "Validate <code>direction in (\"left\", \"right\", \"up\", \"down\")</code> first (else <code>raise ValueError</code>), and copy rows with <code>[list(r) for r in board]</code> so the input grid is never mutated.",
        "Write a helper <code>_transpose(grid)</code> using <code>[list(col) for col in zip(*grid)]</code> to swap rows and columns.",
        "For <code>\"right\"</code>, reverse each row before and after <code>slide_row_left</code>. For <code>\"up\"</code>, transpose before and after; for <code>\"down\"</code>, transpose, slide right, and transpose back."
      ],
      solution: {
        code: "def slide_row_left(row):\n    tiles = [x for x in row if x != 0]\n    merged = []\n    points = 0\n    i = 0\n    while i < len(tiles):\n        if i + 1 < len(tiles) and tiles[i] == tiles[i + 1]:\n            val = tiles[i] * 2\n            merged.append(val)\n            points += val\n            i += 2\n        else:\n            merged.append(tiles[i])\n            i += 1\n    merged.extend([0] * (len(row) - len(merged)))\n    return merged, points\n\n\ndef _transpose(grid):\n    return [list(col) for col in zip(*grid)]\n\n\ndef move_board(board, direction):\n    if direction not in (\"left\", \"right\", \"up\", \"down\"):\n        raise ValueError(f\"Invalid direction: {direction!r}\")\n    work = [list(r) for r in board]\n    if direction in (\"up\", \"down\"):\n        work = _transpose(work)\n    reverse = direction in (\"right\", \"down\")\n    total = 0\n    moved = []\n    for row in work:\n        seq = row[::-1] if reverse else row\n        slid, pts = slide_row_left(seq)\n        total += pts\n        moved.append(slid[::-1] if reverse else slid)\n    if direction in (\"up\", \"down\"):\n        moved = _transpose(moved)\n    return moved, total",
        explain: [
          "Channeling all four directions through one tested <code>slide_row_left</code> helper eliminates directional copy-paste bugs."
        ]
      }
    },
    variant: null
  },

  /* ------------------------------------------------------------------ 3.2 */
  {
    id: "s3-3.2",
    chapterId: "track-games",
    number: "3.2",
    title: "Conway's Game of Life (Double-Buffered Grids)",
    pin: "Read from old grid, write to fresh grid · 8-neighbor rules · optional wrap",
    body: [
      {
        type: "p",
        html: "In many grid simulations—cellular automata, heat diffusion, fluid fields—every cell must advance to the next time step simultaneously. If you overwrite cells in place while iterating top to bottom, later cells accidentally read their neighbors' <em>next</em> values instead of their <em>current</em> values."
      },
      {
        type: "p",
        html: "The fix is <strong>double buffering</strong>: read strictly from the current <code>grid</code> while writing every updated state into a freshly allocated <code>next_grid</code>, then return <code>next_grid</code>. Conway's Game of Life uses this pattern with three rules on each cell's 8 surrounding neighbors:"
      },
      {
        type: "table",
        headers: ["Current cell", "Live neighbors (out of 8)", "Next state"],
        rows: [
          ["Alive (1)", "2 or 3", "Survives (1)"],
          ["Alive (1)", "0, 1, or >= 4", "Dies from isolation or crowding (0)"],
          ["Dead (0)", "Exactly 3", "Becomes alive (1); otherwise stays 0"]
        ]
      },
      { type: "break" },
      {
        type: "p",
        html: "From just those three rules, rich patterns emerge. A horizontal bar of three live cells (a <strong>blinker</strong>) oscillates between horizontal and vertical every step, while a 5-cell <strong>glider</strong> marches diagonally across the board every 4 steps:"
      },
      {
        type: "code",
        code: "OFFSETS = [(-1, -1), (-1, 0), (-1, 1), (0, -1), (0, 1), (1, -1), (1, 0), (1, 1)]\n\ndef count_neighbors(grid, r, c):\n    rows, cols = len(grid), len(grid[0])\n    total = 0\n    for dr, dc in OFFSETS:\n        nr, nc = r + dr, c + dc\n        if 0 <= nr < rows and 0 <= nc < cols:\n            total += grid[nr][nc]\n    return total\n\nblinker = [[0, 0, 0], [1, 1, 1], [0, 0, 0]]\nprint(\"Center neighbors:\", count_neighbors(blinker, 1, 1))\nprint(\"Top-center neighbors:\", count_neighbors(blinker, 0, 1))"
      },
      { type: "break" },
      {
        type: "predict",
        question: "In the blinker `[[0,0,0],[1,1,1],[0,0,0]]`, what is the next state of the top-center cell `(0, 1)`?",
        code: "# (0, 1) is currently 0 (dead) and touches all three 1s in row 1\n# Rule: dead cell with exactly 3 live neighbors -> 1\nprint(1)",
        options: ["1 (born)", "0 (stays dead)", "2", "Error"],
        correctIndex: 0,
        verify: false,
        explanation: "Cell <code>(0, 1)</code> is dead with 3 live neighbors <code>(1, 0)</code>, <code>(1, 1)</code>, and <code>(1, 2)</code>, so it turns alive while <code>(1, 0)</code> and <code>(1, 2)</code> die with only 1 neighbor each."
      },
      { type: "break" },
      {
        type: "p",
        html: "Animate a glider moving across your own Terminal with ANSI screen clearing:"
      },
      {
        type: "lab",
        id: "lab-life-cli",
        title: "Animate a Glider in Your Terminal",
        intro: "Inside your <code>pyforge-games/</code> folder (for example <code>cd ~/Desktop/Coding/pyforge-games</code>), animate your tested <code>step_life</code> engine with <code>time.sleep</code>.",
        steps: [
          {
            text: "Save <code>step_life</code> into <code>life.py</code> in that folder, add a 30-step loop that prints <code>\\033[H\\033[J</code> (clear screen), joins each row with <code>\"#\"</code> for 1 and <code>\".\"</code> for 0, pauses <code>time.sleep(0.15)</code>, and run it.",
            cmd: "python3 life.py",
            expect: "A 5-cell glider crawls smoothly across the terminal grid and wraps around when wrap=True"
          }
        ]
      }
    ],
    task: {
      title: "Build a Double-Buffered Game of Life Stepper",
      prompt: "Advance a 2D grid of <code>0</code>s and <code>1</code>s by one generation, supporting both bounded walls and wrap-around (toroidal) edges.",
      specs: [
        "Define <code>step_life(grid, wrap=False)</code> taking a non-empty rectangular 2D list of <code>0</code>s and <code>1</code>s.",
        "Compute every cell's next state simultaneously from the input grid without mutating <code>grid</code>.",
        "When <code>wrap=False</code>, neighbors outside the grid boundaries count as <code>0</code>.",
        "When <code>wrap=True</code>, row and column indices wrap around modulo the grid height and width (so the top edge connects to the bottom edge, and left connects to right).",
        "Return the new 2D list of <code>0</code>s and <code>1</code>s."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "step_life([[0,0,0],[1,1,1],[0,0,0]])", output: "[[0,1,0],[0,1,0],[0,1,0]]" }
      ],
      tests: [
        {
          label: "Blinker oscillates from horizontal to vertical without mutating input",
          call: "step_life",
          args: [[[0, 0, 0], [1, 1, 1], [0, 0, 0]]],
          checkUnmutated: true,
          expectedReturn: [[0, 1, 0], [0, 1, 0], [0, 1, 0]]
        },
        {
          label: "2x2 block stays unchanged",
          call: "step_life",
          args: [[[0, 0, 0, 0], [0, 1, 1, 0], [0, 1, 1, 0], [0, 0, 0, 0]]],
          expectedReturn: [[0, 0, 0, 0], [0, 1, 1, 0], [0, 1, 1, 0], [0, 0, 0, 0]]
        },
        {
          label: "Glider advances one cell diagonally in 4 steps (wrap=False)",
          testCode: "g = [\n    [0, 1, 0, 0, 0],\n    [0, 0, 1, 0, 0],\n    [1, 1, 1, 0, 0],\n    [0, 0, 0, 0, 0],\n    [0, 0, 0, 0, 0],\n]\nfor _ in range(4):\n    g = step_life(g, wrap=False)\n_result = g",
          expectedReturn: [
            [0, 0, 0, 0, 0],
            [0, 0, 1, 0, 0],
            [0, 0, 0, 1, 0],
            [0, 1, 1, 1, 0],
            [0, 0, 0, 0, 0]
          ]
        },
        {
          label: "Toroidal wrap connects opposite edges (wrap=True)",
          call: "step_life",
          args: [[[0, 1, 0], [0, 0, 0], [0, 1, 0]], true],
          expectedReturn: [[0, 0, 0], [0, 0, 0], [0, 0, 0]]
        },
        {
          label: "Edge blinker wraps across top and bottom rows when wrap=True",
          call: "step_life",
          args: [[[0, 1, 1, 1, 0], [0, 0, 0, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 0, 0]], true],
          expectedReturn: [[0, 0, 1, 0, 0], [0, 0, 1, 0, 0], [0, 0, 0, 0, 0], [0, 0, 1, 0, 0]]
        }
      ],
      astConstraints: [],
      hints: [
        "Allocate <code>next_grid = [[0] * cols for _ in range(rows)]</code> so every row is an independent list (never <code>[[0] * cols] * rows</code>).",
        "When <code>wrap</code> is <code>True</code>, compute <code>nr = (r + dr) % rows</code> and <code>nc = (c + dc) % cols</code>; otherwise check <code>0 &lt;= nr &lt; rows and 0 &lt;= nc &lt; cols</code>."
      ],
      solution: {
        code: "OFFSETS = [\n    (-1, -1), (-1, 0), (-1, 1),\n    (0, -1),           (0, 1),\n    (1, -1),  (1, 0),  (1, 1),\n]\n\n\ndef step_life(grid, wrap=False):\n    rows, cols = len(grid), len(grid[0])\n    next_grid = [[0] * cols for _ in range(rows)]\n    for r in range(rows):\n        for c in range(cols):\n            neighbors = 0\n            for dr, dc in OFFSETS:\n                nr, nc = r + dr, c + dc\n                if wrap:\n                    nr %= rows\n                    nc %= cols\n                    neighbors += grid[nr][nc]\n                elif 0 <= nr < rows and 0 <= nc < cols:\n                    neighbors += grid[nr][nc]\n            alive = grid[r][c] == 1\n            if (alive and neighbors in (2, 3)) or (not alive and neighbors == 3):\n                next_grid[r][c] = 1\n    return next_grid",
        explain: [
          "Reading only from <code>grid</code> while writing into <code>next_grid</code> guarantees every cell updates from the same generation."
        ]
      }
    },
    variant: null
  },

  /* ------------------------------------------------------------------ 3.3 */
  {
    id: "s3-3.3",
    chapterId: "track-games",
    number: "3.3",
    title: "Game Loop, Delta-Time (dt) & AABB Collisions",
    pin: "\\(x_{\\text{new}} = x + v_x \\Delta t\\) · AABB overlap · boundary clamping",
    body: [
      {
        type: "p",
        html: "Real-time games run a continuous loop: read input, update positions, detect collisions, and draw the frame. If you move a player by a fixed <code>x += 5</code> pixels per frame, the game runs twice as fast on a 120 <strong>FPS</strong> (Frames Per Second) screen as on a 60 FPS screen."
      },
      {
        type: "p",
        html: "To make motion independent of frame rate, measure the elapsed seconds since the previous frame—called <strong>delta-time</strong> (\\(\\Delta t\\), written <code>dt</code>)—and store speeds in pixels per second: $$x_{\\text{new}} = x + v_x \\Delta t, \\qquad y_{\\text{new}} = y + v_y \\Delta t$$"
      },
      {
        type: "p",
        html: "To detect collisions between non-rotated rectangular sprites, games use an <strong>Axis-Aligned Bounding Box (AABB)</strong> check. Two rectangles \\((x, y, w, h)\\) overlap with positive area if and only if both their horizontal spans and their vertical spans overlap:"
      },
      {
        type: "code",
        code: "from dataclasses import dataclass\n\n@dataclass\nclass Rect:\n    x: float\n    y: float\n    w: float\n    h: float\n\ndef overlaps(a, b):\n    return (\n        a.x < b.x + b.w and a.x + a.w > b.x\n        and a.y < b.y + b.h and a.y + a.h > b.y\n    )\n\nship = Rect(10, 20, 40, 20)\nlaser = Rect(45, 25, 4, 10)\nedge_touch = Rect(50, 20, 10, 10)\nprint(\"ship & laser:\", overlaps(ship, laser))\nprint(\"ship & edge_touch:\", overlaps(ship, edge_touch))"
      },
      { type: "break" },
      {
        type: "p",
        html: "Notice why strict inequalities (<code>&lt;</code> and <code>&gt;</code>) matter: two boxes that merely touch at <code>x = 50</code> share zero area and do not trigger a collision. Similarly, keeping a player inside a screen of size <code>(W, H)</code> clamps <code>x</code> to <code>[0, W - w]</code> and <code>y</code> to <code>[0, H - h]</code>."
      },
      {
        type: "predict",
        question: "After 10 frames at `dt = 0.05` with `vx = 200.0`, how far does a sprite move?",
        code: "x = 10.0\nvx = 200.0\nfor _ in range(10):\n    x += vx * 0.05\nprint(round(x, 1))",
        options: ["110.0", "210.0", "20.0", "100.0"],
        correctIndex: 0,
        explanation: "Ten frames of 0.05 s equal 0.5 s total; <code>10.0 + 200.0 * 0.5 = 110.0</code>, the exact same distance as 30 frames at <code>dt = 1/60</code>."
      },
      { type: "break" },
      {
        type: "p",
        html: "Set up a local virtual environment for <code>pygame-ce</code> (the maintained community edition of pygame) and verify a 60 FPS window opens:"
      },
      {
        type: "lab",
        id: "lab-pygame-setup",
        title: "Verify pygame-ce & a 60 FPS Delta-Time Window",
        intro: "Keep game packages in their own dedicated virtual environment (<code>~/.venvs/games</code>) so they stay isolated from your system Python and scientific libraries.",
        steps: [
          {
            text: "Create the <code>~/.venvs/games</code> environment and install <code>pygame-ce</code>.",
            cmd: "python3 -m venv ~/.venvs/games && ~/.venvs/games/bin/pip install pygame-ce",
            expect: "Successfully installed pygame-ce-2.x.x"
          },
          {
            text: "Verify the import, version, and that the community edition (<code>IS_CE</code>) is active.",
            cmd: "~/.venvs/games/bin/python3 -c \"import pygame; print('pygame-ce ready:', pygame.ver, 'CE:', getattr(pygame, 'IS_CE', False))\"",
            expect: "pygame-ce ready: 2.x.x CE: True"
          }
        ]
      }
    ],
    task: {
      title: "Delta-Time Movement, Clamping & AABB Overlap",
      prompt: "Implement a <code>Rect</code> dataclass along with AABB overlap detection and screen-clamped delta-time stepping.",
      specs: [
        "Define a <code>@dataclass</code> named <code>Rect</code> with fields <code>x: float</code>, <code>y: float</code>, <code>w: float</code>, <code>h: float</code>.",
        "Define <code>rects_overlap(a, b)</code> returning <code>True</code> if <code>a</code> and <code>b</code> have positive overlapping area, and <code>False</code> otherwise (touching edges alone return <code>False</code>).",
        "Define <code>step_box(rect, vx, vy, dt, bounds_w, bounds_h)</code> returning a new <code>Rect</code> shifted by <code>(vx * dt, vy * dt)</code> and clamped so the box stays inside <code>[0, bounds_w]</code> horizontally and <code>[0, bounds_h]</code> vertically (do not mutate <code>rect</code>)."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "step_box(Rect(90, 10, 20, 20), 100, 0, 0.5, 100, 100)", output: "Rect(x=80.0, y=10.0, w=20, h=20)" }
      ],
      tests: [
        {
          label: "Detects positive overlap and rejects touching edges",
          testCode: "a = Rect(0, 0, 10, 10)\nb = Rect(5, 5, 10, 10)\nc = Rect(10, 0, 10, 10)\nd = Rect(20, 20, 5, 5)\n_result = (rects_overlap(a, b), rects_overlap(a, c), rects_overlap(a, d))",
          expectedReturnPy: "(True, False, False)"
        },
        {
          label: "Steps position by velocity * dt and clamps to bounds without mutating input",
          testCode: "r = Rect(10.0, 20.0, 30.0, 15.0)\nr1 = step_box(r, 100.0, -50.0, 0.25, 200.0, 100.0)\nr2 = step_box(r, 1000.0, -500.0, 1.0, 200.0, 100.0)\n_result = ((r.x, r.y), (r1.x, r1.y), (r2.x, r2.y))",
          expectedReturnPy: "((10.0, 20.0), (35.0, 7.5), (170.0, 0.0))"
        },
        {
          label: "Clamps negative coordinates at 0.0",
          testCode: "r = Rect(5.0, 5.0, 10.0, 10.0)\nout = step_box(r, -50.0, 500.0, 0.5, 100.0, 60.0)\n_result = (out.x, out.y)",
          expectedReturnPy: "(0.0, 50.0)"
        }
      ],
      astConstraints: [
        { kind: "require_node", node: "ClassDef", message: "Define Rect as a class (using @dataclass)." }
      ],
      hints: [
        "In <code>rects_overlap(a, b)</code>, use strict inequalities (<code>&lt;</code> and <code>&gt;</code>) on both axes so boxes touching only at an edge return <code>False</code>.",
        "In <code>step_box</code>, clamp each shifted coordinate with <code>max(0.0, min(val, limit))</code> where <code>limit</code> is <code>bounds_w - rect.w</code> (or <code>bounds_h - rect.h</code>), and return a new <code>Rect</code>."
      ],
      solution: {
        code: "from dataclasses import dataclass\n\n\n@dataclass\nclass Rect:\n    x: float\n    y: float\n    w: float\n    h: float\n\n\ndef rects_overlap(a, b):\n    return (\n        a.x < b.x + b.w\n        and a.x + a.w > b.x\n        and a.y < b.y + b.h\n        and a.y + a.h > b.y\n    )\n\n\ndef step_box(rect, vx, vy, dt, bounds_w, bounds_h):\n    nx = max(0.0, min(rect.x + vx * dt, float(bounds_w - rect.w)))\n    ny = max(0.0, min(rect.y + vy * dt, float(bounds_h - rect.h)))\n    return Rect(nx, ny, rect.w, rect.h)",
        explain: [
          "Returning a new <code>Rect</code> keeps movement updates predictable and easy to test step by step."
        ]
      }
    },
    variant: null
  },

  /* ------------------------------------------------------------------ 3.4 */
  {
    id: "s3-3.4",
    chapterId: "track-games",
    number: "3.4",
    title: "Project: 2D Space Shooter Engine",
    isMiniProgram: true,
    pin: "<code>ShooterWorld</code> · bullets & enemies · AABB hits · local <code>pygame</code> shell",
    body: [
      {
        type: "p",
        html: "Now combine dataclasses, delta-time updates, and AABB collision resolution into a real 2D arcade game engine. Because <code>ShooterWorld</code> holds only coordinates, velocities, and rules, every wave, shot, and game-over condition runs headlessly in milliseconds."
      },
      {
        type: "p",
        html: "Each call to <code>world.step(dt)</code> executes one deterministic simulation tick in five clean stages:"
      },
      {
        type: "table",
        headers: ["Step", "Action", "Rule"],
        rows: [
          ["1. Guard", "Check game_over", "If already True, return immediately without changing state"],
          ["2. Bullets", "Move upward by vy * dt", "Discard any bullet that left the top edge (y + h <= 0)"],
          ["3. Enemies", "Move downward by vy * dt", "Keep every active enemy in the wave"],
          ["4. Hits", "Check bullet vs enemy AABB", "Each bullet destroys at most one enemy and adds 10 points"],
          ["5. Loss", "Check surviving enemies", "If any overlaps player or hits bottom (y + h >= height), set game_over = True"]
        ]
      },
      { type: "break" },
      {
        type: "p",
        html: "Resolving bullet-vs-enemy collisions cleanly requires avoiding the Stage 1 list-mutation trap: track the indices of destroyed bullets and enemies in two sets, then rebuild both lists with comprehensions:"
      },
      {
        type: "code",
        code: "# Pattern: resolve pairwise hits without mutating lists mid-loop\nhit_bullets, hit_enemies = set(), set()\nfor bi, b in enumerate([(0, 10), (50, 10)]):\n    for ei, e in enumerate([(0, 10), (80, 10)]):\n        if ei in hit_enemies:\n            continue\n        if b == e:\n            hit_bullets.add(bi)\n            hit_enemies.add(ei)\n            break\nprint(\"Hits:\", hit_bullets, hit_enemies)"
      },
      { type: "break" },
      {
        type: "p",
        html: "After your browser tests pass, attach a small local <code>pygame</code> shell to fly <code>ShooterWorld</code> with your keyboard. Every <code>pygame</code> loop uses the same four building blocks:"
      },
      {
        type: "table",
        headers: ["pygame call", "Role in the 60 FPS loop"],
        rows: [
          ["pygame.init() / display.set_mode((W, H))", "Open the window and create the drawing surface"],
          ["for ev in pygame.event.get(): ...", "Handle window close (pygame.QUIT) and key presses (KEYDOWN)"],
          ["dt = clock.tick(60) / 1000.0", "Cap at 60 FPS and return elapsed seconds since last frame"],
          ["pygame.draw.rect(...) & display.flip()", "Draw player/bullets/enemies and push the new frame to screen"]
        ]
      },
      {
        type: "lab",
        id: "lab-shooter-pygame",
        title: "Attach a pygame Renderer to ShooterWorld",
        intro: "Inside your <code>pyforge-games/</code> folder (for example <code>cd ~/Desktop/Coding/pyforge-games</code>), your tested <code>ShooterWorld</code> needs zero changes to run inside a 60 FPS desktop window.",
        steps: [
          {
            text: "Save your passing <code>ShooterWorld</code> class into <code>shooter_engine.py</code> inside your <code>pyforge-games/</code> folder.",
            cmd: "ls -l shooter_engine.py",
            expect: "Shows shooter_engine.py in your current pyforge-games/ folder"
          },
          {
            text: "Create <code>shooter_app.py</code> importing <code>ShooterWorld</code>, using the four calls above: map held <code>pygame.K_LEFT</code> / <code>pygame.K_RIGHT</code> keys to <code>move_player(±280, dt)</code>, <code>K_SPACE</code> to <code>fire_bullet()</code>, spawn an enemy every 1.2 s, call <code>world.step(dt)</code>, draw each entity with <code>pygame.draw.rect</code>, and run it with <code>~/.venvs/games</code>.",
            cmd: "~/.venvs/games/bin/python3 shooter_app.py",
            expect: "Opens a playable 2D space shooter window with smooth 60 FPS movement, firing, scoring, and game-over state"
          }
        ]
      }
    ],
    task: {
      title: "Build the ShooterWorld Simulation Engine",
      prompt: "Implement the complete <code>ShooterWorld</code> class driving player movement, bullet firing, enemy waves, collision scoring, and game-over detection.",
      specs: [
        "Define a <code>@dataclass</code> <code>Entity</code> (fields <code>x, y, w, h</code> plus optional <code>vx=0.0, vy=0.0</code>) and class <code>ShooterWorld(width, height)</code>.",
        "Initialize <code>score = 0</code>, <code>game_over = False</code>, empty <code>bullets</code> and <code>enemies</code> lists, and <code>player = Entity(x=(width - 40) / 2, y=height - 30, w=40, h=20)</code>.",
        "<code>move_player(vx, dt)</code>: shift <code>player.x</code> by <code>vx * dt</code> clamped to <code>[0, width - player.w]</code> (ignored if <code>game_over</code>).",
        "<code>fire_bullet(speed=300.0)</code>: append a bullet of size <code>w=4, h=10</code> centered on the player (<code>x = player.x + (player.w - 4) / 2</code>, <code>y = player.y - 10</code>) with <code>vy = -abs(speed)</code> (ignored if <code>game_over</code>).",
        "<code>spawn_enemy(x, y, w=30, h=20, speed=80.0)</code>: append an enemy with <code>vy = abs(speed)</code>.",
        "<code>step(dt)</code> — Stage 1: return immediately without changing anything if <code>game_over</code> is already <code>True</code>.",
        "<code>step(dt)</code> — Stage 2 &amp; 3: advance every bullet by <code>vy * dt</code> and discard bullets with <code>y + h &lt;= 0</code>, then advance every enemy by <code>vy * dt</code>.",
        "<code>step(dt)</code> — Stage 4: destroy overlapping bullet–enemy pairs (each bullet hits at most one enemy, adding <code>10</code> to <code>score</code> per hit).",
        "<code>step(dt)</code> — Stage 5: set <code>game_over = True</code> if any surviving enemy overlaps <code>player</code> or satisfies <code>enemy.y + enemy.h &gt;= height</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        { input: "world = ShooterWorld(400, 300); world.spawn_enemy(185, 220); world.fire_bullet(); world.step(0.1)", output: "score == 10, len(enemies) == 0" }
      ],
      tests: [
        {
          label: "Player moves and clamps inside screen edges",
          testCode: "w = ShooterWorld(400, 300)\nx0 = w.player.x\nw.move_player(-500, 1.0)\nx_left = w.player.x\nw.move_player(900, 1.0)\nx_right = w.player.x\n_result = (x0, x_left, x_right)",
          expectedReturnPy: "(180.0, 0.0, 360.0)"
        },
        {
          label: "Bullet destroys one enemy, scores 10, and off-screen bullets are cleaned up",
          testCode: "w = ShooterWorld(400, 300)\nw.spawn_enemy(185, 220, w=30, h=20, speed=50)\nw.fire_bullet(speed=300)\nw.step(0.1)\nscore1, n_e1, n_b1 = w.score, len(w.enemies), len(w.bullets)\nw.fire_bullet(speed=300)\nw.step(2.0)\n_result = (score1, n_e1, n_b1, len(w.bullets), w.game_over)",
          expectedReturnPy: "(10, 0, 0, 0, False)"
        },
        {
          label: "Single bullet destroys at most one overlapping enemy",
          testCode: "w = ShooterWorld(400, 300)\nw.spawn_enemy(185, 240, w=30, h=20, speed=0)\nw.spawn_enemy(185, 240, w=30, h=20, speed=0)\nw.fire_bullet(speed=100)\nw.step(0.1)\n_result = (w.score, len(w.enemies), len(w.bullets))",
          expectedReturnPy: "(10, 1, 0)"
        },
        {
          label: "Enemy reaching bottom triggers game_over and freezes future steps",
          testCode: "w = ShooterWorld(400, 300)\nw.spawn_enemy(10, 270, w=30, h=20, speed=100)\nw.step(0.2)\nover1 = w.game_over\ny_frozen = w.enemies[0].y\nw.step(0.5)\n_result = (over1, w.enemies[0].y == y_frozen)",
          expectedReturnPy: "(True, True)"
        }
      ],
      astConstraints: [
        { kind: "require_node", node: "ClassDef", message: "Define Entity and ShooterWorld as classes." }
      ],
      hints: [
        "Step 1 — Write <code>_overlaps(a, b)</code> using strict AABB inequalities so both bullet–enemy and enemy–player checks share one helper.",
        "Step 2 — Guard <code>if self.game_over: return</code> at the top of <code>move_player</code>, <code>fire_bullet</code>, and <code>step</code>; clamp <code>player.x</code> to <code>[0.0, self.width - self.player.w]</code>.",
        "Step 3 — For collisions, collect destroyed indices in <code>hit_b = set()</code> and <code>hit_e = set()</code>; skip enemies already in <code>hit_e</code>, <code>break</code> after a bullet hits one enemy, then rebuild both lists with comprehensions.",
        "Step 4 — After removing destroyed enemies, loop over the surviving <code>self.enemies</code> and set <code>self.game_over = True</code> if <code>_overlaps(e, self.player)</code> or <code>e.y + e.h &gt;= self.height</code>."
      ],
      solution: {
        code: "from dataclasses import dataclass\n\n\n@dataclass\nclass Entity:\n    x: float\n    y: float\n    w: float\n    h: float\n    vx: float = 0.0\n    vy: float = 0.0\n\n\ndef _overlaps(a, b):\n    return (\n        a.x < b.x + b.w\n        and a.x + a.w > b.x\n        and a.y < b.y + b.h\n        and a.y + a.h > b.y\n    )\n\n\nclass ShooterWorld:\n    def __init__(self, width, height):\n        self.width = float(width)\n        self.height = float(height)\n        self.score = 0\n        self.game_over = False\n        self.player = Entity((self.width - 40.0) / 2.0, self.height - 30.0, 40.0, 20.0)\n        self.bullets = []\n        self.enemies = []\n\n    def move_player(self, vx, dt):\n        if self.game_over:\n            return\n        nx = self.player.x + vx * dt\n        self.player.x = max(0.0, min(nx, self.width - self.player.w))\n\n    def fire_bullet(self, speed=300.0):\n        if self.game_over:\n            return\n        bx = self.player.x + (self.player.w - 4.0) / 2.0\n        by = self.player.y - 10.0\n        self.bullets.append(Entity(bx, by, 4.0, 10.0, vy=-abs(float(speed))))\n\n    def spawn_enemy(self, x, y, w=30.0, h=20.0, speed=80.0):\n        self.enemies.append(Entity(float(x), float(y), float(w), float(h), vy=abs(float(speed))))\n\n    def step(self, dt):\n        if self.game_over:\n            return\n        for b in self.bullets:\n            b.y += b.vy * dt\n        self.bullets = [b for b in self.bullets if b.y + b.h > 0]\n\n        for e in self.enemies:\n            e.y += e.vy * dt\n\n        hit_b = set()\n        hit_e = set()\n        for bi, b in enumerate(self.bullets):\n            for ei, e in enumerate(self.enemies):\n                if ei in hit_e:\n                    continue\n                if _overlaps(b, e):\n                    hit_b.add(bi)\n                    hit_e.add(ei)\n                    self.score += 10\n                    break\n\n        self.bullets = [b for i, b in enumerate(self.bullets) if i not in hit_b]\n        self.enemies = [e for i, e in enumerate(self.enemies) if i not in hit_e]\n\n        for e in self.enemies:\n            if _overlaps(e, self.player) or e.y + e.h >= self.height:\n                self.game_over = True\n                break",
        explain: [
          "Separating physics, collision rules, and rendering lets you test every win/loss edge case deterministically before opening a window."
        ]
      },
      openExploration: {
        title: "Open Exploration — No Single Right Answer",
        intro: "Extend your local Space Shooter game in whichever direction feels most fun:",
        prompts: [
          "Add a fire-rate cooldown (for example, <code>0.25 s</code> between shots) and enemy health points so armored enemies require two hits and award 25 points.",
          "Add a wave difficulty ramp that gradually increases enemy speed and spawn frequency as <code>score</code> climbs, and save the all-time high score to a local JSON file.",
          "Add a restart key (<code>R</code>) that constructs a fresh <code>ShooterWorld</code> when <code>game_over</code> is <code>True</code>, plus a brief invulnerability blink if you switch from instant game-over to 3 player lives."
        ]
      }
    },
    variant: null
  }
];
