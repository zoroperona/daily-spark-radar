# 每日巡检与双轨验真规范（AGENTS.md）

本仓库为**公开 GitHub 仓库**（`zoroperona/daily-spark-radar`），用于持续追踪并二度蒸馏 **GitHub 与 X (Twitter)** 上真正“震撼人心”的高信号发现，让全世界的聪明人在开源与社区里产出的精华，沉淀为可直接复用的知识、架构模式与提示词资产。

所有每日自动巡检与手动更新必须严格遵守以下规则。

---

## 1. 公开仓隐私与安全底线（最高优先级）

- 严禁写入任何个人隐私、聊天账号、本机绝对路径、真实邮箱（`*@users.noreply.github.com` 除外）、API Key、Token、Cookie、密码或任何未公开项目/业务信息。
- 所有 Prompt Benchmark 测试题必须使用 `benchmarks/tasks/` 中的**标准化合成脱敏题**，或 100% 虚构的合成场景。
- **强制提交门禁**：每次 `git commit` 前必须运行并通过：
  ```bash
  node scripts/sanitize_check.mjs
  ```
  返回非零退出码时必须立即修复泄漏，严禁绕过检查直接提交。

---

## 2. 聚焦四大赛道与「震撼人心」标准

| 赛道 Key | 方向 | 典型信号 |
| :--- | :--- | :--- |
| `agents-coding` | AI Agent / Coding 工程与工作流 | 范式突破的 Agent 架构、上下文/记忆/验证闭环、降维打击的编程工作流 |
| `gamedev-3d` | 游戏开发 / 3D / 图形学与惊艳 Demo | WebGL/WebGPU/Three.js/UE/Godot/Shader 黑魔法、程序化生成、高手感原型 |
| `prompts-skills` | 高能 AI 提示词与 Agent Skills | 短而狠的硬约束提示词、经实测真提分的 Agent Skill（**必须走 Track B 盲测**） |
| `hacks-tools` | 通用黑科技 / 逆向・效率・开源奇技淫巧 | 极简高密度工具、逆向/自动化巧思、打破常规的开源小而美工程 |

**什么算“震撼人心”（Spark）？至少满足其一：**
1. **范式/思路跃迁**：换一种极简视角解决老问题（代码量小却直击本质，或打破常规工程假设）；
2. **肉眼可见的硬核能力**：真实可运行的源码、Demo、Shader、逆向/自动化工具或实测碾压级表现；
3. **可立即“为我所用”**：能被蒸馏成具体架构模式、可抄代码片段、CLI 最小试用命令或经盲测验证有效的硬约束规则。

**明确拒收（噪声/水分）：**
- 纯刷星/标题党/空壳 README（PPT 仓库、只有 waitlist 或营销文案）；
- 套壳转发、大而空的 Awesome 合集（除非本身带独创工具/实测）；
- 无源码、无 Demo、无实测依据的“震惊体”推文。

---

## 3. 每日巡检工作流（5 步闭环）

### Step 1：环境自检与候选雷达抓取
1. 检查工作区干净并拉取最新：`git status --porcelain` 与 `git pull --ff-only origin main`（工作区脏或冲突则立即停止）。
2. 运行本地零依赖雷达脚本拉取近 72 小时 GitHub 爆发项目并按 `state/seen.json` 自动去重：
   ```bash
   node scripts/fetch_radar.mjs --days 7 --limit 20
   ```
3. 结合联网搜索（检索近 72 小时 X / Hacker News / GitHub 高热讨论），补充 X 上高信号推文与项目线索。
4. 遇到 X 推文（`https://x.com/<user>/status/<id>`），**必须**通过核验模式确认真实原文、作者与互动数据（严禁编造原文、数据或链接）：
   ```bash
   node scripts/fetch_radar.mjs --verify-tweet https://x.com/<user>/status/<id>
   ```
5. 对照 `state/seen.json` 去重，**已测/已审过的条目不重复消耗**。单日最多挑 **3～5 条** 最具潜力的候选进入双轨验真。

### Step 2：双轨验真（拒绝盲信）

#### Track A：GitHub 开源项目 / 工具 / 原型（深度验真）
1. 先跑确定性仓库探针，检查源码占比、提交活跃度、空壳风险与关键文件：
   ```bash
   node scripts/audit_repo.mjs <owner/repo>
   ```
2. **源码抽读核实**：直接读取该仓库的 README 及至少 1～2 个核心源码文件（通过 GitHub API 或浅克隆到 `scripts/.tmp/` 后立即清理），验证其核心宣称与实现是否货真价实。
3. **四维打分（0～10 分）**：
   - 震撼度与原创性（3 分）：是否真正带来新范式/新视角/惊艳效果，而非平庸套壳；
   - 源码真实性与工程质量（3 分）：代码是否扎实、结构清晰、非空壳/非纯营销；
   - 可蒸馏与复用价值（2 分）：能否抽取出可迁移到自己项目的架构、算法、技巧或直接运行；
   - 信噪比与活跃度（2 分）：文档清晰、依赖克制、近期维护活跃。
4. **分流门槛**：
   - **PASS（正式收录）**：总分 `>= 8.0` **且** 探针无严重空壳/营销硬伤（`redFlags` 为空或已源码证伪）；
   - **WATCHLIST（观望）**：`6.5 <= 总分 < 8.0`，或想法极好但工程尚极早期/依赖特定闭源硬件暂无法完整验证；
   - **REJECTED（淘汰/打假）**：总分 `< 6.5`，或核查发现为标题党/空壳 PPT 仓/纯套壳。

#### Track B：AI 提示词 / Agent Skills（隔离 A/B 盲测）
继承并精炼自 `MagicLizi/x-ai-prompts` 的先测后收流水线：
1. 从 `benchmarks/tasks/{coding,gamedev,writing}.json` 选 1 道最匹配痛点的合成脱敏题（或构造 1 道 100% 合成脱敏题并在报告中写明）。
2. 用两个**互相隔离的全新上下文**（独立子 Agent）并发跑同一测试题：
   - **Baseline（对照组）**：仅原始任务；
   - **Treatment（实验组）**：原始任务 + 候选提示词（自然中文版）。
   输出落盘到 `benchmarks/.tmp/`（已在 `.gitignore` 排除）。
3. 运行确定性硬探针：
   ```bash
   node scripts/audit_probes.mjs --category <coding|gamedev|writing> --baseline benchmarks/.tmp/a.txt --candidate benchmarks/.tmp/b.txt
   ```
4. **随机盲法裁判**：随机打乱剥离标签为「方案甲 / 方案乙」，由第 3 个隔离上下文子 Agent 按 0～10 分（完成度 3 / 痛点改善 3 / 信噪比与质感 2 / 无副作用 2）打分，揭盲计算 `delta = treatmentScore - baselineScore`。
5. **分流门槛**：
   - **PASS**：`delta >= +1.5` 且硬探针无倒退、无明显副作用；
   - **WATCHLIST**：`+0.5 <= delta < +1.5`，或受限于外部闭源模型无法端到端验证；
   - **REJECTED**：`delta < +0.5`、倒退或引发副作用。

### Step 3：强制「为我所用」蒸馏归档
每条 **PASS** 条目写入对应 `radar/{agents-coding,gamedev-3d,prompts-skills,hacks-tools}.md` 时，必须包含固定结构：
- **一句话震撼点**：它到底牛在哪（拒绝空话）；
- **验真结论**：实测数据 / 探针指标 / 核心源码核查证据 + 报告链接；
- **核心原理拆解**：2～4 条提炼其真正起作用的机制；
- **为我所用（Actionable Distillation）**：可直接复用的提示词代码块 / 架构模式 / 最小试用命令或可移植到个人项目的具体借鉴点；
- **已核实出处**：GitHub / X 真实链接与核实日期。

每条 **WATCHLIST / REJECTED** 条目不进 `radar/` 主库，但必须脱敏归档到：
- `benchmarks/watchlist.md` 或 `benchmarks/rejected.md`
- `benchmarks/reports/YYYY-MM-DD-<slug>.md`
- `benchmarks/leaderboard.md` 与 `state/seen.json`

### Step 4：更新索引、日志与脱敏检查
1. 更新 `state/seen.json`（追加 `seenRepoFullNames` / `seenTweetIds` / `seenUrls` / `seenSlugs` 与 `entries`）。
2. 更新 `daily-log/YYYY-MM-DD.md`、`benchmarks/leaderboard.md`、`README.md` 统计数字与最近更新。
3. 删除临时目录 `benchmarks/.tmp/` 与 `scripts/.tmp/`。
4. 运行安全门禁：
   ```bash
   node scripts/sanitize_check.mjs
   ```
   确认 `SANITIZE_CHECK_OK` 且 `git diff` 干净无泄漏。

### Step 5：提交推送与静默策略
- 若本轮 0 条候选进入验真（无任何新增/淘汰记录）：不做空提交；若是自动化定时任务，保持静默不打扰用户。
- 若有验真记录：按规范提交并推送到 `origin main`：
  - 有正式收录：`chore(daily): YYYY-MM-DD 收录 N 条震撼信号 / 淘汰 M 条`
  - 仅归档观望/淘汰：`chore(audit): YYYY-MM-DD 归档 M 条未达标候选验真记录`
- 定时任务通知规则：**只有出现至少 1 条 PASS 正式收录的震撼信号时才主动提醒用户**；仅归档观望/淘汰或无新候选时静默完成。
