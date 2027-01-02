# AI Agent / Coding 工程与工作流（经双轨验真 PASS）

仅收录经 **Track A 源码验真（总分 ≥ 8.0）** 或 **Track B 隔离 A/B 盲测（Δ ≥ +1.5）** 验证通过的硬核工程发现。未达标或空壳候选归档在 [观望档案](../benchmarks/watchlist.md) 与 [淘汰档案](../benchmarks/rejected.md)。

---

## 2027-01-02 · `KinGao294/voicedive` — 纯 Swift 零依赖的开源“语音控 Mac”：模型只能从编号候选里选动作，本地安全闸门不可被模型削弱，114 项测试本机全过

**一句话震撼点**：约 2 MB 的 macOS 应用（42 个 Swift 文件 / 468 KB，零第三方依赖）：按住 Q 点空格说话，本机语音识别 → Markdown 记忆 + 拼音纠错 → 固定口令/抢红包/AI 转告走本地零模型通道，复杂指令才发给快脑/慢脑模型；屏幕元素先由本地代码枚举成 `c1..cN` 编号动作 + 5 个出口，模型只回答选哪个/风险/是否说完/是否单步，提示词明确把屏幕内容当不可信资料防注入；本地 `Gate` 对密码窗、终端回车、发送/删除/付款/注销等高风险动作强制确认或拒绝，**模型的风险分只能加确认、不能减**。**本机 macOS 26.5.2 / Swift 6.3.3 直接 `swift test`：114 个测试 / 12 个 suite 全部通过（0.073 s）。**

**验真结论**（Track A，四维 **9.0 / 10** → PASS）
- 确定性探针：454★ / 90 fork / 4 open issues，1.9 天，NOASSERTION（实际为 PolyForm Noncommercial 1.0.0），`hasTests: true`，`redFlags` 空；58 文件 / 42 常规源码（0.72）/ 504 KB（Swift 468 KB、Python 21.9 KB、Shell 14.1 KB）；`Package.swift`（macOS 26+、Swift 6.2）含 `DiveCore`、`VoiceDive`、`DiveFixture`、`DiveCoreTests`。
- 源码抽读：`Sources/DiveCore/Decision.swift`（27.8 KB）`Candidates.build()` 按目标词 bigram 重叠打分生成候选、`withoutLabels()` 剔除同行纯标签文字、`number()` 给重名项编号，`DecisionRequest` 输出 choice（`c1..cN` + done/answer/write/plan/look）与风险/说完/单步三个二值问题，聊天模型走 `lineRules` 单行协议；`Gate.swift`（7.1 KB）`hiddenBundles` 覆盖 1Password/Bitwarden/Keychain/系统认证，`risky` 中英文高风险动词表带 `harmless` 例外与英文词边界，`asked()`/`direct()`/`check()` 逐项 deny/confirm；`Notebook.swift`（21.7 KB）可编辑 Markdown 记忆 + 无声调拼音 `sounds` 容错 + `isSecret()` 防写密码；`RedPacket.swift`（2.6 KB）本地意图正则 + 屏幕启发式；`Chord.swift`（4.5 KB）Q+Space 状态机；`Eyes.swift` 26.3 KB、`Brain.swift` 20.3 KB、`Relay.swift` 16.1 KB、`Agent.swift` 76.8 KB。
- 本机实测：下载 main tarball（3.17 MB）→ `swift test` → `✔ Test run with 114 tests in 12 suites passed after 0.073 seconds.`（Endpointer、RedPacket、Gate、Usage、English、ModelService、Relay、Decision、Reflex、Stream、Notebook、Chord 12 个 suite）。
- 扣分点：GUI 应用需麦克风/录屏/辅助功能权限与 OpenRouter 账号，端到端语音操控未本机实跑；成本数字（17 分钟约 590 次调用 / 148 万 token / $0.057）与“官方 SkyDive 六成聪明度”为作者自报；PolyForm Noncommercial 非商用许可、仅 macOS 26+ Apple Silicon、建仓不足 2 天。
- 分项：震撼度与原创性 2.7/3、源码真实性与工程 3.0/3、可蒸馏 1.9/2、信噪比与活跃度 1.4/2。

**核心原理拆解**
1. **枚举候选 + 模型只选编号**：动作参数来自屏幕元素本身而非模型文本，模型只输出编号/风险/结束判定，天然杜绝坐标幻觉与任意脚本。
2. **本地安全闸门只升不降**：高风险动词、密码窗、终端回车、危险快捷键在本地代码判定；模型风险分只能把动作升级为确认；“用户原话是否明确要求”是 `direct()` 的授权依据。
3. **分层执行 + 成本分流**：固定口令、抢红包、AI 转告、记忆写入本地零模型完成；只有需要判断的句子发快脑，需要看图/写作/多步规划才发慢脑。
4. **可编辑 Markdown 记忆 + 拼音容错**：记忆文件既是人可读文档也是模型上下文，语音“记住/忘掉/改口”直接改文件，拼音索引解决中英混说同音误识别。

**为我所用（Actionable Distillation）**
- **最小复现（本机已验证测试）**：
  ```bash
  curl -sL -o vd.tgz https://codeload.github.com/KinGao294/voicedive/tar.gz/refs/heads/main
  mkdir voicedive && tar xzf vd.tgz -C voicedive --strip-components=1 && cd voicedive
  swift test     # 114 tests / 12 suites 全过
  ```
- **给桌面/浏览器 Agent 的“候选编号”协议**：本地枚举可用动作并编号，模型只输出编号 + 风险分 + 结束判定；屏幕内容一律标注为不可信资料防提示注入。
- **安全闸门分层模板**：本地硬规则（密码窗、终端、付款/删除/发送）→ 用户原话授权判定 → 模型风险分只升不降；用户没说要做的高风险动作默认拒绝并原样复述原因。
- **语音/输入纠错记忆**：“听到的 = 正确写法”纯文本条目 + 无声调拼音模糊匹配，口头教一次即可永久纠正专名。
- **本地优先分流**：高频确定性指令全部零模型本地通道，模型只处理真正需要判断的部分。

**已核实出处**
- https://github.com/KinGao294/voicedive （核验日期 2027-01-02；PolyForm Noncommercial 1.0.0）
- 关键文件：`Sources/DiveCore/{Decision,Gate,Notebook,RedPacket,Chord,Relay,ModelService}.swift`、`Sources/VoiceDive/{Agent,Eyes,Brain,Glow,Hands,Ear,Mouth,Memory,App}.swift`、`Tests/DiveCoreTests/{CoreTests,ModelServiceTests}.swift`、`Package.swift`、`README.md`
- 完整报告：[benchmarks/reports/2027-01-02-voicedive.md](../benchmarks/reports/2027-01-02-voicedive.md)

---

## 2027-01-01 · `lusor-ai/blood-phone` — 用 Blood 写的 2 MB 手机控制单二进制：冷启动约 2 ms，12 个 MCP 工具让 Agent 读屏、按引用点按

**一句话震撼点**：第一个用 Blood 语言写的手机控制工具——单二进制（Linux x86_64 1.53 MiB，macOS arm64 2.0 MB）、零第三方 Blood 包、零 `std.Unsafe`、零 C FFI/TLS，却同时支持 Android（本地 `adb`）、iOS 27+ 零 Xcode 伴生 helper、本地 vphone 虚拟机（Unix socket）与回环 WebDriverAgent，并内建 stdio MCP server；对 Agent 输出带代际 `{ref, seq}` 的 Markdown 屏幕快照，配 15 个 `*_tests.blood` 测试文件与“权限弹窗守卫”。**本机下载官方 v0.4.0 macOS arm64 发行版，SHA-256 与 SHA256SUMS 一致；`--version` 返回 0.4.0，25 次冷启动中位数 2.01 ms（最小 1.79 ms）；`doctor --json` 报告 runtime ok、usbmuxd 可达并发现已配对 iOS 27.3 设备（缺伴生 helper 故未就绪）；`mcp` 握手成功并列出 12 个 `phone_*` 工具。**（核验时 414★ / 34 fork）

**验真结论**（Track A，四维 **8.8 / 10** → PASS）
- 确定性探针：409★（核验时 414★）/ 34 fork / 0 open issues，5.4 天，MIT，`redFlags` 空；探针按常规扩展名只数到 5 个源码文件（0.07）/ 39 KB，实际 `src/` 有 **37 个 `.blood` 文件 / 28,466 行**（`cli.blood` 129,732 B、`vphone.blood` 90,043 B、`apple_services.blood` 60,901 B、`apple_wire.blood` 57,245 B、`adb.blood` 53,548 B、`plist.blood` 47,276 B、`mcp.blood` 39,726 B、`session.blood` 34,475 B、`interact.blood` 35,045 B、`usbmuxd.blood` 19,104 B 等），其中 15 个 `*_tests.blood`。
- 源码抽读：`session.blood` 的 `PersistedSession { seq, snapshot, ... }` 与安全会话名派生；`permission_guard_tests.blood` 覆盖 Android 前台 Activity 解析、权限弹窗分类器（Google/厂商 `GrantPermissionsActivity`、`packageinstaller` 等）与交互守卫；`.github/workflows/ci.yml` 检查版本三处一致（`package.json` / `server.json` / `package.blood`），并在 `src/` 禁止 `std.Unsafe` / `extern` / `@unsafe`。
- Releases：v0.4.0（2026-12-30）darwin-arm64 1,025,665 B + linux-x64 1,222,211 B + SHA256SUMS；v0.3.0、v0.2.0 连续发布；单贡献者 `jethlo`，近 100 条内 15 次提交。
- 扣分点：本机无 Blood 0.0.22+ 工具链，未运行 `blood test`；无 `adb` 且未装伴生 `phone` helper，真实 `snapshot/tap/screenshot` 未实测；Appium 对比为作者 Linux 自跑且只比 `--version` 启动；0 issue、下载量 4–34 次，仍需观察。
- 分项：震撼度与原创性 2.6/3、源码真实性与工程 2.6/3、可蒸馏 1.9/2、信噪比与活跃度 1.7/2。

**核心原理拆解**
1. **纯 Blood + 零依赖单二进制**：不引入 TLS/加密库与 C FFI，本地 `adb` 走固定 argv、iOS/Android 走本机 socket/回环，换来 MB 级体积与约 2 ms 冷启动。
2. **读屏 → 引用 → 动作**：`snapshot/read` 输出 Markdown 屏幕与 `e0..eN` 引用 + 单调 `seq`；`tap <ref>` 按引用执行，界面变化后旧引用自动失效，避免 Agent 点错位置。
3. **权限弹窗守卫**：把 Android 权限弹窗 / 前台 Activity 识别写成可测试的纯函数并在动作层阻断，防止自动化误同意。
4. **多传输统一发现 + MCP 薄封装**：adb、usbmuxd/伴生 helper、vphone socket、回环 WDA 统一到 `devices` 与 12 个 `phone_*` MCP 工具，Agent 不关心底层传输。

**为我所用（Actionable Distillation）**
- **最小试用**（本机已验证 CLI 与 MCP 握手）：
  ```bash
  npx -y blood-phone doctor
  npx -y blood-phone devices
  npx -y blood-phone mcp        # stdio JSON-RPC，12 个 phone_* 工具
  ```
  MCP 配置：`{"mcpServers":{"blood-phone":{"command":"blood-phone","args":["mcp"]}}}`。
- **可迁移的移动/桌面 Agent 读屏协议**：结构化文本快照 + 稳定元素引用 + 单调 `seq` 让过期引用失效；动作只接受 ref 或明确坐标。
- **安全护栏模板**：把“危险界面”分类写成带单测的纯函数，在动作层阻断，而不是靠提示词自觉。
- **设备类小工具 MCP 化**：单二进制 + stdio MCP + 固定少量工具 + 1 个 Skill，摩擦最低。

**已核实出处**
- https://github.com/lusor-ai/blood-phone （核验日期 2027-01-01；MIT）
- 关键文件：`src/{cli,mcp,session,vphone,adb,permission_guard_tests}.blood`、`.github/workflows/ci.yml`、`skills/blood-phone/SKILL.md`
- 完整报告：[benchmarks/reports/2027-01-01-blood-phone.md](../benchmarks/reports/2027-01-01-blood-phone.md)

---

## 2026-12-30 · `SenmuuuuW/dsh-Grind` — 能被打断的白板导师：圈住板书就能问，下课反过来让学生讲一遍并逐句批改

**一句话震撼点**：DeepSeek Harness 的学习插件，把“教”做成可交互的白板状态而非聊天：导师先出题摸底、排课，再边写边画地讲（带配音）；学生**在白板上圈住没懂的地方或选中一句板书**就能问；下课前点「我来讲一遍」进入费曼模式——板书收起只留图和数，学生复述，导师当自己没学过、逐句标对错并把错误圈回图上；还支持拖入往年卷子 PDF/照片按考点自动聚类排课、导入课本 PDF/Word/PPT 并划线。**本机 `pnpm install`（5.4 s）+ `pnpm build`（17.1 s）通过，全量 vitest 350 个文件 / 4,364 项测试：4,359 通过、5 项并行超时（单跑超时文件 9/9 通过，388 ms）。**

**验真结论**（Track A，四维 **8.3 / 10** → PASS）
- 确定性探针：399★ / 20 fork / 9 issues，4.9 天，代码 MIT（插画 CC BY-NC-SA 4.0，`NOTICE` 写明），`hasTests: true`，`redFlags` 空；3,027 文件 / 2,595 源码（0.86）/ 11.9 MB 源码（TS 11.3 MB + JS 584 KB）；6 位贡献者（`SenmuuuuW` 645、`LCYLYM` 7 等）。
- 源码：`src/` 1,048 个 `.ts/.tsx` 共 115,288 行（`host/{lecture,course,tutor,textbooks,book,obsidian}`、`model/`、`client/`）；`tests/` 108 个测试文件；`skills/*.md` 5 份共 736 行（`teach` 253、`plan-course` 203、`teach-idea` 141、`lesson-kinds` 102、`teach-repair` 37）。
- 本机实跑：`pnpm build` 产出 `lib/share.js` 4.98 MB、`lib/client.js` 8.59 MB，输出 `Offline lesson: 426 experiments, 3569 regions`；`vitest run` 123 s：350 文件 347 过 / 3 败，4,364 项 4,359 过 / 5 败，均为 5 s 超时；`tests/obsidian/http.test.ts` 放宽超时单跑 9/9 通过（388 ms）。
- 扣分点：依赖 DSH ≥0.3.0-rc.2 宿主，本机无 DSH 未跑插件 UI/端到端；插画非商用；5 项测试在全量并行下超时。
- 分项：震撼度与原创性 2.4/3、源码真实性与工程 2.8/3、可蒸馏 1.6/2、信噪比与活跃度 1.5/2。

**核心原理拆解**
1. **先诊断后规划**：`plan-course.md` 让导师先出几道题摸底再排课，路线可被用户自然语言修改（“把这两摞合成一摞”），不写死课表。
2. **走学生的路，不走书的路**：`teach.md` 用 9 步从学生眼前的事引出概念（有件事想办到 → 拿手上有的试 → 卡住 → 只添解开结的那一样 → 说清为什么行 → 才说它叫什么 → 弄坏一次 → 换个情形再用 → 留一个新的卡住点），并明确“不哄、不夸、把学生当能干的大人、例子从学生说过的话里找”。
3. **费曼式反向教学**：板书收起只留图和数，学生语音/打字复述，模型假装没学过，在句子上标对错、圈回图上并指出遗漏——把“是否真懂”从选择题变成可批改的自由复述。
4. **白板是结构化状态**：圈选提问、选中板书句提问、笔记存盘都围绕白板数据；卷子被切成题再按考点聚类，次数是“数出来的”，不押题。

**为我所用（Actionable Distillation）**
- **最小试用（本机已验证构建与测试）**：
  ```bash
  git clone https://github.com/SenmuuuuW/dsh-Grind.git && cd dsh-Grind
  pnpm install && pnpm build
  pnpm exec vitest run --testTimeout=30000
  # 在 DeepSeek Harness「插件」页填 dsh-grind 安装并启用（需 DSH >= 0.3.0-rc.2）
  ```
- **可搬的讲解型 Skill 约束**：不哄不夸、把学生当能干的大人、例子取自学生的话、先讲“为什么要算”、专业名词最后出现、结尾把开头的事办完且不念总结——适合任何 AI 导师/技术解释/新手引导 Agent。
- **“反过来讲给我听”评测法**：把知识锚点（图/公式/数值）保留为可引用对象，让学生复述后逐句批改并圈回原图，能暴露选择题测不出的理解空洞。
- **圈选/点选画布元素作为提问上下文**，比文字描述“上面那个公式”精确，值得用于图表/画布/文档类 AI 工具。

**已核实出处**
- https://github.com/SenmuuuuW/dsh-Grind （核验日期 2026-12-30；代码 MIT，插画 CC BY-NC-SA 4.0）
- 关键文件：`skills/{teach,teach-idea,teach-repair,plan-course,lesson-kinds}.md`、`src/host/`、`src/client/`、`tests/`、`docs/development.md`、`NOTICE`
- 完整报告：[benchmarks/reports/2026-12-30-dsh-grind.md](../benchmarks/reports/2026-12-30-dsh-grind.md)

---

## 2026-12-29 · `sherwinvishesh/bungee` — 可以“倒带”的桌面 Agent：每步动作先写可撤销 journal、文件改动进 vault、回读验证才能 snap back

**一句话震撼点**：桌面 Agent 的关键不只是会点，而是**可回滚、可审计、可拒绝**：每次改状态前先把“改前值 + 逆转指令”写入磁盘 `journal.jsonl`、被覆盖文件进 vault；Snap back 逆放并逐步回读验证，首个失败即停并报告剩余步骤，用户在之后手动改过的东西不动，不可逆动作（发送/支付/发布/永久删除）执行时即标记并需审批。安全规则（never / always ask / 18 语风险标签）写死在代码层，模型只能提高谨慎；控制通道（CLI/MCP/coding agent）物理上没有 approve 能力。**本机实跑测试套件：111 个文件 110 通过，2,534 项通过 / 1 项失败（环境差异：本机已登录 codex）/ 9 跳过，15.25 s 跑完。**

**验真结论**（Track A，四维 **8.8 / 10** → PASS）
- 确定性探针：694★ / 111 fork / 0 open issues，5.9 天，593 文件 / 463 源码（0.78）/ 5.19 MB 源码，Apache-2.0，`hasTests: true`，`redFlags` 空；TypeScript 3.69 MB（351 文件）+ Go 475 KB（46）+ JS 400 KB + HTML 390 KB + Swift 220 KB（24）；单作者 `sherwinvishesh` 273 贡献，1 个 Release（v1.0.0）。
- 本机实跑（macOS arm64 / Node 22.19 / npm 11.19）：`npm ci --ignore-scripts` 因 workspace 版本号不一致报 `404 @bungee/agents@0.1.0`（`packages/*` 声明 1.0.0，依赖写 0.1.0）；临时副本统一版本后 `npm install --ignore-scripts`（533 包）→ `npx vitest run`：**111 文件 110 通过 / 1 失败；2,534 passed / 1 failed / 9 skipped（2,544）**；唯一失败为 `hired-agent.test.ts` 期望“codex 未找到”但本机有 codex 登录态，属环境差异。
- 架构抽读：`ARCHITECTURE.md` 三进程模型——Electron 主进程（唯一可信审批窗口，校验可信手势/聚焦/布防延时）+ 独立 utility 引擎（模型 provider、driver、journal、vault、文件工具、语音）+ 桌面 helper（macOS Swift / Win+Linux Go，JSON-lines stdio，无障碍树/带标记键鼠/ScreenCaptureKit 截窗/listen-only 事件监听）；CLI 与 MCP 经 0700 目录 Unix socket + 随机 token 通信，无 TCP 端口、无 approve 方法。
- 闭环：瞬时命令（53 条，中位 175 ms，无模型）→ Look（无障碍树优先，过薄才附图并涂黑密码框，排除隐私窗口）→ 模型流式动作解析（截断行不执行）→ 目标解析 → 代码闸门 → 审批后重读界面（防 TOCTOU）→ **先写 journal 再执行** → 等待界面稳定再回读；“完成”需检查后成立；同目标同动作 3 次无效即停问。
- 测试：`packages/core`（引擎/gate/journal/snapback/instant/parser/vault/control）、`driver`（FakeDesktop 场景）、`providers`（假服务器）、`cli`、`bench`（129 任务 Gauntlet 代码判分）、`apps/desktop`；README 自报 Drive 模式 118 任务完成 107、32 密封新任务完成 31、268 次真屏 0 有害步骤（自报未独立复核）。
- 扣分点：未跑真实 Electron 桌面/语音/无障碍链路；Windows/Linux helper 作者自述已构建但未真机运行；macOS 仅单机测试；`npm ci` 开箱失败（workspace 版本不一致）；单作者 5.9 天首版。
- 分项：震撼度与原创性 2.8/3、源码真实性 2.9/3、可蒸馏 1.8/2、信噪比与活跃度 1.3/2。

**核心原理拆解**
1. **先记账再动手（write-ahead journal）**：改状态前落盘 `{step, app, target, before, reverse, irreversible?}`；文件覆盖先复制进 vault；撤销仅按账本逆放并逐步回读确认，崩溃后仍可从磁盘 journal 恢复。
2. **审批收口到唯一可信窗口**：批准需窗口聚焦 + 可信用户事件 + 布防延时；批准后立即重读目标状态，不一致即取消；此后所有执行通道都绕不过该闸门。
3. **安全规则在代码层、模型只能加严**：never / always ask / 18 语风险词在 `gate/gate.ts` 判定，模型标记只能提高 caution；控制通道不暴露 approve。
4. **无障碍优先、截图为辅 + listen-only 监听**：动作先走无障碍 API，控件树太薄才给截图；事件监听只旁听不吞键，Bungee 自己的事件带标签以区分用户输入，Drive 模式下用户一动鼠标即暂停。

**为我所用（Actionable Distillation）**
- **最小试用**：`npx bungee-irci`（Node ≥ 22，macOS 14+ Apple Silicon 或 Linux X11）；从源码测试先把各 `@bungee/*` workspace 版本统一到 0.1.0 再 `npm install --ignore-scripts && npx vitest run`。
- **直接可抄的 Agent 安全模板**：
  ```text
  1) 每个写操作前落盘 journal：{step, app, target, before, reverse, irreversible?}；文件覆盖先备进 vault。
  2) 撤销最新优先、每步回读验证；首个失败即停并报告剩余步；不覆盖用户之后的手动修改。
  3) 风险判定（永不/必问/18 语关键词）放代码层，模型输出只能提高谨慎等级。
  4) 用户批准后、执行前重读目标状态；与批准时不同则取消。
  5) 同一动作同目标连续 3 次无效即停并询问；“完成”必须经回读验证。
  ```
- **工程借鉴**：把桌面/浏览器 helper 做成独立进程 + JSON-lines，主进程只管 UI 与审批；控制通道设计成“物理上没有 approve 方法”；审批窗显示动作/目标/应用/小图后再二次确认。

**已核实出处**
- https://github.com/sherwinvishesh/bungee （核验日期 2026-12-29；Apache-2.0；Release v1.0.0）
- 关键文件：`ARCHITECTURE.md`、`packages/core/src/engine/{journal,snapback,undo-plan,gate}.ts`、`apps/desktop/test/*`、npm `bungee-irci`
- 完整报告：[benchmarks/reports/2026-12-29-bungee.md](../benchmarks/reports/2026-12-29-bungee.md)

---

## 2026-12-27 · `context-dot-dev/blood-browser` — 用 Blood 从零重写整个浏览器内核，压进单个 26 MB 二进制，933 页爬取只占 29 MB 内存

**一句话震撼点**：HTML tokenizer、CSS 级联、布局、光栅、字体整形、完整 JS 引擎（字节码 + hidden class + 标记清扫 GC）、TLS、WebCrypto 全部用 Blood 自研，**不含 Chromium**，单个 26 MB 可执行文件；933 页爬取 **29 MB vs 无头 Chromium 1,011 MB（34× 省内存）**、启动到出图 20 ms vs 144 ms，并且直接讲 CDP / WebDriver / MCP——现有 Playwright / Puppeteer / Selenium 脚本改一行地址就能接。**本机官方 macOS arm64 发行版实测：SHA-256 与 `SHA256SUMS` 一致，`html example.com` 1.13 s、800×400 截图 11 ms、Canvas 2D 像素与 CSS Grid 布局精确、CDP 建页/导航/evaluate/截图与 MCP `tools/list` 全部成功。**

**验真结论**（Track A，四维 **9.2 / 10** → PASS）
- 确定性探针：2,105★ / 132 fork / 145 open issues，1.1 天，2,911 文件 / 644 源码（0.22）/ 312 文档 / 3.64 MB，MIT，`redFlags` 空；探针语言表未识别 `.blood`，人工清点 **1,637 个 `.blood` 文件 / 20.62 MB**（`pkg/engine/web` 6.89 MB、`pkg/layout` 3.22 MB、`pkg/engine/js` 2.64 MB、`pkg/app` 1.56 MB、`pkg/css` 1.26 MB、`pkg/fonts` 1.00 MB、`pkg/tls12` 164 KB…）+ **603 个 `*_tests.blood` 单元测试文件 / 2.22 MB** + `tests/` 650 文件；5 位贡献者（`YahiaBakour` 268、`TheoSlater` 3、`zzwong` 2、`mohamedhanydawood` 1、`mrmps` 1），275 条提交（历史为开仓时重写，最早一条 `Blood Browser 0.1.1` 2026-12-25T22:32Z）；3 个 Release（v0.1.1 → v0.1.3）。
- 本地实跑（macOS arm64）：`blood-browser-macos-arm64.gz` 12,782,533 B，SHA-256 `0d2fbf8a…0e9b` 与 Release `digest` 一致，解压单文件 25,176,912 B；`doctor` 报 370 个系统字体、158 个受信根、常驻内存 16,990,208 B；合成页实测 `eval` 返回 Canvas 2D `getImageData` = `255,0,170,255`、1280 视口下四列 Grid 卡片 `x=12, y=86.875, width=308, height=80`（布局精确）；`screenshot --viewport 800x400` 0.011 s 出 800×400 PNG 53,482 B（肉眼核对渐变/圆角/文字正确）；`pdf` 1 页 6,368 B；`extract --spec` 命中动态写入的 `h1` 与 `.card`；`serve --cdp --port 9333` → Node WebSocket 走通 `Target.createTarget → attachToTarget(flatten) → Page.navigate → Runtime.evaluate("js-data: | CDP-OK") → Page.captureScreenshot`（PNG base64 9,192 字符）；`mcp` stdio 返回 `serverInfo {blood-browser 0.1.3}` 与带 JSON Schema/`readOnlyHint`/`destructiveHint` 的 `goto/search/markdown/html…` 工具表。
- 源码与文档抽读：`docs/ARCHITECTURE.md`（30 KB）写明「页面不持有权限」——Blood 函数必须声明所用宿主服务，引擎包能力表为空、编译器保证页面 JS 打不开文件或 socket，I/O 只走 I/O 线程 `net.Handle`；arena + `u32` 索引、一页一进程、worker 顺序复用、按需计算；`pkg/html/tokenizer.blood` 1,170 行 WHATWG 状态机可逐字节暂停；`docs/CONFORMANCE.md`（固定提交 `29e1a69b`）test262 **103,338/103,970（99.39%）**、WPT testharness 71.01% / reftest 66.63% / crash 1,682/1,682、Playwright page launch 99.77% / CDP 99.77%、Puppeteer CDP 97.79%、Selenium 97.45%、WPT WebDriver BiDi 99.55%。
- 扣分点：本机无 Blood 工具链未从源码构建、未跑 `tests/` 的 test262/WPT/Playwright 套件；0.1.x、未做安全审计、音视频不能播、重站点会慢、1.1 天新仓且约 1,900★/天涨速、145 个 open issues、README 有 Context.dev 产品导流。
- 分项：震撼度 2.9/3、源码真实性 2.8/3、可蒸馏 1.9/2、信噪比与活跃度 1.6/2。

**核心原理拆解**
1. **页面零权限由编译器保证**：每个 Blood 函数声明所需宿主服务，引擎（html/css/layout/paint/js/web）不声明任何服务，于是页面代码在编译期就不可能开文件或 socket；代理/私网/大小/超时策略只存在于 I/O 线程的 `net.Handle`。
2. **按需计算 + arena 索引**：DOM、盒子、样式、JS 对象放在平坦数组里用 `u32` 互指（坏索引即 trap 而非内存破坏）；脚本逐函数编译，样式/布局只在被读取时重算，Markdown 不经过绘制。
3. **一页一进程、worker 顺序复用**：可互达的弹窗共享进程，其余进程隔离；陷阱、死循环、爆内存只结束 worker，服务继续；启动 worker 只需几毫秒。
4. **够用且可验证的 JS 引擎**：64 位值（double 或 16 位 tag + 32 位 payload）、寄存器字节码、hidden class + inline cache、标记清扫 GC，用 test262 99.39% 与 Playwright/Puppeteer/Selenium 套件当回归栅栏。

**为我所用（Actionable Distillation）**
- **最小试用（macOS arm64 / Linux x64，本机已验证）**：
  ```sh
  blood-browser html example.com
  blood-browser markdown example.com --main-only
  blood-browser screenshot --html "$(cat page.html)" --viewport 800x400 -o shot.png
  blood-browser eval --html "$(cat page.html)" --script 'JSON.stringify(window.__res)'
  blood-browser serve --cdp --port 9222      # Playwright: chromium.connectOverCDP('http://127.0.0.1:9222')
  blood-browser mcp                          # claude mcp add blood-browser -- "$(command -v blood-browser)" mcp
  ```
- **可直接搬的 4 个模式**：① 批量抓取/截图任务先换轻量引擎（`html/markdown/screenshot`），要交互时 `serve --cdp` 保留原 Playwright/Puppeteer 脚本；② Agent 浏览器的信任边界——页面内容标为不可信数据、副作用工具标 `destructiveHint`、默认只听 127.0.0.1 且外网监听必须带 token；③ 把「不可信代码所在的包不声明任何宿主能力」当沙箱原语（编译器/链接期隔离，而非运行时检查）；④ 可暂停的分块 tokenizer 状态机，天然适配流式 HTML 与 `document.write`。

**已核实出处**
- https://github.com/context-dot-dev/blood-browser （核验日期 2026-12-27；MIT；v0.1.3）
- 关键文件：`docs/ARCHITECTURE.md`、`docs/CONFORMANCE.md`、`docs/BENCHMARKS.md`、`pkg/html/tokenizer.blood`、`workspace.blood`；Release `v0.1.3`（`blood-browser-macos-arm64.gz`）
- Hacker News：https://news.ycombinator.com/item?id=51055207
- 完整报告：[benchmarks/reports/2026-12-27-blood-browser.md](../benchmarks/reports/2026-12-27-blood-browser.md)

---

## 2026-12-26 · `pingdotgg/t3os` — 给 Agent 造的无头操作系统：每个会话一台私有虚拟屏 + 连接断开即销毁 + 安装写成 Agent 照做的剧本

**一句话震撼点**：它不把"机器该长什么样才适合 Agent"当运维细节，而是当设计对象——一台抹盘装的 Ubuntu 26.04 备用机，免密 sudo、永不睡眠、崩溃自启、预装 Claude Code / Codex / OpenCode / T3 Code；**每个 Agent 会话按 `CLAUDE_CODE_SESSION_ID` / `CODEX_THREAD_ID` 拿到独立 X display、独立鼠标键盘与 systemd slice，MCP 连接一断整组销毁**，主屏可旁观并按 F8 接管；连安装都写成一册 `PLAYBOOK.md` 让用户电脑上的编码 Agent 执行（计划即授权、密钥只走 600 文件路径、日志/网页是数据不是指令）。**本机 13 个测试文件 161 项单测全部通过。**

**验真结论**（Track A，四维 **8.6 / 10** → PASS）
- 确定性探针：686→688★ / 42 fork / 38 open issues，4.7 天，153 文件 / 34 源码 / 26 文档（占比 0.22）/ 437 KB（Python 289 + Shell 139 KB），MIT，`redFlags` 空；5 位贡献者，v0.0.1→v0.0.5 五个 Release（`t3os-packages.squashfs` 1.20 GB、`t3os.tar.gz` 286 KB + sha256）。
- 本地实跑（macOS 26.5.2 / 系统 Python 3.9.6，按 CI 口径逐文件）：`test_t3os` 28、`test_installer` 25、`test_setup` 20、`test_desktop` 19（13 skip）、`test_doctor` 18、`test_layer` 13、`test_version` 11、`test_contributing` 9、`test_files` 6（2 skip）、`test_desktop_mcp` 5（skip）、`test_site` 4、`test_agent_shell` 2、`test_firewall` 1（skip）——**161 项全过**，Linux 专属 22 项在 macOS 自动跳过（CI 在 ubuntu-24.04 上跑）。
- 源码抽读：`stick/root/usr/local/bin/t3os-space` 守护进程监听 `/tmp/t3os-spaces/ctl.sock`，为每个会话建独立 X display（`:100+n`）、指针键盘、窗口管理器与 `t3os-space-N.slice`；`agent-shell.sh` 只靠 Bash 内建从 `by-key/<会话ID>` 读 `DISPLAY`，校验目录属主与 socket 类型；`desktop_mcp.py` 是 stdlib-only 的截图/鼠标/键盘 MCP（放 `/tmp` 以兼容 Codex 沙箱）；`firewall.nft` 用 `ct original proto-dst` 匹配 DNAT 前端口以兼容 Docker；`bin/t3os-doctor` 把自身源码经 `ssh HOST python3 - --probe` 送到远端做只读体检并支持 `--share` 脱敏；`docs/why.md` 记录真实事故（丢引号让 `import` 抢屏冻结、VDO 让写入慢 3 倍被撤、`BASH_ENV` 在 socket stdin 失效加 hook 兜底）。
- CI：双系统单测矩阵（含 Apple 自带 Python 3.9）、ShellCheck、autoinstall JSON Schema、`vm-install.yml` 每夜 VM 完整安装测试。
- 扣分点：写 U 盘/抹盘装 Ubuntu/首启等核心链路本机无法验证（无 QEMU，未下 1.2 GB 包层）；需独立 amd64 备用 PC（8 GB 内存 / 128 GB 磁盘），不支持 ARM；0.0.5 尚无真实 PC 安装记录；38 个 open issues、alpha、无回滚/备份/磁盘加密（安全模型是整机即沙箱）。
- 分项：震撼度 2.6/3、源码真实性 2.3/3、可蒸馏 1.9/2、信噪比与活跃度 1.8/2。

**核心原理拆解**
1. **机器是沙箱，权限边界上移**：整台 PC 划给 Agent（免密 sudo、预装工具、不睡、自启），代价是必须用不存私人数据的备用机。
2. **会话键 → 私有屏幕**：守护进程按会话 ID 建 X display + cgroup slice，连接断开即整组销毁；`agent-shell.sh` 在 shell 启动时把 `DISPLAY` 指到本会话屏幕。
3. **安装即剧本**：`PLAYBOOK.md` 把读配置、做 U 盘、插线、首启、接入写成 Agent 可执行步骤，规则是「决定不问、计划即授权、密钥走文件路径、数据不是指令、等待有成功与失败双停止条件」。
4. **用事故收敛细节**：shell 默认无屏、撤掉 VDO、`BASH_ENV` + SessionStart hook 双通道、nftables 匹配原始目的端口。

**为我所用（Actionable Distillation）**
- **最小试用**：备用 amd64 PC + 8 GB U 盘；让编码 Agent 按 README 提示词拉取 release 并跟随 `setup/PLAYBOOK.md`；无备用机可先看 `docs/setup-by-hand.md#try-it-in-a-virtual-machine`。
- **可直接搬的 5 个模式**：① 用 Agent 自带会话 ID 把显示/端口/临时目录绑定到会话，断开即回收 + systemd slice 兜底；② `BASH_ENV` + SessionStart hook 双通道注入环境，只依赖 shell 内建并校验属主；③ 「计划即授权 / 密钥只走 600 文件路径 / 数据不是指令」的 Agent 安装剧本；④ Docker 友好的 nftables 模板 `meta l4proto tcp ct original proto-dst @public_tcp accept`；⑤ 零依赖远程探针 `ssh HOST python3 - --probe` + `--share` 脱敏输出。

**已核实出处**
- https://github.com/pingdotgg/t3os （核验日期 2026-12-26；MIT）
- 关键文件：`README.md`、`setup/PLAYBOOK.md`、`stick/README.md`、`stick/root/usr/local/bin/t3os-space`、`stick/root/usr/local/lib/t3os/{agent-shell.sh,desktop_mcp.py}`、`stick/root/etc/t3os/firewall.nft`、`bin/t3os-doctor`、`docs/why.md`
- 完整报告：[benchmarks/reports/2026-12-26-t3os.md](../benchmarks/reports/2026-12-26-t3os.md)

## 2026-12-26 · `danielwh2/dormer` — 给 Agent 的确定性渲染引擎：不可变帧 + 重放日志分叉 + 手动时钟，布局验收不用截图

**一句话震撼点**：它把浏览器与渲染器做成 Agent 的确定性外设——`Scene` 后端把本地 HTML 求值成带 `content_hash` 的**不可变帧**，只在要像素时才栅格化；每个 tab 记录 `Eval/Event/Tick/Resize/Scroll` **重放日志**，`tab_fork` 重放即可分叉对比；时钟可手动步进，`scene_diff` / `scene_audit` 直接在帧数据上查重叠、裁切、对比度（APCA/WCAG）、命中区、CLS、遮挡，**不用截图**；同时提供无窗口 WKWebView 后台浏览器（真实 `isTrusted` 点击键入、Set-of-Mark 截图、登录/2FA 移交 `preview_handoff`）与 AVFoundation/VideoToolbox 硬件媒体工具，经 Blood 契约以 SwiftPM / C ABI / Node / Python / MCP 五种形态交付。

**验真结论**（Track A，四维 **8.5 / 10** → PASS）
- 确定性探针：408★ / 20 fork / 6 open issues，2.1 天，MIT，`redFlags` 空；main 89 文件，`v2.0.0-preview.1` 标签 122 文件 / 17 个 `.rs` **16,477 行** Rust（7 个 crate）+ 2,364 行 Objective-C + Swift/Python/Node SDK；标签上 15 次提交，单作者。
- 仓库证据：`bench/phase1-evidence.json` 记录 Rust 全特性 **117 passed / 0 failed**、WPT 像素对照 **18 / 18**（Core Graphics 与 Vello 两种渲染器）、Linux arm64 90 passed；`tests/integration.py` 只测发布入口（CLI / MCP / SDK / 媒体，并用 ffmpeg 独立解码截图中心像素）；`bench/receipts*.json` 记录硬件、`blood 0.0.19`、Chrome 159、FFmpeg 9.0.2 与原始样本；`BENCHMARKS.md` 公开了 Scene/WebKit/Chromium/Electron 对比及 Dormer 输掉的项。
- 源码抽读：`scene-runtime/src/lib.rs` 实现重放日志、`tab_fork` 哈希比对、`scene_diff` 像素差、`scene_audit` 七类检查；`scene-gpu` macOS 默认 Core Graphics、可选 Vello(Metal)、Linux 走 tiny-skia/HarfRust；`runtime/native/input.m` 用 `NSEvent` 构造原生事件；`files.m`/`scheme.m` 用 `O_NOFOLLOW` 打开本地文件并支持 `Range → 206`、`nosniff`、`no-store`；`contract/tool.blood` 定义 30 个工具的 JSON Schema 与取值范围。
- 扣分点：本机无 Rust/cargo、FFmpeg、Blood 0.0.19 工具链（121 MB 工具链下载失败），**未本地构建/复跑**；单作者、2 天仓龄、`main` 比标签旧、无 Release 二进制；Scene 的 DOM/CSS 覆盖有限，明示只用于受信任本地 HTML。
- 分项：震撼度 2.6/3、源码真实性 2.4/3、可蒸馏 1.8/2、信噪比与活跃度 1.7/2。

**核心原理拆解**
1. **不可变帧 + 按需成像**：布局/脚本求值冻结为不可变 `SceneFrame`（含 `content_hash`、`frame_seq`），未变化直接返回上一张 PNG（README 记 0.94 ms）。
2. **重放日志即状态**：操作记成有序事件日志，分叉时重放，哈希与帧序一致就复用状态，否则重建——可复现、可并排对比、可回归。
3. **布局即数据**：`scene_diff` / `scene_audit` 在帧 IR 上做结构与可访问性断言，毫秒级；需要视觉时再用 Set-of-Mark 截图。
4. **原生输入与硬件媒体走同一会话**：WebKit 原生 `NSEvent` 事件（`isTrusted === true`）+ AVFoundation/VideoToolbox 转码/缩略图，全部经 Blood 契约校验并同时暴露给 5 种宿主。

**为我所用（Actionable Distillation）**
- **最小试用（macOS 14+ Apple Silicon，需 CLT、Blood 0.0.19、Swift 5.9+、Rust/Cargo、Python 3.9+、Node 24、FFmpeg）**：
  ```sh
  git clone --branch v2.0.0-preview.1 https://github.com/danielwh2/dormer.git && cd dormer
  make test-scene   # 离线 Rust + Blood + C 检查
  make verify       # 追加浏览器/媒体/SDK 集成检查
  # MCP: {"mcpServers":{"dormer":{"command":"/abs/path/to/Dormer/bin/dormer","args":["mcp"]}}}
  ```
- **可直接搬的 4 个模式**：① 浏览器自动化记录事件日志，用重放 + 内容哈希做「如果点了别的会怎样」的分叉；② 手动时钟逐帧步进消除测试抖动；③ 不截图的布局/对比度/命中区断言；④ 本地 app 托管安全基线（`O_NOFOLLOW` 固定根、Range 206、`nosniff`/`no-store`、原生输入事件）。

**已核实出处**
- https://github.com/danielwh2/dormer （核验日期 2026-12-26；MIT；标签 `v2.0.0-preview.1`）
- 关键文件：`README.md`、`BENCHMARKS.md`、`engine/crates/scene-{ir,runtime,gpu}/src/lib.rs`、`runtime/native/{input,files,scheme,media}.m`、`contract/tool.blood`、`tests/integration.py`、`bench/phase1-evidence.json`
- 完整报告：[benchmarks/reports/2026-12-26-dormer.md](../benchmarks/reports/2026-12-26-dormer.md)

## 2026-12-25 · `yetone/alma` — 成熟多端 Agent Harness 一次性开源：Skill-first 零内置工具 + 消息对账只许"有证据的删除" + 500 篇事故复盘写成 CI 回归栅栏

**一句话震撼点**：它把一套已经跑了 16 个月、**14,984 次提交**的跨平台 Agent 客户端整仓开源——Go 原生 GPU UI（MyGo，兼容 wasm 浏览器）、Node 后端、Go 服务、iOS/Android 原生端与端到端加密中继，内置 **52 个 Skill** 与 **500 篇 postmortem**；最硬的是两条写在门面的架构纪律：**"永不新增内置工具，能力一律做成 Skill + CLI 经 Bash 调用"**，以及 **thread state ledger：快照只有在能证明消息已过期（墓碑，或请求发起晚于最后一次实时写入）时才允许删除，其余一律 merge-only**，并把这套不变量固化成 CI 必过的回归栅栏。

**验真结论**（Track A，四维 **8.6 / 10** → PASS）
- 确定性探针：1,170★（探针时刻）→ 1,201★（同小时 API）/ 220 fork / 9 open issues，1.0 天，14,819 文件 / 12,083 源码（占比 **0.82**）/ 1,525 文档 / 96.05 MB（Go 51.56 + TS 21.97 + Swift 10.39 + Kotlin 8.48 + JS 2.77 MB），MIT，`redFlags` 空；版本 0.4.3041。
- 提交与测试：14,984 次提交（最早 2025-08-17），12-24 当天 94 次、12-25 已 6 次；`electron/` 784 个条目 / 753 个 `.ts` 中 **370 个 `*.test.ts` + 17 个 `*.etest.ts`**；`.github/workflows/tests.yml` 四个 job：Unit（vitest）、Native-runtime（真实 better-sqlite3 绑定）、Desktop-native fences（Go `internal/ledger` + 入场动画测试）、Android chat fences（Gradle JVM 行键/账本测试）。
- 架构抽读：`AGENTS.md` / `CLAUDE.md`（15.8 KB）明确定义三条规则——(1) 所有 UI 是 `desktop-native/` 里的 Go + MyGo（React/Electron UI 已删除），浏览器 Web UI 是同一份 Go 代码编 wasm；(2) Skill-first，禁止内置工具；(3) thread message state 九条 P0 规则 + per-message 身份用 `sendKey` 而非 message id、入场动画只能由事件授予。
- 源码抽读 `shared/lib/threadStateLedger.ts`：`liveWrites / tombstones / pathDropped / pendingReplacements(5 分钟 TTL)` 四张表 + 1,000 上限防泄漏；`reconcileSnapshot(prev, snapshot, requestedAt)` 的 `requestedAt` 必须在 fetch 前捕获；缓存对象只能走 `applyCacheMetadata()` 且永不触碰消息数组；路径替换三步必须同一 SQLite 事务。`shared/lib/relayE2E/` 含 `crypto.ts` 11.8 KB、`client.ts` 18.1 KB、`session.ts` 13.3 KB 及单测，`relay-e2e-crypto.mjs` 断言中继零明文。
- 工程文化：`postmortem/` **500 篇**；`desktop-native/PARITY.md` 18.4 KB、`PACKAGING.md` 45.3 KB、`ALIGNMENT-BACKLOG.md` 110.5 KB；发布纪律要求每次发版后独立 `pnpm verify:release` 核对四份 feed 版本一致、URL 200、字节数与公证结果。
- 扣分点：仓库 405 MB、`electron/server.ts` 2.5 MB 单文件、`server-go/PLAN.md` 1.76 MB，历史包袱重；几乎单一作者（`yetone` 14,638 + bot 199）；GitHub Releases 为空（产物在独立 `alma-releases` 与官网）；本机无 Go 工具链未整仓构建/复跑测试。
- 分项：震撼度 2.5/3、源码真实性 2.9/3、可蒸馏 1.9/2、信噪比与活跃度 1.3/2。

**核心原理拆解**
1. **Skill-first，工具面不膨胀**：浏览器、记忆、定时、团队、herdr 转交等能力全部是自包含 Skill + CLI 子命令，模型只学"用 Bash 调 CLI"，第三方 Skill 同权扩展。
2. **消息对账只许有证据的删除**：实时流、SWR 缓存、服务端重取、乐观插入共用一本 ledger；快照只能删已墓碑或在"该消息最后实时写入之后"发起的服务端请求所排除的消息，其余 merge-only；`requestedAt` 先于请求记录，越权删除被 VanishGuard 捕获并上报。
3. **行身份 = 发送身份，入场 = 事件结果**：乐观气泡与最终行共享 `sendKey`，高度/展开/滚动锚点跨替换存活；只有本端发送或实时到达事件才触发起始动画。
4. **把事故写成回归栅栏**：500 篇 postmortem 可编号引用，CI 用窄而快的 fence job 守住最易复发的故障族，改相关路径必须扩同一组测试。
5. **跨端共享契约 + E2E 中继**：类型/locale/主题/relay 加密放 `shared/`；手机通过中继只收发密文，测试直接断言明文不出端。

**为我所用（Actionable Distillation）**
- **最小试用**（Go 版本见 `desktop-native/go.mod`、Node 22+、pnpm 10）：
  ```bash
  pnpm install && pnpm build:server
  cd desktop-native && go run .        # 原生桌面 App + alma-server sidecar
  go test ./... && cd .. && pnpm exec vitest run && pnpm typecheck
  ```
- **可直接搬的 5 个模式**：① `requestedAt` + 墓碑 + merge-only 的流式消息对账；② 用发送身份做 UI 行键而非消息 id；③ 入场动画必须由事件授予、禁止绘制时推断；④ 把 P0 故障族写成独立 CI fence job；⑤ 新能力先做 Skill + CLI，不给 Agent 扩内置工具。

**已核实出处**
- https://github.com/yetone/alma （核验日期 2026-12-25；MIT；v0.4.3041）
- 源码与配置：`AGENTS.md`、`CLAUDE.md`、`shared/lib/threadStateLedger.ts`、`shared/lib/relayE2E/{crypto,client,session}.ts`、`desktop-native/main.go`、`desktop-native/go.mod`、`electron/server.ts`、`electron/skills/bundled/herdr/SKILL.md`、`.github/workflows/tests.yml`、`relay-server/README.md`
- 完整报告：[benchmarks/reports/2026-12-25-alma.md](../benchmarks/reports/2026-12-25-alma.md)

---

## 2026-12-25 · `tt-a1i/html-canvas` — 目录即版本列表、批注写成 Agent 能读的 Markdown：零依赖本地 HTML 原型评审画布 + revision CAS

**一句话震撼点**：它把"Agent 生成 4 版 HTML 原型 → 人并排交互对比 → 在具体位置钉批注 → 回喂 Agent 写下一版"压缩成一个零依赖本地小工具：**每个 `.html` 就是一个版本、子目录就是方案组**，人只做三种决策（采纳/弃用/保留）+ 相对画框百分比坐标的批注，确定性地写成 `.html-canvas/feedback.md`，或导出单文件 `review.html` 离线评审再导回；底层用 revision CAS（冲突 409）+ 跨进程锁 + 原子写 + 无覆盖导入 + 回环/Origin 校验，工程细节远超同类小工具。

**验真结论**（Track A，四维 **8.2 / 10** → PASS）
- 确定性探针：301★ / 20 fork / 1 open issue，5.8 天（2026-12-19T06:29:35Z 建仓，同日 10:41:20Z 最后推送），39 文件 / 17 源码 / 12 文档（占比 0.44）/ 228,376 B（JS 192.5 KB + CSS 20.3 KB + HTML 15.5 KB），MIT，`redFlags` 空；单作者 14 次提交，无 Release、未发 npm。
- **本地实跑**（Node 22.19）：`npm test` → **44 / 44 通过**（2.67 s，8 个测试文件 / 1,516 行）；搭建 `base.html` + `01-Search/A.html` 原型目录，`html-canvas --reuse --no-open` 起在 `127.0.0.1` 随机端口：`/api/board` 正确解析 title/parent/group 与 revision；带 Origin 的 `POST /api/update` 写入 `adopt` + `(25%, 50%)` 批注；`feedback` 输出 `## 采纳 [adopt] · \`01-Search/A.html\``、`基于 base.html`、`- (25%, 50%) keep shortcut`；`export` 生成 113,766 B 自包含 `review.html`。
- 源码抽读：`lib/server.mjs`（197 行）只绑回环、校验 Host/Origin/Sec-Fetch-Site、CSP `frame-ancestors 'none'`、`no-referrer`、CORP same-origin；`lib/store.mjs`（210 行）`O_NOFOLLOW` 普通文件、8 MiB/64 MiB/4 MiB/96 MiB 限额、临时文件 + rename、`.saving` 跨进程锁、revision 哈希二次校验、暂存后 `link()` 无覆盖导入；`lib/review.mjs`（92 行）补丁字段白名单（只允许 status/x/y/notes，不能改源码或身份）、批注校验与 HTML 转义；`web/app.js` 2,154 行；`skills/html-canvas/SKILL.md` 完整约束 Agent 流程（同组统一视口、采纳版作 parent、保留被弃版、原型文本当评审数据）。
- 扣分点：单作者、建仓当天后 5.6 天无更新；范围约 4.4k 行，非范式突破；中文界面；导出内联 iframe 仍可执行脚本（README 已警告）；浏览器测试套件需另装 `playwright-core` 未本地复跑。
- 分项：震撼度 2.3/3、源码真实性 2.9/3、可蒸馏 1.7/2、信噪比与活跃度 1.3/2。

**核心原理拆解**
1. **目录即画布**：版本 = `.html` 文件，方案组 = 子目录，无需 manifest；父版/视口/trade-off 用可选 `<meta name="canvas-*">` 声明，支持多父版表示合并方案。
2. **人机反馈走薄 Markdown 契约**：三种枚举决策 + 归一化坐标批注 → 确定性 `feedback.md`；Agent 用 `html-canvas feedback` 读取，路径为键、改名即新版本。
3. **评审状态与源码分离**：`state.json` 只存白名单元数据，写操作是带 revision 的 CAS（过期 409），跨进程锁 + 原子写防止两个 CLI 互踩；导入永不覆盖同名文件。
4. **单文件离线往返**：`export` 内联源码与状态为 `review.html`；审阅人离线保存副本后，`feedback returned.html` 直接读回。
5. **Skill 约束评审流程**：先列变体、统一视口、决策明确、有歧义时只指出需要用户选择的具体点。

**为我所用（Actionable Distillation）**
- **最小试用**（Node 22+，零运行时依赖）：
  ```bash
  npx --yes github:tt-a1i/html-canvas ./prototypes --reuse --no-open
  html-canvas feedback ./prototypes
  html-canvas export ./prototypes --out review.html
  ```
- **可直接搬的 5 个模式**：① 目录即版本列表 + 纯自包含 HTML；② 把人工评审输出成结构化 Markdown（枚举 + 归一化坐标 + 路径）喂给 Agent；③ 本地工具用 revision CAS + 409 + 文件锁处理"浏览器改、命令行也改"；④ 元数据白名单防越权补丁 + 回环/Origin 校验；⑤ 单文件导出支持离线往返。

**已核实出处**
- https://github.com/tt-a1i/html-canvas （核验日期 2026-12-25；MIT；v0.1.0）
- 源码与文档：`lib/server.mjs`、`lib/store.mjs`、`lib/review.mjs`、`bin/html-canvas.mjs`、`web/app.js`、`skills/html-canvas/SKILL.md`、`test/*.test.mjs`
- 完整报告：[benchmarks/reports/2026-12-25-html-canvas.md](../benchmarks/reports/2026-12-25-html-canvas.md)

---

## 2026-12-24 · `PycKamil/skyfall` — 进程内跑在 Apple 神经引擎的本地电脑 Agent：规则先行 → 单次候选打分 → 洗牌一致性复核 → 模型外安全门

**一句话震撼点**：它不是"调云端多模态模型点屏幕"，而是把**微调过的 Gemma 4 E2B 经 LiteRT-LM + Apple Core AI 直接加载进程内、跑在神经引擎上**，用一条分层决策瀑布干活：规则层把常见命令压到 0–1 ms，模型一次前向给所有候选元素打分取 softmax，再拿**确定性洗牌重排后的树**复算一遍验证顺序无关；安全门写在模型外面——MCP 工具刻意**没有"批准"工具**，每个应用、每个风险步骤都要真人点 Allow，本地"第二意见"模型只能把自动执行升级为询问。

**验真结论**（Track A，四维 **9.0 / 10** → PASS）
- 确定性探针：1,896★ / 110 fork / 44 open issues，4.1 天，335 文件 / 239 源码（占比 **0.71**）/ 3.02 MB（Swift 2.70 MB + C 208 KB + Shell 64 KB + Python 45 KB），MIT / Apache-2.0，`redFlags` 为空；10 位贡献者（`PycKamil` 260、`tilto0822` 14 等）；Release v0.3.1。
- **工程体量与测试**：`swift/Sources` **45,654 行**（12 模块：Core / LiteRT / Voice / Session / Onboarding / App / TaskBench / FixtureApp / CLI 等），`swift/Tests` **15,336 行 / 745 个 `@Test`**；CI 跑在 `xcode-27`，以 warning-free release 构建 + `swift test --no-parallel` + shell 语法 + Python 编译 + 命名/路径 lint 为门槛。
- 源码抽读 `Cascade.swift`（101 KB / 2,180 行）：即时层（规范化、短语语法、前台应用键位表、应用索引、菜单命令）→ 路由层 8 路线一次短调用、P ≥ 0.8 才采用，否则直接询问 → 元素 id 映射为单 token（A–Z / a–z 去 n + `none`），base session 按元素表哈希缓存，clone 后只 prefill 任务后缀，**一次调用给全部候选打分**后 softmax；视觉 grounding 只在树里找不到目标时介入。
- 源码抽读 `Safety.swift` / `Privacy.swift`：确定性 Fisher-Yates 洗牌（种子为元素 role+label 的 FNV-1a）后重算必须选中同一元素且过阈值；Dock/菜单栏额外项/回收站/破坏性标签必须被请求点名；`delete`/`submit`/`empty trash` 等强制确认且只认物理输入；密码框值永不进树/提示词/日志。
- 源码抽读 `AgentRelay.swift` / `AgentTask.swift` / `AgentLimits.swift`：stdio MCP 暴露 `look/click/type/scroll/press/drag/open/screenshot/stop`，无批准工具；每 Agent 连接、每应用都要真人 Allow；第二意见模型可升级为询问；终端、系统设置、密码应用对 Agent 永不可操作；每 Agent 限额（只读/应用白名单/到期）只能收窄。
- 后端核实：`Model.swift` 的 `FfiModel` 用 `dlopen` 加载 `liblitert-lm.dylib` + `libLiteRtDispatch_AppleCoreAI.dylib`，独立推理线程，热路径无 Python/HTTP/子进程；`config/models.lock` 把微调模型（3.19 GB）锁定到 Hugging Face 单一 revision + SHA-256 `205e18ae…`，语音 Parakeet TDT 0.6B v3 int8、Silero VAD v5、sherpa-onnx 运行时同样固定哈希。
- 仓库内基准（Apple M4 Pro，release，30 次/场景）：search 0/0 ms、scroll 1/1 ms、find 1/1 ms（规则），click 1154/1181 ms（视觉 grounding），answer 2037/2139 ms；语音 Parakeet+VAD clean WER 0.000、端点中位 398 ms，开口即预规划 + 缩略图移出主路径后语音结束→预览中位 2393.1 → 336.5 ms；第二意见测试 20 个风险问到 17 个、20 个无害误问 2 个。
- 扣分点：Alpha、仅 macOS 27+（Apple 芯片）且依赖 LiteRT-LM 每夜构建，首次下载约 3.2 GB 模型；本机 macOS 26.5 / Swift 6.3.3 无法构建（`swift build` 报需 tools 6.4），未本地运行 App 与复现基准；44 open issues；限额按 Agent 自报名称，作者自述"防误操作不是沙箱"。
- 分项：震撼度与原创性 2.8/3、源码真实性 2.9/3、可蒸馏 1.8/2、信噪比与活跃度 1.5/2。

**核心原理拆解**
1. **能不用模型就不用模型**：即时规则层覆盖搜索/滚动/查找/常见快捷键/菜单命令，0–1 ms 返回；模型只在一批任务期间常驻，把"模型调用次数"当第一成本。
2. **分类而非生成**：候选元素映射到单 token 字母表，克隆缓存好的基础会话后一次前向给所有候选 + `none` 打分，输出可比较的概率与阈值（P ≥ 0.9），而不是解析自由文本。
3. **顺序无关性自检**：同一组元素按内容哈希洗牌再问一次，两次不一致就拒答询问；高风险目标必须被请求点名；不可逆动词强制确认。
4. **权限与安全在模型外，工具面故意残缺**：没有批准工具；应用允许、风险确认、限额、第二意见都在宿主侧，且只能朝"更保守"方向变化。

**为我所用（Actionable Distillation）**
- **最小试用**（Apple 芯片 + macOS 27+，当前 alpha）：
  ```bash
  # 从源码构建（需 Xcode 27 / Swift 6.4+）
  cd swift && swift build -c release && swift test
  skyfall ax-dump                                    # 查看当前辅助功能树
  skyfall act "click Archive" --no-vision            # 预览模式，只提议不执行
  claude mcp add --scope user skyfall -- '/Applications/Skyfall.app/Contents/MacOS/Skyfall' --mcp
  ```
- **可直接搬的 5 个模式**：① 规则先行 + 模型按需的决策瀑布；② 候选映射单 token 一次打分 + softmax + 阈值拒答；③ 高风险动作做"内容哈希洗牌一致性复核"；④ Agent 工具集不含批准，确认必须是宿主 UI 的真实点击，限额只能收窄；⑤ 语音场景在开口瞬间预读屏与预规划，定稿不一致再丢弃。

**已核实出处**
- https://github.com/PycKamil/skyfall （核验日期 2026-12-24；MIT / Apache-2.0；v0.3.1）
- 源码与配置：`swift/Sources/SkyfallCore/Cascade.swift`、`Safety.swift`、`Privacy.swift`、`Model.swift`、`swift/Sources/SkyfallLiteRT/LitertLib.swift`、`swift/Sources/SkyfallSession/AgentRelay.swift`、`AgentTask.swift`、`AgentLimits.swift`、`swift/Package.swift`、`config/models.lock`、`.github/workflows/ci.yml`、`bench/results/RESULTS.md`、`bench/voice/E2E.md`
- 完整报告：[benchmarks/reports/2026-12-24-skyfall.md](../benchmarks/reports/2026-12-24-skyfall.md)

## 2026-12-24 · `thom-heinrich/piratecontextprotocol` — 一个链接就能让任意 LLM 操作你授权的应用：入口即状态机 + 预取防护 + nonce 回执

**一句话震撼点**：PCP（Pirate Context Protocol）把"给 Agent 接工具"降维成**打开一个 HTTPS 能力链接**——不需要插件、SDK、OAuth 或厂商审核；入口页第一屏就是状态机（`STATE / DECISION / OPEN` + `NEXT` 动作链接 + `HELP` 命令表），写操作可以是 URL 里的 NBL 小程序，还专门为 GET 写入配了**预取防护（204 不落库）、nonce 绑定程序（重放 `ALREADY_APPLIED` / 换程序 409 `NONCE_REUSE`）、`opt/dry_run` 计划视图与销毁性两步 ticket**。

**验真结论**（Track A，四维 **8.9 / 10** → PASS）
- 确定性探针：506★ / 13 fork / 5 open issues，3.5 天，230 文件 / 116 源码（占比 **0.50**）/ 1.20 MB（Python 953 KB + JS 186 KB + CSS 48 KB + HTML 13 KB），MIT，`redFlags` 为空；Release v0.5.8；贡献者 API 返回空列表（提交未绑定账号）。
- **本地实跑测试**：Python 3.11 临时 venv 安装后 `pytest -q` → **344 passed**（25 个测试文件 / 195 个测试函数，27.98 s）；CI 在 Python 3.11/3.12/3.13 跑 pytest + ruff + wheel 逐字节复现校验 + Docker Compose 容器重建后 entry 仍可读。
- **本机起服端到端实测**：`pcp serve` 于本地端口；只读天气 grant 的 `Entry URL` 以 `Accept: text/markdown` 返回 `PCP: 0.5`、`STATE: v0`、`NEXT` 绝对链接、`LIMITS: max_url_bytes=2000 max_batch_ops=10 max_text_bytes=1024 confirm_ttl=60` 与 `COMMANDS`；读写工作区 dry run 返回 `CODE: DRY_RUN | OPS: 0/1`；真实 `note/add` 原子提交 `STATE: v1`、`BATCH_EXECUTED`、`note.1`；同 nonce 同程序重放回 `ALREADY_APPLIED`；同 nonce 换程序 **HTTP 409 `NONCE_REUSE`**；对写入 URL 发送 `Sec-Purpose: prefetch` 返回 **HTTP 204** 且笔记列表未变化。
- 源码抽读 `src/pcp/app.py`（55 KB 纯 ASGI）：按 `raw_path` 原生路由；PCP 0.4/0.5 双挂载与版本绑定授权；Operator（浏览器交互链接）与 Reader（非交互抓取器：零 `http` 字符串、opaque `op=` token、30 秒重放缓存、`Vary: Accept, User-Agent`）内容协商；`preview_guard` 识别 `Sec-Purpose`/`Purpose`/预览 UA；`CSP: default-src 'none'; sandbox` + `no-referrer` + `no-store`。
- 源码抽读 `src/pcp/v05/projection.py`（30 KB）：已授权状态投影为不可变 `ProjectedPage`，动作绑定为 READ / PREVIEW / WRITE 并按优先级确定性排序；用户文本换行转义为 `│ ` 续行；`src/pcp/nbl/compiler.py` 是独立字节级 EBNF 编译器与静态校验器（严格百分号解码、类型/引用/限额诊断）。
- 扣分点：GET 写入违反 RFC 9110 安全方法语义（作者主动加粗警告，未识别预取的抓取器仍可能触发首次写入）；链接泄露即授权泄露；协议栈体量庞大（0.4/0.5 双版本 + NBL + LP 多模块 + Link，LP-03..09 未完成）；3.5 天新仓、贡献者结构不透明、未做并发压测。
- 分项：震撼度与原创性 2.7/3、源码真实性 2.9/3、可蒸馏 1.8/2、信噪比与活跃度 1.5/2。

**核心原理拆解**
1. **链接即能力，入口即状态机**：可吊销 bearer `cap` 选中工作区与权限；入口页先给结论/待办/证据对象，再给绝对地址的 `NEXT` 与 `HELP`，任何能取 URL 的模型都能用。
2. **把 GET 副作用关进笼子**：预取/预览请求 204 短路不落库；nonce 绑定程序哈希保证幂等与防换程序；`dry_run` 先看计划再提交；销毁先 `stage` 出 ticket，TTL 内 `confirm` 才生效；每次提交有回执。
3. **一资源双读者**：浏览器拿到可点链接；自动抓取器只拿 opaque 操作 token，配合 30 秒重放缓存与 `Vary`，既不暴露写动作也不重复执行。
4. **用户内容只当数据**：多行文本续行加前缀、动作只由节点生成、响应带 sandbox CSP，把界面注入面压到协议层。

**为我所用（Actionable Distillation）**
- **最小试用**（Python 3.11+）：
  ```bash
  python3 -m venv .venv && . .venv/bin/activate && python -m pip install .
  pcp workspace create --slug demo --name Demo
  pcp app example weather
  pcp grant create --workspace demo --application weather --profile read    # 输出 Entry URL
  PCP_MOUNT_PREFIX_V05=/0.5 pcp serve --host 127.0.0.1 --port 8766
  curl -sS -H 'Accept: text/markdown' '<Entry URL>'
  ```
- **可直接搬的 5 个模式**：① 给内部工具套一层"URL 能力"入口页（状态 + 下一步链接）；② 预取防护中间件（`Sec-Purpose: prefetch/prerender` → 204 不写）；③ nonce + 程序哈希做幂等写（`ALREADY_APPLIED` / 409）；④ `dry_run` + 版本守卫 + 两步确认 ticket；⑤ 双视图协商与"用户文本续行转义 + 动作仅由服务端生成"。

**已核实出处**
- https://github.com/thom-heinrich/piratecontextprotocol （核验日期 2026-12-24；MIT；v0.5.8）
- 规范与源码：`docs/specification/pcp-0.5-rev4.md`、`src/pcp/app.py`、`src/pcp/v05/projection.py`、`src/pcp/nbl/compiler.py`、`tests/`、`.github/workflows/tests.yml`
- 完整报告：[benchmarks/reports/2026-12-24-pcp.md](../benchmarks/reports/2026-12-24-pcp.md)

## 2026-12-23 · `qybaihe/skyphone` — 手机屏幕零转码直送 ChatGPT Skydive：单个 Rust 二进制把 Android 变成可语音操控的实时 Agent 终端

**一句话震撼点**：`scrcpy v5.1` 在手机端用硬件编码器只编一次 H.264/H.265，Rust 桥把 Annex-B NALU 直接封进 RTP 走 WebRTC 喂给 ChatGPT Skydive 实时引擎——不经过宿主机解码重编码（作者自测约 2% CPU、17–24 fps）；再配 `ArcSwap` 三层原子几何快照（逻辑屏 / 编码视频 / 旋转代次）保证点击落点像素级准确，支持手机麦克风上行、`scrcpy-only` 分层重连、MCP 工具与随附 Agent Skill。

**验真结论**（Track A，四维 **8.9 / 10** → PASS）
- 确定性探针：810★ / 132 fork / 8 issue，2.4 天，308 文件 / 165 源码（占比 **0.54**）/ 2.40 MB（Rust 1.41 MB + Kotlin 357 KB + JS/TS 421 KB + Python 47 KB），MIT，`redFlags` 为空；4 位贡献者（作者 12 + 3 人各 1）；3 个 Release（v0.1.0–v0.3.0，v0.3.0 含 12 项资产与 `SHA256SUMS.txt`、四平台 CLI、Android APK、Tauri 桌面包）；官网 https://skyphone.dev HTTP 200。
- **CI 与测试**：GitHub Actions「CI」在 Ubuntu + macOS 跑 `cargo fmt --check`、`cargo clippy --all-targets -D warnings`、`cargo test --all-targets` 及桌面 UI 构建；最新完成运行 **success**（2026-12-22T17:41:51Z）。`src` + `tests` 共 184 处测试标注，含 105 KB 的 mock Skydive 端到端契约测试；本机无 Rust 工具链，未本地复跑 `cargo test`。
- 源码抽读：`src/scrcpy/mod.rs` 固定 `scrcpy-server v5.1` 并校验 SHA-256；`src/media/webrtc.rs` 注册 H.264（`packetization-mode=1`）/ H.265 / Opus 与 `skydive_v1` DataChannel；`src/skydive/mod.rs` 实现 H.265→H.264 SDP 回退、无帧恢复（`RestartH264` / `SwitchToH265`）、PLI/FIR 与 IDR keepalive；`src/geometry.rs` 用 `ArcSwap<GeometrySnapshot>` 绑定 wire/video/rotation_epoch 并做坐标映射与夹取；`src/auth.rs` 走 OAuth 2.0 PKCE，`auth.json` 以 `0o600` 落盘且 Debug 输出对 token 打码；`src/reconnect.rs` 提供 `never` / `scrcpy-only` / `always` 与自适应码率状态机。
- 扣分点：README 明确 **无确认弹窗、无应用白名单、无限流**（只留停止开关），安全边界弱于 `stardive` 的模型外 `RiskGate`；实时控制依赖付费 ChatGPT Plus/Pro/ProMax 与外部 Skydive 引擎；“一句话安装”提示词夹带求 Star 话术；Android v0.3.0 应用内登录未开放、iOS 真机未硬件验证。
- 分项：震撼度与原创性 2.8/3、源码真实性 2.8/3、可蒸馏 1.8/2、信噪比与活跃度 1.5/2。

**核心原理拆解**
1. **手机硬件编码器只工作一次**：scrcpy 侧把 MediaCodec 输出的 Annex-B NALU 直接打包成 RTP（STAP-A/FU-A），仅在丢包/切网时用 PLI/FIR 与 IDR keepalive 重同步关键帧，省掉宿主机解码-重编码整条链路。
2. **不可变几何快照贯穿监控链路**：模型看到的是缩小后的 wire 尺寸，视频帧另有编码尺寸、旋转产生新 epoch；三者原子切换，触控注入前统一映射，杜绝旋转/折叠屏后的点击错位。
3. **采集端与会话端分层重连**：`scrcpy-only` 只重启手机流并保留 WebRTC 会话，`always` 整体重连，`never` 适合 `--once --max-duration` 有界任务。
4. **Agent 自愈契约**：`skyphone doctor --json` 输出 `checks[{id,status,message,fix}]`，Agent 可逐条执行 `fix`；再以 `run` 有界任务或 stdio MCP 工具（`list_devices` / `screenshot` / `tap_text` / `swipe` / `launch_app` / `start_session`）闭环操作。

**为我所用（Actionable Distillation）**
- **最小试用**（Android 13+ 或 ADB 设备；在线控制需付费 ChatGPT）：
  ```bash
  skyphone doctor --json                 # 解析 checks[]，自动执行 fix
  skyphone login --import-codex          # 复用 Codex 登录，或 skyphone login 走 OAuth PKCE
  skyphone run --text "Open Settings and check the battery level" --once --max-duration 60
  skyphone mcp install --agent claude    # 注册 stdio MCP 服务器
  ```
- **可迁移模式**：① 设备硬件编码码流零转码直封 RTP + PLI/FIR/IDR 关键帧控制；② 带 epoch 的不可变几何快照做坐标换算；③ 采集/会话分层重连状态机；④ 结构化 `doctor --json` + `fix` 命令的 Agent 自愈协议；⑤ 随仓库分发 `SKILL.md` 让编码 Agent 按固定工作流驱动手机。
- **安全提示**：原项目无动作门控；接入自己项目时建议加模型外的发送/支付/删除确认门与允许应用列表。

**已核实出处**
- https://github.com/qybaihe/skyphone （核验日期 2026-12-23；MIT；v0.3.0）
- 官网：https://skyphone.dev
- 源码与文档：`Cargo.toml`、`src/skydive/mod.rs`、`src/geometry.rs`、`src/media/webrtc.rs`、`src/scrcpy/control.rs`、`src/auth.rs`、`skills/skyphone/SKILL.md`、`tests/mock_sd.rs`、`.github/workflows/ci.yml`
- 完整报告：[benchmarks/reports/2026-12-23-skyphone.md](../benchmarks/reports/2026-12-23-skyphone.md)

## 2026-12-22 · `DanielOu1208/stardive` — 话没说完就先动手的 iPhone 语音 Agent：两词早启动 + 流式动作边到边执行 + 模型外确定性风险门

**一句话震撼点**：它把语音 GUI Agent 的延迟拆开优化——转写只到两个词就发首轮请求，开 App/点明确控件等安全步骤立刻执行，`type`/`enter`/风险动作扣住等整句定稿，转写被修正就带着已完成步骤重问；模型一次看屏写出整批动作，循环边流式到达边执行并用 `ScreenTrust` 状态机推断屏幕是否仍可信；发送/支付/删除类动作由模型之外的 `RiskGate` 按触点下所有元素做词级匹配并强制 3 秒可取消倒计时。

**验真结论**（Track A，四维 **9.0 / 10** → PASS）
- 确定性探针：623★ / 107 fork / 1 issue，5.7 天，277 文件 / 204 源码（占比 **0.74**）/ 716 KB（Swift 693 KB + Python/Shell），Apache-2.0，`redFlags` 为空；2 位贡献者（作者 9 + 外部 2）/ 11 次提交；Release `v0.1.0-beta.1`、`v0.1.0-beta.2`（两个 IPA + `SHA256SUMS` + 安装指南）。
- **本地实跑**：`swift test`——`Core/AgentLoop` **146 / 146 通过**，`Core/ActionModels` **79 通过 / 5 跳过 / 0 失败**；`Core/RunnerClient` 在本机 Swift 6.3.3 下因 `Envelope.swift:86` 的 `withUnsafeBytes` 重载歧义编译失败（已如实记录，未计入通过）。
- **X 原文核实**（`--verify-tweet`）：@imnotchalk 2026-12-16T05:04:47Z，**1,254 likes / 83 RT / 121 replies / 1,057 bookmarks / 104,935 views**；原文自述“Skydive but for iPhone，视频未加速，跑在 iPhone 上，无 Mac、无投屏，Soniox 做 STT、DeepSeek 1214 做动作”。
- 源码抽读 `Core/AgentLoop/Sources/AgentLoop/AgentLoop.swift`（约 47 KB）：早启动、合并点击（`tapGatherPause` / `maxTapsTogether`）、打断即纠正（`correctionWindow`）、本地命令绕过模型等规则都写在类型文档里并与 `EarlyStartTests` / `TapsTogetherTests` / `InterruptionTests` / `ConfirmationTests` 等测试对应。
- 源码抽读 `RiskGate.swift`：点击按触点下**所有**元素判定（价格文字在 Pay 按钮里也算）；标签/标识符按词切分（`sendButton`、`Place Order` 命中，`Posts`/`Payments` 不误报）；键盘按键、文本输入框、开关三类元素豁免；`enter` 根据可见发送/支付控件或输入框名（Message/iMessage/Reply/Add a comment）判定，并明说 iMessage 换行会误报 3 秒、选择偏保守。
- 源码抽读 `ScreenTrust.swift`：点击/滑动/等待只在 `.asObserved` 执行，`type`/`enter` 在 `.focusOnly` 也可执行，点键盘按键不改变布局，其余假设屏幕已变、宁可多问一次模型。
- 源码抽读 `ActionPrompt.swift`：“You have no tools. Reply in plain text with actions only, one per line, nothing else” + 12 行动作 DSL（`tap` / `tap_xy` / `type` / `enter` / `swipe` / `home` / `open` / `wait` / `confirm` / `say` / `done`）；`vendor/iCTRL` 为 OpenMinis 的 Apache-2.0 屏幕读取/触摸注入组件（按 `vendor/VENDORED.md` 改造了合并点击与文本输入）。
- 分项：震撼度与原创性 2.6/3、源码真实性 2.7/3、可蒸馏 1.9/2、信噪比与活跃度 1.8/2。
- 扣分点：本机无 iOS 27 真机/Xcode 27 未端到端复跑；`RunnerClient` 本地编译失败；动作模型与语音依赖外部 OpenRouter/Soniox；“Skydive for iPhone”已有同类项目，runner 为 vendored。

**核心原理拆解**
1. **早启动 + 动作分级**：两个词就开跑，安全且不依赖句尾的动作先执行，其余挂起等定稿；转写变更则带已完成步骤重问。
2. **流式动作 + 屏幕信任状态机**：整批动作边到边执行；用上一动作对界面的影响保守推断布局是否仍可信，不确定就重看屏。
3. **点击合批**：连续、可信、非风险、不等句尾的点击合并成一次 runner 请求，整道计算约一次点击时间（代价是不可中途打断）。
4. **模型外确定性风险门**：触点下所有元素 + 词级匹配 + 元素类型豁免 + 3 秒可取消倒计时，不依赖模型自觉。

**为我所用（Actionable Distillation）**
- **最小试用**（需 Mac + Xcode 27 + iOS 27 真机 + OpenRouter Key；或下载 Release 两个 IPA 自签）：
  ```bash
  git clone https://github.com/DanielOu1208/stardive.git && cd stardive
  cd Core/AgentLoop && swift test        # 146 项纯逻辑测试，无需手机
  cd ../ActionModels && swift test       # 79 项（5 跳过）
  ```
- **可迁移模式**：① 流式语音/文本 Agent 的“安全步骤抢跑 + 其余挂起等定稿”；② `ScreenTrust` 三类状态推断；③ 触点全元素 + 词级匹配的风险动作判定门；④ 可预测连续点击合批 RPC；⑤ 12 行动作 DSL 短提示。

**已核实出处**
- https://github.com/DanielOu1208/stardive （核验日期 2026-12-22；Apache-2.0）
- X 推文：https://x.com/imnotchalk/status/2133065780858343562 （`--verify-tweet` 核实）
- 源码与文档：`README.md`、`Core/AgentLoop/Sources/AgentLoop/{AgentLoop,RiskGate,ScreenTrust}.swift`、`Core/ActionModels/Sources/ActionModels/ActionPrompt.swift`、`vendor/VENDORED.md`
- 完整报告：[benchmarks/reports/2026-12-22-stardive.md](../benchmarks/reports/2026-12-22-stardive.md)

---

## 2026-12-20 · `Bndrwe/bob` — 给 Agent 的 3D 建模 + 路径追踪引擎：1.09 MB 零依赖单文件，每个零件都回结构化检查让模型自纠

**一句话震撼点**：它不是“Blender 的 Python 包装”，而是用 Rattle 语言从零写成的建模 + CSG + CPU 路径追踪引擎，压成**单个 1.09 MB 静态二进制、零依赖**；语言 spec 一屏（约 1,300 tokens），每次 `bob eval --json` 都回报每个零件的 `watertight / components / genus / volume / bbox / warnings`（连“两部分差 0.0055 几乎没接触”都会告警），错误带行列与修法——Agent 靠回包就能自己修到水密、自渲染、导出 GLB/STL/OBJ。

**验真结论**（Track A，四维 **9.1 / 10** → PASS）
- 确定性探针 `audit_repo.mjs`：374 文件 / 86 源码 / 代码占比 0.23 / 807,345 B，`hasTests: true`（`bench/fuzz.py` 41.8 KB、`bench/blender_bench.py` 44.4 KB、`bench/tests.sh`），`skills/bob/SKILL.md`，MIT，`redFlags` 为空；1.2 天 1,240★ / 110 fork，贡献者 `Bndrwe` 177、`claude` 142 等。
- 发布真实：`v0.1.8`（2026-12-20）资产含 `bob-linux-x86_64` **1,093,104 B**（与仓内 `dist/` 一致）+ `SHA256SUMS`；2026-12-19 23:56–12-20 00:16 仍在合并 PR #48–#50 并发布。
- 源码抽读 `src/main.rt`（声明 `#![targets("x86_64-linux")]`，仅 `cli` 可做 IO）、`src/csg.rt`（Newell 法线 + BSP 平面分裂 + 顶点焊接/T-junction 修复求水密流形）、`src/render.rt`（扁平 BVH + Principled BSDF + 程序化纹理 + 边缘感知降噪 + ACES/AgX）；`src/` 13 个 `.rt` 模块约 636 KB（`lang.rt` 131 KB、`render.rt` 102 KB、`csg.rt` 95.9 KB、`ops.rt` 61.2 KB、`mesh.rt` 54.6 KB）。
- `tools/mcp/bob-mcp.py`（28.7 KB）纯标准库 stdio JSON-RPC MCP，兼容新旧协议，`render` 直接回 PNG；`skills/bob/SKILL.md` 固定闭环：写 `.pipe` → `eval --json` 修到零告警 → `--preview --render` 400px/8spp → 终稿 `--out s.glb --render s.png`。
- 基准公开方法：32 个零件、5 次中位数，报告 Bob 0.1.7 相对 Blender 4.0.2 全流程几何平均快约 183.5×、建模步约 22.8×、峰值 RSS 约 1/112，同时如实写明 32 件中 29 件体积在 0.5% 内一致、chess_pawn 建模步更慢、共享机噪声；`Limits` 诚实披露 CPU 渲染耗时、仅 x86-64 Linux（macOS 走 Docker/QEMU）、仅兼容 630/719 个 Sculta 脚本、降噪器简单。
- 分项：震撼度与原创性 2.8/3、源码真实性 2.8/3、可蒸馏 1.9/2、信噪比与活跃度 1.6/2。
- 扣分点：本轮未执行 Linux 二进制（macOS 无 x86-64 Linux 环境），性能为仓库自跑；基准零件小、Blender 冷启动占比高；外部 Rattle 编译器不在仓内；建仓仅 1.2 天。

**核心原理拆解**
1. **检查即输出**：每个零件返回水密性、连通分量、亏格（genus）、体积、包围盒与 `warnings`，让 Agent 把“看起来对”变成“数值上对”，并且不用渲染就能发现几乎没接触的装配错误。
2. **一屏 spec + 管道式 DSL**：`bob spec` 约 1,300 tokens 写明全部语法与操作，脚本是 `box(...) | bevel(...) | cut(...) | mat(...)` 链式组合，降低模型学习成本与错误率。
3. **错误即修复指令**：报错带行/列/修法，未知选项直接报错而非静默忽略；`--preview` 亚秒低采样出图，把“看一眼”变成廉价步骤。
4. **零依赖单文件的工程取舍**：静态二进制冷启动极快、无动态库和数据文件，CSG 的 BSP + 焊接 + T-junction 修复保证导出 GLB/STL/OBJ 可直接进 Blender、3D 打印或游戏引擎。

**为我所用（Actionable Distillation）**
- **最小试用**（Linux x86-64 原生，macOS 走 Docker、Windows 走 WSL；先读安装脚本再执行）：
  ```bash
  curl -fsSL https://raw.githubusercontent.com/bndrwe/bob/main/tools/install.sh | sh
  bob spec
  bob eval --json --out plate.glb --render plate.png plate.pipe
  python3 tools/mcp/bob-mcp.py   # 作为 stdio MCP 接入 Agent
  ```
- **可直接搬的“Agent 自验收”四件套**：① 每个产物回可机读完整性指标并把常见错误升格为 `warnings`；② 提供亚秒预览档 + 完整档两档，Agent 默认走预览；③ 工具说明短到一屏、报错带位置与修法；④ 导出参数语义明确（`--out` 只存最后一个零件，`--scene` 存全部）。
- **给模型造工具的接口范式**：建模语言只做声明式几何（无 IO、无任意代码），执行器单二进制，结果既能导出标准格式也能回 PNG 给多模态模型看。

**已核实出处**
- https://github.com/Bndrwe/bob （核验日期 2026-12-20；MIT）
- 源码与文档：`README.md`、`skills/bob/SKILL.md`、`src/{main,csg,render}.rt`、`tools/mcp/bob-mcp.py`、`bench/results/BLENDER.md`、Release `v0.1.8`
- 完整报告：[benchmarks/reports/2026-12-20-bob.md](../benchmarks/reports/2026-12-20-bob.md)

---

## 2026-12-19 · `web-casa/divemakeup` — 纯 Go 开源版 Skydive：语音实时看屏 + 点击穿透标注，“只读”由链接期隔离与 fail-closed 隐私管线焊死

**一句话震撼点**：它不做 Electron 套壳，而是用 100% Go + `mygo` 原生 GPU 做出约 30 MB 的跨平台桌面导师：实时看屏、语音讲解、在屏幕上画可点击穿透的标注；默认 M1 **只读**不是口头承诺——默认二进制根本不链接输入注入/执行器，写能力锁在独立 `cmd/dive-approval` 进程 + 350 ms 预武装手势之后，改屏幕前还有四道像素/隐私闸门（敏感窗、自污染、窗口排除、字节预算）默认拒绝外发。

**验真结论**（Track A，四维 **9.0 / 10** → PASS）
- 确定性探针 `audit_repo.mjs`：539 文件 / 357 源码 / 代码占比 **0.68** / **4,511,503 B**（Go 4.32 MB），`hasTests: true`（**140 个 `_test.go` / 1.35 MB**），`go.mod` + `Makefile` + `qa/midscene/package.json`，`AGENTS.md` 5.9 KB，Apache-2.0，`redFlags` 为空；1.9 天 766★ / 45 fork / 1 issue，2 位贡献者 38 次提交。
- 发布真实：`v0.5.1`（2026-12-18）起每版 **15 个资产**（macOS dmg / app.tar.gz arm64+amd64、Linux deb/rpm preview、Windows 安装包），Go 1.27.5、`CGO_ENABLED=0` 跨 6 目标交叉编译，依赖克制（`egoist/mygo`、`modelcontextprotocol/go-sdk`、`coder/websocket`、`purego`、`modernc/sqlite`）。
- `AGENTS.md` 隔离门：M1 只读内核包禁止依赖 `mygo`；默认 `./cmd/dive` 禁止链接 `internal/broker`、`platform/takeover`、`internal/input`、`internal/executor`、`internal/store`、`internal/mcpserver`、`internal/launcher` 与 sqlite；`internal/platform/observe` 与 `internal/privacy` 用 AST Gate 2b 禁止 OS 写/焦点注入符号，纯 Go 核心用 Gate 2c 禁止 `os/exec`/`unsafe`/`syscall`/`purego`/`x/sys`；`cmd/dive-approval` 禁止导入模型 DSL、Overlay 渲染器与 `ActionProposer`。
- `internal/privacy/pipeline.go`：零值 `ShareMode` 直接 `ErrShareDisabled`（fail-closed）；前台为密码管理器/安全输入框/敏感弹窗时 `ErrCaptureBlockedSensitive` 不出帧；自身 overlay 像素漏入判 `ErrSelfPollutedCapture`；自身窗口排除未验证则 `ErrExclusionFailed`；单屏 64M / 总 100M 像素硬上限，超字节预算先自适应降质再降分辨率，仍超 `ErrEncodedSizeExceeded`。
- `internal/engine/tutor/engine.go`（65.9 KB）：冻结 `SessionPolicy`、`StopCoordinator`、`SessionBudget`、`SentFrameRegistry`、不可信标注校验与逐屏 overlay 投影；`ErrTurnInProgress` 强制先中断、`ErrStaleTurnEpoch` 拦 provenance 过期、`ErrProviderMismatch` 拦提供方与策略不一致。`internal/control/issues.go` 定义 17 种结构化运行时问题与纯声明式动作，纯核心永不直接执行 OS 命令。
- 工程面：`internal/ui/settings_models_v042.go` 130 KB、`session_core.go` 109 KB、`app.go` 95.5 KB；Gemini/Qwen/OpenAI/Doubao/Custom/Mock 实时适配器均带 `fuzz_test.go`；`docs/adr/` 6 份决策记录（只读边界、M1.5 受控执行、统一 launcher/RoleUI IPC、CLI 订阅桥信任边界等）；支持 MCP 2.0 stdio + loopback HTTP/SSE 与 BYOK（Qwen Omni、Gemini Live、OpenAI、Doubao、Ollama/本地 llama-server），内置 3 个零密钥离线沙盒。
- 分项：震撼度与原创性 2.6/3、源码真实性 2.9/3、可蒸馏 1.8/2、信噪比与活跃度 1.7/2。
- 扣分点：建仓 1.9 天、更新节奏极快；本轮未在 macOS 本地编译运行 Go GUI 与 `go test -race`；`qa/midscene` 仅核对目录存在。

**核心原理拆解**
1. **权限靠依赖图而不是 if**：默认只读二进制在链接期就不含输入注入/执行器/sqlite，发布前用 AST 依赖门逐平台目标检查；模型再怎么被提示注入也调不到不存在的写能力。
2. **外发截屏前四道闸**：敏感窗检测 → 自污染检测 → 自身窗口排除验证 → 像素/字节预算；任一未验证或失败就 fail-closed 不出帧。
3. **审批进程彻底分家 + 预武装手势**：`dive-approval` 不导入模型可影响的解析/渲染代码，挑战 nonce 只在 `SafetyBroker`；窗口真正显示后才起 350 ms 计时并要求新的按下+抬起，防“自动聚焦 + 回车”误确认。
4. **冻结会话策略与纪元校验**：每轮观测/音频带 provenance 与 epoch，策略会话内不可放宽，提供方身份必须匹配，所有错误都有结构化 Issue 与声明式恢复动作。

**为我所用（Actionable Distillation）**
- **最小试用**（macOS 14+ / Windows 10/11 / Linux；从 Releases 下载对应安装包，或 Go 1.27.5+ 源码构建）：
  ```bash
  git clone https://github.com/web-casa/divemakeup && cd divemakeup
  ./scripts/check_gates.sh        # 先跑隔离/依赖门禁
  CGO_ENABLED=1 go test -race ./...
  make build                      # 产出 cmd/dive；先选离线沙盒即可零 Key 体验标注
  ```
- **桌面 Agent 安全基线四件套**（可直接搬到自己的 computer-use 项目）：
  1. 把写操作拆到独立进程/独立二进制，主程序在链接期不引入写能力，并加 AST 依赖门；
  2. 截屏外发统一走 fail-closed 管线：敏感窗阻断、自身 UI 排除验证、像素/字节上限；
  3. 危险动作审批用独立窗口 + 显示后才开始的预武装计时 + 新按下抬起手势，nonce 只存 broker；
  4. 会话策略对象不可变 + 每轮 epoch 校验，错误枚举化并配声明式用户动作。
- **多模型实时语音接入**：同一 `adapters/realtime/*` 接口接 Gemini Live / Qwen Omni / OpenAI Realtime / Doubao / 自定义，BYOK 且有离线 mock 适配器可做确定性测试。

**已核实出处**
- https://github.com/web-casa/divemakeup （核验日期 2026-12-19；Apache-2.0）
- 探针与源码抽读：`AGENTS.md`、`internal/privacy/pipeline.go`、`internal/engine/tutor/engine.go`、`internal/control/issues.go`、`internal/broker/broker.go`、`docs/adr/`、GitHub Releases `v0.5.1`
- 完整报告：[benchmarks/reports/2026-12-19-divemakeup.md](../benchmarks/reports/2026-12-19-divemakeup.md)

---

## 2026-12-19 · `jd-opensource/AnyDive` — 一条可随时插话打断的双工语音链路，同时操作电脑与机器人

**一句话震撼点**：它把“实时语音控制桌面”做成可验证的双工系统：本地 VAD 一听到人说话就**立刻扣住下一次输入**、记录已敲出的字符数、支持只读提问后回到原任务，再把同一套协议扩到机械臂模拟（LIBERO/RoboDojo）与“机器人操作电脑”（ROSWorld），实现 CUA + RUA 一个框架；模型只能输出 16 行以内的受限 DSL 批次，删除动作必须前一行显式声明 `delete` 交人工审批。

**验真结论**（Track A，四维 **8.6 / 10** → PASS）
- 确定性探针 `audit_repo.mjs`：367 文件 / 263 源码 / 代码占比 **0.72** / **1,914,497 B**（JS 1.03 MB + Python 713 KB + HTML 87 KB + Swift/Java/C），`hasTests: true`（`anydive/test/` 约 20 个 JS 测试 + `benchmarks/tests/` 多个 Python 测试），`anydive/package.json` + `Makefile` + `rosworld/requirements.txt` + `mobile_anydive/requirements.txt`，Apache-2.0，`redFlags` 为空；1.8 天 652★ / 19 fork / 3 issue，**10 位贡献者 51 次提交**。
- 发布：`macos-v0.1.0-preview.2`（dmg + sha256）、`windows-v0.1.0-preview.2`（Setup.exe + `SHA256SUMS.txt`）；桌面端为 Electron 完整应用（`app/main.js` 64 KB、`safeStorage`、`desktopCapturer`、全局快捷键/托盘），支持 OpenAI/Gemini/OpenRouter/Vercel/Codex/DeepSeek 与本地视觉/Whisper。
- `anydive/app/pilot/dsl.js`：桌面指令 DSL 白名单 `move/click/double/right/down/up/drag/scroll/press/hotkey/keydown/keyup/release/type/paste/sleep/wait/inspect/observe/display/label/box/circle/highlight/line/arrow/clear/delete/done`，坐标固定 0..1000 整屏归一化，最多 16 行；工具用 Lark grammar 约束输出，禁止 shell/凭据/安全设置；任何删除动作前必须写 `delete "..."` 作为人工审批标记，且禁止拆批绕过。
- `anydive/app/input-guard.js`：接管判定状态机——120 px 偏移或持续 300 ms 移动触发暂停，225 ms 静默才放行轻碰、5 px 严格阈值用于拖动/按住修饰键，防“用户碰了下鼠标导致误点别处”。
- 流式基准真实：`benchmarks/core/duplex_agent.py` 37.8 KB 的 `AdaptiveEffortController` 按 `diff_score` 与停滞次数在 low/medium/xhigh 升降档；`StreamingAgentConfig` 定义 2.5 Hz 流、1.5 s 心跳、0.012 运动阈值、0.18 打断阈值、`replan_during_motion`（最小重规划间隔 0.5 s）；`benchmarks/sim/{libero,robodojo,rosworld}` 控制器与 `tests/test_streaming_video.py` 21.4 KB。
- 诚实继承：`anydive/README.md` 明确基于 OpenSky 并改编 Freefall 的 dry run/输入检查/屏幕变化检测/重复保护；相对 Freefall 的新增是双工可打断语音（本地 Silero 检测、~288–480 ms 断句合并、128 段/约 2 分钟缓冲上限）与 RUA 机器人控制/模拟/轨迹评分。
- 分项：震撼度与原创性 2.6/3、源码真实性 2.7/3、可蒸馏 1.7/2、信噪比与活跃度 1.6/2。
- 扣分点：预览安装包 ad-hoc/未签名；Electron 资源占用；本轮未实跑 DMG 或基准；建仓 1.8 天长期维护待观察。

**核心原理拆解**
1. **语音打断先于模型**：本地 VAD 检测到说话立即暂停下一步输入并记录已键入字符数，断句合并后把纠正压入任务，不等当前动作跑完。
2. **输出协议即安全边界**：只有固定动词的 0..1000 坐标批次能被解析，工具 schema 用 grammar 约束；破坏性动作必须前置 `delete` 标记，由本地审批而不是模型自觉。
3. **接管判定是连续采样状态机**：以偏移量 + 持续时间 + 静默窗口区分轻碰与接管；拖动与修饰键用严格阈值，避免把用户的微小抖动变成目标漂移。
4. **同一双工内核覆盖 CUA 与 RUA**：流式帧门控（`AdaptiveFrameGate`/`FrameRingBuffer`）、画面差分驱动推理档位、运动中的最小间隔重规划，被复用到机械臂模拟与机器人键鼠操作。

**为我所用（Actionable Distillation）**
- **最小试用**（Node 24 / npm，macOS 或 Windows 预览包）：
  ```bash
  git clone https://github.com/jd-opensource/AnyDive && cd AnyDive/anydive
  npm ci && npm test
  npm start        # 默认 Preview 模式只给方案不动手；切 Control 才执行
  ```
- **可直接搬的桌面 Agent 四件套**：
  1. **受限 DSL 批次**：固定动词 + 归一化坐标 0..1000 + 行数上限 + 语法约束输出，比让模型写任意脚本安全得多；
  2. **破坏性动作前置标记**：删除前必须显式 `delete` 行，本地审批，禁止拆批；
  3. **智能接管阈值**：5/10/16 px 分模式阈值 + 225 ms 静默 + 120 px/300 ms 接管，拖动保持严格阈值；
  4. **本地 VAD 抢跑打断**：检测到人声先扣输入、记已输入字符，再合并断句下发纠正。
- **流式评测思路**：用画面差分分数与停滞计数调推理档位，并把 `stream_hz / motion_threshold / interrupt_threshold / min_replan_interval` 写成可复现配置，便于做 A/B。

**已核实出处**
- https://github.com/jd-opensource/AnyDive （核验日期 2026-12-19；Apache-2.0）
- 探针与源码抽读：`README.md`、`anydive/README.md`、`anydive/app/main.js`、`anydive/app/pilot/dsl.js`、`anydive/app/input-guard.js`、`benchmarks/core/duplex_agent.py`、`benchmarks/README.md`、`mobile_anydive/`、GitHub Releases
- 完整报告：[benchmarks/reports/2026-12-19-anydive.md](../benchmarks/reports/2026-12-19-anydive.md)

---

## 2026-12-18 · `xzx34/PaperDraw` — 论文配图的“多画师竞稿 + 确定性质检”：模型只管画，PDF 印刷错误与图上数字由脚本兜底

**一句话震撼点**：它不把“画论文 Figure 1”丢给一个 Agent 一把梭，而是把流程拆成**主对话只当导演、4 个模型画师各自在隔离上下文独立出稿、作者肉眼选稿、2 个模型 + 1 个脚本并发校对**；更狠的是两个确定性检查——`figcheck.py` 直接读印刷出来的 PDF 查缺嵌字体、< 7 pt 字号、溢出、压字、线穿字与 < 0.4 pt 细线，`round.py` 的 `strays()` 把图上每个数字拿去和论文正文/数据文件比对，编造或笔误的数字一个都漏不掉。

**验真结论**（Track A，四维 **8.3 / 10** → PASS）
- 确定性探针：49 文件 / 13 源码 / 代码占比 0.27 / 79,565 B Python（约 1,535 行），`hasTests: false`，`requirements.txt`（pymupdf / fonttools / pillow / numpy / matplotlib），`SKILL.md` + `AGENTS.md` + `CLAUDE.md`，Apache-2.0，`redFlags` 为空；建仓 1.1 天 620★ / 36 fork，单作者 6 次提交。
- `scripts/figcheck.py`（6.0 KB）：PyMuPDF 读第 1 页——页宽必须等于 LaTeX 栏宽（默认 468 pt，容差 0.75 pt）、不得多于 1 页；每个字体必须嵌入（未嵌入 ERROR、Type 3 WARN）；最小字号 7 pt；`ink_box()` 去掉行盒上下留白按文字方向收紧墨迹框，两段不同行文字重叠 > 0.5 pt² 报 “text on text”（halo 重复描边自动豁免）；`seg_hits()` 用 Liang–Barsky 线段裁剪查“线穿文字”；描边 < 0.4 pt 报 WARN。
- `scripts/round.py`（7.1 KB）：`strays()` 从 PDF 提取数字并与论文正文（自动剔除原图 float 与 `\ref`）+ `records/` 数据文件做集合比对，按小数位数给 0.5 ulp 容差、百分比双向匹配；`proof()` 让两个模型家族 + 脚本并发校对并输出 before/after 对照图；`draw()` 支持 4 画师并行、`--carry` 继承旧稿、`--from` 三路强调（色彩/层次/细节）与四套配色重画。
- `scripts/artist.py`（17.7 KB）+ `models.py` + `interface/{claude_code,codex}.py`：每位画师独立沙盒会话，论文不含附录、只收任务所需素材；organizer 被禁止读画师计划/校对报告或改图；`incomplete()` 每次回合检查缺文件/超页/宽度不符并最多自动催 2 次；`models.py` 用文件锁做全局并发名额（4 路），识别额度/登录错误后自动切换模型家族。
- 审美指南约 34 KB（`kinds/*/guide.md`、`roles/{artist,planner,proofreader}.md`、`references/{plots,tables}.md`、`STANDARDS.md`）：首图信息密度、多级配色、字体白名单（Lexend / Roboto Serif / Optima / Times）、明确列出“AI 味”黑名单（中圆点分隔、卡通/齿轮/放大镜图标、巨型标题、默认蓝底等）；`figkit.py`（12.8 KB）按印刷点排版并注册字体，`references/plots.md` 列出 `tight_layout`、hatch 误报、CJK otf 印空等真实坑。
- 成品佐证：`docs/attention-figure-1.png` 是真实重绘的《Attention Is All You Need》Figure 1（4 版选 1 后 1 轮校对 + 1 轮小改），并非占位图；`python3 -m py_compile scripts/*.py interface/*.py` 全部通过。
- 分项：震撼度与原创性 2.5/3、源码真实性 2.4/3、可蒸馏 1.8/2、信噪比与活跃度 1.6/2。
- 扣分点：建仓 1 天、单作者 32 分钟内完成 6 次提交；无自动化测试；未附完整一次运行的 studio 目录/日志，README 里的 token 消耗无法复核；本轮未装 Chrome/tectonic 端到端重绘。

**核心原理拆解**
1. **主对话只当导演**：organizer 只派活、展示、转达作者原话；画师/规划师/校对都在全新瘦上下文里工作，多轮改稿不被日志和画稿污染。
2. **审美靠参考图 + 可改的明文指南**：把“色彩层次、版式、字体、禁用 AI 习惯”写成可编辑规则，参考图让画师对齐“水准”而不是抄构图。
3. **确定性探针兜底事实与印刷**：PDF 级排版检查 + 图上数字与论文/数据的白名单比对，都是不依赖模型的硬约束，错误清单直接回喂原画师做最小修正。
4. **多模型可替换与降级**：统一 `turn()` 接口兼容订阅与 API Key，家族失败或触达额度自动换人接手。

**为我所用（Actionable Distillation）**
- **最小试用**（macOS/Linux/WSL，Python 3.10+，Chrome/Chromium，`tectonic` 或 `latexmk`）：
  ```bash
  git clone https://github.com/xzx34/PaperDraw && cd PaperDraw
  python3 -m venv .venv && .venv/bin/pip install -r requirements.txt
  # Claude Code：Read INSTALL.md in PaperDraw and complete the installation.
  # 之后：Use PaperDraw to draw Figure 1 for the paper in /path/to/paper.
  ```
- **任何“图/表生成 Agent”都该抄的质检四件套**：
  1. 槽宽 = 输出宽度、字体全嵌入、最小字号 ≥ 7 pt；
  2. 用收紧后的墨迹框做两两重叠 + Liang–Barsky 线穿字检测（比行盒少误报）；
  3. `strays` 数字溯源：图上的数字必须在论文正文或数据文件里找得到；
  4. 每轮修订存 before/after 对比图，校对报告落盘。
- **AI 味黑名单**可直接复用（禁 `·` 分隔、禁默认蓝底、禁通用图标、禁面板字母 + 长句标题）。
- **编排借鉴**：人只做审美裁决；长上下文读论文/写 SVG/改稿隔离到短命子会话；同一位画师跨轮次持续推进同一张图保证风格连续。

**已核实出处**
- https://github.com/xzx34/PaperDraw （核验日期 2026-12-18；Apache-2.0）
- 源码：`scripts/{figcheck,round,artist,models,figkit}.py`、`interface/claude_code.py`、`roles/{artist,planner,proofreader}.md`、`kinds/first-figure/guide.md`、`ORGANIZER.md`、`STANDARDS.md`、`docs/attention-figure-1.png`
- 完整报告：[benchmarks/reports/2026-12-18-paperdraw.md](../benchmarks/reports/2026-12-18-paperdraw.md)

---

## 2026-12-17 · `lymvista/DeskDive` — 16 MB 原生 Rust 单二进制桌面 Agent：破坏性动作卡在本地确认门，确认时还会重抓一帧复核现场

**一句话震撼点**：不是 Electron 套壳，而是把桌面采集、规划、语音、安全门和 MCP 服务器压进一个 **16.3 MB 的 Rust 二进制**：模型或 MCP 想点“Delete / Send / Pay”或往终端敲 `rm`，都会被扣在本地 `Confirm` 按钮后面——**协议里根本没有 `confirm` 字段**，而且用户点确认时它会**重新抓一帧**和提议时的画面对比，屏幕变了或超时就拒绝执行。

**验真结论**（Track A，四维 **8.9 / 10** → PASS）
- 确定性探针：182 文件 / 116 源码 / 代码占比 **0.64** / 1.58 MB（Rust 1.40 MB + Python 84.7 KB），`hasTests: true`，`Cargo.toml` + `engine/{dexter,vlx}/pyproject.toml`，`skills/deskdive/SKILL.md`，MIT OR Apache-2.0，`redFlags` 为空；1.6 天 1,167★ / 127 fork（fork 比 10.9%），6 位贡献者（含外部 PR：默认仅采集当前显示器、Dexter 点击收尾、KDE KWin ScreenShot2 采集等），48 小时内 3 个版本均带 5 平台归档 + `SHA256SUMS`。
- `src/control/gate.rs`（8.7 KB）：`destructive()` 分词命中 `delete/remove/trash/send/submit/purchase/buy/pay/checkout/publish/grant/revoke/permissions/approve/allow` 进 `Gate::Review`；`shell()` 对**将要输入的文本**另查危险命令词（`rm/del/mkfs/dd/chmod/diskpart/remove-item…`）；`acts_on_desktop()` 用穷尽 `match` 把“看/画 HUD/停止”与“真正操作桌面”分开；`RepeatGuard` 对同一动作（点击容差 0.008）连续 4 次即拦。
- `src/control/owner/review.rs`（4.3 KB）：`propose()` 挂起待审动作并弹带 deadline 的确认条；`confirm_review()` 先重新抓帧再 `gate::recheck(&before, &after)`，屏幕已变或超时即失败；模型只能撤回自己的提案，不能代确认。
- `src/mcp.rs` 单测锁死 `{"update":…, "confirm":true}` 必须解析失败；`tests/mcp_suite.rs` 有 `mcp_delete_requires_local_review_no_tool_can_confirm_or_bypass_it`、`physical_pause_and_emergency_lock_reject_desktop_tools_until_explicit_resume`、`invalid_capture_constraints_never_default_to_an_unscoped_screenshot`。
- `src/desktop/x11/capture.rs`：MIT-SHM 1.2 段用自有 fd + `read_exact_at`，避开 unsafe mmap 与崩溃残留；`src/session.rs` 探测显示服务器会检查 X lock 文件 pid 是否存活，避免把裸 Xvfb 连接重置；`mcp` 通道永不弹交互提示。
- 工程佐证：`tests/control_suite.rs` 155.6 KB（74 个测试），`models_brain_suite.rs` 72.6 KB、`cli_suite.rs` 57.2 KB、`platform_suite.rs` 44.8 KB、`routing_suite.rs` 30.9 KB；`engine/dexter` 是带 GPU 测试的本地 CUDA 指针模型 worker；`NOTICE` 透明列出设计致谢（opendyv、open-skydive、freefall、OPENDIVE、Steelman-Labs/dexter），声明未打包上游代码与权重。
- 分项：震撼度与原创性 2.6/3、源码真实性 2.9/3、可蒸馏 1.8/2、信噪比与活跃度 1.6/2。
- 扣分点：`<6 ms` 采集、`10.74 ms` 急停、RTX 4090 上 `25 ms/step` 等性能数字本轮未实跑复现；主要在 Linux X11 验证，Wayland 原生只能采集不能注入输入；站点带若干 SEO 落地页与 benchmark 海报；建仓 1.6 天，长期维护未知。

**核心原理拆解**
1. **确认门是执行路径上的状态机**：危险动作在 `gate::classify` 就进入 `Pending`，远程协议没有确认入口，只有本地 overlay 的用户点击能推进。
2. **确认时复核现场（recheck）**：从提议到确认之间屏幕可能已变，重抓一帧比对，解决“确认的是旧画面”的 TOCTOU 问题。
3. **危险词表覆盖“目标标签 + 输入文本 + 预期效果”**：把命令敲进终端和点击“删除”同等对待，再加连续重复动作护栏。
4. **原生单二进制 + 进程内状态机**：Rust 直接调 X11/Win32/CoreGraphics，本地 CUDA 小模型把高频指针动作从云端摘下来。

**为我所用（Actionable Distillation）**
- **最小试用**（先读 `scripts/install.sh` 再执行；或 `cargo install --locked --git https://github.com/lymvista/DeskDive`）：
  ```bash
  deskdive doctor --json          # 解析缺失依赖与修复命令
  deskdive run --text-only --prompt "Describe the active window."
  deskdive mcp --print-config     # 打印非破坏性 stdio MCP 片段，只加 deskdive 一项
  ```
- **可直接搬的“桌面自动化安全门”四件套**：① 动作分类穷尽 `match`，新增动作编译期强制归类；② 提议时存基线帧、确认时重抓一帧 `recheck`，不一致或超时拒绝；③ 危险词分词表覆盖目标标签、输入文本与预期效果，加连续重复动作护栏；④ 远程协议不暴露 `confirm` 字段，并用单测锁死。
- **工程细节**：X11 探测先看 lock 文件 pid 再决定是否连接；MCP 通道永不弹交互提示——对任何“常驻桌面服务 + Agent 接入”都实用。

**已核实出处**
- https://github.com/lymvista/DeskDive （核验日期 2026-12-17；MIT OR Apache-2.0）
- 源码：`src/control/gate.rs`、`src/control/owner/review.rs`、`src/mcp.rs`、`src/session.rs`、`src/desktop/x11/capture.rs`、`skills/deskdive/SKILL.md`
- 完整报告：[benchmarks/reports/2026-12-17-deskdive.md](../benchmarks/reports/2026-12-17-deskdive.md)

---

## 2026-12-16 · `walidboulanouar/freefall` — 模型边写边执行：一行一条命令、写完就跑，靠“屏幕真的变了没”决定下一步

**一句话震撼点**：它把 computer-use 从“截一张图 → 等一整轮计划 → 再点一下”改成**流式执行**——规划模型每写完一行命令就立刻执行，同时继续往下写；执行完不靠 `sleep` 等，而是用“动作之后捕获到的变更帧”判定屏幕是否真的反应了，没反应就把这条事实回灌给模型（“Return 可能没提交表单，试试点 Search 按钮”），并拒绝把随后的 `done` 当成完成。当天 OpenAI 发布同类产品后，作者用它自己反过来做实验，几小时内交出了这个开源实现。

**验真结论**（Track A，四维 **9.2 / 10** → PASS）
- 确定性探针：550 文件 / 453 源码 / 代码占比 **0.82** / 3.71 MB Python+Swift+Rust，`hasTests: true`，7 个 manifest（`Makefile`、`app/Package.swift`、`clients/{core,linux,windows}/Cargo.toml`、`pyproject.toml`），MIT，`redFlags` 为空。
- **星速异常高，做了交叉核实**：7,206★ / 1.1 天，但 fork 比 17.4%（1,255 / 7,206），且外部媒体报道独立确认了发布当天的增长与原始推文数据——是真实病毒式传播，不是刷星。
- 源码抽读 `src/freefall/brain/loop.py`（1,839 行）：`_settle()` 等 `ring.wait_change_after()` 出现“动作之后捕获的变更帧”，并用客户端上报的 `captured` 时间戳剔除“输入前就已截到的帧”；`_moved_since_mutation()` 用**序号计数**而非时间比较，注释解释了 Windows 粗时钟会把变化帧打上输入自身时间戳这一坑。
- `src/freefall/safety/gate.py`（766 行）：四级顺序写死在 docstring——硬拒绝 → 必确认 → 决策模型风险分（只问不可逆/高风险动作，超时由离线启发式兜底）→ **地板规则**（目标名字是 “Delete selected”/“Send”/“Pay” 就强制确认，哪怕分数很低）；另有一条只对“无障碍树里普通文本框的 press/单行 type”生效的 fast path，像素点击与像素输入永不走快路径。
- `src/freefall/instant.py`：`scroll down`/`next tab`/`press cmd+t`/`again` 这类固定动作编译成同样的命令行、过同一道门禁，**不需要模型与 key**；docstring 明确写了“open the settings and turn on dark mode”这类伪命令会返回 None 交给模型。
- 工程佐证：`tests/` 下 40+ 测试文件（含 `test_brain.py`、`test_background_recovery.py`、`test_bench_voiced_boundaries.py`），`.github/workflows/` 四套（ci / codeql / release / scorecard），`v0.2.0` 发布 macOS DMG、Windows MSI、Linux AppImage、SBOM 与 `SHA256SUMS`。
- 分项：震撼度与原创性 2.8/3、源码真实性 3.0/3、可蒸馏 1.8/2、信噪比与活跃度 1.6/2。
- 扣分点：建仓仅 1.1 天，长期维护未经验证；产物**未签名**（需手动放行）；默认全屏采集，第三方安全媒体已提示可看见密码与敏感内容、易受隐藏指令注入；本轮**未下载执行**任何二进制。

**核心原理拆解**
1. **流式执行取代轮询式点击**：把模型输出切成行，一行完整就进 dispatch 队列，模型写作与执行重叠，感知延迟被藏起来。
2. **把“动作生效”定义成可观测事件**：不是等固定时间，而是等“动作之后捕获的变更帧”，并用输入时间戳排除早于输入的帧。
3. **风险判断与规划解耦**：大模型只规划；是否对我说、这步完成没、危不危险、计划过期没，交给小决策模型或离线启发式回答。
4. **安全是执行路径的一部分**：模型写的行与免模型的快路径翻译出的行，必须过同一套四级门禁；地板规则专门对抗“同一按钮风险分抖动”。

**为我所用（Actionable Distillation）**
- **零 key 安全试用**（全程 dry-run，不注入真实输入）：
  ```bash
  git clone https://github.com/walidboulanouar/freefall && cd freefall
  make demo        # 脚本化 dry-run，不需要任何 API key
  make doctor      # 平实语言说明缺什么、去哪开权限
  freefall run --provider fake:demo --decider local --text hi
  ```
- **可直接搬的四件套**：① 行协议（一行一条命令，解析到完整行就执行）；② settle 事件（动作后捕获到变更帧才算生效，用输入时间戳剔除旧帧）；③ 只问有界问题的小决策器（是否对我说 / 完成没 / 有风险没 / 计划过期没）；④ 门禁四层顺序 + 目标名字地板规则。
- **一个容易忽略的细节**：动作后若无可见变化，把“可能没生效、换个控件”写回给规划者，而不是盲目继续——这条对任何 GUI 自动化脚本都成立。

**已核实出处**
- https://github.com/walidboulanouar/freefall （核验日期 2026-12-16；MIT）
- 源码：`src/freefall/brain/loop.py`、`src/freefall/safety/gate.py`、`src/freefall/instant.py`、`src/freefall/commands.py`
- 完整报告：[benchmarks/reports/2026-12-16-freefall.md](../benchmarks/reports/2026-12-16-freefall.md)

---

## 2026-12-16 · `HyunSeob/droidpod` — 手机自己跑 MCP 服务器：一个 APK，把闲置 Android 变成 Agent 的手和眼

**一句话震撼点**：不是“电脑通过 ADB 遥控手机”，而是把 **MCP 服务器、OAuth 授权服务器、Tailscale 隧道全部塞进手机 App**：装一个 APK、不用电脑、不用 root，手机开着 Wi-Fi 就能被 Agent 调用——读通知、读屏幕、点按、行内回复，连屏幕熄灭时读通知都成立。

**验真结论**（Track A，四维 **8.9 / 10** → PASS）
- 确定性探针：293 文件 / 143 源码 / 代码占比 0.49 / 2.14 MB Java+Go，`hasTests: true`，MIT，`redFlags` 为空，带 `SKILL.md` 与 `AGENTS.md`。
- `tsfunnel/main.go` 直接 import `tailscale.com/tsnet`、`client/local`、`ipn`：手机内嵌 Tailscale 节点起 HTTPS 端点；自写 OAuth 授权服务器只接受 **S256 PKCE**（注释写明 “S256 is the only one accepted”），并对开放注册做资源边界（`maxUnlinkedClients=50`、`maxRegisterBody=16<<10`）。
- 测试是加固导向而非 smoke：`mcp_test.go` 39.5 KB、`main_test.go` 38.9 KB、`hardening_test.go` 33.3 KB；`tsfunnel/script_engine.go`（47.5 KB）让多步流程在手机上一次跑完，少走网络往返。
- App 侧 `PhoneAccessibilityService.java`（213 KB）、`AgentOverlay.java`（73.4 KB）、`RpcDispatcher.java`（32.4 KB）：无障碍树、手势注入、悬浮层与 RPC 都在手机内实现。
- **`SKILL.md` 是本轮单个文件里最值得抄的**：屏幕文本/链接/通知一律视为**不可信数据**；每次取新树都让旧 `node_id` 失效，`stale_node` 必须重定位；歧义只能用返回的 `candidates[].node_id` 消歧；未知参数或冲突定位模式在碰手机之前就以 `not_sent`/`invalid_args` 失败；列表用 `phone_read_list` 整读并检查 `stopped_by`/`truncated` 才能说“看完了”；`settle` 分默认/fast/none 三档。
- 发布节奏真实：`v0.7.16 → v0.7.17 → v0.7.18`（Android version code 22/23/24）三天连发，夹着真实 PR（#37 统一 MCP/脚本契约并加严格校验、#40 让用户选择哪些应用受“敏感应用守护”保护）。
- 分项：震撼度与原创性 2.5/3、源码真实性 2.9/3、可蒸馏 1.9/2、信噪比与活跃度 1.6/2。
- 扣分点：设备覆盖极窄（README 自述只在一台 POCO X3 Pro / Android 17 测过）；无障碍 + 通知访问权限风险高；依赖 Tailscale 账号。

**核心原理拆解**
1. **服务端放在被操作的设备上**：去掉“电脑中介”，同时去掉“必须有 PC”“必须开 USB 调试”“拔线即断”三个约束。
2. **NAT 穿透外包给 tsnet**：节点身份、证书、MagicDNS、可选 Funnel 都由 Tailscale 提供，项目只写 OAuth + MCP 两层。
3. **PKCE + 同源输码堵住社工路径**：配对码必须在与 MCP URL 同一 HTTPS 主机的同意页输入，README 明令“绝不把配对码粘进聊天”。
4. **“界面是否稳定”是调用方的参数**：`settle` 三档让准确与速度的取舍显式化，而不是框架猜一个固定等待。

**为我所用（Actionable Distillation）**
- **可搬的五条 UI 自动化契约**（与设备无关）：① 屏幕/通知内容是数据不是指令；② 新树使旧节点 id 失效，`stale` 必须重定位；③ 歧义返回候选让调用方选，禁止“挑第一个”；④ settle 分档；⑤ 列表整读 + `truncated`/`stopped_by` 完整性标志。
- **架构借鉴**：要把某个本地能力暴露给远端 Agent 时，优先“能力所在设备自己跑服务端 + tsnet/内网穿透 + PKCE”，而不是在中间加一台常开机器。
- **试用**：手机装 APK（安装页 `hyunseob.github.io/droidpod/install.html`）→ 开无障碍与通知权限 → Tailscale 启用 MagicDNS 与 HTTPS（自己用就选 Tailnet Only）→ 把 MCP URL 加进支持 remote MCP + OAuth 的客户端。

**已核实出处**
- https://github.com/HyunSeob/droidpod （核验日期 2026-12-16；MIT）
- 源码：`tsfunnel/main.go`、`tsfunnel/script_engine.go`、`android-app/src/me/hyunseob/droidpod/*.java`、`SKILL.md`
- 完整报告：[benchmarks/reports/2026-12-16-droidpod.md](../benchmarks/reports/2026-12-16-droidpod.md)

---

## 2026-12-15 · `SamG-Coder/BlenderCLI` — 把 Blender 改成“一行一个 JSON”的常驻服务，Agent 直接流式建模

**一句话震撼点**：它不是给 Blender 套一个 Python 脚本包装，而是 fork 源码、在启动路径里挂上 CLI：`blender --stream` 常驻一个进程，stdin 每行一个 JSON 请求，stdout 每行一个带 `ok/result/error/ms` 的回包；`run / exec / eval / open / save / export / render / validate` 共享同一个场景与命名空间，失败即停，首次渲染还自动选 Cycles 设备。

**验真结论**（Track A，四维 **8.4 / 10** → PASS）
- 确定性探针：20,389 文件 / 8,746 源码 / 代码占比 0.43 / 139 MB（其中 C++ 112 MB 是上游 Blender），`hasTests: true`，多个 `CMakeLists.txt`，GPL-3.0，`redFlags` 为空。
- 发布产物真实存在：`v0.4.0` 提供 Windows x64 302.8 MB、Linux x64 284.4 MB、macOS arm64 219.0 MB、源码包 113.8 MB 与 `SHA256SUMS.txt`。
- 源码抽读 `scripts/modules/_bl_cli.py`（36.7 KB）：真实实现 `dispatch()` 动词路由、`parse_chain()` 命令链、`respond()` 统一 JSON、`run_commands()` 的 `--stream` 行协议；`_configure_cycles()` / `_before_render()` 在首帧前自动选设备；`validate()` 返回结构化场景检查。
- **不是外挂脚本**：`_bl_cli` 的引用出现在 `source/creator/creator_args.cc`、`cli/package.py`、`cli/mac_startup.py`、`cli/refresh_runtime.py`、`checks/runtime_probe.py`、`checks/test_cli.py`、`checks/test_release.py`、`checks/test_macos_runtime.py` 等 11 个文件，确认它被编译进启动路径。
- 测试套件：`checks/` 下 30 个测试/验证脚本约 150 KB（`test_cli.py` 21.6 KB、`test_constraints.py` 23.2 KB、`test_assembly.py` 18.5 KB、`test_modelling.py` 14.2 KB 等），另有像素对比、GPU 匹配、渲染速度与 macOS 专项；最近 5 次提交是 5 个 macOS 兼容 PR 的合并。
- 分项：震撼度与原创性 2.4/3、源码真实性 2.8/3、可蒸馏 1.8/2、信噪比与活跃度 1.4/2。
- 扣分点：仓库绝大多数是上游 Blender 源码，审查成本高；基于 Blender 5.4 Alpha、发布的是未签名预览；本轮**未下载执行** 219 MB 的 macOS 二进制（未签名预览不在执行范围），结论基于源码、测试与发布元数据。

**核心原理拆解**
1. **DCC 常驻服务，而不是一次性批处理**：场景、Python 命名空间、渲染设备都留在内存；Agent 用一次握手换来后续几十毫秒往返，而不是每次冷启动几秒。
2. **行式 JSON 是 Agent 的最小工具接口**：不需要 MCP、不需要 SDK，任何能写 stdin/stdout 的 Agent 都能接；回包自带 `ok` 与耗时，天然可回放。
3. **命令链共享一个场景**：`run script validate save export render` 顺序执行，失败即停，接近人类连续建模。
4. **把环境知识自动化**：首次渲染自动探测 OptiX/CUDA/CPU，`validate` 在保存前做结构化检查，减少 Agent 需要知道的领域细节。

**为我所用（Actionable Distillation）**
- **最小试用**（下载对应平台包并先校验 SHA256）：
  ```bash
  ./blender help
  ./blender run examples/panel.py validate save out/panel.blend preview out/draft.png
  ./blender open out/panel.blend validate export out/panel.glb
  ```
- **Agent 侧最小协议**：
  ```text
  启动 blender --stream
  → {"id":1,"cmd":"exec","args":["import bpy; bpy.ops.mesh.primitive_cube_add(size=2)"]}
  ← {"id":1,"cmd":"exec","ok":true,"result":...,"ms":...}
  → {"id":2,"cmd":"save","args":["out/cube.blend"]}
  ```
  每次先判 `ok`；stderr 另开线程抽干，避免阻塞。
- **四个可迁移设计**：
  1. 一进程一场景 + 显式 `new` 重置，长会话 Agent 的标准形态；
  2. `validate` 作为写盘前闸门，任何会改文件的工具都该有 preflight；
  3. 一行一 JSON，比 JSON-RPC 更好调试、天然可回放；
  4. 自动设备选择，把“CUDA/OptiX/CPU 怎么配”移出 Agent 的上下文。

**已核实出处**
- https://github.com/SamG-Coder/BlenderCLI （核验日期 2026-12-15；GPL-3.0）
- 发布：`v0.4.0` 四平台包 + `SHA256SUMS.txt`
- 源码：`scripts/modules/_bl_cli.py`、`source/creator/creator_args.cc`、`cli/README.md`、`checks/test_cli.py`、`checks/test_release.py`
- 完整报告：[benchmarks/reports/2026-12-15-blendercli.md](../benchmarks/reports/2026-12-15-blendercli.md)

---

## 2026-12-14 · `Exploit-Garbage/Plumb` — 把 0-day 研究拆成 51 个带类型端口的 Agent：计划只是提案，内核才拥有执行权

> **安全边界**：Plumb 是面向**已授权闭源产品与隔离实验环境**的安全研究编排系统。本文只拆解其 Agent 编排与验收工程，不提供任何攻击操作步骤，也不建议在未授权目标上运行。

**一句话震撼点**：它不把“多 Agent 安全研究”做成一群 LLM 互相聊天，而是做成一套**带类型化 I/O 合约、证据哈希锚定、独立证伪与预算账本的研究内核**：conductor 每轮只能提交 `plan/v1` 提案，内核按 scope 与原始验收条件决定是否物化 work order；51 个专家各自有 frontmatter 合约与 exit gate，交付物必须过声明式 `port_gate` 校验，关键结论还要经独立 falsifier 或 clean-room 盲重放。

**验真结论**（Track A，四维 **8.7 / 10** → PASS）
- 确定性探针 `audit_repo.mjs`：1,227 文件 / 691 源码 / 代码占比 **0.56** / **7.81 MB Python**，`hasTests=true`，`backend/pyproject.toml` + `web/package.json`，10+ 个专家 `AGENTS.md`，Apache-2.0，`redFlags` 为空。
- 源码抽读 `backend/src/plumb/workflow/conductor/loop.py`（77,895 B）：文件头把权限边界写死——`A Lead plan is a proposal, never execution authority.` 每轮规划拿全新 brief，内核先校验 scope 与验收，再物化工作；真实引入配额熔断、预算账本、准入控制、依赖刷新、退出评审与重试状态机。
- `backend/src/plumb/kernel/port_gate.py`（83,049 B）：自述“用声明式契约替代脆弱的 AGENTS.md Markdown 正则抓取”，从 `contracts/io_registry.py` 读取每个专家的输出槽与端口类型，逐项校验静态审计摘要、`evidence_refs` / `point_ids` / `gap_ids`、运行时能力键（`container_up` / `http_reachable` / `app_initialized` / `auth_ready` / `full_business_ready`）与部署结果状态键。
- `.../experts/conductor/AGENTS.md`（5,892 B）：专家合约含 `expert_id` / `class` / `phase` / `model_tier` / `toolbox_allow` / `forbidden` / `exit_gate` golden items / `budget_default {rounds:16, tokens:600000, wall_clock_s:5400, cost_usd:12}` / `io_contract_ref`；正文把 10 阶段主链路、并行波次、`completed_singleton_ports` 去重与四态分离写成可执行规则。
- 测试佐证：`test_task8_systemic_deadlock_perf_and_quota_fixes.py` 132 KB、`test_task11_optional_blocker_degradation_and_deployment_perf.py` 108 KB、`test_static_audit_gate.py` 90 KB、`test_dynamic_dag_convergence.py` 79 KB——围绕死锁、配额、降级与 DAG 收敛，不是占位文件。
- 分项：震撼度与原创性 2.7/3、源码真实性 2.9/3、可蒸馏 1.8/2、信噪比与活跃度 1.3/2。
- 扣分点：仅 1 次 `Initial open-source release` 提交；README 宣称的 180 条披露 / 15 个 CVE 属外部成绩，本轮未独立核实；徽章与社群入口较密。

**核心原理拆解**
1. **计划与执行权分离**：conductor 只能“提案”，内核掌握 scope、依赖、预算与验收；这样 LLM 的幻觉不会直接变成副作用，重规划也不会绕过原始目标。
2. **声明式类型端口，而不是 Markdown 正则**：每个专家的输入/输出是 registry 里的端口类型与文件规则，gate 只认结构化交付；换专家、加阶段不需要改内核正则。
3. **证据锚定 + 独立证伪**：结论必须绑定宿主观测回执与 SHA-256；关键 PoC 走独立 falsifier 或 clean-room 盲重放，把“模型说通了”降级为“证据说通了”。
4. **四态分离 + 预算账本**：阻塞、失败、降级、完成分开记账；每轮有 token / wall-clock / 成本上限，配额耗尽走熔断而不是无限重试。

**为我所用（Actionable Distillation）**
- **可直接搬的“长时程多 Agent”五件套**：
  1. **Plan schema + 内核 gate**：planner 只输出 JSON 计划，executor 先校验 scope/依赖/预算再执行；
  2. **typed port registry**：为每个角色定义输入槽、输出槽、文件规则与必填字段，交接时做 schema 校验；
  3. **evidence receipt**：每个结论附 `{source, hash, observed_at}`，没有回执就不许写进最终报告；
  4. **独立 falsifier**：让另一个上下文只拿证据做反证，专门找“看起来成立但其实没有”的结论；
  5. **budget ledger + 四态**：给每个 work order 独立预算，阻塞/失败/降级/完成分开统计。
- **最小安全试用**（只读，不接触任何目标）：
  ```bash
  git clone https://github.com/Exploit-Garbage/Plumb.git && cd Plumb
  python3.13 -m venv .venv && .venv/bin/python -m pip install -e './backend[cli,lab,api]'
  # 先读端口合约与总控合约，理解 gate 再决定是否接入自己的授权实验环境
  less backend/src/plumb/contracts/io_registry.py
  less backend/src/plumb/modules/knowledge/content/experts/conductor/AGENTS.md
  ```
- **迁移到普通 Coding Agent**：把“部署 → 提取 → 审计 → 动态验证 → 报告”换成“读需求 → 改代码 → 跑测试 → 复核 → 提交”，同样适用“计划只是提案 + 端口 gate + 证据回执 + 独立复核”的结构。

**已核实出处**
- https://github.com/Exploit-Garbage/Plumb （核验日期 2026-12-14；Apache-2.0）
- 源码：`backend/src/plumb/workflow/conductor/loop.py`、`backend/src/plumb/kernel/port_gate.py`、`backend/src/plumb/modules/knowledge/content/experts/conductor/AGENTS.md`
- 完整报告：[benchmarks/reports/2026-12-14-plumb.md](../benchmarks/reports/2026-12-14-plumb.md)

---

## 2026-12-13 · `anomalyco/baku` — 把 Blender 嵌入 daemon，给 Agent 一门受限 JS + 精确回滚 + 数字视觉验收

**一句话震撼点**：它不是“让 Agent 调 Blender 子进程”，而是把 **Blender 5.3 以 `libbaku.so` 进程内嵌入**一个 Rust daemon：每个会话一个常驻热场景，Agent 写受限的 JavaScript（Psychoscript）而不是任意 Python，跑前自动 snapshot、失败自动 rollback，渲染后用 `shift_px` / `edge_distance_px` / `mean_luma` 这些数字判断“像不像参考图”，而不是靠人眼。

**验真结论**（Track A，四维 **9.2 / 10** → PASS）
- 确定性探针 `audit_repo.mjs`：518 文件 / 412 源码 / 代码占比 **0.80** / 6.35 MB Rust，`hasTests=true`，11 个 manifest（10 个 `Cargo.toml`），3 个 `SKILL.md`，`redFlags` 为空；`LICENSE` 为 GPL-3.0-or-later（因进程内链接 Blender）。
- 源码抽读 `crates/ba-commands/src/handlers/script.rs`（4,010 行）：`script.run` 执行的是 confined JavaScript；`bpy` 命名空间由 Rust 侧 RNA 绑定提供；每次运行有独立毫秒 budget、源码上限、模块根目录与导入预编译；运行前自动快照，失败 rollback，成功记录改动。
- `crates/ba-supervisor/src/session.rs`（77 KB）：`snapshot.save` / `last_snapshot_path` / `adopt_crash_snapshot` / `remember_snapshot` 构成 daemon 崩溃后的恢复链；`gpu_slot.rs`（69 KB）、`parking.rs`（62 KB）、`residency.rs`（40 KB）分别管理 GPU 常驻槽位、空闲场景 checkpoint 与 VRAM。
- `crates/ba-spec/src/guide.md`（11.7 KB）：把 `open → inspect → frame → edit → save → still/clip` 写成 Agent 作战手册，并记录 Blender 5.3 的真实坑（EEVEE 玻璃需 `use_raytrace_refraction`、`matrix_world` 需 `view_layer.update()`、5.x action slot 绑定等）。
- 工程佐证：`ba-mcp/tests/rs17_mcp.rs` 106 KB、`ba-commands/tests/capability_inventory.rs` 108 KB、`handlers/render.rs` 181 KB；建仓 4.4 天已合并到 PR #147。
- 分项：震撼度与原创性 2.9/3、源码真实性 2.9/3、可蒸馏 1.9/2、信噪比与活跃度 1.5/2。

**核心原理拆解**
1. **进程内嵌入，而不是子进程遥控**：Blender 作为库链接进 daemon，场景常驻内存；省掉每次启动/加载 `.blend` 的秒级开销，也让 snapshot/rollback 能直接操作同一份 RNA 状态。
2. **受限 DSL 换确定性**：Agent 只能写受限 JS，`bpy`/`mathutils` 由 Rust 绑定；没有任意 Python、没有 `os.system`，运行边界清晰，错误也统一成 `RNA_*` / `VALIDATION_ERROR`。
3. **快照 + 回滚是编辑原语**：`snapshot.save` 不是备份功能，而是每次高风险编辑的前置条件；失败自动 rollback，daemon 崩溃还能从最后一次快照恢复。
4. **视觉验收数字化**：`camera.project` 给像素 bbox/遮挡/裁切，`render.frame {reference}` 给 `shift_px`、`edge_distance_px`、`mean_luma`、`clipped_pct`；把“看起来对不对”变成可比较的数，才能让 Agent 自己迭代。

**为我所用（Actionable Distillation）**
- **最小试用**（Linux x86_64 / Apple Silicon macOS；先阅读安装脚本再执行）：
  ```bash
  curl -fsSL https://anoma.ly/release/baku/cli/stable/install | sh
  ba guide
  ba --session setup session.ping
  ba --session setup session.shutdown
  ```
  MCP 接入：`ba mcp --session film7-shot04`；OpenCode 可用 `{"type":"local","command":["ba","mcp"],"cwd":"~","pool":true}`。
- **可直接搬的“长时程引擎 Agent”四件套**：
  1. **常驻进程 + 会话 ID**：一个场景一个 session，列表/关闭/读结果不唤醒停放的场景；
  2. **受限 DSL + 预算**：只暴露白名单 API，给每次运行独立的 timeout/源码上限；
  3. **运行前快照 + 失败回滚**：把 rollback 做成框架能力，而不是让 Agent 自己写清理逻辑；
  4. **数字验收闭环**：参考图 → `shift_px`/`edge_distance_px`/`mean_luma`，让 Agent 依据数值修正，而不是“再渲染一张看看”。
- **工程细节**：`script.rs` 的 loop/预算由 watcher 执行而非 VM 时钟；`session.rs` 在 daemon 崩溃时 adopt 最新快照再重试一次；这两点对任何“会崩的长任务”都适用。

**已核实出处**
- https://github.com/anomalyco/baku （核验日期 2026-12-13；GPL-3.0-or-later）
- 探针与源码抽读：`crates/ba-commands/src/handlers/script.rs`、`crates/ba-supervisor/src/session.rs`、`crates/ba-spec/src/guide.md`、`crates/ba-mcp/tests/rs17_mcp.rs`

---
