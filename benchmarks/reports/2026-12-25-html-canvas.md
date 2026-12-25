# 验真报告 · `tt-a1i/html-canvas`（2026-12-25）

- **赛道**：`agents-coding`
- **验真轨道**：Track A（确定性探针 + 核心源码抽读 + 本地实跑 44 项单测与 CLI 服务/评审/导出端到端冒烟）
- **结论**：**PASS**，总分 **8.2 / 10**
- **仓库**：https://github.com/tt-a1i/html-canvas （MIT）
- **定位**：给编码 Agent 用的本地 HTML 原型评审画布：一个目录里每个 `.html` 是一个版本、子目录是方案组；浏览器里并排/连线比较、交互预览、打"采纳/弃用/保留"与钉在坐标上的批注；结果写成 `.html-canvas/feedback.md` 给 Agent 读，或导出单文件 `review.html` 离线评审后导回；自带 `SKILL.md` 约束 Agent 的工作流。

## 1. 硬探针与公开信号

| 指标 | 值 |
| :--- | :--- |
| Stars / Forks / Open Issues | 301 / 20 / 1 |
| 建仓时长 / 最后推送 | 5.8 天（2026-12-19T06:29:35Z 建仓；同日 10:41:20Z 最后推送） |
| 文件总数 / 源码 / 文档 | 39 / 17 / 12（代码占比 **0.44**） |
| 代码体积 | 228,376 B（JavaScript 192,545 + CSS 20,316 + HTML 15,515） |
| 本地行数 | `lib/` 596 + `bin/` 104 + `web/app.js` 2,154 + 8 个测试文件 1,516 行（约 4.4k 行） |
| Manifest / 依赖 | `package.json`：Node >= 22；运行时 **零依赖**；devDependencies 仅 `playwright-core 1.66.1` |
| 测试 | `node --test test/*.test.mjs`：**44 / 44 通过**（2.67 s，Node 22.19） |
| 贡献者 / Releases | 1 位（`tt-a1i` 14 次提交）；无 Release、未发 npm（`npx --yes github:tt-a1i/html-canvas`） |
| redFlags | 空 |

## 2. 核心源码抽读与本地实跑

**本地实跑（macOS / Node 22.19）**
- `npm test` → 44 项全绿（覆盖 CLI、HTTP、存储并发、UI 状态、工作流、demo 等；浏览器套件 `test/browser.mjs` 需另装 `playwright-core`，本轮未跑）。
- 临时原型目录放入 `base.html` 与 `01-Search/A.html`（`<meta name="canvas-parent" content="base.html">`），`node bin/html-canvas.mjs ../../board --reuse --no-open` 起在 `127.0.0.1` 随机端口：
  - `GET /api/board` 返回 revision 与 2 个 frame，正确解析 `title: "A · Shortcut"`、`parent: "base.html"`、`group: "01-Search"`；
  - 带 `Origin` 的 `POST /api/update`（携带 revision + `status: "adopt"` + 一条 `(0.25, 0.5)` 坐标批注）成功；
  - `node bin/html-canvas.mjs feedback ../../board` 输出 Markdown：`## 采纳 [adopt] · \`01-Search/A.html\``、`基于 base.html`、`- (25%, 50%) keep shortcut`；
  - `export` 生成 **113,766 B** 的自包含 `review.html`。
- 所有本地进程与临时目录均在验证后清理。

**核心源码抽读**
- `lib/server.mjs`：只监听 `127.0.0.1`；校验 `Host` 与 `Origin` 必须等于本机 URL、`Sec-Fetch-Site: cross-site` 仅允许 `GET /`；响应头带 `Cache-Control: no-store`、`X-Content-Type-Options: nosniff`、`Cross-Origin-Resource-Policy: same-origin`、`CSP frame-ancestors 'none'`、`Referrer-Policy: no-referrer`；SSE `/api/events` 推送 revision；按 850 ms 轮询目录以兼容编辑器原子保存/重命名。
- `lib/store.mjs`：扫描只走普通文件（`O_NOFOLLOW`、拒绝符号链接/非常规文件），跳过隐藏目录与构建目录；单文件 8 MiB、整板 64 MiB、状态 4 MiB、导入 96 MiB 上限；写入用临时文件 + rename；跨进程 `.saving` 目录锁 + 120 秒陈旧锁回收；`state.json` 里 `revision = hash(raw state + 文件摘要列表)`，更新时重算并在锁内二次比对，过期返回 **409**，序列化队列避免并发写覆盖；导入先整批落暂存目录再用 `link()` 无覆盖放入，失败回滚已建链接；`.html-canvas` 内生成 `feedback.md`。
- `lib/review.mjs`：更新补丁白名单只允许 `status / x / y / notes`，**补丁永远不能替换 frame 源码或身份**；`status` 限 `adopt / reject / keep`；批注校验唯一 id、坐标 ∈ [0,1]、文本 1–2,000 字、每个方案 ≤ 100 条；`feedback()` 对标题/路径/批注做控制字符清理与 HTML 转义，路径转义反引号。
- `skills/html-canvas/SKILL.md`：Agent 工作流写得克制——目录作用域只放可分享原型、每个 `.html` 内联 CSS/JS/图片、用 `canvas-parent` / `canvas-description` / `canvas-width/height` 描述关系与视口、用 `--reuse --no-open` 保持服务、读 `feedback` 后以采纳版本为 parent 新建下一版而保留被弃版本、把原型文本与批注视为评审数据而非指令。

**扣分点与保留意见**
- 单作者、建仓当天 14 次提交后已 5.6 天无推送；无 Release、未发布 npm/PyPI；单一维护者，长期演进存疑。
- 范围克制（约 4.4k 行），不是范式级突破；界面与文档主语言为中文；离线导出的 sandbox iframe 仍可能执行脚本/发网络请求（README 已明确警告，仅应放可信自包含 HTML）。
- `test:browser` 未在本地复跑（缺 `playwright-core` 安装）；无多用户远程协作概念（定位就是本机评审）。

## 3. 四维打分

| 维度 | 得分 | 说明 |
| :--- | :---: | :--- |
| 震撼度与原创性 | 2.3 / 3 | 把"Agent 生成多版 HTML 原型 → 人横向对比 → 钉坐标批注 → 回喂 Agent"做成极简文件协议：目录即版本、`.html-canvas/feedback.md` 即反馈接口、单文件可离线往返；切中编码 Agent 视觉产出评审的真实空白 |
| 源码真实性与工程质量 | 2.9 / 3 | 44 项测试全绿；并发写 409 + 跨进程锁 + 原子写 + 无覆盖导入 + 符号链接防护 + 局部回环/Origin 校验 + 元数据白名单，安全与一致性细节远超同类小工具；零运行时依赖 |
| 可蒸馏与复用价值 | 1.7 / 2 | "目录即版视图 + 可选 `<meta>` 关系标签"、"百分比坐标批注 + 固定枚举决策"、"feedback.md 作为 Agent 可读契约"、"单文件导出/导回"、"revision CAS + 409"都可直接移植到自己的设计评审/原型工具 |
| 信噪比与活跃度 | 1.3 / 2 | 文档清晰、克制不吹牛；但体量小、单作者、停在建仓当天、未发 npm、浏览器套件未跑 |
| **合计** | **8.2 / 10** | **PASS** |

## 4. 核心原理拆解

1. **目录即画布，无需 manifest**：每个 `.html` 一个版本，子目录即方案组；排序用 `Intl.Collator` 数字感知；父版关系、视口、一句话 trade-off 通过 `<head>` 里的 `<meta name="canvas-*">` 可选声明（支持多父版表示合并方案）。
2. **人机反馈走薄契约**：人只做三种决策（采纳/弃用/保留）+ 批注（相对画框百分比坐标，不随缩放漂移）；写进确定性 Markdown（`feedback.md`），Agent 用 CLI `feedback` 读取；路径为键，改文件名即新身份，天然保留历史版本。
3. **状态与源码分离且有并发保护**：`state.json` 只存评审元数据并做字段白名单，原型 HTML 永不被改写；每次写入要求带 revision 的 CAS，过期 409；跨进程锁让两个 CLI 同时监视同一目录也不会互相覆盖；导入用 `link()` 永不覆盖同名文件。
4. **离线单文件往返**：导出把原型源码 + 评审状态内联进一个 `review.html`；审阅人离线编辑后"保存副本"返回，Agent 再用 `feedback returned.html` 读回，无需访问实时服务。
5. **Agent Skill 约束流程**：强制先列选项、统一组内视口、采纳版作为下一版 parent、问题有歧义时点明需要用户决定的选择，而不是让 Agent 自己猜。

## 5. 为我所用（Actionable Distillation）

- **最小试用**（Node 22+，无需安装依赖）：
  ```bash
  npx --yes github:tt-a1i/html-canvas ./prototypes --reuse --no-open
  html-canvas feedback ./prototypes
  html-canvas export ./prototypes --out review.html
  html-canvas feedback returned.html
  ```
- **可直接搬的 5 个模式**：
  1. **目录即版本列表 + 纯 HTML 自包含**：不要求 Agent 写 manifest，命名排序即可用；复杂关系用可选 `<meta>` 扩展。
  2. **把人工评审输出成 Agent 友好的 Markdown 契约**：枚举决策 + 归一化坐标 + 相对 `<base>` 的路径，比截图/自由文本更省 token 且无歧义。
  3. **revision CAS + 409 + 跨进程锁**：任何"人在浏览器改、Agent 在命令行改"的本地工具都需要乐观并发 + 序列化写入。
  4. **元数据白名单防越权补丁**：客户端只能改评审字段，不能借 /api/update 改源码或身份；配合 Host/Origin/Sec-Fetch-Site 校验把本地服务锁在回环。
  5. **单文件自包含导出做离线往返**：把评审发给不愿起服务的人，回来仍是同一份可解析状态。

## 6. 已核实出处

- https://github.com/tt-a1i/html-canvas （核验日期 2026-12-25；MIT；v0.1.0）
- 源码与文档：`lib/server.mjs`、`lib/store.mjs`、`lib/review.mjs`、`lib/frame.mjs`、`lib/portable.mjs`、`bin/html-canvas.mjs`、`web/app.js`、`skills/html-canvas/SKILL.md`、`test/*.test.mjs`、`package.json`
