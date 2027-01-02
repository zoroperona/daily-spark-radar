# 验真报告 · `GeorgeShah78/blender-benchmark-4-3`（2027-01-02）

- **赛道**：`gamedev-3d`
- **验真轨道**：Track A（仓库硬探针 + 文件/资源指纹核对）
- **结论**：**REJECTED**（**1.0 / 10**；伪商业软件安装器诱导簇「第 16 簇」同批次漏网续篇，单仓）
- **仓库**：https://github.com/GeorgeShah78/blender-benchmark-4-3 （NOASSERTION，2026-12-27 建仓）

## 1. 结论

**REJECTED，1.0 / 10。** 该仓冒充 “Blender Benchmark 4 3（Windows 10/11 CPU/GPU 渲染基准工具）”，与 2026-12-31 端掉的「第 16 簇」（8 仓，2026-12-27 00:26–00:56 UTC 批量建仓）同一模板：无任何可构建源码（6 个约 0.9–1.4 KB 的诱饵 Rust 文件放在 `files/`，无 `Cargo.toml`、无 `main`、无构建入口）、虚构访谈式 README、按钮指向 GitHub Pages（`https://georgeshah78.github.io/blender-benchmark-4-3/`）、提交信息清一色 `Update install command`。**未访问 Pages、未下载或执行任何安装器。**

## 2. 确定性探针

`node scripts/audit_repo.mjs GeorgeShah78/blender-benchmark-4-3`：

- 248★ / **0 fork** / 0 open issues，6 天，NOASSERTION，`hasTests: false`，`redFlags` 空（模板刻意避开空壳规则）；13 文件 / 6 常规源码（0.46）/ **6,862 B** Rust；`has_pages: true`，homepage 指向 `georgeshah78.github.io/blender-benchmark-4-3/`。
- 文件清单（13）：`README.md` 4,034 B、`CHANGELOG.md` 219 B、`LICENSE` 724 B、`assets/Click-dark.svg` **268,654 B**、`assets/Click-light.svg` **268,654 B**、`assets/cover.png` 723,741 B、`docs/index.html` 28,271 B、`files/{logger,config,telemetry,errors,installer,paths}.rs`（877–1,401 B，合计 6,862 B）。
- 指纹比对（与第 16 簇）：`Click-dark.svg` / `Click-light.svg` 均为 **268,654 B**，与第 16 簇及 2027-01-01 `blender-3-video-editor` 逐字节同尺寸；README 为虚构访谈（`The user / Opening question / On the workflow / Hot takes / Closing question`）+ 免责声明“Blender 是 Blender Foundation 商标”；诱饵 `files/installer.rs` 仅定义 `InstallManifest { product: "Blender Benchmark 4 3", version: "v4.7.24", arch: X64, payload_bytes: 69206016, signed: true }` 与 `install_dir()`/`verify_signature()`（`bytes.len() > 494`），无调用方。

## 3. 提交与发布信号

- 最近 10 次提交时间：2026-12-28T12:07Z、12-29T12:27Z、12-29T12:47Z、12-29T22:11Z、12-31T00:22Z、12-31T12:55Z、12-31T18:34Z、12-31T19:08Z、12-31T19:24Z、2027-01-01T00:26Z——信息全部为 `Update install command`，与第 16 簇（12-28T12:08–12:10Z、12-29T12:27–12:30Z、12-29T12:47–12:51Z、12-29T22:12–22:14Z、12-31T00:22–00:24Z）同刻同步。
- GitHub Releases API 本轮返回 `[]`（截至核验时无 Release）；落地页通过占位链接等待后续挂载。
- 0 fork / 0 issue / 单仓 248★ 与该模板历史一致；Blender 为 Blender Foundation 商标，本仓与官方无关。

## 4. 处置

- 不进入 `radar/` 主库；归档至 `benchmarks/rejected.md` 与 `benchmarks/leaderboard.md`。
- **提醒**：请只从 Blender 官方渠道获取软件；不要访问该仓 Pages、不要下载或运行任何安装包/脚本。

## 5. 出处（仅作证据留档）

- https://github.com/GeorgeShah78/blender-benchmark-4-3 （核验日期 2027-01-02；NOASSERTION）
- 完整报告：[benchmarks/reports/2027-01-02-blender-benchmark-4-3.md](2027-01-02-blender-benchmark-4-3.md)
