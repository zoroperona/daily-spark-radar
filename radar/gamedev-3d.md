# 游戏开发 / 3D / 图形学与惊艳 Demo（经双轨验真 PASS）

仅收录经 **Track A 源码验真（总分 ≥ 8.0）** 或 **Track B 隔离 A/B 盲测（Δ ≥ +1.5）** 验证通过的游戏开发、图形学、3D 渲染、Shader 与高手感原型发现。

---

## 2026-12-12 · `egeozin/open-scenes` — 一张照片变成可交互的 60 fps WebGPU 世界，连灯光都能拖

**一句话震撼点**：它不是把照片贴到几个 3D 盒子上，而是**保留原图像素、在背后建一个度量正确的 3D 世界**——把每盏灯拆成线性 HDR 图层（全部 100% 时逐像素加回原图）、烘 4K normal/roughness/depth G-buffer，再在浏览器里实时叠加可移动的 2-bounce 光线、458 株 Cosserat 植物、70 万被 GPU 剔除的雪花、meshlet 流式几何与 60 Hz Navier-Stokes 烟流。

**验真结论**（Track A，四维 **9.1 / 10** → PASS）
- 确定性探针 `audit_repo.mjs`：383 文件 / 247 源码 / 代码占比 **0.64** / 7.85 MB 源码，`hasTests=true`，`AGENTS.md` + 完整 `wiki/`，MIT，`redFlags` 为空。
- 源码抽读 `web/rt_light.js`（65.7 KB / 1,416 行）：3,600 surfel 直接 PBR 辐照度 → 256 tile VPL 能量守恒压缩 → 半分辨率 32 条分层 SDF 阴影光线 + 时域累积 → 两遍 A-Trous 双边降噪 → 全分辨率 Oren-Nayar + GGX + clearcoat + 湿地面镜面 + 体积 god-ray。`rtTraceSdfShadow` 用 grazing-aware normal offset 与 `h < -0.06 m` 实体阈值消除斜墙体素阶梯伪影，是明确的工程判断。
- 抽读 `web/smoke_ns_webgpu.js`（27.7 KB / 628 行）：平流、压力投影、涡量约束、浮力、障碍物边界全在 GPU 上跑的 60 Hz 三维 NS 求解器。
- 工程佐证：`web/render_webgpu.js` 444 KB、`harness/stages/event_alley_garage.py` 163 KB、`tools/vgm-builder/cluster_dag.hpp` 129 KB；`AGENTS.md` 要求 `verify-live` / `smoke` / `judge` 在 headless Chrome WebGPU 里闭环验证。
- 分项：震撼度与原创性 2.9/3、源码真实性 2.9/3、可蒸馏 1.8/2、信噪比与活跃度 1.5/2。

**核心原理拆解**
1. **静态像素 + 度量 3D 背面**：原图负责“像”，MoGe-2 估深度/相机内参、Blender 拟合地面/墙/路缘负责“真”；新加的 3D 物体因此能正确遮挡、投影、反射，而不是浮在 2D 背景上。
2. **按灯拆 HDR 图层**：每盏灯分成 `base + wall + far + alley` 线性 HDR 层，全部 100% 时逐像素加回原图；于是“调暗某盏灯”不是滤镜，而是物理上正确的光照变化。
3. **G-buffer 让 SDF 软阴影成立**：4K normal/roughness/depth + RNT/Toksvig 抗锯齿，使新增点光源能对原图墙面产生方向正确的明暗与高光。
4. **surfel + VPL 的两跳 GI**：直接光在 3,600 个 surfel 上算，再压缩成 VPL 做第二跳彩色反弹；半分辨率 32 条 SDF 阴影光线 + 时域累积 + A-Trous 降噪，把“实时全局光照”压进 60 fps。

**为我所用（Actionable Distillation）**
- **最小试用**（Node 20+，需要 WebGPU 浏览器）：
  ```bash
  git clone https://github.com/egeozin/open-scenes.git && cd open-scenes
  npm run fetch-assets:quick   # 约 440 MB 预构建场景包
  npm run serve                # 打开 http://127.0.0.1:8731/
  ```
- **可直接迁移的“照片 → 实时 3D”四件套**：
  1. **静态 plate 不动**，只在背后建 metric proxy；
  2. **每盏灯拆线性 HDR 层**，保证 100% 时无损加回；
  3. **烘 normal/roughness/depth G-buffer**，让新光源能正确着色原图表面；
  4. **surfel 直接光 + VPL 第二跳 + 半分辨率 SDF 光线 + A-Trous**，这是实时 GI 的性价比组合。
- **软阴影细节**：`rtTraceSdfShadow` 的 `nOff = mix(.34, .20, ndl)` 与 `h = hRaw + .055` 是解决体素 SDF 斜墙自阴影的实用配方，可直接抄进任何 SDF 软阴影实现。
- **工程借鉴**：把 `verify-live` / `smoke` / `judge` 做成 harness 子命令，改 shader 后强制跑 headless 截图与“0 uncaptured error”，比人眼盯浏览器可靠得多。

**已核实出处**
- https://github.com/egeozin/open-scenes （核验日期 2026-12-12；MIT）
- 探针与源码抽读：`web/rt_light.js`、`web/smoke_ns_webgpu.js`、`web/render_webgpu.js`、`AGENTS.md`

---

## 2026-12-12 · `chingswy/unrender` — 不用任何 3D 重建网络，把一张照片逐层“写”成 Blender Python

**一句话震撼点**：它把“图生 3D”反过来做——**不估深度、不跑 image-to-3D、不导入模型**，而是让 Agent 把照片里的每个物体、材质、灯光写成 Blender Python 代码，在照片同机位渲染、对照、修正，再输出可自由移动/打光/出动画的场景。代码是唯一真相，`.blend` 只是输出。

**验真结论**（Track A，四维 **8.8 / 10** → PASS）
- 确定性探针 `audit_repo.mjs`：350 文件 / 244 源码 / 代码占比 **0.70** / 1.23 MB Python，`SKILL.md`，MIT，`redFlags` 为空。
- 源码抽读 `unrender/geometry/feathers.py`（23.5 KB / 509 行）：程序化羽毛几何——连续封口锥形羽轴、左右独立宽度剖面、`splits` 缺口、`sweep/bend/bow/camber` 四参数形变、逐顶点颜色；参数校验与来源标注齐全，是真实资产代码而非泛化样板。
- 库结构：`unrender/` 按 `core ← geometry / structures / placement / look / light / environment / camera ← shots / review / pipeline` 分层；`camera/develop/` 有独立的 response、sensor、scatter、luminance 模块，把渲染结果反推回照片的相机响应与噪声。
- 案例：`results/{bedroom,bridge,gull,tunnel}/` 四套完整场景，每套含 `scene/build.py`、`cameras.json`、`entities/`、`materials.py`、`lights.py`、`shots/` 与重建命令；`results/bedroom/scene/showcase/render/styles.py` 单文件 46 KB。
- 分项：震撼度与原创性 2.6/3、源码真实性 2.8/3、可蒸馏 1.8/2、信噪比与活跃度 1.6/2。

**核心原理拆解**
1. **分层验收，而不是一次性生成**：L0 相机 → L1 布局 → L2 白模 → L3–L4 材质/灯光 → L5 相机效应，每层都要“照片同机位渲染 + 侧面/背面新视角”对照通过才进下一层。
2. **用新视角证伪**：照片没拍到的背面、遮挡关系，靠侧面/背面渲染暴露；这比在单张图上做感知损失更能发现“深度错了”。
3. **场景代码是唯一真相**：禁止打开/修补旧 `.blend`，每次渲染都从代码重建；因此任何物体可移动、可重新打光、可出 turntable/行车视频。
4. **反捷径约束**：明确禁止深度/法线/分割/image-to-3D 网络与导入模型，逼 Agent 用几何、材质、灯光去解释照片，而不是拿重建结果糊弄。

**为我所用（Actionable Distillation）**
- **最小试用**（需要 Blender 5.1、Python 3.12、FFmpeg、tmux、Codex CLI）：
  ```bash
  curl -fsSL https://raw.githubusercontent.com/chingswy/unrender/main/scripts/install.sh | sh
  # 在 Claude Code / Codex 里：
  /unrender road.jpg and render a video of driving
  ```
- **可直接搬的“逐层渲染对照”验证闭环**：任何图生 3D / 资产生成管线都可以照抄——每层产出后，固定在输入相机渲染一张，再额外渲染 2–3 个输入没拍到的视角；只有两层都过才继续。这比单一 CLIP/PSNR 分数更能抓住几何错误。
- **Agent Skill 写法范本**：`SKILL.md` 的 Do/Don't 把“不能做什么”写得比“能做什么”更清楚（不导入模型、不开旧 blend、不用重建网络、不发布参考照片），这是高质量约束型 Skill 的标志。
- **工程借鉴**：`scene/checks/` 用脚本化检查 + 渲染对照替代单测；对视觉产出类项目，这比传统断言更实用。

**已核实出处**
- https://github.com/chingswy/unrender （核验日期 2026-12-12；MIT）
- 探针与源码抽读：`unrender/geometry/feathers.py`、`SKILL.md`、`results/bedroom/`、`scripts/`

---

## 2026-12-12 · `Infatoshi/cs2.c` — 单人 clean-room 重写 CS2 引擎：Source 移动物理 + CUDA/OptiX 双后端

**一句话震撼点**：一个 MIT 的 C/C++/CUDA 仓库，从零实现 CS2 的 7 张 Active Duty 地图、492 个打包模型、64 Hz 移动/战斗/手雷物理、GPU 骨骼蒙皮与 Valve `.vpost` 光照，同时给出纯 CUDA wavefront 与 OptiX 9 RT-Core 两条光追路径；720p 原生渲染 441 FPS，64×64/1 SPP 的 OptiX Fast 跑到 944,606 FPS。

**验真结论**（Track A，四维 **8.3 / 10** → PASS）
- 确定性探针 `audit_repo.mjs`：54 文件 / 23 源码 / 代码占比 0.43 / 1.18 MB（CUDA 809 KB + C++ 200 KB + C 66 KB），`hasTests=true`，MIT，`redFlags` 为空。
- 源码抽读 `src/game/movement.cuh`（35.3 KB / 757 行）：真实 Source 风格角色移动——hull 高度随 duck 插值、AABB sweep 对世界 BVH 扫掠、对存活玩家实体做 blocking/head-boost、出生点重叠保护、旋转动态实体（可破坏物/铰链门）的 AABB 与射线求交。
- 抽读 `src/renderer/optix.cu`（28 KB / 582 行）：完整 OptiX 9 管线——`SbtRecord` 按 `OPTIX_SBT_RECORD_ALIGNMENT` 对齐、压缩三角形展开成 GAS 顶点、module/program group/pipeline/SBT/GAS 管理、492 个模型各建 GAS，并保留独立 RG/MS/HG 的单 pass raytrace+shade 管线。
- 体量佐证：`common.cuh` 91 KB、`raytracer.cu` 69 KB、`wavefront.cu` 73 KB、`test_game.cu` 104 KB、`test_assets.cu` 56 KB、`test_renderer.cu` 54 KB、`map_compiler.cpp` 84 KB。
- 扣分点：只有一次 `Initial release` 提交；944,606 FPS 是 64×64/1 SPP 口径，不是 720p 可玩帧率（720p Native Full 为 441 FPS）。
- 分项：震撼度与原创性 2.7/3、源码真实性 2.6/3、可蒸馏 1.6/2、信噪比与活跃度 1.4/2。

**核心原理拆解**
1. **Source 移动语义**：不是简单“速度×dt”，而是 hull sweep + 平面裁剪 + 空中加速/地面摩擦/斜坡/台阶/下蹲的完整状态机；这套语义决定了 CS 的手感，也是它能被称作“CS2 引擎”而不是“CS 风格 demo”的原因。
2. **双光追后端**：纯 CUDA wavefront 路径负责可移植与 bit-exact 参考，OptiX 9 路径把求交交给 RT Core；两条路径用同一套场景/GAS 数据，便于做像素 parity 对照。
3. **零 VPK 的合成测试**：`make test` 不依赖 Steam 安装，用合成竞技场跑物理、渲染、config 与 CUDA Fast/OptiX 的 parity；这让“clean-room”不只是法律声明，而是可执行的工程约束。
4. **CPU/GPU 同源**：地图/模型编译器产出统一的 `.cs2map`/`.cs2mdl`，CPU 参考渲染器与 GPU 路径共用场景描述，才能把 48–56 dB 的 PSNR 对照做得有意义。

**为我所用（Actionable Distillation）**
- **最小试用**（需要 NVIDIA GPU + CUDA/OptiX）：
  ```bash
  git clone https://github.com/Infatoshi/cs2.c.git && cd cs2.c
  make -j16
  make test GPU=0          # 零 VPK 合成测试，不需要 Steam
  # 真地图：export CS2_DATA_DIR=/path/to/compiled/data
  ```
- **可迁移的物理技巧**：玩家 hull 的 AABB sweep 里“起点已重叠就跳过，避免实体焊死”和“按命中轴回退 `CS2_DIST_EPS`”是任何角色控制器都会遇到的边界，可直接抄。
- **可迁移的渲染工程**：OptiX 的 `SbtRecord<T>` 对齐、按材质标志分 SBT index（alpha-test/alpha-blend/sky）、以及“wavefront 参考 + RT Core 快速路径”的双后端 parity 测试，是 GPU 光追项目的低成本正确性保险。
- **clean-room 资产策略**：仓库只放代码，地图/模型/贴图由用户自备合法游戏文件；同时提供零资产合成测试。任何逆向/兼容层项目都可以照这个边界设计，既避开版权，又保持可验证。

**已核实出处**
- https://github.com/Infatoshi/cs2.c （核验日期 2026-12-12；MIT）
- 探针与源码抽读：`src/game/movement.cuh`、`src/renderer/optix.cu`、`src/renderer/common.cuh`、`src/tests/`、`Makefile`

---

## 2026-12-11 · `wrong-nebula/tinyNeDO` — 26.8 KB 的神经网络当物理求解器，26 万顶点布料在单张 T4 上 40 ms 跑完

**一句话震撼点**：把迭代式物理求解器整个换成 **26.8 KB FP16 权重的三级多重网格 V-cycle 网络**——同样的权重文件在 WebGPU / Vulkan 1.3 Cooperative Matrix / Apple Metal / CUDA Tensor Core / Slang 上逐位同构运行，浏览器里 11 个场景稳定 59.9 FPS，CUDA 批量模式下 **1024 个并行环境、26.2 万可形变顶点**在**一个 CUDA Graph** 里 40 ms 跑完。

**验真结论**（Track A，四维 **9.4 / 10** → PASS）
- 确定性探针 `audit_repo.mjs`：94 个源码文件 / 1.51 MB，`hasTests=true`，`redFlags` 为空，Apache-2.0；语言分布本身就是“真做多后端”的证据——`C++ 354 KB / WGSL 199 KB / Python 186 KB / CUDA 95 KB / Objective-C++ 54 KB / Metal 51 KB / C# 25 KB / Slang 20 KB / GLSL 18 KB / GDScript 5 KB`。
- 源码抽读 `shaders/tiny_nedo_v3_super.wgsl`（4.6 KB）：不是“LLM 生成的着色器样板”，而是有明确工程判断的实现——`POOL_SCALE = 4096.0` 用**定点整数做原子累加**避开浮点 `atomicAdd` 的非确定性；`read_w()` 用 `unpack2x16float` 与 `bitcast<f32>` 两条路径同时兼容 `shader-f16` 与纯 f32 设备；`super_restrict/hop1/hop2/prolong` 对应标准多重网格的 restrict–smooth–prolong，CSR 邻接（`super_row_ptr`）与 `inv_size` 加权平均一应俱全。
- 抽读 `engine.js`（25.9 KB）：按权重字节数区分 v2(11,272) / v3(13,384)，缺 super-cluster 数组时自动降级到 v2；WebGPU buffer 按 16 字节对齐；三级着色器选择（`shader-f16 + subgroups` → `shader-f16` → `f32`）。
- 佐证：`conformance/` 用同一批场景在 Dawn / Mesa lavapipe / Metal / CUDA 上跑golden 轨迹比对与“跑两遍必须逐位一致”的确定性测试，CI 覆盖 Linux/Windows Vulkan 与 macOS Metal 编译。
- 分项：震撼度与原创性 3.0/3、源码真实性 2.8/3、可蒸馏 1.9/2、信噪比与活跃度 1.7/2。

**核心原理拆解**
1. **学出来的求解器取代迭代求解**：NeDO 把“给定当前形变，输出该往哪走”学成一个小 MLP，嵌进多重网格的每一层；因此在极低迭代数（5 次）下就能收敛，这正是 60 FPS 的来源，而权重只有几十 KB。
2. **定点原子累加换确定性**：restrict 阶段多簇写同一超簇，浮点 `atomicAdd` 的加法顺序不定会让每帧结果漂移；先乘 4096 取整到 `atomic<i32>`、再除以 4096，代价极小却换来了跨设备可复现。
3. **超簇层只要 +2,112 权重**：在已有两级网格之上加一层“超簇”，用同样的 restrict/邻域平滑/prolong 结构，把远距离低频误差一次性抹平——`26.8 KB` 里有 `4.2 KB` 就买了这一层，14/14 高分辨率基准残差降 5%–17%。
4. **单源多目标**：一份 Slang 源码编译出 SPIR-V/HLSL/MSL/WGSL/CUDA 65 个目标，配合一致性测试，才敢宣称“同一权重在任何后端行为一致”。

**为我所用（Actionable Distillation）**
- **最小试用**（零构建，任意静态服务器）：
  ```bash
  git clone https://github.com/wrong-nebula/tinyNeDO.git && cd tinyNeDO
  python3 -m http.server 8000
  # 打开 http://localhost:8000/?scene=tear   撕裂丝绸
  #      http://localhost:8000/?scene=hair_rods  Cosserat 弹性发丝
  # 拖任意 .glb/.obj 进窗口即可在 GPU 上烘焙 64³ SDF 碰撞体
  ```
- **十行接入 Three.js**：`TinyNedoThreeCloth.fromBufferGeometry(geo)`，内部自动算切线 `Dm^-1`、铰链、CSR 邻接，并通过 TSL `StorageBufferAttribute` 做零回读的 GPU→GPU blit——现有 Three.js 场景想要布料，不必换渲染器。
- **可移植的两个技巧**：
  1. **定点原子累加**（任意 WebGPU 多写者归约场景都适用，代价是缩放/取整两次运算）；
  2. **权重按偏移切片**（`OFF_WS1_W = 11272`），让 v2/v3 共用同一个权重文件、只换入口偏移——模型增量升级时二进制不必重排。
- **工程借鉴**：`conformance/` 的“同场景跨后端 + 跑两遍逐位一致”测试组合，是任何多后端 GPU 项目防“只在本人机器上对”的最低成本保险。

**已核实出处**
- https://github.com/wrong-nebula/tinyNeDO （核验日期 2026-12-11；Apache-2.0）
- 在线 Demo：https://wrong-nebula.github.io/tinyNeDO/
- 探针与源码抽读：`shaders/tiny_nedo_v3_super.wgsl`、`engine.js`、`conformance/`、`.github/workflows/ci.yml`
