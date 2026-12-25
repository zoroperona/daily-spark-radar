# 验真报告 · `aimrdy/dotta-experiments`（2026-12-25）

- **赛道**：`gamedev-3d`（Claude Code Skill + WebGPU/Three.js 渲染工程）
- **验真轨道**：Track A（确定性探针 + SKILL/引擎文档/渲染源码抽读 + 本地脚手架安装、无头 Chrome WebGPU 实渲截图与运动探针）
- **结论**：**PASS**，总分 **8.7 / 10**
- **仓库**：https://github.com/aimrdy/dotta-experiments （MIT）
- **定位**：hi-bit 风格的三维物体像素画——真实 3D 模型（武士刀、可拆成 80 件的左轮、带僚机/导弹/ flares 的 F-35）被渲染成锐利、细节丰富的像素画，可在浏览器拖动旋转、有光带扫过金属的动画、花瓣/尘埃粒子、模块化音效，另有两种外观（Blockbench 方块风、赛璐璐描边风）；随附 Claude Code Skill（`SKILL.md` + 5 篇参考 + 5 个脚本）让 Agent 按同一套流程做新武器/新载具。

## 1. 硬探针与公开信号

| 指标 | 值 |
| :--- | :--- |
| Stars / Forks / Open Issues | 167 / 4 / 0 |
| 建仓时长 / 最后推送 | 1.0 天（2026-12-24T06:10:45Z 建仓；同日 08:43:45Z 最后推送，改名 dotta-experiments） |
| 文件总数 / 源码 / 文档 | 262 / 78 / 17（代码占比 0.30） |
| 代码体积 | 108,886 B（JavaScript 69,112 + Python 34,334 + Rust 2,963 + PowerShell 2,178 + HTML 299）；`assets/starter/src` JS 668,169 B / 4,149 行；资产 3.2 MB（三套完成品 + 音效 + 封面） |
| Skill 入口 | `skills/dotta-experiments/SKILL.md`（8 KB）+ `references/` 5 篇 44 KB（engine / pistol / jet / motion / new-weapon）+ `scripts/` 5 个 `.mjs` 24 KB（new-project / new-weapon / finish / motion / common） |
| 依赖 | 脚手架 `package.json`：three ^0.188.0、@fontsource/jersey-10；vite ^8.4.5、playwright-core ^1.66.1（Node 20.19+，Chrome/Edge 带 WebGPU；Windows 桌面壳用 Tauri） |
| 贡献者 / Releases | 1 位（`aimrdy` 3 次提交）；无 Release、无 npm 发布 |
| redFlags | 空 |

## 2. 核心源码抽读与本地实跑

**本地实跑（macOS / Node 22.19 / 本机 Google Chrome WebGPU / 无头）**
- `node skills/dotta-experiments/scripts/new-project.mjs dotta-proj "Dotta Check" --with=katana --port=5211` → 成功生成含 `katana`、菜单、工具与 Tauri 壳的工程；`npm install` 18 个包 16 s；`npm run dev`（Vite 8.4.6）760 ms 就绪。
- `node tools/flat.mjs katana 4 --size=1280x720` → 无报错输出 `shots/katana-4.png`（**2.0 ms a frame**）。查看截图：暗墙前一把带樱枝、垂链、流苏的像素风武士刀，花瓣飘散，底部 `Pixel / Blocks / Cel` 三种外观切换与左上工具按钮完整渲染；像素边缘清晰、无模糊；图中 UI 与构图真实可用。
- `node tools/flat.mjs katana 4 --size=960x540 --style=1 --pose=0.6,0,0.25,2.2,0,0.2,blocks` → **1.2 ms a frame**，Blocks 外观截图为粗粒方块+樱花的 Blockbench 风格，与 Pixel 外观共享同一模型与运动。
- `node skills/.../scripts/motion.mjs katana --project=.` → `live: 60 frames a second, longest 16.8 ms`；`sharp edges while dragged from close by: 100%, 100%, 97%`（阈值 >80 为佳）；静止漂浮每画面位移 0.1–0.3 屏幕像素、`it glides`；`no errors`。

**核心源码与文档抽读**
- `references/engine.md`（9.5 KB）把机制写得非常具体：美术像素固定为 2 CSS px；渲染器全分辨率运行，但材质不写颜色而是写 **tone（0–1）+ ramp + part number**；`post.js` 在七档手选色板中查色，并在**部件号/深度边界**画描边；五个层 `front / next / back / petals / main` 分别承载物体与星点、每帧只画一次的成品层、墙/光柱/影子（alpha 即光柱亮度）、屏幕像素级花瓣（每片是自带美术像素网格的 shader 卡片）、合成与尘埃；墙上影子用两次 `gaussianBlur`（一近一宽）。
- **静止滑、操作锐**：漂浮余量 `U.off` 不足一个美术像素时移动成品层，只在像素接缝做 1 屏幕像素混合，所以静止时平滑滑行；一旦拖动/缩放/移动（`busy`/`firm`）就把余量舍入到整屏幕像素，保证每个像素完全锐利。`motion.mjs` 自动检查"未触碰的慢转不算被手转，否则漂浮会跳"。
- **金属光带**：`dash(uniform, clock, start, seconds, from, to, power, tail)` 移动光源（位置/拖尾长度/强度），`run(s, g)` 在 `look.js` 里转成辉光、高亮核心、前导闪点与条纹；`stars` 在光线到达处生成四角星；13 秒 `ROUND` 周期安排大/小闪。
- **三套外观**：Blocks 外观是独立场景与模型，每单位 20 texel、全局统一 texel 大小、无描边、全分辨率平滑边；`Kit.paint(w,h,painter)` 把每块面画进一张图集，运动数据与 Pixel 外观共享；Cel 外观用外扩网格壳 `hullOf` 画描边（同一面只推一次，避免刀锋被墨线盖半刀），两阶明暗 + 紫调阴影 + `fwidth` 保线宽。
- **Skill 工作流**（`SKILL.md` + `new-weapon.md`）：`new-weapon.mjs` 从现有三件复制可运行副本 → 改 `model.js / look.js / post.js / index.js` → 用 `flat.mjs` 多机位（front/back/near/far）截图自检 → `motion.mjs` 量帧率/漂浮/锐度 → `finish.mjs` 刷新菜单封面并写 changelog → 把用户喜好写入 `notes/taste.md`。`engine.md` 末尾列出 20 条实战陷阱（TSL 命名覆盖、`fwidth` 断线、`texture.clone()` 共享、材质重复编译等）。

**扣分点与保留意见**
- 建仓仅 1 天、单作者 3 次提交；无自动化测试/CI（`motion.mjs` 是量化探针而非断言测试）；作者只在 Windows 上测过，本轮在 macOS 无头 Chrome 实测通过但未测桌面 `.exe` 打包。
- 核心 Skill 的"看图→改→再看"迭代闭环依赖视觉模型，但渲染引擎、脚手架、截图与运动探针均可离线独立验证（本轮即如此验证）；代码风格极密（长行）。
- 素材占比高于代码（3.2 MB vs 109 KB 探针口径），三件完成品的美术上限仍取决于模型与 Agent 的多轮调整。

## 3. 四维打分

| 维度 | 得分 | 说明 |
| :--- | :---: | :--- |
| 震撼度与原创性 | 2.7 / 3 | "真 3D 模型 → 美术像素网格渲染"的完整风格学：材质写 tone/ramp/part-id、按部件与深度描边、七档色板、粉层、静止亚像素滑行 + 操作整像素锁锐，再加 Blocks/Cel 两种共享运动的第二/第三外观；三件成品复杂度惊人（80 件可拆手枪、带僚机与无线电的 F-35） |
| 源码真实性与工程质量 | 2.8 / 3 | 本地脚手架/依赖/无头渲染/多外观/运动探针全部跑通且截图与指标可复现；`engine.md` 诚实记录大量踩坑；扣分在无断言测试、单作者、1 天仓 |
| 可蒸馏与复用价值 | 1.8 / 2 | "美术像素网格 RT + 材质输出语义（tone/ramp/part）"、"亚像素滑行/整像素锐利双模式"、"hull 描边只推一次"、"共享运动的多外观场景"、"Skill 内建截图+运动探针自检回路"都可直接迁移到其他风格化 3D/像素项目 |
| 信噪比与活跃度 | 1.4 / 2 | 文档具体、算法解释清楚、不夸大；但建仓 1 天、无 CI、仅单一作者、无 Release |
| **合计** | **8.7 / 10** | **PASS** |

## 4. 核心原理拆解

1. **渲染管线按"美术像素"组织，而非按屏幕像素**：前/后景都在低分辨率美术网格上绘制，材质只输出 tone + ramp + 部件号，后处理按色板查色、以部件号/深度差生成描边与高光；屏幕层只负责合成、粒子、尘埃与亚像素位移，所以任何缩放下像素都保持整块锐利。
2. **静止滑行 vs 操作锁锐**：漂浮余量小于一个美术像素时，移动已完成层并只在接缝做 1 屏幕像素混合 → 画面像在丝滑漂移；一旦用户拖动/缩放，就把余量取整到整屏幕像素 → 不产生模糊也不产生可见跳步。
3. **真 3D 部件 + 着色器画细节**：所有造型是真实几何体并通过 `P.next().add(kind, geometry, ramp, {aux, crease, curved…})` 组装；表面纹样、光带、磨损都在 shader 里按部件坐标计算，避免贴图近距离出现错误大小的像素块。
4. **一套运动，多套外观**：Blocks（20 texel/单位的统一方块质感）与 Cel（外扩壳描边 + 两阶光照）是独立场景但复用同一模型数据与 `index.js` 计算好的运动，保证换外观不改变手感。
5. **把 Agent 自检写进 Skill**：脚手架自动建可运行副本；`flat.mjs` 固定多机位生成截图；`motion.mjs` 量化帧时间、漂浮步长与拖动锐度；`finish.mjs` 统一收尾；`notes/taste.md` 记住用户偏好。

## 5. 为我所用（Actionable Distillation）

- **最小试用**（Node 20.19+、Chrome/Edge WebGPU）：
  ```bash
  node skills/dotta-experiments/scripts/new-project.mjs my-project "My Project" --with=katana
  cd my-project && npm install && npm run dev          # http://localhost:5210
  node tools/flat.mjs katana 4                          # 截图 shots/katana.png
  node tools/flat.mjs katana 4 --style=1 --pose=0.6,0,0.25,2.2,0,0.2,blocks
  node <skill>/scripts/motion.mjs katana --project=.    # 帧率/漂浮/锐度探针
  node <skill>/scripts/new-weapon.mjs sword "Ice Sword" --from=katana
  ```
- **可直接搬的 5 个模式**：
  1. **语义材质 + 调色板查找**：材质输出 tone/ramp/partIdx，后处理统一查色与描边，换风格只换调色板/后处理。
  2. **部件号缓冲区描边**：用 part id + depth 不连续画轮廓，比法线/边缘检测更可控、无抖动。
  3. **亚像素滑行 + 忙时取整**：静止缓慢动画用屏幕级亚像素混合，交互时切整像素锁定锐度。
  4. **角色/物体多外观共享运动层**：把运动与姿态计算提取为数据，多个渲染场景只读这份数据。
  5. **Agent 视觉自检回路**：为生成型 Skill 提供"多机位截图工具 + 数值探针 + 收尾脚本 + taste 记忆文件"，让 Agent 能看见并量化自己的结果。

## 6. 已核实出处

- https://github.com/aimrdy/dotta-experiments （核验日期 2026-12-25；MIT）
- 源码与文档：`skills/dotta-experiments/SKILL.md`、`references/engine.md`、`references/motion.md`、`references/new-weapon.md`、`scripts/{new-project,new-weapon,finish,motion,common}.mjs`、`assets/starter/tools/flat.mjs`、`assets/starter/tools/browser.mjs`、`assets/starter/src/flat/katana/{index,model,look,post,blocks,cel}.js`
