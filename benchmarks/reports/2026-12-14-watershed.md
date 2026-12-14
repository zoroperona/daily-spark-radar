# 验真报告 · `Leonxlnx/watershed`（2026-12-14）

- **赛道**：`gamedev-3d`
- **验真轨道**：Track A（仓库硬探针 + 核心源码抽读）
- **结论**：**PASS**，总分 **9.0 / 10**
- **仓库**：https://github.com/Leonxlnx/watershed （无 License 声明）
- **成片**：40 秒 / 4K 60 fps / 八镜头，Release 提供 987 MB 4K 与 202 MB Full HD 版本。

## 1. 硬探针数据（`node scripts/audit_repo.mjs Leonxlnx/watershed`）

| 指标 | 值 |
| :--- | :--- |
| Stars / Forks | 177 / 23 |
| 建仓时长 / 日均星速 | 1.4 天 / 126.4 |
| 文件总数 / 源码 / 文档 | 447 / 348 / — |
| 源码占比 | **0.78** |
| 源码体积 | 1,407,843 B（Python 848,881 + GLSL 558,962） |
| 测试 / Manifest | `hasTests: true` / `requirements.txt` |
| License | **无**（`no-license`） |
| redFlags | `no-license` |

## 2. 源码抽读

**`src/world.py`（23,345 B）**
- 文件头直接声明 `Terrain synthesis and offscreen OpenGL renderer. No image or mesh assets.`，全片地形、水面、植被与天空都由代码生成。
- 四套场景配置用真实尺度：`alps (12288, 98304)`、`winter (768, 6144)`、`cove (768, 6144)`、`dusk (12288, 98304)`，每个带太阳方向与曝光。
- 自写 `#include` 解析器递归展开 GLSL；`Field` 采样、梯度、分层网格与固定随机种子（`413121`）都在源码里，不是把外部资源包拼起来。

**`src/grove.py`（23,595 B）**
- 自述负责 “Seeded scatter, species selection, fixed-per-shot levels of detail, and sunlight atlases.”；`lattice()` 在网格上抖动布点，`noise()` 用 256×256 LUT 做双线性采样，`grade()` 用坡度控制植被概率。
- 不同树种（fir / spruce / palm / rainforest / wrack / groundcover / snag）按海拔、坡向、河道距离筛选——这解释了成片里“同一片森林在不同镜头里保持同一批树”的连续性。

**`src/shots.py`（3,315 B）**
- 相机以米为单位、Z 轴向上，yaw 从正北起算；`Camera.system()` 输出 eye / right / up / dir / lens，并支持 `mirror=True` 的反射相机（湖面镜头直接复用同一套相机数学）。
- `lift_clock` 用 `CubicSpline` 单独控制升降节奏，注释写明“第一帧承接上一个海滩镜头的速度感，鸟群在第 1953 帧穿过画面边缘，太阳晚一拍越过”。

**`build.py`（4,625 B）**
- 生产计划 `takes.json` 驱动八镜头串行渲染，支持 `check / stills / pilot / frames / finish / gallery / all`。
- `check_takes()` 会逐镜头校验时间线连续、`start/end` 不重叠，并对 `takes/<name>/src` 下所有 `.py` 与 GLSL 计算 SHA-256，与 `takes.json` 里的 `revision` 比对——**成片快照一旦被改就拒绝构建**。

**`src/verify.py`（6,261 B）**
- 用 `ffprobe` 审计成片：帧率必须严格 60、分辨率 3840×2160、H.264 High / level 52、`yuv420p`、Rec.709 三项标签齐全、`color_range=tv`、正好 2400 帧、每个 `pts` 连续、所有剪辑点必须落在关键帧上、音频 AAC 48 kHz 双声道且时长误差 < 1 ms。
- 这把“看起来像 4K60”变成了可机器验证的交付契约。

**保留意见**
- 仓库没有 License 文件；源码可读、可学习，但直接复用需联系作者授权。
- 仅 1 次提交 `Render Watershed in eight procedural 3D flights`；完整渲染需要数小时与数十 GB 工作空间，本轮未端到端重渲。
- README 说明成片使用 Codex 辅助编写渲染器，但代码本身是可运行、可审计的程序化实现，不是 AI 生成视频。

## 3. 四维评分

| 维度 | 权重 | 得分 | 依据 |
| :--- | :---: | :---: | :--- |
| 震撼度与原创性 | 3 | **2.9** | 40 秒 4K60 航拍片完全由 Python + ModernGL + GLSL 生成，无贴图、无生成模型、无素材包；八镜头共享同一套水系、地形与植被 |
| 源码真实性与工程质量 | 3 | **2.8** | 348 个源码文件 / 1.4 MB；地形求解、植被散布、反射相机、生产快照哈希与成片审计链全部落地 |
| 可蒸馏与复用价值 | 2 | **1.8** | “程序化世界 + 生产快照 + 机器验收”三段式可直接迁移到任何确定性图形管线 |
| 信噪比与活跃度 | 2 | **1.5** | README 克制、信息密度高；但无 License、仅 1 次提交，复用与维护证据有限 |
| **合计** | 10 | **9.0** | **PASS** |

## 4. 归档去向

已写入 [radar/gamedev-3d.md](../../radar/gamedev-3d.md)，含完整「为我所用」蒸馏卡。
