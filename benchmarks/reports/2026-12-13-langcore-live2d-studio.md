# 验真报告 · `Misakago/langcore-live2d-studio`（2026-12-13）

- **赛道**：`gamedev-3d`
- **验真轨道**：Track A（仓库硬探针 + 核心源码抽读）
- **结论**：**PASS**，总分 **8.5 / 10**
- **仓库**：https://github.com/Misakago/langcore-live2d-studio （AGPL-3.0）

## 1. 硬探针数据（`node scripts/audit_repo.mjs Misakago/langcore-live2d-studio`）

| 指标 | 值 |
| :--- | :--- |
| Stars / Forks | 2,901 / 330 |
| 建仓时长 / 日均星速 | 3.5 天 / 828.9 |
| 距最近推送 | 0 天 |
| 文件总数 / 源码 / 文档 | 1,787 / 207 / 1,483 |
| 源码占比 | **0.12**（1,483 个文档/素材文件，含角色分层 PNG 与 pack 元数据） |
| 源码体积 | 2,737,479 B |
| 测试 / Manifest | `hasTests: true` / `package.json`、`requirements.txt` |
| Skill 文件 | `.agents/skills/nb3-live2d-studio/SKILL.md` |
| License | **AGPL-3.0**（角色素材单独 CC BY-NC-ND 4.0） |
| redFlags | **空** |

语言分布：TypeScript 2.03 MB、JavaScript 521 KB、CSS 77 KB、Python 66 KB、GLSL 40 KB。

## 2. 源码抽读

**`src/engine/webglRenderer.ts`（180 KB / 4,356 行）**
- 真实 WebGL2 渲染器：`createProgram`、`gl.STENCIL_TEST`、`stencilFunc/OP` 多段 pass；shader 的 `u_mode` 明确区分 normal / wireframe / stencil-mask / cast-shadow / clip mask。
- 用硬件模板缓冲做“眼白 → 虹膜/高光”“口腔 → 舌头/牙齿”“身体内侧 → 颈部阴影”的遮蔽，不是把图层简单叠起来。
- 大量 `PartRole` 枚举（BODY_INNER、SKIRT_PLEATED、WHALE_TAIL、CAT_EAR、HEAD_FIN…），说明它真的按部件语义在组织渲染，而不是一套通用贴图。

**`src/engine/faceTracker.ts`（18.6 KB / 565 行）**
- MediaPipe FaceLandmarker 本地 WASM，`MODEL_LOCAL = './mediapipe/face_landmarker.task'`，无运行时 CDN 依赖。
- 把 MediaPipe 输出映射到 **ARKit 52 blendshape** 语义（VBridger 风格），逐通道套 `OneEuroFilter`，并处理左右眼/嘴的解剖方向；隐私模式只渲染面部 landmark 线框，不显示原始 RGB。

**`src/engine/bezierWarp.ts`（8.3 KB）+ `physics.ts`（17 KB）**
- 4×4 三次 Bézier 曲面 FFD + 1D 三次 Bézier 路径形变，提供零 GC 的 `evalCubicWarpDeltaInto` 预分配版本。
- `Live2DPhysicsEngine` 用多条 `MultiPendulumChain` 分别驱动前发/侧发/后发/呆毛/猫耳/眼部果冻/睫毛/裙摆/丝带，每条链有独立 length/reaction/damping/stiffness/scale，是真正的二级摆动系统。

**测试与 Skill**
- `tests/` 下 20+ 个 `node --test` 用例：`faceTrackerMirror`（22 KB）、`agentDriver`（19 KB）、`holoCard`、`gripBinding`、`eyeLayerOpacity`、`bangsPassPlan` 等，覆盖的不只是工具函数。
- `SKILL.md` 是完整的六阶段生产流程（分层生成 → 零 SDK rig → 本地 ARKit 追踪 → Studio UI → Playwright 视觉 QA → Cloudflare 打包部署），并明确要求“检查实际 alpha、拒绝脸洞/重复脸/硬接缝”，不是营销模板。

**保留意见**
- 仓库同时承担角色商店与定制接单入口（微信/QQ/Discord），营销链路较重；本轮只按工程价值评分，未把商业入口计入。
- 1,483 个文档/素材文件使源码占比只有 0.12，但 `src/` 与 `tests/` 的体量与质量足以证伪“空壳”。
- 端到端运行需要浏览器 WebGL2 与摄像头；本轮做了源码与测试结构核验，未在本机跑完整 Studio。

## 3. 四维评分

| 维度 | 权重 | 得分 | 依据 |
| :--- | :---: | :---: | :--- |
| 震撼度与原创性 | 3 | **2.6** | 一张设定图 → 47 层角色 → 零 SDK WebGL2 Live2D，含硬件模板遮蔽、Bézier FFD、耦合摆动物理与本地 ARKit 52 追踪 |
| 源码真实性与工程质量 | 3 | **2.8** | 4,356 行渲染器、20+ 真实测试、独立物理/追踪/口型/全息卡模块，组件边界清楚 |
| 可蒸馏与复用价值 | 2 | **1.8** | 模板缓冲分层遮蔽、4×4 Bézier FFD、One-Euro + ARKit 映射、pack schema 与视觉 QA 流程都可迁移 |
| 信噪比与活跃度 | 2 | **1.3** | 工程文档扎实且持续合并 PR，但角色商店/社群入口与大量素材让信噪比下降 |
| **合计** | 10 | **8.5** | **PASS** |

## 4. 归档去向

已写入 [radar/gamedev-3d.md](../../radar/gamedev-3d.md)，含完整「为我所用」蒸馏卡。
