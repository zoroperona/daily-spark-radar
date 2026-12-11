# 观望 / 条件受限档案（Watchlist）

收录以下未进入 `radar/` 主库但值得持续观察的候选：
- **Track A**：总分 `6.5 ~ 7.9`，思路亮眼但工程尚极早期或依赖特定环境暂难复现；
- **Track B**：净提升 `+0.5 <= Δ < +1.5` 的边际有效提示词，或强依赖外部闭源媒体模型无法端到端实测。

---

## 2026-12-11 · `vovanphuc/HarmoChrono` — 9 ms CPU 级实时人声隔离（Track A，6.7 / 10）

**候选是什么**：48 kHz 流式人声隔离器，宣称在 4 线程 CPU 上 **8.81 ms p50 / 10 ms 帧**（Pro 档），流式状态内存 24.68 MB FP32，对比 Inworld RT 58M 的 914 MB；纯 Opset-17 ONNX、零 PyTorch 依赖，可在 Python / 浏览器 WebGPU+WASM / C++ / 移动端运行。

**为什么只进观望**
- **权重不在仓内**：`harmochrono/` 只有 13 个源码文件 / 207 KB，模型权重托管在 Hugging Face，训练代码与数据管线不在仓库中；本轮无法离线复现“狼吞虎咽级”指标，只能确认推理运行时是真的。
- **代码占比 0.15**：`audit_repo.mjs` 显示 85 个文件中仅 13 个代码文件，README 与图表占大头；License 为 `NOASSERTION`（代码 Apache-2.0，权重 CC-BY-NC-SA-4.0，商用需自行理清）。
- **最近活跃度下滑**：最后推送在 2.7 天前，`pushedAt` 早于同批候选。

**已经核实为真的部分**
- 抽读 `harmochrono/runtime.py`（38.7 KB）确认是真实的 NumPy + ONNXRuntime 因果流式引擎：`N_FFT=2048`、`HOP_SAMPLES=480`（10 ms @ 48 kHz）、`PAD_LEFT=1568`（32.67 ms 严格因果 STFT 延迟）与 README 宣称的时延完全对得上；运行时按 ONNX 图的 state 形状自动推断 Base(12.5M) / Pro(22.6M) 两档，说明“同一份代码服务两个模型”不是口号。
- 对比表诚实标注了对手的测量口径（Inworld RT 只能 3 s 批量跑、离线模型非因果），没有拿不可比的数字硬吹。

**分项**：震撼度 2.4/3、源码真实性 1.7/3、可蒸馏 1.3/2、信噪比与活跃度 1.3/2 = **6.7**

**触发 PASS 的条件**：把权重（至少 Base 档 INT8）与一个最小复现脚本放进仓库，或补上训练/蒸馏代码，使“8.81 ms @ 4 线程”可在单机端到端复现。届时重测。

**出处**：https://github.com/vovanphuc/HarmoChrono （核验日期 2026-12-11）；权重 https://huggingface.co/VoVanPhuc/HarmoChrono
