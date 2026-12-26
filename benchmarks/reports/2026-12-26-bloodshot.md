# 验真报告 · `anomalyco/bloodshot`（2026-12-26）

- **赛道**：`gamedev-3d`
- **验真轨道**：Track A（确定性探针 + 核心源码/架构抽读 + 官方 macOS arm64 发行版本地实跑：校验和、确定性静帧、2D 成片导出、CPU 校验器、接触印样）
- **结论**：**PASS**，总分 **9.0 / 10**
- **仓库**：https://github.com/anomalyco/bloodshot （MIT；Blood `0.0.23`）
- **定位**：用 Blood 语言写的「代码优先」影视工作室：3D 建模、路径追踪、物理模拟、2D 动态图形、合成、剪辑与声音母带放进同一份代码；每部影片编译成单个原生二进制，**每一帧都是时间戳的纯函数**，可独立渲染、校验、分片到任意机器且得到逐像素一致的结果；自带 `skills/bloodshot/SKILL.md` 供 Agent 写片、验证与出片。

## 1. 硬探针与公开信号

| 指标 | 值 |
| :--- | :--- |
| Stars / Forks / Open Issues | 427→428 / 14 / 6 |
| 建仓时长 / 最后推送 | 1.0 天（2026-12-25T22:13:37Z 建仓；2026-12-26T00:38:34Z 推送） |
| 文件总数 / 源码 / 文档 | 1,512 / 386 / 71（代码占比 **0.26**，被资源与文档稀释） |
| 代码体积 | 4,469,831 B（Objective-C 1.55 MB + C 1.49 MB + C++ 1.19 MB + Shell 107 KB + JS 46 KB + GDScript 5 KB 等） |
| 源码规模（源码包清点） | **780 个 `.blood` 文件 / 253,463 行**；`src/mac` + `src/linux` + `src/win` 原生宿主 **31,630 行**；`src/host/tests/` **111 个测试文件**；全仓 **0 个 `.py`**（`AGENTS.md` 明令 only Blood, no Python） |
| Manifest / 工具链 | `workspace.blood`、`blood-lint.json`、`scripts/BLOOD_SHA`（`f3fc22cb…` 钉死 Blood 0.0.23）、`scripts/performance/package.json` |
| Releases | v0.1.1（2026-12-25T23:58Z）：`bloodshot-0.1.1-macos-arm64.tar.gz` 6,846,324 B（sha256 `e75da3d3…c9486`）、`linux-x64` 10,185,789 B、`.sig`、源码包 32.7 MB |
| 贡献者 | 2 位（`kitlangton` 10、`thdxr` 7 次提交） |
| redFlags | 空 |

## 2. 本地实跑与源码抽读

**本地实跑（macOS 26.5.2 / Apple Silicon arm64 / 官方 v0.1.1 发行版）**
- 下载 `bloodshot-0.1.1-macos-arm64.tar.gz`，`shasum -a 256` = `e75da3d380bf8b440f13800d7ad7148d3d218822aa512d0309d42650c94c9486`，与 GitHub Release API 的 `digest` 完全一致；解压得到单个 14,252,080 B 可执行文件。
- `./bloodshot version` → `bloodshot 0.1.1`；`./bloodshot probe` 输出真实引擎约束：2D 每帧 4,096 tris/quads/strokes、256 shader rects/pass、64 层；3D `maps=2048 / map_dim=16384 / texels=67,108,864 / sdf_cells=4,194,304 / patch3d=256v/512t`；`--still` 为 8-bit sRGB PNG（3D 走 AgX 分级）、`--negative` 为线性 Rec.709 HALF EXR；AOV 七类；材质/灯光/相机/环境变量清单。
- **3D 路径追踪静帧**：`./bloodshot demo celadon --still cup.png --at f57` → 写出一张 **1920×1080 RGBA PNG（2,389,804 B）**，`still: wrote cup.png at 00:00.950`（整条命令 11.2 s，含启动）。肉眼查看：青瓷杯的釉面高光、杯口倒角、杯底金属圈与景深虚化都是真实路径追踪成像，不是贴图/预览图。
- **确定性**：同一命令再渲染一次 `cup2.png`，两张 PNG 的 SHA-256 均为 `a3f5f33d203825fff55e0cd8053b1acd3fe14fc2cd9878dd08cf113157803084`，逐字节一致。
- **2D 动态图形 + 合成音**：`./bloodshot demo copper_relay --still relay.png --at f92` → 1920×1080 PNG（2,848,708 B，1.53 s），画面为「Send ○——● Receive」120 BPM 节拍动画的接触帧。
- **成片导出**：`./bloodshot demo copper_relay -o relay.mp4` → `rendered: relay.mp4 (1920x1080 @ 60fps, 150 frames [0..150) in 2805 ms, ~53.4 fps; dedup 0/150 (0%); blur 8x/hann 180deg; verify 30 ms)`，输出 782,297 B MP4（AVFoundation 写出）。
- **CPU 预检门**：`./bloodshot demo celadon --lint` → `CLEAN (120 frames, 0 findings, 3 ms)`；`./bloodshot demo copper_relay --lint` → `CLEAN (150 frames, 0 findings, 44 ms)`。
- **接触印样**：`./bloodshot demo celadon --strip strip.png --frames 6` → 6 帧 4 列 PNG（2,780,791 B）；`--params` 列出 `lift / key_x / key_width / glaze` 四个可实时 `--set` 的影片参数。

**核心源码/架构抽读**
- `ARCHITECTURE.md`（41 KB）：影片是 Blood 程序，`Scene` 是 `u64 纳秒时间戳 → 一帧` 的纯函数；编译期 5 批 DAG `core < scene < verify < host < leaf`，并有 `./scripts/bloodshot dag` 证明跨目录依赖只向下；帧管线 `Scene.draw → eval_scene_frame_into（CPU、零热分配）→ pkg/ui Metal 宿主（无 CPU 回读）→ 后处理（Scene3D 路径追踪 / ShaderStamp / LayerComp / …）→ 编码`。
- `src/examples/flagship/celadon.blood`（160 行）：旋转体网格 `Mesh3D.lathe` 32 个剖面点 × 144 段、`OpenPBR` 釉面参数、`FilmParams` 强类型参数（`lift` 时间参数 0–500 ms、`glaze` 0.05–0.8）、`Camera3D.photograph`、`begin_shutter` 滚动快门 + `Trace3D { spp: 48, bounces: 5, denoise_passes: 3 }`。
- `AGENTS.md` 的「门禁」：DAG 校验；引擎文件 < 750 行；原生 `.m/.c` 只导出 `bloodshot_*` 且 `-std=c23 -fobjc-arc -Wall -Wextra -Werror`；lint 零警告；测试必须 hermetic。
- `skills/bloodshot/SKILL.md`：给 Agent 的完整工作流——`catalog` 查 API → `verify` 在 CPU 上检查整部片到 `CLEAN` → `--set` 改参数出静帧/局部裁剪 → `render` 出片 → `qa` 做 WCAG 2.3.1 闪光与音频质检；并写明硬承诺（禁用 Smoothstep 做位置/相机滑动、4,096 几何预算、静音保持静音、≤2 次/秒闪烁）。
- 源码抽读（源码包）：`src/mac/pathtrace_exec_mac.m`（35 KB）、`pathtrace_mac.m`（34 KB）、`canvas_mac.m`（33.5 KB）、`lens_mac.m`（31.9 KB）、`pathtrace_resolve_mac.m`（30.2 KB）、`pathtrace_aether_mac.m`（29.8 KB）与 `src/linux/trace/scene.c`、`fuzz.h` 均为真实实现；`src/package.blood` 按平台列 `c_sources`。

**扣分点与保留意见**
- 仅本地运行官方发行版与两部内置演示片（`celadon` / `copper_relay`）；未安装 Blood 0.0.23 工具链从源码构建（下载 121 MB 工具链失败），也未验证全部 111 个测试文件。
- 建仓仅 1 天、版本 0.1.0/0.1.1 明示无向后兼容；2 位贡献者；253k 行代码在 1 天内落地，代码质量与长期维护待观察。
- 仓库 32 MB（大量资源/文档），`codeFileRatio` 0.26；`src/examples/` 目前只有 `flagship/` 两部影片。

## 3. 四维打分

| 维度 | 得分 | 说明 |
| :--- | :---: | :--- |
| 震撼度与原创性 | 2.8 / 3 | 把整条影视工业管线（建模、OpenPBR 路径追踪、流体/烟火/碎裂/毛发模拟、2D 动效、剪辑、合成、BS.1770 声音母带）压成一套纯函数式代码影片；帧 = 时间戳纯函数，天然可并行、可校验、可回溯；官方二进制本机真实出片且逐字节确定性 |
| 源码真实性与工程质量 | 2.7 / 3 | 780 个 Blood 文件 25.3 万行 + 3.16 万行原生宿主、111 个测试文件、0 Python、DAG/行数/编译警告/lint 四重门禁；本地发行版校验和、路径追踪静帧、150 帧成片、CPU lint 均通过；扣分在未从源码构建与 1 天仓龄 |
| 可蒸馏与复用价值 | 1.9 / 2 | 「帧 = t_ns 纯函数」的确定性媒体模型、先 CPU `verify/lint` 再 GPU 渲染的两段门禁、画面与声音共用 `BeatGrid` 节拍时钟、`--set` 不重编译调参、`--pick/--dump-layout/measure/qa` 让看不到听不到的 Agent 也能闭环验收，可直接迁移到自己的渲染/动效/视频 Agent 工作流 |
| 信噪比与活跃度 | 1.6 / 2 | README/ARCHITECTURE/GLOSSARY/SKILL 文档清晰克制，版本与发布资产规范；但极早期（0.1.x）、1 天仓龄、维护者少 |
| **合计** | **9.0 / 10** | **PASS** |

## 4. 核心原理拆解

1. **帧是纯函数，不是副作用**：`Scene.draw(t_ns)` 不读时钟、不读磁盘、不依赖上一帧；随机性来自显式种子，滚动快门用 `begin_shutter(open, close, trace)` 在快门区间采样。于是倒放、任意帧跳转、多机分片与重复渲染都得到同一像素——本机两次 `celadon f57` 哈希完全一致。
2. **先 CPU 校验、后 GPU 成像**：`--lint/verify` 在毫秒级用 CPU 跑完 120–150 帧的构图、运动、对比度、闪烁、音频门限检查（本机 3 ms / 44 ms，`CLEAN`）；`--pick` 读任意像素、`--dump-layout` 导出布局 JSON、`measure` 做 SSIM/ΔE 对照——让无法「看」的 Agent 也能用数字闭环。
3. **画面与声音共用一条节拍时钟**：`BeatGrid(120 BPM)` 的同一个 `beat_ns` 同时驱动 2D 关键帧与音频事件（Copper Relay 里接触点既让灯亮起 64 ms 又触发 660 Hz 滴答），从源头消灭音画漂移。
4. **类型化参数与编译期 DAG**：`FilmParams` 把可调参数（时间/外观/相机域）声明成带范围与说明的强类型字段，运行时 `--set` 即可重渲染不重编译；5 批 DAG + 750 行文件上限 + 原生 C 只导出 `bloodshot_*`，保证 25 万行代码可被多个 Agent 并行修改而不乱。

## 5. 为我所用（Actionable Distillation）

- **最小试用（macOS arm64 / Linux x64，无需编译）**：
  ```sh
  curl -fsSL https://anoma.ly/release/bloodshot/cli/stable/install | sh
  # 或 brew install anomalyco/tap/bloodshot
  bloodshot probe
  bloodshot demo celadon --still cup.png --at f57
  bloodshot demo celadon --set glaze=0.4 --still cup.png --at f57
  bloodshot demo copper_relay -o relay.mp4
  bloodshot demo copper_relay --lint
  ```
- **可直接搬的 4 个模式**：
  1. **纯函数帧管线**：把渲染/导出/截图任务定义成 `t -> frame`，不依赖上一帧状态；每个任务带显式 seed 与输入哈希 → 天然可重放、可并行、可断点续渲。
  2. **CPU 预检门 + 数字验收**：先跑廉价确定性检查（构图/裁切/闪烁/响度/布局 diff）拿到 `CLEAN` 再进昂贵 GPU 渲染；给 Agent 提供 `--pick`、`--dump-layout --json`、`--measure` 这类机器可读读数。
  3. **单一节拍时钟**：用 `BeatGrid(bpm)` 把动画关键帧与音频事件挂在同一 `beat_ns` 上，而不是各自计时。
  4. **参数即契约**：把可调参数声明成带范围/默认值/域的类型化 schema，支持运行时 `--set` 覆盖并打印 `--params`，让 Agent 能「改一个数看一帧」地迭代。
- **Agent 工作流**：`catalog` 查能力 → `verify` 到 `CLEAN` → `--set` + 静帧/裁剪审片 → `render` → `qa`；完整步骤见仓库 `skills/bloodshot/SKILL.md`。

**已核实出处**
- https://github.com/anomalyco/bloodshot （核验日期 2026-12-26；MIT；Blood 0.0.23）
- 关键文件：`README.md`、`ARCHITECTURE.md`、`AGENTS.md`、`skills/bloodshot/SKILL.md`、`src/examples/flagship/celadon.blood`、`src/mac/pathtrace_*.m`、Release `v0.1.1`
- 完整报告：[benchmarks/reports/2026-12-26-bloodshot.md](2026-12-26-bloodshot.md)
