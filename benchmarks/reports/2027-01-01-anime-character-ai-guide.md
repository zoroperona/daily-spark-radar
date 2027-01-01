# 验真报告 · `toyxyz/Anime-Character-AI-Guide`（2027-01-01）

- **赛道**：`gamedev-3d`（雷达原归 `agents-coding`）
- **验真轨道**：Track A（仓库硬探针 + 源码抽读 + 本机实跑 Face Lab 拟合、重放一致性与回归检查）
- **结论**：**PASS**（四维 **8.6 / 10**）
- **仓库**：https://github.com/toyxyz/Anime-Character-AI-Guide （代码 MIT，指南/资产 CC BY 4.0，2026-12-30 建仓）

## 1. 候选是什么

给 AI Agent 用的**动漫风 3D 角色建模指南 + Face Lab 拟合工具包**：`Guide.md`（约 129 KB 的分段建模流程）、根 `AGENTS.md`（要求 Agent 先拟合脸部、询问用户选 Classic 还是 Curve-based 体型拟合，再细化轮廓、加服装/头发/配饰）、离线单文件浏览器查看器 `Face_Lab.html`，以及一套 Node CLI（`Engine/agent.cjs`、`Engine/face.cjs`、`Wrap/fit.cjs`、`Wrap/curves.cjs` 等）把参考图关键点 / 六条眼睑曲线 / 282 个脸部参数拟合成可导出的 `Fit.glb`、`Fit.obj`、`Fit.json` 与预览图。

## 2. 确定性探针

`node scripts/audit_repo.mjs toyxyz/Anime-Character-AI-Guide`：

- 578★ / 50 fork / 0 open issues，1.7 天，MIT（代码）+ CC BY 4.0（指南与资产），`redFlags` 空；370 文件 / 52 常规源码（0.14）/ 10.98 MB（HTML 10.34 MB + JavaScript 631 KB + Python 3.6 KB）；无测试目录但带 `Engine/check_*.cjs`、`Wrap/check.cjs`、`Wrap/checkStanding.cjs` 等回归脚本。
- 仓库 171 MB：112 个 PNG、72 个 JSON、35 个 GLB、33 个 CSV、31 个 `.cjs`、28 个 MD、20 个 `.js`、13 个 OBJ、11 个 SVG、8 个 HTML、3 个 WebP、1 个 Python；`Guide.md` 129,188 B；`Sections.json` 2,291 B；`Face_Lab/` 374 个条目。
- 源码体量（`Face_Lab/` 下 `.cjs`/`.js`）：**16,432 行**——`Engine/model.js` 3,156、`Wrap/wrap.js` 1,771、`Wrap/body.js` 1,648、`Wrap/standing.js` 923、`Engine/agent.cjs` 723、`Wrap/silhouette.js` 719、`Wrap/curves.js` 694、`Wrap/rig.js` 662、`Wrap/standingUI.js` 658、`Wrap/classic.js` 448、`Wrap/checkStanding.cjs` 420、`Engine/export.js` 316、`Engine/paint.js` 276、`Engine/check_lashes.cjs` 248…
- 贡献者：`toyxyz` 一人，5 次提交（建仓当天到次日）；核验时 0 issue。

## 3. 核心源码与文档抽读

- `Face_Lab/Engine/README.md`：`face-lab/v1` 与 `face-landmarks/v1` 两种输入；14 个关键点（左右眼水平与轮廓交点、下巴、下颌、内外眼角、上下眼睑中点、虹膜/角膜缘、眉、鼻、唇、嘴角 + 侧面鼻梁/虹膜/下巴 3 对）；可选六条眼睑曲线（每条 3–2,500 个坐标对）；`rms_px`、`relative_rms`、`clamped` 等拟合报告字段；`Parameters.csv` 列出 282 个脸部控制参数（68 基础 + 214 追加）；命令行 `node Engine/face.cjs Model/Face.json Result_Default` 输出调整值 JSON、基础 GLB、变形关键帧 GLB、截面 OBJ 等。
- `Face_Lab/Wrap/README.md`：Agent 任务序列明确要求“先解脸并评审，重放 Edit.json 校验逐字节一致；确认体型拟合方式；复制 Fit.json 加 `body` 顶层字段；先 `low` 再 `final` 两阶段跑 `Wrap/fit.cjs`；读 `bodyApplied`/`bodyAdjusted`/`addedLoops`；最后跑 `node Wrap/check.cjs`”。
- `Face_Lab/README.md`：详细列出 12 种脸型预设、5 种眼型、3D 睫毛、虹膜/眼睑/嘴唇/口腔等控件与 945 次口部校验等说明；`Engine/check_morph.cjs` 检查基础脸型 + 12 预设 + 5 眼型的变形键。
- `AGENTS.md`：给编码 Agent 的硬流程——先确认多边形预算、头发实现方式、是否隐藏被遮挡皮肤；脸部优先；体型必须询问 Classic（比例）还是 Curve-based（从站立正面 A/T 姿态提取对称可编辑轮廓，可选侧面辅助深度）；产物写入被忽略的 `work/`。

## 4. 本机实跑（macOS arm64，Node 22.19）

在 `Face_Lab/` 下：

- `node Wrap/fit.cjs --body-ranges` → 正常输出 24 个 Classic 体型字段（身高、身头比、颈长/粗细、躯干、肩、胸廓、胸部、腰、骨盆、臀、臂长/粗细、前臂、腕、手、腿、大腿、膝、小腿、踝、脚）的 slider 范围 JSON，退出码 0。
- `node Engine/agent.cjs Engine/GuidedExample.json FaceFitProbe` → 生成 `Fit.glb`（7,272,228 B）、`Fit.obj`（3,435,135 B）、`Fit.json`（6,563 B）、`Edit.json`（11,516 B）、`Preview.png`（278,763 B）、`Report.json`（56,694 B）、`Lines.svg`、`Profile.svg`。
- 重放校验：`node Engine/agent.cjs FaceFitProbe/Edit.json ReplayProbe` 后比较 `Fit.json` / `Fit.obj` / `Fit.glb`，**三份文件均逐字节一致**（`true / true / true`）。
- `node Wrap/check.cjs` → 退出码 0，逐例打印四边形数、`folds`（全空）、`maxEyeRatio`（如 #13–17：quads 3,368–3,448、maxEyeRatio 3.39–4.76）。
- `node Engine/check_morph.cjs` → 退出码 0，`{ cases: 18, checked: 619104, minimum: 1.8346939660183678e-7 }`。

## 5. 扣分点与未验证项

- 我们验证的是 **Face Lab 拟合工具链与回归检查**；没有在 Blender/其他 DCC 里把完整“参考图 → 角色 → 服装/头发 → 最终渲染”走完，也没有肉眼评审拟合出的 Preview.png 审美质量。
- 仓库 171 MB，主要为 112 张 PNG / 35 个 GLB 与 10.3 MB 单文件 HTML 查看器；对克隆与 CI 偏重。
- 建仓仅 1.7 天、单作者 5 次提交、0 issue，尚无外部社区校验；指南与文档为英文，工作流含较多人工确认步骤（需用户选择体型方案等）。
- 分项：震撼度与原创性 2.6/3、源码真实性与工程 2.7/3、可蒸馏与复用 1.9/2、信噪比与活跃度 1.4/2 = **8.6**。

## 6. 核心原理拆解

1. **把“捏脸”做成确定性求解器**：14 个屏幕关键点 / 六条眼睑曲线 → 残差最小化 → 282 个参数；同一 `Edit.json` 重放输出逐字节一致，可审查、可回滚、可做回归。
2. **脸部与体型分阶段、两档精度**：先脸后身；体型提供 Classic（24 个比例字段）与 Curve-based（站立正面轮廓 + 可选侧面深度）两条路径；`low` 笼架阶段先目检，再 `final` 细分并回拟合脸部。
3. **给 Agent 的硬流程写进 AGENTS.md**：读取哪些文件、何时必须向用户提问（体型方案、头发方案、是否隐藏皮肤）、产物只能写到 `work/`、交付前跑哪些检查脚本；比泛泛的“帮我建模”提示稳定得多。
4. **文档与资产即训练场**：`Guide.md` 129 KB + 大量对比图/验证报告/示例 JSON + 单文件离线查看器，让 Agent 与用户可以在浏览器里离线对照每一步形状变化。

## 7. 为我所用（Actionable Distillation）

- **最小试用**（本机已验证）：
  ```bash
  cd Face_Lab
  node Engine/agent.cjs Engine/GuidedExample.json FaceFit
  node Engine/agent.cjs FaceFit/Edit.json Replay
  node Engine/check_morph.cjs      # 18 案例 / 619,104 项检查
  node Wrap/check.cjs              # 体型回归
  ```
  在浏览器打开 `Face_Lab/Face_Lab.html` 可离线查看与调参。
- **可迁移的 Agent 工作流模式**：把“必须向用户确认的决定”写成显式清单（体型方法、头发实现、是否隐藏皮肤），把“求解—重放—逐字节比对”作为可审计的编辑协议，再用独立 check 脚本做回归。
- **可迁移的拟合设计**：输入层同时支持关键点与自由曲线；输出层同时给参数 JSON、低/高模 GLB、OBJ 截面与可读 SVG；报告里明确 `rms_px`、`clamped` 这类置信度字段——任何“参数化角色/造型工具”都可照此设计。
- **对 3D 角色管线**：需要动漫风头部时，可直接复用 Face Lab 的拟合与导出，再交给后续建模/绑定步骤；Face Lab 的 `face-lab/v1` JSON 也可作为你自己的角色编辑器的中间格式。

## 8. 出处

- https://github.com/toyxyz/Anime-Character-AI-Guide （核验日期 2027-01-01；代码 MIT，指南/资产 CC BY 4.0）
- 关键文件：`AGENTS.md`、`Guide.md`、`Face_Lab/README.md`、`Face_Lab/Engine/README.md`、`Face_Lab/Wrap/README.md`、`Face_Lab/Engine/agent.cjs`、`Face_Lab/Wrap/fit.cjs`、`Face_Lab/Engine/check_morph.cjs`
- 完整报告：[benchmarks/reports/2027-01-01-anime-character-ai-guide.md](2027-01-01-anime-character-ai-guide.md)
