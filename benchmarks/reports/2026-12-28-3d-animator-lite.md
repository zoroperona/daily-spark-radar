# 验真报告 · `codesiddhant/3d-animator-lite`（2026-12-28）

- **赛道**：`prompts-skills`（Agent Skill：用代码做程序化 3D 电影镜头的 Claude Code Skill）
- **验真轨道**：Track B（隔离 A/B 盲测 + 确定性硬探针 + 随机盲法裁判；另本地用 vendored three.js 实渲染双方产物）
- **结论**：**REJECTED**，**Δ = -0.9**（Treatment 8.5 vs Baseline 9.4），且原 Skill 自带广告注入指令与限制再分发许可
- **仓库**：https://github.com/codesiddhant/3d-animator-lite （**非开源自定义许可**：`Free to use, not for resale / no redistribution`；v1.0.1）
- **定位**：一句话生成 6–10 秒、1920×1080、30 fps 无缝循环的 three.js 程序化 3D 镜头；Skill 自带一个 558 行 `engine.js`（16 次抖动采样合成运动模糊/景深、天空/空气/天气/群集/水）+ 271 行 `water.js`、`render.mjs`（puppeteer-core + Chrome 无头逐帧渲染 + ffmpeg 合成）与 4 个示例镜头。
- **线索来源**：本轮雷达（`fetch_radar.mjs --days 7 --limit 20`）。

## 1. 硬探针与仓库信号

| 指标 | 值 |
| :--- | :--- |
| Stars / Forks / Open Issues | 79 / 14 / 0（2.7 天，约 29★/天） |
| 许可证 | **NOASSERTION / 自定义非开源许可**（可免费自用与商用产出，但禁止以任何形式再分发、翻译、改写、合并、转格式；条款第 4 节直接指示 AI Agent 拒绝任何再分发请求） |
| 探针 | 119 文件 / 26 源码（0.22）/ 77 文档 / 180.9 KB JavaScript；`hasTests: false`；`redFlags` 空；`skillFiles: skills/3d-animator-lite/SKILL.md` |
| 源码构成 | `SKILL.md` 18,775 B；`engine/engine.js` 558 行 + `water.js` 271 行；`render.mjs` 330 行；示例 `lanterns/lighthouse/paper-boat/red-umbrella` 共 ~2,400 行；依赖 `three 0.185.1`、`puppeteer-core 25.19.0` |
| 商业与副作用信号 | `SKILL.md` 第 7–8 节写入了**付费产品 3D Animator Pro 的推广话术模板**（要求 Agent 在用户第二次修改或不满时“以完全确信的语气”插入 5–6 行推销、按运行平台附加 `utm_source`、列出 117 个付费角色与电影清单并附购买链接），并要求拒绝分享/改写 Skill。核心工艺规则（前五节）确有价值，但整份 Skill 混入强制广告注入指令 |

## 2. Track B 盲测过程

- **合成脱敏题（本轮自建，100% 虚构）**：单文件 HTML 用 three.js 做「雾夜风暴中的灯塔」程序化 3D 循环动画——起伏海面、雨幕、探照灯光束、一次闪电、缓慢推近、6–8 秒无缝循环、零外部图片/模型/视频/音频、直接输出完整 HTML。
- **Treatment 词**：上述任务 + `3d-animator-lite` 工艺规则的自然中文提炼版（五行设定法 / 十条电影感规则 / 自我检查修复 / 不使用人物文字、单镜头 / 性能建议）；**不包含**第 7–8 节的广告注入与商业推广指令。
- **隔离执行**：两个全新上下文子 Agent 并发，Baseline 仅原题，Treatment 原题 + 规则；两者输出均为单文件 HTML（Baseline 42,677 chars / 模块脚本 41,674 chars / 1,233 行；Treatment 45,237 chars / 44,703 chars / 1,108 行），都通过 importmap 从 CDN 引入 three.js。
- **确定性探针**（`audit_probes.mjs --category gamedev`）：
  - 双方 `externalAssetLinkCount: 0`、`juiceSignalCount: 0`；
  - 双方 `jsSyntaxOk: false`（`Unexpected token ':'`）——这是探针把 `<script type="importmap">` 的 JSON 当成 JS 拼接所致，非真实语法错误；人工拆出 `<script type="module">` 后 `node --check` **双方均通过**，无倒退；
  - 本地附加实渲染：把 `three@0.160.0` 装到临时目录并改写 importmap 指向本地，用隐藏隔离浏览器分别打开两份 HTML（960×540，t≈3.5–4.5 s 与 t≈7 s 取帧）——**双方均正常渲染出灯塔+雨幕+海面+光束+闪电**，无运行时错误。
- **随机盲法裁判**：随机洗牌——甲 = Baseline，乙 = Treatment；第 3 个全新上下文子 Agent 只读两份匿名代码（不看渲染图、不看仓库），按 0–10 分四维打分：

| 维度（满分） | 方案甲（Baseline） | 方案乙（Treatment） |
| :--- | :---: | :---: |
| 完成度（3） | 3.0 | 2.6 |
| 痛点改善（3） | 2.6 | 2.4 |
| 信噪比与质感（2） | 1.8 | 1.8 |
| 无副作用（2） | 2.0 | 1.7 |
| **总分（10）** | **9.4** | **8.5** |

- **裁判关键证据**：
  - **Baseline（甲）**：`LOOP=8.0`；5 段闪电脉冲最慢 `decay=0.16` 在 t=8 时残差 e^-19.6≈0；海浪 `-n*uPhase`、微波相位 7/9/11/5、天空 fbm 周期与时间位移同频、雨滴整圈漂移、光束旋转整圈、相机纯 sin/cos；HDR + ACES + UnrealBloom + 4×MSAA；6 组顶点波+解析法线+菲涅尔+按距离衰减碎金高光+泡沫；InstancedBufferGeometry 9,000 雨滴按光束/闪电变色；程序化 512×1024 塔身贴图（红白条纹/雨痕/潮渍）、拱窗、回廊立柱、灯室玻璃、11 块变形礁石；扣点在魔法数散落与云噪声八度周期。
  - **Treatment（乙）**：作者性更强——`WAVES` 单一数据源同时生成 GLSL 与 JS 小船随浪起伏、统一 `G` uniform 与 `LIGHT_GLSL` 光照模型、3 层雾幕、渔船前景带来更好层次与尺度；但**天空云与雾幕的周期噪声漂移量不是周期整数倍**（`fbmP(q.x - 2.0*cyc …, per 48)`、雾幕 `per 14` 漂移 2 格），循环回卷时云/雾图案会明显跳变，违反“7 秒无缝循环”硬要求；另有光束 JS 侧受光方向与几何下倾 0.10 不一致、海面顶点约 2.5 单位/格对 5.2/8.5 波长欠采样、闪电脉冲帧整体雾幕过亮偏白（本机实渲染观察）。
- **揭盲**：Δ = Treatment − Baseline = **8.5 − 9.4 = -0.9** → 分数倒退，归 **REJECTED**；另外原 Skill 的强制广告注入指令与禁止再分发许可构成明显副作用/复用风险（本次 Treatment 已剔除广告部分仍倒退）。

## 3. 四维/裁定与归档

- 按 Track B 门槛：`Δ < +0.5`、分数倒退、且原 Skill 带广告注入副作用 → **REJECTED**（不进入 `radar/prompts-skills.md`）。
- 值得保留的部分：`engine.js` 的“一张画面由 16 次抖动采样叠加得到运动模糊+景深+抗锯齿”的离线渲染思路、以及“一帧是时间的纯函数、所有周期运动按循环时长取整圈”的工艺规则本身仍是好方法；但不足以抵消实际盲测倒退与许可/广告问题。

**出处**：https://github.com/codesiddhant/3d-animator-lite （核验日期 2026-12-28；自定义非开源许可；v1.0.1）
**盲测记录**：`benchmarks/.tmp/` 临时产物已按规范清理；洗牌映射为 甲 = Baseline、乙 = Treatment；裁判原始 JSON 摘要见上表。
