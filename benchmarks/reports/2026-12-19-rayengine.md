# 验真报告 · `juggrnaute/rayengine`（2026-12-19）

- **赛道**：`gamedev-3d`
- **验真轨道**：Track A（确定性探针 + 渲染/着色器/编辑器/ADR/测试抽读；受 Windows + SM 6.10 硬件门槛限制未本地编译运行）
- **结论**：**PASS**，总分 **8.4 / 10**
- **仓库**：https://github.com/juggrnaute/rayengine （Apache-2.0）
- **定位**：从第一天就围绕路径追踪设计的游戏引擎（Windows x64 / DirectX 12 + DXR / Vulkan）：天空与云、体积雾、带岸线与尾迹的水、玻璃、地形、粒子、天气都由同一套追踪光照明；自带参考路径追踪器作 ground truth、自研 RayDenoiser 时域降噪网络、编辑器 MCP Server 与可打包的独立游戏播放器。

## 1. 硬探针数据（`node scripts/audit_repo.mjs juggrnaute/rayengine`）

| 指标 | 值 |
| :--- | :--- |
| Stars / Forks / Open Issues | 85 / 10 / 0 |
| 建仓时长 / 日均星速 | 5.1 天 / 16.7 |
| 文件总数 / 源码文件 | 919 / 777 |
| 源码占比 | 0.85（C++ 9.35 MB + HLSL 1.17 MB + CMake 91 KB + Python 40 KB + C） |
| 源码体积 | 10,689,581 B |
| 测试 / Manifest | `hasTests: true`（`tests/` 139 个文件 2.18 MB）/ `CMakeLists.txt`、`src/CMakeLists.txt`、`shaders/CMakeLists.txt`、`tests/CMakeLists.txt` 等 |
| Skill / 规则文件 | `CLAUDE.md`（8.1 KB，Agent 开发规则） |
| License | Apache-2.0（`NOTICE` 声明 Copyright 2026 Tyler Ray；`THIRD_PARTY.md` 首句仍留 “no license yet (pending)” 为陈旧文案） |
| redFlags | 空 |

贡献者：`juggrnaute`（单作者；`NOTICE` 署名 Tyler Ray）；约 7 次版本提交，5.1 天内连发 `v0.1.3`→`v0.1.7-alpha`（2026-12-14 → 12-18），最新 `RayEngine.v0.1.7-alpha.zip` 48.3 MB。目录体量：`src/` 468 文件 6.39 MB、`shaders/` 172 文件 1.52 MB、`tests/` 139 文件 2.18 MB、`docs/` 31 文件 2.06 MB、`tools/` 44 文件 219 KB、`plugins/dlss/`。

## 2. 核心源码抽读

**核实为真的部分**
- **渲染管线是真路径追踪**：`src/render/LightingPass.cpp` 95.2 KB、`PathTracePass.cpp` 22.2 KB（NVRHI binding layout：push constants ≤128 B、TLAS、StructuredBuffer/RawBuffer/Texture UAV）、`SkyPass.cpp` 36.5 KB、`FogPass.cpp` 34.1 KB、`PostPass.cpp` 35.7 KB、`ParticlePass.cpp` 29.2 KB、`DeformPass.cpp` 20.1 KB、`OceanPass.cpp` 12.9 KB；着色器侧 `PathTraceDxr.hlsl`、`Brdf.hlsli` 17.2 KB、`BrdfMirror.hlsli`、`SceneAccess.hlsli` 52.3 KB、`LightTree.h` 12.6 KB、`FogParameters.h` 21.6 KB、`LightingParameters.h` 26.9 KB，以及 `shaders/{pathtrace,lighting,fog,sky,water,particles,deform,post,land}` 等目录。
- **自研 RayDenoiser**：`RayDenoiserStage.cpp` 20.9 KB、`RayDenoiserTemporal.cpp` 18.2 KB、`RayDenoiserNetwork.cpp` 14 KB、`RayDenoiserFile.cpp` 21.9 KB、`RayDenoiserCheck.cpp` 18.3 KB；`shaders/raydenoiser/Frame.hlsl` 79.2 KB、`Conv3x3*.hlsl`、`Gather.hlsli`、`Renderer.hlsl`。`NOTICE` 说明网络是从 Intel Open Image Denoise 权重出发再训练（Apache-2.0）；README 说明可切回参考路径追踪器（`View > Reference Path Tracer`），并用 `--capture/--capture-targets` + `tools/capture/score.py` 对降噪器逐帧打分。
- **编辑器与 Agent 接口**：`src/agents/{McpServer,McpHttp,McpBridge,EditTools,SceneTools}.cpp`（McpServer 18.5 KB + EditTools 32.7 KB + SceneTools 33.2 KB），通过本机 HTTP MCP 暴露场景编辑命令；`CLAUDE.md` 明确“每条编辑器变更都是 `Command`（可撤销/重做，未来接 MCP），命令只认场景 ID，相机/命令/控制台无 GPU 依赖且可测”。
- **工程化与文档密度极高**：`docs/decisions/` 21 份 ADR（场景/预置文件格式、GPU 场景契约、表面着色器、地形/草地/树、D3D12 Agility SDK、项目代码接口、Jolt 物理、体积云、声音、Ogg Vorbis 等）；`docs/release-notes.md` 每天记录可感知变更，带真实测量口径（如 RTX 4070 Super 上 0.3–0.4 ms）；`docs/reference.html` 约 2 MB 单页手册由 `tools/docs` 从 Markdown 生成且测试防陈旧。
- **测试与发布**：`tests/` 139 个文件，`GameCodeTests.cpp` 135.7 KB、`ProjectContentTests.cpp` 77.2 KB、`EditorTests.cpp` 59.1 KB、`CloudTests.cpp` 59 KB、`NestedPrefabTests.cpp` 52.8 KB、`HeightFogTests.cpp` 48.6 KB、`NavigationTests.cpp` 46.8 KB、`ParticleTests.cpp`、`OceanTests.cpp`、`PhysicsTests.cpp`、`McpTests.cpp` 等；`RayPlayer.exe` 可脱离编辑器运行打包后的游戏（`Game.raypack` + `Code.dll`，zstd 压缩、手改 pack 拒读）；17 个第三方依赖全部以 git submodule 引入且有 `THIRD_PARTY.md` 许可证清单（Donut/NVRHI、flecs、Jolt、ImGui、ufbx、Recast、miniaudio、FreeType、HarfBuzz、bc7enc 等），NVIDIA 专有 DLSS 库不打包、仅用户主动安装时由编辑器从 NVIDIA 获取。
- **平台门槛属实**：README 要求 Windows 10/11 x64 + 硬件光追 GPU + 支持 Shader Model 6.10 的驱动（2026-12：AMD Agility 26.20.12.04、Intel Beta 32.0.101.9261、NVIDIA 开发者驱动 635.05），需 Visual Studio 2026；首次构建会下载 DXC 与 Agility SDK。

**扣分点**：仅 Windows + 极新的 SM 6.10 驱动/RTX 硬件，本轮无法在 macOS 编译运行，降噪器画质与帧时间只能依赖发布说明和测试源码；单作者、5 天 Alpha；`THIRD_PARTY.md` 与 `NOTICE` 许可证表述不一致（陈旧行）；无 CI 配置可见。

## 3. 四维打分

| 维度 | 得分 | 说明 |
| :--- | :---: | :--- |
| 震撼度与原创性 | 2.8 / 3 | 5 天内从零搭出路径追踪游戏引擎 + 自研时域降噪器 + 参考追踪 ground truth + 场景编辑器 + MCP Agent 接口，完成度惊人 |
| 源码真实性与工程质量 | 2.8 / 3 | 6.4 MB C++ / 172 着色器 / 139 测试 / 21 ADR / 详细 release notes，许可与第三方依赖清晰；扣分在单作者 Alpha、文档一处陈旧 |
| 可蒸馏与复用价值 | 1.4 / 2 | D3D12 DXR/SM 6.10 深度绑定，跨平台复用受限；但参考 vs 实时对照评分、时域降噪历史信任策略、编辑器 Command→MCP 架构可迁移 |
| 信噪比与活跃度 | 1.4 / 2 | 文档克制扎实、无营销；平台门槛高、5 天新仓长期维护未知 |
| **合计** | **8.4 / 10** | **PASS** |

## 4. 核心原理拆解

1. **参考路径追踪器做“可证伪的 ground truth”**：实时路径追踪每帧独立、噪声靠 RayDenoiser 清；编辑器内置慢速精确的参考追踪器，同一场景同一帧可对照，还能 `--capture` 整条相机轨迹给降噪器打分。
2. **时域降噪的历史信任判定**：`RayDenoiserTemporal` 用运动/阴影/光照变化标记决定保留多少历史——移动物体的阴影不留拖影、静止植被不因亚像素抖动反复重置；网络输入按字节紧凑打包，输出保持半精度直通后续放大。
3. **主表面替换 + 光树**：镜面反射走“主表面替换”，让反射干净；数百盏灯的场景用自建 light tree 采样；玻璃、水、雾、粒子共用同一套追踪光照。
4. **编辑器即 Command 日志**：所有编辑器操作都是命名场景 ID 的 `Command`，天然支持撤销/重做与 MCP 工具调用；`RayPlayer` 只带运行时所需 DLL/着色器/资源，游戏项目以 `raypack` 单文件携带被引用资产。

## 5. 结论与建议

- 工程密度与文档诚实度都在本轮第一梯队，属于“真路径追踪游戏引擎”而非 Demo 套壳。受限于 Windows + SM 6.10 硬件，可复现性打折扣，因此不给 9+。
- 后续复测：在 RTX 40/50 系 + 635.05 驱动 + VS 2026 实机编译、跑 `tests` 并用 `--capture`/`score.py` 复现降噪指标；修正 `THIRD_PARTY.md` 许可证文案。

## 6. 已核实出处

- https://github.com/juggrnaute/rayengine （核验日期 2026-12-19；Apache-2.0，Copyright 2026 Tyler Ray）
- 核对项：`README.md`、`CLAUDE.md`、`NOTICE`、`THIRD_PARTY.md`、`.gitmodules`、`docs/release-notes.md`、`docs/decisions/`、`src/render/{LightingPass,PathTracePass,SkyPass,FogPass,RayDenoiser*}.cpp`、`src/agents/`、`shaders/raydenoiser/Frame.hlsl`、`shaders/*.hlsli`、`tests/`、GitHub Releases `v0.1.3–v0.1.7-alpha`
