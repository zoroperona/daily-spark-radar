# 验真报告 · `georgevibing/raysynapse`（2026-12-22）

- **赛道**：`gamedev-3d`
- **验真轨道**：Track A（确定性探针 + 核心文档/源码抽读 + CI 状态与 Release 核查 + 在线 Demo 可达性；本机无 cmake，未本地编译 C++）
- **结论**：**PASS**，总分 **8.7 / 10**
- **仓库**：https://github.com/georgevibing/raysynapse （MIT）
- **定位**：C++23 实时 3D 游戏渲染器——同一套 C++ 与同一套 Slang 着色器，同时产出 Windows Direct3D 12 可执行文件与浏览器 WebGPU 页面；Blender 当实时关卡编辑器，所有命令支持 JSON 供 AI Agent 自建自测。

## 1. 硬探针与公开信号

| 指标 | 值 |
| :--- | :--- |
| Stars / Forks / Open Issues | 88 / 13 / 0 |
| 建仓时长 / 日均星速 | 4.4 天 / 20.0★ |
| 文件总数 / 源码文件 | 1,212 / 732（代码占比 **0.60**） |
| 代码体积 | 5,566,364 B（C++ 3,929,693 + JavaScript 1,057,195 + **Slang 404,227** + CMake 116,712 + CSS/Python/HTML/Makefile 等） |
| 测试 / 校验 | 探针 `hasTests: true`；CI 在 Ubuntu + Windows 上构建 C++23 CPU 核心并跑 `ctest --no-tests=error`，另测 C++ SDK 打包消费；最新「CI」运行 **success**（2026-12-22T02:01:34Z） |
| Manifest / License | `CMakeLists.txt`、`Makefile`、`engine/**/CMakeLists.txt`、`package.json`、`pnpm-workspace.yaml`；MIT |
| 贡献者 / 提交 | 单作者 `georgevibing`（API 统计 599 次贡献）/ 4 天内 100+ 次提交；最近推送 2026-12-22T02:01:32Z |
| Releases | `v0.1.0-alpha.1` → `v0.1.0-alpha.5`（5 个，最新 2026-12-20T20:34:35Z，含 vcpkg / Conan 安装说明） |
| redFlags | 空 |
| 在线 Demo | https://raysynapse.com/ HTTP 200；含 `?world=choir`（The Drowned Choir）与 `/night-shift/` 可玩演示 |

## 2. 核心源码抽读

**核实为真的部分**
- **一套 Slang 着色器、两个后端**：`engine/device/` 分 `d3d12/` 与 `webgpu/`，各自有 `transport.cpp`（均约 115–134 KB）与独立 README；`docs/engineering/how-it-works.md`（约 220 KB）逐特性写清实现与取舍，例如太阳级联阴影：级联按视锥球切分、盒子按自身 texel 对齐避免行走时爬边、动态投影体按包围盒决定重绘哪些级联、静止相机与静止投影体不重绘、级联间按横向与深度混合、偏差按各自 texel 尺寸取至少半个 texel。
- **测试日志带实测数字**：`docs/progress.md`（约 711 KB）按日期记录每条改动的 Before/After 与限制，例如 2026-12-22 条目：隐藏角色不再做 GPU 蒙皮姿态，24 人 × 4 LOD、每人约 11.5 万三角形、1080p D3D12 下蒙皮从 1.01 ms 降到 0.08 ms（相对无角色帧的差值、100 帧中位数），并如实写明“24 人场景不在本仓库、没有浏览器与 Mac 计时、隐藏角色仍上传关节”。另一条记录 `kit-check --shade` 94 项读数在双后端全部通过、7,211 张无胶囊参考图前后最多 4 像素差一个码值。
- **Agent-ready 工具链**：`docs/agents.md` 说明 `./dev new <folder>` 生成的工程自带 `AGENTS.md`（<120 行，写明编辑-验证循环、文件地图、单元/资产规则）、`CLAUDE.md` 指针与由导入器校验表生成的 `game.schema.json`（JSON Schema draft 2020-12）；每个命令支持 `--json`，stdout 只输出一个 JSON 对象、进度日志只走 stderr、绝对路径、超时与非零退出码；`./dev docs recipes --json` 可离线取 26 个配方；WebGPU 不可用时返回 `RS-RUN-WEBGPU-UNAVAILABLE` 与可操作步骤。
- **可裁剪架构**：`engine/device/README.md` 区分 `Device`（准备帧包 + 前向渲染）与 `Pipeline`（拥有帧准备、阴影、间接光、HDR 与时域解析，Windows 可选光追），渲染核心只依赖 GLM；文档给出 `docs/fit.md` 帮用户判断是否适合。
- **示例与资产**：`examples/meridian`（Blender 关卡 + 3 个动画角色 + 玻璃/黄铜/天鹅绒）、`examples/last-coal`、`examples/light-room`、`examples/starter`（含 `starter.test.mjs` 118 KB 与 `agent.test.mjs` 88 KB 的 JS 测试）、`examples/kit-check`、`examples/model-viewer`、`examples/worlds/meridian.wgsl`（64.5 KB）。

**扣分点与保留意见**：本机无 cmake，未本地复跑 C++ 构建与 `ctest`，编译结论依据绿色 CI 配置与运行记录；单作者 + 4 天内 599 次贡献，提交历史高度密集；仍处 alpha；部分能力（D3D12 光追、Mac 计时）作者明确写为未测/平台受限；仓库含约 30 MB 视频与多张参考图，体积偏大。

## 3. 四维打分

| 维度 | 得分 | 说明 |
| :--- | :---: | :--- |
| 震撼度与原创性 | 2.4 / 3 | 同一套 C++23 + Slang 同时发 D3D12 与 WebGPU、Blender 存盘即热更关卡、JSON 化 Agent 自测闭环，工程范式完整；属“把引擎做到极好”而非全新渲染算法 |
| 源码真实性与工程质量 | 2.9 / 3 | 3.9 MB C++ + 404 KB Slang + 1 MB JS，Ubuntu/Windows CI 绿，5 个 alpha Release + 包管理安装，测试日志给出可复核毫秒数字与限制 |
| 可蒸馏与复用价值 | 1.8 / 2 | 双后端共享 Slang 的组织方式、级联阴影盒子对齐/重绘策略、Agent JSON CLI + 配方 + schema 约定都可直接借鉴 |
| 信噪比与活跃度 | 1.6 / 2 | 文档极详尽且诚实列限制，当日仍在推送与发版；扣分为 alpha、单作者、星量中等 |
| **合计** | **8.7 / 10** | **PASS** |

## 4. 核心原理拆解

1. **写一次、两端交付**：游戏循环/输入/物理留在宿主，RaySynapse 每帧接收场景与相机，负责剔除、光照、阴影与成片；同一份 C++ 与 Slang 通过 `engine/device/{d3d12,webgpu}` 两个后端分别编译成 Windows 可执行文件与浏览器页面。
2. **按“重绘成本”调度阴影**：级联按视锥球切分并对齐 texel 网格；静止相机 + 静止投影体零重绘；动态投影体只重绘其包围盒触及的级联（近处角色会触发全部级联，远处只触发最远一级）；每级联按自身 texel 设偏差，边缘按横向/深度混合下一级。
3. **Blender 即关卡编辑器**：导出场景时带灯光、相机与实例；再次保存后运行中的游戏热更新，避免自建编辑器。
4. **为 Agent 设计命令行**：所有命令 `--json` 单对象输出、错误带代码与修法、离线配方与 JSON Schema 校验，Agent 可以独立完成“新建→改场景→构建→运行→截帧→检查”的闭环。

## 5. 为我所用（Actionable Distillation）

- **最小试用**（Node 24 + Git；浏览器版需 Web 工具链与桌面 Chromium，Windows 版需 VS 2022+）：
  ```bash
  git clone https://github.com/georgevibing/raysynapse.git && cd raysynapse
  ./dev new ../my-game && cd ../my-game
  ./dev            # Windows 本地运行；./dev --web 走浏览器；./dev package 打可分享包
  ./dev docs recipes --json
  ```
- **可直接借鉴的 4 个模式**：
  1. **双后端单 shader 源**：把着色器写成 Slang，统一生成 D3D12 与 WebGPU 目标，避免两套材质逻辑漂移；
  2. **阴影级联按投影体包围盒重绘**：把“是否需要重绘”从“相机动没动”细化到“该级联盒子有没有被动态投影体触及”；
  3. **Agent 工程脚手架三件套**：`AGENTS.md`（短）+ `CLAUDE.md`（指针）+ 由校验表生成的 `game.schema.json`，再用 `--json` 单对象输出与带修法的错误码把工具接进 Agent 循环；
  4. **实测日志驱动优化**：`docs/progress.md` 的“Outcome / Check 表 / Limits”格式可直接当性能敏感项目的变更记录模板。

## 6. 已核实出处

- https://github.com/georgevibing/raysynapse （核验日期 2026-12-22；MIT）
- 官网与 Demo：https://raysynapse.com/ （HTTP 200）
- CI：GitHub Actions「CI」最新运行 success（2026-12-22T02:01:34Z，Ubuntu + Windows C++23 核心与 SDK 打包测试）
- 源码与文档：`README.md`、`docs/agents.md`、`docs/engineering/how-it-works.md`、`docs/progress.md`、`engine/device/README.md`、`engine/device/{d3d12,webgpu}/transport.cpp`、`.github/workflows/ci.yml`
