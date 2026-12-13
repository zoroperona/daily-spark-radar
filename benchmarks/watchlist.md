# 观望 / 条件受限档案（Watchlist）

收录以下未进入 `radar/` 主库但值得持续观察的候选：
- **Track A**：总分 `6.5 ~ 7.9`，思路亮眼但工程尚极早期或依赖特定环境暂难复现；
- **Track B**：净提升 `+0.5 <= Δ < +1.5` 的边际有效提示词，或强依赖外部闭源媒体模型无法端到端实测。

---

## 2026-12-11 · `vovanphuc/HarmoChrono` — 9 ms CPU 级实时人声隔离（Track A，6.7 / 10）

**候选是什么**：48 kHz 流式人声隔离器，宣称在 4 线程 CPU 上 **8.81 ms p50 / 10 ms 帧**（Pro 档），流式状态内存 24.68 MB FP32，对比 Inworld RT 58M 的 914 MB；纯 Opset-17 ONNX、零 PyTorch 依赖，可在 Python / 浏览器 WebGPU+WASM / C++ / 移动端运行。

**为什么只进观望**
- **权重不在仓内**：`harmochrono/` 只有 13 个源码文件 / 207 KB，模型权重托管在 Hugging Face，训练代码与数据管线不在仓库中；本轮无法离线复现“狼吞虎咽级”指标，只能确认推理运行时是真的。
- **代码占比 0.15**：`audit_repo.mjs` 显示 85 个文件中仅 13 个代码文件，README 与图表占大头；License 为 `NOASSERTION`（代码 Apache-2.0，权重 CC-BY-NC-SA-4.0，商用需自行理清）。
- **最近活跃度下滑**：最后推送在 2.7 天前，`pushedAt` 早于同批候选。

**已经核实为真的部分**
- 抽读 `harmochrono/runtime.py`（38.7 KB）确认是真实的 NumPy + ONNXRuntime 因果流式引擎：`N_FFT=2048`、`HOP_SAMPLES=480`（10 ms @ 48 kHz）、`PAD_LEFT=1568`（32.67 ms 严格因果 STFT 延迟）与 README 宣称的时延完全对得上；运行时按 ONNX 图的 state 形状自动推断 Base(12.5M) / Pro(22.6M) 两档，说明“同一份代码服务两个模型”不是口号。
- 对比表诚实标注了对手的测量口径（Inworld RT 只能 3 s 批量跑、离线模型非因果），没有拿不可比的数字硬吹。

**分项**：震撼度 2.4/3、源码真实性 1.7/3、可蒸馏 1.3/2、信噪比与活跃度 1.3/2 = **6.7**

**触发 PASS 的条件**：把权重（至少 Base 档 INT8）与一个最小复现脚本放进仓库，或补上训练/蒸馏代码，使“8.81 ms @ 4 线程”可在单机端到端复现。届时重测。

**出处**：https://github.com/vovanphuc/HarmoChrono （核验日期 2026-12-11）；权重 https://huggingface.co/VoVanPhuc/HarmoChrono

---

## 2026-12-12 · `Justin-sky/experience-engine-skill` — 游戏设计宪法，边际有效（Track B，Δ +0.5）

**候选是什么**：把 Tynan Sylvester《体验引擎》17 章蒸馏成 Agent Skill：14.7 KB `SKILL.md` + 10 份约 180 KB 的 playbook，含 5 条输出铁律（情绪锚定 / 显式取舍 / 语言自适应 / 情感黑盒 / 地图≠疆域）、6 条工作流（概念定位、机制优雅、叙事代理、平衡与 Yomi、留存伦理、制作试玩）与渐进披露路由表。213★ / 22 forks / MIT，`redFlags` 空。

**为什么只进观望**
- **Δ = +0.5**，落在 `+0.5 ~ +1.5` 区间：Treatment 确实比 Baseline 更彻底地做减法（把 6 套系统砍到“反弹 + 接球 + 连击”三个原子），每条裁决都写了价值/情绪/心流/隐藏成本/可证伪假设；但 Baseline 也已经独立给出 P0/P1/P2、kill criterion 与数值基线，两者交付都能打开即玩。
- **强底座 + 开放式设计题接近饱和**：裸模型已具备“先减法、再给验证动作”的能力，Skill 只能把 9.5 推到 10.0。
- **硬探针无倒退**：两组 HTML 语法正确、零外部资源；Treatment 多一个 `tuning-constants` 信号（4 vs 3），JS 字符略少（23,109 vs 25,003）。

**已经核实为真的部分**
- 仓库结构真实：`skills/experience-engine/SKILL.md` 14,694 B + 10 份 references，中文对照与安装脚本齐全；`SKILL.md` 的工作流与铁律可操作、不是空泛口号。
- 盲评裁判在不知道标签的情况下准确识别出 Treatment 的“减法更彻底”，说明评分维度有效。

**分项**：Track B 盲评 10.0 vs 9.5（完成度 3/3、痛点改善 3/2.5、信噪比 2/2、无副作用 2/2），`Δ = +0.5`。

**触发 PASS 的条件**：换“用户明确要求别砍功能”的指令冲突题型，或多轮带冲突指令的迭代，测 Skill 能否压过模型的迎合倾向；届时重测。

**出处**：https://github.com/Justin-sky/experience-engine-skill （核验日期 2026-12-12；MIT）；完整报告见 [reports/2026-12-12-experience-engine.md](reports/2026-12-12-experience-engine.md)

---

## 2026-12-13 · `hejingzhouai/geminidock` — 把 macOS Gemini.app 变成零弹窗 MCP 子代理（Track A，7.8 / 10）

**候选是什么**：通过 macOS 原生 `AXUIElement` API 驱动本机 `/Applications/Gemini.app` 的任务模式，在后台投递任务、等待 `result.md` 完成，并暴露 `dispatch` / `followup` / `status` 三个 MCP 工具；自带会话池、`dispatch.lock` 两级优先级队列、PID 租约、App 健康检查与自动重启。

**为什么只进观望**
- **平台与订阅硬依赖**：仅 Apple Silicon + macOS 15+ + 已登录且开通 Task 模式的 Gemini.app；本机无法端到端复现“零弹窗、不抢前台”的实际体验。
- **政策风险**：把消费级订阅额度当 API 用；虽然 README 明确不劫持网络、不提取 Cookie/Token，并提醒不要多开绕过限流，但 Google 客户端改版或风控变化会直接影响可用性。
- **工程早期**：建仓仅 1 天、29 个文件；`test_gemini_app_run.py` 有 167 KB，但探针未把它识别为标准 tests 目录。

**已经核实为真的部分**
- `gemini-app-run`（3,292 行、零第三方 Python 依赖）：真实的本地任务调度器，`dispatch.lock` + 两级优先级 + FCFS、`conv_pool.json` 会话池、`.gemini-task/<id>/brief.md` → `result.md`（末行 `DONE`）交接协议，以及超时/提前停止/续跑上限状态机。
- `ax_helper.swift`（3,285 行 / 136 KB）：使用 `AXUIElementCopyAttributeValue`、`AXUIElementPerformAction(kAXPressAction)` 定位侧边栏会话、输入框与 stop button；按账号别名隔离连接目录书签。
- 注释带实测依据（如“0.5–0.8 s 出现 stop_button 且输入框清空”），不是纯 LLM 生成的样板。

**分项**：震撼度 2.3/3、源码真实性 2.7/3、可蒸馏 1.5/2、信噪比与活跃度 1.3/2 = **7.8**

**触发 PASS 的条件**：出现可复现的端到端演示（Apple Silicon CI 跑 `dispatch → result.md`），或抽象出与具体 App 解耦的 AX 任务执行框架，或 Google 官方开放桌面端任务 API。

**出处**：https://github.com/hejingzhouai/geminidock （核验日期 2026-12-13；MIT）；完整报告见 [reports/2026-12-13-geminidock.md](reports/2026-12-13-geminidock.md)
