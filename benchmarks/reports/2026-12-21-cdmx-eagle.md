# 验真报告 · `nim442/cdmx-eagle`（2026-12-21）

- **赛道**：`gamedev-3d`
- **验真轨道**：Track A（确定性探针 + 在线 Demo 可达性 + README / `prompts/README.md` / `src/native/game.js` / `src/native/engine.js` / `test/air-tuck.test.js` 抽读；仓库约 520 MB 未整仓克隆，本机未启动 WebGPU 页面）
- **结论**：**PASS**，总分 **8.8 / 10**
- **仓库**：https://github.com/nim442/cdmx-eagle （MIT）
- **定位**：在浏览器里开着老鹰飞越 **1519 年的特诺奇蒂特兰（Tenochtitlan）**：WebGPU 自研渲染器 + 约 305 MB 流式城市几何/光照/美术资产 + 街机/写实两套飞行手感（俯冲掠水、贴墙抓爪、振翅爬升），并附上完整设计提示词与 120 fps 成片采集脚本。

## 1. 硬探针与公开信号

| 指标 | 值 |
| :--- | :---: |
| Stars / Forks / Open Issues | 114 / 25 / 0 |
| 建仓时长 / 最近推送 | 5.3 天 / 2026-12-16T18:35Z |
| 文件总数 / 源码文件 | 1,068 / 815（代码占比 **0.76**） |
| 代码体积 | 5,639,301 B（JavaScript 4.52 MB + **WGSL 943 KB** + C++ 76 KB + CSS 39.7 KB + Python 37.1 KB + HTML 16.1 KB + C 6 KB + Shell 1.2 KB） |
| 测试 / Manifest | `hasTests: true`（`test/` 下 **142 个 `.test.js`**，`node --test`）；3 个 `package.json`（主包 + `capture/` + `scripts/headless/`） |
| 源码分布 | `src/native/` 272 个 JS + **81 个 `.wgsl`**；`scripts/` 含城市/角色/老鹰/地形/光照构建工具；`art/` 含 `Waterfront.blend` 源美术；`prompts/` 保留逐日设计提示词 |
| License / 贡献者 | MIT（第三方素材见 `CREDITS.md`）/ `nim442` 1 人 8 次提交 |
| redFlags | 空 |
| 在线 Demo | https://nim442.github.io/cdmx-eagle/ HTTP 200，标题 `Tenochtitlan • Flight of the Eagle` |

## 2. 核心源码抽读

**核实为真的部分**
- `src/native/game.js`（入口）：真实的启动状态机——`Preparing flight` → 拉取几何/贴图/图集（显示 `received/total MB` 进度）→ 准备首个视角；带 WebGPU 启动中断恢复（`recoveryURL`、兼容模式 `?materials=portable`）、`compilerInterrupted` 识别与重试按钮；真实读取 `navigator.gpu`。
- `src/native/engine.js`（渲染器）：不是 Three.js 壳——它自己用 `?raw` 汇入约 50 个 WGSL 着色器模块（`world / water / feather / rig / skylight / lake-optics / visibility-buffer / cull / oar / actors / cooking / trade / dyed / uplands / terrado / lajas / clipped / coverage / recovery / ruffle / fabric / buoyancy / likeness / depth-field / surface-light / compass / split-light` 等），组合 `frameCode`、`wetLight`、`lightCode` 等管线代码；`surfacePrograms(compact, clip, late, materials)` 为在线游玩与离线验证生成同一套模块，Mac 使用 `compact` 材质着色器降低 Metal 编译器压力；自建反向深度（`depthCompare: 'greater'`）、可见性缓冲、split light 等。
- `test/air-tuck.test.js` 抽读：对 `raptor()` 翼型与 `carve` 姿态状态机做数值断言——30/60/120 Hz 下收翼时初级飞羽后掠范围、侧倾时高侧翼展开宽度、贴墙/收翼/窗内视角对相机跟随的影响，以及状态机在无推力/松键时必须把 `foldSweep` 归零。是真正针对飞行手感与相机行为的回归测试，不是占位。
- `prompts/README.md`（10.5 KB）：按日期（12 月 12–15 日）原样保留开发对话提示词——作者用多路 Agent 并行推进“纯图形”“飞行手感”“新城市场景”，并明确要求“超级写实 / 滑墙 / 抓爪 / 慢动作”等玩法。这说明项目是 **Agent 驱动的长程构建**，而提示词本身就是可复用的工作流样本。
- README 诚实写明：首次访问下载约 305 MB；无音频；Mac 用 compact shader 且有兼容模式；城市为艺术化重建（压缩距离、虚构细节）；`npm ci && npm run dev` / `npm test` / `npm run live` 可本地跑；`capture/` 提供 120 fps 成片配方与 `verify.py`。

**扣分点与保留意见**：仓库约 520 MB、含大量二进制美术资产；仅 1 位作者、8 次提交，最近推送在 4 天前；未整仓克隆实跑 `npm test` 与 WebGPU 页面；玩法/画面效果以在线 Demo 与源码为准，未做独立帧率复测。

## 3. 四维打分

| 维度 | 得分 | 说明 |
| :--- | :---: | :--- |
| 震撼度与原创性 | 2.8 / 3 | 浏览器内 WebGPU 自研渲染器 + 94 万字节 WGSL + 305 MB 流式城市 + 完整飞行手感；规模与完成度远超一般 Demo |
| 源码真实性与工程质量 | 2.8 / 3 | 815 个源码文件、142 个行为测试、源码美术与 Blender 研究文件、第三方素材署名、启动失败恢复；扣分为单作者、未本地复跑 |
| 可蒸馏与复用价值 | 1.6 / 2 | 流式网格分页边下边编译、compact 材质 shader 兼容 Metal、脚本化成片 → 可玩飞行、以及“多 Agent 并行 + 提示词留档”工作流 |
| 信噪比与活跃度 | 1.6 / 2 | README 克制且主动披露限制；扣分为仓库体量巨大、停更 4 天、无 release |
| **合计** | **8.8 / 10** | **PASS** |

## 4. 核心原理拆解

1. **自研 WebGPU 渲染器而非引擎壳**：渲染器按材质/通道拆成数十个 WGSL 模块再在运行时拼接（`frameCode = frameHeader + skyIrradiance` 等），用反向 Z、可见性缓冲、split lighting 与 lake/water 专用光学着色器；同时保留一套 `compact` 材质路径，专门绕开 Mac Metal 编译器对超大 shader 的编译压力，并能从图形中断中自动重启一次。
2. **流式城市几何**：首次进入按页下载约 305 MB 城市网格/光照/图集，边下载边编译 WebGPU 管线，进度条由网络/地形/贴图三阶段权重合成——把“大世界首屏等待”变成可解释、可恢复的启动流程。
3. **同一套飞行物理服务两种手感**：街机与写实模式共用城市风场、近距辅助与接触动作；写实模式加入无动力拉升、手动振翅、能量-高度转换与更稳的追尾相机。`test/` 用 30/60/120 Hz 数值断言把“掠水/收翼/贴墙/抓爪”等手感行为钉住。
4. **提示词即开发文档**：`prompts/README.md` 原样记录作者如何指挥多个 Agent 分别攻坚图形、玩法与场景，并把离线成片路径（`capture/`）与可玩版本统一到同一渲染模块，避免“视频好看但游戏玩不了”。

## 5. 为我所用（Actionable Distillation）

- **最小试用**（Node 22.12+、桌面 Chrome 硬件加速 WebGPU；直接玩在线版或本地起）：
  ```bash
  git clone https://github.com/nim442/cdmx-eagle.git && cd cdmx-eagle
  npm ci && npm run dev     # 本地 Vite 地址；首次加载约 305 MB 资产
  npm test                  # node --test，142 个行为测试
  # 在线试玩：https://nim442.github.io/cdmx-eagle/ ；写实模式加 ?flight=realistic
  ```
- **可迁移的 4 个模式**：
  1. **大 shader 的兼容降级路径**：为主流桌面 GPU 保留完整 WGSL，同时维护一份语义等价的 `compact` 版本，用 URL 参数与自动重试切换——对 Metal/移动端尤其有用；
  2. **流式资产 + 启动阶段进度**：把下载/解码/管线编译拆成有名称的阶段并合成单一进度，启动失败时保留错误详情与兼容模式入口；
  3. **手感回归测试**：用固定步长（30/60/120 Hz）驱动运动状态机，断言关键几何/相机量（翼展、后掠、滚转、跟随距离），比“肉眼觉得还行”可靠；
  4. **多 Agent 并行开发留痕**：把真实设计提示词按日期归档进 `prompts/`，既是项目史，也是可复用的 Agent 协作样本。
- **工程借鉴**：`CREDITS.md` 对第三方素材逐项署名、`art/` 保留 Blender 源文件、`capture/` 把 120 fps 成片流程脚本化——“可玩 + 可拍 + 可追溯来源”是 3D Demo 仓库的完整交付形态。

## 6. 已核实出处

- https://github.com/nim442/cdmx-eagle （核验日期 2026-12-21；MIT）
- 在线 Demo：https://nim442.github.io/cdmx-eagle/ （HTTP 200）
- 源码与文档：`README.md`、`prompts/README.md`、`src/native/game.js`、`src/native/engine.js`、`test/air-tuck.test.js`、`package.json`
