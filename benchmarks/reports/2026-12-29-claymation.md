# 验真报告 · `fournarin/claymation`（2026-12-29）

- **赛道**：`gamedev-3d`
- **验真轨道**：Track A（确定性探针 + 源码/文档抽读 + 本机 npm 渲染实跑）
- **结论**：**PASS**，四维 **9.1 / 10**
- **仓库**：https://github.com/fournarin/claymation （MIT；来源：Hacker News 2026-12-28 “Claymation with Three.js” 587 分，近 72 小时高热补充线索）

## 1. 候选是什么

“给 three.js 与编码 Agent 的黏土动画工具包”：用纯代码 SDF 雕塑橡皮泥角色（软体块相互融化、拇指压痕与工具痕迹、蜡质次表面材质、珠子眼），12 帧/秒“拍二”（on twos）停格动画 + 每帧表面轻微 “boil”，桌面微距布光与移轴景深；提供 `claykit` 形状/布尔/雕塑/材质/灯光库、`claytext` 黏土字与 SVG 路径浮雕、`claypost` 镜头后处理、`claystage` 浏览器/无头共用舞台、`clayexport` 导出 GLB/OBJ，以及 `claymation` CLI 无头渲染静帧/contact sheet/MP4/WebP/GIF；同时是一个给 Claude Code/Codex/Cursor 的 Skill（`npx skills add fournarin/claymation`），能按一句话描述生成场景、自看截图、修形再渲染。

## 2. 确定性探针

`node scripts/audit_repo.mjs fournarin/claymation`：

- 942★ / 46 fork / 15 open issues，17.7 天（2026-12-11 建仓，2026-12-28 仍在推送），MIT，`hasTests: true`，`redFlags` 空。
- 315 文件 / 115 源码（0.37）/ 1.23 MB 源码；JavaScript 1.05 MB + HTML 202 KB + TypeScript 3 KB。
- 12 位贡献者（`fournarin` 158、其余 11 位各 1–2）；近期提交含多人 PR（`double-click-divider`、`playground-frame-step` 等）；15 个 open issues。
- npm 已发布 `claymation@1.5.0`（unpacked 395,090 B，bin `skills/claymation/scripts/render.mjs`）。

## 3. 本机实跑（macOS arm64，Node 22）

- 全新临时目录 `npm install claymation@1.5.0 three@0.162.0` 成功（50 包，约 2 分钟；可选依赖 `gl@10.0.0-rc.1` 的预编译 binding 可用）。
- 照 README 写 `bunny.js`（SDF 椭球身 + 两个胶囊耳 + `op.blend` 融化 + 粉色 `piece` + 珠子眼 + 红鼻子 + `kit.hop/squash` 动画）：
  `node render.mjs bunny.js --still 0.5 --size 640x360 --out out/bunny`
  → **`still out/bunny.png (640x360) at 0.500 s in 1.5 s`**，PNG 311,210 B。
- 肉眼核对渲染结果：粉色黏土兔子带明显蜡质高光、表面轻微凹凸、双耳与身体连接处自然融化、白珠眼与红鼻、暖色台灯+黄色纸背景、柔和接触阴影——确实不是普通光滑 CG。
- 对内置场景 `clay-letters.js` 跑 `--loopcheck --seconds 2 --size 320x180` → **`wrap 0.28 vs a typical step 1.97 (mean change per pixel, 0-255): 0.1x — loop closes`**，首尾帧闭合检测生效。

## 4. 源码与文档抽读

- `skills/claymation/SKILL.md`（16.5 KB）：明确拆出黏土感四要素（块状按压/哑光蜡质/停格 12 fps + boil/微距桌面布景）、工作流（定 brief → 写 scene 模块 → 渲染 still + 六姿态 sheet → 自检修复）、检查清单与参考文件索引。
- npm 包内库文件：`claykit.js` 81 KB、`claydoodle.js` 70 KB、`claytext.js` 32 KB；内置 8 个场景（`bunny`、`starter`、`lily-pond`、`breakfast`、`balloon-hill`、`snail-log`、`clay-letters`、`doodle`）。`package.json` 的 `exports` 提供 `.`、`./kit`、`./mount`、`./scenes/*.js` 等入口。
- `evals/README.md`（14.5 KB）：作者公开 10 条 prompt 的完整评测（3 good / 5 ok / 2 weak；3–21 分钟/场景），自报 `npm test` 28 tests / 28 passed，并诚实列出首轮渲染的高频问题与 5 个核心缺陷：`sd.cone` 实为锥形胶囊（圆底鼓包）、循环渲染在整帧边界会重复/跳帧（`claystage.js` 时间取模精度）、首轮常出现空地面、发光/火焰/光束缺少指引、检查清单依赖 ImageMagick `convert`——连示例 `breakfast.js` 的蒸汽/蛋黄未闭合循环都点出。
- README 明确说明“不用视频模型”的取舍（可改一行重渲染、首尾帧同形、页面实时互动），以及 SDK 用法（`mountStage` + `claymation` npm 包）。

## 5. 扣分与未验证项

- 未跑仓库级 `npm test`（评测文档自报 28/28；本机只验了 npm 包 CLI 渲染与 loopcheck）；未验浏览器 playground、MP4/GIF（本机无 ffmpeg）、GLB/OBJ 导出与 Agent Skill 端到端。
- 作者自曝 `sd.cone` 形状语义与文档不符、循环整帧边界丢/重帧等缺陷（影响复杂场景质量上限）。
- 17.7 天仓、15 个 open issues；README/评测文档很长，需要一定阅读成本。

## 6. 四维评分

| 维度 | 分数 | 说明 |
| :--- | :---: | :--- |
| 震撼度与原创性 | 3.0 / 3 | 纯程序化 SDF 黏土质感 + 停格“拍二”+ boil + 微距镜头，确实一眼像手捏黏土；Skill + CLI + 浏览器 + GLB 全链路 |
| 源码真实性与工程质量 | 2.7 / 3 | npm 1.5.0 实装、1.5 s 出图、loopcheck 通过；12 贡献者、多人 PR；扣作者已承认的形状/循环边界缺陷 |
| 可蒸馏与复用价值 | 1.9 / 2 | `npx claymation scene.js --mp4/--gif/--glb` 零浏览器出片；`mountStage` 可直接嵌网页；SDF 融合 + 12 fps boil 思路可迁移到任意 WebGL 项目 |
| 信噪比与活跃度 | 1.5 / 2 | MIT、活跃多人维护、公开含失败案例的评测；15 个开放 issue 与较长文档略扣分 |
| **合计** | **9.1 / 10** | **PASS** |

## 7. 核心原理拆解

1. **黏土感 = 形状 + 材质 + 时间 + 镜头四件套**：SDF 融合让块与块之间“融化”成一体，再用低频噪声做拇指压痕；蜡质材质限制高光给珠子；12 fps 停格 + 每帧微扰（boil）打破 CG 的顺滑；微距移轴景深和暖色台灯让模型看起来只有手掌大小。
2. **场景即纯 ES 模块**：一个 scene 文件导出 `meta` 与 `build({ THREE, kit, scene, camera, aspect, headless })`，无外部资源、无下载模型，同一文件在浏览器 `mountStage` 和无头 `render.mjs` 共用同一个 `createStage`。
3. **可验证的工序**：渲染 still + 六姿态 contact sheet → 用 `--crop` 放大看接缝/眼睛 → `--loopcheck` 比较首尾帧与常规步进差 → `--stats` 查三角面/耗时预算，Agent 可以自助迭代。
4. **导出即资产**：`--glb/--obj` 把场景连相机与停格关键帧导出，进入 Blender 等 DCC；`--clear` 输出透明背景用于网页 hero。

## 8. 为我所用（Actionable Distillation）

- **最小试用（本机已验证）**：
  ```bash
  npm install claymation@1.5.0 three@0.162.0
  # 写 scene.js（照 README bunny.js），场景目录放 {"type":"module"} 的 package.json
  npx claymation scene.js --still 0.5 --size 640x360   # 1.5 s 出 PNG
  npx claymation scene.js --loopcheck --seconds 2       # 检查循环闭合
  npx claymation scene.js --mp4 --seconds 4 --fps 12    # 需 ffmpeg
  ```
- **嵌网页**：`import { mountStage } from 'claymation/mount'`，`mountStage({ scene, canvas })` 即挂载实时黏土场景（约 210 KB 含 three.js）；`clear: true` 去掉纸背景。
- **给 Agent 的方案**：直接 `npx skills add fournarin/claymation`，让 Agent 按 “brief → scene → still+sheet → 自检 → 重渲染” 循环；把 “先看再改” 的 contact sheet + loopcheck + crop 写进任何 3D/生成类任务的验收闭环。
- **可迁移技巧**：① SDF 布尔 + smooth blend 做“融化感”；② 停格动画用 12 fps 阶梯采样时间 + 每帧稳定微扰；③ 用首尾帧平均像素差对比常规帧差做循环闭合判定（`wrap vs typical step`）。

## 9. 出处

- https://github.com/fournarin/claymation （核验日期 2026-12-29；MIT；npm `claymation@1.5.0`）
- 在线 playground：https://fournarin.github.io/claymation/
- HN 讨论：2026-12-28 “Claymation with Three.js”（587 分）
- 完整报告：[benchmarks/reports/2026-12-29-claymation.md](2026-12-29-claymation.md)
