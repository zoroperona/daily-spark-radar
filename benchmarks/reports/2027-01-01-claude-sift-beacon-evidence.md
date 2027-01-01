# 验真报告 · `DavidBellamy/claude-sift-beacon-evidence`（2027-01-01）

- **赛道**：`hacks-tools`（HN 近 72 小时补充线索）
- **验真轨道**：Track A（仓库硬探针 + 原始文件校验）
- **结论**：**REJECTED**（四维 **5.6 / 10**；证据归档仓，非工具/非源码，不满足四赛道交付物标准）
- **仓库**：https://github.com/DavidBellamy/claude-sift-beacon-evidence （无 LICENSE，2026-12-31 建仓；HN 1342 分 + 641 分两帖）

## 1. 候选是什么

一份公开取证档案：从 macOS 版 Claude Desktop 的 Chromium Simple Cache 中提取的 2 个原始缓存文件（`*_0`），用于说明第三方反欺诈追踪器 Sift Science 通过 CNAME 伪装 `s-cdn.anthropic.com`（→ `b-0.hexagon-cdn.com`）加载，并且其默认页面浏览信标收到了**明文私人会话标题**、账号 UUID、聊天 URL 与约 75 项硬件/浏览器指纹参数；README 明确说明消息正文不在该信标内，并给出任何人检查自己本机缓存、以及分享前脱敏 `S=/ui=/uu=` 的命令。

## 2. 确定性探针与核验

`node scripts/audit_repo.mjs DavidBellamy/claude-sift-beacon-evidence`：

- 491★ / 32 fork，1 天，无 LICENSE，`language: null`，仓库 29 KB；4 个文件：`198745b96454e578_0`（6,437 B）、`2fc9766c30157916_0`（25,301 B）、`README.md`（3,089 B）、`SHA256SUMS.txt`（170 B）；0 源码文件。
- 本机核对（仅做哈希与关键字统计，不复述任何个人数据）：
  - `shasum -a 256 -c SHA256SUMS.txt` → 两个文件均 `OK`（`ccc793dd…`、`6c5d3224…`）；
  - 对信标缓存文件 `strings` 统计：出现 `s-cdn.anthropic.com/images/497750.gif` ×1、`Sift Science` ×1、`hexagon-cdn` ×3；
  - `s.js` 缓存 gzip 解压后 58,413 字符，含 `fingerprintjs2` ×1、`hexagon-analytics.com` ×1。与 README 描述一致。
- 证据本身真实、可复现；README 披露谨慎（只展示一个信标文件、提醒脱敏、说明消息正文未包含）。

## 3. 裁决与理由

- 这是**证据归档**而非工具、SDK、Demo 或可复用源码：仓内只有 2 个原始缓存文件 + README + 校验和，没有解析器、检测脚本或架构可蒸馏。
- 分项：震撼度与原创性 1.8/3（现象本身有公共价值，但只是原始缓存转存）、源码真实性与工程 1.5/3（无代码，证据文件哈希可验）、可蒸馏与复用 0.5/2（仅 README 中 3 条 grep/strings 自查命令）、信噪比与活跃度 1.8/2（README 克制、附校验与脱敏提醒）= **5.6** → REJECTED（`< 6.5`）。
- 本仓仅作为行业观察与隐私自查线索留档；`hacks-tools` 主库不收。

## 4. 对我有用的部分（仅作提醒）

- 若在 macOS 上使用 Claude Desktop，可按 README 自查本机 `~/Library/Application Support/Claude/Cache/Cache_Data` 中是否出现 `s-cdn.anthropic.com/images/` 信标；任何公开分享终端输出前先脱敏 `S=`、`ui=`、`uu=` 等参数。
- 本报告不复述任何会话标题、UUID 或设备指纹。

## 5. 出处

- https://github.com/DavidBellamy/claude-sift-beacon-evidence （核验日期 2027-01-01；无 LICENSE）
- Hacker News：https://news.ycombinator.com/item?id=51130170 （1342 分）
- 完整报告：[benchmarks/reports/2027-01-01-claude-sift-beacon-evidence.md](2027-01-01-claude-sift-beacon-evidence.md)
