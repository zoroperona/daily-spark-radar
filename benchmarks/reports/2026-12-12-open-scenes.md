# 验真报告 · `egeozin/open-scenes`（2026-12-12）

- **赛道**：`gamedev-3d`
- **验真轨道**：Track A（仓库硬探针 + 核心源码抽读）
- **结论**：**PASS**，总分 **9.1 / 10**
- **仓库**：https://github.com/egeozin/open-scenes （MIT）

## 1. 硬探针数据（`node scripts/audit_repo.mjs egeozin/open-scenes`）

| 指标 | 值 |
| :--- | :--- |
| Stars / Forks / Open Issues | 178 / 26 / 见仓库 |
| 建仓时长 / 日均星速 | 4.3 天 / 41.2 |
| 距最近推送 | 3 天 |
| 文件总数 / 源码 / 文档 | 383 / 247 / 136 |
| 源码占比 | **0.64** |
| 源码体积 | 7,851,621 B |
| 测试 / Manifest | `hasTests: true` / `package.json`、`requirements.txt` |
| Skill / Agent 文件 | `AGENTS.md` |
| License | MIT |
| redFlags | **空** |

语言分布：Python 5.01 MB、JavaScript 1.49 MB、HTML 1.15 MB、C++ 194 KB、Shell 2 KB。

## 2. 源码抽读

**`web/rt_light.js`（65,743 B / 1,416 行）**
- 不是“把图片贴到 3D 盒子上”的伪 3D，而是完整的实时全局光照管线：3,600 个 surfel 的直接 PBR 辐照度 + 3D SDF/深度软阴影 → 256 tile 的 VPL 能量守恒压缩 → 半分辨率 32 条分层 SDF 阴影光线 + 时域指数累积 → 两遍边缘保持 A-Trous 双边降噪 → 全分辨率 Oren-Nayar + GGX + clearcoat + 湿地面镜面反射 + 体积 god-ray 的 WGSL 片元。
- `rtTraceSdfShadow` 里有明确的工程判断：grazing-aware normal offset、`h < -0.06 m` 的“严格在实体内”阈值、按光源半径自适应的 penumbra 系数 `k = clamp(0.40 / radius, 1.8, 11.0)`，都是在解决体素 SDF 在斜墙上的阶梯状自阴影伪影，不是样板代码。
- 整条管线只在 `rtLight.intensity > 0` 时运行，关闭时零开销——这是把它塞进 60 FPS 实时场景的关键取舍。

**`web/smoke_ns_webgpu.js`（27,654 B / 628 行）**
- 60 Hz 三维 Navier-Stokes 烟流求解器：平流、压力投影、涡量约束、浮力与障碍物边界都在 GPU 上完成；与 README 宣称的“烟囱木烟”对应，不是静态贴图。

**工程结构佐证**
- `web/render_webgpu.js` 444 KB、`web/stream.js` 123 KB、`web/scene03_drone_sim.js` 102 KB、`harness/stages/event_alley_garage.py` 163 KB、`tools/vgm-builder/cluster_dag.hpp` 129 KB——模块体量与职责对得上，不是“一个 README 配几张图”。
- `AGENTS.md` 给出闭环验证命令：`./harness/scene verify-live <scene>`、`smoke`、`judge`，要求 headless Chrome WebGPU 截图与 `0` 个 uncaptured error；`wiki/` 里按子系统记录测量不变量、物理单位与已知失败模式。
- 提交历史是连续迭代（默认场景、HD 模式、3D 光、移动端音频修复），不是一次性灌入。

**保留意见**
- 在线 Demo 与 2m13s 视频由 README 提供，本轮沙箱网络未能加载；以上结论以源码抽读与仓库结构为准。
- 完整体验需要下载约 440 MB 预构建场景包；这是资产体积，不是空壳信号。

## 3. 四维评分

| 维度 | 权重 | 得分 | 依据 |
| :--- | :---: | :---: | :--- |
| 震撼度与原创性 | 3 | **2.9** | 单张图 → 可交互 60 fps WebGPU 世界：保留原图像素、在背后建度量 3D 世界，再把可移动 2-bounce 光线、458 株 Cosserat 植物、70 万雪花、meshlet 流式、NS 烟流全部实时叠回去——每一件单独都够发一条 Show HN |
| 源码真实性与工程质量 | 3 | **2.9** | 383 文件 / 7.85 MB 真实代码，WGSL 与 Python 构建 DAG 分层清晰，自带 headless 验证与自动裁判，`redFlags` 为空 |
| 可蒸馏与复用价值 | 2 | **1.8** | G-buffer 分层/灯光拆分、SDF 软阴影、surfel+VPL 两跳 GI、meshlet 流式、harness 闭环验证，均可迁移到自己的 WebGPU/实时渲染项目 |
| 信噪比与活跃度 | 2 | **1.5** | README 信息密度极高且基本诚实，但资产重、依赖 Blender/GPU 构建链，复现门槛不低 |
| **合计** | 10 | **9.1** | **PASS** |

## 4. 归档去向

已写入 [radar/gamedev-3d.md](../../radar/gamedev-3d.md)，含完整「为我所用」蒸馏卡。
