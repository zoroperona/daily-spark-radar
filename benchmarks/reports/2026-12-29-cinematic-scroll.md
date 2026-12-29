# 验真报告 · `Motionsites-AI/cinematic-scroll`（2026-12-29）

- **赛道**：`prompts-skills`（工具型 Skill 仓库，按 Track A 核查实质内容）
- **验真轨道**：Track A
- **结论**：**REJECTED**，四维 **3.8 / 10**（薄壳营销导流型 Skill 包）

## 1. 候选是什么

宣称“让 AI Agent 做出随滚动播放的电影感网站”的免费 Skill，内含 10 个滚动设计及其完整构建提示词（汉堡分层、手表拆修、咖啡螺旋、抹茶石磨、针织羊毛球、蛋白棒、货柜卡车、狐狸时装、苔藓浮岛、文艺复兴拉镜），以及 1 个约 6.6 KB 的滚动引擎 JS；标注适配 Claude Code / Codex / Cursor。

## 2. 确定性探针

`node scripts/audit_repo.mjs Motionsites-AI/cinematic-scroll`：

- 454★ / 59 fork / 1 open issue，3.8 天，MIT，`hasTests: false`，`redFlags` 空（探针未覆盖“营销壳”规则）。
- **32 文件 / 仅 1 个源码文件（0.03）/ 6.6 KB JS**；其余为 14 个 Markdown（231 KB：SKILL.md + 10 个设计 prompt + 参考）+ **14 张 webp 共 10.3 MB** + 2 个 JSON/1 个无扩展名文件。
- 3 条提交（最新 `Update the repository address`），最近推送停在建仓当天。

## 3. 源码与内容抽读

- `SKILL.md` 主讲“挑一个最接近的十款设计 → 读对应 prompt → 换成你的品牌素材 → 用自带滚动引擎搭页面 → 在桌面/手机检查并列出所有编造的占位内容”；并说明“需要画面/视频工具，没有就写 coded scenes 并列出要补的图/视频”。
- 唯一 JS 文件约 6.6 KB，是通用滚动进度驱动；10 个“电影感设计”的实质是 10 份文字 prompt + 外部站点渲染的 webp 截图，仓库本身不含任何可复现的成片 HTML/视频或测试。
- README 几乎每个设计都指向 `motionsites.ai/design/<slug>?utm_source=github&utm_medium=cinematic-scroll-websites`，自述“这只是 MotionSites 上 1,000+ prompts / 3D 站点 / 模板中的 10 个”，末尾推荐同站另一个 Skill、`Made with one sentence` 展示的是站外素材——典型 GitHub 引流漏斗。

## 4. 裁定

- 实质内容 = 10 条营销 prompt + 1 个小滚动脚本 + 10 MB 宣传图；没有可独立运行的演示、测试或可验证的“电影感”产出，核心展示全部依赖外部商业站点。
- 454★ / 59 fork 与 3 天建仓、仅 3 次提交、单薄源码量形成反差，属于“免费 Skill”外衣下的品牌导流包。
- 未在本地运行任何 prompt 生成（缺媒体生成工具），也未把其作为 Track B 提示词消费配额——本次按 Track A 内容实质淘汰。

**出处**：https://github.com/Motionsites-AI/cinematic-scroll （核验日期 2026-12-29；MIT；1 个 6.6 KB JS / 0 测试）
完整报告：[benchmarks/reports/2026-12-29-cinematic-scroll.md](2026-12-29-cinematic-scroll.md)
