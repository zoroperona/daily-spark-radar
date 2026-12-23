# 验真报告 · `SamG-Coder/HumanGenProc`（2026-12-23）

- **赛道**：`gamedev-3d`
- **验真轨道**：Track A（确定性探针 + 源码/文档抽读 + 本地实跑公开校验套件 + Release/在线 Alpha/CI 核验）
- **结论**：**WATCHLIST**，总分 **7.8 / 10**
- **仓库**：https://github.com/SamG-Coder/HumanGenProc （原软件 MIT；改编解剖模型 CC BY-SA 4.0）
- **定位**：Rust + WebGPU 的成年男性角色设计与解剖层浏览器工作室：532 关节静息骨架、23 个可开关解剖层、40 个颅面控制、12%–32% 体脂/体型、程序化解剖网格生成、WebMCP 命令设计稿与哈希钉死的静态 Alpha 发布流水线。

## 1. 硬探针与公开信号

| 指标 | 值 |
| :--- | :--- |
| Stars / Forks / Open Issues | 61 / 8 / 2 |
| 建仓时长 / 首推 | 2.2 天（2026-12-20T21:42:34Z 建仓，12-21T13:07Z 最后推送） |
| 文件总数 / 源码 / 文档 | 592 / 453 / 61（代码占比 **0.77**） |
| 代码体积 | 3,448,909 B（**Rust 2,466,599** + Python 797,802 + WGSL 76,514 + HTML/CSS/JS 108 KB） |
| 行数（本机统计） | `crates/` + `apps/` 共 302 个 `.rs` 文件 / **68,369 行**：`crates/procedural` 29,028、`body-render` 13,613、`host` 8,489、`assembly` 6,334、`capture-codec` 3,869 等；6 个 app（body-desktop / compare / desktop / studio-bake / studio-server / web） |
| 测试 / 校验 | 探针 `hasTests: true`。本机 Python 3.9 因 `zip(strict=True)` / `Counter.total` 不兼容报错（项目要求 Python ≥ 3.10）；改用 Python 3.11 后：`scripts/check.py` **通过**（archive / rig / contact / volume / walk / groom / documentation 全过）、`scripts/evidence_guard.py` **通过**（42 features / 30 distinct sources，只校验公开 pin）、`python -m unittest discover -s scripts` **57 / 57 OK** |
| Manifest / License | 多 crate `Cargo.toml` + `apps/web/package.json`；MIT + 模型 CC BY-SA 4.0（BodyParts3D / Z-Anatomy / Dundee CAHID 等署名齐全） |
| 贡献者 / 提交 | 1 人（`SamG-Coder`）· 114 次提交 |
| Release / CI | 预发布 **v0.1.0-alpha.1**（2026-12-21T09:47Z）：`HumanGenProc-web-alpha.zip` 119,511,968 B，`release/alpha.json` 钉死 `sha256: 81d8596b...f506f` 与 90 文件白名单；Actions「Reference quality」连续 success（最新 2026-12-21T13:07:24Z），「Publish checked alpha」success |
| redFlags | 空 |
| 在线 Alpha | https://samg-coder.github.io/HumanGenProc/ HTTP 200（标题 HumanGenProc Studio · Alpha；支持 `#seed=...`、`#assembly`） |

## 2. 核心源码与文档抽读

**核实为真的部分**
- **真·大型 Rust/WebGPU 工程**：`crates/body-render/src/lib.rs` 定义完整 pinned rest assembly、外观/姿态、下颌、腿深、运动、页面细节、静态烘焙与表面场（wgpu 依赖、`Depth32Float`、`Rgba16Float`、4× MSAA、骨骼层位掩码）；`crates/procedural/` 29k 行按解剖部位拆子目录（adipose / bone / brows / clavicle / cranial / dental / dermis / femur / fibula / forefoot / groom / hair / humerus …），与 README 所称“程序化解剖实验在 Rust 里生成 200 个骨骼网格”呼应。
- **严格的公开发布契约**（`scripts/verify_pages.py`）：用两层不可变 manifest 索引出 Full/Viewport 页面（明确排除 T05/T07/T08 的 15/17/18 层），复算整包 BAKE_SHA 与 GLB_SHA，`MAX_SIZE` 160 MB 上限，校验 532 关节 GLB 与 9,910,077 条 rest 影响；离线包 `HumanGenProc-web-alpha.zip` 119.5 MB 与 `release/alpha.json` 的 sha/bytes 对齐。
- **证据与许可治理**：`docs/alpha-provenance.md` 逐个上游核对 BodyParts3D（CC BY 4.0）、Z-Anatomy（CC BY-SA 4.0，固定到 2024-06-07 commit）与考古论文（PSN 511），明确 15 项照片约束估计 vs 191 项解剖估计，并写清“未决来源的 T05/T07/T08 几何一律扣留”；`evidence_guard.py` 只扫描公开 pin，不碰私有文件。
- **性能与规模数字有出处**（`docs/studio-performance.md`）：集成构建在 14% 体脂 / 175.8 cm 下显示 12,471,853 顶点 / 24,886,457 三角形 / 457 次细分；91.5 MB 初始传输、2.57 s 就绪（本机回环）等，并注明是 Windows 工作站、3 次中位数，无法隔离单一改动贡献。

**为什么只进观望**
- **核心资产私有，完整工作室无法从仓库重建**：原 Blender 场景与提取归档不公开；Standalone Studio 需要私有 `.local/runtime/model.hgp` 才能启动；录制步态、部分材质/表面校准与“精确修正”都在私有侧。公开 Alpha 是“静态适配版”：可设计/换层/调下颌/导出 PNG/WebP/配方/532 关节 rest GLB，但患者层中的心脏/神经/内脏组被扣留，动作只有静态预览，不含步态流。
- **WebMCP / 原生 MCP 仍是设计提案**：`docs/webmcp.md` 开头写明 “Design proposal. The examples below are contract tests to implement.”——Agent 控制接口尚未实现，不能按可用功能宣传。
- **单作者、极早期**：1 人 2 天 114 次提交、61★、`v0.1.0-alpha.1`；README 自述公开校验“只能验证表哈希与内部一致性，无法验证解剖外观或运行时性能”；未在多显卡/真机复跑，未下载 119.5 MB 在线包做浏览器端到端操作。

## 3. 四维打分

| 维度 | 得分 | 说明 |
| :--- | :---: | :--- |
| 震撼度与原创性 | 2.7 / 3 | 浏览器里 23 层人体解剖 + 40 个颅面控制 + 12–32% 体型 + 5.3 万行级程序化解剖/皮肤/毛发管线，把“角色编辑器”和“解剖图谱”合成一个 WebGPU 工作室 |
| 源码真实性与工程质量 | 2.5 / 3 | 68k 行 Rust / 302 文件、57 项 unittest + check/evidence_guard 本地全过、CI green、哈希钉死的发布校验器很扎实；但核心模型归档私有、公开 Alpha 为静态裁剪版、WebMCP 未实现 |
| 可蒸馏与复用价值 | 1.5 / 2 | “90 文件白名单 + 哈希钉死 + 离线校验 + 许可组件审查”的发布治理与程序化解剖生成思路值得学，但缺少私有输入使端到端复用受限 |
| 信噪比与活跃度 | 1.1 / 2 | 文档极细致、许可与估计口径诚实透明；但单作者 2 天冲刺、alpha、大量私有/Windows 验证口径，外部复现成本高 |
| **合计** | **7.8 / 10** | **WATCHLIST** |

## 4. 核心原理拆解

1. **“公开静态适配 + 私有完整源”分层发布**：公开仓库含代码、研究表、聚合检查与测试夹具；可发布的 90 个文件由 `verify_pages.py` 按固定 SHA 白名单逐字节校验后再部署 Pages，确保不会把私有归档误传。
2. **程序化解剖网格而非纯资产搬运**：`crates/procedural` 在 Rust 中按骨骼/软组织/毛发区域生成与修正几何（实验模式 200 个骨骼网格、传输 91.63 MB → 52.38 MB，但打开时间 2.46 s → 26.12 s，故设为可选），说明“用代码重建而非整包流式传输”在解剖模型上的可行边界。
3. **层级渲染 + 显存与传输预算**：23 层按需加载，Full/Viewport 两级共享 23 个固定文件（省 50 MB 磁盘），渲染器复用皮肤调色板与压缩流，对 2488 万三角形做分批上传与索引复用。
4. **证据链驱动的许可治理**：每个外部解剖来源都固定 commit/哈希、标注许可差异与组件级扣留清单，把“数据能不能公开”做成可审计、可自动检查的工程约束。

## 5. 为我所用（Actionable Distillation）

- **本地复核公开校验**（需 Python ≥ 3.10；本机用 Python 3.11）：
  ```bash
  git clone https://github.com/SamG-Coder/HumanGenProc.git && cd HumanGenProc
  python3 scripts/check.py
  python3 scripts/evidence_guard.py
  python3 -m unittest discover -s scripts     # 57 tests OK
  # 在线体验（需支持 WebGPU 的浏览器）：https://samg-coder.github.io/HumanGenProc/
  ```
- **可直接借鉴的 3 个模式**：
  1. **静态发布白名单 + 哈希钉死**：把“可公开文件”写成精确 allowlist 与聚合哈希，发布前校验整包与关键资产（GLB/影响表），既能自动部署又能防隐私/许可泄漏；
  2. **程序化几何 + 详情分级**：对超大模型只传控制网格/稀疏修正，在客户端用 Rust/WASM 生成细节；同时记录“传输变小 vs CPU 变慢”的实测权衡，按需开关；
  3. **数据/许可台账进仓库**：来源、commit、许可、估计类型与扣留项逐条登记并用脚本校验，适合任何依赖第三方模型的资产管线。
- **触发 PASS 的条件**：把完整工作室所需的关键烘焙输入开源（或提供可复现的公开替代），至少把已写入文档的 WebMCP 命令落地成可调用实现，并在非 Windows 环境给出可复核的浏览器实测。

## 6. 已核实出处

- https://github.com/SamG-Coder/HumanGenProc （核验日期 2026-12-23；MIT + CC BY-SA 4.0；v0.1.0-alpha.1）
- 在线 Alpha：https://samg-coder.github.io/HumanGenProc/ （HTTP 200）
- 源码与文档：`README.md`、`docs/alpha-provenance.md`、`docs/pages.md`、`docs/webmcp.md`、`docs/studio-performance.md`、`crates/body-render/src/lib.rs`、`scripts/check.py`、`scripts/verify_pages.py`、`scripts/evidence_guard.py`、`release/alpha.json`
- Release：https://github.com/SamG-Coder/HumanGenProc/releases/tag/v0.1.0-alpha.1 （`HumanGenProc-web-alpha.zip` 119,511,968 B）
