# 验真报告 · `xzx34/PaperDraw`（2026-12-18）

- **赛道**：`agents-coding`
- **验真轨道**：Track A（源码抽读 + 确定性 PDF/数值检查脚本核对；仓库自带 SKILL.md，但核心价值是可执行的多模型编排与确定性校验，不适用文本 A/B 盲测）
- **结论**：**PASS**，总分 **8.3 / 10**
- **仓库**：https://github.com/xzx34/PaperDraw （Apache-2.0）
- **定位**：给 Claude Code / Codex 等 Agent 用的“论文配图与表格工坊”——多个模型画师并行各画一版图，作者肉眼选稿，再精修、校对并装回 LaTeX；过程中所有印刷与事实错误由确定性脚本兜底。

## 1. 硬探针数据（`node scripts/audit_repo.mjs xzx34/PaperDraw`）

| 指标 | 值 |
| :--- | :--- |
| Stars / Forks | 620 / 36 |
| 建仓时长 / 日均星速 | 1.1 天 / 563.6 |
| 文件总数 / 源码文件 | 49 / 13 |
| 源码占比 | 0.27（其余为 4 份 kinds/roles 指南、字体与 SVG/PNG 素材） |
| 源码体积 | 79,565 B Python（`scripts/*.py` + `interface/*.py`，约 1,535 行） |
| 测试 / Manifest | `hasTests: false` / `requirements.txt`（pymupdf / fonttools / pillow / numpy / matplotlib） |
| Skill 文件 | `SKILL.md`、`AGENTS.md`、`CLAUDE.md` |
| License | Apache-2.0（参考图 CC BY 4.0、字体 SIL OFL 1.1 均在 README 注明） |
| redFlags | 空 |

提交历史：6 次提交、单作者 `xzx34`；示例图 `docs/attention-figure-1.png` 是真实重绘的《Attention Is All You Need》Figure 1（分区排版、嵌字、表格与配色完整，非占位图）。

## 2. 源码抽读与工程核对

**`scripts/figcheck.py`（6.0 KB）——直接读印刷出来的 PDF 做硬检查，不看“好不好看”**
- 用 PyMuPDF 读第 1 页：宽度必须等于 LaTeX 栏宽（默认 468 pt，容差 0.75 pt）、不得溢出到第 2 页；每个字体必须嵌入（未嵌入记 ERROR，Type 3 记 WARN）。
- 字号下限 `MIN_TYPE = 7.0 pt`（`figkit.py` 常量），低于阈值直接报错并给出具体文字。
- 文本碰撞：`ink_box()` 去掉行盒的上下留白，按文字方向收紧真实墨迹框；两段不同行的文字重叠面积 > 0.5 pt² 即报 “text on text”（同一段文字重复描边做 halo 时自动豁免）；另用 Liang–Barsky 线段裁剪 `seg_hits()` 检测“线穿过文字”和大头针小方块上的压字。
- 描边宽度：细于 0.4 pt 的线在印刷时发虚，记 WARN。全部检查误差分 ERROR/WARN 两级，并给出 `--floor` 可调。

**`scripts/round.py`（7.1 KB）——把“数字来源”也变成可验证约束**
- `strays(page, sources)`：从渲染出的 PDF 提取页面数字，和论文正文（去掉了原图 float 与引用）及 `records/` 数据文件里的数字集合比对；按小数位数做四舍五入/百分比容差，最后报出“在论文与数据文件里都找不到的数字”。这是论文配图最致命的幻觉/笔误检查，而且完全不依赖模型。
- `proof()`：原图作者 + 两个不同模型家族 + 本地脚本并发校对，生成 before/after 对比图；`draw()` 支持并行 4 位画师、`--carry` 继承旧稿、`--from` 三路强调（色彩 / 层次 / 细节）或四套配色方案重画；全部产出经 `sheet.py` 拼成对比 sheet。

**`scripts/artist.py`（17.7 KB）+ `scripts/models.py` + `interface/{claude_code,codex}.py`——真正的多模型隔离编排**
- 每位画师是独立会话、独立沙盒目录，只拿到自己任务的素材：论文正文（不含 appendix，除非是附录任务）、该 display 类型的指南、参考图池、作者原话；主对话（organizer）**被明令禁止**读画师计划/校对报告或自己改图，保持上下文精简（ORGANIZER.md 写死了角色边界）。
- 画师产出 `picture.html`（SVG/canvas/HTML）或 matplotlib 脚本，由 `printpage.py` 在沙盒外用 Chrome 打印为矢量 PDF 并回传 3× PNG 预览；`incomplete()` 在每次回合结束检查缺文件、超页、宽度不符，最多自动催 2 次；模型家族失败/触达额度上限时自动切到另一个家族接手。
- `models.py` 用文件锁实现全局并发名额（`PLACES = 4`），对 usage limit / 登录失效做模式匹配并抛出 `Unavailable`，避免空耗重试。

**“审美偏好即指令”的文本资产**
- `kinds/{first-figure,experiment,table,appendix}/guide.md`、`roles/{artist,planner,proofreader}.md`、`references/{plots,tables}.md`、`STANDARDS.md` 共约 34 KB：首图必须信息密、配色分主/辅/浅底多级、禁用 Helvetica/Arial/TeX Gyre Heros、明确列出“AI 味”黑名单（中圆点分隔符、卡通图标、齿轮/放大镜/剪贴板图标、巨型标题、默认蓝底等）；`planner.md` 要求一次规划全文图表（一图一结论、形式不重复、空间通盘考虑、统一调色板）。
- `figkit.py`（12.8 KB）是配套的 matplotlib 排版工具：按印刷点（pt）布局、Lexend/Roboto Serif 字体自动注册、`MIN_TYPE=7 pt`、按 L* 色差配对颜色、`text_width()` 量轮廓防溢出，并且 `references/plots.md` 明写已知坑（`tight_layout` 会挪位、hatch 会被 figcheck 误判、CJK otf 印空要转 ttf 等）。

**验证**：`python3 -m py_compile scripts/*.py interface/*.py` 全部通过；本轮未安装 Chrome/tectonic/pymupdf，未端到端重绘一张图。

**扣分点**：建仓 1 天、单作者 32 分钟内 6 次提交，无自动化测试（`hasTests: false`）；未附一次完整运行的 studio 目录/提示词与 token 记录，README 中“4 版首图 4–20 分钟、约 20 万输出 token”的消耗数据无法复核；真实论文上的排版稳定性未多篇验证。

## 3. 四维打分

| 维度 | 得分 | 说明 |
| :--- | :---: | :--- |
| 震撼度与原创性 | 2.5 / 3 | 把“多画师并行竞稿 + 人工选稿 + 确定性印刷/数字校验”做成一套完整论文配图工坊，思路新且直击学术配图痛点 |
| 源码真实性与工程质量 | 2.4 / 3 | 1,535 行结构清晰的 Python，PDF 级碰撞/字体/字号检查与数字溯源都是真算法；扣分在无测试、未提供端到端样例工程 |
| 可蒸馏与复用价值 | 1.8 / 2 | figcheck 的 PDF 质检、`strays` 数字溯源、organizer 角色隔离、AI 味黑名单都可直接搬走 |
| 信噪比与活跃度 | 1.6 / 2 | 中英 README 克制、许可与署名规范；建仓 1 天、单作者、无测试 |
| **合计** | **8.3 / 10** | **PASS** |

## 4. 核心原理拆解

1. **主对话只当导演，不碰细节**：organizer 只负责派活、展示、转达作者原话；画师/规划师/校对各自是全新上下文，只拿任务所需材料。上下文不被图和日志污染，多轮改稿才能持续理解作者意图。
2. **审美用参考图 + 可编辑指南传递，而不是堆形容词**：`kinds/*/guide.md` 把“色彩层次、版式、字体、禁用 AI 习惯”写成可改的明文规则，外加参考图池让每位画师临摹“水准”而非抄构图。
3. **确定性探针兜底事实与印刷**：`figcheck.py` 检查嵌字、字号、溢出、压字、线穿字、细线；`round.py:strays()` 检查图上每个数字是否能在论文/数据文件里找到；两类检查都输出可执行的错误清单给原画师小步修正。
4. **模型家族可替换、可降级**：`models.py` 只认 `turn()` 接口，订阅/API Key 都能接；家族失败自动切换，并发名额用文件锁跨进程协调。

## 5. 为我所用（Actionable Distillation）

- **最小试用**（macOS/Linux/WSL，Python 3.10+，Chrome/Chromium，`tectonic` 或 `latexmk`）：
  ```bash
  git clone https://github.com/xzx34/PaperDraw && cd PaperDraw
  python3 -m venv .venv && .venv/bin/pip install -r requirements.txt
  # 在 Claude Code 中说：Read INSTALL.md in PaperDraw and complete the installation.
  # 之后：Use PaperDraw to draw Figure 1 for the paper in /path/to/paper.
  ```
- **可直接抄进任何“图/表生成”Agent 的质检脚本**：
  1. `figcheck` 四件套：**宽度=槽宽、字体全嵌入、最小字号 ≥ 7 pt、墨迹框两两不重叠 + 线不穿字**（用收紧后的墨迹框而不是行盒，能少掉大量误报）；
  2. `strays` 数字溯源：把“图上出现的数字”与“论文正文 + 数据文件”白名单比对，小数按位数给 0.5 ulp 容差、百分比双向匹配——专治图表里的编造数字；
  3. **改稿前后对照**：每次修订存 `before/after` 并拼 before-after 图，人工与模型校对报告都落盘留痕；
  4. **AI 味黑名单**直接复用：禁中圆点分隔、禁默认蓝底、禁通用图标（齿轮/放大镜/剪贴板）、禁面板字母 + 长句标题、字号下限、字体白名单。
- **编排模式借鉴**：让主对话只保留“作者需求 + 图片路径”，把长上下文工作（读论文、写 SVG、改稿）隔离到短命子会话；一位画师跨轮次持续推进同一张图，保证风格连续。

## 6. 已核实出处

- https://github.com/xzx34/PaperDraw （核验日期 2026-12-18；Apache-2.0）
- 源码抽读：`scripts/figcheck.py`、`scripts/round.py`、`scripts/artist.py`、`scripts/models.py`、`scripts/figkit.py`、`interface/claude_code.py`、`roles/{artist,planner,proofreader}.md`、`kinds/first-figure/guide.md`、`ORGANIZER.md`、`STANDARDS.md`、`INSTALL.md`
- 成品证据：`docs/attention-figure-1.png`（《Attention Is All You Need》Figure 1 重绘，4 选 1 后 1 轮校对 + 1 轮小改）
