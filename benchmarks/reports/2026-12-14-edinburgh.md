# 验真报告 · `w1379/Edinburgh-Through-the-Lens`（2026-12-14）

- **赛道**：`gamedev-3d`
- **验真轨道**：Track A（仓库硬探针 + 核心源码抽读）
- **结论**：**PASS**，总分 **8.8 / 10**
- **仓库**：https://github.com/w1379/Edinburgh-Through-the-Lens （无 License 声明）
- **成片**：44 秒 / 1080p / 24 fps；14 张街景、14 段运镜与两个交互式全景共用同一街区几何。

## 1. 硬探针数据（`node scripts/audit_repo.mjs w1379/Edinburgh-Through-the-Lens`）

| 指标 | 值 |
| :--- | :--- |
| Stars / Forks | 113 / 14 |
| 建仓时长 / 日均星速 | 1.6 天 / 70.6 |
| 文件总数 / 源码 / 文档 | 308 / 254 / — |
| 源码占比 | **0.82** |
| 源码体积 | 2,229,649 B（Python 2,211,390 + HTML/C 18 KB） |
| 测试 / Manifest | `hasTests: true` / `requirements.txt` |
| Skill 合约 | `AGENTS.md` |
| License | **无**（`no-license`） |
| redFlags | `no-license` |

## 2. 源码抽读

**`src/stone.py`（7,653 B）**
- 文件头：`Coursed ashlar and snecked masonry, shaped voussoirs, battered block corners.`——按层砌筑的砂岩、乱砌石、楔形拱石、带斜切的转角石块。
- `battered()` 为每块石头生成独立的闭合壳：外轮廓按 `bevel` 随机内缩、正面深度微扰、背面按墙厚拉出体积；每个面单独赋 `tone` / `age` / UV，因此近景能看到真实石缝与风化差异，而不是一张平贴图。
- `stoneface()` 按多边形面积过滤碎面，超过 10 个顶点的复杂面直接走平面填充——这是为程序化立面做的几何简化。

**`src/weather.py`（5,960 B）**
- 文件头明确：`Architectural runoff maps. All channels are generated from openings and geometry. ... There are no photographic inputs in this module.`
- 红通道是雨水阴影里的煤烟、绿通道是潮湿窗台、蓝通道是金属氧化与修补痕迹；`runoff()` 从开口、窗台、落水管与基础高度生成水源，再做带阻尼的重力下渗，最后叠多尺度噪声与垂直流痕。
- 八个街区各有自己的 atlas 范围与像素密度（`cross`、`closes`、`civic`、`cockburn`、`market`、`mile`、`station`、`kirk`），说明它不是单张通用脏迹图，而是按真实街区分别烘焙。

**`src/choreography.py`（4,552 B）**
- 把 14 台相机、车轴/路缘接触、旗帜与行人全部烘焙进 Blender 时间线；注释写明“成片时间线不需要外部脚本或 Python 回调”。
- 相机用四元数关键帧并处理符号翻转（`quat.dot(last)<0` 时取反），`F–J` 镜头保留已有 gate/handles，只对新增段落做 padding——这是有真实剪辑约束的运镜，不是均匀插值。

**`tools/build.py`（3,702 B）**
- 30 多个街区部件（`street flights closes civic bronze cross west devil mile bridge kirk ...`）先串行生成共享地图/坡度缓存与桥梁网格，再并行构建其余街区。
- 每个街区构建后强制检查 `cache/<zone>.bin` 与 `cache/<zone>-weather.png` 是否存在，缺一个就退出——把“资源没烘完”挡在构建阶段。

**`docs/prompt.md`**
- 公开了完整创作提示词：要求从 Waverley Bridge 的真实机位出发，自行研究 Google Maps / Earth / Street View 与摄影作品，扩展成可探索街区；强调砂岩、风化、锈迹、煤烟、雨痕、湿地反射与阴天空气感。它不是“生成一张像参考图的静帧”，而是“建一个能继续往前走的空间”。

**保留意见**
- 仓库没有 License 文件；源码可读、可学习，直接商用需联系作者。
- 构建依赖 Blender 5.2 LTS + Python 3.12，README 示例为 Windows PowerShell；成片渲染使用 NVIDIA DLSS 5，本轮未在本地重跑完整构建。
- 数据来源为 OpenStreetMap 与 Scottish Public Sector LiDAR，材质/天空来自 Poly Haven，README 与 `THIRD_PARTY.md` 有署名。

## 3. 四维评分

| 维度 | 权重 | 得分 | 依据 |
| :--- | :---: | :---: | :--- |
| 震撼度与原创性 | 3 | **2.7** | 用真实街道与高程数据，在 Blender 里程序化重建可从桥头继续行走的老城；石材、风化、雨痕全部由几何生成 |
| 源码真实性与工程质量 | 3 | **2.8** | 2.2 MB Python / 254 源码文件；砌石、雨痕 atlas、运镜烘焙与构建校验都有真实实现 |
| 可蒸馏与复用价值 | 2 | **1.7** | “真实 GIS 数据 → 街区骨架 → 程序化材质 → 同一几何多产物”的管线可直接迁移到任何城市/建筑场景 |
| 信噪比与活跃度 | 2 | **1.6** | README、创作提示词、制作记录与署名齐全；但无 License，构建平台受限 |
| **合计** | 10 | **8.8** | **PASS** |

## 4. 归档去向

已写入 [radar/gamedev-3d.md](../../radar/gamedev-3d.md)，含完整「为我所用」蒸馏卡。
