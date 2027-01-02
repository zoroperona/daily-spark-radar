# 验真报告 · `examslice/examslice`（2027-01-02）

- **赛道**：`gamedev-3d`（雷达归类；实际为浏览器 WebGPU/ONNX 本地文档布局引擎）
- **验真轨道**：Track A（仓库硬探针 + 源码抽读 + 本机运行 core 单测）
- **结论**：**WATCHLIST**（**7.5 / 10**；工程真实、核心单测通过，但领域垂直、商业化导流明显且 WebGPU 端未本机验证）
- **仓库**：https://github.com/examslice/examslice （README/LICENSE 标注 Apache-2.0，探针为 NOASSERTION；2026-12-30 建仓）

## 1. 一句话震撼点

零后端的浏览器本地试卷切题引擎：**纯 2D 布局图 Transformer（3.35 MB，无 VLM）+ 递归 XY-Cut + 装订线/卷首守卫 + 题号单调一致性**，输出 `Section → Material/Question → Sub-Question → Linked Figures` 多级嵌套树与跨栏 `bboxes`；推理走 `onnxruntime-web` WebGPU（约 1.1–1.6 s/页）并自动回退多线程 CPU WASM，权重 SHA-256 校验后缓存在本地 OPFS，试卷图像永不离机。

## 2. 确定性探针

`node scripts/audit_repo.mjs examslice/examslice`：

- 181★ / 21 fork / 0 open issues，2.6 天，NOASSERTION（LICENSE 10.5 KB，README 与 package.json 均声明 Apache-2.0），`hasTests: true`，`redFlags` 空；127 文件 / 64 常规源码（0.50）/ **612 KB**（TypeScript 490 KB、Python 110 KB、CSS/HTML/JS 11.8 KB）；6 个 `package.json`（根、`packages/{core,examslice,webgpu}`、`apps/studio`、`examples/vite-minimal`），pnpm workspace + turbo + vitest。
- 关键文件：`packages/webgpu/src/grouper.ts` 52.4 KB、`packages/webgpu/src/{runtime,image,vlm,ocr}.ts`（25.0 / 7.9 / 7.4 / 5.8 KB）、`packages/core/src/{anti-merge,ordering,grouping}.ts`（14.8 / 13.3 / 9.1 KB）、`packages/core/test/core.test.ts` 19.9 KB、`packages/webgpu/test/webgpu.test.ts` 38.9 KB、`scripts/{train-grouper,eval-generalization}.py`（55.5 / 46.8 KB）、`apps/studio/`（React + shadcn/ui 多页工作台）、`docs/{m1-benchmark-report,open-source-plan,sdk-guide}.md`、`models/manifest.json`。
- 提交：建仓 2.6 天连续发 v0.1.4、v0.1.5（题号单调一致性、装订线外溢过滤、卷首导语锚定修复），核验前 1 小时仍在更新文档。

## 3. 源码抽读与文档核对

- `packages/core/src/anti-merge.ts`（412 行）：OCR 行按行高中位数聚成视觉行，`deduplicateContainedLayoutBlocks()` 去除被包含的布局块，`attachOcrAndSplitMergedBlocks()` 用题号/选项/学科大题正则拆分被合并的块；`grouping.ts`（267 行）：`groupBlocksDeterministic()` 按列构建 `bbox`、`buildNodeFromBlocks()` 组装 `QuestionNode`、`extractSubQuestionChildren()` 处理 `(1)`/`①` 子题。
- `packages/webgpu/src/grouper.ts`（1,336 行）：9 种角色（IGNORE / B·I_SECTION / B·I_MATERIAL / B·I_QUESTION / B·I_SUBQ）与块类型映射，大量中英文正则处理题号、阅读导语、选项、脚注、装订线（密封线/弥封线/准考证号/姓名…）与卷首注意事项。
- `docs/m1-benchmark-report.md`（2026-12-30）：4 个 Apache-2.0 ONNX 模型 FP16 压缩到约 50%（核心三模型 288.34 → 144.96 MB，-49.7%），记录关键坑——DBNet（`pp_ocr_v5_det`）直接 FP16 计算会 NaN/Inf、文本掩码 IoU 降到 0.6733，改为“权重 FP16 存储 + FP32 计算”后恢复 0.9997；`onnxruntime-web@1.31.1` 单线程 WASM 逐个加载执行通过；零 VLM 基线（12 页 64 题）F1@50 73.24% / mIoU 0.8804，并如实对照商业 Pro 引擎 97.71% / 0.9299。
- README 坦诚列出开源版限制（不含超长拼接图、透视矫正、手写擦除、VLM 精修、跨页拼接、LaTeX/Word 导出），并持续对照“Spilt Commercial Pro”商业版。

## 4. 本机实测

- 下载 `codeload.github.com/examslice/examslice/tar.gz/refs/heads/main`（2.18 MB），`pnpm install --filter @examslice/core --ignore-scripts`（6.3 s，lockfile 通过供应链策略检查），在 `packages/core` 运行 `pnpm test`：**`test/core.test.ts (14 tests) 7ms`，14/14 通过**。
- 未运行：`@examslice/webgpu` 测试（需下载 Hugging Face / ModelScope 上的 ONNX 权重与浏览器 WebGPU/COOP-COEP 环境）、`apps/studio` 构建与页面实跑；因此 WebGPU 推理速度与精度未本机复现。

## 5. 四维评分

- 震撼度与原创性 **1.8 / 3**：2D 布局图网络 + 递归 XY-Cut + 本地 WebGPU/WASM 双后端是扎实的工程组合，但领域高度垂直（试卷切题），并非通用 3D/图形学突破。
- 源码真实性与工程 **2.8 / 3**：612 KB TS/Python，core 14 项单测本机全过，benchmark 报告诚实记录失败与限制，版本迭代活跃。
- 可蒸馏与复用价值 **1.5 / 2**：FP16 权重压缩避坑、OPFS + SHA-256 权重缓存、WebGPU→WASM 回退、递归 XY-Cut 守卫与题号一致性规则都可迁移到本地文档/版面解析。
- 信噪比与活跃度 **1.4 / 2**：README 徽章与对比表营销密度偏高，反复对照商业版“Spilt Commercial Pro”导流；建仓 2.6 天、依赖外部托管权重。

**总分 7.5 / 10 → WATCHLIST**

## 6. 核心原理拆解

1. **确定性规则 + 轻量 2D 图网络**：先用递归 XY-Cut 与题号/选项/子题正则给出可解释的切分，再用 3.35 MB 纯 2D 布局图 Transformer 补充分组，不依赖 VLM。
2. **WebGPU → WASM 双后端**：`onnxruntime-web` 优先 WebGPU，失败回退多线程 SIMD WASM；权重经 SHA-256 校验后缓存进 OPFS，图像在 Web Worker 内处理不出设备。
3. **版面守卫**：装订线外溢过滤、卷首导语锚定、题号单调一致性、跨栏 `bboxes` 合并，都是针对真实试卷版式写的规则层。
4. **FP16 压缩的混合策略**：对数值敏感模型采用“权重 FP16 存储 + FP32 计算”，对安全模型才用 FP16 计算，并用真实图片做逐项数值对齐。

## 7. 为我所用（Actionable Distillation）

- **最小复现（本机已验证 core 单测）**：
  ```bash
  curl -sL -o es.tgz https://codeload.github.com/examslice/examslice/tar.gz/refs/heads/main
  mkdir examslice && tar xzf es.tgz -C examslice --strip-components=1 && cd examslice
  pnpm install --filter @examslice/core --ignore-scripts
  cd packages/core && pnpm test    # 14/14 通过
  ```
- **浏览器本地推理模板**：`onnxruntime-web` WebGPU 优先 + WASM SIMD 回退 + Web Worker + OPFS 缓存 + SHA-256 校验，适合任何“图像不出设备”的浏览器端 CV 工具。
- **ONNX FP16 避坑清单**：`GridSample`/`TopK`/`Resize`/`Softmax`/`LayerNorm` 等敏感算子走权重-only FP16；转换后必须用真实样本核对逐项数值（掩码 IoU / argmax token / box 匹配）。
- **版面解析守卫**：装订线/页眉/卷首注意事项先过滤，再按题号单调性约束合并结果，可复用于试卷、票据、合同等文档切分。

## 8. 已核实出处

- https://github.com/examslice/examslice （核验日期 2027-01-02；Apache-2.0）
- 关键文件：`packages/core/src/{anti-merge,grouping,ordering}.ts`、`packages/core/test/core.test.ts`、`packages/webgpu/src/{grouper,runtime}.ts`、`docs/m1-benchmark-report.md`、`models/manifest.json`、`README.md`
- 完整报告：[benchmarks/reports/2027-01-02-examslice.md](2027-01-02-examslice.md)
