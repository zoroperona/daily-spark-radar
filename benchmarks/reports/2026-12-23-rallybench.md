# 验真报告 · `matthewthedude/rallybench`（2026-12-23）

- **赛道**：`gamedev-3d`
- **验真轨道**：Track A（确定性探针 + 核心源码/文档抽读 + 浅克隆本地实跑测试/类型检查/生产构建 + 在线可达性）
- **结论**：**PASS**，总分 **9.0 / 10**
- **仓库**：https://github.com/matthewthedude/rallybench （代码 MIT；模型/贴图/声音/图片 CC BY 4.0）
- **定位**：把一段 45 秒 Blender Cycles 电影镜头压成浏览器里可驾驶的 1.5 km 湿滑森林拉力赛段——自研 WebGPU 渲染器、480 Hz 车辆物理与实时合成音频，不用任何游戏引擎或框架。

## 1. 硬探针与公开信号

| 指标 | 值 |
| :--- | :--- |
| Stars / Forks / Open Issues | 62 / 11 / 2 |
| 建仓时长 / 首推 | 1 天（2026-12-22T12:29:19Z 建仓，20:40Z 最后推送） |
| 文件总数 / 源码 / 文档 | 604 / 398 / 38（代码占比 **0.66**） |
| 代码体积 | 3,687,714 B（TypeScript 1,879,112 + **Python 1,118,866**（离线烘焙管线）+ **WGSL 458,823** + JavaScript 120,654 + C++ 51,542 + CSS/HTML） |
| 行数（本地统计） | `src/` TS + WGSL 13,962 行，其中 42 个 `src/render/wgsl/*.wgsl` 共 2,823 行 |
| 资产 | `public/assets` 216 MB（23 个 `.pack`、104 张图；整车/植被/光照/音频都已烘好，开箱即玩） |
| 测试 / 校验 | `hasTests: true`；本机 `npm install` 后：`test/physics.test.ts` **141 / 141**、`test/damage.test.ts` **65 / 65**、`track.test.ts` / `scores.test.ts` / `pace.test.ts` / `body.test.ts` 全过；`test/crash.test.ts` 因本机缺 `ffmpeg` 未跑（测试需用 ffmpeg 解 Ogg 音效片段） |
| 类型检查 / 构建 | `npx tsc --noEmit` 退出码 0；`npm run build` 完整通过：Vite 966 ms 打包 124 文件 / 225.8 MB，`tools/manifest.mjs` 125 文件，`tools/check_release.mjs` 校验 **159 文件 / 227.2 MB，0 Blender 源文件、0 压缩包，“Nothing private found”** |
| Manifest / License | `package.json`（唯一运行时依赖 `meshoptimizer`；devDeps：typescript 7 / vite 8 / puppeteer-core）；MIT + CC BY 4.0 |
| 贡献者 / 提交 | 1 人（`matthewthedude`）· 7 次提交，全部在 12-22 |
| redFlags | 空 |
| 在线试玩 | https://rallybenchbymatthewabides.xyz HTTP 200（Cloudflare Pages，另附排行榜 `functions/`） |

## 2. 核心源码与文档抽读

**核实为真的部分**
- **双图层渲染**（`docs/ARCHITECTURE.md` + `src/render/cabin.ts`）：窗外世界另算一张略小、有自己的 TAA 与快门运动模糊的画面，先画一个座舱遮挡壳，只着色约 40% 的窗内像素；座舱/驾驶员/湿玻璃作全分辨率层叠在已收尾的世界层上，玻璃采样模糊后的世界层并做雨滴折射；最后统一走曝光、泛光、太阳星芒、光晕、胶片密度曲线 3D LUT 与颗粒。注释里明确：`cabin.ts` 是 "The car in the picture. From the driver's seat it is a layer of its own over the finished world"。
- **Cycles 烘焙的座舱光传输**（`docs/ARCHITECTURE.md#light`）：车周方向球拆成 24 个平滑 lobe（8 方位角窗 × 3 仰角带，权重和为 1）；离线用 Cycles 对座舱每个 texel 烘出 `T_i(x)`（仅第 i 个 lobe 亮、含全反弹时的出射辐射度）；运行时每帧用 128² 环境立方图的 24 个 lobe 颜色做 `light = Σ T_i · L_i`，所以树影掠过时座舱内的光会实时闪烁。道路/地面另带天空光烘焙图 + 沿赛道的环境立方体体积。
- **494,000 株植物是几何**：80 种植物的叶片/针叶/细枝在 3–5 个 LOD 间覆盖同一面积与颜色，远处用图集，compute `cull` pass 输出 LOD 列表与 indirect draw；`src/render/ground.ts`、`src/world/scatter` 等按赛道坐标 `(s, d)` 组织。
- **实时物理**（`src/physics/` 10 个模块：car / tyre / powertrain / collide / hands / params / ai …）：单刚体 + 四轮，**480 步/秒**，组合滑移动力学轮胎力、积水抬轮、涡轮、三套差速锁；`test/physics.test.ts` 141 项覆盖并实测单帧物理耗时约 **0.035 ms**（best of eight）。
- **风声/引擎是算出来的**（`src/audio/engine.ts`）：直列五缸、点火顺序 1-2-4-5-3 每 144° 点火、不等长排气歧管与缸间差异产生半阶谐波；涡轮、直齿变速箱啸叫、路面、雨刷、风噪都在 AudioWorklet 实时合成，只有碰撞片段是 Freesound 录音（193 段）；README 称约占单核 3%。
- **测试与发布闸门**：`tools/check_release.mjs`、`tools/manifest.mjs` 在构建时清点私有字词/遗留文件/Blender 文件；`docs/` 22 篇专题文档（light / rain / road / physics / audio / vegetation / probes …）逐机制说明，并在 README 与 doc 里主动写明局限（只在 Apple M4 Pro 与一张快显卡上验证、手机上只显示提示页、首次加载约 220 MB）。

**扣分点与保留意见**
- **极早期**：建仓仅 1 天、62★、单作者 7 次提交，无 Release / 版本标签；“Everything here was made by Claude Opus … directed by Matthew Abides”，尚未经过外部长期维护与多人复核。
- **仓库 448 MB**（克隆后），其中 216 MB 是预烘资产；离线重烘需要外部 `rallybench-film` 仓库 + Blender 5.2 + 12 GB 显存显卡与约 20 GB 中间文件，本轮未复烘。
- 本机无 `ffmpeg`，`crash.test.ts` 未跑；无 WebGPU 浏览器环境，未复跑画面帧率与手感；`npm run build` 的私有字词检查未提供 `.release-private` 词表（仅说明“不含仅作者知道的词”）。

## 3. 四维打分

| 维度 | 得分 | 说明 |
| :--- | :---: | :--- |
| 震撼度与原创性 | 3.0 / 3 | 把 Cycles 电影镜头压到 16 ms 一帧且可驾驶：双层渲染 + 24 方向烘焙座舱光传输 + 49.4 万株程序化植被 + 湿路反射/挡风玻璃雨滴模拟 + 实时五缸音频 + 480 Hz 物理，零游戏引擎 |
| 源码真实性与工程质量 | 2.7 / 3 | 3.69 MB 源码 / 398 文件 / 42 个 WGSL，本地物理、损毁、赛道、计分、节奏、驾驶员 6 组测试全过，类型检查与完整生产构建/发布检查通过；扣分为 1 天新仓、缺 ffmpeg 未跑音频崩溃测试、未跑 GPU 画面 |
| 可蒸馏与复用价值 | 1.9 / 2 | “世界/座舱分层各用各的 TAA 与运动模糊 + 遮挡壳只着色窗内像素”“24 lobe 烘焙 PRT + 实时环境立方图重打光”“电影资产→网页数据包 + 清单/私有泄漏检查”都是可直接迁移的图形/工具链模式 |
| 信噪比与活跃度 | 1.4 / 2 | 文档精确、克制、大量实测数字与限制说明；但刚发布 1 天、单人作者、无 Release、资产体积大 |
| **合计** | **9.0 / 10** | **PASS** |

## 4. 核心原理拆解

1. **一座舱两套时间**：座舱在画面里几乎静止，窗外世界高速掠过；同一套 AA/动态模糊无法同时照顾两者。把窗外世界单独渲染并做自己的 TAA/快门模糊，座舱全分辨率叠加，窗内只着色约 40%——用结构拆分省算力又消除座舱拖影。
2. **光在能烘的地方烘、该实时的地方实时**：座舱接收的光全部穿过车窗，方向空间低维，所以离线烘 24 个 lobe 的逐 texel 光传输矩阵；运行时只算 24 个方向当前亮度并线性组合，得到带全反弹的路径追踪级软光，还能随树影实时变化。
3. **植被用“同面积同色多级替身”而非简单减面**：各 LOD 覆盖相同面积、每高度颜色一致，加 compute cull 输出 indirect draw，近景远景切换不跳变，才能放心堆到 49.4 万株。
4. **物理与声音共用一份车辆状态**：480 Hz 刚体/轮胎/差速锁模型既喂操作手感也喂音频合成（五缸点火、涡轮、变速箱、轮胎与湿路噪声），使声音随转速/负载/打滑实时变化而不是播放录音。

## 5. 为我所用（Actionable Distillation）

- **本地跑起来**（Node ≥ 22.18）：
  ```bash
  git clone https://github.com/matthewthedude/rallybench && cd rallybench
  npm install
  npm run dev          # http://localhost:5199；/?film=150 台词帧对照，/?auto=1 电脑代驾
  node test/physics.test.ts && node test/damage.test.ts
  npm run build        # 内含 tsc + vite + 资产清单 + 发布前私有内容检查
  ```
- **可直接借鉴的 4 个模式**：
  1. **分层渲染 + 遮挡壳**：第一人称/座舱类画面把“窗外动态世界”和“近景静态内饰”拆成两层，各自设定分辨率/历史/模糊；用简化遮挡壳做窗内可见性，只对着必要像素跑昂贵 pass。
  2. **低维方向基 PRT**：对只有有限受光方向（车窗）的空间，离线烘 24×N 的传递矩阵、在线用环境立方图重估各基底亮度——比实时 GI 便宜得多且能保留全反弹软光。
  3. **资产发布闸门**：`manifest.mjs` + `check_release.mjs` 在打包阶段校验文件白名单、大小、禁止源文件/归档与私有词，适合任何“离线烘焙 → 静态网页资产”项目。
  4. **同面积多 LOD + compute cull**：植被/碎片用“覆盖面积与颜色一致”的 LOD 替身，配合 compute 写 indirect draw 列表，避免近远景跳变。
- **工程写法**：把每个模块的坐标系、单位、矩阵约定、渲染 pass 顺序与已知限制写进 `docs/ARCHITECTURE.md` 与专题文档，代码里用极短注释点明职责，便于 Agent/新人接力。

## 6. 已核实出处

- https://github.com/matthewthedude/rallybench （核验日期 2026-12-23；MIT + CC BY 4.0；v1.0.0 package.json）
- 在线试玩：https://rallybenchbymatthewabides.xyz （HTTP 200）
- 源码与文档：`docs/ARCHITECTURE.md`、`src/render/cabin.ts`、`src/physics/*`、`src/audio/engine.ts`、`src/render/wgsl/*.wgsl`、`test/*.test.ts`、`tools/check_release.mjs`、`package.json`
- 姊妹电影工程：https://github.com/matthewthedude/rallybench-film
