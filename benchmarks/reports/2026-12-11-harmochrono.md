# 验真报告 · `vovanphuc/HarmoChrono`（2026-12-11）

- **赛道**：`gamedev-3d`
- **验真轨道**：Track A（仓库硬探针 + 核心源码抽读）
- **结论**：**WATCHLIST**，总分 **6.7 / 10**
- **仓库**：https://github.com/vovanphuc/HarmoChrono

## 1. 硬探针数据（`node scripts/audit_repo.mjs vovanphuc/HarmoChrono`）

| 指标 | 值 |
| :--- | :--- |
| Stars / Forks / Open Issues | 239 / 23 / 0 |
| 建仓时长 / 日均星速 | 3.8 天 / 62.9 |
| 距最近推送 | 2.7 天 |
| 文件总数 / 源码 / 文档 | 85 / **13** / 7 |
| 源码占比 | **0.15** |
| 源码体积 | 206,919 B（Python 153 KB） |
| 测试 / Manifest | `hasTests: true` / 2 个 |
| License | **NOASSERTION**（代码 Apache-2.0 / 权重 CC-BY-NC-SA-4.0，需自行区分） |
| redFlags | 空 |

## 2. 源码抽读

**`harmochrono/runtime.py`（38,725 B）** — 确认为真实实现，不是空壳：
- `SAMPLE_RATE = 48_000`、`N_FFT = 2048`、`HOP_SAMPLES = 480`（10.0 ms @ 48 kHz）、`PAD_LEFT = 1568`（32.67 ms 严格因果 STFT 延迟）、`FLUSH_FRAMES = 4`——与 README 宣称的「52.67 ms 算法延迟 = 2×10 ms lookahead + 32.67 ms 因果窗」完全自洽。
- `periodic_hann_2048()` / `exact_ola_inv_env()`：手写周期 Hann 窗与精确 OLA 逆包络，说明作者懂流式 STFT 的边界重建，而非调包了事。
- 模块文档明确：自动按 ONNX 图 state 形状推断 Base(12.5M, 6L/2A/N=4) 与 Pro(22.6M, 8L/3A/N=8)，同一运行时服务两档模型。
- `_build_providers()` 覆盖 CPU / CUDA（含 IOBinding + CUDA Graph）/ TensorRT 三档。

存在 `integrations/livekit` 与 `integrations/pipecat` 真实插件，可直接嵌入语音 Agent 管线。

## 3. 为什么只到观望

1. **核心资产不在仓内**：22.6M 参数模型权重托管在 Hugging Face，训练代码/数据管线完全缺失。仓库只提供推理运行时，README 里最具震撼力的数字（8.81 ms p50、24.68 MB 状态）**无法在仓库内端到端复现**。
2. **代码占比 0.15、仅 13 个源码文件**：85 个文件中绝大部分是文档与图表，与"一个原创新架构"的体量不匹配。
3. **活跃度下滑**：最后推送 2.7 天前，早于同批候选。
4. **License 未明示**（`NOASSERTION`），权重为 CC-BY-NC-SA-4.0，商用路径需自行厘清。

## 4. 四维评分

| 维度 | 权重 | 得分 | 依据 |
| :--- | :---: | :---: | :--- |
| 震撼度与原创性 | 3 | **2.4** | 9 ms CPU 级实时人声隔离 + 24 MB 状态（对比 914 MB）方向确实强悍 |
| 源码真实性与工程质量 | 3 | **1.7** | 运行时真实且考究，但权重、训练代码不在仓内，整体可验证性低 |
| 可蒸馏与复用价值 | 2 | **1.3** | 因果 STFT/OLA 重建与 ONNX state 形状自省可借鉴，但核心创新沉淀在权重里 |
| 信噪比与活跃度 | 2 | **1.3** | 对比表诚实标注对手测量口径；但代码占比低、License 不明、活跃度下滑 |
| **合计** | 10 | **6.7** | **WATCHLIST** |

## 5. 升级为 PASS 的触发条件

任一条满足即重测：
- 把 Base 档（INT8，15.5 MB）权重与一个最小复现脚本放进仓库，使 8.81 ms @ 4 线程可在单机复现；
- 补上训练/蒸馏代码；
- 明确 License 划分。

## 6. 归档去向

已写入 [benchmarks/watchlist.md](../watchlist.md)。
