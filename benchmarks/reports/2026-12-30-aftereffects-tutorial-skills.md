# 验真报告 · `MXINGXXX/aftereffects-tutorial-skills`（2026-12-30）

- **赛道**：`prompts-skills`（雷达原归 `gamedev-3d`；Agent Skill 知识库）
- **验真轨道**：Track A（确定性探针 + SKILL/目录抽读；依赖闭源 After Effects，未跑 Track B 盲测）
- **结论**：**WATCHLIST**（四维 **6.8 / 10**）
- **仓库**：https://github.com/MXINGXXX/aftereffects-tutorial-skills （CC BY-NC-SA 4.0，2026-12-24 建仓）

## 1. 候选是什么

“AE 九转还魂丹 skills”：经原作者（B 站 AE 胡老师）授权，把 151 份 After Effects 教程整理成 Agent 可检索、可操作、可核验的 Skill——每份含中文说明、步骤、配图（1,219 张）、可选 GLB 模型（147 个）与 `scripts/build.jsx` 示例（79 份，其中 36 份只用 AE 自带功能，43 份需可直接写参数的插件）；49 份三维教程提供 A（Element 3D 界面步骤）/ B（GLB 或 Blender 重建）双路线；带选效总指引与 5 份扩展参数表。

## 2. 确定性探针与源码实况

`node scripts/audit_repo.mjs MXINGXXX/aftereffects-tutorial-skills`：

- 147★ / 15 fork / 0 issue，5.7 天，`license: NOASSERTION`（LICENSE 为 CC BY-NC-SA 4.0），`hasTests: false`，`redFlags` 空；1,615 文件 / 79 源码（0.05）/ 417 KB 源码（JSX/JS）；单作者 `MXINGXXX` 10 次提交；Release v0.7.1 / v0.7.0（无资产）。
- 抽读 `skills/ae-cartoon-windmill-spin/SKILL.md`：给出了 Element 3D 组号/挤出/倒角/Bend 角度 −333°、Particular 粒子、Blender 分件 GLB 导入（高级 3D、不折叠层）、验收帧（首帧/34 帧/74 帧）等非常具体且可核查的步骤，不是空话。
- 扣分点：核心运行环境是闭源付费的 After Effects + Element 3D / Trapcode Particular，本机无法端到端验证；代码占比 0.05（主体是 Markdown + 图 + GLB）；CC BY-NC-SA 限制商用；未跑 Track B 盲测（价值在于 AE 实机参数与参考图，纯文本盲测无法代表真实效果）。

## 3. 四维评分

| 维度（满分） | 得分 | 依据 |
| :--- | :---: | :--- |
| 震撼度与原创性（3） | 2.0 | 151 份授权教程 → 结构化 Skill + 79 个可跑 JSX + 147 个 GLB，AE 领域少见的高密度知识资产 |
| 源码真实性与工程质量（3） | 1.7 | 内容具体、有双路线与验收帧；但无测试、代码占比低、依赖闭源插件 |
| 可蒸馏与复用价值（2） | 1.6 | 步骤写法（控件名/参数/验收帧/Blender 提示词）与目录结构可复用到其他软件教程 Skill 化 |
| 信噪比与活跃度（2） | 1.5 | 授权清晰、10 次提交持续更新；非商用许可 + 闭源依赖 + 5.7 天新仓 |
| **总分** | **6.8** | WATCHLIST |

## 4. 为什么只进观望

- 受限于闭源 After Effects 与付费插件，无法在本机做端到端或隔离盲测；且为非商用许可。
- **触发 PASS 的条件**：出现只用 AE 自带功能（不依赖 E3D/Particular）的独立子集，能在隔离环境按 Skill 跑出与参考帧一致的 JSX 成片；或作者提供公开的自动化验证报告。

## 5. 出处

- https://github.com/MXINGXXX/aftereffects-tutorial-skills （核验日期 2026-12-30；CC BY-NC-SA 4.0）
- 完整报告：[benchmarks/reports/2026-12-30-aftereffects-tutorial-skills.md](2026-12-30-aftereffects-tutorial-skills.md)
