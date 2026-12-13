# AI Agent / Coding 工程与工作流（经双轨验真 PASS）

仅收录经 **Track A 源码验真（总分 ≥ 8.0）** 或 **Track B 隔离 A/B 盲测（Δ ≥ +1.5）** 验证通过的硬核工程发现。未达标或空壳候选归档在 [观望档案](../benchmarks/watchlist.md) 与 [淘汰档案](../benchmarks/rejected.md)。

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
