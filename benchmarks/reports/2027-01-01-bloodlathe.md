# 验真报告 · `Sstobo/bloodlathe`（2027-01-01）

- **赛道**：`gamedev-3d`
- **验真轨道**：Track A（仓库硬探针 + 源码抽读 + 纯 JS 测试实跑；Blood 引擎侧未本地执行）
- **结论**：**WATCHLIST**（四维 **7.9 / 10**）
- **仓库**：https://github.com/Sstobo/bloodlathe （MIT，2026-12-30 建仓）

## 1. 候选是什么

用 Blood 语言写的“一图进、会走的 3D 角色/生物出”管线，由编码 Agent 驱动：图像生成器只负责按八个方向画角色与法线“孪生图”，其余 3D 全部由普通代码完成——从轮廓雕出闭合身体、压出浮雕、贴彩绘、装真眼球、加帽子绑带、减面、拟合骨骼（65 根、Quaternius UAL 命名）、装预制手掌脚掌、按体重算站姿与走路、加长袍/头发/翅膀、切成分离部件，最终输出不超过 33,000 三角面 / 6 MB 的 `.glb`（`better` 档约 4 倍细节）。支持人形、四足动物、鱼、多颈兽、蛇、多足爬虫、蜈蚣与无骨骼道具（车/船/建筑）。

## 2. 确定性探针

`node scripts/audit_repo.mjs Sstobo/bloodlathe`：

- 266★ / 32 fork / 1 open issue，1.3 天，MIT，`redFlags` 空；411 文件 / 56 常规源码（0.14）/ 387 KB（JavaScript 232 KB、Shell 111 KB、HTML 38 KB、Perl 3.6 KB、C 2.5 KB）；仓库约 28 MB（含 `film.mp4` 7.96 MB 及大量 GLB/图片素材）。
- 探针不识别 `.blood`：实际有 **266 个 `.blood` 文件 / 43,997 行**，其中 **41 个 `*_tests.blood`**；`studio/` 下有 28 个 `.mjs`（707 行）；`engine/model/`（`model.blood` 24 KB、`write.blood` 10 KB、`attack.blood`、`pose.blood`、`retell.blood`）、`engine/physics/{cloth,air}/`（`worn.blood` 749 行、`worn_tests.blood`）、`engine/play/moves/`（`walk.blood` 650、`ragdoll.blood` 650、`stride.blood`、`leap.blood`…）、`studio/bloodlathe/{spin,light,weight,arms,perform,wear,explode,parts,kit}/`、`library/parts/{animals,fish,humanoid}/`（约 35 个现成骨架/动作 GLB）。
- 贡献者：`Sstobo` 48 次 + `claude` 52 次（至少 100 次提交）；建仓数小时内合并 PR #28。
- CI：`.github/workflows/check.yml` 在 ubuntu-24.04 与 macos-15 上按新手流程 `./bloodlathe setup`，逐个 `blood build` 所有 `studio/bloodlathe/*/package.blood`，跑 `blood check`、`node --test '*.test.mjs'`、`blood test --timeout 240`；另有 `newcomer.yml`。

## 3. 核心源码与文档抽读

- `engine/model/model.blood`：读 `.glb` 的引擎数据结构——`POINT: u64 = 56`（每点 56 字节：位置 3×f32、法线 3×f32、贴图坐标 2×f32、4 个骨骼 u8、4 个权重 u8、原始位置 3×f32、kind）、`Part`（含 `_COAT` 毛发与 `_HOLD` 松紧权重）、`Material`（法线/浮雕/皮肤散射/清漆/薄片/裁剪 alpha/彩绘映射）、`Track` / `Move`（骨骼轨道 + 位移路径 `path` + 出招时刻 `hits`）；注释直接对应 glTF extras，说明输出与引擎读取是同一套格式。
- `docs/how-it-works.md`：逐步说明 `spin → light → stand → arms → move → wear → fit → wings / four arms → explode` 各步产物与检查图片；解释为什么“每块皮肤只认一张图”“眼睛绝不画上去而是真眼球”“手和脚的预制件”“浮雕来自法线孪生图”“部件是从成品按骨架切出来的”。
- `docs/in-your-game.md`：输出 GLB 规格（米制、+Y 向上、沿 +Z 朝向、T-pose、65 根 Quaternius UAL 命名骨骼、独立 `eye-left`/`eye-right`），并给出 `extras` 中 `path`/`hits` 的消费代码（非循环招式自带位移路径与命中时刻）。
- `AGENTS.md`（12.6 KB）：给 Agent 的完整 SOP——先 `./bloodlathe skeletons` 选最接近的骨架；`./bloodlathe make NAME PICTURE.png "..." BODY` 或回答 JSON schema 问题；用 `watch NAME` 持续把每一步图片立即发给用户；`fast` 只用于试玩；每次都回到 `next NAME` 看还差什么；失败/走样要当场告诉用户。

## 4. 本机实跑与限制

- 纯 JS 测试：`node --test $(find . -name '*.test.mjs')` → **42/42 通过**（`bodies`、`brief`、`close`、`fast`、`steps` 共 5 个测试文件，约 0.56 s）。
- **Blood 工具链不可用**：本机 `blood` 未安装；`tools/blood/install.sh` 从 `anomalyco/blood` GitHub Releases 下载对应平台工具链（macOS arm64 包约 131 MB），本轮到 GitHub 的直连带宽不足，未安装；因此 `blood test`、`blood build` 与 `./bloodlathe` 的核心构建步骤**未本地运行**。
- 图像生成依赖：默认建议 Codex/ChatGPT 图像工具画八向图（也可用其他图像工具按 `orders` 输出的提示词手工生成）；没有图像工具时流程会停在等待图纸。

## 5. 为何只进观望

- 核心宣称（一张图 → 带骨骼、动作、可导入游戏的 GLB）完全依赖 Blood 0.0.22+ 工具链与图像生成器，本机无法端到端验证；只验证到 JS 编排层 42/42 测试与 44k 行 Blood 源码存在且结构扎实。
- 作者自己标注 “early trial and it changes fast. Things will break”；建仓 1.3 天、版本还在快速变动。
- stage 预览页“ready-built, without its full source”——只有展示页不开源，不影响核心管线但需知情。
- 分项：震撼度与原创性 2.8/3、源码真实性与工程 2.2/3（未本地跑 Blood、依赖外部工具链）、可蒸馏与复用 1.8/2、信噪比与活跃度 1.1/2 = **7.9**。

## 6. 触发 PASS 的条件

- 在本机安装 Blood 工具链并跑通 `blood test`，再用一张合成角色图完成 `start → orders → build`，实际打开 `out/figure/NAME/NAME.glb` 验证骨骼/动作/部件与文档一致；
- 或出现第三方复现与在 Unity/Godot/Blender 中导入使用的报告。

## 7. 出处

- https://github.com/Sstobo/bloodlathe （核验日期 2027-01-01；MIT）
- 关键文件：`AGENTS.md`、`docs/how-it-works.md`、`docs/in-your-game.md`、`engine/model/model.blood`、`engine/play/moves/{walk,ragdoll}.blood`、`studio/bloodlathe/skill/scripts/*.test.mjs`、`.github/workflows/check.yml`
- 完整报告：[benchmarks/reports/2027-01-01-bloodlathe.md](2027-01-01-bloodlathe.md)
