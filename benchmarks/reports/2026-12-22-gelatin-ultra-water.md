# 验真报告 · `IanCadle/gelatin-ultra-water-native`（2026-12-22）

- **赛道**：`gamedev-3d`
- **验真轨道**：Track A（确定性探针 + 核心源码抽读 + 浅克隆本地实跑 598 项测试 + 在线 Demo 可达性）
- **结论**：**WATCHLIST**，总分 **7.6 / 10**
- **仓库**：https://github.com/IanCadle/gelatin-ultra-water-native （MIT）
- **定位**：基于 `@gelatin/engine` 的 WebGPU 交互式海岛 Demo——可自由飞行/开摩托艇/潜入珊瑚礁，核心看点是自研海面着色与 15 层程序化空间音频，全部打包成零 GLB 的单文件 HTML。

## 1. 硬探针与公开信号

| 指标 | 值 |
| :--- | :--- |
| Stars / Forks / Open Issues | 61 / 15 / 0 |
| 建仓时长 / 日均星速 | 5.8 天 / 10.5★ |
| 文件总数 / 源码文件 | 426 / 367（代码占比 **0.86**） |
| 代码体积 | 3,228,080 B（JavaScript 3,005,996 + HTML 97,663 + C++ 93,884 + CSS/Python/C#/CMake 等） |
| 测试 / 校验 | 探针 `hasTests: true`；浅克隆后 `npm install`（安装 `@gelatin/engine` ^1.7.3 + lil-gui）再 `node --test test/*.test.mjs`：**598 项 / 577 通过 / 0 失败 / 21 跳过**（约 33 s） |
| Manifest / License | `package.json`（`@gelatin/engine`、lil-gui、vite）；MIT |
| 贡献者 / 提交 | 2 人（`IanCadle` 11、`maxliebscher` 1）/ 12 次提交；最近推送 2026-12-19T12:34:30Z |
| Releases | `v2.0.0` → `v2.0.3`（4 个）；GitHub Actions「Publish Ultra Water 2.0.3」success |
| redFlags | 空 |
| 在线 Demo | https://iancadle.github.io/gelatin-ultra-water-native/ HTTP 200 |

## 2. 核心源码抽读

**核实为真的部分**
- `src/` 共 66 个文件约 1.3 MB：`src/water/OceanSurface.js`（约 50 KB）+ `src/water/waterWgsl.js`（约 31.5 KB）+ `src/water/Spray.js`（约 35 KB）构成自研海面。文件头明确列出实现：相机为中心的极坐标网格（384 角向、内圈几何级数半径 1→3000 m、外裙 60000 m，高度迟滞切换 384/192）；4 级联 LEAN 坡度方差 + Kaplanyan 几何抗锯齿 + Cox-Munk 未解析粗糙度 + 风斑；Eikonal 近岸碎浪 + 卷唇 + Cauchy-Poisson 冲击环 + 弯曲尾流；投影 Snell 折射 + Beer-Lambert 吸收 + 碎浪带浊度；图集 SSS + 破浪唇辉光 + 带粗糙度的电介质 Fresnel；基于 Hillaire 天空立方图的半分辨率 mipmap 平面反射；GGX 太阳高光 + 泊松微面闪烁；两相流动侵蚀泡沫 + 礁石脉动裙边 + 水线消失膜；水下 Snell 窗与全内反射（在 alpha 写负距离供 `UnderwaterPass` 使用）；共采样 13 张纹理，压在 WebGPU 基线 16 张限制内。
- `src/scene/terrain.js`（约 139 KB）、`groves.js`（约 48 KB）、`jetSkiMesh.js`（约 32 KB）等以代码生成海岸、山谷、悬崖、植被、礁石与摩托艇；`native/photo/sources/` 6 张生成图提供地质/植被/沙/泡沫/天空材质细节；`src/engine/PostFX.js`（约 41 KB）做后处理；`scripts/island/audio/*` 15 层程序化立体声由 AudioWorklet 混音，随位置/朝向/入水/摩托艇状态变化。
- 测试与发布：118 个测试文件，本地 577 项通过，覆盖几何、水体、音频、控制与发布物校验；`scripts/island/deploy.mjs --standalone` 从 `docs/` 重建单文件 `Ultra-Water.html` 并校验 SHA-256；4 个 Release 与 Pages 部署工作流成功。README 给出性能口径：RTX 3060、1080p、4× MSAA、反射开、动态分辨率关时，23,760 步回放平均 185.57 完成帧/秒（均值间隔 5.39 ms，P99 8.02 ms，最长 23.33 ms；仅 3 个间隔超过 16.67 ms）。

**为什么只进观望**
- **本体是“基于外部引擎的展示作品”**：`package.json` 直接依赖 `@gelatin/engine`（另一个独立仓库 `IanCadle/Gelatin`，79★，2026-12-13 建仓，定位零依赖 WebGPU/WebGL2/软件/WASM 3D 引擎）。渲染引擎、场景框架与发布管线来自 Gelatin，本仓库的原创贡献集中在海面着色/极坐标网格/程序化海岛内容与音频；作为“独立项目”的范式与可复用性弱于引擎本体。
- **仓库含大量构建产物与重复文件**：`docs/materials-1.js`、`materials-2.js`、`materials-3.js` 各 8.8 MB 完全相同，`docs/index.html` 6.5 MB，拉高了体积与噪声；README 说明仅在 Windows x64 上验证过构建（Node/Vite 8.4.4/Gelatin 1.7.3）。
- **活跃度与规模有限**：61★ / 15 fork、12 次提交、最近推送停在 3 天前；性能数字为作者在 RTX 3060 上的自测，本机未复跑 WebGPU 画面与帧率。

**已经核实为真的部分**：本地 577 项测试真实通过、`OceanSurface.js` 实现与注释具体到公式与纹理预算、在线 Demo 可达、4 个 Release 与发布工作流真实、README 对声画内容与控制的说明详尽。

## 3. 四维打分

| 维度 | 得分 | 说明 |
| :--- | :---: | :--- |
| 震撼度与原创性 | 2.2 / 3 | 海面着色深度可观（极坐标网格、4 级联坡度方差、Eikonal 碎浪、Snell 窗/TIR、13 纹理预算）且整岛零 GLB；但底座是外部 Gelatin 引擎，本仓库是 showcase |
| 源码真实性与工程质量 | 2.6 / 3 | 66 个源文件 1.3 MB + 118 个测试文件，577 项本地通过，发布带 SHA-256 校验；扣分为构建产物重复、仅 Windows 验证、停在 3 天前 |
| 可蒸馏与复用价值 | 1.5 / 2 | 海面渲染与程序化音频的分层实现可借鉴，但与 Gelatin 深度耦合，移植需剥离引擎依赖 |
| 信噪比与活跃度 | 1.3 / 2 | 文档诚实、测试扎实；扣分为星量小、提交少、依赖外部引擎 |
| **合计** | **7.6 / 10** | **WATCHLIST** |

## 4. 触发 PASS 的条件

- 引擎能力沉淀到 `IanCadle/Gelatin` 本体或把海面模块拆成可独立复用的包/文档，明确边界与许可证；
- 清理 `docs/` 重复构建产物，给出非 Windows 构建与多显卡实测；
- 持续维护并出现独立于展示场景的复用案例。

## 5. 已核实出处

- https://github.com/IanCadle/gelatin-ultra-water-native （核验日期 2026-12-22；MIT）
- 父引擎：https://github.com/IanCadle/Gelatin （MIT，79★）
- 在线 Demo：https://iancadle.github.io/gelatin-ultra-water-native/ （HTTP 200）
- 源码与文档：`README.md`、`package.json`、`src/water/OceanSurface.js`、`src/water/waterWgsl.js`、`src/scene/terrain.js`、`test/*.test.mjs`、`scripts/island/deploy.mjs`
