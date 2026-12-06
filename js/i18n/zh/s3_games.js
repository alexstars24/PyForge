/* Stage 3 · Track 3: Games — Simplified Chinese Overlay */

export const ZH_S3_GAMES = {
  /* ------------------------------------------------------------------ 3.1 */
  "s3-3.1": {
    title: "2048 核心引擎（网格变换与合并规则）",
    pin: "状态引擎与渲染分离 · 用反转与转置复用四个方向",
    body: {
      0: "每个可玩的游戏都会拆成两部分：<strong>渲染层</strong>负责在屏幕上画出像素或文字，<strong>状态引擎</strong>负责更新位置、分数和规则。把引擎写成纯函数，就能在接入键盘循环之前，先快速测完各种棘手的边界情况。",
      1: "在 2048 中，把一行方块向左滑动必须严格执行三步。第一步，把所有非零方块紧贴左侧排齐。第二步，相邻且相等的一对方块<strong>每次移动最多合并一次</strong>（因此 <code>[2, 2, 4, 0]</code> 会变成 <code>[4, 4, 0, 0]</code>，不会在同一回合继续合并成 8）。第三步，在右侧补零恢复原来的宽度：",
      4: "如果为左、右、上、下各写一套独立的循环，同一个 bug 就会被复制四份。更稳妥的做法是在滑动前后对棋盘做几何变换，从而把四个方向统一复用同一个向左滑动的辅助函数：",
      5: {
        headers: ["方向", "滑动前的变换", "滑动后的还原"],
        rows: [
          ["left（左）", "无变换", "无变换"],
          ["right（右）", "反转每一行（row[::-1]）", "再次反转每一行还原"],
          ["up（上）", "行列转置（zip(*board)）", "再次转置还原"],
          ["down（下）", "先转置，再反转每一行", "先反转每一行，再转置还原"],
        ],
      },
      7: {
        question: "`compress_and_merge([4, 0, 4, 8])` 的返回值是什么？",
        explanation: "向左紧缩后先去掉零得到 <code>[4, 4, 8]</code>；两个 4 合并一次变成 8（得 8 分），新生成的 8 不会在同一回合里继续和原本的 8 合并。",
      },
      9: "浏览器的测试全部通过后，就可以在本机把这套引擎封装成能在 Terminal 里直接玩的 2048 游戏：",
      10: {
        title: "在 Terminal 中试玩你的 2048 引擎",
        intro: "选好你平时存放代码项目的目录（例如 <code>~/Desktop/Coding</code>；如果路径不同请自行替换），在里面新建 <code>pyforge-games/</code> 并从中运行。",
        steps: [
          {
            text: "在你的项目目录里创建 <code>pyforge-games</code> 文件夹，进入该目录并新建 <code>game_2048.py</code>。",
            expect: "（静默成功；在你的项目目录中创建 game_2048.py）",
          },
          {
            text: "把通过测试的 <code>slide_row_left</code> 和 <code>move_board</code> 粘贴进 <code>game_2048.py</code>，补一个每次有效移动后在空格随机生成 2 或 4 的辅助函数，然后在该目录运行它。",
            expect: "显示 4x4 棋盘，按 w/a/s/d 移动时方块与分数都能清晰更新",
          },
        ],
      },
    },
    task: {
      title: "实现四方向 2048 引擎",
      prompt: "编写单行向左合并规则，并将其扩展到棋盘的全部四个方向，且不能修改调用方传入的原网格。",
      specs: [
        "定义 <code>slide_row_left(row)</code>，接收非负整数列表，返回 <code>(new_row, points)</code>。",
        "非零方块向左紧缩；每对相邻且相等的方块每次移动最多合并一次并求和，同时把该和累加到 <code>points</code>；右侧补零以保持原长度不变。",
        "定义 <code>move_board(board, direction)</code>，接收正方形二维整数列表以及取值为 <code>{\"left\", \"right\", \"up\", \"down\"}</code> 之一的 <code>direction</code>（传入其他方向时抛出 <code>ValueError</code>）。",
        "返回 <code>(new_board, total_points)</code>，且不得修改输入的 <code>board</code>。",
      ],
      hints: [
        "先校验 <code>direction in (\"left\", \"right\", \"up\", \"down\")</code>（不合法则 <code>raise ValueError</code>），再用 <code>[list(r) for r in board]</code> 复制每一行，避免修改原网格。",
        "写一个辅助函数 <code>_transpose(grid)</code>，用 <code>[list(col) for col in zip(*grid)]</code> 交换行与列。",
        "处理 <code>\"right\"</code> 时，在调用 <code>slide_row_left</code> 前后各自反转每一行；处理 <code>\"up\"</code> 时在前后各转置一次；处理 <code>\"down\"</code> 时先转置、再向右滑、最后转置还原。",
      ],
      explain: [
        "把四个方向全部汇聚到同一个经过测试的 <code>slide_row_left</code> 辅助函数中，可以避免各方向代码复制粘贴带来的不一致错误。",
      ],
      testLabels: [
        "每次移动每个方块最多合并一次",
        "向右滑动且不修改输入棋盘",
        "跨列向上滑动",
        "跨列向下滑动",
        "传入非法方向时抛出 ValueError",
      ],
    },
  },

  /* ------------------------------------------------------------------ 3.2 */
  "s3-3.2": {
    title: "康威生命游戏（双缓冲网格）",
    pin: "读旧网格、写新网格 · 8 邻域规则 · 可选环绕边界",
    body: {
      0: "在许多网格模拟中——例如元胞自动机、热扩散和流体场——每个格子都必须同时演化到下一时间步。如果在从上到下遍历时直接就地覆盖格子，后面的格子就会误读邻居的<em>下一步</em>状态，而不是<em>当前</em>状态。",
      1: "解决办法是<strong>双缓冲（double buffering）</strong>：读取数据时只访问当前的 <code>grid</code>，把每个更新后的状态写入新分配的 <code>next_grid</code>，最后返回 <code>next_grid</code>。康威生命游戏（Conway's Game of Life）就采用这种模式，对每个格子周围的 8 个邻居应用三条规则：",
      2: {
        headers: ["当前格状态", "存活邻居数（共 8 个）", "下一代状态"],
        rows: [
          ["存活（1）", "2 或 3", "继续存活（1）"],
          ["存活（1）", "0、1 或 >= 4", "因孤立或拥挤死亡（0）"],
          ["死亡（0）", "恰好 3", "变为存活（1）；否则保持 0"],
        ],
      },
      4: "仅仅三条规则就能演化出丰富的形态。三个横向连排的活细胞组成<strong>闪烁子（blinker）</strong>，每一步都会在横向与纵向之间交替振荡；由 5 个细胞组成的<strong>滑翔机（glider）</strong>则会每 4 步沿对角线前进一格：",
      7: {
        question: "在 blinker `[[0,0,0],[1,1,1],[0,0,0]]` 中，顶部正中格子 `(0, 1)` 的下一代状态是什么？",
        options: ["1（新生）", "0（保持死亡）", "2", "报错（Error）"],
        explanation: "格子 <code>(0, 1)</code> 当前为死细胞，周围有 <code>(1, 0)</code>、<code>(1, 1)</code>、<code>(1, 2)</code> 这 3 个活邻居，因此它会变为存活；与此同时 <code>(1, 0)</code> 和 <code>(1, 2)</code> 各只有 1 个活邻居，会在这一代死亡。",
      },
      9: "在你的 Terminal 中配合 ANSI 清屏控制序列，把滑翔机动画运行起来：",
      10: {
        title: "在 Terminal 中运行滑翔机动画",
        intro: "进入你的 <code>pyforge-games/</code> 目录（例如 <code>cd ~/Desktop/Coding/pyforge-games</code>），用 <code>time.sleep</code> 驱动通过测试的 <code>step_life</code> 引擎播放动画。",
        steps: [
          {
            text: "把 <code>step_life</code> 保存到该目录下的 <code>life.py</code>，添加一个 30 步循环：每步先打印 <code>\\033[H\\033[J</code>（清屏），用 <code>\"#\"</code> 表示 1、<code>\".\"</code> 表示 0 拼接每一行，暂停 <code>time.sleep(0.15)</code>，然后运行它。",
            expect: "一个 5 细胞滑翔机在终端网格上平稳斜向移动，且当 wrap=True 时能从边界环绕穿出",
          },
        ],
      },
    },
    task: {
      title: "编写双缓冲生命游戏演化函数",
      prompt: "将由 <code>0</code> 和 <code>1</code> 组成的二维网格向前推进一代，同时支持固定边界和环绕（环形面）边界。",
      specs: [
        "定义 <code>step_life(grid, wrap=False)</code>，接收非空的矩形二维列表，元素为 <code>0</code> 或 <code>1</code>。",
        "依据输入网格同步计算每个格子的下一代状态，不得修改原 <code>grid</code>。",
        "当 <code>wrap=False</code> 时，超出网格边界的邻居一律按 <code>0</code> 计。",
        "当 <code>wrap=True</code> 时，行索引与列索引分别对网格高度和宽度取模环绕（上边界与下边界相连，左边界与右边界相连）。",
        "返回由 <code>0</code> 和 <code>1</code> 组成的新二维列表。",
      ],
      hints: [
        "用 <code>next_grid = [[0] * cols for _ in range(rows)]</code> 分配新网格，确保每一行都是独立列表（切勿写成 <code>[[0] * cols] * rows</code>）。",
        "当 <code>wrap</code> 为 <code>True</code> 时，按 <code>nr = (r + dr) % rows</code> 和 <code>nc = (c + dc) % cols</code> 计算邻居坐标；否则检查 <code>0 &lt;= nr &lt; rows and 0 &lt;= nc &lt; cols</code>。",
      ],
      explain: [
        "只从 <code>grid</code> 读取并只向 <code>next_grid</code> 写入，能够确保所有格子都基于同一代状态完成更新。",
      ],
      testLabels: [
        "闪烁子从横向振荡为纵向且不修改输入网格",
        "2x2 方块保持静止不变",
        "滑翔机在 4 步内沿对角线前进一格（wrap=False）",
        "环形边界将相对的边缘连接起来（wrap=True）",
        "当 wrap=True 时边界上的闪烁子跨上下边缘环绕",
      ],
    },
  },

  /* ------------------------------------------------------------------ 3.3 */
  "s3-3.3": {
    title: "游戏主循环、Delta-Time (dt) 与 AABB 碰撞检测",
    pin: "\\(x_{\\text{new}} = x + v_x \\Delta t\\) · AABB 重叠检测 · 边界钳制",
    body: {
      0: "实时游戏依靠持续运行的主循环运转：读取输入、更新位置、检测碰撞、绘制当前帧。如果每帧直接用固定的 <code>x += 5</code> 像素移动角色，游戏在 120 <strong>FPS</strong>（Frames Per Second，每秒帧数）屏幕上的运行速度就会是 60 FPS 屏幕的两倍。",
      1: "要让运动速度与帧率无关，需要测量距离上一帧经过的秒数——即<strong>帧间时间差 delta-time</strong>（\\(\\Delta t\\)，代码中常写作 <code>dt</code>），并将速度统一按“像素每秒”保存：$$x_{\\text{new}} = x + v_x \\Delta t, \\qquad y_{\\text{new}} = y + v_y \\Delta t$$",
      2: "要检测未旋转矩形精灵之间的碰撞，游戏通常使用<strong>轴对齐包围盒（AABB，Axis-Aligned Bounding Box）</strong>检测。两个矩形 \\((x, y, w, h)\\) 具有正重叠面积，当且仅当它们的水平区间与垂直区间同时重叠：",
      5: "注意这里为什么必须使用严格不等号（<code>&lt;</code> 和 <code>&gt;</code>）：仅仅在 <code>x = 50</code> 处边缘相贴的两个矩形重叠面积为零，不应触发碰撞。类似地，要让角色保持在尺寸为 <code>(W, H)</code> 的屏幕内，就需要将 <code>x</code> 钳制在 <code>[0, W - w]</code>、将 <code>y</code> 钳制在 <code>[0, H - h]</code>。",
      6: {
        question: "当 `dt = 0.05` 且 `vx = 200.0` 时，经过 10 帧后精灵的新坐标是多少？",
        explanation: "10 帧乘以每帧 0.05 s 共经过 0.5 s；<code>10.0 + 200.0 * 0.5 = 110.0</code>，这与按 <code>dt = 1/60</code> 运行 30 帧走过的距离完全一致。",
      },
      8: "在本机为 <code>pygame-ce</code>（pygame 的社区维护版）搭建独立的虚拟环境，并确认它已准备就绪：",
      9: {
        title: "验证 pygame-ce 与 60 FPS Delta-Time 窗口环境",
        intro: "把游戏依赖单独放进专用的虚拟环境（<code>~/.venvs/games</code>），让它与系统 Python 和科学计算库保持隔离。",
        steps: [
          {
            text: "创建 <code>~/.venvs/games</code> 虚拟环境并安装 <code>pygame-ce</code>。",
            expect: "Successfully installed pygame-ce-2.x.x",
          },
          {
            text: "检查导入是否正常、版本号是否正确，并确认启用的是社区版（<code>IS_CE</code>）。",
            expect: "pygame-ce ready: 2.x.x CE: True",
          },
        ],
      },
    },
    task: {
      title: "Delta-Time 移动、边界钳制与 AABB 重叠检测",
      prompt: "实现 <code>Rect</code> 数据类，以及 AABB 重叠检测函数和带屏幕边界钳制的 delta-time 步进函数。",
      specs: [
        "使用 <code>@dataclass</code> 定义 <code>Rect</code>，包含字段 <code>x: float</code>、<code>y: float</code>、<code>w: float</code>、<code>h: float</code>。",
        "定义 <code>rects_overlap(a, b)</code>：当 <code>a</code> 和 <code>b</code> 具有正重叠面积时返回 <code>True</code>，否则返回 <code>False</code>（仅边缘相触返回 <code>False</code>）。",
        "定义 <code>step_box(rect, vx, vy, dt, bounds_w, bounds_h)</code>：返回一个新的 <code>Rect</code>，先按 <code>(vx * dt, vy * dt)</code> 平移，再钳制使其水平完全位于 <code>[0, bounds_w]</code>、垂直完全位于 <code>[0, bounds_h]</code> 之内（不得修改原 <code>rect</code>）。",
      ],
      hints: [
        "在 <code>rects_overlap(a, b)</code> 中，对水平和垂直两个坐标轴都使用严格不等号（<code>&lt;</code> 和 <code>&gt;</code>），确保仅边缘接触的矩形返回 <code>False</code>。",
        "在 <code>step_box</code> 中，用 <code>max(0.0, min(val, limit))</code> 钳制平移后的坐标，其中 <code>limit</code> 分别是 <code>bounds_w - rect.w</code> 和 <code>bounds_h - rect.h</code>，然后返回一个新构造的 <code>Rect</code>。",
      ],
      explain: [
        "每次返回新的 <code>Rect</code> 可以保持移动更新的可预测性，也便于逐帧单独测试。",
      ],
      testLabels: [
        "检测正面积重叠并排除仅边缘相触的情况",
        "按 velocity * dt 步进并钳制在边界内，且不修改输入对象",
        "将负坐标钳制到 0.0",
      ],
    },
  },

  /* ------------------------------------------------------------------ 3.4 */
  "s3-3.4": {
    title: "项目：2D 太空射击引擎",
    pin: "<code>ShooterWorld</code> · 子弹与敌机 · AABB 命中判定 · 本机 <code>pygame</code> 壳程序",
    body: {
      0: "现在把 dataclass、delta-time 更新和 AABB 碰撞结算组合起来，构建一套真正的 2D 街机游戏引擎。因为 <code>ShooterWorld</code> 只保存坐标、速度和规则，每一波敌机、每次射击和游戏结束条件都能在无窗口环境下几毫秒内测完。",
      1: "每次调用 <code>world.step(dt)</code> 会按五个清晰阶段执行一次确定性模拟步进：",
      2: {
        headers: ["步骤", "操作", "规则"],
        rows: [
          ["1. 守卫检查", "检查 game_over", "若已经为 True，直接返回且不改变任何状态"],
          ["2. 子弹更新", "按 vy * dt 向上移动", "丢弃已经飞出顶部边界的子弹（y + h <= 0）"],
          ["3. 敌机更新", "按 vy * dt 向下移动", "保留当前波次中所有存活的敌机"],
          ["4. 命中结算", "检测子弹与敌机的 AABB 重叠", "每发子弹最多摧毁一架敌机，每命中一次加 10 分"],
          ["5. 失败判定", "检查剩余存活敌机", "若任意敌机与玩家重叠或触底（y + h >= height），置 game_over = True"],
        ],
      },
      4: "干净地结算子弹与敌机碰撞时，要避开 Stage 1 讲过的遍历中修改列表陷阱：先用两个集合记录被摧毁子弹和敌机的索引，再用列表推导式重建两个列表：",
      7: "浏览器里的测试全部通过后，再在本机套上一层轻量的 <code>pygame</code> 壳程序，就能用键盘操控 <code>ShooterWorld</code>。所有 <code>pygame</code> 主循环都由同样的四个核心调用构成：",
      8: {
        headers: ["pygame 调用", "在 60 FPS 主循环中的作用"],
        rows: [
          ["pygame.init() / display.set_mode((W, H))", "初始化并打开窗口，创建绘图画布"],
          ["for ev in pygame.event.get(): ...", "处理关闭窗口（pygame.QUIT）和按键事件（KEYDOWN）"],
          ["dt = clock.tick(60) / 1000.0", "将帧率限制在 60 FPS，并返回距离上一帧经过的秒数"],
          ["pygame.draw.rect(...) & display.flip()", "绘制玩家、子弹与敌机，并将新的一帧刷新到屏幕"],
        ],
      },
      9: {
        title: "为 ShooterWorld 接入 pygame 渲染器",
        intro: "在你的 <code>pyforge-games/</code> 目录里（例如 <code>cd ~/Desktop/Coding/pyforge-games</code>），已经测通的 <code>ShooterWorld</code> 一行都不用改，就能直接放进 60 FPS 桌面窗口里运行。",
        steps: [
          {
            text: "把通过测试的 <code>ShooterWorld</code> 类保存到 <code>pyforge-games/</code> 目录下的 <code>shooter_engine.py</code> 中。",
            expect: "在当前 pyforge-games/ 目录中列出 shooter_engine.py",
          },
          {
            text: "新建 <code>shooter_app.py</code> 导入 <code>ShooterWorld</code>，按上面四个调用搭出主循环：按住 <code>pygame.K_LEFT</code> / <code>pygame.K_RIGHT</code> 调用 <code>move_player(±280, dt)</code>，按 <code>K_SPACE</code> 调用 <code>fire_bullet()</code>，每 1.2 s 生成一架敌机，调用 <code>world.step(dt)</code>，用 <code>pygame.draw.rect</code> 绘制所有实体，最后用 <code>~/.venvs/games</code> 运行它。",
            expect: "打开可玩的 2D 太空射击窗口，具备流畅的 60 FPS 移动、射击、计分和游戏结束状态",
          },
        ],
      },
    },
    task: {
      title: "构建 ShooterWorld 模拟引擎",
      prompt: "实现完整的 <code>ShooterWorld</code> 类，负责玩家移动、发射子弹、敌机波次、碰撞计分和游戏结束判定。",
      specs: [
        "使用 <code>@dataclass</code> 定义 <code>Entity</code>（包含字段 <code>x, y, w, h</code> 以及可选字段 <code>vx=0.0, vy=0.0</code>）和类 <code>ShooterWorld(width, height)</code>。",
        "初始化 <code>score = 0</code>、<code>game_over = False</code>、空列表 <code>bullets</code> 和 <code>enemies</code>，以及 <code>player = Entity(x=(width - 40) / 2, y=height - 30, w=40, h=20)</code>。",
        "<code>move_player(vx, dt)</code>：将 <code>player.x</code> 平移 <code>vx * dt</code> 并钳制在 <code>[0, width - player.w]</code> 范围内（若 <code>game_over</code> 为真则忽略）。",
        "<code>fire_bullet(speed=300.0)</code>：在玩家正上方居中追加一发尺寸为 <code>w=4, h=10</code> 的子弹（<code>x = player.x + (player.w - 4) / 2</code>，<code>y = player.y - 10</code>），速度为 <code>vy = -abs(speed)</code>（若 <code>game_over</code> 为真则忽略）。",
        "<code>spawn_enemy(x, y, w=30, h=20, speed=80.0)</code>：追加一架速度为 <code>vy = abs(speed)</code> 的敌机。",
        "<code>step(dt)</code> — 阶段 1：若 <code>game_over</code> 已为 <code>True</code>，立即返回且不做任何修改。",
        "<code>step(dt)</code> — 阶段 2 &amp; 3：将每发子弹按 <code>vy * dt</code> 推进并丢弃满足 <code>y + h &lt;= 0</code> 的子弹，再将每架敌机按 <code>vy * dt</code> 推进。",
        "<code>step(dt)</code> — 阶段 4：销毁发生重叠的子弹—敌机配对（每发子弹最多命中一架敌机，每次命中给 <code>score</code> 加 <code>10</code>）。",
        "<code>step(dt)</code> — 阶段 5：若任意存活敌机与 <code>player</code> 重叠或满足 <code>enemy.y + enemy.h &gt;= height</code>，则将 <code>game_over</code> 设为 <code>True</code>。",
      ],
      hints: [
        "第 1 步 — 用严格不等号写出 AABB 辅助函数 <code>_overlaps(a, b)</code>，让子弹—敌机和敌机—玩家检测共用同一套逻辑。",
        "第 2 步 — 在 <code>move_player</code>、<code>fire_bullet</code> 和 <code>step</code> 的开头都加上 <code>if self.game_over: return</code>；将 <code>player.x</code> 钳制在 <code>[0.0, self.width - self.player.w]</code>。",
        "第 3 步 — 处理碰撞时，用 <code>hit_b = set()</code> 和 <code>hit_e = set()</code> 收集被摧毁的索引；跳过已在 <code>hit_e</code> 中的敌机，子弹命中一架后立即 <code>break</code>，最后用列表推导式重建两个列表。",
        "第 4 步 — 移除被击毁的敌机后，遍历剩余的 <code>self.enemies</code>，一旦满足 <code>_overlaps(e, self.player)</code> 或 <code>e.y + e.h &gt;= self.height</code> 就置 <code>self.game_over = True</code>。",
      ],
      explain: [
        "将物理更新、碰撞规则和画面渲染彻底分离，可以在打开图形窗口之前就对所有胜负边界条件进行确定性测试。",
      ],
      testLabels: [
        "玩家移动并被钳制在屏幕边界内",
        "子弹击毁一架敌机得 10 分，并清理飞出屏幕的子弹",
        "单发子弹最多摧毁一架重叠敌机",
        "敌机触底触发 game_over 并冻结后续步进",
      ],
      openExploration: {
        title: "自由探索 — 没有唯一标准答案",
        intro: "挑你最感兴趣的方向，继续扩展本机上的太空射击游戏：",
        prompts: [
          "加入射击冷却时间（例如每发间隔 <code>0.25 s</code>）以及敌机生命值，让装甲敌机需要命中两次才被摧毁并奖励 25 分。",
          "加入随 <code>score</code> 增长而逐步提升敌机速度和刷怪频率的难度曲线，并把历史最高分保存到本地 JSON 文件中。",
          "加入重开按键（<code>R</code>），在 <code>game_over</code> 为 <code>True</code> 时构造新的 <code>ShooterWorld</code>；还可以把一碰即输改成 3 条生命，并在受击后加上短暂的无敌闪烁。",
        ],
      },
    },
  },
};
