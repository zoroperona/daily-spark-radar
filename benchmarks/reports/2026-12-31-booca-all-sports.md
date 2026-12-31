# 验真报告 · `marcohildebrandmh-ops/booca-all-sports`（2026-12-31）

- **赛道**：`gamedev-3d`
- **验真轨道**：Track A（确定性探针 + 目录/代码清点 + README 核对；仓库 565 MB 未下载实跑）
- **结论**：**WATCHLIST**（四维 **7.2 / 10**）
- **仓库**：https://github.com/marcohildebrandmh-ops/booca-all-sports （Apache-2.0，2026-12-28 建仓）

## 1. 候选是什么

“免费 3D 人体运动百科”：一个人体肌肉模型（男/女），**414 个运动项目、1,928 个动作**，浏览器里直接跑（无构建步骤，为平板优化）；高亮并标注 25 组肌肉在动作各阶段的活动强度，可切换皮肤/肌肉/骨骼视图、显示膝/髋/肘/肩/脚关节角度弧线、动作对比与摄像机对比（视频留在本机）；另附 **AllSports MCP + 两个 Claude Skill**，可用自己的 AI 细化动作；足球包提供 200+ glTF 片段给游戏引擎。README 明确声明“这是动画不是医学”，肌肉数值大多为计算值（90 Verified / 487 Partly backed / 1,351 Calculated），1,457 篇文献 + 800+ 教练/协会页面来源。

## 2. 确定性探针与源码实况

`node scripts/audit_repo.mjs marcohildebrandmh-ops/booca-all-sports`：

- 151★（核验时 API 153★）/ 32 fork / 0 issue，2.5 天，Apache-2.0，`hasTests: false`，`redFlags` 空；**5,640 文件 / 170 源码（0.03）/ 799 KB 代码**（JavaScript 644 KB + Python 147 KB + HTML 8 KB），其余约 3,081 个文档/数据文件（`gallery/` 各项目 markdown + 动作 JSON/图片）；仓库 **565 MB**。
- 贡献者：仅 `marcohildebrandmh-ops`（22 次提交，最近：`Biathlon standing and prone, skeet: built anew`、`Air rifle, standing: built anew`、`72 variants get their own equipment`、`Put your own 3D model in: guide and tool`）。
- 目录：`app/`（`index.html` 8 KB + `js/` 100+ 个按运动/器材拆分的模块如 `koerper.js` 18 KB、`muskel.js` 10.5 KB、`skelett.js` 15 KB、`winkel.js` 8.9 KB、`crew.js` 67.8 KB、`app.js` 54.3 KB；`lib/` 内 three.js/GLTFLoader 等 vendored 库 580 KB+381 KB；`mp/` 内 MediaPipe pose wasm/vision bundle）；`studio/`（`server.py` 22 KB、`motion.py` 18 KB、`checks.py` 8.9 KB）；`export/`（足球 glTF 包）；`.claude/skills/{motion-gauntlet,refine-motion}/SKILL.md`；`SOURCES.md` 473 KB、`FLAGGED.md` 160 KB、`DISCLAIMER.md`、`LICENSE-DATA`。
- 扣分点：仓库 565 MB（媒体为主）未下载实跑；无自动化测试；肌肉值为计算值、仅 65 个动作与文献关节角对照；单作者 2.5 天；代码按运动拆成大量一次性小模块，工程质量一般。

## 3. 四维评分

| 维度（满分） | 得分 | 依据 |
| :--- | :---: | :--- |
| 震撼度与原创性（3） | 2.2 | 414 项运动 / 1,928 个动作的浏览器 3D 人体运动库 + 肌肉高亮 + 关节角 + MCP/Skill 细化，内容量惊人 |
| 源码真实性与工程质量（3） | 1.9 | 静态 Web 应用真实（three.js + MediaPipe + 自写解剖/动作模块 + Python studio 服务）；无测试、模块碎片化、565 MB 大仓 |
| 可蒸馏与复用价值（2） | 1.4 | 动作/肌肉数据格式、glTF 导出、`refine-motion` Skill 可借鉴；但数值是估算，不可当权威数据 |
| 信噪比与活跃度（2） | 1.7 | 文档诚实（免责声明、来源、可信度红绿灯）、Apache-2.0 数据许可、持续提交；但 2.5 天单作者、0 issue |
| **总分** | **7.2** | WATCHLIST |

## 4. 触发 PASS 的条件

- 本机克隆后静态起服，核对 3–5 个项目的动作回放、肌肉标注、关节角与导出 glTF 是否与 README 一致；
- 或出现独立第三方对关节角/肌肉值与文献的抽查复核。

## 5. 出处

- https://github.com/marcohildebrandmh-ops/booca-all-sports （核验日期 2026-12-31；Apache-2.0）
- 关键文件：`README.md`、`DISCLAIMER.md`、`SOURCES.md`、`app/js/{app.js,crew.js,koerper.js,muskel.js,skelett.js,winkel.js}`、`studio/{server.py,motion.py,checks.py}`、`.claude/skills/refine-motion/SKILL.md`
- 完整报告：[benchmarks/reports/2026-12-31-booca-all-sports.md](2026-12-31-booca-all-sports.md)
