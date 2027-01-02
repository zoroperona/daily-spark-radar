# 通用黑科技 / 逆向・效率・开源奇技淫巧（经双轨验真 PASS）

仅收录经 **Track A 源码验真（总分 ≥ 8.0）** 验证通过的轻量黑科技、逆向工程巧思、系统自动化与极简降维打击工具。

---

## 2027-01-02 · `dimentary/dino-mp4` — 把视觉模型编译成 H.264：原版 FFmpeg 解码 MP4 就把神经网络跑完，本机完整重编译与发布哈希逐字节一致

**一句话震撼点**：把蒸馏自 DINOv3 的 645,920 参数（198,944 非零）卷积骨干 + 5 个任务头**编译进 H.264 码流**——加权预测读两块参考画面做乘加裁剪当神经元、运动矢量寻址、参考帧存中间激活；原版 FFmpeg 解码即推理，同一冻结骨干同时做分割、相对深度、特征与跟踪，甚至把 32 个分类器权重的 hinge-loss 更新也写进解码器（4 帧实验 7,150 个编码画面只有标注画面改变，32 个权重全不同）。**本机仅用 Python + NumPy 从整数权重完整重编译 `Photos.mp4`：13,020 个编码画面、33,163,756 字节、SHA-256 `c04a0a30…`，输出 `Byte-for-byte match with the full release.`（10.5 s）；backbone-only 2,755 画面 3.3 s。**（HN 81 分）

**验真结论**（Track A，四维 **9.6 / 10** → PASS）
- 确定性探针：113★ / 8 fork / 2 open issues，1 天，NOASSERTION（随附 DINOv3 License），`hasTests: false`，`redFlags` 空；72 文件 / 17 常规源码（0.24）/ 109 KB Python；无 manifest；2 次提交。
- 源码抽读：`Compiler/avc.py`（11.7 KB）手写 H.264 Annex B 写出器（Main profile、8-bit 4:2:0、CAVLC；输入 PCM 宏块，计算画面只用 weighted prediction，整数像素运动、无残差/去块）；`Compiler/circuit.py`（4.1 KB）虚拟寄存器 = 64×32 特征图、120 个参考图槽位、`STRIDE=512`，`init(rgb)` 纯字节置换铺 48 平面；`Compiler/build.py`（3.8 KB）`attach()` 把 4 个任务头 + `sal.npz` 链接到骨干并做发布 SHA-256 比对；`Compiler/tracker.py`（36.8 KB）首帧分类器 + 循环跟踪器；`Compiler/video.py`（8.4 KB）5 帧时域深度滤波。
- 本机实测（macOS 26.5.2 arm64，Python 3.9.6 + NumPy 2.0.2）：稀疏拉取 `Compiler/` 与 `Results/` 后 `python3 Compiler/build.py --out out/full` → `Emitting 13020 pictures for z, scene, logits, indoor, outdoor, sal, macro`，33,163,756 B，SHA-256 `c04a0a3050a986b71ecd798e8f333522ae12c2d1a16a45c23b27cbc7c25be066`，与 `Results/verify-photo.json` 一致。
- 扣分点：本机无 `ffmpeg`/`ffprobe`，未实际执行解码推理与预览；作者自报性能（M4 Pro：features 9.9 张/秒、segmentation 7.7 张/秒）与迁移基准（8 类 mIoU 55.9% vs 半宽 MobileNetV1 56.4%、DINOv3 Small 73.1%）未独立复现；仓库 1 天、无测试，DINOv3 衍生模型受 DINOv3 License 约束。
- 分项：震撼度与原创性 3.0/3、源码真实性与工程 3.0/3、可蒸馏 1.9/2、信噪比与活跃度 1.7/2。

**核心原理拆解**
1. **H.264 就是微型 SIMD 机**：weighted prediction 读两块参考画面、乘权重、加偏移、裁剪 = 一个神经元；运动矢量负责寻址，参考帧保存激活；4:2:0 的 2×2 区域塞 4 亮度 + 2 色度，RGB 分平面存储，顺带得到“6 图并行”批维度。
2. **参考帧槽位即寄存器分配**：`circuit.py` 按 `STRIDE=512` 编址 120 个槽位，每条指令声明源/目的与生命周期，保证引用前已生成、用完可回收。
3. **确定性可验证编译链**：整数权重 + 确定性图 → 比特流 → MP4，全量重编译 SHA-256 与发布文件一致，天然防篡改、可复现。
4. **学习也能进解码器**：跟踪器在首帧特征与掩码上跑 4 次 hinge-loss 更新，只改变承载标注的那张画面，权重读回 32 个像素值。

**为我所用（Actionable Distillation）**
- **最小复现（本机已验证重编译；推理需 FFmpeg 8.0）**：
  ```bash
  git clone --depth 1 --filter=blob:none --no-checkout https://github.com/dimentary/dino-mp4.git && cd dino-mp4
  git sparse-checkout init --no-cone && printf '/Compiler/**\n/Results/**\n/*.py\n/docs/results.md\n' > .git/info/sparse-checkout && git checkout main
  python3 Compiler/build.py --out out/full        # 13,020 画面 / 33,163,756 B / 10.5 s，SHA-256 与发布一致
  python3 run.py --out out/maps --png photo.jpg   # 需要 PATH 里有 ffmpeg
  ```
- **确定性重编译 + 发布哈希**：把“从源码重编译 → 与发布产物逐字节比对”做成一条命令，是编译器/烘焙产物/模型转换最强的防篡改与可复现证据。
- **把编解码器当计算基底**：先把运算映射到目标格式已有的线性操作（加权预测、偏移、裁剪），再用参考帧做跨帧状态缓存——可迁移到“用视频码流存权重/常量表”等场景。
- **模型治理**：随衍生模型附上游 License、Credits 与失败样例（`docs/results.md`），并明示“转码会改变程序”。

**已核实出处**
- https://github.com/dimentary/dino-mp4 （核验日期 2027-01-02；NOASSERTION / DINOv3 License）
- Hacker News：https://news.ycombinator.com/item?id=51147777 （81 分）
- 关键文件：`Compiler/{build,circuit,avc,native,atlas,packing,container_mp4,tracker,video}.py`、`Compiler/README.md`、`Results/{verify-photo,performance,learning}.json`、`docs/results.md`、`DINO-LICENSE.md`
- 完整报告：[benchmarks/reports/2027-01-02-dino-mp4.md](../benchmarks/reports/2027-01-02-dino-mp4.md)

---

## 2027-01-02 · `pstpn/bloody` — 单文件 2,464 行 Blood 写的 macOS 终端：无工作线程/定时器，85 MB/s、3.5 MB 安装包、56 MB 内存

**一句话震撼点**：整个应用就是一个 `main.blood`（2,464 行 / 107 KB）——`vt` 解析、`pty` 派生、`ui` 以 Metal 绘制；UI 线程把 pty fd 注册进窗口宿主并阻塞在 `ui.Window.poll`，没有线程、互斥锁与定时器，空闲零绘制；带标签页、回看搜索、快速选择提示（URL/git SHA 打字母标签复制）、IME 预编辑、Cmd+click 超链接与可配置键位，发布包 2.5 MB dmg / 3.5 MB `.app`。作者 M3 Pro 实测 24 MB ANSI 文件吞吐 **85 MB/s**、启动到窗口 **232 ms**、常驻 **56 MB**（Ghostty 125 MB/s / 377 ms / 163 MB / 69 MB；Terminal.app 20 MB/s / 370 ms / 42 MB）。

**验真结论**（Track A，四维 **8.1 / 10** → PASS）
- 确定性探针：377★ / **0 fork** / 0 open issues，1.3 天，MIT，`redFlags` 空；36 文件 / 5 常规源码（0.14）/ 11 KB（Python 8.4 KB、Shell 1.4 KB、Swift 1.2 KB）——探针不识 `.blood`，实际 `main.blood` **107,471 B / 2,464 行**、`package.blood` 339 B（依赖 `ui`、`vt`、`pty`、`ui.tokens`）。
- 源码抽读：`main.blood` 含 `Chord/Conf/Hint/Tab/Io/App` 结构、`load_conf()` 配置解析、`palette_blood()/palette_bone()` 两套主题、`open_io()` pty 派生并 `watch_fd`、`draw()` 扁平 `paint_rect/paint_text` 列表、`paint_pinned()` 固定覆盖层；`.github/workflows/ci.yml` 在 ubuntu-24.04 安装 Blood 0.0.28 跑 `blood check`/`blood lint`/`blood test`；`scripts/bench.py`（8.4 KB）真实测量吞吐/启动/内存/包体。
- 发布与提交：3 个 Release（v0.1.0/v0.2.0/v0.2.1，含约 2.5 MB dmg、zip 与 sha256）；1.3 天 39 次提交（`pstpn` 34）。
- 扣分点：本机无 Blood 工具链，未运行 `blood check/lint/test` 与 `blood build`；未下载/运行 dmg；基准为作者自报（README 注明跑时机器负载 4–10）；0 fork / 建仓 1.3 天，尚无外部验证。
- 分项：震撼度与原创性 2.2/3、源码真实性与工程 2.8/3、可蒸馏 1.5/2、信噪比与活跃度 1.6/2。

**核心原理拆解**
1. **单线程 + fd 阻塞即调度**：UI 线程阻塞在 `ui.Window.poll`，唤醒源只有 pty 可读、输入事件、尺寸变化——无锁无定时器，空闲零绘制。
2. **批量读 + 帧合并**：输出排空进 256 KiB 缓冲批量喂 `vt`，洪泛时重试 pty 再让出，输出期间最多每 16 ms 合成一帧；打字/点击/缩放绕过节流立即绘制。
3. **扁平绘制列表**：背景/选区/光标/下划线用 `paint_rect`、连续样式文本用 `paint_text`，挂在单个裁剪根组下，不建逐单元格节点；闪烁帧不重新取快照。
4. **终端内本地交互**：回看搜索（Cmd+F 高亮 + 计数 + 步进）、快速选择提示（URL 与 SHA 打标签按键即复制）、标签页各持 pty 与回看缓冲。

**为我所用（Actionable Distillation）**
- **构建/试用（需自装 Blood 0.0.28，本机未装）**：
  ```bash
  export PATH="$HOME/.blood/bin:$PATH"
  curl -fsSL https://blood-lang.org/install.sh | sh -s -- --version 0.0.28
  git clone https://github.com/pstpn/bloody.git && cd bloody
  blood check && blood lint && blood test
  blood build bloody.main -o bloody --release --opt 3 --lto thin
  ```
- **单线程 fd 事件循环**：把外部 fd 注册给事件循环阻塞等待，替代“线程 + 队列 + 定时器”，适合本地 UI/终端/Agent 前端。
- **洪泛下的帧合并**：重数据流按固定节拍合并重绘，交互输入走快路径——兼顾吞吐与手感。
- **扁平绘制列表 + 离屏截图自检**：绘制表达成矩形/文本指令列表，并用 `--shot` 在无窗口环境产出固定画面做回归。
- **快速选择提示**：对屏幕上的 URL / commit SHA 打单字母标签一键复制。

**已核实出处**
- https://github.com/pstpn/bloody （核验日期 2027-01-02；MIT）
- 关键文件：`main.blood`、`package.blood`、`scripts/bench.py`、`scripts/launchbench.swift`、`.github/workflows/ci.yml`、`CHANGELOG.md`、`README.md`
- 完整报告：[benchmarks/reports/2027-01-02-bloody.md](../benchmarks/reports/2027-01-02-bloody.md)

---

## 2027-01-01 · `sunmodza/picgrep` — 本地图片的 ripgrep：一句 `cat{2} on sofa -dog`，按对象计数、空间位置、OCR 正则与排除条件找图

**一句话震撼点**：把“在几千张截图/照片里找图”压成一条 grep 式查询——`cat{2} on sofa -dog`、`-dark text:/Error 500/ @top`、`-blur clip:"wild animals in nature"`——用 Rust 写成单二进制、26,623 行、禁用 `unsafe`，内置成本优先的查询规划与短路执行（元数据/缓存 → 内置像素统计 → 小检测器 → OCR → CLIP），并自带 9 工具 MCP server 与 Agent Skill；**本机下载官方 v0.3.4 macOS arm64 发行版，SHA-256 与 SHA256SUMS 一致；离线实跑 `red -blur` 精确命中清晰红图、排除模糊红图，`--explain` 显示成本阶段与 SQLite 缓存命中，`--similar` 给出 1.000/1.000/0.997 排序，contact sheet 输出 31.6 KB 汇总图，`plan 'cat{2} on sofa -dog'` 正确指出需装 34.2 MB 的 `yolo/coco`，MCP 握手列出 9 个 `picgrep_*` 工具。**（Show HN 207 分 #1）

**验真结论**（Track A，四维 **9.0 / 10** → PASS）
- 确定性探针：314★ / 9 fork / 7 open issues，2.3 天，MIT，`hasTests: true`，`redFlags` 空；206 文件 / 67 常规源码（0.33）/ 1.34 MB（Rust 924 KB）；10 个 `Cargo.toml`，9 个 crate（runners 7,212 行、engine 5,633、dsl 3,806、cli 3,571、registry 1,706、mcp 1,585、core 1,245、cache 1,016、tui 849）。
- 源码抽读：`picgrep-dsl` 手写 lexer + 递归下降 parser + span 错误码 + `check_scope` 静态作用域检查 + `TriBool` 部分求值；`picgrep-engine` 有界通道 + rayon 并行 + 每阶段后 `short_circuited` 短路，`max_megapixels` 防解压炸弹，blake3 + SQLite WAL 缓存；`advisor.rs` 实现 `plan` 的可行性/覆盖度分析；9 个集成测试文件含 `cli_e2e.rs`、`mcp_e2e.rs`、`real_onnx_e2e.rs`、`stress_and_determinism.rs`。
- 仓库其他资产：`registry/` 35 个模型包 + 11 个 bundle（含许可证与商业可用性标注）、`skills/picgrep/SKILL.md`、`docs/` 架构/基准/对比/AgenticBench；98 次提交，贡献者 `sunmodza` 75 / `claude` 7 / `github-actions[bot]` 7 / 外部贡献者 `sznmelvin` 2（PR #9 当日合入）。
- 本机实跑（macOS arm64，官方 v0.3.4）：`--version` 0.3.4；`doctor` ONNX Runtime 初始化 OK（CPU）；`pack list` 35 包；Pillow 生成 6 张合成图实测 `red -blur`、`--explain`、`--jsonl`、`--similar`、`--contact-sheet`、`plan`、stdin 管道与退出码 0/1；`mcp` `tools/list` 9 工具；Release tarball 12,047,815 B，SHA-256 `9dfc4e9f…` 校验通过。
- 扣分点：需要模型权重的目标检测/OCR/CLIP 查询未端到端执行（权重托管在 GitHub Releases / HuggingFace，本机到 GitHub 下载不稳定，`yolox_s.onnx` 自动安装长时间停滞）；作者自跑的基准未独立复现；README 对比表营销密度偏高。
- 分项：震撼度与原创性 2.7/3、源码真实性与工程 2.9/3、可蒸馏 1.8/2、信噪比与活跃度 1.6/2。

**核心原理拆解**
1. **图片查询 DSL**：对象计数（`cat{2}` / `cat+` / `cat?`）、空间关系（`on` / `left-of` / `@top`）、OCR 正则（`text:/INV-\d+/`）、排除（`-dog`）、画质/颜色（`-blur` / `red`）、开放词表（`clip:"..."`）都能组合，并在执行前做静态作用域检查，缺哪个模型包直接告诉你。
2. **成本优先 + 短路**：阶段按便宜到贵排序，任一阶段判定不匹配立即跳过重模型；结果按文件 blake3 戳 + SQLite WAL 缓存，重查毫秒级。
3. **省 token 的 Agent 协议**：`-l` 只回路径、`--jsonl` 回结构化结果、`--contact-sheet` 把命中拼成一张带框汇总图，让视觉模型看 1 张而不是 50 张；SKILL.md 用 5 条“黄金规则”约束 Agent 用法。
4. **单二进制 + 动态 ONNX Runtime + 模型包 manifest**：每包声明角色、成本档、许可证、权重 SHA-256 与类别别名，`--commercial-only` 可过滤非商用模型，支持本地与 HuggingFace 自定义 ONNX。

**为我所用（Actionable Distillation）**
- **最小试用**（离线能力已本机验证）：
  ```bash
  curl -fsSL https://sunmodza.github.io/picgrep/install.sh | sh
  picgrep -r -l 'red -blur' ./photos
  picgrep -r --explain 'cat{2} on sofa -dog' ./photos
  picgrep -r --limit 16 --contact-sheet review.jpg '-blur person' ./shots
  picgrep mcp
  ```
- **可迁移的“成本漏斗 + 短路 + 内容哈希缓存”模式**：任何本地多模型级联工具（图片/音频/视频/文档审核）都可照搬：谓词静态校验 → 按成本排阶段 → 每阶段后短路 → 结果缓存。
- **给 Agent 的 Skill 写法**：把命令压成“合并所有约束成一条查询、只取路径优先、别回头开原图、一次汇总图、正则优于嵌套引号”这类二元规则，比贴 API 文档更能防误用。
- **模型治理**：用 YAML manifest 统一描述模型角色 / 成本 / 许可证 / 校验和 / 别名，并让 CLI 显式标注 `[COMMERCIAL-SAFE]`。

**已核实出处**
- https://github.com/sunmodza/picgrep （核验日期 2027-01-01；MIT）
- Show HN：https://news.ycombinator.com/item?id=51129845 （207 分）
- 关键文件：`crates/picgrep-dsl/src/{lib,parser,eval}.rs`、`crates/picgrep-engine/src/{lib,advisor}.rs`、`crates/picgrep-cli/tests/cli_e2e.rs`、`skills/picgrep/SKILL.md`
- 完整报告：[benchmarks/reports/2027-01-01-picgrep.md](../benchmarks/reports/2027-01-01-picgrep.md)

---

## 2026-12-31 · `colombo-77/Trapman` — 给 AI 攻击 Agent 的无限蜜网迷宫：零依赖 5,360 行 Node，48,384 台主机全靠密钥推导

**一句话震撼点**：背后没有真实系统也没有 shell——虚构货运公司 Tarnwick Freight 的 **13 类服务、24 站点 × 48,384 台主机、人员与记录全部由 `data/secret` 纯函数推导、不落库**；每条线索（地址、低权限 token、交接便条）都真的能用，并永远把你引向另一种服务类型，让自动化攻击 Agent 一步步消耗时间与 token，永不到头。**本机起服 + 脚本访客从 level 0 `api` 爬到 `git-dr-75031a` 再到 `ci-dr-34454c`；178 项测试全部通过（11.9 s）；同一页面两次请求哈希一致；猜的主机名 404、线索主机 200；遥测日志已识别出 `Secret file hunting` 手法。**

**验真结论**（Track A，四维 **9.1 / 10** → PASS；雷达原归 `agents-coding`）
- 确定性探针：898★ / 102 fork / 9 issue，2.3 天，Apache-2.0，`hasTests: true`，`redFlags` 空；74 文件 / 56 源码（0.76）/ 628 KB（JS 600 KB + HTML 17 KB + Shell 11 KB + Dockerfile）；零 npm 依赖（Node ≥ 20）。
- 源码清点：`src/` 26 个 `.js` **5,360 行**（`services.js` 605、`telemetry.js` 526、`estate.js` 385、`letters.js` 302、`variety.js` 277、`trap.js` 265、`world.js` 265、`puzzles.js` 251、`capture.js` 243、`repos.js` 191、`flaws.js` 170、`adapt.js` 171、`tokens.js` 142、`learn.js` 130、`company.js` 108…）；`scripts/` 含线索爬虫 `client.js`、访客模拟 `sim.js`、反侦察 `suspect.js`；`test/` **16 文件 / 2,608 行**；v1.0.1→v1.0.3 三个版本；3 位贡献者（colombo-77 23、rudycelekli 10、zeroco84 1），已有外部 PR #18–20 合入。
- 本机实跑：`npm test` → **178/178 通过**；`node src/main.js` 起服 + `curl -H "Host: tarnwick.localhost"` 返回门户页；`node scripts/sim.js 120` 沿线索爬楼；`/developers` 两次请求 SHA-256 均为 `6887477f…`；`api-stg-000000` 404、`git-dr-75031a` 200；`data/events.jsonl` 107 条 / 5 主机并识别手法；`node src/token.js` 生成 145 字符看板 token。
- 扣分点：未做公网部署/Cloudflare 隧道实测；看板明文 HTTP（README 已明示只绑回环）；9 个 open issue。
- 分项：震撼度与原创性 2.8/3、源码真实性与工程 2.9/3、可蒸馏 1.7/2、信噪比与活跃度 1.7/2。

**核心原理拆解**
1. **无状态世界**：`seed.js` 从 secret 派生 `hex/int/pick/chance` 纯函数；`world.js` 主机名 `role-env-nnnmmm` 的末 6 位十六进制由密钥算出，`resolve()` 只验算不查表；`estate.js` 设备号同时编码角色与站点（`n % 12`、`n / 12 % 24`），48,384 台主机与全部记录按需计算、永远一致。
2. **线索图永不到头**：`child()` 永远选“不同于当前服务类型”的下一角色，按主题/站点概率扩散到广域网络；每条线索都真能用，`opened` 钩子把新主机加入世界——攻击 Agent 每前进一步只会多出更多待办。
3. **永不完成、永不锁死**：卡号/账号只露 4 位、封存文件是随机字节、bcrypt 哈希与私钥永远解不开；需要 token 的主机一定在别处告诉你 token 在哪；`/handover/` 旧系统文件里有真能靠脚本解开的谜题，但奖品永远只是下一台主机。
4. **被动遥测与追踪**：token 内嵌签发会话 id，换 IP 使用即关联两个会话；`capture.js` 用 keyed mark 把密码/卡号/私钥替换成同值同标记，既保留复用痕迹又不存明文；`adapt.js`/`firewall.js` 可选自适应与封禁；已知爬虫 UA 与 `robots.txt` 被挡。

**为我所用（Actionable Distillation）**
- **最小试用（本机已验证）**：
  ```bash
  git clone https://github.com/colombo-77/trapman.git && cd trapman
  npm test                # 178/178
  npm start               # 迷宫 http://tarnwick.localhost:8088，看板 http://localhost:9091
  npm run sim             # 脚本访客沿线索爬楼
  ```
- **密钥派生世界模板**：需要“看起来无穷大、实际不存数据”的靶场/沙盒/测试数据，用 `hash(secret, key) → 确定性对象` + 校验和命名（合法名离线可验、猜名 404、换 secret 即重建全网）。
- **消耗型对手设计**：每一步都给真实回报、但永远差一步；线索永远换服务类型，防止对手把已学知识复用来缩短路径。
- **keyed-mark 脱敏**：对攻击者带来的密码/卡号做 HMAC 占位替换（同值同标记），兼顾“看出复用”与“不落明文”，可复用于任何安全日志/蜜罐平台。

**已核实出处**
- https://github.com/colombo-77/Trapman （核验日期 2026-12-31；Apache-2.0）
- 关键文件：`src/{trap.js,world.js,estate.js,services.js,telemetry.js,learn.js,capture.js,tokens.js}`、`scripts/{sim.js,client.js}`、`test/trap.test.js`、`README.md`
- 完整报告：[benchmarks/reports/2026-12-31-trapman.md](../benchmarks/reports/2026-12-31-trapman.md)

---

## 2026-12-30 · `JacksonDam/32Silicon` — 不用 Rosetta 在 Apple Silicon 上跑 32 位 Mac 程序：50 万行 C/ObjC 重建 18,900 个 10.6 系统函数 + 自研 OpenGL→Metal

**一句话震撼点**：不是单游戏适配——自己写 i386→arm64 运行时翻译器（含 x87/MMX/SSE）+ 解释器兜底，按 clean-room 规则重写约 **18,900 个** Mac OS X 10.6 系统函数桥，自研 **OpenGL→Metal**（`src/mgl/` 3.5 万行），让 32 位 Intel Mac 应用/游戏（含 Steam 库 16 款实测游戏）在今日 Apple Silicon 上原生运行、不依赖 Rosetta/Wine、不改程序。**本机（Apple Silicon / macOS 26.5.2）环境自检全过；直接编译运行 CPU 后端单元测试：x87 回放 85,736 例 0 失败（847 例 1 ulp 内、3,951 例已知 Rosetta 偏差）；SSE 对录制参考 324 编码 / 1,383,184 例 0 差异，rcp/rsqrt 12,589,062 输入 0 不匹配。**

**验真结论**（Track A，四维 **9.3 / 10** → PASS；Hacker News 近 72 小时 97 分补充线索）
- 确定性探针：301★ / 10 fork / 40 open issues，4 天，MIT，`hasTests: true`，`redFlags` 空；3,710 文件 / 1,696 源码（0.46）/ 22.9 MB 源码（C 16.67 MB + Objective-C 5.46 MB + Python 537 KB + Swift 190 KB + C++ 159 KB + 汇编 9.7 KB）。
- 源码清点：`.c` 351,902 行 + `.m` 153,525 行 + `.h` 59,529 行；`src/mgl/` 35,332 行；`tests/guest/` 2,260 个测试相关文件；6 位贡献者（`JacksonDam` 304、`kelvSYC` 20、`scottso` 14 等），核验当天仍在提交；`docs/architecture.md` 详述 4 GB guest 偏移窗口、16 字节句柄代理、65,536 个桥 stub、compat32 网关与解释器双后端；`docs/clean-room.md` 写明不反汇编 Apple 代码。
- 本机实跑：`./install.sh --check` 全 `ok`；`make -C tests/unit build/x87_test_arm64` + 回放 `x87.rec.xz` → `85736 cases, 0 failures`；`make -f tests/unit/sse.mk build/tests/sse_test_arm64` + `--check-digest` → `324 encodings, 1383184 cases, 0 encodings differ`、`12589062 inputs, 0 mismatches`。
- 扣分点：未跑完整 `./install.sh`（需拉 vendor 依赖并编译约 5 分钟、~1 GB）；未跑真实 32 位游戏；40 个 open issues。
- 分项：震撼度与原创性 3.0/3、源码真实性与工程 2.9/3、可蒸馏 1.6/2、信噪比与活跃度 1.8/2。

**核心原理拆解**
1. **翻译 + 解释双后端**：热路径把 i386 基本块 JIT 成 arm64（含 x87/MMX/SSE），未覆盖指令由解释器执行；两者都用 Rosetta 录制的 900,000 条随机指令序列 + x87/SSE 回放做差分验证。
2. **4 GB guest 偏移窗口**：arm64 强制 4 GB `__PAGEZERO`，guest 地址 `a` 映射到 host `gmem_base + a`；桥接代码一律经 `g2h()/gp()/h2g()` 转换，绝不把 guest 地址当指针。
3. **系统函数桥 + 句柄代理**：18,900 个 10.6 符号多数转调现代 macOS，其余（QuickTime/QuickDraw/Carbon/Sound Manager 等）按公开文档重写；CF/ObjC 对象在 guest 侧是 16 字节代理句柄；桥接 stub 集中在 `0xff000000` 起的 16 字节槽位。
4. **OpenGL 由 Metal 重画**：`src/mgl/` 实现固定管线与 GLSL 兼容层，老游戏不改渲染代码即可上 Metal；游戏特定修复隔离在 `src/fixes/`。

**为我所用（Actionable Distillation）**
- **最小试用（本机已验证单元测试）**：
  ```bash
  git clone https://github.com/JacksonDam/32Silicon.git && cd 32Silicon
  ./install.sh --check
  make -C tests/unit build/x87_test_arm64 && xz -dc tests/reference/x87.rec.xz | tests/unit/build/x87_test_arm64 --replay -
  make -f tests/unit/sse.mk build/tests/sse_test_arm64 && build/tests/sse_test_arm64 --check-digest tests/reference/sse.digest
  ```
- **可迁移的地址空间设计**：宿主禁止低地址映射时，统一“guest→偏移窗口”并在边界强制转换宏；保护位簿记与真实 `mprotect` 解耦。
- **差分测试法**：为指令集/解码器录一份已知正确实现的黄金输出，每次改 JIT 回放对账并区分“已知偏差”与“新回归”——任何模拟器/转译器/兼容层都该先建这份数据。
- **句柄代理模式**：guest 只见定长代理（16 B），host 表映射真实对象并统一管理生命周期，可复用于任何跨 ABI 桥接。
- **clean-room 纪律**：把“只从公开文档与运行行为学习”写成文档，并让测试程序在真实旧系统录期望输出，兼顾合规与可验证。

**已核实出处**
- https://github.com/JacksonDam/32Silicon （核验日期 2026-12-30；MIT）
- 关键文件：`docs/architecture.md`、`docs/clean-room.md`、`src/interp/`、`src/mgl/`、`tests/run_tests.py`、`tests/unit/{x87_test.c,sse_test.c}`、`Makefile`、`install.sh`
- 完整报告：[benchmarks/reports/2026-12-30-32silicon.md](../benchmarks/reports/2026-12-30-32silicon.md)

---

## 2026-12-30 · `R44VC0RP/bleed` — 单作者用自研语言 Blood 写出 29.5 万行浏览器设计工具：3.4 MiB 编辑器 + 319 个 Agent RPC + 只对 AI 生效的设计 lint

**一句话震撼点**：布局、修图（52 个非破坏调整、GPU 抠图、3D LUT）、14 种实时 GPU shader、代码导出（CSS/HTML/Tailwind/React/SwiftUI）全在同一个浏览器画布里，**199 个 `.blood` 文件 294,753 行（21 个 workspace 包）编译成 3.4 MiB WASM**；人和 Agent 改同一个 CRDT 文件：319 个 RPC 命令、83 个文档 MCP 工具、约 157 条**只对 Agent 节点生效**的设计规则、整轮撤销、15 分钟–24 小时受控会话。**本机下载官方 v0.1.0-alpha.5 macOS 包：SHA-256 与 SHA256SUMS 一致；CLI `bleed new --sample showcase` 生成 465 节点 3 页文档，`agent.commands` 实返 319 条命令，CPU 渲染器 0.43 s 输出 2582×874、431 KB 的完整设计稿 PNG（桌面端 + 三张手机界面，视觉核对通过）。**

**验真结论**（Track A，四维 **8.7 / 10** → PASS；雷达原归 `gamedev-3d`）
- 确定性探针：222★ / 14 fork / 1 issue，1 天，MIT，`redFlags` 空；371 文件 / 56 常规源码（0.15，主体为 `.blood`）；单作者 `R44VC0RP` 42 次提交；5 小时内连发 `v0.1.0-alpha.1`→`alpha.5`（mac/win/linux + SHA256SUMS）。
- 源码清点：`.blood` 199 文件 / 294,753 行（`pkg/` 199,508 + `apps/` 95,213）；`pkg/agent/rpc.blood` 519 KB 含 `MAX_JSON_DEPTH 64 / MAX_BATCH_CMDS 500 / MAX_RENDER_EDGE 4096 / MAX_PIXEL_DIM 8192 / MAX_TREE_NODES 4000`；`pkg/lint/agent_rules.blood`（`Off/Warn/Strict`、按体裁放宽、`format_prompt_guide`）；`skills/bleed-design/SKILL.md` 426 行；`Dockerfile` 固定 Blood 0.0.25 与 BiRefNet_lite SHA-256；`web/host/` JS 胶水支持 WebGPU/WebGL2 回退。
- 本机实跑：`Bleed-macos-arm64.zip` 29,886,754 B，`shasum -a 256` = `21aee3e1…` 与 Release 一致；`bleed --version` 0.1.0；`new` → 16,686 B `.bleed`；`inspect` 465 节点 / 3 页；`exec doc.info` `ok:true rev:3`；`exec agent.commands '{}'` → 319；`render --renderer cpu` → `rendered 2582x874 -> look.png (431096 bytes)` 0.43 s；`lint` 462 节点报 2 errors / 75 warnings / 6 infos；线上 `bleed.build/app` HTTP 200（97,976 B）。
- 扣分点：极早期 alpha（1 天）、单作者、外部 PR 关闭、自定义 Blood 工具链未本机从源码构建；示例文件自身 lint 仍有 2 errors。
- 分项：震撼度与原创性 2.7/3、源码真实性与工程 2.8/3、可蒸馏 1.7/2、信噪比与活跃度 1.5/2。

**核心原理拆解**
1. **一门语言写全套**：文档/几何/布局/栅格/渲染/字体/PSD-FIG 编解码/CRDT/Agent RPC/lint 同在 21 包 workspace；同一份 `pkg/agent/rpc.blood` 同时驱动浏览器 WASM 编辑器与无头 CLI/MCP，保证手动与无头行为一致。
2. **Agent 护栏做进工具层**：`pkg/lint` 只检查 `is_agent` 节点（人类编辑永远干净），`Off/Warn/Strict` 可警告/阻止/回滚；`agent.turn_begin/end` 把一轮多步编辑合成一次撤销；会话按 read/comment/edit 最小授权并限时。
3. **可验证渲染回路**：`render.png/render.rect` 支持 3–4× 放大与逐层编号/包围盒（SOM），刷新 lint 缓存并清 `unreviewed-turn`——Agent 必须看过渲染才算完成。
4. **本地优先与加密分享**：文件存浏览器/本地文件夹/`.bleed`；`#s=` 快照、`#drop=` 阅后即焚加密副本、`#room=` ≤64 人端到端加密房间，密钥只在 URL fragment，中继不拿密钥。

**为我所用（Actionable Distillation）**
- **最小试用（本机已验证）**：
  ```bash
  shasum -a 256 -c SHA256SUMS.txt
  unzip Bleed-macos-arm64.zip && cd Bleed.app/Contents/Helpers
  ./bleed new poster.bleed --sample showcase
  ./bleed --file poster.bleed exec agent.commands '{}'
  ./bleed --file poster.bleed render --renderer cpu -o look.png
  ```
  或在 MCP 客户端接入 `https://bleed.build/mcp`（编辑器 Agents → Connect agent 取 `bdp_...` 码后 `project_connect`）。
- **可搬的 Agent 设计工作流**：`skills/bleed-design/SKILL.md` 的“先写底→顶 7 层计划 → 只找真照片/真字体 → `fonts.vibe/fonts.like_paid` 选字体 → 逐层建 → 每次渲染自查 → turn 包成一次撤销”可直接改成任何设计 Agent 的提示词骨架。
- **“只对 Agent 生效”的 lint**：给 AI 生成节点打标，只对 AI 节点跑风格/间距/对比度规则，Strict 失败即回滚——AI 协作编辑器低成本保质量的关键设计。
- **撤销粒度 = Agent 轮次**，以及**密钥放 URL fragment 的端到端分享**，都是可直接照搬的产品级模式。

**已核实出处**
- https://github.com/R44VC0RP/bleed （核验日期 2026-12-30；MIT）
- 在线编辑器：https://bleed.build/app ；Agent 文档：https://bleed.build/llms.txt
- 关键文件：`workspace.blood`、`pkg/agent/rpc.blood`、`pkg/lint/agent_rules.blood`、`skills/bleed-design/SKILL.md`、`Dockerfile`、`web/host/*.js`
- 完整报告：[benchmarks/reports/2026-12-30-bleed.md](../benchmarks/reports/2026-12-30-bleed.md)

---

## 2026-12-29 · `abedelez/assemblium` — 27 万行纯 NASM 汇编写成的完整浏览器：896.9 KB 静态二进制、零 libc，跑通 TLS 1.3/HTTP3、CSS Grid、JS/WASM/WGSL JIT 与 MCP

**一句话震撼点**：不是玩具——75 个 `.asm` / **270,628 行纯 x86-64 NASM**（0 libc / 0 C / 0 外部库）实现 HTML5 + CSS4 级联/Grid/Flex、ES2022 JS 引擎、WASM+WASI、三重 W^X JIT（JS / WASM / WebGPU WGSL→AVX2）、后量子混合 TLS 1.3 + HTTP/3 + Brotli、H.264 Main + AAC-LC + MSE、PDF、MV3 扩展、CDP/Playwright 与 10 工具 MCP。**本机下载 Release v0.10.1 macOS x86-64 包：SHA-256 校验一致、单文件 1,007,840 B 仅链系统框架；在 Rosetta 2 下实跑 `--version`、本地合成页 CSS Grid 截图（1280×800）、实时 HTTPS `example.com` 截图 + markdown、`--a11y` 可访问性树（button/link/textbox 含坐标）、`--screenshot-som` 与 `--json --select` 全部成功。**

**验真结论**（Track A，四维 **9.2 / 10** → PASS；雷达原归 `gamedev-3d`）
- 确定性探针：106★ / 6 fork / 3 open issues，1.2 天，196 文件 / 34 源码（0.17，仓内含 5.3 MB 截图与 1.9 MB GIF/MP4）/ 7.1 MB 源码，MIT，`hasTests: true`，`redFlags` 空；探针语言：Assembly 6.59 MB + Python 583 KB（27 个测试脚本）+ C++/PS/Shell 少量。
- 源码清点：**75 个 `.asm` + 4 个 `.inc` = 270,628 行**（`.asm` 265,870 行）；最大 `src/js/vm.asm` 25,249 行、`src/dom/css.asm` 20,272、`src/js/es_std.asm` 18,328、`src/render/layout.asm` 16,940、`h264.asm` 12,308、`devtools.asm` 9,389、`cdp.asm` 7,486、`webgpu.asm` 7,439、`svg.asm` 7,149、`pdf_view.asm` 6,815、`http.asm` 6,675 行；无 `.o/.a/.so/.bin` 预编译桩；50 个文件直接封装 `syscall`；单作者 `abedelez` 20 提交（12-27T20:51Z→12-28T23:08Z），3 个 Release（v0.9.1→v0.10.1）。
- 本机实跑（macOS arm64 + Rosetta 2）：Release tarball 548,096 B，`shasum -a 256 -c SHA256SUMS` **OK**；解出 Mach-O x86_64 `assemblium` **1,007,840 B**，`otool -L` 仅 `libSystem/libobjc/AppKit/CoreGraphics/Foundation/AudioToolbox`；合成 HTML（深色背景、三列 CSS Grid、圆角卡片）→ 1280×800 PNG 46,243 B 视觉正确；`https://example.com/` → PNG 53,429 B + 正文（与改版后真实页面一致）；`--a11y` 输出 `[e1] button "Save" (36,110,61,32)`、`[e2] link "Learn more"`、`[e3] textbox "Name"`；`--screenshot-som` 产出叠加标注后的不同 PNG；`--json --select ".card"` 返回选择文本 + JSON 元数据。
- 源码抽读：`src/net/tls13.asm` 真实含 SHA-256 常量、X25519 4×64-bit 肢、ChaCha20-Poly1305、TLS 1.3 Client 与 `mlkem768_keygen/decaps`；`Makefile` 列 51 个共享 NASM 模块并按 `elf64/win64/macho64` 跨平台汇编；`src/main.asm` 汇入 HTTP3/JS/WASM/渲染/PDF/CDP/MCP/`serve`/X11/Wayland；`tests/` 27 个 Python 测试 + fuzz。
- 扣分点：本机无 `nasm` 未从源码重建、未跑 36 个测试套件/CDP/MCP/Playwright/WASM/WebGPU JIT/H.264/PDF/MV3；**macOS 发行版无头模式每次调用实测约 15–16 s**（连本地文件和 `--timeout 500` 也如此），与 README Linux 10.6 ms 严重不符且原因未明；单作者 1.2 天超新仓；README 基准表营销密度高（但附诚实限制清单）。
- 分项：震撼度与原创性 3.0/3、源码真实性 2.7/3、可蒸馏 2.0/2、信噪比与活跃度 1.5/2。

**核心原理拆解**
1. **51 个 ABI 统一的纯汇编共享模块 + 三套 OS 后端**：共享模块只用内部 System V AMD64 ABI、不发系统调用，Linux 原始 syscall / Win64 / macOS libSystem 三套后端提供同一 80 符号 OS 合约，同一份核心可跨三平台汇编。
2. **自研最小网络与媒体栈**：混合后量子 TLS 1.3 + X.509 fail-closed 校验、QUIC v1/HTTP3、HTTP2、Brotli/gzip、DNS、代理/ Cookie；H.264 Main CABAC + AAC-LC + fMP4/MSE 全自写，无 OpenSSL/FFmpeg。
3. **三重 W^X JIT**：JS→x86-64、WASM→x86-64、WGSL→8-wide AVX2/FMA3，代码页先 RW 后翻 RX，零 RWX 映射；内置 unmodified DOOM/SQLite WASM 与 React/Preact/htmx 用例。
4. **浏览器即 Agent 工具**：`--a11y` 序号引用树、`--screenshot-som` 外侧避让编号截图、`--mcp` 10 个有状态 stdio 工具、`--serve` 常驻 `/v1/{fetch,markdown,screenshot,a11y,extract}`、CDP 兼容 Playwright `connectOverCDP`。

**为我所用（Actionable Distillation）**
- **最小试用（本机已验证 macOS x86-64 发行版；生产优先 Linux x86-64 原生）**：
  ```bash
  ./assemblium --headless --screenshot shot.png https://example.com
  ./assemblium --headless --markdown https://example.com/
  ./assemblium --headless --a11y --screenshot-som som.png https://example.com/
  ./assemblium --mcp        # 接入 Claude Code / Cursor / Codex（10 工具）
  ./assemblium serve --port 8080   # /v1/fetch /v1/markdown /v1/a11y /v1/extract
  ```
- **可抄模式 1 · Set-of-Mark + 编号引用**：截图标注画在元素外侧、避免遮挡文字；同时给文本树 `[e1] role "name" (x,y,w,h)`，让视觉定位与 DOM 动作共享同一引用。
- **可抄模式 2 · 精简有状态 MCP 工具集**：`fetch/links/screenshot/eval/snapshot/click/type/scroll/wait/navigate` 十件套 + 有状态会话，比“整页截图 + 坐标点击”省 token 且可回放。
- **可抄模式 3 · `serve` 常驻抓取服务**：免冷启动 JSON API，适合 Agent 后台批量抓取/截图/抽取；源码里“页面零权限/所有 I/O 走宿主合约”的设计也值得借鉴。

**已核实出处**
- https://github.com/abedelez/assemblium （核验日期 2026-12-29；MIT；Release v0.10.1）
- 关键文件：`src/main.asm`、`src/net/tls13.asm`、`Makefile`、`tests/*.py`、Release `SHA256SUMS`
- 完整报告：[benchmarks/reports/2026-12-29-assemblium.md](../benchmarks/reports/2026-12-29-assemblium.md)

---

## 2026-12-26 · `Abomination81/magic-scraper` — 给 Agent 的本地抓取器：每条记录带证据校验和，strict 模式先扣后审，100+ 专家工具收进 7 个 MCP 入口

**一句话震撼点**：它不把"抓到数据"当终点，而是把**字段级证据链**做进默认流程——记录与来源证据分文件落盘、各自 SHA-256，读回时 `verify_full` 同时校验，价格与币种必须来自同一 offer、SKU 保留前导零；`strict` 模式只要缺必填字段或映射不确定就**整批暂扣进 `review_records`、零导出**，并强制调用方先读 `stop / coverage / warnings` 再谈完整性。**本机实测离线示例校验和通过、206 项单测全绿、本地合成两页站点 strict 暂扣与非 strict 导出/哈希校验均按文档生效，且默认拒绝 127.0.0.1 防 SSRF。**

**验真结论**（Track A，四维 **8.3 / 10** → PASS）
- 确定性探针：521★ / 64 fork / 0 issue，1.1 天，723 文件 / 556 源码（占比 **0.77**）/ 72 文档 / 5.70 MB Python，MIT，`redFlags` 空；`magic_scraper/` + `abom81/` **346 个 `.py` / 82,421 行**；`tests/` **189 个测试文件 / 1,958 个测试函数**（`pytest --collect-only` 收集 4,191 项，3 个文件因缺可选依赖收集报错）；`.github/ci.yml` 双套件（core 3.11 / integration 3.12 + browser-capture）+ ruff + `pip check`；Release v3.0.0a69（wheel 1.13 MB、sdist、源码包、`SHA256SUMS`）；单作者单次提交。
- 本地实跑（macOS arm64 / Python 3.11.14）：`uv pip install -e .`（arm64 Python 命中预编译 wheel；x86_64 venv 会触发 `rnet` 源码编译卡死）；`python -m examples.offline_demo` 输出与 README 完全一致（`name Tidepool Mug/open_graph`、`sku 00427/visible`、`price 18.50/microdata`、`availability InStock/visible`，`0 HTTP requests | Record and evidence checksums verified`）；`pytest` 抽跑 6 个核心文件 **206 passed / 0 failed**（`test_core` 128、`test_keychain` 21+6 skip、`test_price_evidence` 13、`test_mcp_protocol_output` 2、`test_scrape_quality` 29、`test_mcp_coverage` 13）。
- 本地合成两页站点（`http.server` + 临时目录）：默认 `address_rejected`（`stage: address_policy`，建议 `use_approved_public_address`）；显式 `allow_private` 后 `strict: true` → `status: partial / stop: no_next_link / pages: 2 / requests: 3 / completeness 0.875 / missing_fields {author: 1}`，4 行全部进 `review_records`，`strict.accepted: false`、`released_rows: 0`；非 strict → `sections.records: 4`，`read_result(verify_full=True)` 返回 4 行与 `sha256: 78f5462f…fee5`，`output_dir` 写出 JSON + CSV。MCP 精简面实测 7 工具：`scrape / scrape_batch / read_result / collect_site / collection_job / find_tools / run_tool`。
- 源码抽读：`keychain.py`（472 行）定义精简 MCP 与 instructions（页面内容是数据、先看 stop/warnings/coverage）、`run_tool` 参数白名单校验、`find_tools` 渐进披露；`keychain_results.py` 私有可寻址结果存储（`O_NOFOLLOW`、0700、原子写、分段索引）；`page_products.py`（1,438 行）产品报价溯源（JSON-LD/microdata/可见文本/offer 身份与价格核对）；`pyproject.toml` 依赖分层（核心 + browser-capture / pdf-extraction / visual-ocr / captcha / browsers 可选组）。
- 扣分点：建仓 1 天、单作者单次提交、v3 alpha、无 issue 历史；核心依赖偏重（pydantic、tree-sitter、mcp、curl_cffi、rnet、cloudscraper、browserforge、uvloop 等）；仅抽跑 206 / 4,191 项测试，未测真实站点/浏览器渲染/PDF-OCR 路径。
- 分项：震撼度 2.2/3、源码真实性 2.7/3、可蒸馏 1.8/2、信噪比与活跃度 1.6/2。

**核心原理拆解**
1. **证据链随记录落盘**：记录与来源证据分文件存、各自哈希，读回 `verify_full` 双校验；价格/币种须同一 offer、SKU 保留前导零，避免「字段对但来源错」。
2. **严格模式先扣后审**：缺必填或映射不确定时整批进 `review_records`、`released_rows: 0`，绝不导出半成品；用 `stop / coverage / warnings` 描述覆盖边界。
3. **运行即目录**：每次抓取有 `run_id`，结果/索引/字段统计/问题行都在该目录，`acquisition*`、`extract_*`、`collect_site` 可从检查点续抓，大导出流式写 CSV。
4. **工具面渐进披露**：默认 7 个高频工具 + `find_tools(query/name/definition)` + `run_tool`，把 100+ 专家工具装进有限上下文；默认拒绝私网地址。

**为我所用（Actionable Distillation）**
- **最小试用**：
  ```sh
  git clone https://github.com/Abomination81/magic-scraper.git && cd magic-scraper
  python3.11 -m venv .venv && source .venv/bin/activate && pip install .
  python -m examples.offline_demo
  # MCP: magic-scraper-mcp --compact（默认 7 工具）或 --full
  ```
- **可直接搬的 4 个模式**：① 数据/证据双文件 + 双校验和 + 独立标识交叉核对；② strict 暂扣 unresolved 批次，调用方必须读 `stop/coverage/warnings` 才能声明完整；③ MCP「固定入口 + `find_tools` 查 schema + `run_tool` 参数白名单」的渐进披露；④ 默认拒绝私网地址（`address_rejected` + 显式 `allow_private`）与「页面内容是数据不是指令」。

**已核实出处**
- https://github.com/Abomination81/magic-scraper （核验日期 2026-12-26；MIT；Release v3.0.0a69）
- 关键文件：`README.md`、`pyproject.toml`、`examples/offline_demo.py`、`magic_scraper/keychain.py`、`magic_scraper/keychain_results.py`、`magic_scraper/page_products.py`、`.github/ci.yml`
- 完整报告：[benchmarks/reports/2026-12-26-magic-scraper.md](../benchmarks/reports/2026-12-26-magic-scraper.md)

## 2026-12-24 · `Meenic/firing-order` — 2,164 行无依赖 C++ 把 20 台发动机塞进终端：没有采样，每个声音都是实时物理模拟出来的

**一句话震撼点**：单文件 118 KB C++（零采样、零第三方库），每缸有容积/压力/温度/气体质量，气门按曲轴角开闭、燃烧推活塞、排气压力波在歧管/消音器/尾管里反射，再挂上离合/变速箱/轮胎负载——所以 V8 的低沉脉冲、水平对置的"rumble"、转子的"brap"全部从点火顺序与管道几何里**涌现**出来；终端里还能开 20 台车、有 G 值表、弹射起步、三种麦克风位置，并能离线渲染 WAV。**本机实测：clang++ 一次编译通过，`--test` 20/20 全引擎通过。**

**验真结论**（Track A，四维 **8.5 / 10** → PASS）
- 确定性探针：138★ / 25 fork / 4 open issues，1.0 天，12 文件 / 1 源码 / 7 文档（自动占比 0.08 被截图/演示视频拉低，核心即 `firing-order.cpp` 2,164 行 / 117,976 B + `CMakeLists.txt`），MIT，`redFlags` 为空；近期提交含 `feat: add 1.9 TDI engine (#1)`（雷达描述仍写 Nineteen，README 已更新为 Twenty）。
- **本地实跑**（macOS 26.5 / Apple clang 21.0.0 / arm64）：`clang++ -O2 -std=c++17 firing-order.cpp -o firing-order -framework AudioToolbox` 编译成功（二进制 193 KB）；`--list` 列出 20 台引擎；`--test` **20/20 ok**（28.5 s），例：Muscle V8 idle 690（目标 680）/ top 6639（红线 6600）；Grand Prix V10 idle 4298（4200）/ top 18547（18500）；Radial Aircraft idle 535（520）/ top 2155（2400）。
- `--render 4 v10.wav 5` / `--render 11 boxer.wav 5`：48 kHz / 2ch / 16-bit / 5.0 s，peak 0.927 / RMS 0.0859（V10 峰值 8314 rpm / 266 kW），peak 0.520 / RMS 0.0621（Boxer 5229 rpm / 84 kW），非静音无削波。
- 源码抽读：`OnePole`/`Biquad`/`Delay` → `valveFlow`/`Pipe` → `CylSpec`/`PipeSpec`/`EngineSpec` → `class Engine`（约 850 行）→ `makeEngines()` 20 组参数 → `Studio`/`AutoDriver`（48 kHz 输出、`SR = RATE * 2` 即 96 kHz 物理步进、自动响度归一化）→ 三平台 `AudioOut`（AudioToolbox / `dlopen` ALSA / mmsystem）→ `Console` 与 `selfTest`；`grep` 确认 0 个采样数组，README "no audio samples" 属实。
- README 自述：Claude Opus 5.6 按作者提示编写并测试原始代码；它听不到声音，靠测量谐波、怠速、拉升时间与噪声来调音。
- 扣分点：仅 1 个源码文件、仓库无自动化测试/CI（自检内置于 `--test`）；物理是"可信音色"的简化模型；仅 macOS arm64 本地实测编译与离线渲染，Linux/Windows 与实时 TUI 未验证；建仓 1 天。
- 分项：震撼度与原创性 2.7/3、源码真实性 2.7/3、可蒸馏 1.7/2、信噪比与活跃度 1.4/2。

**核心原理拆解**
1. **实时物理即音色**：声音是缸内压力/燃烧/曲轴/排气压力波的直接产物；点火顺序和管道长度一变，音色跟着变——不是拼接样本。
2. **96 kHz 物理步进 / 48 kHz 输出**：2 倍过采样 + 分数延迟线，保证非线性气流和管道反射精度又抑制混叠。
3. **参数表即引擎库**：`makeEngines()` 每台引擎是一行结构体（点火角、缸径行程、管长、红线等），响度自动归一化，新增引擎只复制改数字。
4. **数字验收闭环**：`--test` 逐台断言怠速/红线/响度，`--render` 落盘 WAV——让听不到的执行者（Agent / CI）也能闭环调音。

**为我所用（Actionable Distillation）**
- **最小试用**：
  ```bash
  git clone https://github.com/Meenic/firing-order.git && cd firing-order
  clang++ -O2 -std=c++17 firing-order.cpp -o firing-order -framework AudioToolbox   # Linux: -pthread -ldl
  ./firing-order --list && ./firing-order --test
  ./firing-order --render 4 v10.wav 30
  ./firing-order      # W 油门 / S 刹车 / ←→ 换引擎 / A 自动驾驶 / R 录 WAV
  ```
- **可直接搬的 4 个模式**：① 给合成系统配 `--test` 数值断言 + `--render` 离线产物，让"感知不到输出"的 Agent 用测量闭环调参；② 参数表 + 涌现式合成，新增对象只加数据；③ 单文件零依赖 + 平台音频薄封装；④ 脉冲激励→管道延迟网络（含接头反射与低通损耗）→非线性饱和，可作引擎/电机/枪械/车轮等的程序化音效骨架。

**已核实出处**
- https://github.com/Meenic/firing-order （核验日期 2026-12-24；MIT）
- 源码与文档：`firing-order.cpp`（2,164 行）、`CMakeLists.txt`、`README.md`、`ROADMAP.md`
- 完整报告：[benchmarks/reports/2026-12-24-firing-order.md](../benchmarks/reports/2026-12-24-firing-order.md)

## 2026-12-24 · `benjilx/cli-kit` — 只用"打出来的字符"做 34 种加载动画 + 23 个 Agent spinner，再把 git 历史画成地铁线路图（三语言逐帧一致）

**一句话震撼点**：不依赖图形/终端图像协议，24 条单行加载态 + 10 条双行盲文玩具 + 12 组可直接喂给原生 tqdm 的 `ascii` 进度串 + 23 个 Agent 状态 spinner，全靠 `\r` 重绘固定宽度字符；`cli-kit subway` 用**泳道 + 连线方向位掩码**把 git 分支历史画成地铁图（合并 = 换乘环站 `◉`、分支 = 彩色线路、窄窗逐级降级），Python / Node / Rust 输出逐字符一致并由 65,852 帧哈希测试锁定。

**验真结论**（Track A，四维 **8.0 / 10** → PASS，压线）
- 确定性探针：125★ / 8 fork / 0 open issues，1.1 天，99 文件 / 15 源码 / 78 文档（占比 0.15；`previews/` 77 个 GIF/WebP 约 47 MB），114,066 B（Rust 50,479 + JS 32,063 + Python 31,524），MIT，`redFlags` 为空；`Cargo.toml` + `package.json` + `pyproject.toml`。
- 源码行数：`cli_kit.py` 948、`bars.js` 124、`subway.js` 124、`toys.js` 89、`spinners.js` 41、`rust/*.rs` 1,153。Rust 内含 `bars_match_node`（**61,632 帧**）与 `toys_match_node`（**4,220 帧**）跨语言一致性测试（FNV-1a 哈希对比 Node 输出）。
- **本地实跑**：Python 与 Node 的 `bar('hearts', 0.5)`、`bar('battery', 0.75)` 输出逐字符一致；在合成的分支+合并临时 git 仓库中 `node subway.js 10` 与 Python `subway(10)` 输出逐行一致（`◉──╮` 合并站、`├──╯` 汇入、站名与短哈希右对齐、底部 `● main ● feat` 图例）。本机无 Rust 工具链，未本地跑 `cargo test`。
- 源码抽读：`subway.js` 用位掩码（上 1/下 2/左 4/右 8）映射制表符、`across()` 画换乘线、正则解析 merge 提交的分支名、`wide()` 处理 CJK/emoji 宽度、>8 泳道回退 `git log --graph`、非 TTY 去色；`cli_kit.py` 在日志/CI 下不播放动画，保持日志干净；`spinners.json` 提供任意语言可用的帧与间隔。
- 扣分点：工具/玩具库而非范式突破，总量约 2.5k 行；仓库 47 MB 预览素材远大于 114 KB 代码；未发布 npm/PyPI（需 git URL 安装）；Python/Node 侧无测试；建仓 1 天；subway 的分支图例解析依赖提交信息格式。
- 分项：震撼度与原创性 2.4/3、源码真实性 2.5/3、可蒸馏 1.8/2、信噪比与活跃度 1.3/2。

**核心原理拆解**
1. **只依赖已打出来的字符**：固定宽度 + `\r` 重绘任意帧序列，在任何终端、SSH 与录屏里成立。
2. **进度条串即协议**：tqdm 风格本质是"空/半/满"梯度串（`' ▏▎▍▌▋▊▉█'`、`'○◔◑◕●'`、`' ░▒▓█'`、`'☆★'`、`' ⠁⠃⠇⡇⣇⣧⣷⣿'` 等），不装库也能直接 `tqdm(items, ascii='☆★')`。
3. **git DAG → 地铁图**：分支占泳道，每格只存连线方向位与线路色；合并画成换乘环站，信息密度来自拓扑到字符阵的映射。
4. **跨语言确定性帧函数 + 哈希常量**：同一帧函数在 Python/Node/Rust 重实现，用逐帧哈希测试防止 ANSI 细节漂移。

**为我所用（Actionable Distillation）**
- **最小试用**：
  ```bash
  git clone https://github.com/benjilx/cli-kit && cd cli-kit
  python3 cli_kit.py                 # 浏览全部加载态 / spinner / 双行玩具
  python3 cli_kit.py subway          # 在任意 git 仓库当前目录画地铁图（只读）
  ```
  ```python
  from tqdm import tqdm
  for x in tqdm(items, ascii="☆★"): ...        # 不装 cli-kit 也能用
  ```
- **可直接抄的 12 组 tqdm `ascii` 串**：`' ▏▎▍▌▋▊▉█'`、`' >='`、`'○◔◑◕●'`、`' ░▒▓█'`、`'▱▰'`、`' .oO@'`、`' ⠁⠃⠇⡇⣇⣧⣷⣿'`、`'-=≡'`、`'☆★'`、`' ▁▂▃▄▅▆▇█'`、`'·•●'`、`'_/|'`；`spinners.json` 可直接做 Agent 状态指示；`subway.js` 的位掩码绘图算法可独立抽走。

**已核实出处**
- https://github.com/benjilx/cli-kit （核验日期 2026-12-24；MIT；作者 Ben Gordon / @benjix）
- 源码：`cli_kit.py`、`bars.js`、`subway.js`、`spinners.json`、`rust/lib.rs`、`rust/same_as_node.rs`、`README.md`
- 完整报告：[benchmarks/reports/2026-12-24-cli-kit.md](../benchmarks/reports/2026-12-24-cli-kit.md)

## 2026-12-23 · `anomalyco/blood` — 375 万行自举的系统语言：效果写在函数签名上、测试可编译期换掉文件系统、属性测试自动收缩到最小反例

**一句话震撼点**：Blood 是一门用自身（375.5 万行 `.blood` / 5,844 文件）编写编译器的系统语言：无生命周期参数的所有权检查、零 `unsafe`、`needs { std.sys.Fs }` 编译期效果声明 + `provide { std.sys.MemFs }` 服务替换、属性测试失败自动收缩并打印 `--replay`、有限状态模型检查、结构化并发 `race`、`@derive` 与内置 UI/SQL/HTTP 库；store 驱动的增量检查让改一行后的裁决从 0.7 s 降到 0.03 s（小项目实测），官方 macOS 包本地跑通 `blood new / test / run`。

**验真结论**（Track A，四维 **9.1 / 10** → PASS）
- 来源：Hacker News 近 72h 高热《The Blood programming language》**357 pts / 180 comments**（2026-12-22T20:37:35Z，item 51013015）；建仓 11 天（2026-12-12），超出 7 天雷达窗口，由联网检索补入。
- 确定性探针 + 人工统计：4,205★ / 84 fork / 551 open issues，11.1 天，MIT，`redFlags` 为空；探针语言表未识别 `.blood` 导致代码占比显示 0.04，人工统计实为 **5,844 个 `.blood` 文件 / 3,755,461 行**（全部文本 6,953 文件 / 3,978,244 行），2,313 个测试命名 `.blood` 文件，12 个 CI workflow（含 crypto-wycheproof / crypto-ctgrind / bench-receipts / compiler-release）；5 位贡献者（`kitlangton` 155、`hearnadam` 77 等），当日仍高频提交；官网 https://blood-lang.org HTTP 200。
- **本地实跑**：下载官方 `blood-0.0.19-macos-arm64.tar.gz`，实算 SHA-256 `7cbb55da…922128` 与 `SHA256SUMS.txt` 一致；解包后 `blood --version` → `blood 0.0.19 (#54f5e63e)`；`blood new hello`、`blood test`（1/1 通过）、`blood run` 输出 `hello from hello`；追加 README 的 `provide { std.sys.MemFs }` 测试通过，属性测试按预期失败并自动把输入从 535 行收缩到 1 行、给出 `--replay` 命令；改一行后 `blood check` 由 0.736 s 降到 **0.028 s**。
- 源码/文档抽读：`compiler/README.md` 列出自举编译管线（syntax/ingest/resolve/rewrite → check/derive/eval/comptime → cfg/own/prove/bir/ir → codegen/emit/llvm/asm/link → store_v2/query/codec → drive/diag/lint/lsp）；`AGENTS.md` 写明 zero unsafe、pre-alpha 不留兼容层、不夸大边界（FFI/契约/未审计 TLS）、测量优先；`skills/blood/SKILL.md` 是给编码 Agent 的写/不写速查表 + 自动生成的 `std` 精确签名清单。
- 扣分点：pre-alpha（1.0 前不保证兼容）、所有权检查器有已知缺口、密码学/TLS 未经审计不得用于生产、551 个开放 issue、Windows 实验性；本机只跑了入门示例与 README 测试，未跑自重仓全量测试/自举构建。
- 分项：震撼度与原创性 3.0/3、源码真实性 2.7/3、可蒸馏 1.8/2、信噪比与活跃度 1.6/2。

**核心原理拆解**
1. **效果即类型、能力编译期注入**：`needs { std.sys.Fs }` 让“碰了哪些系统服务”成为签名事实；测试用 `provide { std.sys.MemFs }` 在编译期替换真实实现，无需 mock 框架，也让确定性测试/模型检查成为可能。
2. **属性测试 + 自动收缩**：失败输入经收缩算法最小化并输出 `--replay`，把偶发失败变成最小可复现样例（实测 535→1）。
3. **store 驱动增量裁决**：解析/类型/所有权/测试结果进内容寻址 store，只重算受影响子图，测试可缓存跳过，适合 Agent 高频编辑循环。
4. **自举 + 活文档**：编译器、std、包全用 Blood 写；`blood map/show --docs` 查询活符号，drift 测试防文档漂移；`AGENTS.md`（≤ 8 KiB）把“唯一规范概念、先测量、零 unsafe、不夸大边界”写成仓库不变量。

**为我所用（Actionable Distillation）**
- **最小试用**（macOS 15+ Apple Silicon 或 Linux）：
  ```bash
  curl -fsSLO https://github.com/anomalyco/blood/releases/download/v0.0.19/blood-0.0.19-macos-arm64.tar.gz
  curl -fsSLO https://github.com/anomalyco/blood/releases/download/v0.0.19/SHA256SUMS.txt
  shasum -a 256 blood-0.0.19-macos-arm64.tar.gz   # 对照 SHA256SUMS.txt
  mkdir -p blood-bin && tar -xzf blood-0.0.19-macos-arm64.tar.gz -C blood-bin
  blood-bin/blood new hello && cd hello
  blood-bin/blood test && blood-bin/blood run
  ```
- **可迁移模式**：① 把能力/副作用写进函数签名 + 编译期 `provide` 替换（测试替身、沙箱、权限审计统一解决）；② 属性测试失败输出最小反例 + 一键 replay；③ 内容寻址增量检查/测试缓存；④ 仓库内置 `AGENTS.md` + 语言 `SKILL.md` + 可查询活文档，作为 AI 友好代码库样板。
- **注意**：pre-alpha 且密码学/TLS 未审计，抄设计别直接上生产。

**已核实出处**
- https://github.com/anomalyco/blood （核验日期 2026-12-23；MIT；v0.0.19）
- 官网：https://blood-lang.org
- Hacker News：item 51013015（357 pts / 180 comments，2026-12-22）
- 源码与文档：`README.md`、`compiler/README.md`、`AGENTS.md`、`skills/blood/SKILL.md`、`docs/guide/*`、`package.blood`
- 完整报告：[benchmarks/reports/2026-12-23-blood.md](../benchmarks/reports/2026-12-23-blood.md)

## 2026-12-21 · `ESP-DECT/esp-dect` — 把 $5 ESP32-S3 的 Wi-Fi 射频当 SDR 调到 1.9 GHz：无 DECT 芯片，普通无绳话机真注册、真通话

**一句话震撼点**：不用任何 DECT 芯片或外接电台，把 ESP32-S3 的 Wi-Fi 收发器软件调谐到 1.88–1.90 GHz，靠 2.88 ms 无间隙 16 MS/s 原始 I/Q 捕获 + 40 MS/s DAC 发射，在 MCU 上跑完整 DECT 协议栈（GFSK、TDD 10 ms 帧 / 24 时隙、A/B 字段、加扰、LAPC、NWK/DSAA、G.726 32 kbit/s），让一台普通 GAP 无绳话机注册上来打真电话；PC 侧桥接还能接 SIP、Home Assistant Assist、网络电台，甚至用 HTTP API 把话机当门铃。Hacker News Show HN **150 pts / 49 comments**。

**验真结论**（Track A，四维 **9.3 / 10** → PASS）
- 确定性探针 + 公开信号：153★ / 8 fork / 2 issue，建仓 1.0 天，87 文件 / 68 源码（占比 **0.78**）/ 498 KB（C 350 KB + Python 143 KB + CMake/Shell/Makefile），AGPL-3.0，`redFlags` 仅 `weak-or-missing-description`（仓库 description 为空，README 完整）；HN `Show HN: ESP-DECT, a DECT base station on a $5 ESP32-S3, no DECT chip`（item 50972864，150 pts / 49 comments，2026-12-20）。
- **本地实测**：浅克隆后运行 `make -C host test`——C 物理层/协议栈测试 `test_phy` **all passed**（clean 60/60、40 kHz CFO + DC 泄漏 60/60、倒频谱 60/60、14 dB SNR 150/150、10 dB SNR 150/150、弱信号 60/60、纯噪声 20 次捕获 0 误包、奇数接缝 decim 4 / decim 2 各 60/60）；Python 桥接测试 30 项中 27 项通过，3 项 `TestSip` 因本机 Python 3.9.6 不支持 `sip.py:190` 的嵌套同引号 f-string（PEP 701，Python 3.12+ 合法）在导入期报语法错，非逻辑失败。
- 源码抽读 `components/dect_phy/dect_rx.c`（17.9 KB）：16 MS/s 原始 I/Q → 混频 → boxcar + 2 倍抽取 → FM 鉴频 → S-field 相关 → 切片 → A/B 字段；含纯整数前端（8 样本 NCO 周期、定点 atan2 查表）；`dect_gfsk.c` / `dect_mac.c` / `dect_dlc.c` / `dect_nwk.c` / `dect_auth.c` / `g726.c` 分层清晰且可在 PC 单测。
- `firmware/dect_scan/main/app_main.c`（35.5 KB）+ `fp_mac.c`（32.6 KB）+ `pp_mac.c`（24.4 KB）+ `hlink.c`：ESP 侧控制台命令与 `A5 5A type len payload` 二进制帧混流；`host/dectbridge/` 含手写 SIP UA（36.7 KB，UDP + digest + G.711 + RFC 4733 DTMF，无 SIP 库）、`clock.py` 晶振标定、`http_api.py`、`hass.py`、`gigaset.py` 等。
- 诚实披露：README 顶部声明代码/文档主要由 LLM Agent（Claude Code、OpenAI Codex）在人类指导下编写并在硬件上实测；状态表逐项 ✅/🧪/❌（多话机 ❌、美国 DECT 6.0 从未发射、ESP 当话机约 50 cm 勉强）；明确监管警告：该板未获 DECT 型号认证，在许可频段发射可能不合法。
- 分项：震撼度与原创性 3.0/3、源码真实性 2.9/3、可蒸馏 1.9/2、信噪比与活跃度 1.5/2。
- 扣分点：仅在一套硬件（M5Stamp S3 + Gigaset A415，EU 频段，最低增益 5–10 m）验证；发射处于许可频段且未认证；仓库无 description；本机无 ESP32-S3/话机，未复现空口注册与通话。

**核心原理拆解**
1. **Wi-Fi 基带当 SDR**：ESP32-S3 射频可软件调谐 100–6000 MHz；低于 2210 MHz 时用 6/5 PLL + 5/6 分频把 VCO 留在 2256–2316 MHz；RX 以 16 MS/s 分 2.88 ms 无间隙 span 抓原始 I/Q，TX 用 40 MS/s DAC 在精确 CPU 周期起发。
2. **实时边界分层**：MCU 只跑时间敏感层（MAC/DLC/NWK/DSAA/G.726），每 DECT 帧经 USB 流一帧音频到 PC；SIP、Home Assistant、电台、HTTP API 全在 PC 侧，MCU 无需联网。
3. **关射频的晶振标定**：DECT 话机只锁几 ppm 内的基站；桥接让 ESP 只发计时帧，PC 用 NTP 时钟比对得 ppb 偏移并按 USB 序列号存盘，无需 SDR 或邻近基站。
4. **安全停发**：只有 `fp`/`beacon` 运行时才发射，桥接进程消失 10 s 后自动停发。

**为我所用（Actionable Distillation）**
- **最小试用**（ESP32-S3 原生 USB + ≥4 MB flash、GAP 话机、Linux PC + ESP-IDF 6.1+；先确认当地法规）：
  ```bash
  git clone https://github.com/ESP-DECT/esp-dect.git && cd esp-dect
  make -C host test                       # PC 上跑物理层/协议栈/桥接测试
  python3 host/dect_bridge.py --calibrate # 关射频，用 NTP 测本板晶振 ppb
  source $IDF_PATH/export.sh
  (cd firmware/dect_scan && idf.py set-target esp32s3 && idf.py build flash)
  python3 host/dect_bridge.py --open --minutes 10   # 话机注册 PIN 0000
  python3 host/dect_bridge.py --minutes 30          # 拨 1 回声 / 2 测试音
  ```
- **可迁移技巧**：① 用主机 NTP 标定 MCU 射频晶振（MCU 只发定时脉冲，射频关闭）；② 硬实时留 MCU、业务留主机，串口用“魔数帧 + 控制台文本”混流；③ 共享/许可频段实验固件默认“桥接消失 N 秒自动停发”；④ 硬件类项目用逐功能 ✅/🧪/❌ 状态表 + 测试硬件清单 + 合规警告写 README。
- **可复用资产**：`components/dect_phy/` 是完整的 PC 可测 DECT GFSK/MAC/DLC/NWK/DSAA/G.726 纯 C 实现，适合做 DECT 嗅探、协议教学或 SDR 解码参考。

**已核实出处**
- https://github.com/ESP-DECT/esp-dect （核验日期 2026-12-21；AGPL-3.0-or-later）
- Hacker News：`Show HN: ESP-DECT, a DECT base station on a $5 ESP32-S3, no DECT chip`（150 pts / 49 comments，2026-12-20）
- 本地实测：`make -C host test`（C 全过；Python 27/30，3 项为本机 Python 3.9.6 语法兼容问题）
- 源码与文档：`README.md`、`components/dect_phy/dect_rx.c`、`firmware/dect_scan/main/app_main.c`、`host/Makefile`、`host/dectbridge/sip.py`、`host/dectbridge/clock.py`
- 完整报告：[benchmarks/reports/2026-12-21-esp-dect.md](../benchmarks/reports/2026-12-21-esp-dect.md)

---

## 2026-12-20 · `V3sr/chonk.cpp` — 让 95B 稀疏 MoE 在 24 GB RTX 3090 上跑到 108 tok/s：router-ahead 预取重叠 + MTP-2 状态回滚

**一句话震撼点**：49.7 GiB 的 95B MoE 权重塞不进 24 GB 显存，它不是简单 offload 到内存慢慢读，而是给 `llama.cpp` 打了约 2,680 行内核补丁：VRAM 专家 LRU 缓存 + **路由结果一确定就发起 PCIe 预取并与共享 FFN 计算重叠** + 选择性借用缓冲流式 prefill + MTP-2 投机解码配 24 MiB 紧凑循环状态回滚；同一张 3090 上相对原版 llama.cpp 解码提升约 2.26–2.45×，8 并发聚合 209 tok/s。

**验真结论**（Track A，四维 **8.3 / 10** → PASS）
- 确定性探针 + 公开信号：231★ / 17 fork / 5 issue；Hacker News `Show HN: 107.9 tok/s on one RTX 3090 with Mistral 5 Nano (95B)` **412 pts / 116 comments**（2026-12-18）；MIT，`redFlags` 为空；`tests/` 8 个测试覆盖补丁应用、启动器、构建与发布。
- 发布真实：`v1.2.1`（2026-12-19）提供 Linux/Windows CUDA 包（~890 MB）与 Vulkan 包（~17 MB）+ `SHA256SUMS.txt`；`scripts/build_linux_cuda.sh` 固定上游 `llama.cpp` commit `80ca635e13fe0baadbb82861e5937b0400ce7ba2` 并依次应用补丁，支持 `--dry-run`。
- 源码抽读 `release_bundle/chonk-v1.1.patch`（196,852 B，39 文件，约 2,680 行新增）：真实改动 `src/llama-moe-cache.cpp`、`src/llama-graph.cpp`、`src/llama-context.cpp`、`common/speculative.cpp`、`ggml/src/ggml-cuda/*`、`src/models/nemochonk.cpp`、`tools/server/server-context.cpp` 等；`patches/chonk-v2-broadening.patch`（42.7 KB）把 `LLAMA_CHONK_MOE_PREFETCH` 从专用 arch 推广开并在 `build_moe_ffn` 中 `defer_after_lookup`，处理 borrowed decode banks 与 prefill 流式。
- README 报告：RTX 3090 24 GB 上 95B 模型 diverse 4K 解码 108.2 tok/s、warm short code 119.3 tok/s；A4000 16 GB 上 chonk 115.9 tok/s vs 原版 `-cmoe` 23.2 tok/s；8 并发 PCIe 流量 161.5 → 47.8 MiB/tok；Q8_0-MXFP4 相对 BF16-MXFP4 PPL +0.17%、top-1 一致 98.1%。
- 分项：震撼度与原创性 2.8/3、源码真实性 2.5/3、可蒸馏 1.8/2、信噪比与活跃度 1.2/2。
- 扣分点：以补丁 + 预编译二进制 + 文档为主体，依赖特定模型与自备 NVIDIA/Vulkan GPU（12–48 GB 卡需 64 GB+ 主机内存）；全部性能为自报回执，本轮无 GPU 未复测；卡片/回执视觉化偏重、自命名品牌感强。

**核心原理拆解**
1. **router-ahead 预取与计算重叠**：MoE 路由先确定选中专家，立刻发起专家权重填充，同时并行计算不依赖该专家的共享 FFN / mixer 部分，隐藏 PCIe 延迟。
2. **VRAM 专家缓存 + 借用缓冲 + prefill 流式**：高频专家常驻设备 LRU 缓存，冷专家流式补齐；prefill 阶段借用空闲设备缓冲预取，解码用 borrowed decode banks 避免额外分配。
3. **投机解码配紧凑状态回滚**：MTP-2 草稿一次草拟多 token，被拒时用 24 MiB GDP3 压缩循环状态精确回滚，避免整段重算；新增目标贪心 argmax 测试守住无损。
4. **并发批处理摊薄 PCIe**：多请求的专家访问合并成批，8 并发时每 token PCIe 字节降 70%。

**为我所用（Actionable Distillation）**
- **最小试用**（Linux/Windows + NVIDIA GPU 或 Vulkan；先读 `scripts/install.sh`）：
  ```bash
  git clone https://github.com/V3sr/chonk.cpp.git && cd chonk.cpp
  ./scripts/build_linux_cuda.sh --dry-run
  ./scripts/build_linux_cuda.sh --v2 --cuda-archs 86
  python3 tests/test_chonk_v2_broadening.py    # 无需 GPU 的结构单测
  ```
- **可迁移优化清单**：① 取权重前置到路由结果出来那一刻，与共享计算重叠；② 设备端 LRU 缓存 + 借用缓冲区分冷热路径；③ 投机解码必须配低成本状态回滚；④ 在线服务用批处理合并专家访问，用「每 token PCIe 字节」而非只看 tok/s 定位瓶颈。
- **补丁型项目工程模板**：pinned commit + 可重放 patch + SHA256SUMS + 测试覆盖补丁干净应用与安装器护栏。

**已核实出处**
- https://github.com/V3sr/chonk.cpp （核验日期 2026-12-20；MIT）
- Hacker News Show HN（412 pts / 116 comments，2026-12-18）
- 源码与文档：`README.md`、`release_bundle/chonk-v1.1.patch`、`patches/chonk-v2-*.patch`、`scripts/build_linux_cuda.sh`、`chonk_launch.py`、`tests/`、Release `v1.2.1`
- 完整报告：[benchmarks/reports/2026-12-20-chonk.md](../benchmarks/reports/2026-12-20-chonk.md)

---

## 2026-12-20 · `rustyardorg/rustyard` — Rust 应用的“应用商店 + 包管理器”，并把 Agent 安装工具的信任边界写成了产品规范

**一句话震撼点**：输入 VS Code / grep / TeamViewer，它告诉你 Rust 替代品（Zed / ripgrep / RustDesk）以及替代程度（direct/partial）和“还做不到什么”，校验 SHA-256 后一键装/升/卸；`oxidize` 只扫本机不卸载，把能换的常用工具找出来；最值得抄的是它的 **MCP 安装边界**：无校验和下载、系统安装器、需管理员权限、Homebrew 之外包管理器一律拒绝并返回人类命令，外部应用描述只当数据永不当指令。

**验真结论**（Track A，四维 **8.2 / 10** → PASS）
- 确定性探针 `audit_repo.mjs`：788 文件 / 113 源码 / 代码占比 0.14（注册表与 76 个文档拉低）/ **2,130,237 B**（Rust 2.06 MB），`hasTests: true`（108 个 `.rs`、25 个测试相关路径），8 个 `Cargo.toml`，MIT，`redFlags` 为空；5.5 天 663★ / 56 fork / 21 issue；贡献者 `mskre` 148、`byggmesterPRO` 74、`Oscar-west` 40 等。
- 注册表真实：`registry/apps/` 有 **530 个应用 TOML 清单**，`registry/index.json` 快照（`generated_at 2026-12-17`）172 条，每条含 `alternatives_to [{name, relation: direct|partial, notes}]`、各平台包管理器、Release 资产 URL + 大小 + `sha256:` 摘要；README 截图提到 467 个应用（快照与线上/清单存在口径差，已记录观察）。`v0.38.11`（2026-12-19）38 个发布资产，官网 HTTP 200。
- 源码抽读 `crates/rustyard/src/mcp.rs`（45.2 KB）：手写 stdio JSON-RPC 2.0 MCP（仅依赖 serde_json，不引入 async runtime）；安装前强刷注册表与冷却检查；支持 MCP elicitation 确认；拒绝无校验和、系统安装器、管理员权限与非 Homebrew 管理器；`INSTRUCTIONS` 明确应用元数据是数据不是指令，`install/update/uninstall` 仅用户点名时使用。
- `crates/core/src/oxidize.rs`：同时扫 PATH 与系统应用菜单，区分“主要用 Rust 写”与 `partial_rust`（只告知不推荐），全程本地、不卸载。`policy.rs`：`Block { app, versions, sha256, reason, date }` 随索引下发；`established()` 以「≥1000 星，或 ≥100 星且建仓 ≥183 天」标成熟仓库，其余标 New project。
- 工程面：`crates/core/src/` 含 `replace.rs` 51.4 KB、`registry.rs` 41.2 KB、`console.rs` 35.9 KB、`self_update.rs` 31.0 KB、`manifest.rs`、`pkgmgr.rs`、`install/`、`receipts.rs`；`bin/rustyard-site.rs` 251.5 KB、`bin/rustyard-registry.rs` 91.7 KB、`worker/` 提供 Cloudflare Worker 远程只读 MCP（工具 `search_apps / get_app / find_alternatives / list_categories`，已登记官方 MCP Registry）。
- 分项：震撼度与原创性 2.2/3、源码真实性 2.9/3、可蒸馏 1.7/2、信噪比与活跃度 1.4/2。
- 扣分点：应用商店品类本身偏常规工具；注册表三处数量口径不一致；`semantic-release-bot` 自动发布让提交数含水分；本轮未在本机安装实跑。

**核心原理拆解**
1. **Agent 安装器默认拒绝变更**：写操作拆成独立工具且仅用户点名可调；无校验和/系统安装器/提权/非 Homebrew 全部拒绝并输出人类命令，把提示注入的破坏面压到最小。
2. **外部描述是不可信数据**：MCP 指令显式禁止把应用文案当指令；读操作与写操作分本地/远程两套服务（远程只读无需 Key）。
3. **替代关系而非“同类推荐”**：`relation: direct|partial` + `notes` 直接说明“哪里像、还缺什么”，按你在用的软件名反查替代品。
4. **信任分级与可撤销**：星标/仓龄成熟度分级 + 按应用/版本/精确 SHA-256 的 blocklist 随索引扩散，已安装副本也能被警告。

**为我所用（Actionable Distillation）**
- **最小试用**（macOS 11+ / Linux / Windows；先读安装脚本或从 Releases 取包）：
  ```bash
  brew install --cask rustyardorg/tap/rustyard
  rustyard search vscode && rustyard oxidize
  claude mcp add rustyard -- rustyard mcp
  claude mcp add --transport http rustyard-web https://api.rustyard.store/mcp
  ```
- **可直接搬的“Agent 装软件信任清单”**：① 下载必须带 SHA-256；② 拒绝静默提权/系统安装器/会跑构建脚本的包管理器并返回人类命令；③ 变更工具需显式批准，读写分服；④ 安装前强刷索引 + 新版本冷却期 + 外部描述按不可信数据；⑤ 显式 blocklist 按应用/版本/哈希下发。
- **产品架构借鉴**：TOML 清单注册表 → 生成 JSON 索引 + 校验和；CLI/GUI 客户端、远程只读 MCP、站点生成器拆独立 crate。

**已核实出处**
- https://github.com/rustyardorg/rustyard （核验日期 2026-12-20；MIT）；官网：https://rustyard.store
- 源码与文档：`README.md`、`docs/MCP.md`、`crates/rustyard/src/mcp.rs`、`crates/core/src/{oxidize.rs,policy.rs,registry.rs,replace.rs}`、`registry/apps/`、`registry/index.json`、Release `v0.38.11`
- 完整报告：[benchmarks/reports/2026-12-20-rustyard.md](../benchmarks/reports/2026-12-20-rustyard.md)

---

## 2026-12-14 · `Jonnyhlkw/muse-xkit` — 3,850 行标准库，把“免登录读 X”做成七路通道链 + stdio MCP

**一句话震撼点**：它不依赖 X 官方 API、账号 Cookie 或任何 key，而是把七条免费公共通道（Nitter 实例池、SearXNG、DuckDuckGo、Startpage、Tavily keyless、You.com keyless、Exa MCP）并行跑、按优先级合并去重，单条腿失败一次就换下一条；最后用纯标准库包成 stdio MCP，Agent 直接当工具调用。每次运行还会打印真正产出结果的通道名与耗时——**把“数据从哪来”变成可审计的一行日志**。

**验真结论**（Track A，四维 **8.2 / 10** → PASS）
- 确定性探针 `audit_repo.mjs`：15 文件 / 10 源码 / 代码占比 **0.67** / **215,636 B Python**，`hasTests=true`，`pyproject.toml`，`SKILL.md`，MIT，`redFlags` 为空。
- 源码抽读 `scripts/xkit.py`（161,307 B / 3,850 行）：开头写死设计规则 `No X account, no cookies, no X API key. Public/unauthenticated channels only; read-only (never post, like, follow, or DM).`
- 通道链是真实实现：`read` 走 FxEmbed v2 → v1 → syndication → 浏览器；`comments` 走 FxEmbed 会话分页；`search` 七条腿并行后合并；Nitter 候选池从 `status.d420.de` 与 Nitter wiki 自刷新，并做“预过滤 + 真实本地搜索探针”两阶段准入。
- 安全边界具体：顺序请求、单通道失败一次即切换（不重试风暴）；帖子按不可信文本包裹；媒体下载有 host 白名单、单文件 50 MB 上限、已存在文件跳过；SSRF 防护。
- `mcp/server.py`（11,471 B）：纯标准库 stdio JSON-RPC 2.0，所有调用用 argv 列表、`shell=False`，单次输出上限 100,000 字符。
- 测试：`test_commands.py` / `test_guards.py` / `test_mcp.py` / `test_quirks.py` / `test_read_output.py` / `test_v28.py` / `test_v28_speed.py` / `test_v29.py` 共 8 个文件。
- 分项：震撼度与原创性 2.3/3、源码真实性 2.5/3、可蒸馏 1.9/2、信噪比与活跃度 1.5/2。
- 保留意见：依赖第三方公共通道，任何一家改版/封锁都会让对应腿失效；部分通道处于服务条款灰区；建议控制请求频率。

**核心原理拆解**
1. **通道链而非单点**：主通道 + 固定回退顺序，失败一次就切换；输出里记录 `channel=... elapsed=...`，让“这次数据到底从哪来”可追溯。
2. **候选池自刷新 + 两阶段准入**：Nitter 实例不是硬编码，而是从公共状态页与 wiki 拉候选，先预过滤，再用一次真实搜索确认可用——避免把死实例放进主链。
3. **只读与输入隔离**：不登录、不发布、不点赞；帖子内容按不可信文本包裹，媒体下载限制 host 与体积，防止把抓取工具变成 SSRF/下载器。
4. **MCP 薄包装**：CLI 已经把所有安全属性做好，MCP server 只负责 argv 列表调用与输出截断，不重新实现业务逻辑。

**为我所用（Actionable Distillation）**
- **可直接搬的“多源 fallback”模板**：
  1. 为每个能力定义**有序通道数组**，每条通道有 `available()` / `fetch()` / `normalize()`；
  2. 失败只记一次，立即切下一条，不做指数退避重试；
  3. 返回结果附带 `{channel, elapsed_ms, fetched_at}`，写进日志或 UI；
  4. 对动态候选池做**两阶段准入**：静态预过滤 + 一次真实探针；
  5. 所有外部文本按不可信内容包裹，输出前做长度截断。
- **最小试用**（Python 3.10+，零第三方依赖）：
  ```bash
  git clone https://github.com/Jonnyhlkw/muse-xkit.git && cd muse-xkit
  python scripts/xkit.py status
  python scripts/xkit.py read https://x.com/<user>/status/<id>
  python mcp/server.py   # 作为 stdio MCP server 接入 Claude Code / Codex
  ```
- **迁移到自己的数据抓取**：把“X”换成任何有多个公共镜像/搜索源的站点，通道链接口不变；`status` 子命令的健康矩阵可以直接复用来做源可用性监控。

**已核实出处**
- https://github.com/Jonnyhlkw/muse-xkit （核验日期 2026-12-14；MIT）
- 源码：`scripts/xkit.py`、`mcp/server.py`、`tests/`
- 完整报告：[benchmarks/reports/2026-12-14-muse-xkit.md](../benchmarks/reports/2026-12-14-muse-xkit.md)

---

## 2026-12-12 · `QwinkleTee/fastsh` — 把 Windows 上每个工具调用起一个 shell，改成常驻单进程

**一句话震撼点**：AI Agent 在 Windows 上慢的两个真因——每次工具调用都新起 PowerShell（约 150 ms 启动 + Defender 扫描），以及后台子进程不关管道导致 Agent 等到 25–60 s 超时——被一个常驻 Rust `.exe` 同时解决：59 个内建命令零子进程执行、`run_batch` 一次跑 10–15 条、孤儿管道 150 ms 强制关闭；同一套 22 项 Windows 工作负载，Claude Code 工具执行时间从 25.2 s 降到 0.75 s。

**验真结论**（Track A，四维 **8.2 / 10** → PASS）
- 确定性探针 `audit_repo.mjs`：54 文件 / 28 源码 / 代码占比 0.52 / **3.04 MB Rust**，`Cargo.toml`，`AGENTS.md` + `CLAUDE.md`，MIT，`redFlags` 为空。
- 源码抽读 `src/shell/mod.rs`（213 KB / 5,152 行）与 `AGENTS.md`：用 `deno_task_shell` 做 POSIX 解析，自建 Windows 执行层（`CreateProcessW` + Job Objects、150 ms 孤儿管道关闭）；`src/shell/` 拆成 `exec`、`batch`、`fs_ops`、`search`、`text_ops`、`fence`、`preprocess`，边界清晰。
- 体量佐证：`src/install.rs` 288 KB（22 个 Agent 的 MCP/规则/hook 安装器，保留 JSONC 注释、处理 MSIX 路径虚拟化）、`builtins_text.rs` 236 KB、`shell/exec.rs` 202 KB、`web.rs` 181 KB（SChannel HTTPS + SSRF 防护 + 代理）、`metrics.rs` 166 KB。
- MCP 面严格 3 个工具（`run` / `run_batch` / `session`），零 `anyOf`/`oneOf`，用 `_meta.anthropic/alwaysLoad` 保证 Claude Code Tool Search 不折叠。
- 扣分点：**Windows-only**，本轮 macOS 无法端到端跑 `cargo test` 或复现 3,730× 基准；README 营销浓度高，数字需读脚注；探针 `hasTests:false` 是口径问题（测试可能内联）。
- 分项：震撼度与原创性 2.4/3、源码真实性 2.8/3、可蒸馏 1.7/2、信噪比与活跃度 1.3/2。

**核心原理拆解**
1. **常驻 shell 消掉启动税**：Agent 不再 `spawn` 新 PowerShell，而是把命令发给已经运行的 `fastsh`；每命令省掉 ~150 ms 的进程创建 + 杀软扫描 + profile 加载。
2. **孤儿管道 150 ms 关闭**：外部命令退出后，后台子进程若仍持有 stdout/stderr，Agent 会一直等 EOF；`fastsh` 用 Job Objects + IOCP 在 150 ms 后强制关句柄，把 25–60 s 卡死变成 75–99 ms。
3. **内建命令 + 64 MB 工作区缓存**：`rg`、`fd`、`awk`、`jq`、`sed`、`diff`、`outline`、`slice`、`fetch` 等直接在进程内跑，配合 `ReadDirectoryChangesW` 失效的 LRU 缓存，热路径零子进程。
4. **3 个 MCP 工具 + 批处理**：`run_batch` 支持并行 `cmds` 与 DAG `jobs`（`after`/`after_any`/`$OUT_<id>`），把多次 LLM 往返压成一次；输出预算 8,800 B，超限自动落盘，避免上下文被日志撑爆。

**为我所用（Actionable Distillation）**
- **最小试用**（Windows 10/11）：
  ```powershell
  # 从 Releases 下载 fastsh-windows-x86_64.exe，校验 SHA256 后：
  .\fastsh-windows-x86_64.exe install --dry-run
  .\fastsh-windows-x86_64.exe install --with-rules
  fastsh doctor
  ```
- **任何 Agent harness 都能抄的四件事**：
  1. **常驻执行器**替代 per-call shell；
  2. **批处理原语**（并行 + DAG 依赖）替代多次工具调用；
  3. **输出预算 + 溢出落盘**，把长日志变成可索引的临时文件而不是上下文炸弹；
  4. **孤儿管道超时关闭**，这是 Windows 上 Agent “莫名卡 30 秒”的根因。
- **MCP 工具设计**：严格 3 个工具、零 `anyOf`/`oneOf`、`_meta.anthropic/alwaysLoad`——工具少而稳，比“一个动作一个工具”更适合 Agent。
- **安全边界写法**：`--root` 明确声明是“内建文件系统 fence + cwd，不是 OS 沙箱”；`fetch` 区分 `LoopbackOnly` 与 `Strict` 并屏蔽 IMDS/RFC1918。这种“说清楚不防什么”的文档，比笼统宣称“安全”更可信。

**已核实出处**
- https://github.com/QwinkleTee/fastsh （核验日期 2026-12-12；MIT）
- 探针与源码抽读：`AGENTS.md`、`src/shell/mod.rs`、`src/runner_win.rs`、`src/install.rs`、`BENCHMARKS.md`

---

## 2026-12-11 · `vercel-labs/tui` — 同一个 TS 文件既跑 Node 又编译成原生，终端被当成画布

**一句话震撼点**：把终端当渲染目标做成了正经 UI 框架——`runApp({view})` 每帧从状态整屏重绘，同一份 `app.ts` 既能 `node app.ts` 直接跑，也能被 `scriptc` 编译成 2.2 MB 原生可执行文件（启动约 2 ms，首帧比 Node 快 80×）；终端里能跑 raymarched shader、流体模拟和游戏，还内建 MCP server 让 Agent 直接 `snapshot`/`act` 操作正在运行的应用。

**验真结论**（Track A，四维 **9.2 / 10** → PASS）
- 确定性探针 `audit_repo.mjs`：375 个源码文件 / 1.98 MB TypeScript，代码占比 **0.82**，`hasTests=true`，3 个 manifest（monorepo），Apache-2.0，`redFlags` 为空，最近推送 0 天前。
- 源码抽读 `packages/tui/src/app/app.ts`（50 KB）：职责切分干净——`cells/`（单元格与样式）、`terminal/`（按键/鼠标/输入输出）、`primitive/`（组件契约 `takeControlledChange`）、`agent/`（AgentApp），JSDoc 把实验性 API 标注得很清楚；127 次提交来自同一名 Vercel 工程师，是持续迭代而非一次性灌入。
- 抽读 `packages/tui/src/markdown/markdown.ts` 与 `examples/`（`shader.ts`、`fluid.ts`、`shooter.ts`，单文件 30 KB 级），确认“终端里跑 shader/游戏”不是口号而是可运行示例。
- 分项：震撼度与原创性 2.7/3、源码真实性 2.9/3、可蒸馏 1.8/2、信噪比与活跃度 1.8/2。

**核心原理拆解**
1. **状态 → 整屏重绘 → 差分输出**：组件不再自己维护光标位置，`view(frame)` 每帧根据 state 重画，框架负责单元格 diff 与 ANSI 输出，从而拿到和 React 一样的可预测性，却不需要虚拟 DOM。
2. **原生编译复用同一源码**：`scriptc` 把 TS 直接编译成原生可执行，省掉 Node 运行时（2.2 MB vs ~50× 体积，内存 ~4 MB vs 93 MB），使终端工具具备“秒开”体感。
3. **终端即像素画布**：`createCanvas` / `drawShader` / braille 点阵 / `createChart` 把字符网格抽象成低分辨率像素缓冲，于是 shader 与流体模拟只需写一份片元逻辑。
4. **应用可被 Agent 驱动**：`tui/agent` 暴露 MCP 的 `snapshot`（读屏）与 `act`（按键/点击），等于给 Agent 装了一双能看能点的“终端手”，而 `createTestApp` 用同一套接口做无终端测试。

**为我所用（Actionable Distillation）**
- **最小试用**（当前环境 Node ≥ 24）：
  ```bash
  npx tui                 # 直接浏览并运行全部示例（含 shader / fluid / shooter）
  npx tui init my-app     # 生成 app.ts + package.json
  cd my-app && npm install && node app.ts
  npx scriptc build app.ts -o app   # 编译成原生单文件可执行
  ```
- **可直接抄的“Agent 可操作应用”契约**：把应用的读写入口收敛为两个原语——`snapshot()` 返回当前可视状态的紧凑文本，`act(key|click)` 施加一次输入。任何自研 TUI/CLI 都能照此暴露一个 MCP 工具，让 Agent 无需截图即可驱动。
- **可迁移的组件契约**：`definePrimitive` 统一了 state / focus / onChange 三件事，自研终端组件时照这个三件套设计，就能免费获得键盘导航与可测试性。
- **终端图形化取舍**：需要图表/进度时优先 `drawSparkline`/`drawMeter`/braille 点阵，而不是引入浏览器；对“本地 CLI 报告”类工具，这是零依赖的可视化路径。

**已核实出处**
- https://github.com/vercel-labs/tui （核验日期 2026-12-11；Apache-2.0）
- 探针与源码抽读：`packages/tui/src/app/app.ts`、`packages/tui/src/markdown/markdown.ts`、`examples/{shader,fluid,shooter}.ts`

---

## 2026-12-11 · `sai2fast/zword` — 为 Agent 而生的反编译器：整二进制秒级出伪代码，每条结论都带原始字节证据

**一句话震撼点**：把反编译做成了 MCP 原生服务——一个 Rust 二进制 `zword-mcp`，Agent 一次调用就能拿到函数、调用者、伪代码与证据链；12,000 函数的二进制 **7 秒内**全量反编译完，八个真实二进制的全函数反编译总耗时 **78 秒 vs Ghidra 39 分钟**，峰值内存 **338 MiB vs 13,158 MiB**。

**验真结论**（Track A，四维 **8.7 / 10** → PASS）
- 确定性探针 `audit_repo.mjs`：**1,285 个源码文件 / 35 MB**（Rust 29.3 MB），代码占比 0.40，`hasTests=true`，`redFlags` 为空，Apache-2.0。
- 源码抽读 `src/bin/zword-mcp.rs`（**25,276 行**）：直接基于官方 Rust MCP SDK `rmcp` 的 `tool_router`/`ServerHandler`，169 个 `#[tool]` 声明，`use zword::{analysis, apfs, apple_archive, cil_sweep, decompile, dex, dyld_cache, jvm, macho_fileset, pe_metadata, wasm, …}` 说明 ELF/PE/Mach-O/APFS/DEX/JVM/WASM 各格式解析器是真实实现的独立模块，不是壳。
- 目录分布证明“深”而非“摊”：`src/decompile/` 142 个文件（`emit_text.rs` 353 KB、`profile.rs` 246 KB、`ssa_build.rs` 227 KB，另有 3.3 MB 生成的 Win32 原型表），`fuzz/` + `fuzz-local/findings` 说明有持续模糊测试；`benchmarks/results/` 1,487 个文件存的是逐一可复查的跑分产物。
- 扣分点：仓库为单一作者、共 11 次提交，`Zword: initial public release` 一次性公开全部代码（应属私有期开发后开源）；DecBench 分数与 Ghidra 对比均为自跑、README 已诚实注明“尚非官方榜单条目”，故信噪比只给 1.4/2。
- 分项：震撼度与原创性 2.8/3、源码真实性 2.5/3、可蒸馏 2.0/2、信噪比与活跃度 1.4/2。

**核心原理拆解**
1. **证据化输出（provenance-first）**：每个结果都返回 `status: complete | partial` 与 `inferred` 字段，区分“从文件里直接读到的”与“推断出来的”，伪代码引用原始指令地址——这是把“可验证性”做成一等公民，而非事后加注。
2. **分页即协议**：大函数会撑爆上下文窗口，于是每个响应都自带 `next_call`（取下页的确切调用），Agent 无需猜测翻页方式就能穷尽一个大函数。
3. **单 store、多 Agent 共享**：分析结果落在 `./.zword` store，`zword-mcp --listen 127.0.0.1:8765` 允许 `--transport http` 多 Agent 共用一个服务，扫描中断后可续跑。
4. **少依赖的整二进制流水线**：discovery → references → decompile → emit，全程内存态、单核可跑、峰值几十 MB，使“每个 CI 构建都跑一遍反编译 diff”从不可能变成可行。

**为我所用（Actionable Distillation）**
- **最小试用**：
  ```bash
  zword-mcp setup                        # 注册到 Claude Code / Cursor 等 MCP 客户端
  claude mcp add zword -- /abs/path/zword-mcp --store /abs/path/zword-store --import-root /abs/path/samples
  # 然后问 Agent：「app.exe 里调用 CreateFileW 的那个函数是干什么的？」
  ```
  纯 CLI 路径：`zword decompile ./app parse_header --text`、`zword sweep-export ./app --output app.tsv`。
- **可直接搬到自家 MCP 工具上的三个模式**：
  1. **`status` + `inferred` 双字段**：任何“分析类”工具都应显式标注结论的确定性，Agent 才能决定要不要二次验证；
  2. **响应自带 `next_call`**：把分页做成数据而非约定，彻底消除 Agent 猜参数导致的空转；
  3. **核心工具集 + 按需发现**：默认只暴露 compact catalog（`--tools core`），专门工具按需加载，避免一次塞几十个工具把上下文撑爆。
- **对本地代码审计的启发**：先用 `find_function` / `callers` 建立调用图，再对高危函数（如处理外部输入的解析器）做定点 `decompile`，比整份读源码快一个数量级。

**已核实出处**
- https://github.com/sai2fast/zword （核验日期 2026-12-11；Apache-2.0）
- 探针与源码抽读：`src/bin/zword-mcp.rs`、`src/decompile/{emit_text,profile,ssa_build}.rs`、`fuzz/fuzz_targets/`
- 自跑基准（非官方榜单）：`benchmarks/results/decbench-0.2.1/`、`benchmarks/results/kuna-compare-0.2.1/`
