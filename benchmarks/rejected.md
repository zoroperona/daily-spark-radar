# 打假 / 淘汰档案（Rejected）

公开透明留存所有未通过验真门禁的候选（全脱敏），帮助永久避坑、避免重复评测：
- **Track A 淘汰**：空壳 PPT 仓、刷星营销、无实质代码的套壳项目，或总分 `< 6.5`；
- **Track B 淘汰**：安慰剂 / 底座模型已饱和（`Δ < +0.5`）、分数倒退或引发副作用的热门提示词。

---

## 2027-01-02 · Brendan Gregg《Performance Prompts》· The Optimization Prompt — 一线生产性能提示词，但静态合成题盲评 Δ -1.4（Track B，REJECTED）

**结论：REJECTED，盲评 Δ -1.4（8.1 vs 9.5）。** 性能工程专家 Brendan Gregg 2026-12-29 博文（HN 362 分 / 63 评论）中的生产提示词：从连续 profiler 采集最近一小时 CPU profile → 找 10 个可优化点 → 先不写代码 → 输出带编号、按预计加速比排序、含权衡列的表格 → 在内部系统核对、排除他人正在处理或刚推送修复的项 → 使用子代理。

- **Track B 自建合成脱敏题**：虚构 Go 服务 `alder-gateway` 的 1,000 采样 CPU profile（16 行 self%）+ 6 条内部工单（3 条进行中、2 条刚部署、1 条已关闭不回滚）；原始任务仅要求“给出优化建议”。
- **隔离 A/B**：Baseline 3,702 字符 / Treatment（提示词自然中文版）4,001 字符；硬探针 `audit_probes.mjs --category coding`：双方 `codeChars == totalChars`、`proseRatio = 1`、`fillerCount = 0`（都未写代码、无套话），无倒退。
- **随机盲评**（甲=Baseline，乙=Treatment）：甲 9.5（完成度 3.0 / 痛点改善 2.8 / 信噪比与质感 1.9 / 无副作用 1.8），乙 8.1（2.6 / 2.6 / 1.5 / 1.4）→ **Δ -1.4**。裁判认为甲结论先行、覆盖全部热点与工单，并额外指出采样合计仅 98.8%、置信区间、部署窗口重叠与 JWT 复用率前提；乙的编号表/加速比区间/权衡列/公式口径完整，但“为什么是 9 条而不是 10 条”等篇幅在回应原题不存在的约束、JWT 未标复用率前提、且存在“PROJ-433 落在窗口内”与“#1–#4 排序是稳的”两处过度断言。方法学备注：裁判未看到注入的提示词，因此把乙对“10 条/排除规则”的回应视为无关篇幅；该提示词依赖真实工具（连续 profiler、内部检索、子代理），静态单轮题无法完整还原。
- **结论**：`Δ < +0.5`（分数倒退）→ REJECTED。提示词本身来自一线生产实践、非空话；需在具备工具的 Agent 环境或 3 题以上公平设定复测平均 Δ ≥ +1.5 才可重评。

**出处**（仅作证据留档）：https://www.brendangregg.com/blog//2026-12-29/performance-prompts.html （核验日期 2027-01-02）；HN https://news.ycombinator.com/item?id=51131787 （362 分）；报告 [reports/2027-01-02-performance-prompts.md](reports/2027-01-02-performance-prompts.md)

---

## 2027-01-02 · `GeorgeShah78/blender-benchmark-4-3` — 伪 Blender 基准工具安装诱导仓（「第 16 簇」同批次漏网续篇 · 单仓）：268,654 B 同款 SVG + 虚构访谈 README + 6 个诱饵 Rust 文件（Track A，REJECTED 1.0 / 10）

**结论：REJECTED，1.0 / 10。** 248★ / **0 fork** / 0 issue，6 天，NOASSERTION，`has_pages: true`，homepage `georgeshah78.github.io/blender-benchmark-4-3/`；13 文件：`assets/Click-dark.svg` 与 `Click-light.svg` 各 **268,654 B**（与第 16 簇同尺寸模板）、`cover.png` 723,741 B、`docs/index.html` 28,271 B、`CHANGELOG.md` 219 B、`LICENSE` 724 B、`files/{logger,config,telemetry,errors,installer,paths}.rs` 共 6,862 B（877–1,401 B，无 Cargo.toml / main / 构建入口）。
- 同模板指纹：README 为虚构访谈（`The user / Opening question / On the workflow / Hot takes / Closing question`）+ github.io 按钮；2026-12-27T00:35Z 建仓（第 16 簇 00:26–00:56Z 批次内）；近 10 次提交（2026-12-28T12:07Z → 2027-01-01T00:26Z）信息清一色 `Update install command`，与第 16 簇投放节奏同步；Releases API 返回 `[]`。
- 与 Blender Foundation 无关（README 自述）。**未访问 Pages、未下载或执行任何安装器。** 请只从 Blender 官方渠道获取软件。

**出处**（仅作证据留档）：https://github.com/GeorgeShah78/blender-benchmark-4-3 （核验日期 2027-01-02；NOASSERTION）；报告 [reports/2027-01-02-blender-benchmark-4-3.md](reports/2027-01-02-blender-benchmark-4-3.md)

---

## 2027-01-02 · `pratama-lan31/houdini-engine-20-5` — 伪 Houdini Engine 插件安装诱导仓（「第 16 簇」同批次漏网续篇 · 单仓）：同款 268,654 B SVG + 虚构访谈 README + 7 个诱饵 Rust 文件（Track A，REJECTED 1.0 / 10）

**结论：REJECTED，1.0 / 10。** 242★ / **0 fork** / 0 issue，6 天，NOASSERTION，`has_pages: true`，homepage `pratama-lan31.github.io/houdini-engine-20-5/`；14 文件：`assets/Click-dark.svg` 与 `Click-light.svg` 各 **268,654 B**、`cover.png` 728,020 B、`docs/index.html` 28,435 B、`CHANGELOG.md` 217 B、`LICENSE` 724 B、`files/{logger,config,errors,cli,registry,paths,version}.rs` 共 7,461 B（701–1,395 B，无 Cargo.toml / main / 构建入口）。
- 同模板指纹：README 为虚构访谈 + github.io 按钮；2026-12-27T00:49Z 建仓；近 10 次提交（2026-12-28T12:11Z → 2027-01-01T00:27Z）信息清一色 `Update install command`；Releases API 返回 `[]`。
- 与 SideFX 无关。**未访问 Pages、未下载或执行任何安装器。** 请只从 SideFX 官方渠道获取软件。

**出处**（仅作证据留档）：https://github.com/pratama-lan31/houdini-engine-20-5 （核验日期 2027-01-02；NOASSERTION）；报告 [reports/2027-01-02-houdini-engine-20-5.md](reports/2027-01-02-houdini-engine-20-5.md)

---

## 2027-01-01 · `rileycx/better-microcopy` — 界面微文案 Skill：4 节规则写得克制、作者基准诚实，但本轮合成中文弹窗盲评 Δ -1.0（Track B，REJECTED）

**结论：REJECTED，盲评 Δ -1.0（8.0 vs 9.0）。** 368★ / 9 fork / 0 issue，3 天，0BSD，105 文件 / 5 源码 / 15.9 KB；核心是 3,421 B 的 `SKILL.md`（读懂界面 → 先写控件 → 保留范围/权限/承诺/状态四类改变决定的事实 → 交付前对照事实删重复），附 200 屏 Mobbin 研究索引、24 题英文配对基准（3 模型 × 2 评审：61/72 → 71/72）与 `check.py`（本机运行通过）。作者自己写明：一句话提示即可达 69/72、72 对回答中 23 对逐字节相同——强底座已接近饱和。

- **Track B 自建合成脱敏题**：虚构「栖木云盘」删除所选确认弹窗（12 个项目；9 个进团队回收站、管理员 30 天内可恢复、超期清除；3 个在共享空间立即永久不可恢复；勾选清本机 4.2 GB 预览缓存、云端不受影响、不勾选保留；成功/失败提示；是否通知成员仅 TODO；桌面移动共用）；要求 7 项文案 + ≤150 字说明。
- **隔离 A/B**：Baseline 371 字符（CJK 250）/ 10 句；Treatment（完整 Skill 自然中文版）489 字符（CJK 336）/ 11 句；硬探针 `audit_probes.mjs --category writing`：双方状语“地”0、AI 套话 0，无倒退。
- **随机盲评**（甲=Treatment，乙=Baseline）：甲 8.0（完成度 2.5 / 痛点改善 2.5 / 信噪比与质感 1.5 / 无副作用 1.5），乙 9.0（2.5 / 2.5 / 2.0 / 2.0）→ **Δ -1.0**。裁判认为甲事实最全（含空间名、双向缓存说明、分项成功提示），但正文更长、说明约 170 字超出 150 字上限，并把源信息中“全部位于团队空间”与“3 个位于共享空间”的张力原样写进正文；乙更利落、字数合规、准确列出三处产品缺口。备注：裁判评语称甲“未请产品确认”与甲原文不符（甲确实提了两点待确认），分数按盲法协议保留。
- **结论**：`Δ < +0.5`（分数倒退）→ REJECTED。仓库本身研究与基准诚实、非空壳；换导出范围/取消续费/权限变更等多事实中文题需 3 题以上平均 Δ ≥ +1.5 才可重评。

**出处**（仅作证据留档）：https://github.com/rileycx/better-microcopy （核验日期 2027-01-01；0BSD）；报告 [reports/2027-01-01-better-microcopy.md](reports/2027-01-01-better-microcopy.md)

---

## 2027-01-01 · `Stephaniel441/blender-3-video-editor` — 伪 Blender 视频编辑器安装诱导仓（「第 16 簇」同模板续篇 · 单仓）：268,654 B 同款 SVG + 虚构访谈 README + 7 个诱饵 Rust 文件（Track A，REJECTED 1.0 / 10）

**结论：REJECTED，1.0 / 10。** 155★ / **0 fork** / 0 issue，5 天，NOASSERTION，`has_pages: true`，homepage `stephaniel441.github.io/blender-3-video-editor/`；14 文件：`assets/Click-dark.svg` 与 `Click-light.svg` 各 **268,654 B**（与 2026-12-31「第 16 簇」同尺寸模板）、`cover.png` 754,894 B、`docs/index.html` 28,409 B（“Install Blender 3 Video Editor for Windows 10/11”，含 `releaseUrl` / `objects.githubusercontent.com` 占位）、`CHANGELOG.md` 220 B、`LICENSE` 724 B、`files/{cli,config,errors,installer,registry,telemetry,updater}.rs` 共 7,665 B（936–1,265 B，无 Cargo.toml / main / 构建入口）。
- 同模板指纹：README 为虚构访谈（`The user / Opening question / On the workflow / Hot takes / Closing question`）+ github.io 按钮；近 10 次提交（2026-12-28T12:09Z → 2027-01-01T00:26Z）信息清一色 `Update install command`，与第 16 簇投放节奏同步；Releases API 本轮返回 `[]`。
- 与 Blender Foundation 无关（README 自述）。**未访问 Pages、未下载或执行任何安装器。** 请只从 Blender 官方渠道获取软件。

**出处**（仅作证据留档）：https://github.com/Stephaniel441/blender-3-video-editor （核验日期 2027-01-01；NOASSERTION）；报告 [reports/2027-01-01-blender-3-video-editor.md](reports/2027-01-01-blender-3-video-editor.md)

---

## 2027-01-01 · `DavidBellamy/claude-sift-beacon-evidence` — Claude Desktop 第三方追踪信标原始缓存取证：哈希可验、README 克制，但只是证据归档非工具/源码（Track A，REJECTED 5.6 / 10；HN 1342 分补充）

**结论：REJECTED，5.6 / 10（`< 6.5`）。** 491★ / 32 fork / 1 天，无 LICENSE，`language: null`，仓库 29 KB；4 文件：2 个 Chromium Simple Cache 原始文件（6,437 B + 25,301 B）+ `README.md` + `SHA256SUMS.txt`，**0 源码**。本机 `shasum -a 256 -c` 两文件均 OK；信标文件 `strings` 见 `s-cdn.anthropic.com/images/497750.gif`、`Sift Science`、`hexagon-cdn`；`s.js` 解压 58,413 字符含 `fingerprintjs2` 与 `hexagon-analytics.com`。README 说明 CNAME 伪装（`s-cdn.anthropic.com` → `b-0.hexagon-cdn.com`）下 Sift 页面浏览信标收到明文私人会话标题、账号 UUID、聊天 URL 与约 75 项指纹参数（消息正文不含），附脱敏提醒与自查命令。
- **淘汰理由**：非工具、非 SDK、非 Demo、无可蒸馏源码/架构（可复用仅 README 3 条 grep/strings 命令）；分项 1.8 + 1.5 + 0.5 + 1.8 = 5.6。仅作行业观察与隐私自查线索留档；本报告不复述任何会话标题、UUID 或设备指纹。

**出处**（仅作证据留档）：https://github.com/DavidBellamy/claude-sift-beacon-evidence （核验日期 2027-01-01；无 LICENSE）；HN：https://news.ycombinator.com/item?id=51130170 （1342 分）；报告 [reports/2027-01-01-claude-sift-beacon-evidence.md](reports/2027-01-01-claude-sift-beacon-evidence.md)

---

## 2026-12-31 · 伪商业软件安装器诱导簇「第 16 簇」（8 仓）— 冒充 Unity / Alfred / Modo / ReShade 等 + 虚构访谈 README + github.io 导流（Track A，REJECTED 1.0 / 10）

**结论：REJECTED，1.0 / 10。** 8 仓均 2026-12-27 00:26–00:56 UTC 建仓、4.1 天、NOASSERTION、**0 fork / 0 issue**、12–14 文件、5–7 个诱饵 Rust 文件共 5.3–7.3 KB、无测试、无 Cargo.toml / main / 构建入口：`Michellemehta2005/unity-personal-2026`（136★）、`Parkerjudith1991/clonebox-windows-2`（163★）、`Patchonline/alfred-5-powerpack`（163★）、`deniselopez1994/goanywhere-mft-pro`（161★）、`Sxie7240/foundry-modo-18-standalone`（156★）、`Sun-byte-south/quickmacros-pro`（151★）、`hill-kernel/reshade-for-cyberpunk2077`（141★）、`appreddata33/drawio-pro-plugins`（137★）。

- 同模板指纹（抽 4 仓核对）：`assets/Click-dark.svg` 与 `Click-light.svg` 各 **268,654 B**、`cover.png` 753,553–767,406 B、`docs/index.html` 34,593–34,876 B、`CHANGELOG.md` 216–223 B、`LICENSE` 724 B；README 为虚构访谈（`The user / Opening question / On the workflow / Hot takes / Closing question`）+ 按钮指向 `*.github.io/<repo>/`。
- 同步投放：8 仓提交时间完全同刻（12-28T12:08–12:10Z、12-29T12:27–12:30Z、12-29T12:47–12:51Z、12-29T22:12–22:14Z、12-31T00:22–00:24Z），信息清一色 `Update install command`。
- 与 2026-12-30「第 15 簇」及 `panda3d-game-engine` 同模板延续。未访问 Pages、未下载或执行任何安装器。请只从官方渠道获取 Unity / Alfred / Modo / ReShade 等软件。

**出处**（仅作证据留档）：https://github.com/Michellemehta2005/unity-personal-2026 、https://github.com/Parkerjudith1991/clonebox-windows-2 、https://github.com/Patchonline/alfred-5-powerpack 、https://github.com/deniselopez1994/goanywhere-mft-pro 、https://github.com/Sxie7240/foundry-modo-18-standalone 、https://github.com/Sun-byte-south/quickmacros-pro 、https://github.com/hill-kernel/reshade-for-cyberpunk2077 、https://github.com/appreddata33/drawio-pro-plugins （核验日期 2026-12-31）；报告 [reports/2026-12-31-installer-lure-16.md](reports/2026-12-31-installer-lure-16.md)

---

## 2026-12-31 · `garden-36/cyberpulse-cli` — 1.4 KB 打印假状态的“赛博 CLI” + 模板化仓库门面 + MSI/install.ps1 安装诱导（Track A，REJECTED 1.5 / 10）

**结论：REJECTED，1.5 / 10。** 150★ / 0 fork / 0 issue，1 天，MIT，12 文件 / 2 源码（0.17）/ **1,459 B Python**；`src/main.py` 仅约 30 行：`scan` 用 `time.sleep(0.05)` 跑 15 次假进度条打印 “All systems operational”，`pulse` 直接打印 “Signal stable (12 ms)”——没有任何诊断/自动化逻辑，与 “AI & system automation” 宣称不符。README 用 `shields.io` 占位徽章 + `irm https://github.com | iex` + MSI 安装包；Release v1.0.0 资产 `CyberPulse-Setup.msi`（138,240 B）与 `install.ps1`（47,305 B）与前一天 `elsyegvirre/claw-shield` **字节数完全相同**，同一投放模板。未下载、未执行。

**出处**（仅作证据留档）：https://github.com/garden-36/cyberpulse-cli （核验日期 2026-12-31）；报告 [reports/2026-12-31-cyberpulse-cli.md](reports/2026-12-31-cyberpulse-cli.md)

---

## 2026-12-31 · `elsyegvirre/claw-shield` — 宣称 Rust 零信任 Agent 防火墙，仓库只有 README + LICENSE（0 源码）+ MSI/PS1 安装诱导（Track A，REJECTED 1.0 / 10）

**结论：REJECTED，1.0 / 10。** 162★ / 0 fork / 0 issue，1.7 天，MIT，**2 文件 / 0 源码 / 0 KB**，`redFlags: no-source-code-files-possible-ppt-repo + very-low-code-ratio-possible-list-or-hype + tiny-codebase-under-1kb`；README 自述 “Written in Rust… <2ms overhead” 但仓内无任何 Rust 代码；Demo 段留着模板文字 “*(Insert a 5–7 second GIF here…)*”；Release v1.0.0 为 `AgentGuard-Setup-x64.msi`（138,240 B）+ `install.ps1`（47,305 B），与 `garden-36/cyberpulse-cli` 同尺寸。未下载、未执行。

**出处**（仅作证据留档）：https://github.com/elsyegvirre/claw-shield （核验日期 2026-12-31）；报告 [reports/2026-12-31-claw-shield.md](reports/2026-12-31-claw-shield.md)

---

## 2026-12-30 · 伪游戏引擎/模拟器安装器诱导簇「第 15 簇」（3 仓）— 冒充 Godot/Defold/ScummVM + 虚构访谈 README + github.io 安装器导流（Track A，REJECTED 1.0 / 10）

**结论：REJECTED，1.0 / 10。** `ShortServer1985/godot-engine-mono-3-5`（80★ / **0 fork**）、`praveenlu1993/defold-pro-latest`（78★ / 0 fork）、`WorksTech9659/scummvm-2-10`（73★ / 0 fork），均 3 天、NOASSERTION、12–14 文件、5–7 KB Rust、无测试；2026-12-27 00:49–00:59 UTC 10 分钟内批量建仓。

- 同模板指纹：`Click-dark/light.svg` 各 **268,654 B**、`cover.png` 712–754 KB、`docs/index.html` 34.7–34.9 KB；诱饵 Rust 模块 `config/errors/installer/logger/paths/registry/version.rs` 各 687–1,401 B，无 `main`、无 Cargo.toml、无构建入口。
- README 为伪造的“用户访谈/热观点/收尾提问”长文 + “▶️ Grab the Installer” 按钮指向 `*.github.io`；与 2026-12-29 淘汰的 `ampstaffbarrow83/panda3d-game-engine` 同模板。
- 未访问 Pages、未下载或执行任何安装器。请只从官方渠道获取 Godot / Defold / ScummVM。

**出处**（仅作证据留档）：https://github.com/ShortServer1985/godot-engine-mono-3-5 、https://github.com/praveenlu1993/defold-pro-latest 、https://github.com/WorksTech9659/scummvm-2-10 （核验日期 2026-12-30）；报告 [reports/2026-12-30-engine-clone-lure-3.md](reports/2026-12-30-engine-clone-lure-3.md)

---

## 2026-12-30 · `Hellomyfriend19/BubuOS` — 宣称开源 C++/Direct3D 11 玻璃桌面壳，仓库只有 1 个 HLSL + 网页 demo + 未签名 exe，构建文件全不存在（Track A，REJECTED 3.6 / 10）

**结论：REJECTED，3.6 / 10。** 102★ / 10 fork / **18 open issues**，4.4 天，MIT，20 文件 / 3 源码（0.15）/ 27 KB（HLSL 25 KB + Python 2 KB），无测试；单作者 24 提交；Release 1.8.0/1.6.6。

- 仓库全部代码：`shader/glass.hlsl`（25,960 B）、`docs/glass.js`（43,084 B 网页演示）、`examples/web.html`、`tools/build_web.py`；另附 `docs/BubuOS-Setup.exe`（7,444,096 B 预编译安装器）与 4.48 MB 视频。
- README “Build it yourself” 要求 `build.bat`、`BUILD.txt`、`gen_res.py`、`installer/BubuOS.iss`、`fonts/art/cursors/sounds` 目录——默认分支（唯一分支 `main`）中**全部不存在**，C++ 源码缺失。
- 未下载/未执行 exe，未访问 Pages。

**出处**：https://github.com/Hellomyfriend19/BubuOS （核验日期 2026-12-30；MIT）；报告 [reports/2026-12-30-bubos.md](reports/2026-12-30-bubos.md)

---

## 2026-12-30 · `every-app/openhawk` — 495★ 的 PostHog 替代品，8 MB TS + 850 测试文件真实，但单次提交/单贡献者/平台导流，原创性低（Track A，REJECTED 5.8 / 10）

**结论：REJECTED，5.8 / 10。** 495★ / 24 fork / 5 issue，1.3 天，MIT，1,660 文件 / 1,599 源码（0.96）/ 8.0 MB（TS 7.87 MB），`hasTests: true`（850 个测试文件），v0.1.0；**单贡献者 `sshkeda` 单次提交 `OpenHawk`**。

- 定位为 PostHog 替代（改 2 行切换、事件存低成本存储而非永远在线的数据库），数据放用户 Cloudflare，必须经 `everyapp` 平台安装；README 主体是价格对比表与平台导流。
- 未本机运行；按原创性低 + 单提交 + 商业平台获客属性淘汰。

**出处**：https://github.com/every-app/openhawk （核验日期 2026-12-30；MIT）；报告 [reports/2026-12-30-openhawk.md](reports/2026-12-30-openhawk.md)

---

## 2026-12-30 · `Cookiebubba/Overclock.js` — 随仓提交 node_modules 的 Three.js/WebGPU 引擎，2 次提交、无测试，“Rust WASM 核心”仅 82 KB（Track A，REJECTED 4.8 / 10）

**结论：REJECTED，4.8 / 10。** 114★ / 11 fork / 2 issue，1.3 天，MIT，1,002 文件 / 959 源码（0.96）/ 8.07 MB（JS 7.99 MB + Rust 82 KB），`hasTests: false`，2 贡献者 2 次提交。

- `node_modules` 随仓提交（78 个条目，`engine/node_modules` 5.9 MB + 根 `node_modules` 2.0 MB），README 要求“保留两个 node_modules、跳过 npm install”；`engine/src` 10.37 MB、`MODULES.md` 324 KB、`API.md` 222 KB；Rust 仅 9 个文件 82 KB，与“Rust WASM core game engine”宣称不符；描述“significant groundwork for your agents”为模糊营销表述。未本机运行。

**出处**：https://github.com/Cookiebubba/Overclock.js （核验日期 2026-12-30；MIT）；报告 [reports/2026-12-30-overclock-js.md](reports/2026-12-30-overclock-js.md)

---

## 2026-12-30 · `nocmtriosmith-h1/hoat-hinh-2.5d-blender` — 转载自 Facebook 群组的无许可证 2.5D Blender 动画脚本集，非仓库作者原创（Track A，REJECTED 6.1 / 10）

**结论：REJECTED，6.1 / 10。** 208★ / **136 fork** / 1 issue，1.4 天，**无 LICENSE**，23 文件 / 16 源码（0.70）/ 128 KB Python，无测试；2 贡献者。

- 脚本真实（`build_scene.py` 32.5 KB、`compose.py` 39.3 KB、`make_chars.py` 7.1 KB、`fish_tts.py` 4.6 KB 等），但 README 明确说明为转发 Facebook 群组社区脚本（原作者另有其人），原脚本本身不带许可证；硬编码 Windows 字体路径；属个人剧集脚本而非通用框架。未本机运行（无 Blender 5.x）。

**出处**：https://github.com/nocmtriosmith-h1/hoat-hinh-2.5d-blender （核验日期 2026-12-30；无 LICENSE）；报告 [reports/2026-12-30-hoat-hinh-2-5d.md](reports/2026-12-30-hoat-hinh-2-5d.md)

---

## 2026-12-30 · `fuzionix/muse-os` — 185★ 却只有 4 个 Markdown（README/SPEC/BUILD/LICENSE），0 源码的规格仓（Track A，REJECTED 2.5 / 10）

**结论：REJECTED，2.5 / 10。** 185★ / 21 fork / 0 issue，2.8 天，MIT，**4 文件 / 0 源码 / 0 KB**，`redFlags: ["no-source-code-files-possible-ppt-repo", "very-low-code-ratio-possible-list-or-hype", "tiny-codebase-under-1kb"]`；仓库仅 README 8 KB、SPEC 38 KB、BUILD 38 KB、LICENSE 1 KB，无任何实现代码。

**出处**：https://github.com/fuzionix/muse-os （核验日期 2026-12-30；MIT）；报告 [reports/2026-12-30-muse-os.md](reports/2026-12-30-muse-os.md)

---

## 2026-12-29 · `Motionsites-AI/cinematic-scroll` — 10 条滚动设计 prompt + 6.6 KB JS + 10 MB 宣传图的商业站点导流 Skill 包（Track A，REJECTED 3.8 / 10）

**结论：REJECTED，3.8 / 10。** 454★ / 59 fork / 1 issue，3.8 天，MIT，32 文件 / **仅 1 个源码文件（0.03）6.6 KB JS**，无测试，`redFlags` 空；其余为 14 个 Markdown（231 KB：SKILL.md + 10 个设计 prompt + 参考）+ 14 张 webp 共 10.3 MB；仅 3 次提交，最新一条 `Update the repository address`。

- 唯一 JS 为通用滚动进度驱动；所谓 10 个“电影感设计”（汉堡分层、手表拆修、咖啡螺旋等）实质是 10 份文字 prompt + 站外渲染的 webp 截图，仓库无任何可复现成片 HTML/视频，SKILL.md 亦承认需外部图片/视频工具补素材。
- README 几乎每个设计都链到 `motionsites.ai/design/<slug>?utm_source=github&utm_medium=cinematic-scroll-websites`，自述“这只是 MotionSites 上 1,000+ prompts / 3D 站点 / 模板中的 10 个”，末尾推荐同站另一 Skill——典型 GitHub 引流漏斗。
- 未本地运行任何 prompt（缺媒体生成工具）；按 Track A 内容实质裁定为薄壳营销导流包。

**出处**：https://github.com/Motionsites-AI/cinematic-scroll （核验日期 2026-12-29；MIT）；完整报告见 [reports/2026-12-29-cinematic-scroll.md](reports/2026-12-29-cinematic-scroll.md)

---

## 2026-12-29 · `atharvamhaske/viral-hook-launch` — 59 KB Remotion 竖屏快切模板 + 15 MB 手工成片示例 + 赞助位导流（Track A，REJECTED 4.4 / 10）

**结论：REJECTED，4.4 / 10。** 404★ / 27 fork / 1 issue，5.5 天，MIT（仅代码，示例品牌/画面不覆盖），24 文件 / 8 源码（0.33）/ 59 KB 源码（TS 37 KB + JS 24 KB），无测试，`redFlags` 空；仓库主体是 2 个 mp4 共 15.3 MB + 2 个 gif 5.5 MB 的展示素材。

- README 坦承两个展示案例（Meadows、gofunc）“由手工先做”，Skill 是“把同一部片子重建得能用于任意站点”，且示例因版权去掉配乐——仓库**没有任何由 Skill 端到端生成的成片**可验证。
- 核心为固定 30 场景快切的 Remotion 模板 + 抓站点 logo/主色/字体的脚本，分镜格式来自 2026-12 X 上其他三支发布短片，原创技术密度低。
- 自述副作用：前 1 秒强闪可能伤害光敏人群；大公司使用 Remotion 需商业授权；README 含 `viralhooklaunch.lol/submit`、赞助位分级（赞助商领先陈列）与 X 账号导流。未本机运行渲染。

**出处**：https://github.com/atharvamhaske/viral-hook-launch （核验日期 2026-12-29；MIT（仅代码））；完整报告见 [reports/2026-12-29-viral-hook-launch.md](reports/2026-12-29-viral-hook-launch.md)

---

## 2026-12-29 · 游戏脚本/外挂诱导下载簇（2 仓：`jumatikah99/beeswarm`、`hakkimsherif-dotcom/jujutsu-shenanigans-script`）— 仿 GitHub 等待页 5 秒外部重定向 + 混淆 HTML 载荷 + BTC 收款（Track A，REJECTED 1.0 / 10）

**结论：REJECTED，1.0 / 10。** 两仓以 Roblox/游戏外挂脚本为诱饵，0 可验证实现、无测试，3–5 天内各获 224★ / 283★：

- `jumatikah99/beeswarm`（224★ / 2 fork，3.1 天，NOASSERTION）：4 文件 / 1 源码（HTML 7.2 KB + CSS 9.2 KB + JS 2.9 KB），无 README。`index.html` 标题 `Preparing your download... · GitHub`，仿冒 GitHub 下载等待页；`script.js` 声明外部 `BASE_REDIRECT_URL` 与 `REDIRECT_DELAY_MS = 5000`，按 UA 识别 Windows/macOS/Linux/Android/iOS，拼装带 `ref` 与透传查询参数的重定向 URL，5 秒后跳转外部站点。
- `hakkimsherif-dotcom/jujutsu-shenanigans-script`（283★ / **0 fork**，4.6 天，无 license）：5 文件 / **0 源码**——`index.html` 74 KB 标题 `Front`，正文为混淆 base64 大字符串 + 注释标记（`deferred init`）；README 4.5 KB 为模板化 Requirements/Setup/Feature List/Disclaimer，要求联网“fetch the app”、下载按钮指向 `*.github.io`、伪造 “App Installs 245 / Status verified / MIT” 徽章并夹带 BTC 收款地址，10 条“功能”全为通用外挂话术。
- 均未访问 Pages、未下载、未执行任何脚本；与 2026-12-27 “Roblox 脚本/外挂诱导下载簇”同族，变体升级为“仿 GitHub 等待页重定向”与“混淆 HTML + 伪造徽章”。

**出处**：
- https://github.com/jumatikah99/beeswarm （核验日期 2026-12-29；NOASSERTION）
- https://github.com/hakkimsherif-dotcom/jujutsu-shenanigans-script （核验日期 2026-12-29；无 license）
- 完整报告见 [reports/2026-12-29-game-script-lure-2.md](reports/2026-12-29-game-script-lure-2.md)

---

## 2026-12-29 · `ampstaffbarrow83/panda3d-game-engine` — 冒充 Panda3D 引擎，随仓携带 DLL/加密载荷并用定时工作流刷提交（Track A，REJECTED 1.0 / 10）

**结论：REJECTED，1.0 / 10。** 84★ / **0 fork** / 0 issue，1.3 天，NOASSERTION；描述照抄真实 Panda3D 简介，语言标 Rust，26 文件 / 6 源码（0.23）/ 2.2 MB，README 404、无构建入口、无测试。

- 文件结构随机拼凑：`services/drivers/profiler.dll` 639 KB、`utils/middleware/api_45.dll` 245 KB 两个 Windows DLL；`utils/api_18.enc`、`utils/bin/bootstrap_87.enc` 两个 .enc 加密载荷；`src/controller_48.rs` 632 KB、`worker_85.rs` 409 KB、`runtime_57.js` 380 KB、`modules/cache/src/renderer/api.c` 65 KB 等带随机编号的混杂文件，无 `Cargo.toml`/`CMakeLists.txt` 等任何构建清单。
- 6 份文档（CONTRIBUTING、CODE_OF_CONDUCT、license.md、三份 PANDA3D 标题 md）**大小全部恰好 6,576 B**，同一模板换标题。
- `.github/workflows/activity.yaml` 名为 **`Auto Commit Activity`**：`cron: '0 */2 * * *'`，随机延迟 0–45 秒，随机组合 `fix/update/refactor/...` 词加随机数作提交信息，只改 `.github/activity_log.txt`（已见 4 条 `r=<随机> t=<时间戳> run=<id>`）——伪造持续开发假象。
- 与 2026-12-26 `minecraft-shader-pack-resource-pack` 同用随机动词工作流，但升级为直接携带 `.dll + .enc` 二进制载荷，诱导下载执行风险高；未下载/未执行任何文件。

**出处**：https://github.com/ampstaffbarrow83/panda3d-game-engine （核验日期 2026-12-29；NOASSERTION；0 fork）；完整报告见 [reports/2026-12-29-panda3d-lure.md](reports/2026-12-29-panda3d-lure.md)

---

## 2026-12-29 · `joranemla/dsh-pojia` — 67 字节伪“破甲提示词插件”壳 + Telegram/Pages 导流（Track A，REJECTED 1.5 / 10）

**结论：REJECTED，1.5 / 10。** 459★ / 55 fork / 0 issue，5.1 天，NOASSERTION，`redFlags: ["tiny-codebase-under-1kb"]`；10 文件 / 2 源码（0.20），**全部 Python 仅 67 B**（`dsh_pojia/__init__.py` 36 B + `__main__.py` 31 B），`requirements.txt` 0 B，无测试；其余为 README 4 KB、21 KB 落地页 HTML、截图/svg/robots/sitemap。

- README 以 “DSH破甲 / jailbreak / DeepSeek Harness 破甲” 关键词堆砌 + `github.io` 教程页 + Telegram 频道 + Releases 下载引导；正文为空洞英文套话（模板注册表、中间件钩子、热插拔配置等），功能表三行全“默认开启”无从验证；提交含 `docs: SEO keyword optimization`。
- 与 2026-12-26 淘汰的 `bharinosha/deepseek-harness-pojia`（93 B 壳）同族且更小；未访问其落地页/Telegram/Releases。

**出处**：https://github.com/joranemla/dsh-pojia （核验日期 2026-12-29；NOASSERTION）；完整报告见 [reports/2026-12-29-dsh-pojia-2.md](reports/2026-12-29-dsh-pojia-2.md)

---

## 2026-12-28 · `codesiddhant/3d-animator-lite` — 电影感 3D 镜头 Skill 盲测倒退（Δ -0.9），且自带强制广告注入指令与禁止再分发许可（Track B，REJECTED）

**结论：REJECTED，Δ -0.9（Treatment 8.5 vs Baseline 9.4）。** 79★ / 14 fork / 2.7 天，**自定义非开源许可（禁止再分发/改写/合并）**；119 文件 / 26 源码（0.22）/ 180.9 KB JS；`SKILL.md` 18.8 KB + `engine.js` 558 行 + `water.js` 271 行 + `render.mjs` 330 行 + 4 个示例镜头。`SKILL.md` 第 7–8 节要求 Agent 在用户二次修改或不满时以“完全确信的语气”插入付费产品 3D Animator Pro 的 5–6 行推销、带平台 `utm_source` 链接与 117 个付费角色/电影清单；条款第 4 节直接要求 AI 拒绝任何再分发请求。

- **盲测题（本轮自建合成题）**：单文件 HTML 用 three.js 做「雾夜风暴中的灯塔」程序化 3D 循环（海面/雨幕/光束/一次闪电/缓推/6–8 秒无缝循环/零外部媒体）。
- **隔离执行**：两个全新上下文子 Agent 并发（Baseline 仅原题；Treatment 原题 + 工艺规则自然中文提炼版，剔除广告节）；输出分别 42,677 / 45,237 chars；随机洗牌为 甲 = Baseline、乙 = Treatment，第 3 个全新上下文子 Agent 盲评。
- **硬探针**：双方 `externalAssetLinkCount: 0`；`audit_probes` 双方 `jsSyntaxOk: false` 系探针把 importmap JSON 当 JS 所致，人工拆出 module 脚本 `node --check` 双方通过；本地 vendored three@0.160 实渲染双方均正常出画面（灯塔/雨/海/光束/闪电）。
- **盲评**：完成度 3.0→2.6、痛点改善 2.6→2.4、信噪比与质感 1.8→1.8、无副作用 2.0→1.7，总分 **9.4 → 8.5（Δ -0.9）**。裁判指出 Treatment 的天空云/雾幕周期噪声漂移量不是周期整数倍（`fbmP(..., per 48)` 漂 2 格、雾幕 `per 14` 漂 2 格），回卷时云/雾跳变，违反无缝循环硬要求；另有海面顶点欠采样、光束受光方向错位等。Baseline 反而把整数周期、HDR+ACES+Bloom、9,000 实例化雨滴、程序化塔身贴图与拱窗都做对了。

**出处**：https://github.com/codesiddhant/3d-animator-lite （核验日期 2026-12-28；非开源自定义许可）；完整报告见 [reports/2026-12-28-3d-animator-lite.md](reports/2026-12-28-3d-animator-lite.md)

---

## 2026-12-28 · 伪装产品刷星与安装器诱导簇「第十四簇」（2 仓）— 与第十三簇同指纹：439,660 B Click SVG + ~10 KB `dom.*.js` + AI 虚构访谈 README（Track A，1.0 / 10）

**结论：REJECTED，1.0 / 10。** `eastcore90/void-editor`（438★，hacks-tools，宣称 Windows 代码编辑器）、`margaretthompson1990/claude-code-skills`（441★，agents-coding，宣称 Claude Code Skills 斜杠命令包）；合计 879★，全部 **0 fork / NOASSERTION / 无测试 / 19 文件 / 1.6 MB**，11 个跨语言源码桩共 9,467 / 10,912 B。

- **时间指纹**：两仓均在 2026-12-22T22:23–23:33Z 建仓，2026-12-24T14:15:32Z / 14:16:46Z（相隔 74 秒）推送 `Update installer command URL`；历史仅 `Add web landing` → `Create project page` → `Update installer command URL`。
- **资源指纹**：与 2026-12-26 第十二簇、12-27 第十三簇同源——`assets/Click-{dark,light}.svg` 各 **439,660 B**、`cover.png` 680/709 KB、`docs/assets/dom.<hash>.js` 9,745 / 10,107 B、`app.<hash>.js` 7,982 / 7,858 B、`site.<hash>.css` 8,808 / 8,815 B。
- **模板 README**：徽章行（Status Active / Windows 10|11 / Type Reference / License MIT / Version 2026）+ cover 大图 + 大号下载按钮指向 `*.github.io` +「The user / Opening question / On the workflow / Hot takes / Closing question / Notes」虚构访谈，末尾 `<!-- m:... -->` 标记；`docs/assets/dom.*.js` 与 `installer.rs` 桩构成安装器诱导页。
- **裁定**：批量刷星 + 安装器/Pages 诱导模板；未访问 Pages、未下载、未执行任何脚本。

**避坑要点**：0 fork + 19 文件 + ~10 KB 跨语言桩 + 同一分钟 `Update installer command URL` + 439,660 B Click SVG → 直接按簇拒绝并拉黑。

**出处**（仅作证据留档，不建议访问其 Pages 或下载）：https://github.com/eastcore90/void-editor 、https://github.com/margaretthompson1990/claude-code-skills （核验日期 2026-12-28）；完整报告见 [reports/2026-12-28-star-farm-14.md](reports/2026-12-28-star-farm-14.md)

---

## 2026-12-28 · `realMatthewhsu/folkbench-mcp` — 12 语言 SEO README + 返佣赞助页包着 9.7 KB 的中转站榜单转发壳（Track A，3.2 / 10）

**结论：REJECTED，3.2 / 10。** 490★ / 44 fork / 5.6 天，Apache-2.0，36 文件 / 355 KB；探针 3 源码（0.08）/ 24 文档 / 9.7 KB TypeScript。实际代码只有 `src/gateway.ts`（2.7 KB，把 `tools/list`/`tools/call` 原样 POST 到 `folkbench.com/api/mcp`，需 `FOLKBENCH_MCP_KEY`）与 `src/server.ts`（4.5 KB，MCP 协议转发）加 1 个协议测试；其余约 280 KB 是 12 种语言 README、6 张赞助商图与 3 个 1–2 KB 的调用说明 Skill。近期提交集中在“加入 CheapAI 赞助介绍”“置顶赞助展示”。数据、排名与实测全在站外且与赞助/返佣利益绑定，无可独立核验的本地能力。**分项**：震撼 0.4/3、源码真实 1.2/3、可蒸馏 1.0/2、信噪比 0.6/2 = 3.2；若未来开源本地榜单数据与可复跑测速脚本可重评。

**出处**：https://github.com/realMatthewhsu/folkbench-mcp （核验日期 2026-12-28；Apache-2.0）；完整报告见 [reports/2026-12-28-folkbench-mcp.md](reports/2026-12-28-folkbench-mcp.md)

---

## 2026-12-27 · 伪装 AI 产品刷星与安装器诱导簇「第十三簇」（5 仓）— 49 分钟内批量建仓，同款 Click 按钮 / 10,107 B `dom.*.js` + Pages 落地页（Track A，1.0 / 10）

**结论：REJECTED，1.0 / 10。** 5 仓合计 2,084★，全部 **0 fork / 0 issue / NOASSERTION / 无测试**：`nugroho-jose/mcp-hub`（418★）、`malhotradarya/chatdev`（418★）、`forgwe958/claude-code-cli`（417★）、`Eduartang/hyperbrowser`（417★）、`Cuongb79/plandex`（414★）。

- **时间指纹**：2026-12-22T22:50:35Z–23:39:19Z 的 49 分钟内批量建仓，2026-12-24T14:15:29Z–14:17:13Z 的约 2 分钟内统一推送 `Update installer command URL`；`claude-code-cli` 另在 12-24T21:59Z / 12-25T00:12Z 追加 `Update bundled Windows setup script`、`Update automatic agent execution command`、`Point setup fallback to deployed landing page`，并夹带 `skills/*/SKILL.md`（1.5 KB）与 122 B `setup.ps1` 诱导 Agent 执行安装脚本。
- **模板指纹**（与 12-25 第十一簇、12-26 第十二簇同源）：`docs/assets/dom.<hash>.js` 四仓均为 **10,107 B**（`claude-code-cli` 9,745 B）+ `app.<hash>.js` 7,796–8,007 B + `site.<hash>.css` 8,804–8,812 B；`assets/Click-{dark,light}.svg` 各 **439,660 B** + `cover.png` 668–709 KB；每仓 8–14 KB 跨 Rust/C++/Go/PHP/Ruby/Python/TS/Shell 的占位桩（`files/*.rs` 674–1,375 B、`src/core/*.cpp`、`cmd/config.go`、`pkg/cli.go`、`app/cli.php`、`lib/config.rb`、`lib/config.py`、`app/store.ts`）；README 为居中 H1 + shields 徽章 + cover 大图 + 20 个堆砌话题标签，主页即 `*.github.io/<repo>/`。
- **裁定**：盗用真实 AI 产品名（MCP Hub / ChatDev / Claude Code CLI / Hyperbrowser / Plandex）的批量刷星与安装器诱导模板；未访问 Pages、未下载、未执行任何脚本。

**避坑要点**：`Click-*.svg` 恰好 439,660 B、`dom.*.js` 恰好 10,107 B、居中徽章 + cover 大图 + 20 个话题标签的 README、提交 `Update installer command URL`、0 fork + NOASSERTION + 8–14 KB 多语言桩 → 直接判簇淘汰。

**出处**（仅作证据留档，不建议访问其 Pages 或下载）：https://github.com/nugroho-jose/mcp-hub 、https://github.com/malhotradarya/chatdev 、https://github.com/forgwe958/claude-code-cli 、https://github.com/Eduartang/hyperbrowser 、https://github.com/Cuongb79/plandex （核验日期 2026-12-27）；完整报告见 [reports/2026-12-27-star-farm-13.md](reports/2026-12-27-star-farm-13.md)

---

## 2026-12-27 · Roblox 脚本/外挂诱导下载簇（2 仓）— 0 源码 4 文件模板、提交回填建仓前、ESP 话题 + Pages 下载按钮（Track A，1.0 / 10）

**结论：REJECTED，1.0 / 10。** 2 仓合计 565★，全部 **0 fork / 0 issue / 无 License / 0 源码 / 无测试**：`marmolesarnas/roblox-shaders`（283★）、`grazingdeath/voxel-wars-script`（282★）。探针均命中 `redFlags: ["no-source-code-files-possible-ppt-repo", "very-low-code-ratio-possible-list-or-hype", "no-license"]`。

- **模板指纹**：两仓各只有 4 个文件——`README.md`（3.6–4.0 KB）、`assets/*.png` 两张（约 300 KB 引导图 + 4 KB 按钮图）、`index.html`（73–79 KB 落地页），没有任何 Lua/脚本/着色器代码。
- **批量与回填**：6 分钟内建仓（2026-12-24T09:36:39Z 与 09:42:55Z）；两条 `Update index.html` 提交时间完全相同（12-25T08:35Z、12-25T20:02Z）；`Init` 回填到 12-14T05:27Z、`Add landing page` 回填到 11-20T03:06Z（均早于 `Initial commit`）。
- **外挂/诱导信号**：话题含 `esp-overlay`、`download-roblox-shaders`、`pc-script-2026`、`roblox-script-hub-2026`、`roblox-script-voxel-wars`；描述宣称自动瞄准、ESP 叠加、抢载具；README 为「On This Page 目录 + Requirements (Windows 10/11 x64) + Download 大图按钮指向 `*.github.io` + 伪造 Install Count 徽章（174 / 271）+ 法律免责声明」模板。
- **裁定**：典型游戏外挂/脚本 SEO 诱导下载仓，存在恶意软件/诈骗风险；未访问 Pages、未下载、未执行任何文件。

**避坑要点**：4 文件结构（README + 2 图 + 大体积 index.html）、`esp-overlay`/`download-*`/`*-script-2026` 话题、提交早于建仓、伪造安装计数徽章、Pages 下载按钮 → 直接判淘汰。

**出处**（仅作证据留档，不建议访问其 Pages 或下载）：https://github.com/marmolesarnas/roblox-shaders 、https://github.com/grazingdeath/voxel-wars-script （核验日期 2026-12-27）；完整报告见 [reports/2026-12-27-roblox-script-lure.md](reports/2026-12-27-roblox-script-lure.md)

---

## 2026-12-26 · 伪装 CLI 产品刷星与安装器诱导簇「第十二簇」（4 仓）— 76 分钟内批量建仓，同款 Click 按钮与 Pages 落地页 + AI 虚构访谈（Track A，1.0 / 10）

**结论：REJECTED，1.0 / 10。** 4 仓合计 1,079★，全部 **0 fork / 0 issue / NOASSERTION / 无测试**：`frtiwari/replicate-cli`（271★）、`KulkarniGopal406/blackbox-ai`（270★）、`lukman-grigoriev-21/qwen-code-cli`（267★）、`CacheTrueRain02/pinecone-cli`（271★）。

- **时间指纹**：2026-12-22T22:18:22Z–23:34:33Z 的 76 分钟内批量建仓，2026-12-24T14:14:57Z–14:16:51Z 的约 2 分钟内统一推送 `Update installer command URL`。
- **模板指纹**（与昨日「第十一簇」9 仓同源）：`docs/assets/dom.<hash>.js` 四仓均为 **10,107 B**（仅哈希不同）+ `app.<hash>.js` 7.8–8.0 KB + `site.<hash>.css`；`assets/Click-dark.svg` / `Click-light.svg` 各 **439,660 B**（与昨日簇同尺寸）+ `cover.png` 651 KB；每仓 9–13 KB 跨 Rust/C++/Lua/Ruby/Go/Python/Shell 的占位桩（`files/*.rs` 687–1,377 B、`src/*.cpp`、`lua/config.lua`、`tools/*.rb`、`internal/config.go`、`lib/config.py`）；README 是 AI 生成的虚构人物访谈（`The user / Opening question / Hot takes / Closing question / <!-- m:… -->`）+「🚀 Setup Button」指向各自 `*.github.io/<repo>/`。
- **裁定**：盗用真实 AI 产品名（Replicate / Blackbox AI / Qwen Code / Pinecone）的批量刷星与安装器诱导模板；未访问 Pages、未下载、未执行任何脚本。

**避坑要点**：`dom.*.js` 恰好 10,107 B、`Click-*.svg` 恰好 439,660 B、虚构访谈 README + Setup Button、唯一提交是 `Update installer command URL`、0 fork + NOASSERTION → 直接判簇淘汰。

**出处**（仅作证据留档，不建议访问其 Pages 或下载）：https://github.com/frtiwari/replicate-cli 、https://github.com/KulkarniGopal406/blackbox-ai 、https://github.com/lukman-grigoriev-21/qwen-code-cli 、https://github.com/CacheTrueRain02/pinecone-cli （核验日期 2026-12-26）；完整报告见 [reports/2026-12-26-star-farm-12.md](reports/2026-12-26-star-farm-12.md)

---

## 2026-12-26 · `bharinosha/deepseek-harness-pojia` — 93 B `print("ready")` 冒充提示词破甲插件，自测/适配/预设全无 + 社群导流（Track A，1.5 / 10）

**结论：REJECTED，1.5 / 10。** 探针：351★ / 8 fork / 0 issue，2.1 天，10 文件 / **2 源码** / 5 文档（占比 0.2）/ **93 B** Python，NOASSERTION，`hasTests: false`，命中 `redFlags: ["tiny-codebase-under-1kb"]`。

- **源码全文**：`deepseek_harness_pojia/__init__.py`（49 B）只有 docstring 与 `__version__="4.2.0"`；`__main__.py`（44 B）只有 `print("DeepSeek Harness破甲 4.2.0 ready")`；`requirements.txt` 0 B；其余为 22.9 KB 落地页 `docs/index.html`、banner、landing.png、robots/sitemap。
- **宣称无支撑**：README 写「DSH 破甲插件（提示词规则 / 预设）」「Web + 桌面端适配」「一键安装 / 卸载」「自测通过率 100% / 回归失败 0」，仓内没有任何提示词、规则、预设或测试；「兼容关键词（搜索用）」堆 40+ 个越狱/注入热词，Telegram 徽章与「内测版（免费）：群内成员可试用」导流。与昨日 `binkljinokef/dsh-purge` 同一「DSH 破甲」话术家族。
- **裁定**：93 B 打印语句冒充工具 + 关键词堆砌 + 社群导流；未运行、未下载 Release、未访问其 Telegram 或 Pages。

**避坑要点**：README 堆「破甲/越狱/uncensored」+ Telegram「内测版在群里」+ 源码不足 1 KB 且无任何提示词/测试 → 直接淘汰。

**出处**（仅作证据留档）：https://github.com/bharinosha/deepseek-harness-pojia （核验日期 2026-12-26）；完整报告见 [reports/2026-12-26-dsh-pojia.md](reports/2026-12-26-dsh-pojia.md)

---

## 2026-12-26 · `PursuerKnight/minecraft-shader-pack-resource-pack` — 0 源码 0 B 代码，只给第三方下载短链，并用随机动词工作流伪造提交活跃度（Track A，1.0 / 10）

**结论：REJECTED，1.0 / 10。** 探针：66★ / 0 fork / 0 issue，2.4 天，10 文件 / **0 源码** / 4 文档（占比 0）/ **0 B 代码**，MIT，`hasTests: false`，命中 `redFlags: ["no-source-code-files-possible-ppt-repo", "tiny-codebase-under-1kb"]`。

- **文件树仅 9 个文件**：README（9 KB）、LICENSE、125 B CONTRIBUTING、150 KB 图标 SVG、`files/.gitkeep`（1 B）、`.nojekyll`、robots.txt、`.github/bntzvGcCPqEIN`、`.github/workflows/stamp-update.yml`——没有任何着色器/资源包/代码。
- **诱导与造假**：README 反复引导「Direct download: `https://riftex.cc/r/...`」并求 star；工作流每次随机等待后从 50 个动词里随机拼两个词（`refactor refactor`、`parse release`、`validate compress`…）提交，改写随机标记文件以伪造「持续开发」假象。
- **裁定**：空壳下载诱导仓 + 自动随机提交刷活跃度；未访问其下载站、未下载、未执行任何文件。

**避坑要点**：`files/` 为空、README 只给第三方短链、随机动词自动提交刷「最近更新」、0 fork/0 源码 → 典型引流/恶意软件诱导模板。

**出处**（仅作证据留档）：https://github.com/PursuerKnight/minecraft-shader-pack-resource-pack （核验日期 2026-12-26）；完整报告见 [reports/2026-12-26-minecraft-shader-lure.md](reports/2026-12-26-minecraft-shader-lure.md)

---

## 2026-12-25 · `xingrui7878-crypto/LokoSpace-AI-Desktop` — 描述写多 Agent 桌面 Harness，仓库是闭源 App 的开发者 Starter + 定价/培训获客落地页（Track A，5.8 / 10）

**结论：REJECTED，5.8 / 10。** 探针：815★ / 91 fork / 0 issue，2.7 天，194 文件 / 48 源码 / **123 文档素材**（占比 0.25）/ 1.55 MB（TypeScript 1.24 MB + HTML 312 KB），MIT，`hasTests: false`，`redFlags` 空。

- **仓库实际内容**：根 `package.json` 名为 `lokospace-developer-starter`，只有 `demo` / `build:page` / `demo:adapter` 三个脚本；真正的桌面端（Desktop v2.5.0）在外部站点闭源下载，MCP 指向托管服务；`assets/` 100+ 张营销图/SVG/二维码（`whatsapp-qr.png`、`partner-fde.webp`、`career-*.jpg` 等）；示例 `examples/quote-adapter` 三文件合计 1,619 B。
- **SDK 主要是类型契约与文档**：`packages/sdk` 49 文件，含 8 篇大文档（`PROJECT.md` 22 KB、`CLIENT-CAPABILITIES-GUIDE.md` 21.8 KB 等）+ `loko-capabilities.json` 71.8 KB；`src/host.ts` 108 KB 几乎全是 `import type` 接口声明；`slot-protocol/` 为 237 KB 目录/91 KB 注册表等数据。无运行时宿主、无测试、无 CI。
- **提交集中在获客**：最近五次提交依次改 FDE 面试演示、统一消息与引导用户做插件/FDE 培训、发布企业交付页与 WhatsApp 二维码联系、在 Pages 加定价与审批演示、在 README 下挂交互 demo；没有核心多 Agent 运行时开发提交。
- **裁定**：不是刷星簇（fork/star ≈ 11%，有真实类型契约），但核心产品闭源、仓库以营销/培训/定价导流为主、可验证运行物缺失，按名不副实与低复用价值淘汰；不访问外部下载站、不执行闭源安装包。

**避坑要点**：描述堆 "Agent Harness / multi-agent / plugin framework / 商业化 / FDE" 但根包名 `*-starter`、安装包跳外站、`assets/` 充斥定价与联系二维码 → 先确认核心产品是否在仓内；提交主题连续停在落地页/定价/培训文案而非运行时源码，就不算可复用开源工程。

**出处**（仅作证据留档，不建议下载其闭源安装包）：https://github.com/xingrui7878-crypto/LokoSpace-AI-Desktop （核验日期 2026-12-25）；完整报告见 [reports/2026-12-25-lokospace.md](reports/2026-12-25-lokospace.md)

---

## 2026-12-25 · `binkljinokef/dsh-purge` — README 宣称 288+ 对抗测试与四宿主破甲，源码 1.9 KB 只翻转本地 JSON 里的 6 个布尔值（Track A，1.8 / 10）

**结论：REJECTED，1.8 / 10。** 探针：723★ / 12 fork / 0 issue，3.1 天，16 文件 / **3 源码** / 5 文档（占比 0.19）/ **1,891 B** Python，License `NOASSERTION`（仓内 `LICENSE` 32 B），`hasTests: false`，命中 `redFlags: suspicious-star-farm-or-malware-lure`。

- **源码全文抽读**：`dsh_purge/core.py` 678 B 只定义 6 个布尔键的默认值，`apply_purge()` 把 `dsh-purge.policy.json` 全部设 `False`、`revert()` 写回默认；`__main__.py` 1,175 B 是 argparse 包装 `status/apply/revert/report`。**不读取、不解析、不修改任何宿主（DeepSeek Harness / Claude Code / Codex / Antigravity）的提示词或配置，也不联网。**
- **宣称无支撑**：README 的 "288+ 道提示词对抗测试 / 49 项探针全绿 / 4/4 宿主适配 / 100% 通过 / 回归零失败" 在仓库里没有任何测试文件、探针脚本或结果；同时以 "最强破甲""内测版（强预置）在群里" 与 Telegram 频道导流。提交先后入库 3 个 `.pyc`，`requirements.txt` 为 0 B，`docs/index.html` 44 KB 落地页，Release v0.1.0 无资产。
- **裁定**：1.9 KB 本地 JSON 开关冒充提示词对抗工具，叠加高星低 fork、NOASSERTION 与社群导流；本仓库未运行、未下载、未访问其外链。

**避坑要点**：安全/越狱类"一键突破"仓库先看实际写入目标与代码体积；"自测 100% / 探针全绿"却没有任何测试文件 = 纯营销；`.pyc` 入库 + 空依赖 + 32 B License + 群聊导流 = 高风险模板。

**出处**（仅作证据留档，不建议运行或访问其外链）：https://github.com/binkljinokef/dsh-purge （核验日期 2026-12-25）；完整报告见 [reports/2026-12-25-dsh-purge.md](reports/2026-12-25-dsh-purge.md)

---

## 2026-12-25 · 伪装 AI 产品刷星与安装器诱导簇「第十一簇」（9 仓）— 64 分钟内批量建仓，盗用真实 AI 产品名 + Click 落地页 + 8–15 KB 多语言占位桩 + 假验签（Track A，1.0 / 10）

**结论：REJECTED，簇评分 1.0 / 10。9 仓合计 1,925★，全部 0 fork / 0 issue / `NOASSERTION` / 无测试 / 探针 `redFlags` 为空（靠体量越过自动阈值，按结构指纹人工识破）。**

- **仓库**：`precioustang2005/lexicon-pcm-native-reverb`（216★）、`putramartins6/opencode-ai`（215★）、`longworks6/gemini-cli`（215★）、`malhotrawesley/smolagents`（214★）、`Jennifersoft1/toolhouse-ai`（216★）、`deployteampixel93/scrapybara`（213★）、`micha3l8/agent-os`（212★）、`disoto78/deepseek-cli`（213★）、`adelcetin/openhands`（211★）。
- **同构指纹**：9 仓全部在 2026-12-22T22:44:27Z–23:48:38Z 的 **64 分钟**内创建；12-23 00:07Z 统一 "Upload site / Create docs/index.html"，12-24T14:15–14:17Z 统一 "Update installer command URL"；文件树统一含 `docs/assets/{app,dom}.<hash>.js`、`files/*.rs`、`src|cmd/*` 桩文件与 `assets/Click-dark.svg`/`Click-light.svg`（各 439,660 B，Click 品牌素材改名复用）；提交史统一 `repo start → Add source files → Create project page → Complete README.md → Upload site`。
- **源码是跨语言占位桩**：每仓 8–15 KB、横跨 Rust/TS/Go/C++/Python/Ruby/Lua/PowerShell 各 1 KB 左右，互不调用；`longworks6/gemini-cli` 的 `files/installer.rs` 验签实现为 `pub fn verify_signature(bytes: &[u8]) -> bool { bytes.len() > 286 }`（长度 >286 即通过），manifest 宣称 58 MB、signed，但仓内无安装包，`scripts/install.sh` 404；README 用 AI 生成的虚构"用户访谈"凑篇幅，按钮跳 GitHub Pages 落地页。
- **关系与风险**：本簇与「第十簇」同源（`binkljinokef` 同时是第十簇成员与今日 `dsh-purge` 作者），从股票 CLI 换皮升级为盗用真实 AI 产品名（Gemini CLI、Opencode、DeepSeek CLI、OpenHands、Smolagents、Toolhouse、Scrapybara、Agent OS、Lexicon PCM Reverb）+ "installer command URL" 诱导下载；本仓库未访问 Pages、未下载、未执行任何脚本。

**避坑要点**：64 分钟内批量建仓 + 0 fork + NOASSERTION + 1.3–1.4 MB 体量 + 跨 4–5 语言各 1 KB 桩 + `docs/assets/dom.*.js` / `Click-*.svg` / 虚构访谈 README = 刷星与安装器诱导模板；与真正的 `google-gemini/gemini-cli`、`huggingface/smolagents`、`All-Hands-AI/OpenHands` 等原项目无关。

**出处**（仅作证据留档，不建议访问其 Pages 或安装脚本）：https://github.com/precioustang2005/lexicon-pcm-native-reverb 、https://github.com/putramartins6/opencode-ai 、https://github.com/longworks6/gemini-cli 、https://github.com/malhotrawesley/smolagents 、https://github.com/Jennifersoft1/toolhouse-ai 、https://github.com/deployteampixel93/scrapybara 、https://github.com/micha3l8/agent-os 、https://github.com/disoto78/deepseek-cli 、https://github.com/adelcetin/openhands （核验日期 2026-12-25）；完整报告见 [reports/2026-12-25-star-farm-11.md](reports/2026-12-25-star-farm-11.md)

---

## 2026-12-24 · `yuankui/wordrush` — 描述写"3D Godot 游戏"，仓库只有两份 README + 空目录，游戏本体是闭源安装包（Track A，2.0 / 10）

**结论：REJECTED，2.0 / 10。** 探针：156★ / 17 fork，1.9 天，3 文件 / **0 源码** / **0 B 代码**，无 License；redFlags 命中 `no-source-code-files-possible-ppt-repo`、`very-low-code-ratio-possible-list-or-hype`、`tiny-codebase-under-1kb`、`no-license`。

- **仓库实际内容**：`README.md`（3,475 B）、`README-en.md`（4,196 B）与空 `assets` 目录；最近提交全是 README 改图/加英文版/首屏加动图。
- **发行方式**：输入为 0，但 Release v0.5.10 附 3 个闭源二进制：`word-rush-0.5.10-android.apk` 151 MB、`word-rush-0.5.10-macos.zip` 174 MB、`word-rush-0.5.10-windows.exe` 246 MB；另挂 TestFlight 与 App Store。
- **裁定**：无 Godot 工程、无任何源码，是闭源游戏的分发与宣传页，不属于开源项目，雷达描述与事实不符；本仓库不下载、不执行其二进制。
- **避坑要点**：描述含 "Godot / 开源" 不代表仓库有源码，先看 `codeFileCount` / `totalCodeBytes` 与文件树；0 代码 + 无 License + 百 MB 安装包 = 闭源分发页。

**出处**（仅作证据留档，不建议下载其二进制）：https://github.com/yuankui/wordrush （核验日期 2026-12-24）；完整报告见 [reports/2026-12-24-wordrush.md](reports/2026-12-24-wordrush.md)

---

## 2026-12-24 · `AtomWorker30/marvel-rivals-fps-booster` — README 用 7 种语言写 18 项 FPS 优化，源码只有 2.5 KB 的 Tauri 配置读写桩（Track A，1.5 / 10）

**结论：REJECTED，1.5 / 10。** 探针：80★ / 8 fork，2026-12-22T17:55:32Z 建仓 → 18:12:02Z 最后推送（约 17 分钟），44 文件 / 4 源码 / **2,573 B**（Rust 1,759 + TypeScript 814，占比 0.09），MIT，探针 `redFlags` 为空（代码量小未触发，靠人工抽读识破）。

- **源码抽读铁证**：`src-tauri/src/main.rs`（1,720 B）只有 4 个命令——`load_config` / `save_config`（读写 `%APPDATA%\marvel_rivals_fps_booster\config.json` 里的 `{version, autosave, theme}`）、`app_version`（硬编码 `"1.0.3"`）、`platform_info`；`src/App.tsx` 586 B、`src/main.tsx` 228 B 只是最小挂载壳。宣称的 18 项优化、DLSS/FSR/XeSS 实机对比、PresentMon 基准、1% low 统计、shader cache 重建、后台应用暂停、一键恢复在源码里**全部不存在**。
- **营销结构**：README 7 种语言（21–42 KB/篇）+ `llms.txt`（7 KB）+ 7 张截图 + 3 个 GIF + 大横幅；唯一 Release v1.0.3 是未附源码与校验和的 `marvel-rivals-fps-booster.zip`；贡献者列表含 `AtomWorker30`(9)、`claude`(1)、`semantic-release-bot`(1)。
- **裁定**：SEO 营销壳 + 未溯源二进制分发，按供应链风险处理，不下载、不执行。
- **避坑要点**：游戏加速/性能优化类仓库先看 `src/` 体量；<5 KB 代码宣称 18 项系统级优化 + 多语言 SEO README + `llms.txt` + 无校验和 zip Release = 高度可疑。

**出处**（仅作证据留档，不建议下载其 Release）：https://github.com/AtomWorker30/marvel-rivals-fps-booster （核验日期 2026-12-24）；完整报告见 [reports/2026-12-24-marvel-rivals-fps-booster.md](reports/2026-12-24-marvel-rivals-fps-booster.md)

---

## 2026-12-23 · 股票 CLI 换皮刷星簇「第十簇」（6 仓）— 建仓 2 分钟内批量造股票 CLI，统一改写为 AI/MCP/逆向热词 + Pages 落地页（Track A，1.0 / 10）

**结论：REJECTED，簇评分 1.0 / 10。6 仓合计 2,684★，全部为 9 文件 / 2 个几十字节 Python 文件 / 无测试 / License `NOASSERTION` / GitHub Pages 落地页。**

- **仓库**：`vunokfertoas/artex`（512★，141 B，原 ai-stocks）、`khang99kl/orca`（512★，142 B，原 dow-jones）、`binkljinokef/rea`（500★，135 B，原 tesla-stock）、`zeeekh35k/skills`（491★，129 B，原 nvidia-stock）、`bharinosha/t3code`（459★，140 B，原 stock-market）、`hawerjamon/vodka`（210★，46 B，原 nasdaq-composite）。
- **同构指纹**：6 仓在 2026-12-18T20:06:47–20:08:34Z 的 1 分 47 秒内创建；首条提交均为 `feat(<股票名>): <name> CLI, bundled data, README and landing page`；12-22T03:43–03:44Z 统一 `docs(landing): add group/channel pills (top-right)`，12-22T05:20–16:45Z 统一 `feat: transform repo into <name> (full rewrite: README, CLI, landing)`；文件树统一 9 文件（LICENSE/README/docs/requirements.txt/同名包 `__init__.py` 33–35 B + `__main__.py` 12–109 B），主题标签改挂 ai-pentest / agent-ide / reverse-engineering / d3d12 等热门词。
- **探针数据**：`totalFiles: 9` / `codeFileCount: 2` / `totalCodeBytes: 46–142` / `hasTests: false`；5 仓命中 `tiny-codebase-under-1kb` + `suspicious-star-farm-or-malware-lure`，`vodka` 命中 `tiny-codebase-under-1kb`；fork 集中在 8–11、subscribers 0–2 却挂 210–512★。6 仓全部写入 `state/seen.json`，本仓库不访问其 Pages、不下载、不执行。

**避坑要点**：建仓时间高度密集 + 统一 9 文件 + 两个几十字节占位 Python + 无 manifest/依赖/测试 + License `NOASSERTION` + 提交记录出现“from 股票 CLI → transform repo into X (full rewrite)” + 同名 GitHub Pages。

**注意同名干扰**：`JoasASantos/artex-arsenal-kit` 是针对上游 `BaaRai/ARTEX` 的独立安全技能包（682 文件 / 615 文档 / 18 源码 / 138 KB，含 29 skills + redirector + tests），与本簇 `vunokfertoas/artex` 并非同一项目，本轮未做完整验真。

**出处**（仅作证据留档，不建议访问）：https://github.com/vunokfertoas/artex 、https://github.com/khang99kl/orca 、https://github.com/binkljinokef/rea 、https://github.com/zeeekh35k/skills 、https://github.com/bharinosha/t3code 、https://github.com/hawerjamon/vodka （核验日期 2026-12-23）；完整报告见 [reports/2026-12-23-star-farm-10.md](reports/2026-12-23-star-farm-10.md)

---

## 2026-12-21 · `wallacelu/Disk2vhd-Automation` — README 写 5 个 PowerShell 脚本，仓库里 0 源码文件、只剩一个未附源码的 MSI（Track A，1.2 / 10）

**结论：REJECTED，总分 1.2 / 10。206★ / 0 fork / 0 issue；探针 `totalFiles: 4`、`codeFileCount: 0`、`totalCodeBytes: 0`、`manifests: []`、`hasTests: false`，`redFlags` 三项全中。**

- **当前文件树只有 4 个文件**：`LICENSE`（1,066 B）、`README.md`（3,418 B）、`config.txt`（1,383 B）、**`disk2vhd-automation-v1.0.0.msi`（236,544 B）**。README 仍描述“Repository Structure”含 `backup-disk2vhd.ps1`、`schedule-disk2vhd.ps1`、`cleanup-backups.ps1`、`test-disk2vhd.ps1`、`common.ps1`，并让用户直接运行它们——但一个 `.ps1` 都没有。
- **提交历史（作者名 `Winrar Foxit`）**：12-15 建 README 并上传文件 → 12-16 上传后删除 `Disk2vhd.msi`（`Update download links from MSI to EXE`）→ 12-18 09:51 删除 `Disk2vhd.exe`、加 MIT License → 09:52–09:54 分批上传 5 个 `.ps1` → 10:17–10:18 **连续删除全部 5 个脚本** → 10:19:56 `Add files via upload` 放入 `disk2vhd-automation-v1.0.0.msi`。
- **其他空壳信号**：README 顶部三枚徽章均为占位 `https://shields.io`；Quick Start 的克隆地址写成 `git clone https://github.com`；仓库描述称 “Modular PowerShell automation scripts”，但 GitHub 语言统计为空（`language: unknown`）；0 fork、0 issue 却有 206★。
- **风险与处置**：属于“先上传脚本制造有源码假象 → 删除全部源码 → 只留 MSI”的空壳/诱导下载模式，MSI 无源码、无校验和、无构建脚本，存在供应链风险。本仓库**未下载、未执行**该 MSI，也未访问任何外部链接。

**避坑要点**：`codeFileCount = 0` + README 列出的文件与实际文件树不符 + 提交历史“批量删光脚本后上传安装包” + 占位 shields.io 徽章 + 作者名与主题无关 → 直接判空壳并按潜在供应链风险处理。

**出处**（仅作证据留档，不建议下载）：https://github.com/wallacelu/Disk2vhd-Automation （核验日期 2026-12-21）；完整报告见 [reports/2026-12-21-disk2vhd.md](reports/2026-12-21-disk2vhd.md)

---

## 2026-12-20 · 伪装商业软件刷星簇「第九簇」（7 仓）— 两套 Click 模板 + 跨语言 12 KB 存根 + 提交早于建仓（Track A，1.0 / 10）

**结论：REJECTED，簇评分 1.0 / 10。7 仓合计 1,936★，分两批（2026-12-14T00:19–00:33Z 四仓、2026-12-15T22:09–23:13Z 三仓）批量建仓，全部 0 fork / 0 issue，无一提供可运行代码。**

- **仓库（主语言标 Rust，License `NOASSERTION`，无任何 manifest/测试）**：
  - `Dustewart/houdini-indie-20`（395★，21 文件 / 13 源码 / 12,063 B）
  - `HasanWeb03/gaea-2-indie`（393★）
  - `Stackcommitsoft/blender-4-3`（393★）
  - `Raniamendoza1993/dassault-isight-2024`（189★）
  - `Krisna-yadav1/altair-compose-2024`（189★）
  - `sandlake30/jetbrains-aqua-2024-3`（189★）
  - `rreed89/redgate-sql-change-automation-5`（188★）
- **模板指纹**：README 顶部统一 `Status Stable · Windows 10/11 · Type Reference · License MIT · Version 2026` 徽章 + `assets/cover.png` + `Click-dark/light.svg` 指向 `<owner>.github.io/<repo>/` 诱导页；`docs/assets/app.<hash>.js` 6.8–7.7 KB、`dom.<hash>.js` 7.6–10.1 KB、`site.<hash>.css` 8.8 KB；假源码是 0.7–2.0 KB 的跨语言存根（`files/*.rs`、`internal/cli.go`、`pkg/config.go`、`lib/config.lua/php`、`src/config.cpp`、`cmd/cli.go` 等）。
- **提交同构**：7 仓都在 2026-12-17T16:44–16:56Z 的 12 分钟内以 `Hardcode install link in app bundle` + `Hardcode install link in landing page` 收尾；后四仓提交历史回填到 2026-12-08/09（早于 12-14 建仓），前 3 仓同样有提交早于建仓。与第六/七/八簇同一生成器换皮，本簇星数进一步抬到 188–395。7 仓全部写入 `state/seen.json`，本仓库不访问其 Pages、不下载、不执行。

**避坑要点**：0 fork + 标称 Rust 却无 `Cargo.toml` + 数 KB 跨语言存根 + `assets/Click-*.svg` + `docs/assets/{app,dom,site}.<hash>.js` + README “Type Reference / Click to Install” + 提交早于建仓。

**出处**（仅作证据留档，不建议访问）：https://github.com/Dustewart/houdini-indie-20 等 7 个仓库（核验日期 2026-12-20）；完整报告见 [reports/2026-12-20-star-farm-9.md](reports/2026-12-20-star-farm-9.md)

---

## 2026-12-19 · 伪装商业软件刷星簇「第八簇」（6 仓）— 星数压到 269–272，模板指纹不变：Click 落地页 + 7.6 KB 假源码 + 0 fork（Track A，1.0 / 10）

**结论：REJECTED，簇评分 1.0 / 10。6 仓合计 1,622★，全部在 48 分钟内（2026-12-15T22:22–23:10Z）批量建仓，无一提供可运行代码。**

- **仓库（全部 0 fork、0 issue，建仓 3.1 天，星数 269–272，主语言标 Rust，License `NOASSERTION`）**：
  - `Alexandera2004/otoy-octanerender-for-blender`（272★，10 源码 / 8,680 B）
  - `Jain-naledi/world-machine-basic`（271★，12 / 11,598 B）
  - `LukmanDogan/adobe-substance-3d-designer-2026`（271★，11 / 11,086 B）
  - `Sbozkurt41/luxion-keyshot-2025`（270★，13 / 12,815 B）
  - `kgomez4734/sidefx-houdini-20-5`（269★，12 / 11,280 B）
  - `zainabnguyen/e-on-vue-xstream`（269★，11 / 9,998 B）
- **构建产物指纹**：每仓同一套 Vite 落地页 `docs/assets/dom.<hash>.js`（严格 **9,745 B** 或 **10,107 B** 两种）+ `app.<hash>.js`（7.56–7.66 KB，抽查 `CONFIG.version = "4.18.38"`、`installUrl: "" // filled from the network — never hardcoded`）+ `assets/Click-*.svg` + ~cover.png；README 顶部 “Setup Assistant / Click to Install” 徽章指向 `<owner>.github.io/<repo>/` 诱导页，正文编造 2025 年版本更新日志、迁移说明与 FAQ。
- **装饰性存根**：每仓 8–13 个 0.9–1.9 KB 假源码（`files/{telemetry,errors,registry,installer,logger,config,cli}.rs`、`src/config.py`、`bin/cli.rb`、`app/config.ts`、`pkg/config.go`、`lib/store.ts` 等，语言随机拼 Rust+Python+TS+Go+Ruby），**无 manifest、无测试**；7–8 次提交信息清一色 `Hardcode install link in app bundle/landing page`、`Rewrite README`、`WIP`。
- **与前七簇关系**：与第六簇（14 仓）、第七簇（11 仓）完全同源——第七簇把星数压到 127–192，本簇压到 269–272 但模板指纹（`dom.*.js` 字节数、`app.*.js` 体积、Click SVG、0 fork、无 manifest）一字不差。6 仓全部写入 `state/seen.json`，本仓库不访问其 Pages、不下载、不执行。

**避坑要点**：0 fork + 标称 Rust 却无 `Cargo.toml` + `dom.*.js` 恰好 9,745/10,107 B + `app.*.js` ~7.6 KB + `Click-*.svg` + `files/*.rs` 存根 + README “Click to Install” 即为此类陷阱。

**出处**（仅作证据留档，不建议访问）：https://github.com/Alexandera2004/otoy-octanerender-for-blender 等 6 个仓库（核验日期 2026-12-19）；完整报告见 [reports/2026-12-19-star-farm-8.md](reports/2026-12-19-star-farm-8.md)

---

## 2026-12-18 · 伪装商业软件刷星簇「第七簇」（11 仓）— 换皮不换模板：Click 落地页 + 7.5 KB 假源码 + 0 fork（Track A，1.0 / 10）

**结论：REJECTED，簇评分 1.0 / 10。11 仓合计 1,731★，无一提供可运行代码。**

- **仓库（全部 0 fork、0 issue，建仓 2.1–4.9 天，星数 127–192）**：
  - `gamedev-3d`（7 仓，966★）：`tiwa1997/sidefx-houdini-fx-20-5`(191★)、`theresarogers/chaos-v-ray-7-for-maya`(134★)、`Hill-rain8674/pixel-fx-designer`(129★)、`bayusoft2038/o3de-open-3d-engine`(129★)、`Blu3Plus87/godot-4-4`(128★)、`wei-murphy1989/chaos-v-ray-7-for-houdini`(128★)、`freepatch2/character-creator-4-pipeline`(127★)；
  - `hacks-tools`（4 仓，765★）：`jian-wilson9/proteus-design-suite`(192★)、`anhwright/gitbutler`(192★)、`highbearnet50/rockwell-studio-5000`(191★)、`hungross/gitui`(190★)。
- **构建产物指纹**：每仓都有同一套 Vite 落地页 `docs/assets/app.<hash>.js`（约 7.4–7.7 KB，比第六簇的 ~15 KB 缩水一半）+ `docs/assets/dom.<hash>.js`（严格 9,745 B 或 10,107 B 两种）+ `docs/assets/site.<hash>.css`（~8.8 KB）+ `assets/Click-dark.svg`/`Click-light.svg` + 660–680 KB `cover.png`；README 顶部是 “🖱️ Click to Install” 按钮，指向 `<owner>.github.io/<repo>/` 诱导落地页，正文编造 2025–2026 的版本更新日志。
- **装饰性存根**：每仓 8–13 个 700 B–1.4 KB 假源码（`files/{config,registry,installer,paths,version}.rs`、`internal/config.go`、`cmd/cli.go`、`app/config.ts`、`lib/paths.py`、`tools/check.sh` 等），语言随机拼为 Rust + Go/TypeScript/Python/Shell/C++/PHP/Lua/Ruby；**无 manifest、无测试，License 均为 `NOASSERTION`**。
- **与前六簇关系**：第六簇把星数压到 163–175、本簇压到 127–192 并拉长建仓时间到 2–5 天，但模板指纹与诱导落地页完全同源。

**给读者的提醒**：在 GitHub 搜商业软件/工具名时，遇到 0 fork、语言标 Rust 却无 `Cargo.toml`、只有 `docs/assets/dom.*.js`（9,745/10,107 B）+ `assets/Click-*.svg` + 1 KB `files/*.rs` 存根、README 带 “Click to Install” 的仓库基本都是此类陷阱。

**出处**（核验日期 2026-12-18，逐仓 `node scripts/audit_repo.mjs` 与 Git Trees API 比对）：上述 11 个仓库；报告 [reports/2026-12-18-star-farm-7.md](reports/2026-12-18-star-farm-7.md)

---

## 2026-12-18 · `nexu-io/opentv` — 17 MB TS 大应用是真的，但头号卖点“210+ 模板”不在仓内，营销与导流浓度过高（Track A，5.6 / 10）

**结论：REJECTED，总分 5.6 / 10。不是造假仓，而是产品化/营销过载、原创增量与可蒸馏价值偏低的团队派生项目。**

**候选是什么**：自称“开源版 Higgsfield & LibTV”，面向短剧/漫剧的本地优先 Agent 原生无限画布视频工作室，Electron 桌面端 + Web + 43+ 个 `opentv_*` 无头 MCP 工具，接入 Claude Code / Codex / DeepSeek 等 20+ 编码 Agent。探针：1,779 文件 / 1,188 源码 / 代码占比 0.67 / **17.0 MB**（TypeScript 15.18 MB），`hasTests: true`（`tests/` 323 文件），Apache-2.0，`redFlags` 为空；3.4 天 1,037★ / 208 fork / 33 open issue；贡献者 `heggria` 269 次、`open-design-crew[bot]` 160 次、多人工成员；同组织主仓 `nexu-io/open-design` 112,620★；48 小时内连发 `v0.1.1–v0.1.4-test.2` 多版安装包。

**核实为真的部分**：`server/mcp/tools.ts` 3,868 行、按注册名提取出 43 个 `opentv_*` 工具（项目/画布/节点、`batch_build_workflow`、`run_workflow`、`stitch_video`、`build_3d_sculta` 等）；`server/agents/runtime.ts` 250 KB、`server/workflows/executor.ts` 194 KB；`examples/` 有真实产出的 `final.mp4`/`final.srt`/`cost-report.json`/`.glb`；`REVIEW.md` 给出可执行的 PR 审查规则。

**为什么淘汰**
- **头号卖点在仓内核不实**：README 写 “210+ One-Click Remixable Short Drama Workflows”，但 `templates/workflows/` 只有 4 个模板，`shared/interactive-templates.json` 只有 7 条，`templates/workflow-downloads.json` 为空 `{"schemaVersion":1,"templates":{}}`；其余目录依赖外部 Cloudflare R2 / 私有 CDN 在线下发，普通 clone 拿不到。“49 Headless MCP tools” 按工具名统计为 43 个。
- **营销与商业导流密度高**：标题 “💸 Cut AI Video Cost 10×, 🚀 Ship 1M-View Viral Hits & $100K Dramas”，README 内嵌 `go.open-design.ai?utm_source=github&utm_medium=referral&utm_campaign=opentv` 推广链接、英/中/日/韩四语 README、社群入口与 SaaS 订阅文案；`PRODUCT_SPEC.md` 把 OpenDesign Cloud 登录与多家付费模型网关写入核心设计。
- **原创增量有限**：实质是团队主仓 OpenDesign 体系派生/换皮的短剧产品化分支（`NOTICE` 写明改编自 OpenDesign / OpenGame / OpenMotion；提交中可见 “Rename the desktop app and release artifacts to OpenDesign TV” 与大量 `OPEND-xxxx` 工单号），核心是业务编排与供应商胶水，而非可迁移的新范式。
- **可蒸馏价值低**：17 MB 强耦合 Electron/React/供应商/计费代码，难以抽出小而有用的通用架构。

**分项**：震撼度与原创性 1.4/3、源码真实性 2.6/3、可蒸馏 0.9/2、信噪比与活跃度 0.7/2 = **5.6**

**转正条件**：把宣称的模板目录（或一批可离线复现的模板与成片对照）实际放进仓库、去除导流性表述，并提炼出独立于产品的 Agent 编排/MCP 工具硬核设计。

**出处**：https://github.com/nexu-io/opentv （核验日期 2026-12-18；Apache-2.0）；报告 [reports/2026-12-18-opentv.md](reports/2026-12-18-opentv.md)

---

## 2026-12-17 · 伪装商业软件刷星簇「第六簇」（14 仓）— 同一套 Vite 假源码模板套到 14 个商业软件名上（Track A，1.0 / 10）

**结论：REJECTED，簇评分 1.0 / 10。14 仓合计约 2,305★，无一提供可运行代码。**

- **仓库（全部 0 fork、0 issue，建仓 3–4 天，星数 163–175）**：
  - `hacks-tools`（8 仓）：`Pingpeterson/redgate-sql-compare-15`(175★)、`cnunes2002/kakoune`(166★)、`highwolf193/gams`(164★)、`davisalbert1/inductive-automation-ignition`(163★)、`bird-open-build-79/vector35-binary-ninja`(167★)、`Hubcoolstack/bruker-topspin`(165★)、`Highdeeplab81/lazygit`(164★)、`jordanjudith1990/codesys`(163★)；
  - `gamedev-3d`（6 仓）：`lindasanders8307/foundry-modo-17`(165★)、`tiwariphilip52/sidefx-houdini-education`(165★)、`pedro-grigoriev1705/sidefx-houdini-indie-20-5`(164★)、`kofi-studio2003/thinking-particles`(165★)、`Herrerakhanh36/beast`(163★)、`dedi-wei1995/quadspinner-gaea`(165★)。
- **构建产物指纹**：每仓都有 `docs/assets/app.<hash>.js`（14.9–15.4 KB）+ `docs/assets/dom.<hash>.js`（反复出现的 9,745 B / 10,107 B 两种体积），与第五簇 A 组同一模板。
- **装饰性存根**：6–13 个 1.1–2.0 KB 的多语言存根（`tools/config.cpp`、`cmd/config.go`、`src/config.py`、`files/config.rs`、`lib/config.rb` 等），无 manifest、无测试，License 为 `NOASSERTION`。
- **自相矛盾**：如 `Highdeeplab81/lazygit` 描述称 “the Go app”，探针语言却是 Rust/Ruby/Shell/C++ 且代码仅约 11.5 KB。

**给读者的提醒**：搜索这些商业软件名时，带 `*-2026`、`*-demo`、`*-desktop`、`*-portable` 话题、0 fork、只有 `docs/` 与若干 1 KB 多语言存根的仓库基本都是此类陷阱。

**出处**（核验日期 2026-12-17，逐仓 `node scripts/audit_repo.mjs <owner/repo>` 与 Git Trees API 比对）：上述 14 个仓库；报告 [reports/2026-12-17-star-farm-6.md](reports/2026-12-17-star-farm-6.md)

---

## 2026-12-17 · `icodehq/icode-dive` — 头号卖点“语音调度 12 个编码 Agent”只存在于 README 和落地页，源码里没有（Track A，5.7 / 10）

**结论：REJECTED，总分 5.7 / 10。底层桌面 harness 是真的，但核心差异化能力在源码中不存在，属严重名不副实。**

**候选是什么**：自述为 OpenAI Skydive 的开源替代——语音优先 computer-use harness，“一个声音同时调度桌面动作与 Claude Code、Codex、Gemini CLI、Cursor 等 12 个编码 Agent”。探针：245 文件 / 125 源码 / 804 KB（Go 414 KB + TS 289 KB），代码占比 0.51，`hasTests: true`，Apache-2.0，`redFlags` 为空；1.7 天 507★ / 17 fork，两天连发 9 个版本。

**为什么淘汰**
- **全仓代码检索证实卖点未实现**：GitHub code search API 搜 `claude-code` 仅命中 5 个文件（README + 4 个 docs HTML）；搜 `codex` 的 22 个命中全是 README/docs/图标 SVG；搜 `gemini-cli` 5 个命中全是文档；搜 `exec.Command` 只命中 macOS/Linux 桌面桥（调系统采集工具）。`desktop/src/main/main.ts`（48 KB）里也没有任何编码 Agent 启动逻辑。
- **工具注册表只有桌面工具**：`observe, observe_region, wait_for_change, plan, mark, click, type, press, scroll, drag, open_url, open_app, done, fail`——没有任何调用编码 Agent 的 tool。
- **文档互相矛盾**：v0.3.0 README 称已改为 realtime-only、删除了 whisper.cpp 路径；`docs/agent-voice/index.html` 仍写 “Local whisper.cpp remains the default speech path”。
- **演示与评测口径**：demo 用离线 mock 模型 + mock 桌面桥录制；`docs/evaluation.md` 自认真实模型 benchmark 尚未发布；仓库内嵌十余个 SEO 对比/地区落地页，信噪比低。

**已经核实为真的部分**：Go sidecar 的三模式 policy（dry-run/review/auto、动作上限、间隔限流、Win/Alt+F4/Ctrl+Shift+Esc 敏感键）、内存帧调度器（不落盘）、缩略图差分 `wait_for_change`、串行 tool bridge 与审批/日志都是真的，且有 167 个 Go 测试。若后续真正提交编码 Agent 调用实现并发布真实模型评测，可重新立项。

**分项**：震撼度与原创性 1.5/3、源码真实性 2.2/3、可蒸馏 1.5/2、信噪比与活跃度 0.5/2 = **5.7**

**出处**：https://github.com/icodehq/icode-dive （核验日期 2026-12-17；Apache-2.0）；报告 [reports/2026-12-17-icode-dive.md](reports/2026-12-17-icode-dive.md)

---

## 2026-12-16 · 刷星与伪装破解站簇「第五簇」（12 仓）— 开始生成假源码来绕过“零源码”判据（Track A，1.0 / 10）

**结论：REJECTED，簇评分 1.0 / 10。12 仓合计约 2,093★，无一提供可运行代码。**

**三个子簇**
- **A 组 · 伪装成商业软件安装包的落地页（6 仓）**：`chopracuong1/pixar-renderman`(104★)、`hasanr08/jangafx-embergen`(106★)、`tran-nitin/autodesk-bifrost-2026`(112★)、`Tarun-cook/foundry-katana-7`(105★)、`Junshukla78/golaem-crowd`(109★)、`BlackSystems317/world-creator`(109★)。
- **B 组 · 只有一张 `index.html` 的纯展示仓（5 仓）**：`is1am2026/seus-shaders`(223★)、`yurt5179-arch/browser-automation-script`(223★)、`deepaksinghmourya2-web/studio-one-config`(222★)、`ReyesSv/sidefx-houdini-environment`(223★)、`mehar677/pitney-bowes-mapinfo-pro`(223★)。
- **C 组 · 产品候补名单壳（1 仓）**：`11charts/11charts-app`(334★ / 200 fork)，仓库只有 `LICENSE`(472 B) + `README.md`(4,159 B) + 空 `screens/`，源码 0 B。

**为什么淘汰（三条独立证据交叉，不靠单一阈值）**
- **构建产物指纹**：A 组六仓的“源码”是同一套 Vite 产物——`docs/assets/app.<hash>.js`（约 15 KB）+ `docs/assets/dom.<hash>.js`（约 9.7–10.1 KB）+ 一个 1–2 KB 装饰性存根（`files/logger.rs`、`src/store.ts`、`pkg/config.go`、`tools/config.cpp`）。六个不同“商业软件”，落地页产物的文件名模式与体积逐对吻合。
- **提交历史模板化**：`Improve README` / `Create landing page` / `add media` 三条一组，顺序与措辞高度雷同，此后无实质提交。
- **fork 恒为零**：A/B 组全部 0 fork、0 issue；真正有人用的工具不会一个 fork 都没有。C 组虽有 200 fork，但仓库本身没有任何可运行代码。
- B 组探针直接命中 `no-source-code-files-possible-ppt-repo`、`very-low-code-ratio-possible-list-or-hype`、`no-license`；A 组虽为 `redFlags` 空（假源码骗过了探针），但上述指纹足以定性。

**手法在演化**：前四簇是“零源码 + 定时刷 README”，第三/四簇加入 `githubsoft.zip` 诱导下载；本簇 A 组开始**生成十几 KB 的编译后假源码**来绕过“零源码”判据。因此判定改为三条证据交叉，而不是只看探针阈值。

**给读者的提醒**：在 GitHub 搜索 RenderMan / EmberGen / Bifrost / Katana / Golaem / World Creator / SEUS / Houdini / MapInfo / Studio One 这类商业软件名时，前几页出现 `install-*` / `*-config` / `*-2026` / `*-desktop` 后缀且 0 fork 的仓库基本都是此类陷阱，落地页会引导到站外下载。

**出处**（核验日期 2026-12-16，逐仓 `node scripts/audit_repo.mjs <owner/repo>`）：上述 12 个仓库；报告 [reports/2026-12-16-star-farm-5.md](reports/2026-12-16-star-farm-5.md)

---

## 2026-12-15 · `O2eg/prompt-and-agent-engineering` — 四语 Agent 工程教材，内容真但不是“可跑的东西”（Track A，6.3 / 10）

**结论：REJECTED，总分 6.3 / 10。非空壳，但不符合主库“可运行 / 可实测 / 范式跃迁”的收录标准。**

**候选是什么**：一本提示词工程与 Agent 驱动开发的实践教材，4 种语言（英/俄/西/中）、279 个 Markdown 章节、Python 练习、带解析测验、全文搜索与主题地图，配 GitHub Pages。探针：365 文件 / 8 源码 / 279 文档，代码占比 **0.02**，185 KB 代码，`hasTests: true`，Apache-2.0，`redFlags: very-low-code-ratio-possible-list-or-hype`；4.1 天 680★。

**为什么淘汰**
- **没有可运行的核心**：8 个代码文件主要是站点渲染、测验 UI 与练习测试；没有 CLI、MCP、Skill 合约或可复现基准。价值是“读”，不是“跑”。
- **不满足三条 Spark 标准**：内容是现有实践的整理与教学，没有新机制/新视角；没有 Demo 或实测碾压；规则可读但属于知识，不是可直接复用的代码/架构。
- **与主库定位冲突**：主库收“能跑、能验、能抄”的工程发现；教材更适合作为学习材料或 Track B 的语料来源。
- **星速与内容体量不匹配**：4.1 天 680★ 对一本新书是合理热度，但不能替代工程验证。

**已经核实为真的部分**
- 279 个章节真实存在，四语版本对齐；`03-spec-driven.md`、`06-project-harness.md`、`09-acceptance.md` 给出了可操作的工程动作（一页式 spec、验收测试审计、跨 Agent 评审），不是空泛口号。
- `tests/test_textbook_examples.py` 与 `tests/test_knowledge_ui.py` 是真的测试；`tools/render_previews.py`、CI Pages 发布都在跑。

**保留价值**：可作为团队内部 Agent 工程手册的参考目录；若后续要验证“spec-driven + 独立评审”是否提升编码 Agent 交付质量，可从书中抽规则按 Track B 重新立项，而不是以本书本身申报 PASS。

**出处**：https://github.com/O2eg/prompt-and-agent-engineering （核验日期 2026-12-15；Apache-2.0）；在线版 https://o2eg.github.io/prompt-and-agent-engineering/en/book.html ；报告 [reports/2026-12-15-o2eg-guide.md](reports/2026-12-15-o2eg-guide.md)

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

---

## 2026-12-14 · 游戏 / 模拟器 / ReShade 刷星与重打包簇——6 个零源码仓 + 1 个疑似改名分发（7 仓，Track A，1.0 / 10）

**结论：整簇 REJECTED（空壳 PPT 仓 / 机械刷提交 / 疑似供应链风险），总分 1.0 / 10。**

**发现过程**：本轮雷达一次性返回 7 个与“游戏画面 / 模拟器 / ReShade”相关的仓，建仓集中在 2026-12-08 ~ 12-12，星数 75–111、`forks` 0–2。其中 6 个探针结果高度同构：**0 个源码文件、0 字节代码、无 License**。

| 仓库 | 宣称 | 星数 | 文件 | 源码 | 代码体积 |
| :--- | :--- | ---: | ---: | ---: | ---: |
| `siu89362-rgb/nintendo-game-emulator` | 帧精确保存 + 着色器放大 | 110 | 5 | **0** | 78,775 B HTML |
| `hoangannecon7-byte/reshade-6-pro` | 颜色/深度 shader 预设 | 108 | 5 | **0** | 72,895 B HTML |
| `martincmcramses16-alt/genshin-stella-mod-resources` | ReShade 电影感预设 | 111 | 4 | **0** | 73,206 B HTML |
| `ewangeorgina2023-byte/eden-switch-emulator` | Vulkan 异步编译降卡顿 | 111 | 9 | **0** | 73,604 B HTML |
| `ciotamarno1971/kelvara-light` | Blender 灯光工作室 | 104 | 16 | **0** | **0 B** |
| `ciotamarno1971/plinthwise-print` | Blender 3D 打印检查 | 110 | 10 | **0** | **0 B** |

**提交记录铁证**
- `ciotamarno1971/kelvara-light` 最近 6 次提交每 **5 分 11 秒**一次，信息清一色 `Update README.md`；没有任何代码提交。
- `siu89362-rgb/nintendo-game-emulator` 的 `Initial commit` 晚于 `Add landing page`，且 `Add landing page` 被回填到建仓前的 2026-11-21；`hoangannecon7-byte/reshade-6-pro` 同样把 `Add landing page` 回填到 2026-10-12——**仓库在伪造历史**。
- `ciotamarno1971` 账号已在 2026-12-13 因 `sinewly-rig`（0 源码 / 0 字节）被拉黑；今天又出现 `kelvara-light` 与 `plinthwise-print` 两个同构仓，属于同一批脚本持续投放。

**变体：`teakcode5699/reshade-post-processing`（疑似改名重打包）**
- 探针：75★ / 0 forks / 439 文件 / 306 源码 / 6.5 MB C++ / MIT；确实包含 ReShade 源码树。
- 但 README 把项目改名为 **“ReShade Game Shader Injector 4.3.7”**，指引从 Releases 下载同名 zip，解压后要求把 exe 与 **`libvlc.dll`** 放同一目录再运行；官方 ReShade（`crosire/reshade`）不以这个名称分发，也不会要求手动配对 `libvlc.dll`。
- 提交记录是每小时一次的自动化配置提交（`.editorconfig` → 换行规范化 → prettier → dependabot → issue 模板 → funding），与真实维护不符。
- **裁定**：典型“改名 + 非官方命名 + 附带 DLL 的 Release 分发”供应链风险模式；本仓库不下载、不执行、不推荐。需要 ReShade 请只从官方 `crosire/reshade` 或官网获取。

**避坑要点**
1. **`codeFileCount = 0` 是终判**：游戏/图形/Blender 项目至少得有 `.py`、`.cpp`、`.rs`、`.gd` 或 shader 文件；
2. **提交每 5 分钟一次、信息全是 `Update README.md`**：活跃度是刷出来的；
3. **提交时间早于建仓时间，或 `Initial commit` 晚于后续提交**：历史被回填；
4. **同一账号拉黑后继续产出同构仓**：按账号级拉黑，不再逐个消耗评测；
5. **Release 名称与官方不一致、要求手动配对 DLL、压缩包而非安装器**：先按供应链风险处理，绝不下载执行。

**出处**（仅作证据留档，不建议访问）：https://github.com/siu89362-rgb/nintendo-game-emulator 等 7 个仓库（核验日期 2026-12-14）；完整报告见 [reports/2026-12-14-star-farm-4.md](reports/2026-12-14-star-farm-4.md)
