# 验真报告 · `Sudhendra/pretrain-index`（2026-12-21）

- **赛道**：`agents-coding`
- **验真轨道**：Track A（确定性探针 + 浅克隆本地运行 `npm ci` / `npm run validate` / `npm test` + 在线站点 / OpenAPI / MCP / 图数据可达性 + 引用源抽样核验 + README / `src/schema.ts` / `src/verify-sources.ts` / `src/api.ts` / `src/mcp-server.ts` / `tests/catalog.test.ts` / 多份 technique 与 lab 文档抽读）
- **结论**：**WATCHLIST**，总分 **7.4 / 10**
- **仓库**：https://github.com/Sudhendra/pretrain-index （LICENSE 为 CC0 1.0；package.json 声明 CC0-1.0；GitHub 识别为 NOASSERTION）
- **定位**：Markdown 优先、面向 Agent 的**基础模型预训练知识库 + 轻量图谱**：354 篇技术卡片、39 个端到端配方、14 个排障 playbook、17 个开放问题、24 个前沿实验室档案、1,450 条类型化关系边、1,104 个来源；提供 REST / OpenAPI / Scalar 文档、SQLite 与内存双存储、无状态 Streamable HTTP MCP 与 `/AGENTS.md` 快速入口。

## 1. 硬探针与公开信号

| 指标 | 值 |
| :--- | :---: |
| Stars / Forks / Open Issues | 957 / **273** / 1 |
| 建仓时长 / 日均星速 | 1.2 天 / 796.7★ |
| 文件总数 / 源码文件 | 517 / 21（代码占比 **0.04**，文档 481） |
| 代码体积 | 242,145 B（TypeScript 167,123 + JavaScript 40,946 + HTML 17,196 + CSS 16,880） |
| 测试 / Manifest | `hasTests: true`（`tests/catalog.test.ts` 11.9 KB）/ `package.json`（Hono + zod-openapi + Scalar + MCP SDK + yaml） |
| 贡献者 / 提交 | `Sudhendra` 1 人 / 39 次提交（含 3 个 release：v0.3.0 / v0.4.0 / v0.5.0） |
| 发布 | `v0.5.0` 4 个资产：`catalog.sqlite`、`corpus.tar.gz`、`.git.bundle`、`SHA256SUMS.txt` |
| redFlags | 空 |
| 在线可达性 | 首页 / `/docs/` / `/mcp` / `/api/v1/manifest.json` / `/api/v1/graph.json` / `/api/v1/techniques?q=muon` 全部 HTTP 200 |

## 2. 本地实测与源码抽读

**本地实测（浅克隆后运行）**
- `npm ci` 成功；`npm run validate` 输出：`Validated 354 techniques, 39 recipes, 14 playbooks, 17 open problems, 24 labs (+13 lab sub-docs). OK — 0 errors.`
- `npm test`：3 项全部通过——① 全语料校验 0 错误 0 警告、27/27 类别有内容、图谱 0 孤立节点、`evolved_from` / `requires` 不逆时间、`conflicts_with` 对称、`requires` 传递闭包不自冲突；② SQLite 与 MemoryCatalogStore 在搜索/冲突检查/谱系/诊断/配方 diff 上结果一致；③ HTTP API、OpenAPI、Scalar、UI 与 Streamable HTTP `/mcp` 在两种存储上均正常服务。
- 在线 API 抽检：`/api/v1/techniques?q=muon` 返回 `total: 44` 与结构化条目；`manifest.json` 计数（354 / 1450 / 39 / 14 / 17 / 24 / 13 / 1104）与 README 一致；`graph.json` 为 354 节点 / 1,450 边。
- 引用源抽样：从 `SOURCES.md` 随机抽 14 个 URL，**14/14 HTTP 200**；另核 4 个具体 arXiv 编号标题均匹配（`2609.35701` MeqMuon、`2309.17453` StreamingLLM、`2302.05442` ViT-22B、`2508.10925` gpt-oss model card）。

**核实为真的部分**
- `src/schema.ts`：用 zod 把分类法（8 支柱 / 27 类别 / 9 模态 / 规模档 / 优化轴 / 证据等级 T1–T5 / 爆炸半径 / 症状）固化成校验器；每条 observation 强制 `source_url` + `locator`（Table / Section / Fig. / PR）与 `outcome` / `metric` / `delta`；四类关系边（`requires` / `synergizes_with` / `conflicts_with` / `evolved_from`）均为 kebab-case 引用。
- `src/verify-sources.ts`（12.8 KB）：真实的可复现来源核验脚本——arXiv 规范化到 `/abs/<id>`，抓 `citation_title` 并与引用标题做 token 重合度比对；DOI 走 doi.org handle API，其余 URL 做 HEAD/GET 回退；这正是 `1,104 live-verified sources` 的生成机制。
- `src/api.ts` + `src/mcp-server.ts`：OpenAPIHono 路由 + 只读 MCP 工具（`get_manifest` / `search_techniques` 等），带 `readOnlyHint` 注解；`/AGENTS.md`、`/llms.txt`、`/api/v1/index.jsonl` 为 Agent 提供免解析入口。
- 文档质量抽读：`attention-sinks-and-quiet-softmax.md`、`qk-norm.md` 给出问题动机、三种机制、可直接跑的 PyTorch 参考实现、practitioner gotchas、观察表与来源；`labs/anthropic/README.md` 列出加速器机队、互连、框架与逐条来源。
- 诚实披露：README 明确说明 v0.1 语料是“AI 辅助文献调研 + clean-room 原创综合（CC0）”并给出 T1–T5 证据分层与 Citation Audit 入口。

**为什么只进 WATCHLIST**
- **语料是 1 天内由 AI 辅助批量综合的 481 篇文档**：URL 可达 ≠ 结论准确。抽读的 `meqmuon-matrix-equilibrating-muon.md` 在 observation 里直接写 “exact numeric deltas omitted until full paper table verification”，与“每条 observation 都有具体 delta”的 schema 承诺存在张力；354 篇技术卡片的事实准确性尚未经过独立审计。
- **Fork/Star 结构异常**：1.2 天 273 fork / 957 star（28.5%），远高于正常项目；抽样 6 位 fork 者均为 2012–2023 年注册的老账号、fork 时间从 12-20 07:20 起分散全天，暂未见明显机器人簇，但仍需观察增长结构（本仓库此前对同类异常 fork 比的 `a7s-builder` 已计扣分）。
- **代码占比仅 4%**：价值主体是内容而非软件；21 个源码文件 / 242 KB TS 的工程质量不错，但“震撼度”属于知识整理范式，而非新算法或新系统能力。
- **单作者、极早期**：1 位贡献者、1.2 天、GitHub 许可证识别为 NOASSERTION（实际 LICENSE 文件为 CC0 1.0）。

## 3. 四维打分

| 维度 | 得分 | 说明 |
| :--- | :---: | :--- |
| 震撼度与原创性 | 2.1 / 3 | “schema 强制出处 + T1–T5 证据分层 + 类型化轻量图谱 + MCP/AGENTS 快路径”的 Agent 知识库范式有价值，但同类知识库已有先例，且内容为 AI 批量综合 |
| 源码真实性与工程质量 | 2.5 / 3 | 本地 validate 0 错误、3 组测试全过、双存储 parity、在线 API/MCP/图数据可用、引用源抽样全 200；扣分为单作者、极早期、部分条目自述未完成 PDF 核对 |
| 可蒸馏与复用价值 | 1.6 / 2 | observation 强制 `source_url + locator`、T1–T5 证据等级、四类 YAML 边编译成 SQLite + graph.json、无状态 MCP 与 AGENTS.md 入口都可直接借用到自己的知识库 |
| 信噪比与活跃度 | 1.2 / 2 | 更新极活跃、部署完整；扣分为 README 指标堆叠偏营销、1.2 天 28.5% fork/star 异常、NOASSERTION 许可识别 |
| **合计** | **7.4 / 10** | **WATCHLIST** |

## 4. 核心原理拆解

1. **Schema 强制溯源**：不是“写篇文章附个链接”，而是把每条经验观察建模为带 `source_url`、`locator`、规模参数、结果方向、metric、delta 的结构化对象，校验不过就不让入库；`verify-sources.ts` 再把 arXiv 标题与引用标题做 token 重合度核对，降低“链接存在但张冠李戴”的风险。
2. **T1–T5 证据分层**：把“多次复现消融 / 单次消融 / 生产采用 / 从业者口传 / 未验证假设”显式分开，让 Agent 检索时能按证据强度过滤，而不是把传说当结论。
3. **零图数据库的类型化图谱**：四类关系写成每篇文档 frontmatter 里的 YAML 列表，构建时编译进 SQLite 边表与 `graph.json`；测试直接验证无孤立节点、无时间倒挂、冲突对称、requires 闭包不自冲突，从而支持“这套技术栈会不会冲突/它的演化谱系”这类查询。
4. **Agent 优先分发**：同一份语料同时输出静态 JSON/JSONL、OpenAPI REST、无状态 Streamable HTTP MCP、`/AGENTS.md` 与 `/llms.txt`，并保证 SQLite 与内存存储行为一致，便于本地 CLI 与 Cloudflare 边缘部署共用一套逻辑。

## 5. 为我所用（Actionable Distillation）

- **最小试用**（Node 22.12+）：
  ```bash
  git clone https://github.com/Sudhendra/pretrain-index.git && cd pretrain-index
  npm ci
  npm run validate     # 校验全部 354 篇 + 39 配方 + 14 playbook + 24 labs，0 错误
  npm test             # 语料/图谱约束 + 双存储 parity + API/MCP 测试
  npm run build && npm start   # 本地起 REST + OpenAPI + Scalar + MCP
  # 或直接用远程 MCP：https://pretrain-index.pages.dev/mcp
  ```
- **可直接搬进自己知识库的 4 个设计**：
  1. **Observation 级溯源**：经验数字必须带 `source_url + locator`，拒绝“只有结论没有出处”的条目；
  2. **证据等级字段**：给每条结论标 T1–T5，检索时可按等级过滤，防止把口传经验当实证；
  3. **Frontmatter 即图谱**：关系边写在文档 YAML 里、构建时编译成 SQLite/JSON，不必引入图数据库，还能在 CI 里断言无孤立节点/无时间倒挂；
  4. **一份语料多入口**：静态 JSONL + OpenAPI + MCP + `AGENTS.md`，让 Agent 无需爬页面即可消费。
- **避坑提醒**：若照搬“AI 批量生成知识卡片”，务必给未核对字段留空或显式标注（而不是填占位文字），并对 fork/star 异常增长保持警惕。

**触发 PASS 的条件**：独立抽样审计 30–50 篇技术卡片的 observation 与原始论文表格一致（尤其 2026 年新条目补全具体 delta）；fork/star 增长结构回归正常；引入外部贡献者审校或对语料做版本化审计记录。

## 6. 已核实出处

- https://github.com/Sudhendra/pretrain-index （核验日期 2026-12-21；LICENSE 文件 CC0 1.0）
- 在线站点：https://pretrain-index.pages.dev （首页 / `/docs/` / `/mcp` / `/api/v1/*` 均 HTTP 200）
- 本地实测：`npm run validate` 0 错误；`npm test` 3/3 通过；`SOURCES.md` 随机 14 个 URL 全部 200；4 个 arXiv 编号标题匹配
- 源码与文档：`README.md`、`src/schema.ts`、`src/verify-sources.ts`、`src/api.ts`、`src/mcp-server.ts`、`tests/catalog.test.ts`、`techniques/attention-mechanisms/attention-sinks-and-quiet-softmax.md`、`techniques/optimizers/meqmuon-matrix-equilibrating-muon.md`、`labs/anthropic/README.md`
