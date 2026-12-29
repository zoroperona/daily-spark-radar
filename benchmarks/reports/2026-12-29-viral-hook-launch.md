# 验真报告 · `atharvamhaske/viral-hook-launch`（2026-12-29）

- **赛道**：`agents-coding`
- **验真轨道**：Track A
- **结论**：**REJECTED**，四维 **4.4 / 10**（薄 Remotion 模板 + 赞助导流）

## 1. 候选是什么

Agent Skill：输入一个网站链接，读取其 logo、主色、字体、标题与手机/笔记本截图，用 Remotion 生成 7 秒 1920×1080 60 fps 的“发布短视频”（品牌 logo 居中，前段快切约 30 个场景逐渐放慢落到品牌名）。附带 `npm run brand / render / sheet` 独立流程。

## 2. 确定性探针

`node scripts/audit_repo.mjs atharvamhaske/viral-hook-launch`：

- 404★ / 27 fork / 1 open issue，5.5 天，MIT（仅代码；示例品牌/logo/画面不覆盖），`hasTests: false`，`redFlags` 空。
- 24 文件 / 8 源码（0.33）/ **59 KB 源码**（TypeScript 37 KB + JavaScript 24 KB）；其余主要是 **2 个 mp4 共 15.3 MB + 2 个 gif 共 5.5 MB** + 图片/JSON；1 个 `SKILL.md`（4.4 KB README）。

## 3. 核实要点

- README 坦承两个展示案例（Meadows、gofunc）“由手工先做”，Skill 是“把同一部片子重建得能用于任意站点”；且因不拥有配乐版权，示例静音——即**仓库无任何由 Skill 端到端生成的成片**可验证。
- 输出为固定节奏的 30 场景快切模板，分镜格式来自 2026-12 X 上其他三支发布短片；核心是 Remotion 组件模板 + 从站点抓品牌色/字体的脚本，原创性有限；无测试。
- 风险与副作用：README 自己提示“第 1 秒快切强闪可能伤害光敏人群”；大公司使用 Remotion 需商业授权；页面含 `viralhooklaunch.lol/submit`、`/sponsor` 赞助位分级（不得以保证出现在示例 README 里）与提交墙，商业导流重。
- 未在本机运行 Remotion 渲染验证。

## 4. 裁定

59 KB 代码 + 15 MB 手作成片示例 + 赞助位/投稿墙导流，缺乏可独立验证的端到端产出与原创技术密度 → **REJECTED 4.4 / 10**。

**出处**：https://github.com/atharvamhaske/viral-hook-launch （核验日期 2026-12-29；MIT（仅代码）；0 测试）
完整报告：[benchmarks/reports/2026-12-29-viral-hook-launch.md](2026-12-29-viral-hook-launch.md)
