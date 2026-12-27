# 验真报告 · Roblox 脚本/外挂诱导下载簇（2 仓）（2026-12-27）

- **赛道**：`gamedev-3d`
- **验真轨道**：Track A（确定性探针 + 仓库元数据/文件树/README/提交取证）
- **结论**：**REJECTED**，总分 **1.0 / 10**
- **成员（合计 565★，全部 0 fork / 0 issue / 无 License / 0 源码 / 无测试）**：
  1. `marmolesarnas/roblox-shaders`（283★）
  2. `grazingdeath/voxel-wars-script`（282★）
- **未访问其 GitHub Pages 落地页、未下载、未执行任何文件。**

## 1. 取证事实

| 仓库 | 建仓时间 (UTC) | 最后推送 (UTC) | 文件树 | 探针 `redFlags` |
| :--- | :--- | :--- | :--- | :--- |
| `marmolesarnas/roblox-shaders` | 2026-12-24T09:36:39Z | 2026-12-25T20:02:25Z | 4 文件：`README.md` 4,049 B、`assets/ffnovsyjo.png` 294,530 B、`assets/rmscpxrnj.png` 4,217 B、`index.html` 73,378 B | `no-source-code-files-possible-ppt-repo`、`very-low-code-ratio-possible-list-or-hype`、`no-license` |
| `grazingdeath/voxel-wars-script` | 2026-12-24T09:42:55Z | 2026-12-25T20:02:34Z | 4 文件：`README.md` 3,552 B、`assets/hunrjqvly.png` 310,628 B、`assets/ruagmvrwa.png` 4,761 B、`index.html` 78,685 B | 同上 |

**同一模板的指纹**
- **6 分钟内建仓**（09:36:39Z 与 09:42:55Z），两条 `Update index.html` 提交时间**完全相同**（2026-12-25T08:35Z 与 2026-12-25T20:02Z），说明由同一脚本批量推送。
- **提交历史被回填**：`roblox-shaders` 的 `Init` 回填到建仓前的 2026-12-14T05:27Z、`Add assets` 回填到 12-24T01:22Z（早于 `Initial commit` 09:36Z）；`voxel-wars-script` 的 `Add landing page` 回填到 2026-11-20T03:06Z（早于建仓一个月），同样早于 `Initial commit`。
- 话题标签直指外挂/脚本诱导：`roblox-shaders` 含 `esp-overlay`、`download-roblox-shaders`、`pc-script-2026`、`roblox-script-hub-2026`、`setup-roblox-shaders`；`voxel-wars-script` 含 `roblox-script-voxel-wars`、`voxel-wars-roblox-script`、`roblox-voxel-wars`、`script-voxel-wars`（描述宣称「自动瞄准、ESP 叠加、抢载具」）。
- README 为同一模板：居中标题 + 「On This Page」目录 + `## Requirements (Windows 10/11 x64)` + `## Download` 大图按钮指向各自的 `*.github.io/<repo>/` 落地页 + 伪造的 Install Count 徽章（174 / 271）+ 法律免责声明 + 多语言展示段落；仓库内**没有任何 Lua/脚本/着色器/代码文件**，只有 73–79 KB 的落地页 HTML 与两张引导图。

## 2. 裁定

典型的「游戏外挂/脚本」SEO 诱导下载仓：0 源码、无 License、批量建仓、提交时间回填、Pages 落地页 + 伪造安装计数徽章，且话题明确标注 ESP/外挂脚本。存在恶意软件/诈骗分发风险，且与 AGENTS.md 的拒收条款（空壳、无源码、标题党）直接冲突。**REJECTED，1.0 / 10。**

**避坑要点**：4 文件结构（README + 2 张图 + 大体积 index.html）、`esp-overlay` / `download-*` / `*-script-2026` 话题、提交时间早于建仓、伪造 Install Count 徽章、Pages 下载按钮 → 直接判为诱导下载簇，不访问 Pages、不下载、不执行。

**出处**（仅作证据留档，不建议访问其 Pages 或下载任何资产）：
- https://github.com/marmolesarnas/roblox-shaders
- https://github.com/grazingdeath/voxel-wars-script
（核验日期 2026-12-27）
