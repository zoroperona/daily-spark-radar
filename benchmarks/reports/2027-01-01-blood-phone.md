# 验真报告 · `lusor-ai/blood-phone`（2027-01-01）

- **赛道**：`agents-coding`
- **验真轨道**：Track A（仓库硬探针 + 源码抽读 + 本机实跑官方发行版与 MCP 握手）
- **结论**：**PASS**（四维 **8.8 / 10**）
- **仓库**：https://github.com/lusor-ai/blood-phone （MIT，2026-12-26 建仓）

## 1. 候选是什么

用新语言 **Blood** 从零写的手机控制 CLI + stdio MCP server：`blood-phone` 把 Android（固定 argv 调用本地 `adb`）、iOS 27+ 零 Xcode 伴生 helper、本地 vphone 虚拟机（Unix socket）、回环 WebDriverAgent 与 MCP 统一到一个单二进制里；主打 Linux x86_64 1.53 MiB（1,605,008 B）剥离体积、约 1 ms 冷启动、零第三方 Blood 包、零 `std.Unsafe`、零 C FFI；输出 Markdown 屏幕与“代际 `{ref, seq}`”快照引用，暴露 12 个 `phone_*` MCP 工具。

## 2. 确定性探针

`node scripts/audit_repo.mjs lusor-ai/blood-phone`：

- 409★（核验时 API 414★）/ 34 fork / 0 open issues，5.4 天，MIT，`redFlags` 空；72 文件 / 5 常规源码（0.07）/ 39 KB（Shell 21 KB、JS 11 KB、Rust 4 KB、TS 3.2 KB）——探针不识别 `.blood` 扩展名，故常规代码占比极低；实际 `src/` 下 **37 个 `.blood` 文件 / 28,466 行**，其中 15 个 `*_tests.blood`。
- 仓库结构：`src/`（`cli.blood` 129,732 B、`vphone.blood` 90,043 B、`apple_services.blood` 60,901 B、`apple_wire.blood` 57,245 B、`adb.blood` 53,548 B、`plist.blood` 47,276 B、`net_tcp_v6.blood` 41,673 B、`mcp.blood` 39,726 B、`session.blood` 34,475 B、`interact.blood` 35,045 B、`usbmuxd.blood` 19,104 B、`ios_native.blood` 32,388 B、`wda.blood` 32,437 B 等）、`skills/blood-phone/SKILL.md`、`bin/blood-phone.js`（npx 包装）、`install.sh`、`bench/`、`BENCHMARKS.md`、`WIRE_PROTOCOLS.md`；多语言 README（英/中/韩）。
- Releases：v0.4.0（2026-12-30T19:03Z）含 `blood-phone-darwin-arm64.tar.gz` 1,025,665 B、`blood-phone-linux-x64.tar.gz` 1,222,211 B、`SHA256SUMS.txt`；v0.3.0、v0.2.0 起连续发布。
- 贡献者与提交：1 位贡献者 `jethlo`，近 100 条内 15 次提交；核验时星标 414、watcher 14、topics 20 个。

## 3. 核心源码与 CI 抽读

- `src/session.blood`：`PersistedSession { id, platform, device, wda_url, vphone_sock, seq, snapshot, stopped }`，会话名从平台与设备标识派生并过滤为安全字符；快照带 `seq`，交互引用为 `e0..eN`（代际引用，避免旧 ref 误点）。
- `src/permission_guard_tests.blood`：显式测试 Android 前台 Activity 解析（`topResumedActivity=` / `mResumedActivity:` / 含 `$$Inner` 内部类 / 畸形输入）、权限弹窗分类（`com.google.android.permissioncontroller`、`packageinstaller`、厂商 `GrantPermissionsActivity` 等）与交互引擎“权限守卫”，保证 Agent 不会在系统权限弹窗上盲目点击。
- `.github/workflows/ci.yml`：shell/Node 包装语法检查（`bash -n`、`node --check`）、版本一致性（`package.json` / `server.json` / `package.blood` 三处版本必须一致）、**Blood 安全不变量**（`grep` 禁止 `std.Unsafe`、`extern`、`@unsafe` 出现在 `src/`，并检查 `package.blood`、`main.blood`、`mcp.blood`、`interact.blood`、`session.blood` 非空）。
- README 明确承认比较口径：Appium 对比只比安装体积与冷 `--version` 进程启动（621 ms vs 1.17 ms），不是点击延迟；Blood 0.0.22 为 pre-alpha。

## 4. 本机实跑（macOS arm64）

- 下载 v0.4.0 `blood-phone-darwin-arm64.tar.gz`（1,025,665 B）：`shasum -a 256` = `5cc2b6f7…`，与 Release `SHA256SUMS.txt` 一致；解压得 Mach-O arm64 可执行文件 **2,066,912 B**（README 的 1.53 MiB 是 Linux x86_64 口径）。
- `./blood-phone --version` → `blood-phone 0.4.0`；冷启动 25 次 `--version` 中位数 **2.01 ms**（最小 1.79、最大 3.02；README 宣称 Linux 1.17 ms）。
- `./blood-phone --help`：列出 `devices / doctor / snapshot(tree) / read / tap / long-tap / type / swipe / scroll / press / open / apps / screenshot / mcp / format` 15 个子命令与全局选项（`--device`、`--vphone-sock`、`--wda-url`、`--format`、`--json` 等）。
- `./blood-phone doctor --json`：`runtime` 检查为 ok（`blood-phone 0.4.0 (pure Blood native binary, zero Unsafe, zero Blood TLS)`）；本机无 `adb`；`usbmuxd` 可达并识别到一台已配对 iOS 27.3 设备但 `ready:false`（缺伴生 helper）；不会读写或改动任何设备。
- `./blood-phone devices --json`：`ok:true`，列出发现到的 iOS 设备（`driver: usbmuxd`, `ready:false`, 带 `recoveryHint` 提示安装伴生 helper）。
- `./blood-phone mcp`：stdio JSON-RPC 握手返回 `serverInfo: {name: blood-phone, version: 0.4.0}`；`tools/list` 返回 **12 个 `phone_*` 工具**（`phone_devices`、`phone_doctor`、`phone_snapshot`、…）。

## 5. 扣分点与未验证项

- 本机无 Blood `0.0.22` 工具链（未装 `blood`，GitHub 发行包 131 MB 受带宽限制），**未运行 `blood test`**；15 个 `*_tests.blood` 测试文件的存在与内容已核对，但测试结果未本地复现。
- 未做真实手机操作（`tap` / `snapshot` / `screenshot`）：iOS 27+ 需要伴生 `phone` helper（未安装），Android 需要 `adb`；`doctor` 因此返回未就绪。
- 对比数字（体积 93×、启动 500×）是作者在 Linux x86_64 上自跑，且启动口径仅 `--version`；本机 macOS 实测 2.01 ms 仍远小于 Appium 量级，但不等同点击/快照延迟。
- 单贡献者、5.4 天、0 issue，Release 下载量 4–34 次；Star 414 / fork 34 增长较快，需继续观察。
- 分项：震撼度与原创性 2.6/3、源码真实性与工程 2.6/3、可蒸馏与复用 1.9/2、信噪比与活跃度 1.7/2 = **8.8**。

## 6. 核心原理拆解

1. **纯 Blood 单二进制 + 零依赖**：不用 TLS/加密库与 C FFI（本地 adb 走固定 argv 子进程、iOS/Android 走本机 socket/回环），在保证安全边界的同时把体积压到 MB 级、冷启动压到 ms 级。
2. **给 Agent 的“读屏 → 引用 → 动作”闭环**：`snapshot/read` 输出 Markdown 屏幕与 `e0..eN` 引用 + 单调递增 `seq`，`tap <ref>` 按引用点击而不是脆弱的像素坐标；旧 seq 的引用失效，避免 Agent 在界面变化后点错。
3. **权限弹窗守卫**：交互层识别 Android 权限弹窗 / 前台 Activity，挡住越权点击，并要求改用显式 `--ref` 或让用户处理，防止自动化的“手滑同意”。
4. **一个二进制，多种传输**：adb、usbmuxd/伴生 helper、vphone Unix socket、回环 WDA 统一成 `devices` 发现接口，MCP 侧只暴露 12 个稳定工具；Agent 无需知道背后是 USB、Wi‑Fi、Tailscale 还是虚拟机。

## 7. 为我所用（Actionable Distillation）

- **最小试用**（本机已验证 CLI 与 MCP 协议）：
  ```bash
  # macOS arm64（本机已验证 --version / doctor / devices / mcp）
  npx -y blood-phone doctor
  npx -y blood-phone devices
  npx -y blood-phone mcp        # stdio JSON-RPC，12 个 phone_* 工具
  ```
  MCP 客户端注册：`{"mcpServers":{"blood-phone":{"command":"blood-phone","args":["mcp"]}}}`。
- **可直接抄的手机 Agent 读屏协议**：快照输出结构化文本 + 稳定引用 + 单调 `seq`；动作只接受 ref 或明确坐标；每次状态变化后 `seq` 递增让过期引用自动失效——任何“GUI/移动端 Agent”都该采用。
- **安全护栏模板**：把“危险界面”（系统权限弹窗、支付确认）做成可测试的纯函数分类器并配单元测试，在动作层阻断——比只在提示词里写“不要点权限弹窗”可靠。
- **小工具 MCP 化**：单二进制 + stdio MCP + 固定 12 个工具 + 1 个 Skill，是本地硬件/设备控制工具接入 Agent 的最低摩擦形态。

## 8. 出处

- https://github.com/lusor-ai/blood-phone （核验日期 2027-01-01；MIT）
- 关键文件：`src/{cli,mcp,session,vphone,adb,apple_wire,permission_guard_tests}.blood`、`.github/workflows/ci.yml`、`skills/blood-phone/SKILL.md`、`BENCHMARKS.md`
- 完整报告：[benchmarks/reports/2027-01-01-blood-phone.md](2027-01-01-blood-phone.md)
