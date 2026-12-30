# 验真报告 · `f/face-3d-skill`（2026-12-30）

- **赛道**：`gamedev-3d`（Claude Code 工具型 Skill：视频 → 3D 头像管线）
- **验真轨道**：Track A（确定性探针 + SKILL/脚本/资产结构抽读；未端到端运行）
- **结论**：**WATCHLIST**（四维 **7.8 / 10**）
- **仓库**：https://github.com/f/face-3d-skill （MIT，2026-12-27 建仓）

## 1. 候选是什么

一个给 Claude Code 的 Skill：向用户要几段手机拍的本人脸部视频，检查光线/清晰度/角度，然后在本机重建一个**可动、可调、有本人脸型/皮肤/眼睛/头发/表情的写实 3D 头**——输出离线可用的网页（three.js 查看器：转动、选情绪、调脸/眼/嘴/发/肤/光/相机滑块，眨眼呼吸、跟随指针）和可选的 Blender 文件（表情为 shape key）。明确写“视频和头像留在本机；未拍到的部分会列为猜测而不是隐藏”。

## 2. 确定性探针与源码实况

`node scripts/audit_repo.mjs f/face-3d-skill`：

- 141★ / 7 fork / 0 issue，2.2 天，MIT，`hasTests: false`（无传统测试；有 `evals/` 3 个用例目录与 graders），`redFlags` 空；115 文件 / 64 源码（0.56）/ 1.07 MB 源码（Python 882 KB + JS 165 KB + Swift 7 KB + CSS 14 KB）。
- 单作者 `f`，2 次提交（12-27），1 个 Release `v1.0.0`（2 个资产：skill zip 与 2:20 制作短片）。
- 结构抽读：`SKILL.md` **21 KB**（完整交互协议：`LOOK/WARN/GUESS/STOP+ASK/ERROR/NEXT` 行约定、先问“是谁的脸/是否同意”、拒绝公众人物/未经同意的他人、不得上传/转发、不得评价外貌）；`references/` 12 篇（recording-guide 10 KB、skin-eyes 11 KB、hair 11 KB、moods 11 KB、shape 11 KB、cameras 12 KB、checking 14 KB、page 18 KB、blender 5 KB、refining 8 KB、formats 7 KB、wear 5 KB）；`scripts/` 约 40 个 Python 文件：`face3d.py` 29 KB 单入口 + `steps/`（`skin.py` 70 KB、`head.py` 49 KB、`cameras.py` 46 KB、`ingest.py` 43 KB、`compare.py` 43 KB、`facehair.py` 42 KB、`pack.py` 37 KB、`moods.py` 34 KB、`hair.py` 32 KB、`eyes.py` 30 KB、`wear.py` 26 KB、`look.py` 17 KB、`gate.py` 17 KB、`deliver.py` 13 KB、`scan.py` 12 KB、`blender.py` 3 KB）+ `lib/`（`ba.py` 24 KB、`hairseen.py` 29 KB、`shapes.py` 29 KB、`hairgrow.py` 26 KB、`standin.py` 24 KB、`detect.py` 17 KB、`bake.py` 17 KB、`media.py` 13 KB 等）+ `swift/`（matte/photo/usdz 小工具）；`assets/page/` 浏览器端 three.js 模块（`skin.js` 17 KB、`hair.js` 14 KB、`shape.js` 17 KB、`main.js` 27 KB、`glsl.js` 7 KB 等）；`evals/` 3 个场景（first-contact / one-bad-clip / chin-and-hair）各带 prompt、case.yaml 与多项 grader。
- 扣分点：未本机端到端运行——需要用户本人视频、16 GB 内存、ffmpeg/Chrome/Blender 5.3、约 280 MB 模型下载与 20–60 分钟构建（且作者只测过 Apple Silicon Mac）；单作者、2 次提交、2.2 天；无自动化测试。

## 3. 四维评分

| 维度（满分） | 得分 | 依据 |
| :--- | :---: | :--- |
| 震撼度与原创性（3） | 2.7 | 手机视频 → 可动写实 3D 头 + 离线网页/Blender，把“3D 扫描”做成人人可跑的 Agent 管线 |
| 源码真实性与工程质量（3） | 2.3 | 结构完整、文档与脚本量真实、含 evals 与隐私护栏；但未执行验证、无传统测试、极新 |
| 可蒸馏与复用价值（2） | 1.5 | LOOK/WARN/GUESS/STOP 协议、与视频帧并排对比的迭代闭环、同意与隐私规则可迁移 |
| 信噪比与活跃度（2） | 1.3 | MIT、README 诚实列限制（仅 Apple Silicon 测试）；但单作者 2 提交、2.2 天、硬件依赖重 |
| **总分** | **7.8** | WATCHLIST |

## 4. 为什么只进观望

- 核心价值（像不像、动不动、肤色/发型/表情是否自然）只能靠真实视频端到端验证，本机没有可用人脸视频与依赖环境；按规则“依赖特定硬件/尚无法完整验证”进观望。
- 2.2 天新仓、单作者 2 次提交，尚无第三方复现。

**触发 PASS 的条件**：作者或第三方给出“两段手机视频 → `face3d.py build` → 网页 + `.blend`”的完整端到端记录（含失败样例与耗时）；或本机/CI 可在合成样例（`selftest` 的虚构人物）上跑通自动 gate。

## 5. 出处

- https://github.com/f/face-3d-skill （核验日期 2026-12-30；MIT）
- 关键文件：`SKILL.md`、`scripts/face3d.py`、`scripts/steps/*.py`、`references/*.md`、`evals/`
- 完整报告：[benchmarks/reports/2026-12-30-face-3d-skill.md](2026-12-30-face-3d-skill.md)
