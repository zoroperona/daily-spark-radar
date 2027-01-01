# 验真报告 · `voyager-so/three-waterworks`（2027-01-01）

- **赛道**：`gamedev-3d`
- **验真轨道**：Track A（仓库硬探针 + 源码抽读 + 本机跑全量单测与类型检查）
- **结论**：**PASS**（四维 **8.7 / 10**）
- **仓库**：https://github.com/voyager-so/three-waterworks （Apache-2.0 / MIT 双许可，2026-12-28 建仓；npm `three-waterworks@0.4.1`）

## 1. 候选是什么

面向 Three.js r188（WebGPU）与 React Three Fiber 9 的实时水体库：长波谱涌浪 + 短波纹 + 破碎浪冠与风中泡沫；海岸（网格或高度场驱动的、拍岸、冲流、湿沙、潮汐、可脚本化的卷浪管）；河流与洪水（泡沫顺流拉伸、局部深度/流速采样）；浮力（浮筒或闭合船体网格、对水面采样驱动尾迹）；水下光照与折射（太阳光柱、水面分割视角）；粒子水体与瀑布；以及 28 个可在线游玩的场景与一个面向 Agent 的 `three-waterworks` Skill。

## 2. 确定性探针

`node scripts/audit_repo.mjs voyager-so/three-waterworks`：

- 139★（核验时 API 140★）/ 20 fork / 0 open issues，3.7 天，Apache-2.0（仓库同时含 `LICENSE-MIT` 与 `LICENSE-APACHE`），`hasTests: true`，`redFlags` 空；769 文件 / 570 源码（0.74）/ 1.79 MB（TypeScript 1.73 MB）；7 个 `package.json`；仓库体积约 40 MB。
- 仓库树 803 条目：558 个 `.ts`（`src/` 159、`tests/` 178、`demo/` 285）、109 个 `.webp` 素材、`docs/` 21 篇文档（含 `PROFILE.md` 硬件基线与逐场景帧时间表）、`skills/three-waterworks/SKILL.md`、`examples/` 6 个示例、`site/` 站点与 `scripts/` 打包守卫。
- 源码体量：`src/` **23,159 行 TypeScript**（`interaction.ts` 503、`river-surface.ts` 488、`particles/optics.ts` 483、`submerged.ts` 428、`carried-foam.ts` 422、`particles/flip.ts` 409、`spectral/bluewater.ts` 390…）。
- 测试：`tests/` 173 个 `.test.ts`，`grep -c "^test("` 共 610 处；`npm test` 分 3 片并发跑。
- 发布与元信息：npm `three-waterworks@0.4.1`（unpacked 1,379,070 B，2026-12-30 发布）；仓库 6 次提交（v0.1.0 → v0.4.1，全部为 `Release three-waterworks vX`），作者署名 `Voyager contributors`，GitHub contributors API 为空；1 watcher、0 issue。

## 3. 核心源码抽读

- `src/spectral/bluewater.ts`：相机跟随的 64×64 细密网格 + 向外五次方拉伸到地平线的外围网格；着色器用 `three/tsl` 的 `wgslFn` 写 `oceanSlope` / `oceanNormal` / `oceanLight`——把涌浪与短波斜率、阵风能量、背风面毛细波遮蔽、掠射角下斜率方差转第二矩（GGX 长尾匹配）、风向与泡沫耦合；`oceanNormal` 对背面朝向视线的面逐像素重定向而不是粗暴 clamp。是真实调过的图形工程，而非示例拼装。
- `tests/breaker.test.ts`：对 `breakerProfile(i, t)` 做 ±26 格点 × 64 时刻的连续性/范围断言（周期 `BREAKER_PERIOD` 首尾一致、`curl ∈ [0,1]`、`height ∈ [0,3]`、隐藏端点高度为 0）、唇部翻转/下砸/衰减曲线断言、`NaN`/`Infinity` 抛 `RangeError`、`dispose()` 后场景清零、接缝处第二条绘制带的范围断言。
- `docs/PROFILE.md`：列出 28 个场景在 Apple M5 Max / 无头 Chrome 159 / 1080p High 下的 GPU p50/p95 帧时间（p95 3.6–14.9 ms），并写明“测量时还有其他程序在跑，预计有数毫秒波动”。
- `skills/three-waterworks/SKILL.md`：给编码 Agent 的接入步骤（`createOcean` / `createBluewater` / `createCoast` / `createRiverSurface` / `createFloat` / R3F 组件 / WebGL2 回退 / 排障），按“先一帧可见，再验运动与 dispose”组织。

## 4. 本机实跑（macOS arm64，Node 22.19）

- 通过 GitHub API 拉取 main 分支 tarball 并 `npm ci`（依赖含 three 0.188、typescript 7.1.2、tsx、vite、playwright-core 等，安装成功）。
- `npm test`（`tests/unit.mjs`，3 分片并行 `node --import tsx --test`）：**620 项测试全部通过**（198 + 218 + 204，三片各约 6.7–7.6 s，总计约 22 s），`fail 0`、`skipped 0`，退出码 0。
- `npm run check`（`tsc --noEmit`）：退出码 0，无类型错误。

## 5. 扣分点与未验证项

- **未做浏览器实渲**：本机没有跑 WebGPU 场景（无头 Chrome 截图/帧时间未复现）；`docs/PROFILE.md` 的 28 场景 p95 帧时间与 README 的宣传图仅作参考。核心数学/几何/生命周期由 620 项单测覆盖，但着色器在真实 GPU 上的画面质量与性能未亲眼验证。
- 仓库非常年轻（3.7 天、6 次提交、作者为匿名聚合身份、0 issue、1 watcher）；没有公开的外部贡献记录或长期维护轨迹。
- 分项：震撼度与原创性 2.7/3、源码真实性与工程 2.7/3、可蒸馏与复用 1.9/2、信噪比与活跃度 1.4/2 = **8.7**。

## 6. 核心原理拆解

1. **“外观”与“质量档”解耦**：`oceanPreset('tropical','medium')` / `bluewaterPreset('atlantic','medium')` 把美术风格（tropical/atlantic/storm/sunset/lake）和计算负载（low/medium/high）拆成两组独立选项，同一套场景可在不同硬件上降档而保持观感。
2. **长波谱 + 短波细节分层**：长波由谱带（`waveBands`）给出，短波用相机跟随网格的局部采样 + 解析斜率；斜率方差统一成 GGX 粗糙度参与高光，使海面高光在远处也不闪碎。
3. **物种齐全的水体状态机**：海洋、海岸（拍岸 + 卷浪 + 潮汐 + 湿沙）、河流（泡沫顺流拉伸）、粒子水（PIC/FLIP 求解器）、浮力（浮筒/闭合船体 + 尾迹 + 船体掩码）、水下折射同一套坐标系（米、+Y 向上、平均海平面 Y=0），组合时约定清晰。
4. **面向 Agent 的可验证工作流**：Skill 要求先跑通一帧、再验证运动与 `dispose()`；仓库自带 173 个无渲染单测文件锁定几何/时间/生命周期契约，Agent 改参数后有快速回归网。

## 7. 为我所用（Actionable Distillation）

- **最小试用**：
  ```bash
  npm install three@0.188 three-waterworks
  # 或看在线场景 / Playground：
  # https://voyager-so.github.io/three-waterworks/
  ```
  ```ts
  import { startOcean } from 'three-waterworks/start'
  const water = await startOcean({ look: 'sunset', quality: 'medium' })
  document.body.append(water.renderer.domElement)
  // 每帧 water.update(dt) → 渲染；销毁时 await water.dispose()
  ```
- **可直接抄的水体工程要点**：
  1. 相机跟随的细网格 + 外围非线性拉伸（`x + sign(x)*675*((|x|-13)/19)^5`），近处厘米级、远处到地平线，避免整片高密度网格；
  2. 用斜率方差而非单一法线宽度驱动 GGX，远处高光才稳定；
  3. 对掠射角/背面朝向的面做法线重定向，而不是 clamp 成同一个反射角；
  4. 把“外观档位”和“负载档位”拆开暴露给用户。
- **测试可抄**：把波浪剖面写成纯函数，用“周期首尾一致 + 值域 + 极值时刻 + NaN/Inf 抛错 + dispose 清零”这类确定性断言覆盖，GPU 画面之外的正确性也能锁住。

## 8. 出处

- https://github.com/voyager-so/three-waterworks （核验日期 2027-01-01；Apache-2.0 / MIT）
- npm：https://www.npmjs.com/package/three-waterworks
- 关键文件：`src/spectral/bluewater.ts`、`src/river-surface.ts`、`tests/breaker.test.ts`、`tests/unit.mjs`、`docs/PROFILE.md`、`skills/three-waterworks/SKILL.md`
- 完整报告：[benchmarks/reports/2027-01-01-three-waterworks.md](2027-01-01-three-waterworks.md)
