# 验真报告 · Blender 插件「幽灵矩阵」批量刷星（2026-12-11）

- **赛道**：`gamedev-3d`
- **验真轨道**：Track A（仓库硬探针 + 提交节律分析）
- **结论**：**REJECTED**（整簇 6 仓），代表仓总分 **1.0 / 10**
- **代表仓**：`eltirera1986/tumblewick-sim`（其余 5 仓同构）

## 1. 簇识别特征

本轮爆发雷达返回 6 个 Blender 插件仓，呈现强同构性：

| 特征 | 全部 6 仓的取值 |
| :--- | :--- |
| 建仓日期 | **同为 2026-12-10** |
| 星数区间 | **464 – 475**（极窄） |
| 日均星速 | **465 – 475**（≈ 总星数） |
| 描述句式 | `XX toolkit/add-on for Blender: N 个预设 + …`（模板化） |
| 作者账号 | `英文名+四位年份`（`eltirera1986`、`reutalmodil1979`、`rehihyne1982`、`lipszuperna1977`、`orkeveli1976`、`gnomisunpu1979`） |
| 主题 | 全部为 Blender 领域不同子功能（模拟/雕刻/毛发/重拓扑/散布/相机），互补不重叠，像同一批产品线 |

## 2. 硬探针证据（`node scripts/audit_repo.mjs eltirera1986/tumblewick-sim`）

```json
"treeTruncated": false,
"codeFileCount": 0,
"docFileCount": 15,
"codeFileRatio": 0,
"totalCodeBytes": 0,
"hasTests": false,
"manifests": [],
"skillFiles": [],
"languages": {},
"redFlags": [
  "no-source-code-files-possible-ppt-repo",
  "very-low-code-ratio-possible-list-or-hype",
  "tiny-codebase-under-1kb",
  "suspicious-star-farm-or-malware-lure"
]
```

## 3. 提交节律铁证

最近 5 次提交（UTC）：

| SHA | 时间 | 信息 |
| :--- | :--- | :--- |
| `f470613` | 2026-12-11T01:02:50Z | `Update README.md` |
| `95ea29d` | 2026-12-11T00:57:45Z | `Update README.md` |
| `1c53b28` | 2026-12-11T00:52:41Z | `Update README.md` |
| `ef10791` | 2026-12-11T00:47:35Z | `Update README.md` |
| `ccf8efe` | 2026-12-11T00:42:29Z | `Update README.md` |

**每 5 分 04 ± 10 秒一次，信息全部相同**——自动脚本按固定节拍刷提交以伪造“活跃开发”。整个仓库生命周期内**没有任何一次代码提交**。

## 4. 裁定

宣称的“一键布料/破碎/重拓扑/48 发型/46 相机预设”**没有任何一行实现**。属于 AGENTS.md 明令拒收的「纯刷星 / 空壳 README / PPT 仓库」。6 仓全部拉黑，写入 `state/seen.json`，后续不再消耗评测配额。

## 5. 沉淀的可复用判据

按「成本从低到高」排序，四项任取两项即可判死：

1. `codeFileCount == 0`（探针一跑就有，成本最低）；
2. 同批建仓 + 星数扎堆 + 描述模板化（雷达结果里横向扫一眼即可见）；
3. 日均星速 ≈ 总星数且建仓仅 1 天（星数必然是投放而非自然增长）；
4. 提交节律机械等距 + 信息清一色 `Update README.md`（活跃度假象）。

## 6. 归档去向

已写入 [benchmarks/rejected.md](../rejected.md)。
