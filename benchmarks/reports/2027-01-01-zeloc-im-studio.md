# 验真报告 · `Zeloc-Studio/Zeloc-IM-Studio`（2027-01-01）

- **赛道**：`hacks-tools`
- **验真轨道**：Track A（仓库硬探针 + 源码抽读 + 本机跑官方 npm test 检查脚本）
- **结论**：**WATCHLIST**（四维 **7.7 / 10**）
- **仓库**：https://github.com/Zeloc-Studio/Zeloc-IM-Studio （MPL-2.0，2026-12-27 建仓）

## 1. 候选是什么

开源通用仪器控制与自动化测试平台「载流子 · 仪器与测量工作台」（`labdeck` 0.5.13）：跨品牌统一面板（万用表 DMM6500、可编程电源 2231A-30-3、数字示波器 SDS1204X HD、信号源 SDG1062X Plus 等），同一页看多台仪器读数/波形；拖拽节点搭建实验工作流（IV 曲线、波特图等）；无仪器可开「模拟环境」试跑；Windows 桌面端内置本机 AI 接入（MCP / CLI / Skill，授权最长 24 小时，期间同账户本地程序也能调用）；内置 2,806 个型号/别名、119 个系列的仪器命令库；插件 SDK；并附部分派生库的 LGPL 源码。

## 2. 确定性探针

`node scripts/audit_repo.mjs Zeloc-Studio/Zeloc-IM-Studio`：

- 126★ / 3 fork / 1 open issue，5 天，MPL-2.0，`redFlags` 空（探针 `hasTests: false` 属口径问题——测试在 `scripts/check-*.mjs` 与 `engine/test_*.py`）；669 文件 / 471 源码（0.70）/ 4.37 MB（TypeScript 2.60 MB、JavaScript 691 KB、Python 581 KB、CSS 251 KB、Rust 162 KB、C# 61 KB）。
- 仓库树 702 条目：`src/` 389（191 `.ts` + 104 `.tsx`）、`scripts/` 108 个 `.mjs`、`engine/` 73 个 Python、`src-tauri/` 37 个 Rust 文件、`docs/` 35、`licenses/` 29、`lgpl-source/` 10、`sdk/`、`server/`。
- 代码体量：`src/` 下 `.ts`/`.tsx` **43,415 行**；`src-tauri/` `.rs` **4,594 行**；`scripts/check-regressions.mjs` 单文件 144 KB。
- Releases：v0.5.13（2026-12-30）含 Windows x64 安装器 `Zeloc-IM-Studio_0.5.13_x64-setup.exe` 326,167,552 B（未签名，提供 SHA256SUMS.txt）、配套源码包 14,600,976 B；v0.5.12 同结构。
- 元信息：57 watchers / 1 issue；提交集中在 `Zeloc-Studio` 机构账号（12 次提交，核验前 5 天建仓）。

## 3. 核心源码与文档抽读

- `package.json`：`test` 脚本用 `node --test` 串起 80 余个自检脚本（面板录制、默认值、品牌、字体、工作流、适配器、插件 SDK、桌面通道、授权等），另有 `engine/test_*.py`。
- `scripts/check-regressions.mjs`：用 esbuild 现打一个入口，把 `src/analysis.ts`、`spectrum.ts`、`workflow*.ts`、`records.ts`、`terminal*Model.ts`、`scope*.ts` 等纯逻辑模块打进 node:test，做回归断言。
- README：明确风险——“本机自动接入期间，同一 Windows 账户下的其他本机程序也能执行已开放的操作，包括改变实机输出；只在可信环境下授权”；安装器未签名需校验 SHA-256；实机通讯与桌面 AI 接入需要 Windows x64 客户端。
- 文档覆盖快速入门、发布说明、桌面通道、驱动、插件 SDK、构建与分发；`lgpl-source/` 与 `THIRD_PARTY_NOTICES.txt` 470 KB 说明派生库来源（含 scopehal 相关部分）。

## 4. 本机实跑（macOS arm64，Node 22.19）

- `npm ci` 成功安装依赖（React 19、Tauri CLI、esbuild、vite、typescript、zod、MCP SDK 等）。
- `npm test` → **496 项测试：494 通过、1 跳过、1 失败**（约 8.8 s）；唯一失败为 `scripts/check-command-audit.mjs` 中 `spawnSync python3 EPIPE`（本机 Python 3.9 环境差异，脚本对比前端与 Python 的命令库键/模板识别/查询方向）。
- 未执行：Windows 桌面客户端（未签名 326 MB 安装器未下载运行）、`npm run dev` 网页模拟版未在浏览器里实际拖工作流、`engine/test_*.py` 未跑。

## 5. 为何只进观望

- 核心价值（真仪器连接、桌面端 AI 授权通道、工作流驱动实机）绑定 Windows x64 与真实硬件，本机无法端到端验证；本轮只跑通静态/纯逻辑检查脚本 494/496。
- 领域垂直（电子测量/自动化测试），对“通用黑科技”读者复用面窄；建仓 5 天、单一机构账号提交、1 个 open issue。
- 分项：震撼度与原创性 2.1/3、源码真实性与工程 2.6/3、可蒸馏与复用 1.6/2、信噪比与活跃度 1.4/2 = **7.7**。

## 6. 触发 PASS 的条件

- 在 Windows x64 上安装官方客户端（校验 SHA-256）并跑通模拟环境：IV 曲线 21 点、波特图扫频、工作流节点编辑、AI 通过 MCP/CLI 只读调用 `desktop_inspect`；
- 或出现第三方接入真实仪器（USB/LAN/GPIB）的成功报告与脱敏日志。

## 7. 出处

- https://github.com/Zeloc-Studio/Zeloc-IM-Studio （核验日期 2027-01-01；MPL-2.0）
- 关键文件：`package.json`、`scripts/check-regressions.mjs`、`scripts/check-command-audit.mjs`、`docs/RELEASE-0.5.13.md`、`README.md`、`engine/test_*.py`
- 完整报告：[benchmarks/reports/2027-01-01-zeloc-im-studio.md](2027-01-01-zeloc-im-studio.md)
