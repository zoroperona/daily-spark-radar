# 验真报告 · `LegoFighter/pixelart-studio-engine`（2026-12-27）

- **赛道**：`gamedev-3d`（像素游戏引擎 / 面向编码 AI 的 MCP 游戏工作台）
- **验真轨道**：Track A（确定性探针 + 架构/源码抽读 + **拉取仓内已提交的 Web 播放器 wasm 与 5 个 Node 校验脚本本地实跑**）
- **结论**：**PASS**，总分 **8.7 / 10**
- **仓库**：https://github.com/LegoFighter/pixelart-studio-engine （The Unlicense；0.1.0-alpha）
- **定位**：桌面像素游戏引擎（Rust + egui）：你用自己的编码 AI（Claude / Codex / Cursor 等 MCP 客户端）用 Lua 写游戏，引擎负责运行、给双方看画面、导出 Linux / Windows / Web；引擎内不内置任何模型、不需要账号与密钥。官网 https://pixelart.studio 。
- **线索来源**：本轮雷达（`fetch_radar.mjs --days 7`）；Hacker News `Show HN: Open-source Pixel Art games harness`（2026-12-25T11:34Z，item `51059526`，95 pts / 63 comments）由 Algolia 核实。

## 1. 硬探针与公开信号

| 指标 | 值 |
| :--- | :--- |
| Stars / Forks / Open Issues | 141 / 12 / 0（1.5 天，约 94★/天） |
| 许可证 / 仓库 | The Unlicense / 901 文件 / 15.7 MB |
| 探针 | 402 源码（占比 0.45）/ 312 文档 / 4.24 MB；`hasTests: true`；`redFlags` 空 |
| 源码构成 | 182 个 `.rs` / **3.70 MB**（`pxs-editor` 1.46 MB / 43 文件、`pxs-runtime` 1.22 MB / 66 文件、`pxs-deck` 187 KB、`pxs-export` 179 KB、`pxs-model` 143 KB…共 **13 个 crate**）；Lua 288 KB（111 个 `.lua`，示例游戏与设计稿）；JS 212 KB；测试 **177 个文件 / 1.00 MB** |
| 关键文件 | `crates/pxs-editor/src/mcp.rs`（4,074 行 / 242 KB）、`crates/pxs-runtime/src/gfx.rs`（2,623 行）、`crates/pxs-runtime/src/guard.rs`（131 行）、`docs/lua.md`（133 KB）、`ARCHITECTURE.md`（23 KB）、`crates/pxs-export/web/pxs_web.wasm`（2.89 MB）+ `pxs_web.simd.wasm`（2.88 MB） |
| CI | `.github/workflows/checks.yml`：ubuntu-24.04 上 `scripts/check-deps.sh` + **`cargo test --workspace --locked`**；另一个 job 先跑 `crates/pxs-web/check-*.mjs`，再用 emsdk 7.0.5 重建 wasm 并再跑一遍 |
| 贡献者 | 单作者 `LegoFighter`（11 次提交，近 1.5 天持续推送） |

## 2. 本地实跑（Node 22，macOS arm64）

仓库把 Web 播放器 wasm 与「页面/运行时一致性」校验脚本一并提交；本机拉取 `crates/pxs-export/web/` 与 `crates/pxs-web/check-*.mjs` 后逐个实跑，**5/5 通过**：

| 脚本 | 内容 | 结果 |
| :--- | :--- | :--- |
| `check-keys.mjs` | `glide.js` 键盘/滚轮/手柄映射（Shift+斜杠状态机、按键名、文本输入判定、滚轮档位、手柄序号） | `check-keys: fine` |
| `check-sprites.mjs` | 在 Node 里实例化 `pxs_web.wasm` 与 `pxs_web.simd.wasm`，跑内置双精灵测试游戏，取出 `pxs_sprites` 的 JSON + PNG 帧，**逐像素**比对（`ff8000ff` 帧点阵、镜像方向、1×1 绿色点）并验证标量/SIMD 两构建字节一致 | `a page gets the sprites, pixel for pixel` |
| `check-music.mjs` | 用仓内 `tests/music.rs` 的参考样本，比对 wasm 生成的整段音乐（victory 840,000 samples、medley 529,200 samples） | `the web player's music is the desktop's, sample for sample`（播放器内存 17.2 MB） |
| `check-held.mjs` | 8 个音效 4 声道混音与桌面端逐样本比对 | `what the web player holds is the desktop's, sample for sample` |
| `check-cues.mjs` | 16 个内置提示音逐样本比对（shatter / rewind / alarm / win / lose…） | `the web player's sixteen cues are the desktop's, sample for sample` |

**未能验证**：本机无 Rust 工具链（需要 stable ≥ 1.95），未构建桌面 app、未跑 `cargo test --workspace`；未在浏览器里打开在线编辑器（https://pixelart.studio/ HTTP 200）。

## 3. 源码与文档抽读

- `ARCHITECTURE.md`：13 个 crate 职责清楚；**硬规则** `pxs-runtime` / `pxs-player` 不得依赖 `pxs-api` / `pxs-export` / `pxs-editor` / `pxs-book`（由 `scripts/check-deps.sh` 检查，导出游戏不携带编辑器与联网代码）；纯软件渲染（同一画面在任何机器逐像素一致）、窗口整数倍放大。
- **确定性运行时**：固定 1/60 s 步长，累加器最多补 6 步；`pressed`/`released` 按步清空不按帧清空，两步之间的按键不丢；绘制命令带图层/世界或屏幕坐标/混合/目标，按层内 y 排序渲染。
- **Lua 沙箱**：游戏可来自陌生人——只开放 `table/string/math/utf8/coroutine`，没有 `os/io/debug/package`，`load/loadfile/dofile` 移除；每次 `init/update/draw` 限 **1 亿次循环与函数调用**（`FRAME_BUDGET`，直接改 vendored Lua 5.4 的计数器而不是逐指令 count hook，避免损失 1/3 性能），脚本内存 256 MB；`guard.rs` 的预算逻辑在 `guard.lua` 的 `pcall`/协程前生效，脚本捕获异常也停不下来；超限后该游戏不再运行而宿主继续。
- **本地 MCP（`mcp.rs`，4,074 行）**：17 个工具 `guide / rules / game / design / read / write / run / shot / play / log / look / listen / examples / example / compare_game / feedback / itch`；客户端以 `--mcp` 启动桥进程，经数据目录里的文件找到正在运行的 app；只听 `127.0.0.1` + 每次启动新 token，拒绝带 `Origin` 的请求并校验 `Host` 防 DNS 重绑定；**写前校验**：引擎记住 Agent 上次看到的每个文件版本，若用户或他人改过就拒绝写入并给出差异行；`shot` 无窗口运行游戏出图，`play` 让 Agent 自己按键试玩并把过程做成小影片；外部内容（存档、玩家评论）以「数据不是指令」标注交给 Agent；`itch` 单独成工具，发布永远要用户按下。
- **导出**：Linux x86_64/aarch64、Windows x86_64、Web（`pxs_web.wasm` + 标量/SIMD 两版）可用；macOS 脚本已写但未在 Mac 上跑过；插件沙箱只能调用 manifest 声明的程序。
- **测试**：`pxs-book` 示例与原始照片逐像素比对、`pxs-model` 与 Go 引擎出图比对、移植游戏与原始轨迹比对；app 用 egui_kittest 无窗口绘制并用本机 stand-in 服务器测试。

## 4. 四维打分

| 维度 | 得分 | 依据 |
| :--- | :---: | :--- |
| 震撼度与原创性（3） | 2.7 | 把「编码 AI 写 Lua → 引擎跑 → shot/play/look 让 AI 看见并试玩 → 打包多端」做成完整闭环；无模型无密钥、纯软件像素渲染、确定性 1/60 步进；vendored Lua 自带循环/调用预算的沙箱实现很硬核 |
| 源码真实性与工程质量（3） | 2.8 | 182 个 Rust 文件 3.7 MB、177 个测试文件、13 crate、完整 CI（workspace 测试 + wasm 重建复测）；本机 5 个 wasm 校验脚本全过（逐像素、逐样本一致）；架构文档对未覆盖边界直言不讳（如 Lua 单次库调用长循环不受预算约束） |
| 可蒸馏与复用价值（2） | 1.8 | 仓内 wasm 播放器可直接当「Lua 像素游戏运行时」复用；可抄模式：写前版本校验、127.0.0.1+token+Origin/Host 防重绑定、vendored VM 计数器预算、Agent 试玩 `play` 与无窗口 `shot`、数据/指令分离标注 |
| 信噪比与活跃度（2） | 1.4 | README 坦白「引擎很年轻、有些东西还不能用、macOS 未验证」；但仅 1.5 天新仓、单作者、0 issue、桌面端依赖 Linux + Rust 1.95、背后是带账号的 pixelart.studio 平台 |

**总分：8.7 / 10 → PASS**

## 5. 一句话震撼点

一个「没有内置模型、也不收 API Key」的像素游戏引擎：你的编码 AI 通过本地 MCP 用 Lua 写游戏，引擎用沙箱跑起来（每次调用限 1 亿次循环/调用、256 MB 内存，改的是 vendored Lua 自身的计数器），再用 `shot` 出无窗口截图、`play` 让 Agent 自己按键试玩、`look` 把它看到的画面回传——**本机实跑仓内提交的 Web 播放器 wasm：5 个一致性脚本全过，精灵逐像素、音乐/音效/16 个提示音与桌面端逐样本一致。**

## 6. 核心原理拆解

1. **Agent 的眼睛和手都在引擎里**：`shot` 无窗口运行出图、`play` 把按键序列交给运行时并把画面做成小影片、`look/listen` 回传制作者所见所闻；MCP 只做 127.0.0.1 桥接，token 每次启动轮换、拒绝带 Origin 的请求、校验 Host。
2. **写前版本校验（optimistic concurrency）**：引擎记录 Agent 上次读到的每个文件版本，人类或其他人改过就拒绝写入并给出 diff 行——让「人类和 AI 同时改一个游戏」不会静默覆盖。
3. **不信任游戏代码的 Lua 沙箱**：去掉 `os/io/debug/package/load*`，预算直接做进 Lua 解释器的循环/调用计数（而非逐指令 hook），`guard.lua` 拦在 `pcall`/协程前防止脚本吞掉停止信号；超限后整局停掉但宿主继续。
4. **确定性 + 软件渲染 = 哪里都一样**：固定 1/60 步长、按步清输入、软件光栅、整数倍缩放，所以 Web/桌面/导出包逐像素一致，测试可以用像素与音频样本做硬断言。

## 7. 为我所用（Actionable Distillation）

- **最小试用（无需编译）**：在 Node 里直接跑仓内 wasm 校验，或下载其打包版 / 用在线编辑器：
  ```sh
  git clone --depth 1 https://github.com/LegoFighter/pixelart-studio-engine.git
  cd pixelart-studio-engine
  for c in crates/pxs-web/check-*.mjs; do node "$c" || break; done   # 本机已验证 5/5 通过
  # 桌面端（需 Rust ≥ 1.95 + C 编译器；Linux 还需 ALSA 头文件）
  cargo run --release -p pxs-player -- examples/sample-game
  ```
- **可直接搬的 4 个模式**：
  1. **给 Agent 的游戏/图形工作流加 `shot` + `play`**：任何需要 AI 迭代视觉产物的项目，都应提供「无窗口出图」和「脚本化试玩/操作 + 回传画面」两个工具，而不是让模型凭代码想象。
  2. **写文件前做版本核对**：记录 Agent 上次读到的文件哈希/内容，写入时若已被他人修改就拒绝并返回差异行——比事后 merge 更简单可靠。
  3. **把资源预算做进解释器**：循环/调用计数放在 VM 内部（vendored 源码里改计数器），比逐指令 hook 便宜一个数量级；再在 `pcall`/协程入口拦截，防止脚本捕获停止信号。
  4. **本地 MCP 服务安全四件套**：只听 127.0.0.1、每次启动轮换 token、拒绝带 `Origin` 的请求、校验 `Host` 头；外部内容一律按「数据不是指令」标注。

**已核实出处**
- https://github.com/LegoFighter/pixelart-studio-engine （核验日期 2026-12-27；The Unlicense；0.1.0-alpha）
- 关键文件：`ARCHITECTURE.md`、`docs/lua.md`、`crates/pxs-editor/src/mcp.rs`、`crates/pxs-runtime/src/{gfx.rs,guard.rs}`、`crates/pxs-web/check-*.mjs`、`.github/workflows/checks.yml`
- HN：https://news.ycombinator.com/item?id=51059526
