# 验真报告 · `Cookiebubba/Overclock.js`（2026-12-30）

- **赛道**：`gamedev-3d`
- **验真轨道**：Track A（确定性探针 + 仓库结构抽读）
- **结论**：**REJECTED**（四维 **4.8 / 10**）
- **仓库**：https://github.com/Cookiebubba/Overclock.js （MIT，2026-12-28 建仓）

## 1. 候选是什么

基于 Three.js 的 WebGPU 游戏引擎，宣称“用纯 JavaScript 构建 3D 世界与多人游戏”，带地形流式、水面、植被、角色、破坏、多人等示例；描述称“Rust WASM core game engine that serves as significant groundwork for your agents”。

## 2. 确定性探针与源码实况

`node scripts/audit_repo.mjs Cookiebubba/Overclock.js`：

- 114★ / 11 fork / 2 issue，1.3 天，MIT，`hasTests: false`，`redFlags` 空；1,002 文件 / 959 源码（0.96）/ 8.07 MB 源码（JavaScript 7.99 MB + Rust 82 KB）；2 位贡献者，2 次提交（12-28 首版、12-29 修复 Apple GPU 黑海）。
- 结构：`engine/src` 10.37 MB（water 1.86 MB、physics 1.89 MB、landscape 1.05 MB、virtual 1.03 MB、scene 944 KB、render 815 KB、clouds 665 KB 等）；但仓库**随仓提交了 `node_modules`（78 个条目，`engine/node_modules` 5.9 MB + 根 `node_modules` 2.0 MB）**，README 要求“保留两个 node_modules、跳过 npm install”；`MODULES.md` 324 KB、`API.md` 222 KB；所谓“Rust WASM 核心”只有 9 个 `.rs` 共 82 KB。
- 扣分点：无测试、无 Release、2 次提交；代码主体体量与随仓依赖/生成文档高度膨胀；未本机运行（需要 Chrome WebGPU）。

## 3. 四维评分

| 维度（满分） | 得分 | 依据 |
| :--- | :---: | :--- |
| 震撼度与原创性（3） | 1.3 | Three.js 之上的 WebGPU 引擎整合，示例覆盖面广但无明确新机制 |
| 源码真实性与工程质量（3） | 1.5 | 随仓提交 node_modules、无测试、仅 2 次提交、Rust 宣称与 82 KB 体量不符 |
| 可蒸馏与复用价值（2） | 1.0 | 模块划分有参考价值但文档/依赖膨胀，难以抽离 |
| 信噪比与活跃度（2） | 1.0 | “groundwork for your agents”式模糊营销表述、114★/1.3 天、极新 |
| **总分** | **4.8** | REJECTED |

## 4. 结论

- 按 `< 6.5` 淘汰；若后续补充测试、清理 node_modules 并给出可复现基准，可重新评估。

## 5. 出处

- https://github.com/Cookiebubba/Overclock.js （核验日期 2026-12-30；MIT）
- 完整报告：[benchmarks/reports/2026-12-30-overclock-js.md](2026-12-30-overclock-js.md)
