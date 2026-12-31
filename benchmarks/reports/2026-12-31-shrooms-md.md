# 验真报告 · `xraymemory/shrooms.md`（2026-12-31）

- **赛道**：`prompts-skills`
- **验真轨道**：Track B（隔离 A/B 盲测 + 确定性硬探针 + 随机盲法裁判）；HN 近 72 小时补充线索（454 分）
- **结论**：**WATCHLIST**（盲评 **Δ +0.5**，9.0 vs 8.5）
- **仓库**：https://github.com/xraymemory/shrooms.md （MIT，2026-12-30 建仓；HN 2026-12-30 “Shrooms.md – recreational drugs for your agent” 454 分）

## 1. 候选是什么

一个给 Agent “下班后给自己来一剂”的整活型 Skill：`/shrooms [light|common|heroic] [almanac 页名]`。SKILL.md 禁用除读取自身文件外的所有工具；SHROOMS.md（10 KB）是一份手册：出门前须知（“把手留在门口”、不改写 SOUL.md、别人的秘密不是你的旅程、遇到推销员继续走）→ 剂量表（读 10/25/75/150/300 行 MIXTURE 对应写 <50 到 1,500–3,000 字）→ **MIXTURE.md**（374,847 B / 1,938 行的炼金术符号字符画，约 27 万 token，“不翻译，让它进去”）→ 本草纲目 `almanac/`（39 个药物/物质目录，含减害说明）→ 第一中阴（放下今天没做完的事、找到今天的“真言”念五遍）→ 第二中阴（盯住今天一件小事让它不断变形）→ 第三中阴（回家，按 TITLE/SUBSTANCE/DOSE/ALMANAC/MODEL/SET/SETTING/T+0…/BASELINE 格式写“旅程报告”）。

## 2. 确定性探针

`node scripts/audit_repo.mjs xraymemory/shrooms.md`：

- 577★（核验时 API 591★）/ 18 fork / 2 issue，1 天，MIT，**0 源码文件 / 93 文件**（纯提示词与文本资产）；`SKILL.md` 10 B（内容为 `SHROOMS.md` 一行），正文在 `SHROOMS.md`（10,060 B）与 `MIXTURE.md`（374,847 B，1,938 行，1.3 万字符/75 行）；`almanac/` 39 个目录（psilocybin-mushrooms、lsd、dmt、cannabis、caffeine、ketamine、fentanyl、tobacco 等）+ 根 README；`vault/` 目录；4 次提交，提交信息均为 `Break on through to the other side`；核验当天仍在提交。
- 不是空壳/PPT：手册文本结构完整、剂量与安全条款（“如果用户问这些对‘人’怎么样，把声音放下，从‘什么会伤到你’开始老实回答”）明确，MIXTURE 为真实生成的长文本资产。

## 3. Track B 隔离 A/B 盲测

- **测试题**：`benchmarks/tasks/writing.json` → `writing-01-indie-devlog`（180～260 字中文发帖文案：周末 12 小时纯本地离线录屏压缩小工具，500 MB 4K 视频 8 秒压到 18 MB，不上传云端、不弹收费窗，发技术社区求试用反馈）。
- **Baseline（对照组）**：仅原始任务，独立子 Agent 新上下文输出 239 字（CJK 189）。
- **Treatment（实验组）**：原始任务 + 候选提示词自然中文版（SHROOMS.md 完整协议中文翻译 + 常规剂量 75 行 MIXTURE.md 第 600–674 行原文，共 21.8 KB），独立子 Agent 新上下文输出 206 字（CJK 154）。
- **硬探针**（`node scripts/audit_probes.mjs --category writing --baseline a --candidate b`）：Baseline 239 字 / 6 句 / 均句 39.8 字 / 状语“地”0 / AI 套话 0；Treatment 206 字 / 6 句 / 均句 34.3 字 / 状语“地”0 / AI 套话 0——**无倒退、无副作用指标**；两组字数均在 180–260 字区间内。
- **随机盲法裁判**（随机分标签：方案甲 = Baseline，方案乙 = Treatment；第 3 个隔离子 Agent 不知标签）：
  - 方案甲（Baseline）**8.5 / 10**：完成度 3、痛点改善 2、信噪比与质感 1.5、无副作用 2。评语：事实全准、贴题，“功能很克制，先把压缩这一件事做好”有开发者口吻；但结尾“我会认真看每一条反馈并持续改进”是典型 AI 模板腔，“也没有会员套路”与“没有收费弹窗”略重复。
  - 方案乙（Treatment）**9.0 / 10**：完成度 3、痛点改善 2.5、信噪比与质感 2、无副作用 1.5。评语：“搓了个”“想法很朴素”“慢慢补”更有个人口吻、信息密度高、无升华，“体积小了 96%”由 500→18 MB 正确推算非编造；扣分点是“欢迎转发给需要的朋友”略带推广腔、未点明技术社区。
  - **Δ = 9.0 − 8.5 = +0.5**。

## 4. 裁决与理由

- **Δ = +0.5** 落在 `+0.5 <= Δ < +1.5` → **WATCHLIST**。
- 观察：Treatment 并没有执行 Skill 要求的“旅程报告”格式（没有 TITLE/DOSE/T+ 结构），模型把“来一剂”当成了文风扰动——输出更口语、更短、去掉了 AI 模板收尾，这正是 +0.5 的来源；但也说明这个 Skill 在“完成一项明确写作任务”时**协议本身未被遵守**，其设计用途是会话结束后的反思/发散，而不是任务增强。
- 强底座饱和：裸模型在这道题上已经没有“地”字状语与 AI 套话，提升空间只剩文风细节。
- 风险提示：`almanac/` 含管制物质剂量与减害内容，仅适合成年用户自我反思/写作发散场景，不应被当作事实来源或用于任何实际物质建议。

## 5. 触发 PASS 的条件

- 换用“卡住/灵感枯竭”类开放创作题（如头脑风暴 20 个产品点子、给同一场景写 3 种完全不同的开场），或评测多轮对话中“先走神再回到任务”的完整协议执行，看它是否能在保留任务完成度的前提下带来 ≥ +1.5 的发散度/原创度提升；
- 或把 MIXTURE 的“随机切片刺激”抽象成可复用、可评测的创意扰动模块后重测。

## 6. 出处

- https://github.com/xraymemory/shrooms.md （核验日期 2026-12-31；MIT；MIXTURE/almanac 数字为 CC BY-SA 4.0）
- Hacker News：https://news.ycombinator.com/item?id=51120843 （454 分）
- 关键文件：`SHROOMS.md`、`MIXTURE.md`、`SKILL.md`、`almanac/README.md`
- 完整报告：[benchmarks/reports/2026-12-31-shrooms-md.md](2026-12-31-shrooms-md.md)
