# 游戏开发 / 3D / 图形学与惊艳 Demo（经双轨验真 PASS）

仅收录经 **Track A 源码验真（总分 ≥ 8.0）** 或 **Track B 隔离 A/B 盲测（Δ ≥ +1.5）** 验证通过的游戏开发、图形学、3D 渲染、Shader 与高手感原型发现。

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
