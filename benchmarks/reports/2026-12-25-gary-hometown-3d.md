# 验真报告 · `garycaogan/gary-hometown-3d`（2026-12-25）

- **赛道**：`gamedev-3d`
- **验真轨道**：Track A（确定性探针 + X 推文原文/数据核验 + 核心场景/镜头/后期源码抽读 + 119 个 Python 文件语法编译校验；本机 Blender 4.5.9 低于项目要求的 5.2 LTS 且未下载 480 MB + 436 MB 外部素材，未本地渲染）
- **结论**：**PASS**，总分 **9.0 / 10**
- **仓库**：https://github.com/garycaogan/gary-hometown-3d （代码 MIT；场景文件/贴图/文档 CC BY 4.0）
- **定位**：一条 46 秒一镜到底的「江南老家」手机随手拍风格短片——老屋堂屋、灶间、小院、柿子树，全部是 Claude Opus 5.6 写 Python 在 Blender 里搭出并逐帧渲染的三维场景（约 5,000 个物体、1,380 帧），无任何图像/视频生成模型；仓库公开场景代码、镜头、量光数据、手机画质后期、声音与 9 台抢占式 T4 云渲染脚本。

## 1. 硬探针与公开信号

| 指标 | 值 |
| :--- | :--- |
| Stars / Forks / Open Issues | 194 / 24 / 0 |
| 建仓时长 / 最后推送 | 1.0 天（2026-12-24T06:06:07Z 建仓；06:08:14Z 推送） |
| 文件总数 / 源码 / 文档 | 181 / 125 / 39（代码占比 **0.69**） |
| 代码体积 | 1,917,936 B（Python 1,892,580 + C 15,270 + Shell 9,268 + Dockerfile 818） |
| 本地行数 | Python 共 **15,657 行 / 119 文件**：`mod_hall.py` 1,214、`mod_kitchen.py` 1,193、`mod_house_out.py` 1,050、`mod_yard.py` 1,006、`mod_horizon.py` 794、`mod_house_in.py` 467、`mod_tree.py` 378 等；`post/phone.py` 477、`audio/mix.py` 501、`camera_path.py` 生成 1,380 帧 |
| 资源清单 | `assets/ASSETS.csv` 56 条 Poly Haven CC0 贴图/模型/HDRI；Release v1.0：`laojia.blend` 873.8 MB（173 次下载）+ `scene-tex.zip` 435.8 MB（153 次下载） |
| 测试 | `hasTests: false`（无自动化测试/CI）；本机对 119 个 `.py` 跑 `py_compile` **119 / 119 通过** |
| 贡献者 | 1 位（`garycaogan` 2 次提交） |
| redFlags | 空 |

**X 推文核验**（`fetch_radar.mjs --verify-tweet`，api.fxtwitter.com，2026-12-25 拉取）：
- 作者：Gary曹淦（`@GaryAIytb`）；发布时间 2026-12-23T11:24:40Z；原文："这段不是实拍，也不是 AI 生成视频 / 整个江南老家，是 Opus 5.6 写代码在 Blender 里搭出来，再一帧一帧渲染的，没用生图和生视频模型。植物、贴图用了 CC0 免费素材，声音是真实录音 / 从开工到成片 7 个半小时，我第一次看到的时候真被吓到了"
- 互动：5,767 likes / 482 retweets / 376 replies / 3,472 bookmarks / 628,060 views。

## 2. 核心源码抽读与工程核验

- **`scene/assemble.py`**：总装入口按固定顺序加载 9 个模块（`house_in / house_out / hall / kitchen / ground / tree / yard / horizon / body`）；`camera()` 从 `scene/camera.json`（**1,380 帧 @30fps**）批量写入位置/四元数关键帧，线性插值；读 `post/focus.json` 做逐帧对焦距离与 f/6.5 景深；读 `post/shutter.json` 逐帧设 `motion_blur_shutter` 并叠加 **Cycles 滚动快门**（`rolling_shutter_type='TOP'`，读出 0.18 帧）；`settings()` 固定 Cycles GPU、OIDN 降噪、10 次最大反弹、自适应采样、persistent data。
- **`scene/lib/core.py`（217 行）**：统一坐标系（米，+X 东、+Y 北、+Z 上）与建模原语——`mesh_obj` / `from_bm` / `bevel`（倒角可挂磨损材质）/ `box`（可细分 + 噪声抖动）/ `lathe`（车削带 UV 与壁厚）/ `jitter` / `warp`；材质在 `lib/mats.py`，光照在 `lib/light.py`。
- **`scene/camera_path.py`**：把"人举手机走路拍"拆成可计算的物理过程——240 Hz 内部步进：PCHIP + 平滑的水平路径 → 视线 yaw/pitch 用 minjerk（先慢后快再慢）+ 到位 3.5° 过冲回摆 + 平滑；脚步状态机按速度调步长、转身过大强制换脚，生成 `steps.json` **57 步**；步频驱动身体上下起伏 / 左右摆 / 落脚冲击（7.5 Hz 阻尼振荡）；手部低频漂移 + 高频微颤用分形频带噪声叠加；roll 随转向角速度、坐→站过渡用 minjerk 调高度；输出每帧手机位姿、FOV、身体位置与落脚表。
- **`post/phone.py`（477 行）**：七个 CLI 子命令（`meter / frames / focus / still / encode / grab / look`），只依赖 numpy / OpenCV / OpenEXR；`post/params.json` 有 19 组可单独开关/调强度的参数。流程严格按手机 ISP 顺序：时域降噪 → 镜头畸变/暗角 → 眩光 → 曝光（AE 逐帧测光、出门过曝、进屋欠曝慢慢抬升）→ 传感器噪声（预生成 int8 噪声库按种子偏移翻转）→ 白平衡/色彩矩阵 → 降噪（自引导滤波 `self_guided` + 引导滤波 `guided`，保留边缘噪点圈）→ 局部色调（暗部随反差抬、保黑）→ 总曲线（PCHIP 档位→码值）→ 锐化白边 → 8-bit → 片码率压缩两遍。含 `Cam` 法线/四元数旋转把太阳投影到画面，`sun_measure` 在预期位置附近量太阳被树叶遮了多少。
- **`audio/`**（`mix.py` 501 行、`space.py` 267 行、`toolbox.py` 251 行）：34 段真实录音按镜头路线摆位，经房间/门洞传播到手机双麦，再过 AGC 与压缩。
- **`cloud/`**：`farm.py` / `watch.py` / `agent.py` / `render_task.py` / `worker.py`（Docker 镜像，T4 抢占式实例）与 `docs/云渲染.md`：先每 6 帧渲一张铺满全程查穿帮，再帧包队列补齐；被回收的机器未完帧自动回队；约 3 小时渲完 1,380 帧。
- **评审量化方法**：`review/真照片尺子.md` + `review/photo_stats.csv` + 4 个量图脚本（`ratio.py` / `hue.py` / `edge_ratio.py` / `stats.py`）——对 52 张真实八类场景照片量明暗/色相/暗部占比，据此把太阳强度 5.2→3.7、天光 ×2.3（不动镜头可见天空）、影暗从 4 档收窄到 0.7–1.8 档；`docs/我们做的调整.md` 完整记录五版迭代、盲测（12 帧混入真照片全部被 AI 认出，真人盲测未做）与"还没做好的"清单（腿脚像模型、耙子像黑蜘蛛、人影太僵、花被单不动等），并写明代码是 AI 赶工写的、单行很长。

**扣分点与保留意见**
- 本机 Blender 4.5.9 LTS 不满足 README 要求的 **Blender 5.2 LTS**；Poly Haven 素材（约 480 MB）与 Release 场景贴图（约 436 MB）未下载，`scene/tex/` 在源码仓中为空，**本轮未本地起 Blender 渲染**，未独立复现成片画面与盲测数字。
- 无自动化测试/CI；2 次提交、单作者、建仓 1 天；README 自承代码风格为 AI 赶工（超长行、中文注释），可读性一般；Windows 未验证。
- 场景搭建仍依赖 Poly Haven CC0 外部素材与自制贴图 Release；云渲染依赖外部云厂商与容器镜像构建流程。

## 3. 四维打分

| 维度 | 得分 | 说明 |
| :--- | :---: | :--- |
| 震撼度与原创性 | 2.9 / 3 | 全代码 5,000+ 物体江南老屋 + 46 秒一镜到底手机视角 + 对着 52 张真照片量光校准 + 手机 ISP 物理顺序降级 + 抢占式云渲染；"为了保证任何一帧独立可渲，先把布料模拟烘成网格"等工程取舍极硬核 |
| 源码真实性与工程质量 | 2.9 / 3 | 15,657 行 / 119 文件全部语法通过；场景 9 模块、镜头生成器、19 组后期参数、34 段录音混音、云渲染队列与运维脚本、量图工具与复盘文档形成完整闭环；扣分在无测试、AI 赶工风格 |
| 可蒸馏与复用价值 | 1.8 / 2 | "真照片量尺反推灯光"、"手持手机镜头程序化模型"、"手机 ISP 降级链"、"多机确定性帧（预烘布料）"、"先稀疏后补齐的抢占云渲染"与"盲测+公开缺陷清单"都可迁移到任何程序化影视/3D Demo |
| 信噪比与活跃度 | 1.4 / 2 | 文档坦诚到主动列出穿帮镜头与失败项，素材授权逐条登记；但单作者、1 天新仓、无测试、本机未复渲 |
| **合计** | **9.0 / 10** | **PASS** |

## 4. 核心原理拆解

1. **用真实照片当"尺子"反推灯光**：先派子任务找 52 张八类真实场景照片量出影子只比受光面暗 0.7–1.8 档、偏青；据此只改两个数（太阳 5.2→3.7、照明天光 ×2.3），影调立刻从"假"变"真"——量化参照比凭感觉调参有效得多。
2. **手机镜头是"人+手+机器"的合成运动**：走路路径、视线转身（minjerk + 过冲）、步频驱动的起伏摆晃、落脚冲击、手部低频漂移与高频颤动、转向侧倾分层生成，脚步状态机保证脚不乱滑；自动曝光像手机一样慢半拍，快门与 ISO 绑定形成室内拖影/室外冻结。
3. **把干净渲染按手机 ISP 顺序"弄脏"**：时域降噪→镜头→眩光→曝光→传感器噪声→白平衡/CCM→降噪（保边）→局部色调→曲线→锐化白边→压缩两遍；每一步有独立开关与参数，噪点大小/白边宽度/暗部深度对照 iPhone 与 Pixel 实拍素材校过数。
4. **确定性单帧 + 抢占式云渲染**：布料先算好存成网格，任何一帧单独渲结果一致；1,380 帧拆小包由 9 台抢占式 T4 动态领活，先 6 帧间隔粗查穿帮再补帧，被回收自动回队，3 小时出片。
5. **先做盲测再公开短板**：每轮把渲染帧混进真照片让未参与制作的 AI 辨认，真实记录"12/12 被认出"和露馅位置，并列出 8 条未做好项，作为后续迭代题目。

## 5. 为我所用（Actionable Distillation）

- **最小试用**（需 Blender 5.2 LTS、Python 3.10+、约 3 GB 磁盘；macOS / Linux 验证过）：
  ```bash
  python3 -m venv .venv && .venv/bin/pip install -r requirements.txt
  .venv/bin/python tools/ph.py need                  # 拉 Poly Haven CC0 素材（约 480 MB）
  # 解压 Release v1.0 的 scene-tex.zip 到仓库根目录
  ./bl preview --mods house_in,hall --cam 0,4.52,1.22 --look -0.03,3.65,0.98 --res 480x270 --spp 16 --out out/table.jpg
  ./bl shots --frames 60,720,960 --res 960x540 --spp 64 --out out/shots
  .venv/bin/python post/phone.py still in.exr out.jpg --ev +0.5
  ```
  只想看工程：下载 Release 的 `laojia.blend`（约 874 MB，贴图已打包），Blender 打开按小键盘 0 + 时间轴 1–1380 帧。
- **可直接搬的 5 个模式**：
  1. **参考素材量化尺**：做真实感之前，先收集真样本量出 3–5 个硬指标（阴影差档数、暗部占比、色偏），每次迭代只改能解释差距的参数。
  2. **手持镜头生成器**：位置 PCHIP + 视线 minjerk/过冲 + 步频起伏/侧摆/落脚冲击 + 频带噪声手颤 + 转向 roll，分层可调，输出逐帧四元数/FOV。
  3. **ISP 顺序的降质管线**：把"像手机拍的"拆成可开关的顺序滤波器栈，参数对齐真实机型样张。
  4. **确定性帧资产**：把耗时模拟（布料/流体）烘焙为静态网格，让任意帧可独立并行渲染，云上可抢占。
  5. **两阶段云渲染**：先稀疏关键帧全片检查穿帮，再密集补帧；生产前就设计好"机器被回收→任务自动回队"。

## 6. 已核实出处

- https://github.com/garycaogan/gary-hometown-3d （核验日期 2026-12-25；代码 MIT，场景文件/贴图/文档 CC BY 4.0；Release v1.0）
- X 原帖：https://x.com/GaryAIytb/status/2135698097284194445 （核验日期 2026-12-25；5,767 likes / 628,060 views）
- 核心源码与文档：`bl`、`scene/assemble.py`、`scene/lib/core.py`、`scene/camera_path.py`、`scene/mod_hall.py`、`scene/camera.json`、`post/phone.py`、`post/params.json`、`audio/mix.py`、`cloud/`、`review/真照片尺子.md`、`review/photo_stats.csv`、`docs/我们做的调整.md`、`assets/ASSETS.csv`
