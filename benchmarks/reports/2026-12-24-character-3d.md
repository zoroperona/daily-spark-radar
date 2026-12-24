# 验真报告 · `CheshireMew/character-3d`（2026-12-24）

- **赛道**：`gamedev-3d`（Agent Skill + Blender 工具链）
- **验真轨道**：Track A 参考分（确定性探针 + SKILL/脚本抽读 + 本地 Blender 4.5.9 无头构建与白模预览实跑；因核心价值依赖多轮视觉建模闭环，无法在隔离 A/B 盲测中复现，按规则归入 WATCHLIST）
- **结论**：**WATCHLIST**，参考分 **7.8 / 10**
- **仓库**：https://github.com/CheshireMew/character-3d （MPL-2.0；示例角色与底模不在许可内）
- **定位**：Agent Skill：让 AI 助手对照角色立绘/三视图/视频，在本地 Blender 中制作或修正可编辑 3D 角色（五官/发型/服装/配饰/材质/骨架表情/动作），并把参考资料整理成可按部件查图、可换图的竖版建模指导手册 PDF。

## 1. 硬探针与公开信号

| 指标 | 值 |
| :--- | :--- |
| Stars / Forks / Open Issues | 134 / 12 / 0 |
| 建仓时长 / 最后推送 | 1.0 天（2026-12-23T01:38:23Z 建仓，同日 10:15:17Z 推送） |
| 文件总数 / 源码 / 文档 | 60 / 17 / 26（占比 0.28） |
| 代码体积 | 176,488 B（Python） |
| 本地行数 | `scripts/*.py` 15 个文件 **3,551 行**（另 `assets/guide/` 2 个 PDF 排版脚本） |
| Skill 入口 | `SKILL.md`（22.5 KB）+ `references/` 14 篇（约 150 KB：hair / garments / modeling / motion / textures / alignment / review / model-guide / tools / tutorials / prompts / bases 等） |
| 示例 | `examples/nyxie/nyxie-ai-modeling-guide.pdf`（79 页，约 23 MB）+ 原画与三视图渲染 |
| 测试 | 探针 `hasTests: false`；脚本自带 `budget` 文档预算校验与 `tools` 环境自检 |
| redFlags | 空 |

## 2. 核心源码抽读与本地实跑

**本地实跑（macOS 26.5 / Python 3.9 / Blender 4.5.9 LTS）**
- `python3 -X utf8 -B scripts/run.py --help` → 28 个子命令：`tools / budget / capabilities / init / guide-index / guide-find / reference / overlay / build / preview / animate / deliver / inspect / probe / check-uv / compare / patch / base-inspect / base-import / base-select / base-index / deform-check / base-fit / face-fit / shape-transfer / garment-fit`。
- `run.py budget` → 全部活动 Markdown 均低于 9,000 token 上限（`SKILL.md` 5,623、`model-guide.md` 7,053、`tools.md` 6,180、`modeling.md` 5,415、`hair.md` 5,160 等），超限会硬报错。
- 在 `local.json` 配置本机 Blender 4.5.9 路径后：`run.py init demo` 生成项目目录与 `TODO.md`；写入一个 15 行的 `model.py`（UV 球头 + 立方体鼻 + Principled 材质）→ `run.py build demo --version head01` 返回 `{"blend": ".../head01.blend", "blender": "4.5.9 LTS", "sha256": "3a7a6ac22096bdbd…", "meshes": 2, "bones": 0, "actions": 0}`；`run.py preview demo --version head01 --style clay --shots front:1` 输出 640 px 白模 PNG 与 `box: [0, 0, 0, 1.808]`。**无头构建与白模预览链路真实可用。**
- `preview --sheet` 因本机缺少 ffmpeg 返回 `kind: dependency, exit 5`（预期行为，拼图/对照需要 ffmpeg）；未做真实立绘→角色的端到端建模，未验证示例 PDF 的美术质量。

**核心源码与文档抽读**
- `SKILL.md`（22.5 KB）：完整工作流——接手先恢复唯一 `TODO.md`、先锁定唯一基准参考与正面气质、建模前遇到问题先查公开教程、静态通过条件（原画弧线叠在同机位白模上、最弱视角不得有明显失真）、每轮返修用 `patch` 另存 + `compare` 守护保护项、给用户看图规则、结束条件六项核对、文档预算维护；默认关闭独立审查；子 Agent 派工最多 3 人。
- `scripts/run.py`（20 KB）：所有 Blender 操作以 `-b --factory-startup --disable-autoexec --python-exit-code 1` 启动（禁用自动执行脚本），结果通过 `CHARACTER_JSON ` 前缀行回传；对已有 `.blend` 记录 `source_hash`，与 `--expect` 不符即拒绝写；`studio.py` / `base_fit.py` / `forms.py` / `character_audit.py` 等是真实 `bpy` / `mathutils` 代码（如 `edit_vertices` 用 `foreach_set` 批量写回顶点、按共享用户拒绝直接改多用户网格）。
- 许可与素材边界清楚：README 声明仓库不含角色工程、源模型或贴图；底模库 `references/bases.json` 列出第三方母版及其授权，示例 Nyxie 原画/渲染不在 MPL-2.0 范围。

**为什么只进观望**
- 核心价值是"看图 → 建模 → 同机位对照原画 → 返修"的多轮视觉闭环，需要视觉模型读图/生图与长时间 Blender 交互；本轮无法构造可复现的隔离 A/B 盲测得到 Δ，按 Track B 规则（依赖外部闭源媒体模型/硬件模型无法端到端实测）归入 WATCHLIST。
- 仓库不含底模、贴图与角色工程，示例成绩无法在无授权底模的机器上原样复现；无自动化测试/CI；本机 ffmpeg 缺失，拼图对照与叠线工具未验证；建仓仅 1 天。

## 3. 四维打分（参考）

| 维度 | 得分 | 说明 |
| :--- | :---: | :--- |
| 震撼度与原创性 | 2.3 / 3 | 把"AI 用 Blender 做可编辑角色"做成有明确验收纪律的 Skill：先锁唯一基准、原画叠灰模、同机位同画框比较、只改指定部位并另存，另附可按部件检索的 PDF 手册流程 |
| 源码真实性与工程质量 | 2.4 / 3 | 3,551 行真实 bpy/Python 脚手架，本地无头构建与白模预览跑通；禁用自动执行与源文件哈希保护到位；但无测试、依赖用户自备底模与 ffmpeg、脚本仅 1 天打磨 |
| 可蒸馏与复用价值 | 1.7 / 2 | "固定参考 + 固定相机 box + 上排参考/下排模型"的视觉验收协议、`compare` 保护项清单、`patch` 另存版本、文档 token 预算校验，都可迁移到其他 3D/设计类 Skill |
| 信噪比与活跃度 | 1.4 / 2 | 文档体系完整且主动区分推定与已验证，不夸大；但单仓新、示例美术质量未经第三方验证、无 CI |
| **合计** | **7.8 / 10** | **WATCHLIST** |

## 4. 核心原理拆解

1. **唯一基准参考 + 固定取景**：先锁定唯一正面原画与相机/画框参数，后续每一版都用同一 `--box` 渲染正面/侧/背/斜面；原画曲线直接叠在灰模上定位偏差，避免"换个角度看起来还行"。
2. **静态先过关，再谈动作**：静态造型通过（完整彩色多角度 + 最弱视角检查）才进入绑定/表情/动作；每轮返修保留保护项并用 `compare` 列出差异，防止修一处坏另一处。
3. **另存版本 + 源哈希守卫**：`patch` 只在指定基准上另存新版本，`expect` 哈希校验确保不是基于过期工程；基准改变需重新核对。
4. **让"看不见的执行者"有验收依据**：Skill 强制要求关键变化出图并对照原画（上排参考、下排模型），文档设 token 预算防止指令膨胀，Blender 一律 `--factory-startup --disable-autoexec` 运行。

## 5. 为我所用（Actionable Distillation）

- **最小试用**（需 Python 3 + Blender；拼图需要 ffmpeg）：
  ```bash
  npx skills add CheshireMew/character-3d
  # 或在源码目录直接驱动：
  python3 scripts/run.py tools           # 检查 blender / ffmpeg 可用性
  python3 scripts/run.py init mychar     # 生成项目目录与 TODO.md，然后编写 model.py 的 build(project, refs)
  python3 scripts/run.py build mychar --version head01 --ref <正面原画路径>
  python3 scripts/run.py preview mychar --version head01 --style clay --shots front:1 side:1
  python3 scripts/run.py preview mychar --version head01 --style line --shots front:1 --label bare   # 结构线稿
  python3 scripts/run.py compare mychar --base head01 --candidate head02                               # 保护项差异
  ```
- **可迁移模式**：① 3D/设计 Agent Skill 的"固定参考 + 固定相机 + 叠线对照"验收协议；② `--expect <sha256>` 防止在过期工程上返修，所有修改另存新版本；③ 保护项清单 + `compare` 差异报告；④ 用 `budget` 脚本把 Skill 文档长度变成硬约束；⑤ Blender 子进程模板：`-b --factory-startup --disable-autoexec --python-exit-code 1` + 前缀行 JSON 回传。

## 6. 已核实出处

- https://github.com/CheshireMew/character-3d （核验日期 2026-12-24；MPL-2.0）
- 源码与文档：`SKILL.md`、`scripts/run.py`、`scripts/base_fit.py`、`scripts/studio.py`、`scripts/project_paths.py`、`references/tools.md`、`references/modeling.md`、`assets/TODO.md`、`examples/nyxie/nyxie-ai-modeling-guide.pdf`
