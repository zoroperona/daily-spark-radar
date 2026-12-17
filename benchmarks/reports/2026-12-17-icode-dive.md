# 验真报告 · `icodehq/icode-dive`（2026-12-17）

- **赛道**：`agents-coding`
- **验真轨道**：Track A（源码 + 测试 + 全仓代码检索核对宣称）
- **结论**：**REJECTED**，总分 **5.7 / 10**（非空壳，但核心卖点在源码中不存在，属严重名不副实）
- **仓库**：https://github.com/icodehq/icode-dive （Apache-2.0）
- **定位（自述）**：OpenAI Skydive 的开源替代——语音优先、本地优先的 computer-use harness；“一个声音调度桌面动作和 12 个编码 Agent（Claude Code、Codex、Gemini CLI、Cursor、GitHub Copilot、Windsurf、Cline、Amp、Qwen Code、Goose、OpenCode、Pi）”。

## 1. 硬探针数据（`node scripts/audit_repo.mjs icodehq/icode-dive`）

| 指标 | 值 |
| :--- | :--- |
| Stars / Forks | 507 / 17 |
| 建仓时长 / 日均星速 | 1.7 天 / 298.2 |
| 文件总数 / 源码文件 | 245 / 125 |
| 源码占比 | 0.51（其余 72 个文档/HTML 页面） |
| 源码体积 | 804,345 B（Go 414 KB + TypeScript 289 KB + CSS/JS） |
| 测试 / Manifest | `hasTests: true` / `desktop/package.json`、`sidecar/go.mod` |
| Skill 文件 | 无 |
| License | Apache-2.0 |
| redFlags | 空 |

**发布核对**：两天内连发 9 个 tag（`v0.1.0-phase3c` → `v0.3.0`），最新 `v0.3.0` 带 Windows NSIS、Linux AppImage、macOS DMG（x64/arm64）与 smoke 截图；`docs/evaluation.md` 自述 sidecar 有 167 个 `Test*` 函数且 CI 覆盖三平台。

## 2. 核实为真的部分

- **Go sidecar 的桌面 harness 是真的**：`sidecar/internal/policy/policy.go` 实现 `dry-run / review / auto` 三模式、动作上限、最小间隔、循环保护，并把 Win 键、Alt+F4、Ctrl+Shift+Esc 单独标为敏感组合；`sidecar/internal/live/frame_scheduler.go` 按能力限频抓当前窗口、内存编码 JPEG、**不落盘**；`sidecar/internal/tools/wait_for_change.go` 用缩略图差分等画面变化；`sidecar/internal/live/tool_bridge.go` 让实时模型的 tool call 串行过 policy → approval → 执行 → 记日志。
- **工具注册表里只有桌面工具**：`sidecar/internal/tools/registry.go` 的注册项为 `observe, observe_region, wait_for_change, plan, mark, click, type, press, scroll, drag, open_url, open_app, done, fail`；`docs/architecture.md` 也列出同一份清单。
- **评估协议诚实**：`docs/evaluation.md` 明写 “Real-model benchmark runs: not published yet… no success-rate claim without them”；README 的 demo 标注 “recorded with the offline scripted demo model and mock desktop bridge”。

## 3. 为什么淘汰：头号卖点在源码里不存在

- **全仓代码检索（GitHub code search API，repo:icodehq/icode-dive）**：
  - 搜 `claude-code`：仅命中 5 个文件——`README.md` 与 4 个 `docs/**/index.html`；
  - 搜 `codex`：22 个命中，全部是 `README.md`、`docs/*.html`、`docs/llms.txt` 与 `docs/assets/icons/codex.svg`，**零源码文件**；
  - 搜 `gemini-cli`：5 个命中，同样全是 README 与 docs HTML；
  - 搜 `exec.Command`：只命中 `sidecar/internal/desktop/macos/bridge_darwin.go` 与 `linux/bridge_linux.go`（用于调用系统采集/输入辅助工具），没有任何启动编码 Agent 子进程的代码；
  - `desktop/src/main/main.ts`（48 KB）里也没有 claude/codex/cursor/harness 相关实现。
- **也就是说**：README 顶栏、架构图与专门的 `docs/agent-voice/` 页面宣称的“Dive gives your voice a team——在同一 harness loop 里调用 12 个编码 Agent，走同一套 policy/approval/journal/replay”，在当前 v0.3.0 源码中**没有任何实现**；工具注册表、sidecar 与 Electron 主进程均无调用入口。
- **文档自相矛盾**：v0.3.0 README 说已改为 “realtime-only”，旧 whisper.cpp 与文本规划路径已删除；但 `docs/agent-voice/index.html` 仍写 “Local whisper.cpp remains the default speech path”，多份落地页也未同步——说明大量宣传页面是先写文案、未与代码对齐。
- **SEO 页密度高**：仓库内嵌 `openai-skydive-alternative-{france-eu,linux,macos,wayland,windows}`、`vs-freefall`、`vs-opensky`、`best-openai-skydive-alternatives` 等十余个静态营销页与图标墙，信噪比低。

**分项**：震撼度与原创性 1.5/3（想法好，核心能力未落地）、源码真实性 2.2/3（桌面 harness 与 policy 确实存在且有测试）、可蒸馏 1.5/2（policy 状态机、敏感键表、帧调度器可借鉴）、信噪比与活跃度 0.5/2（头号卖点名不副实、文档互相打架、营销页淹没文档）= **5.7**

**保留价值**：其 `policy.go` 的“未知工具默认按有副作用处理”与 `frame_scheduler.go` 的“能力限频 + 永不落盘”两处设计可作参考；若后续版本真正提交编码 Agent 调用实现、并发布真实模型评测，可重新立项验真。

## 4. 已核实出处

- https://github.com/icodehq/icode-dive （核验日期 2026-12-17；Apache-2.0）
- 源码：`sidecar/internal/policy/policy.go`、`sidecar/internal/live/{frame_scheduler.go,tool_bridge.go}`、`sidecar/internal/tools/{registry.go,wait_for_change.go}`、`desktop/src/main/main.ts`
- 文档：`README.md`、`docs/architecture.md`、`docs/evaluation.md`、`docs/agent-voice/index.html`
- 检索：GitHub code search API（`claude-code` / `codex` / `gemini-cli` / `exec.Command`）全部命中仅文档与图标
