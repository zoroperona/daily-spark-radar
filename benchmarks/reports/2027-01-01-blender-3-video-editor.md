# 验真报告 · `Stephaniel441/blender-3-video-editor`（2027-01-01）

- **赛道**：`gamedev-3d`
- **验真轨道**：Track A（仓库硬探针 + 文件/资源指纹核对）
- **结论**：**REJECTED**（**1.0 / 10**；伪商业软件安装器诱导簇「第 16 簇」同模板续篇，单仓）
- **仓库**：https://github.com/Stephaniel441/blender-3-video-editor （NOASSERTION，2026-12-27 建仓）

## 1. 结论

**REJECTED，1.0 / 10。** 该仓冒充 “Blender 3 Video Editor（Windows 10/11 时间线视频编辑器）”，实为与 2026-12-31 端掉的「伪商业软件安装器诱导簇第 16 簇」同一模板的单仓续篇：无任何可构建源码（7 个约 1 KB 的诱饵 Rust 文件放在 `files/`，无 `Cargo.toml`、无 `main`、无构建入口）、虚构访谈式 README、按钮指向 GitHub Pages（`https://stephaniel441.github.io/blender-3-video-editor/`）、提交信息清一色 `Update install command`。**未访问 Pages、未下载或执行任何安装器。**

## 2. 确定性探针

`node scripts/audit_repo.mjs Stephaniel441/blender-3-video-editor`：

- 155★ / **0 fork** / 0 open issues，5 天，NOASSERTION，`hasTests: false`，`redFlags` 空（模板刻意避开空壳规则）；14 文件 / 7 常规源码（0.50）/ **7,665 B** Rust；`has_pages: true`，homepage 指向 `stephaniel441.github.io/blender-3-video-editor/`。
- 文件清单（14）：`README.md` 3,918 B、`CHANGELOG.md` 220 B、`LICENSE` 724 B、`assets/Click-dark.svg` **268,654 B**、`assets/Click-light.svg` **268,654 B**、`assets/cover.png` **754,894 B**、`docs/index.html` **28,409 B**、`files/{cli,config,errors,installer,registry,telemetry,updater}.rs`（936–1,265 B，合计 7,665 B）。
- 指纹比对（与 2026-12-31 第 16 簇）：`Click-dark.svg` / `Click-light.svg` 均为 **268,654 B**（与第 16 簇逐字节同尺寸模板）；`docs/index.html` 为 28.4 KB 的 “Install Blender 3 Video Editor for Windows 10/11” 落地页（含 `releaseUrl`、`objects.githubusercontent.com` 占位）；README 为虚构访谈（`The user / Opening question / On the workflow / Hot takes / Closing question`）+ 免责声明“not affiliated with or endorsed by the Blender Foundation”。
- 诱饵代码：`files/installer.rs` 定义 `InstallManifest { product: "Blender 3 Video Editor", version: "v1.9.17", rd: X64, payload_bytes: 106954752, signed: true }` 与 `install_dir()`，但没有 `main`、没有依赖声明、没有任何实际安装逻辑调用方；其余 6 个 `files/*.rs` 同样是 30–40 行的结构体/枚举占位。

## 3. 提交与发布信号

- 最近 10 次提交时间：2026-12-28T12:09Z、12-29T12:29Z、12-29T12:49Z、12-29T22:12Z、12-31T00:23Z、12-31T12:55Z、12-31T16:22Z、12-31T19:08Z、12-31T19:24Z、2027-01-01T00:26Z——信息全部为 `Update install command`，与第 16 簇（12-28T12:08Z、12-29T12:27–12:51Z、12-29T22:12Z、12-31T00:22Z）同步节奏一致。
- GitHub Releases API 本轮返回 `[]`（截至核验时无 Release）；落地页通过占位链接等待后续挂载。
- 0 fork / 0 issue / 单仓 155★ 与该模板历史一致；Blender 为 Blender Foundation 商标，本仓与 Blender 官方无关。

## 4. 处置

- 不进入 `radar/` 主库；归档至 `benchmarks/rejected.md` 与 `benchmarks/leaderboard.md`。
- **提醒**：请只从 Blender 官方渠道获取软件；不要访问该仓 Pages、不要下载或运行任何安装包/脚本。

## 5. 出处（仅作证据留档）

- https://github.com/Stephaniel441/blender-3-video-editor （核验日期 2027-01-01；NOASSERTION）
- 完整报告：[benchmarks/reports/2027-01-01-blender-3-video-editor.md](2027-01-01-blender-3-video-editor.md)
