# 验真报告 · 伪游戏引擎/模拟器安装器诱导簇「第 15 簇」（3 仓，2026-12-30）

- **赛道**：`gamedev-3d`
- **验真轨道**：Track A（确定性探针 + 文件树/README/源码抽读；未访问落地页、未下载、未执行任何文件）
- **结论**：**REJECTED**（**1.0 / 10**）
- **仓库**：
  - `ShortServer1985/godot-engine-mono-3-5`（80★ / 0 fork / 0 issue，3 天，NOASSERTION）
  - `praveenlu1993/defold-pro-latest`（78★ / 0 fork / 0 issue，3 天，NOASSERTION）
  - `WorksTech9659/scummvm-2-10`（73★ / 0 fork / 0 issue，3 天，NOASSERTION）

## 1. 是什么

三个仓库分别冒充 Godot Engine Mono 3.5、Defold Pro、ScummVM 2.10，描述抄写真实项目简介（“C# scripting build of Godot”、“packages the Lua game engine's desktop tooling”、“game engine interpreter that runs classic point-and-click adventure games”），README 为伪造的“用户访谈/经验分享”长文，配醒目 “Grab the Installer” 按钮指向 `*.github.io` 页面。

## 2. 确定性探针与同模板证据

- 三仓均：**0 fork / 0 issue**；12–14 文件；5–7 个“源码”共 5–7 KB Rust；`hasTests: false`；探针 `redFlags` 空（因有 .rs 文件与 README）。
- **完全同构的模板指纹**：
  - `assets/Click-dark.svg` 与 `assets/Click-light.svg` 各 **268,654 B**（三仓字节数完全相同）；`assets/cover.png` 712–754 KB；`docs/index.html` 34,723–34,876 B；
  - 同一套诱饵 Rust 模块：`errors.rs` / `version.rs` / `installer.rs` / `registry.rs` / `logger.rs` / `paths.rs` 等，每个 **687–1,401 B**，只有结构体/常量/注释，**没有 `main`、没有 Cargo.toml、没有构建入口**；
  - 建仓时间集中在 2026-12-27 00:49–00:59 UTC（10 分钟内三个）。
- README 抽读（`ShortServer1985/godot-engine-mono-3-5`）：标题、徽章、“▶️ Grab the Installer” → `https://shortserver1985.github.io/godot-engine-mono-3-5/`，正文为虚构的开发者访谈问答（“The user / Opening question / Hot takes / Closing question”），与 2026-12-29 淘汰的 `ampstaffbarrow83/panda3d-game-engine` 同模板；`files/config.rs` 只是读 `%LOCALAPPDATA%` 下 `config.toml` 的 40 行样板。

## 3. 结论

- 与「第 12–14 簇」及昨日 `panda3d-game-engine` 同一指纹：冒充真实开源项目 + 虚构访谈 README + github.io 安装器导流 + 极小诱饵 Rust 文件 → **REJECTED 1.0**。
- 未访问其 github.io 页面、未下载或执行任何安装器。请只从官方渠道获取 Godot / Defold / ScummVM。

## 4. 出处（仅作证据留档，不建议访问）

- https://github.com/ShortServer1985/godot-engine-mono-3-5
- https://github.com/praveenlu1993/defold-pro-latest
- https://github.com/WorksTech9659/scummvm-2-10
- 完整报告：[benchmarks/reports/2026-12-30-engine-clone-lure-3.md](2026-12-30-engine-clone-lure-3.md)
