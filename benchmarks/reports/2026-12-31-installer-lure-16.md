# 验真报告 · 伪商业软件安装器诱导簇「第 16 簇」（8 仓，2026-12-31）

- **赛道**：`gamedev-3d` + `hacks-tools`
- **验真轨道**：Track A（确定性探针 + 文件树/README/提交时间核对；未访问落地页、未下载、未执行任何文件）
- **结论**：**REJECTED**（**1.0 / 10**）
- **仓库**（均 2026-12-27 00:26–00:56 UTC 建仓，NOASSERTION，0 fork / 0 issue）：
  - `Michellemehta2005/unity-personal-2026`（136★，冒充 Unity Personal 2026 游戏引擎）
  - `Parkerjudith1991/clonebox-windows-2`（163★，冒充 Clonebox 沙盒）
  - `Patchonline/alfred-5-powerpack`（163★，冒充 Alfred 5 Powerpack）
  - `deniselopez1994/goanywhere-mft-pro`（161★，冒充 GoAnywhere MFT Pro）
  - `Sxie7240/foundry-modo-18-standalone`（156★，冒充 Foundry Modo 18）
  - `Sun-byte-south/quickmacros-pro`（151★，冒充 QuickMacros Pro）
  - `hill-kernel/reshade-for-cyberpunk2077`（141★，冒充 ReShade 预设/着色器包）
  - `appreddata33/drawio-pro-plugins`（137★，冒充 draw.io Pro 插件）

## 1. 是什么

八个仓库分别冒充 Windows 商业软件（游戏引擎、沙盒、启动器、MFT、3D 建模、宏工具、ReShade、draw.io），描述抄写真实产品简介；README 为 AI 生成的虚构用户访谈（`The user / Opening question / On the workflow / Hot takes / Closing question`）+ 居中封面图 + “Open reference page / 下载”按钮指向 `*.github.io/<repo>/`。

## 2. 同模板证据

- 探针（`node scripts/audit_repo.mjs <repo>`）：8 仓均为 4.1 天、NOASSERTION、`hasTests: false`、0 fork、0 issue、12–14 文件、5–7 个“源码”共 5.3–7.3 KB Rust；无 `Cargo.toml`、无 `main`、无构建入口；探针 `redFlags` 空（因有 .rs 与 README）。
- **字节级同构指纹**（抽 4 仓文件树核对）：
  - `assets/Click-dark.svg` 与 `assets/Click-light.svg` 各 **268,654 B**（与「第 15 簇」同尺寸）；
  - `assets/cover.png` 753,553–767,406 B；`docs/index.html` 34,593–34,876 B；`CHANGELOG.md` 216–223 B；`LICENSE` 724 B；`README.md` 3,868–4,109 B；
  - 同一套诱饵 Rust 模块（`cli.rs` / `errors.rs` / `installer.rs` / `logger.rs` / `registry.rs` / `paths.rs` / `updater.rs` / `version.rs` / `config.rs` / `telemetry.rs`），每个 690–1,416 B，只有结构体/常量/注释。
- **同步投放**：8 仓的提交时间完全同刻——2026-12-28T12:08–12:10Z、12-29T12:27–12:30Z、12-29T12:47–12:51Z、12-29T22:12–22:14Z、12-31T00:22–00:24Z，提交信息清一色 `Update install command`（每轮 2–4 分钟推完全部 8 仓）。
- 与 2026-12-30 淘汰的「第 15 簇」（3 仓：godot-engine-mono-3-5 / defold-pro-latest / scummvm-2-10）及 `ampstaffbarrow83/panda3d-game-engine` 为同一模板延续。

## 3. 结论

- 冒充商业软件 + 虚构访谈 README + `github.io` 安装器导流 + 极小诱饵 Rust 文件 + 同步 `Update install command` 投放 → **REJECTED 1.0**（8 仓合并为 1 条记录）。
- 未访问其 github.io 页面、未下载或执行任何安装器。请只从官方渠道获取 Unity / Alfred / Modo / ReShade 等软件。

## 4. 出处（仅作证据留档，不建议访问）

- https://github.com/Michellemehta2005/unity-personal-2026
- https://github.com/Parkerjudith1991/clonebox-windows-2
- https://github.com/Patchonline/alfred-5-powerpack
- https://github.com/deniselopez1994/goanywhere-mft-pro
- https://github.com/Sxie7240/foundry-modo-18-standalone
- https://github.com/Sun-byte-south/quickmacros-pro
- https://github.com/hill-kernel/reshade-for-cyberpunk2077
- https://github.com/appreddata33/drawio-pro-plugins
- 完整报告：[benchmarks/reports/2026-12-31-installer-lure-16.md](2026-12-31-installer-lure-16.md)
