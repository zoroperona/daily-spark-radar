# 验真报告 · `xingrui7878-crypto/LokoSpace-AI-Desktop`（2026-12-25）

- **赛道**：`agents-coding`
- **验真轨道**：Track A（确定性探针 + 仓库结构/package/SDK 源码/提交历史抽读）
- **结论**：**REJECTED**，总分 **5.8 / 10**
- **仓库**：https://github.com/xingrui7878-crypto/LokoSpace-AI-Desktop （MIT）
- **定位（自述）**：多智能体工作区、Agent Harness 与 AI 插件框架，把 Claude Code / Codex / DeepSeek Harness 拉进群聊，可构建并变现 AI 插件，提供 SOP 编排与 FDE 解决方案。

## 1. 硬探针

| 指标 | 值 |
| :--- | :--- |
| Stars / Forks / Open Issues | 815 / 91 / 0 |
| 建仓时长 / 最后推送 | 2.7 天（2026-12-22T09:24:35Z 建仓；2026-12-24T23:40:44Z 推送） |
| 文件总数 / 源码 / 文档 | 194 / 48 / 123（代码占比 **0.25**） |
| 代码体积 | 1,552,592 B（TypeScript 1,240,064 + HTML 312,528） |
| Manifest | 根 `package.json` 名为 **`lokospace-developer-starter`**；workspaces：`packages/kernel`、`packages/schema`、`packages/sdk`、`packages/ui-slots` |
| 测试 | `hasTests: false` |
| 贡献者 / redFlags | 未细查（提交历史集中在同一账号）；`redFlags: []` |

## 2. 核实证据

- **仓库本质是"闭源桌面 App 的开发者 Starter + 获客落地页"**：
  - 根 `package.json` 名称即 `lokospace-developer-starter`，脚本只有 `demo`（tsx `demo.ts`）、`build:page`（esbuild 打包 `playground.ts` → `assets/demo.js`）、`demo:adapter`（跑 3 文件 / 1.6 KB 的 `examples/quote-adapter`）。
  - 真正的桌面端（Desktop v2.5.0）不在仓库里，只能从外部站点 `sheverai.com/lokospace/download/` 下载闭源安装包；MCP 指向托管的 `mcp.sheverai.com`；README 末尾是企业部署、合作、培训联系入口与二维码图片。
  - 123 个文档/素材文件 vs 48 个源码文件：仓库根 `assets/` 有 100+ 张营销图/SVG/截图/二维码（含 `whatsapp-qr.png`、`partner-fde.webp`、`career-*.jpg`、`pricing`/审批交互页演示），README 22 KB 以 "Turn industry expertise into deliverable AI products"、FDE 培训、定价、17 个业务案例、12 个插件演示开场。
- **SDK 包主要是类型契约与文档，不是可运行宿主**：
  - `packages/sdk` 49 个文件，含 8 篇大文档（`PROJECT.md` 22 KB、`CLIENT-CAPABILITIES-GUIDE.md` 21.8 KB、`BIDIRECTIONAL-NESTING-GUIDE.md` 15.4 KB、`LIGHT-APP-SDK-GUIDE.md` 15.6 KB、`ACTION-GUIDE.md` 7.7 KB 等）+ `llms.txt` + 71.8 KB 的 `loko-capabilities.json`；`src/host.ts`（108 KB）几乎全是从 `./contracts` 等导入的 `import type` 和强类型接口声明，未见宿主运行时；`slot-protocol/` 下 `full-catalog.ts` 237 KB、`slot-registry.ts` 91 KB、`s1-crm-recipes.ts` 60 KB 为槽位协议目录/配方数据。`packages/ui-slots` 只有 README + package.json + src。
  - 实跑示例极小：`examples/quote-adapter` 三个文件合计 1,619 B（`demo.ts` 656 B、`host.ts` 619 B、`pricing.ts` 344 B）。
- **提交历史集中在营销与转化**：最近提交依次为 "Show how to present an AI plugin in an FDE interview"、"Unify LokoSpace messaging and guide users to tasks, plugin development and FDE training"、"Publish LokoSpace enterprise delivery page, bilingual guides and WhatsApp QR contact"、"Show the AI desktop and add interactive pricing and approval walkthrough to Pages"、"Feature the interactive GitHub Pages demo directly below both README banners"；没有核心多 Agent 运行时的开发提交。0 open issues、无测试、无 CI。
- **它不是刷星簇**：91 个 fork / 815★（约 11%）、真实 SDK 类型契约与示例代码、MIT 许可，因此不归入刷星簇；但按 AGENTS 门槛，"核心产品闭源 + 仓库以营销/培训/定价导流为主 + 可验证运行物缺失"属于名不副实、不可直接复用。

## 3. 四维打分

| 维度 | 得分 | 说明 |
| :--- | :---: | :--- |
| 震撼度与原创性 | 1.5 / 3 | 插件槽位协议/能力契约的规模不小，但核心多 Agent 桌面端闭源，开源部分只是 SDK 类型与演示，无法验证"把多个本地编码 Agent 拉进群聊并编排 SOP"的核心宣称 |
| 源码真实性与工程质量 | 2.0 / 3 | 有真实的 TS 类型/协议目录与 2 个示例，但无运行时宿主、无测试无 CI、无核心应用源码，仓库一半以上是营销素材与文档 |
| 可蒸馏与复用价值 | 1.4 / 2 | 仅槽位/能力协议类型可作设计参考，缺少可运行实现与验证闭环，难以直接抽取工程模式 |
| 信噪比与活跃度 | 0.9 / 2 | README 与提交高度商业化导流（定价、FDE 培训、企业交付、二维码联系、面试演示），信噪比低 |
| **合计** | **5.8 / 10** | **REJECTED（< 6.5）** |

## 4. 避坑要点

- 描述堆叠 "Agent Harness / multi-agent / plugin framework / 商业化 / FDE" 但根 `package.json` 名为 `*-starter`、安装包跳转外部站点、仓库 `assets/` 充斥定价与联系二维码 → 先确认**核心产品是否在仓内**，再看 star/fork。
- 判断真伪看 `hasTests`、运行时入口与实际提交主题：连续提交都在改落地页/定价/培训文案，而不是运行时源码，就不算可复用的开源工程。
- 不访问其外部下载站、不执行其闭源安装包；仅基于 GitHub API 与仓内文本取证。

**出处**（仅作证据留档，不建议下载其闭源安装包）：https://github.com/xingrui7878-crypto/LokoSpace-AI-Desktop （核验日期 2026-12-25；MIT）；核心依据：`package.json`、`packages/sdk/src/host.ts`、`packages/sdk/slot-protocol/`、`examples/quote-adapter/`、`assets/` 文件树、最近提交记录
