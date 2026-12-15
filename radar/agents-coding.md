# AI Agent / Coding 工程与工作流（经双轨验真 PASS）

仅收录经 **Track A 源码验真（总分 ≥ 8.0）** 或 **Track B 隔离 A/B 盲测（Δ ≥ +1.5）** 验证通过的硬核工程发现。未达标或空壳候选归档在 [观望档案](../benchmarks/watchlist.md) 与 [淘汰档案](../benchmarks/rejected.md)。

---

## 2026-12-15 · `SamG-Coder/BlenderCLI` — 把 Blender 改成“一行一个 JSON”的常驻服务，Agent 直接流式建模

**一句话震撼点**：它不是给 Blender 套一个 Python 脚本包装，而是 fork 源码、在启动路径里挂上 CLI：`blender --stream` 常驻一个进程，stdin 每行一个 JSON 请求，stdout 每行一个带 `ok/result/error/ms` 的回包；`run / exec / eval / open / save / export / render / validate` 共享同一个场景与命名空间，失败即停，首次渲染还自动选 Cycles 设备。

**验真结论**（Track A，四维 **8.4 / 10** → PASS）
- 确定性探针：20,389 文件 / 8,746 源码 / 代码占比 0.43 / 139 MB（其中 C++ 112 MB 是上游 Blender），`hasTests: true`，多个 `CMakeLists.txt`，GPL-3.0，`redFlags` 为空。
- 发布产物真实存在：`v0.4.0` 提供 Windows x64 302.8 MB、Linux x64 284.4 MB、macOS arm64 219.0 MB、源码包 113.8 MB 与 `SHA256SUMS.txt`。
- 源码抽读 `scripts/modules/_bl_cli.py`（36.7 KB）：真实实现 `dispatch()` 动词路由、`parse_chain()` 命令链、`respond()` 统一 JSON、`run_commands()` 的 `--stream` 行协议；`_configure_cycles()` / `_before_render()` 在首帧前自动选设备；`validate()` 返回结构化场景检查。
- **不是外挂脚本**：`_bl_cli` 的引用出现在 `source/creator/creator_args.cc`、`cli/package.py`、`cli/mac_startup.py`、`cli/refresh_runtime.py`、`checks/runtime_probe.py`、`checks/test_cli.py`、`checks/test_release.py`、`checks/test_macos_runtime.py` 等 11 个文件，确认它被编译进启动路径。
- 测试套件：`checks/` 下 30 个测试/验证脚本约 150 KB（`test_cli.py` 21.6 KB、`test_constraints.py` 23.2 KB、`test_assembly.py` 18.5 KB、`test_modelling.py` 14.2 KB 等），另有像素对比、GPU 匹配、渲染速度与 macOS 专项；最近 5 次提交是 5 个 macOS 兼容 PR 的合并。
- 分项：震撼度与原创性 2.4/3、源码真实性 2.8/3、可蒸馏 1.8/2、信噪比与活跃度 1.4/2。
- 扣分点：仓库绝大多数是上游 Blender 源码，审查成本高；基于 Blender 5.4 Alpha、发布的是未签名预览；本轮**未下载执行** 219 MB 的 macOS 二进制（未签名预览不在执行范围），结论基于源码、测试与发布元数据。

**核心原理拆解**
1. **DCC 常驻服务，而不是一次性批处理**：场景、Python 命名空间、渲染设备都留在内存；Agent 用一次握手换来后续几十毫秒往返，而不是每次冷启动几秒。
2. **行式 JSON 是 Agent 的最小工具接口**：不需要 MCP、不需要 SDK，任何能写 stdin/stdout 的 Agent 都能接；回包自带 `ok` 与耗时，天然可回放。
3. **命令链共享一个场景**：`run script validate save export render` 顺序执行，失败即停，接近人类连续建模。
4. **把环境知识自动化**：首次渲染自动探测 OptiX/CUDA/CPU，`validate` 在保存前做结构化检查，减少 Agent 需要知道的领域细节。

**为我所用（Actionable Distillation）**
- **最小试用**（下载对应平台包并先校验 SHA256）：
  ```bash
  ./blender help
  ./blender run examples/panel.py validate save out/panel.blend preview out/draft.png
  ./blender open out/panel.blend validate export out/panel.glb
  ```
- **Agent 侧最小协议**：
  ```text
  启动 blender --stream
  → {"id":1,"cmd":"exec","args":["import bpy; bpy.ops.mesh.primitive_cube_add(size=2)"]}
  ← {"id":1,"cmd":"exec","ok":true,"result":...,"ms":...}
  → {"id":2,"cmd":"save","args":["out/cube.blend"]}
  ```
  每次先判 `ok`；stderr 另开线程抽干，避免阻塞。
- **四个可迁移设计**：
  1. 一进程一场景 + 显式 `new` 重置，长会话 Agent 的标准形态；
  2. `validate` 作为写盘前闸门，任何会改文件的工具都该有 preflight；
  3. 一行一 JSON，比 JSON-RPC 更好调试、天然可回放；
  4. 自动设备选择，把“CUDA/OptiX/CPU 怎么配”移出 Agent 的上下文。

**已核实出处**
- https://github.com/SamG-Coder/BlenderCLI （核验日期 2026-12-15；GPL-3.0）
- 发布：`v0.4.0` 四平台包 + `SHA256SUMS.txt`
- 源码：`scripts/modules/_bl_cli.py`、`source/creator/creator_args.cc`、`cli/README.md`、`checks/test_cli.py`、`checks/test_release.py`
- 完整报告：[benchmarks/reports/2026-12-15-blendercli.md](../benchmarks/reports/2026-12-15-blendercli.md)

---

## 2026-12-14 · `Exploit-Garbage/Plumb` — 把 0-day 研究拆成 51 个带类型端口的 Agent：计划只是提案，内核才拥有执行权

> **安全边界**：Plumb 是面向**已授权闭源产品与隔离实验环境**的安全研究编排系统。本文只拆解其 Agent 编排与验收工程，不提供任何攻击操作步骤，也不建议在未授权目标上运行。

**一句话震撼点**：它不把“多 Agent 安全研究”做成一群 LLM 互相聊天，而是做成一套**带类型化 I/O 合约、证据哈希锚定、独立证伪与预算账本的研究内核**：conductor 每轮只能提交 `plan/v1` 提案，内核按 scope 与原始验收条件决定是否物化 work order；51 个专家各自有 frontmatter 合约与 exit gate，交付物必须过声明式 `port_gate` 校验，关键结论还要经独立 falsifier 或 clean-room 盲重放。

**验真结论**（Track A，四维 **8.7 / 10** → PASS）
- 确定性探针 `audit_repo.mjs`：1,227 文件 / 691 源码 / 代码占比 **0.56** / **7.81 MB Python**，`hasTests=true`，`backend/pyproject.toml` + `web/package.json`，10+ 个专家 `AGENTS.md`，Apache-2.0，`redFlags` 为空。
- 源码抽读 `backend/src/plumb/workflow/conductor/loop.py`（77,895 B）：文件头把权限边界写死——`A Lead plan is a proposal, never execution authority.` 每轮规划拿全新 brief，内核先校验 scope 与验收，再物化工作；真实引入配额熔断、预算账本、准入控制、依赖刷新、退出评审与重试状态机。
- `backend/src/plumb/kernel/port_gate.py`（83,049 B）：自述“用声明式契约替代脆弱的 AGENTS.md Markdown 正则抓取”，从 `contracts/io_registry.py` 读取每个专家的输出槽与端口类型，逐项校验静态审计摘要、`evidence_refs` / `point_ids` / `gap_ids`、运行时能力键（`container_up` / `http_reachable` / `app_initialized` / `auth_ready` / `full_business_ready`）与部署结果状态键。
- `.../experts/conductor/AGENTS.md`（5,892 B）：专家合约含 `expert_id` / `class` / `phase` / `model_tier` / `toolbox_allow` / `forbidden` / `exit_gate` golden items / `budget_default {rounds:16, tokens:600000, wall_clock_s:5400, cost_usd:12}` / `io_contract_ref`；正文把 10 阶段主链路、并行波次、`completed_singleton_ports` 去重与四态分离写成可执行规则。
- 测试佐证：`test_task8_systemic_deadlock_perf_and_quota_fixes.py` 132 KB、`test_task11_optional_blocker_degradation_and_deployment_perf.py` 108 KB、`test_static_audit_gate.py` 90 KB、`test_dynamic_dag_convergence.py` 79 KB——围绕死锁、配额、降级与 DAG 收敛，不是占位文件。
- 分项：震撼度与原创性 2.7/3、源码真实性 2.9/3、可蒸馏 1.8/2、信噪比与活跃度 1.3/2。
- 扣分点：仅 1 次 `Initial open-source release` 提交；README 宣称的 180 条披露 / 15 个 CVE 属外部成绩，本轮未独立核实；徽章与社群入口较密。

**核心原理拆解**
1. **计划与执行权分离**：conductor 只能“提案”，内核掌握 scope、依赖、预算与验收；这样 LLM 的幻觉不会直接变成副作用，重规划也不会绕过原始目标。
2. **声明式类型端口，而不是 Markdown 正则**：每个专家的输入/输出是 registry 里的端口类型与文件规则，gate 只认结构化交付；换专家、加阶段不需要改内核正则。
3. **证据锚定 + 独立证伪**：结论必须绑定宿主观测回执与 SHA-256；关键 PoC 走独立 falsifier 或 clean-room 盲重放，把“模型说通了”降级为“证据说通了”。
4. **四态分离 + 预算账本**：阻塞、失败、降级、完成分开记账；每轮有 token / wall-clock / 成本上限，配额耗尽走熔断而不是无限重试。

**为我所用（Actionable Distillation）**
- **可直接搬的“长时程多 Agent”五件套**：
  1. **Plan schema + 内核 gate**：planner 只输出 JSON 计划，executor 先校验 scope/依赖/预算再执行；
  2. **typed port registry**：为每个角色定义输入槽、输出槽、文件规则与必填字段，交接时做 schema 校验；
  3. **evidence receipt**：每个结论附 `{source, hash, observed_at}`，没有回执就不许写进最终报告；
  4. **独立 falsifier**：让另一个上下文只拿证据做反证，专门找“看起来成立但其实没有”的结论；
  5. **budget ledger + 四态**：给每个 work order 独立预算，阻塞/失败/降级/完成分开统计。
- **最小安全试用**（只读，不接触任何目标）：
  ```bash
  git clone https://github.com/Exploit-Garbage/Plumb.git && cd Plumb
  python3.13 -m venv .venv && .venv/bin/python -m pip install -e './backend[cli,lab,api]'
  # 先读端口合约与总控合约，理解 gate 再决定是否接入自己的授权实验环境
  less backend/src/plumb/contracts/io_registry.py
  less backend/src/plumb/modules/knowledge/content/experts/conductor/AGENTS.md
  ```
- **迁移到普通 Coding Agent**：把“部署 → 提取 → 审计 → 动态验证 → 报告”换成“读需求 → 改代码 → 跑测试 → 复核 → 提交”，同样适用“计划只是提案 + 端口 gate + 证据回执 + 独立复核”的结构。

**已核实出处**
- https://github.com/Exploit-Garbage/Plumb （核验日期 2026-12-14；Apache-2.0）
- 源码：`backend/src/plumb/workflow/conductor/loop.py`、`backend/src/plumb/kernel/port_gate.py`、`backend/src/plumb/modules/knowledge/content/experts/conductor/AGENTS.md`
- 完整报告：[benchmarks/reports/2026-12-14-plumb.md](../benchmarks/reports/2026-12-14-plumb.md)

---

## 2026-12-13 · `anomalyco/baku` — 把 Blender 嵌入 daemon，给 Agent 一门受限 JS + 精确回滚 + 数字视觉验收

**一句话震撼点**：它不是“让 Agent 调 Blender 子进程”，而是把 **Blender 5.3 以 `libbaku.so` 进程内嵌入**一个 Rust daemon：每个会话一个常驻热场景，Agent 写受限的 JavaScript（Psychoscript）而不是任意 Python，跑前自动 snapshot、失败自动 rollback，渲染后用 `shift_px` / `edge_distance_px` / `mean_luma` 这些数字判断“像不像参考图”，而不是靠人眼。

**验真结论**（Track A，四维 **9.2 / 10** → PASS）
- 确定性探针 `audit_repo.mjs`：518 文件 / 412 源码 / 代码占比 **0.80** / 6.35 MB Rust，`hasTests=true`，11 个 manifest（10 个 `Cargo.toml`），3 个 `SKILL.md`，`redFlags` 为空；`LICENSE` 为 GPL-3.0-or-later（因进程内链接 Blender）。
- 源码抽读 `crates/ba-commands/src/handlers/script.rs`（4,010 行）：`script.run` 执行的是 confined JavaScript；`bpy` 命名空间由 Rust 侧 RNA 绑定提供；每次运行有独立毫秒 budget、源码上限、模块根目录与导入预编译；运行前自动快照，失败 rollback，成功记录改动。
- `crates/ba-supervisor/src/session.rs`（77 KB）：`snapshot.save` / `last_snapshot_path` / `adopt_crash_snapshot` / `remember_snapshot` 构成 daemon 崩溃后的恢复链；`gpu_slot.rs`（69 KB）、`parking.rs`（62 KB）、`residency.rs`（40 KB）分别管理 GPU 常驻槽位、空闲场景 checkpoint 与 VRAM。
- `crates/ba-spec/src/guide.md`（11.7 KB）：把 `open → inspect → frame → edit → save → still/clip` 写成 Agent 作战手册，并记录 Blender 5.3 的真实坑（EEVEE 玻璃需 `use_raytrace_refraction`、`matrix_world` 需 `view_layer.update()`、5.x action slot 绑定等）。
- 工程佐证：`ba-mcp/tests/rs17_mcp.rs` 106 KB、`ba-commands/tests/capability_inventory.rs` 108 KB、`handlers/render.rs` 181 KB；建仓 4.4 天已合并到 PR #147。
- 分项：震撼度与原创性 2.9/3、源码真实性 2.9/3、可蒸馏 1.9/2、信噪比与活跃度 1.5/2。

**核心原理拆解**
1. **进程内嵌入，而不是子进程遥控**：Blender 作为库链接进 daemon，场景常驻内存；省掉每次启动/加载 `.blend` 的秒级开销，也让 snapshot/rollback 能直接操作同一份 RNA 状态。
2. **受限 DSL 换确定性**：Agent 只能写受限 JS，`bpy`/`mathutils` 由 Rust 绑定；没有任意 Python、没有 `os.system`，运行边界清晰，错误也统一成 `RNA_*` / `VALIDATION_ERROR`。
3. **快照 + 回滚是编辑原语**：`snapshot.save` 不是备份功能，而是每次高风险编辑的前置条件；失败自动 rollback，daemon 崩溃还能从最后一次快照恢复。
4. **视觉验收数字化**：`camera.project` 给像素 bbox/遮挡/裁切，`render.frame {reference}` 给 `shift_px`、`edge_distance_px`、`mean_luma`、`clipped_pct`；把“看起来对不对”变成可比较的数，才能让 Agent 自己迭代。

**为我所用（Actionable Distillation）**
- **最小试用**（Linux x86_64 / Apple Silicon macOS；先阅读安装脚本再执行）：
  ```bash
  curl -fsSL https://anoma.ly/release/baku/cli/stable/install | sh
  ba guide
  ba --session setup session.ping
  ba --session setup session.shutdown
  ```
  MCP 接入：`ba mcp --session film7-shot04`；OpenCode 可用 `{"type":"local","command":["ba","mcp"],"cwd":"~","pool":true}`。
- **可直接搬的“长时程引擎 Agent”四件套**：
  1. **常驻进程 + 会话 ID**：一个场景一个 session，列表/关闭/读结果不唤醒停放的场景；
  2. **受限 DSL + 预算**：只暴露白名单 API，给每次运行独立的 timeout/源码上限；
  3. **运行前快照 + 失败回滚**：把 rollback 做成框架能力，而不是让 Agent 自己写清理逻辑；
  4. **数字验收闭环**：参考图 → `shift_px`/`edge_distance_px`/`mean_luma`，让 Agent 依据数值修正，而不是“再渲染一张看看”。
- **工程细节**：`script.rs` 的 loop/预算由 watcher 执行而非 VM 时钟；`session.rs` 在 daemon 崩溃时 adopt 最新快照再重试一次；这两点对任何“会崩的长任务”都适用。

**已核实出处**
- https://github.com/anomalyco/baku （核验日期 2026-12-13；GPL-3.0-or-later）
- 探针与源码抽读：`crates/ba-commands/src/handlers/script.rs`、`crates/ba-supervisor/src/session.rs`、`crates/ba-spec/src/guide.md`、`crates/ba-mcp/tests/rs17_mcp.rs`

---
