# 游戏开发 / 3D / 图形学与惊艳 Demo（经双轨验真 PASS）

仅收录经 **Track A 源码验真（总分 ≥ 8.0）** 或 **Track B 隔离 A/B 盲测（Δ ≥ +1.5）** 验证通过的游戏开发、图形学、3D 渲染、Shader 与高手感原型发现。

---

## 2027-01-01 · `voyager-so/three-waterworks` — Three.js r188 的实时 WebGPU 水体库：23k 行 TypeScript、173 个测试文件，本机 620 项单测全过

**一句话震撼点**：把“整片海”做成可组合的 Three.js 库——长波谱涌浪 + 短波纹 + 碎浪白沫、拍岸卷浪/冲流/湿沙/潮汐、河流洪水顺流泡沫、浮筒或闭合船体的浮力与尾迹、水下折射与光柱、粒子水体与瀑布，28 个可在线游玩的场景与面向 Agent 的 `three-waterworks` Skill；同一套高度函数与斜率方差既驱动物理采样也驱动 GGX 高光。**本机拉取源码并 `npm ci`：`npm test` 3 片并发共 620 项测试全部通过（约 22 s，fail 0 / skipped 0），`npm run check`（tsc --noEmit）退出码 0；`src/` 23,159 行 TS，`tests/` 173 个 `.test.ts`，npm `three-waterworks@0.4.1` 已发布。**

**验真结论**（Track A，四维 **8.7 / 10** → PASS）
- 确定性探针：139★（核验时 140★）/ 20 fork / 0 open issues，3.7 天，Apache-2.0（附 `LICENSE-MIT` + `LICENSE-APACHE`），`hasTests: true`，`redFlags` 空；769 文件 / 570 源码（0.74）/ 1.79 MB（TS 1.73 MB）；7 个 `package.json`；仓库树 803 条目（`src/` 159、`tests/` 178、`demo/` 285、`docs/` 21 篇、`skills/`）。
- 源码抽读：`src/spectral/bluewater.ts` 用 `three/tsl` 的 `wgslFn` 实现 `oceanSlope` / `oceanNormal` / `oceanLight`——相机跟随 64×64 细网格 + 外围五次方拉伸到地平线，阵风能量进入滤波叶，背风面遮蔽毛细波，掠射角斜率方差转第二矩匹配 GGX 长尾，背面法线重定向而非硬 clamp；`tests/breaker.test.ts` 对卷浪剖面做 ±26 格点 × 64 时刻的周期性/值域/极值时刻断言 + `NaN`/`Infinity` 抛错 + `dispose()` 场景清零；`docs/PROFILE.md` 给出 28 场景在 M5 Max 无头 Chrome 1080p High 下的 p50/p95 表。
- 扣分点：本机未跑浏览器 WebGPU 实渲（帧时间与画面仅参考作者 `PROFILE.md`）；仓库 3.7 天、6 次提交全为 `Release … vX`、作者为匿名聚合身份 `Voyager contributors`（contributors API 为空）、1 watcher、0 issue，缺长期维护与外部贡献记录。
- 分项：震撼度与原创性 2.7/3、源码真实性与工程 2.7/3、可蒸馏 1.9/2、信噪比与活跃度 1.4/2。

**核心原理拆解**
1. **外观档与质量档解耦**：`oceanPreset('tropical','medium')` / `bluewaterPreset('atlantic','medium')` 把美术风格与计算负载拆成两组选项，低端硬件降档不换观感。
2. **长波谱 + 局部短波 + 斜率方差**：长波给海面大形，相机跟随局部网格补短波与阵风；把短波/阵风/掠射角带来的斜率方差并入 GGX 粗糙度，远处高光不闪碎。
3. **统一坐标与全套水体状态**：海洋、海岸（卷浪/潮汐/湿沙）、河流、粒子水（PIC/FLIP）、浮力（浮筒/闭合船体/尾迹/船体掩码）、水下折射都按米制、+Y 向上、平均海平面 Y=0 组合。
4. **给 Agent 的验证流程**：Skill 要求先跑通一帧、再验运动与 `dispose()`；173 个无渲染单测锁住几何/时间/生命周期契约，改参数有快速回归网。

**为我所用（Actionable Distillation）**
- **最小试用**：
  ```bash
  npm install three@0.188 three-waterworks
  ```
  ```ts
  import { startOcean } from 'three-waterworks/start'
  const water = await startOcean({ look: 'sunset', quality: 'medium' })
  document.body.append(water.renderer.domElement)
  // 每帧 water.update(dt)；销毁时 await water.dispose()
  ```
- **可直接抄的水体工程要点**：相机跟随细网格 + 外围非线性拉伸到地平线；用斜率方差而非单一法线宽度驱动 GGX；掠射/背面法线做重定向；外观档与负载档分离。
- **测试可抄**：把波形剖面写成纯函数，用“周期首尾一致 + 值域 + 极值时刻 + NaN/Inf 抛错 + dispose 清零”做确定性断言。
- **场景选择**：`createOcean`（解析海岸海洋 + 同步采样）、`createBluewater`（谱海 + 相机跟随网格）、`createCoast`（拍岸/卷浪/ tides）、`createRiverField` + `createRiverSurface`、`createFloat`（浮力/尾迹）。

**已核实出处**
- https://github.com/voyager-so/three-waterworks （核验日期 2027-01-01；Apache-2.0 / MIT）
- npm：https://www.npmjs.com/package/three-waterworks
- 关键文件：`src/spectral/bluewater.ts`、`tests/breaker.test.ts`、`tests/unit.mjs`、`docs/PROFILE.md`、`skills/three-waterworks/SKILL.md`
- 完整报告：[benchmarks/reports/2027-01-01-three-waterworks.md](../benchmarks/reports/2027-01-01-three-waterworks.md)

---

## 2027-01-01 · `toyxyz/Anime-Character-AI-Guide` — 给 AI Agent 的动漫角色建模指南 + Face Lab 拟合器：14 点关键点解出 282 个脸部参数，重放逐字节一致

**一句话震撼点**：一份 129 KB 的动漫风 3D 角色建模流程 + 根 `AGENTS.md`（先拟合脸部、必须询问用户选 Classic 还是 Curve-based 体型方法、再细化轮廓加服装头发）+ 一个离线单文件浏览器查看器与 16,432 行 Node 拟合工具：从 14 个屏幕关键点或六条眼睑曲线求解 282 个脸部控件，两阶段（low → final）拟合体型，导出 `Fit.glb` / `Fit.obj` / `Fit.json` 与预览图。**本机在 `Face_Lab/` 实跑：`Engine/agent.cjs Engine/GuidedExample.json` 生成 7.27 MB `Fit.glb`、3.44 MB `Fit.obj`、`Fit.json`、279 KB `Preview.png` 与报告；用 `Edit.json` 重放后三份产物逐字节一致；`Wrap/check.cjs` 退出码 0（各例 folds 全空）；`Engine/check_morph.cjs` 退出码 0，18 个案例共 619,104 项检查，最小值 1.83e-7。**

**验真结论**（Track A，四维 **8.6 / 10** → PASS；雷达原归 `agents-coding`）
- 确定性探针：578★ / 50 fork / 0 open issues，1.7 天，代码 MIT + 指南/资产 CC BY 4.0，`redFlags` 空；370 文件 / 52 常规源码（0.14）/ 10.98 MB（HTML 10.34 MB + JS 631 KB + Python 3.6 KB）；仓库约 171 MB（112 PNG / 72 JSON / 35 GLB / 33 CSV / 31 `.cjs` / 28 MD / 20 `.js` 等）；`Guide.md` 129,188 B；`Face_Lab/` 374 条目。
- 源码体量：`Face_Lab/` 下 `.cjs`/`.js` 共 16,432 行（`Engine/model.js` 3,156、`Wrap/wrap.js` 1,771、`Wrap/body.js` 1,648、`Wrap/standing.js` 923、`Engine/agent.cjs` 723、`Wrap/{silhouette,curves,rig,standingUI,classic}.js`、`Engine/{export,paint}.js`、`Wrap/checkStanding.cjs`、`Engine/check_lashes.cjs`…）；`Engine/README.md` 说明 `face-lab/v1` / `face-landmarks/v1`、14 关键点、六曲线、282 参数（68 基础 + 214 追加）、`rms_px` / `clamped` 报告。
- 本机实跑：`node Wrap/fit.cjs --body-ranges` 输出 24 个 Classic 体型字段范围；`agent.cjs` 拟合 + 重放逐字节一致；`Wrap/check.cjs` 与 `Engine/check_morph.cjs` 退出码 0（数字见上）。
- 扣分点：未在 Blender 等 DCC 中把完整“参考图 → 角色 → 服装/头发 → 渲染”走完，也未肉眼评审拟合审美；171 MB 仓库偏重；单作者 5 次提交、1.7 天、0 issue；文档全英文。
- 分项：震撼度与原创性 2.6/3、源码真实性与工程 2.7/3、可蒸馏 1.9/2、信噪比与活跃度 1.4/2。

**核心原理拆解**
1. **把“捏脸”做成确定性求解器**：14 个关键点 / 六条眼睑曲线 → 残差最小化 → 282 参数；同一 `Edit.json` 重放输出逐字节一致，可审查、可回滚、可回归。
2. **脸先身后、两档精度**：先脸部拟合与重放校验；体型分 Classic（24 个比例字段）与 Curve-based（站立正面轮廓 + 可选侧面深度）；`low` 笼架先目检，再 `final` 细分并回拟合脸。
3. **Agent 硬流程写进 AGENTS.md**：读哪些文件、何时必须问用户（体型方案、头发方案、是否隐藏皮肤）、产物只写 `work/`、交付前跑哪些检查脚本。
4. **文档与资产即训练场**：129 KB 指南 + 大量对比/验证图 + 示例 JSON + 单文件离线查看器，让 Agent 与用户在浏览器里逐步对照。

**为我所用（Actionable Distillation）**
- **最小试用**（本机已验证）：
  ```bash
  cd Face_Lab
  node Engine/agent.cjs Engine/GuidedExample.json FaceFit
  node Engine/agent.cjs FaceFit/Edit.json Replay
  node Engine/check_morph.cjs      # 18 案例 / 619,104 项检查
  node Wrap/check.cjs              # 体型回归
  ```
  浏览器打开 `Face_Lab/Face_Lab.html` 可离线查看与调参。
- **可迁移的 Agent 工作流模式**：把“必须向用户确认的决定”写成显式清单，把“求解—重放—逐字节比对”作为可审计编辑协议，再用独立 check 脚本做回归。
- **可迁移的拟合设计**：输入同时支持关键点与自由曲线；输出参数 JSON、低/高模 GLB、OBJ 截面与 SVG；报告带 `rms_px`、`clamped` 等置信度字段。
- **对 3D 角色管线**：需要动漫风头部时可直接复用 Face Lab 的拟合与导出，`face-lab/v1` JSON 可当中间格式接到后续绑定/建模。

**已核实出处**
- https://github.com/toyxyz/Anime-Character-AI-Guide （核验日期 2027-01-01；代码 MIT，指南/资产 CC BY 4.0）
- 关键文件：`AGENTS.md`、`Guide.md`、`Face_Lab/Engine/{README.md,agent.cjs,check_morph.cjs}`、`Face_Lab/Wrap/{README.md,fit.cjs,check.cjs}`
- 完整报告：[benchmarks/reports/2027-01-01-anime-character-ai-guide.md](../benchmarks/reports/2027-01-01-anime-character-ai-guide.md)

---

## 2026-12-31 · `DeadInternetStudios/wet-pixels` — 像素画变 3D 舞台上的智能对象：199 个 Python 文件 3.66 万行 + Godot 4.8 实时光照/雨雪/风动，零生成模型

**一句话震撼点**：像素画不再是一张死图——`/pixel` Skill 把像素画解析成分层 `Drawing`（枢轴、逐帧时长、脚底接触、手持插槽），同一批像素既能导出任意引擎的 sprite sheet + `actor.json` 帧数据，又能在 Godot 4.8 里当 3D 舞台上的智能对象接受**实时 3D 光照、阴影、反弹光、倒影、雨雪与布料风动**；全程不用任何图像/视频生成模型，只做像素级编辑、绑定与程序化光照。**本机（Python 3.10 + Pillow 12.3）`doctor` 报 Core ready，`import → proof → export` 导出 17×16 幽灵的 proof.png 与 actor.json，`plan --cycle` 生成 24 s 昼夜雨雪风计划并 `stage --no-godot` 渲染出 layout.png 与 36 帧 GIF；全量 689 项测试中可运行的 680 项全过（9 项仅因跳过 31 MB `launch/` 媒体目录）；官方 Release `pixel.zip` 1,113,529 B 的 SHA-256 与 SHA256SUMS 一致。**

**验真结论**（Track A，四维 **8.8 / 10** → PASS；雷达同时命中 `agents-coding`）
- 确定性探针：2,359★（核验时 2,374★）/ 198–199 fork / 0 issue，1 天，MIT，`hasTests: true`，`redFlags` 空；349 文件条目 / 237 源码（0.72）/ 1.9 MB 源码（Python 1.50 MB + GDScript 252 KB + GDShader 77 KB + JS 40 KB）；仓库 33.4 MB（`launch/` 宣传媒体占 31 MB）。
- 源码清点：**199 个 `.py` / 36,581 行**（`cli.py` 939、`fixes.py` 809、`stage.py` 669、`stage_paint.py` 457、`stage_motion.py` 452、`explain.py` 437、`install.py` 424、`pack_index.py` 409、`stage_field.py` 369、`godot.py` 363…）；Godot addon **8,192 行** `.gd/.gdshader`（`stage.gd` 1,315 行、`stage.gdshader` 125 行含 `interaction_map` 水位/雪堆梯度与 tonemap 逆运算）；`tests/` 99 个 `test_*.py`；`tools/` 17 个 `verify_*` 与 9 个 Godot 探针；`VERIFY.md` 17 KB 给出可复现重建 + `cmp` 字节一致的流程；仅依赖 `Pillow>=10`。
- 本机实跑：`doctor` → `Wet Pixels 0.2.0 | Core ready | Bundled runtime complete`；`import ghost.png` → `17 x 16 1 cels 100 ms`；`proof --scale 3` → 2,118 B PNG（彩色 + 剪影双视图，视觉核对通过）；`export --no-godot` → `sheets/ghost.png` + `actor.json`（pivot `[8,16]`、`source` 为源图 SHA-256）；`plan --cycle` → 24,000 ms 循环（`cloth` 角色、`stone` 地面、雨/雪/风/湿度 keys）；`stage --no-godot` → layout.png / paint.png / 1,200 ms 36 帧 GIF；`unittest discover` → **689 tests, 56.3 s**，1 failure + 8 errors 全部是缺 `launch/` 媒体导致。
- 扣分点：建仓 1 天、2 次提交、单组织；Godot 4.8 实时光照路径本机无 Godot 未端到端验证；README 宣传媒体偏重。
- 分项：震撼度与原创性 2.8/3、源码真实性与工程 2.8/3、可蒸馏 1.7/2、信噪比与活跃度 1.5/2。

**核心原理拆解**
1. **像素即智能对象**：`import` 把 PNG/ZIP/Aseprite/OpenRaster 解析成分层 `Drawing`（保留 pivot、每帧 ms、`contacts` 脚底接触、`sockets` 手持插槽）；`plan` 写成相对路径 + 源图哈希的 JSON 舞台计划（材质、地面、背景、24 s 昼夜 `keys: hour/rain/snow/wind/wet/cover/mist`），可复现、可进版本库。
2. **双路径输出**：`--no-godot` 纯 Python+Pillow 做 unlit 合成、sprite sheet 与 `actor.json`；`stage -o room` 编译成 Godot 4.8 工程，由 `stage.gdshader` 按颜料/表面属性贴图在 GPU 上重算法线、阴影、反弹光、倒影、天气，`interaction_map` 存水位/雪堆高度并用中心差分求坡度。
3. **把“修复”沉淀成库**：`fixes.py` 把滑步、轮廓抖动、视差断裂、雨穿屋顶、脚底基线被拖尾骗过等常见像素动画错误做成检测 + 修正命令；`proof/components/steady/style` 逐项验收。
4. **Agent 审美硬约束**：SKILL.md 要求先看项目现有美术再动手、每次改完把渲染图带回上下文对比、只在玩家会注意的地方花力气、把重复修复沉淀成项目级工具。

**为我所用（Actionable Distillation）**
- **最小试用（本机已验证）**：
  ```bash
  python3.10 -m venv .venv && . .venv/bin/activate && pip install Pillow
  export PYTHONPATH="$PWD/skills/pixel/scripts"
  python -B -m wet_pixels doctor
  python -B -m wet_pixels import skills/pixel/scripts/wet_pixels/screen/ghost.png --clip ghost -o build/ghost
  python -B -m wet_pixels proof build/ghost --scale 3 -o build/proof.png
  python -B -m wet_pixels export build/ghost --no-godot -o build/sheets
  python -B -m wet_pixels plan skills/pixel/scripts/wet_pixels/screen/ghost.png --cycle -o build/room.json
  python -B -m wet_pixels stage build/room.json --no-godot -o build/layout.png
  ```
  安装 Skill：把 Release 的 `pixel.zip` 解压进 `.claude/skills/` 或 `.agents/skills/`，然后 `/pixel 把幽灵以 3× 显示并导出 sprite sheet`。
- **帧数据契约照搬**：`actor.json` 的 `{clips:{name:{frames:[{rect,ms,at_ms,contacts,sockets}],pivot,loop,sheets}}, source:<sha256>}` 是干净、引擎无关的 2D 动画描述，任何导出器可用。
- **用“脚底接触”治滑步**：`contacts` 只在支撑期标脚、`footsteps` 与地面速度对齐，比调帧时长更治本。
- **可复现美术探针**：`verify_*.py` + `proof` 的组合（对齐、杂散像素、循环边界、首末帧）可直接套到任何 2D 资产流水线。

**已核实出处**
- https://github.com/DeadInternetStudios/wet-pixels （核验日期 2026-12-31；MIT）
- 关键文件：`skills/pixel/SKILL.md`、`skills/pixel/scripts/wet_pixels/{cli.py,stage.py,fixes.py,stage_paint.py,stage_motion.py}`、`skills/pixel/scripts/wet_pixels/addons/wet_pixels/{stage.gd,stage.gdshader}`、`tests/`、`tools/verify_*.py`、`VERIFY.md`
- 完整报告：[benchmarks/reports/2026-12-31-wet-pixels.md](../benchmarks/reports/2026-12-31-wet-pixels.md)

---

## 2026-12-30 · `KanghyuckMoon/slashfx` — 7 个材质数字生成整套剑挥砍特效：纯代码 ~12 图层软件渲染器，直接导出 Unity/Godot 透明序列帧

**一句话震撼点**：没有“火/水/闪电”开关——只写 `solidity / fluidity / energy / weight / sharpness / glow / turbulence` 7 个 0–1 特征和几组颜色，`Look::derive()` 就把它们连续映射成约 12 个图层（体表/碎片/线条/闪电/火焰/爪状水花/烟/火星/命中星环/地面光池…），4,594 行 Rust 软件渲染器**不用贴图、不进 Blender** 画出整段斩击并导出透明 flipbook；**本机直接用作者公开的 wasm 构建（1,216,376 B，零 import）在 Node 里渲染 `fire+spin`：320×180 预览 106–221 ms，肉眼可见环形火焰斩、火星与烟、地面光池与受光角色；16 帧 256×128 flipbook 8.8 s 生成，填充像素曲线 2→24,896→0（末帧为空），`info()` 自带 fps 13.839、物理尺寸 8.586×4.293 m、角色站位、命中帧 0.142 s。**

**验真结论**（Track A，四维 **8.5 / 10** → PASS）
- 确定性探针：141★ / 18 fork / 0 issue，5.8 天，MIT，`hasTests: true`，`redFlags` 空；56 文件 / 26 源码（0.46）/ 314,568 B（Rust 261 KB + JS 38 KB + C# 2.7 KB + GDScript 1.7 KB + Shader 3 KB）；单作者 `KanghyuckMoon` 3 次提交（12-24），无 Release。
- 源码：`src/` 18 个 `.rs` 共 4,594 行（`layers/` 10 个文件 2,755 行）；`tests/slash.rs` 87 行覆盖确定性、非法配置拒绝、trait→图层映射（fire→burn / lightning→bolts / water→claws）、5 条路径自检、边界透明/末帧为空/关键帧像素量、加色光 vs 遮挡玻璃合成；CI 跑 `clippy -D warnings` + `cargo test --release` + wasm 构建。
- 本机实跑：下载 `moonswork.stream/slash-lab/slashfx.wasm`（HTTP 200）并在 Node 实例化；预览 PNG 50–77 KB 视觉核对完成度高；`frame(256,128,4,4)` 取景 `k=1.7576, x=172.8573, y=193.6430`；`info()` JSON 含 `columns/rows/frames/fps/cell/metres/player/hit/hit_seconds/alpha: premultiplied`。
- 扣分点：无 Rust 工具链（rustup 下载超时）未从源码重建；单作者 3 提交后 5.7 天无更新、无预编译 CLI。
- 分项：震撼度与原创性 2.5/3、源码真实性与工程 2.8/3、可蒸馏 1.7/2、信噪比与活跃度 1.5/2。

**核心原理拆解**
1. **连续特征 → 图层权重**：`Look::derive()` 用规则把 7 个材质特征映射到 30+ 个派生量（`[layers]` 可逐项覆写）；“会发光且上浮的物质”自然烧起来、“重而流动的物质”碎成水花——新元素是改参数而不是加分支。
2. **双背景差分求预乘透明**：每帧先画黑底再画深灰底，两次之差得出背景透出量，玻璃、烟、纯加色光用同一规则得到正确 alpha。
3. **路径即数据**：`paths/*.toml` 是刀锋位置采样，可直接来自角色动画里的剑轨迹；相机随 burn/bolts/claws 自动拉远。
4. **可断言的视觉自检**：覆盖率、边界透明、末帧为空、关键帧像素数、加色/遮挡阈值都写进 `Report.faults`，CI 能直接抓退化。

**为我所用（Actionable Distillation）**
- **最小试用**：
  ```bash
  # 有 Rust 1.87+：
  git clone https://github.com/KanghyuckMoon/slashfx && cd slashfx
  cargo install --path . && slashfx flipbook --element fire --path spin --out my_slash
  # 无 Rust：直接开 https://moonswork.stream/slash-lab/ 拖滑块导出 zip
  ```
- **可抄的导出契约**：`flipbook.png` + `flipbook.json`（`columns/rows/frames/fps/cell/metres/player/hit/hit_seconds/alpha`），引擎侧不用猜格子/缩放/命中帧；Godot 关 `Process > Fix Alpha Border`、Unity 关 `Alpha Is Transparency` + NPO2 None + Max Size 调大 + 预乘 `One, OneMinusSrcAlpha`。
- **可抄的材质 DSL**：用少量连续特征 + 规则推导图层权重，替代为每种特效写死开关；配合 `serde(deny_unknown_fields)` + 自检报告，让 AI 生成的配置文件可被机器验收。
- **最小工程参考**：`web/wasm/src/lib.rs` 用 `room(n)`/`out()` 极简 C-ABI 把 Rust 渲染器暴露给浏览器，无 wasm-bindgen；适合“本地 CLI + 浏览器 playground 共用核心”的小工具。

**已核实出处**
- https://github.com/KanghyuckMoon/slashfx （核验日期 2026-12-30；MIT）
- 在线 playground：https://moonswork.stream/slash-lab/
- 关键文件：`src/element.rs`、`src/render.rs`、`src/layers/*.rs`、`tests/slash.rs`、`web/wasm/src/lib.rs`、`engines/{godot,unity}/`
- 完整报告：[benchmarks/reports/2026-12-30-slashfx.md](../benchmarks/reports/2026-12-30-slashfx.md)

---

## 2026-12-30 · `gokayfem/flux-topology-optimization` — 45 行 Metal kernel + 52 行 ObjC++ 桥把实时拓扑优化搬上 Apple Silicon：本机 10 个算例全过，1.7–2.7 s 一设计

**一句话震撼点**：给定板件轮廓、载荷和体积预算，SIMP 密度法 + 最优准则 OC 更新在 **45 行 Metal compute kernel** 里实时跑（刚度 x³、单元应变能、过滤灵敏度、simdgroup 归约二分体积乘子），CPU 只用 Accelerate 稀疏 Cholesky 解平衡方程，WebGL 2 把密度场重建成金属表面并叠加应力/位移云图，导出 STEP。**本机（Apple M5 Pro）编译 `core.mm` 后直接跑通 `tests.py`（载荷翻倍柔度比 4.0000、解析 vs 差分灵敏度相对误差 4.8e-6、8 种非法设计全拒）与 `test_stable.py`（10/10 阻尼算例 Settled，残差 2.3e-13–3.5e-12，柔度与 `stable.json` 一致）；单独计时 Wing rib 2.74 s / Drive spider 1.78 s / Spreader beam 1.69 s。**

**验真结论**（Track A，四维 **8.6 / 10** → PASS）
- 确定性探针：87★ / 4 fork / 0 issue，2.2 天，MIT，`hasTests: false`（根目录有 `tests.py`/`test_stable.py` 验证脚本），`redFlags` 空；117 文件 / 16 源码（0.14）/ 94 KB；单作者 `gokayfem`。
- 源码体量：`opt.metal` 45 行、`core.mm` 52 行、`solver.py` 107 行、`design.py` 60 行、`server.py` 101 行、`app.js` 391 行、`studio.glsl` 172 行、`profile2d.py` 34 行、`cad.py` 92 行（核心合计 1,569 行）；10 个算例含 STEP + JSON 报告 + 密度网格 + 三模式（sync/live/fields）与材料对比验证文件。
- 本机实跑：`clang++ … core.mm -framework Accelerate -framework Metal -o core.dylib` 成功（54,680 B arm64）；`tests.py` 输出 `doubled_C_ratio 3.9999992 / rotated_density_MAE 0.2635 / higher_budget_C 77.31 / analytic -7.371359 vs finite_difference -7.371394 / rejected 8`；`test_stable.py` 10/10 通过（6.6 s）。
- 扣分点：README 固定 Python 3.12 + numpy 2.5.5/scipy 1.18.1/cadquery 2.8.0，本机用 Python 3.9 arm64 + numpy 2.0.2 + scipy 1.13.1 跑通求解与验证，`cadquery` 未装故未跑 STEP 导入/校验/3D 复算；零密度初始化时会刷非致命 RuntimeWarning；单作者、仅 macOS Apple Silicon。
- 分项：震撼度与原创性 2.5/3、源码真实性与工程 2.8/3、可蒸馏 1.7/2、信噪比与活跃度 1.6/2。

**核心原理拆解**
1. **GPU 内循环 + CPU 稀疏求解分工**：`opt.metal` 四个 kernel 完成 `E=E_min+(1−E_min)x³`、`uᵀKe·u`、过滤半径灵敏度、OC 更新（28 次二分 + `exp2` 乘子，线程组 `simd_sum` 归约体积）；`core.mm` 把 Metal 编译与 Accelerate `SparseFactor/SparseSolve` 封成 C ABI。
2. **阻尼稳定步保体积**：`x ← x + relax·(x_prop − x)`，relax 从 18% 起每步 +0.35 pp 到 60%；停止判据仍看未阻尼提议变化，防止小步假收敛；测试断言单步最大变化 <0.03、体积分数精确、柔度差 <1e-4。
3. **三重验证**：每次求解检查平衡残差 `‖Ku−f‖/‖f‖<1e-5`；灵敏度解析 vs 中心差分；`reference=True` 走独立完整装配 + SuperLU 第二实现。
4. **可视化与工程闭环**：密度场经 WebGL 重建等值面并叠加应力/位移，`profile2d` 生成外轮廓，`cad.py` 用 cadquery 导出/校验 STEP。

**为我所用（Actionable Distillation）**
- **最小试用（本机已验证）**：
  ```bash
  git clone https://github.com/gokayfem/flux-topology-optimization.git && cd flux-topology-optimization
  python3.12 -m venv .venv && .venv/bin/python -m pip install -r requirements.txt
  .venv/bin/python tests.py && .venv/bin/python test_stable.py
  ./Fields.command
  ```
- **可抄的 GPU 全局约束写法**：`update` kernel 用 `simd_sum` + 线程组共享做二分全局标量约束（体积/预算），适合任何“局部更新 + 全局守恒”的 GPU 迭代。
- **Metal + Accelerate 最小桥**：`core.mm` 52 行演示 `newLibraryWithSource` 运行时编译 + 稀疏 Cholesky C ABI，可直接被 Python ctypes/Swift 调用。
- **验证脚本四件套**：残差硬门 + 解析/差分对照 + 独立第二实现 + 非法输入拒绝，写进 `tests.py` 是数值/物理/优化项目最便宜的防自欺保险。

**已核实出处**
- https://github.com/gokayfem/flux-topology-optimization （核验日期 2026-12-30；MIT）
- 关键文件：`opt.metal`、`core.mm`、`solver.py`、`design.py`、`tests.py`、`test_stable.py`、`GUIDE.md`、`stable.json`
- 完整报告：[benchmarks/reports/2026-12-30-flux-topology.md](../benchmarks/reports/2026-12-30-flux-topology.md)

---

## 2026-12-29 · `fournarin/claymation` — 纯代码 SDF 黏土 + 12 fps 停格与表面“boil”：给 three.js 和编码 Agent 的黏土动画工具包，本机 1.5 s 渲染出真正像橡皮泥的兔子

**一句话震撼点**：不用模型、不用视频 AI，每个形状都是代码：SDF 软体块相互融化 + 拇指压痕/工具痕迹 + 蜡质次表面材质 + 12 帧/秒“拍二”停格与每帧轻微重捏（boil）+ 微距移轴景深与暖色台灯，把 three.js 场景捏成一眼像手捏橡皮泥的桌面定格小片。**本机 npm 实装 `claymation@1.5.0` + `three@0.162.0`，照 README 写 20 行 SDF 兔子场景，`render.mjs bunny.js --still 0.5 --size 640x360` 用 1.5 s 产出 311 KB PNG——肉眼可见蜡质高光、凹凸与融合接缝、珠眼和柔和接触阴影；内置场景 `--loopcheck` 输出 `wrap 0.28 vs typical step 1.97 = 0.1x — loop closes`。**

**验真结论**（Track A，四维 **9.1 / 10** → PASS；Hacker News 2026-12-28 “Claymation with Three.js” 587 分补充线索）
- 确定性探针：942★ / 46 fork / 15 open issues，17.7 天（2026-12-11 建仓，12-28 仍在推送），MIT，`hasTests: true`，`redFlags` 空；315 文件 / 115 源码（0.37）/ 1.23 MB 源码（JS 1.05 MB + HTML 202 KB + TS 3 KB）；12 位贡献者（`fournarin` 158 + 11 位 1–2 次）；npm `claymation@1.5.0`（unpacked 395,090 B）。
- 本机实跑（macOS arm64 / Node 22）：`npm install claymation@1.5.0 three@0.162.0` 成功（50 包；`gl@10.0.0-rc.1` 预编译 binding 可用）；自写 `bunny.js`（SDF 椭球 + 胶囊双耳 `op.blend` 融化 + 珠子眼 + 红鼻 + `kit.hop/squash`）→ `still out/bunny.png (640x360) at 0.500 s in 1.5 s`，PNG 311,210 B，视觉核对确实有黏土蜡质高光/凹凸/柔影；内置 `clay-letters.js` `--loopcheck --seconds 2` 通过循环闭合。
- 源码/文档抽读：`SKILL.md` 16.5 KB（黏土感四要素、brief→scene→still+六姿态 sheet→自检→重渲染流程、检查清单）；`claykit.js` 81 KB、`claydoodle.js` 70 KB、`claytext.js` 32 KB、`claystage/createStage` 浏览器/无头共用、`clayexport` GLB/OBJ；8 个内置场景；`evals/README.md` 14.5 KB 公开 10 条 prompt 评测（3 good / 5 ok / 2 weak；3–21 分钟/场景），并诚实列出 5 个缺陷：`sd.cone` 实为锥形胶囊（底鼓包）、循环整帧边界重复/丢帧、首轮空地面、发光/火焰/光束缺指引、检查清单依赖 ImageMagick；自报仓库 `npm test` 28/28。
- 扣分点：未跑仓库级测试与浏览器 playground/MP4/GIF（本机无 ffmpeg）/GLB 导出/Agent Skill 端到端；作者已承认形状与循环边界缺陷；17.7 天仓、15 个 open issues。
- 分项：震撼度与原创性 3.0/3、源码真实性 2.7/3、可蒸馏 1.9/2、信噪比与活跃度 1.5/2。

**核心原理拆解**
1. **黏土感 = 形状 + 材质 + 时间 + 镜头**：SDF 平滑融合让块与块“融化”成一体，低频噪声做指压痕；哑光蜡质 + 只有珠子高光；12 fps 阶梯采样 + 每帧微扰打破 CG 顺滑；移轴景深与暖灯让模型显得手掌大小。
2. **场景即纯 ES 模块**：`meta + build({THREE, kit, scene, camera, aspect, headless})`，无下载模型/贴图；同一文件在浏览器 `mountStage` 与无头 `render.mjs` 共用同一舞台核心。
3. **可验证工序**：still + 六姿态 contact sheet → `--crop` 放大看接缝/眼睛 → `--loopcheck` 比较首尾帧与常规步进差 → `--stats` 查三角面/耗时预算。
4. **导出即资产**：`--glb/--obj` 带相机与停格关键帧进 Blender；`--clear` 透明背景直接做网页 hero；npm SDK 可嵌入任意前端。

**为我所用（Actionable Distillation）**
- **最小试用（本机已验证）**：
  ```bash
  npm install claymation@1.5.0 three@0.162.0
  # 场景目录放 {"type":"module"} 的 package.json，照 README 写 scene.js
  npx claymation scene.js --still 0.5 --size 640x360   # 1.5 s 出 PNG
  npx claymation scene.js --loopcheck --seconds 2       # 循环闭合检测
  npx claymation scene.js --mp4 --seconds 4 --fps 12    # 需 ffmpeg
  ```
- **嵌网页**：`import { mountStage } from 'claymation/mount'`，`mountStage({ scene, canvas })` 挂载实时黏土场景（约 210 KB 含 three.js）；`clear: true` 去纸背景。
- **给 Agent**：`npx skills add fournarin/claymation`，把 “brief → scene → still+sheet → 自检 → 重渲染” 写进生成式 3D 任务的验收闭环（先看再改，不盲出片）。
- **可迁移技巧**：SDF 融合 + 噪声压痕做“手作感”；停格动画用整数帧阶梯时间 + 稳定微扰；用「首尾帧差 vs 常规帧差」做循环闭合自动判定。

**已核实出处**
- https://github.com/fournarin/claymation （核验日期 2026-12-29；MIT；npm `claymation@1.5.0`）
- 在线 playground：https://fournarin.github.io/claymation/
- 完整报告：[benchmarks/reports/2026-12-29-claymation.md](../benchmarks/reports/2026-12-29-claymation.md)

---

## 2026-12-29 · `diffusionstudio/procedural-webgpu-vegitation`（Ravine）— 浏览器里实时飞入的程序化雨林瀑布：60 个 Rust + 41 个 WGSL，GPU 有限体积浅水方程 + 数千万面植被

**一句话震撼点**：Rust→WASM 在浏览器端程序化生成石灰岩悬崖、河床与整片雨林（岩体网格 1,097 万顶点、4 个叶片批次严格压在 WebGPU 256 MiB 缓冲保证内），GPU 用 **6.25 cm 网格有限体积浅水方程（dt=1/240、静水压力修正）**驱动越过崖口的水幕，另有 3D 流动模拟带动跌水潭气泡；可飞向崖口、跟水雾下坠、潜入潭底看气泡。**本机核对 `public/preview.webp` 1920×1080：雨林峡谷、苔藓岩壁、蕨类、细瀑入碧潭、前景沙滩落叶，完成度极高；`src/tests.rs` 21 个 `#[test]` 含自由射流抛物线落点、根系表面探测、泡沫沿河道、跨帧率稳定性与 naga 校验全部 WGSL。本机无 Rust 工具链未构建/实跑，在线 Demo 返回 403。**

**验真结论**（Track A，四维 **8.3 / 10** → PASS）
- 确定性探针：126★ / 9 fork / 0 issue，1.3 天，116 文件 / **104 源码（0.90）** / 1.25 MB 源码，MIT，`redFlags: ["weak-or-missing-description"]`（description 空）；Rust 60 个文件 833 KB + WGSL 41 个 431 KB + JS/HTML；2 张 10 MB golden PNG；单作者 `k9p5` 10 提交（12-26T15:45Z→12-27T17:52Z），无 Release。
- 源码抽读：`Cargo.toml` 运行时仅 `glam 0.30.10 + bytemuck 1.25`，wasm32 加 `wgpu 30.0.2 / wasm-bindgen =0.2.129 / web-sys`，dev 加 `naga 30.0.2`；`src/lib.rs` 生成流水线按 8%→71% 进度回调（Carving cliffs / Fracturing rock / Tracing streams / Growing canopy / Planting banks / Understory / Shaping riverbed / Growing forest / Shading），含 `spalls::fracture`、`seepage::drain`、`flora::Grove`、`deposits::Alluvium/occlude`；`src/water.rs` 水面预分配 386 万顶点 / 772 万索引、崖口急流加密到约 4 mm；`shaders/hydraulics.wgsl` 实现 bed/surface 纹理、`FlowMemory{ticks[2][112], spill[32]}`、`face()` 压力修正与 Rusanov 界面通量；`scene.wgsl` 85 KB、`compose.wgsl` 48 KB、`water.wgsl` 26 KB、`plunge.wgsl` 26 KB。
- 扣分点：本机无 `rustc/cargo/wasm-bindgen`，未构建、未跑 `cargo test`、未在浏览器实开 WebGPU；README 指向的在线 Demo（`ravine.diffusion-0070.chatgpt.site`）本机返回 Cloudflare 403；仓库 description 为空、README 仅 1 KB、1 位作者 1.3 天、无 Release。
- 分项：震撼度与原创性 2.8/3、源码真实性 2.7/3、可蒸馏 2.0/2、信噪比与活跃度 0.8/2。

**核心原理拆解**
1. **浅水方程当水的骨架**：GPU 存储纹理维护 6.25 cm 网格水面高程与速度，有限体积界面通量 + 静水压力修正保证静水平衡；泡沫/夹带作为附加标量随流平流，潭水与白色急流都从守恒量导出。
2. **地质→岩石细化→植被按支撑面生长**：先生成悬崖/河谷大网格，再细分/断裂/渗流；`Support` 查询最近表面与法线，根系/苔藓/蕨类/沙砾/沉积物按真实表面分布而非手摆。
3. **按 GPU 内存预算切批**：数千万顶点按 4 个叶片批次 + 独立水面组织，严格低于 WebGPU 保证的 256 MiB 单缓冲，CPU 生成分阶段回调进度。
4. **几何断言测试**：自由射流落点、泡沫/夹带遮罩跟随河道、撞树/游泳边界、跨帧率稳定、naga WGSL 解析都可纯数值回归，不依赖渲染器。

**为我所用（Actionable Distillation）**
- **最小试用（需 Rust + wasm-bindgen + 硬件 WebGPU 的 Chrome）**：
  ```sh
  rustup target add wasm32-unknown-unknown
  cargo install wasm-bindgen-cli --version 0.2.129 --locked
  npm start       # 构建并起 127.0.0.1:5173，或打开 target/Ravine.html
  npm test        # cargo test --release（含 validate_wgsl）
  ```
  （本机无 Rust 未实测，命令取自仓库 README 与 package.json。）
- **可抄技巧 1 · GPU 浅水有限体积**：`hydraulics.wgsl` 的 `fetch → conserved → flux → face` 可直接移植到任意 WebGPU 水面/液体场景；静水压力修正项是防水平面抖动关键。
- **可抄技巧 2 · 程序化场景分批预算 + 进度回调**：拆多个独立 mesh 批次并预留容量，严格小于 256 MiB；按阶段回报百分比驱动菜单/加载动画。
- **可抄技巧 3 · 物理不变量单测**：把轨迹落点、表面探测、跨帧率稳定做成纯数值 `#[test]`，WGSL 在测试期用 naga 解析，渲染代码之外也能在 CI 防回归。

**已核实出处**
- https://github.com/diffusionstudio/procedural-webgpu-vegitation （核验日期 2026-12-29；MIT）
- 关键文件：`src/lib.rs`、`src/tests.rs`、`src/water.rs`、`shaders/hydraulics.wgsl`、`shaders/scene.wgsl`、`Cargo.toml`
- 完整报告：[benchmarks/reports/2026-12-29-ravine.md](../benchmarks/reports/2026-12-29-ravine.md)

---

## 2026-12-28 · `EddizEge/nobody` — 零图片、零模型、零运行时库：单个 3.3 MB HTML 用 WebGPU 实时画出一个可以捏脸、泼水、从 8 岁拖到 90 岁的人

**一句话震撼点**：没有一张图片、没有 3D 扫描、没有音频文件、页面无任何运行时库——只有 TypeScript + WebGPU + Web Audio，Vite 构建成**单个 3.3 MB HTML**：31 个波长的 Kubelka-Munk 皮肤光学、GPU 上的软组织物理、逐根计算毛发、角膜折射、水/雪/风场与 8/24/58/90 岁融合全部由 112 个 WGSL 着色器实时算出。**本机类型检查与构建通过、单文件 3,354,618 B（gzip 2.49 MB）、行数复算 17,477/392 文件完全一致；隐藏窗口 WebGPU 实开已渲染出头部轮廓/眼部高光/进度条 22%。**

**验真结论**（Track A，四维 **9.3 / 10** → PASS）
- 确定性探针：70★ / 8 fork / 0 issue，1.0 天，440 文件 / **394 源码（0.96）** / 6 文档 / 6.75 MB，MIT，`redFlags` 空；源码 = TypeScript 5.17 MB + **WGSL 1.56 MB（112 个）**；`npm run count`：17,477 行 / 392 文件（`.wgsl` 5,626 / 112、`.ts` 11,643 / 276、`.css` 208 / 4）；仅 devDependencies（typescript 7、vite 8），运行时零库；单作者 `EddizEge` 3 次提交，无测试/Release。
- 本地实跑（Node 22，macOS arm64）：`npm ci` 成功；`npm run typecheck` 0 错；`npm run build` 产出 `dist/index.html` **3,354,618 B（gzip 2,490,610 B）**，与 README 宣称一致；`npm run count` 复算一致。用隐藏隔离窗口以 `file://` 打开产物两次（1280×800，各等 10 s 上限），均成功启动 WebGPU 计算并截到**暗背景头部轮廓、双眼高光、受光肩颈与皮肤噪点质感**，进度条 `eyes 20%~22%`（页面提示首访较慢、二次更快；隐藏窗口 10 s 上限内未等到完整人脸）。
- 源码抽读：`src/cizici/renk.ts` 真实包含 31 个波长（400–700 nm，步长 10 nm）的 `HBO2/HB/X/Y/D65` 数组与两层 Kubelka-Munk→线性 sRGB；`src/doku/ogrenci*.ts` 四个年龄表（各 ~300 KB，表头注明 12000 细纹 / 17196 斑点 / 小网格）；`src/fizik/coz.wgsl` 是真实顶点块下降求解器（节点质量/四面体邻接/23 肌肉 3×8 bit 驱动/接触与嘴唇场）；`src/kil/kil.wgsl` 为 12 字段/根发丝结构逐丝投影；`src/goz/isik.wgsl` 含角膜折射相关 180 项表；`src/kafes/kafa.ts` 注明 3 级细分与 4 年龄差表。README 单列 “What was measured” 坦承测量表来自 Gemini 生成的虚构肖像且测量脚本不公开、代码由 Claude Opus 5.6 编写。
- 扣分点：本地未跑完完整人脸（隐藏窗口 10 s 上限，仅到 22%）、无自动化测试；1 天新仓、单作者 3 提交；画质数据表不可复现；需 WebGPU + 9 存储缓冲/阶段 + Float16Array（Chrome 135+）。
- 分项：震撼度与原创性 3.0/3、源码真实性 2.9/3、可蒸馏 1.8/2、信噪比与活跃度 1.6/2。

**核心原理拆解**
1. **把“实时不可能”拆成可并行的 GPU 子系统**：控制网格 3 次细分 → 皮肤 31 波长颜色 + 毫米级次表面散射 → GPU 480 Hz 软组织求解 → 逐根发丝计算 → 每帧少量辐照度反弹；每块都是独立 compute shader，可单独降档/关闭。
2. **拓扑不变、只移顶点**：8/24/58/90 四个头共享同一网格与求解器（物理在 58 岁解算再迁移），所有附着物（皱纹/毛发/水膜）不脱离，年龄滑杆才拖得动。
3. **测量表替代贴图**：把 AI 生成肖像“量”成细纹/斑点/色网/位移/表情数值表，按真实毫米/波长单位直接算，单文件完全不需要任何图片。
4. **单 HTML + 首访渐进**：Vite 插件内联 worker 与 WGSL 进一个 HTML；首访多 worker 并行算并写入浏览器存储，弱机降低并发、中断两次后下次保守启动。

**为我所用（Actionable Distillation）**
- **最小试用（本机已验证）**：
  ```bash
  git clone https://github.com/EddizEge/nobody.git && cd nobody
  npm ci && npm run typecheck && npm run build   # dist/index.html 单文件
  # 用支持 WebGPU 的 Chrome/Edge 打开（https 或 file:// 均可）
  ```
- **技巧 1 · 数值表代替贴图**：把测量/生成结果压缩为数值表随代码分发，以物理单位实时计算，省体积也绕开图片版权与加载。
- **技巧 2 · 母状态求解 + 位移插值**：多变体（年龄/款式/体型）共用拓扑与求解器，只插值位移表，稳定又便宜。
- **技巧 3 · 重计算 UX**：阶段进度（eyes/skin/hair…）+ 按硬件探测降并发 + 结果缓存 + 中断后保守启动。
- **技巧 4 · 单 HTML 打包**：自写 Vite 插件把 worker 入口与 shader 以字符串/Blob 内联，产出可单文件分发的 WebGPU Demo。

**已核实出处**
- https://github.com/EddizEge/nobody （核验日期 2026-12-28；MIT）
- 在线 Demo：https://lab.edizegemercan.com/play/nobody/
- 本机验证：`npm ci` / `typecheck` / `build`（dist/index.html 3,354,618 B）/ `count`（17,477 行 / 392 文件）/ 隐藏窗口 WebGPU 首屏截图（eyes 20–22%）；完整报告见 [reports/2026-12-28-nobody.md](../benchmarks/reports/2026-12-28-nobody.md)

---

## 2026-12-28 · `mysteropodes/nemo-for-blender` — 124,815 行 Python 把 After Effects 搬进 Blender：表达式一次算完烘成原生 driver，存盘离开扩展也能播

**一句话震撼点**：不只是给 Blender 套个 AE 皮肤——合成/图层时间线/表达式/100+ 效果/2D 手绘动画/遮罩/文本动画/3D 场景进 comp/Figma 与 PSD 导入/Rive 导出全部落地（`nemo_kit/` 662 个 `.py` / **124,815 行** + 437 个测试脚本 + QuickJS-ng/JavaScriptCore 表达式引擎），并坚持“存盘后没有扩展也能渲染”的原生数据原则。**本机全量语法编译与三项静态门禁（未定义名/复杂度门禁/翻译占位符）全过；本机 Blender 4.5.9 低于扩展要求 5.2，未在 Blender 内实跑。**

**验真结论**（Track A，四维 **8.7 / 10** → PASS）
- 确定性探针：178★ / 8 fork / 0 issue，4.6 天，1,737 文件 / 1,161 源码（0.67）/ 379 文档 / 11.67 MB 源码，GPL-3.0-or-later，`hasTests: true`，`redFlags` 空；`nemo_kit/` 971 文件 / 14.18 MB；`tests/` 456 文件（437 个 `.py`，`tests/liste.txt` 637 项）；`nemo_kit/moteurs/lecteur_rive_macos_arm64.dylib` 为真实 Mach-O；`blender_manifest.toml`：`nemo_kit` v0.8.5、`blender_version_min = 5.2.0`。
- 贡献者 4 位（`mysteropodes` 208、`claude` 46、`salahhim` 7、`gasdyueer` 1）；v0.8.0 → v0.8.5 共 5 个 Release/4 天；CI `.github/workflows/systemes.yml`：Linux/Windows/Win-arm64 构建 QuickJS 轮子与 Rive 读取器 → 打 zip → Blender 5.3.1 在 Ubuntu/Windows 分 8 片跑全部测试。
- 本机实跑（macOS arm64 / Python 3）：codeload 全量 tarball（1,737 文件）解压；`python3 -m compileall -q nemo_kit moteur langues outils` 退出 0；`tests/noms.py` 0 未定义名；`outils/limites.py` “Rien n'a empiré”；`outils/mots_pieges.py` 0。
- 源码抽读：`nemo_kit/exprs.py`（表达式整段 compo 一次算完，写入逐帧原生 driver，按依赖指纹重算）；`nemo_kit/js.py` + `moteur/nemo_js.c`（Mac 走系统 JavaScriptCore，Win/Linux 走 QuickJS-ng 轮子，`JSC_usePollingTraps`/`tick` 中断死循环）；`export_rive_formes.py` 真实解析 SVG path 并生成 Rive；`docs/MODULES.md` 689 行 661 条逐文件说明；`CHANGELOG.md` v0.8.5 列出 3D 场景做图层、Figma 链接导入、平滑慢动作、21 种文字动画、18 个效果、3D 复制器、Kitsu 集成、17 种手绘笔刷等。
- 扣分点：本机 Blender 4.5.9 < 5.2 且无 ffmpeg，Blender 内运行时测试未实跑；4.6 天新仓、主作者单点；仓库 42 MB 含大量演示媒体；代码/注释为法语。
- 分项：震撼度与原创性 2.6/3、源码真实性 2.7/3、可蒸馏 1.8/2、信噪比与活跃度 1.6/2。

**核心原理拆解**
1. **原生数据优先**：comp=Blender 场景、layer=对象、folder=带隐藏控制对象的集合；动画全落成原生曲线/节点/约束/driver，文件脱离扩展仍可播放/渲染，卸载扩展不回滚工程。
2. **JS 表达式“一次算完、烘焙为 driver”**：JavaScriptCore/QuickJS 一次求值整段 compo 所有帧并写入原生关键帧，播放只插值、渲染与分享不依赖 JS 引擎。
3. **内部名与界面语言解耦**：存盘属性/节点/字段名永远是法语常量，法/英/中界面由字典生成并做占位符校验，旧名字有兼容映射（`ancien_nom.py`）。
4. **效果即原生节点 + `fx<编号>_<设置>` 属性**：参数直接挂在对象上，效果节点读取；动画、复制、预合成、撤销全复用 Blender 自身系统。

**为我所用（Actionable Distillation）**
- **最小试用（需 Blender 5.2+；静态检查本机已验证）**：
  ```bash
  git clone https://github.com/mysteropodes/nemo-for-blender.git && cd nemo-for-blender
  python3 tests/noms.py && python3 outils/limites.py && python3 outils/mots_pieges.py
  python3 langues/anglais.py && blender --command extension build --source-dir nemo_kit --output-dir dist
  ```
- **模式 1 · 重计算一次，持久化为宿主原生数据**：脚本/表达式驱动宿主软件时，预计算整段结果固化成原生关键帧/driver，离线可编辑、零解释器开销。
- **模式 2 · 内部键稳定常量 + UI 全走字典**：翻译只改显示层，带占位符一致性校验，改名保留旧键映射。
- **模式 3 · 小 C 桥 + 超时中断嵌脚本引擎**：UTF-8 过边界、`tick` 时间片中止死循环，Mac 用系统 JS 引擎、Win/Linux 用随包 QuickJS。
- **模式 4 · 把复杂度门禁写进 CI**：每个文件体量/复杂度“只准变好”，配合 8 分片真实宿主测试，适合 AI 高频提交的大型插件仓。

**已核实出处**
- https://github.com/mysteropodes/nemo-for-blender （核验日期 2026-12-28；GPL-3.0-or-later；v0.8.5）
- 本机验证：codeload 全量拉取（1,737 文件）；`compileall` 退出 0；`tests/noms.py` / `outils/limites.py` / `outils/mots_pieges.py` 全过；完整报告见 [reports/2026-12-28-nemo-kit.md](../benchmarks/reports/2026-12-28-nemo-kit.md)

---

## 2026-12-28 · `ZSeven-W/op-nova` — 一句话设计 → 调本机多种 AI CLI 生成素材 → F5 立刻试玩 → 打包到 Win/Linux/Android/Web/微信：Rust 写的 AI 原生游戏引擎

**一句话震撼点**：把“AI 做游戏”做成完整闭环的 Rust 引擎：GUI 编辑器、CLI 与 16 个 MCP 工具读写同一份项目（`plan.json` + QuickJS 游戏脚本 + 关卡 JSON），可按任务把策划/生图/建模/战斗脚本路由给本机 Codex、Claude Code、OpenCode 等不同 CLI 并设失败回退；AI 生成的脚本要校验并点击“应用”才转正，打包前可自动通关测试与双分辨率取帧验收。公开 Godot 24 类能力差距表和可复跑离屏基准（1,024 个移动矩形离屏读回 **1,027.4 FPS vs Godot 533.5，约 1.93×**）。**本机无 Rust 且发行版下载受限，未构建/未实跑。**

**验真结论**（Track A，四维 **8.0 / 10** → PASS）
- 确定性探针：86★ / 17 fork / 0 issue，4.9 天，273 文件 / 133 源码（0.49）/ 87 文档 / 1.24 MB 源码，MIT，`redFlags` 空；探针未识别测试但源码内 **65 处 `#[test]`**；`src/` **69 个 `.rs` / 24,367 行** + `native/` 多端播放器模板（C/Java/Swift/JS）+ Python 检查脚本；Cargo 依赖 `.deps/op/...`（由 `scripts/prepare.sh` 锁定上游 OP Studio 与 Jian UI 提交拉取，不在本仓）。
- 贡献者 3 位（`Kayshen-X` 29、`finiking` 1、`xdgf558` 1），31 次提交；5 个 Release（v0.1.1 → **v0.3.1**，macOS/Windows/Linux 编辑器 + 源码包 + `SHA256SUMS`）；CI 覆盖模板离线检查、Win32 播放器自测、Linux/Win 播放器编译、三端编辑器构建、Chrome 回放战斗与微信页面逻辑。
- 文档抽读：`docs/godot-coverage.md` 按 Godot 24 大类逐项写清能力与缺口（无刚体关节、无通用音频接口、无用户着色器、无多人等）；`benchmarks/field/README.md` 给出可复跑脚本与三轮采样、逐帧 RGB 校验、长测数据（P95 1.391 vs 2.526 ms、物理内存 75.6 vs 244.0 MiB），并明确窄口径不可外推；`docs/scheduling.md` 写清模型路由只检测本机工具与登录状态、不存凭据、点击确认才消耗额度、敏感项目可停用服务。
- 扣分点：核心渲染/UI 在上游仓库、本仓不含；本机无 Rust 未构建，Release 二进制经 API 下载约 6.6/39.3 MB 超时未完成；单主作者、4.9 天新仓、48 MB 仓库以截图/示例资产为主。
- 分项：震撼度与原创性 2.3/3、源码真实性 2.4/3、可蒸馏 1.7/2、信噪比与活跃度 1.6/2。

**核心原理拆解**
1. **一份项目，三种入口**：GUI / CLI / 16 个 MCP 工具操作同一目录；AI 产物先入草稿，校验通过且人点“应用”后才写正式关卡，兼顾自动化与可控。
2. **任务级模型路由**：策划/提示词/图像/3D/战斗脚本各有优先列表，可指定不同本机 CLI/模型，失败顺延、可关自动补位；配置只存路由不存凭据。
3. **自我验收再导出**：打包前自动通关测试、双分辨率取帧、生成评审意见与回放记录；脚本在 QuickJS 受限绘制接口内运行。
4. **可执行基准 + 差距表**：拆解脚本准备/绘制读回耗时，公开可复跑脚本与原始汇总，并把与 Godot 的差距逐项公开，不把“AI 能写”混同“引擎能做”。

**为我所用（Actionable Distillation）**
- **最小试用（需 Rust ≥ 1.94；本机未构建）**：
  ```bash
  git clone https://github.com/ZSeven-W/op-nova.git && cd op-nova
  scripts/prepare.sh && cargo test --release --locked
  op-nova --project <目录> demo 3D
  op-nova --project <目录> package '{"target":"web"}'
  ```
- **模式 1 · 项目目录即协议**：玩法、脚本、关卡、构建产物同目录，GUI/CLI/MCP 共用；AI 产物先进草稿再人工提升。
- **模式 2 · 任务级模型路由 + 失败回退**：每类任务独立有序候选与“自动补位”开关，配置不落凭据。
- **模式 3 · 打包前自动验收**：通关脚本 + 多分辨率取帧 + 评审意见，让“可玩”变成机器可复核。
- **模式 4 · 窄口径基准写清边界**：公开测试场景、脚本与原始数据，同时在文档写明不能外推到什么。

**已核实出处**
- https://github.com/ZSeven-W/op-nova （核验日期 2026-12-28；MIT；v0.3.1）
- 本机核实：codeload 全量源码 tarball（43.9 MB）、`Cargo.toml`/`src/` 69 `.rs` 24,367 行、CI 配置、Release 元数据；完整报告见 [reports/2026-12-28-op-nova.md](../benchmarks/reports/2026-12-28-op-nova.md)

---

## 2026-12-27 · `LegoFighter/pixelart-studio-engine` — 没有内置模型的像素游戏引擎：编码 AI 用 MCP 写 Lua，引擎沙箱跑起来并让 Agent 自己「截图试玩」

**一句话震撼点**：一个「不内置任何模型、不收 API Key」的像素游戏引擎——你的编码 AI（Claude / Codex / Cursor 等 MCP 客户端）用 Lua 写游戏，引擎用**改了计数器的 vendored Lua 5.4 沙箱**运行（每次 `init/update/draw` 限 1 亿次循环与函数调用、256 MB 内存），再通过本地 MCP 的 `shot`（无窗口出图）、`play`（Agent 自己按键试玩并生成小影片）、`look/listen` 回传画面与声音，最后打包 Linux / Windows / Web。**本机 Node 实跑仓内提交的 Web 播放器 wasm：5 个一致性脚本全过——精灵逐像素、音乐/音效/16 个提示音与桌面端逐样本一致。**

**验真结论**（Track A，四维 **8.7 / 10** → PASS）
- 确定性探针：141★ / 12 fork / 0 issue，1.5 天，901 文件 / 402 源码（0.45）/ 312 文档 / 4.24 MB，**The Unlicense**，`redFlags` 空，`hasTests: true`；**182 个 `.rs` / 3.70 MB** 分 13 个 crate（`pxs-editor` 1.46 MB / 43 文件、`pxs-runtime` 1.22 MB / 66 文件、`pxs-deck`、`pxs-export`、`pxs-model`…）+ 111 个 `.lua` / 288 KB + **177 个测试文件 / 1.00 MB**；关键文件 `crates/pxs-editor/src/mcp.rs` 4,074 行、`crates/pxs-runtime/src/gfx.rs` 2,623 行、`guard.rs` 131 行、`docs/lua.md` 133 KB、`ARCHITECTURE.md` 23 KB；单作者 `LegoFighter` 11 次提交。
- 本地实跑（Node 22，macOS arm64）：拉取 `crates/pxs-export/web/`（`pxs_web.wasm` 2.89 MB + `pxs_web.simd.wasm` 2.88 MB + `pxs-web.js` / `glide.js`）与 `crates/pxs-web/check-*.mjs`：`check-keys`（Shift+斜杠状态机/按键名/滚轮/手柄）通过；`check-sprites` 在 Node 里实例化标量与 SIMD 两个 wasm，跑内置双精灵测试并**逐像素**比对 `ff8000ff` 帧点阵、镜像方向、1×1 绿点，两构建字节一致；`check-music`（victory 840,000 + medley 529,200 样本，播放器内存 17.2 MB）、`check-held`（8 音效 4 声道）、`check-cues`（16 个提示音）均与桌面端参考**逐样本一致**。
- 源码/文档抽读：`ARCHITECTURE.md` 定义 crate 硬规则（`pxs-runtime`/`pxs-player` 不得依赖 `pxs-api`/`pxs-export`/`pxs-editor`/`pxs-book`，由 `scripts/check-deps.sh` 检查）；固定 1/60 s 步长（累加器最多补 6 步，按键按步清空不按帧清空）；Lua 沙箱去掉 `os/io/debug/package/load*`，预算直接做进 `vendor/lua-src` 的循环/调用计数（不用逐指令 count hook），`guard.lua` 拦在 `pcall`/协程前；本地 MCP 只听 127.0.0.1 + 每次启动新 token + 拒绝带 `Origin` 请求 + 校验 `Host`；17 个工具（`guide/rules/game/design/read/write/run/shot/play/log/look/listen/examples/example/compare_game/feedback/itch`）；写文件前校验「Agent 上次看到的版本」，他人改过就拒绝并给出差异行；外部内容标为「数据不是指令」；CI 在 ubuntu-24.04 跑 `cargo test --workspace --locked` 并用 emsdk 重建 wasm 复跑校验。
- 扣分点：本机无 Rust 工具链（需 ≥ 1.95），未构建桌面 app、未跑 workspace 测试；桌面端 Linux 优先、macOS 构建脚本作者未跑过；0.1.0-alpha、1.5 天新仓、单作者、0 issue；背后是带账号的 pixelart.studio 平台。
- 分项：震撼度 2.7/3、源码真实性 2.8/3、可蒸馏 1.8/2、信噪比与活跃度 1.4/2。

**核心原理拆解**
1. **Agent 的眼睛和手都在引擎里**：`shot` 无窗口运行出图、`play` 把按键交给运行时并回放成小影片、`look/listen` 回传制作者所见所闻；MCP 只做本地桥接（127.0.0.1 + 轮换 token + 拒 `Origin` + 校验 `Host` 防 DNS 重绑定）。
2. **写前版本校验**：记录 Agent 上次读到的每个文件版本，人类或他人改过就拒绝写入并返回差异行——人类和 AI 同改一个游戏不会静默覆盖。
3. **不信任游戏代码的 Lua 沙箱**：预算做进 vendored 解释器的循环/调用计数（比逐指令 hook 便宜一个数量级），`guard.lua` 拦截 `pcall`/协程防吞停止信号；超限后整局停掉、宿主继续。
4. **确定性 + 软件渲染 = 哪里都一样**：固定 1/60 步长、按步清输入、软件光栅、整数倍缩放，Web/桌面/导出包逐像素一致，测试可直接用像素与音频样本做硬断言。

**为我所用（Actionable Distillation）**
- **最小试用（无需编译，本机已验证）**：
  ```sh
  git clone --depth 1 https://github.com/LegoFighter/pixelart-studio-engine.git
  cd pixelart-studio-engine
  for c in crates/pxs-web/check-*.mjs; do node "$c" || break; done   # 5/5 通过
  # 桌面端（Rust ≥ 1.95 + C 编译器；Linux 需 ALSA 头文件）
  cargo run --release -p pxs-player -- examples/sample-game
  ```
- **可直接搬的 4 个模式**：① 给 Agent 的图形/游戏工作流加 `shot`（无窗口出图）+ `play`（脚本化试玩并回传画面）；② 写文件前核对 Agent 上次看到的版本，冲突即拒绝并给 diff；③ 把资源预算做进解释器计数器而不是逐指令 hook，并在 `pcall`/协程入口拦截；④ 本地 MCP 安全四件套（127.0.0.1、轮换 token、拒 `Origin`、校验 `Host`）+ 外部内容标「数据不是指令」。

**已核实出处**
- https://github.com/LegoFighter/pixelart-studio-engine （核验日期 2026-12-27；The Unlicense；0.1.0-alpha）
- 关键文件：`ARCHITECTURE.md`、`docs/lua.md`、`crates/pxs-editor/src/mcp.rs`、`crates/pxs-runtime/src/{gfx.rs,guard.rs}`、`crates/pxs-web/check-*.mjs`、`.github/workflows/checks.yml`
- Hacker News：https://news.ycombinator.com/item?id=51059526
- 完整报告：[benchmarks/reports/2026-12-27-pixelart-studio-engine.md](../benchmarks/reports/2026-12-27-pixelart-studio-engine.md)

---

## 2026-12-27 · `UverseLabs/crater` — 精确谓词网格布尔：闭合输入无需调容差就得到闭合流形，同一套 API 跑 CPU / wgpu / 浏览器 WebGPU

**一句话震撼点**：用自写精确谓词（BigInt、Simulation of Simplicity 射线奇偶、受约束三角化）做三角网格并/差/交：**闭合且不自交的输入不靠任何容差就得到闭合、一致定向的边流形输出**（构造顶点只向 `f32` 舍入一次，绝不悄悄退回体素）；同一库覆盖 CPU、wgpu（Metal/Vulkan/DX12）与浏览器 WebGPU，带修复/简化/重网格/切片/射线/最近点/距离场/ICP/凸包等 40+ 操作与公开的「赢/输对照表」。**本机无 Rust 工具链未实跑；crates.io `crater-mesh` 1.0.0 已发布、官网与 WASM 工作台在线、4,085 行精确表面布尔与 224 个测试文件已抽读核实。**

**验真结论**（Track A，四维 **8.4 / 10** → PASS）
- 确定性探针：68★ / 7 fork / 0 issue，4.3 天，1,886 文件 / 1,235 源码（0.65）/ 304 文档 / 22.6 MB，MIT，`redFlags` 空，`hasTests: true`；598 个 `.rs` / **16.34 MB**（`crates/crater/src/` 249 文件 / 10.40 MB）、141 个 WGSL（1.53 MB）、C++ 基准适配器 925 KB、**224 个测试文件**；crates.io `crater-mesh` 1.0.0（2026-12-23T14:41Z，48 次下载）；官网 https://crater.uverse.dev HTTP 200；单作者 `YanDevDe` 41 次提交，CHANGELOG 记录 0.9.0 起从 PolyForm Noncommercial 改为 MIT（含历史提交）。
- 源码抽读：`docs/architecture.md` 写清 5 步布尔（Prepare 校验 + 内容哈希缓存 BVH → Find contacts 双 BVH，GPU 可多报不可少报 → Cut 精确谓词判定 + 局部三角化 → Keep or drop 内外分类 → Assemble 缝合，构造点只舍入一次）；`crates/crater/src/exact_surface.rs` **4,085 行**，自写 `exact::big::BigInt`、`exact::implicit::Point/orient2d_points`、`exact::ray::{Displacement,RayQuery}`、`exact::triangulate`、`exact::tritri::intersect`；依赖克制对口（`robust` 精确谓词、`spade` 约束 Delaunay、`rayon`、可选 `wgpu`，`--no-default-features` 纯 CPU）。
- 基准（作者 Windows 11 / RTX 4090 自报）：布尔 12.8 ms vs MeshLib 56.3 ms（4.4×）、清理 1.08 ms vs 103 ms、简化 267 ms vs Trueform 722 ms、分割 3.31 ms vs 38 ms、距离场 16.6 ms vs 236 ms、ICP 5.95 ms vs 34.7 ms；宣称 40/40 项最大输入领先，同时主动列出输给 Trueform/MeshLib 的操作（表面拟合简化、重网格、网格间距离、表面重建等）并邀请反例。
- 扣分点：本机无 cargo 未实跑布尔/测试；CI 只跑 `cargo check` + 文档测试 + `cargo package`，完整测试套件不在 CI；4.3 天单作者仓、0 issue；87.8 MB 仓库里基准模型资产 40.7 MB；README 含赞助档位与捐赠链接。
- 分项：震撼度 2.7/3、源码真实性 2.5/3、可蒸馏 1.8/2、信噪比与活跃度 1.4/2。

**核心原理拆解**
1. **精确谓词决定拓扑，近似只决定度量**：是否相交、切点在哪、内外分类全部用输入 f32 坐标上的精确谓词；近似坐标只在多个合法三角剖分之间择优，永不影响拓扑。
2. **构造顶点只舍入一次**：精确构造新顶点后正确舍入到 `f32` 一次，避免误差累积；输出保证闭合（仅可能残留零面积三角形，并在 `is_closed_oriented` 契约里明说）。
3. **内容寻址 BVH + GPU 只做保守筛选**：BVH 按网格内容哈希缓存，移动物体不重建；GPU 只负责「可能接触」的候选三角形对，精确判定回 CPU 参考实现，GPU 与 CPU 结果逐位比对。
4. **不悄悄降级**：体素/场法只作为显式 `BooleanAlgorithm::Field`；无法认证的退化情形直接报错而非猜测。

**为我所用（Actionable Distillation）**
- **最小试用（需 Rust ≥ 1.93；本机未跑，按 README 示例）**：
  ```sh
  cargo add crater-mesh                  # 纯 CPU：cargo add crater-mesh --no-default-features
  cargo run --release -p crater-mesh --example boolean       # cube(2.0) - uv_sphere(1.2, 96, 48) → STL
  cargo run --release -p crater-mesh --example gpu_boolean   # CPU vs GPU 百万三角形切割
  ```
  ```rust
  let result = Engine::default().boolean(
      &primitives::cube(2.0)?, &primitives::uv_sphere(1.2, 96, 48)?,
      BooleanRequest { operation: BooleanOperation::Difference, ..Default::default() })?;
  assert!(result.mesh.topology_report().is_closed_oriented());
  ```
- **可直接搬的 4 个模式**：① 几何/布尔/CAD 工具把组合决策交给精确谓词，近似只做择优；② 构造点精确计算后只舍入一次，并把「允许少量零面积三角形」写进输出契约；③ GPU 保守筛选 + CPU 参考裁决 + 两路逐位比对；④ 基准公开自己输掉的项与倍数并邀请反例。

**已核实出处**
- https://github.com/UverseLabs/crater （核验日期 2026-12-27；MIT；v1.0.0）
- crates.io：https://crates.io/crates/crater-mesh ；官网：https://crater.uverse.dev
- 关键文件：`README.md`、`docs/architecture.md`、`CHANGELOG.md`、`crates/crater/src/{lib.rs,exact_surface.rs}`、`crates/crater/Cargo.toml`、`.github/workflows/ci.yml`
- 完整报告：[benchmarks/reports/2026-12-27-crater.md](../benchmarks/reports/2026-12-27-crater.md)

---

## 2026-12-26 · `anomalyco/bloodshot` — 用 Blood 写整座影视工作室：每一帧都是时间戳的纯函数，CPU 先验到 CLEAN 再上 Metal 路径追踪

**一句话震撼点**：3D 建模、OpenPBR 路径追踪、流体/烟火/碎裂/毛发模拟、2D 动效、合成、剪辑与 BS.1770 声音母带全塞进同一门语言、同一份代码；**影片是 `u64 纳秒 → 一帧` 的纯函数**，滚动快门用 `begin_shutter(open, close, trace)` 在快门区间采样，所以任意帧可单独渲染、可倒放、可分片到多机且像素逐字节一致。**本机用官方 macOS arm64 发行版实测：路径追踪静帧 0.95 s 出 1920×1080 PNG（两次渲染 SHA-256 完全相同），2D 成片 150 帧 1080p60 在 2.8 s 内导出，CPU 预检 120/150 帧 `CLEAN`。**

**验真结论**（Track A，四维 **9.0 / 10** → PASS）
- 确定性探针：427→428★ / 14 fork / 6 open issues，1.0 天，1,512 文件 / 386 源码（0.26）/ 71 文档 / 4.47 MB（ObjC 1.55 + C 1.49 + C++ 1.19 MB + Shell 107 KB…），MIT，`redFlags` 空；源码包清点 **780 个 `.blood` 文件 / 253,463 行** + 原生宿主 **31,630 行** + `src/host/tests/` **111 个测试文件**，全仓 **0 个 `.py`**（`AGENTS.md` 明令 only Blood）；2 位贡献者（`kitlangton` 10、`thdxr` 7）；Blood 0.0.23 钉死在 `scripts/BLOOD_SHA`。
- 发行版本地实测：`bloodshot-0.1.1-macos-arm64.tar.gz`（6,846,324 B）SHA-256 `e75da3d3…c9486` 与 Release API `digest` 一致，解压单文件 14.25 MB；`probe` 输出真实引擎约束（每帧 4,096 tris/quads/strokes、3D `maps=2048 / map_dim=16384 / sdf_cells=4,194,304` 等）；`demo celadon --still cup.png --at f57` → 1920×1080 RGBA PNG 2.39 MB（`wrote at 00:00.950`），肉眼可见青瓷釉面高光、杯口倒角与景深；再渲 `cup2.png` 哈希同为 `a3f5f33d…3084`；`demo copper_relay --still relay.png --at f92` → 1920×1080 2.85 MB（1.53 s）；`demo copper_relay -o relay.mp4` → 150 帧 1080p60、53.4 fps、2.805 s、782 KB MP4；`--lint`：celadon `CLEAN (120 frames, 0 findings, 3 ms)`、copper_relay `CLEAN (150 frames, 0 findings, 44 ms)`；`--strip` 6 帧接触印样 2.78 MB；`--params` 列出 `lift / key_x / key_width / glaze` 可 `--set`。
- 架构抽读：`ARCHITECTURE.md`（41 KB）写清 5 批编译期 DAG `core < scene < verify < host < leaf` 与帧管线 `Scene.draw → eval_scene_frame_into（CPU 零热分配）→ pkg/ui Metal 宿主（无 CPU 回读）→ 后处理（路径追踪 / ShaderStamp / LayerComp…）→ 编码`；`celadon.blood` 160 行（32 点旋转体 × 144 段、OpenPBR 釉面、`FilmParams` 强类型参数、`Trace3D { spp: 48, bounces: 5, denoise_passes: 3 }`）；`skills/bloodshot/SKILL.md` 给 Agent 的流程是 `catalog → verify 到 CLEAN → --set 调参看静帧/裁剪 → render → qa`；`AGENTS.md` 门禁：DAG、引擎文件 < 750 行、原生 `.m/.c` `-Werror` 且只导出 `bloodshot_*`、lint 零警告、测试 hermetic。
- 扣分点：仅本机跑了官方发行版与两部内置演示片，未装 Blood 0.0.23 工具链从源码构建，也未跑全部 111 个测试文件；建仓 1 天、0.1.x 明示无向后兼容、2 位贡献者、32 MB 仓库（`codeFileRatio` 0.26）。
- 分项：震撼度 2.8/3、源码真实性 2.7/3、可蒸馏 1.9/2、信噪比与活跃度 1.6/2。

**核心原理拆解**
1. **帧是纯函数**：`Scene.draw(t_ns)` 不读时钟/磁盘/上一帧，随机性来自显式种子，滚动快门在区间采样——于是可重放、可并行、可断点续渲，本机两次渲染逐字节一致。
2. **先 CPU 校验、后 GPU 成像**：`--lint/verify` 毫秒级检查构图、运动、对比度、闪烁与音频门限（本机 3 ms / 44 ms）；`--pick` 读像素、`--dump-layout` 出 JSON、`measure` 做 SSIM/ΔE，让看不到听不到的 Agent 用数字闭环。
3. **画面与声音共用一条节拍时钟**：`BeatGrid(120 BPM)` 的同一 `beat_ns` 同时驱动 2D 关键帧与音频事件，从源头消灭音画漂移。
4. **类型化参数 + 编译期 DAG**：`FilmParams` 把可调项声明成带范围/域的强类型字段，运行时 `--set` 不重编译；5 批 DAG + 750 行文件上限 + 原生符号约束让 25 万行代码可被多个 Agent 并行修改。

**为我所用（Actionable Distillation）**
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
- **可直接搬的 4 个模式**：① 把渲染/导出/截图定义成 `t -> frame` 纯函数 + 显式 seed/输入哈希，天然可重放、并行、续渲；② 廉价 CPU 预检门拿到 `CLEAN` 再进昂贵 GPU 渲染，并给 Agent 提供 `--pick`、`--dump-layout --json`、`--measure` 机器可读读数；③ `BeatGrid(bpm)` 让动画与音频挂在同一 `beat_ns`；④ 参数声明成带范围/默认值/域的类型化 schema，支持运行时 `--set` 与 `--params` 打印。

**已核实出处**
- https://github.com/anomalyco/bloodshot （核验日期 2026-12-26；MIT；Blood 0.0.23）
- 关键文件：`README.md`、`ARCHITECTURE.md`、`AGENTS.md`、`skills/bloodshot/SKILL.md`、`src/examples/flagship/celadon.blood`、`src/mac/pathtrace_*.m`、Release `v0.1.1`
- 完整报告：[benchmarks/reports/2026-12-26-bloodshot.md](../benchmarks/reports/2026-12-26-bloodshot.md)

## 2026-12-25 · `garycaogan/gary-hometown-3d` — 46 秒一镜到底「江南老家」全代码搭出：对着 52 张真照片量光 + 手持手机镜头模型 + 手机 ISP 顺序降级 + 9 台抢占式 T4 云渲染

**一句话震撼点**：一条看着像手机随手拍的 46 秒视频——堂屋、灶间、小院、柿子树，**约 5,000 个物体、1,380 帧全是 Claude Opus 5.6 写 Python 在 Blender 里搭的**，没用任何图像/视频生成模型；最妙的不是"能渲出来"，而是它把"为什么像真的"拆成了可量化的工程：找 **52 张真实照片当尺子**量出影子只暗 0.7–1.8 档且偏青（据此太阳 5.2→3.7、天光 ×2.3），把手机拍摄拆成**步态/转身/手漂/落脚冲击的程序化镜头模型**，再按手机 ISP 顺序做 19 组可开关的降质后期，最后用"先每 6 帧粗查穿帮再补齐、机器被收走自动回队"的抢占式云渲染 3 小时出片；且公开记录 12 帧混入真照片盲测全部被 AI 认出与 8 条未做好项。

**验真结论**（Track A，四维 **9.0 / 10** → PASS）
- 确定性探针：194★ / 24 fork / 0 open issues，1.0 天，181 文件 / 125 源码（占比 **0.69**）/ 39 文档 / 1.92 MB（Python 1.89 MB + C 15 KB + Shell 9 KB），代码 MIT、场景/贴图/文档 CC BY 4.0，`redFlags` 空；Release v1.0：`laojia.blend` 873.8 MB（173 次下载）、`scene-tex.zip` 435.8 MB（153 次下载）；单作者 2 次提交。
- **X 推文核实**（`--verify-tweet`，api.fxtwitter.com）：`@GaryAIytb`（Gary曹淦）2026-12-23T11:24:40Z 原帖，5,767 likes / 482 retweets / 376 replies / 3,472 bookmarks / 628,060 views，原文与仓库宣称一致（Opus 5.6 写代码在 Blender 搭 + 逐帧渲染，CCO 素材与真实录音）。
- 源码体量：Python **15,657 行 / 119 文件**（`mod_hall` 1,214、`mod_kitchen` 1,193、`mod_house_out` 1,050、`mod_yard` 1,006、`mod_horizon` 794 等 9 个场景模块 + `post/phone.py` 477 + `audio/mix.py` 501 + `camera_path.py` 生成 `camera.json` **1,380 帧**、`steps.json` **57 步**）；本机 `py_compile` **119 / 119 通过**。
- 源码抽读：`scene/assemble.py` 按 9 模块总装，逐帧写相机位姿/四元数、对焦距离与 f/6.5 景深、`motion_blur_shutter` 并叠 Cycles 滚动快门（0.18 帧读出）；`camera_path.py` 用 240 Hz 内部步进：PCHIP + 平滑路径、minjerk 转身 + 3.5° 过冲回摆、步态状态机（速度调步长、急转强制换脚）、落脚阻尼振荡（7.5 Hz）、分形频带噪声手颤、坐→站高度过渡；`post/phone.py` 七个子命令（meter/frames/focus/still/encode/grab/look），`post/params.json` 19 组参数，自引导 + 引导滤波保边降噪、预生成 int8 噪声库、太阳位置投影与遮挡测量；`cloud/` 含抢占式 worker 镜像与帧包队列；`review/真照片尺子.md` + `photo_stats.csv` + 4 个量图脚本；`docs/我们做的调整.md` 记录五版迭代、盲测与缺陷清单，并自承代码为 AI 赶工、单行很长。
- 扣分点：本机 Blender 4.5.9 低于要求的 **5.2 LTS**，Poly Haven 素材（约 480 MB）与 Release 贴图（约 436 MB）未下载，`scene/tex/` 源码仓为空，**未本地起 Blender 渲染**、未复现盲测数字；无自动化测试/CI；1 天新仓、2 次提交；Windows 未验证。
- 分项：震撼度 2.9/3、源码真实性 2.9/3、可蒸馏 1.8/2、信噪比与活跃度 1.4/2。

**核心原理拆解**
1. **用真实照片当尺子反推灯光**：先量 52 张八类真照片得到阴影 0.7–1.8 档、偏青，而不是凭感觉调；只改太阳强度与照明天光两个数，影调质变。
2. **手持手机镜头是一套分层运动模型**：走路路径 PCHIP、视线 minjerk + 过冲、步频起伏/侧摆/落脚冲击、手部低频漂移 + 高频微颤、转向侧倾；自动曝光慢半拍，快门随 ISO 决定室内拖影/室外冻结。
3. **按手机 ISP 顺序"弄脏"渲染**：时域降噪→镜头畸变暗角→眩光→曝光→传感器噪声→白平衡/CCM→保边降噪→局部色调→曲线→锐化白边→压缩两遍，每步独立可调，参数对照 iPhone/Pixel 实拍校数。
4. **确定性单帧换并行渲染**：布料先烘成网格，任意帧独立可渲；1,380 帧拆包由 9 台抢占式 T4 领活，先 6 帧间隔全片查穿帮再补齐，回收自动回队。
5. **先盲测再公开短板**：把渲染帧混进真照片让未参与制作的 AI 辨认，如实记录 12/12 被认出与穿帮点，列出 8 条未做好项。

**为我所用（Actionable Distillation）**
- **最小试用**（Blender 5.2 LTS + Python 3.10+）：
  ```bash
  python3 -m venv .venv && .venv/bin/pip install -r requirements.txt
  .venv/bin/python tools/ph.py need        # 拉 Poly Haven CC0 素材（约 480 MB）
  # 解压 Release v1.0 的 scene-tex.zip 到仓库根目录
  ./bl preview --mods house_in,hall --cam 0,4.52,1.22 --look -0.03,3.65,0.98 --res 480x270 --spp 16 --out out/table.jpg
  ./bl shots --frames 60,720,960 --res 960x540 --spp 64 --out out/shots
  .venv/bin/python post/phone.py still in.exr out.jpg --ev +0.5
  ```
- **可直接搬的 5 个模式**：① 参考素材量化尺（先量再调）；② 分层手持镜头生成器输出逐帧四元数/FOV；③ ISP 顺序降质栈参数化；④ 把耗时模拟烘成确定性帧资产以支持抢占式并行渲染；⑤ 先稀疏关键帧查穿帮再密集补帧的云渲染策略。

**已核实出处**
- https://github.com/garycaogan/gary-hometown-3d （核验日期 2026-12-25；代码 MIT，场景/贴图/文档 CC BY 4.0；Release v1.0）
- X 推文：https://x.com/GaryAIytb/status/2135698097284194445 （`--verify-tweet` 核实）
- 源码与文档：`bl`、`scene/assemble.py`、`scene/lib/core.py`、`scene/camera_path.py`、`scene/mod_hall.py`、`post/phone.py`、`post/params.json`、`audio/mix.py`、`cloud/`、`review/真照片尺子.md`、`docs/我们做的调整.md`、`assets/ASSETS.csv`
- 完整报告：[benchmarks/reports/2026-12-25-gary-hometown-3d.md](../benchmarks/reports/2026-12-25-gary-hometown-3d.md)

---

## 2026-12-25 · `aimrdy/dotta-experiments` — 真 3D 模型画成锐利像素画：材质只写 tone/ramp/部件号，静止亚像素滑行、操作整像素锁锐，三种外观共享一套运动

**一句话震撼点**：它不是"把 3D 渲成低分辨率"，而是为 hi-bit 像素画重做了一遍管线：材质不写颜色，只输出 **tone（0–1）+ 色板 + 部件号**，后处理在七档手选色板里查色并按**部件号/深度边界**画描边；漂浮余量不足一个美术像素时只在接缝做 1 屏幕像素混合让物体丝滑滑行，一旦拖动/缩放就取整到整屏幕像素保证每颗像素绝对锐利；同一套运动数据还驱动 Blockbench 方块风与赛璐璐描边风两套外观。成品是带樱枝花瓣的武士刀、可拆成 80 件的左轮、带僚机/导弹/无线电的 F-35，并附 Claude Code Skill（脚手架 + 截图工具 + 运动探针 + 收尾脚本）让 Agent 照着做新武器。

**验真结论**（Track A，四维 **8.7 / 10** → PASS）
- 确定性探针：167★ / 4 fork / 0 open issues，1.0 天，262 文件 / 78 源码 / 17 文档（占比 0.30）/ 108,886 B（JS 69 KB + Python 34 KB + Rust 3 KB + PowerShell 2 KB）；`assets/starter/src` JS 668,169 B / 4,149 行，资产 3.2 MB；MIT，`redFlags` 空；单作者 3 次提交，无 Release、无 npm 发布。
- **本地实跑**（macOS / Node 22.19 / 无头 Chrome WebGPU）：`new-project.mjs dotta-proj "Dotta Check" --with=katana --port=5211` → `npm install` 18 包 16 s → Vite 8.4.6 760 ms 就绪 → `node tools/flat.mjs katana 4 --size=1280x720` 输出 `shots/katana-4.png`（**2.0 ms/帧**），截图实看为暗墙前像素风武士刀 + 樱枝花瓣 + 链饰流苏 + `Pixel/Blocks/Cel` 外观切换；`--style=1 --pose=...` 输出 Blocks 风截图（**1.2 ms/帧**）；`motion.mjs katana --project=.` → **60 fps、最长 16.8 ms、拖动锐边 100% / 100% / 97%**（>80 为佳）、静止漂浮每画面 0.1–0.3 屏幕像素 `it glides`、`no errors`。
- 源码与文档抽读：`references/engine.md`（9.5 KB）详述五层渲染（`front` 美术像素层、`next` 每帧只画一次、`back` 墙/光柱/影子、`petals` 屏幕像素卡片、`main` 合成与尘埃）、七档色板、描边、双 `gaussianBlur` 投影、`dash/run/stars` 金属光带、`PULL` 弹簧转身、Blocks（20 texel/单位统一 texel）与 Cel（`hullOf` 外扩壳描边每面只推一次、`fwidth` 保线宽、两阶光照）两套外观，以及 20 条 TSL/着色器实战陷阱；`SKILL.md` 定义 `new-weapon.mjs` 复制可运行副本 → 改 `model/look/post/index` → `flat.mjs` 多机位截图自检 → `motion.mjs` 量化 → `finish.mjs` 收尾 → `notes/taste.md` 记偏好。
- 扣分点：1 天新仓、单作者 3 次提交，无断言测试/CI（motion 是量化探针）；作者仅在 Windows 测试，本机验证了 macOS 无头 Chrome，未测 Tauri `.exe` 打包；Skill 的"看图返修"依赖视觉模型（但渲染引擎本身已独立验证）；代码风格很密。
- 分项：震撼度 2.7/3、源码真实性 2.8/3、可蒸馏 1.8/2、信噪比与活跃度 1.4/2。

**核心原理拆解**
1. **按美术像素而非屏幕像素组织渲染**：前景/背景在低分辨率美术网格绘制，材质输出语义（tone/ramp/part）而非颜色，后处理查色板 + 按部件号/深度画轮廓，任何缩放下像素都整块锐利。
2. **静止滑行 vs 操作锁锐**：余量 < 1 美术像素时移动成品层并只在接缝混合 1 屏幕像素；拖动/缩放时余量取整到整屏幕像素。
3. **真 3D 部件 + 着色器画细节**：`P.next().add(kind, geometry, ramp, {aux, crease, curved…})` 组装真实几何，表面纹样/光带/磨损在 shader 里按部件坐标计算，避免贴图近距离粒度错乱。
4. **一套运动、多套外观**：Blocks 与 Cel 是独立场景但复用同一模型数据与 `index.js` 算好的运动，切外观不改手感。
5. **把 Agent 自检写进 Skill**：脚手架、多机位截图、运动探针、收尾脚本与 taste 记忆组成可闭环的生成工作流。

**为我所用（Actionable Distillation）**
- **最小试用**（Node 20.19+、Chrome/Edge WebGPU）：
  ```bash
  node skills/dotta-experiments/scripts/new-project.mjs my-project "My Project" --with=katana
  cd my-project && npm install && npm run dev      # http://localhost:5210
  node tools/flat.mjs katana 4                      # 截图自检
  node <skill>/scripts/motion.mjs katana --project=.   # 帧率/漂浮/锐度探针
  node <skill>/scripts/new-weapon.mjs sword "Ice Sword" --from=katana
  ```
- **可直接搬的 5 个模式**：① 语义材质（tone/ramp/partIdx）+ 后处理统一查色描边；② 部件号/深度缓冲描边；③ 亚像素滑行 + 忙时整像素取整；④ 运动层数据与多外观场景解耦；⑤ 给生成型 Skill 配多机位截图 + 数值探针 + 收尾 + taste 文件。

**已核实出处**
- https://github.com/aimrdy/dotta-experiments （核验日期 2026-12-25；MIT）
- 源码与文档：`skills/dotta-experiments/SKILL.md`、`references/engine.md`、`references/motion.md`、`scripts/{new-project,new-weapon,finish,motion,common}.mjs`、`assets/starter/tools/{flat,browser}.mjs`、`assets/starter/src/flat/katana/{index,model,look,post,blocks,cel}.js`
- 完整报告：[benchmarks/reports/2026-12-25-dotta-experiments.md](../benchmarks/reports/2026-12-25-dotta-experiments.md)

---

## 2026-12-25 · `Ajian-Motion/ajian-motion` — 开源程序化人形动画引擎：步态控制器 + 事件配方手势 + 63 万参数小模型把 7/13/21 个关键姿势补成完整动作

**一句话震撼点**：它把"程序化生成人形动作"做成可离线跑的完整开放引擎：走路/跑步/冲刺由速度驱动步态控制器生成，原地手势用**带时间的事件卡**（看、重心转移、挥手）合成，给定 7 / 13 / 21 个稀疏关键姿势时先用**动态规划挑出与线性预测偏差最大的关键帧**，再由一个 **636,118 参数、纯合成轨迹训练的小 MLP** 补全中间轨迹、经骨架与落脚约束求解并导出 JSON / BVH（50 关节）；18 个精选动作（含 7 刀手腕切菜与刀具轨道）、6.5 MB 离线 WebGL2 查看器、训练代码与指标 JSON 全在仓内，另附 Codex Skill 约束生成与许可边界。

**验真结论**（Track A，四维 **8.2 / 10** → 压线 PASS）
- 确定性探针：123★ / 19 fork / 0 open issues，1.0 天，93 文件 / 29 源码 / 32 文档（占比 0.31）/ 7.06 MB（离线 `index.html` 6.82 MB + JS 123 KB + Python 107 KB + CSS 16 KB）；Python + JS 共 **4,775 行**；Release v6.3.1 / v6.3.0（Full-Kit 86.4 MB、Source 6.7 MB、SHA256SUMS.txt）；引擎与示例动作 MIT，角色 Ajian AC02 另附非商用条款；`redFlags` 空；单作者 6 次提交。
- **本地实跑**（macOS / Python 3.11 临时虚拟环境 + numpy + scipy）：`motion.py --list` 列出 18 条动作；`tests/smoke.py` → **`PASS | 18 examples | 7 cuts | 3 reconstruction budgets | BVH | custom poses | guards`**（逐条重生成 18 个动作并核对 207 维姿态有限、四元数单位长度误差 <1e-4、步态与示例 `allclose(atol=1e-4)`、切菜场景 7 切口/705 帧、7/13/21 关键姿势重建与 BVH 导出）；`--example run --seconds 4 --speed 3.42` → 410,942 B JSON，`duration 4.0`、241 帧 × 207 维、`controller: coordinated-run`；`--example 06-wave` → 248,838 B BVH（`ROOT hips` + 50 `JOINT`、158 帧 @30 fps）。
- 源码与模型抽读：`movement/sparse.py` 92 行实现 41 帧归一化身体特征 + DP 选关键帧 + 小 MLP 推理 + 节奏感知选择；`movement/` 另有 `locomotion.py`、`coordinated_run.py`、`compose.py`（209 行事件合成）、`motor.py`、`retarget.py`（206 行可选 VRM 重定向）、`export.py`（BVH）、`format.py`（读取与守卫）；`runtime/sparse.js` 为浏览器端同一推理；`model/synthetic.json` 3.40 MB 权重 + `MODEL.md` + `metrics.json`（3/5/7 姿势手腕误差 0.060/0.0277/0.0153 臂长、胜率 0.980/0.990/0.987）；`learning/synthetic.py` + `train.py` 可复现训练；Skill 写明"角色许可由用户亲自接受、不得代接受或再分发、报告动作来源路径与实际检查项"。
- 扣分点：1 天新仓、单作者、仅 1 个 smoke 测试文件；角色 AC02 非商用 + Full-Kit 86 MB 增加使用复杂度；视频捕捉/口型/面部不在范围，VRM 重定向实验性；仓库有 Patreon 链接，离线查看器 HTML 与示例占比远大于源码；本轮未在浏览器里做视觉查看。
- 分项：震撼度 2.6/3、源码真实性 2.7/3、可蒸馏 1.7/2、信噪比与活跃度 1.2/2。

**核心原理拆解**
1. **按意图分流**：步态（速度驱动走/跑/冲刺）、原地手势（事件配方合成）、已录动作回放三条路径；Skill 要求如实说明用了哪条。
2. **稀疏姿势 + DP 选帧 + 小模型补全**：41 帧身体特征里用 DP 挑出与线性预测偏差最大的关键姿势（≤21），MLP 预测其余帧，再由骨架与落脚约束求解接触。
3. **完全合成、可复现的训练**：`learning/synthetic.py` 生成 12k+ 轨迹，`train.py` 训练并输出指标；公开权重与旧私有 checkpoint 解耦。
4. **可验证导出契约**：207 维姿态（根位置 + 51 四元数）、JSON 保留道具通道、BVH 50 关节；smoke 测试逐项断言。
5. **Skill 的许可与自检红线**：不代用户接受角色条款、不修改/嵌入/再分发角色资产；生成后核对时长/有限旋转/接触并说明验证范围。

**为我所用（Actionable Distillation）**
- **最小试用**（Python 3.10/3.11 + numpy + scipy；姿势重建可选 Node 20+）：
  ```bash
  python motion.py --list
  python tests/smoke.py
  python motion.py --example run --seconds 4 --speed 3.42 --out local/run.json
  python motion.py --example 06-wave --out local/wave.bvh
  # 浏览器打开仓库 index.html → Skeleton only 预览（无需角色文件），或 Open motion 载入 local/run.json
  ```
- **可直接搬的 5 个模式**：① 稀疏关键帧 DP 选帧 + 小 MLP 补间 + 约束后处理；② 事件卡手势 DSL；③ 同一权重多运行时（numpy + 浏览器 JS）离线推理；④ 导出前时长/有限值/四元数/接触/道具通道断言清单；⑤ Agent Skill 许可红线与"报告动作来源路径"。

**已核实出处**
- https://github.com/Ajian-Motion/ajian-motion （核验日期 2026-12-25；引擎 MIT，角色 AC02 非商用；v6.3.1）
- 源码与文档：`motion.py`、`movement/{sparse,compose,retarget,export,format}.py`、`runtime/sparse.js`、`learning/{train,synthetic}.py`、`model/{MODEL.md,metrics.json,synthetic.json}`、`tests/smoke.py`、`.agents/skills/ajian-motion/SKILL.md`
- 完整报告：[benchmarks/reports/2026-12-25-ajian-motion.md](../benchmarks/reports/2026-12-25-ajian-motion.md)

---

## 2026-12-23 · `matthewthedude/rallybench` — 把 45 秒 Cycles 电影镜头压成浏览器里 16 ms 一帧的可驾驶拉力赛：双层渲染 + 24 方向烘焙座舱光传输 + 49.4 万株几何植被

**一句话震撼点**：不用任何游戏引擎，自研 WebGPU 渲染器把 Blender/Cycles 电影镜头（约 5 秒/帧）变成浏览器里 60 fps 可开的 1.5 km 湿滑森林赛段：窗外世界与座舱分成两层各自 TAA/运动模糊（遮挡壳只着色约 40% 窗内像素），座舱用 Cycles 预烘的 **24 lobe 光传输矩阵** + 实时 128² 环境立方图重打光，494,000 株植物是 3–5 级同面积同色 LOD 几何，挡风玻璃雨滴是 GPU 模拟，五缸引擎声实时合成，车辆物理 480 Hz。

**验真结论**（Track A，四维 **9.0 / 10** → PASS）
- 确定性探针：62★ / 11 fork / 2 issue，建仓 1 天，604 文件 / 398 源码（占比 **0.66**）/ 3.69 MB（TypeScript 1.88 MB + Python 1.12 MB + **WGSL 459 KB** + C++ 52 KB），MIT（资产 CC BY 4.0），`redFlags` 为空；`src/` 共 13,962 行 TS+WGSL，42 个 WGSL 文件 2,823 行；`public/assets` 216 MB 预烘数据；在线试玩 https://rallybenchbymatthewabides.xyz HTTP 200。
- **本地实跑**：`npm install` 后 `test/physics.test.ts` **141 / 141**、`test/damage.test.ts` **65 / 65**，`track/scores/pace/body` 全过；`npx tsc --noEmit` 无报错；`npm run build` 完整通过——Vite 966 ms 打包，`check_release.mjs` 校验 **159 文件 / 227.2 MB、0 Blender 源文件、0 压缩包，“Nothing private found”**。`test/crash.test.ts` 因本机无 `ffmpeg` 未跑。
- 源码/文档抽读：`docs/ARCHITECTURE.md` 写明坐标系/单位/矩阵约定与逐 pass 顺序；`src/render/cabin.ts` 实现座舱遮罩与叠层；`src/audio/engine.ts` 直列五缸 1-2-4-5-3 点火（每 144°，排气管不等长产生半阶谐波）、涡轮、直齿变速箱；`src/physics/` 10 个模块（car/tyre/powertrain/collide/hands/ai…）；`docs/` 22 篇专题文档。
- 扣分点：建仓仅 1 天、单作者 7 次提交、无 Release；仓库 448 MB（含 216 MB 资产），离线重烘需外部电影工程 + Blender 5.2 + 12 GB 显存；本机无 WebGPU 环境未复跑画面帧率，缺 ffmpeg 未跑崩溃音频测试。
- 分项：震撼度与原创性 3.0/3、源码真实性 2.7/3、可蒸馏 1.9/2、信噪比与活跃度 1.4/2。

**核心原理拆解**
1. **同一画面两种时间尺度**：座舱在画面里静止、窗外世界高速掠过，一套 AA/运动模糊无法兼顾；把世界层单独渲染并用简化座舱壳遮挡、只着色约 40% 窗内像素，座舱/驾驶员/湿玻璃全分辨率叠到已收尾的世界层上。
2. **光在能烘的地方烘**：座舱只透过车窗受光，方向空间可压成 24 个平滑 lobe（8 方位 × 3 仰角）；离线烘每 texel 的传递矩阵 `T_i(x)`，运行时用实时环境立方图算 24 个 lobe 亮度做 `Σ T_i·L_i`，得到带全反弹且随树影闪烁的路径追踪级软光。
3. **植被 LOD 以“同面积同色”约束**：各 LOD 覆盖同一面积、每高度颜色一致，compute cull 输出 indirect draw 列表，才敢堆 49.4 万株且近远景不跳。
4. **物理与音频共享车辆状态**：480 Hz 刚体/轮胎/差速锁输出直接驱动合成器，让点火、涡轮、换挡与湿路噪声随工况实时变化，而非播放录音。

**为我所用（Actionable Distillation）**
- **最小试用**（Node ≥ 22.18）：
  ```bash
  git clone https://github.com/matthewthedude/rallybench && cd rallybench
  npm install && npm run dev      # http://localhost:5199；/?film=150 与电影同帧对照，/?auto=1 电脑代驾
  node test/physics.test.ts && node test/damage.test.ts
  npm run build                   # tsc + vite + 资产清单 + 发布前私有内容检查
  ```
- **可迁移模式**：① 座舱/第一人称画面“窗外世界独立 TAA+模糊 + 遮挡壳只着色窗内”的分层渲染；② 低维方向基离线烘焙 PRT + 实时环境光重加权；③ “同面积同色”多 LOD + compute cull；④ 离线烘焙资产的发布白名单/私有词/禁源文件检查管线；⑤ 用 `docs/ARCHITECTURE.md` 把坐标约定、pass 顺序与已知限制写成接力文档。

**已核实出处**
- https://github.com/matthewthedude/rallybench （核验日期 2026-12-23；MIT + CC BY 4.0）
- 在线试玩：https://rallybenchbymatthewabides.xyz
- 源码与文档：`docs/ARCHITECTURE.md`、`src/render/cabin.ts`、`src/physics/*`、`src/audio/engine.ts`、`src/render/wgsl/*.wgsl`、`test/*.test.ts`、`tools/check_release.mjs`
- 完整报告：[benchmarks/reports/2026-12-23-rallybench.md](../benchmarks/reports/2026-12-23-rallybench.md)

## 2026-12-23 · `gokayfem/caldera` — 一张静帧拆出 24 套可复用 PBR 材质：GLSL 先分离细节与光照，再逐表面程序化重建 144 张贴图

**一句话震撼点**：从一张 AI 生成浴室图里框出 24 块表面，用 `(mip0 − mip3.55)/(0.09 + mip3.55)` 把照片里的高光阴影剥掉只留局部表面细节，再为每块表面写独立 `Surface(tint, height, rough, metal)` 程序化材质函数，经同一份 GLSL 在 GPU 上烘出 24×6=144 张 PBR 贴图，并交付 Blender 材质库、32 MB 离线 WebGL 重打光查看器与 4K 成片。

**验真结论**（Track A，四维 **8.5 / 10** → PASS）
- 确定性探针：112★ / 10 fork / 0 issue，2.4 天，94 文件 / 45 源码（占比 **0.48**）/ 331 KB（**GLSL 268 KB** + Python 50 KB + JS/HTML/Shell），MIT，`redFlags` 为空；Release **v1.0.0** 7 项资产：1080p 成片 59.8 MB、4K 成片 206.8 MB、`Caldera.html` 离线查看器 32.6 MB、`Caldera-Materials.zip` 869.8 MB、`Caldera-Studio.zip` 431.8 MB、Index.jpg、`SHA256SUMS`。
- **本地实跑**：临时 venv（numpy 2.0.2 / opencv 5.1 / moderngl 5.13）执行 `SIZE=512 python scripts/bake.py 2`，在 Apple M5 Pro 上创建 OpenGL 3.3 上下文并成功输出 `02-hammer Hstd M R AO Nz 0.13 0.971 0.245 0.933 0.987` 及六张 512 草稿图；对已提交 2048 全套 `materials/02-hammer` 审计：尺寸/位深正确，Normal 向量长度最大误差 `4.28e-5`（门槛 `1.2e-4`），Metallic 均值 0.971 与锤击铜一致。
- 源码抽读：`scripts/core.glsl` 的 `response()` / `focus()` / `beginSurface()` / `outputMaterial()`；`scripts/forms.glsl` 24 段 `// @surface` 材质（marble 的 Voronoi 裂纹、hammer 的 3×3 锤击倾斜/压力场、oxide 铜锈分层、tile 圆角 SDF 等）；`scripts/relief.frag` 用多尺度差分法线（0.13 混合）+ 8 方向 × 6 尺度地平线 AO；`scripts/check.py` 做通道/对边审计；`source/catalog.json` 记录 24 个原始采样框，`source/chips/` 附 24 张未改裁切。
- 扣分点：源图是 AI 生成静帧（Nano Banana 3），作者明确说明贴图含艺术估计、不是测量级 PBR；仓库只带 1/24 套完整 2048 贴图（其余在 870 MB Release 包内）；无测试/CI；单作者 2 次提交；需桌面 OpenGL 3.3 才能烘焙。
- 分项：震撼度与原创性 2.7/3、源码真实性 2.6/3、可蒸馏 1.8/2、信噪比与活跃度 1.4/2。

**核心原理拆解**
1. **高频细节提取**：用原图 mip0 与其低频 mip3.55 的归一化差作为细节信号，压掉照片中烘焙的光照，只保留颗粒/划痕/纹理起伏，再叠加程序化结构生成新高度与粗糙度。
2. **四通道 `Surface` 材质 DSL**：每个材质只返回 `{tint, level, rough, metal}`；同一份代码驱动 GPU 烘焙与实时查看/成片渲染，颜色用 `ink()` 在 sRGB 选色后线性混合，保证所见即所得。
3. **环面整数频率噪声 + 半周期偏移交叉淡入**：所有噪声以 `mod(i, f)` 在单位环面求值，4 路偏移样本用余弦权重混合，避免平铺接缝。
4. **纯程序法线/AO**：高度场多尺度差分混合得切线法线，再用 8 方向 × 指数尺度地平线积分近似 AO，全部 GPU 一遍完成。

**为我所用（Actionable Distillation）**
- **最小试用**：
  ```bash
  git clone https://github.com/gokayfem/caldera.git && cd caldera
  python3 -m venv .venv && source .venv/bin/activate
  python -m pip install -r requirements.txt
  SIZE=512 python scripts/bake.py 2      # 草稿；去掉 SIZE 即 2048 烘焙
  ```
- **可迁移模式**：① `response(v) = (mip0 − mip3.55)/(0.09 + mip3.55)` 照片细节剥离器；② 只返回四通道的 `Surface` 材质函数约定；③ 环面整数频率噪声 + 偏移交叉淡入消接缝；④ 多尺度差分法线 + 8×6 地平线 AO；⑤ `catalog.json` + 原始裁切 + `check.py` 的可审计材质库组织方式。

**已核实出处**
- https://github.com/gokayfem/caldera （核验日期 2026-12-23；MIT；v1.0.0）
- 源码与资产：`scripts/core.glsl`、`scripts/forms.glsl`、`scripts/relief.frag`、`scripts/bake.py`、`scripts/check.py`、`materials/02-hammer/*`、`source/catalog.json`、`source/chips/*`、`film/direct.py`、`web/view.js`
- Release：https://github.com/gokayfem/caldera/releases/tag/v1.0.0
- 完整报告：[benchmarks/reports/2026-12-23-caldera.md](../benchmarks/reports/2026-12-23-caldera.md)

## 2026-12-22 · `jordan-gibbs/QuasiRay` — 把 Gaussian splat 从几何表示挪去当表面光照缓存：网格现场生成、不训练不预烘，浏览器 WebGPU 实时近似光线追踪

**一句话震撼点**：传统 3DGS 要拍摄训练、传统路径追踪要逐像素多次反弹；QuasiRay 直接用输入三角网格生成有向 Gaussian surfel 当**表面光照缓存**——光栅化决定相机可见性，WGSL 光线只算阴影/反射/折射，间接漫反射由邻近 splat 混合复用；甚至把焦散也做成每帧 16,384 条分层光子泼进同一套 splat，Three.js r187 里即插即用、支持拖拽移动光源。

**验真结论**（Track A，四维 **9.3 / 10** → PASS）
- 确定性探针：78★ / 8 fork / 0 issue，5.4 天，379 文件 / 159 源码（占比 **0.42**）/ 2.53 MB（TypeScript 1.23 MB + **WGSL 1.16 MB** + JS/HTML/CSS），MIT，`redFlags` 为空；2 位贡献者（作者 16 + 外部 3），19 次提交；GitHub Actions「Verify QuasiRay」最新 success；在线 Demo https://quasiray.pages.dev/ HTTP 200。
- **本地实跑**：浅克隆后 `npm ci` + `node scripts/ensure-demo.mjs` 打包厨房场景，`node --test tests/*.test.mjs` **14 / 14 通过**，`tsc --noEmit` 无报错。
- 源码抽读 `src/proxy/meshToGaussianProxy.ts`（约 240 KB）：每 surfel 固定 28 float / 112 B——`posArea`、`normalRgh`、`tangentSu`、`bitangentSv`、`albedoMet`、`emissiveId`、`radCount`，构建 L0/L1/L2 层次 + Morton 码 + normal bucket；加载期用 CPU 纹理缓存按 IEC 61966-2-1 精确做 sRGB→线性，把 glTF 反照率/自发光采进 splat。
- 源码抽读 `src/experiments/shaders/updateSurfelCache.wgsl`（约 133 KB）：矩形光 2 条光线、点光/太阳 1 条、自发光三角 2 条，其余做 4 条余弦加权反弹光线；支持 8 光源 / 16 实例 / 16 动态 GI 粒子光 / HDRI 环境、`lightChanged` 与刚体扫掠包围盒脏标记；`surfelShadow` 一次 BVH 遍历同时服务间接光与可见性缓存，半透明叶片做随机透射。
- 源码抽读 `src/experiments/shaders/causticSplats.wgsl`：16,384 分层光子射入透射包围球，玻璃 BVH 内折射/TIR + Beer-Lambert 吸收，定点 `atomicAdd` 泼进 L0 surfel 再原子排空与时域滤波（注释目标 < 0.4 ms）；`docs/rendering.md` / `docs/relighting.md` 逐 pass 说明并诚实写出“反复重采样已收敛漫反射会让宽反射漂移”“移动光源/遮挡物会让缓存假设失效”。
- 分项：震撼度与原创性 3.0/3、源码真实性 2.8/3、可蒸馏 1.9/2、信噪比与活跃度 1.6/2。
- 扣分点：仓库约 270 MB（HDR/4K 贴图）；`0.2.0-alpha.1` 无 Release；本机无 WebGPU 环境未复跑 GPU 画面与性能。

**核心原理拆解**
1. **漫反射光与视角相关反射分开历史**：相机绕轨道只改可见面与反射方向，落在静止表面的漫反射光不变；surfel 缓存持续复用，所以绕行快，但移动光源/遮挡物需显式失效。
2. **Splat 当光照缓存而非几何**：原始三角形仍定义可见几何；splat 只覆盖小片表面并存储出射光，估算反弹时按“距命中点距离 + 朝向相似度”混合邻近 splat，避免每条光线都追多次反弹。
3. **加载即生成、零训练**：CPU 直接从任意 GLB/Three.js 网格采样生成多级 surfel 与空间哈希，无预烘文件、无训练步。
4. **焦散也复用同一套 splat**：少量分层光子穿过玻璃 BVH 后把能量按距离泼到附近 surfel，固定预算 + 原子累加 + 时域滤波。

**为我所用（Actionable Distillation）**
- **最小试用**（Node 24 + WebGPU 浏览器）：
  ```bash
  git clone https://github.com/jordan-gibbs/QuasiRay.git && cd QuasiRay
  npm ci && npm run dev        # 5173；打开 /examples/relighting/studio.html 或 /showcase.html
  node --test tests/*.test.mjs
  npm run pack:sdk             # 产出 quasiray-0.2.0-alpha.1.tgz，装进自己的 Three.js r187 应用
  ```
- **可迁移模式**：① 光栅主可见性 + 光线只算阴影/反射/折射 + 持久 surfel 缓存间接漫反射；② 28 float/112 B 对齐的“几何+材质+辐射度”一体 surfel 布局 + Morton 排序；③ 位置/法线加权的 splat 混合；④ 固定预算分层光子泼溅 + 时域滤波做实时焦散；⑤ 文档里“逐 pass 起始阅读表 + 失效条件清单”的写法。

**已核实出处**
- https://github.com/jordan-gibbs/QuasiRay （核验日期 2026-12-22；MIT）
- 在线 Demo：https://quasiray.pages.dev/
- 源码与文档：`README.md`、`docs/rendering.md`、`docs/relighting.md`、`docs/sdk.md`、`src/proxy/meshToGaussianProxy.ts`、`src/experiments/shaders/updateSurfelCache.wgsl`、`src/experiments/shaders/causticSplats.wgsl`
- 完整报告：[benchmarks/reports/2026-12-22-quasiray.md](../benchmarks/reports/2026-12-22-quasiray.md)

---

## 2026-12-22 · `SamG-Coder/iso-rpg-engine` — 等距视角专用 WebGPU 实时路径追踪：8 向 impostor 卡片 + 空体素跳步表替代 BVH + 25 MB 环绕辐照度缓存

**一句话震撼点**：它把“等距相机只有一个俯角、八个朝向”这一约束用到了极致——模型只在精确 8 个视角烘成不混合的 impostor 卡片，光线则靠 8×8×8 体素砖里“空体素直接存 8 个方向能跳多远”的 3-bit 跳步表大步穿越；太阳光线按背光/稳定/边缘三类排队，稳定像素每 4 帧才算一次，已收敛就休息；4 km 世界全由公式生成、辐照度缓存恒定 25 MB，浏览器里实时路径追踪森林湖泊。

**验真结论**（Track A，四维 **8.9 / 10** → PASS）
- 确定性探针：81★ / 12 fork / 0 issue，5.5 天，235 文件 / 144 源码（占比 **0.61**）/ 955 KB（JS 590 KB + Python 179 KB + **WGSL 160 KB**），MIT，`redFlags` 为空；2 个身份（作者 80 + Devin 机器人 14）/ 94 次提交；在线 Demo https://samg-coder.github.io/iso-rpg-engine/ HTTP 200。
- **本地实跑**：浅克隆并准备同级 `TreeGen`（`SamG-Coder/ProcThreeTree`）+ `npm install` 后，`node --test game/characters/*.test.js` **95 / 95 通过**。
- 源码抽读 `engine/shaders/{gbuffer,bridge,sun,cache,light,water,filter}.wgsl` 与 README 的“一帧如何产生”表逐项对应：`bridge.wgsl` 的 `SunQueue` 把像素分 `AWAY` / `SETTLED`（`SETTLED_INTERVAL = 4` 帧）/ `EDGE`（明暗交界与阴影边缘必列），`MIN_SAMPLES = 8`、`DISAGREEMENT = 0.08`；`cache.wgsl` 每帧只刷新相机周围 1/8 并自读多反弹；`light.wgsl` 每像素 1 条反弹 + 1 条灯笼光线；等距视图下平行视线与水面夹角一致，水面镜像光线也全部平行。
- 源码抽读 `engine/voxelize.js` + `engine/shaders/rays.wgsl`：`BLOCK = 8`、`PLANK = 32`、`JUMPS = [1,2,3,4,6,8,12,16]`、`STRIDES = [8,10,12,14,16,24,32,38]` 两端严格同步；`FILLED = 0x80000000` 标记保留块，空块只留目录，空体素内嵌跳步码。
- 源码抽读 `engine/impostor.js`：`TEXELS_PER_METRE = 96`、`SUPERSAMPLE = 2`、`TILE = 8`，按 `HEADINGS` 8 朝向烘 albedo/normal/depth/leaf mask 图集，烘培成本用实测微秒常数 `COST` 分片交给 `pace.js` 按帧预算调度；世界 8×8 分块窗口按模运算复用槽位，README `Limits` 诚实列出水不反弹光、植物不摇摆、手机未测、首载约 10 秒等。
- 分项：震撼度与原创性 2.8/3、源码真实性 2.7/3、可蒸馏 1.9/2、信噪比与活跃度 1.5/2。
- 扣分点：需同级克隆 `ProcThreeTree`；无 Release、无常规 CI，最近推送停在 4.4 天前；本机无 WebGPU 未复跑画面。

**核心原理拆解**
1. **固定视角换渲染预算**：只为真实会用的 8 个朝向烘像素级卡片，主可见性交给光栅；需要光线命中时用体素砖兜底任意方向。
2. **光栅—路径追踪桥**：按法线与上一帧可见性把像素分三类入队，只对需要更新的像素追太阳光线，静止画面可完全停算。
3. **平坦世界不用 BVH**：4 m 网格 + 每格记录植物精确边界，空体素存 8 方向跳步码，空块目录化，光线在空域大步跳。
4. **环绕窗口固定显存缓存**：位置取模映射到固定槽位并记录所属区块，缓存随主角移动复用且不串光。

**为我所用（Actionable Distillation）**
- **最小试用**（Node 20.19+、WebGPU 浏览器）：
  ```bash
  git clone https://github.com/SamG-Coder/ProcThreeTree.git TreeGen
  git clone https://github.com/SamG-Coder/iso-rpg-engine.git && cd iso-rpg-engine
  npm install && npm run dev
  node --test game/characters/*.test.js
  ```
- **可迁移模式**：① 相机角度集合有限时的精确朝向 impostor 烘焙 + 体素砖；② 空体素 3-bit 跳步表 + 空块目录替代 BVH；③ 太阳可见性 `AWAY/SETTLED/EDGE` 分级队列；④ 环绕窗口 + 位置取模的固定显存辐照度缓存。

**已核实出处**
- https://github.com/SamG-Coder/iso-rpg-engine （核验日期 2026-12-22；MIT）
- 配套依赖：https://github.com/SamG-Coder/ProcThreeTree
- 在线 Demo：https://samg-coder.github.io/iso-rpg-engine/
- 源码与文档：`README.md`、`engine/{renderer,voxelize,impostor}.js`、`engine/shaders/{bridge,sun,cache,light,rays}.wgsl`
- 完整报告：[benchmarks/reports/2026-12-22-iso-rpg-engine.md](../benchmarks/reports/2026-12-22-iso-rpg-engine.md)

---

## 2026-12-22 · `georgevibing/raysynapse` — 同一套 C++23 + Slang 同时发 Windows D3D12 与浏览器 WebGPU：Blender 存盘即热更关卡，全命令 JSON 给 Agent 自建自测

**一句话震撼点**：不是“又一个 WebGPU Demo”，而是同一份 C++23 核心与同一套 Slang 着色器编译出 Windows D3D12 可执行文件与浏览器 WebGPU 页面；Blender 当实时关卡编辑器，导出后存盘即可让运行中的游戏热更新；每条命令都支持 `--json` 单对象输出、错误带代码与修法、26 个离线配方，新工程自带 `AGENTS.md` 与 `game.schema.json`，Agent 能独立完成“新建→改场景→构建→运行→截帧→检查”；`docs/progress.md` 用可复核的毫秒数字记录每次优化与限制。

**验真结论**（Track A，四维 **8.7 / 10** → PASS）
- 确定性探针：88★ / 13 fork / 0 issue，4.4 天，1,212 文件 / 732 源码（占比 **0.60**）/ 5.57 MB（C++ 3.93 MB + JS 1.06 MB + **Slang 404 KB** + CMake 117 KB），MIT，`redFlags` 为空；单作者，4 天内 100+ 次提交（API 统计 599 次贡献）；5 个 alpha Release（最新 `v0.1.0-alpha.5`）；在线 Demo https://raysynapse.com/ HTTP 200。
- CI：GitHub Actions「CI」在 Ubuntu + Windows 上构建 C++23 CPU 核心并跑 `ctest --no-tests=error`、测试 C++ SDK 打包消费，最新运行 success（2026-12-22T02:01:34Z）。
- 源码抽读：`engine/device/{d3d12,webgpu}/transport.cpp`（约 134 KB / 115 KB）双后端真实存在；`docs/engineering/how-it-works.md`（约 220 KB）写透级联阴影按视锥球切分、盒子按 texel 对齐防爬边、动态投影体按包围盒重绘级联、级联间横向/深度混合；`docs/progress.md`（约 711 KB）记录如 24 人×4 LOD 场景蒙皮 1.01 ms → 0.08 ms（100 帧中位数），并写明该场景不在本仓库、无浏览器与 Mac 计时；`docs/agents.md` 说明 `--json`、stderr 日志、绝对路径、超时、`RS-RUN-WEBGPU-UNAVAILABLE` 错误码与 `AGENTS.md`/`CLAUDE.md`/`game.schema.json` 三件套。
- 分项：震撼度与原创性 2.4/3、源码真实性 2.9/3、可蒸馏 1.8/2、信噪比与活跃度 1.6/2。
- 扣分点：本机无 cmake，未本地复跑 C++ 构建与 `ctest`（依据绿色 CI）；单作者 4 天 599 次贡献密度极高；仍为 alpha，D3D12 光追/Mac 计时作者明确未测。

**核心原理拆解**
1. **写一次两端交付**：游戏循环/输入/物理留在宿主，引擎每帧接场景与相机做剔除、光照、阴影与成片；同一 C++ 与 Slang 通过两个 device 后端编译到 D3D12 与 WebGPU。
2. **按重绘成本调度阴影**：静止相机 + 静止投影体零重绘；动态投影体只重绘包围盒触及的级联；偏差按各自 texel 尺寸设定。
3. **Blender 即关卡编辑器**：导出带灯光/相机/实例，保存后运行中的游戏热更新。
4. **Agent 原生 CLI**：所有命令 `--json` 单对象输出、错误码 + 修法、离线配方与 JSON Schema 校验，形成自建自测闭环。

**为我所用（Actionable Distillation）**
- **最小试用**（Node 24 + Git；浏览器需 Web 工具链与桌面 Chromium，Windows 需 VS 2022+）：
  ```bash
  git clone https://github.com/georgevibing/raysynapse.git && cd raysynapse
  ./dev new ../my-game && cd ../my-game
  ./dev            # Windows 本地；./dev --web 走浏览器；./dev package 打包
  ./dev docs recipes --json
  ```
- **可迁移模式**：① Slang 单源双后端；② 级联阴影按动态投影体包围盒重绘；③ Agent 脚手架三件套（短 `AGENTS.md` + `CLAUDE.md` 指针 + 由校验表生成的 `game.schema.json`）与 `--json` 单对象 CLI 约定；④ `progress.md` 的“Outcome / Check 表 / Limits”实测日志模板。

**已核实出处**
- https://github.com/georgevibing/raysynapse （核验日期 2026-12-22；MIT）
- 官网与 Demo：https://raysynapse.com/
- 源码与文档：`README.md`、`docs/agents.md`、`docs/engineering/how-it-works.md`、`docs/progress.md`、`engine/device/README.md`、`.github/workflows/ci.yml`
- 完整报告：[benchmarks/reports/2026-12-22-raysynapse.md](../benchmarks/reports/2026-12-22-raysynapse.md)

---

## 2026-12-21 · `3merillon/mote` — 不训练、不排序、不用三角网格：把密度场现场做成 Gaussian splats 画整个世界，从行星轨道 LOD 到 1.4 mm 砂砾

**一句话震撼点**：传统 3DGS 要先拍摄再训练；mote.gs 在 WebGPU compute shader 里**直接由 SDF 密度场现场生成 splat**——29 级 LOD 从 60,000 km 轨道一直细到 1.4 mm 砂砾，子 splat 从父外观滑向自己所以不 pop、不裂缝，每个 splat 用一次 64-bit 原子写入“最近度 + 编号”实现**无排序 nearest-wins**，再用地面嵌套 chart 逐像素算太阳阴影/天光/反弹光；RTX 3080 上 2560×1440 约 10 ms/帧，X 演示视频 1,084 likes / 266,000 views。

**验真结论**（Track A，四维 **9.4 / 10** → PASS）
- 确定性探针 + X 核实：283★ / 25 fork / 3 issue，建仓 1.4 天，107 文件 / 75 源码（占比 **0.70**）/ 654 KB（TypeScript 364 KB + **WGSL 271 KB**），MIT，`redFlags` 为空；2 位贡献者（作者 9 次提交 + 外部 PR #1 让 half precision 可选并在 GTX 1080 Ti 跑通）；在线 Demo https://mote.gs HTTP 200；`--verify-tweet` 核实 @3merillon 2026-12-18 推文 1,084 likes / 92 RT / 942 bookmarks / 266,000 views。
- 源码抽读 `src/shaders/field.wgsl`（19.7 KB）：16³ cells/brick、19³ 三次 B-spline 权重、子 brick = 父级精确细化 + 一层新细节八度；权重以 16-bit half 两两打包进 32-bit word，并手写 `nearest_half()` 复现 f16 舍入，使无 `shader-f16` 的卡也得到同一世界；坐标用 **1/256 m 整数步 + 余量**，`altitude()` 用整数平方差公式在 6,371 km 半径上保持毫米级精度。
- 源码抽读 `src/shaders/choose.wgsl`（21.6 KB）：brick 的生死/优先级/间接 dispatch 订单全在 compute shader 内完成；512 方向 × 64 距离环 skyline 表只排“先造谁”不影响绘制正确；经验常量（`AHEAD 1.05`、`OUT 0.55`、`SLIDE_OVER 0.82`、`LATE_SLIDE 0.16`、`KEEP_SEEN 0.9`、`KEEP_MOST 2.0`）都带实测注释。
- 校验闭环 `scripts/check.ts` + `src/check/`：`npm run check` 在真实 Chrome 上编译全部 shader，并把画面与精确球/同场光线步进逐像素对照；`docs/log.md` 按日记录改动、Before/Now 指标表与代价，最新一条记录 80 项 check 全部通过。
- 分项：震撼度与原创性 3.0/3、源码真实性 2.8/3、可蒸馏 2.0/2、信噪比与活跃度 1.6/2。
- 扣分点：建仓仅 1.4 天、无 Release/CI；仅支持桌面 Chrome/Edge 157+ 且要求 64-bit atomics 等特性；本机无法复跑 WebGPU 校验与性能数字。

**核心原理拆解**
1. **Made, not trained**：每个 brick 被需要时由密度场一次性算出 splat 的位置/朝向/颜色/粗糙度，不逐帧逐像素重算；过小细节平均进颜色而非丢弃。
2. **场金字塔消 pop**：子 brick 由父级精确细化 + 新八度；子 splat 从父外观滑向自己，8 个孩子等父级滑完才展开，粗细地面永远接在同一表面。
3. **Nearest-wins 无排序**：64-bit 原子写 `(近度, 编号)`；实心 cell 的隐藏 hull 遮挡背后并兜空隙；滤波按真实位置混合相邻 splat。
4. **整数大世界坐标 + 逐像素光照**：1/256 m 整数步保证行星尺度稳定；太阳阴影/天光/地面反弹光来自嵌套地面 chart，不烘在 splat 上以免滞后。

**为我所用（Actionable Distillation）**
- **最小试用**（Node 24 + 桌面 Chrome/Edge 157+）：
  ```bash
  git clone https://github.com/3merillon/mote.git && cd mote
  npm install && npm run dev        # http://localhost:5200 ；?scene=marbles 10.5M splats；?room=1 减半地面存储
  npm run check                      # 真实 Chrome 跑 shader 像素级校验
  ```
- **可迁移模式**：① 程序化地形/体积/云的“父级精确细化 + 一层八度”隐式 LOD；② WebGPU 半透明点云的 64-bit atomic nearest-wins + 隐藏 hull；③ 把 f16 打包进 u32 并手写舍入保证跨卡确定性；④ 行星级固定点坐标与整数平方差高度公式；⑤ 用真实浏览器 + 解析真值做像素级视觉回归。
- **文档范式**：`docs/log.md` 的“改动 → Before/Now 表 → 代价 → Left as it is”可直接作为画质/性能敏感项目的变更日志模板。

**已核实出处**
- https://github.com/3merillon/mote （核验日期 2026-12-21；MIT）
- 在线 Demo：https://mote.gs
- X 推文：https://x.com/3merillon/status/2134029486584901721 （`--verify-tweet` 核实）
- 源码与文档：`README.md`、`docs/plan.md`、`docs/log.md`、`src/main.ts`、`src/shaders/field.wgsl`、`src/shaders/choose.wgsl`、`scripts/check.ts`
- 完整报告：[benchmarks/reports/2026-12-21-mote.md](../benchmarks/reports/2026-12-21-mote.md)

---

## 2026-12-21 · `nim442/cdmx-eagle` — 在浏览器里开老鹰飞越 1519 年的特诺奇蒂特兰：自研 WebGPU 渲染器 + 305 MB 流式城市 + 街机/写实两套飞行手感

**一句话震撼点**：不是 Three.js 换皮 Demo，而是 272 个原生 JS 文件 + **81 个 WGSL 着色器（943 KB）**组成的自研 WebGPU 渲染器，首次进入流式加载约 305 MB 城市几何/光照/图集并边下载边编译管线；能沿主运河掠水、贴墙抓爪、振翅拉升，街机/写实两套飞行共用城市风场与近距辅助，`test/` 用 **142 个行为测试**在 30/60/120 Hz 下钉住翼型、滚转与相机跟随。

**验真结论**（Track A，四维 **8.8 / 10** → PASS）
- 确定性探针：114★ / 25 fork / 0 issue，5.3 天，1,068 文件 / 815 源码（占比 **0.76**）/ 5.64 MB（JavaScript 4.52 MB + WGSL 943 KB + C++ 76 KB + CSS/Python/HTML/C/Shell），MIT，`redFlags` 为空；`test/` 142 个 `node --test` 文件；在线 Demo https://nim442.github.io/cdmx-eagle/ HTTP 200（标题 `Tenochtitlan • Flight of the Eagle`）。
- 源码抽读 `src/native/engine.js`：用 `?raw` 汇入约 50 个 WGSL 模块并运行时拼接（`frameCode` / `wetLight` / `lightCode` 等），自建反向深度、可见性缓冲、split light、湖面/水面光学管线；`surfacePrograms(compact, clip, late, materials)` 为在线游玩与离线成片生成同一套模块，Mac 走 `compact` 材质着色器缓解 Metal 编译压力。
- `src/native/game.js`：真实启动状态机（`Preparing flight` → 几何/贴图/图集三阶段进度 → 首个视角），带 WebGPU 启动中断自动恢复、兼容模式 `?materials=portable` 与重试 UI。
- `test/air-tuck.test.js` 抽读：对 `raptor()` 与 `carve` 姿态状态机做数值断言（收翼后掠、侧倾高侧翼展、贴墙/收翼/窗内视角对相机的影响、松键必须归零 `foldSweep`），是真实的手感回归测试。
- `prompts/README.md` 原样保留 12 月 12–15 日多 Agent 并行开发提示词（图形 / 手感 / 新城市三路），既是开发史也是可复用的 Agent 协作样本；`capture/` 提供 120 fps 成片配方，`art/` 保留 `Waterfront.blend` 源美术，`CREDITS.md` 逐项署名。
- 分项：震撼度与原创性 2.8/3、源码真实性 2.8/3、可蒸馏 1.6/2、信噪比与活跃度 1.6/2。
- 扣分点：仓库约 520 MB 含大量二进制美术；单作者 8 次提交、停更 4 天；本机未整仓克隆复跑 142 项测试与 WebGPU 页面。

**核心原理拆解**
1. **模块化 WGSL 渲染器**：按通道/材质拆成数十个小 shader，运行时按需拼接；保留完整版与 `compact` 兼容版两条材质路径，并用 URL 参数 + 自动重启兜底编译中断。
2. **流式城市 + 边下边编译**：约 305 MB 资产按网络/地形/贴图三阶段权重显示进度，管线准备与下载重叠，降低首屏等待且可恢复。
3. **两套飞行物理共用一套环境**：街机与写实共享风场、近距辅助与接触动作；写实模式引入无动力拉升、手动振翅与能量-高度转换，相机改为更稳的追尾。
4. **提示词即开发文档**：把多 Agent 的原始设计指令按日期归档，并与离线成片/可玩版本共用渲染模块，避免“视频好看但玩不了”。

**为我所用（Actionable Distillation）**
- **最小试用**（Node 22.12+、桌面 Chrome 硬件加速 WebGPU）：
  ```bash
  git clone https://github.com/nim442/cdmx-eagle.git && cd cdmx-eagle
  npm ci && npm run dev     # 首次加载约 305 MB 资产
  npm test                  # 142 个行为测试
  # 在线试玩：https://nim442.github.io/cdmx-eagle/?flight=realistic
  ```
- **可迁移模式**：① 大 shader 的 `compact` 兼容降级路径 + 失败自动重试；② 多阶段资产下载/编译进度合成；③ 用固定步长数值断言给手感/相机行为做回归测试；④ 把真实设计提示词按日期归档为 `prompts/`，作为多 Agent 并行开发的可复用样本。
- **交付形态借鉴**：可玩 + 可拍（`capture/`）+ 可追溯来源（`CREDITS.md`、`art/` 源文件）。

**已核实出处**
- https://github.com/nim442/cdmx-eagle （核验日期 2026-12-21；MIT）
- 在线 Demo：https://nim442.github.io/cdmx-eagle/
- 源码与文档：`README.md`、`prompts/README.md`、`src/native/game.js`、`src/native/engine.js`、`test/air-tuck.test.js`、`package.json`
- 完整报告：[benchmarks/reports/2026-12-21-cdmx-eagle.md](../benchmarks/reports/2026-12-21-cdmx-eagle.md)

---

## 2026-12-20 · `Zicore/swash` — 浏览器里实时模拟一整片海滩：浅水 + 沙面侵蚀 + 单厚度场泡沫 + 模拟驱动实时浪声

**一句话震撼点**：它不是一个海面着色器 Demo，而是把**浅水方程水求解器、沙面高度/湿度/侵蚀求解器、冲流与泡沫、石头互动**全搬上 WebGPU（three.js + Rapier）：浪冲刷上来又退回去，留下冲刷痕、把沙打湿，你能第一人称挖沙、扔石头、走进水里；最狠的是**海浪声由模拟能量实时合成**，没有一条音频素材，近处的浪声里能听出独立气泡颗粒。

**验真结论**（Track A，四维 **9.2 / 10** → PASS）
- 确定性探针 `audit_repo.mjs`：619 文件 / 443 源码 / 代码占比 **0.72** / **4,136,505 B**（TypeScript 2.65 MB + WGSL 932 KB + JS 408 KB + Python 86 KB），`hasTests: true`（`lab/` **187 个文件**：`sea/checks.ts` 39.0 KB、`sandsim/checks.ts` 37.8 KB、`physics/headless.ts` 43.6 KB、`sky/checks.ts` 21.9 KB、`audio/check.mjs` 13.6 KB、`resolution/check.ts` 16.7 KB 等），MIT，`redFlags` 为空；1.6 天 149★ / 27 fork，在线 Demo HTTP 200。
- 运行时依赖仅 `three` + `@dimforge/rapier3d-compat`；`docs/notes/` 13 篇设计笔记（`sand-in-hand.md` 64.6 KB、`ocean-scales.md` 45.2 KB、`sharpening.md`、`audio.md`、`gpu-load.md`、`stones-in-sand.md` 等）。
- 源码抽读 `src/shaders/foam.wgsl`（57.8 KB）：不是噪声贴图，而是**单一连续厚度场 T** 驱动所有泡沫形态——`0..0.5` 单气泡→气泡筏穹顶，`0.25..0.95` 1–2.6 mm 细泡填隙，`>0.6` 细泡壁围出暗坑、堆起泡沫丘并散布 9–33 mm 大泡；所有尺度用物理毫米/厘米常量与错位旋转矩阵写死。
- `src/shaders/surf.wgsl`（40.3 KB）：头部注释写清每帧管线 `damp → compose → spread → faces → roller / foam → reduce`，并明确“锋面不反馈进求解器，求解器从不读取被绘制的表面”；绑定 35 个纹理/存储缓冲。`src/sim/` 含 `surf.wgsl` 40.3 KB、`sand/grid.wgsl` 64.9 KB、`sand/detail.wgsl` 33.5 KB、`water.wgsl` 16.1 KB、`Rills.ts` 30.9 KB、`Water.ts` 25 KB、`SandNext.ts`。
- `src/audio/dsp/surf.ts` 头注释：8 个世界固定方向、每扇区 6 个频段噪声，增益跟随破碎/冲流/泡沫/远浪能量谱并多时间尺度漂移，再叠加逐个渲染的气泡（越近颗粒越多）；`src/app/photo/` 提供全画幅参数照片模式（长快门多子帧平均）；`resolution.ts` 在 GPU timestamp 可用时只在 GPU 是瓶颈时降分辨率，否则试探步进并指数退避。
- 分项：震撼度与原创性 2.8/3、源码真实性 2.9/3、可蒸馏 1.8/2、信噪比与活跃度 1.7/2。
- 扣分点：本轮未本地启动 WebGPU 页面跑 `npm run dev` / `lab/` 全套；资产走 Git LFS；单作者、新仓、无可见 CI。

**核心原理拆解**
1. **求解器与画面彻底解耦**：水与沙的物理在 `src/sim` 独立推进；`surf.wgsl` 只读求解器状态派生锋面、滚晶与泡沫，不把渲染用的平滑表面写回求解器，保住稳定性与离线校验可复现。
2. **一个厚度场管所有泡沫外观**：局部泡沫厚度 T 映射到气泡穹顶/筏/细泡/暗坑/泡沫丘等不同物理尺度，远处退化为响应表查表，近看有毫米级气泡、远景不闪烁。
3. **声音从模拟里长出来**：模拟输出各方向破碎/冲流/泡沫能量 → 6 频段噪声增益 + 颗粒气泡，浪大则响、退潮则静，无需音频素材与手工混音。
4. **刷新率与分辨率闭环**：按显示刷新率整除排帧（144 Hz 屏显 60 时刷新均匀交替），GPU timestamp 区分 GPU/CPU 瓶颈后再决定是否降内部渲染分辨率。

**为我所用（Actionable Distillation）**
- **最小试用**（Node 22 + Git LFS + 支持 WebGPU 的 Chrome/Edge 113+）：
  ```bash
  git lfs install && git clone https://github.com/Zicore/swash.git && cd swash
  npm install && npm run dev     # http://localhost:5173 ；或直接打开在线 Demo
  ```
- **可迁移技巧**：① **统一标量场驱动材质**——把泡沫/积雪/水渍/锈蚀压成一个连续厚度场 + 分段物理尺度响应；② **模拟→渲染单向管线**，反向只走显式 impulse；③ **能量谱驱动 DSP**，模拟类 demo 零素材也能有可信声音；④ **自适应分辨率状态机**——有 GPU timestamp 才区分 GPU/CPU 瓶颈，升档被迟到窗口打回则指数延长重试间隔。

**已核实出处**
- https://github.com/Zicore/swash （核验日期 2026-12-20；MIT）；在线 Demo：https://zicore.github.io/swash/
- 源码与文档：`src/shaders/{foam,surf}.wgsl`、`src/sim/{surf.wgsl,sand/grid.wgsl}`、`src/audio/dsp/surf.ts`、`docs/notes/`、`lab/`、`package.json`
- 完整报告：[benchmarks/reports/2026-12-20-swash.md](../benchmarks/reports/2026-12-20-swash.md)

---

## 2026-12-20 · `HarukiExplorer/tsubunova` — 离线浏览器 3D 特效编辑器：自研受限 shader 子集 + 真三引擎导出 + 本地 MCP

**一句话震撼点**：它不把“浏览器特效”停在播放页：粒子 + 自研受限着色器语言（只允许标量表达式、白名单函数、≤256 操作，禁循环/条件/重赋值/纹理），240 个部件 / 72 种组合离线可编辑，直接导出到 **Unreal Engine / Unity / Godot**（仓内是真 C++/C#/ShaderLab 插件）或 64 帧透明 PNG 翻页图集/视频，并通过本地 MCP 让 Codex/Claude 设计、预览、比对与打包特效。

**验真结论**（Track A，四维 **8.8 / 10** → PASS）
- 确定性探针 `audit_repo.mjs`：364 文件 / 273 源码 / 代码占比 **0.75** / **2,258,217 B**（JS 1.80 MB + C++ 160 KB + C# 137 KB + CSS 95 KB + HLSL 12 KB + WGSL 10.9 KB + ShaderLab 3.9 KB），`hasTests: true`（`test/` **75 个文件**），MIT，`redFlags` 为空；4.5 天 166★ / 17 fork，在线 Demo HTTP 200。
- 目录体量：`web/` 134 文件（`tsubunova.wasm` 1.85 MB、`shader.mjs` 16.7 KB、四语 locales）、`scripts/` 28（`verify{,-shaders,-unreal,-godot,-gpu,-parts}.mjs`、`build.mjs`、`check-release.mjs`）、`unreal/` 13、`unity/` 11（`TsubuNovaSimulation.cs` 51.4 KB）、`godot/` 9、`core/` 6（`preview.cpp` + `surface.inc / spatial.inc / forces.inc / animation.inc / fog.inc`）、`lib/` 23、`mcp/` 6。
- 发布真实：`v4.6.0`（2026-12-19）资产 `TsubuNova-Windows-x64.zip` 52.0 MB、`TsubuNova-Node.zip` 15.8 MB、`TsubuNova-Parts.zip` 7.8 MB、`TsubuNova-Flipbooks.zip` 281.4 MB + `SHA256SUMS.txt`。
- 源码抽读 `scripts/build.mjs`：用 `clang++ --target=wasm32 -mbulk-memory -nostdlib -fno-exceptions -fno-rtti core/preview.cpp` 编出 `web/tsubunova.wasm`（导出 `noise/cloud/shade/addLayer/solveVolume/rayRow` 等 30+ 符号），并从 Unity `.cginc` 单源生成 Unreal `.inl` 与 GLSL `web/optics.mjs`。
- `web/shader.mjs`：`compileShader()` 做 token 化、≤3072 字符/≤256 操作上限与白名单函数校验，产出 AST 供 GPU 编译器或 CPU 解释器；`shaderGuide` 把输入变量、surface 形态与示例写给模型。`mcp/server.mjs`（32.6 KB）用 JSON Schema + id 正则约束工具入参（禁裸路径），支持 `previousManifestId` 增量 patch 导出；`test/` 75 个测试覆盖 MCP 导出/编辑、表面几何、部件复用、音效、Providers。
- 分项：震撼度与原创性 2.7/3、源码真实性 2.8/3、可蒸馏 1.8/2、信噪比与活跃度 1.5/2。
- 扣分点：README 极长、营销感偏重、4.5 天发到 4.6.0 节奏很猛；wasm 为预编译产物（本轮未重编）；未本地启动编辑器实跑 `node --test` / `verify`。

**核心原理拆解**
1. **受限 shader DSL 换安全与可校验**：标量赋值 + 白名单函数，无循环/条件/重赋值/纹理采样；同一 AST 既可编译 GPU 也能 CPU 解释，模型生成的 shader 无法越权或死循环。
2. **单源多端渲染统一**：C++ core 编 wasm 供浏览器，构建脚本从 Unity CGINC 生成 Unreal 与 Web GLSL 版本，使光照/表面模型在三端一致。
3. **项目即数据 + Schema 校验**：特效保存为 `.tsubunova.json`/可编辑 PNG，项目 schema 直接约束 MCP 入参（`additionalProperties:false`、数量上限、id 正则），模型只能组合合法层与预设。
4. **面向游戏落地的导出**：引擎插件代码 + 事件表 + 音效清单 + `SetTargetLocation / SetRadius / Play` 复用接口，支持增量补丁导出与多级质量 ID。

**为我所用（Actionable Distillation）**
- **最小试用**（Node 22.15+ 或 Windows 便携包；离线零 API Key）：
  ```bash
  npm test && node scripts/verify-shaders.mjs
  node server.mjs          # http://127.0.0.1:4317/
  node mcp/server.mjs      # 本地 stdio MCP
  ```
- **可直接搬的“模型可写 shader”沙箱**：标量表达式 + `return vec4`、禁循环/条件/重赋值/纹理；硬预算（≤3072 字符、≤256 操作、≤8 shader/场景）；AST 双后端（GPU 编译 + CPU 解释）；把语言手册压成一段 guide 给模型。
- **Agent 素材工具模板**：MCP 入参用 JSON Schema + 正则限 id 禁路径，预览工具直接回渲染图，导出走 `previousManifestId` 增量 patch ZIP。

**已核实出处**
- https://github.com/HarukiExplorer/tsubunova （核验日期 2026-12-20；MIT）；在线 Demo：https://tsubunova-demo.h72067341.workers.dev/
- 源码与文档：`web/shader.mjs`、`mcp/server.mjs`、`scripts/build.mjs`、`scripts/verify-*.mjs`、`core/surface.inc`、`unity/TsubuNovaSimulation.cs`、`unreal/.../TsubuNovaCore.h`、`test/`、Release `v4.6.0`
- 完整报告：[benchmarks/reports/2026-12-20-tsubunova.md](../benchmarks/reports/2026-12-20-tsubunova.md)

---

## 2026-12-19 · `maxliebscher/animaJS` — 263 种野生动物由参数表程序化长出，步态与捕食生态全是代码

**一句话震撼点**：它不是一堆下载的动物模型，而是用 30+ 个构造器 + 物种比例表程序化长出 **263 个模型 / 42 包 / 210 个欧洲栖息地配置**：马能按 ↑/↓ 在 walk→trot→canter→gallop 之间连续混合步态而不丢机位，猫会追着自己的爪子洗脸，红隼俯冲抓田鼠、椋鸟群飞、萤火虫求偶；最狠的是整个生态模拟（固定 30 Hz 积分、确定性种子、饥饿/警觉/捕食/繁殖/迁徙、近远两档 LOD）**完全不依赖 Three.js**，单测可直接对事件流断言。

**验真结论**（Track A，四维 **8.9 / 10** → PASS）
- 确定性探针 `audit_repo.mjs`：309 文件 / 138 源码 / 代码占比 0.45 / **1,682,476 B**（JS 1.59 MB + TS 50 KB），`hasTests: true`（`test/*.test.mjs` 约 10 个 + `tsc -p test/tsconfig.json`），MIT，`redFlags` 为空；3.8 天 124★ / 25 fork / 4 issue，单作者（与 12-16 入主库的 `WeedsJS` 同作者），`0.5.1`。
- 目录体量：`src/` 584 KB（`wildlife.js` 55.3 KB、`wildlife-motion.js` 33.6 KB、`ungulates.js` 34.2 KB、`carnivores.js` 32.1 KB、`woodland.js` 24.3 KB、`gamebirds.js` 23.6 KB、`ecology.js` 12.5 KB、`groom.js`、`wildlife-gaits.js`、`stride-blend.js`、`footfall.js`、`joints.js` 等 40+ 模块）、`tools/` 650 KB（`birds.mjs` 33.8 KB、`poultry.mjs` 31 KB、`livestock.mjs` 28.3 KB、`portraits.mjs`、`ungulates.mjs`、`carnivore-heads.mjs`、`butterflies.mjs` 等 30+ 生成器）、`test/` 268 KB（`animals.test.mjs` 31.7 KB、`mustelids.test.mjs` 22.7 KB、`wildlife.test.mjs` 12.2 KB、`types.ts` 50.4 KB）、`extras/` 22.4 MB 可选雕刻资产、`assets/` 214.9 MB GLB 包、`docs/` 15.2 MB（`API.md` 36 KB、`REGIONS.md` 24.7 KB、`WILDLIFE.md` 15.5 KB、`VALIDATION.md` 15.5 KB、`MOTION.md` 11.1 KB）。
- `tools/birds.mjs` 确为比例表驱动：按 `torso x/y/z, head, bill, tail, leg, wing chord` 给 round/thrush/finch/wren/owl/falcon/stork/heron/kingfisher 等 30+ 体型表，配合 `bird-colours.mjs` 羽色规则生成变体；`src/animals.js` 16.2 KB 汇总物种目录。
- `src/wildlife.js`：`createWildlife({seed, limit, population, patches, near, far, environmentAt, canSee, walkable, profiles, bounds})` 校验非法输入（NaN、未知物种、重复 id、`__proto__`），内部 `newSeed` 确定性 LCG、空间索引 `spatialIndex()`（动物 near 7 / far 26 两档）、事件日志最多 192 条、行为状态集与捕食/求偶/育幼/避雨/迁徙逻辑；注释明确“无需 Three.js 对象或 GLB，Actor 在两次绘制间保留；宿主可加速季节而不加速扇翅”。
- 测试断言：`test/wildlife.test.mjs` 要求每个区域物种都有食物/避难所/可达亲属、速度 ≤ 冲刺、视觉 ≥ 警觉、猎物合法，并验证饥饿会动态选择可见食物、非法输入抛 `RangeError`/`TypeError`。
- 诚实披露：README 列出当前已知视觉问题（胡须几何与近景胡须重叠、部分猫姿势颈部扭转），并说明 24 个活体遭遇与 12 个可选雕刻资产对比方式。
- 分项：震撼度与原创性 2.7/3、源码真实性 2.8/3、可蒸馏 1.8/2、信噪比与活跃度 1.6/2。
- 扣分点：单作者、仓库因资产体积偏重；本轮未本地运行 `npm test` 或浏览器 Demo，视觉观感依据文档/媒体与源码推断。

**核心原理拆解**
1. **物种 = 一行参数表**：躯体比例、羽色/毛色、步态与行为档案都是数据，构造器统一展开成带关节/变体的网格，扩展 20 个物种只需加表与少量特例。
2. **步态是连续混合的物理节奏**：步幅/支撑相/摆动相由实测比例驱动，速度控制 walk/trot/canter/gallop 权重；落脚接触标记与地形采样对齐，避免穿地滑步。
3. **生态与渲染解耦**：固定 30 Hz 积分 + 生物钟双时钟、注意力错峰、远近 LOD；`createWildlife` 可在无 WebGL 环境跑单测，宿主只负责把 Actor 画出来。
4. **生态筛选先于加载**：`ecology.js` 用九维生境（季节/小时/湿度/天气/覆盖/水/花/人工光/生物群系）先筛物种清单，按需加载 GLB 与雕刻资产。

**为我所用（Actionable Distillation）**
- **最小试用**（Three.js r185）：
  ```bash
  npm install three@0.185.1 https://github.com/maxliebscher/animaJS/archive/main.tar.gz
  node -e "import('animajs').then(m=>console.log(Object.keys(m)))"   # 查看导出 API
  npm test        # node --test test/*.test.mjs && tsc -p test/tsconfig.json
  ```
  在线看效果：`https://maxliebscher.github.io/animaJS/?species=kestrel&activity=hunt&biome=meadow`、`?living=kestrel`、`?species=horse&activity=walk&contacts=1`。
- **可迁移的四招**：
  1. **参数表 + 构造器**生成大量物种变体，而不是手工资产堆叠；
  2. **接触标记（contacts）**把足/翅与地形的接触点可视化并断言，是检查步态穿模的低成本工具；
  3. **无渲染生态核心**：固定时钟 + 确定性种子 + 事件日志，让行为逻辑可单测、可回放；
  4. **两档空间索引 LOD**：近处 30 Hz 完整思考、远处降频更新，支撑 256 Actor 上限。
- **游戏直接用**：把 `createWildlife` 当野外/农场 NPC 行为层，GLB 包放进 `public/animals/` 即可接入自己的 Three.js 场景。

**已核实出处**
- https://github.com/maxliebscher/animaJS （核验日期 2026-12-19；MIT）
- 在线 Demo：https://maxliebscher.github.io/animaJS/
- 探针与源码抽读：`README.md`、`package.json`、`src/wildlife.js`、`src/wildlife-gaits.js`、`src/ecology.js`、`tools/birds.mjs`、`test/wildlife.test.mjs`、`test/types.ts`
- 完整报告：[benchmarks/reports/2026-12-19-animajs.md](../benchmarks/reports/2026-12-19-animajs.md)

---

## 2026-12-19 · `juggrnaute/rayengine` — 5 天造出真·路径追踪游戏引擎：参考追踪当 ground truth，自研时域降噪 + 编辑器 MCP

**一句话震撼点**：它不是“把传统光栅渲染再加个光追开关”，而是从第一行就只做路径追踪：天空云、体积雾、带岸线尾迹的水、玻璃、地形、粒子和天气全部由同一套追踪光照明；引擎自带一个**慢而精确的参考路径追踪器**当 ground truth，自研 **RayDenoiser** 时域网络（从 Intel OIDN 权重再训练）负责实时画面，还能把整条相机轨迹抓帧给降噪器打分；编辑器里所有操作都是可撤销的 `Command`，并直接暴露成本机 HTTP MCP 给 Agent。

**验真结论**（Track A，四维 **8.4 / 10** → PASS）
- 确定性探针 `audit_repo.mjs`：919 文件 / 777 源码 / 代码占比 **0.85** / **10,689,581 B**（C++ 9.35 MB + HLSL 1.17 MB + CMake 91 KB + Python 40 KB），`hasTests: true`（`tests/` 139 文件 2.18 MB），CMake 构建，`CLAUDE.md` 8.1 KB，Apache-2.0，`redFlags` 为空；5.1 天 85★ / 10 fork / 0 issue，单作者，5 天连发 `v0.1.3`→`v0.1.7-alpha`，最新 `RayEngine.v0.1.7-alpha.zip` 48.3 MB。
- 渲染本体：`src/` 468 文件 6.39 MB——`LightingPass.cpp` 95.2 KB、`PathTracePass.cpp` 22.2 KB（NVRHI binding layout：≤128 B push constants、TLAS、多路 SRV/UAV 纹理与缓冲）、`SkyPass.cpp` 36.5 KB、`FogPass.cpp` 34.1 KB、`PostPass.cpp` 35.7 KB、`ParticlePass.cpp` 29.2 KB、`SceneUpload.cpp` 38 KB、`OceanPass.cpp`、`DeformPass.cpp`、`RayDenoiser{Stage,Temporal,Network,File,Check}.cpp`；`shaders/` 172 文件 1.52 MB——`PathTraceDxr.hlsl`、`Brdf.hlsli` 17.2 KB、`SceneAccess.hlsli` 52.3 KB、`LightTree.h` 12.6 KB、`shaders/raydenoiser/Frame.hlsl` 79.2 KB、`Conv3x3*.hlsl`、`Renderer.hlsl`。
- 编辑器 / Agent：`src/agents/{McpServer,McpHttp,McpBridge,EditTools,SceneTools}.cpp`（18.5 + 6.2 + 8.4 + 32.7 + 33.2 KB），本机 HTTP MCP 暴露场景编辑；`CLAUDE.md` 写明所有编辑器改动走命名场景 ID 的 `Command`（撤销/重做/MCP 共用），相机/命令/控制台无 GPU 依赖且可测。
- 工程诚实度：`docs/decisions/` **21 份 ADR**（场景/预置格式、GPU 场景契约、表面着色器、地形/草/树、D3D12 Agility SDK、Jolt 物理、体积云、声音、Ogg 编码等）；`docs/release-notes.md` 逐日记录可感知变化与测量口径（RTX 4070 Super 上 0.3–0.4 ms 等）；`docs/reference.html` ~2 MB 单页手册由 `tools/docs` 生成且测试防陈旧；`tests/` 含 `GameCodeTests.cpp` 135.7 KB、`ProjectContentTests.cpp` 77.2 KB、`EditorTests.cpp` 59.1 KB、`CloudTests.cpp` 59 KB、`NestedPrefabTests.cpp` 52.8 KB、`McpTests.cpp` 42.5 KB 等 139 文件；`RayPlayer.exe` 可脱离编辑器运行 `Game.raypack` + `Code.dll`（zstd 压缩、手改拒读）。
- 依赖与许可：17 个第三方全部走 git submodule（Donut/NVRHI、flecs、Jolt、ImGui、ufbx、Recast、miniaudio、FreeType、HarfBuzz、bc7enc 等），`THIRD_PARTY.md` 逐项列许可证；NVIDIA 专有 DLSS 库不随仓/不打包，仅用户主动在编辑器安装时从 NVIDIA 获取。`NOTICE` 写明 Copyright 2026 Tyler Ray、Apache-2.0、RayDenoiser 网络由 Intel OIDN 权重再训练。
- 平台门槛（已核实）：Windows 10/11 x64 + 硬件光追 GPU + **Shader Model 6.10** 驱动（2026-12 仅 AMD Agility 26.20.12.04 / Intel Beta 32.0.101.9261 / NVIDIA 开发者驱动 635.05）、Visual Studio 2026；首次构建下载 DXC 与 Agility SDK。
- 分项：震撼度与原创性 2.8/3、源码真实性 2.8/3、可蒸馏 1.4/2、信噪比与活跃度 1.4/2。
- 扣分点：Windows + SM 6.10 硬件强绑定，本轮无法本地编译运行；单作者 5 天 Alpha；`THIRD_PARTY.md` 首句“license pending”与 `NOTICE`/LICENSE 不一致（陈旧文案）；未见 CI 配置。

**核心原理拆解**
1. **双追踪器互为证伪**：实时路径追踪每帧独立（不靠累积），噪点交给 RayDenoiser；编辑器内置慢速精确参考追踪器与 `--capture/--capture-targets` + `tools/capture/score.py` 对同一帧/整条相机轨迹打分，降噪器好坏变成可测数字。
2. **时域降噪按“是否可信”保留历史**：光照突变、物体移动的阴影、亚像素抖动都会让历史失效，RayDenoiser 用运动/阴影/光照标记决定保留多少过去；网络输入按字节紧凑打包，输出半精度直通放大。
3. **镜面走主表面替换、多灯走光树**：平滑金属反射直接追踪镜面背后的表面并直接照明，保持清晰；数百灯用自建 light tree 采样；玻璃/水/雾/粒子共享同一套追踪光照。
4. **编辑器即命令日志**：所有 UI 改动生成 `Command`，天然支持撤销/重做与 MCP 工具调用；运行时打包只收游戏真正引用的场景与资产，`raypack` 单文件携带并拒绝手改。

**为我所用（Actionable Distillation）**
- **最小试用**（Windows 10/11 x64 + RTX/光追 GPU + SM 6.10 驱动 + VS 2026）：
  ```powershell
  git clone --recursive https://github.com/juggrnaute/rayengine
  cd rayengine
  cmake -S . -B build -G "Visual Studio 18 2026" -A x64
  cmake --build build --config Release --target RayEngine
  build\bin\RayEngine.exe --new-project C:\Games\Demo --create-scene Scenes/Field.scene --scatter 100000
  build\bin\RayEngine.exe --project C:\Games\Demo --create-fog-sample
  ```
- **可直接吸取的四个设计**：
  1. **参考实现当 ground truth** + 自动轨迹抓帧打分：任何实时降噪/实时 GI/超分项目都该内置“慢速精确模式”并 CI 打分；
  2. **时域历史信任标记**：光照变化/移动阴影区域降历史权重，解决静态场景干净、一动就拖影/鬼影的老问题；
  3. **编辑器 Command 化再暴露 MCP**：先有可撤销命令层，Agent 工具只是命令的另一个调用方；
  4. **游戏打包只收引用闭包**：`raypack` 按场景→资产闭包递归收集、zstd 压缩并校验，避免整库打包。
- **给 Agent 的规则文件写法**：`CLAUDE.md` 把“每项行为变更同提交测试与文档”“不碰 external/”“用户可感知变化必须写 release notes”“影响 >0.2 ms 要带开关”写成可检查约束，而非泛泛而谈。

**已核实出处**
- https://github.com/juggrnaute/rayengine （核验日期 2026-12-19；Apache-2.0）
- 探针与源码抽读：`README.md`、`CLAUDE.md`、`NOTICE`、`THIRD_PARTY.md`、`.gitmodules`、`docs/release-notes.md`、`docs/decisions/`、`src/render/`、`src/agents/`、`shaders/raydenoiser/`、`tests/`、GitHub Releases `v0.1.3–v0.1.7-alpha`
- 完整报告：[benchmarks/reports/2026-12-19-rayengine.md](../benchmarks/reports/2026-12-19-rayengine.md)

---

## 2026-12-18 · `Prithvi-Web/cinematic-city-blender` — 零下载资产的 8K 程序化曼哈顿：先量相机与太阳再堆细节，并配一套“视频反解相机/光影”Skill

**一句话震撼点**：10 秒 8K 航拍短片里的 7,496,077 个三角形、5,454 个对象、1,311 个行人与 150 辆车**没有一样是下载的**，全部由 1.1 MB Python 在 Blender 里用代码生成，并在一台 16 GB 的 MacBook Air M5 上无风扇渲完；更值钱的是随仓发布的 `cinematic-blender-shots` Skill——`matchmove/solve.py` 用三次多项式相机路径 + 稀疏 LM 从实拍片段反解焦距/机位/尺度，`sun.py` 从人影推太阳方向，`check.py` 用 FFT 仿射拟合量抖动，把“拍得像电影”拆成 10 道带数值门槛的闸门。

**验真结论**（Track A，四维 **8.8 / 10** → PASS）
- 确定性探针：217 文件 / 100 源码 / 代码占比 0.46 / 1,162,937 B（Python 1.12 MB + Swift 25 KB + Shell 14 KB），`hasTests: true`（`lib/textures.py`、`kit_test.py`、`lookdev_test.py`），无包管理 manifest（纯脚本工程），`skill/cinematic-blender-shots/SKILL.md`（12.9 KB），MIT，`redFlags` 为空；建仓 1.8 天 231★ / 20 fork，单作者 5 次提交。
- 发布物：Release `v1.0` 带 `Cinematic_City_8K_24fps.mp4`（202.4 MB）、`4K`（100.5 MB）与 `Cinematic_City_Blender.zip`（1.28 GB）；`media/` 47 个对照素材含 `final_frame.jpg`、逐区放大图、`evolution.jpg`、`layers.jpg`、`mistake_missing_textures.jpg` 与 8.8 MB 练习片段 `practice_clip.mp4`。
- 源码抽读 `source/lib/core.py`（16.9 KB）：numpy 网格构建器 `MB`，`box/cbox/beam/ibeam/angle/cyl` 等原语自动生成米制 UV 与每部件随机数属性 `rnd`（材质据此做色差）、倒角与面裁剪；`lib/textures.py`（23.6 KB）程序化生成 14 种表面贴图（~50 秒）。资产模块体量真实：`kit_roof.py` 129.1 KB、`people.py` 87.7 KB（16 种行人 × 20 步态相位，步幅绑定位移不滑步，1,000+ 行人转向避让）、`street.py` 78.6 KB、`vehicles.py` 64.3 KB、`backdrop.py` 62.9 KB、`r1/r2/tower` 屋顶等 ~250 KB、`signs.py` 25 KB；`pipeline/atmos.py` 用太阳阴影贴图驱动低分辨率体积网格做无噪声光束/雾，`comp.py` 做调色合成。
- 技能工具（9 脚本 ~38 KB）：`solve.py`（5.8 KB）三次多项式相机轨迹 + 每点 3D 坐标、稀疏 `least_squares(lsmr)`、多焦距初值（20/28/40/60/85 mm）、Cauchy 型迭代权重与 8→0.8 px 逐级剪点，输出 `GOOD SOLVE` / `WEAK SOLVE`；转角 < 4° 时拒绝给焦距并提示 `LENS NOT KNOWN`，需 `lens.py` 求焦距后 `--hold` 重解；`level.py`（6.8 KB）区分 `--known`（地面长度）与 `--tall`（高度，混用会让相机低 3 倍）；`sun.py`（1.9 KB）从人影反推太阳方向；`track.py`、`rectify.py`、`pick.py`、`zoom.py` 配套。
- `source/check.py`（4.6 KB）：`overlay` 半透明灰盒对位；`ratio` sRGB→线性光算亮度比；`tiles` 切 1920×1080 瓦片逐块目检 8K；`shimmer` FFT 相位相关 + 高斯-牛顿仿射拟合量化镜头运动补偿后的残余抖动。
- 可复现性与诚实性：`SKILL.md` 把流程写成 10 道硬门槛 gate（求解 < 0.8 px、灰盒角点 < 5 px、亮比 < 20%、模块 < 2 M 三角形且无 STUB、评审无 ≥ 3 级故障等）并附故障修复表；`examples/village`（新 Claude 凭 skill + 一句话 31 分钟做成 4.29 M 三角形雪村，并借此找出 13 处 skill 缺陷）与 `examples/harbour`（23 分钟；非完全盲测的相机反解 26.7 mm vs 真值 26.5 mm、39.3 m vs 40.0 m、7.2° vs 7.2°）；README 与 `docs/14-mistakes.md` 主动交代不足（陡坡砖墙像胶合板、行人不蹬车、信号灯不变、行人无面孔，仅 macOS + Blender 5.3.1 实测）。
- 分项：震撼度与原创性 2.8/3、源码真实性 2.6/3、可蒸馏 1.9/2、信噪比与活跃度 1.5/2。
- 扣分点：单人 1.8 天快照、仅 macOS 验证；8K 成片与 1.28 GB 场景包本轮未下载逐帧复核，三角形数/渲染耗时采信 README 与脚本输出。

**核心原理拆解**
1. **先对齐相机与太阳，再堆细节**：灰盒阶段把相机轨迹、焦距、体块、太阳方向定死后才允许加细节；错误相机上的细节全是浪费。
2. **零件化 + 每件一个随机数**：每块木板/玻璃/桥墩独立建模并带 `rnd`，材质读取它做轻微色差，重复件靠实例化；真实感来自“没有两件完全一样”。
3. **光在后期补**：太阳阴影贴图驱动低分辨率体积网格做光束与雾，几秒一帧且无 Monte Carlo 噪声；改 `look.json` 几秒重合成不重渲。
4. **用像素验收而非预览验收**：每道闸门对全尺寸输出切瓦片逐块看，并用数值脚本量化对位、亮比与抖动；评审-修复循环有明确停止条件。

**为我所用（Actionable Distillation）**
- **最小试用**（Blender 5.3+、Python 3 + numpy/scipy/OpenImageIO + ffmpeg；macOS 实测）：
  ```bash
  git clone https://github.com/Prithvi-Web/cinematic-city-blender && cd cinematic-city-blender/source
  python3 -m pip install numpy scipy OpenImageIO
  python3 lib/textures.py && ./assemble.sh cinematic_city.blend   # 约 45 秒重建整城
  cd .. && ./install.sh                                            # 安装 Claude Code Skill
  ```
- **视频测量三件套**：
  1. 平移/摇镜类实拍可用**三次多项式相机路径 + 稀疏 LM** 同时解相机与三角化特征点；
  2. **焦距可观测性判据**：转角 < 4° 时焦距不可信，先由竖直/平行线求焦距再固定重解；地面长度与高度标尺分开建模；
  3. **人影测太阳**：脚点 + 影尖即可得方位/高度角，6 个人影约 ±1°。
- **程序化视觉工程法**：灰盒先行；零件化 + 每件随机数；阴影贴图驱动的无噪声体积雾；瓦片评审 + FFT 抖动量化；Skill 写成带门槛与停损条件的 gate 表。
- **Agent Skill 范本**：SKILL.md 明确“不要跳过任何 gate”、每个 gate 的数值标准、常见故障表与何时停止（同一模块 8 次预览或连续 2 次无进步），并要求最终如实报告已知缺陷。

**已核实出处**
- https://github.com/Prithvi-Web/cinematic-city-blender （核验日期 2026-12-18；MIT）
- 源码与文档：`source/lib/{core,textures}.py`、`source/assets/*`、`source/check.py`、`source/pipeline/{atmos,comp}.py`、`skill/cinematic-blender-shots/SKILL.md`、`skill/.../scripts/matchmove/{solve,lens,level,sun,track}.py`、`docs/00–14`、`examples/{village,harbour}/README.md`
- 完整报告：[benchmarks/reports/2026-12-18-cinematic-city.md](../benchmarks/reports/2026-12-18-cinematic-city.md)

---

## 2026-12-18 · `voyager-so/physika` — 给 Agent 的刚体/破碎物理引擎：10 个调用、错误自带修复方案，百万骨牌 15 分钟烘完

**一句话震撼点**：它在 Jolt Physics 之上自研了固定胶合接缝的断裂求解层、碎片与 CPU 烟尘，把 Blender 里“建场景 → 炸楼/百万骨牌 → 预览 → 改”压成 **10 个 Agent 友好调用**（`fracture / debris / smoke / bake / preview / help / intent / inspect / remove / clear`），任何拒绝都返回带 `fix` 的 JSON；八个双边完成场景比 Blender 内置刚体烘焙快 **2.4×–21.9×**（98 万骨牌 15 分 01 秒，10 万碎石 10.4×，14.5 万张骨牌 21.9×），且修复了 Blender 未碰先塌的问题（加固塔楼 7,174 块下坠 → 0）。

**验真结论**（Track A，四维 **8.5 / 10** → PASS）
- 确定性探针：198 文件 / 151 源码 / 代码占比 0.76 / 1,045,531 B（C++ 484 KB + Python 529 KB + CMake 19 KB + C 13 KB），`hasTests: true`，manifest 含 `engine/CMakeLists.txt` + `python/pyproject.toml`，`skills/physika/SKILL.md`，`redFlags` 为空；建仓 1.8 天 323★ / 16 fork。
- 许可：`NOASSERTION` 实为分部件双许可（引擎与 CLI：MIT OR Apache-2.0；Blender 插件：GPL-3.0-or-later；第三方 `engine/NOTICE` 列明 Jolt 5.7.0 / Manifold 3.5.5 / xxHash 0.8.3）。
- 发布：48 小时内 `0.1.0 → 0.2.0 → 0.2.1` 三版，每版附 macOS/Linux/Windows 扩展 ZIP、3 平台 wheel、`dominoes.blend` 与 `SHA256SUMS`；PyPI `physika 0.2.1` 已核实可查（3 个 wheel）。
- 源码抽读 `engine/CMakeLists.txt`（17.8 KB）：`FetchContent` 锁定 Jolt commit + SHA256，再对 5 个 Jolt 源文件做带逐文件哈希校验的 overlay 补丁（上游变动直接 configure 失败），说明不是简单套壳。自研核心：`engine/solvers/fracture/glue.cpp`（44.4 KB）做胶合接缝的力/力矩平衡与断裂，`cut.cpp`（17.8 KB）+ `equilibrium.h`（5.1 KB），`rigid/{solver,bodies,mesh,fields,impact}.cpp` 共 ~99 KB，`debris/chips.cpp` 11.7 KB，`dust/{cloud,solids}.cpp` 24.8 KB，`world/{rigid,runtime}.cpp` 75.5 KB；`core/vsim/` 是带 manifest/checkpoint/inspect 与 Philox 确定性随机流的场景容器；`engine/README.md` 写明 C ABI 2、resume、cgroup v2 配额感知线程池与碎片稳定 ID。
- Blender 插件与 Python 层 ~220 KB（17 文件）：`__init__.py` 25.4 KB、`export.py` 47.3 KB、`fracture.py` 14.2 KB（Manifold 实体切分、保留三角面 ID 重贴 UV）、`relief.py` 13.1 KB、`fields.py` 14.6 KB、`debris.py` 13.3 KB、`dust.py` 6.9 KB、`schema.py` 13.4 KB 等；`SKILL.md` 写清 10 个调用、`precut` 与 `impact` 两种破碎模式、材质预设与 JSON 错误示例（含 “Did you mean ‘voxel’?” 与 `fix`）。
- 测试：`blender/test_headless.py` 115 KB（约 34 组）、`test_take.py`、`test_upgrade.py`；`engine/tests/check_engine.py` 74.9 KB（29 个检查：resume / resting_hull / host_fields / publication_limits / mesh_inertia / debris / dust_output / dust_collisions / impact_emission / collision_shapes / invalid_inputs / timing / breaking / structures / sleep / fracture_load_checks 等）外加 `capi.c`/`core.cpp`/`vsim.cpp`/`world.cpp`；`python/test_{cli,standalone,vsim}.py`；`examples/test_examples.py`。
- 基准文档 `docs/benchmarks.md` 给出三次原始计时、帧数/fps/子步/迭代、测试机（Blender 5.2.1 LTS，EPYC 9B14）、逐场景判定口径，并诚实标注估计项（百万骨牌 Blender 为按 10,458 块外推，写 “estimate only”）与失败项（Galton 板 Blender 跑到 80.98 GiB 被停），同时声明“两求解器在相同设置下运动可不同，这些是场景特定结果而非普遍物理精度”。
- 分项：震撼度与原创性 2.6/3、源码真实性 2.6/3、可蒸馏 1.8/2、信噪比与活跃度 1.5/2。
- 扣分点：公开历史只有 3 次 squash 提交、GitHub 贡献者列表为空（作者署名 “Physika” 未绑定账号），开发过程不可复核；基准与“15×”为作者自测，本轮未装 Blender 5.2 实跑；仅 CPU 刚体/破碎/首版烟尘，平面切口且烟尘每柱上限 1,048,576 粒子。

**核心原理拆解**
1. **预切 + 胶合接缝的混合破坏**：提前把网格切成带体积的块（或 `mode="impact"` 碰撞超阈时再断），块间由带强度上限的 Fixed 胶合键连接；刚体由 Jolt 解算，接缝受力/断裂由自研 `Glue` 接触监听与平衡求解完成，兼顾真实碎裂与大规模稳定。
2. **为 Agent 设计的接口面**：固定 10 个动词、每个参数可 `help()` 自描述、每个拒绝返回 `code/message/fix` 的 JSON；`preview(frames)` 让 Agent 看图后再改，而不是盲跑。
3. **确定性可续跑的烘焙格式**：vsim 容器 + manifest + tick 索引 + checkpoint/resume + Philox(scene seed, emitter) 随机流；碎片带 64 位稳定 ID 与区间，渲染阶段不依赖插件。
4. **速度来自工程取舍**：网格按真实表面碰撞（去掉 Blender 隐式 4 cm 余量）、确定性多核求解、避免百万级对象上的逐对象 Python 回调。

**为我所用（Actionable Distillation）**
- **最小试用**（Blender 4.5+，macOS Apple Silicon / Linux x64 glibc 2.38+ / Windows x64，无需 GPU）：
  ```bash
  uvx physika install-blender
  uvx physika doctor --json
  blender -b --disable-autoexec --python-exit-code 1 -P examples/run.py -- tower-split physika --tiny
  # 同一场景用 Blender 内置对照：把 physika 换成 blender
  ```
- **“Agent 友好工具接口”四件套**：
  1. **错误即数据**：`{ok:false, code:"module.reason", message, fix}`，`fix` 必须给可执行下一步，Python API 与 CLI `--json` 同构；
  2. **`help(name)` 自描述**：单位、范围、预设、一个示例，不逼 Agent 背文档；
  3. **写入 → 预览 → 看图 → 清除重来** 的闭环；
  4. **场景是数据、求解器是纯批处理**：天然可 checkpoint/resume 与跨端复现。
- **图形/物理借鉴**：预切块 + 可断 Fixed 接缝；去掉碰撞余量贴合真实网格；确定性 RNG 按“场景种子 + 命名发射器”派生；上游依赖补丁用哈希锁死。
- **基准写法范本**：三次原始值 + 中位数 + CPU 绑定 + 判定口径 + 失败/估计标注（“estimate only”），可直接套用到自己的 benchmark 文档。

**已核实出处**
- https://github.com/voyager-so/physika （核验日期 2026-12-18；引擎 MIT OR Apache-2.0，Blender 插件 GPL-3.0-or-later）
- 发布：GitHub Releases `v0.1.0` / `v0.2.0` / `v0.2.1`；PyPI `physika 0.2.1`
- 源码：`engine/CMakeLists.txt`、`engine/NOTICE`、`engine/README.md`、`engine/solvers/fracture/glue.cpp`、`blender/physika/fracture.py`、`blender/test_headless.py`、`engine/tests/check_engine.py`、`skills/physika/SKILL.md`、`docs/benchmarks.md`、`python/pyproject.toml`
- 完整报告：[benchmarks/reports/2026-12-18-physika.md](../benchmarks/reports/2026-12-18-physika.md)

---

## 2026-12-18 · `Baylel-Games/susuki` — 像素风“精灵堆叠”WebGPU 引擎：12 万切片 2 ms 画完，还能无头截图/录音/自动通关

**一句话震撼点**：它把像素画对象做成多层“精灵堆叠”，每片切片实例化成一个 quad 并按抬升高度写深度——**完全不用排序**，相机从俯视转到近侧视都自然遮挡，镜头 pass 再读高度图一次性算光照/描边/灯晕/地面投影与雨雾；更对 Agent 胃口的是 `--bench` 无头模式：`--shot` 出帧、`--wav` 出声、`--video` 出片、`--scene fight-test` 让机器人自动打完并打印 PASS/FAIL。

**验真结论**（Track A，四维 **8.0 / 10** → PASS）
- 确定性探针：1,229 文件 / 87 源码 / 代码占比 0.07（约 1,056 个文档/美术资源文件，仓库 ~290 MB 主要来自赛车示例资产）/ 566,505 B（Rust 322.9 KB + WGSL 40.6 KB + HTML 122.3 KB + JS 80.7 KB），`hasTests: true`，`Cargo.toml`，`AGENTS.md` + `CLAUDE.md`，MIT，`redFlags` 为空；建仓 4.1 天 150★ / 11 fork，3 位贡献者 51 次提交（andthattoo 45 / ardasem 5 / duckducknomi 1）。
- 引擎（`src/` 21 文件）：`render.rs` 44.5 KB 实现 5 个 pass（slices → effects → lamps → spread → light），切片实例 64 B，`DEPTH_RANGE = 1024.0` 把抬升高度除以 1024 当深度；`shaders/slices.wgsl` 12.2 KB 按 `un-squash → un-rotate → floor` 精确复刻参考 JS 渲染器采样，含风弯曲（按高度整像素侧移）、`TREAD` 踩草凹坑、pusher 遮挡窗口镂空；`shaders/light.wgsl` 20.5 KB 单次全屏 pass 做光照/描边/灯晕（1/8 灯掩码）/地面/阴影/昼夜/溪流/雨雾/有序抖动；`app.rs` 64.3 KB 定义 `Play` trait（`update/auto/done/report/focus/ui/sound/paused`）与 `--bench/--shot/--shot-frame/--shot-scale/--frames/--wav/--video/--size/--day/--rain/--fog/--scene` 等无头参数；`scene.rs` 54.5 KB、`collide.rs` 28.6 KB、`ui.rs` 21.6 KB、`sound.rs` 18.2 KB、`sprites.rs` 17.3 KB、`save.rs` 15.6 KB（带备份与损坏恢复）、`level.rs` 8.4 KB、`files.rs` 4.0 KB（桌面/浏览器打包）。
- 四个可玩游戏：`field`（`game.rs` 75.9 KB：34,527 个对象、120 Hz 固定步长战斗、格挡/旋风/气流、脚本化 `fight-test` PASS/FAIL 且失败退出码 1）、`lamplighter`、`rainstrike`（6 区港口格斗）、`viraj`（Aegean Rally：26 车 10 赛段 + 自动驾驶 PASS/FAIL，占约 240 MB 资产）。
- 测试与自检：`tests/native_save.rs` 13.1 KB；`--compare` 与参考渲染器逐像素比对（93 张图无像素差 > 2/255；城市 5 对象 15 图共 904,000 像素仅 250 个因光晕舍入不同）；`AGENTS.md` 8.6 KB 把无头命令、`Play::auto/report` 优先实现原则与引擎陷阱（仅最近 16 盏灯、移动 Still 对象要 `regrid`、120 Hz tick 计时、Opus 不支持等）写死。
- 实测数据（README，RTX 5080/Vulkan/release 离屏）：城市 10,104 对象 960×540 下 0.5 ms/帧（14,000 切片）、1080p 1.3 ms（50,000 切片）、整城 5504×3620 9.2 ms（375,000 切片）；field 34,527 对象 960×540 下 2.0 ms/帧（118,000 切片）；10 万对象 1080p 1.6 ms；“Not done yet” 诚实列出十余条（无真人手感调参、仅一张桌面 GPU 与一个 Chromium 短测、无 CI、透视物体点窗未在运动中观察等）。
- 分项：震撼度与原创性 2.3/3、源码真实性 2.4/3、可蒸馏 1.7/2、信噪比与活跃度 1.6/2。
- 扣分点：代码占比仅 0.07；原型阶段、只在 Windows/Vulkan 一台机器与一个 Chromium 短测、无 CI；帧耗时与 `--compare` 本轮未在本机编译复现。

**核心原理拆解**
1. **切片即实例，高度即深度**：每片一个实例化 quad，抬升高度映射为深度缓冲，天然遮挡无需排序；一片一像素映射保证像素画精确不糊。
2. **几何 pass 写高度，光照单 pass 统一算**：切片 pass 同时写 Rg16Uint（高度 + 灯/影/对象标志），`light` pass 据邻域高度差推导墙面/受光边/描边，灯晕先经 1/8 掩码筛掉无灯区域；雨雾/昼夜/抖动同 pass 完成。
3. **引擎不知游戏，游戏全可自测**：`Play::auto/report` 让游戏自己玩并输出 PASS/FAIL，配合 `--bench --shot --wav --video` 让 Agent 不看窗口也能验收。
4. **像素一致性保险**：`--compare` 把新渲染器与原 JS skill 渲染器逐像素对照，重构改坏了画面能被数字抓住。

**为我所用（Actionable Distillation）**
- **最小试用**（Rust 工具链；`cargo test` 不需 GPU）：
  ```bash
  git clone --filter=blob:none --no-checkout https://github.com/Baylel-Games/susuki && cd susuki
  git sparse-checkout set --no-cone '*' '!examples/viraj/**' && git checkout main
  cargo test --release
  cargo run --release --example field -- --bench --scene fight-test
  cargo run --release --example field -- --bench --size 640x360 --frames 342 --shot out/shot.png --shot-scale 2
  ```
- **“Agent 可验证游戏/图形项目”范式四件套**：无头参数固定输入/输出；`Play::auto()` + `report() -> bool` 自带断言；与参考实现逐像素回归；`AGENTS.md` 只写陷阱硬规则。
- **图形技巧**：切片按高度写深度替代排序；R16Uint 携带高度/标志供全屏后处理；1/8 掩码 + 扩散限缩灯光循环；风与踩草用整像素侧移/切片裁剪保持像素网格。

**已核实出处**
- https://github.com/Baylel-Games/susuki （核验日期 2026-12-18；MIT）；站点 https://susuki.baylel.games
- 源码：`src/render.rs`、`src/app.rs`、`src/shaders/{slices,light}.wgsl`、`src/{scene,save,ui,sound}.rs`、`examples/field/{main,game,field}.rs`、`tests/native_save.rs`、`AGENTS.md`、`Cargo.toml`
- 完整报告：[benchmarks/reports/2026-12-18-susuki.md](../benchmarks/reports/2026-12-18-susuki.md)

---

## 2026-12-17 · `TiElixir/blender-anything` — 手机拍一段房间视频，先解出真实米制相机与尺寸再进 Blender，每个物体标明“实测 / 估计 / 猜测”

**一句话震撼点**：它不让模型凭画面目测建模，而是用自写的联合求解器从手机视频里**同时解出每帧相机位姿和墙面/地面/屋顶平面**，靠地砖、砖块或门高把整个场景定到真实米制，再把带标准误的尺寸交给脚本在 Blender 里重建、拟合手机逐帧曝光与灯光；扫地机器人 App 的户型图、手机 LiDAR 扫描都能拿来当“第二意见”交叉证伪。

**验真结论**（Track A，四维 **9.1 / 10** → PASS）
- 确定性探针：46 文件 / 18 源码 / 代码占比 **0.39** / 150,649 B Python，`hasTests: true`，`requirements.txt`（numpy / scipy / pillow），`skills/blender-anything/SKILL.md`，MIT，`redFlags` 为空；1.0 天 257★ / 19 fork。
- 源码抽读 `skills/blender-anything/scripts/solve_scene.py`（25.6 KB）：自写相机模型（yaw/pitch/roll + 焦距 + k1 畸变）、统一平面约束（`vertical/level/plane` + 房间多边形角点，首个竖面固定消规范自由度）、点投影到 1–3 个所属面（超 3 面直接报错）、**图着色分组的数值雅可比** + Huber 型鲁棒代价 `2*(sqrt(1+r²)-1)` + 自适应阻尼 Levenberg–Marquardt；`resect()` 多航向搜索初值、`repair()` 摘除不一致相机/点重放、`relations` 支持已知距离（门高 2.1 m）、`grids` 把地砖接缝当精确间距；结果带 `stderr` 标准误。
- `scripts/scan.py`（44.4 KB）：手写 PLY（ASCII/二进制含 list 面片）/OBJ/LAS 读取器，`prepare / align / feed / cameras` 分别做清理找墙、与解算结果比对偏差、用扫描距离定尺、导入 RealityScan 相机。
- `tests/test_solver.py`：Room（含斜墙、26 机位、1.5 px 手标噪声、2% 错标、半米/15° 初值偏差）、Street（两面立面 + 斜屋顶 + 已知门高）、NoSurfaces（绕单体环拍）三套带真值场景；断言“全部相机求解 / 点中位误差 < 2 cm / 房间边长误差 ≤ 4 cm / 85% 的点落在自身 3σ 内”。`examples/{night-room,courtyard}` 各带 `clip.mp4` + `scene.json` + `truth.json`；CI 在 Python 3.10 与 3.13 上跑全部单测。
- `SKILL.md`（9.1 KB）把流程写成 `frames → marks → solve → measure → build → light → compare` 闭环，强制 `evidence(obj, 'measured'|'estimated'|'guessed', …)` 证据表，并写明“视频里有人的家”隐私边界（不出现人、替换可读屏幕/照片/车牌、未经要求不上传素材）。
- 分项：震撼度与原创性 2.8/3、源码真实性 2.7/3、可蒸馏 1.9/2、信噪比与活跃度 1.7/2。
- 扣分点：建仓 1 天、单作者 6 次提交；作者自述只在 Claude Code + Claude Opus 5.5 上试过；精度表来自合成测试片（脚本放标点 + 人手级噪声），真实手机视频的模糊/遮挡泛化未知；本轮未安装 Blender 5 实跑端到端重建。

**核心原理拆解**
1. **先量后建**：先解相机与平面几何得到带 σ 的米制尺寸，再让脚本按数据建模，避免目测猜尺寸。
2. **第二来源只做证伪**：扫地机户型图、LiDAR 扫描、RealityScan 点云用来核对墙角与比例（“墙歪 19°，地图显示 18°”），不替代解算。
3. **证据分级进资产**：`measured` 只指求解器或三角化放下的点，不是“看着像”；`estimated` / `guessed` 必须写明理由，让下游知道哪块能信。
4. **曝光先行再做颜色**：先拟合每帧曝光与镜头雾化，再调灯光与材质色偏，否则是在拟合手机自动曝光。

**为我所用（Actionable Distillation）**
- **最小试用**（需要 Blender 5、ffmpeg、Python 3.10+）：
  ```bash
  git clone https://github.com/TiElixir/blender-anything && cd blender-anything
  python -m unittest discover tests -v
  # Claude Code：/plugin marketplace add TiElixir/blender-anything
  #             /plugin install blender-anything@blender-anything
  ```
- **可直接搬的“视频 → 带误差 3D”四件套**：① 把房间/立面/屋顶/地面统一归约成平面，点只按所属面投影；② 已知尺寸或网格间距作为关系项进最小二乘，而不是事后整体缩放；③ 每个坐标输出标准误 σ，验收看“是否落在 3σ 内”；④ 把 `evidence(level, reason, err_cm)` 写进产物，任何 AI 重建真实场景的管线都该抄。
- **Agent Skill 写法借鉴**：把“什么时候不该用”（大片植被/地形/水面/人群直接劝退）、每步该读报告哪个字段（median miss、SCALE IS A GUESS、WEAK DEPTH）和隐私边界写成可执行指令，是约束型 Skill 的范本。

**已核实出处**
- https://github.com/TiElixir/blender-anything （核验日期 2026-12-17；MIT）
- 源码：`skills/blender-anything/scripts/solve_scene.py`、`skills/blender-anything/scripts/scan.py`、`skills/blender-anything/SKILL.md`、`tests/test_solver.py`、`examples/{night-room,courtyard}/`
- 完整报告：[benchmarks/reports/2026-12-17-blender-anything.md](../benchmarks/reports/2026-12-17-blender-anything.md)

---

## 2026-12-16 · `felixpy/tailfin` — 浏览器里的 WebGPU 飞行模拟器：322 个目的地，云是光线步进算出来的

**一句话震撼点**：打开一个网页就能飞——自动巡航停在少女峰上空，按 `2` 进驾驶舱、`K` 拍照、`M` 换天气；322 个目的地、可分享的 flyby 航线、参数化涂装工作室，体积云不是贴图而是在 TSL 节点图里做屏幕空间光线步进。

**验真结论**（Track A，四维 **8.5 / 10** → PASS）
- 确定性探针：461 文件 / 330 源码 / 代码占比 0.72 / 2.39 MB TypeScript+Python，`hasTests: true`，MIT，`redFlags` 为空。
- `src/atmosphere/clouds/cloud-raymarch-shader.ts`（21.1 KB）：three.js **TSL 节点式着色**（`Fn`/`Loop`/`If`/`property`/`screenCoordinate`/`isBackgroundDepth`/`getViewPosition`），在 WebGPU 下用场景深度做全屏体积云步进，不侵入几何管线。
- 测试是按系统拆的领域测试而非 smoke：`flight-dynamics`、`lateral-control`、`attitude`、`clouds`、`lighting`、`map-readiness`、`avionics`、`a350-clearance`、`flyby`、`flight-album`、`gamepad-input`、`flight-session`、`language` 等 30+ 个文件——**“地形瓦片是否就绪”是被断言的产品行为**。
- 资产是脚本生成的：`studio/sr22t/fuselage.py`(20.6 KB)、`studio/sr22t/textures_livery.py`(20.0 KB) 生成机身与涂装，对应 README 的 Livery studio；`src/navigation/world-tours.catalog.ts`(28.4 KB) 是 322 个目的地目录；`scripts/playtest.mjs`(20.9 KB) 自动试飞。
- 最近提交含真实外部 PR（#12 修 A350 主起落架舱门与轮子、#10 修贡献者头像透明度），双语 README + CONTRIBUTING/SECURITY/三类 issue 模板齐全。
- 分项：震撼度与原创性 2.6/3、源码真实性 2.8/3、可蒸馏 1.5/2、信噪比与活跃度 1.6/2。
- 扣分点：地形瓦片依赖外部在线地图服务，离线只剩本地小块；WebGPU 需桌面 Chrome + 硬件加速；建仓 2.5 天，机队与目的地仍在快速变化。

**核心原理拆解**
1. **姿态环 + 位置环 + auto-level**：按住持续转、松开自动回正，可关闭以保持姿态；点按做微调，键鼠/手柄/触屏共用一套语义。
2. **屏幕空间体积云**：用场景深度与视图位置在片元里步进采样，云层不参与几何排序，能任意叠在地形与机体上。
3. **“就绪”是显式状态**：地形加载拆成可断言的 `map-readiness`，避免飞进空区块。
4. **分享即状态**：一次 flyby 是“机型 + 位置 + 光照 + 相机计划”的可粘贴文本，导入方先预览再飞——场景复现变成数据契约。

**为我所用（Actionable Distillation）**
- **最小试用**（桌面 Chrome + WebGPU）：
  ```bash
  git clone https://github.com/felixpy/tailfin.git && cd tailfin
  pnpm install --frozen-lockfile && pnpm dev   # localhost:5173
  ```
- **可搬三点**：① TSL 写体积云，配合 `isBackgroundDepth` 只对天空算云；② 把资源加载拆成具名就绪态并写测试，别在 `onLoad` 里堆逻辑；③ “持续输入 + 松开回正”比“按一下固定转多少度”更好上手，且 auto-level 要做成可关闭开关。
- **产品化**：把某个视角编码成可分享文本（机型+位置+光照+相机轨迹），既能传播，也是天然的回归测试样例。

**已核实出处**
- https://github.com/felixpy/tailfin （核验日期 2026-12-16；MIT）
- 源码：`src/atmosphere/clouds/cloud-raymarch-shader.ts`、`src/navigation/world-tours.catalog.ts`、`studio/sr22t/*.py`
- 完整报告：[benchmarks/reports/2026-12-16-tailfin.md](../benchmarks/reports/2026-12-16-tailfin.md)

---

## 2026-12-16 · `maxliebscher/WeedsJS` — 一个种子长出 95 种植物：器官原语 + 物种参数表，近景远景自动换档

**一句话震撼点**：它不给你一堆 `.glb`，而是给“叶片、花、荚、芒”这些**器官原语**加一张**物种参数表**（高度/行距/根隙/柔度/LOD 档/色值），再用一个种子长出番茄、葡萄藤、蕨类、干草甸——而且能收：切甘蓝外层叶留在原地，甜菜要单独抬起，土豆得顺着匍匐茎找。

**验真结论**（Track A，四维 **8.4 / 10** → PASS）
- 确定性探针：156 文件 / 94 源码 / 代码占比 0.60 / 1.16 MB JS，`hasTests: true`，MIT，`redFlags` 为空。
- `src/` 下 **52 个按植物学拆分的模块**（`crops.js` 47.3 KB、`grass.js` 33.8 KB、`garden-vines.js` 33.8 KB、`berry-bushes.js` 32.8 KB、`vine-form.js` 27.5 KB、`roots.js`、`stems.js`、`tissue.js`、`vineyard.js`、`marsh.js`、`great-ferns.js`…），不是一个大文件写完。
- `src/plants.js`（792 行）：`plantBuilder(species)` 编译物种构建器；`plantShape(kind, variant, seed, compact, underground)` 同时控制变异、种子、近远景、地上/地下；导出 `helpers = {vec, direction, across, step, paint, leaf, grain, flower, pod, awn, pi, turn}` 作为器官原语。
- `src/species.js`（9.9 KB）：`profile()` 冻结每物种的 `{height, rowSpacing, spacing, clearance, flex, detail, mid, green, gold, …}`（番茄 1.22 m / 行距 0.91 / 根隙 0.53 / flex 0.144；攀援豆 1.82 m 带 `pole: .014`）；`edible()` 定义 `harvest:'pick'` 与整株提起两种语义，并区分一年生与果园多年生。
- 调用方 API 直接可量：`createPlantGeometry`、`getPlantData({lod, maturity})`、`createStandGeometry`、`plantCatalog.<species>.lods`。
- 分项：震撼度与原创性 2.4/3、源码真实性 2.7/3、可蒸馏 1.7/2、信噪比与活跃度 1.6/2。
- 扣分点：建仓 1.6 天，95 条目/23 群系只抽查了参数表与模块结构，未逐物种渲染核对；纯 CPU 生成几何，超大规模仍依赖 stand 实例化；只提供 Three.js 生态适配。

**核心原理拆解**
1. **器官原语与物种表分离**：原语管“怎么长一个器官”，参数表管“这个物种多大、多密、什么颜色”，换物种只换数据。
2. **种子驱动变异**：`seed` 不同则形态不同，一片田不会看起来像复制粘贴。
3. **两档表示**：近景有独立子房/花瓣/浆果，远景退化为简化形状并复用实例缓冲——这是“95 种还能跑”的关键。
4. **收获是状态迁移**：`pick` 与整株移除语义分开，被采过的植株保留残留几何（外叶、茬），比删网格更有质感。

**为我所用（Actionable Distillation）**
- **最小试用**（只要几何，不需要渲染器）：
  ```bash
  git clone https://github.com/maxliebscher/WeedsJS.git && cd WeedsJS && npm install
  # import { createPlantGeometry, getPlantData, createStandGeometry, plantCatalog } from 'weedsjs/geometry'
  # createPlantGeometry('dandelion', { growth: 0, cutHeight: 0.022 })
  ```
- **可搬四条**：① 参数表冻结、几何函数只消费参数；② 器官原语化（`leaf/flower/pod/awn` 各一个函数）；③ 近景单 mesh + 远景实例化 stand，按距离切换；④ 收获/修剪做状态机，保留残留几何。

**已核实出处**
- https://github.com/maxliebscher/WeedsJS （核验日期 2026-12-16；MIT）
- 源码：`src/plants.js`、`src/species.js` 及 `src/` 下 52 个植物模块；文档 `docs/API.md`
- 完整报告：[benchmarks/reports/2026-12-16-weedsjs.md](../benchmarks/reports/2026-12-16-weedsjs.md)

---

## 2026-12-15 · `cayden970207/nb3-pixel-character-craft` — 先程序化生成 IK 人体当底稿，再让 AI 只负责“换皮”：像素角色从此可复现

**一句话震撼点**：它不指望扩散模型一次画出 8 方向一致的像素小人，而是先把两骨骼 IK 生成的灰模按 10 倍以上整数放大印到洋红底卡上，让 Nano Banana 3 只做风格迁移，再用**梯度自相关测出模型实际像素步距 + 亚像素网格相位对齐 + 块中心采样**，把结果无损抽回 1 像素精确的透明精灵图；横版左右双向只需 1 次生成，靠像素镜像补齐。

**验真结论**（Track A，四维 **8.6 / 10** → PASS）
- 确定性探针：494 文件 / 5 源码 / 代码占比 0.01（478 个“文档”绝大多数是必需的像素卡与示范图），200 KB Python + HTML，`SKILL.md`，`redFlags` 为空；根目录 `LICENSE` 为 **CC0-1.0（素材）+ MIT（代码）** 双许可，GitHub 的 `NOASSERTION` 已读原文证伪。
- **本地实测一：生成器可复现**。直接运行 `build_side2_mannequins.py`，重生成 `idle/walk/run/jump` 四条 256×128 动画，逐帧 `clips=0`；与仓库已提交版本逐像素对比 **max diff = 0（32,768 像素全一致）**，证明它是确定性程序化生成，不是手工摆图。
- **本地实测二：拼装器端到端可用**。用一条 4 帧 `R` 条带跑 `assemble_sheet.py --perspective side2`，自动镜像出 `L`，输出 256×128 RGBA，并生成 QC 侧车：`totalClipFrames: 0`、`floatingFootRows: []`、`maxBobSpanPx: 1`、`maxHeadCxWobblePx: 0`、`headPixelBoilPct: 2.41`、`qc.pass: true`。
- 源码抽读：`extract_nb3_strip.py`（30.9 KB）用 10×10 亚像素相位搜索最小化单元内方差，`_detect_native_period()` 用梯度自相关反推 6–10 倍步距，`remove_magenta_and_defringe()` 做洋红边界去污；`build_mannequin_library.py`（37.5 KB）是真实的接触/下沉/经过/抬升四相位 IK 步态引擎。
- 分项：震撼度与原创性 2.7/3、源码真实性 2.7/3、可蒸馏 1.9/2、信噪比与活跃度 1.3/2。
- 扣分点：真正的“换皮”仍依赖闭源 NB3，本轮无法验证复杂发型/长裙/半透明材质的稳定性；无单元测试；1.9 天 640★ 需观察第二周维护。

**核心原理拆解**
1. **把“生成”降级为“换皮”**：比例、朝向、步态、脚底基线全由确定性 IK 给定，模型只负责颜色与细节；出错空间从“骨架+位置”压缩到“纹理”。
2. **整数倍放大 + 块中心采样**：2K 画布上每个虚拟像素占 7–13 个真实像素，采样只取每块中心 45% 区域，天然避开抗锯齿与 JPEG 边缘。
3. **从图像测网格，而不是假设网格**：亚像素相位对齐 + 梯度自相关，让同一套代码兼容模型不同批次的输出尺度。
4. **镜像换一半算力**：iso8 只生成 5 个 canonical 朝向，side2 只生成 `R`；其余镜像得到，8 方向全套从 10 次调用降到 5 次。

**为我所用（Actionable Distillation）**
- **最小试用**（零安装，`uv` 自动拉依赖）：
  ```bash
  git clone https://github.com/cayden970207/nb3-pixel-character-craft.git
  cd nb3-pixel-character-craft
  uv run --with pillow --with numpy python3 tools/build_side2_mannequins.py
  uv run --with pillow --with numpy python3 tools/assemble_sheet.py \
    --perspective side2 --archetype side_chibi_64 \
    --input-dir <条带目录> --prefix hero --output out/hero_walk.png --emit-meta
  ```
- **四个可迁移模式**：
  1. **确定性底稿 + 生成式上色**：任何需要多帧一致的 AI 资产，先程序化生成骨架/UV/深度底图，再让模型做风格迁移；
  2. **整数倍放大再降采样**：目标 64px 就渲染到 ≥640px，再按块中心采样；
  3. **从图像里测周期**：梯度自相关找网格，适用于像素图、棋盘、UI 九宫格等“AI 输出→规则网格”的还原；
  4. **镜像省一半**：左右对称资产只生成一侧，另一侧镜像 + QC 校验。
- **可抄的 QC 阈值**：`maxBobSpanPx <= 1`、`floatingFootRows == []`、`maxHeadCxWobblePx == 0`、`headPixelBoilPct < 3%`。

**已核实出处**
- https://github.com/cayden970207/nb3-pixel-character-craft （核验日期 2026-12-15；素材 CC0-1.0 / 代码 MIT）
- 源码：`tools/extract_nb3_strip.py`、`tools/build_side2_mannequins.py`、`tools/assemble_sheet.py`、`SKILL.md`、`LICENSE`
- 完整报告：[benchmarks/reports/2026-12-15-nb3-pixel-character-craft.md](../benchmarks/reports/2026-12-15-nb3-pixel-character-craft.md)

---

## 2026-12-14 · `Leonxlnx/watershed` — 40 秒 4K60 航拍片，没有一个像素来自贴图或生成模型

**一句话震撼点**：八镜头、40 秒、原生 4K 60 fps 的航拍短片，全部由 Python + ModernGL + GLSL 在集显笔记本上渲染；地形、河道、海浪、植被、鸟群与天空都是程序化的，连湖面反射都复用同一套相机数学。它不是“AI 生成视频”，而是一个**可重渲、可审计、可逐帧验证**的程序化世界。

**验真结论**（Track A，四维 **9.0 / 10** → PASS）
- 确定性探针 `audit_repo.mjs`：447 文件 / 348 源码 / 代码占比 **0.78** / **1.41 MB**（Python 849 KB + GLSL 559 KB），`hasTests=true`，`requirements.txt`，`redFlags` 仅 `no-license`。
- 源码抽读 `src/world.py`（23,345 B）：文件头 `Terrain synthesis and offscreen OpenGL renderer. No image or mesh assets.`；四套场景配置使用真实尺度（`alps 12288×98304`、`winter 768×6144`、`dusk 12288×98304`），自写 GLSL `#include` 递归展开，固定随机种子 `413121`。
- `src/grove.py`（23,595 B）：种子化散布 + 树种筛选 + 每镜头固定 LOD + 阳光 atlas；`lattice()` 网格抖动布点、`noise()` 256×256 LUT 双线性采样、`grade()` 用坡度控制概率，保证同一片森林在不同镜头里长在同一位置。
- `src/shots.py`（3,315 B）：相机以米为单位、Z 轴向上；`Camera.system()` 输出 eye/right/up/dir/lens，`mirror=True` 直接生成湖面反射相机；`lift_clock` 用 `CubicSpline` 单独控制升降节奏，注释写明鸟群穿画与太阳越顶的帧号。
- `build.py`（4,625 B）：`takes.json` 驱动八镜头串行渲染；`check_takes()` 校验时间线连续，并对 `takes/<name>/src` 下所有 `.py` 与 shader 计算 SHA-256，与计划里的 `revision` 比对，快照被改就拒绝构建。
- `src/verify.py`（6,261 B）：用 `ffprobe` 审计成片——严格 60 fps、3840×2160、H.264 High/level 52、`yuv420p`、Rec.709 三项标签、`color_range=tv`、正好 2400 帧、`pts` 连续、所有剪辑点落在关键帧、AAC 48 kHz 双声道且时长误差 < 1 ms。
- 分项：震撼度与原创性 2.9/3、源码真实性 2.8/3、可蒸馏 1.8/2、信噪比与活跃度 1.5/2。
- 扣分点：无 License；仅 1 次提交；完整重渲需数小时与数十 GB 工作空间，本轮未端到端重跑。

**核心原理拆解**
1. **场 + 侵蚀 + 着色器变形**：地形不是一张高度图，而是多层场叠加（大脊、排水、碎石沉积、细碎裂），暴露岩面再由 shader 做三维变形；所以镜头贴近山体时仍有体积感。
2. **同一世界，多镜头复用**：八镜头共享同一套地形、河道、植被种子与相机数学；湖面反射只是把同一相机镜像一次，不是单独做一套假反射。
3. **生产快照即代码版本**：`takes/` 保存成片时的精确源码，`takes.json` 记录每个快照的 SHA-256；任何改动都会让 `build.py check` 失败，保证“成片对应哪一版代码”可追溯。
4. **验收写成程序**：`verify.py` 把分辨率、帧率、色彩标签、关键帧、音频时长全部变成断言；不是“人眼看没问题”，而是“机器说交付合格”。

**为我所用（Actionable Distillation）**
- **可直接搬的确定性图形管线**：
  1. **种子化世界**：所有随机散布都用固定 seed + 位置哈希，保证跨镜头、跨重渲一致；
  2. **生产快照 + 哈希**：把成片对应的源码目录整体快照，构建前校验 SHA-256；
  3. **交付断言**：用 `ffprobe` 检查帧率、分辨率、色彩标签、关键帧与音频时长，失败即拒绝交付；
  4. **相机即数据**：相机路径写成可序列化的位置/朝向/焦距，反射相机由同一函数镜像生成。
- **最小试用**（Python 3.13 + OpenGL 4.5 + FFmpeg）：
  ```bash
  git clone https://github.com/Leonxlnx/watershed.git && cd watershed
  python3.13 -m venv .venv && .venv/bin/python -m pip install -r requirements.txt
  .venv/bin/python build.py check
  .venv/bin/python build.py stills --shots 0 1 4 7
  ```
  先看 `proof/` 里的静帧，再决定是否跑 `build.py pilot` 低分辨率成片。
- **程序化地形借鉴**：`world.py` 的 `Field` 采样 + `grove.py` 的坡度/海拔/河道筛选，可直接用于任何“大地图植被散布”或“程序化景观”项目。

**已核实出处**
- https://github.com/Leonxlnx/watershed （核验日期 2026-12-14；无 License）
- 成片：Release `v1.0.0` 的 4K（987 MB）与 Full HD（202 MB）
- 源码：`src/world.py`、`src/grove.py`、`src/shots.py`、`build.py`、`src/verify.py`
- 完整报告：[benchmarks/reports/2026-12-14-watershed.md](../benchmarks/reports/2026-12-14-watershed.md)

---

## 2026-12-14 · `w1379/Edinburgh-Through-the-Lens` — 用 OSM + LiDAR 在 Blender 里重建可继续行走的爱丁堡老城

**一句话震撼点**：它不是“生成一张像爱丁堡的图”，而是先用 OpenStreetMap 街道与 Scottish Public Sector LiDAR 高程搭出真实街区骨架，再程序化砌出砂岩立面、石阶、屋顶、雨后积水与煤烟雨痕；14 张街景、14 段运镜与两个 360° 全景共用同一套几何，打开工程可以从 Waverley Bridge 继续往前走。

**验真结论**（Track A，四维 **8.8 / 10** → PASS）
- 确定性探针 `audit_repo.mjs`：308 文件 / 254 源码 / 代码占比 **0.82** / **2.23 MB**（Python 2.21 MB），`hasTests=true`，`requirements.txt`，`AGENTS.md`，`redFlags` 仅 `no-license`。
- 源码抽读 `src/stone.py`（7,653 B）：`Coursed ashlar and snecked masonry, shaped voussoirs, battered block corners.`；`battered()` 为每块石头生成独立闭合壳——外轮廓按 `bevel` 随机内缩、正面深度微扰、背面按墙厚拉出体积，每个面单独赋 `tone` / `age` / UV，近景能看到真实石缝与风化差异。
- `src/weather.py`（5,960 B）：文件头写明 `All channels are generated from openings and geometry. There are no photographic inputs in this module.`；红通道煤烟、绿通道潮湿窗台、蓝通道金属氧化；`runoff()` 从开口/窗台/落水管/基础高度生成水源，再做带阻尼的重力下渗与多尺度噪声；八个街区各有自己的 atlas 范围与像素密度。
- `src/choreography.py`（4,552 B）：14 台相机、车轴/路缘接触、旗帜与行人全部烘焙进 Blender 时间线，成片不依赖外部 Python 回调；相机四元数关键帧处理符号翻转，`F–J` 镜头保留已有 gate/handles，只对新增段落 padding。
- `tools/build.py`（3,702 B）：30 多个街区部件先串行生成共享地图/坡度缓存与桥梁网格，再并行构建其余街区；每个街区构建后强制检查 `cache/<zone>.bin` 与 `cache/<zone>-weather.png`，缺一个就退出。
- `docs/prompt.md`：公开完整创作提示词——从 Waverley Bridge 真实机位出发，自行研究 Google Maps / Earth / Street View 与摄影作品，扩展成可探索街区，强调砂岩、风化、锈迹、煤烟、雨痕、湿地反射与阴天空气感。
- 分项：震撼度与原创性 2.7/3、源码真实性 2.8/3、可蒸馏 1.7/2、信噪比与活跃度 1.6/2。
- 扣分点：无 License；构建依赖 Blender 5.2 LTS + Python 3.12，README 示例为 Windows PowerShell；成片使用 NVIDIA DLSS 5，本轮未本地重跑完整构建。

**核心原理拆解**
1. **真实数据先行**：OSM 提供街道拓扑，LiDAR 提供高程；先有可信的街区骨架，再谈材质与氛围，避免“泛英伦风”假景。
2. **程序化砌石**：每块石头是独立几何壳，尺寸、倒角、正面深度、色调与老化度都按种子变化；石缝来自几何间隙而不是贴图线条。
3. **风化由几何驱动**：雨水从开口、窗台、落水管与基础出发，按重力下渗形成煤烟/潮湿/锈蚀三通道；没有照片输入，所以换一栋楼也能重新烘出合理的雨痕。
4. **一套几何，多种产物**：静帧、运镜、全景都从同一份街区数据生成；改一处街道，所有机位同步更新。

**为我所用（Actionable Distillation）**
- **可直接搬的“数据驱动城市”四步**：
  1. **GIS 骨架**：OSM 街道 + DEM/LiDAR 高程 → 街区边界、坡度、建筑基底；
  2. **程序化构件**：砌石、窗洞、屋顶、台阶各写一个生成器，尺寸/倒角/色调用种子控制；
  3. **几何驱动材质**：从开口与落水管生成 runoff map，再做重力下渗，而不是手绘脏迹；
  4. **同一几何多输出**：静帧相机与运镜相机共享场景，构建脚本校验缓存与 atlas 完整性。
- **最小试用**（Blender 5.2 LTS + Python 3.12）：
  ```bash
  git clone https://github.com/w1379/Edinburgh-Through-the-Lens.git && cd Edinburgh-Through-the-Lens
  python -m pip install -r requirements.txt
  python tools/assets.py fetch
  python tools/build.py prepare
  python tools/build.py preview --view 01
  ```
- **可迁移的细节**：`weather.py` 的“开口/窗台/落水管 → 水源 → 重力下渗 → 多尺度噪声”流程，可直接用于任何建筑立面的程序化污渍；`stone.py` 的独立石块壳适合做近景可破坏/可替换的立面。

**已核实出处**
- https://github.com/w1379/Edinburgh-Through-the-Lens （核验日期 2026-12-14；无 License）
- 在线作品：https://w1379.com/works/edinburgh/
- 源码：`src/stone.py`、`src/weather.py`、`src/choreography.py`、`tools/build.py`、`docs/prompt.md`
- 完整报告：[benchmarks/reports/2026-12-14-edinburgh.md](../benchmarks/reports/2026-12-14-edinburgh.md)

---

## 2026-12-13 · `dyfcalid/code-any-shape` — 一张图，一次前向，直接写出可编辑的 3D 程序

**一句话震撼点**：它的输出不是 mesh，而是**程序**。一个 4B 视觉语言模型读一张物体图，一次前向写出 GeoFunc Python；Blender 执行程序重建形状，改一行常量（齿轮齿数、展位格数、安装俯仰角）形状就跟着变——把 render-and-compare 从推理阶段搬进了训练阶段。

**验真结论**（Track A，四维 **9.1 / 10** → PASS）
- 确定性探针 `audit_repo.mjs`：263 文件 / 171 源码 / 代码占比 **0.65** / 3.10 MB Python，`hasTests=true`，Apache-2.0，`redFlags` 为空；论文 arXiv 2612.11712，权重 `Dyfcalid/code-any-shape-4b`，数据 `Dyfcalid/CAS-600K`。
- 源码抽读 `code_any_shape/model.py`：极短系统提示词（“只输出代码”）、EXIF 校正、丢 alpha、`MAX_NEW_TOKENS=12288`，并实现 loop stop——检测末尾 ≤128 token 的周期重复，连续 4 次即提前停止，避免退化循环烧满 token。
- `code_any_shape/execute.py`：模型输出先 `extract_code`（容忍代码围栏/散文），再交 `geofunc.run`；Blender 5.0.1、单线程、sandbox、运行前 reset、随机种子由 item key 固定；批量按 item 隔离到独立 Blender 进程（8 workers、600 s / 32 GB 上限）。
- `geofunc/docs/spec.md`：GeoFunc 1.0 正式规范，用 RFC 2119 定义程序形式、执行契约、坐标单位、惰性值、布尔/孔洞/装配、确定性与 conformance suite；明确固定 Blender 5.0.1 的几何语义。
- `code_any_shape/bench.py`：CAS-Bench 全链路 generate → execute → score，指标含 `exec`、`success`、`chamfer`、`f-score@0.02`、`iou`，按 domain 汇总、可多 seed 复现。
- 分项：震撼度与原创性 2.8/3、源码真实性 2.9/3、可蒸馏 1.9/2、信噪比与活跃度 1.5/2。
- 扣分点：仓内只有 1 次 `Initial release` 提交；端到端推理需 ≥16 GB NVIDIA GPU + Blender 5.0.1，本轮未跑 4B 模型。

**核心原理拆解**
1. **程序即 3D 表示**：mesh 是一次性结果，程序是可编辑的参数化描述；模型学的是“如何用几何词构建”，而不是“如何回归顶点”。
2. **语言—运行时—模型三层同源**：GeoFunc 规范固定语义，`docs/api.md` 从 registry 生成 prompt-sized 词表，模型只在这套受控词表里输出；执行器负责把惰性值 realize 成 GLB。
3. **把迭代成本前移**：传统 image-to-3D 在推理时反复渲染比对；它把 render-and-compare 变成训练信号，推理只做一次前向。
4. **确定性优先**：固定 Blender 版本、固定种子、每程序 reset，保证同一程序每次生成同一 mesh；这是能拿来做 benchmark 的前提。

**为我所用（Actionable Distillation）**
- **最小试用**（Linux + Python 3.11+ + 16 GB NVIDIA GPU）：
  ```bash
  git clone https://github.com/dyfcalid/code-any-shape.git && cd code-any-shape
  pip install -e .
  export GEOFUNC_BLENDER=/path/to/blender-5.0.1-linux-x64/blender
  geofunc doctor
  cas generate examples/images/skateboard.png
  ```
  只跑程序不跑模型：`cas run outputs/skateboard.py`。
- **可直接搬的“结构化生成”范式**：
  1. 为目标产物定义一门**小而完整的 DSL**（有规范、有 conformance、有固定运行时）；
  2. 从同一 registry 生成**prompt-sized API 文档**，让模型只看到它需要的词；
  3. 输出后先做**语法/语义提取**，再在沙箱里执行；
  4. 用**确定性种子 + 固定运行时**保证可复现；
  5. 评测同时看执行成功率与几何指标（chamfer / f-score / IoU），而不是单一感知分。
- **可迁移的工程技巧**：`is_looping()` 的周期重复检测（末尾 unit 重复 ≥4 次且跨度 ≥1536 token）可直接用于任何长代码生成，防止模型陷入重复循环。
- **3D 资产管线借鉴**：把“生成 mesh”换成“生成可编辑程序”，天然获得参数化变体、LOD/尺寸调整与可审计的构建过程。

**已核实出处**
- https://github.com/dyfcalid/code-any-shape （核验日期 2026-12-13；Apache-2.0）
- 论文：https://arxiv.org/abs/2612.11712；模型：https://huggingface.co/Dyfcalid/code-any-shape-4b
- 探针与源码抽读：`code_any_shape/model.py`、`code_any_shape/execute.py`、`code_any_shape/bench.py`、`geofunc/docs/spec.md`

---

## 2026-12-13 · `dmitrykurash/vhs-productions` — 69 个模拟“机器本身”的浏览器视频滤镜

**一句话震撼点**：它不是给画面叠一层噪点，而是**把 VHS 卡带、显像管、镜头、磁带机当成物理系统来建模**：NTSC 信号按每行 760 采样、4× 彩色副载波存储，翻录代数、磁头磨损、场同步丢失、行振荡器未锁定都是真实参数；69 个 look 全部在浏览器本地跑，一个 look 就是一行可分享的 URL。

**验真结论**（Track A，四维 **8.8 / 10** → PASS）
- 确定性探针 `audit_repo.mjs`：733 文件 / 102 源码 / 代码占比 0.14 / 1.94 MB TS/JS，MIT，`redFlags` 为空；在线 Demo `https://www.vhs.productions` 返回 HTTP 200，页面 title/描述与仓库一致。
- 源码抽读 `engine/machina/gl/dub-deck.ts`（20.7 KB）：文件头明确这是“画面录到 VHS 卡带、经第二台 deck 翻录 N 次”的模型；NTSC、SP；信号按 480 可见行、两场交织、760 samples/line、4×FSC（14.318 MHz）存储；`gens` 表示翻录代数，`wear` 控制磁头磨损/dropout，`sharp` 是 deck 锐度电路。
- `engine/crt/gl/shaders.ts`（36.8 KB / 753 行）：完整信号链 uniform——水平拖影、色度红早蓝晚、逐行抖动、撕裂带、场同步丢失、行钩、雪花、重影、慢摆、行滑移、消磁、磁带磨损、tracking 带、开机 raster 展开、有序抖动。
- `docs/filters.json`：69 个滤镜的结构化目录（49 个 WebGL2 shader + 20 个 React/SVG/CSS），每个 filter 的 id、分组、参数范围都可机读；一个 look 用 `#A13?track=0.6` 一行 URL 表达。
- 工程体量：`app/tools/smoke.mjs` 333 KB、`app/src/engine/effects.ts` 94 KB、`engine/machina/gl/scan-shaders.ts` 38 KB、`dub.ts` 12.7 KB；`AGENTS.md`/`CLAUDE.md` 给出本地运行与导出方式。
- 分项：震撼度与原创性 2.8/3、源码真实性 2.9/3、可蒸馏 1.8/2、信噪比与活跃度 1.3/2。
- 扣分点：只有 2 次提交、`hasTests: false`；源码占比低是因为 `public/reel/clips/` 有约 90 MB 演示素材。

**核心原理拆解**
1. **建模机器，而不是叠加滤镜**：VHS 的色度延迟、tracking 带、head switching noise 都来自信号/磁头/伺服的真实关系；参数变化因此有“同一台机器不同状态”的连贯感，而不是随机噪点。
2. **按行存信号**：760 samples/line、YIQ 分离、两场交织，让“行抖动/撕裂/场滚动”可以在正确的粒度上发生；这是它看起来像磁带而不是像 post-effect 的根本原因。
3. **两级滤镜体系**：49 个 WebGL2 shader pass 负责信号/镜头/显像管，20 个 React/SVG/CSS 负责图形化/仪器化效果；两类可自由堆叠。
4. **URL 即状态**：整个滤镜栈与参数编码进地址，天然可分享、可版本化、可交给 Agent 复现。

**为我所用（Actionable Distillation）**
- **最小试用**（Node 22+）：
  ```bash
  git clone https://github.com/dmitrykurash/vhs-productions.git && cd vhs-productions
  npm install
  npm start        # http://127.0.0.1:5174
  ```
- **可直接搬的创意工具架构**：
  1. **先写“机器模型”，再写 shader**：把物理量（采样率、磁头磨损、场同步）映射成 uniform，而不是先想视觉再凑参数；
  2. **两级滤镜注册表**：shader filter 与 DOM/SVG filter 分开注册，统一 id/参数 schema，便于 UI 自动生成与 URL 序列化；
  3. **URL 编码完整 look**：`#<id>+<id>?<id>.<setting>=<value>`，让作品可分享、可回归测试；
  4. **浏览器本地处理**：文件不上传，既省服务器也天然隐私友好。
- **色彩/信号细节**：4×FSC 采样与 YIQ 分离是模拟复合视频伪影的关键；如果只做 RGB 模糊，永远做不出“红早蓝晚”的色度爬行。

**已核实出处**
- https://github.com/dmitrykurash/vhs-productions （核验日期 2026-12-13；MIT）
- 在线 Demo：https://www.vhs.productions
- 探针与源码抽读：`engine/machina/gl/dub-deck.ts`、`engine/crt/gl/shaders.ts`、`docs/filters.json`、`app/tools/smoke.mjs`

---

## 2026-12-13 · `Misakago/langcore-live2d-studio` — 一张设定图拆 47 层，浏览器里零 SDK 跑 Live2D + 本地 ARKit 52 追踪

**一句话震撼点**：它把一张角色设定图拆成 **47 个图层**，用纯 WebGL2（无 Live2D SDK）重建可转头、眨眼、微笑的 Live2D 角色：硬件模板缓冲做眼白/口腔/颈部遮蔽，4×4 Bézier FFD 做表情形变，多条耦合摆链做头发/裙摆/猫耳物理，MediaPipe 在本地做 ARKit 52 blendshape 追踪。

**验真结论**（Track A，四维 **8.5 / 10** → PASS）
- 确定性探针 `audit_repo.mjs`：1,787 文件 / 207 源码 / 代码占比 0.12 / 2.74 MB 源码，`hasTests=true`，AGPL-3.0，`redFlags` 为空；1,483 个文档/素材文件主要是角色分层 PNG 与 pack 元数据。
- 源码抽读 `src/engine/webglRenderer.ts`（180 KB / 4,356 行）：真实 WebGL2 渲染器，`gl.STENCIL_TEST` + `stencilFunc/OP` 多段 pass；`u_mode` 区分 normal / wireframe / stencil-mask / cast-shadow / clip mask；`PartRole` 按 BODY_INNER、SKIRT_PLEATED、WHALE_TAIL、CAT_EAR、HEAD_FIN 等部件语义组织。
- `src/engine/faceTracker.ts`（18.6 KB / 565 行）：MediaPipe FaceLandmarker 本地 WASM（`./mediapipe/face_landmarker.task`，无 CDN），映射到 ARKit 52 blendshape，逐通道 One-Euro Filter，隐私模式只画 landmark 线框。
- `src/engine/bezierWarp.ts` + `physics.ts`：4×4 三次 Bézier 曲面 FFD、1D Bézier 路径形变、零 GC 的 `evalCubicWarpDeltaInto`；`Live2DPhysicsEngine` 用多条 `MultiPendulumChain` 驱动前发/侧发/后发/呆毛/猫耳/眼部果冻/睫毛/裙摆/丝带，每条链独立 length/reaction/damping/stiffness/scale。
- 测试与 Skill：`tests/` 下 20+ 个 `node --test` 用例（`faceTrackerMirror` 22 KB、`agentDriver` 19 KB、`holoCard`、`gripBinding` 等）；`SKILL.md` 是六阶段生产流程（分层生成 → 零 SDK rig → 本地 ARKit → Studio UI → Playwright 视觉 QA → Cloudflare 部署）。
- 分项：震撼度与原创性 2.6/3、源码真实性 2.8/3、可蒸馏 1.8/2、信噪比与活跃度 1.3/2。
- 扣分点：仓库同时承担角色商店/定制接单入口，营销链路较重；端到端需要 WebGL2 浏览器与摄像头，本轮未跑完整 Studio。

**核心原理拆解**
1. **模板缓冲做分层遮蔽**：眼白 pass 写入 stencil，虹膜/高光只在 stencil==1 的区域绘制；口腔、颈部阴影同理。这样图层不需要在 PNG 里预切“洞”，换表情时也不会露出底色。
2. **Bézier FFD 做表情形变**：4×4 控制点网格 + 1D 路径形变，让眉毛/睫毛/嘴唇可以沿曲线弯曲，而不是整体缩放；零 GC 版本避免每帧分配。
3. **耦合摆动物理**：每条发链/裙摆链是 `MultiPendulumChain`，有独立阻尼与刚度；头部运动通过 FK 传递到 neck/head，避免大角度时头颈分离。
4. **本地追踪 + 隐私模式**：MediaPipe WASM 完全本地跑，原始 RGB 视频可隐藏，只显示 landmark 线框；One-Euro 在静止时抑抖、快速运动时低延迟。

**为我所用（Actionable Distillation）**
- **最小试用**（Node 20+）：
  ```bash
  git clone https://github.com/Misakago/langcore-live2d-studio.git && cd langcore-live2d-studio
  npm install
  npm run dev
  npm test          # node --test tests/*.test.mjs
  ```
- **可直接搬的“零 SDK 2D 角色”配方**：
  1. **图层 + stencil 遮蔽**：把需要“挖洞”的部件（眼白、口腔、颈部）做成 mask pass，子部件只在 mask 内绘制；
  2. **4×4 Bézier FFD**：用 16 个控制点偏移驱动表情，比骨骼更适合 2D 面部；
  3. **多链摆动物理**：头发/裙摆/饰品各一条链，参数独立调，不要共用一套弹簧；
  4. **本地 ARKit 映射**：MediaPipe landmark → ARKit 52 blendshape → One-Euro → 参数，是一条可复用的 Web 面捕管线。
- **工程借鉴**：`npm run check:packs` 做角色包解耦校验，`SKILL.md` 把“检查实际 alpha、拒绝脸洞/重复脸/硬接缝”写成硬门禁——视觉资产管线也应该有这种可执行验收，而不是只看截图。

**已核实出处**
- https://github.com/Misakago/langcore-live2d-studio （核验日期 2026-12-13；AGPL-3.0，角色素材 CC BY-NC-ND 4.0）
- 探针与源码抽读：`src/engine/webglRenderer.ts`、`src/engine/faceTracker.ts`、`src/engine/bezierWarp.ts`、`src/engine/physics.ts`、`.agents/skills/nb3-live2d-studio/SKILL.md`

---

## 2026-12-12 · `egeozin/open-scenes` — 一张照片变成可交互的 60 fps WebGPU 世界，连灯光都能拖

**一句话震撼点**：它不是把照片贴到几个 3D 盒子上，而是**保留原图像素、在背后建一个度量正确的 3D 世界**——把每盏灯拆成线性 HDR 图层（全部 100% 时逐像素加回原图）、烘 4K normal/roughness/depth G-buffer，再在浏览器里实时叠加可移动的 2-bounce 光线、458 株 Cosserat 植物、70 万被 GPU 剔除的雪花、meshlet 流式几何与 60 Hz Navier-Stokes 烟流。

**验真结论**（Track A，四维 **9.1 / 10** → PASS）
- 确定性探针 `audit_repo.mjs`：383 文件 / 247 源码 / 代码占比 **0.64** / 7.85 MB 源码，`hasTests=true`，`AGENTS.md` + 完整 `wiki/`，MIT，`redFlags` 为空。
- 源码抽读 `web/rt_light.js`（65.7 KB / 1,416 行）：3,600 surfel 直接 PBR 辐照度 → 256 tile VPL 能量守恒压缩 → 半分辨率 32 条分层 SDF 阴影光线 + 时域累积 → 两遍 A-Trous 双边降噪 → 全分辨率 Oren-Nayar + GGX + clearcoat + 湿地面镜面 + 体积 god-ray。`rtTraceSdfShadow` 用 grazing-aware normal offset 与 `h < -0.06 m` 实体阈值消除斜墙体素阶梯伪影，是明确的工程判断。
- 抽读 `web/smoke_ns_webgpu.js`（27.7 KB / 628 行）：平流、压力投影、涡量约束、浮力、障碍物边界全在 GPU 上跑的 60 Hz 三维 NS 求解器。
- 工程佐证：`web/render_webgpu.js` 444 KB、`harness/stages/event_alley_garage.py` 163 KB、`tools/vgm-builder/cluster_dag.hpp` 129 KB；`AGENTS.md` 要求 `verify-live` / `smoke` / `judge` 在 headless Chrome WebGPU 里闭环验证。
- 分项：震撼度与原创性 2.9/3、源码真实性 2.9/3、可蒸馏 1.8/2、信噪比与活跃度 1.5/2。

**核心原理拆解**
1. **静态像素 + 度量 3D 背面**：原图负责“像”，MoGe-2 估深度/相机内参、Blender 拟合地面/墙/路缘负责“真”；新加的 3D 物体因此能正确遮挡、投影、反射，而不是浮在 2D 背景上。
2. **按灯拆 HDR 图层**：每盏灯分成 `base + wall + far + alley` 线性 HDR 层，全部 100% 时逐像素加回原图；于是“调暗某盏灯”不是滤镜，而是物理上正确的光照变化。
3. **G-buffer 让 SDF 软阴影成立**：4K normal/roughness/depth + RNT/Toksvig 抗锯齿，使新增点光源能对原图墙面产生方向正确的明暗与高光。
4. **surfel + VPL 的两跳 GI**：直接光在 3,600 个 surfel 上算，再压缩成 VPL 做第二跳彩色反弹；半分辨率 32 条 SDF 阴影光线 + 时域累积 + A-Trous 降噪，把“实时全局光照”压进 60 fps。

**为我所用（Actionable Distillation）**
- **最小试用**（Node 20+，需要 WebGPU 浏览器）：
  ```bash
  git clone https://github.com/egeozin/open-scenes.git && cd open-scenes
  npm run fetch-assets:quick   # 约 440 MB 预构建场景包
  npm run serve                # 打开 http://127.0.0.1:8731/
  ```
- **可直接迁移的“照片 → 实时 3D”四件套**：
  1. **静态 plate 不动**，只在背后建 metric proxy；
  2. **每盏灯拆线性 HDR 层**，保证 100% 时无损加回；
  3. **烘 normal/roughness/depth G-buffer**，让新光源能正确着色原图表面；
  4. **surfel 直接光 + VPL 第二跳 + 半分辨率 SDF 光线 + A-Trous**，这是实时 GI 的性价比组合。
- **软阴影细节**：`rtTraceSdfShadow` 的 `nOff = mix(.34, .20, ndl)` 与 `h = hRaw + .055` 是解决体素 SDF 斜墙自阴影的实用配方，可直接抄进任何 SDF 软阴影实现。
- **工程借鉴**：把 `verify-live` / `smoke` / `judge` 做成 harness 子命令，改 shader 后强制跑 headless 截图与“0 uncaptured error”，比人眼盯浏览器可靠得多。

**已核实出处**
- https://github.com/egeozin/open-scenes （核验日期 2026-12-12；MIT）
- 探针与源码抽读：`web/rt_light.js`、`web/smoke_ns_webgpu.js`、`web/render_webgpu.js`、`AGENTS.md`

---

## 2026-12-12 · `chingswy/unrender` — 不用任何 3D 重建网络，把一张照片逐层“写”成 Blender Python

**一句话震撼点**：它把“图生 3D”反过来做——**不估深度、不跑 image-to-3D、不导入模型**，而是让 Agent 把照片里的每个物体、材质、灯光写成 Blender Python 代码，在照片同机位渲染、对照、修正，再输出可自由移动/打光/出动画的场景。代码是唯一真相，`.blend` 只是输出。

**验真结论**（Track A，四维 **8.8 / 10** → PASS）
- 确定性探针 `audit_repo.mjs`：350 文件 / 244 源码 / 代码占比 **0.70** / 1.23 MB Python，`SKILL.md`，MIT，`redFlags` 为空。
- 源码抽读 `unrender/geometry/feathers.py`（23.5 KB / 509 行）：程序化羽毛几何——连续封口锥形羽轴、左右独立宽度剖面、`splits` 缺口、`sweep/bend/bow/camber` 四参数形变、逐顶点颜色；参数校验与来源标注齐全，是真实资产代码而非泛化样板。
- 库结构：`unrender/` 按 `core ← geometry / structures / placement / look / light / environment / camera ← shots / review / pipeline` 分层；`camera/develop/` 有独立的 response、sensor、scatter、luminance 模块，把渲染结果反推回照片的相机响应与噪声。
- 案例：`results/{bedroom,bridge,gull,tunnel}/` 四套完整场景，每套含 `scene/build.py`、`cameras.json`、`entities/`、`materials.py`、`lights.py`、`shots/` 与重建命令；`results/bedroom/scene/showcase/render/styles.py` 单文件 46 KB。
- 分项：震撼度与原创性 2.6/3、源码真实性 2.8/3、可蒸馏 1.8/2、信噪比与活跃度 1.6/2。

**核心原理拆解**
1. **分层验收，而不是一次性生成**：L0 相机 → L1 布局 → L2 白模 → L3–L4 材质/灯光 → L5 相机效应，每层都要“照片同机位渲染 + 侧面/背面新视角”对照通过才进下一层。
2. **用新视角证伪**：照片没拍到的背面、遮挡关系，靠侧面/背面渲染暴露；这比在单张图上做感知损失更能发现“深度错了”。
3. **场景代码是唯一真相**：禁止打开/修补旧 `.blend`，每次渲染都从代码重建；因此任何物体可移动、可重新打光、可出 turntable/行车视频。
4. **反捷径约束**：明确禁止深度/法线/分割/image-to-3D 网络与导入模型，逼 Agent 用几何、材质、灯光去解释照片，而不是拿重建结果糊弄。

**为我所用（Actionable Distillation）**
- **最小试用**（需要 Blender 5.1、Python 3.12、FFmpeg、tmux、Codex CLI）：
  ```bash
  curl -fsSL https://raw.githubusercontent.com/chingswy/unrender/main/scripts/install.sh | sh
  # 在 Claude Code / Codex 里：
  /unrender road.jpg and render a video of driving
  ```
- **可直接搬的“逐层渲染对照”验证闭环**：任何图生 3D / 资产生成管线都可以照抄——每层产出后，固定在输入相机渲染一张，再额外渲染 2–3 个输入没拍到的视角；只有两层都过才继续。这比单一 CLIP/PSNR 分数更能抓住几何错误。
- **Agent Skill 写法范本**：`SKILL.md` 的 Do/Don't 把“不能做什么”写得比“能做什么”更清楚（不导入模型、不开旧 blend、不用重建网络、不发布参考照片），这是高质量约束型 Skill 的标志。
- **工程借鉴**：`scene/checks/` 用脚本化检查 + 渲染对照替代单测；对视觉产出类项目，这比传统断言更实用。

**已核实出处**
- https://github.com/chingswy/unrender （核验日期 2026-12-12；MIT）
- 探针与源码抽读：`unrender/geometry/feathers.py`、`SKILL.md`、`results/bedroom/`、`scripts/`

---

## 2026-12-12 · `Infatoshi/cs2.c` — 单人 clean-room 重写 CS2 引擎：Source 移动物理 + CUDA/OptiX 双后端

**一句话震撼点**：一个 MIT 的 C/C++/CUDA 仓库，从零实现 CS2 的 7 张 Active Duty 地图、492 个打包模型、64 Hz 移动/战斗/手雷物理、GPU 骨骼蒙皮与 Valve `.vpost` 光照，同时给出纯 CUDA wavefront 与 OptiX 9 RT-Core 两条光追路径；720p 原生渲染 441 FPS，64×64/1 SPP 的 OptiX Fast 跑到 944,606 FPS。

**验真结论**（Track A，四维 **8.3 / 10** → PASS）
- 确定性探针 `audit_repo.mjs`：54 文件 / 23 源码 / 代码占比 0.43 / 1.18 MB（CUDA 809 KB + C++ 200 KB + C 66 KB），`hasTests=true`，MIT，`redFlags` 为空。
- 源码抽读 `src/game/movement.cuh`（35.3 KB / 757 行）：真实 Source 风格角色移动——hull 高度随 duck 插值、AABB sweep 对世界 BVH 扫掠、对存活玩家实体做 blocking/head-boost、出生点重叠保护、旋转动态实体（可破坏物/铰链门）的 AABB 与射线求交。
- 抽读 `src/renderer/optix.cu`（28 KB / 582 行）：完整 OptiX 9 管线——`SbtRecord` 按 `OPTIX_SBT_RECORD_ALIGNMENT` 对齐、压缩三角形展开成 GAS 顶点、module/program group/pipeline/SBT/GAS 管理、492 个模型各建 GAS，并保留独立 RG/MS/HG 的单 pass raytrace+shade 管线。
- 体量佐证：`common.cuh` 91 KB、`raytracer.cu` 69 KB、`wavefront.cu` 73 KB、`test_game.cu` 104 KB、`test_assets.cu` 56 KB、`test_renderer.cu` 54 KB、`map_compiler.cpp` 84 KB。
- 扣分点：只有一次 `Initial release` 提交；944,606 FPS 是 64×64/1 SPP 口径，不是 720p 可玩帧率（720p Native Full 为 441 FPS）。
- 分项：震撼度与原创性 2.7/3、源码真实性 2.6/3、可蒸馏 1.6/2、信噪比与活跃度 1.4/2。

**核心原理拆解**
1. **Source 移动语义**：不是简单“速度×dt”，而是 hull sweep + 平面裁剪 + 空中加速/地面摩擦/斜坡/台阶/下蹲的完整状态机；这套语义决定了 CS 的手感，也是它能被称作“CS2 引擎”而不是“CS 风格 demo”的原因。
2. **双光追后端**：纯 CUDA wavefront 路径负责可移植与 bit-exact 参考，OptiX 9 路径把求交交给 RT Core；两条路径用同一套场景/GAS 数据，便于做像素 parity 对照。
3. **零 VPK 的合成测试**：`make test` 不依赖 Steam 安装，用合成竞技场跑物理、渲染、config 与 CUDA Fast/OptiX 的 parity；这让“clean-room”不只是法律声明，而是可执行的工程约束。
4. **CPU/GPU 同源**：地图/模型编译器产出统一的 `.cs2map`/`.cs2mdl`，CPU 参考渲染器与 GPU 路径共用场景描述，才能把 48–56 dB 的 PSNR 对照做得有意义。

**为我所用（Actionable Distillation）**
- **最小试用**（需要 NVIDIA GPU + CUDA/OptiX）：
  ```bash
  git clone https://github.com/Infatoshi/cs2.c.git && cd cs2.c
  make -j16
  make test GPU=0          # 零 VPK 合成测试，不需要 Steam
  # 真地图：export CS2_DATA_DIR=/path/to/compiled/data
  ```
- **可迁移的物理技巧**：玩家 hull 的 AABB sweep 里“起点已重叠就跳过，避免实体焊死”和“按命中轴回退 `CS2_DIST_EPS`”是任何角色控制器都会遇到的边界，可直接抄。
- **可迁移的渲染工程**：OptiX 的 `SbtRecord<T>` 对齐、按材质标志分 SBT index（alpha-test/alpha-blend/sky）、以及“wavefront 参考 + RT Core 快速路径”的双后端 parity 测试，是 GPU 光追项目的低成本正确性保险。
- **clean-room 资产策略**：仓库只放代码，地图/模型/贴图由用户自备合法游戏文件；同时提供零资产合成测试。任何逆向/兼容层项目都可以照这个边界设计，既避开版权，又保持可验证。

**已核实出处**
- https://github.com/Infatoshi/cs2.c （核验日期 2026-12-12；MIT）
- 探针与源码抽读：`src/game/movement.cuh`、`src/renderer/optix.cu`、`src/renderer/common.cuh`、`src/tests/`、`Makefile`

---

## 2026-12-11 · `wrong-nebula/tinyNeDO` — 26.8 KB 的神经网络当物理求解器，26 万顶点布料在单张 T4 上 40 ms 跑完

**一句话震撼点**：把迭代式物理求解器整个换成 **26.8 KB FP16 权重的三级多重网格 V-cycle 网络**——同样的权重文件在 WebGPU / Vulkan 1.3 Cooperative Matrix / Apple Metal / CUDA Tensor Core / Slang 上逐位同构运行，浏览器里 11 个场景稳定 59.9 FPS，CUDA 批量模式下 **1024 个并行环境、26.2 万可形变顶点**在**一个 CUDA Graph** 里 40 ms 跑完。

**验真结论**（Track A，四维 **9.4 / 10** → PASS）
- 确定性探针 `audit_repo.mjs`：94 个源码文件 / 1.51 MB，`hasTests=true`，`redFlags` 为空，Apache-2.0；语言分布本身就是“真做多后端”的证据——`C++ 354 KB / WGSL 199 KB / Python 186 KB / CUDA 95 KB / Objective-C++ 54 KB / Metal 51 KB / C# 25 KB / Slang 20 KB / GLSL 18 KB / GDScript 5 KB`。
- 源码抽读 `shaders/tiny_nedo_v3_super.wgsl`（4.6 KB）：不是“LLM 生成的着色器样板”，而是有明确工程判断的实现——`POOL_SCALE = 4096.0` 用**定点整数做原子累加**避开浮点 `atomicAdd` 的非确定性；`read_w()` 用 `unpack2x16float` 与 `bitcast<f32>` 两条路径同时兼容 `shader-f16` 与纯 f32 设备；`super_restrict/hop1/hop2/prolong` 对应标准多重网格的 restrict–smooth–prolong，CSR 邻接（`super_row_ptr`）与 `inv_size` 加权平均一应俱全。
- 抽读 `engine.js`（25.9 KB）：按权重字节数区分 v2(11,272) / v3(13,384)，缺 super-cluster 数组时自动降级到 v2；WebGPU buffer 按 16 字节对齐；三级着色器选择（`shader-f16 + subgroups` → `shader-f16` → `f32`）。
- 佐证：`conformance/` 用同一批场景在 Dawn / Mesa lavapipe / Metal / CUDA 上跑golden 轨迹比对与“跑两遍必须逐位一致”的确定性测试，CI 覆盖 Linux/Windows Vulkan 与 macOS Metal 编译。
- 分项：震撼度与原创性 3.0/3、源码真实性 2.8/3、可蒸馏 1.9/2、信噪比与活跃度 1.7/2。

**核心原理拆解**
1. **学出来的求解器取代迭代求解**：NeDO 把“给定当前形变，输出该往哪走”学成一个小 MLP，嵌进多重网格的每一层；因此在极低迭代数（5 次）下就能收敛，这正是 60 FPS 的来源，而权重只有几十 KB。
2. **定点原子累加换确定性**：restrict 阶段多簇写同一超簇，浮点 `atomicAdd` 的加法顺序不定会让每帧结果漂移；先乘 4096 取整到 `atomic<i32>`、再除以 4096，代价极小却换来了跨设备可复现。
3. **超簇层只要 +2,112 权重**：在已有两级网格之上加一层“超簇”，用同样的 restrict/邻域平滑/prolong 结构，把远距离低频误差一次性抹平——`26.8 KB` 里有 `4.2 KB` 就买了这一层，14/14 高分辨率基准残差降 5%–17%。
4. **单源多目标**：一份 Slang 源码编译出 SPIR-V/HLSL/MSL/WGSL/CUDA 65 个目标，配合一致性测试，才敢宣称“同一权重在任何后端行为一致”。

**为我所用（Actionable Distillation）**
- **最小试用**（零构建，任意静态服务器）：
  ```bash
  git clone https://github.com/wrong-nebula/tinyNeDO.git && cd tinyNeDO
  python3 -m http.server 8000
  # 打开 http://localhost:8000/?scene=tear   撕裂丝绸
  #      http://localhost:8000/?scene=hair_rods  Cosserat 弹性发丝
  # 拖任意 .glb/.obj 进窗口即可在 GPU 上烘焙 64³ SDF 碰撞体
  ```
- **十行接入 Three.js**：`TinyNedoThreeCloth.fromBufferGeometry(geo)`，内部自动算切线 `Dm^-1`、铰链、CSR 邻接，并通过 TSL `StorageBufferAttribute` 做零回读的 GPU→GPU blit——现有 Three.js 场景想要布料，不必换渲染器。
- **可移植的两个技巧**：
  1. **定点原子累加**（任意 WebGPU 多写者归约场景都适用，代价是缩放/取整两次运算）；
  2. **权重按偏移切片**（`OFF_WS1_W = 11272`），让 v2/v3 共用同一个权重文件、只换入口偏移——模型增量升级时二进制不必重排。
- **工程借鉴**：`conformance/` 的“同场景跨后端 + 跑两遍逐位一致”测试组合，是任何多后端 GPU 项目防“只在本人机器上对”的最低成本保险。

**已核实出处**
- https://github.com/wrong-nebula/tinyNeDO （核验日期 2026-12-11；Apache-2.0）
- 在线 Demo：https://wrong-nebula.github.io/tinyNeDO/
- 探针与源码抽读：`shaders/tiny_nedo_v3_super.wgsl`、`engine.js`、`conformance/`、`.github/workflows/ci.yml`
