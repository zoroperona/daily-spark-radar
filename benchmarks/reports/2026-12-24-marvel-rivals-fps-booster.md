# 验真报告 · `AtomWorker30/marvel-rivals-fps-booster`（2026-12-24）

- **赛道**：`gamedev-3d`
- **验真轨道**：Track A（确定性探针 + 全部源码抽读 + Release/README 核对）
- **结论**：**REJECTED**，总分 **1.5 / 10**
- **仓库**：https://github.com/AtomWorker30/marvel-rivals-fps-booster （MIT）
- **雷达描述**：面向 Windows 的开源 Marvel Rivals FPS 优化器：一键应用最佳画面设置、修复团战卡顿、预加载 shader、基准测试 1% low，一键恢复。

## 1. 硬探针与公开信号

| 指标 | 值 |
| :--- | :--- |
| Stars / Forks | 80 / 8 |
| 建仓 / 最后推送 | 2026-12-22T17:55:32Z 建仓 → 18:12:02Z 最后推送（相隔约 17 分钟） |
| 文件总数 / 源码 / 文档 | 44 / 4 / 多篇 README |
| 代码体积 | **2,573 B**（Rust 1,759 + TypeScript 814），源码占比 0.09 |
| 源码文件 | `src-tauri/src/main.rs`（1,720 B）、`src/App.tsx`（586 B）、`src/main.tsx`（228 B）、`src-tauri/build.rs`（39 B） |
| 贡献者 | `AtomWorker30` 9 次提交、`claude` 1、`semantic-release-bot` 1 |
| 文档资产 | README 7 种语言（21–42 KB/篇）+ `llms.txt`（7 KB）+ 7 张截图 + 3 个 GIF + 横幅 |
| Release | v1.0.3 唯一资产 `marvel-rivals-fps-booster.zip`（未附校验和） |
| redFlags | 探针为空（代码量小未触发阈值），需人工抽读识别 |

## 2. 核心源码抽读

- `src-tauri/src/main.rs` 通读：仅 4 个 Tauri 命令——`load_config` / `save_config`（读写 `%APPDATA%\marvel_rivals_fps_booster\config.json` 中的 `{version, autosave, theme}`）、`app_version`（返回硬编码 `"1.0.3"`）、`platform_info`（返回编译平台名）。
- `src/App.tsx`（586 B）与 `src/main.tsx`（228 B）只是最小挂载壳。
- **README 宣称的全部核心能力在源码中均不存在**：18 项画面/系统优化、DLSS/FSR/XeSS 实机对比、PresentMon 基准、1% low 统计、shader cache 清理/重建、后台应用暂停、一键备份恢复、反作弊说明页——没有任何对应实现或脚本。

## 3. 裁定理由

- **真实代码只是 Tauri 配置读写桩（2.5 KB）**，所有卖点只存在于 7 种语言的 SEO 长文、截图与 GIF 中；`llms.txt` 与多语言 README 是典型的面向搜索与 AI 摘要优化的营销结构。
- 建仓 17 分钟内完成发布，贡献者列表含 `claude` 与 `semantic-release-bot`；唯一 Release 是未附源码与校验和的 zip 压缩包，用户实际运行的内容无法从仓库审计。
- 结论：**SEO 营销壳 + 未溯源二进制分发**，按规则淘汰；本仓库不下载、不执行该 Release。提醒：任何声称"FPS 优化/性能增强"且只发 zip 的陌生仓库都应按供应链风险处理。

## 4. 打分

| 维度 | 得分 | 说明 |
| :--- | :---: | :--- |
| 震撼度与原创性 | 0.3 / 3 | 无原创实现；标题堆砌 FPS booster / settings optimizer 等关键词 |
| 源码真实性与工程质量 | 0.2 / 3 | 仅 2.5 KB 配置读写桩，核心功能 0 实现 |
| 可蒸馏与复用价值 | 0.2 / 2 | 无可复用代码或模式 |
| 信噪比与活跃度 | 0.8 / 2 | 多语言 README/截图/GIF 齐备但严重名实不符；17 分钟内建仓即发布 |
| **合计** | **1.5 / 10** | **REJECTED** |

## 5. 避坑要点

- 游戏加速器/性能优化器类仓库先看 `src/` 体量：小于 5 KB 却宣称 18 项系统级优化，基本可判定功能不在仓库内。
- 7 语言 SEO README + `llms.txt` + 大横幅/GIF + 无校验和 zip Release，是营销壳的常见组合信号。

## 6. 已核实出处

- https://github.com/AtomWorker30/marvel-rivals-fps-booster （核验日期 2026-12-24；MIT）
- 源码：`src-tauri/src/main.rs`、`src/App.tsx`、`src/main.tsx`、`src-tauri/tauri.conf.json`、`README.md`、`llms.txt`
