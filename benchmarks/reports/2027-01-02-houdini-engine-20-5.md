# 验真报告 · `pratama-lan31/houdini-engine-20-5`（2027-01-02）

- **赛道**：`gamedev-3d`
- **验真轨道**：Track A（仓库硬探针 + 文件/资源指纹核对）
- **结论**：**REJECTED**（**1.0 / 10**；伪商业软件安装器诱导簇「第 16 簇」同批次漏网续篇，单仓）
- **仓库**：https://github.com/pratama-lan31/houdini-engine-20-5 （NOASSERTION，2026-12-27 建仓）

## 1. 结论

**REJECTED，1.0 / 10。** 该仓冒充 “Houdini Engine 20.5（Windows 10/11 程序化资产插件）”，与 2026-12-31 端掉的「第 16 簇」同一模板：无任何可构建源码（7 个约 0.7–1.4 KB 的诱饵 Rust 文件放在 `files/`，无 `Cargo.toml`、无 `main`、无构建入口）、虚构访谈式 README、按钮指向 GitHub Pages（`https://pratama-lan31.github.io/houdini-engine-20-5/`）、提交信息清一色 `Update install command`。**未访问 Pages、未下载或执行任何安装器。**

## 2. 确定性探针

`node scripts/audit_repo.mjs pratama-lan31/houdini-engine-20-5`：

- 242★ / **0 fork** / 0 open issues，6 天，NOASSERTION，`hasTests: false`，`redFlags` 空；14 文件 / 7 常规源码（0.50）/ **7,461 B** Rust；`has_pages: true`，homepage 指向 `pratama-lan31.github.io/houdini-engine-20-5/`。
- 文件清单（14）：`README.md` 3,563 B、`CHANGELOG.md` 217 B、`LICENSE` 724 B、`assets/Click-dark.svg` **268,654 B**、`assets/Click-light.svg` **268,654 B**、`assets/cover.png` 728,020 B、`docs/index.html` 28,435 B、`files/{logger,config,errors,cli,registry,paths,version}.rs`（701–1,395 B，合计 7,461 B）。
- 指纹比对（与第 16 簇）：`Click-dark.svg` / `Click-light.svg` 均为 **268,654 B**，与第 16 簇及 2027-01-01 `blender-3-video-editor` 逐字节同尺寸；README 为虚构访谈（`The user / Opening question / On the workflow / Hot takes / Closing question`）；诱饵 `files/cli.rs` 仅解析 `--version/--help/install/repair/uninstall` 并打印帮助文本，无安装逻辑。

## 3. 提交与发布信号

- 最近 10 次提交时间：2026-12-28T12:11Z、12-29T12:34Z、12-29T12:52Z、12-29T22:16Z、12-31T00:24Z、12-31T12:57Z、12-31T16:24Z、12-31T19:08Z、12-31T19:25Z、2027-01-01T00:27Z——信息全部为 `Update install command`，与第 16 簇同刻同步。
- GitHub Releases API 本轮返回 `[]`（截至核验时无 Release）。
- 0 fork / 0 issue / 单仓 242★ 与该模板历史一致；Houdini 为 SideFX 商标，本仓与官方无关。

## 4. 处置

- 不进入 `radar/` 主库；归档至 `benchmarks/rejected.md` 与 `benchmarks/leaderboard.md`。
- **提醒**：请只从 SideFX 官方渠道获取 Houdini / Houdini Engine；不要访问该仓 Pages、不要下载或运行任何安装包/脚本。

## 5. 出处（仅作证据留档）

- https://github.com/pratama-lan31/houdini-engine-20-5 （核验日期 2027-01-02；NOASSERTION）
- 完整报告：[benchmarks/reports/2027-01-02-houdini-engine-20-5.md](2027-01-02-houdini-engine-20-5.md)
