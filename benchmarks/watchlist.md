# 观望 / 条件受限档案（Watchlist）

收录以下未进入 `radar/` 主库但值得持续观察的候选：
- **Track A**：总分 `6.5 ~ 7.9`，思路亮眼但工程尚极早期或依赖特定环境暂难复现；
- **Track B**：净提升 `+0.5 <= Δ < +1.5` 的边际有效提示词，或强依赖外部闭源媒体模型无法端到端实测。

---

## 2027-01-02 · `microsoft/TRELLIS.3` — 面向 Agent 时代的统一 3D 生成模型：无 3D VAE、目标域 + 三类条件、2048³，但权重「待审批」无法端到端复现（Track A，8.3 / 10；HN 666 分）

**候选是什么**：微软的统一 3D 生成模型，VAE-free 3D flow-matching 直接在显式几何上操作：把 3D 网格切成 16³ 体素块，指定目标域 Ω 与三类可选条件（语义参考图/文本/粘土/特写/部件掩码、3D 锚定图像块/点云、周围几何上下文），同一权重完成整形生成、局部编辑、表面细化、拆分部件、场景生成与重建，最高 2048³、最多 8 张参考图；Agent 可在推理时检查几何、决定改哪里、再迭代调用。

**为什么只进观望**
- **预训练权重未公开**：README 明确写 “The release of pretrained model weights is subject to approval.”，`configs/shape.json` 只是结构不是 checkpoint；本机为 macOS arm64 无 NVIDIA GPU，**无法加载权重运行任何生成**。
- **核心能力只能靠论文/项目页佐证**：震撼度来自项目页与 arXiv:2612.49085 的宣称，未独立复现任何生成结果或指标；训练代码仍在 Roadmap。
- **仅 3 次提交、无测试、仓库 description 为空**。

**已经核实为真的部分**
- 探针：954★ / 43 fork / 7 open issues，38.7 天（代码 2026-12-30 才推送），MIT，`hasTests: false`，`redFlags: ["weak-or-missing-description"]`（description 为空）；101 文件 / 62 源码（0.61）/ 1.70 MB（Python 846 KB、CUDA 755 KB、C++ 100 KB）。
- 源码抽读：`trellis3/models/voxel_flow.py` 152 KB、`trellis3/pipelines/_shape_sampling.py` 81.8 KB、`trellis3/conditioning/{qwen,extractor,dino}.py`、`trellis3/modules/sparse/basic.py` 32.6 KB、`trellis3/renderers/cpu_renderer.py` 26.5 KB；`extensions/CuMesh/` 为自研 CUDA 扩展（`bvh.cu` 118 KB、`flexible_dual_grid.cu` 93.3 KB、`unbake_gn.cu` 93.2 KB、`topology.cu` 62.9 KB、`connectivity.cu` 45.5 KB、`atlas.cu` 40.8 KB、`sparse_marching_cubes.cu` 31.1 KB 等 + Python 绑定与 xatlas）；`app.py` Gradio 演示；`Trellis3ShapeToolkit.from_checkpoint(...).generate(...)` 最小示例。
- 项目页给出统一公式 `G_Ω^out = 𝒢_θ(Ω, C_sem, C_spat, C_geom)` 与各任务示意；HN 666 分 / 225 评论。

**分项**：震撼度与原创性 3.0/3、源码真实性与工程 2.8/3、可蒸馏 1.1/2、信噪比与活跃度 1.4/2 = **8.3**

**触发 PASS 的条件**：预训练权重公开可下载，并在 NVIDIA GPU 上复现 512³/1024³ 生成与编辑，或出现第三方独立复现与基准结果。

**出处**：https://github.com/microsoft/TRELLIS.3 （核验日期 2027-01-02；MIT）；项目页 https://microsoft.github.io/TRELLIS.3/ ；论文 https://arxiv.org/abs/2612.49085 ；HN https://news.ycombinator.com/item?id=51148915 ；报告 [reports/2027-01-02-trellis-3.md](reports/2027-01-02-trellis-3.md)

---

## 2027-01-02 · `examslice/examslice` — 零后端浏览器本地试卷切题引擎：3.35 MB 纯 2D 布局图 Transformer + WebGPU/WASM 双后端，core 单测 14/14 通过（Track A，7.5 / 10）

**候选是什么**：浏览器本地试卷切题引擎：纯 2D 布局图 Transformer（3.35 MB，无 VLM）+ 递归 XY-Cut + 装订线/卷首守卫 + 题号单调一致性，输出 `Section → Material/Question → Sub-Question → Linked Figures` 嵌套树与跨栏 `bboxes`；`onnxruntime-web` WebGPU（约 1.1–1.6 s/页）自动回退多线程 CPU WASM，权重 SHA-256 校验后缓存 OPFS，图像不出设备；带 React Studio 工作台、SDK 与训练/评测脚本。

**为什么只进观望**
- **领域垂直**：试卷切题，非通用 3D/图形学突破，赛道归属 `gamedev-3d` 仅因 WebGPU 运行时。
- **WebGPU 端未本机验证**：本机只跑了 `@examslice/core` 单测；`@examslice/webgpu` 测试与 Studio 页面需要外部托管的 ONNX 权重（Hugging Face / ModelScope）与浏览器 WebGPU/COOP-COEP 环境，未实跑；README 指标（F1@50 88.2% 等）未独立复现。
- **商业化导流明显**：README 大量徽章与“Spilt Commercial Pro”对照表，开源版与商业版功能差距大。

**已经核实为真的部分**
- 探针：181★ / 21 fork / 0 open issues，2.6 天，NOASSERTION（README/LICENSE 标注 Apache-2.0），`hasTests: true`，`redFlags` 空；127 文件 / 64 源码（0.50）/ 612 KB（TS 490 KB、Python 110 KB）；6 个 `package.json`（pnpm workspace + turbo + vitest）。
- 源码抽读：`packages/core/src/anti-merge.ts`（412 行）OCR 行聚视觉行 + 去重包含块 + 拆分合并块；`grouping.ts`（267 行）`groupBlocksDeterministic()`/`buildNodeFromBlocks()`/`extractSubQuestionChildren()`；`packages/webgpu/src/grouper.ts`（1,336 行）9 角色 + 中英文题号/阅读导语/选项/脚注/装订线/卷首正则。
- 文档诚实：`docs/m1-benchmark-report.md` 记录 FP16 压缩（核心三模型 288.34 → 144.96 MB，-49.7%）与 DBNet 直接 FP16 溢出 NaN/Inf、改权重-only FP16 后掩码 IoU 0.9997；零 VLM 基线 F1@50 73.24% 对照商业 Pro 97.71%；README 明列开源版缺失功能。
- 本机实测：下载 main tarball（2.18 MB）→ `pnpm install --filter @examslice/core --ignore-scripts`（6.3 s）→ `packages/core` `pnpm test` → **14/14 通过（7 ms）**。

**分项**：震撼度与原创性 1.8/3、源码真实性与工程 2.8/3、可蒸馏 1.5/2、信噪比与活跃度 1.4/2 = **7.5**

**触发 PASS 的条件**：在真实浏览器 WebGPU/WASM 环境复现推理与 Studio 页面，给出可核验的公开样例与第三方精度复现；或沉淀出与试卷领域解耦的通用版面解析组件。

**出处**：https://github.com/examslice/examslice （核验日期 2027-01-02；Apache-2.0）；报告 [reports/2027-01-02-examslice.md](reports/2027-01-02-examslice.md)

---

## 2027-01-01 · `Sstobo/bloodlathe` — 一张图进、会走的 3D 角色出：用 Blood 写 266 个文件 / 44k 行雕刻、贴彩绘、拟合 65 根骨骼与步态，但 Blood 工具链 + 图像生成器未本机跑通（Track A，7.9 / 10）

**候选是什么**：用 Blood 语言写的“图 → 带骨骼与动作的 GLB”管线，由编码 Agent 驱动。图像生成器只按八个方向画角色与法线孪生图，其余全部由代码完成：从轮廓雕闭合身体、压浮雕、彩绘、装真眼球、加帽子绑带、减面、拟合 65 根 Quaternius UAL 命名骨骼、装预制手掌脚掌、按体重算站姿/走路、长袍/头发/翅膀、切成分离部件，输出 ≤33,000 三角面 / 6 MB 的 `.glb`；支持人形、动物、鱼、多颈兽、蛇、多足虫与无骨骼道具。

**为什么只进观望**
- **核心管线未端到端验证**：本机 `blood` 未安装；`tools/blood/install.sh` 从 `anomalyco/blood` Releases 下载平台工具链（macOS arm64 约 131 MB），本轮到 GitHub 带宽不足未装成，`blood test` / `blood build` / `./bloodlathe` 构建均未实跑。默认还需要 Codex/ChatGPT 图像工具画八向图（或用户提供）。
- **作者自述极早期**：“early trial and it changes fast. Things will break”；建仓 1.3 天。stage 预览页“ready-built, without its full source”（仅展示页不开源）。

**已经核实为真的部分**
- 探针：266★ / 32 fork / 1 issue，1.3 天，MIT，`redFlags` 空；411 文件 / 56 常规源码（0.14）/ 387 KB，仓库约 28 MB；实际 **266 个 `.blood` 文件 / 43,997 行**（探针不识 `.blood`），**41 个 `*_tests.blood`**，`studio/` 28 个 `.mjs`（707 行）；`library/parts/{animals,fish,humanoid}/` 约 35 个现成骨架/动作 GLB。
- 源码抽读：`engine/model/model.blood` 的 `POINT = 56` 字节点布局（位置/法线/UV/4 骨骼 u8/4 权重 u8/原始位置/kind）、`Part`（`_COAT`/`_HOLD`）、`Material`（法线/浮雕/皮肤散射/清漆/薄片/裁剪/彩绘）、`Track`/`Move`（含 `path` 与 `hits`）；`docs/how-it-works.md` 逐步解释 `spin → light → stand → arms → move → wear → fit → explode`；`docs/in-your-game.md` 给出 GLB 规格（米、+Y、+Z、T-pose、65 骨）与 `extras.path/hits` 消费代码；`AGENTS.md` 12.6 KB 完整 Agent SOP。
- CI：`.github/workflows/check.yml` 在 ubuntu-24.04 与 macos-15 上跑 `./bloodlathe setup`、逐个 `blood build` 所有工具、`blood check`、`node --test '*.test.mjs'`、`blood test --timeout 240`。
- 本机实跑：`node --test` 5 个 `*.test.mjs` → **42/42 通过**；贡献者 `Sstobo` 48 + `claude` 52（≥100 次提交），建仓数小时内合并 PR #28。

**分项**：震撼度与原创性 2.8/3、源码真实性与工程 2.2/3、可蒸馏 1.8/2、信噪比与活跃度 1.1/2 = **7.9**

**触发 PASS 的条件**：本机装好 Blood 工具链跑通 `blood test`，再用一张合成图完成 `start → orders → build`，实际打开 `out/figure/NAME/NAME.glb` 核对骨骼/动作/部件；或出现第三方在 Unity/Godot/Blender 中导入使用的报告。

**出处**：https://github.com/Sstobo/bloodlathe （核验日期 2027-01-01；MIT）；报告 [reports/2027-01-01-bloodlathe.md](reports/2027-01-01-bloodlathe.md)

---

## 2027-01-01 · `TheOrcDev/orc-blood` — 给编码 Agent 的 Blood 游戏引擎：342 个 `.blood` / 66.9k 行 + `see`/`play`/`sense`/`check` 闭环，但 doctor 四项依赖缺失未实跑（Track A，7.9 / 10）

**候选是什么**：面向编码 Agent 的 3D 游戏引擎（Blood 0.0.26）：没有编辑器，Agent 写游戏、`orc see` 渲染图片/序列帧/影片让 Agent 自己看、`orc play` 用确定性输入回放验玩法、`orc sense` 用文字描述玩家眼前所见、`orc check` 检查类型/文件/着色器/音效/单测/场景/保留的 play；引擎核心与游戏是纯 Blood（`caps: []`），输出可移植绘制命令流 + WGSL，自带 WebGPU 浏览器运行器与无头软件渲染器。

**为什么只进观望**
- **本机无法跑引擎**：`node cli/orc.mjs doctor --json` → `verdict: fail`，缺 Blood 0.0.26、clang/wasm-ld（LLVM 23.1.6）、Playwright 1.66.1、无头 Chrome；`orc doctor --install` 需下载约 480 MB（解压 ~1 GB），本轮带宽不可行。核心闭环（新建/看图/回放/检查）未亲眼验证。
- **早期版本**：0.11.1（2026-12-31），36 个 open issues；无 CI workflow（`.github/` 只有 PR 模板）；单维护者 5 天 1,359 次提交 + 440 个 PR，节奏异常快，稳定性待观察；README 自述 “Early version / 尚不支持什么”。

**已经核实为真的部分**
- 探针：73★（核验时 74★）/ 18 fork / 36 open issues，5.1 天，Apache-2.0，`redFlags` 空；735 文件 / 257 常规源码（0.35）/ 3.12 MB；实际 **342 个 `.blood` / 66,905 行**、**54 个 `.wgsl`**、**180 个 `.mjs` / 35,819 行**、**199 个测试相关文件**；8 位贡献者（`TheOrcDev` 1,359、`gvastethecreator` 128、`petercr` 14…）。
- 源码抽读：`kit/vec.blood` 真实可读（Vec3 运算、叉积、长度溢出保护）；`kit/README.md` 列 50+ 模块（物理、铰链门、火/电扩散、天气、人群寻路、声音配方/节拍音乐、存档、触屏等）；`cli/tests/check.test.mjs` 断言 `orc check` 能抓出隔步移动 bug（`plays/win.play:4 x > 1.8: it is 0.9375`）并要求删除失效期望；`skills/orc-blood/SKILL.md` 给 Agent 的 Blood 语言陷阱对照表与内循环/收尾流程；`CHANGELOG.md` 修复条目具体。
- 本机实跑：`node cli/orc.mjs --help` 正常（16 个命令）；纯 JS 测试子集 `helpers / guide-names / links` → **9/10 通过**，唯一失败项因缺 Blood 0.0.26 无法构建。

**分项**：震撼度与原创性 2.7/3、源码真实性与工程 2.2/3、可蒸馏 1.8/2、信噪比与活跃度 1.2/2 = **7.9**

**触发 PASS 的条件**：在可用网络下 `orc doctor --install` 后跑通 `orc new demo --from space`、`orc check`、`orc see`（看到真实渲染图）与 `orc play`；或出现第三方用 ORC BLOOD 发布真实小游戏与源码的记录。

**出处**：https://github.com/TheOrcDev/orc-blood （核验日期 2027-01-01；Apache-2.0 / MIT）；报告 [reports/2027-01-01-orc-blood.md](reports/2027-01-01-orc-blood.md)

---

## 2027-01-01 · `Zeloc-Studio/Zeloc-IM-Studio` — 开源跨品牌仪器控制与自动化测试平台：43k 行 TS + 4.6k 行 Rust，本机 494/496 项检查通过，但实机与 Windows 客户端未验证（Track A，7.7 / 10）

**候选是什么**：开源「载流子 · 仪器与测量工作台」：万用表 / 电源 / 示波器 / 信号源统一面板，拖拽节点搭实验工作流（IV 曲线、波特图），无仪器可开模拟环境，Windows 桌面端内置本机 AI 接入（MCP / CLI / Skill，24 小时授权），内置 2,806 个型号/别名、119 系列命令库，插件 SDK。

**为什么只进观望**
- **核心价值绑定 Windows x64 与真实硬件**：实机通讯与桌面 AI 通道需要 Windows 客户端；未签名 326 MB 安装器未下载执行；本机只跑了静态/纯逻辑检查脚本，未在浏览器里跑模拟工作台，也未跑 `engine/test_*.py`。
- 领域垂直，对通用读者复用面窄；建仓 5 天，提交集中在 `Zeloc-Studio` 机构账号（12 次提交），1 个 open issue。

**已经核实为真的部分**
- 探针：126★ / 3 fork / 1 open issue，5 天，MPL-2.0，`redFlags` 空（`hasTests:false` 为口径问题：测试在 `scripts/check-*.mjs` 与 `engine/test_*.py`）；669 文件 / 471 源码（0.70）/ 4.37 MB；`src/` `.ts/.tsx` **43,415 行**，`src-tauri/` `.rs` **4,594 行**，`scripts/` 108 个 `.mjs`（`check-regressions.mjs` 144 KB），`engine/` 73 个 Python；仓库 57 watchers。
- Releases：v0.5.13（2026-12-30）Windows x64 安装器 326,167,552 B（未签名，附 SHA256SUMS）+ 源码包 14,600,976 B；v0.5.12 同结构。
- 本机实跑：`npm ci` 成功；`npm test` → **496 项：494 通过、1 跳过、1 失败**（约 8.8 s）；唯一失败为 `scripts/check-command-audit.mjs` 的 `spawnSync python3 EPIPE`（本机 Python 3.9 环境差异）。
- README 风险披露明确：本机自动接入期间同 Windows 账户下其他本机程序也能调用已开放操作（含改变实机输出），授权最长 24 小时。

**分项**：震撼度与原创性 2.1/3、源码真实性与工程 2.6/3、可蒸馏 1.6/2、信噪比与活跃度 1.4/2 = **7.7**

**触发 PASS 的条件**：在 Windows x64 上安装官方客户端（校验 SHA-256）跑通模拟环境 IV 曲线 21 点、波特图扫频、工作流节点与 AI 只读 `desktop_inspect`；或出现第三方接入真实仪器（USB/LAN/GPIB）的成功报告。

**出处**：https://github.com/Zeloc-Studio/Zeloc-IM-Studio （核验日期 2027-01-01；MPL-2.0）；报告 [reports/2027-01-01-zeloc-im-studio.md](reports/2027-01-01-zeloc-im-studio.md)

---

## 2026-12-31 · `ZDisket/Tambora` — 把游戏式“光复用”搬进 Blender：共享光源采样 + 历史帧 gather + AI 降噪的纯 Vulkan 渲染引擎，但需 Blender 5.3 + 光追显卡未本机验证（Track A，7.9 / 10）

**候选是什么**：给 Blender 5.3 的渲染引擎扩展：每像素少量光线（最终图 ≤32 spp），像素发现重要光源后邻居共享采样、几次反弹后查历史光照表、再交 Open Image Denoise 3 / NRD 降噪；纯 Vulkan 光追，不需 CUDA/OptiX。宣称 RTX 5090 上同质量比 Cycles 快 5.6×（Barbershop 15.5 s → 2.8 s），视口 36 FPS。

**为什么只进观望**
- **核心卖点是性能，本机无法复现**：需 Blender 5.3 + Vulkan 光追显卡；本机 Blender 4.5.9 LTS、Apple Silicon 无 Vulkan 光追，项目仅支持 Windows/Linux 且作者明说只在 NVIDIA 上测过。所有 5.6× / 36 FPS 数字都来自作者单机 RTX 5090。
- **极早期**：v0.1.0，建仓 2.2 天，单作者 7 次提交，GPL-3.0。

**已经核实为真的部分**
- 探针：216★ / 14 fork / 6 issue，GPL-3.0，`hasTests: true`，`redFlags` 空；480 文件 / 352 源码（0.73）/ 3.03 MB；不含 `third_party/` 的 522 条目里：`src/render/` 33 文件 421 KB、`shaders/lib` 54 文件 + `shaders/passes` 81 文件共 741 KB GLSL、`addon/tambora/` 31 文件 548 KB Python（`vm.py` 106 KB、`export/__init__.py` 89 KB）、`tests/` 30 文件 361 KB、`tools/bench/` 127 KB；Release `v0.1.0` 含 Windows 33.0 MB / Linux 31.4 MB 包。
- 抽读 `src/render/gather.cpp`（13.7 KB）：`film_gather.comp` 把前几帧同物体同位置收集的光混入当前帧再送 OIDN3，静止表面（粗糙度 ≥0.3）共享历史光、反射不共享，运动模糊按快门中点对齐，`film_more.comp` 对光照突变/新入画像素追加采样，`restart_` 处理突变——与 README 的“共享光 + 记住的光”一致。
- `docs/BENCHMARKS.md` 方法学诚实：同质量按各自 4096 spp 干净图剩余误差对齐，Cycles 用 OptiX 最快设置，并列出 Cycles 更快的场景（首次渲染全胜；Persistent Data 下 BMW 慢 1.1×、Pavilion 慢 1.3×；玻璃透光简化）。

**分项**：震撼度 2.7/3、源码真实性与工程 2.8/3、可蒸馏 1.1/2、信噪比与活跃度 1.3/2 = **7.9**

**触发 PASS 的条件**：在 Blender 5.3 + RTX/AMD/Intel 光追机器上复现 ≥3 个基准场景（含一个 Cycles 更快的场景），或出现第三方复现 / 非 NVIDIA 显卡实测报告。

**出处**：https://github.com/ZDisket/Tambora （核验日期 2026-12-31；GPL-3.0）；报告 [reports/2026-12-31-tambora.md](reports/2026-12-31-tambora.md)

---

## 2026-12-31 · `terminal-graphics/tgk` — 终端里的 60 FPS 图形框架：Ladybird 浏览器引擎 + 瓦片差分 + SHM + SSH 带宽自适应，源码扎实但发行包未能下载实跑（Track A，7.9 / 10；HN 132 分补充）

**候选是什么**：`tg show/chart/web/serve` + Rust 库 `tgk`：把网页、WebGL、ECharts 图表、图片动画流进终端（Kitty 图形协议），支持 Ghostty/kitty/iTerm2 等；独立进程的 Ladybird 引擎 + 共享内存环形缓冲、SIMD/NEON 像素内核（含定点 sRGB→Display P3）、~256 px 瓦片差分、零拷贝 SHM 传输、SSH 下识别移动内容 + 按吞吐/延迟配速并“先降质后锐化”。

**为什么只进观望**
- **未本机实跑**：macOS arm64 发行包 86.4 MB，本机到 GitHub 带宽约 12 KB/s（4/16 路并发总量都约 40 KB/s），下载需 30+ 分钟中途放弃；本机无 Rust 工具链不能源码构建。核心卖点（60 FPS、交互、图表渲染）未亲眼验证。
- **窗口与社区**：2026-12-08 建仓（22.4 天），超出 7 天雷达窗口，按 HN 补充线索纳入；148★ / 2 fork / 0 issue。

**已经核实为真的部分**
- 探针：148★ / 2 fork，MIT，`hasTests: true`，`redFlags` 空；421 文件 / 273 源码（0.65）/ 3.73 MB（Rust 3.28 MB + JS 267 KB + C++ 145 KB）；506 条目树：8 个 crate（`tgk` 1.11 MB、`tg` 587 KB、`tgk-protocol` 403 KB、`tgk-term` 334 KB、`tgk-ladybird` 316 KB、`tgk-core` 242 KB）+ `hosts/ladybird` + `xtask`；**28 个 Rust 测试文件** + 1.33 MB `tests/golden`；`ci.yml` 在 macOS arm64 + Linux x86_64 跑 `cargo xtask ci`，action 全部钉 SHA + `cargo-deny`；Release `v0.2.0` 含 macOS arm64 86.4 MB（README 称已签名公证）、Linux tar.gz、deb、SHA256SUMS；提供 Homebrew tap；核验当天仍在提交。
- 抽读 `crates/tgk-core/src/kernel/p3.rs`（11.7 KB）：14 位定点矩阵 sRGB→Display P3，256 项线性 LUT + 4096 项编码表，中性灰不变，±1 步长；`kernel/downscale.rs` 35 KB、`region.rs` 34.5 KB、`frame.rs` 22.6 KB。

**分项**：震撼度 2.5/3、源码真实性与工程 2.8/3、可蒸馏 1.3/2、信噪比与活跃度 1.3/2 = **7.9**

**触发 PASS 的条件**：本机（Apple Silicon + Ghostty/iTerm2）安装 `v0.2.x` 发行包或 `brew install --cask terminal-graphics/tap/tgk`，跑通 `tg doctor`、`tg demo`、`tg chart x.json -o out.png` 并实测帧率。

**出处**：https://github.com/terminal-graphics/tgk （核验日期 2026-12-31；MIT）；HN https://news.ycombinator.com/item?id=51123381 （132 分）；报告 [reports/2026-12-31-tgk.md](reports/2026-12-31-tgk.md)

---

## 2026-12-31 · `tuzuminami/symplect3d` — 无 CUDA、无网格贴图的 CPU 程序化 CGI + 物理引擎，Beauty/Clay 双通道零像素偏差，但本机无 Rust 未构建（Track A，7.4 / 10）

**候选是什么**：纯 Rust 程序化 3D 渲染引擎（默认 4 依赖：crc32fast/glam/png/rayon，可选 wgpu 预览）：SDF 距离场步进、水/冰/雪/岩石/云、布料碰撞与物理、景深/泛光/HDR；同一可见性计算输出 Beauty（成品）与 Clay（灰模）两遍，保证 0 像素轮廓偏差；不依赖任何网格/贴图/动作文件。

**为什么只进观望**
- **本机无 cargo/rustc 未构建**（网络带宽不足以装 Rust 工具链），CPU 渲染速度与画面均未本地复现。
- **可复现边界**：README 明说 8 个展示样例“材质与运动代码不在本仓库”；4 天 433 次提交、单作者、16 个 open issue；自述由作者与 AI Agent（GPT-6.3-Astra / Claude Opus 等）协作完成，需第三方复现。

**已经核实为真的部分**
- 探针：208★（核验时 210★）/ 21 fork / 16 issue，4.1 天，MIT，`hasTests: true`，`redFlags` 空；402 文件 / 197 源码（0.49）/ 4.09 MB（Rust 3.47 MB + Python 520 KB + WGSL 44 KB）；`Cargo.toml` v0.5.0、`rust-version 1.85`、`lto = "fat"`。
- 源码：`src/render.rs` 69.6 KB（Beauty/Clay 双通道、时间线、自适应采样、降噪引导、AOV/HDR/bloom）、`cloth/layered.rs` 81.4 KB、`leaf.rs` 78.3 KB、`sdf.rs` 68.7 KB、`shore.rs` 66.9 KB；`scripts/test_release_check.py` 71 KB、`scripts/check_provenance.py` 可离线核对来源与依赖许可；CI `checks.yml`。

**分项**：震撼度 2.5/3、源码真实性与工程 2.2/3、可蒸馏 1.4/2、信噪比与活跃度 1.3/2 = **7.4**

**触发 PASS 的条件**：任意机器 `cargo build --release` 成功并跑通 `render --scene pole --samples 4` 与 `benchmark`，给出真实耗时与 Beauty/Clay 输出；或第三方复现封面片级画面。

**出处**：https://github.com/tuzuminami/symplect3d （核验日期 2026-12-31；MIT）；报告 [reports/2026-12-31-symplect3d.md](reports/2026-12-31-symplect3d.md)

---

## 2026-12-31 · `marcohildebrandmh-ops/booca-all-sports` — 414 项运动 / 1,928 个动作的浏览器 3D 人体运动百科 + 肌肉高亮 + MCP/Skill，但 565 MB 大仓未实跑（Track A，7.2 / 10）

**候选是什么**：免费 3D 人体运动百科：男/女肌肉人体模型，414 个运动项目、1,928 个动作，浏览器直接跑（无构建）；25 组肌肉分阶段高亮与强度、皮肤/肌肉/骨骼切换、关节角度弧线、摄像机对比（视频留本机）；附 AllSports MCP + 2 个 Skill 可用自己的 AI 细化动作；足球包 200+ glTF 给游戏引擎；明确声明“动画不是医学”，肌肉值 90 Verified / 487 Partly backed / 1,351 Calculated。

**为什么只进观望**
- **仓库 565 MB 未下载实跑**；无自动化测试；肌肉值为计算值、仅 65 个动作与文献关节角对照；单作者 2.5 天 22 次提交；按运动拆成 100+ 个一次性 JS 小模块，工程质量一般。

**已经核实为真的部分**
- 探针：151★（核验时 153★）/ 32 fork / 0 issue，2.5 天，Apache-2.0，`redFlags` 空；5,640 文件 / 170 源码（0.03）/ 799 KB 代码（JS 644 KB + Python 147 KB + HTML 8 KB），其余约 3,081 个文档/数据文件。
- 目录真实：`app/`（`index.html` + `js/` 100+ 模块 + vendored three.js/GLTFLoader + MediaPipe pose wasm）、`studio/`（`server.py` 22 KB、`motion.py` 18 KB、`checks.py` 8.9 KB）、`export/`、`.claude/skills/{motion-gauntlet,refine-motion}/SKILL.md`、`SOURCES.md` 473 KB、`FLAGGED.md` 160 KB、`DISCLAIMER.md`、`LICENSE-DATA`；最近提交在持续补运动项目。

**分项**：震撼度 2.2/3、源码真实性与工程 1.9/3、可蒸馏 1.4/2、信噪比与活跃度 1.7/2 = **7.2**

**触发 PASS 的条件**：本机静态起服核对 3–5 个项目的动作回放、肌肉标注、关节角与 glTF 导出；或第三方抽查复核数据与文献。

**出处**：https://github.com/marcohildebrandmh-ops/booca-all-sports （核验日期 2026-12-31；Apache-2.0）；报告 [reports/2026-12-31-booca-all-sports.md](reports/2026-12-31-booca-all-sports.md)

---

## 2026-12-31 · `Quantum-Links/TunShiTianDi2.Godot` — 3.5 MB GDScript 的 Godot 4.8 HD-2D 同人重制《吞食天地 II》，40+ 无头回归脚本但未运行 + 同人版权风险（Track A，7.0 / 10）

**候选是什么**：《吞食天地 II · 诸葛孔明传》HD-2D 非官方同人重制：Godot 4.8 + GDScript，完整主线 + 通关伐吴、三档难度、256 人编成所、图鉴配乐、简繁双语；Windows x64 / Android ARM64 安装包（v1.1.2 附 SHA-256）。

**为什么只进观望**
- **本机无 Godot 4.8 未运行**；`hasTests` 为 false（检查脚本在 `tools/` 而非标准 tests 目录）。
- **同人版权风险**：角色/剧情/文本属原版权方（含“先锋卡通汉化”文本），代码虽 0BSD，游戏内容非原创，不宜直接复用文本/素材。
- 单作者 3.7 天 44 次提交。

**已经核实为真的部分**
- 探针：171★ / 33 fork / 8 issue，3.7 天，0BSD，`redFlags` 空；1,864 文件 / 378 源码（0.20）/ 3.76 MB（GDScript 3.53 MB + GDShader 206 KB）；`game/ui/field_ui.gd` 79 KB、`battle.gd` 63 KB、`maps.gd` 60 KB 等；`tools/` 40+ 无头检查脚本（`check_enemy_ai.gd`、`check_story_party.gd`、`check_time_rift.gd --all-rosters` 8,192 种组合、`check_chapter_one..six.gd`），`docs/BUILD.md` 给出完整导入与检查命令，`tools/fixtures/` 存输入/期望。

**分项**：震撼度 2.2/3、源码真实性与工程 2.4/3、可蒸馏 1.2/2、信噪比与活跃度 1.2/2 = **7.0**

**触发 PASS 的条件**：Godot 4.8 本机导入跑通 BUILD.md 检查并实机核对画面/战斗/存档，且有清晰版权说明。

**出处**：https://github.com/Quantum-Links/TunShiTianDi2.Godot （核验日期 2026-12-31；代码 0BSD，同人作品）；报告 [reports/2026-12-31-tunshitandi2-godot.md](reports/2026-12-31-tunshitandi2-godot.md)

---

## 2026-12-31 · `xraymemory/shrooms.md` — “给 Agent 来一剂”的整活 Skill：盲测 Δ +0.5，只换来更口语的文风（Track B，WATCHLIST；HN 454 分补充）

**候选是什么**：`/shrooms [light|common|heroic] [almanac 页]` Skill：禁用除读自身文件外的工具；SHROOMS.md 给剂量表（读 10–300 行 MIXTURE 对应写 <50–3,000 字）、炼金符号字符画 MIXTURE.md（374,847 B / 1,938 行，“别翻译”）、39 个物质的 almanac、第一/二/三中阴流程与“旅程报告”格式。

**为什么只进观望**
- **Δ = +0.5**（Treatment 9.0 vs Baseline 8.5，随机盲评），落在 `+0.5 ~ +1.5` 区间：Treatment 更口语（“搓了个”“想法很朴素”“慢慢补”）、更短（206 vs 239 字）、去掉了 AI 模板收尾（“我会认真看每一条反馈并持续改进”）；但**模型并未执行 Skill 要求的旅程报告协议**，只把它当成了文风扰动。
- **强底座饱和**：硬探针两组均为 0 状语“地”、0 AI 套话；本题裸模型已接近上限，提升空间只剩文风细节。
- **内容风险**：`almanac/` 含管制物质剂量与减害内容，只适合成年用户反思/发散写作场景，不应作为事实来源。

**已经核实为真的部分**
- 探针：577★（核验时 591★）/ 18 fork / 2 issue，1 天，MIT，0 源码文件 / 93 文件（纯提示词与文本资产）；`SHROOMS.md` 10,060 B、`MIXTURE.md` 374,847 B、almanac 39 个目录；HN 2026-12-30 454 分。
- 盲测：`writing-01-indie-devlog` 题；Baseline 239 字 / 6 句，Treatment 206 字 / 6 句；硬探针无倒退；盲评 甲 8.5（完成度 3、痛点 2、质感 1.5、副作用 2）vs 乙 9.0（3、2.5、2、1.5）→ **Δ +0.5**。

**分项**：Track B 盲评 9.0 vs 8.5，Δ +0.5。

**触发 PASS 的条件**：换“卡住/灵感枯竭”类开放创作题或多轮“先发散再回到任务”的完整协议执行，带来 ≥ +1.5 的原创度/发散度提升；或把 MIXTURE 随机切片抽象成可评测的创意扰动模块。

**出处**：https://github.com/xraymemory/shrooms.md （核验日期 2026-12-31；MIT）；HN https://news.ycombinator.com/item?id=51120843 （454 分）；报告 [reports/2026-12-31-shrooms-md.md](reports/2026-12-31-shrooms-md.md)

---

## 2026-12-30 · `f/face-3d-skill` — 手机视频 → 可动写实 3D 头（离线网页 + Blender），但未端到端验证、单作者 2 提交（Track A，7.8 / 10）

**候选是什么**：给 Claude Code 的 Skill：要几段本人脸部手机视频，检查后在本机重建有本人脸型/皮肤/眼睛/头发/表情的 3D 头，输出离线 three.js 网页（转动、情绪、滑块）与可选 `.blend`（表情 shape key）；`SKILL.md` 21 KB 定义 `LOOK/WARN/GUESS/STOP+ASK` 协议、同意与隐私护栏（只做本人或同意者、拒绝公众人物、不得上传/转发）。

**核验了什么**：141★ / 7 fork / 0 issue，2.2 天，MIT，115 文件 / 64 源码（0.56）/ 1.07 MB（Python 882 KB + JS 165 KB + Swift 7 KB），无传统测试但 `evals/` 有 3 个用例（first-contact / one-bad-clip / chin-and-hair）；`scripts/` 约 40 个 Python 文件（`skin.py` 70 KB、`head.py` 49 KB、`cameras.py` 46 KB、`ingest.py` 43 KB、`compare.py` 43 KB 等）+ `references/` 12 篇 + 浏览器端 three.js 模块；单作者 2 提交，v1.0.0 Release（skill zip + 2:20 制作短片）。

**为什么只进观望**：需要本人视频、16 GB 内存、ffmpeg/Chrome/Blender 5.3、约 280 MB 模型下载与 20–60 分钟构建（作者仅测过 Apple Silicon Mac），本机无法端到端验证“像不像/动不动”；2.2 天单作者仓待第三方复现。**触发 PASS 条件**：公开端到端录屏（含失败样例）或 `selftest` 合成样例自动跑通 gate。

**分项**：震撼度 2.7/3、源码真实性与工程 2.3/3、可蒸馏 1.5/2、信噪比与活跃度 1.3/2 = **7.8**

**出处**：https://github.com/f/face-3d-skill （核验日期 2026-12-30；MIT）；报告 [reports/2026-12-30-face-3d-skill.md](reports/2026-12-30-face-3d-skill.md)

---

## 2026-12-30 · `kpdyer/dualcoll` — 首个 MD5+SHA-1 与 MD5+SHA-0 同步碰撞，本机哈希复核属实，但属研究证据仓（Track A，7.7 / 10）

**候选是什么**：论文 + 工具仓库：把 SHAttered PDF 扩展成 MD5 也碰撞（16 核 <20 s，PDF 仍有效）、从零生成 MD5+SHA-0 碰撞 PDF（<2 分钟）与 1,024 路多碰撞。

**核验了什么**：38★ / 0 fork / 0 issue，1 天，MIT，256 文件 / 214 源码（0.84）/ 910 KB（C++ 744 KB + Python 99 KB + TeX 65 KB），无自动化测试，单次提交；本机取回 `shattered-md5-{1,2}.pdf`（各 425,989 B，有效 PDF 1.3）：两者 MD5 均为 `c6317e42…`、SHA-1 均为 `35ca5d2c…`，`cmp -l` 有 62 字节不同，SHA-256 不同——碰撞属实。

**为什么只进观望**：密码学研究/证据类仓库，可复用面窄、无测试套件、1 天 0 fork；仅用于遗留系统审计与哈希迁移评估，不应用于攻击。**触发 PASS 条件**：补一键验证所有 examples 的自动化脚本并形成可复用检测工具。

**分项**：震撼度 2.6/3、源码真实性与工程 2.3/3、可蒸馏 1.1/2、信噪比与活跃度 1.7/2 = **7.7**

**出处**：https://github.com/kpdyer/dualcoll （核验日期 2026-12-30；MIT）；报告 [reports/2026-12-30-dualcool.md](reports/2026-12-30-dualcool.md)

---

## 2026-12-30 · `simeronAI/marlin` — 零参数循环 KV 记忆：2.6 GB 的 Marlin-4B 宣称压过更大模型，基准未本地复现（Track A，7.6 / 10）

**候选是什么**：论文 arXiv:2612.39723 的官方 PyTorch 库 + 评测套件 + 开放权重（Marlin-4B / 9B / 4B-Dory），`marlin-kv` 零新增参数循环 KV 记忆；宣称 Marlin-4B 6 考试均分 66.0%、M4 Max 114.9 tok/s，`eval_results/` 附原始 JSON，Hugging Face 有模型。

**核验了什么**：218★ / 8 fork / 0 issue，5.5 天，README 标 Apache-2.0（探针 `NOASSERTION`，部分权重 OpenMDW-1.1），50 文件 / 13 源码（0.26）/ 298 KB Python，`hasTests: true`；核心库 `marlin/prefix_kv.py` 14 KB + `projection.py` 5 KB，`experiments/` 9 脚本约 300 KB，`tests/test_marlin_ops.py` 10 KB，`eval_results/` 17 个 JSON；HN 439 分。

**为什么只进观望**：核心卖点是模型基准与速度，需下载权重实际跑评测才能证实；本机未复现，5.5 天新研究仓无第三方验证。**触发 PASS 条件**：第三方复现考试分数或 115 tok/s 延迟，或合入 transformers/llama.cpp 可加载实现。

**分项**：震撼度 2.6/3、源码真实性与工程 2.0/3、可蒸馏 1.5/2、信噪比与活跃度 1.5/2 = **7.6**

**出处**：https://github.com/simeronAI/marlin （核验日期 2026-12-30）；报告 [reports/2026-12-30-marlin.md](reports/2026-12-30-marlin.md)

---

## 2026-12-30 · `Vib0/lux-tty` — 基于 libghostty 的 Rust SSH/SFTP/RDP/VNC/X11 终端管理器，工程扎实但原创性中等（Track A，7.0 / 10）

**候选是什么**：MobaXterm 开源替代：libghostty 终端引擎、文件栏跟随 `cd` 并支持 sudo 切 root、自动发现 Proxmox/Docker/Podman 与 tmux/screen/herdr 会话、多主机广播、内置 SFTP/RDP/VNC/X11、导入 MobaXterm/PuTTY/mRemoteNG；MIT、无付费/无账号/无遥测。

**核验了什么**：132★ / 11 fork / 1 issue，4.5 天，MIT，418 文件 / 236 源码（0.56）/ 2.8 MB（Rust 2.71 MB），`hasTests: true`；2 贡献者（30 + 2 次），v0.1.3/v0.1.2 各 16–17 个跨平台资产；未本机下载实跑。

**为什么只进观望**：属成熟品类改良，未本机验证终端/渲染/文件跟随；132★ 规模尚小。**触发 PASS 条件**：可复现的本地构建/测试与数百主机性能实测、第三方使用反馈。

**分项**：震撼度 1.4/3、源码真实性与工程 2.6/3、可蒸馏 1.2/2、信噪比与活跃度 1.8/2 = **7.0**

**出处**：https://github.com/Vib0/lux-tty （核验日期 2026-12-30；MIT）；报告 [reports/2026-12-30-lux-tty.md](reports/2026-12-30-lux-tty.md)

---

## 2026-12-30 · `andrew-babo/gflow4ai` — 用本地 MCP/REST 队列驱动自己的 Google Flow 账号，1 天 2,069★ 但 Windows-only + ToS 风险（Track A，6.8 / 10）

**候选是什么**：Windows 应用：把提示词变成持久队列任务，空闲 profile 用真实 Chrome 在用户自己的 Google Flow 里生图/生视频并下载到本地库；14 个 MCP 工具 + REST，README 明确警告 Google 可能限制自动化账号。

**核验了什么**：2,069★ / 41 fork / 0 issue，1 天，MIT，676 文件 / 311 源码（0.46）/ 2.89 MB TS，`hasTests: true`（77 个测试相关文件），CI；单作者 6 次提交，无 GitHub Release（官网未签名安装器）；本机无 Windows 未运行。

**为什么只进观望**：真实工程但核心是浏览器自动化驱动第三方服务，ToS/封号风险高、未签名安装器、1 天 2,069★/单作者增长形态异常。**触发 PASS 条件**：独立端到端录屏与第三方运行报告、合规接口或签名安装包。

**分项**：震撼度 1.6/3、源码真实性与工程 2.5/3、可蒸馏 1.3/2、信噪比与活跃度 1.4/2 = **6.8**

**出处**：https://github.com/andrew-babo/gflow4ai （核验日期 2026-12-30；MIT）；报告 [reports/2026-12-30-gflow4ai.md](reports/2026-12-30-gflow4ai.md)

---

## 2026-12-30 · `HHAKOBIAN/claudus` — Claude Code 的跨平台桌面 GUI（子 Agent 树/进度条/上下文总览），扎实但品类拥挤（Track A，6.8 / 10）

**候选是什么**：macOS/Windows/Linux 桌面编辑器：实时跟随步骤与子 Agent、每个任务进度条（“3 of 7 branches”）、查看改动、模型/effort/Ultracode 切换、上下文占用与限额、`/context all` 总览、按项目类型识别并 Run/Stop 构建测试脚本；复用本机 Claude Code，安装包由公司签名。

**核验了什么**：309★ / 4 fork / 0 issue，1.5 天，MIT，291 文件 / 187 源码（0.64）/ 1.28 MB（TS 541 KB + Vue 301 KB + JS 252 KB + Python 183 KB），`hasTests: true`；单作者 47 次提交；v0.1.13/v0.1.12 各 17 个资产（dmg/exe/deb/AppImage）；未本机安装实跑。

**为什么只进观望**：体验设计细致但属已有品类改良，非范式突破，未本地验证。**触发 PASS 条件**：第三方跨平台稳定性报告，或出现独有多 Agent 编排/回放审计能力。

**分项**：震撼度 1.3/3、源码真实性与工程 2.5/3、可蒸馏 1.3/2、信噪比与活跃度 1.7/2 = **6.8**

**出处**：https://github.com/HHAKOBIAN/claudus （核验日期 2026-12-30；MIT）；报告 [reports/2026-12-30-claudus.md](reports/2026-12-30-claudus.md)

---

## 2026-12-30 · `MXINGXXX/aftereffects-tutorial-skills` — 151 份授权 AE 教程 Skill + 79 个 JSX + 147 个 GLB，但依赖闭源 AE 与非商用许可（Track A，6.8 / 10；雷达原归 gamedev-3d）

**候选是什么**：经原作者授权，把 B 站 AE 胡老师 151 份教程整理成 Agent 可读的 SKILL（1,219 张配图、147 个 GLB、79 个 `build.jsx`，其中 36 份仅用 AE 自带功能），49 份三维教程提供 Element 3D / Blender GLB 双路线；抽读 `ae-cartoon-windmill-spin/SKILL.md` 含具体控件名、参数（Bend −333°、倒角 8.21 等）与首/34/74 帧验收。

**核验了什么**：147★ / 15 fork / 0 issue，5.7 天，CC BY-NC-SA 4.0，1,615 文件 / 79 源码（0.05）/ 417 KB，无测试；单作者 10 提交；v0.7.1/v0.7.0。因依赖闭源 After Effects + 付费插件（E3D/Particular），未跑 Track B 盲测。

**为什么只进观望**：无法在本机端到端验证成片，且非商用许可。**触发 PASS 条件**：出现不依赖付费插件的纯 AE 自带功能子集，并能按 Skill 复现参考帧的自动验证。

**分项**：震撼度 2.0/3、源码真实性与工程 1.7/3、可蒸馏 1.6/2、信噪比与活跃度 1.5/2 = **6.8**

**出处**：https://github.com/MXINGXXX/aftereffects-tutorial-skills （核验日期 2026-12-30；CC BY-NC-SA 4.0）；报告 [reports/2026-12-30-aftereffects-tutorial-skills.md](reports/2026-12-30-aftereffects-tutorial-skills.md)

---

## 2026-12-29 · `farrashaykar/not-just-x` — 422 个 Markdown 的“反 AI 味”全媒介 Skill；单题盲测 Δ +1.4 未达门槛（Track B，WATCHLIST）

**候选是什么**：MIT、零依赖 Node 脚本的“反 slop / 人味化” Skill，覆盖英/印尼/中三种语言、11 个域 36 个子媒介（内容/产品/求职/学术/代码/UI/文档/提示词/数据/教育/正式文书）；`SKILL.md` 217 行 + 422 个 md 参考 + 44 个 `.mjs`（检测打分、改写、`facts.mjs` 数字/限定词前后比对、`voice.mjs` 语气匹配、`route.mjs` BM25 路由），缺失事实留 `[fill in: ...]` 不编造。

**核验了什么**
- 探针：635★ / **0 fork** / 0 issue，1.0 天，MIT，510 文件 / 45 源码（0.09）/ 494 KB 源码，`hasTests: true`，`redFlags` 空；单作者 41 提交、8 个 Release（最新 v0.6.0）；自报 197 项单测、46 行为用例；**作者自报同行对比仅中游**（英语均名次 4.3/7、印尼语 4.6/9）。
- Track B 盲测（标准题 `writing-01-indie-devlog`，两个全新上下文子 Agent 并发，随机洗牌后第 3 个全新上下文盲评）：`audit_probes --category writing` 双方 AI 套话/副词“地”均 0、无倒退；Treatment 199→200 字、4 句 vs 5 句；盲评 完成度 3.0/3.0、痛点改善 2.5→2.7、信噪比 1.4→1.6、无副作用 0.9→1.7，总分 **7.6 → 9.0（Δ +1.4）**。裁判指出 Baseline 编造“目前还很早期 / 不同设备 / 评论区吱一声整理好放下载方式”并把“不弹收费窗”绝对化为“任何收费窗”；Treatment 有轻微重复与“不联网也能压”的合理外推。

**为什么只进观望**
- Δ +1.4 落在 `+0.5 ≤ Δ < +1.5`，距 PASS 差 0.1；增益主要来自“不编造/保留限定词”护栏，单题短文本不足以证明跨任务稳定 ≥ +1.5。
- 1 天 635★ 但 0 fork/0 issue 的异常增长形态，需观察自然社区验证；400+ Markdown 规则库的边际增益可能被稀释。

**分项（参考）**：震撼度 2.3/3、源码真实性与工程 2.4/3、可蒸馏 1.6/2、信噪比与活跃度 1.2/2（总分不直接用于 Track B 裁决）。

**触发 PASS 的条件**：在长文改写/错误文案/技术文档等第二、三道独立合成题复跑均达 Δ ≥ +1.5；或独立第三方跨模型复现；涨星与社区讨论恢复自然分布。

**出处**：https://github.com/farrashaykar/not-just-x （核验日期 2026-12-29；MIT）；完整报告见 [reports/2026-12-29-not-just-x.md](reports/2026-12-29-not-just-x.md)

---

## 2026-12-29 · `XiaoDuoYa/openblocks-ui` — 聊天回答里嵌 QuickJS 沙箱 JSX 的生成式 UI；本机构建与 22/22 测试通过，但许可证“MIT + NO CLAUDE”排除 Anthropic 相关方（Track A，7.9 / 10）

**候选是什么**：模型在 Markdown 写 ```openblocks 围栏 JSX 片段，前端用 QuickJS WASM worker 沙箱执行成可操作滑块/联动图表/模拟实验，多区块按名字共享 `useValue` 状态；提供浏览器扩展（DeepSeek 主适配，ChatGPT/Claude/Gemini 实验性）、React/Vanilla/Web Component/Markdown-it SDK 与 Agent 集成 skills；明说受 OpenAI Intelligent UI 文章启发。

**本地实跑已核实为真的部分**
- 探针：131★ / 2 fork / 2 issues，5.6 天，**license NOASSERTION（MITNC-1.0）**，292 文件 / 169 源码（0.58）/ 267 KB 源码，`hasTests: true`；2 贡献者，4 个 Release（v0.2.3）。
- 本机：`npm ci --ignore-scripts` 成功（256 包）；`npm run build` 输出 SDK + offline worker + Chrome MV3 扩展包；`npm test` **22/22 通过**。
- 源码：`parse.ts` 仅识别顶层 `openblocks` 围栏，硬限 8 块 / 32,768 字符 / 3,200 节点 / 深度 50；`policy.ts` 标签/属性/事件/样式严格白名单并拒绝 `url()/expression()/image-set()/容器单位/反引号` 等，img 仅允许 data URI；`vm.ts` QuickJS 32 MB 内存、512 KB 栈、时间截止中断（渲染 1 s / 更新 500 ms）、自定义组件最多 32 个且 ≤12 KB。

**为什么只进观望**
- **许可证阻断直接复用**：`LICENSE` 为 `MIT + NO CLAUDE License (MITNC-1.0)`，第 2 条明确对 Anthropic, PBC 及其关联方/代表不授予任何权利并作 TDM opt-out；非 OSI 开源，与当前 Claude/Anthropic 工作流直接冲突。
- 原创性中等（OpenAI Intelligent UI 的独立实现 + 扩展适配）；131★/2 fork 仍小；浏览器扩展站点适配测试未本机跑。

**分项**：震撼度 2.3/3、源码真实性 2.8/3、可蒸馏 1.4/2、信噪比与活跃度 1.4/2 = **7.9**

**触发 PASS 的条件**：更换为无歧视性开源许可证；真实站点端到端演示与第三方复现。

**出处**：https://github.com/XiaoDuoYa/openblocks-ui （核验日期 2026-12-29；MITNC-1.0）；完整报告见 [reports/2026-12-29-openblocks-ui.md](reports/2026-12-29-openblocks-ui.md)

---

## 2026-12-29 · `AliSharjeell/BUADive` — 62 万行级 Rust 桌面 Computer-Use Agent：边说边做、约 3 词增量转向、0 ms 后台预压缩；但无 LICENSE（Track A，7.7 / 10）

**候选是什么**：Rust 写的跨平台桌面 Agent，本地流式 ASR 每约 3 词把“当前整句”送入运行中的任务，可中途改目的地/嵌套打断/“Scratch that”取消；支持复用本机已登录的 Codex/Claude Code/Antigravity/Cursor/OpenCode 等订阅 CLI 或 API Key；Windows UI Automation 抽紧凑控件树 + 语义等待 `wait_for/wait_gone`，96×54 像素 Sobel 分块本地检测画面变化；每 10 轮滚新上下文，第 7 轮后台预热 + 侧路预压缩，第 10 轮 0 ms 切换。

**源码与仓库核实**
- 探针：624★ / 94 fork / 8 issues，3.4 天，**license null（`redFlags: ["no-license"]`）**，231 文件 / 194 源码（0.84）/ 3.43 MB 源码；Rust 166 个文件 3.33 MB（7 个 crate，`harness.rs` 403 KB、`executor.rs` 204 KB）+ Python 23 个训练脚本；`hasTests: true`（`dive2_loopback.rs`、`dive4_tests.rs`、`interruptions.rs`、`precompact_bench.rs` 等）。
- 12 位贡献者（`AliSharjeell` 665、`vermingov` 47 等），近期 100 提交；5 个 Release（v2.0.1→v4.0.0，12-28），产物含 macOS arm64 dmg 25.9 MB / zip 23.6 MB、Windows Setup.exe 60.3 MB，附 sha256 摘要；抽读 `crates/buadive-voice/src/steerer.rs`（`IncrementalWordSteerer` 的 `EmitPartial/Finalize`、`PrepareSession/Hold/Stop` 决策与单调 revision 注释）。

**为什么只进观望**
- **无 LICENSE**：默认保留全部权利，不能合法复用/修改/分发；且本机无 `cargo`，未编译、未跑测试、未装桌面产物（需辅助功能/屏幕录制权限，不宜无人值守实测）。
- 自报基准为单机开发记录；3.4 天超新仓，README 仍有 “when available” 旧句。

**分项**：震撼度 2.4/3、源码真实性 2.6/3、可蒸馏 1.1/2、信噪比与活跃度 1.6/2 = **7.7**

**触发 PASS 的条件**：补上明确开源许可证；第三方在 macOS/Windows 实机复现语音转向与 MBPP 级任务基准。

**出处**：https://github.com/AliSharjeell/BUADive （核验日期 2026-12-29；**无 LICENSE**；v4.0.0）；完整报告见 [reports/2026-12-29-buadive.md](reports/2026-12-29-buadive.md)

---

## 2026-12-29 · `paipiange2/ai-minigame-publisher` — 2,015 行零依赖编排器一键打 13 个 AI 小游戏平台合规包；本机 6/6 测试与 pack 实跑通过，真实上传未验（Track A，7.5 / 10）

**候选是什么**：Agent Skill + Node CLI：识别 H5/Three/抖音/Roblox/Meta/Godot/Cocos 工程，检查/补装官方 CLI，按 13 平台（7 个官方 CLI/API、3 个自动化 ZIP+浏览器、3 个交接包）打包、生成 `launchpad.html` 一键发布台，提供 `inspect/plan/pack/run/status/doctor/login/scan` 与 7 组预设；明确“不绕验证码/不抓 Cookie，提审必须二次确认”。

**本地实跑已核实**
- 探针：359★ / 40 fork / 1 issue，2.8 天，MIT，27 文件 / 5 源码（0.19）/ 95 KB 源码，`hasTests: true`，`redFlags` 空；`publish.mjs` 2,015 行。
- 本机：`node --check` 通过；`node --test tests/publish.test.mjs` **6/6**；`list` 列出 13 平台 + 7 预设；`pack ./examples/demo-h5 --preset all` 真实产出各平台 ZIP、`launchpad.html`、`publish-history.json`、`publish-report.json`，并正确标出 `needs_cli / incompatible / packaged / manual_handoff`。

**为什么只进观望**
- 真实上传/提审完全依赖各平台官方 CLI 与账号，本机无法验证；3 个 Tier C 只是交接包、3 个 Tier B 仍需浏览器上传。
- 原创性中等、平台强相关；README 引流/镜像安装脚本密度较高，2.8 天单作者仓。

**分项**：震撼度 2.0/3、源码真实性 2.5/3、可蒸馏 1.6/2、信噪比与活跃度 1.4/2 = **7.5**

**触发 PASS 的条件**：至少 2 个平台真实账号端到端发布录屏/第三方复现。

**出处**：https://github.com/paipiange2/ai-minigame-publisher （核验日期 2026-12-29；MIT）；完整报告见 [reports/2026-12-29-ai-minigame-publisher.md](reports/2026-12-29-ai-minigame-publisher.md)

---

## 2026-12-29 · `EynaExp/reva` — 每会话独立无网 Docker 沙箱 + AI 分析师的逆向工作台；核心 66 MB 引擎为闭源预编译 ELF（Track A，7.2 / 10）

**候选是什么**：自托管 “Reverse Anything” 逆向工作台：上传二进制/固件/APK/Flutter/WASM/ASAR/SQLite/PCAP/GGUF 等，每会话建独立无网络 Docker 沙箱，AI 分析师驱动 REA MCP 工具（反编译/反汇编/引用/字符串解密/加密识别/区域分类/审计/SBOM/模拟执行/脱壳）+ 18 个格式 inspector + `leanrea_*` CLI + 可选 Zword/radare2/gdb/Frida/Ghidra MCP；发现项映射 MITRE ATT&CK 并导出 JSON/Markdown/SARIF；带团队账号、管理员面板与审计日志。

**核实了什么**
- 探针：227★ / 37 fork / 0 issue，4.1 天，MIT，176 文件 / 122 源码（0.69）/ 1.65 MB 源码（JS 1.34 MB + Rust 127 KB），`hasTests: true`；`server/` 约 40 模块 + `test/` 约 30 个 `.mjs` + `scripts/test-browser.mjs` 185 KB。
- 本机：`npm ci --ignore-scripts` 成功（108 包）；全量 `node --test test/*.test.mjs` **挂起 >10 分钟无输出**（中止）；抽跑 `mitre` 9/9、`containerEntries` 5/5、`skill-presets` 3/3 通过；`entropy` 4 项失败因测试期望容器路径 `/workspace/input`（环境依赖）。

**为什么只进观望**
- **核心引擎闭源**：`bin/rea` 是随仓提交的 **66,062,816 B Linux x86-64 预编译 ELF**（源码不在仓库），无法审计/原生运行/确认能力与安全；对安全工具是关键透明度缺口。
- 强依赖 Docker + 多镜像，本机无 Docker 无法启动服务与 MCP 工具链；全量测试挂起未定位；4.1 天公司新仓。

**分项**：震撼度 2.3/3、源码真实性 2.1/3、可蒸馏 1.3/2、信噪比与活跃度 1.5/2 = **7.2**

**触发 PASS 的条件**：`bin/rea` 开源可复现构建或提供可复现的独立二进制校验；全量测试在干净环境分层通过；第三方安全审计。

**出处**：https://github.com/EynaExp/reva （核验日期 2026-12-29；MIT；v1.2.0）；完整报告见 [reports/2026-12-29-reva.md](reports/2026-12-29-reva.md)

---

## 2026-12-28 · `AgentlyLabs/OpenFactory` — 把“AI 工厂”落成九行可审计标准 + 多 CLI 统一终端，而检查必须能变红（Track A，7.9 / 10）

**候选是什么**：一个 MIT、零依赖的 Node CLI 与 TUI（`@agentlylabs/openfactory` v1.22.0），把 Claude Code、Codex、Grok Build、Antigravity、Gemini CLI、OpenCode 等接到一个终端，查看各账号 5 小时/每周限额与 token 用量；同时用仓库里的纯文本（`AGENTS.md` + `factory/` 角色/工作流 + `STANDARD.md`）定义“软件工厂”，并用九行标准离线审计项目是否具备可交付的 Agent 工程闭环：Find（定时巡检、工具可见）/ Build（产品/设计/安全原则、指令真实、危险操作必停、全新副本可跑）/ Check（自测、第二 Agent 审查）/ Ship（跟进到合并、合并规则）。

**本地实跑已经核实为真的部分**
- 探针：543★ / 46 fork / 0 issue，3.4 天，181 文件 / 77 源码（0.43）/ 86 文档 / 1.10 MB JS，MIT，`redFlags` 空；`src/` **46 个 `.mjs` / 7,445 行**，`test/` **29 文件 / 5,942 行**；npm 包 1.22.0 已发布（unpacked 797,140 B），`dependencies` 为空、无安装脚本；单作者 67 提交。
- 本机 CLI 实跑（Node 22，合成 Git 仓库）：`setup --plan` 列出将新增的 `AGENTS.md`/`CLAUDE.md`/`factory/*` 且**零文件变更**；`check` 输出 **0/9 行**及逐行稳定 id 的发现（缺失项、`?` 无法从仓库证明项等）。
- 测试实跑：全量 `node --test` **408 项 / 405 通过 / 3 失败**（失败为屏幕/时序类用例；本次经 API 拉取时未含 `assets/` 媒体，未完全定位）；核心 4 个测试文件 `audit/core/standard/flow` **64/64 通过**。
- 源码抽读：`audit.mjs` 九行判定与多部门支持；`accounts.mjs` 调本机 CLI 读用量、以隔离环境变量启动子进程、不读密码/Key；`run.mjs`/`open.mjs`/`screen.mjs` 分角色起新 Agent、按账号限额换号、worktree 隔离；无业务网络请求代码；`docs/measurements.md` 诚实写出作者自测负面结果（Claude Code 加 setup 后耗时约 4 倍、正确率未提升；Codex 12 次中 8 次停在计划/提问）。

**为什么只进观望**
- **收益未被独立证实**：作者自测显示“更慢但不更正确”，Pull Request/CI/合并路径尚未测试；3.4 天单作者公司仓，无第三方复现。
- **信噪比偏低**：README 含大量 Agently 公司产品导流与 `utm_source` 链接；多订阅账号轮换需自行核对各服务条款（合规灰区）。
- **本地全量测试 3 项失败未完全定位**（疑似缺资产/时序）。

**分项**：震撼度 2.2/3、源码真实性 2.8/3、可蒸馏 1.8/2、信噪比与活跃度 1.1/2 = **7.9**

**触发 PASS 的条件**：出现独立对照实验证明 setup 提升交付质量/速度；或补全资产后全量测试全绿并稳定 2 周以上；或第三方团队公开完整使用报告。

**出处**：https://github.com/AgentlyLabs/openfactory （核验日期 2026-12-28；MIT；npm v1.22.0）；完整报告见 [reports/2026-12-28-openfactory.md](reports/2026-12-28-openfactory.md)

---

## 2026-12-27 · `IanCadle/synth-6k` — 5 KiB 神经细胞自动机 + 126 KiB Blueprint + 523 KiB 12 通道 NTC 统一成 `.s6k` 容器：编解码器本机 fuzz 5/5，但 WebGPU 烘焙与基准对比未本地验证（Track A 参考分，7.9 / 10）

**候选是什么**：一个零依赖 WebGPU 运行时 + 15 个单源 Slang 文件（41 个 compute kernel）+ 一种 `S6K2` 二进制容器，做三档 PBR 贴图工作流：Tier 1 Classic/Ultra（5–11 KiB，GPU 现场训练 8 层 NCA 生成不重复的统计相似贴图）、Tier 2 Blueprint（中位 126 KiB，12 通道 1K PBR）、Tier 3 NTC（中位 523 KiB，12 通道，含 Height/Cutout SDF/HDR Emissive/双角各向异性）与 NTC-4K（2.3–3.8 MiB），GPU 直接烘焙 `bc7-rgba-unorm` / `astc-4x4-unorm`；另带 4,000 例 fuzz 的二进制解码器、`decodeS6kAsync` Worker 解码、反重复与 32×32 局部编辑 API。探针：99★ / 8 fork / 0 issue，1.0 天，507 文件 / **270.3 MB**（`evidence` + `evidence/boards` 214 MB、预设 35 MB、`src` 799 KB、`shaders` 212 KB、`test` 182 KB），MIT，`redFlags` 空，单作者 6 次提交，**未发布到 npm**。

**本地实跑已经核实为真的部分**
- 拉取 `src/`、`test/`、`docs/FORMAT.md`、`tools/`、`datasets/` 与全部 132 个 `.s6k` 预设后跑 `npm run test:unit` 对应文件：`codec-fuzz` **5/5 通过**——容器/节边界校验、NCAP/NTCB/ABAC32/rANS32 定向越界与 DoS 校验、全部合法预设零误报解码、**4,000 例带合法 CRC32C 的种子化变异四档全 `rawErr=0 slow=0`**（Classic 正常 0.22 ms / 最大 2.4 ms、Ultra 0.63/1.91、Blueprint 4.68/11.44、NTC 24.54/37.97）、`docs/FORMAT.md` 规范校验向量；`provenance-suitability`（41 材质 125 文件 CC0 URL/SHA-256/适用性评级）通过；`viewer-server`（防 EISDIR 与路径穿越）通过。
- 直接解码 `presets/{classic,blueprint,ntc}/red_brick.s6k`：5,322 B / 154,242 B（tier 2）/ 1,375,337 B（tier 3），magic `S6K2`，返回 seed/sections/sectionStats 等真实结构。
- `shaders/s6k/s6k_ntc_blueprint.slang` 是真实 MLP 解码 kernel（56→64→64→16 HGELU，权重 float4 偏移精确到 0..2223）；`docs/FORMAT.md` 是完整可第三方实现的格式规范。
- README 主动列出败项：AVIF 在同字节下 Albedo PSNR/LPIPS 赢 8/11 材质、标准 NTC 只面向 1K、ASTC 未上真机、Unity/Godot 适配已删除、Tier 1 在 34 材质中 6 个评为不适合。

**为什么只进观望**
- **核心价值未本地验证**：WebGPU 烘焙/解码测试（需 `webgpu`/Dawn npm 包与 GPU）与 Python/CUDA 训练器未跑；作者只在 Windows 11 + RTX 3060 上测过，Apple Silicon / AMD / Intel / 手机明确未测；「同字节赢 KTX2 ETC1S、比 BC7 小 10 倍」等关键数字均为自报。`types-exports` 测试因未安装 `typescript`/`@webgpu/types` 未跑通。
- **体量与信噪比**：270 MB 仓库里 214 MB 是证据图/视频；README 信息密度高但营销味重；1 天新仓、单作者 6 次提交、未上 npm；同作者上一仓 `gelatin-ultra-water-native` 也因依赖外部引擎进观望（7.6）。

**分项**：震撼度 2.5/3、源码真实性 2.4/3、可蒸馏 1.8/2、信噪比与活跃度 1.2/2 = **7.9**

**触发 PASS 的条件**：发布到 npm；在 macOS/Apple Silicon 或 CI 用 Dawn 跑通 `npm test` 的 GPU 套件并公开结果；提供 AVIF/KTX2 对比的可一键复测原始日志。

**出处**：https://github.com/IanCadle/synth-6k （核验日期 2026-12-27；MIT）；完整报告见 [reports/2026-12-27-synth-6k.md](reports/2026-12-27-synth-6k.md)

---

## 2026-12-27 · `Serion89/gamedev` — 面向 Godot/Unity 的 3D 游戏打磨 Skill：单文件小原型盲测 Δ +0.6，手感/像素/反馈显著变好但体量与领域错位抵消了部分增益（Track B，Δ +0.6）

**候选是什么**：Claude Code 的 `gamedev` Skill（`skills/gamedev/SKILL.md` 8.9 KB + 10 篇 references 66 KB + Godot/Unity 固定机位截图、对比、烘焙脚本；MIT）：先运行截图再判断、一次只改一件事、同机位前后对比与 ms 帧时间证明、每轮优化 pass 与回归检查、**帧时间上限**（60 fps → 16.7 ms；中位数 ≤ 90% 上限、最慢 1% ≤ 上限；超限不留）、**手感/Juice**（输入 < 100 ms、输入缓冲、土狼时间、顿帧、按力度缩放的震屏可关闭、闪白、击退、接触点粒子、前摇/生效/后摇）、**2D 像素**（像素锁格、整数缩放、有限调色板、色相偏移、视差、明度分离）、**设计/UI/可访问性**、**只用真实录音音效**。探针：144★ / 10 fork / 0 issue，1.6 天，124 文件 / 49 源码 / 58 文档（0.40）/ 165 KB Python+GDScript+C#，MIT，无测试，单作者 19 次提交。

**隔离 A/B 盲测（标准合成题 `gamedev-02-pixel-platformer`）**
- 两个全新上下文子 Agent 并发：Baseline 仅原题；Treatment 原题 + Skill 核心规则自然中文版；随机洗牌为甲/乙后由第 3 个全新上下文子 Agent 盲评（完成度 3 / 痛点改善 3 / 信噪比与质感 2 / 无副作用 2）；揭盲 甲 = Treatment、乙 = Baseline。
- 硬探针：双方 `jsSyntaxOk: true`、`externalAssetLinkCount: 0` 无倒退；Juice 信号 Baseline 5 项（震屏/粒子/土狼或缓冲/像素锁格/调参常量）→ Treatment **6 项**（+ 顿帧）；Treatment 44,796 chars / 1,291 行（含近 50 行交付说明），Baseline 21,863 chars / 774 行。
- 盲评：完成度 3.0/3.0、痛点改善 2.1→2.9、信噪比与质感 1.5→1.4、无副作用 1.9→1.8，总分 **8.5 → 9.1（Δ +0.6）**。裁判确认 Treatment 的非对称重力、转向加减速、挤压拉伸弹簧（ζ=0.55）、单向平台、相机前瞻、死亡/通关顿帧、trauma² 震屏（可关 + `prefers-reduced-motion`）、闪白、96 粒子对象池、9 段抖动天空 + 4 层烘焙视差、`aria-live`、固定 60 Hz 步进全部落在代码里；扣分在约 1,100 行体量、P 性能面板/V 开关等超范围附加物与偏长说明。Baseline 是 772 行完整游戏（土狼 0.09 s、缓冲 0.11 s、可变跳高、粒子、震屏、烘焙夜空/像素狐狸/金币旋转），但实心平台侧撞丢动量、无挤压拉伸与顿帧、可变步长、非整数缩放、画布内低分辨率文字。
- 规则忠实执行的结果：Skill 要求「只用真实录音、不用合成哔声」，本题零素材单文件环境无授权录音，Treatment 因此完全不放音效并在说明中注明。

**为什么只进观望**
- **净提升在边际区间（+0.5 ≤ Δ < +1.5）**：痛点改善 +0.8，但体量翻倍与超范围附加物让信噪比、无副作用各 −0.1。
- **领域错位**：Skill 面向真实引擎工程的「运行 → 固定机位截图 → 改 → 测 ms」闭环；在零素材 HTML 小原型上只能用出手感/像素/可访问性部分，真实帧时间与截图对比无法在纯文本盲测里发生。
- 受限于本机无 Godot/Unity，未能做真实引擎端到端验证。

**分项（参考）**：完成度 3.0、痛点改善 2.9、信噪比与质感 1.4、无副作用 1.8 = **9.1**（Baseline 8.5，Δ +0.6）

**触发 PASS 的条件**：在真实 Godot/Unity 工程上做端到端盲测并证明帧时间/画质改善；或拆出轻量「单文件原型」模式（去掉性能面板等附加要求、明确程序化音效例外）后复测 Δ ≥ +1.5。

**出处**：https://github.com/Serion89/gamedev （核验日期 2026-12-27；MIT）；完整报告见 [reports/2026-12-27-gamedev-skill.md](reports/2026-12-27-gamedev-skill.md)

---

## 2026-12-24 · `CheshireMew/character-3d` — 让 AI 助手对照原画在 Blender 做可编辑角色 + 可查图建模手册：脚手架本地跑通，但视觉建模闭环无法隔离盲测（Track A 参考分，7.8 / 10）

**候选是什么**：Agent Skill（`SKILL.md` 22.5 KB + `references/` 14 篇约 150 KB）+ 15 个 Python 脚本 / **3,551 行** 的 Blender 无头工具链（28 个子命令）：`init` 建项目与 `TODO.md`、`build` 调 Blender 构建 `.blend`、`preview` 固定相机/画框出白模或结构线稿、`overlay` 把原画曲线叠到同机位模型、`compare` 列保护项差异、`patch` 在指定基准上另存新版本、`base-*`/`deform-check`/`face-fit`/`shape-transfer`/`garment-fit` 等底模适配；另含 79 页示例建模指导手册 PDF（约 23 MB）。探针：134★ / 12 fork，1.0 天，60 文件 / 17 源码 / 26 文档（占比 **0.28**）/ 176 KB Python，MPL-2.0，`redFlags` 空，单作者。

**本地实跑已经核实为真的部分**
- `run.py --help` 完整列出 28 个子命令；`run.py budget` 通过：所有活动 Markdown 均低于 9,000 token 预算（`SKILL.md` 5,623、`model-guide.md` 7,053、`tools.md` 6,180、`hair.md` 5,160 等），超限会硬报错。
- 在 `local.json` 指向本机 **Blender 4.5.9 LTS** 后：`init demo` 生成项目目录与 `TODO.md`；用 15 行 `model.py`（球头 + 立方体鼻 + 材质）执行 `build demo --version head01` → 返回 `.blend` 路径、SHA-256、`meshes: 2`；`preview demo --version head01 --style clay --shots front:1` 输出 640 px 白模 PNG 与 `box`。无头构建与白模预览链路真实可用。
- `run.py` 以 `-b --factory-startup --disable-autoexec --python-exit-code 1` 启动 Blender，记录源 `.blend` 哈希并在 `--expect` 不符时拒绝写入；`base_fit.py` / `studio.py` 等是真实 `bpy`/`mathutils` 代码。
- 许可边界清楚：仓库不含角色工程、源模型与贴图，底模清单 `references/bases.json` 标注各自授权；示例角色 Nyxie 不在 MPL-2.0 内。

**为什么只进观望**
- **核心价值无法在隔离盲测中复现**：卖点是"看图 → 用 Blender 建模 → 同机位对照原画 → 返修"的多轮视觉闭环，依赖视觉模型读图/生图与长时 Blender 交互；按 Track B 口径（受限于外部闭源媒体模型无法端到端实测）归入 WATCHLIST。
- 仓库不含底模/贴图/角色工程，示例的美术质量无法在无授权底模的机器上原样复现或由第三方验证；无自动化测试/CI；本机缺 ffmpeg，拼图对照（`--sheet`/`--beside`/`--above`）与叠线未本地验证；建仓仅 1 天。

**分项**：震撼度 2.3/3、源码真实性 2.4/3、可蒸馏 1.7/2、信噪比与活跃度 1.4/2 = **7.8**

**触发 PASS 的条件**：给一张公开可用立绘，由隔离执行者按该 Skill 走完 参考锁定 → 头部白模 → 原画叠灰模对照 → 静态通过 的端到端录屏/产物与耗时，并公布失败样例；或补齐自动化测试与 CI，以及不依赖用户自备授权底模的最小编程验收。

**出处**：https://github.com/CheshireMew/character-3d （核验日期 2026-12-24；MPL-2.0）；完整报告见 [reports/2026-12-24-character-3d.md](reports/2026-12-24-character-3d.md)

---

## 2026-12-23 · `SamG-Coder/HumanGenProc` — 68k 行 Rust/WebGPU 浏览器解剖角色工作室，但核心模型归档私有、WebMCP 还是设计稿（Track A，7.8 / 10）

**候选是什么**：浏览器里的成年男性角色设计与解剖层工作室：532 关节静息骨架、23 个可开关解剖层、40 个颅面控制、12%–32% 体型、程序化 Rust 生成 200 个骨骼网格实验、皮肤/脂肪/眼表材质场与毛发；公开 Alpha（https://samg-coder.github.io/HumanGenProc/ ，HTTP 200）可设计、调下颌、开关层、导出 PNG/WebP/配方/532 关节 rest GLB；Release `v0.1.0-alpha.1` 附 119.5 MB `HumanGenProc-web-alpha.zip`，`release/alpha.json` 钉死 SHA-256 与 90 文件白名单。探针：61★ / 8 fork，2.2 天，592 文件 / 453 源码（占比 **0.77**）/ 3.45 MB（Rust 2.47 MB + Python 798 KB + WGSL 76.5 KB），302 个 `.rs` 文件 / **68,369 行**（`crates/procedural` 29,028 行），MIT + 模型 CC BY-SA 4.0，`redFlags` 空；单作者 114 次提交；CI「Reference quality」连续 success。

**为什么只进观望**
- **核心资产私有，完整工作室无法从仓库重建**：原 Blender 场景与提取归档不公开；Standalone Studio 必须提供私有 `.local/runtime/model.hgp` 才能启动；录制步态、部分材质校准与精确修正都在私有侧。公开 Alpha 是静态裁剪版（心脏/神经/内脏组件因许可组件审查被扣留，动作只有静态预览）。
- **WebMCP / 原生 MCP 仍是设计提案**：`docs/webmcp.md` 开头写明 “Design proposal. The examples below are contract tests to implement.”，Agent 控制接口尚未实现。
- **极早期 + 验证口径受限**：1 人 2 天 114 次提交、v0.1.0-alpha.1；README 自述公开校验只能验证表哈希与内部一致性，无法验证解剖外观或运行时性能；性能数字来自 Windows 工作站；本轮未下载 119.5 MB 在线包做浏览器端到端操作。

**已经核实为真的部分**
- Python 3.11 下 `scripts/check.py` 通过（archive / rig / contact / volume / walk / groom / documentation），`scripts/evidence_guard.py` 通过（42 features / 30 distinct sources，仅公开 pin），`python -m unittest discover -s scripts` **57 / 57 OK**（Python 3.9 因 `zip(strict=True)` / `Counter.total` 不兼容，项目要求 ≥ 3.10）。
- `scripts/verify_pages.py` 用固定 manifest + 聚合哈希 + 160 MB 上限 + 532 关节 GLB/9,910,077 条 rest 影响校验整包；`docs/alpha-provenance.md` 逐条标注 BodyParts3D / Z-Anatomy（固定 commit）/ 考古论文（PSN 511）来源、许可差异与“15 项照片约束估计 vs 191 项解剖估计”。

**分项**：震撼度 2.7/3、源码真实性 2.5/3、可蒸馏 1.5/2、信噪比与活跃度 1.1/2 = **7.8**

**触发 PASS 的条件**：开源完整工作室所需的关键烘焙输入（或提供可复现的公开替代），把 WebMCP 文档里的命令真正实现并可调用，并在非 Windows 环境给出可复核的浏览器实测。

**出处**：https://github.com/SamG-Coder/HumanGenProc （核验日期 2026-12-23；MIT + CC BY-SA 4.0）；在线 Alpha：https://samg-coder.github.io/HumanGenProc/ ；完整报告见 [reports/2026-12-23-humangenproc.md](reports/2026-12-23-humangenproc.md)

---

## 2026-12-22 · `IanCadle/gelatin-ultra-water-native` — 海面着色与程序化海岛相当扎实，但本体是建在外部 Gelatin 引擎上的展示作品（Track A，7.6 / 10）

**候选是什么**：基于 `@gelatin/engine` 的 WebGPU 交互式海岛 Demo：6 分 36 秒、71 个视角的连续飞行/摩托艇/潜水体验，零 GLB 单文件 HTML；自研 `src/water/OceanSurface.js`（约 50 KB）+ `waterWgsl.js`（约 31.5 KB）实现相机中心极坐标网格（384 角向）、4 级联 LEAN 坡度方差 + Kaplanyan 几何 AA + Cox-Munk、Eikonal 近岸碎浪 + Cauchy-Poisson 冲击环、投影 Snell 折射 + Beer-Lambert 吸收 + 浊度、Hillaire 天空立方图半分辨率平面反射、GGX + 泊松微面闪烁、两相侵蚀泡沫、Snell 窗与全内反射（alpha 写负距离给水下 pass），13 张纹理压在 WebGPU 基线 16 张内；15 层程序化立体声由 AudioWorklet 混音。61★ / 15 forks，12 次提交，4 个 Release（v2.0.0–v2.0.3），GitHub Pages 在线 Demo HTTP 200。探针：426 文件 / 367 源码（占比 0.86）/ 3.23 MB JS，MIT，`redFlags` 空。

**为什么只进观望**
- **原创边界在展示层**：`package.json` 直接依赖独立仓库 `IanCadle/Gelatin`（79★，2026-12-13 建仓）作为引擎；渲染框架与发布管线来自 Gelatin，本仓库贡献集中在海面着色、程序化海岛内容与音频，作为独立项目的范式与可移植性弱于引擎本体。
- **仓库含重复构建产物**：`docs/materials-1.js`、`materials-2.js`、`materials-3.js` 各 8.8 MB 完全相同，`docs/index.html` 6.5 MB，噪声偏高；README 说明仅在 Windows x64 验证过构建。
- **活跃度与规模有限**：最近推送停在 3 天前，性能数字（RTX 3060 1080p 4× MSAA 平均 185.57 完成帧/秒，P99 间隔 8.02 ms）为作者自测，本机未复跑 WebGPU 画面。

**已经核实为真的部分**
- 浅克隆后 `npm install` 再 `node --test test/*.test.mjs`：**598 项 / 577 通过 / 0 失败 / 21 跳过**（约 33 s）。
- `OceanSurface.js` 头部注释与实现一致，列出各光学/水体模块与 13 张纹理预算；`scripts/island/deploy.mjs --standalone` 从 `docs/` 重建单文件并校验 SHA-256；4 个 Release 与「Publish Ultra Water」工作流成功。

**分项**：震撼度 2.2/3、源码真实性 2.6/3、可蒸馏 1.5/2、信噪比与活跃度 1.3/2 = **7.6**

**触发 PASS 的条件**：把海面模块沉淀进 `IanCadle/Gelatin` 本体或拆成独立可复用包；清理 `docs/` 重复产物并给出非 Windows 构建与多显卡实测。

**出处**：https://github.com/IanCadle/gelatin-ultra-water-native （核验日期 2026-12-22；MIT）；父引擎 https://github.com/IanCadle/Gelatin ；完整报告见 [reports/2026-12-22-gelatin-ultra-water.md](reports/2026-12-22-gelatin-ultra-water.md)

---

## 2026-12-21 · `jordanful/supergif` — 从零写 Rust GIF 编码器：匹配 DSSIM 下比 gifski/FFmpeg/gifsicle 少 26–32% 字节，但仓库无 LICENSE（Track A，7.9 / 10）

**候选是什么**：用 Rust 标准库从零实现的 GIF89a 编码器：Oklab 感知域误差扩散 + 帧间透明差分 + 沿 LZW 短语扩展估算候选符号的比特成本 + 在重置点做最短路，在 11 段 5 秒基准片、可比 DSSIM 下比 gifski / FFmpeg / gifsicle lossy80 少 26–32% 字节。133★ / 2 forks，105 次提交，`v0.1.0` 四平台静态包 + `SHA256SUMS`，Hacker News Show HN **167 pts / 42 comments**。探针：46 文件 / 20 源码 / 代码占比 0.43 / 305.8 KB（HTML 报告 163.6 KB + Python 基准 66.6 KB + Rust 64.5 KB），`redFlags` 空。

**为什么只进观望**
- **无 LICENSE（核心阻断）**：仓库根目录没有 LICENSE，`Cargo.toml` 也无 `license` 字段，按默认版权即保留所有权利，代码与二进制都无法确认可复用/再分发，直接阻断“为我所用”的抄代码路径（与此前 `sagrada-familia` 7.9 同标准）。
- **本地只验证了基准脚本**：浅克隆后 `python3 tests/bdrate_test.py` 8 项通过 / 1 项跳过，`RESULTS.csv` 660 条测量可复算；但本机无 Rust 工具链，未跑 `cargo test`（`tests/lzw.rs`）与端到端编码，26–32% 收益来自作者自测。
- **增量型优化**：在 1989 年的 GIF89a 格式内把调色板、帧间差分与 LZW 码流联合做率失真优化，工程扎实但天花板明确。

**已经核实为真的部分**
- `src/gif.rs`（24 KB）：真实的 GIF89a LZW 写出器——128 KiB 字面量对表 + 透明前缀直接后继表 + 长前缀开放寻址哈希 + 4-bit generation 标记；精确计算 9→12 位码宽跃迁与 CLEAR 成本。
- `GUIDE.md` 写透算法与口径：Oklab 镜头切分、k-d 树调色板 + 6 轮 Lloyd、LZW 短语级符号评估、256 像素间隔重置点最短路（前瞻 12,288 像素、稀疏跨度至 196,608）、精确计入子块开销；并主动披露局限（四段剪辑仍大于 FFmpeg sierra2_4a、DSSIM 不衡量闪烁与耗时、两个调色板实验被弃用）。

**分项**：震撼度 2.4/3、源码真实性 2.6/3、可蒸馏 1.4/2、信噪比与活跃度 1.5/2 = **7.9**

**触发 PASS 的条件**：补充明确开源 LICENSE；独立环境复跑 `cargo test` 与端到端编码，在 2–3 段自选视频上验证 20%+ 体积收益。

**出处**：https://github.com/jordanful/supergif （核验日期 2026-12-21；无 LICENSE）；HN item 50950997（167 pts / 42 comments，2026-12-18）；完整报告见 [reports/2026-12-21-supergif.md](reports/2026-12-21-supergif.md)

---

## 2026-12-21 · `Sudhendra/pretrain-index` — 工程扎实的 Agent 知识库 + 类型化轻量图谱，但 481 篇语料为 1 天内 AI 批量综合且 fork/star 比 28.5% 异常（Track A，7.4 / 10）

**候选是什么**：Markdown 优先、面向 Agent 的预训练知识库：354 篇技术卡、39 个端到端配方、14 个排障 playbook、17 个开放问题、24 个实验室档案、1,450 条类型化关系边、1,104 个来源；Hono + OpenAPI + Scalar 文档、SQLite 与内存双存储、无状态 Streamable HTTP MCP、`/AGENTS.md` 与 `/llms.txt` 快路径。1.2 天 **957★ / 273 fork**，单作者 39 次提交，LICENSE 文件为 CC0 1.0（GitHub 识别 NOASSERTION）。探针：517 文件 / 21 源码 / 代码占比 **0.04** / 242 KB TS+JS，`redFlags` 空。

**为什么只进观望**
- **语料准确度未独立审计**：v0.1 语料自述为“AI 辅助文献调研 + clean-room 综合”，481 篇文档在 1 天内成型；抽样 `meqmuon-matrix-equilibrating-muon.md` 的 observation 直接写 “exact numeric deltas omitted until full paper table verification”，与“每条 observation 都有具体 delta”的 schema 承诺有张力。URL 可达 ≠ 结论准确。
- **Fork/Star 结构异常**：1.2 天 273 fork / 957 star（28.5%），远超正常项目；抽样的 6 位 fork 者为 2012–2023 年注册的老账号、fork 时间从 12-20 07:20 起分散全天，暂未见明显机器人簇，但需观察增长结构。
- **代码占比仅 4%**：价值主体是内容而非软件；“schema 强制溯源 + T1–T5 证据分层 + 轻量图谱”有价值但并非新算法/新系统能力，且同类知识库已有先例（README 自述受 `lxe/inference-optimization` 启发）。

**已经核实为真的部分**
- **本地实跑**：浅克隆后 `npm run validate` → `Validated 354 techniques, 39 recipes, 14 playbooks, 17 open problems, 24 labs (+13 lab sub-docs). OK — 0 errors.`；`npm test` 3/3 通过（语料/图谱约束 + SQLite/Memory parity + HTTP API/OpenAPI/Scalar/UI/MCP）。
- **在线可用**：首页、`/docs/`、`/mcp`、`manifest.json`、`graph.json`、`/api/v1/techniques?q=muon` 全部 200；manifest 计数与 README 一致；`SOURCES.md` 随机 14 个 URL 全部 200，4 个 arXiv 编号标题匹配。
- **核心源码**：`src/schema.ts` 用 zod 固化分类法并强制 observation 带 `source_url + locator`；`src/verify-sources.ts` 真实抓 arXiv `citation_title` 做标题重合度核对、DOI 走 handle API、其余 HEAD/GET 回退；MCP 工具全部带 `readOnlyHint`。

**分项**：震撼度 2.1/3、源码真实性 2.5/3、可蒸馏 1.6/2、信噪比与活跃度 1.2/2 = **7.4**

**触发 PASS 的条件**：独立抽审 30–50 篇技术卡片的 observation 与原始论文表格一致（尤其 2026 年新条目补全具体 delta）；fork/star 增长回归正常；引入外部贡献者审校或版本化审计记录。

**出处**：https://github.com/Sudhendra/pretrain-index （核验日期 2026-12-21；LICENSE 文件 CC0 1.0）；在线站点 https://pretrain-index.pages.dev；完整报告见 [reports/2026-12-21-pretrain-index.md](reports/2026-12-21-pretrain-index.md)

---

## 2026-12-19 · `A7s-AI/a7s-builder` — 真材实料的 Cloudflare 原生 AI 产品脚手架，但本质是商业 SaaS 模板 + 联盟导流过重（Track A，6.6 / 10）

**候选是什么**：面向 coding agent 的“愿望驱动（wish-driven）”全栈脚手架：10 个可渐进 `--add` 的 Cloudflare 原生模块（Workers + D1 + R2 + Containers + 3 家支付网关 + 积分账本 + 管理后台 + `/mcp` + 8 语文案），配 9 个内置 Agent Skills（`security-scan`、`a7s-site-admin`、`deploy-cf` 等）与 196 KB 的 `START.md` Agent 百科。探针：695 文件 / 511 源码 / 代码占比 0.74 / 6.49 MB TS+JS，`hasTests: true`，MIT，`redFlags` 为空；4.4 天 598★ / **271 fork**，4 位贡献者约 70 次提交，最新 `v1.2.0`。

**为什么只进观望**
- **本质是商业级 SaaS 脚手架**：核心价值是“更快上线 AI 付费产品”，不是新范式或硬核技术跃迁；可蒸馏的硬机制集中在 `security-scan` 两层门禁、不可变迁移（`0001..0008`）与幂等账本，增量有限。
- **联盟/赞助导流过重**：README 大量篇幅是 BF16.ai（“+20% 首充返利”联盟链接）、EvoLink、Waffo Pancake、Dodo Payments 赞助文案，微信公众号与小程序二维码，与 Supastarter/MakerKit/TurboStarter/ShipAny/ShipFast 的对比表，以及 “Raphael AI 3M+ MAU” 背书与 X 发布长文；`START.md` 把赞助商写成默认路由。
- **Fork/Star 比异常**：4.4 天 271 fork vs 598 star（45.3%），远超正常开源项目，需观察热度结构。
- **未做端到端复现**：本轮未实跑 `pnpm create:starter`、`pnpm dev` 与 Cloudflare 部署，6.5 MB 代码的可运行性从模块/测试/Skill 文件推断。

**已经核实为真的部分**
- 工程体量真实：`period-reconciler.ts` 97.8 KB、`admin-service.ts` 91 KB、`webhook-apply.ts` 70.9 KB、`redeem.ts` 57.1 KB、`design-compiler.mjs` 71.2 KB、Commerce `integrity-regressions.test.ts` 264.6 KB 等。
- `template/.agents/skills/security-scan/SKILL.md` 确实是可执行的两层门禁：Node 24 零依赖扫描器查 `.dev.vars`/`.env*`、`sk_live_*`/`whsec_*`、`a7s_sk_*` 误入浏览器 `src/`、改动不可变迁移、符号链接等，再叠加 Cloudflare Workers/TanStack Start 语义清单。

**分项**：震撼度 1.5/3、源码真实性 2.6/3、可蒸馏 1.4/2、信噪比与活跃度 1.1/2 = **6.6**

**触发 PASS 的条件**：去除赞助返利导流并把核心架构拆成独立可复用 Skill/模板；本地 `$0` 预览端到端跑通并可复现；fork/star 增长结构回归正常。

**出处**：https://github.com/A7s-AI/a7s-builder （核验日期 2026-12-19；MIT）；完整报告见 [reports/2026-12-19-a7s-builder.md](reports/2026-12-19-a7s-builder.md)

---

## 2026-12-17 · `directed-games/charbaby` — 参考图到写实 3D 角色的全管线工程，但作者自述尚未通过任何人工视觉评审（Track A，7.4 / 10）

**候选是什么**：本地 headless 的“多视图参考图 → 带 53 骨骼 / 67 表情形态键 / 4K PBR 皮肤 / 发丝”的写实角色引擎，输出 GLB/FBX/USD 面向 Three.js/WebGPU、Blender/Cycles、Unreal，带 `charbaby-mcp` 与三步人工审批的 `skills/charbaby-director/SKILL.md`。探针：1,820 文件 / 556 源码 / 9.66 MB Python+JS+Rust，代码占比 0.31，`hasTests: true`，MIT，`redFlags` 为空，2.3 天 146★ / 18 fork。

**为什么只进观望**
- **作者自己声明未完成**：README 写明 “work in progress… nothing has passed independent human visual review yet, and a fresh end-to-end build is the next item on the roadmap”；路线图里多项标为“工程已合并、待新鲜渲染验证”，A12 外部人工评审**未开始**。
- **一次性快照、历史不可复核**：提交只有 1 次 `Initial public snapshot of charbaby`（加 1 次 README 安装命令 PR 与 1 次修复提交）；ROADMAP 引用的 `rollback/*`、`checkpoint/*` 标签都在私有开发仓，公开仓无法检出。
- **运行门槛重**：需要 Blender 5.3 + MPFB2 扩展、NVIDIA CUDA GPU（开发机 24 GB VRAM）、本地 ComfyUI/Hugging Face 缓存模型；macOS/Linux 只有 CPU 慢路径，作者自述多平台“Expect rough edges”。
- **成品质量无法验证**：本轮未装 Blender/CUDA 实跑，仓库没有经过独立评审的成品对比；`cam_solve.py` 的先验路径里还留着开发期目录名候选。

**已经核实为真的部分**
- `tests/unit/` 下 **134 个测试文件**（`test_bald_head_v2.py` 23.9 KB、`test_canonical_scalp_and_admm_rod.py` 17.4 KB、`test_face_camera_stability.py` 16.3 KB 等）；`pyproject.toml` 定义 `charbaby` 与 `charbaby-mcp` 入口。
- `src/charbaby/fit3d/cam_solve.py`（89.4 KB）是真实多视图相机求解：RootSIFT 互近邻 + USAC_MAGSAC 基础矩阵与 Kruppa 焦距初始化、DINOv2-Large 粗匹配 + 多焦距 EPnP RANSAC、GPU 平面单应 ZNCC 稠密跟踪、解析 Schur 补 LM 联合 BA（带 `focal_sigma_px`）、MediaPipe 478 地标 + trimmed Sim(3) ICP 配准。
- 核心模块体量真实：`stages/bake_skin_pbr.py` 193.9 KB、`hair/hair_engine_v3.py` 175.0 KB、`benchmarks/hair/reproduce_baseline.py` 166.8 KB、`hair/canonical_scalp.py` 155.6 KB，与 README 管线阶段一一对应。
- `docs/ROADMAP.md` 治理规则诚实：工程通过 / 独立人工视觉评审 / 发布法务批准三件事分开，禁止自证。

**分项**：震撼度与原创性 2.4/3、源码真实性 2.4/3、可蒸馏 1.5/2、信噪比与活跃度 1.1/2 = **7.4**

**触发 PASS 的条件**：给出一次可复现的干净端到端构建（参考图 + 命令 + 产物 + 失败案例），最好附一组独立视觉评审的前后对比；或开放可核对的提交历史。

**出处**：https://github.com/directed-games/charbaby （核验日期 2026-12-17；MIT）；报告 [reports/2026-12-17-charbaby.md](reports/2026-12-17-charbaby.md)

---

## 2026-12-16 · `CharlieDreemur/Anyone3D` — 一张人像变成可编辑表情键的 Blender 头，但最硬的两环在闭源模型里（Track A，7.6 / 10）

**候选是什么**：一个 Agent Skill：人像 → 三表情对照表（GPT Image）→ 可选 Tripo 底模 → Blender 对齐面部、切开唇缝、建牙齿牙龈舌头、绑 `smile`/`jawOpen` 等 shape key。探针：37 文件 / 17 源码 / 124 KB Python，代码占比 0.46，`hasTests: true`，MIT，`redFlags` 为空，1.0 天 112★。

**为什么只进观望**
- **决定成品像不像的环节不在仓库里**：表情表必须由 GPT Image 生成；从照片起步时作者“强烈推荐”Tripo 出底模。无法端到端复现，也无法判断失败是算法问题还是模型问题。
- **代码体量小**：17 个源码文件、124 KB，核心价值集中在 `oral.py` 与流程编排，其余是多步 Blender 操作的胶水。
- **本轮未做本地实跑**：离线 `tests/smoke.py` 需要 Blender 5.2.5 + Python 3.10+ + Pillow，本轮未安装执行；结论基于源码、测试脚本与发布元数据。
- **建仓 1 天，只有一个示例**（Sam），对不同人种/发型的泛化稳定性未知。

**已经核实为真的部分**
- `scripts/oral.py`（23.1 KB）不是示意图：`_path()` 沿前表面按 x 分 32 个 bin 取每 bin 的最小深度来追踪唇谷，`np.minimum.at` 合并同 bin 点，能跨 UV 岛且不依赖拓扑；对“口鼻部曲率大、嘴角靠后”有专门处理。
- 质量闸门写得具体：邻点少于 24 个抛“唇面不够密，检查正视图与缩放”，某段无有限深度抛“嘴唇稀疏或张开，检查唇缝/朝向/闭口 GLB”。
- `tests/test_sheet.py`、`tests/test_tripo.py` 覆盖切表与 Tripo 路径；`examples/sam/points.json` 是真实标定点。
- 发布 `sam-showcase-v1`：243 MB `.blend` + SHA-256，含 5 个表情滑杆与 240 帧时间线，标注 Blender 5.2.5 LTS 测试。

**分项**：震撼度与原创性 2.3/3、源码真实性 2.3/3、可蒸馏 1.5/2、信噪比与活跃度 1.5/2 = **7.6**

**触发 PASS 的条件**：给出不依赖闭源模型的本地底模路径且结果可比；或提供 3 个以上不同人像的成品对比与失败案例。任一条即可重测转正。

**出处**：https://github.com/CharlieDreemur/Anyone3D （核验日期 2026-12-16；MIT）；报告 [reports/2026-12-16-anyone3d.md](reports/2026-12-16-anyone3d.md)

---

## 2026-12-15 · `krishnerkar/sagrada-familia` — 144 年建造史做成可逐帧复核的两分钟电影（Track A，7.9 / 10）

**候选是什么**：两分钟短片《Casa de Llum》，Blender 4.5 + Cycles、3840×2160、24 fps、17 个序列、2,880 帧，附 19 个可打开的 `.blend` 相机研究、12 组“成片 vs 视口”对照、LiDAR 与历史照片注册证据。探针：2,670 文件 / 1,103 源码 / 4.2 MB Python / `hasTests: true` / `redFlags: no-license`。

**为什么只进观望**
- **没有仓库级 LICENSE**：GitHub 识别为 `license: null`。`CREDITS.md` 逐项列了音乐、OSM、LiDAR、Sketchfab、照片与 Poly Haven 的授权，但作者自己的代码与 `.blend` 场景没有授权条款，默认版权下只能读、不能复制或再分发，直接堵死代码复用。
- **复现成本高**：219 MB 仓库，完整重渲需要额外工作集、贴图、授权模型与本地依赖，作者自己也在 README 里写明。
- **单次推送**：建仓 1.8 天、集中在数小时内提交，后续维护未知；它不是库或工具，复用价值主要在方法层。

**已经核实为真的部分**
- 本地运行作者自带校验器 `python3 tools/frame.py --verify`，输出 **17 cuts / 2,880 principal exposures / 12 camera comparisons 全部通过**；它逐条比对剪辑点、时间码、序列内帧号、场景归属与渲染回执（输入 `.blend`、时间误差 0.001、分辨率、采样上限），不是数文件。
- `work/src/creu.py`（20.3 KB）是真实的 Blender 几何：用两组反向旋转平面的交线定义双曲面、按构造层分离结构/内衬/面砖/玻璃，材质用 Principled BSDF 参数 + 噪声 + 关键帧驱动；标高与圣家堂真实米制对应。
- `tools/frame.py`（5.6 KB）纯标准库，任何一帧都能定位到场景、相机、渲染参数与日志行号。

**分项**：震撼度 2.9/3、源码真实性 2.9/3、可蒸馏 0.7/2、信噪比与活跃度 1.4/2 = **7.9**

**触发 PASS 的条件**：为代码与 `.blend` 加明确 License（如 MIT / CC BY 4.0），并提供一个最小可重渲场景（单塔 + 单相机 + 依赖清单）。届时可直接转正。

**出处**：https://github.com/krishnerkar/sagrada-familia （核验日期 2026-12-15）；成片 https://sagrada.krish.sh/watch ；报告 [reports/2026-12-15-sagrada-familia.md](reports/2026-12-15-sagrada-familia.md)

---

## 2026-12-15 · `future-agi/omega` — 33 包的长时程 Agent 团队框架，架构真、宣称待验（Track A，7.7 / 10）

**候选是什么**：面向“长时程、主动式、永不停止”的 Agent 团队框架：目标驱动、可跨崩溃恢复的工作流、租户租约、共享预算、文件型原生记忆（无向量库）、虚拟 MCP 路由与 33 个模型提供方适配。探针：28,401 文件 / 25,017 源码 / 237 MB TypeScript / `hasTests: true` / Apache-2.0 / `redFlags` 空；npm `@future-agi/omega@1.0.1` 于 2026-12-10 发布，解包 55.6 MB / 560 文件。

**为什么只进观望**
- **宣称面太大，单轮无法证伪**：400 个连接器、30 种记忆存储、1,000 万 token 记忆视界、持续数周的团队任务，都需要可复现 benchmark；仓库自述的 “sealed internal evaluations” 不构成外部证据。
- **开源边界**：托管 server 不在开源包内，核心价值可能依赖闭源控制面；开源部分更像 SDK + 运行时。
- **体量与审查成本**：28k 文件 / 237 MB，4.7 天内成型，历史明显是导入的成熟代码库；没有版本演进上下文，难判断稳定核心与演示边界。
- **不是“小而美”**：完整平台对个人项目的迁移成本高。

**已经核实为真的部分**
- `packages/memory/src/stores/memory.ts`（约 977 KB）有 261 处 `export class/function/async`，真实实现租户隔离、排他文件锁与超时、快照指纹与恢复冲突、内容哈希、查询形态改写、词法索引、回声降权、证据回执与上下文租约——不是把聊天记录塞进向量库。
- `packages/` 下确有 33 个一级包，与 README 的“33 个 workspace 包”一致；npm 维护者为 `futureagi.com` 域邮箱；提交带内部 ticket（`OME-2374` 等）、合并 PR 与 CI 发布守卫；其中一条主动写明“hosted server is not included in the open-source packages”，属于透明加分项。

**分项**：震撼度 2.4/3、源码真实性 2.8/3、可蒸馏 1.5/2、信噪比 1.0/2 = **7.7**

**触发 PASS 的条件**：给出可复现基准（如同一任务在“崩溃—恢复”前后的完成率/成本对比），并明确开源包与托管服务的功能边界。

**出处**：https://github.com/future-agi/omega （核验日期 2026-12-15）；源码 `packages/memory/src/stores/memory.ts`、`packages/*`；报告 [reports/2026-12-15-omega.md](reports/2026-12-15-omega.md)

---

## 2026-12-11 · `vovanphuc/HarmoChrono` — 9 ms CPU 级实时人声隔离（Track A，6.7 / 10）

**候选是什么**：48 kHz 流式人声隔离器，宣称在 4 线程 CPU 上 **8.81 ms p50 / 10 ms 帧**（Pro 档），流式状态内存 24.68 MB FP32，对比 Inworld RT 58M 的 914 MB；纯 Opset-17 ONNX、零 PyTorch 依赖，可在 Python / 浏览器 WebGPU+WASM / C++ / 移动端运行。

**为什么只进观望**
- **权重不在仓内**：`harmochrono/` 只有 13 个源码文件 / 207 KB，模型权重托管在 Hugging Face，训练代码与数据管线不在仓库中；本轮无法离线复现“狼吞虎咽级”指标，只能确认推理运行时是真的。
- **代码占比 0.15**：`audit_repo.mjs` 显示 85 个文件中仅 13 个代码文件，README 与图表占大头；License 为 `NOASSERTION`（代码 Apache-2.0，权重 CC-BY-NC-SA-4.0，商用需自行理清）。
- **最近活跃度下滑**：最后推送在 2.7 天前，`pushedAt` 早于同批候选。

**已经核实为真的部分**
- 抽读 `harmochrono/runtime.py`（38.7 KB）确认是真实的 NumPy + ONNXRuntime 因果流式引擎：`N_FFT=2048`、`HOP_SAMPLES=480`（10 ms @ 48 kHz）、`PAD_LEFT=1568`（32.67 ms 严格因果 STFT 延迟）与 README 宣称的时延完全对得上；运行时按 ONNX 图的 state 形状自动推断 Base(12.5M) / Pro(22.6M) 两档，说明“同一份代码服务两个模型”不是口号。
- 对比表诚实标注了对手的测量口径（Inworld RT 只能 3 s 批量跑、离线模型非因果），没有拿不可比的数字硬吹。

**分项**：震撼度 2.4/3、源码真实性 1.7/3、可蒸馏 1.3/2、信噪比与活跃度 1.3/2 = **6.7**

**触发 PASS 的条件**：把权重（至少 Base 档 INT8）与一个最小复现脚本放进仓库，或补上训练/蒸馏代码，使“8.81 ms @ 4 线程”可在单机端到端复现。届时重测。

**出处**：https://github.com/vovanphuc/HarmoChrono （核验日期 2026-12-11）；权重 https://huggingface.co/VoVanPhuc/HarmoChrono

---

## 2026-12-12 · `Justin-sky/experience-engine-skill` — 游戏设计宪法，边际有效（Track B，Δ +0.5）

**候选是什么**：把 Tynan Sylvester《体验引擎》17 章蒸馏成 Agent Skill：14.7 KB `SKILL.md` + 10 份约 180 KB 的 playbook，含 5 条输出铁律（情绪锚定 / 显式取舍 / 语言自适应 / 情感黑盒 / 地图≠疆域）、6 条工作流（概念定位、机制优雅、叙事代理、平衡与 Yomi、留存伦理、制作试玩）与渐进披露路由表。213★ / 22 forks / MIT，`redFlags` 空。

**为什么只进观望**
- **Δ = +0.5**，落在 `+0.5 ~ +1.5` 区间：Treatment 确实比 Baseline 更彻底地做减法（把 6 套系统砍到“反弹 + 接球 + 连击”三个原子），每条裁决都写了价值/情绪/心流/隐藏成本/可证伪假设；但 Baseline 也已经独立给出 P0/P1/P2、kill criterion 与数值基线，两者交付都能打开即玩。
- **强底座 + 开放式设计题接近饱和**：裸模型已具备“先减法、再给验证动作”的能力，Skill 只能把 9.5 推到 10.0。
- **硬探针无倒退**：两组 HTML 语法正确、零外部资源；Treatment 多一个 `tuning-constants` 信号（4 vs 3），JS 字符略少（23,109 vs 25,003）。

**已经核实为真的部分**
- 仓库结构真实：`skills/experience-engine/SKILL.md` 14,694 B + 10 份 references，中文对照与安装脚本齐全；`SKILL.md` 的工作流与铁律可操作、不是空泛口号。
- 盲评裁判在不知道标签的情况下准确识别出 Treatment 的“减法更彻底”，说明评分维度有效。

**分项**：Track B 盲评 10.0 vs 9.5（完成度 3/3、痛点改善 3/2.5、信噪比 2/2、无副作用 2/2），`Δ = +0.5`。

**触发 PASS 的条件**：换“用户明确要求别砍功能”的指令冲突题型，或多轮带冲突指令的迭代，测 Skill 能否压过模型的迎合倾向；届时重测。

**出处**：https://github.com/Justin-sky/experience-engine-skill （核验日期 2026-12-12；MIT）；完整报告见 [reports/2026-12-12-experience-engine.md](reports/2026-12-12-experience-engine.md)

---

## 2026-12-13 · `hejingzhouai/geminidock` — 把 macOS Gemini.app 变成零弹窗 MCP 子代理（Track A，7.8 / 10）

**候选是什么**：通过 macOS 原生 `AXUIElement` API 驱动本机 `/Applications/Gemini.app` 的任务模式，在后台投递任务、等待 `result.md` 完成，并暴露 `dispatch` / `followup` / `status` 三个 MCP 工具；自带会话池、`dispatch.lock` 两级优先级队列、PID 租约、App 健康检查与自动重启。

**为什么只进观望**
- **平台与订阅硬依赖**：仅 Apple Silicon + macOS 15+ + 已登录且开通 Task 模式的 Gemini.app；本机无法端到端复现“零弹窗、不抢前台”的实际体验。
- **政策风险**：把消费级订阅额度当 API 用；虽然 README 明确不劫持网络、不提取 Cookie/Token，并提醒不要多开绕过限流，但 Google 客户端改版或风控变化会直接影响可用性。
- **工程早期**：建仓仅 1 天、29 个文件；`test_gemini_app_run.py` 有 167 KB，但探针未把它识别为标准 tests 目录。

**已经核实为真的部分**
- `gemini-app-run`（3,292 行、零第三方 Python 依赖）：真实的本地任务调度器，`dispatch.lock` + 两级优先级 + FCFS、`conv_pool.json` 会话池、`.gemini-task/<id>/brief.md` → `result.md`（末行 `DONE`）交接协议，以及超时/提前停止/续跑上限状态机。
- `ax_helper.swift`（3,285 行 / 136 KB）：使用 `AXUIElementCopyAttributeValue`、`AXUIElementPerformAction(kAXPressAction)` 定位侧边栏会话、输入框与 stop button；按账号别名隔离连接目录书签。
- 注释带实测依据（如“0.5–0.8 s 出现 stop_button 且输入框清空”），不是纯 LLM 生成的样板。

**分项**：震撼度 2.3/3、源码真实性 2.7/3、可蒸馏 1.5/2、信噪比与活跃度 1.3/2 = **7.8**

**触发 PASS 的条件**：出现可复现的端到端演示（Apple Silicon CI 跑 `dispatch → result.md`），或抽象出与具体 App 解耦的 AX 任务执行框架，或 Google 官方开放桌面端任务 API。

**出处**：https://github.com/hejingzhouai/geminidock （核验日期 2026-12-13；MIT）；完整报告见 [reports/2026-12-13-geminidock.md](reports/2026-12-13-geminidock.md)

---

## 2026-12-14 · `maobao-ai/banana3-25d-parallax` — 一张图拆 3–6 层做 60 fps 2.5D 视差，但拆层依赖闭源 Nano Banana 3（Track B，参考分 6.8 / 10）

**候选是什么**：一个 Agent Skill：把一张平面插画/照片拆成 3–6 个深度层，L1 为无水印、已修补的背景板，L2..LN 为原生 RGBA 透明层；每层 prompt 保存为 `prompts.md` / `prompts.json`，再用 `render_25d_parallax.py` 按每层 `z_plane` 做透视变换，渲染 60 fps 2.5D 视差 MP4。1,090★ / 114 forks / MIT，12 文件 / 3 个 Python 脚本 / 19.9 KB。

**为什么只进观望**
- **核心拆层依赖闭源 Antigravity 内置 `gemini-nano-banana-3`**：本机没有该模型，无法验证它是否真能稳定输出“无 AI 形变、遮挡关系正确”的原生 RGBA 层；拆层质量决定成片上限。
- **工程体量小**：3 个脚本共 19.9 KB、无测试；仓库主要价值在 Skill 指令与工作流，而非可复用工程。
- **热度/体量比偏高**：1,090★ / 12 文件，可能来自演示效果而非可复现能力；需要观察后续是否补充真实案例与失败样例。

**已经核实为真的部分**
- `scripts/render_25d_parallax.py`（282 行）是真实的 JSON 驱动渲染器：`compute_plane_homography()` 用相机位置、yaw/pitch、焦距与 `z_plane` 算单应矩阵，`cv2.warpPerspective()` 逐层透视变换，`cv2.GaussianBlur` 做景深/泛光，最后 ffmpeg 编 60 fps MP4。
- `verify_layers.py` 检查图层尺寸、alpha 与对齐；`init_task.py` 建时间戳目录、裁边、检测画幅比例。
- `SKILL.md` 明确限制 `image-generator` 最多 3 并发、按 3 层一批串行推进，禁止绿幕/纯色回退，并强制保存 `prompts.md` / `prompts.json`。

**分项（参考）**：震撼度 2.2/3、源码真实性 1.2/3、可蒸馏 1.4/2、信噪比与活跃度 1.2/2 = **6.0**；因属 Track B 且受限于闭源模型无法端到端实测，按规则归入 WATCHLIST。

**触发 PASS 的条件**：提供输入图 → 拆层 → `verify_layers` 通过 → 成片的端到端录屏；或把拆层 prompt 适配到可本地运行的开源模型（SAM / DepthAnything + 修复模型）；或补充复杂遮挡、水面反射、半透明物体的失败案例与人工修正流程。

**出处**：https://github.com/maobao-ai/banana3-25d-parallax （核验日期 2026-12-14；MIT）；完整报告见 [reports/2026-12-14-banana3-25d.md](reports/2026-12-14-banana3-25d.md)
