# 验真报告 · `cayden970207/nb3-pixel-character-craft`（2026-12-15）

- **赛道**：`gamedev-3d`（Agent Skill 形态，兼跨 `agents-coding`）
- **验真轨道**：Track A（源码 + 本地工具实测）
- **结论**：**PASS**，总分 **8.6 / 10**
- **仓库**：https://github.com/cayden970207/nb3-pixel-character-craft （双许可：素材 CC0-1.0 + 代码 MIT）
- **定位**：把「AI 生成像素角色」从“祈祷模型别画崩”改成一条确定性流水线——先把程序化的 2-Bone IK 人体模型按 10 倍以上整数放大印到洋红底卡上，让 Nano Banana 3 只负责“换皮”，再用网格相位对齐 + 虚拟像素中心采样把结果无损抽回 1 像素精确的透明精灵图。

## 1. 硬探针数据（`node scripts/audit_repo.mjs cayden970207/nb3-pixel-character-craft`）

| 指标 | 值 |
| :--- | :--- |
| Stars / Forks | 640 / 77 |
| 建仓时长 / 日均星速 | 1.9 天 / 336.8 |
| 文件总数 / 源码 / 文档 | 494 / 5 / 478 |
| 源码占比 | 0.01（文档绝大多数是必需的像素卡与示范图，不是水文） |
| 源码体积 | 200,418 B（Python 116 KB + HTML 84 KB） |
| 测试 / Manifest | `hasTests: false` / 无 |
| Skill 合约 | `SKILL.md` |
| License | 根目录 `LICENSE` 为 **CC0-1.0（素材）+ MIT（代码）** 双许可；GitHub 识别为 `NOASSERTION`，已读原文证伪 |
| redFlags | 空 |

## 2. 源码抽读与本地实测

**`tools/extract_nb3_strip.py`（30,919 B）**
- `find_best_grid_offset()` 不是硬编码缩放：它在全周期内试 10×10 个亚像素相位偏移，以单元内颜色方差最小为目标，避免采样点落在虚拟像素接缝上。
- `is_magenta_bg()` 用强/弱两档阈值分离 `#FF00FF` 背景与粉色边缘；`remove_magenta_and_defringe()` 再做边界去污。
- `extract_4_frames_auto_pitch()` 用梯度自相关 `_detect_native_period()` 反推模型实际渲染的像素块步距（约 6–10 倍），再按拱位切片；不是“按比例除以 8”的想当然实现。

**`tools/build_side2_mannequins.py`（17,295 B）与 `tools/build_mannequin_library.py`（37,475 B）**
- 真实的两骨骼 IK 步态引擎：接触/下沉/经过/抬升四相位、脚跟落地、手臂摆动、左右肢体四色编码，输出 64×64 单元、256×128 的 R/L 双行条带。
- 本地直接运行 `build_side2_mannequins.py`：生成 `idle / walk / run / jump` 四条 256×128 动画，逐帧打印 `clips=0`，并更新 mannequin 目录。与仓库已提交版本逐像素对比：**max diff = 0，32,768 个像素全部一致**——生成器是确定性的、产物可复现。

**`tools/assemble_sheet.py`（15,923 B）**
- 以一条 `R` 方向 4 帧条带为输入，自动镜像出 `L` 并合成 256×128 成品，输出 `--emit-meta` 的 QC 侧车：`totalClipFrames: 0`、`floatingFootRows: []`、`maxBobSpanPx: 1`、`maxHeadCxWobblePx: 0`、`headPixelBoilPct: 2.41`，`qc.pass: true`。
- 本地实测输出尺寸、模式（RGBA）、行列顺序（R/L）与 `recommendedFps: 5.55` 均与 README 宣称一致。

**`SKILL.md`（14,396 B）**
- 不是提示词合集：写死了 4 问 onboarding、Pilot Gate 防浪费闸门、工作区隔离（禁止写进 Skill 目录）、双通道执行（有图像工具走自动；没有则输出本地文件路径 + 可复制 prompt）、以及 Mode B 的“用户下载后自动提取/拼装”流程。
- 五条“铁律”全部是可验证的工程约束：10× 以上真实像素/虚拟块、不同尺寸的眼睛预算、1px 对称弹跳、脚底贴地、背视图零眼睛。

## 3. 四维打分

| 维度 | 得分 | 依据 |
| :--- | :---: | :--- |
| 震撼度与原创性 | 2.7 / 3 | “程序化 IK 人体当底稿 + 无损网格抽取”确实换了一个视角，绕开了扩散模型最难控的像素一致性问题 |
| 源码真实性与工程质量 | 2.7 / 3 | 三个核心脚本可运行、生成器逐像素可复现、QC 指标真实；但没有单元测试，5 个代码文件要撑起 478 个文档 |
| 可蒸馏与复用价值 | 1.9 / 2 | CC0 人体/卡片 + MIT 工具 + 完整 prompt 模板，任何 2D 独立游戏都能直接用；抽取算法可迁移到其他“大图→像素网格”场景 |
| 信噪比与活跃度 | 1.3 / 2 | 文档极详尽但体量巨大；1.9 天 640★ 的星速需要继续观察；核心“换皮”仍依赖闭源 NB3 |

**扣分点**：真正的角色生成仍依赖 Nano Banana 3，本轮无法验证“换皮”在复杂发型/长裙/半透明材质上的稳定性；仓库无自动化测试，回归靠作者手工 QC；星速偏高，需观察第二周是否继续维护。

## 4. 核心原理拆解

1. **把“生成”降级为“换皮”**：角色比例、朝向、步态、脚底基线全部由确定性 IK 代码给定；模型只负责把灰模染成目标风格。模型出错的空间被压缩到“颜色与细节”，而不是“骨架与位置”。
2. **10× 以上整数放大 + 虚拟网格采样**：在 2K 画布上每个虚拟像素占 7–13 个真实像素，模型即使有 JPEG 噪声也有足够冗余；抽取时取每个块中心 45% 区域的中位数/众数，彻底避开抗锯齿边缘。
3. **亚像素相位对齐 + 自相关测步距**：网格不是假设出来的，而是从图像梯度里测出来的；这样同一套代码能兼容模型不同批次的输出尺度。
4. **镜像换一半生成量**：只生成 5 个 canonical 朝向（iso8）或 1 个 R 方向（side2），其余由镜像得到；8 方向全套从 10 次调用降到 5 次，横版左右双向只要 1 次。

## 5. 为我所用（Actionable Distillation）

- **最小试用**（零安装，`uv` 自动拉 Pillow/numpy）：
  ```bash
  git clone https://github.com/cayden970207/nb3-pixel-character-craft.git
  cd nb3-pixel-character-craft
  # 重新生成 side2 人体（确定性，产物应与仓库一致）
  uv run --with pillow --with numpy python3 tools/build_side2_mannequins.py
  # 把一条 4 帧 R 条带拼成 R/L 成品并输出 QC
  uv run --with pillow --with numpy python3 tools/assemble_sheet.py \
    --perspective side2 --archetype side_chibi_64 \
    --input-dir <你的条带目录> --prefix hero \
    --output out/hero_walk.png --emit-meta
  ```
- **可直接搬的四个模式**：
  1. **确定性底稿 + 生成式上色**：凡是要“多帧一致”的 AI 资产（精灵、贴图序列、表情），先程序化生成骨架/UV/深度底图，再让模型只做风格迁移；
  2. **整数倍放大再降采样**：目标 64px 就渲染到 ≥640px 再按块中心采样，比直接让模型出 64px 稳定一个数量级；
  3. **从图像里测网格，而不是假设网格**：梯度自相关找周期，适合任何“AI 输出后要还原成规则网格”的场景（像素图、棋盘、UI 九宫格）；
  4. **镜像省一半算力**：左右对称资产只生成一侧，另一侧用像素级镜像 + QC 校验，成本直接减半。
- **可抄的 QC 阈值**：`maxBobSpanPx <= 1`、`floatingFootRows == []`、`maxHeadCxWobblePx == 0`、`headPixelBoilPct < 3%`；把“看起来能动”变成可判定的数字。

## 6. 已核实出处

- https://github.com/cayden970207/nb3-pixel-character-craft （核验日期 2026-12-15；素材 CC0-1.0 / 代码 MIT）
- 源码：`tools/extract_nb3_strip.py`、`tools/build_side2_mannequins.py`、`tools/assemble_sheet.py`、`SKILL.md`、`LICENSE`
- 本地实测：生成器逐像素复现（max diff 0）；拼装器端到端产出 256×128 RGBA + QC 侧车
