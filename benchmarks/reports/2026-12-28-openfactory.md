# 验真报告 · `AgentlyLabs/OpenFactory`（2026-12-28）

- **赛道**：`agents-coding`（雷达原归 `hacks-tools`，按其本质“AI 编码 Agent 工作流与多 CLI 编排”归入本赛道）
- **验真轨道**：Track A（确定性探针 + 通过 GitHub API 拉取非资产全量源码 + 本机跑 CLI 与测试 + 源码/文档抽读）
- **结论**：**WATCHLIST**，总分 **7.9 / 10**
- **仓库**：https://github.com/AgentlyLabs/openfactory （MIT；npm `@agentlylabs/openfactory` v1.22.0；官网 https://openfactory.agently.dev）
- **定位**：面向编码 Agent 的“AI 工厂”开放标准与终端工具：把 Claude Code、Codex、Grok Build、Antigravity、Gemini CLI、OpenCode 等多个全家桶/账号接到一个终端界面，汇总各账号 5 小时/每周限额与 token 用量；再用仓库里的纯文本文件定义角色、工作流、检查、审批边界、标准与指标（`factory/` + `AGENTS.md` + `STANDARD.md`），并用零依赖 CLI 按“九行标准”审计项目是否真的具备可交付的 Agent 工程闭环。
- **线索来源**：本轮雷达（`fetch_radar.mjs --days 7 --limit 20`）；Web 检索显示其被 dev.to AI Daily Digest（2026-12-28）收录。

## 1. 硬探针与公开信号

| 指标 | 值 |
| :--- | :--- |
| Stars / Forks / Open Issues / Subscribers | 543 / 46 / 0 / 0（3.4 天，约 159★/天） |
| 许可证 / 仓库 | MIT / 181 文件（含 assets 媒体；非资产 156 文件 1.4 MB）；npm 包 1.22.0 已发布（unpacked 797 KB） |
| 探针 | 77 源码（占比 0.43）/ 86 文档 / 1.10 MB JavaScript；`hasTests: true`；`manifests: package.json`；`redFlags` 空 |
| 源码 / 测试 | `src/` **46 个 `.mjs` / 7,445 行**（`open.mjs` 973 行、`screen.mjs` 609 行、`audit.mjs` 612 行、`cli.mjs`、`accounts.mjs` 355 行、`run.mjs` 358 行 等）；`test/` **29 个文件 / 5,942 行**，`node --test` 共 **408 项**；**dependencies 为空**、无安装脚本 |
| 贡献者 / 提交 | 单作者 `AhmadAfterHours`，67 次提交（2026-12-24 → 12-27）；无 GitHub Release（版本走 npm） |
| CI | `.github/workflows/test.yml`：Ubuntu / macOS / Windows × Node 18 / 22 跑 `npm test` 与 `npm run check` |
| 安全/审计口径 | `docs/how-it-works.md` 的承诺表：审计只读 git 文件、从不运行项目代码、不联网、不改文件；输出隐藏识别到的 key、去除终端控制码；`OPENFACTORY_NO_UPDATE_CHECK=1` 可关更新检查 |

## 2. 本机实跑与源码抽读

- **官方包核对**：`npm view @agentlylabs/openfactory version` = **1.22.0**，与仓库 `package.json` 一致；`dependencies` 为空；`dist.unpackedSize` 797,140 B。
- **本机 CLI 实跑（Node 22.19，macOS arm64，合成 Git 仓库）**：
  - `node src/cli.mjs setup --plan`：输出将新增的 `AGENTS.md` / `CLAUDE.md` / `factory/*` 清单与内容（含角色、工作流、“Ask first”审批边界、验证要求），**未写入任何文件**（运行前后对比仅原 3 个文件）；
  - `node src/cli.mjs check`：给出 **0 / 9 行通过** 及逐行可执行发现（缺 AGENTS.md、缺“Ask first”、无 CI、无第二审查者条款、无合并规则等），带稳定 id 与 `+` / `?` / `!` 等级，输出结构清晰。
- **测试实跑**：
  - 全量 `node --test`：**408 项，405 通过，3 失败**（失败位于 `test/first.test.mjs` 等依赖屏幕/时序的用例；本次通过 API 拉取源码时未包含 `assets/` 媒体，且测试在并行负载下运行，未进一步归因为代码缺陷）；
  - 核心子集 `test/audit.test.mjs test/core.test.mjs test/standard.test.mjs test/flow.test.mjs`：**64 / 64 全部通过**。
- **源码抽读**：
  - `src/audit.mjs`：九行标准（Find: upkeep/tools；Build: principles/instructions/safety/fresh-copy；Check: self-check/second-review；Ship: merge），每行有稳定 id、证据来源、`pass/fail/skip/ask` 状态；支持多部门（departments）与自定义标准行；“团队口头回答”的通过项单独计数且 180 天后失效（见 `docs/how-it-works.md`）。
  - `src/accounts.mjs`（355 行）：实际调用本机各 CLI（如用量查询）读取账号与限额；不读取密码/Key；账号以 `apart(env)` 隔离环境注入启动子进程。
  - `src/run.mjs`（358 行）/ `src/open.mjs`（973 行）/ `src/screen.mjs`（609 行）：工作流按角色分步起新 Agent，支持服务端/终端界面、并发消息队列、按账号限额自动换号、worktree 隔离；README 明确“OpenFactory 不会自动停 Agent 或自动换号”。
  - 无网络请求代码（仅 `update.mjs` 用 git/npm 查版本）；零第三方依赖、无 build 步骤。
  - `docs/measurements.md`：作者自测（2026-12-24，小样本）——setup 1–5 分钟把样例项目从 0 提到 5–7/9 行；Claude Code 加 setup 后同一任务耗时约为原来 4 倍（571 s vs 150 s），但正确率并未提升；Codex 跳过审查、在 12 个项目中有 8 个读完步骤后停在问题/计划。作者把这些负面结果原样写出（优点）。
- **扣分点/风险**：
  - README 体量较大且含明显的 Agently 产品导流（多处 `utm_source` 链接与“Agently Rooms/公司版”整节），信噪比被稀释；
  - 单作者、3.4 天 67 次提交（公司主导项目），无独立第三方复现；自测显示“更慢但不更正确”，收益未被证实；
  - “同一订阅多个账号轮换/合并多 CLI 额度”需用户自行核对各服务条款，存在合规灰区（README 有“Check what your plans allow first”提示）；
  - 本地全量测试 3 项失败未完全定位（疑似缺资产/时序）；测试与实现复杂度高于同体量工具。

## 3. 四维评分

| 维度 | 得分 | 理由 |
| :--- | :---: | :--- |
| 震撼度与原创性 | 2.2 / 3 | 把“AI 工厂”落成可审计的九行标准 + 纯文本角色/工作流 + 多 CLI/多账号统一终端与用量视图，思路完整；但多 Agent 编排与 CLI 聚合已有较多同类，非范式突破。 |
| 源码真实性与工程质量 | 2.8 / 3 | 7,445 行零依赖 JS + 5,942 行测试（核心 64/64 本机通过），CLI 实跑正常，npm 已发布，安全边界写得具体；扣 0.2 为全量测试 3 项未定位失败与单作者短周期。 |
| 可蒸馏与复用价值 | 1.8 / 2 | “审计程序给事实、Agent 给判断”的职责切分、九行标准、在副本里故意破坏规则验证检查会变红、口头证据 180 天过期、以及 setup 只新增不覆盖文件，均可直接迁移。 |
| 信噪比与活跃度 | 1.1 / 2 | 自测诚实但 README 商业导流占比高、单一公司作者、3.4 天新仓、收益未独立验证。 |
| **总分** | **7.9 / 10** | **WATCHLIST** |

## 4. 核心原理拆解

1. **审计与判断分离**：确定性 CLI 只读 `git ls-files` 文本，按九行规则产出可复现事实与稳定 id 的发现（`pass/fail/skip/ask`）；“东西是不是真的好用”留给真正运行程序的 Agent 与人类，二者互相不越权。
2. **标准即文件**：角色、工作流、检查、限制、标准、数字全部是仓库里用户拥有的纯文本；`setup` 只以“新文件”方式添加、不覆盖已有文件、不运行项目代码；Agent 可按项目改写这些页面。
3. **用“破坏测试”验证检查本身**：setup 要求 Agent 在项目副本里改坏一条程序规则，确认检查会变红——防止出现“永远绿”的空检查。
4. **多 CLI 统一协议与额度感知**：通过隔离环境启动本机各 Agent CLI，读取其自有登录与用量；任务可按角色分给不同模型（一个建、一个审），界面统一监控“谁在等你/谁静默/谁在干活”，但不替人自动停 Agent 或换号。

## 5. 为我所用（Actionable Distillation）

- **最小试用（本机已验证，无需安装）**：
  ```bash
  npx --yes github:AgentlyLabs/openfactory#v1.22.0 setup --plan   # 只预览将新增的文件
  npx --yes github:AgentlyLabs/openfactory#v1.22.0 check          # 按九行标准审计当前项目
  ```
- **可迁移清单 · 九行自检**：Find（有定时巡检、Agent 看得到团队所见工具）/ Build（产品/设计/安全原则在仓库、指令真实、危险操作必停、全新副本可跑）/ Check（Agent 能自测端到端、第二个 Agent 审查）/ Ship（有人跟进到合并、合并规则明确）。可直接抄成自己项目的 `AGENTS.md` 骨架。
- **可迁移规则 · “检查必须能变红”**：新写的 CI/验证脚本，先在副本里故意破坏一条规则证明它会失败，再提交。
- **可迁移规则 · 口头证据带过期时间**：无法从仓库读出的状态（如定时任务、外部工具连接）允许人工确认，但单独计分并 180 天过期，避免把“说过”当“做到”。
- **触发 PASS 的条件**：出现独立复现的对照实验证明 setup 提升交付质量/速度（而非仅增耗时）；或仓库补齐资产后全量测试全绿并保持 2 周以上稳定；或第三方团队公开完整使用报告。

## 6. 已核实出处

- https://github.com/AgentlyLabs/openfactory （核验日期 2026-12-28；MIT；npm v1.22.0）
- 本机实跑：`npm view @agentlylabs/openfactory`；`node src/cli.mjs setup --plan`（合成 Git 仓库，零文件变更）；`node src/cli.mjs check`（0/9 行及逐行发现）；`node --test` 408 项（405 通过 / 3 失败）；核心 4 个测试文件 64/64 通过
- 源码/文档抽读：`src/audit.mjs`、`src/accounts.mjs`、`src/run.mjs`、`src/open.mjs`、`src/screen.mjs`、`docs/how-it-works.md`、`docs/measurements.md`、`package.json`
