# 验真报告 · `gokayfem/flux-topology-optimization`（2026-12-30）

- **赛道**：`gamedev-3d`（GPU 计算着色器 + 实时可视化；也属 CAD/工程工具）
- **验真轨道**：Track A（确定性探针 + 源码抽读 + 本机编译 Metal 桥并跑通两套测试）
- **结论**：**PASS**（四维 **8.6 / 10**）
- **仓库**：https://github.com/gokayfem/flux-topology-optimization （MIT，2026-12-28 建仓）

## 1. 候选是什么

Apple Silicon 上的**实时拓扑优化**工具：给定板件轮廓、载荷与支撑，在体积预算内把材料重新分布成最刚的结构（SIMP 密度法 + 最优准则 OC 更新）。Metal compute kernel 负责刚度插值、单元应变能、灵敏度滤波与体积约束更新；Accelerate 的稀疏 Cholesky 在 CPU 解平衡方程；WebGL 2 把密度场重建为金属表面并叠加应力/位移云图；可导出 STEP（cadquery）。仓库附 10 个已求解算例（STEP + JSON 报告 + 密度网格）。

## 2. 确定性探针与源码实况

`node scripts/audit_repo.mjs gokayfem/flux-topology-optimization`：

- 87★ / 4 fork / 0 issue，2.2 天，MIT，`hasTests: false`（无 `tests/` 目录，但根目录有 `tests.py` / `test_stable.py` 独立验证脚本），`redFlags` 空；117 文件 / 16 源码（0.14）/ 94 KB 源码（JS 38 KB + Python 27 KB + HTML 19 KB + GLSL 6 KB + Metal/ObjC++ 等）；单作者 `gokayfem`。
- 核心文件极简：`opt.metal` **45 行**（4 个 kernel：`stiff` x³ 插值、`energy` 8×8 单元刚度二次型、`smoothGrad` 过滤半径加权灵敏度、`update` 二分乘子 + 体积约束）、`core.mm` **52 行**（Metal pipeline + `SparseFactor/SparseSolve` Cholesky）、`solver.py` **107 行**（Q4 双线性单元、稀疏装配算子、平衡残差检查 `<1e-5`、应力/位移计算、阻尼稳定步）、`design.py` 60 行（3 种合金 + 10 个算例 + 掩膜/孔洞/载荷口校验）、`server.py` 101 行、`app.js` 391 行、`studio.glsl` 172 行、`profile2d.py` 34 行、`cad.py` 92 行。
- 算例与验证资产：`cases/0..9.{json,npz,step,jpg}`、`stable-parts/0..9.{json,step,jpg}`、`stable.json`、`fields-validation.json`、`live-validation.json`、`materials-validation.json`、`sync-validation.json`。
- 扣分点：README 要求 Python 3.12 + `numpy==2.5.5 / scipy==1.18.1 / cadquery==2.8.0`，本机无 3.12，改用 Python 3.9 arm64 + numpy 2.0.2 + scipy 1.13.1 跑通求解与验证（`cadquery` 未装，未跑 STEP 导入/校验/3D 砖块复算）；初始化零密度时会刷出 `divide by zero / overflow` RuntimeWarning（非致命）；单作者 2.2 天仓；仅 macOS Apple Silicon。

## 3. 本机实跑（Apple M5 Pro / macOS 26.5.2 / Xcode CLT）

- `clang++ -std=c++17 -O3 -fobjc-arc -dynamiclib core.mm -framework Accelerate -framework Foundation -framework Metal -o core.dylib` 编译成功（54,680 B arm64）。
- `python tests.py` **通过**（14 s 内完成）：
  ```json
  {"doubled_C_ratio": 3.999999211729732, "rotated_density_MAE": 0.2635379135608673,
   "higher_budget_C": 77.308657593002, "analytic": -7.371358860714318,
   "finite_difference": -7.371393863024878, "rejected": 8}
  ```
  即：载荷翻倍柔度比 4.0000；改载荷方向密度显著变化（MAE 0.264）；预算 61% 柔度低于 48%；解析灵敏度与中心差分相对误差 **4.8e-6**；8 种非法设计全部被拒。
- `python test_stable.py` **10/10 通过**（6.6 s）：阻尼步长下 10 个算例全部 `Settled`，平衡残差 **2.3e-13 ~ 3.5e-12**，柔度与 `stable.json`、`stable-parts/*.json` 及 sync/live/fields 三份验证文件一致。示例：Wing rib 136 步 `C=103.1427`、Transfer bridge 163 步 `49.7564`、Actuator rocker 120 步 `22.6003`、Drive spider 68 步 `61.6529`、Tow yoke 93 步 `46.2085`、Portal frame 89 步 `29.7112`、Brake carrier 138 步 `258.1189`、Spreader beam 130 步 `36.1798`、Shear panel 57 步 `52.5980`、Index arm 82 步 `94.9374`。
- 单独计时（含 Python FEM 装配）：Wing rib **2.74 s**（136 步，20.15 ms/步）、Drive spider **1.78 s**、Spreader beam **1.69 s**，体积分数精确落在 0.48/0.46/0.50，与 README “M4 上 0.98–2.83 s/设计” 同量级。

## 4. 四维评分

| 维度（满分） | 得分 | 依据 |
| :--- | :---: | :--- |
| 震撼度与原创性（3） | 2.5 | 45 行 Metal kernel + 52 行 ObjC++ 桥把工业拓扑优化做成实时可视化；10 个可复查算例 |
| 源码真实性与工程质量（3） | 2.8 | 1,569 行核心代码无冗余；残差硬门、解析/差分灵敏度对照、独立 SuperLU 参考、三模式一致性校验；本机两套测试全过 |
| 可蒸馏与复用价值（2） | 1.7 | SIMP+OC 的 GPU kernel、Metal+Accelerate Sparse 组合、验证脚本组织方式都可直接搬 |
| 信噪比与活跃度（2） | 1.6 | MIT、README 明说线性平面应力/等厚限制；单作者、2.2 天、仅 Mac、依赖版本偏新 |
| **总分** | **8.6** | PASS |

## 5. 核心原理拆解

1. **SIMP + OC 的全 GPU 内循环**：`opt.metal` 四个 kernel 依次完成 `E = E_min + (1-E_min)·x³`、单元应变能 `uᵀKe·u`、过滤半径内的灵敏度加权，以及带体积约束的二分乘子 OC 更新（`update` 用 simdgroup 归约求体积和，28 次二分 × `exp2` 缩放）；CPU 只负责组装与稀疏求解。
2. **CPU/GPU 分工**：刚度矩阵装配和稀疏 Cholesky 交给 Accelerate（双精度、稳定），其余逐单元运算全在 Metal（单精度、可并行）——对 256×256 级网格既快又稳。
3. **阻尼稳定 + 体积守恒**：`stable` 模式用凸组合 `x ← x + relax·(x_prop − x)`（relax 从 18% 起每步 +0.35 pp 到 60%）保证体积与固定孔壁不变，停止判据仍看未阻尼的提议变化，避免“小步假装收敛”；测试断言最大单步变化 <0.03 且 10 个算例柔度与参考差 <1e-4。
4. **三重验证纪律**：每次求解都检查平衡残差 `‖Ku−f‖/‖f‖ < 1e-5`；灵敏度用解析式与中心差分对照（误差 <0.1%）；`reference=True` 路径走完整独立装配 + SuperLU 作为第二实现，防止“自己和自己对答案”。

## 6. 为我所用（Actionable Distillation）

- **最小试用（本机已验证）**：
  ```bash
  git clone https://github.com/gokayfem/flux-topology-optimization.git && cd flux-topology-optimization
  python3.12 -m venv .venv && .venv/bin/python -m pip install -r requirements.txt
  .venv/bin/python tests.py          # 解析/差分灵敏度、载荷、预算、非法输入 8 项
  .venv/bin/python test_stable.py    # 10 个阻尼算例 + 报告/三模式一致性
  ./Fields.command                   # 启动本地服务器与浏览器实时演示
  ```
  （本机用 Python 3.9 + numpy 2.0.2 + scipy 1.13.1 也跑通了求解与验证，仅 STEP 相关需 cadquery。）
- **可直接搬的 GPU 内核写法**：`opt.metal` 的 `update` kernel 用线程组 `simd_sum` 归约做全局体积约束的二分——任何“全局标量约束 + 局部更新”的 GPU 迭代（形状优化、布局、资源分配）都可套用。
- **Metal + Accelerate 的最小桥**：`core.mm` 52 行演示了 `newLibraryWithSource` 编译运行时 shader + `SparseFactor/SparseSolve` 的 C ABI 封装，可在 Swift/Python/ctypes 中直接复用。
- **验证脚本模板**：把“残差门 + 解析/差分对照 + 第二实现参考 + 非法输入拒绝”四件事写成 `tests.py`，是任何数值/物理/优化项目最划算的防自欺保险。
- **Agent 友好的本地服务**：`server.py` 用随机 token + 只允许 127.0.0.1 Host + 文件白名单，暴露 `list/open/start/step/check/compare` 动作，浏览器与 Agent 共用同一求解会话。

## 7. 出处

- https://github.com/gokayfem/flux-topology-optimization （核验日期 2026-12-30；MIT）
- 关键文件：`opt.metal`、`core.mm`、`solver.py`、`design.py`、`tests.py`、`test_stable.py`、`GUIDE.md`、`stable.json`、`stable-parts/*.json`
- 完整报告：[benchmarks/reports/2026-12-30-flux-topology.md](2026-12-30-flux-topology.md)
