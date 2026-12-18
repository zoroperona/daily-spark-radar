# 验真报告 · `Prithvi-Web/cinematic-city-blender`（2026-12-18）

- **赛道**：`gamedev-3d`
- **验真轨道**：Track A（确定性探针 + 源码/技能脚本抽读 + 发布物与文档证据核对；仓库含 Claude Code Skill 与 15 章教程，但核心价值是完整可复现的程序化影视管线与测量工具，不适用文本 A/B 盲测）
- **结论**：**PASS**，总分 **8.8 / 10**
- **仓库**：https://github.com/Prithvi-Web/cinematic-city-blender （MIT）
- **定位**：10 秒 8K 曼哈顿航拍短片《Cinematic City》的全部源码、场景、Claude Code Skill 与 15 章教程——画面里没有下载任何模型/贴图，7,496,077 个三角形、5,454 个对象、1,311 个行人、150 辆车全部由代码生成；还在 MacBook Air M5 16 GB 上无风扇渲染完成。

## 1. 硬探针数据（`node scripts/audit_repo.mjs Prithvi-Web/cinematic-city-blender`）

| 指标 | 值 |
| :--- | :--- |
| Stars / Forks | 231 / 20 |
| 建仓时长 / 日均星速 | 1.8 天 / 128.3 |
| 文件总数 / 源码文件 | 217 / 100 |
| 源码占比 | 0.46（其余为 15 章教程、媒体对照图与技能文档） |
| 源码体积 | 1,162,937 B（Python 1.12 MB + Swift 25 KB + Shell 14 KB） |
| 测试 / Manifest | `hasTests: true`（`lib/textures.py` + `kit_test.py` + `lookdev_test.py` 等自检脚本）/ 无包管理 manifest（纯脚本工程） |
| Skill 文件 | `skill/cinematic-blender-shots/SKILL.md`（12.9 KB）+ `scripts/matchmove/*` + `templates/*` |
| License | MIT（品牌招牌全部虚构并自行绘制） |
| redFlags | 空 |

发布物：GitHub Release `v1.0` 带 `Cinematic_City_8K_24fps.mp4`（202.4 MB）、`Cinematic_City_4K_24fps.mp4`（100.5 MB）与 `Cinematic_City_Blender.zip`（1.28 GB）。贡献者 `Prithvi-Web` 5 次提交（1 次初始提交 + README/issue 模板/行为准则等文档补充）。

## 2. 源码抽读与工程核对

**程序化城市场景（`source/`，94 个文件，约 1.1 MB Python）**
- `source/lib/core.py`（16.9 KB）：numpy 网格构建器 `MB`——每个零件用 `box/cbox/beam/ibeam/angle/cyl` 等原语拼装，自动生成米制 UV、按部件随机数 `rnd` 属性（材质据此做颜色微差，避免“复读机感”）、倒角与面裁剪；`source/lib/textures.py`（23.6 KB）用 numpy 程序化生成 14 种表面贴图（砖、灰泥、沥青、锈等，约 50 秒）。
- 资产模块体量真实：`kit_roof.py` 129.1 KB（水塔木条/钢箍等屋顶 35 种道具）、`people.py` 87.7 KB（16 种行人变体 + 20 个步态相位 + 基于真实街网转向避让的 1,000+ 行人模拟，步幅与位移绑定避免滑步）、`street.py` 78.6 KB、`vehicles.py` 64.3 KB（交通流）、`backdrop.py` 62.9 KB、`r1/r2/tower` 与屋顶模块合计 ~250 KB、`signs.py` 25 KB（大屏逐字打字）、`traffic.py` 25.2 KB。
- 渲染后处理：`source/pipeline/atmos.py`（4.3 KB）用太阳阴影贴图驱动低分辨率体积网格做无噪声光束/雾；`comp.py`（7.7 KB）做调色合成；`fx/steam.py` + `steam_sim.py` 单独模拟蒸汽；`source/encode.sh` 负责编码交付。

**测量工具：`measure, do not guess` 落地成代码**
- `source/check.py`（4.6 KB）四个检查全是真的数值算法：`overlay` 半透明叠合灰盒与实拍帧对位；`ratio` 把两块区域从 sRGB 转线性光后算亮度比（第 3 章找太阳曝光/阴影比例）；`tiles` 把成片切成 1920×1080 瓦片供逐块目检（8K 缩略图会掩盖缺贴图）；`shimmer` 对 220 px 平静区域做 FFT 相位相关 + 高斯-牛顿仿射拟合，量化“镜头运动补偿后仍在抖”的残差并标出最差帧。
- `skill/cinematic-blender-shots/scripts/matchmove/`（9 个脚本，~38 KB）：`track.py` 特征跟踪 → `solve.py` 用**三次多项式相机轨迹**（每帧 6 自由度）+ 每点 3D 坐标做稀疏 `least_squares(lsmr)`，多镜头焦距（20/28/40/60/85 mm）多初值，按 Cauchy 型权重迭代降权，再以 8→0.8 px 阈值逐步剪除离群点；`lens.py` 专门处理“相机只平移不转动”导致焦距不可观测的情形；`level.py` 把地面水平/垂直标尺当约束（`--known` 与 `--tall` 分开，混用会得到 3 倍偏差）；`sun.py` 从人影推太阳方向；`rectify.py`/`pick.py`/`zoom.py` 做地面校正与立面定位。脚本自检并打印 `GOOD SOLVE` / `WEAK SOLVE` / `LENS NOT KNOWN`。
- `SKILL.md`（12.9 KB）把全部工作写成 10 个带硬门槛的 gate（解题 < 0.8 px、灰盒角点误差 < 5 px、亮部比 < 20%、模块 < 2 M 三角形且无 STUB、评审无 ≥3 级故障、运动草稿最大步进 < 1 等），附完整“常见故障 → 原因 → 修复”表与诚实报告规则。

**可复现性与诚实性证据**
- 仓库自带 `examples/village/`（新 Claude 仅凭 skill + 一句提示 31 分钟做出的雪村静帧：4,293,054 三角形、102 栋房、28,786 棵树、38 盏灯、42 人，并借此找出 13 处 skill 缺陷）与 `examples/harbour/`（23 分钟；盲测相机反解焦距 26.7 mm vs 真值 26.5 mm、高度 39.3 m vs 40.0 m、俯角 7.2° vs 7.2°，且诚实注明运行 Claude 曾见过真值文件，只有工具是盲的）。
- `docs/` 15 章约 270 KB：matchmove、光影测太阳、13 个建模 Agent 并行分工、细节堆叠、材质、行人车辆、蒸汽四次重做、雾与调色、逐瓦片评审、8K 过夜渲染、交付，以及 `14-mistakes.md`（含“场景搬家丢贴图，11 分钟后靠首帧全尺寸检查止损”的真实事故）。
- README 主动列出不足（陡坡砖墙在阳光下像胶合板、自行车不蹬踏、红绿灯不变、行人无面孔；只在 macOS + Blender 5.3.1 测试）。
- `media/` 47 个对照素材（成片帧、逐区放大图、evolution.jpg、matchmove_tracks.jpg、layers.jpg、mistake_missing_textures.jpg、8.8 MB 练习片段 `practice_clip.mp4` 等），`install.sh` 把 skill + 章节 + 图 + 源码库 + 示例装进 `~/.claude/skills/cinematic-blender-shots`。

**扣分点**：建仓 1.8 天、单作者 5 次提交；只在 macOS + Blender 5.3.1 验证（Windows 需直接开成品场景）；8K 成片（202 MB）与 1.28 GB 场景包本轮未下载逐帧核验，三角形数与渲染耗时采信 README/脚本输出；`source/assets/*.py` 中部分脚本由 21 个 Agent 并行写出，风格不完全统一。

## 3. 四维打分

| 维度 | 得分 | 说明 |
| :--- | :---: | :--- |
| 震撼度与原创性 | 2.8 / 3 | 零下载资产的 7.5 M 三角形 8K 程序化城市长镜头，加上真正可迁移的“视频 → 相机/太阳/尺度”测量工具与 Skill，硬核且独特 |
| 源码真实性与工程质量 | 2.6 / 3 | 1.1 MB 真实 Python 源码、数值检查脚本与可复现示例（且自报发现并修复 13 处 skill 缺陷）；扣分在单人快照、仅 macOS 实测、成品视频未本地复核 |
| 可蒸馏与复用价值 | 1.9 / 2 | matchmove 三次多项式相机求解 + `LENS NOT KNOWN` 判据、从人影测太阳、瓦片评审、FFT 抖动检测、灰盒先行闸门都可直接抄 |
| 信噪比与活跃度 | 1.5 / 2 | 教程与故障表信息密度极高、诚实列出瑕疵；建仓 1.8 天、单作者、20 fork |
| **合计** | **8.8 / 10** | **PASS** |

## 4. 核心原理拆解

1. **先对齐相机与太阳，再堆细节**：灰盒阶段就用实拍帧把相机轨迹、焦距、建筑体块和太阳方向定死（求解器报 `GOOD SOLVE` 且灰盒角点误差 < 5 px 才放行）；错误相机上的细节全浪费，正确相机上的细节自带真实感。
2. **一切皆独立零件 + 每件一个随机数**：每块木板、玻璃、桥墩都是独立几何并带 `rnd` 标量，材质节点读取它做轻微色差；重复件靠实例化。真实感来自“没有两件完全一样”，而不是贴图分辨率。
3. **光在后期补，不在渲染里算**：太阳阴影贴图驱动低分辨率体积网格做光束与雾，几秒一帧且无 Monte Carlo 噪声；调色只改 `look.json` 即可几秒重合成，不用重渲。
4. **用像素验收，不用预览验收**：每个闸门都对真实全尺寸输出切瓦片逐块看（缩略图会藏住丢贴图），并用数值脚本量化对位、亮比、抖动；评审-修复循环有明确停止条件（两轮后仍 ≥3 级故障即列出）。

## 5. 为我所用（Actionable Distillation）

- **最小试用**（Blender 5.3+、Python 3 + numpy/scipy/OpenImageIO + ffmpeg；macOS 实测）：
  ```bash
  git clone https://github.com/Prithvi-Web/cinematic-city-blender && cd cinematic-city-blender/source
  python3 -m pip install numpy scipy OpenImageIO
  python3 lib/textures.py
  ./assemble.sh cinematic_city.blend      # 约 45 秒重建整座城市
  # 安装 Skill：回到仓库根目录执行 ./install.sh，然后把一段实拍片段交给 Claude Code
  ```
- **可迁移的“视频测量三件套”**：
  1. **三次多项式相机路径 + 稀疏 LM**：平移/摇镜类实拍先验足够强，可用低阶多项式约束相机位姿并同时三角化特征点（`solve.py` 范式）；
  2. **焦距可观测性判据**：相机转角 < 4° 时焦距不可信，必须先由灭点/竖直线求焦距再固定 `--hold` 重解；地面长度用 `--known`、高度用 `--tall` 分开建模；
  3. **从人影反推太阳方向**：标注脚尖与影子尖端即可得方位/高度角，6 个人影可到 ±1°。
- **程序化视觉资产工程法**：灰盒先过闸门；零件化 + 每件随机数做微差；阴影贴图驱动的无噪声体积雾；`check.py` 式的瓦片评审与 FFT 抖动量化；写一份带停损条件的 review gate。
- **Agent Skill 范本**：SKILL.md 把“不要跳过任何 gate”、每个 gate 的通过数值、常见故障表、何时停止（同一模块 8 次预览或连续 2 次无进步）写成可执行流程，并规定最终必须如实列出已知缺陷。

## 6. 已核实出处

- https://github.com/Prithvi-Web/cinematic-city-blender （核验日期 2026-12-18；MIT）
- 发布：GitHub Release `v1.0`（8K/4K 成片 + 1.28 GB 场景包）
- 源码与文档抽读：`source/lib/core.py`、`source/lib/textures.py`、`source/assets/{people,blockout,...}.py`、`source/check.py`、`source/pipeline/{atmos,comp}.py`、`skill/cinematic-blender-shots/SKILL.md`、`skill/cinematic-blender-shots/scripts/matchmove/{solve,lens,level,sun,track}.py`、`docs/00–14`、`examples/{village,harbour}/README.md`、`install.sh`
