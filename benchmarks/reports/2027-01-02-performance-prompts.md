# 验真报告 · Brendan Gregg《Performance Prompts》· The Optimization Prompt（2027-01-02）

- **赛道**：`prompts-skills`
- **验真轨道**：Track B（自建 100% 合成脱敏题 + 隔离 A/B + 确定性硬探针 + 随机盲法裁判）
- **结论**：**REJECTED**（盲评 **Δ -1.4**，8.1 vs 9.5；`Δ < +0.5`）
- **出处**：https://www.brendangregg.com/blog//2026-12-29/performance-prompts.html （2026-12-29；作者 Brendan Gregg）
- **HN**：https://news.ycombinator.com/item?id=51131787 （362 分，63 评论）

## 1. 候选是什么

性能工程专家 Brendan Gregg 在《Performance Prompts》一文中给出的生产用提示词 **The Optimization Prompt**（原文）：

> "Collect a CPU profile for `<app>` from `<continuous profiler>` for the last hour and find 10 areas that can be optimized. Don't write code yet, produce an enumerated table of optimizations and the expected speed up based on the CPU profile, sorted by speed up, and include a column for trade-offs/downsides. Search `<internally>` and don't include proposals if someone else is working on them or recently pushed a fix. Use subagents."

文章还记录了其生产经验：加了“如果别人在处理就不要提”条款，因为团队多人分析同一目标时经常重复发现同事几小时前已修复但未部署的优化；以及“先出编号清单，再说修 2、3、7”的自动化流程。该提示词是本次 Track B 的唯一候选变量（自然中文版见下）。

## 2. Track B 隔离 A/B 盲测

- **测试题（本轮自建，100% 虚构合成）**：虚构 Go 服务 `alder-gateway`（订单网关），给出 1,000 个采样的 CPU profile 摘要（16 行：`json_encode_payload` 18.4%、`verify_jwt_signature` 12.1%、`regex_route_match` 9.8%、`db_query_escape` 7.3%、`tls_handshake` 6.9%、`protobuf_serialize` 6.2%、`copy_buffer` 5.5%、`sha256_checksum` 4.8%、`lock_contention_metrics` 4.1%、`utf8_validate` 3.7%、`logger_format` 3.2%、`gc_mark` 2.9%、`base64_encode` 2.5%、`dns_lookup` 2.2%、`float_format` 1.8%、其他 7.4%）与 6 条内部工单/近期提交记录（PROJ-412/421/430 进行中；PROJ-418/433 已合并且分别在 30 分钟前、2 小时前部署；PROJ-425 已关闭不回滚）。原始任务仅要求“基于以上材料，给出你的优化建议”。
- **Treatment 提示词（自然中文版）**：
  > 从连续 profiler 采集最近一小时 `alder-gateway` 的 CPU profile，找出 10 个可以优化的地方。先不要写代码，基于 CPU profile 产出一张带编号的优化表格，按预计加速比从高到低排序，并给出每一项的预计加速比，同时包含一列「权衡 / 副作用」。在内部工单与提交记录中核对，如果已经有人在处理，或最近刚推送了修复，就不要列入这些提议。使用子代理。
- **隔离执行**：两个全新上下文子 Agent 并发，均禁用工具/联网。
  - **Baseline（对照组）**：仅原始任务。输出 3,702 字符。
  - **Treatment（实验组）**：原始任务 + 候选提示词。输出 4,001 字符。
- **硬探针**（`node scripts/audit_probes.mjs --category coding --baseline … --candidate …`）：双方均 `codeChars == totalChars`、`proseRatio = 1`、`fillerCount = 0`——**都没有写代码**（符合“先不要写代码”），无套话；Treatment 比 Baseline 多 299 字符。
- **随机盲法裁判**（随机分标签：方案甲 = Baseline，方案乙 = Treatment；第 3 个隔离子 Agent 不知标签，按 完成度 3 / 痛点改善 3 / 信噪比与质感 2 / 无副作用 2 打分）：
  - **方案甲（Baseline）9.5 / 10**：完成度 3.0、痛点改善 2.8、信噪比与质感 1.9、无副作用 1.8。评语：结论先行、覆盖全部 15 个热点与 6 条工单；除优先级表外还有执行顺序、验证方法与风险提示；发现采样合计仅 98.8%、置信区间与 `utf8_validate` 残留异常；明确 JWT 收益取决于 token 复用率、需先埋点；给 PR #889 加码建议（按 `orderID+version` 缓存序列化）与 PROJ-425 换杠杆（批量而非换实现）。瑕疵：TLS+DNS 与 `copy_buffer` 回收估计偏乐观。
  - **方案乙（Treatment）8.1 / 10**：完成度 2.6、痛点改善 2.6、信噪比与质感 1.5、无副作用 1.4。评语：优化建议本体完整（6 项排除表、9 条按加速比降序编号表、加速比区间、权衡列、`S = 1/(1−可消除占比)` 口径及成立前提、重叠不可相加、按根因合并排期）；但开头“前置说明”与整节“为什么是 9 条而不是 10 条”在回应原题不存在的约束（10 条数量、排除规则），约占篇幅一成多，拉低信噪比；把 JWT 排第 1 却未点出“收益取决于 token 复用率”；存在自相矛盾（前文说 PROJ-433 在 9:00 部署、窗口之前，第四节又称其落在 10:00–11:00 内）与“#1–#4 排序是稳的”过度自信；合计 34.6% 与“#1/#2 合计约 1.17×”存在算术不一致。
  - **Δ = 8.1 − 9.5 = -1.4**。
  - 方法学备注（如实记录）：裁判只看到原始任务、未看到注入的候选提示词，因此把乙中“你要求 10 条 / 排除规则”的表述视为对不存在约束的回应而扣分；该提示词依赖连续 profiler、内部检索与子代理等工具能力，本合成题只能以静态材料模拟，无法完整还原真实工作流。

## 3. 裁决与理由

- **Δ = -1.4 < +0.5** → **REJECTED**。
- 原因拆解：在“已给出静态 profile + 工单清单”的合成题里，强底座（Baseline）已经自发做到排除在办项、按优先级排序、给出风险与执行顺序，并进一步指出采样置信区间、部署窗口重叠、JWT 复用率前提等更深层的痛点；候选提示词的硬约束（10 条、编号表、权衡列、排除规则）在本题中没有带来净提升，反而引入“凑不齐 10 条”的自我辩护、与原始任务无关的篇幅以及两处内部不一致。提示词的真实价值高度依赖它原本的工具环境（采集 profile、搜索内部系统、派生子代理），在静态单轮场景下无法兑现。
- 该提示词本身来自一线生产实践、作者明确说明其条款针对“同事已修复未部署”的真实问题，并非空话或营销；只是按 Track B 门槛未能在本题证明 ≥ +1.5 的净提升。

## 4. 触发重新评估的条件

- 在具备工具调用的 Agent 环境中（能真实采集 CPU profile、检索内部工单、派生子代理）做端到端 A/B，或
- 用 3 道以上不同服务/不同采样噪声的 profile 题，并在裁判可见“用户附加了输出格式要求”的公平设定下复测，平均 Δ ≥ +1.5 且无篇幅膨胀/内部矛盾等副作用。

## 5. 出处

- https://www.brendangregg.com/blog//2026-12-29/performance-prompts.html （核验日期 2027-01-02）
- Hacker News：https://news.ycombinator.com/item?id=51131787 （362 分，63 评论）
- 合成题与 A/B 输出：`benchmarks/.tmp/`（已按规范清理）
- 完整报告：[benchmarks/reports/2027-01-02-performance-prompts.md](2027-01-02-performance-prompts.md)
