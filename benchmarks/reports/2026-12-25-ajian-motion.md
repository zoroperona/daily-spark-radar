# 验真报告 · `Ajian-Motion/ajian-motion`（2026-12-25）

- **赛道**：`gamedev-3d`（程序化人形动画引擎 + Codex Skill）
- **验真轨道**：Track A（确定性探针 + 引擎/模型/重建源码抽读 + Python 3.11 虚拟环境本地跑 smoke 测试与 CLI 生成 JSON/BVH）
- **结论**：**PASS**，总分 **8.2 / 10**（压线）
- **仓库**：https://github.com/Ajian-Motion/ajian-motion （引擎与示例动作 MIT；示例角色 Ajian AC02 另附非商用条款）
- **定位**：开源程序化人形动画引擎：给定步幅/速度即可生成走、跑、冲刺三种步态，用带时间的事件卡组合手势（看、重心转移、挥手等），或用 7 / 13 / 21 个稀疏关键姿势经 **636,118 参数神经网络 + 骨架/落脚约束求解器**重建完整上身/全身轨迹；18 个精选动作（含 7 刀手腕切菜与道具路径）、可导出 JSON / BVH（50 关节）、离线 WebGL2 查看器，并附 Codex Skill 与合成训练代码。

## 1. 硬探针与公开信号

| 指标 | 值 |
| :--- | :--- |
| Stars / Forks / Open Issues | 123 / 19 / 0 |
| 建仓时长 / 最后推送 | 1.0 天（2026-12-24T12:24:24Z 建仓；同日 14:38:56Z 推送） |
| 文件总数 / 源码 / 文档 | 93 / 29 / 32（代码占比 0.31） |
| 代码体积 | 7,064,969 B（HTML 6,818,111 [离线查看器 `index.html` 6.5 MB] + JavaScript 123,187 + Python 107,275 + CSS 16,396） |
| 本地行数 | Python + JS 共 **4,775 行**（`movement/` 约 1,700、`viewer/` 1,241、`runtime/` 410、`learning/` 247、`motion.py` 91、`tests/smoke.py` 74） |
| 模型 | `model/synthetic.json` 3.40 MB：65 条命名张量、约 63.6 万权重（base64 存储）；`MODEL.md` 记录 636,118 参数、合成轨迹训练（12,288 train / 768 val / 1,024 test，seed 6413，2,400 步）；`metrics.json`：3/5/7 关键姿势手腕误差 0.060 / 0.0277 / 0.0153（臂长单位），胜率 0.980 / 0.990 / 0.987 |
| 示例与 Release | `examples/` 18 条动作 JSON（6.3 MB）；Release v6.3.1 / v6.3.0：Full-Kit 86.4 MB、Source 6.7 MB、`SHA256SUMS.txt` |
| 贡献者 / redFlags | 1 位（`ycwdjb599-hub` 6 次提交）；`redFlags: []` |

## 2. 核心源码抽读与本地实跑

**本地实跑（macOS / Python 3.11 + numpy + scipy 临时虚拟环境 / Node 未用于重建路径）**
- `python motion.py --list` → 18 条动作（08 run / 09 walk / 10 sprint 步态；12 06-wave / 13 04-shoes / 14 tray-stop / 16 run-hello / 17 raise-cup / 21 offer-left / 23 set-case / 25–28 四向步 / 30 open / 31 align / 32 sit / 35 chop-wrist）。
- `python tests/smoke.py` → **`PASS | 18 examples | 7 cuts | 3 reconstruction budgets | BVH | custom poses | guards`**。该测试逐条重生成 18 个动作并核对：所有动作 207 维姿态有限且四元数单位长度误差 < 1e-4；步态输出与仓内示例 `allclose(atol=1e-4)`；切菜动作 `kitchen` 含 7 个切口、705 帧、1409×7×3 的刀具碎片几何与 14 通道；对合成信号用 7/13/21 三种关键姿势预算重建并导出 BVH；另含随机种子/防越界等 guard 测试。
- `python motion.py --example run --seconds 4 --speed 3.42 --out local/run.json` → 410,942 B：`duration: 4.0`、241 帧（4 s×30 fps+1）、每帧 207 维（3 维根位置 + 51 个四元数）、`controller: "coordinated-run"`。
- `python motion.py --example 06-wave --out local/wave.bvh` → 248,838 B：标准 BVH（`ROOT hips` → 50 个 `JOINT`）、`Frames: 158`、帧间隔 0.0333333333（30 fps）。

**核心源码与文档抽读**
- `movement/sparse.py`（92 行）：稀疏重建核心——先把输入转置为"右/前/上"特征（肩宽、臂长、胸/肩关系、髋部相对位置等 41 帧×27 特征归一化），用**动态规划**在 41 帧内自适应挑出与分段线性预测偏差最大的关键帧（默认 21 个，也支持 7/13）；自带微型 MLP 推理（权重来自 `synthetic.json`）+ 节奏感知 DP 与加权首/尾关键键。
- `movement/`：`locomotion.py` 走路/跑步控制器（速度→步幅/步频）、`sprint.py`、`coordinated_run.py`（手臂对步协调）、`compose.py`（209 行，定时事件→手势序列合成）、`motor.py`（173 行电机/弹簧跟随）、`retarget.py`（206 行，可选 VRM 重定向与裙摆避让）、`vrm_rig.py`、`export.py`（BVH 导出）、`format.py`（输入读取、稀疏采样与守卫）、`rig.py` / `neutral.py` / `support.py`（落脚/支撑约束）。
- `runtime/{sparse,dense,render}.js`：浏览器端同一稀疏重建推理；`learning/synthetic.py` + `train.py` 可从头生成合成轨迹并训练模型，`build_viewer.py` 把数据打进 6.5 MB 离线 `index.html`。
- `model/MODEL.md` 明确边界：公开模型只在合成轨迹上训练，与前代私有实验 checkpoint 不同；3/5/7 姿势的测试行只测训练评估流程，不代表人类对 CLI 7/13/21 档的偏好；不含第三方动作库或私有研究权重。
- `.agents/skills/ajian-motion/SKILL.md`：Skill 规则完整——按动作编号映射 id、原地动作默认 21 关键姿势（尊重用户指定 7/13）、步态与完整轨迹走不同入口、先导中性 JSON 再按需 BVH、检查时长/有限旋转/相关接触、报告实际来源路径（新事件配方/步态控制器/示例重建/存储轨迹）；角色条款由用户亲自接受，禁止代接受、修改、嵌入或再分发角色资产。

**扣分点与保留意见**
- 角色 Ajian AC02 为**单独非商用许可**，完整 Kit 86 MB 且角色文件须本地保管；视频捕捉、口型同步、面部表演不在引擎范围；VRM 重定向标注为实验性、物体接触可能需手工修；`TODO`/路线图自述手部接触与全身协调仍在改进。
- 1 天新仓、单作者 6 次提交；自动化校验只有 1 个 smoke 文件；本轮未在浏览器里打开离线查看器做视觉确认，只验证了引擎与 CLI 输出；仓库有 Patreon 赞助链接。
- 引擎核心 4,775 行，规模适中；离线查看器 HTML 6.5 MB 与示例 6.3 MB 远大于源码体积，仓库信噪比一般。

## 3. 四维打分

| 维度 | 得分 | 说明 |
| :--- | :---: | :--- |
| 震撼度与原创性 | 2.6 / 3 | 把"步态控制器 + 事件配方手势 + 稀疏关键姿势神经网络重建 + 落脚约束求解 + BVH/JSON 导出 + 离线查看器 + Agent Skill"整合成可离线运行的开放引擎；合成训练 63 万参数小模型可直接在 numpy/JS 推理，7 姿势重建胜率 0.987 |
| 源码真实性与工程质量 | 2.7 / 3 | 4,775 行 Python/JS 结构清晰（locomotion/compose/sparse/retarget/export/format 分离）；权重、训练代码、指标 JSON 均在仓内；本地 smoke 全过、CLI 生成 JSON/BVH 均经核验；扣分在仅 1 个测试文件、单作者 1 天仓、未做端到端视觉验证 |
| 可蒸馏与复用价值 | 1.7 / 2 | "稀疏关键帧 + 动态规划选帧 + 轻量 MLP 补全 + 约束求解"、"事件卡合成手势"、"步态速度驱动"、"导出前有限性/四元数/接触自检"都可移植到游戏动画、虚拟人与机器人动作管线 |
| 信噪比与活跃度 | 1.2 / 2 | 文档诚实写清模型边界与未完成项；但角色非商用条款增加使用复杂度、Patreon 引流、资产远大于代码、1 天仓且仅有 1 位贡献者 |
| **合计** | **8.2 / 10** | **PASS（压线）** |

## 4. 核心原理拆解

1. **按意图分流三种动作来源**：步态（走/跑/冲刺）由速度驱动的步态控制器生成；原地手势由带时间的事件配方（看/重心转移/挥手）经 minjerk 等曲线合成；已录动作整条回放。Skill 要求输出时如实说明用了哪条路径，避免"拿相似模板冒充新动作"。
2. **稀疏姿势 → 动态规划选帧 → 小模型补全**：输入 41 帧的归一化身体特征，DP 在首尾之外挑出与线性预测偏差最大的关键姿势（≤21），MLP 预测中间帧，再由骨架与落脚约束求解器生成满足接触的完整姿态；模型仅 63.6 万参数，numpy 与浏览器 JS 均可推理。
3. **训练数据完全合成、可复现**：`learning/synthetic.py` 生成 12k+ 合成轨迹，`train.py` 训练并产出指标 JSON；公开模型与旧私有实验 checkpoint 解耦，强调可重现而非黑盒权重。
4. **可验证的导出契约**：207 维姿态（根位置 + 51 四元数）、JSON 保留道具路径（切菜场景含 7 个切口与刀具运动轨）、BVH 仅身体 50 关节；smoke 测试检查有限性、单位四元数、时长、帧数与示例一致性。
5. **Skill 的许可与自检边界**：让用户自己接受角色条款，禁止代接受或再分发角色；生成后检查时长/旋转/接触并说明实际验证范围。

## 5. 为我所用（Actionable Distillation）

- **最小试用**（Python 3.10/3.11 + numpy + scipy；姿势重建可选 Node 20+）：
  ```bash
  python motion.py --list
  python tests/smoke.py
  python motion.py --example run --seconds 4 --speed 3.42 --out local/run.json
  python motion.py --example 06-wave --out local/wave.bvh
  # 查看：浏览器打开仓库 index.html，用 Skeleton only 预览（无需角色文件），或 Open motion 载入 local/run.json
  ```
- **可直接搬的 5 个模式**：
  1. **稀疏关键帧动画压缩/补全**：DP 选最大偏差帧 + 小 MLP 补间 + 物理/骨架约束后处理，适合带宽受限的动作传输与手 K 关键帧辅助。
  2. **事件卡手势 DSL**：用"时间 + 事件（look/shift/wave/step）"组合动作并重叠时序，而不是逐帧硬编码。
  3. **小模型多运行时**：同一套权重同时支持 numpy 推理与浏览器 JS 推理，离线工具零依赖云端。
  4. **导出前自检清单**：时长、有限值、四元数单位长度、落脚接触、道具通道数量，全部写成断言。
  5. **Agent Skill 的许可红线**：明确"不代用户接受许可、不改不嵌入不重分发角色资产、输出前报告来源路径与实际检查项"。

## 6. 已核实出处

- https://github.com/Ajian-Motion/ajian-motion （核验日期 2026-12-25；引擎 MIT；角色 AC02 非商用；v6.3.1）
- 源码与文档：`motion.py`、`movement/sparse.py`、`movement/compose.py`、`movement/retarget.py`、`movement/export.py`、`movement/format.py`、`runtime/sparse.js`、`learning/train.py`、`learning/synthetic.py`、`model/MODEL.md`、`model/metrics.json`、`tests/smoke.py`、`.agents/skills/ajian-motion/SKILL.md`
