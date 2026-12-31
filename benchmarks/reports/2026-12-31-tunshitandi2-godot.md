# 验真报告 · `Quantum-Links/TunShiTianDi2.Godot`（2026-12-31）

- **赛道**：`gamedev-3d`
- **验真轨道**：Track A（确定性探针 + 源码/构建文档清点；本机无 Godot 4.8 未运行）
- **结论**：**WATCHLIST**（四维 **7.0 / 10**）
- **仓库**：https://github.com/Quantum-Links/TunShiTianDi2.Godot （代码 0BSD，2026-12-27 建仓）

## 1. 候选是什么

《吞食天地 II · 诸葛孔明传》HD-2D 非官方同人重制版（作者“林克斯”），用 **Godot 4.8 + GDScript** 开发：从徐州大殿到北伐中原的完整主线 + 通关后伐吴，回合制战斗/阵型/计策、大地图行军、昼夜与战斗场景、三档难度（原版 FC 规则 / 回合评估 / 逐将重评）、256 人编成所、武将图鉴配乐、简体/繁体；提供 Windows x64 与 Android ARM64 安装包（v1.1.2 附 SHA-256 校验文件）。

## 2. 确定性探针与源码实况

`node scripts/audit_repo.mjs Quantum-Links/TunShiTianDi2.Godot`：

- 171★ / 33 fork / 8 issue，3.7 天，0BSD，`hasTests: false`（但 `tools/` 有大量 Godot 无头检查脚本），`redFlags` 空；1,864 文件 / 378 源码（0.20）/ 3.76 MB 源码（GDScript 3.53 MB + GDShader 206 KB + Python 11 KB + PowerShell 5 KB + HTML 4.5 KB）；仓库 58.7 MB（含素材/音频/截图）。
- 贡献者：仅 `Quantum-Links`（44 次提交）；最近提交：`武将图鉴按入队时期播放我方行军曲，保留招降与敌将配乐`、`修订 1.1.2：按地区遇见旧将，编成所可解雇降将并再次招降`、`发布 1.1.2，合并三档难度，加入伐吴旧将招降与船战`。
- 源码抽读：核心脚本 `game/ui/field_ui.gd` 79 KB、`game/ui/field_paint.gd` 64 KB、`game/battle/battle.gd` 63 KB、`game/main/maps.gd` 60 KB；`tools/` 有 40+ 个无头回归脚本（`check_resources.gd`、`check_system.gd`、`check_enemy_ai.gd`、`check_story_party.gd`、`check_time_rift.gd --all-rosters`（8,192 种队伍组合）、`check_chapter_one..six.gd`、`tools/rendering/check_cave_cover.gd --phone-view` 等）；`docs/BUILD.md` 写明 `godot --headless --editor --import --path .` 与逐项检查命令；`tools/fixtures/` 存战斗/阵法/行军/训练输入与期望输出。
- 扣分点：**本机无 Godot 4.8 未运行**，画面与“HD-2D”效果仅凭 README 截图/描述；`hasTests` 探针为 false（检查脚本不在标准 tests 目录）；**同人作品版权风险**：原作角色/剧情/文本属原版权方（含“先锋卡通汉化”文本），仓库代码虽 0BSD，游戏内容非原创，不适合作为可商用资产或直接复用文本/素材；单作者 3.7 天。

## 3. 四维评分

| 维度（满分） | 得分 | 依据 |
| :--- | :---: | :--- |
| 震撼度与原创性（3） | 2.2 | 3.5 MB GDScript + 206 KB shader 的完整 HD-2D 同人 RPG，带 40+ 个无头回归脚本与 8,192 组合存档测试，工程量惊人 |
| 源码真实性与工程质量（3） | 2.4 | 脚本与构建/检查文档真实、结构清晰、持续修订到 1.1.2；但无独立测试框架、未本机运行 |
| 可蒸馏与复用价值（2） | 1.2 | 无头 Godot 回归脚本（剧情分支/队伍组合/存档兼容）与 HD-2D 渲染管线写法可借鉴；游戏本体是衍生作品，不宜直接复用 |
| 信噪比与活跃度（2） | 1.2 | 文档详尽、有 Windows/Android 包与校验文件、活跃；但同人版权限制、单作者、无 issue 讨论 |
| **总分** | **7.0** | WATCHLIST |

## 4. 触发 PASS 的条件

- 本机用 Godot 4.8 导入并跑通 `docs/BUILD.md` 的检查脚本，实机核对 HD-2D 渲染/战斗/存档；
- 且有清晰的版权说明（如取得授权或完全原创素材/剧情）后才适合进入可复用主库。

## 5. 出处

- https://github.com/Quantum-Links/TunShiTianDi2.Godot （核验日期 2026-12-31；代码 0BSD；同人作品，游戏内容版权归原权利人）
- 关键文件：`README.md`、`docs/BUILD.md`、`game/battle/battle.gd`、`game/ui/field_ui.gd`、`tools/check_*.gd`
- 完整报告：[benchmarks/reports/2026-12-31-tunshitandi2-godot.md](2026-12-31-tunshitandi2-godot.md)
