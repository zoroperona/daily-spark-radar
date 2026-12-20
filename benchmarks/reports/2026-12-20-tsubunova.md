# 验真报告 · `HarukiExplorer/tsubunova`（2026-12-20）

- **赛道**：`gamedev-3d`
- **验真轨道**：Track A（确定性探针 + 受限着色器 DSL/MCP/构建脚本/C++ core/游戏引擎导出目录抽读 + 发布元数据；未本地启动编辑器）
- **结论**：**PASS**，总分 **8.8 / 10**
- **仓库**：https://github.com/HarukiExplorer/tsubunova （MIT）
- **定位**：完全离线运行的浏览器 3D 特效编辑器：粒子 + 自研受限 GLSL 子集着色器，240 个部件 / 72 种组合，一键导出到 Unreal Engine / Unity / Godot 或透明 PNG 翻页图集（flipbook）、视频，并可经本地 MCP 让 Codex/Claude 直接设计、预览与导出特效。

## 1. 硬探针数据（`node scripts/audit_repo.mjs HarukiExplorer/tsubunova`）

| 指标 | 值 |
| :--- | :--- |
| Stars / Forks / Open Issues | 166 / 17 / 2 |
| 建仓时长 / 日均星速 | 4.5 天 / 36.9 |
| 文件总数 / 源码文件 | 364 / 273 |
| 源码占比 / 代码体积 | **0.75** / 2,258,217 B（JavaScript 1.80 MB + C++ 160 KB + C# 137 KB + CSS 95 KB + HTML 17 KB + HLSL 12 KB + WGSL 10.9 KB + ShaderLab 3.9 KB） |
| 测试 / Manifest | `hasTests: true`；`test/` **75 个文件**（`mcp-export.test.mjs` 13.9 KB、`surfaces.test.mjs` 13.0 KB、`identity.test.mjs`、`providers.test.mjs`、`review.test.mjs`、`mcp-edit.test.mjs`、`parts.test.mjs`、`sfx.test.mjs` 等）/ `package.json`、`demo/package.json` |
| Skill / 规则文件 | `AGENTS.md`（仓库协作规则） |
| License | MIT |
| redFlags | 空 |

- 目录结构：`web/` 134 文件（UI 模块 + `tsubunova.wasm` 1.85 MB + `tsubunova-hd.wasm` 1.85 MB）、`test/` 75、`scripts/` 28（`verify.mjs`、`verify-shaders.mjs`、`verify-unreal.mjs`、`verify-godot.mjs`、`verify-gpu.mjs`、`verify-parts.mjs`、`build.mjs`、`check-release.mjs` 等）、`unreal/` 13、`unity/` 11、`godot/` 9、`core/` 6（C++ `.inc` + `preview.cpp`）、`lib/` 23、`mcp/` 6。
- 发布真实：`v4.6.0`（2026-12-19）资产含 `TsubuNova-Windows-x64.zip` 52.0 MB、`TsubuNova-Node.zip` 15.8 MB、`TsubuNova-Parts.zip` 7.8 MB、`TsubuNova-Flipbooks.zip` 281.4 MB、`SHA256SUMS.txt`。在线 Demo `https://tsubunova-demo.h72067341.workers.dev/` HTTP 200。

## 2. 核心源码抽读

**核实为真的部分**
- **不是“浏览器里跑个预设动画”**：`scripts/build.mjs` 用 `clang++ --target=wasm32 -mbulk-memory -nostdlib -fno-exceptions -fno-rtti core/preview.cpp` 编译出 `web/tsubunova.wasm` 与 `-DTSUBUNOVA_HD_BAKE` 的 HD 版，导出 `noise / cloud / shade / addLayer / setMesh / setTexture / addKey / solveVolume / rayRow` 等 30+ 符号 —— goo/体积/表面着色确实在 C++ core（`core/surface.inc`、`spatial.inc`、`forces.inc`、`animation.inc`、`fog.inc`）里编译成 wasm 运行。
- **自研受限着色器编译器**（`web/shader.mjs` 16.7 KB）：`compileShader(src, mode)` 先做 token 化与长度检查（≤3072 字符、≤256 操作、≤8 个不同 shader），只允许标量赋值、`+ - * /`、白名单一元/二元/三元函数与两个内置噪声 `noise(x,y)` / `fbm(x,y)`；**禁止函数定义、循环、条件、重赋值、向量（return 除外）、纹理采样**，产出 AST 供 GPU 编译器或 CPU 解释器两种后端执行。内嵌 `shaderGuide` 把规则、输入变量（`x,y,z,r,a,t,red,green,blue,light,glow,heat,density`）、surface 形态（shell / petals / plane）与体积/岩石模式全部写给模型。
- **引擎导出是真源码**：`unity/`（`TsubuNovaSimulation.cs` 51.4 KB、`TsubuNovaOptics.cginc`、`TsubuNovaSlice.cginc`）、`unreal/`（`TsubuNovaCore.h` 41.7 KB + 13 文件）、`godot/`（9 文件）；`scripts/build.mjs` 从 Unity `Optics.cginc` 生成 GLSL 版 `web/optics.mjs` 与 Unreal `.inl`，还从 `Slice.cginc` 生成 Unreal 的 `Texture2D/SamplerState` 版本 —— 单源跨引擎。
- **MCP server 真实且约束严格**：`mcp/server.mjs` 32.6 KB + `mcp/sdk.mjs` 425 KB，直接复用 `web/project.mjs` 的 `schema/validate/instructions` 与 `web/edit-commands.mjs` 的 `editProject`，定义 `tsubunova_list / get / compose / extract_part / material / cast / export_pack` 等工具；参数用 JSON Schema + 正则约束（如预设 id 必须是 `fx-<20hex>` 或白名单 preset id，禁止路径），支持 `previousManifestId` 增量导出 patch ZIP；本地预览走 `mcp/preview.mjs`。
- **验证体系密度高**：`package.json` 提供 `test`（`node --test test/*.test.mjs`）、`verify`、`verify:shaders`、`verify:unreal`、`verify:godot`、`verify:gpu`、`verify:parts`、`check:release`；`test/` 75 个测试覆盖 MCP 导出/编辑、表面几何、部件复用、音效、Providers、评审等；四语 README（英/日/中/韩）与四语界面（`web/locales/*.mjs`，每个 89–108 KB）。
- 功能与工程匹配：项目限制写明 24 层 / 8,192 粒子 / 64 KiB 项目体积、OBJ/GLB 模型上限 2,048 顶点、图片转 65×65 网格；音效可离线用 Stable Audio 3 Small SFX 或接 ElevenLabs，内置 8 轨混音与 WAV 导出。

**扣分点**：README 极长且功能清单/版本更新密集，营销感偏重；`web/tsubunova.wasm` 是二进制产物（虽由仓内 C++ 构建脚本可复现，但本轮未重编）；单组织作者 4.5 天发到 4.6.0 节奏很猛，长期维护与文档一致性待观察；未本地启动编辑器实跑 `node --test` 与 `verify`。

## 3. 四维打分

| 维度 | 得分 | 说明 |
| :--- | :---: | :--- |
| 震撼度与原创性 | 2.7 / 3 | 离线浏览器 3D VFX 编辑器 + 自研安全着色器子集 + 真 Unreal/Unity/Godot 导出与翻页图集 + 本地 MCP，完整度少见 |
| 源码真实性与工程质量 | 2.8 / 3 | 2.26 MB 真源码、wasm 由 C++ core 构建、75 个测试、28 个校验/构建脚本、单源生成跨引擎 shader；扣分在 wasm 为产物、营销文案重 |
| 可蒸馏与复用价值 | 1.8 / 2 | 受限着色器 DSL 的“白名单语法→AST→GPU/CPU 双后端”非常适合让模型/用户安全写 shader；MCP JSON-Schema 校验与增量 patch 导出可照搬 |
| 信噪比与活跃度 | 1.5 / 2 | 高活跃、多语文档、MIT；扣分在 README 过长、版本号密集 |
| **合计** | **8.8 / 10** | **PASS** |

## 4. 核心原理拆解

1. **受限着色器语言换取安全与可解释**：只允许标量表达式 + 白名单函数 + 最多 256 操作，没有循环/条件/重赋值/纹理采样；同一份 AST 既能编译给 GPU，也能在 CPU 解释，模型生成的 shader 不可能越权或写死循环，还能做前端实时校验。
2. **同一套核心编译到多端**：C++ core 经 clang 编成 wasm 供浏览器运行，通过 `scripts/build.mjs` 从 Unity `.cginc` 单源生成 Unreal `.inl` 与 GLSL `optics.mjs`；evaluator、表面几何与光学在 web / Unity / Unreal / Godot 之间保持一致。
3. **项目即数据 + Schema 校验**：特效保存为 `.tsubunova.json`（或可编辑 PNG），项目 schema 同时约束 MCP 工具入参（`additionalProperties:false`、id 正则、数量上限），使模型只能组合合法层与预设，而不能传任意路径或越界参数。
4. **面向游戏落地的导出形态**：除 JSON/PNG 图集外，直接生成引擎插件代码与 manifest，支持一份特效绑定多个目标点（`SetTargetLocation / SetRadius / Play`）与 `previousManifestId` 增量补丁导出，把“特效编辑器”接到真实游戏管线而不是停在预览页。

## 5. 为我所用（Actionable Distillation）

- **最小试用**（Node 22.15+，或下载 Windows 便携包；离线零 API Key）：
  ```bash
  npm test                      # 75 个 node:test 用例
  node scripts/verify-shaders.mjs
  node server.mjs               # 本地编辑器 http://127.0.0.1:4317/
  node mcp/server.mjs           # 作为 stdio MCP 接入 Claude Code / Codex
  ```
- **可直接搬的“模型可写 shader”沙箱设计**：
  1. 限制为**标量赋值 + return vec4**，禁循环/条件/重赋值/纹理采样；
  2. 给硬预算（源码 ≤3072 字符、AST 操作 ≤256、每场景 shader 数 ≤8）；
  3. parser 产出 AST，GPU 编译与 CPU 解释共用同一份中间表示，便于离线测试与降级；
  4. 把语言手册压缩成一段 `shaderGuide` 交给模型，列出全部输入变量与示例。
- **Agent 驱动的素材工具接入模板**：MCP 工具入参用 JSON Schema + 正则限定 id，禁止裸路径；预览工具直接返回渲染图；导出用 `previousManifestId` 做增量 patch ZIP，避免整包覆盖。
- **跨引擎单源思路**：把光学/着色核心放进 Unity CGINC 作为唯一真源，用构建脚本生成 GLSL / HLSL 版本，减少多端漂移 —— 任何需要同时导出 Unity + Unreal + Web 的 shader 工具都可参考。

## 6. 已核实出处

- https://github.com/HarukiExplorer/tsubunova （核验日期 2026-12-20；MIT）
- 在线 Demo：https://tsubunova-demo.h72067341.workers.dev/ （HTTP 200）
- 核对项：`README.md`、`package.json`、`AGENTS.md`、`web/shader.mjs`、`mcp/server.mjs`、`scripts/build.mjs`、`scripts/verify-*.mjs`、`core/surface.inc`、`unity/TsubuNovaSimulation.cs`、`unreal/TsubuNova/Source/TsubuNova/Public/TsubuNovaCore.h`、`test/`、GitHub Release `v4.6.0`
