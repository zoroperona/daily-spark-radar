# 验真报告 · `SamG-Coder/iso-rpg-engine`（2026-12-22）

- **赛道**：`gamedev-3d`
- **验真轨道**：Track A（确定性探针 + 核心源码抽读 + 浅克隆本地实跑 95 项测试 + 在线 Demo 可达性）
- **结论**：**PASS**，总分 **8.9 / 10**
- **仓库**：https://github.com/SamG-Coder/iso-rpg-engine （MIT）
- **定位**：面向等距视角的轻量 WebGPU 实时路径追踪引擎——用固定俯角相机这一约束把光栅化、体素跳步光线查询与辐照度缓存拼成一套极省的实时 GI 管线，世界 4 km 全由公式生成。

## 1. 硬探针与公开信号

| 指标 | 值 |
| :--- | :--- |
| Stars / Forks / Open Issues | 81 / 12 / 0 |
| 建仓时长 / 日均星速 | 5.5 天 / 14.7★ |
| 文件总数 / 源码文件 | 235 / 144（代码占比 **0.61**） |
| 代码体积 | 954,680 B（JavaScript 590,487 + Python 179,154 + **WGSL 159,941** + CSS 24,595 + HTML 503） |
| 测试 / 校验 | 探针 `hasTests: true`；浅克隆并准备同级 `TreeGen`（`SamG-Coder/ProcThreeTree`）+ `npm install` 后，`node --test game/characters/*.test.js` **95 / 95 通过** |
| Manifest / License | `package.json`（three 0.187、`threejs-tree-gen: file:../TreeGen`、vite）；MIT |
| 贡献者 / 提交 | 2 个身份（`SamG-Coder` 80、`devin-ai-integration[bot]` 14）/ 94 次提交；无 Release；最近推送 2026-12-17T22:55:46Z |
| CI / 发布 | 无常规 CI；GitHub Actions「Publish the game」成功部署在线 Demo（2026-12-17） |
| redFlags | 空 |
| 在线 Demo | https://samg-coder.github.io/iso-rpg-engine/ HTTP 200（需 WebGPU 浏览器） |

## 2. 核心源码抽读

**核实为真的部分**
- `README.md` 的“一帧如何产生”与 `engine/shaders/` 一一对应：`gbuffer.wgsl` 用光栅化画地形与 impostor 卡片（替代主光线）；`bridge.wgsl` 找阴影像素并写入 `SunQueue`（按 `AWAY` / `SETTLED` / `EDGE` 分类：背光不列、稳定区每 4 帧才列一次、明暗交界与阴影边缘每帧必列，已收敛像素休息）；`sun.wgsl` 只对队列里的像素追太阳光线；`cache.wgsl` 每帧只刷新相机周围 1/8 的辐照度缓存且自读实现多次反弹；`light.wgsl` 每像素加 1 条反弹光线 + 1 条灯笼光线；`water.wgsl` 只在水面像素追镜像光线；`filter.wgsl` 对年轻像素做时域平滑；`present.wgsl` / `ripples.wgsl` / `final.wgsl` 负责水波叠加与亚像素相机移动补偿。
- `engine/voxelize.js`（约 9.6 KB）+ `engine/shaders/rays.wgsl`（约 11.6 KB）：把网格在 CPU 端（可在 worker 中）体素化成“彩色不透明度砖块”——每块 8×8×8 voxel、32 块排成一张 3D 纹理；**空体素里直接存“该方向能跳多远”**，3 bit 编码 8 个方向（voxel 级 1/2/3/4/6/8/12/16，块角 8/10/12/14/16/24/32/38），空块只留目录项，整块空的砖块完全不存；`rays.wgsl` 里 `reachOf` / `blockPlace` / `unpackBlocks` 与 `voxelize.js` 的 `JUMPS` / `STRIDES` / `BLOCK` / `PLANK` 严格对应。树木等带 alpha 的叶片被烘成 0–255 不透明度 + 颜色，光线可命中任意方向。
- `engine/impostor.js`（约 10.5 KB）：**Smart Impostors**——相机只有一个俯角、八个朝向（`HEADINGS`），所以每个模型只在精确的这 8 个视角烘焙像素级卡片（反照率、法线、深度、叶片遮罩打进图集），不混合；同时给每个模型烘一块体素砖供光线从任意方向命中；烘焙工作量按 `COST`（index 0.016 µs、tile 2.6 µs 等实测常数）分片交给 `pace.js` 按帧预算调度。
- 世界与工程：`game/scene/` 用公式定义 4 km 地图（高度、水、土壤、树林、田野），`node tools/map.mjs` 画图并检查可达性；8×8 分块窗口跟随主角，位置按模运算复用槽位，辐照度缓存恒定 25 MB；29 种草由 `turf.js` 按湿度与地貌成片分布；`tools/blender/` 用同作者 BlenderCLI 程序化生成角色与动作。README 的 `Limits` 诚实列出：不同高度水体间需有陆地隔开、水只做镜像不反弹光、镜像树离屏/仰视时用约 9 cm 体素、植物不能摇摆、手机与弱显卡未测、首载约 10 秒、模型按 45° 转向。
- 测试：`game/characters/*.test.js` 覆盖手部、采集、NPC、技能、陪练、游泳等玩法/动画逻辑，本地 95 项全过。

**扣分点与保留意见**：需要额外克隆同作者 `ProcThreeTree` 作为同级 `TreeGen` 才能 `npm install`（未随仓分发）；无 Release、无常规 CI，最近推送停在 4.4 天前；14 次提交来自 Devin 机器人；本机无 WebGPU 环境未复跑在线渲染；作者此前作品 `SamG-Coder/BlenderCLI` 已于 2026-12-15 以 8.4 入主库，本轮属于同一作者的独立新项目。

## 3. 四维打分

| 维度 | 得分 | 说明 |
| :--- | :---: | :--- |
| 震撼度与原创性 | 2.8 / 3 | 把“等距相机只有 8 个朝向、一个俯角”这一约束用到极致：8 向 impostor + 体素砖光线命中、空体素跳步表替代 BVH、稳定像素休息 + 1/8 缓存刷新，浏览器实时路径追踪森林湖泊 |
| 源码真实性与工程质量 | 2.7 / 3 | 160 KB WGSL + 590 KB JS 真实落地，README 与 shader 对应严谨，本地 95 测试全过；扣分为需外部同级仓库、无 Release/常规 CI、停在 4 天前 |
| 可蒸馏与复用价值 | 1.9 / 2 | 固定机位 impostor 烘焙、体素跳步 DDA、太阳队列分级、环绕窗口固定显存缓存都可直接迁移到自己的 WebGPU 项目 |
| 信噪比与活跃度 | 1.5 / 2 | README 克制且列出 Limits，94 次提交；扣分为星量小、无 CI/Release、近期停更 |
| **合计** | **8.9 / 10** | **PASS** |

## 4. 核心原理拆解

1. **用固定视角换渲染预算**：等距相机只有一个俯角和 8 个朝向，于是每个模型只在精确的 8 个视角烘成像素级 impostor 卡片（不混合、无过渡误差），再配一块体素砖供光线从任意方向命中——主可见性用便宜的光栅，光线只处理真正需要的像素。
2. **光栅与路径追踪的“桥”**：`bridge.wgsl` 根据法线与上一帧太阳可见性把像素分成背光、稳定、边缘三类，只把需要更新太阳光的像素写进队列；已收敛像素完全休息，画面静止时整帧可停。
3. **平坦世界不用 BVH**：世界又宽又低，用 4 m 网格 + 每格记录植物精确边界；空体素直接存 8 个方向的可跳距离（3 bit 各向），空块只留目录，光线在空域里大步跳、只在可能命中时细步。
4. **辐照度缓存环绕复用**：8×8 分块窗口跟随主角，所有位置按模运算映射到固定槽位；每帧只刷新相机周围 1/8 缓存并自读实现多反弹，反弹光线超过 8 m 就查缓存——显存恒定 25 MB 而地图可无限大，每格记住所属地点防止旧光串场。

## 5. 为我所用（Actionable Distillation）

- **最小试用**（Node 20.19+、WebGPU 浏览器）：
  ```bash
  git clone https://github.com/SamG-Coder/ProcThreeTree.git TreeGen
  git clone https://github.com/SamG-Coder/iso-rpg-engine.git && cd iso-rpg-engine
  npm install && npm run dev          # http://localhost:5180
  node --test game/characters/*.test.js   # 95 项本地测试
  ```
- **可直接借鉴的 4 个模式**：
  1. **固定机位 impostor 烘焙**：当相机角度集合有限（等距/固定俯角/格斗侧视），只为真实会用到的朝向烘卡片，近处/需要交互的物体再补体素砖给光线；
  2. **空体素跳步表**：空域里存“沿 8 个方向能跳几格”的 3-bit 编码，空块目录化，适合大面积稀疏植被/地形场景的光线查询，省掉 BVH 构建；
  3. **太阳可见性队列分级**：按 `AWAY` / `SETTLED`（每 N 帧）/ `EDGE`（每帧）调度阴影光线，让静态画面真正休息；
  4. **环绕窗口 + 固定显存辐照度缓存**：位置取模映射到固定槽位并记录所属区块，使缓存可随角色移动复用且不串光。
- **产品化思路**：README 把每个 pass 的 shader 文件名列成表格，代码审查与二次开发都能直接按图索骥。

## 6. 已核实出处

- https://github.com/SamG-Coder/iso-rpg-engine （核验日期 2026-12-22；MIT）
- 配套仓库：https://github.com/SamG-Coder/ProcThreeTree （作为同级 `TreeGen` 依赖）
- 在线 Demo：https://samg-coder.github.io/iso-rpg-engine/ （HTTP 200）
- 源码与文档：`README.md`、`engine/{renderer,voxelize,impostor,world}.js`、`engine/shaders/{bridge,sun,cache,light,rays}.wgsl`、`game/characters/*.test.js`、`package.json`
