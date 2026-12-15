# 验真报告 · `SamG-Coder/BlenderCLI`（2026-12-15）

- **赛道**：`agents-coding`（兼跨 `gamedev-3d`）
- **验真轨道**：Track A（源码 + 构建产物 + 测试套件核对）
- **结论**：**PASS**，总分 **8.4 / 10**
- **仓库**：https://github.com/SamG-Coder/BlenderCLI （GPL-3.0）
- **定位**：Blender 5.4 Alpha 的独立 fork，把它改成“无 GUI、可直接被 Agent 驱动”的 CLI：一行一个 JSON 请求、一行一个 JSON 回包，场景在常驻进程里连续演化；同时内置程序化形状工具与首帧自动选 Cycles 设备。

## 1. 硬探针数据（`node scripts/audit_repo.mjs SamG-Coder/BlenderCLI`）

| 指标 | 值 |
| :--- | :--- |
| Stars / Forks | 122 / 11 |
| 建仓时长 / 日均星速 | 2.6 天 / 46.9 |
| 文件总数 / 源码 / 文档 | 20,389 / 8,746 / 4,653 |
| 源码占比 | 0.43（fork 自带 Blender 全量源码，属预期） |
| 源码体积 | 139,185,979 B（C++ 112 MB / Python 21.9 MB） |
| 测试 / Manifest | `hasTests: true` / 多个 `CMakeLists.txt` |
| License | GPL-3.0 |
| redFlags | 空 |
| 发布产物 | `v0.4.0`：Windows x64 302.8 MB、Linux x64 284.4 MB、macOS arm64 219.0 MB、源码包 113.8 MB + `SHA256SUMS.txt` |

## 2. 源码抽读与工程核对

**`scripts/modules/_bl_cli.py`（36,665 B）**
- 不是 README 里的伪代码：真实实现了 `dispatch()` 动词路由、`parse_chain()` 命令链解析、`respond()` 统一成功/失败 JSON、`run_commands()` 的 `--stream` 行协议。
- 动词覆盖 `run / exec / eval / open / save / export / render / preview / probe / validate / ops / op / describe / add / new / undo / redo`；`run/exec/eval` 共享同一 Python 命名空间，`new/open/undo/redo` 会重置命名空间，边界写得很清楚。
- `_configure_cycles()` 与 `_before_render()` 在首次渲染前自动选设备；`validate()` 返回结构化场景检查结果，而不是只打印文本。

**C++ 侧真的挂上了 CLI**
- 仓库内 `_bl_cli` 的引用出现在 `source/creator/creator_args.cc`、`cli/package.py`、`cli/mac_startup.py`、`cli/refresh_runtime.py`、`checks/runtime_probe.py`、`checks/test_cli.py`、`checks/test_release.py`、`checks/test_macos_runtime.py` 等 11 个文件——说明它是被编译进启动路径的一等入口，不是外挂脚本。

**测试套件**
- `checks/` 下有 30 个 `test_*.py` / 验证脚本，约 150 KB：`test_cli.py` 21.6 KB、`test_constraints.py` 23.2 KB、`test_assembly.py` 18.5 KB、`test_modelling.py` 14.2 KB、`test_shapes.py` 8.5 KB、`test_subdivision.py` 7.2 KB、`test_paths.py` 6.5 KB，另有像素对比、GPU 匹配、渲染速度与 macOS 路径/运行时专项。
- 最近 5 次提交是 5 个 macOS 兼容 PR 的合并，说明有真实外部贡献者在用、在修。

**未执行的部分（如实说明）**：没有下载并运行 219 MB 的 macOS 预览二进制。发布页明确标注 “ad hoc signed、无 Apple 公证、unsigned preview”，从公网下载并执行未签名二进制不在本轮验真范围；本轮结论基于源码、测试、构建脚本与发布产物元数据。

## 3. 四维打分

| 维度 | 得分 | 依据 |
| :--- | :---: | :--- |
| 震撼度与原创性 | 2.4 / 3 | “把 DCC 变成 Agent 可流式对话的进程”是实用范式，但并非全新概念（前面已有 baku 的进程内嵌入）；胜在协议极简、零 SDK |
| 源码真实性与工程质量 | 2.8 / 3 | 命令层 36 KB、C++ 启动挂载、30 个测试、四平台发布 + SHA256；fork 体量大但 delta 可定位 |
| 可蒸馏与复用价值 | 1.8 / 2 | JSONL 协议可直接接进任何 Agent 工具层；“一进程一场景 + validate 再 save”可迁移到其他编辑器 |
| 信噪比与活跃度 | 1.4 / 2 | 文档精确、示例可跑；基于 Blender 5.4 Alpha、未签名预览、下载近 300 MB，生产使用需备份 |

**扣分点**：仓库 99% 是上游 Blender 源码，审查成本高；预览版基于开发分支，API/行为可能变；没有可复现的 CI 结果页，测试需自备构建产物。

## 4. 核心原理拆解

1. **把 DCC 当常驻服务，而不是一次性批处理**：`--stream` 模式下进程不退出，场景、Python 命名空间、渲染设备都留在内存；Agent 用一次握手换来后续每次几十毫秒的往返，而不是每次冷启动几秒。
2. **行式 JSON 协议是 Agent 的“最小工具接口”**：请求 `{"id":1,"cmd":"exec","args":[...]}`，回包带 `ok`、`result`/`error`、`ms`；不需要 MCP、不需要 SDK，任何能写 stdin/stdout 的 Agent 都能接。
3. **命令链共享一个场景**：`run script validate save export render` 在同一条链里顺序执行，失败即停；这比“每次调用重新打开 .blend”更接近人类建模的连续操作。
4. **把环境准备自动化**：首次渲染自动探测并配置 Cycles 设备（OptiX/CUDA/CPU），`validate` 在保存前给出结构化检查；减少 Agent 需要知道的领域知识。

## 5. 为我所用（Actionable Distillation）

- **最小试用**（下载对应平台包并校验 SHA256；macOS 需把 app 与启动器放在一起）：
  ```bash
  # 校验后解压，进入目录
  ./blender help
  ./blender run examples/panel.py validate save out/panel.blend preview out/draft.png
  ./blender open out/panel.blend validate export out/panel.glb
  ```
- **Agent 侧最小客户端**（任何语言）：
  ```text
  启动: blender --stream
  发送: {"id":1,"cmd":"exec","args":["import bpy; bpy.ops.mesh.primitive_cube_add(size=2)"]}
  读取一行: {"id":1,"cmd":"exec","ok":true,"result":...,"ms":...}
  下一步: {"id":2,"cmd":"save","args":["out/cube.blend"]}
  ```
  每次先判 `ok`，再决定是否继续；stderr 单独抽干，避免阻塞。
- **可迁移的四个设计**：
  1. **一进程一场景 + 显式 `new` 重置**：长会话 Agent 的标准形态，避免“状态从哪来”的隐性依赖；
  2. **`validate` 作为保存前闸门**：任何会写盘的 Agent 工具都应有一个结构化 preflight 动词；
  3. **协议只认一行一 JSON**：比 JSON-RPC 更易调试，日志天然可回放；
  4. **自动设备选择**：把“CUDA/OptiX/CPU 怎么配”从 Agent 的上下文里拿掉，降低一次失败调用。
- **直接可用场景**：批量出 GLB、参数化面板/家具、用 `shape`/`human` 生成基础形体后再进 Blender 精修；也可作为“Agent 建模”的确定性执行后端。

## 6. 已核实出处

- https://github.com/SamG-Coder/BlenderCLI （核验日期 2026-12-15；GPL-3.0）
- 发布：`v0.4.0` 四平台包 + `SHA256SUMS.txt`
- 源码：`scripts/modules/_bl_cli.py`、`source/creator/creator_args.cc`、`cli/README.md`、`checks/test_cli.py`、`checks/test_release.py`
