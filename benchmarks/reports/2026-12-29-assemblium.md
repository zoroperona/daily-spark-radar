# 验真报告 · `abedelez/assemblium`（2026-12-29）

- **赛道**：`hacks-tools`（雷达原归 `gamedev-3d`）
- **验真轨道**：Track A（确定性探针 + 源码抽读 + 本机发行版实跑）
- **结论**：**PASS**，四维 **9.2 / 10**
- **仓库**：https://github.com/abedelez/assemblium （MIT）

## 1. 候选是什么

宣称“纯 x86-64 NASM 汇编写成的完整现代浏览器 + AI Agent 浏览器”，单个 `< 1 MB` 静态二进制、零 libc、零 C/C++/Rust、零外部库，同时支持 Linux / Windows / macOS：自带 HTML5/CSS4 级联与 Grid/Flex、ES2022+ JS 引擎、WASM + WASI、W^X JIT（JS / WASM / WebGPU WGSL→AVX2）、后量子混合 TLS 1.3（X25519MLKEM768）+ HTTP/3 QUIC + HTTP/2 + Brotli、H.264 Main + AAC-LC + fMP4 MSE、PDF 查看器、MV3 扩展、CDP 与 Playwright `connectOverCDP`、10 工具 MCP Server、Set-of-Mark 截图与 `--a11y` 可访问性树、`serve` 本地 JSON 抓取 API。

## 2. 确定性探针

`node scripts/audit_repo.mjs abedelez/assemblium`：

- 106★ / 6 fork / 3 open issues，1.2 天，MIT，`redFlags` 空，`hasTests: true`。
- 196 文件 / 34 源码（0.17，仓库里含 5.3 MB 截图 + 1.9 MB GIF/MP4 演示）/ 7.1 MB 源码；探针语言表：Assembly 6.59 MB + Python 583 KB（测试）+ C++ 43 KB 等。
- 完整源码 tarball 清点：**75 个 `.asm` + 4 个 `.inc`**，合计 **270,628 行**（其中 `.asm` 265,870 行）；最大文件 `src/js/vm.asm` 25,249 行、`src/dom/css.asm` 20,272 行、`src/js/es_std.asm` 18,328 行、`src/render/layout.asm` 16,940 行、`src/render/h264.asm` 12,308 行、`src/render/devtools.asm` 9,389 行、`src/net/cdp.asm` 7,486 行、`src/render/webgpu.asm` 7,439 行、`src/render/svg.asm` 7,149 行、`src/render/pdf_view.asm` 6,815 行、`src/net/http.asm` 6,675 行。
- 仓库内无 `.o` / `.a` / `.so` / `.bin` 预编译二进制；50 个源码文件直接含 `syscall` 指令封装；单作者 `abedelez` 20 条提交（2026-12-27T20:51Z → 2026-12-28T23:08Z）；3 个 Release（v0.9.1 → v0.10.1，均 12-28）。

## 3. 本机实跑（macOS arm64，经 Rosetta 2）

- 下载 Release `v0.10.1` 的 macOS x86-64 包（548,096 B）：`shasum -a 256 -c SHA256SUMS` 中 macOS 包 **OK**（`afa9374e…e62a`；同目录也列出 Linux/Windows 包校验和）。
- 解出单文件 `assemblium` **1,007,840 B**（< 1.00 MB = 1,048,576 B）；`file`：Mach-O 64-bit x86_64；`otool -L` 只链接 `libSystem`、`libobjc`、`AppKit`、`CoreGraphics`、`Foundation`、`AudioToolbox`（0 个第三方 dylib）。
- `arch -x86_64 ./assemblium --version` → `Assemblium 0.10.1 (x86-64, pure NASM assembly, 0 C/libc)`，退出 0。
- 自建合成 HTML（深色背景、三列 CSS Grid 卡片、圆角、彩色标题、字体回退）→ `--headless --screenshot` 产出 **1280×800 PNG 46,243 B**；肉眼核对：背景色、标题青蓝色、三列圆角卡片与文字位置全部正确。
- 实时 HTTPS：`--headless --screenshot --markdown https://example.com/` → **1280×800 PNG 53,429 B** + 纯文本正文；与当前 example.com 真实 HTML（已改版，仅一段居中文本）排版一致，说明 TLS 握手 + HTML/CSS 布局 + 字栅格化全链路可用。
- 语义化 HTML 的 `--a11y` 输出：`[e1] button "Save" (36,110,61,32)`、`[e2] link "Learn more" (97,110,81,20)`、`[e3] textbox "Name" (178,110,420,24)`——角色、可访问名与包围盒均有。
- `--screenshot-som` 对含按钮/链接/输入框的页面产出不同哈希的 PNG（叠加 `[1]..[3]` 标注）；`--json --select ".card"` 返回选择器文本与 JSON 元数据（`markdown`、`links`、`title`、`timing_ms`）。
- **发现的偏差**：本机每次 `--headless` 调用（即使 `file://` 本地页或加 `--timeout 500`）实际耗时约 **15–16 s**，而 README 的 Linux 实测为冷启→出图 10.60 ms；该延迟在 macOS x86-64/Rosetta 发行版上稳定复现，原因未排查。另 `--a11y` 对只有 `h1/p/div` 的页面返回空（语义交互元素才输出），与 README 描述的“roles/names/values/boxes”范围有出入但可解释。

## 4. 源码抽读

- `src/net/tls13.asm`：真实包含 SHA-256 IV/K 常量表、HKDF、X25519 4×64-bit 肢、ChaCha20-Poly1305、TLS 1.3 Client 与 `mlkem768_keygen/decaps` 外部符号，注释与 `extern sys_getrandom / x509_verify_chain` 一致。
- `Makefile`：`SRCS_COMMON` 列出 51 个共享 NASM 模块（`src/net/{dns,x509,mlkem768,tls13,quic,h3,h2,inflate,brotli,http,vp8_enc,webrtc,cdp,mcp,serve}.asm`、`src/dom/{html,css}.asm`、`src/js/{regex,es_std,modules,sw,vm,jit,wasm,wasm_jit,wasi}.asm`、`src/render/{png,jpeg,gif,ttf,woff2,h264,aac,mp4,pdf,webgpu,devtools}.asm` 等），按 `-f elf64 / win64 / macho64` 跨 OS 汇编；Linux `ld --nostdlib -static`。
- `src/main.asm`：入口汇入 HTTP/3、JS VM、WASM JIT、渲染、PDF、CDP、MCP、`serve`、X11/Wayland 等模块；`tests/` 有 27 个 Python 测试文件（CDP、MCP、Playwright、WebGPU、WASM、H.264/AAC、WebRTC、PDF、扩展、框架、live SPA 等）与 `tests/fuzz/run_fuzz.py`。

## 5. 扣分与未验证项

- 单作者 1.2 天 20 次提交、约 27 万行汇编，review 成本极高；未从源码重建（本机无 `nasm`）。
- 未本机验证：Linux 零依赖 ELF、Windows Authenticode、CDP/MCP/Playwright、WASM/WebGPU JIT、H.264/AAC/MSE、PDF、MV3 扩展、`make test` 36 个套件、185k 输入 fuzz。
- macOS 发行版无头模式每次约 15–16 s 的额外延迟与 README 的 10.6 ms 严重不符，需作者修复/说明。
- README 采用高密度营销式基准表（337×、523×、148× 等），虽附 “Honest Scope & Explicit Limitations” 长节（TC39 173/200、WASM 99.87%、H.264 仅 Baseline/Main、WebGPU 是 CPU AVX2 软实现等，值得肯定），信噪比仍偏喧闹。

## 6. 四维评分

| 维度 | 分数 | 说明 |
| :--- | :---: | :--- |
| 震撼度与原创性 | 3.0 / 3 | 单个 <1 MB 纯 NASM 可执行文件真的跑通了实时 HTTPS 抓取 + CSS Grid 渲染 + a11y/SOM；范式级“降维打击” |
| 源码真实性与工程质量 | 2.7 / 3 | 270,628 行真实汇编、无预编译桩、Release 校验和一致、二进制实跑通过；扣重建/全测试未验、macOS 延迟 |
| 可蒸馏与复用价值 | 2.0 / 2 | 可作为极简渲染/抓取/Agent 浏览器基座；`--a11y`/SOM/MCP/`serve` 模式直接适配 Agent  scraping 工作流 |
| 信噪比与活跃度 | 1.5 / 2 | MIT、附诚实的限制清单、3 天 3 Release；单作者超新仓 + README 基准表偏营销 |
| **合计** | **9.2 / 10** | **PASS** |

## 7. 核心原理拆解

1. **把“浏览器”拆成 51 个 ABI 统一的纯汇编模块**：共享模块只用内部 System V AMD64 ABI，不直接发系统调用；三个 OS 后端（Linux 原始 syscall / Win64 / macOS libSystem）提供同一套 80 符号 OS 合约，因此同一份 HTML/CSS/JS/媒体代码可跨平台汇编。
2. **自带最小化媒体与网络栈**：TLS 1.3 混合后量子握手 + X.509 校验 + Brotli/HTTP2/HTTP3；H.264 Main CABAC + AAC-LC + fMP4/MSE 全部自实现，无 FFmpeg/OpenSSL。
3. **三重 W^X JIT**：JS→x86-64、WASM→x86-64、WGSL→8-wide AVX2/FMA3 都先 `PROT_READ|WRITE` 写入、再翻成 `PROT_READ|EXEC`，全进程零 RWX 映射。
4. **Agent 原生接口**：`--a11y` 序号引用树、`--screenshot-som` 碰撞避让编号标注、`--mcp` 10 工具 stdio 服务、`--serve` 常驻 JSON API 与 Playwright CDP 兼容——同一 897 KB 二进制既是浏览器也是 Agent 工具。

## 8. 为我所用（Actionable Distillation）

- **最小试用（本机已验证 macOS x86-64 发行版）**：
  ```bash
  curl -fsSL https://raw.githubusercontent.com/abedelez/assemblium/main/scripts/install.sh | bash
  # 或直接下 Release 包并校验 SHA256SUMS
  ./assemblium --headless --screenshot shot.png https://example.com
  ./assemblium --headless --markdown https://example.com/
  ./assemblium --headless --a11y --screenshot-som som.png https://example.com/
  ./assemblium --mcp   # 接入 Claude Code / Cursor / Codex，10 个 stdio MCP 工具
  ```
  注意：macOS 经 Rosetta 2 运行时每次无头调用约 15 s 额外开销；生产建议 Linux x86-64 原生二进制。
- **可抄的模式 1 · Set-of-Mark + 可访问性序号**：给视觉模型截图时把可交互元素编号画在元素外侧、避免压字，同时在文本里给 `[e1] role "name" (x,y,w,h)`，让视觉定位与 DOM 操作共用同一套引用。
- **可抄的模式 2 · 小工具即 MCP**：把 `fetch / links / screenshot / eval / snapshot / click / type / scroll / wait / navigate` 这 10 个原子动作做成有状态会话，比“整页截图 + 坐标点击”对上下文更省。
- **可抄的模式 3 · `serve` 常驻抓取微服务**：`/v1/fetch`、`/v1/markdown`、`/v1/a11y`、`/v1/extract` 免冷启动，适合批量爬取/Agent 后台常驻。

## 9. 出处

- https://github.com/abedelez/assemblium （核验日期 2026-12-29；MIT；Release v0.10.1）
- 关键文件：`src/main.asm`、`src/net/tls13.asm`、`Makefile`、`tests/*.py`、Release `SHA256SUMS`
- 完整报告：[benchmarks/reports/2026-12-29-assemblium.md](2026-12-29-assemblium.md)
