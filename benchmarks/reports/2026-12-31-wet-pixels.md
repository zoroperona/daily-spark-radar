# 验真报告 · `DeadInternetStudios/wet-pixels`（2026-12-31）

- **赛道**：`gamedev-3d`（雷达同时命中 `agents-coding`；主体是像素美术工具链 + Godot 4.8 实时 3D 光照运行时 + 编码 Agent Skill）
- **验真轨道**：Track A（确定性探针 + 源码清点 + 本机实跑 Python 工具链与 689 项测试）
- **结论**：**PASS**（四维 **8.8 / 10**）
- **仓库**：https://github.com/DeadInternetStudios/wet-pixels （MIT，2026-12-30 建仓）

## 1. 候选是什么

“Pixel art, solved. With dynamic lighting.”：一套给编码 Agent 的 `/pixel` Skill + Python 工具包，把像素画当作 3D 舞台上的「智能对象」——同一批像素既能导出任意引擎的 sprite sheet + 帧数据（`actor.json`），又能在 Godot 4.8 里接受**实时 3D 光照、阴影、反射、雨雪、风、昼夜**。全程不用任何图像/视频生成模型（SKILL.md 明写 “No image or video generation models at any stage”），只做像素级编辑、绑定（脚底接触/枢轴/手持插槽）与程序化光照。

## 2. 确定性探针与源码实况

`node scripts/audit_repo.mjs DeadInternetStudios/wet-pixels`：

- 2,359★（核验时 API 2,374★）/ 198–199 fork / 0 issue，1 天，MIT，`hasTests: true`，`redFlags` 空；349 个文件条目 / 237 源码文件（0.72）/ 源码约 1.9 MB（Python 1.50 MB + GDScript 252 KB + GDShader 77 KB + JS 40 KB + CSS 17 KB + HTML 13 KB）；仓库 33.4 MB，其中 `launch/` 媒体占约 31 MB（9.88 MB webp + 9.55 MB mp4 + 6.5 MB mp4 等）。
- 贡献者：仅 `DeadInternetStudios`（2 次提交：`Release Wet Pixels 0.2.0 alpha`、`License Wet Pixels under MIT and add community gui`），建仓当天发布 `v0.2.0-alpha` 与 `v0.2.0-alpha.1`（`pixel.zip` 1.11 MB / `wet-pixels.zip` 1.09 MB / `wet-pixels-godot.zip` 234 KB / `wet-pixels-source.zip` 33.5 MB / `SHA256SUMS`）。
- Python 清点：**199 个 `.py` 文件 / 36,581 行**；核心包 `skills/pixel/scripts/wet_pixels/` 约 40 个模块，最大 `cli.py` 939 行、`fixes.py` 809 行、`stage.py` 669 行、`stage_paint.py` 457 行、`stage_motion.py` 452 行、`explain.py` 437 行、`install.py` 424 行、`pack_index.py` 409 行、`stage_field.py` 369 行、`godot.py` 363 行、`preview.py` 349 行、`wind.py` 333 行、`wick.py` 329 行。
- Godot 4.8 addon：**8,192 行** `.gd/.gdshader/.gdshaderinc`；`addons/wet_pixels/stage.gd` 1,315 行、`stage.gdshader` 125 行（spatial shader：颜料/表面属性贴图、积雪位移、交互图 `interaction_map` 水位/雪堆高度梯度、Compatibility 渲染器 tonemap 逆运算保 8-bit 颜色）、`stage_weather.gdshaderinc`、`stage_fabric.gd`、`stage_field.gd`（369 行）、`stage_surface.gd`（221 行）、`stage_shallows.gd`（180 行）等 30+ 文件。
- 测试与验证工具：`tests/` **99 个 `test_*.py`**；`tools/` 有 17 个 `verify_*.py/.cjs`（`verify_light.py`、`verify_stage.py`、`verify_fabric.py`、`verify_interaction.py`、`verify_journal.py`、`verify_live.py`、`verify_ranks.py`、`verify_web.cjs` 等）与 9 个 Godot 探针脚本；`VERIFY.md` 17 KB 写明从源码重建 Release 并 `cmp` 字节一致的可复现流程；`pyproject.toml` 只依赖 `Pillow>=10`，`requires-python >= 3.10`。
- SKILL.md（10.8 KB）：硬流程「先看项目美术设定 → 定一个具体目标 → `catalog/plan/stage --no-godot` 检查脚底接触与循环 → 逐视图 `paint/shadow/bounce/reflection/weather` 复核 → 导出 → 交付」；明确要求“每次画完都要把渲染结果带回视觉上下文再看”“只给玩家会失去的东西花力气”“别在画者会留白的地方堆细节（AI 味）”。

## 3. 本机实跑（macOS arm64 / Python 3.10.18 / Pillow 12.3.0）

> 本机系统 Python 3.9 无法运行（代码使用 `X | None` 注解）；新建 Python 3.10 venv 后按 README 命令实跑。源码按仓库树逐文件拉取（跳过 `launch/` 媒体）。

- `python -B -m wet_pixels doctor` → `Wet Pixels 0.2.0 | Python 3.10.18 | Pillow 12.3.0`、`Core ready`、`Bundled runtime complete`；仅 Godot 4.8 版本检查失败（本机无 Godot）。
- 最小导出链：`import screen/ghost.png --clip ghost` → `17 x 16  1 cels  100 ms`；`proof --scale 3` → 2,118 B PNG（肉眼核对：上「Colour / Silhouette」彩色幽灵 + 下剪影，标注 `0 100 ms`）；`export --no-godot` → `sheets/ghost.png` + `actor.json`（`pivot [8,16]`、`frames[0].rect [0,0,17,16]`、`ms 100`、`source` 为源图 SHA-256 `ede259c6…`）。
- 舞台计划：`plan screen/ghost.png --cycle -o build_room/room.json` → 生成 24,000 ms 昼夜循环计划：`actors[0]` 材质 `cloth`、`backdrop` `#293244`、`ground` `#606574` `stone`、`horizon 81`，`keys` 含 21 时 `wet 0.85` → 雨 0.85/风 0.37 → 雪 0.72/cover 0.38 等。
- `stage room.json --no-godot -o layout.png` → 706 B PNG（肉眼核对：深蓝夜空 + 石板地面 + 幽灵站在地平线前）；`--view paint --at-ms 1000` 同；`--duration-ms 1200 --zoom 3 -o take.gif` → 36 帧 GIF。
- 测试：`python -m unittest discover -s tests -p "test_*.py"` → **Ran 689 tests in 56.3 s**；唯一 1 failure + 8 errors **全部**因我们跳过了 31 MB 的 `launch/` 媒体目录（`FileNotFoundError: .../launch`，`test_wet_pixels_readme_media` 与 `test_wet_pixels_core_release` 的打包测试会枚举 `launch/`）——可运行的 680 项全部通过。
- Release 产物校验：下载 `v0.2.0-alpha.1` 的 `pixel.zip`（1,113,529 B），`shasum -a 256` = `9d73830f0ab11c527ab28bd91e6f580663bf8eb38d52564fd68603b9c26ce665`，与同 Release 的 `SHA256SUMS` 一致；zip 共 134 个文件，含 `pixel/SKILL.md`（10,773 B）、`pixel/agents/openai.yaml`、`pixel/scripts/wet_pixels/` 全部模块与 Godot addon。
- 未验证：带 3D 光照/天气的渲染路径（`stage room.json -o room` 生成 Godot 工程后需 Godot 4.8 stable + 图形设备）本机无 Godot 4.8，未跑出 lit 截图；`launch/` 视频未下载。
- 扣分点：建仓仅 1 天、2 次提交、单组织；无第三方复现；README 偏营销（大段 SVG/视频）；核心卖点“Godot 里实时 3D 光照”未本机端到端验证。

## 4. 四维评分

| 维度（满分） | 得分 | 依据 |
| :--- | :---: | :--- |
| 震撼度与原创性（3） | 2.8 | 把 2D 像素画当 3D 舞台上的智能对象：同一批像素同时导出引擎无关 sprite sheet 与进入 Godot 实时光照/天气/布料风动；全程零生成模型 |
| 源码真实性与工程质量（3） | 2.8 | 199 个 Python 文件 36.6k 行 + 8.2k 行 GDScript/shader + 99 测试文件；本机 680 项可运行测试全过，import/proof/export/plan/stage/GIF 实跑成功 |
| 可蒸馏与复用价值（2） | 1.7 | `actor.json` 帧/枢轴/接触/插槽数据模型、`plan → stage → Godot` 流程、SKILL 里的“像素美术审稿硬规则”可直接迁移 |
| 信噪比与活跃度（2） | 1.5 | MIT、建仓当天两版 Release + SHA256SUMS、今日仍在更新；但 1 天 2,359★、2 次提交、单组织、仓库含 31 MB 宣传媒体 |
| **总分** | **8.8** | PASS |

## 5. 核心原理拆解

1. **像素即智能对象（Drawing + plan）**：`import` 把 PNG/ZIP/Aseprite/OpenRaster 解析成可编辑分层 `Drawing`（保留 pivot、每帧时长、脚底接触 `contacts`、手持 `sockets`）；`plan` 把它写成一份 JSON 舞台计划（角色、材质 `cloth`、地面 `stone`、背景 `matte`、24 s 昼夜 `keys`：`hour/rain/snow/wind/wet/cover/mist`），相对路径与源图哈希一起记录，保证可复现。
2. **双路径输出**：`--no-godot` 只用 Python+Pillow 做 unlit 合成、sprite sheet 与 `actor.json`；`stage -o room` 则编译成 Godot 4.8 工程（addon `addons/wet_pixels`），由 `stage.gdshader` 在 GPU 上按颜料/表面属性贴图重算法线、阴影、反弹光、倒影与天气，`interaction_map` 存水位/雪堆高度并做中心差分求坡度。
3. **可验证的修复库（fixes.py）**：把每类常见像素动画错误（滑步、抖动轮廓、视差断裂、雨穿屋顶、脚底基线被拖尾/阴影骗过）沉淀成检测 + 修正命令，`proof/components/steady/style` 用来逐项验收；`VERIFY.md` 把“重建 Release 后 `cmp` 字节一致 + 双 Python/Pillow 版本跑全量测试”写成标准动作。
4. **Agent Skill 的审美硬约束**：SKILL.md 要求 Agent 先看项目现有美术再动手、每次改完必须把渲染图带回上下文对比、在玩家注意不到的地方少花力气、把游戏内重复修复沉淀成项目级小工具——把“像素美术的手感”写成了可执行检查表。

## 6. 为我所用（Actionable Distillation）

- **最小试用（本机已验证的 Python 路径）**：
  ```bash
  python3.10 -m venv .venv && . .venv/bin/activate && pip install Pillow
  export PYTHONPATH="$PWD/skills/pixel/scripts"
  python -B -m wet_pixels doctor
  python -B -m wet_pixels import screen/ghost.png --clip ghost -o build/ghost
  python -B -m wet_pixels proof build/ghost --scale 3 -o build/proof.png
  python -B -m wet_pixels export build/ghost --no-godot -o build/sheets
  python -B -m wet_pixels plan screen/ghost.png --cycle -o build/room.json
  python -B -m wet_pixels stage build/room.json --no-godot -o build/layout.png
  ```
  安装 Skill：把 Release 的 `pixel.zip` 解压到 `.claude/skills/` 或 `.agents/skills/`，然后 `/pixel 把幽灵以 3× 显示并导出 sprite sheet`。
- **帧数据契约可照搬**：`actor.json` 的 `{clips:{name:{frames:[{rect,ms,at_ms,contacts,sockets}],pivot,loop,sheets}}, source:<sha256>}` 是一份干净、引擎无关的 2D 动画描述，任何 sprite 导出器都能用。
- **“脚底接触”而非“包围盒”**：`contacts` 只在支撑期标脚，`footsteps` 与实际地面速度对齐；这是解决滑步的根因，比调帧时长有效。
- **把美术检查写成可复现探针**：`verify_*.py` + `proof` 的组合（对齐、杂散像素、循环边界、首末帧）可直接套到任何像素/2D 资产流水线。

## 7. 出处

- https://github.com/DeadInternetStudios/wet-pixels （核验日期 2026-12-31；MIT）
- 关键文件：`skills/pixel/SKILL.md`、`skills/pixel/scripts/wet_pixels/{cli.py,stage.py,fixes.py,stage_paint.py,stage_motion.py}`、`skills/pixel/scripts/wet_pixels/addons/wet_pixels/{stage.gd,stage.gdshader}`、`tests/`、`tools/verify_*.py`、`VERIFY.md`
- 完整报告：[benchmarks/reports/2026-12-31-wet-pixels.md](2026-12-31-wet-pixels.md)
