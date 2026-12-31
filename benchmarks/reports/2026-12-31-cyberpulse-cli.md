# 验真报告 · `garden-36/cyberpulse-cli`（2026-12-31）

- **赛道**：`hacks-tools`
- **验真轨道**：Track A（确定性探针 + 源码抽读 + Release 资产核对；未下载、未执行任何安装包或脚本）
- **结论**：**REJECTED**（四维 **1.5 / 10**）
- **仓库**：https://github.com/garden-36/cyberpulse-cli （MIT，2026-12-30 建仓）

## 1. 候选是什么

“⚡ Cyberpunk-styled AI & system automation CLI tool for developers”，README 主打 Windows MSI 安装包与 PowerShell 一行安装，并列出 VirusTotal 0/70、SHA-256、零遥测等“安全验证”徽章。

## 2. 确定性探针与证据

`node scripts/audit_repo.mjs garden-36/cyberpulse-cli`：

- 150★ / 0 fork / 0 issue，1 天，MIT，`hasTests: true`（测试文件 585 B）；12 文件 / 2 源码（0.17）/ **1,459 B Python**；`redFlags` 空（因有 .py 与测试文件）。
- 源码抽读 `src/main.py`（874 B，全文仅约 30 行）：用 `typer` + `rich` 定义两个命令——`scan` 打印 “CYBERPULSE v1.0.0 / Initializing module” 后 `time.sleep(0.05)` 跑 15 次假进度条，输出 “✔ Status: All systems operational.”；`pulse` 直接打印 “⚡ PULSE ACTIVE: Signal stable (12 ms).”——**纯装饰脚本，没有任何诊断/自动化逻辑**，却与 README 的 “AI & system automation / system diagnostics” 宣称不符。
- README 安装按钮/链接：`CyberPulse-Setup.msi`、`install.ps1`，以及 PowerShell `irm https://github.com | iex`；徽章图片链接为 `https://shields.io` 占位。
- Release `v1.0.0` 资产：`CyberPulse-Setup.msi`（138,240 B）与 `install.ps1`（47,305 B）——**与前一天 `elsyegvirre/claw-shield` 的 Release 两个资产字节数完全相同**，同一投放模板。
- 仓库另有 `.github/workflows/release.yml`、issue 模板、dependabot 等“像真项目”的样板文件。

## 3. 结论

- 假 CLI（1.4 KB 打印假状态）+ 模板化仓库门面 + MSI/`install.ps1` 安装诱导，且与 `claw-shield` 共享同尺寸发行资产 → **REJECTED 1.5**。
- 未下载、未执行任何资产。

## 4. 出处（仅作证据留档，不建议访问）

- https://github.com/garden-36/cyberpulse-cli （核验日期 2026-12-31）
- 完整报告：[benchmarks/reports/2026-12-31-cyberpulse-cli.md](2026-12-31-cyberpulse-cli.md)
