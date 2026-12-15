# 验真报告 · `krishnerkar/sagrada-familia`（2026-12-15）

- **赛道**：`gamedev-3d`
- **验真轨道**：Track A（源码 + 本地校验脚本实测）
- **结论**：**WATCHLIST**，总分 **7.9 / 10**（唯一阻塞项：仓库无 LICENSE）
- **仓库**：https://github.com/krishnerkar/sagrada-familia （无 License）
- **定位**：两分钟短片《Casa de Llum》，把圣家堂 1882–2026 的 144 年建造过程逐帧重建：Blender 4.5 + Cycles、3840×2160、24 fps、17 个序列、2,880 帧，附 19 个可打开的 `.blend` 相机研究、12 组“成片 vs 视口”对照、LiDAR 与历史照片的注册证据。

## 1. 硬探针数据（`node scripts/audit_repo.mjs krishnerkar/sagrada-familia`）

| 指标 | 值 |
| :--- | :--- |
| Stars / Forks | 129 / 14 |
| 建仓时长 / 日均星速 | 1.8 天 / 71.7 |
| 文件总数 / 源码 / 文档 | 2,670 / 1,103 / 434 |
| 源码占比 | 0.41 |
| 源码体积 | 4,211,359 B（Python 4.08 MB） |
| 测试 / Manifest | `hasTests: true` / 无 |
| License | **无** |
| redFlags | `no-license` |
| 仓库体积 | 约 219 MB（含 Blender、图片、视频证据） |

## 2. 源码抽读与本地实测

**本地跑通作者自带的校验器**：对仓库做浅层稀疏克隆后执行 `python3 tools/frame.py --verify`，输出：

```text
Verified 17 cuts, 2,880 principal exposures and 12 camera comparisons.
66 frames also have a secondary source.
Checked the edit records and render logs. Media files have separate SHA-256 manifests.
```

这不是“数一下文件”的假校验：`verify()` 会逐条比对剪辑点、时间码、序列内帧号、`Scene` 归属、渲染回执（`input` 的 `.blend` 名、`time` 精度 0.001、分辨率、采样上限），再校验 12 组相机对照的 `shot` 元数据与 `-cam.json` 是否一致。2,880 帧全部对上，说明“成片—剪辑—渲染日志—相机”这条链是真的。

**`work/src/creu.py`（20,338 B）**
- 不是脚本化摆放：文件头用几何语言描述“两组反向旋转平面的交线定义曲面”，实际用 `bmesh`/`bpy` 构造截面、扫掠、玻璃与釉面砖层。
- 材质层有真实工程细节：7 组白釉砖各自不同的 `Coat Weight`、`Coat Roughness`、噪声驱动的粗糙度斜坡，玻璃按角度给 IOR 1.521、透射 0.517，并用 `KEYS_GLOW` 关键帧控制夜间泛光。
- 单位是米，`ZPOINT=155.50`、`HUBMID=165.175` 等与圣家堂真实标高对应。

**`tools/frame.py`（5,611 B）**
- 纯标准库，无第三方依赖；`tc()` 把 1-based 编辑帧转 `MM:SS:FF`，`match()` 在 `work/render/*/frames.jsonl` 里找完全匹配的曝光记录，找不到就抛错。
- 这正是“可复核的艺术项目”该有的形态：任何一帧都能定位到它的 Blender 场景、相机、渲染参数与日志行号。

## 3. 为什么只进观望

- **无仓库级 LICENSE**：GitHub 识别为 `license: null`，根目录没有 `LICENSE`。`CREDITS.md` 详细列了音乐（CC BY 4.0）、OSM（ODbL）、ICGC LiDAR（CC BY 4.0）、Sketchfab 模型（CC BY 4.0）、照片（CC BY 2.0/3.0/4.0）与 Poly Haven（CC0），但**作者自己的代码与 .blend 场景没有授权条款**。按默认版权，只能阅读、不能复制/再分发，直接堵死了“为我所用”的代码复用。
- **资产体量与复现成本**：219 MB 仓库、4K 成片、完整重渲需要额外工作集、贴图、授权模型与本地依赖；作者自己也写明“A full rerender needs additional working sets, textures, licensed models and local dependencies”。
- **单次推送**：建仓 1.8 天、集中在 2026-12-13 的数小时内提交，后续维护未知。
- **不是工具/库**：它是一次性的影视工程，复用价值主要在方法（程序化建筑、相机注册、帧级证据链），而不是可直接调用的 API。

## 4. 四维打分

| 维度 | 得分 | 依据 |
| :--- | :---: | :--- |
| 震撼度与原创性 | 2.9 / 3 | 用可编辑几何重建 144 年建造史，12 组成片/视口对照与 LiDAR 注册，完成度极高 |
| 源码真实性与工程质量 | 2.9 / 3 | 4 MB Python、真实 Blender 几何与材质、自带帧级校验器且本地跑通 |
| 可蒸馏与复用价值 | 0.7 / 2 | 方法可学，但无 License、资产庞大、强依赖 Blender 4.5 与本地素材，不能直接搬代码 |
| 信噪比与活跃度 | 1.4 / 2 | 文档与证据链极强；单次推送、无后续维护信号 |

## 5. 核心原理拆解

1. **把“历史重建”做成可审计的构建**：每一帧都绑定 `Scene`、相机、渲染参数与日志行；`frame.py` 用纯标准库就能复算，艺术项目第一次有了“构建可重复性”。
2. **几何从测量来，不从感觉来**：LiDAR 点云对齐本地坐标，历史照片做相机注册，塔高与截面按真实标高；程序化生成因此不是“随便长”，而是受测量约束。
3. **材质是参数化层，不是贴图**：釉面砖、玻璃、铜反射都用 Principled BSDF 参数 + 噪声 + 关键帧驱动；换时间段只需改关键帧，不用重做资产。
4. **成片与工程同仓**：`.blend` 相机研究、成片、渲染日志、证据图同库存放，观众可以逐帧对照“电影里的这一秒是怎么渲出来的”。

## 6. 为我所用（Actionable Distillation）

- **可直接借用的“可复核影视工程”骨架**（与许可证无关，属方法层）：
  1. `frame-index.csv` 一帧一行：编辑帧、时间码、场景、序列、相机、采样上限；
  2. `render/*/frames.jsonl` 每次渲染追加一行回执：输入文件、时间、分辨率、采样上限；
  3. `tools/frame.py --verify` 做交叉校验，任何不一致直接失败；
  4. 成片/视口对照图与相机 JSON 同目录，评审时一眼能对。
- **程序化建筑的最小起步**：
  ```python
  # 用“平面交线”定义双曲面，而不是手拉点
  # 1) 先定轴线、标高、跨度（米）
  # 2) 用两组反向旋转平面求交，得到截面
  # 3) 沿高度扫掠，再按构造层（结构/内衬/面砖/玻璃）分离
  # 4) 材质参数化，夜间泛光用关键帧而不是换材质
  ```
- **相机注册**：先用 LiDAR/照片定相机外参，再让程序化几何去对齐注册结果；不要先建模再“找角度”。
- **触发 PASS 的条件**：给代码与 `.blend` 加一个明确 License（如 MIT / CC BY 4.0），并提供一个最小可重渲场景（单塔 + 单相机 + 依赖清单）。补齐后可直接转正。

## 7. 已核实出处

- https://github.com/krishnerkar/sagrada-familia （核验日期 2026-12-15；无 License）
- 成片：https://sagrada.krish.sh/watch
- 源码：`tools/frame.py`、`work/src/creu.py`、`CREDITS.md`、`work/frame-index.csv`、`work/render/*/frames.jsonl`
- 本地实测：`python3 tools/frame.py --verify` → 17 cuts / 2,880 exposures / 12 camera comparisons 全部通过
