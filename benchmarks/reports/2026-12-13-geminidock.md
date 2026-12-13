# 验真报告 · `hejingzhouai/geminidock`（2026-12-13）

- **赛道**：`hacks-tools`
- **验真轨道**：Track A（仓库硬探针 + 核心源码抽读）
- **结论**：**WATCHLIST**，总分 **7.8 / 10**
- **仓库**：https://github.com/hejingzhouai/geminidock （MIT）

## 1. 硬探针数据（`node scripts/audit_repo.mjs hejingzhouai/geminidock`）

| 指标 | 值 |
| :--- | :--- |
| Stars / Forks | 437 / 58 |
| 建仓时长 / 日均星速 | 1 天 / 437 |
| 距最近推送 | 0.4 天 |
| 文件总数 / 源码 / 文档 | 29 / 9 / 13 |
| 源码占比 | **0.31** |
| 源码体积 | 522,915 B |
| 测试 / Manifest | 探针 `hasTests: false`；实际有 `test_gemini_app_run.py`（167 KB） |
| Skill 文件 | `skills/gemini-app/SKILL.md`、`docs/agents.md` |
| License | **MIT** |
| redFlags | **空** |

语言分布：Python 341 KB、Swift 136 KB、Shell 46 KB。

## 2. 源码抽读

**`gemini-app-run`（3,292 行 Python，零第三方依赖）**
- 真实的本地任务调度器：`dispatch.lock` 互斥 + 两级优先级 + FCFS 排队；`conv_pool.json` 复用会话池；任务写入 `<项目>/.gemini-task/<id>/brief.md`，Gemini App 把结果写回同目录 `result.md`，最后一行 `DONE` 表示完成。
- 不是简单 `subprocess`：有 PID 租约回收、挂载目录规范化消歧、空闲会话上限、App 健康度检查与自动重启、超时/提前停止/续跑上限等一整套状态机，注释里写明了实测依据（如“0.5–0.8 s 出现 stop_button 且输入框清空”）。
- MCP 服务 `mcp_server.py` 只暴露 `dispatch` / `followup` / `status` 三个工具，stdio 协议，零第三方依赖。

**`ax_helper.swift`（3,285 行 / 136 KB）**
- 用 macOS 原生 `AXUIElement` API 操作 `/Applications/Gemini.app`：`AXUIElementCopyAttributeValue`、`AXUIElementPerformAction(kAXPressAction)`、侧边栏会话定位、输入框与 stop button 检测、连接目录书签读取。
- README 明确声明不劫持网络、不提取 Cookie/Token、不转发第三方 API；只是把本机已登录的官方客户端当“后台执行器”。
- 支持多账号别名隔离：只读当前激活账号的 `account_config` 与对应书签，不串读其他账号目录。

**保留意见（为何只进观望）**
- **平台与订阅硬依赖**：仅 Apple Silicon + macOS 15+ + 已登录且开通 Task 模式的 Gemini.app；本机无法端到端复现，无法验证“零弹窗、不抢前台”的实际体验。
- **政策风险**：把消费级订阅额度当 API 用，虽 README 提醒不要多开/高频绕过限流，但未来 Google 客户端改版或风控变化会直接影响可用性。
- **工程早期**：建仓仅 1 天，29 个文件；测试文件很大（167 KB），但探针未识别为标准 tests 目录。

## 3. 四维评分

| 维度 | 权重 | 得分 | 依据 |
| :--- | :---: | :---: | :--- |
| 震撼度与原创性 | 3 | **2.3** | 把 GUI-only 的 Gemini.app 用 AX API 变成零弹窗 MCP 子代理，会话池 + 交接目录 + 四重防串话护栏是有想法的工程 |
| 源码真实性与工程质量 | 3 | **2.7** | 3,292 行 stdlib Python + 3,285 行 Swift，锁/租约/健康检查/续跑状态机完整，注释带实测数据 |
| 可蒸馏与复用价值 | 2 | **1.5** | “GUI App → 后台 MCP”的 AX 自动化模式可复用，但强绑定 macOS 与 Gemini；通用性有限 |
| 信噪比与活跃度 | 2 | **1.3** | README 诚实标注能力边界与风控建议；但平台门槛高、建仓仅 1 天 |
| **合计** | 10 | **7.8** | **WATCHLIST** |

## 4. 触发 PASS 的条件

- 出现可复现的端到端演示（录屏或 CI 在 Apple Silicon runner 上跑 `dispatch → result.md`），证明“零弹窗、不抢前台”成立；
- 或抽象出与具体 App 解耦的 AX 任务执行框架，能在第二个 GUI-only App 上复用；
- 或 Google 官方开放桌面端任务 API，使方案不再依赖 UI 自动化。

## 5. 归档去向

已写入 [benchmarks/watchlist.md](../watchlist.md)。
