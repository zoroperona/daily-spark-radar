# 验真报告 · `ampstaffbarrow83/panda3d-game-engine`（2026-12-29）

- **赛道**：`gamedev-3d`
- **验真轨道**：Track A
- **结论**：**REJECTED**，**1.0 / 10**（冒充开源引擎 + 自动刷活跃度工作流 + 可疑 DLL/加密载荷）

## 1. 候选是什么

描述直接复制真实开源项目 Panda3D 的简介（“open-source 3D game engine written in C++ with native Python bindings…”），仓库名 `panda3d-game-engine`，语言标注 Rust；84★ / 0 fork / 0 issue，1.3 天，NOASSERTION。

## 2. 核实证据（仅静态读取，未下载/未执行任何文件）

`node scripts/audit_repo.mjs ampstaffbarrow83/panda3d-game-engine` + 文件树/工作流抽读：

- 26 文件 / 6 源码（0.23）/ 2.2 MB；结构完全是随机拼凑目录：
  - `services/drivers/profiler.dll`（639 KB）、`utils/middleware/api_45.dll`（245 KB）——**随仓分发的 Windows DLL**；
  - `utils/api_18.enc`（18 KB）、`utils/bin/bootstrap_87.enc`（18 KB）——加密载荷；
  - `src/controller_48.rs`（632 KB）、`worker_85.rs`（409 KB）、`runtime_57.js`（380 KB）、`modules/cache/src/renderer/api.c`（65 KB）、`src/renderer/lib/x64/init_17.c`（371 KB）等，文件命名带随机编号，混合 Rust/C/JS 却无任何 `Cargo.toml`/`CMakeLists.txt`/构建入口；
  - 6 份文档（`CODE_OF_CONDUCT.md`、`CONTRIBUTING.md`、`license.md`、`PANDA3D GAME ENGINE.md`、`Panda3d Game Engine Software Utility.md`、`PANDA3D GAME ENGINE.md` 等）**大小全部恰好 6,576 B**，即同一模板换标题。
- 真 Panda3D 是 C++/Python 项目（有完整构建系统与官方仓库），本仓无 README（GitHub API readme 返回 404）、无源码组织、无测试。
- `.github/workflows/activity.yaml`：名为 **“Auto Commit Activity”**，`cron: '0 */2 * * *'` 每 2 小时触发，随机延迟 0–45 秒，随机抽取 `fix/update/refactor/...` 词两两组合加随机数作为提交信息，改写 `.github/activity_log.txt`（已见 4 条 `r=<随机> t=<时间戳> run=<id>` 记录）——纯粹伪造“持续活跃”假象。
- 与 2026-12-26 的 `PursuerKnight/minecraft-shader-pack-resource-pack`（随机动词工作流伪造活跃）同类，但升级为**直接携带 .dll + .enc 二进制载荷**，哄骗用户下载执行风险极高。

## 3. 裁定

冒充 Panda3D、携带未来源 DLL/加密文件并用定时工作流刷提交的诱导仓 → **REJECTED 1.0 / 10**。

**出处**：https://github.com/ampstaffbarrow83/panda3d-game-engine （核验日期 2026-12-29；NOASSERTION；0 fork）
完整报告：[benchmarks/reports/2026-12-29-panda3d-lure.md](2026-12-29-panda3d-lure.md)
