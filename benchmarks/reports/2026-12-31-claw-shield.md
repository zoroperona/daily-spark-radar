# 验真报告 · `elsyegvirre/claw-shield`（2026-12-31）

- **赛道**：`hacks-tools`
- **验真轨道**：Track A（确定性探针 + 文件树/README/Release 资产核对；未下载、未执行任何安装包或脚本）
- **结论**：**REJECTED**（四维 **1.0 / 10**）
- **仓库**：https://github.com/elsyegvirre/claw-shield （MIT，2026-12-29 建仓）

## 1. 候选是什么

README 自称 “AgentGuard —— Zero-trust firewall & sandbox for local AI agents”：拦截 `rm -rf`、脱敏 `.env`、命令审批、文件系统快照回滚，“Written in Rust with native Windows/Linux/macOS binaries — adds <2ms overhead”。

## 2. 确定性探针与证据

`node scripts/audit_repo.mjs elsyegvirre/claw-shield`：

- 162★ / 0 fork / 0 issue，1.7 天，MIT，`hasTests: false`；**2 个文件 / 0 个源码文件（占比 0）/ 0 KB 源码**；`redFlags: ["no-source-code-files-possible-ppt-repo", "very-low-code-ratio-possible-list-or-hype", "tiny-codebase-under-1kb"]`。
- 仓库只有 `README.md`（2,642 B）与 `LICENSE`（1,068 B）；4 次提交（`Initial commit` → `Revise README for AgentGuard with new features` → `Update README.md` → `Add MIT License`），**没有任何 Rust 代码、构建文件或测试**。
- README 特征：徽章链接写的是 `https://shields.io` 占位；Demo 段落留着模板文字 “*(Insert a 5–7 second GIF here…)*”；安装方式为 PowerShell 一行 `irm https://github.com | iex` 与下载 `AgentGuard-Setup-x64.msi`；配置示例 `guard.yaml` 完整但无对应程序。
- Release `v1.0.0` 资产：`AgentGuard-Setup-x64.msi`（138,240 B）与 `install.ps1`（47,305 B）。

## 3. 结论

- 0 源码 + 宣称 Rust 二进制 + 直接执行远程脚本/MSI 的安装诱导 → **REJECTED 1.0**；其 Release 两个资产字节数与次日 `garden-36/cyberpulse-cli` 完全相同，属同一投放模板。
- 未下载、未执行任何资产。

## 4. 出处（仅作证据留档，不建议访问）

- https://github.com/elsyegvirre/claw-shield （核验日期 2026-12-31）
- 完整报告：[benchmarks/reports/2026-12-31-claw-shield.md](2026-12-31-claw-shield.md)
