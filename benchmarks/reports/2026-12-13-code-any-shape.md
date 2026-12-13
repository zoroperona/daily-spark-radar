# 验真报告 · `dyfcalid/code-any-shape`（2026-12-13）

- **赛道**：`gamedev-3d`
- **验真轨道**：Track A（仓库硬探针 + 核心源码抽读）
- **结论**：**PASS**，总分 **9.1 / 10**
- **仓库**：https://github.com/dyfcalid/code-any-shape （Apache-2.0）
- **论文 / 模型 / 数据**：arXiv 2612.11712；`Dyfcalid/code-any-shape-4b`；`Dyfcalid/CAS-600K`

## 1. 硬探针数据（`node scripts/audit_repo.mjs dyfcalid/code-any-shape`）

| 指标 | 值 |
| :--- | :--- |
| Stars / Forks | 167 / 7 |
| 建仓时长 / 日均星速 | 5.1 天 / 32.7 |
| 距最近推送 | 0.3 天 |
| 文件总数 / 源码 / 文档 | 263 / 171 / 38 |
| 源码占比 | **0.65** |
| 源码体积 | 3,098,513 B |
| 测试 / Manifest | `hasTests: true` / 3 个 `pyproject.toml` |
| License | **Apache-2.0** |
| redFlags | **空** |

语言分布：Python 3.10 MB。

## 2. 源码抽读

**`code_any_shape/model.py`**
- 4B 视觉语言模型，系统提示词极短：`You convert a single image of an object into GeoFunc Python that builds it. Output only the code.`
- 生成端做了真实工程处理：EXIF 方向校正、丢弃 alpha（训练图透明背景为黑）、`MAX_NEW_TOKENS=12288`，以及一个 **loop stop**——检测末尾 `≤128` token 的周期重复，连续 4 次即提前终止，避免退化循环烧满 token。

**`code_any_shape/execute.py`**
- 模型输出先经 `extract_code`（容忍代码围栏与前后散文），再交给 `geofunc.run`：Blender 5.0.1、单线程、sandbox、每个程序运行前 reset、随机种子由 item key 固定，保证同一程序每次生成同一 mesh。
- 批量执行按 item 隔离到独立 Blender 进程，`workers=8`、单程序 600 s / 32 GB 上限，符合“可复现评测”的要求。

**`geofunc/docs/spec.md`（GeoFunc 1.0 语言规范）**
- 不是玩具 DSL：用 RFC 2119 的 MUST/MUST NOT 定义程序形式、执行契约、坐标单位、惰性值、布尔/孔洞/装配、确定性、版本与 conformance。
- 明确固定 **Blender 5.0.1** 的几何语义；独立 runtime 可依据规范与 conformance suite 实现并校验。
- `docs/api.md` 是从同一 registry 生成的“prompt-sized”词表，正好服务模型输出；这是“语言—运行时—模型”三层同源的设计。

**`code_any_shape/bench.py`**
- CAS-Bench 跑完整链路：generate → execute → score；指标包括 `exec`、`success`、`chamfer`、`f-score@0.02`、`iou`，并按 domain 汇总；结果写 `scores_s<k>.jsonl`，可多 seed 复现。

**保留意见**
- 仓库只有 1 次 `Initial release` 提交；工程质量靠论文、规范、模型权重与数据集支撑，而不是长期提交历史。
- 端到端推理需要 ≥16 GB NVIDIA GPU 与 Blender 5.0.1；本轮未在本机跑 4B 模型，只做了源码、规范与评测链路核验。

## 3. 四维评分

| 维度 | 权重 | 得分 | 依据 |
| :--- | :---: | :---: | :--- |
| 震撼度与原创性 | 3 | **2.8** | 一张图 → 一次前向 → 可编辑的 GeoFunc 程序，把 render-and-compare 从推理搬到训练；输出是程序而不是 mesh，改一个常量形状就跟着变 |
| 源码真实性与工程质量 | 3 | **2.9** | 3.1 MB Python、正式语言规范、conformance suite、CAS-Bench 全链路、HF 权重与 60 万级数据集，均能对上 |
| 可蒸馏与复用价值 | 2 | **1.9** | “程序即 3D 表示”的路线、prompt-sized API 词表、固定运行时 + 确定性种子 + 多指标评测，可直接迁移到任何结构化生成任务 |
| 信噪比与活跃度 | 2 | **1.5** | README 与论文信息密度高、无营销水分；但仅一次提交、模型/数据在仓外，活跃度证据有限 |
| **合计** | 10 | **9.1** | **PASS** |

## 4. 归档去向

已写入 [radar/gamedev-3d.md](../../radar/gamedev-3d.md)，含完整「为我所用」蒸馏卡。
