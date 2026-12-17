# 验真报告 · `TiElixir/blender-anything`（2026-12-17）

- **赛道**：`gamedev-3d`
- **验真轨道**：Track A（源码 + 求解器测试 + CI 核对；仓库同时是一个 Claude Code 插件式 Agent Skill，但核心价值是确定性 Python 求解器，不适用文本 A/B 盲测）
- **结论**：**PASS**，总分 **9.1 / 10**
- **仓库**：https://github.com/TiElixir/blender-anything （MIT）
- **定位**：给一段手机拍的房间/街角/院子视频，先求相机位姿与平面几何、按真实米制量出尺寸、再在 Blender 里重建、匹配曝光与灯光，并对每个物体标注“实测 / 估计 / 猜测”与误差厘米数。

## 1. 硬探针数据（`node scripts/audit_repo.mjs TiElixir/blender-anything`）

| 指标 | 值 |
| :--- | :--- |
| Stars / Forks | 257 / 19 |
| 建仓时长 / 日均星速 | 1.0 天 / 257.0 |
| 文件总数 / 源码文件 | 46 / 18 |
| 源码占比 | 0.39（其余为 SKILL.md、references、示例视频与 truth 数据） |
| 源码体积 | 150,649 B Python |
| 测试 / Manifest | `hasTests: true` / `requirements.txt`（numpy / scipy / pillow） |
| Skill 文件 | `skills/blender-anything/SKILL.md` |
| License | MIT |
| redFlags | 空 |

## 2. 源码抽读与工程核对

**`skills/blender-anything/scripts/solve_scene.py`（25.6 KB）——自写联合求解器，不是调现成 SfM**
- 相机模型：yaw/pitch/roll 世界姿态 + 焦距 f + 一阶径向畸变 k1，`project()` / `ray()` 共用；不依赖 OpenCV 或 COLMAP。
- 场景表示：`Surfaces` 把地面、竖墙（含斜墙）、水平面、斜屋顶统一成平面约束，房间轮廓由多边形角点给出；第一个竖直面被固定来消除规范自由度。
- 点表示：`Points` 把任意点投影到它所属的 1–3 个面上（“on 超过 3 个面”直接报错），边角不需要特判。
- 优化器：带分组的数值雅可比（`colour()` 图着色把互不共享残差的列合并，压缩求导次数）、Huber 型鲁棒代价 `2*(sqrt(1+r²)-1)`、自适应阻尼的 Levenberg–Marquardt；另有 `resect()` 多航向初值搜索、`repair()` 把与邻居不一致的相机/点摘出来重放。
- 关系约束：`relations` 支持已知距离（如门高 2.1 m）与 σ；`grids` 把地砖接缝当精确间距起点；每个结果带 `stderr` 标准误。

**`skills/blender-anything/scripts/scan.py`（44.4 KB）——LiDAR / 摄影测量扫描的读入与对齐**
- 手写 PLY（ASCII/二进制、含 list 面片）、OBJ、LAS 读取器，不引入重型点云依赖；`prepare / align / feed / cameras` 四个子命令分别做清理找墙、与解算结果比对偏差、用扫描距离给无已知尺寸的视频定尺、导入 RealityScan 相机。

**测试与示例**
- `tests/test_solver.py`：三个带真值的合成场景——Room（含一面斜墙、26 机位、手标误差 1.5 px、2% 错标、初值偏差半米/15°）、Street（地面 + 两面立面 + 斜屋顶 + 一个已知门高）、NoSurfaces（绕单个物体环拍）。断言覆盖“全部相机求解”“点中位误差 < 2 cm”“房间边长误差 ≤ 4 cm”“85% 的点落在自身 3σ 内”（误差声明诚实性）。
- `examples/night-room` 与 `examples/courtyard`：各带 `clip.mp4`、`scene.json`、`truth.json`（合成场景真值），`make_example.py` 可重生成；CI（`.github/workflows/test.yml`）在 Python 3.10 与 3.13 上装 ffmpeg 后跑 `unittest discover`。
- `SKILL.md`（9.1 KB）把流程写成 `frames → marks → solve → measure → build → light → compare` 闭环，并强制 `evidence(obj, 'measured'|'estimated'|'guessed', ...)` 证据表；还写了隐私边界（视频里有人的家：不出现人、替换可读屏幕/照片/车牌、未经要求不上传素材）。

**扣分点**：建仓 1 天、单作者 6 次提交；作者自述只在 Claude Code + Claude Opus 5.5 上试过；精度表来自脚本放标点、加入“人手级误差”的干净测试片，真实手机视频的模糊与遮挡泛化未知；本轮未安装 Blender 5 / ffmpeg 实跑端到端重建。
- 分项：震撼度与原创性 2.8/3、源码真实性 2.7/3、可蒸馏 1.9/2、信噪比与活跃度 1.7/2。

## 3. 核心原理拆解

1. **先量后建**：不直接让模型凭画面“猜尺寸”，而是先解相机与平面几何，得到带标准误的米制尺寸，再让脚本按数据建场景——同样的画面，人和模型目测都会偏，解出来的不会。
2. **用第二来源做证伪，而不是当答案**：扫地机器人 App 里的户型图、手机 LiDAR 扫描、RealityScan 点云都可以拿来交叉核对墙角和比例（“墙歪 19°，地图显示 18°”），但只作校验、不替代解算。
3. **证据分级进资产**：每个物体必须写清 measured / estimated / guessed 与误差；`measured` 只指求解器或三角化放下的，不是“看着像”。这让下游知道哪块能信。
4. **曝光先行再做颜色**：手机曝光逐帧漂移，先用 `fit_look.py` 拟合每帧曝光与镜头雾化，再谈灯光与材质色偏；否则调色是在拟合相机自动曝光。

## 4. 为我所用（Actionable Distillation）

- **最小试用**（需要 Blender 5、ffmpeg、Python 3.10+、`pip install numpy scipy pillow`）：
  ```bash
  git clone https://github.com/TiElixir/blender-anything && cd blender-anything
  python -m unittest discover tests -v
  # 在 Claude Code 中：
  # /plugin marketplace add TiElixir/blender-anything
  # /plugin install blender-anything@blender-anything
  # 然后：Rebuild examples/courtyard/clip.mp4 in Blender. The paving slabs are 80 by 50 cm.
  ```
- **可直接搬的“视频 → 带误差的 3D”四件套**：
  1. **统一平面约束 + 1–3 面归属**：把房间、立面、屋顶、地面都归约成平面，点只按所属面投影，一个求解器覆盖室内外与单体物体；
  2. **已知尺寸/网格间距当强约束**：地砖接缝、门高这类精确间距用关系项进最小二乘，比事后整体缩放稳；
  3. **标准误随结果输出**：每个坐标带 σ，验收看“点是否落在 3σ 内”，而不是只看平均残差；
  4. **证据标签写进产物**：`evidence(obj, level, reason, err_cm)` 是任何“AI 重建真实场景”类管线都该抄的诚实性机制。
- **Agent Skill 写法借鉴**：SKILL.md 把“什么时候不该用”（大面积植被/地形/水面/人群直接劝退）、每一步读什么报告字段（median miss、SCALE IS A GUESS、WEAK DEPTH）、以及隐私边界都写成可执行指令，属于高质量约束型 Skill。

## 5. 已核实出处

- https://github.com/TiElixir/blender-anything （核验日期 2026-12-17；MIT）
- 源码：`skills/blender-anything/scripts/solve_scene.py`、`skills/blender-anything/scripts/scan.py`、`skills/blender-anything/SKILL.md`
- 测试与数据：`tests/test_solver.py`、`tests/test_scan.py`、`examples/{night-room,courtyard}/{clip.mp4,scene.json,truth.json}`、`.github/workflows/test.yml`
