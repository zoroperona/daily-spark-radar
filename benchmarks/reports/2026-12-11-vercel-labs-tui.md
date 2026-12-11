# 验真报告 · `vercel-labs/tui`（2026-12-11）

- **赛道**：`hacks-tools`
- **验真轨道**：Track A（仓库硬探针 + 核心源码抽读）
- **结论**：**PASS**，总分 **9.2 / 10**
- **仓库**：https://github.com/vercel-labs/tui （Apache-2.0，Vercel Labs 实验项目）

## 1. 硬探针数据（`node scripts/audit_repo.mjs vercel-labs/tui`）

| 指标 | 值 |
| :--- | :--- |
| Stars / Forks / Open Issues | 781 / 31 / 20 |
| 建仓时长 / 日均星速 | 6 天 / 130.2 |
| 距最近推送 | 0 天 |
| 文件总数 / 源码 / 文档 | 460 / 375 / 59 |
| 源码占比 | **0.82** |
| 源码体积 | 1,981,129 B（TypeScript 1.66 MB 为主） |
| 测试 / Manifest | `hasTests: true` / 3 个（monorepo） |
| License | Apache-2.0 |
| redFlags | **空** |

语言分布：TypeScript 1.66 MB、MDX 284 KB、JavaScript 31 KB、Python 7 KB、CSS 3 KB。

## 2. 源码抽读

**`packages/tui/src/app/app.ts`（50,421 B）**
- 模块职责清晰：`cells/`（单元格与样式）、`terminal/`（`createKeyReader`、`bindTerminal`、`MouseAction`）、`primitive/`（`takeControlledChange` 统一组件受控变更）、`agent/`（`AppAgent` 的 `serve`/`listen`）。
- `AppOptions` 通过 JSDoc 明确实验性 API：`view` 每帧整屏重绘、`fps` 控制动画帧率、`rows` 支持“光标下方内联渲染”（命令提示/进度条）而非独占备用屏。
- 无 TODO 占位、无空实现，导入路径全部落位到真实模块。

**`packages/tui/src/markdown/markdown.ts`**
- 实现 Markdown → 终端单元格布局（段落/标题/列表/代码/表格/内联样式），与 README 宣称的 `createMarkdown` 能力一致。

**`examples/`（`shader.ts` 约 30 KB、`fluid.ts`、`shooter.ts`、`dashboard.ts` 34 KB）**
- 证明 README 中“终端里跑 raymarched torus / 流体 / 第一人称”是真实可运行的示例，不是营销图。

## 3. 四维评分

| 维度 | 权重 | 得分 | 依据 |
| :--- | :---: | :---: | :--- |
| 震撼度与原创性 | 3 | **2.7** | 同一 TS 文件既跑 Node 又编译成原生；终端当像素画布跑 shader/流体；内建 MCP 让 Agent `snapshot`/`act` 直接操作运行中的应用——三件事同时成立的不多见 |
| 源码真实性与工程质量 | 3 | **2.9** | 375 文件 / 1.98 MB 真实 TS，模块切分与 JSDoc 规范，monorepo + 测试，127 次持续提交 |
| 可蒸馏与复用价值 | 2 | **1.8** | Agent 可操作应用的 `snapshot`/`act` 契约、`definePrimitive` 三件套、braille/shader 终端图形化路径，均可直接迁移 |
| 信噪比与活跃度 | 2 | **1.8** | README 克制无吹水，明确标注 experimental；近 24 小时仍在提交 |
| **合计** | 10 | **9.2** | **PASS** |

## 4. 归档去向

已写入 [radar/hacks-tools.md](../../radar/hacks-tools.md#2026-12-11--vercel-labstui--同一个-ts-文件既跑-node-又编译成原生终端被当成画布)，含完整「为我所用」蒸馏卡。
