# 验真报告 · Blender 插件刷星矩阵「续集」（4 仓，2026-12-12）

- **赛道**：`gamedev-3d`
- **验真轨道**：Track A（仓库硬探针）
- **结论**：**REJECTED**，总分 **1.0 / 10**（空壳/刷星）
- **涉及仓库**（仅作证据留档，不建议访问）：
  - `egenbearo1986/patinel-shader`（118★）
  - `liebridunin1973/meshmuse`（1,434★）
  - `onuncapca1973/patchmind-free-api-for-blender`（715★）
  - `skalolfira1981/unfoldry-uv`（124★）

## 1. 硬探针数据

四个仓库的探针结果高度同构：

| 仓库 | Stars | Forks | 文件数 | 源码文件 | 源码字节 | redFlags |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| `egenbearo1986/patinel-shader` | 118 | 4 | 16 | **0** | **0** | 3 项（含 PPT 仓） |
| `liebridunin1973/meshmuse` | 1,434 | 21 | 16 | **0** | **0** | 4 项（含刷星/恶意诱导） |
| `onuncapca1973/patchmind-free-api-for-blender` | 715 | 8 | 16 | **0** | **0** | 4 项（含刷星/恶意诱导） |
| `skalolfira1981/unfoldry-uv` | 124 | 2 | 16 | **0** | **0** | 3 项（含 PPT 仓） |

共同特征：

1. **`codeFileCount = 0` / `totalCodeBytes = 0`**：没有任何 `.py`、`.gd`、`.shader`、`.cpp` 或 manifest；一个 Blender 插件不可能没有代码。
2. **文件数全部恰好 16**：README、LICENSE、几张图、模板文件，结构完全一致。
3. **提交节律机械等距**：最近 5 次提交每隔约 5 分钟一次，信息清一色 `Update README.md`，没有任何代码提交。
4. **账号名同构**：随机词 + 年份（`egenbearo1986`、`liebridunin1973`、`onuncapca1973`、`skalolfira1981`），与 2026-12-11 已拉黑的 6 个 Blender 刷星仓（`eltirera1986`、`reutalmodil1979` 等）是同一批量生产模式。
5. **星数/描述模板化**：`patinel-shader` 宣称“124 procedural materials”，`unfoldry-uv` 宣称“smart seams / one-click unwrap”，`patchmind` 宣称“free AI for Blender”，`meshmuse` 宣称“AI assistant and MCP bridge”——都是高搜索量关键词 + 具体数字，但仓库里没有一行实现。

## 2. 裁定

**REJECTED（1.0 / 10）。** 四个仓库全部属于 AGENTS.md 明令拒收的“纯刷星 / 空壳 README / PPT 仓库”，没有任何可验证的源码、Demo 或实测依据。`meshmuse` 与 `patchmind` 还触发了 `suspicious-star-farm-or-malware-lure`，存在诱导下载/恶意软件风险，不建议访问其 Releases 或外部链接。

## 3. 避坑要点

1. **`codeFileCount = 0` 是终判**：Blender 插件至少得有 `.py`；没有源码就是没有插件。
2. **文件数恰好 16 + 账号名“随机词+年份”**：同批脚本生产的强信号。
3. **提交每 5 分钟一次、信息全是 `Update README.md`**：活跃度是刷出来的，不是开发出来的。
4. **星数高但 forks 极低**（如 1,434★ / 21 forks、715★ / 8 forks）：自然增长的项目 forks 通常不会低到这个比例。

## 4. 归档去向

- 结论写入 [benchmarks/rejected.md](../rejected.md)
- 四个仓库全部写入 `state/seen.json`，后续不再消耗评测配额。
