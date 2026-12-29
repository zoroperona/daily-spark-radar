# 验真报告 · `XiaoDuoYa/openblocks-ui`（2026-12-29）

- **赛道**：`hacks-tools`（雷达归 `hacks-tools`；生成式交互 UI SDK）
- **验真轨道**：Track A（确定性探针 + 源码抽读 + 本机构建与测试实跑）
- **结论**：**WATCHLIST**，四维 **7.9 / 10**（许可证为 MITNC-1.0「MIT + NO CLAUDE」，明确排除 Anthropic 相关方）
- **仓库**：https://github.com/XiaoDuoYa/openblocks-ui

## 1. 候选是什么

把“生成式 UI 交互式回答”带给常用聊天 AI：模型在 Markdown 里写小段 JSX 函数（```` ```openblocks ... ``` ````），前端用 QuickJS WASM worker 沙箱渲染为可操作的滑块/滑块联动图表/计算器/模拟实验；多个区块按名字共享状态（`useValue("guests", 4)`），每次点击本地重算不发请求；提供浏览器扩展（DeepSeek 主适配，ChatGPT/Claude/Gemini 实验性插入渲染）、React / Vanilla / Web Component / Markdown-it SDK、`init --skills` 生成 Agent 集成文件与 12 个示例。借鉴 OpenAI 的 Intelligent UI 文章。

## 2. 确定性探针与本地实跑

`node scripts/audit_repo.mjs XiaoDuoYa/openblocks-ui`：

- 131★ / 2 fork / 2 open issues，5.6 天，**license NOASSERTION**，`hasTests: true`，`redFlags` 空。
- 292 文件 / 169 源码（0.58）/ 267 KB 源码；TypeScript 97 KB（102 文件）+ JS 157 KB（49 tsx 等）+ CSS 40 文件；2 位贡献者（`XiaoDuoYa` 30、`coinksi` 1），4 个 Release（最新 v0.2.3）。
- 本机（Node 22，macOS arm64）：`npm ci --ignore-scripts` 成功（256 包）；`npm run build` 输出 “Built SDK and offline worker. Chrome MV3 bundle: extension/dist”；`npm test`（`node --test tests/*.test.mjs`）→ **22 tests / 22 pass**（0 fail）。未跑 `npm run test:browser`（Playwright 浏览器集成）。

## 3. 源码抽读

- `src/core/parse.ts`（78 行）：只认顶层 ```` ```openblocks ```` 围栏，流式输出时未闭合块标记 `pending`；硬限制 `blocks: 8, characters: 32768, nodes: 3200, depth: 50`，超限返回 `error: 'limit'` 并空块。
- `src/core/policy.ts`（108 行）：严格 allowlist——允许标签表（含 `ob-icon`、`ob-point-cloud` 自定义元素）、属性表（含 `aria-*`/`data-*`）、事件表（click/input/change/focus/blur/key/pointer/mouse）、样式属性表；`clean()` 拒绝反斜杠、分号、花括号、`@`、注释、`url()`、`image()/image-set()/paint()/element()/src()/expression()`、容器查询单位等；`img.src` 只接受 `data:image/(png|webp|jpeg|gif);base64,...`；`input` 强制合法 type、`button` 强制 `type=button`；`ob-point-cloud` 截断到 16000 点 × 9 数值、12 色。
- `src/runtime/vm.ts`（145 行）：QuickJS WASM 上下文，**32 MB 内存上限、512 KB 栈上限、Date.now() 截止中断**（初始 1 s、每次 update 500 ms、单次渲染 2.4 MB 输出上限）；自定义组件名限 `^[A-Z][A-Za-z0-9]{0,48}$` 且代码 ≤12 KB，最多 32 个；编译用 sucrase 转 JSX、每次更新把视图树校验后再交给宿主渲染。
- `src/runtime/realm.js`（203 行）、`src/web/frame.ts`（390 行）、`extension/src/content.ts`（460 行）：宿主/沙箱通信协议、iframe 渲染桥、扩展内容脚本。

## 4. 为什么只进观望

- **许可证阻断直接复用**：`LICENSE` 为 `MIT + NO CLAUDE License (MITNC-1.0)`（SPDX `LicenseRef-MITNC-1.0`），第 2 条明确对 Anthropic, PBC 及其关联方/代表不授予任何版权、专利或其他权利，并作 TDM opt-out；NOASSERTION 非 OSI 开源。当前工作流基于 Claude/Anthropic 时不能将其代码并入或商用。
- 技术原创性中等：思路明确受 OpenAI Intelligent UI 启发，核心差异化在严格 allowlist + QuickJS 沙箱 + 浏览器扩展适配；131★/2 fork 社区规模仍小，5.6 天新仓。
- 浏览器端扩展注入/流式真实站点适配（`tests/browser.mjs`）未本机验证。

**触发 PASS 的条件**：更换为无歧视性开源许可证（或移除 Anthropic 排除条款）；出现真实站点端到端演示与独立复现。

## 5. 四维评分

| 维度 | 分数 | 说明 |
| :--- | :---: | :--- |
| 震撼度与原创性 | 2.3 / 3 | 模型写 Markdown + JSX 片段、QuickJS 沙箱实时执行、多区块按名字共享状态、点一下本地重算——体验完整 |
| 源码真实性与工程质量 | 2.8 / 3 | 本机构建通过、22/22 测试、清晰 allowlist 与资源上限、iframe 隔离；扣未验浏览器集成 |
| 可蒸馏与复用价值 | 1.4 / 2 | 沙箱策略/限额/流式围栏解析值得抄；但许可证禁止 Anthropic 相关方使用 |
| 信噪比与活跃度 | 1.4 / 2 | 文档齐全（中英 README、技能、llms.txt）、安全说明；许可证争议 + 小社区 + 新仓 |
| **合计** | **7.9 / 10** | **WATCHLIST** |

## 6. 核心原理拆解

1. **流式 Markdown 里嵌可执行 UI**：未闭合围栏在流式阶段先 `pending`，闭合后立即渲染；多个块可各自先到先交互，再共享同名 state。
2. **把模型输出当不可信 HTML 渲染**：JSX 编译成受限树后，标签/属性/事件/内联样式全部走白名单，CSS 值逐条正则清理，禁止 `url()`/表达式/容器单位，图片只允许 data URI。
3. **多租户级沙箱预算**：每答案独立 QuickJS worker + 32 MB 内存上限 + 时间截止中断 + 节点/深度/块数/字符数硬限，防止流式垃圾或恶意循环拖垮页面。

## 7. 出处

- https://github.com/XiaoDuoYa/openblocks-ui （核验日期 2026-12-29；**MITNC-1.0「MIT + NO CLAUDE」**）
- 关键文件：`src/core/parse.ts`、`src/core/policy.ts`、`src/runtime/vm.ts`、`src/runtime/realm.js`、`LICENSE`、`NOTICE`
- 完整报告：[benchmarks/reports/2026-12-29-openblocks-ui.md](2026-12-29-openblocks-ui.md)
