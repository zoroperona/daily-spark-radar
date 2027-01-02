# Daily Spark Radar · 每日震撼信号蒸馏雷达

> 互联网上有全世界最聪明的一群人在持续贡献代码、架构、Demo 与 AI 实战技巧。本仓库由 Agent 每日自动巡检 **GitHub 与 X (Twitter)**，用**双轨验真门禁**过滤标题党与空壳仓，只把真正「震撼人心」且能**蒸馏为我所用**的精华沉淀下来。

---

## 核心理念：取其精华，去其糟粕，先验真后收录

1. **拒绝“震惊体”与 PPT 仓库**：不盲信万星营销或 X 高赞转发——开源项目必须过**仓库硬探针 + 核心源码抽读**；提示词与 Skill 必须过**隔离 A/B 盲测 + 硬指标探针**。
2. **强制“为我所用”蒸馏**：不只贴链接和摘要，每条入选都提炼「为什么震撼」「核心机制」「如何抄进自己的项目或工作流」。
3. **淘汰与打假同样透明留档**：实测无效的提示词、空壳营销仓全部脱敏记入 [观望档案](benchmarks/watchlist.md) 与 [打假/淘汰档案](benchmarks/rejected.md)，帮自己和社区永久避坑。
4. **严格公开脱敏**：每次提交前强制运行 `node scripts/sanitize_check.mjs`，确保零本地路径、零密钥、零隐私泄漏。

---

## 四大赛道导航（主库仅收 PASS）

| 赛道 | 关注重点 | 已收录 | 入口 |
| :--- | :--- | :---: | :--- |
| **AI Agent / Coding 工程与工作流** | 范式突破的 Agent 架构、验证闭环、上下文工程、开发提效工具 | 23 | [radar/agents-coding.md](radar/agents-coding.md) |
| **游戏开发 / 3D / 图形学与惊艳 Demo** | WebGL/WebGPU、Three.js、引擎技巧、Shader、程序化生成、高手感原型 | 43 | [radar/gamedev-3d.md](radar/gamedev-3d.md) |
| **高能 AI 提示词与 Agent Skills** | 经隔离 A/B 盲测净提升 `Δ >= +1.5` 的硬核提示词与开源 Skill | 1 | [radar/prompts-skills.md](radar/prompts-skills.md) |
| **通用黑科技 / 逆向・效率・开源奇技淫巧** | 打破常规的轻量工具、逆向/自动化巧思、极简降维打击项目 | 18 | [radar/hacks-tools.md](radar/hacks-tools.md) |

### 验真档案与日志

- **双轨验真规则与脚本说明**：[benchmarks/README.md](benchmarks/README.md)
- **全量验真总榜（173 组实测）**：[benchmarks/leaderboard.md](benchmarks/leaderboard.md)
- **观望 / 条件受限档案（40 条）**：[benchmarks/watchlist.md](benchmarks/watchlist.md)
- **打假 / 淘汰档案（48 条）**：[benchmarks/rejected.md](benchmarks/rejected.md)
- **每日巡检日志**：[daily-log/](daily-log/)

---

## 本地快速工具（零外部依赖，Node >= 20）

```bash
# 1. 拉取近 7 天四大赛道爆发 GitHub 候选（自动按 state/seen.json 去重）
node scripts/fetch_radar.mjs --days 7 --limit 20

# 2. 核实单条 X 推文真实原文与互动数据（经 api.fxtwitter.com）
node scripts/fetch_radar.mjs --verify-tweet https://x.com/<user>/status/<id>

# 3. 对目标 GitHub 仓库跑真实性硬探针（源码占比、提交活跃度、空壳风险扫描）
node scripts/audit_repo.mjs <owner/repo>

# 4. 对提示词 A/B 输出跑确定性硬指标探针
node scripts/audit_probes.mjs --category coding --baseline a.txt --candidate b.txt

# 5. 提交前强制运行公开仓脱敏安全门禁
node scripts/sanitize_check.mjs
```

---

## 最近更新

- **2027-01-02** — 3 条震撼信号入主库：`dino-mp4`（把视觉模型编译成 H.264：加权预测当神经元、参考帧存激活，原版 FFmpeg 解码即推理，还把 32 个分类器权重的 hinge-loss 更新写进解码器；本机 Python+NumPy 完整重编译 13,020 画面 / 33,163,756 B，SHA-256 与发布逐字节一致，10.5 s，HN 81 分，9.6）、`voicedive`（纯 Swift 零依赖的开源语音控 Mac：屏幕候选编号 `c1..cN` 只让模型选、本地安全闸门只升不降、Markdown 记忆 + 拼音纠错、本地/快脑/慢脑分流；本机 `swift test` 114 项 / 12 suite 全过，9.0）、`bloody`（单文件 2,464 行 Blood 写的 macOS 终端：单线程 pty 阻塞轮询 + 16 ms 帧合并 + 扁平绘制列表；85 MB/s / 232 ms 启动 / 56 MB 内存 / 2.5 MB dmg，8.1，未本机编译）；`TRELLIS.3`（8.3，微软面向 Agent 时代的统一 3D 生成模型：无 3D VAE、目标域 + 三类条件、2048³，1.7 MB 推理代码 + 755 KB CuMesh CUDA，但权重待审批无法端到端复现，HN 666 分）与 `examslice`（7.5，零后端浏览器本地试卷切题引擎，3.35 MB 纯 2D 布局图 Transformer + WebGPU/WASM，本机 core 单测 14/14 通过）进观望；淘汰 Track B《Performance Prompts》（Δ -1.4，合成 CPU profile 题盲评 8.1 vs 9.5，强底座饱和，HN 362 分）与伪 Blender 基准 / 伪 Houdini Engine 安装诱导仓（各 1.0，第 16 簇同批次漏网续篇）。详见 [daily-log/2027-01-02.md](daily-log/2027-01-02.md)。
- **2027-01-01** — 4 条震撼信号入主库：`picgrep`（本地图片的 ripgrep：26,623 行 Rust / 9 crate / 禁用 unsafe，DSL 计数/空间/OCR 正则/排除 + 成本优先短路 + SQLite 缓存 + 9 工具 MCP；本机官方 v0.3.4 SHA-256 一致，离线实跑 `red -blur`/`--explain`/`--similar`/contact sheet/`plan`，Show HN 207 分 #1，9.0）、`blood-phone`（用 Blood 写的手机控制单二进制：37 个 `.blood` / 28,466 行 + 15 个测试文件，零 Unsafe/FFI，12 个 MCP 工具 + 代际 ref 快照；本机 v0.4.0 macOS 包 SHA-256 一致，冷启动中位 2.01 ms，doctor/MCP 实跑，8.8）、`three-waterworks`（Three.js r188 实时 WebGPU 水体库：23,159 行 TS + 173 个测试文件，海洋/海岸卷浪/河流/浮力/水下/粒子水；本机 `npm ci` + 620 项单测全过 + `tsc --noEmit` 通过，8.7）、`Anime-Character-AI-Guide`（动漫角色建模 Agent 指南 + Face Lab 拟合器：16,432 行 JS 求解 282 个脸部参数，本机 `agent.cjs` 产出 7.27 MB GLB、重放三文件逐字节一致、`check_morph` 619,104 项检查通过，8.6）；`bloodlathe`（7.9，一张图→带骨骼与步态的 3D GLB，266 个 `.blood` / 43,997 行，纯 JS 测试 42/42 通过，但 Blood 工具链与图像生成器未本机跑通）、`orc-blood`（7.9，给编码 Agent 的 Blood 游戏引擎，342 个 `.blood` / 66,905 行 + `see`/`play`/`sense`/`check` 闭环，doctor 四项依赖缺失未实跑）、`Zeloc-IM-Studio`（7.7，开源跨品牌仪器控制与自动化测试平台，本机 494/496 项检查通过，Windows 客户端与实机未验证）进观望；淘汰 Track B `better-microcopy`（Δ -1.0，中文弹窗合成题盲评 8.0 vs 9.0，强底座饱和）、取证档案 `claude-sift-beacon-evidence`（5.6，仅原始缓存文件无可蒸馏源码，HN 1342 分）与伪 Blender 视频编辑器安装诱导仓 `blender-3-video-editor`（1.0，第 16 簇同模板续篇）。详见 [daily-log/2027-01-01.md](daily-log/2027-01-01.md)。
- **2026-12-31** — 2 条震撼信号入主库：`Trapman`（给 AI 攻击 Agent 的无限蜜网迷宫：零依赖 5,360 行 Node，13 类服务 / 24 站点 / 48,384 台主机全靠密钥推导不落库；本机 178/178 测试通过，脚本访客沿线索从 level 0 爬到 level 2，同页哈希一致、猜名 404、线索主机 200、遥测识别 `Secret file hunting`，9.1）、`wet-pixels`（像素画变 3D 舞台智能对象：199 个 Python 文件 3.66 万行 + 8.2k 行 Godot 4.8 实时光照/雨雪/风动 shader，全程零生成模型；本机 Python 3.10 + Pillow 12.3 实跑 doctor/import/proof/export/plan/stage/GIF，680 项可运行测试全过，Release `pixel.zip` SHA-256 与 SHA256SUMS 一致，8.8）；`Tambora`（7.9，Blender 光复用渲染引擎，需 Blender 5.3 + 光追显卡未本机验证）、`tgk`（7.9，终端 60 FPS 图形框架，86 MB 发行包未下载实跑，HN 132 分）、`symplect3d`（7.4，CPU 程序化 CGI + 物理，本机无 Rust 未构建）、`booca-all-sports`（7.2，414 运动 / 1,928 动作 3D 人体运动百科）、`TunShiTianDi2.Godot`（7.0，Godot HD-2D 同人重制，版权风险）与 Track B `shrooms.md`（Δ +0.5，整活 Skill 只换来更口语文风，HN 454 分）进观望；淘汰 0 源码安装诱导 `claw-shield`（1.0）、1.4 KB 假 CLI `cyberpulse-cli`（1.5）与伪商业软件安装器诱导簇「第 16 簇」（8 仓，1.0）；`anomalyco/bleed` 为昨日已收录 `R44VC0RP/bleed` 改名，去重跳过。详见 [daily-log/2026-12-31.md](daily-log/2026-12-31.md)。
- **2026-12-30** — 5 条震撼信号入主库：`32Silicon`（不用 Rosetta 在 Apple Silicon 跑 32 位 Mac 程序：50 万行 C/ObjC、18,900 个 10.6 系统函数桥、自研 OpenGL→Metal；本机 x87 回放 85,736 例 0 失败、SSE 138 万例 0 差异，9.3，HN 97 分）、`bleed`（单作者用 Blood 写 29.5 万行浏览器设计/修图/shader 工具，3.4 MiB WASM、319 Agent RPC、只对 AI 生效的设计 lint；本机官方包 SHA-256 一致，0.43 s CPU 渲出 2582×874 设计稿，8.7）、`flux-topology-optimization`（45 行 Metal kernel + 52 行 ObjC++ 桥实时拓扑优化 + WebGL 应力/位移；本机 tests.py 与 test_stable.py 10/10 通过，1.7–2.7 s/设计，8.6）、`slashfx`（7 个材质特征 → 12 图层纯代码剑斩特效 + Unity/Godot flipbook；本机 Node 跑公开 wasm 渲出火焰斩 PNG 与 16 帧序列帧，8.5）、`dsh-Grind`（可圈选板书提问的白板导师 + 费曼复述批改 + 卷子考点聚类；本机构建通过，vitest 4,359/4,364 通过，8.3）；`face-3d-skill`（7.8，手机视频→可动 3D 头 Skill，未端到端验证）、`dualcoll`（7.7，首个 MD5+SHA-1 同步碰撞，本机哈希复核属实）、`marlin`（7.6，零参数循环 KV 记忆，基准未本地复现）、`lux-tty`（7.0）、`gflow4ai`（6.8，1 天 2,069★ 但 ToS/Windows-only）、`claudus`（6.8）、`aftereffects-tutorial-skills`（6.8，闭源 AE + 非商用）进观望；淘汰无许可证转载脚本 `hoat-hinh-2.5d-blender`（6.1）、单提交 PostHog 替代 `openhawk`（5.8）、随仓 node_modules 的 `Overclock.js`（4.8）、源码缺失的 `BubuOS`（3.6）、0 源码 `muse-os`（2.5）与伪 Godot/Defold/ScummVM 安装器诱导簇「第 15 簇」（3 仓，1.0）。详见 [daily-log/2026-12-30.md](daily-log/2026-12-30.md)。
- **2026-12-29** — 4 条震撼信号入主库：`assemblium`（27 万行纯 NASM 汇写的完整浏览器压进 896.9 KB 静态 ELF、零 libc，实现 TLS 1.3/HTTP3、CSS Grid、JS/WASM/WGSL JIT 与 10 工具 MCP；本机 macOS 发行版 SHA-256 一致、Rosetta 下实跑截图/实时 HTTPS/a11y/SOM/json，9.2）、`claymation`（纯代码 SDF 黏土 + 12 fps 停格/boil + 微距镜头，给 three.js 与编码 Agent；本机 npm 实装 1.5 s 渲出黏土兔 PNG、loopcheck 0.1× 闭合，9.1）、`bungee`（可倒带的桌面 Agent：动作前落盘 journal + 文件 vault + 回读快照倒放，18 语风险闸门在代码层；本机 vitest 2,534 项通过，8.8）、`procedural-webgpu-vegitation`/Ravine（浏览器实时雨林瀑布：GPU 6.25 cm 有限体积浅水方程 + 3D 气泡流 + 千万面程序化植被，21 个物理断言测试，8.3）；`openblocks-ui`（7.9，QuickJS 沙箱生成式 UI 构建与 22/22 测试通过，但“MIT + NO CLAUDE”许可排除 Anthropic 相关方）、`BUADive`（7.7，Rust 语音转向桌面 Agent，无 LICENSE）、`ai-minigame-publisher`（7.5，13 平台小游戏发布编排器打包实跑通过）、`reva`（7.2，Docker 隔离逆向工作台，核心 66 MB 引擎闭源预编译）、`not-just-x`（Track B，Δ +1.4）进观望；淘汰薄导流 Skill `viral-hook-launch`（4.4）/`cinematic-scroll`（3.8）、67 B 伪破甲壳 `dsh-pojia`（1.5）、游戏脚本诱导簇 `beeswarm`+`jujutsu-shenanigans-script`（1.0）与带 DLL/加密载荷的伪 Panda3D 仓 `panda3d-game-engine`（1.0）。详见 [daily-log/2026-12-29.md](daily-log/2026-12-29.md)。
- **2026-12-28** — 3 条震撼信号入主库：`nobody`（零图片/零模型/零运行时库的单文件 3.3 MB HTML：WebGPU 31 波长皮肤光学、GPU 软组织物理、112 个 WGSL、8–90 岁同拓扑融合；本机 typecheck/build/行数复算一致，隐藏窗口 WebGPU 实渲染出头部轮廓与 22% 进度，9.3）、`nemo-for-blender`（124,815 行 Python 把 After Effects 搬进 Blender：662 个模块 + 437 个测试脚本 + JS 表达式烘焙原生 driver，存盘离开扩展也能播；本机全量编译与三项静态门禁通过，8.7）、`op-nova`（Rust AI 原生游戏引擎：一句话设计→路由本机多 AI CLI 生成→F5 试玩→多端打包，GUI/CLI/16 MCP 共用项目；公开 Godot 24 类差距表与 2D 离屏基准 1.93×，8.0）；`OpenFactory`（7.9，九行可审计 AI 工厂标准 + 多 CLI 统一终端，CLI 与核心测试实跑通过但收益未独立证实、导流偏重）进观望；淘汰 `3d-animator-lite`（Track B，自建灯塔合成题盲测 Δ -0.9，周期噪声循环跳变 + 内置付费推销话术与禁再分发许可）、刷星/安装器诱导簇「第十四簇」（2 仓，1.0）与商业榜单转发壳 `folkbench-mcp`（3.2）。详见 [daily-log/2026-12-28.md](daily-log/2026-12-28.md)。
- **2026-12-27** — 3 条震撼信号入主库：`blood-browser`（用 Blood 从零重写整个浏览器内核并压进单个 26 MB 二进制：1,637 个 `.blood` / 20.6 MB + 603 个测试文件，933 页爬取 29 MB vs Chromium 1,011 MB，本机 arm64 发行版校验一致、截图 11 ms、Canvas/CSS Grid/CDP/MCP 全部实跑通过，9.2）、`pixelart-studio-engine`（没有内置模型的像素游戏引擎：编码 AI 走本地 MCP 写 Lua，vendored Lua 计数器沙箱 + `shot`/`play`/`look` 让 Agent 自己看与试玩，本机 5 个 wasm 校验脚本全过——精灵逐像素、音频逐样本，8.7）、`crater`（精确谓词网格布尔：闭合输入无需调容差得到闭合流形，同一套 API 跑 CPU/wgpu/WebGPU，40+ 操作 + 公开赢/输对照，10.4 MB 核心 Rust + 224 测试文件 + crates.io 1.0.0，8.4）；`synth-6k`（7.9，编解码器 fuzz 5/5 与 132 预设解码通过，但 WebGPU 烘焙与基准对比未本地验证、270 MB 仓库）与 `Serion89/gamedev`（Track B，Δ +0.6，手感/像素/反馈显著变好但体量翻倍与领域错位）进观望；淘汰 5 仓刷星/安装器诱导簇「第十三簇」（1.0）与 2 仓 Roblox 脚本/外挂诱导下载簇（1.0）。详见 [daily-log/2026-12-27.md](daily-log/2026-12-27.md)。
- **2026-12-26** — 5 条震撼信号入主库：`bloodshot`（用 Blood 写整座影视工作室：帧 = 时间戳纯函数，253k 行 Blood + 111 测试文件 + 0 Python，官方 arm64 二进制路径追踪静帧 0.95 s 且两次渲染哈希一致、150 帧成片 2.8 s、CPU 预检 CLEAN，9.0）、`t3os`（给 Agent 的无头操作系统：每会话私有 X 屏 + 断开即销毁 + Agent 安装剧本 PLAYBOOK，本机 13 个测试文件 161 项单测全过、CI 每夜 VM 真安装，8.6）、`dormer`（确定性渲染引擎：不可变帧 + 重放日志分叉 + 手动时钟 + 不截图的布局审计，16.5k 行 Rust、117 Rust 测试、18/18 WPT 像素对照，8.5）、`magic-scraper`（给 Agent 的本地抓取器：记录+证据双校验和、strict 先扣后审、7 工具 MCP 渐进披露、默认拒私网，本机 206 项单测与合成站点实测通过，8.3）、`deslop-ui`（Track B 首个 PASS：77 行去界面 AI 味硬约束，盲评 7.9→9.8、Δ +1.9，渐变 7→0/阴影 10→0/徽章 5→0/文案 541→300 字）；淘汰 4 仓刷星/安装器诱导簇「第十二簇」（1.0）、93 B 伪越狱壳 `deepseek-harness-pojia`（1.5）与 0 源码随机提交诱导仓 `minecraft-shader-pack-resource-pack`（1.0）。详见 [daily-log/2026-12-26.md](daily-log/2026-12-26.md)。
- **2026-12-25** — 5 条震撼信号入主库：`gary-hometown-3d`（46 秒一镜到底江南老家全代码 Blender 搭建：52 张真照片量光 + 手持手机镜头模型 + 手机 ISP 顺序降质 + 9 台抢占式 T4 云渲染，9.0）、`dotta-experiments`（真 3D 画成锐利像素画：材质写 tone/ramp/部件号 + 部件/深度描边 + 静止亚像素滑行/操作整像素锁锐，本地无头 Chrome 渲染与 60 fps 运动探针通过，8.7）、`alma`（成熟多端 Agent Harness 开源：Skill-first 零内置工具 + thread ledger 只许有证据的删除 + 500 篇 postmortem 与四条 CI 回归栅栏，14,984 次提交，8.6）、`ajian-motion`（程序化人形动画引擎：步态控制器 + 事件配方 + 63 万参数合成训练 MLP 稀疏重建，本地 smoke 全过并生成 JSON/BVH，8.2）、`html-canvas`（本地 HTML 原型评审画布：目录即版本 + 坐标批注写成 Agent 可读 Markdown + revision CAS，44 单测与本地端到端实测通过，8.2）；淘汰闭源获客 Starter 仓 `LokoSpace-AI-Desktop`（5.8）、1.9 KB 伪越狱壳 `dsh-purge`（1.8）并端掉 9 个伪装 AI 产品刷星/安装器诱导仓（第十一簇，1.0）。详见 [daily-log/2026-12-25.md](daily-log/2026-12-25.md)。
- **2026-12-24** — 4 条震撼信号入主库：`skyfall`（微调 Gemma 4 E2B 进程内跑在 Apple 神经引擎的本地电脑 Agent：规则→单次候选打分→洗牌一致性复核→模型外安全门，MCP 工具无批准权，9.0）、`piratecontextprotocol`（一个能力链接让任意 LLM 操作授权应用：入口即状态机 + 预取防护 204 + nonce 幂等 + dry_run/ticket，344 测试与本地读写/重放实测通过，8.9）、`firing-order`（2,164 行无依赖 C++ 终端发动机模拟器：20 台引擎零采样实时物理发声，本机编译 `--test` 20/20 通过、WAV 渲染正常，8.5）、`cli-kit`（纯字符 34 种加载态 + 23 个 Agent spinner + git 历史地铁图，Python/Node/Rust 逐帧哈希对齐，8.0）；`character-3d`（7.8，Blender 角色建模 Skill 脚手架跑通但视觉闭环无法隔离盲测）进观望；淘汰闭源分发页 `wordrush`（2.0）与 SEO 营销壳 `marvel-rivals-fps-booster`（1.5）。详见 [daily-log/2026-12-24.md](daily-log/2026-12-24.md)。
- **2026-12-23** — 4 条震撼信号入主库：`blood`（375 万行自举系统语言：效果写进函数签名 + `provide` 编译期换文件系统 + 属性测试自动收缩 + store 增量裁决，官方包本地跑通，9.1）、`rallybench`（45 秒 Cycles 电影镜头压成浏览器可驾驶拉力赛：双层渲染 + 24 lobe 烘焙座舱光传输 + 49.4 万株植被 + 实时五缸声，9.0）、`skyphone`（手机屏幕零转码直送 ChatGPT Skydive：Annex-B→RTP + 三层原子几何快照 + 分层重连 + MCP/Skill，8.9）、`caldera`（一张静帧剥离光照取细节 + 24 个程序化材质函数 → 144 张贴图，8.5）；`HumanGenProc`（7.8，核心模型归档私有且 WebMCP 仍是设计稿）进观望；端掉 6 个股票 CLI 换皮刷星仓（第十簇）。详见 [daily-log/2026-12-23.md](daily-log/2026-12-23.md)。
- **2026-12-22** — 4 条震撼信号入主库：`QuasiRay`（网格现场生成 Gaussian surfel 当光照缓存，不训练不预烘，浏览器 WebGPU 实时近似光追 + 移动光源 + 光子焦散，9.3）、`stardive`（两词早启动 + 流式动作边到边执行 + 屏幕信任状态机 + 模型外确定性风险门，iPhone 本机语音 Agent，9.0）、`iso-rpg-engine`（等距专用 WebGPU 实时路径追踪：8 向 impostor + 空体素跳步表替代 BVH + 25 MB 环绕辐照度缓存，8.9）、`raysynapse`（C++23 + Slang 同一套代码发 D3D12 与 WebGPU，Blender 存盘热更关卡，全命令 JSON 给 Agent 自建自测，8.7）；`gelatin-ultra-water-native`（7.6，展示作品依赖外部 Gelatin 引擎）进观望。详见 [daily-log/2026-12-22.md](daily-log/2026-12-22.md)。
- **2026-12-21** — 3 条震撼信号入主库：`mote`（密度场现场生成 Gaussian splats 画整个世界，29 级 LOD 从行星轨道到 1.4 mm 砂砾，无训练无排序，9.4）、`esp-dect`（$5 ESP32-S3 的 Wi-Fi 射频当 SDR 调到 1.9 GHz 跑完整 DECT 协议栈，普通无绳话机真注册真通话，9.3）、`cdmx-eagle`（浏览器 WebGPU 飞越 1519 年特诺奇蒂特兰：自研渲染器 + 305 MB 流式城市 + 两套飞行手感，8.8）；`supergif`（7.9，无 LICENSE）与 `pretrain-index`（7.4，语料准确度与 fork 比待观察）进观望；淘汰 1 个删光脚本只剩 MSI 的空壳仓 `Disk2vhd-Automation`（1.2）。详见 [daily-log/2026-12-21.md](daily-log/2026-12-21.md)。
- **2026-12-20** — 5 条震撼信号入主库：`swash`（浏览器里实时模拟整片海滩：浅水 + 沙侵蚀 + 单厚度场泡沫 + 模拟驱动浪声，9.2）、`bob`（1.09 MB 零依赖 3D 建模 + 路径追踪引擎，每零件回结构化检查让 Agent 自纠，9.1）、`tsubunova`（离线浏览器 3D 特效编辑器：受限 shader 子集 + Unreal/Unity/Godot 导出 + 本地 MCP，8.8）、`chonk.cpp`（95B MoE 在 24 GB RTX 3090 上 108 tok/s，router-ahead 预取重叠 + MTP-2 状态回滚，8.3）、`rustyard`（Rust 应用商店 + Agent 安装信任边界，8.2）；端掉 7 个伪装商业软件刷星仓（第九簇）。详见 [daily-log/2026-12-20.md](daily-log/2026-12-20.md)。
- **2026-12-19** — 4 条震撼信号入主库：`divemakeup`（纯 Go 30 MB 开源 Skydive，语音看屏 + 穿透标注，只读由链接期隔离与 fail-closed 隐私管线焊死，9.0）、`animaJS`（263 种野生动物由参数表程序化长出，步态与捕食生态全是代码、模拟不依赖 Three.js，8.9）、`AnyDive`（可随时插话打断的双工语音链路，同时操作电脑与机器人，DSL 批次 + delete 审批标记，8.6）、`rayengine`（5 天造出真路径追踪游戏引擎，参考追踪做 ground truth + 自研时域降噪 + 编辑器 MCP，8.4）；`a7s-builder` 以 6.6 进观望；端掉 6 个伪装商业软件刷星仓（第八簇）。详见 [daily-log/2026-12-19.md](daily-log/2026-12-19.md)。
- **2026-12-18** — 4 条震撼信号入主库：`cinematic-city-blender`（零下载资产的 8K 程序化曼哈顿，先量相机与太阳再堆细节，附视频反解相机 Skill，8.8）、`physika`（给 Agent 的刚体/破碎物理引擎，10 个调用、错误自带 fix，百万骨牌 15 分钟烘完，8.5）、`PaperDraw`（论文配图多画师竞稿 + PDF 印刷检查 + 图上数字溯源，8.3）、`susuki`（像素风精灵堆叠 WebGPU 引擎，12 万切片 2 ms，无头截图/录音/自动通关，8.0）；淘汰 `nexu-io/opentv`（真实大应用但“210+ 模板”不在仓内、营销导流过重，5.6）并端掉 11 个伪装商业软件刷星仓（第七簇）。详见 [daily-log/2026-12-18.md](daily-log/2026-12-18.md)。
- **2026-12-17** — 2 条震撼信号入主库：`blender-anything`（手机拍一段房间视频，自写求解器先解出真实米制相机与平面尺寸再进 Blender，每个物体标明实测/估计/猜测，9.1）、`DeskDive`（16 MB 原生 Rust 单二进制桌面 Agent，危险动作卡在本地确认门且确认时重抓一帧复核，8.9）；`charbaby` 以 7.4 进观望；淘汰 `icode-dive`（头号卖点“语音调度 12 个编码 Agent”只在文档里，源码不存在，5.7）并端掉 14 个伪装商业软件刷星仓（第六簇）。详见 [daily-log/2026-12-17.md](daily-log/2026-12-17.md)。
- **2026-12-16** — 4 条震撼信号入主库：`freefall`（模型边写边执行，一行一条命令、靠“屏幕真的变了没”推进，9.2）、`droidpod`（手机自己跑 MCP 服务器，一个 APK、不要电脑、不要 root，8.9）、`tailfin`（浏览器里的 WebGPU 飞行模拟器，322 个目的地，云是光线步进算的，8.5）、`WeedsJS`（一个种子长出 95 种植物，器官原语 + 物种参数表，8.4）；`Anyone3D` 以 7.6 进观望；端掉 12 个伪装商业软件破解与刷星仓（第五簇）。详见 [daily-log/2026-12-16.md](daily-log/2026-12-16.md)。
- **2026-12-15** — 2 条震撼信号入主库：`nb3-pixel-character-craft`（先程序化 IK 人体当底稿、再让 AI 只换皮，像素角色逐像素可复现，8.6）、`BlenderCLI`（把 Blender 改成一行一 JSON 的常驻服务，Agent 流式建模，8.4）；`sagrada-familia` 以 7.9、`omega` 以 7.7 进观望；`O2eg` 教材以 6.3 淘汰。详见 [daily-log/2026-12-15.md](daily-log/2026-12-15.md)。

- **2026-12-14** — 4 条震撼信号入主库：`watershed`（40 秒 4K60 航拍片全程序化，无贴图/生成模型，9.0）、`Edinburgh-Through-the-Lens`（OSM+LiDAR 重建可继续行走的爱丁堡老城，8.8）、`Plumb`（51 个带类型端口的 Agent，计划只是提案、内核才拥有执行权，8.7）、`muse-xkit`（3,850 行标准库，七路免费通道 + stdio MCP 读 X，8.2）；`banana3-25d-parallax` 以 6.8 进观望；端掉 7 个游戏/模拟器/ReShade 刷星与重打包仓。详见 [daily-log/2026-12-14.md](daily-log/2026-12-14.md)。
- **2026-12-13** — 4 条震撼信号入主库：`baku`（把 Blender 进程内嵌入 daemon，给 Agent 受限 JS + 精确回滚 + 数字视觉验收，9.2）、`code-any-shape`（一张图一次前向写出可编辑 GeoFunc 程序，9.1）、`vhs-productions`（69 个模拟 VHS/CRT 机器本身的浏览器视频滤镜，8.8）、`langcore-live2d-studio`（一张设定图拆 47 层，WebGL2 零 SDK Live2D + 本地 ARKit 52 追踪，8.5）；`geminidock` 以 7.8 进观望；端掉 5 个含 `githubsoft.zip` 诱导下载的刷星仓。详见 [daily-log/2026-12-13.md](daily-log/2026-12-13.md)。
- **2026-12-12** — 4 条震撼信号入主库：`open-scenes`（一张照片变成可交互 60 fps WebGPU 世界，9.1）、`unrender`（不用 3D 重建网络，把照片逐层写成 Blender Python，8.8）、`cs2.c`（单人 clean-room 重写 CS2 引擎，Source 物理 + CUDA/OptiX 双后端，8.3）、`fastsh`（常驻单进程替代 per-call shell，Windows Agent 工具执行 25 s → 0.75 s，8.2）；`experience-engine` Skill 以 Δ +0.5 进观望；端掉 4 个新出现的 Blender 刷星空壳仓。详见 [daily-log/2026-12-12.md](daily-log/2026-12-12.md)。
- **2026-12-11（首轮实质巡检）** — 3 条震撼信号入主库：`tinyNeDO`（26.8 KB 网络当物理求解器，9.4）、`vercel-labs/tui`（同一 TS 文件编译原生，终端当画布，9.2）、`sai2fast/zword`（为 Agent 造的反编译器，8.7）；`HarmoChrono` 进观望；Track B 首个 Skill（`quantum-safe`）因底座饱和未达标；端掉一簇 6 个刷星空壳仓。详见 [daily-log/2026-12-11.md](daily-log/2026-12-11.md)。
- **2026-12-10（仓库初始化）** — 完成从 `MagicLizi/x-ai-prompts` 的二度蒸馏：升级为覆盖 GitHub + X 四大赛道的「双轨验真雷达」，上线零依赖抓取/核验/仓库探针/提示词探针/脱敏门禁脚本。详见 [daily-log/2026-12-10.md](daily-log/2026-12-10.md)。

---

## 致谢与灵感来源

本仓库的先测后收流水线、公开打假归档与脱敏门禁设计，灵感并二度蒸馏自开源仓库 [MagicLizi/x-ai-prompts](https://github.com/MagicLizi/x-ai-prompts)。
