# 验真报告 · 游戏脚本/外挂诱导下载簇（2 仓：`jumatikah99/beeswarm`、`hakkimsherif-dotcom/jujutsu-shenanigans-script`）（2026-12-29）

- **赛道**：`hacks-tools`
- **验真轨道**：Track A
- **结论**：**REJECTED**，**1.0 / 10**（伪装“游戏脚本”的下载/重定向诱导页面）

## 1. 候选

- `jumatikah99/beeswarm`：224★ / 2 fork / 0 issue，3.1 天，NOASSERTION，4 文件 / 1 源码（HTML 7.2 KB + CSS 9.2 KB + JS 2.9 KB），无 README、无测试；description 宣称 “Bee Swarm Simulator Script… automation toolkit”。
- `hakkimsherif-dotcom/jujutsu-shenanigans-script`：283★ / 0 fork / 0 issue，4.6 天，无 license，5 文件 / **0 源码**（仅 HTML 74 KB + 2 张 PNG + README 4.5 KB），无测试；描述宣称加载 Roblox 自定义 Lua 的脚本工具。

## 2. 核实证据（仅静态读取，未访问 Pages、未下载、未执行）

- **beeswarm**：`index.html` 标题为 `Preparing your download... · GitHub`，仿冒 GitHub 下载等待页；`script.js` 声明 `BASE_REDIRECT_URL` 外部引流地址与 `REDIRECT_DELAY_MS = 5000`，按 UA 识别 Windows/macOS/Linux/Android/iOS、拼装带 `ref` 与透传查询参数的重定向 URL，5 秒后跳转外部站点。
- **jujutsu-shenanigans-script**：`index.html` 标题 `Front`，正文是一个混淆的 base64 大字符串载荷 + 注释标记（`deferred init`），无任何可读应用逻辑；README 是模板化 “Requirements / Setup / Overview / Feature List / Disclaimer” 结构——要求 Windows 10/11 x64、“connect to the internet to fetch the app”、大图下载按钮指向 `*.github.io`、徽章伪造 “App Installs 245 / Status verified / Repository License MIT”，正文夹带 BTC 收款地址；10 条“功能”全是通用外挂话术（speed/automation/script execution），无一行真实源码。
- 两仓均以 Roblox/游戏外挂脚本为诱饵、0 可验证实现、极短时间获得数百星，与 2026-12-27 淘汰的“Roblox 脚本/外挂诱导下载簇”同属一类，分别叠加“仿 GitHub 等待页重定向”与“混淆 HTML + BTC + 伪造徽章”变体。

## 3. 裁定

伪装游戏脚本的下载/重定向/混淆载荷诱导仓 → **REJECTED 1.0 / 10**。

**出处**：
- https://github.com/jumatikah99/beeswarm （核验日期 2026-12-29；NOASSERTION）
- https://github.com/hakkimsherif-dotcom/jujutsu-shenanigans-script （核验日期 2026-12-29；无 license）
- 验证方式：GitHub API 树 + 静态源码/README/HTML 抽读；未执行任何脚本、未打开任何外部落地页
完整报告：[benchmarks/reports/2026-12-29-game-script-lure-2.md](2026-12-29-game-script-lure-2.md)
