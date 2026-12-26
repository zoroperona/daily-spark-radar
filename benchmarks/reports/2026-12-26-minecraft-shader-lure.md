# 验真报告 · `PursuerKnight/minecraft-shader-pack-resource-pack`（2026-12-26）

- **赛道**：`gamedev-3d`
- **验真轨道**：Track A（确定性探针 + 仓库文件树 + README/工作流取证）
- **结论**：**REJECTED**，总分 **1.0 / 10**
- **仓库**：https://github.com/PursuerKnight/minecraft-shader-pack-resource-pack （MIT；宣称「2026 portable x64 package」）
- **未访问其下载站、未下载、未执行任何文件。**

## 1. 取证事实

- 探针：66★ / 0 fork / 0 issue，2.4 天（2026-12-23T16:24:50Z 建仓，2026-12-25T21:52:12Z 推送），10 文件 / **0 源码** / 4 文档（代码占比 **0**），**代码 0 B**，`hasTests: false`，命中 `redFlags: ["no-source-code-files-possible-ppt-repo", "tiny-codebase-under-1kb"]`。
- 文件树仅 9 个文件：`README.md`（9,036 B）、`LICENSE`（1,070 B）、`CONTRIBUTING.md`（125 B）、`media/icon.svg`（150,641 B）、`files/.gitkeep`（1 B）、`.nojekyll`、`robots.txt`、`.github/bntzvGcCPqEIN`（471 B）、`.github/workflows/stamp-update.yml`（3,117 B）——**没有任何着色器、资源包或可执行代码**。
- README 通篇是「✨ Desktop-oriented portable package」「Profile-based runtime options」等模板话术，核心是 **Direct download 外链 `https://riftex.cc/r/minecraft-shader-pack-resource-pack`**，并引导「star the repository so updates stay visible」；文件名与描述借用 Minecraft Shader Pack 名号，但仓内 `files/` 为空目录。
- **伪造活跃度**：`.github/workflows/stamp-update.yml` 名为 `stamp update — ontm`，job 名随机字符串，每次随机等待 0–30 秒后从 50 个动词里随机拼两个词（`refactor refactor`、`parse release`、`validate compress`、`save analyze`、`optimize remove`…）作为提交信息，反复改写 `.github/bntzvGcCPqEIN` 里的随机行——用自动提交刷出「持续开发」假象；这与探针看到的近 5 次提交信息完全吻合。

## 2. 裁定

0 源码、0 字节代码、只有下载站外链与自动随机提交刷活跃度的空壳诱导仓。**REJECTED，1.0 / 10。**

**避坑要点**：仓内 `files/` 为空、README 只给第三方短链下载、`.github/workflows` 里用随机动词自动提交刷「最近更新」、0 fork/0 源码 → 典型引流/恶意软件诱导模板；不要访问 `riftex.cc` 或下载其「portable package」。

**出处**（仅作证据留档）：https://github.com/PursuerKnight/minecraft-shader-pack-resource-pack （核验日期 2026-12-26）
