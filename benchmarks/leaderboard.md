# 全量验真总榜（Leaderboard）

汇总所有进入 Track A（GitHub 源码验真）与 Track B（Prompt / Skill 隔离 A/B 盲测）的候选记录。

- **总计实测**：6 组（**3 PASS** / **1 WATCHLIST** / **2 REJECTED**）

| 日期 | 赛道 | 验真轨道 | 标题 | 结论 | 评分 / 净差 | 一句话结论 | 报告 |
| :--- | :--- | :--- | :--- | :--- | :---: | :--- | :--- |
| 2026-12-11 | gamedev-3d | A | `wrong-nebula/tinyNeDO` | **PASS** | 9.4 / 10 | 26.8 KB 网络当物理求解器，26 万顶点在一个 CUDA Graph 里 40 ms 跑完 | [报告](reports/2026-12-11-tinynedo.md) |
| 2026-12-11 | hacks-tools | A | `vercel-labs/tui` | **PASS** | 9.2 / 10 | 同一 TS 文件既跑 Node 又编译成 2.2 MB 原生，终端当画布跑 shader | [报告](reports/2026-12-11-vercel-labs-tui.md) |
| 2026-12-11 | hacks-tools | A | `sai2fast/zword` | **PASS** | 8.7 / 10 | 为 Agent 造的反编译器，整二进制秒级，每条结论带字节证据 | [报告](reports/2026-12-11-zword.md) |
| 2026-12-11 | gamedev-3d | A | `vovanphuc/HarmoChrono` | WATCHLIST | 6.7 / 10 | 9 ms CPU 级人声隔离方向强悍，但权重与训练代码不在仓内 | [报告](reports/2026-12-11-harmochrono.md) |
| 2026-12-11 | prompts-skills | B | `DrCintas/quantum-safe` | REJECTED | Δ -1.0 | PQC 迁移 Skill 写得好，但底座模型已饱和，无可测净提升 | [报告](reports/2026-12-11-quantum-safe.md) |
| 2026-12-11 | gamedev-3d | A | Blender 插件「幽灵矩阵」（6 仓） | REJECTED | 1.0 / 10 | 零源码 PPT 仓，5 分钟一次 `Update README.md` 刷活跃度假象 | [报告](reports/2026-12-11-blender-star-farm.md) |
