# 全量验真总榜（Leaderboard）

汇总所有进入 Track A（GitHub 源码验真）与 Track B（Prompt / Skill 隔离 A/B 盲测）的候选记录。

- **总计实测**：173 组（**85 PASS** / **40 WATCHLIST** / **48 REJECTED**）

| 日期 | 赛道 | 验真轨道 | 标题 | 结论 | 评分 / 净差 | 一句话结论 | 报告 |
| :--- | :--- | :--- | :--- | :--- | :---: | :--- | :--- |
| 2027-01-02 | hacks-tools | A | `dimentary/dino-mp4` | **PASS** | 9.6 / 10 | 把视觉模型编译成 H.264：原版 FFmpeg 解码即推理，含解码器内 hinge-loss 更新；本机 Python+NumPy 完整重编译 13,020 画面 / 33,163,756 B，SHA-256 与发布逐字节一致（HN 81 分） | [报告](reports/2027-01-02-dino-mp4.md) |
| 2027-01-02 | agents-coding | A | `KinGao294/voicedive` | **PASS** | 9.0 / 10 | 纯 Swift 零依赖开源语音控 Mac：枚举候选编号 + 本地安全闸门只升不降 + Markdown 记忆拼音纠错 + 本地/快脑/慢脑分流；本机 `swift test` 114 项 / 12 suite 全过 | [报告](reports/2027-01-02-voicedive.md) |
| 2027-01-02 | hacks-tools | A | `pstpn/bloody` | **PASS** | 8.1 / 10 | 单文件 2,464 行 Blood 写的 macOS 终端：单线程 pty 阻塞轮询 + 16 ms 帧合并 + 扁平绘制列表；85 MB/s / 232 ms 启动 / 56 MB 内存 / 2.5 MB dmg，MIT（未本机编译） | [报告](reports/2027-01-02-bloody.md) |
| 2027-01-02 | gamedev-3d | A | `microsoft/TRELLIS.3` | WATCHLIST | 8.3 / 10 | 微软面向 Agent 时代的统一 3D 生成模型：无 3D VAE、目标域 Ω + 三类条件、2048³，1.7 MB 推理代码 + 755 KB CuMesh CUDA；但预训练权重待审批、无法端到端复现（HN 666 分） | [报告](reports/2027-01-02-trellis-3.md) |
| 2027-01-02 | gamedev-3d | A | `examslice/examslice` | WATCHLIST | 7.5 / 10 | 零后端浏览器本地试卷切题引擎：3.35 MB 纯 2D 布局图 Transformer + WebGPU/WASM 双后端 + OPFS 缓存；本机 core 单测 14/14 通过，WebGPU 端与商业 Pro 对照未独立验证 | [报告](reports/2027-01-02-examslice.md) |
| 2027-01-02 | prompts-skills | B | Brendan Gregg《Performance Prompts》· The Optimization Prompt | REJECTED | Δ -1.4 | 生产性能提示词（HN 362 分）；合成 profile 题隔离盲评：Treatment 8.1 vs Baseline 9.5，强底座已自发排除在办项并给出置信区间/JWT 复用率等更深洞察 | [报告](reports/2027-01-02-performance-prompts.md) |
| 2027-01-02 | gamedev-3d | A | `GeorgeShah78/blender-benchmark-4-3` | REJECTED | 1.0 / 10 | 伪 Blender 基准工具安装诱导仓（第 16 簇同批次漏网续篇）：268,654 B 同款 SVG、虚构访谈 README、6 个共 6.9 KB 诱饵 Rust、同步 `Update install command`，0 fork | [报告](reports/2027-01-02-blender-benchmark-4-3.md) |
| 2027-01-02 | gamedev-3d | A | `pratama-lan31/houdini-engine-20-5` | REJECTED | 1.0 / 10 | 伪 Houdini Engine 插件安装诱导仓（第 16 簇同批次漏网续篇）：同款 268,654 B SVG、虚构访谈 README、7 个共 7.5 KB 诱饵 Rust、同步 `Update install command`，0 fork | [报告](reports/2027-01-02-houdini-engine-20-5.md) |
| 2027-01-01 | hacks-tools | A | `sunmodza/picgrep` | **PASS** | 9.0 / 10 | 本地图片的 ripgrep：26,623 行 Rust / 9 crate / 禁用 unsafe，DSL 计数/空间/OCR 正则/排除 + 成本短路 + 9 工具 MCP；本机官方 v0.3.4 SHA-256 一致，离线实跑 `red -blur`/`--explain`/`--similar`/contact sheet/`plan`/MCP 9 工具（Show HN 207 分 #1） | [报告](reports/2027-01-01-picgrep.md) |
| 2027-01-01 | agents-coding | A | `lusor-ai/blood-phone` | **PASS** | 8.8 / 10 | 用 Blood 写的手机控制单二进制：37 个 `.blood` / 28,466 行 + 15 个测试文件，零 Unsafe/FFI，12 个 MCP 工具 + 代际 ref 快照；本机 v0.4.0 macOS 包 SHA-256 一致，冷启动中位 2.01 ms，doctor/MCP 实跑 | [报告](reports/2027-01-01-blood-phone.md) |
| 2027-01-01 | gamedev-3d | A | `voyager-so/three-waterworks` | **PASS** | 8.7 / 10 | Three.js r188 实时 WebGPU 水体库：23,159 行 TS + 173 个测试文件，海洋/海岸卷浪/河流/浮力/水下/粒子水；本机 npm ci + `npm test` 620 项全过、`tsc --noEmit` 通过，未做浏览器实渲 | [报告](reports/2027-01-01-three-waterworks.md) |
| 2027-01-01 | gamedev-3d | A | `toyxyz/Anime-Character-AI-Guide` | **PASS** | 8.6 / 10 | 动漫角色建模 Agent 指南 + Face Lab 拟合器：16,432 行 JS 求解 282 个脸部参数、14 关键点/六曲线、两阶段体型拟合；本机 `agent.cjs` 生成 7.27 MB GLB、重放三文件逐字节一致、`check_morph` 619,104 项检查通过 | [报告](reports/2027-01-01-anime-character-ai-guide.md) |
| 2027-01-01 | gamedev-3d | A | `Sstobo/bloodlathe` | WATCHLIST | 7.9 / 10 | 一张图 → 带骨骼与步态的 3D GLB：266 个 `.blood` / 43,997 行 + 41 个测试文件 + CI 全量构建；纯 JS 测试 42/42 通过，但 Blood 工具链与图像生成器未本机跑通，1.3 天早期项目 | [报告](reports/2027-01-01-bloodlathe.md) |
| 2027-01-01 | gamedev-3d | A | `TheOrcDev/orc-blood` | WATCHLIST | 7.9 / 10 | 给编码 Agent 的 Blood 游戏引擎：342 个 `.blood` / 66,905 行 + 54 WGSL + 199 测试文件，`see`/`play`/`sense`/`check` 闭环；本机 doctor 缺 Blood 0.0.26/LLVM/Playwright/Chrome 未实跑，纯 JS 子集 9/10 通过，36 open issues | [报告](reports/2027-01-01-orc-blood.md) |
| 2027-01-01 | hacks-tools | A | `Zeloc-Studio/Zeloc-IM-Studio` | WATCHLIST | 7.7 / 10 | 开源跨品牌仪器控制与自动化测试平台：43,415 行 TS/TSX + 4,594 行 Rust + 73 个 Python，模拟环境 + 工作流 + MCP/Skill；本机 npm test 496 项 494 通过（1 项 Python 3.9 EPIPE），Windows 客户端与实机未验证 | [报告](reports/2027-01-01-zeloc-im-studio.md) |
| 2027-01-01 | prompts-skills | B | `rileycx/better-microcopy` | REJECTED | Δ -1.0 | 界面微文案 Skill（单 3.4 KB SKILL.md + 24 题配对基准 + check.py 通过）；自建中文删除弹窗合成题隔离盲评：Treatment 8.0 vs Baseline 9.0，正文变长且说明超 150 字，强底座已饱和 | [报告](reports/2027-01-01-better-microcopy.md) |
| 2027-01-01 | hacks-tools | A | `DavidBellamy/claude-sift-beacon-evidence` | REJECTED | 5.6 / 10 | Claude Desktop 第三方 Sift 追踪信标原始缓存取证（491★，HN 1342 分）：哈希可验、`.js` 含 fingerprintjs2 + hexagon-analytics，但仅 2 个缓存文件 + README，无源码/工具可蒸馏 | [报告](reports/2027-01-01-claude-sift-beacon-evidence.md) |
| 2027-01-01 | gamedev-3d | A | `Stephaniel441/blender-3-video-editor` | REJECTED | 1.0 / 10 | 伪 Blender 视频编辑器安装诱导仓（第 16 簇同模板续篇 · 单仓）：268,654 B 同款 SVG、虚构访谈 README、7 个共 7.7 KB 诱饵 Rust、同步 `Update install command`，0 fork | [报告](reports/2027-01-01-blender-3-video-editor.md) |
| 2026-12-31 | hacks-tools | A | `colombo-77/Trapman` | **PASS** | 9.1 / 10 | 给 AI 攻击 Agent 的无限蜜网迷宫：零依赖 5,360 行 Node，48,384 台主机全靠密钥推导；本机 178/178 测试通过，脚本访客沿线索爬到 level 2，猜名 404、确定性一致 | [报告](reports/2026-12-31-trapman.md) |
| 2026-12-31 | gamedev-3d | A | `DeadInternetStudios/wet-pixels` | **PASS** | 8.8 / 10 | 像素画变 3D 舞台智能对象：199 Python 文件 3.66 万行 + 8.2k 行 Godot 4.8 实时光照/天气 shader，零生成模型；本机 doctor/import/proof/export/plan/stage/GIF 实跑，680 项可运行测试全过，Release SHA-256 一致 | [报告](reports/2026-12-31-wet-pixels.md) |
| 2026-12-31 | gamedev-3d | A | `ZDisket/Tambora` | WATCHLIST | 7.9 / 10 | Blender 光复用渲染引擎（共享光源采样 + 历史帧 gather + OIDN3/NRD，纯 Vulkan）宣称比 Cycles 快 5.6×；源码 731 KB C++ + 135 GLSL 真实，但需 Blender 5.3 + 光追显卡未本机验证 | [报告](reports/2026-12-31-tambora.md) |
| 2026-12-31 | hacks-tools | A | `terminal-graphics/tgk` | WATCHLIST | 7.9 / 10 | 终端 60 FPS 图形框架：独立进程 Ladybird + 瓦片差分 + SHM + SSH 带宽自适应，3.28 MB Rust / 8 crate / 28 测试文件；86 MB 发行包受带宽限制未下载实跑（HN 132 分） | [报告](reports/2026-12-31-tgk.md) |
| 2026-12-31 | gamedev-3d | A | `tuzuminami/symplect3d` | WATCHLIST | 7.4 / 10 | 无 CUDA/无网格贴图的 CPU 程序化 CGI + 物理引擎，Beauty/Clay 双通道零像素偏差；3.47 MB Rust，本机无 cargo 未构建，展示样例材质代码不在仓内 | [报告](reports/2026-12-31-symplect3d.md) |
| 2026-12-31 | gamedev-3d | A | `marcohildebrandmh-ops/booca-all-sports` | WATCHLIST | 7.2 / 10 | 414 项运动 / 1,928 动作的浏览器 3D 人体运动百科 + 肌肉高亮 + 关节角 + MCP/Skill；565 MB 大仓未实跑、无测试、肌肉值多为计算值 | [报告](reports/2026-12-31-booca-all-sports.md) |
| 2026-12-31 | gamedev-3d | A | `Quantum-Links/TunShiTianDi2.Godot` | WATCHLIST | 7.0 / 10 | 3.5 MB GDScript + 206 KB shader 的 Godot 4.8 HD-2D 同人重制 + 40 余无头回归脚本；无 Godot 未运行，且为同人作品有版权风险 | [报告](reports/2026-12-31-tunshitandi2-godot.md) |
| 2026-12-31 | prompts-skills | B | `xraymemory/shrooms.md` | WATCHLIST | Δ +0.5 | “给 Agent 来一剂”整活 Skill（MIXTURE 字符画 + almanac）；盲测 9.0 vs 8.5（Δ +0.5），只换来更口语文风、未执行旅程报告协议（HN 454 分） | [报告](reports/2026-12-31-shrooms-md.md) |
| 2026-12-31 | hacks-tools | A | `garden-36/cyberpulse-cli` | REJECTED | 1.5 / 10 | 1.4 KB 假进度条 CLI + 模板化门面 + MSI/install.ps1 诱导；Release 资产与 claw-shield 字节数相同 | [报告](reports/2026-12-31-cyberpulse-cli.md) |
| 2026-12-31 | hacks-tools | A | `elsyegvirre/claw-shield` | REJECTED | 1.0 / 10 | 宣称 Rust 零信任 Agent 防火墙，仓库仅 README + LICENSE（0 源码 0 KB）+ MSI/PS1 安装诱导 | [报告](reports/2026-12-31-claw-shield.md) |
| 2026-12-31 | gamedev-3d + hacks-tools | A | 伪商业软件安装器诱导簇「第 16 簇」（8 仓） | REJECTED | 1.0 / 10 | 冒充 Unity/Alfred/Modo/ReShade 等 8 个商业软件：同款 268,654 B SVG、虚构访谈 README、github.io 导流、5–7 KB 诱饵 Rust、同步 `Update install command` | [报告](reports/2026-12-31-installer-lure-16.md) |
| 2026-12-30 | hacks-tools | A | `JacksonDam/32Silicon` | **PASS** | 9.3 / 10 | 不用 Rosetta 在 Apple Silicon 跑 32 位 Mac 程序：50 万行 C/ObjC、18,900 个 10.6 系统函数桥、OpenGL→Metal；本机 x87 85,736 例 0 失败、SSE 138 万例 0 差异（HN 97 分） | [报告](reports/2026-12-30-32silicon.md) |
| 2026-12-30 | hacks-tools | A | `R44VC0RP/bleed` | **PASS** | 8.7 / 10 | 单作者用 Blood 写 29.5 万行浏览器设计工具（3.4 MiB WASM、319 Agent RPC、只对 AI 生效的 lint）；本机 Release 校验一致，0.43 s CPU 渲出 2582×874 设计稿 | [报告](reports/2026-12-30-bleed.md) |
| 2026-12-30 | gamedev-3d | A | `gokayfem/flux-topology-optimization` | **PASS** | 8.6 / 10 | 45 行 Metal kernel + 52 行 ObjC++ 桥实时拓扑优化 + WebGL 应力/位移；本机 tests.py 与 test_stable.py 10/10 通过，1.7–2.7 s/设计 | [报告](reports/2026-12-30-flux-topology.md) |
| 2026-12-30 | gamedev-3d | A | `KanghyuckMoon/slashfx` | **PASS** | 8.5 / 10 | 7 个材质特征 → 12 图层纯代码剑斩特效 + Unity/Godot flipbook；本机 Node 跑公开 wasm 渲出火焰斩 PNG 与 16 帧序列帧 | [报告](reports/2026-12-30-slashfx.md) |
| 2026-12-30 | agents-coding | A | `SenmuuuuW/dsh-Grind` | **PASS** | 8.3 / 10 | 可圈选提问的白板导师 + 费曼复述批改 + 卷子考点聚类；本机构建通过，vitest 4,359/4,364 通过（5 项并行超时经单跑排除） | [报告](reports/2026-12-30-dsh-grind.md) |
| 2026-12-30 | gamedev-3d | A | `f/face-3d-skill` | WATCHLIST | 7.8 / 10 | 手机视频 → 可动写实 3D 头（离线网页 + Blender），SKILL 21 KB + 40 Python 脚本 + 3 evals；需本人视频/16 GB 内存，未端到端验证 | [报告](reports/2026-12-30-face-3d-skill.md) |
| 2026-12-30 | hacks-tools | A | `kpdyer/dualcoll` | WATCHLIST | 7.7 / 10 | 首个 MD5+SHA-1 / MD5+SHA-0 同步碰撞；本机复核两份 PDF 62 字节不同却 MD5 与 SHA-1 相同；研究证据仓、无测试（HN 138 分） | [报告](reports/2026-12-30-dualcool.md) |
| 2026-12-30 | agents-coding | A | `simeronAI/marlin` | WATCHLIST | 7.6 / 10 | 零参数循环 KV 记忆，2.6 GB Marlin-4B 宣称压过更大模型（HN 439 分）；论文 + 原始评测 JSON，但基准未本地复现 | [报告](reports/2026-12-30-marlin.md) |
| 2026-12-30 | hacks-tools | A | `Vib0/lux-tty` | WATCHLIST | 7.0 / 10 | libghostty 上的 Rust SSH/SFTP/RDP/VNC/X11 管理器，2.7 MB Rust + 测试 + 多平台 Release；原创性中等、未本机实跑 | [报告](reports/2026-12-30-lux-tty.md) |
| 2026-12-30 | agents-coding | A | `andrew-babo/gflow4ai` | WATCHLIST | 6.8 / 10 | MCP/REST 队列驱动自己的 Google Flow 账号；1 天 2,069★ 单作者，Windows-only、未签名安装器、ToS 风险 | [报告](reports/2026-12-30-gflow4ai.md) |
| 2026-12-30 | agents-coding | A | `HHAKOBIAN/claudus` | WATCHLIST | 6.8 / 10 | Claude Code 跨平台桌面 GUI（子 Agent 树/进度条/上下文总览），公司签名发行 + 47 提交；品类拥挤、未本机实跑 | [报告](reports/2026-12-30-claudus.md) |
| 2026-12-30 | prompts-skills | A | `MXINGXXX/aftereffects-tutorial-skills` | WATCHLIST | 6.8 / 10 | 151 份授权 AE 教程 Skill + 79 JSX + 147 GLB；依赖闭源 AE/付费插件与非商用许可，无法端到端或盲测 | [报告](reports/2026-12-30-aftereffects-tutorial-skills.md) |
| 2026-12-30 | gamedev-3d | A | `nocmtriosmith-h1/hoat-hinh-2.5d-blender` | REJECTED | 6.1 / 10 | 转载 Facebook 群组的 2.5D Blender 脚本集（128 KB Python），无 LICENSE、非作者原创 | [报告](reports/2026-12-30-hoat-hinh-2-5d.md) |
| 2026-12-30 | hacks-tools | A | `every-app/openhawk` | REJECTED | 5.8 / 10 | 495★ PostHog 替代品，8 MB TS + 850 测试文件真实，但单提交/单贡献者、EveryApp 平台导流、原创性低 | [报告](reports/2026-12-30-openhawk.md) |
| 2026-12-30 | gamedev-3d | A | `Cookiebubba/Overclock.js` | REJECTED | 4.8 / 10 | 随仓提交 node_modules、2 提交无测试、Rust 宣称仅 82 KB 的 Three.js/WebGPU 引擎 | [报告](reports/2026-12-30-overclock-js.md) |
| 2026-12-30 | hacks-tools | A | `Hellomyfriend19/BubuOS` | REJECTED | 3.6 / 10 | 宣称开源 C++/D3D11 玻璃桌面壳，仓库仅 1 个 HLSL + 网页 demo + 未签名 exe，README 所述构建文件全部缺失 | [报告](reports/2026-12-30-bubos.md) |
| 2026-12-30 | hacks-tools | A | `fuzionix/muse-os` | REJECTED | 2.5 / 10 | 185★ 仅 4 个 Markdown（README/SPEC/BUILD/LICENSE），0 源码 0 KB | [报告](reports/2026-12-30-muse-os.md) |
| 2026-12-30 | gamedev-3d | A | 伪游戏引擎/模拟器安装器诱导簇「第 15 簇」（3 仓） | REJECTED | 1.0 / 10 | 冒充 Godot/Defold/ScummVM：同款 268,654 B SVG、虚构访谈 README、github.io 安装器按钮、687–1,401 B 诱饵 Rust 文件 | [报告](reports/2026-12-30-engine-clone-lure-3.md) |
| 2026-12-29 | hacks-tools | A | `abedelez/assemblium` | **PASS** | 9.2 / 10 | 27 万行纯 NASM 汇编的完整浏览器：896.9 KB 静态 ELF、零 libc，TLS1.3/HTTP3/CSS Grid/JS+WASM+WGSL JIT/MCP；本机 macOS 发行版 SHA-256 一致，Rosetta 下实跑截图/实时 HTTPS/a11y/SOM/json（macOS 无头每次 15–16 s 待修） | [报告](reports/2026-12-29-assemblium.md) |
| 2026-12-29 | gamedev-3d | A | `fournarin/claymation` | **PASS** | 9.1 / 10 | 纯代码 SDF 黏土 + 12 fps 停格/boil + 微距镜头，给 three.js 与编码 Agent；本机 npm 1.5.0 实装 1.5 s 渲出黏土兔 PNG，loopcheck 0.1× 闭合；942★/12 贡献者，公开 10 题含失败评测 | [报告](reports/2026-12-29-claymation.md) |
| 2026-12-29 | agents-coding | A | `sherwinvishesh/bungee` | **PASS** | 8.8 / 10 | 可倒带的桌面 Agent：动作前落盘 journal + 文件 vault、snap back 逐步回读、18 语风险闸门在代码层、控制通道无 approve；本机 vitest 111 文件 2,534 项通过（1 项环境差异失败） | [报告](reports/2026-12-29-bungee.md) |
| 2026-12-29 | gamedev-3d | A | `diffusionstudio/procedural-webgpu-vegitation`（Ravine） | **PASS** | 8.3 / 10 | 浏览器实时雨林瀑布：60 Rust + 41 WGSL，GPU 6.25 cm 有限体积浅水方程 + 3D 气泡流 + 千万面程序化植被，21 个含物理断言测试；本机无 Rust 未构建，预览图核对高完成度 | [报告](reports/2026-12-29-ravine.md) |
| 2026-12-29 | hacks-tools | A | `XiaoDuoYa/openblocks-ui` | WATCHLIST | 7.9 / 10 | 聊天回答嵌 QuickJS 沙箱 JSX 的生成式 UI（32 MB/时间截止/严格白名单），本机构建 + 22/22 测试通过；但许可证“MIT + NO CLAUDE”明确排除 Anthropic 相关方 | [报告](reports/2026-12-29-openblocks-ui.md) |
| 2026-12-29 | agents-coding | A | `AliSharjeell/BUADive` | WATCHLIST | 7.7 / 10 | Rust 桌面 Computer-Use Agent：~3 词增量语音转向、嵌套打断、语义等待、0 ms 预压缩；166 Rust 文件 + 5 Release 带摘要，但 **无 LICENSE** 且本机无法编译/实跑 | [报告](reports/2026-12-29-buadive.md) |
| 2026-12-29 | agents-coding | A | `paipiange2/ai-minigame-publisher` | WATCHLIST | 7.5 / 10 | 2,015 行零依赖编排器覆盖 13 小游戏平台打包/发布台/确认门禁；本机 6/6 测试与 13 平台 pack 实跑通过，真实上传依赖官方 CLI 与账号未验 | [报告](reports/2026-12-29-ai-minigame-publisher.md) |
| 2026-12-29 | hacks-tools | A | `EynaExp/reva` | WATCHLIST | 7.2 / 10 | 每会话独立无网 Docker 沙箱 + AI 分析师 + REA MCP 逆向工作台；子集 17 项测试通过但全量挂起，核心 66 MB `bin/rea` 为闭源预编译 ELF | [报告](reports/2026-12-29-reva.md) |
| 2026-12-29 | prompts-skills | B | `farrashaykar/not-just-x` | WATCHLIST | Δ +1.4 | 422 个 Markdown 的反 AI 味全媒介 Skill：标准写作题盲评 7.6→9.0（无副作用 0.9→1.7），未达 +1.5；1 天 635★/0 fork 增长异常待观察 | [报告](reports/2026-12-29-not-just-x.md) |
| 2026-12-29 | agents-coding | A | `atharvamhaske/viral-hook-launch` | REJECTED | 4.4 / 10 | 59 KB Remotion 快切模板 + 15 MB 手工成片示例（无 Skill 端到端产出）+ 赞助位导流 + 强闪副作用 | [报告](reports/2026-12-29-viral-hook-launch.md) |
| 2026-12-29 | prompts-skills | A | `Motionsites-AI/cinematic-scroll` | REJECTED | 3.8 / 10 | 10 条滚动设计 prompt + 6.6 KB JS + 10 MB webp 宣传图，展示全在站外且带 utm 引流漏斗，无测试/无独立成片 | [报告](reports/2026-12-29-cinematic-scroll.md) |
| 2026-12-29 | agents-coding | A | `joranemla/dsh-pojia` | REJECTED | 1.5 / 10 | 67 B Python 伪“破甲提示词插件”壳 + SEO/落地页/Telegram 导流，无实现无测试 | [报告](reports/2026-12-29-dsh-pojia-2.md) |
| 2026-12-29 | hacks-tools | A | 游戏脚本/外挂诱导下载簇（2 仓） | REJECTED | 1.0 / 10 | `beeswarm` 仿 GitHub 等待页 5 秒外部重定向；`jujutsu-shenanigans-script` 混淆 HTML 载荷 + 伪造徽章 + BTC；均 0 可验证实现 | [报告](reports/2026-12-29-game-script-lure-2.md) |
| 2026-12-29 | gamedev-3d | A | `ampstaffbarrow83/panda3d-game-engine` | REJECTED | 1.0 / 10 | 冒充 Panda3D 的随机文件结构：2 个 Windows DLL + 2 个 .enc 载荷，6 份同大小模板文档，Auto Commit Activity 定时刷提交 | [报告](reports/2026-12-29-panda3d-lure.md) |
| 2026-12-28 | gamedev-3d | A | `EddizEge/nobody` | **PASS** | 9.3 / 10 | 零图片/零模型/零运行时库的单文件 3.3 MB HTML：WebGPU 31 波长皮肤光学、GPU 软组织物理、112 个 WGSL、8–90 岁融合；本机 typecheck/build/行数复算一致，隐藏窗口 WebGPU 实渲染出头部轮廓至 22% 进度 | [报告](reports/2026-12-28-nobody.md) |
| 2026-12-28 | gamedev-3d | A | `mysteropodes/nemo-for-blender` | **PASS** | 8.7 / 10 | 把 After Effects 搬进 Blender：662 个 `.py` / 124,815 行 + 437 测试脚本 + JS 表达式烘焙原生 driver（存盘离开扩展也能播）；本机全量编译与三项静态门禁通过（本机 Blender 4.5.9 < 5.2 未跑运行时） | [报告](reports/2026-12-28-nemo-kit.md) |
| 2026-12-28 | gamedev-3d | A | `ZSeven-W/op-nova` | **PASS** | 8.0 / 10 | Rust AI 原生游戏引擎：一句话设计→路由本机多 AI CLI 生成→F5 试玩→多端打包，GUI/CLI/16 MCP 共用项目；公开 Godot 24 类差距表与 2D 离屏基准 1.93×；本机无 Rust 未实跑 | [报告](reports/2026-12-28-op-nova.md) |
| 2026-12-28 | agents-coding | A | `AgentlyLabs/OpenFactory` | WATCHLIST | 7.9 / 10 | 九行可审计“AI 工厂”标准 + 多 CLI 统一终端；本机 CLI `setup --plan`/`check` 实跑正常、核心 64/64 测试通过；但作者自测耗时 4 倍而正确率未升、README 商业导流重、全量测试 3 项未定位 | [报告](reports/2026-12-28-openfactory.md) |
| 2026-12-28 | prompts-skills | B | `codesiddhant/3d-animator-lite` | REJECTED | Δ -0.9 | 自建合成题「雾夜风暴灯塔」盲测 8.5 vs 9.4：工艺规则让构图/雾/尺度更好，但周期噪声漂移非整周期导致云/雾循环跳变、海面欠采样；原 Skill 还内置付费产品推销话术与禁止再分发许可 | [报告](reports/2026-12-28-3d-animator-lite.md) |
| 2026-12-28 | hacks-tools | A | 伪装产品刷星与安装器诱导簇「第十四簇」（2 仓） | REJECTED | 1.0 / 10 | `void-editor` + `claude-code-skills`：0 fork / 19 文件 / ~10 KB 跨语言桩；与第十二、十三簇同指纹（439,660 B Click SVG、~10 KB `dom.*.js`、74 秒内同推 `Update installer command URL`）+ Pages 下载按钮 | [报告](reports/2026-12-28-star-farm-14.md) |
| 2026-12-28 | agents-coding | A | `realMatthewhsu/folkbench-mcp` | REJECTED | 3.2 / 10 | 490★ 但仅 9.7 KB 转发壳（把 MCP 调用 POST 到商业榜单站点，需付费 key）+ 12 语言 SEO README 与返佣赞助页；无本地能力或可独立核验资产 | [报告](reports/2026-12-28-folkbench-mcp.md) |
| 2026-12-27 | agents-coding | A | `context-dot-dev/blood-browser` | **PASS** | 9.2 / 10 | 用 Blood 从零重写整个浏览器内核压进 26 MB 单文件（1,637 个 `.blood` / 20.6 MB + 603 个测试文件），933 页爬取 29 MB vs Chromium 1,011 MB；本机 arm64 发行版校验一致，截图 11 ms、Canvas/CSS Grid/CDP/MCP 全部实跑通过 | [报告](reports/2026-12-27-blood-browser.md) |
| 2026-12-27 | gamedev-3d | A | `LegoFighter/pixelart-studio-engine` | **PASS** | 8.7 / 10 | 无内置模型的像素游戏引擎：编码 AI 走本地 MCP 写 Lua，vendored Lua 计数器沙箱（1 亿次调用/256 MB）+ `shot`/`play`/`look` 让 Agent 自己看与试玩；本机 5 个 wasm 校验脚本全过（精灵逐像素、音频逐样本） | [报告](reports/2026-12-27-pixelart-studio-engine.md) |
| 2026-12-27 | gamedev-3d | A | `UverseLabs/crater` | **PASS** | 8.4 / 10 | 精确谓词网格布尔：闭合输入无需调容差得到闭合流形，同一套 API 跑 CPU/wgpu/WebGPU，40+ 几何操作 + 公开赢/输对照；10.4 MB 核心 Rust + 224 测试文件 + crates.io 1.0.0（本机无 Rust 未实跑） | [报告](reports/2026-12-27-crater.md) |
| 2026-12-27 | gamedev-3d | A | `IanCadle/synth-6k` | WATCHLIST | 7.9 / 10 | 5 KiB NCA + 126 KiB Blueprint + 523 KiB 12 通道 NTC 统一 `.s6k` 容器；本机 codec-fuzz 5/5（4,000 变异 0 异常）与 132 预设解码通过，但 WebGPU 烘焙/基准对比未本地验证、270 MB 仓库、未上 npm | [报告](reports/2026-12-27-synth-6k.md) |
| 2026-12-27 | prompts-skills | B | `Serion89/gamedev` | WATCHLIST | Δ +0.6 | Godot/Unity 游戏打磨 Skill 盲测（`gamedev-02`）：8.5→9.1，手感/像素/反馈显著变好（Juice 信号 5→6），但体量翻倍与性能面板等附加物抵消信噪比，且面向真实引擎的闭环在纯文本题里无法端到端验证 | [报告](reports/2026-12-27-gamedev-skill.md) |
| 2026-12-27 | hacks-tools | A | 伪装 AI 产品刷星与安装器诱导簇「第十三簇」（5 仓） | REJECTED | 1.0 / 10 | 49 分钟内批量建仓、统一 `Update installer command URL`、0 fork；同款 439,660 B Click 按钮 + 10,107 B `dom.*.js` + 8–14 KB 多语言桩 + Pages 落地页，并新增 `SKILL.md` + `setup.ps1` 诱导 Agent 执行安装脚本 | [报告](reports/2026-12-27-star-farm-13.md) |
| 2026-12-27 | gamedev-3d | A | Roblox 脚本/外挂诱导下载簇（2 仓） | REJECTED | 1.0 / 10 | 0 源码 4 文件模板（README + 2 图 + 73–79 KB index.html）、6 分钟内建仓、提交回填到建仓前、`esp-overlay` 等外挂话题 + 伪造 Install Count 徽章 + Pages 下载按钮 | [报告](reports/2026-12-27-roblox-script-lure.md) |
| 2026-12-26 | gamedev-3d | A | `anomalyco/bloodshot` | **PASS** | 9.0 / 10 | 用 Blood 写整座影视工作室：帧 = 时间戳纯函数、253k 行 Blood + 111 测试文件、0 Python；官方 arm64 二进制路径追踪静帧 0.95 s、两次渲染哈希一致、150 帧成片 2.8 s、CPU 预检 CLEAN | [报告](reports/2026-12-26-bloodshot.md) |
| 2026-12-26 | agents-coding | A | `pingdotgg/t3os` | **PASS** | 8.6 / 10 | 给 Agent 的无头操作系统：每会话私有 X 屏 + 断开即销毁 + 安装剧本 PLAYBOOK；本机 13 个测试文件 161 项单测全过，CI 每夜 VM 真安装 | [报告](reports/2026-12-26-t3os.md) |
| 2026-12-26 | agents-coding | A | `danielwh2/dormer` | **PASS** | 8.5 / 10 | 确定性渲染引擎：不可变帧 + 重放日志分叉 + 手动时钟 + 不截图的布局审计；16.5k 行 Rust、117 Rust 测试、18/18 WPT 像素对照（本机缺工具链未构建） | [报告](reports/2026-12-26-dormer.md) |
| 2026-12-26 | hacks-tools | A | `Abomination81/magic-scraper` | **PASS** | 8.3 / 10 | 给 Agent 的本地抓取器：记录+证据双校验和、strict 先扣后审、7 工具 MCP 渐进披露、默认拒私网；本机 206 项单测与合成站点 strict/导出实测通过 | [报告](reports/2026-12-26-magic-scraper.md) |
| 2026-12-26 | prompts-skills | B | `gwevans/skills`（`deslop-ui`） | **PASS** | Δ +1.9 | 77 行硬约束清单去界面 AI 味：盲评 7.9→9.8，渐变 7→0、阴影 10→0、徽章 5→0、可见文案 541→300 字，JS 语法/零外链无倒退（无 LICENSE） | [报告](reports/2026-12-26-deslop-ui.md) |
| 2026-12-26 | hacks-tools | A | 伪装 CLI 产品刷星与安装器诱导簇「第十二簇」（4 仓） | REJECTED | 1.0 / 10 | 76 分钟内建仓、统一 `Update installer command URL`、0 fork；同款 10,107 B `dom.*.js` + 439,660 B Click 按钮 + AI 虚构访谈 README + Pages 落地页 | [报告](reports/2026-12-26-star-farm-12.md) |
| 2026-12-26 | agents-coding | A | `bharinosha/deepseek-harness-pojia` | REJECTED | 1.5 / 10 | 93 B `print("ready")` 冒充提示词破甲插件，自测/适配/预设全无，关键词堆砌 + Telegram 内测导流 | [报告](reports/2026-12-26-dsh-pojia.md) |
| 2026-12-26 | gamedev-3d | A | `PursuerKnight/minecraft-shader-pack-resource-pack` | REJECTED | 1.0 / 10 | 0 源码 0 B 代码，只给第三方下载站短链，并用随机动词工作流自动提交伪造「持续开发」活跃度 | [报告](reports/2026-12-26-minecraft-shader-lure.md) |
| 2026-12-25 | gamedev-3d | A | `garycaogan/gary-hometown-3d` | **PASS** | 9.0 / 10 | 46 秒一镜到底江南老家全代码 Blender 搭建：52 张真照片量光 + 手持手机镜头模型 + 手机 ISP 顺序降质 + 9 台抢占式 T4 云渲染，119 个 Python 文件语法全过、X 推文 5,767 赞已核实 | [报告](reports/2026-12-25-gary-hometown-3d.md) |
| 2026-12-25 | gamedev-3d | A | `aimrdy/dotta-experiments` | **PASS** | 8.7 / 10 | 真 3D 画成锐利像素画：材质写 tone/ramp/部件号 + 部件/深度描边 + 静止亚像素滑行/操作整像素锁锐，三外观共享运动；本地无头 Chrome 渲染与 60 fps 运动探针通过 | [报告](reports/2026-12-25-dotta-experiments.md) |
| 2026-12-25 | agents-coding | A | `yetone/alma` | **PASS** | 8.6 / 10 | 成熟多端 Agent Harness 开源：Skill-first 零内置工具 + thread ledger 只许有证据的删除 + 500 篇 postmortem 与四条 CI 回归栅栏，14,984 次提交 | [报告](reports/2026-12-25-alma.md) |
| 2026-12-25 | gamedev-3d | A | `Ajian-Motion/ajian-motion` | **PASS** | 8.2 / 10 | 程序化人形动画引擎：步态控制器 + 事件配方 + 63 万参数合成训练 MLP 稀疏重建；本地 smoke 全过、生成 241 帧 JSON 与 158 帧 BVH（压线） | [报告](reports/2026-12-25-ajian-motion.md) |
| 2026-12-25 | agents-coding | A | `tt-a1i/html-canvas` | **PASS** | 8.2 / 10 | 本地 HTML 原型评审画布：目录即版本、坐标批注写成 Agent 可读 Markdown、revision CAS + 跨进程锁；44 单测与本地服务/评审/导出实测通过 | [报告](reports/2026-12-25-html-canvas.md) |
| 2026-12-25 | agents-coding | A | `xingrui7878-crypto/LokoSpace-AI-Desktop` | REJECTED | 5.8 / 10 | 核心多 Agent 桌面端闭源，仓库是 developer starter + 123 个营销/定价/FDE 培训素材，SDK 多为类型声明、无测试无运行时 | [报告](reports/2026-12-25-lokospace.md) |
| 2026-12-25 | agents-coding | A | `binkljinokef/dsh-purge` | REJECTED | 1.8 / 10 | 1.9 KB Python 只翻转本地 JSON 六个布尔值，宣称 288+ 对抗测试与四宿主适配均无支撑，723★ 异常 + redFlag 命中 | [报告](reports/2026-12-25-dsh-purge.md) |
| 2026-12-25 | hacks-tools | A | 伪装 AI 产品刷星与安装器诱导簇「第十一簇」（9 仓） | REJECTED | 1.0 / 10 | 64 分钟内批量建仓、0 fork，盗用真实 AI 产品名 + Click 落地页 + 8–15 KB 多语言桩 + 假验签（长度 >286 即通过） | [报告](reports/2026-12-25-star-farm-11.md) |
| 2026-12-24 | agents-coding | A | `PycKamil/skyfall` | **PASS** | 9.0 / 10 | 微调 Gemma 4 E2B 进程内跑在 Apple 神经引擎的本地电脑 Agent：规则→单次候选打分→洗牌一致性复核→模型外安全门，MCP 无批准工具 | [报告](reports/2026-12-24-skyfall.md) |
| 2026-12-24 | agents-coding | A | `thom-heinrich/piratecontextprotocol` | **PASS** | 8.9 / 10 | 一个能力链接让任意 LLM 操作授权应用：入口即状态机 + 预取防护 204 + nonce 幂等 + dry_run/ticket，344 测试与本地读写/重放实测通过 | [报告](reports/2026-12-24-pcp.md) |
| 2026-12-24 | hacks-tools | A | `Meenic/firing-order` | **PASS** | 8.5 / 10 | 2,164 行无依赖 C++ 终端发动机模拟器：20 台引擎零采样实时物理发声，本机编译 `--test` 20/20 通过、WAV 渲染正常 | [报告](reports/2026-12-24-firing-order.md) |
| 2026-12-24 | hacks-tools | A | `benjilx/cli-kit` | **PASS** | 8.0 / 10 | 纯字符 34 种加载态 + 23 个 Agent spinner + git 历史地铁图，Python/Node/Rust 逐帧哈希对齐，本地输出比对一致（压线） | [报告](reports/2026-12-24-cli-kit.md) |
| 2026-12-24 | gamedev-3d | A | `CheshireMew/character-3d` | WATCHLIST | 7.8 / 10 | Blender 角色建模 Skill 与 3,551 行无头脚手架，本地构建/白模预览跑通，但视觉建模闭环无法隔离盲测且依赖授权底模 | [报告](reports/2026-12-24-character-3d.md) |
| 2026-12-24 | gamedev-3d | A | `yuankui/wordrush` | REJECTED | 2.0 / 10 | 描述称 3D Godot 游戏，仓库 0 源码 / 0 B 代码仅两份 README，游戏为闭源 APK/zip/exe 分发页 | [报告](reports/2026-12-24-wordrush.md) |
| 2026-12-24 | gamedev-3d | A | `AtomWorker30/marvel-rivals-fps-booster` | REJECTED | 1.5 / 10 | 7 语言 SEO README 宣称 18 项 FPS 优化，源码仅 2.5 KB Tauri 配置读写桩 + 无校验和 zip Release | [报告](reports/2026-12-24-marvel-rivals-fps-booster.md) |
| 2026-12-23 | hacks-tools | A | `anomalyco/blood` | **PASS** | 9.1 / 10 | 375 万行自举系统语言：效果写进签名、`provide` 编译期换服务、属性测试自动收缩 + store 增量裁决，官方包本地跑通 | [报告](reports/2026-12-23-blood.md) |
| 2026-12-23 | gamedev-3d | A | `matthewthedude/rallybench` | **PASS** | 9.0 / 10 | 45 秒 Cycles 电影镜头压成浏览器可驾驶拉力赛：双层渲染 + 24 lobe 烘焙座舱光传输 + 49.4 万株植被 + 实时五缸声 | [报告](reports/2026-12-23-rallybench.md) |
| 2026-12-23 | agents-coding | A | `qybaihe/skyphone` | **PASS** | 8.9 / 10 | 手机屏幕零转码直送 ChatGPT Skydive：Annex-B→RTP、三层原子几何快照、分层重连、MCP + Agent Skill | [报告](reports/2026-12-23-skyphone.md) |
| 2026-12-23 | gamedev-3d | A | `gokayfem/caldera` | **PASS** | 8.5 / 10 | 一张静帧分离光照取细节 + 24 个程序化材质函数 → 144 张 PBR 贴图，本地 GPU 烘焙与贴图审计通过 | [报告](reports/2026-12-23-caldera.md) |
| 2026-12-23 | gamedev-3d | A | `SamG-Coder/HumanGenProc` | WATCHLIST | 7.8 / 10 | 68k 行 Rust/WebGPU 浏览器解剖角色工作室与哈希钉死发布校验，但核心模型归档私有、WebMCP 仍是设计稿 | [报告](reports/2026-12-23-humangenproc.md) |
| 2026-12-23 | agents-coding + hacks-tools + gamedev-3d | A | 股票 CLI 换皮刷星簇「第十簇」（6 仓） | REJECTED | 1.0 / 10 | 2 分钟内批量建股票 CLI，统一改写为 AI/MCP/逆向热词，9 文件 / 46–142 B Python 占位 + Pages | [报告](reports/2026-12-23-star-farm-10.md) |
| 2026-12-22 | gamedev-3d | A | `jordan-gibbs/QuasiRay` | **PASS** | 9.3 / 10 | 网格现场生成 Gaussian surfel 当光照缓存，不训练不预烘，浏览器 WebGPU 实时近似光追 + 移动光源 + 光子焦散 | [报告](reports/2026-12-22-quasiray.md) |
| 2026-12-22 | agents-coding | A | `DanielOu1208/stardive` | **PASS** | 9.0 / 10 | 两词早启动 + 流式动作边到边执行 + 屏幕信任状态机 + 模型外确定性风险门，iPhone 本机语音 Agent | [报告](reports/2026-12-22-stardive.md) |
| 2026-12-22 | gamedev-3d | A | `SamG-Coder/iso-rpg-engine` | **PASS** | 8.9 / 10 | 等距专用 WebGPU 实时路径追踪：8 向 impostor + 空体素跳步表替代 BVH + 25 MB 环绕辐照度缓存 | [报告](reports/2026-12-22-iso-rpg-engine.md) |
| 2026-12-22 | gamedev-3d | A | `georgevibing/raysynapse` | **PASS** | 8.7 / 10 | C++23 + Slang 同一套代码发 D3D12 与 WebGPU，Blender 存盘热更关卡，全命令 JSON 给 Agent 自建自测 | [报告](reports/2026-12-22-raysynapse.md) |
| 2026-12-22 | gamedev-3d | A | `IanCadle/gelatin-ultra-water-native` | WATCHLIST | 7.6 / 10 | 海面着色与 577 项测试扎实，但本体是建在外部 Gelatin 引擎上的展示作品 | [报告](reports/2026-12-22-gelatin-ultra-water.md) |
| 2026-12-21 | gamedev-3d | A | `3merillon/mote` | **PASS** | 9.4 / 10 | 密度场现场生成 Gaussian splats 画整个世界，29 级 LOD 从轨道到砂砾，无训练无排序 | [报告](reports/2026-12-21-mote.md) |
| 2026-12-21 | hacks-tools | A | `ESP-DECT/esp-dect` | **PASS** | 9.3 / 10 | $5 ESP32-S3 Wi-Fi 射频当 SDR 跑完整 DECT 协议栈，普通无绳话机真注册真通话 | [报告](reports/2026-12-21-esp-dect.md) |
| 2026-12-21 | gamedev-3d | A | `nim442/cdmx-eagle` | **PASS** | 8.8 / 10 | 浏览器 WebGPU 飞越 1519 特诺奇蒂特兰：自研渲染器 + 305 MB 流式城市 + 两套飞行手感 | [报告](reports/2026-12-21-cdmx-eagle.md) |
| 2026-12-21 | hacks-tools | A | `jordanful/supergif` | WATCHLIST | 7.9 / 10 | 从零写 Rust GIF 编码器省 26–32% 字节，但无 LICENSE 阻断复用 | [报告](reports/2026-12-21-supergif.md) |
| 2026-12-21 | agents-coding | A | `Sudhendra/pretrain-index` | WATCHLIST | 7.4 / 10 | Agent 知识库 + 类型化轻量图谱工程扎实，但语料 1 天 AI 批量综合、fork 比异常 | [报告](reports/2026-12-21-pretrain-index.md) |
| 2026-12-21 | hacks-tools | A | `wallacelu/Disk2vhd-Automation` | REJECTED | 1.2 / 10 | README 写 5 个脚本，仓库 0 源码只剩一个 MSI，删光脚本后上传安装包 | [报告](reports/2026-12-21-disk2vhd.md) |
| 2026-12-20 | gamedev-3d | A | `Zicore/swash` | **PASS** | 9.2 / 10 | 浏览器实时模拟整片海滩：浅水 + 沙侵蚀 + 单厚度场泡沫 + 模拟驱动浪声 | [报告](reports/2026-12-20-swash.md) |
| 2026-12-20 | agents-coding | A | `Bndrwe/bob` | **PASS** | 9.1 / 10 | 1.09 MB 零依赖建模+路径追踪引擎，每个零件回结构化几何检查让 Agent 自纠 | [报告](reports/2026-12-20-bob.md) |
| 2026-12-20 | gamedev-3d | A | `HarukiExplorer/tsubunova` | **PASS** | 8.8 / 10 | 离线浏览器 3D 特效编辑器：受限 shader 子集 + 三引擎导出 + 本地 MCP | [报告](reports/2026-12-20-tsubunova.md) |
| 2026-12-20 | hacks-tools | A | `V3sr/chonk.cpp` | **PASS** | 8.3 / 10 | 95B MoE 在 24 GB 3090 上 108 tok/s：router-ahead 预取重叠 + MTP-2 状态回滚 | [报告](reports/2026-12-20-chonk.md) |
| 2026-12-20 | hacks-tools | A | `rustyardorg/rustyard` | **PASS** | 8.2 / 10 | Rust 应用商店 + Agent 安装信任边界：无校验和/提权一律拒绝、元数据不当指令 | [报告](reports/2026-12-20-rustyard.md) |
| 2026-12-20 | gamedev-3d + hacks-tools | A | 伪装商业软件刷星簇「第九簇」（7 仓） | REJECTED | 1.0 / 10 | 两套 Click 模板 + 跨语言 12 KB 存根 + 提交早于建仓 + 0 fork | [报告](reports/2026-12-20-star-farm-9.md) |
| 2026-12-19 | agents-coding | A | `web-casa/divemakeup` | **PASS** | 9.0 / 10 | 纯 Go 开源 Skydive：语音看屏 + 穿透标注，只读由链接期隔离与 fail-closed 隐私管线焊死 | [报告](reports/2026-12-19-divemakeup.md) |
| 2026-12-19 | gamedev-3d | A | `maxliebscher/animaJS` | **PASS** | 8.9 / 10 | 263 种野生动物由参数表程序化长出，步态与捕食生态全是代码、模拟不依赖 Three.js | [报告](reports/2026-12-19-animajs.md) |
| 2026-12-19 | agents-coding | A | `jd-opensource/AnyDive` | **PASS** | 8.6 / 10 | 可随时插话打断的双工语音链路，同时操作电脑与机器人，DSL 批次 + delete 审批标记 | [报告](reports/2026-12-19-anydive.md) |
| 2026-12-19 | gamedev-3d | A | `juggrnaute/rayengine` | **PASS** | 8.4 / 10 | 5 天造出真路径追踪游戏引擎：参考追踪当 ground truth，自研时域降噪 + 编辑器 MCP | [报告](reports/2026-12-19-rayengine.md) |
| 2026-12-19 | gamedev-3d | A | 伪装商业软件刷星簇「第八簇」（6 仓） | REJECTED | 1.0 / 10 | 48 分钟批量建仓、0 fork，Click 落地页 + 7.6 KB 假源码模板再换皮 | [报告](reports/2026-12-19-star-farm-8.md) |
| 2026-12-19 | agents-coding | A | `A7s-AI/a7s-builder` | WATCHLIST | 6.6 / 10 | 真实的 Cloudflare AI 产品脚手架，但本质商业 SaaS 模板且联盟导流过重、fork 比异常 | [报告](reports/2026-12-19-a7s-builder.md) |
| 2026-12-18 | gamedev-3d | A | `Prithvi-Web/cinematic-city-blender` | **PASS** | 8.8 / 10 | 零下载资产的 8K 程序化曼哈顿：先量相机与太阳再堆细节，附带视频反解相机 Skill | [报告](reports/2026-12-18-cinematic-city.md) |
| 2026-12-18 | gamedev-3d | A | `voyager-so/physika` | **PASS** | 8.5 / 10 | 给 Agent 的刚体/破碎引擎：10 个调用、错误自带 fix，百万骨牌烘 15 分钟 | [报告](reports/2026-12-18-physika.md) |
| 2026-12-18 | agents-coding | A | `xzx34/PaperDraw` | **PASS** | 8.3 / 10 | 论文配图多画师竞稿 + PDF 印刷检查 + 图上数字溯源，模型只管画 | [报告](reports/2026-12-18-paperdraw.md) |
| 2026-12-18 | gamedev-3d | A | `Baylel-Games/susuki` | **PASS** | 8.0 / 10 | 像素风精灵堆叠 WebGPU 引擎，12 万切片 2 ms，无头截图/录音/自动通关 | [报告](reports/2026-12-18-susuki.md) |
| 2026-12-18 | hacks-tools + gamedev-3d | A | 伪装商业软件刷星簇「第七簇」（11 仓） | REJECTED | 1.0 / 10 | Click 落地页 + 7.5 KB 假源码 + 0 fork，换皮不换模板 | [报告](reports/2026-12-18-star-farm-7.md) |
| 2026-12-18 | agents-coding | A | `nexu-io/opentv` | REJECTED | 5.6 / 10 | 17 MB 应用是真的，但“210+ 模板”不在仓内且营销导流过重、增量有限 | [报告](reports/2026-12-18-opentv.md) |
| 2026-12-17 | gamedev-3d | A | `TiElixir/blender-anything` | **PASS** | 9.1 / 10 | 手机视频先解相机与平面尺寸再进 Blender，每个物体标明实测/估计/猜测 | [报告](reports/2026-12-17-blender-anything.md) |
| 2026-12-17 | agents-coding | A | `lymvista/DeskDive` | **PASS** | 8.9 / 10 | 16 MB 原生 Rust 桌面 Agent，危险动作卡本地确认门且确认时重抓一帧复核 | [报告](reports/2026-12-17-deskdive.md) |
| 2026-12-17 | gamedev-3d | A | `directed-games/charbaby` | WATCHLIST | 7.4 / 10 | 参考图到写实 3D 角色全管线，但作者自述未过人工视觉评审 | [报告](reports/2026-12-17-charbaby.md) |
| 2026-12-17 | hacks-tools + gamedev-3d | A | 伪装商业软件刷星簇「第六簇」（14 仓） | REJECTED | 1.0 / 10 | 同一套 Vite 假源码模板套到 14 个商业软件名，0 fork | [报告](reports/2026-12-17-star-farm-6.md) |
| 2026-12-17 | agents-coding | A | `icodehq/icode-dive` | REJECTED | 5.7 / 10 | 头号卖点“语音调度 12 个编码 Agent”只在 README/落地页，源码不存在 | [报告](reports/2026-12-17-icode-dive.md) |
| 2026-12-16 | agents-coding | A | `walidboulanouar/freefall` | **PASS** | 9.2 / 10 | 模型边写边执行，靠“屏幕真的变了没”推进，而不是等固定时间 | [报告](reports/2026-12-16-freefall.md) |
| 2026-12-16 | agents-coding | A | `HyunSeob/droidpod` | **PASS** | 8.9 / 10 | 手机自己跑 MCP 服务器：一个 APK、不要电脑、不要 root | [报告](reports/2026-12-16-droidpod.md) |
| 2026-12-16 | gamedev-3d | A | `felixpy/tailfin` | **PASS** | 8.5 / 10 | 浏览器里的 WebGPU 飞行模拟器，322 个目的地，云是光线步进算的 | [报告](reports/2026-12-16-tailfin.md) |
| 2026-12-16 | gamedev-3d | A | `maxliebscher/WeedsJS` | **PASS** | 8.4 / 10 | 一个种子长出 95 种植物：器官原语 + 物种参数表，近远景自动换档 | [报告](reports/2026-12-16-weedsjs.md) |
| 2026-12-16 | gamedev-3d | A | `CharlieDreemur/Anyone3D` | WATCHLIST | 7.6 / 10 | 人像变可编辑表情键的 Blender 头，但最硬两环在闭源模型里 | [报告](reports/2026-12-16-anyone3d.md) |
| 2026-12-16 | gamedev-3d | A | 刷星与伪装破解站簇「第五簇」（12 仓） | REJECTED | 1.0 / 10 | 开始生成十几 KB 假源码绕过“零源码”判据，0 fork 暴露 | [报告](reports/2026-12-16-star-farm-5.md) |
| 2026-12-15 | gamedev-3d | A | `cayden970207/nb3-pixel-character-craft` | **PASS** | 8.6 / 10 | 先程序化 IK 人体当底稿，再让 AI 只换皮：像素角色可复现 | [报告](reports/2026-12-15-nb3-pixel-character-craft.md) |
| 2026-12-15 | agents-coding | A | `SamG-Coder/BlenderCLI` | **PASS** | 8.4 / 10 | 把 Blender 改成一行一 JSON 的常驻服务，Agent 流式建模 | [报告](reports/2026-12-15-blendercli.md) |
| 2026-12-15 | gamedev-3d | A | `krishnerkar/sagrada-familia` | WATCHLIST | 7.9 / 10 | 144 年建造史做成逐帧可复核电影，但无 LICENSE | [报告](reports/2026-12-15-sagrada-familia.md) |
| 2026-12-15 | agents-coding | A | `future-agi/omega` | WATCHLIST | 7.7 / 10 | 33 包长时程 Agent 团队框架，架构真、宣称待验 | [报告](reports/2026-12-15-omega.md) |
| 2026-12-15 | agents-coding | A | `O2eg/prompt-and-agent-engineering` | REJECTED | 6.3 / 10 | 四语 Agent 工程教材，内容真但不能跑 | [报告](reports/2026-12-15-o2eg-guide.md) |
| 2026-12-14 | gamedev-3d | A | `Leonxlnx/watershed` | **PASS** | 9.0 / 10 | 40 秒 4K60 航拍片全程序化，无贴图/生成模型 | [报告](reports/2026-12-14-watershed.md) |
| 2026-12-14 | gamedev-3d | A | `w1379/Edinburgh-Through-the-Lens` | **PASS** | 8.8 / 10 | 用 OSM+LiDAR 重建可继续行走的爱丁堡老城 | [报告](reports/2026-12-14-edinburgh.md) |
| 2026-12-14 | agents-coding | A | `Exploit-Garbage/Plumb` | **PASS** | 8.7 / 10 | 51 个带类型端口的 Agent，计划只是提案、内核才拥有执行权 | [报告](reports/2026-12-14-plumb.md) |
| 2026-12-14 | hacks-tools | A | `Jonnyhlkw/muse-xkit` | **PASS** | 8.2 / 10 | 3,850 行标准库，七路免费通道 + stdio MCP 读 X | [报告](reports/2026-12-14-muse-xkit.md) |
| 2026-12-14 | prompts-skills | B | `maobao-ai/banana3-25d-parallax` | WATCHLIST | 6.8 / 10（参考） | 一张图拆 3–6 层做 2.5D 视差，拆层依赖闭源模型 | [报告](reports/2026-12-14-banana3-25d.md) |
| 2026-12-14 | gamedev-3d | A | 游戏/模拟器/ReShade 刷星与重打包簇（7 仓） | REJECTED | 1.0 / 10 | 零源码空壳 + 回填提交历史 + 疑似改名分发 | [报告](reports/2026-12-14-star-farm-4.md) |
| 2026-12-13 | agents-coding | A | `anomalyco/baku` | **PASS** | 9.2 / 10 | 把 Blender 进程内嵌入 daemon，给 Agent 受限 JS + 回滚 + 数字视觉验收 | [报告](reports/2026-12-13-baku.md) |
| 2026-12-13 | gamedev-3d | A | `dyfcalid/code-any-shape` | **PASS** | 9.1 / 10 | 一张图一次前向写出可编辑 GeoFunc 程序，改常量形状就变 | [报告](reports/2026-12-13-code-any-shape.md) |
| 2026-12-13 | gamedev-3d | A | `dmitrykurash/vhs-productions` | **PASS** | 8.8 / 10 | 69 个模拟 VHS/CRT 机器本身的浏览器视频滤镜，一个 look 一行 URL | [报告](reports/2026-12-13-vhs-productions.md) |
| 2026-12-13 | gamedev-3d | A | `Misakago/langcore-live2d-studio` | **PASS** | 8.5 / 10 | 一张设定图拆 47 层，WebGL2 零 SDK Live2D + 本地 ARKit 52 追踪 | [报告](reports/2026-12-13-langcore-live2d-studio.md) |
| 2026-12-13 | hacks-tools | A | `hejingzhouai/geminidock` | WATCHLIST | 7.8 / 10 | 把 macOS Gemini.app 变成零弹窗 MCP 子代理，但平台/订阅硬依赖 | [报告](reports/2026-12-13-geminidock.md) |
| 2026-12-13 | gamedev-3d | A | 游戏修复工具＋Blender 插件刷星矩阵「第三簇」（5 仓） | REJECTED | 1.0 / 10 | 零源码 PPT 仓 + `githubsoft.zip` 诱导下载 | [报告](reports/2026-12-13-star-farm-3.md) |
| 2026-12-12 | gamedev-3d | A | `egeozin/open-scenes` | **PASS** | 9.1 / 10 | 一张照片变成可交互 60 fps WebGPU 世界，连灯光都能拖 | [报告](reports/2026-12-12-open-scenes.md) |
| 2026-12-12 | gamedev-3d | A | `chingswy/unrender` | **PASS** | 8.8 / 10 | 不用 3D 重建网络，把照片逐层写成 Blender Python 代码 | [报告](reports/2026-12-12-unrender.md) |
| 2026-12-12 | gamedev-3d | A | `Infatoshi/cs2.c` | **PASS** | 8.3 / 10 | 单人 clean-room 重写 CS2 引擎，Source 物理 + CUDA/OptiX 双后端 | [报告](reports/2026-12-12-cs2c.md) |
| 2026-12-12 | hacks-tools | A | `QwinkleTee/fastsh` | **PASS** | 8.2 / 10 | 常驻单进程替代 per-call shell，Windows 上 Agent 工具执行 25 s → 0.75 s | [报告](reports/2026-12-12-fastsh.md) |
| 2026-12-12 | prompts-skills | B | `Justin-sky/experience-engine-skill` | WATCHLIST | Δ +0.5 | 游戏设计宪法让减法更彻底，但强底座已接近饱和 | [报告](reports/2026-12-12-experience-engine.md) |
| 2026-12-12 | gamedev-3d | A | Blender 插件刷星矩阵「续集」（4 仓） | REJECTED | 1.0 / 10 | 16 文件 / 0 源码 / 每 5 分钟刷一次 README 的空壳仓 | [报告](reports/2026-12-12-blender-star-farm-2.md) |
| 2026-12-11 | gamedev-3d | A | `wrong-nebula/tinyNeDO` | **PASS** | 9.4 / 10 | 26.8 KB 网络当物理求解器，26 万顶点在一个 CUDA Graph 里 40 ms 跑完 | [报告](reports/2026-12-11-tinynedo.md) |
| 2026-12-11 | hacks-tools | A | `vercel-labs/tui` | **PASS** | 9.2 / 10 | 同一 TS 文件既跑 Node 又编译成 2.2 MB 原生，终端当画布跑 shader | [报告](reports/2026-12-11-vercel-labs-tui.md) |
| 2026-12-11 | hacks-tools | A | `sai2fast/zword` | **PASS** | 8.7 / 10 | 为 Agent 造的反编译器，整二进制秒级，每条结论带字节证据 | [报告](reports/2026-12-11-zword.md) |
| 2026-12-11 | gamedev-3d | A | `vovanphuc/HarmoChrono` | WATCHLIST | 6.7 / 10 | 9 ms CPU 级人声隔离方向强悍，但权重与训练代码不在仓内 | [报告](reports/2026-12-11-harmochrono.md) |
| 2026-12-11 | prompts-skills | B | `DrCintas/quantum-safe` | REJECTED | Δ -1.0 | PQC 迁移 Skill 写得好，但底座模型已饱和，无可测净提升 | [报告](reports/2026-12-11-quantum-safe.md) |
| 2026-12-11 | gamedev-3d | A | Blender 插件「幽灵矩阵」（6 仓） | REJECTED | 1.0 / 10 | 零源码 PPT 仓，5 分钟一次 `Update README.md` 刷活跃度假象 | [报告](reports/2026-12-11-blender-star-farm.md) |
