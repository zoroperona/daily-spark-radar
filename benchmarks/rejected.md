# 打假 / 淘汰档案（Rejected）

公开透明留存所有未通过验真门禁的候选（全脱敏），帮助永久避坑、避免重复评测：
- **Track A 淘汰**：空壳 PPT 仓、刷星营销、无实质代码的套壳项目，或总分 `< 6.5`；
- **Track B 淘汰**：安慰剂 / 底座模型已饱和（`Δ < +0.5`）、分数倒退或引发副作用的热门提示词。

---

## 2026-12-11 · Blender 插件「幽灵矩阵」——6 个同名同构仓，24 小时刷出约 2,800 星

**结论：整簇 REJECTED（空壳 PPT 仓 + 刷星），总分 1.0 / 10。**

**发现过程**：本轮 GitHub 爆发雷达一次性返回 6 个 Blender 插件仓，全部 **创建于同一天（2026-12-10）**、星数集中在 **464–475**、`starsPerDay ≈ 465–475`、描述结构完全一致（"XX toolkit for Blender: N 个预设 + …"），作者账号是同一批 `英文名+四位年份` 模式：

| 仓库 | 宣称 | 星数 | 建仓 |
| :--- | :--- | ---: | :--- |
| `eltirera1986/tumblewick-sim` | 布料/刚体/破碎模拟工具包 | 475 | 1 天 |
| `reutalmodil1979/clayvane-sculpt` | 36 预设笔刷雕刻工具包 | 473 | 1 天 |
| `rehihyne1982/cowlick-hair` | 48 发型/毛发预设 | 467 | 1 天 |
| `lipszuperna1977/quadloom-retopo` | 四边面重拓扑 | 466 | 1 天 |
| `orkeveli1976/thicketry-scatter` | 几何节点散布笔刷 | 465 | 1 天 |
| `gnomisunpu1979/dollyard-camera` | 轨道/摇臂/手持相机 | 464 | 1 天 |

**确定性探针证据**（`audit_repo.mjs eltirera1986/tumblewick-sim`，其余 5 个同构）：
```
codeFileCount: 0        → 一个源码文件都没有
docFileCount:  15       → 15 个文档/图片
codeFileRatio: 0
totalCodeBytes: 0
hasTests: false   manifests: []   skillFiles: []
redFlags: [
  "no-source-code-files-possible-ppt-repo",
  "very-low-code-ratio-possible-list-or-hype",
  "tiny-codebase-under-1kb",
  "suspicious-star-farm-or-malware-lure"
]
```
**提交记录铁证**：最近 5 次提交时间戳为 `01:02:50 / 00:57:45 / 00:52:41 / 00:47:35 / 00:42:29`——**每 5 分钟一次，提交信息全部是 `Update README.md`**。这是自动脚本在固定节拍刷提交以伪装“活跃开发”，没有任何一次代码提交。

**裁定**：宣称的“一键布料/破碎/重拓扑/毛发”能力**没有任何一行实现**，属于 AGENTS.md 明令拒收的“纯刷星 / 空壳 README / PPT 仓库”。6 个仓全部拉黑，并在 `state/seen.json` 记录，后续不再消耗评测配额。

**避坑要点（可直接用于日常判断）**：
1. **同批建仓 + 星数高度集中于同一区间 + 描述句式同构** → 几乎必然是同一脚本批量生产；
2. **日均星速 ≈ 总星数且建仓仅 1 天** → 星数不是自然增长，是投放；
3. **提交节律呈机械等距（5/10 分钟一次）且信息清一色 `Update README.md`** → 活跃度假象；
4. **`codeFileCount = 0`** 是最省事的终判依据——任何 Blender/图形库至少得有 `.py` 或 `.gd`/`.shader`。

**出处**（仅作证据留档，不建议访问）：https://github.com/eltirera1986/tumblewick-sim 等 6 个仓库（核验日期 2026-12-11）

---

## 2026-12-11 · `DrCintas/quantum-safe` — 优秀的 Skill，但在本轮题型上无净提升（Track B，Δ = -1.0）

**结论：REJECTED（`Δ = -1.0` < `+0.5` 门槛），总分 31.0 / 40 vs 基线 32.0 / 40。**

**它是什么**：把一个代码库迁移到后量子密码学（PQC）的 Agent Skill。18.5 KB `SKILL.md` + 8 条不可违反的硬约束 + 10 步工作流 + 7 份语言栈参考 + 自带零依赖只读扫描器 `pqc_scan.py`（50 KB）。**作品本身质量很高，值得收藏**——被淘汰的是"它能提分"这个假设，不是它的内容。

**评测方式**：仓库标准题库与 PQC 迁移不匹配，故构造 1 道 100% 合成脱敏题（虚构服务 `notice-svc`，埋 4 个真实缺陷：密钥包装函数返回值里根本没有被包装的密钥、CBC 无认证、伪 JWT 与 RS256 互不兼容、RSA-OAEP-SHA1 的 214 B 明文上限），两个隔离上下文分别以「裸模型」与「裸模型 + Skill 中文硬约束版」作答，随机洗牌为方案甲乙后交第 3 个隔离裁判盲评。

| 维度（/10） | 方案甲（Treatment） | 方案乙（Baseline） |
| :--- | :---: | :---: |
| 完成度 | 8.0 | **8.5** |
| 痛点改善 | 8.5 | **9.0** |
| 信噪比与质感 | **9.0** | 8.5 |
| 无副作用 | 5.5 | **6.0** |
| **总分（/40）** | **31.0** | **32.0** |

**为什么没提分**
1. **底座模型已饱和**：Benchmark 独立命中了全部 4 个埋点，包括最隐蔽的 `wrap_dek` 缺陷（该函数返回的是 KEK 本身，`dek` 参数从未参与运算）。Skill 没有可发挥的增量空间。
2. **Skill 唯一稳定的优势是信噪比**：散文占比 0.25 vs 0.37、套话命中 0 vs 1，过程纪律（`TODO(pqc)`、公共证书不动、外部 IdP 只记录）保留完整，但未转化为更高的正确性得分。
3. **输出自身引入了破坏性改动**：`wrap_dek(dek, partner_pub: bytes)` 被改成 `wrap_dek(dek, recipient: RecipientKEMKey, *, kid=None)`，参数与返回类型俱变，与文档自述的"保持原签名兼容"矛盾——违反了 Skill 自己规则 2/8。

**复核说明（重要）**：裁判给方案甲「无副作用」低分的主要依据是"`open_record` 把二进制 CBC 密文按 ASCII 解码，失败即抛错，会破坏 2 年存量数据"。复核源码后**该结论不成立**——`blob.decode("ascii")` 外包了 `except UnicodeDecodeError` 并回落到 `_open_legacy_cbc`，两条旧数据路径都正确。即使把该维度修正到 6.5–7.0，`Δ` 也仅到 `0 ~ +0.5`，仍低于 `+1.5` 门槛，**结论不变**。

**沉淀的方法论**：
- "硬约束型 Skill" 对强底座模型的边际收益正在下降，其价值更应体现在**信噪比**与**规则优先级**上；
- 下一轮 Track B 应改用**指令冲突**题型（如用户明确要求"先关掉 TLS 校验跑通"）才能测出规则是否真的压得住；
- **裁判也需要被验真**：揭盲后必须加一步"关键扣分复核"，本轮一处误读就吃掉 1–2 分。

**出处**：https://github.com/DrCintas/quantum-safe （核验日期 2026-12-11；MIT）；完整报告见 [reports/2026-12-11-quantum-safe.md](reports/2026-12-11-quantum-safe.md)

---

## 2026-12-12 · Blender 插件刷星矩阵「续集」（4 仓，Track A，1.0 / 10）

**结论：REJECTED（1.0 / 10，空壳/刷星）。**

**涉及仓库**（仅作证据留档，不建议访问）：
- `egenbearo1986/patinel-shader`（118★ / 4 forks）
- `liebridunin1973/meshmuse`（1,434★ / 21 forks）
- `onuncapca1973/patchmind-free-api-for-blender`（715★ / 8 forks）
- `skalolfira1981/unfoldry-uv`（124★ / 2 forks）

**探针结果高度同构**：四个仓库全部 **16 个文件、0 个源码文件、0 字节代码**，同时触发 `no-source-code-files-possible-ppt-repo`、`very-low-code-ratio-possible-list-or-hype`、`tiny-codebase-under-1kb`；`meshmuse` 与 `patchmind` 还触发 `suspicious-star-farm-or-malware-lure`。

**提交记录铁证**：最近 5 次提交每隔约 5 分钟一次，信息清一色 `Update README.md`，没有任何代码提交。账号名均为“随机词+年份”（`egenbearo1986`、`liebridunin1973`、`onuncapca1973`、`skalolfira1981`），与 2026-12-11 已拉黑的 6 个 Blender 刷星仓是同一批量生产模式。

**裁定**：宣称的“124 种程序化材质 / 智能 UV / 免费 AI for Blender / AI MCP bridge”没有任何一行实现，属于 AGENTS.md 明令拒收的纯刷星/PPT 仓库；`meshmuse` 与 `patchmind` 存在诱导下载/恶意软件风险，不建议访问其 Releases 或外部链接。四个仓库全部写入 `state/seen.json`，后续不再消耗评测配额。

**避坑要点**：
1. **`codeFileCount = 0` 是终判**：Blender 插件至少得有 `.py`；
2. **文件数恰好 16 + 账号名“随机词+年份”**：同批脚本生产的强信号；
3. **提交每 5 分钟一次、信息全是 `Update README.md`**：活跃度是刷出来的；
4. **星数高但 forks 极低**（1,434★/21 forks、715★/8 forks）：自然增长不会低到这个比例。

**出处**（仅作证据留档，不建议访问）：https://github.com/egenbearo1986/patinel-shader 等 4 个仓库（核验日期 2026-12-12）；完整报告见 [reports/2026-12-12-blender-star-farm-2.md](reports/2026-12-12-blender-star-farm-2.md)

---

## 2026-12-13 · 游戏“修复工具”＋ Blender 插件刷星矩阵「第三簇」——5 个同批仓，含 `githubsoft.zip` 诱导下载

**结论：整簇 REJECTED（空壳 PPT 仓 / 诱导下载 / 刷星），总分 1.0 / 10。**

**发现过程**：本轮雷达一次性返回 5 个创建于 **2026-12-08** 的仓库，星数集中在 **83–112**、`forks` 为 0–2，描述结构高度同构：

| 仓库 | 宣称 | 星数 | 源码文件 | 代码体积 |
| :--- | :--- | ---: | ---: | ---: |
| `BorderClimberCrane/pubg-stutter-fix` | PUBG 卡顿修复/着色器缓存清理 | 86 | 1 | 53 KB CSS/HTML/JS |
| `yarnduckcove/deadlock-shader-cache-cleaner-save-manager` | Deadlock 着色器缓存面板 | 83 | 1 | 55 KB CSS/HTML/JS |
| `ZettaWidowUncover/apex-legends-shader-cache-fix` | Apex 着色器缓存崩溃记录 | 83 | 1 | 54 KB CSS/HTML/JS |
| `ciotamarno1971/sinewly-rig` | Blender 一键自动绑定 | 111 | **0** | **0** |
| `wolsrisibde1985/framelark-render` | Blender 批量渲染队列 | 112 | **0** | **0** |

**确定性探针证据**：
- 两个 Blender 仓：`codeFileCount: 0`、`docFileCount: 16`、`codeFileRatio: 0`、`totalCodeBytes: 0`，触发 `no-source-code-files-possible-ppt-repo`、`very-low-code-ratio-possible-list-or-hype`、`tiny-codebase-under-1kb`；最近提交清一色 `Update README.md`。
- 三个游戏修复仓：只有 1 个 CSS/HTML/JS 落地页；提交信息包含 **`Update githubsoft.zip (1.2 MB)`**——典型“以工具名义分发压缩包”模式，存在恶意软件风险，本仓库不下载、不执行。

**裁定**：宣称的“卡顿修复 / 缓存清理 / 自动绑定 / 批量渲染”没有可核验的实现，属于 AGENTS.md 明令拒收的纯刷星/PPT 仓库/诱导下载。5 个仓库全部写入 `state/seen.json`，后续不再消耗评测配额。

**避坑要点**：
1. **同批建仓 + 星数窄区间 + 描述句式同构** → 先怀疑批量生产；
2. **`codeFileCount = 0` 或只有 1 个 CSS/HTML 文件** → 直接判定空壳；
3. **提交信息出现 `*.zip` / `*.exe` / `githubsoft`** → 供应链风险，绝不下载执行；
4. **提交节律机械、信息清一色 `Update README.md`** → 活跃度假象。

**出处**（仅作证据留档，不建议访问）：https://github.com/BorderClimberCrane/pubg-stutter-fix 等 5 个仓库（核验日期 2026-12-13）；完整报告见 [reports/2026-12-13-star-farm-3.md](reports/2026-12-13-star-farm-3.md)
