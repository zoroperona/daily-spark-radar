# 验真报告 · `paipiange2/ai-minigame-publisher`（2026-12-29）

- **赛道**：`agents-coding`
- **验真轨道**：Track A（确定性探针 + 源码抽读 + 本机 CLI 实跑）
- **结论**：**WATCHLIST**，四维 **7.5 / 10**
- **仓库**：https://github.com/paipiange2/ai-minigame-publisher （MIT）

## 1. 候选是什么

AI 小游戏多平台“一键发布”Agent Skill：装好后让 Agent 识别 H5/Canvas/Three.js/抖音/Roblox `.rbxl`/Meta `.apk`/Godot/Cocos/Laya 工程，检查并引导安装官方发布 CLI，按 13 个平台（抖音小站、抖音兴趣卡、Bilibili Toy、TapTap Maker/Play、Roblox Build、Meta Horizon 为有官方 CLI/API 的 Tier A；小红书、YouTube Playables、Google Playground 为打 ZIP + 浏览器上传的 Tier B；腾讯游点灵、网易星匣、Unity Spark 为交接包 Tier C）批量打包合规产物、生成离线 `launchpad.html` 一键发布台；提供 7 组预设与 `inspect/plan/pack/run/status/doctor/login/scan` CLI，零依赖 Node 编排器。

## 2. 确定性探针与本地实跑

`node scripts/audit_repo.mjs paipiange2/ai-minigame-publisher`：

- 359★ / 40 fork / 1 open issue，2.8 天，MIT，`hasTests: true`，`redFlags` 空。
- 27 文件 / 5 源码（0.19）/ 95 KB 源码；`publish.mjs` **2,015 行**（约 88 KB），`tests/publish.test.mjs` 167 行，`SKILL.md` + 4 份 reference md + `platforms.json` schema。
- 本机（Node 22）：`node --check publish.mjs` 通过；`node --test tests/publish.test.mjs` → **6 tests / 6 pass**；`publish.mjs list` 输出 13 个平台 + 7 组预设；`publish.mjs pack ./examples/demo-h5 --preset all --out <临时输出>` 生成各平台 ZIP（`极速点星_Demo-*.zip`）、`launchpad.html`、`publish-history.json`、`publish-report.json`，状态区分 `needs_cli` / `incompatible`（如 H5 工程不兼容需 Roblox place 的 `roblox-build`）/ `packaged` / `manual_handoff`——打包与冲突提示真实生效。

## 3. 源码与文档抽读

- `SKILL.md`：明确边界“不绕过平台登录/验证码，不伪造私有接口或抓 Cookie；所有远端提审/上线必须经用户明确确认”；`run` 默认只规划打包，`--execute` 才上传草稿，`--confirm-submit` 才正式提审，并写发布台账。
- 编排器实际完成平台识别、外链/SDK 告警扫描、ZIP 过滤脏文件、按平台生成配置与交接说明、生成 launchpad；Tier A 的真正上传依赖各平台官方 CLI（如 `taptap-cli`、抖音/B 站 CLI、Roblox Open Cloud API、Meta CLI）。
- CI 三个 workflow（ci/pages/release）。

## 4. 为什么只进观望

- **真实上传/提审无法本地验证**：本机无任何平台 CLI/账号，实测止步于打包与计划；13 平台中 3 个只是交接包，3 个仍需浏览器上传，真正“一键直发”的 7 个依赖外部官方 CLI 与登录态。
- 实用但原创性中等：核心价值是工程编排与平台矩阵整理，不是新范式；对不做小游戏发布的用户复用价值有限。
- README 营销密度较高（Linux.do 引流、镜像加速前缀 `ghfast.top`、`curl | bash` / `irm | iex` 安装、长平台表格），单作者 2.8 天新仓。

**触发 PASS 的条件**：出现至少 2 个平台用真实账号端到端 `pack → execute → confirm-submit` 的公开录屏或第三方复现；或拆出可独立验证的合规扫描/平台配置校验库。

## 5. 四维评分

| 维度 | 分数 | 说明 |
| :--- | :---: | :--- |
| 震撼度与原创性 | 2.0 / 3 | 13 平台矩阵 + 预览上传/二次确认门禁 + launchpad 收口，工程实用但非范式突破 |
| 源码真实性与工程质量 | 2.5 / 3 | 2,015 行零依赖编排器、6/6 测试、pack 实际产出 13 平台产物与报告；扣真实发布未验证 |
| 可蒸馏与复用价值 | 1.6 / 2 | 平台矩阵 JSON、打包合规过滤、确认门禁状态机可借鉴；平台相关性强 |
| 信噪比与活跃度 | 1.4 / 2 | MIT、CI 完整、SKILL 边界声明清楚；README 引流与安装脚本较重 |
| **合计** | **7.5 / 10** | **WATCHLIST** |

## 6. 核心原理拆解

1. **平台能力分档**：把 13 个平台按“官方 CLI 直发 / 自动打包 + 浏览器 / 交接包”分 Tier A/B/C，同一工程按兼容性自动排除不适配平台，避免假装全自动。
2. **两段式确认门禁**：`run --execute` 只上传预览/草稿，`--confirm-submit` 才提审，且默认只 `plan/pack`；每次写 `publish-history.json` 台账。
3. **离线发布台收口无 CLI 平台**：把标题/简介/ZIP 路径复制与各平台后台直达链接塞进单文件 `launchpad.html`，让浏览器收尾也只需最少操作。

## 7. 出处

- https://github.com/paipiange2/ai-minigame-publisher （核验日期 2026-12-29；MIT）
- 关键文件：`.agents/skills/ai-minigame-publisher/SKILL.md`、`scripts/publish.mjs`、`resources/platforms.json`、`tests/publish.test.mjs`
- 完整报告：[benchmarks/reports/2026-12-29-ai-minigame-publisher.md](2026-12-29-ai-minigame-publisher.md)
