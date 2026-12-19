# 验真报告 · `web-casa/divemakeup`（2026-12-19）

- **赛道**：`agents-coding`
- **验真轨道**：Track A（确定性探针 + 架构/安全/隐私核心源码抽读）
- **结论**：**PASS**，总分 **9.0 / 10**
- **仓库**：https://github.com/web-casa/divemakeup （Apache-2.0）
- **定位**：跨平台开源「Skydive 替代品」——100% Go + `mygo` 原生 GPU 渲染的实时视觉桌面导师与可控 Computer Use 伴侣：看屏幕、用语音实时讲解、在屏幕上画可点击穿透的标注，默认只读，写入能力全部锁在独立审批进程与 fail-closed 安全门之后。

## 1. 硬探针数据（`node scripts/audit_repo.mjs web-casa/divemakeup`）

| 指标 | 值 |
| :--- | :--- |
| Stars / Forks / Open Issues | 766 / 45 / 1 |
| 建仓时长 / 日均星速 | 1.9 天 / 403.2 |
| 文件总数 / 源码文件 | 539 / 357 |
| 源码占比 | 0.68（Go 4.32 MB + Shell 76 KB + Python 71 KB 等） |
| 源码体积 | 4,511,503 B（Go 4,323,453 B） |
| 测试 / Manifest | `hasTests: true`（140 个 `_test.go`，共 1,348,053 B）/ `go.mod`、`Makefile`、`qa/midscene/package.json` |
| Skill / 规则文件 | `AGENTS.md`（5.9 KB，安全隔离门与不变量） |
| License | `LICENSE` 为 Apache-2.0（GitHub 探测器标 `NOASSERTION`，已读文件头核实） |
| redFlags | 空 |

贡献者：`yeagoo` 35 次、`Beey1234567` 3 次；共 38 次提交（1.9 天），持续高频更新。GitHub Releases：`v0.5.1`（2026-12-18）等版本，每版 15 个资产（macOS dmg/`app.tar.gz`、Linux deb/rpm preview、Windows 安装包与校验文件）。

## 2. 核心源码与安全设计抽读

**核实为真的部分**
- **隔离门写进可执行规则**：`AGENTS.md` 要求 M1 只读内核包（`domain/dsl/ports/decision/control/config/media/engine/adapters/realtime/ipc/...`）零 `mygo` 依赖；默认 `./cmd/dive` **禁止链接** `internal/broker`、`platform/takeover`、`internal/input`、`internal/executor`、`internal/store`、`internal/mcpserver`、`internal/launcher` 与 `modernc.org/sqlite`，所有写操作走独立 `cmd/dive-approval` 进程；`internal/platform/observe` 与 `internal/privacy` 用 AST Gate 2b 锁死“零 OS 写/焦点注入符号”，纯 Go 核心用 Gate 2c 禁止 `os/exec`、`unsafe`、`syscall`、`purego`、`golang.org/x/sys`。
- **隐私管线默认 fail-closed**（`internal/privacy/pipeline.go`）：零值 `ShareMode` 即拒绝外发（`ErrShareDisabled`）；前台为密码管理器/安全输入框/敏感系统弹窗时直接阻断（`ErrCaptureBlockedSensitive`）；自身 overlay 像素漏入截屏会被判 `ErrSelfPollutedCapture`；自身窗口排除未验证时拒绝使用回退掩码之后的帧（`ErrExclusionFailed`）；单屏 64M 像素、总 100M 像素硬上限，超字节预算先自适应降质再同步降分辨率，仍超即 `ErrEncodedSizeExceeded`。
- **Tutor 引擎是单状态机**（`internal/engine/tutor/engine.go`，65.9 KB）：冻结 `SessionPolicy`、`StopCoordinator`、`SessionBudget`、`SentFrameRegistry`、不可信标注校验与逐屏 overlay 投影；错误类型把边界写死——`ErrTurnInProgress`（必须先中断上一轮）、`ErrSelfPollutedObservation`、`ErrSensitiveObservation`、`ErrExclusionUnverified`、`ErrStaleTurnEpoch`（来源/纪元不符）、`ErrProviderMismatch`（提供方与冻结策略不一致即拒绝）。
- **结构化 Issue 而非自由操作**（`internal/control/issues.go`）：17 种 M1 运行时问题码（权限/密钥/敏感窗/自污染/预算/热键等）配纯声明式 `IssueActionKind`；注释明确“纯核心控制层永不直接执行 OS 命令，执行只发生在 UI 层用户显式点击后的窄适配器”。
- **审批手势与并发不变量**：`cmd/dive-approval` 必须拦截已聚焦的 Enter/Space、窗口真正显示后才启动 350 ms 预武装计时、要求一次新的按下+抬起指针手势；`InputLedger` 每次所有权转移必须处理持久化失败与部分释放失败。
- **工程体量与测试**：`internal/ui/settings_models_v042.go` 130 KB、`session_core.go` 109 KB、`app.go` 95.5 KB；实时通道适配器覆盖 Gemini（83 KB + 69 KB 测试）、Qwen（59.9 KB + 54.7 KB 测试）、OpenAI、Doubao、Custom、Mock，均带 `fuzz_test.go`；`docs/adr/` 6 份决策记录（只读边界、M1.5 受控执行、统一 launcher/RoleUI IPC 等）。

**扣分点**：建仓仅 1.9 天，开发速度极快（多语言 README、2× Retina 截图矩阵），需观察长期维护与安全测试的独立审计；本轮不可能在 macOS 上编译/运行 Go 1.27.5 + 原生 GUI 实测；`qa/midscene` 只核对了目录与清单存在。

## 3. 四维打分

| 维度 | 得分 | 说明 |
| :--- | :---: | :--- |
| 震撼度与原创性 | 2.6 / 3 | 把“语音实时看屏 + 穿透点击标注”做成纯 Go 原生 30 MB 级跨平台工具，并用进程级隔离把“只读”变成结构约束而非口头承诺 |
| 源码真实性与工程质量 | 2.9 / 3 | 4.3 MB Go、140 个测试文件（1.35 MB）、6 份 ADR、多 provider fuzz 测试、15 资产发布矩阵，质量远超同类热点仓 |
| 可蒸馏与复用价值 | 1.8 / 2 | fail-closed 隐私管线、AST 依赖隔离门、独立审批进程 + 预武装手势、17 种结构化 Issue 都可直接搬进任何桌面 Agent |
| 信噪比与活跃度 | 1.7 / 2 | 文档克制清晰（8 语种略多）、无导流；1.9 天 38 次提交并连续发版 |
| **合计** | **9.0 / 10** | **PASS** |

## 4. 核心原理拆解

1. **只读是编译/链接期不变量**：默认二进制根本不链接输入注入与执行器包，再由 AST 脚本对每个发布目标检查依赖图；这样“默认安全”不依赖运行时 if。
2. **外发像素前有四道闸**：敏感窗检测（密码管理器/安全输入）→ 自身 overlay 自污染检测 → 自身窗口排除验证 → 像素/字节预算控制；任何一步失败都 fail-closed 不出帧。
3. **写入能力与 UI 进程分家**：`cmd/dive-approval` 不导入模型 DSL/Overlay/ActionProposer；挑战 nonce 只存在于 `SafetyBroker`；用户必须在独立窗口读完内容并完成“预武装 + 新按下抬起”手势。
4. **不可信标注与冻结会话策略**：模型返回的标注需通过校验并逐屏投影；每轮带 provenance/epoch，策略冻结中途不可放宽，提供方身份必须与策略一致。

## 5. 结论与建议

- 本轮最值得关注的“开源 Skydive 替代品”，代码、测试、发布物与安全架构均实打实。适合作为桌面 Computer Use / 语音导师类项目的安全基线参考。
- 后续可复测项：在 macOS 14+/Windows 上真机跑 `go test -race ./...` 与 `./scripts/check_gates.sh`；审计 `qa/midscene` 与离线沙盒的真实隔离强度。

## 6. 已核实出处

- https://github.com/web-casa/divemakeup （核验日期 2026-12-19；Apache-2.0）
- 核对项：`README.md`、`AGENTS.md`、`LICENSE`、`go.mod`、`docs/adr/0002-m1-readonly-boundaries.md` 等 6 份 ADR、`internal/privacy/pipeline.go`、`internal/engine/tutor/engine.go`、`internal/control/issues.go`、`internal/broker/broker.go`、GitHub Releases `v0.5.1`、GitHub contributors/commits API
