# 验真报告 · `realMatthewhsu/folkbench-mcp`（2026-12-28）

- **赛道**：`agents-coding`（雷达归 `agents-coding`；本质为 API 中转站评测的 MCP 查询壳）
- **验真轨道**：Track A（确定性探针 + 全文件树/体积分析 + 核心源码抽读）
- **结论**：**REJECTED**，总分 **3.2 / 10**
- **仓库**：https://github.com/realMatthewhsu/folkbench-mcp （Apache-2.0）
- **定位**：一个本地 stdio MCP 服务器（8 个只读工具）+ 3 个 Agent Skills，把 Claude Code / Codex / Cursor / VS Code 接到商业站点 `folkbench.com` 的每日「AI API 中转站」实测榜单；使用需申请一把 `FOLKBENCH_MCP_KEY`，所有查询转发到 `https://folkbench.com/api/mcp`。README 顶部与正文含多家中转站返佣赞助卡片。
- **线索来源**：本轮雷达（`fetch_radar.mjs --days 7 --limit 20`）。

## 1. 硬探针

| 指标 | 值 |
| :--- | :--- |
| Stars / Forks / Open Issues | 490 / 44 / 0（5.6 天，约 88★/天） |
| 许可证 / 仓库 | Apache-2.0 / 36 文件 / 355 KB |
| 探针 | **3 源码文件（占比 0.08）/ 24 文档** / 9.7 KB TypeScript；`hasTests: true`（1 个协议测试）；`redFlags` 空 |
| 文件构成 | 12 种语言 README 共约 280 KB + 赞助商图片 6 张 + `docs/ai-api-relays.md`；实际代码仅 `src/server.ts` 4,521 B、`src/gateway.ts` 2,711 B、`test/protocol.test.ts` 2,028 B |
| 提交 | 近期提交集中在“把 12 种语言 README 的封面图/赞助图改走 camo”“加入 CheapAI 赞助介绍”“重构 12 种语言 README 为 MCP 优先结构并置顶赞助展示” |

## 2. 源码抽读

- `src/gateway.ts`（2.7 KB）是唯一业务逻辑：读取环境变量 `FOLKBENCH_MCP_KEY`（格式 `fbm_...`），把 `tools/list` / `tools/call` 原样 POST 到 `https://folkbench.com/api/mcp`，校验响应大小与 envelope，返回结果。**没有任何本地数据、评测算法或离线能力**。
- `src/server.ts`（4.5 KB）：MCP 协议版本协商、JSON-RPC 校验与缓存转发；无法拿到 key 时直接报错指向 folkbench.com/account#keys。
- 3 个 `SKILL.md` 仅 1.4–2.2 KB，内容是调用该 MCP 的步骤与报价乘加说明。
- 数据、排名、实测、快照全在外部商业站点；仓库本质是“商业榜单的 MCP 客户端 + 12 语言 SEO README + 返佣赞助页”。

## 3. 评分与裁定

| 维度 | 得分 | 理由 |
| :--- | :---: | :--- |
| 震撼度与原创性 | 0.4 / 3 | 无本地能力或新方法，纯转发商业 API。 |
| 源码真实性与工程质量 | 1.2 / 3 | 代码本身写得干净（协议校验、大小限制、key 不落日志），但仅 9.7 KB 胶水。 |
| 可蒸馏与复用价值 | 1.0 / 2 | 可作为“MCP stdio 代理 + 严格 envelope 校验”的小模板；业务价值依赖外部付费 key。 |
| 信噪比与活跃度 | 0.6 / 2 | 12 语言 README + 赞助返佣导流占仓库体积绝大部分；评测数据不可独立核验。 |
| **总分** | **3.2 / 10** | **REJECTED** |

**归档理由**：不属于“空壳 PPT 刷星”，但属于**商业导流型薄壳 MCP**——核心资产（中转站实测榜、赞助线路、返佣链接）均在站外且与内容方利益绑定，无法满足“可独立验真、可为我所用”的震撼信号标准。若未来开源本地榜单数据集与可复跑测速脚本，可重新评估。

**出处**：https://github.com/realMatthewhsu/folkbench-mcp （核验日期 2026-12-28；Apache-2.0）
