# 验真报告 · `dmitrykurash/vhs-productions`（2026-12-13）

- **赛道**：`gamedev-3d`
- **验真轨道**：Track A（仓库硬探针 + 核心源码抽读 + 在线 Demo 核对）
- **结论**：**PASS**，总分 **8.8 / 10**
- **仓库**：https://github.com/dmitrykurash/vhs-productions （MIT）
- **在线 Demo**：https://www.vhs.productions （HTTP 200，已核对页面 title 与描述）

## 1. 硬探针数据（`node scripts/audit_repo.mjs dmitrykurash/vhs-productions`）

| 指标 | 值 |
| :--- | :--- |
| Stars / Forks | 153 / 18 |
| 建仓时长 / 日均星速 | 5.5 天 / 27.8 |
| 距最近推送 | 5.5 天 |
| 文件总数 / 源码 / 文档 | 733 / 102 / 623 |
| 源码占比 | **0.14**（大量演示视频/纹理素材，非空壳） |
| 源码体积 | 1,935,268 B |
| 测试 / Manifest | `hasTests: false` / `package.json` |
| Skill 文件 | `AGENTS.md`、`CLAUDE.md` |
| License | **MIT** |
| redFlags | **空** |

语言分布：TypeScript 1.16 MB、JavaScript 723 KB、CSS 52 KB。

## 2. 源码抽读

**`engine/machina/gl/dub-deck.ts`（20.7 KB）**
- 文件头直接说明：这是把“画面录到 VHS 卡带、再经第二台 deck 翻录 N 次”的物理过程做成模型；NTSC、SP 规格。
- 信号按 **每行 760 个采样、4× 彩色副载波（14.318 MHz，69.8 ns/采样）** 存储；480 条可见行，两场交织（`row r` 对应 `line (r >> 1) + 21`）；亮度 Y 与色度 I/Q 分离。
- 不是滤镜参数堆叠：`gens` 表示翻录代数（3.4 = 三份拷贝 + 第四份由 0.4 倍劣化的 deck 制作），`wear` 控制磁头磨损与 dropout，`sharp` 是 deck 的锐度电路。

**`engine/crt/gl/shaders.ts`（36.8 KB / 753 行）**
- 完整 CRT/信号链 uniform：`uSoft`（水平拖影）、`uChroma`（红早蓝晚）、`uJit`（逐行抖动）、`uTear`（撕裂带）、`uRoll/uRoll2`（场同步丢失）、`uHook`（行振荡器未锁定）、`uStatic/uSnow`、`uGhost`、`uWob`、`uSlip`、`uDegauss`、`uTape`、`uTrack`、`uOpen`（开机 raster 展开）、`uDither`。
- 浮点缓冲不可用时自动把高亮值压进 8 bit（`pack/load` 用平方根编码），这是为浏览器兼容做的真实取舍。

**`docs/filters.json` + `docs/filters.md`**
- 69 个滤镜的结构化目录：49 个 WebGL2 shader filter + 20 个 React/SVG/CSS browser filter；每个 filter 的 id、分组、参数与范围都可机读。
- 一个 look = 一行 URL：`#A13?track=0.6`，可保存、分享、交给 Agent 复现；这比截图或预设文件更适合版本化与蒸馏。

**保留意见**
- 只有 2 次提交（初始发布 + README），`hasTests: false`；工程质量靠可运行 Demo 与完整引擎代码支撑，而不是测试历史。
- 源码占比 0.14 是因为 `public/reel/clips/` 下有约 90 MB 演示素材；`engine/` 与 `app/src/` 本身是实打实的 TS/GLSL。

## 3. 四维评分

| 维度 | 权重 | 得分 | 依据 |
| :--- | :---: | :---: | :--- |
| 震撼度与原创性 | 3 | **2.8** | 每个滤镜都建模“机器本身”（信号、磁头、显像管、镜头），而不是叠一层噪点；69 个可叠加 look 全部在浏览器本地跑 |
| 源码真实性与工程质量 | 3 | **2.9** | 1.94 MB TS/JS、49 个 shader pass、独立 `engine/crt` 与 `engine/machina` 子系统、URL 状态机与导出链路齐全，在线 Demo 可用 |
| 可蒸馏与复用价值 | 2 | **1.8** | “建模机器而非叠加滤镜”、URL 编码完整 look、shader stack 参数隔离，都是可迁移的创意工具架构 |
| 信噪比与活跃度 | 2 | **1.3** | README 与在线编辑器质量很高，但仅 2 次提交、无测试，发布后基本静止 |
| **合计** | 10 | **8.8** | **PASS** |

## 4. 归档去向

已写入 [radar/gamedev-3d.md](../../radar/gamedev-3d.md)，含完整「为我所用」蒸馏卡。
