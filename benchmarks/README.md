# 双轨验真与 Benchmark 评测体系

为了避免每日抓取沦为“链接堆砌”或“营销号搬运”，本仓库对所有候选采用**双轨验真机制**：不同形态的内容走最匹配它本质的验证方式，宁缺毋滥。

---

## Track A：GitHub 开源项目 / 工具 / 原型（源码与工程验真）

适用于 `agents-coding`、`gamedev-3d`、`hacks-tools` 以及纯工具型 Skill 仓库。

### 验真 3 步
1. **仓库硬探针**：运行 `node scripts/audit_repo.mjs <owner/repo>`，采集客观数据：
   - Star 总数、建仓天数与日均 Star 增速；
   - 文件树真实源码占比（识别只有 README / Markdown / 图片的空壳 PPT 仓）；
   - 最近提交时间与贡献者活跃度、License、依赖文件与测试存在情况；
   - 自动标记潜在风险信号（`redFlags`）。
2. **核心源码抽读**：直接检查 README 与 1～2 个核心实现文件，核对“宣称的震撼点”是否真的落地在代码里。
3. **四维量化评分（满分 10 分）**：
   - **震撼度与原创性（0～3）**：是否带来新范式、极简巧思或惊艳效果；
   - **源码真实性与工程质量（0～3）**：代码扎实度、可运行性、结构清晰度；
   - **可蒸馏与复用价值（0～2）**：能否抽出清晰模式、技巧或最小命令为我所用；
   - **信噪比与活跃度（0～2）**：表达克制、无过度营销、近期活跃。

### Track A 裁决门槛

| 结论 | 判定条件 | 去向 |
| :--- | :--- | :--- |
| **PASS** | 总分 `>= 8.0` 且无未证伪的严重空壳/造假风险 | 写入对应 `radar/*.md`，附完整「为我所用」蒸馏卡与 `reports/` 报告 |
| **WATCHLIST** | `6.5 <= 总分 < 8.0`，或方向惊艳但尚在极早期/受限于特定环境 | 不进主库，归档进 [watchlist.md](watchlist.md) 与 `reports/` |
| **REJECTED** | 总分 `< 6.5`，或证实为空壳 PPT 仓、套壳转发、严重名不副实 | 不进主库，归档进 [rejected.md](rejected.md) 与 `reports/` |

---

## Track B：AI 提示词 / 规则型 Agent Skills（隔离 A/B 盲测）

适用于 `prompts-skills` 以及包含可独立复用核心规则的 Skill 仓库。

### 验真 4 步
1. **选定合成脱敏题**：从 `benchmarks/tasks/{coding,gamedev,writing}.json` 匹配标准题，或构造 1 道 100% 合成脱敏题。
2. **隔离 A/B 实跑**：在两个完全隔离的全新上下文中并发跑 `Baseline`（裸模型）与 `Treatment`（裸模型 + 中文版候选提示词），结果暂存 `benchmarks/.tmp/`。
3. **硬指标探针 + 随机盲评**：
   - 运行 `node scripts/audit_probes.mjs --category <cat> --baseline a.txt --candidate b.txt` 采集客观指标；
   - 剥离全部标签并随机洗牌为「方案甲 / 方案乙」，交给第 3 个隔离上下文的**盲法裁判**按 0～10 分（完成度 3 / 痛点改善 3 / 信噪比与质感 2 / 无副作用 2）打分，揭盲计算 `Δ = treatmentScore - baselineScore`。
4. **分流归档 + 脱敏门禁**。

### Track B 裁决门槛

| 结论 | 判定条件 | 去向 |
| :--- | :--- | :--- |
| **PASS** | `Δ >= +1.5` 且硬探针无倒退、无明显副作用 | 写入 [radar/prompts-skills.md](../radar/prompts-skills.md) 与 `reports/` |
| **WATCHLIST** | `+0.5 <= Δ < +1.5`，或受限于外部闭源媒体/硬件模型无法端到端实测 | 不进主库，归档进 [watchlist.md](watchlist.md) 与 `reports/` |
| **REJECTED** | `Δ < +0.5`（安慰剂/饱和）、分数倒退或产生副作用 | 不进主库，归档进 [rejected.md](rejected.md) 与 `reports/` |

---

## 脱敏与零泄漏承诺

- 所有评测题与样本均为 100% 合成脱敏场景；
- 每次提交前必须通过 `node scripts/sanitize_check.mjs`。
