# 验真报告 · `Meenic/firing-order`（2026-12-24）

- **赛道**：`hacks-tools`
- **验真轨道**：Track A（确定性探针 + 单一 C++ 源码抽读 + 本机编译/全引擎自检/离线 WAV 渲染实跑）
- **结论**：**PASS**，总分 **8.5 / 10**
- **仓库**：https://github.com/Meenic/firing-order （MIT）
- **定位**：在终端里开的"引擎声实验室"：20 台发动机，每一个声音都由 C++ 实时物理模拟产生，零音频采样、零第三方库，单个 118 KB 源文件编译出可交互 TUI 与离线 WAV 渲染器。

## 1. 硬探针与公开信号

| 指标 | 值 |
| :--- | :--- |
| Stars / Forks / Open Issues | 138 / 25 / 4 |
| 建仓时长 / 最后推送 | 1.0 天（2026-12-23T17:31:53Z 建仓，同日 22:00:53Z 推送） |
| 文件总数 / 源码 / 文档 | 12 / 1 / 7（自动占比 0.08——被截图/演示视频/文档拉低，核心即单一源码文件） |
| 代码体积 | 119,200 B（**C++ 117,976** + CMake 1,224） |
| 本地行数 | `firing-order.cpp` **2,164 行** |
| Manifest | `CMakeLists.txt`（也可按 README 一行 `clang++`/`g++`/`cl` 直接编译） |
| 测试 | 探针 `hasTests: false`；程序自带 `--test` 对 20 台引擎逐一校验怠速、红线与响度 |
| 贡献者 / 提交 | 近期 5 次提交，含 `feat: add 1.9 TDI engine (#1)`、`feat: make room for 30 engines on the dashboard (#5)`、`fix: make downloads run on older Linux and Intel Macs` |
| redFlags | 空 |

## 2. 核心源码抽读与本地实跑

**本地实跑（macOS 26.5 / Apple clang 21.0.0 / arm64）**
- `clang++ -O2 -std=c++17 firing-order.cpp -o firing-order -framework AudioToolbox` 一次编译通过，二进制 193 KB。
- `./firing-order --list` 列出 20 台引擎（Muscle V8 6.2 L、Grand Prix V10 3.0 L 18,500 rpm、Rally Five-cylinder、Twin-rotor Rotary、Radial Aircraft 30 L、Fighter-plane V12 27 L、1.9 TDI 等）。雷达描述仍写 "Nineteen engines"，README 已更新为 "Twenty engines"，差值来自最新合并的 1.9 TDI PR。
- `./firing-order --test`：**20 / 20 全部通过**，总耗时约 28.5 s。示例输出：Muscle V8 idle 690（目标 680）/ top 6639（红线 6600）/ loudness 0.24；Exotic V10 idle 914（900）/ top 8740（8700）；Grand Prix V10 idle 4298（4200）/ top 18547（18500）；Radial Aircraft idle 535（520）/ top 2155（2400）。
- `./firing-order --render 4 v10.wav 5` 与 `--render 11 boxer.wav 5`：各输出 48 kHz / 2 声道 / 16-bit / 5.0 s WAV（960,556 B）；解析波形：V10 peak 0.927 / RMS 0.0859，Boxer Four Turbo peak 0.520 / RMS 0.0621，非静音、无削波失真；屏幕回显峰值 8314 rpm / 266 kW 与 5229 rpm / 84 kW。
- 未在 Linux / Windows 实测构建与实时交互 TUI（需要能上报按键释放的终端，如 kitty/Ghostty/foot/配置后的 WezTerm）。

**核心源码抽读**
- 文件分段清晰：一阶/双二阶滤波与延迟线（`OnePole`、`Biquad`、`Delay`）→ 气体与管道（`valveFlow`、`Pipe`，含温度/压力/流量与反射）→ 引擎规格（`CylSpec`、`PipeSpec`、`EngineSpec`）→ `class Engine`（约 850 行：每缸容积/压力/温度/气体质量、曲轴角驱动气门、燃烧推动活塞、曲轴/飞轮/离合器/变速箱/轮胎负载、排气压力波在 header/muffler/tailpipe 中传播并在接头反射）→ `makeEngines()` 20 组参数 → `Studio` + `AutoDriver`（麦克风位置：车外/机舱/车内，自动换挡/牵引力控制/弹射）→ `WavWriter` → 三个平台的 `AudioOut`（macOS AudioToolbox / Linux ALSA `dlopen` / Windows `mmsystem`）→ `Console` 降水仪表与 `selfTest`。
- 常量：`RATE = 48000` 输出、`SR = RATE * 2.0`（96 kHz 过采样物理步进）；`grep` 确认源码中没有任何采样数组（0 个 `static const float[]`），README 的 "no audio samples" 属实；依赖仅为 C++ 标准库与系统音频 API。
- README 自述："Claude Opus 5.6 根据作者提示编写并测试原始代码，它听不到声音，于是通过测量谐波、怠速转速、拉升时间和噪声来调音。"

**扣分点与保留意见**
- 仅 1 个源码文件、仓库无自动化测试/CI（自检逻辑内置在 `--test`）；建仓 1 天、单作者；物理为"可信音色"的简化模型，作者明确声明不是工程精度仿真。
- 仅在 macOS arm64 实测编译与离线渲染；跨平台音频后端与实时 TUI 未本地验证；`--test` 校验的是怠速/红线/响度等标量指标，不等于人耳听感已验证。

## 3. 四维打分

| 维度 | 得分 | 说明 |
| :--- | :---: | :--- |
| 震撼度与原创性 | 2.7 / 3 | 2,164 行无依赖 C++ 同时是物理引擎、多平台实时音频、终端 TUI 与离线渲染器；V8 的低沉脉冲、boxer 的不等长排气轰鸣、转子的"brapping"都从点火顺序与管道几何里涌现，而非采样拼接 |
| 源码真实性与工程质量 | 2.7 / 3 | 本地编译零警告友好通过、20/20 引擎自检通过、WAV 渲染与波形特征正常；结构函数化、参数表易扩展；扣在无 CI/测试文件、单文件 2,164 行可维护性有限 |
| 可蒸馏与复用价值 | 1.7 / 2 | `makeEngines()` 参数表 + 管道波动 + 自动响度归一化 + `--test`/`--render` 自证闭环，可直接迁移到程序化音效、车辆/机械模拟与"Agent 看不到听不到也能调音"的工作流 |
| 信噪比与活跃度 | 1.4 / 2 | README 精炼诚实（明说物理简化与 AI 编写过程），24 小时内持续合并 PR；新仓、无 CI、仅单平台实跑 |
| **合计** | **8.5 / 10** | **PASS** |

## 4. 核心原理拆解

1. **实时物理即音色**：不存任何采样；缸内压力→燃烧推力→曲柄转速→气门开闭→排气压力波在歧管/消音器/尾管中反射，全部显式模拟，所以"V8 burble"取决于交叉平面曲轴与 X 管点火顺序，"boxer rumble"来自不等长排气歧管——改参数即生成新音色。
2. **物理步进 96 kHz、输出 48 kHz**：2 倍过采样给非线性气体流动与管道延迟留出精度，同时抑制混叠；管道用分数延迟线模拟声波传播与接头反射。
3. **引擎库就是一张参数表**：`makeEngines()` 中每台引擎只列点火角、缸径行程、歧管/尾管长度、红线转速、附着管道增益等；响度由 `Studio` 自动归一化。`--list`/`--render`/`--test` 直接复用同一张表。
4. **可测量的自检闭环**：`--test` 逐台给出 idle / top / redline / loudness 与目标的偏差，`--render` 落盘 WAV；这让听不到声音的执行者（Agent 或 CI）也能用数字迭代调音。

## 5. 为我所用（Actionable Distillation）

- **最小试用**（macOS / Linux / Windows，一条命令编译）：
  ```bash
  git clone https://github.com/Meenic/firing-order.git && cd firing-order
  clang++ -O2 -std=c++17 firing-order.cpp -o firing-order -framework AudioToolbox   # macOS；Linux 用 -pthread -ldl
  ./firing-order --list            # 20 台引擎
  ./firing-order --test            # 怠速/红线/响度全引擎自检
  ./firing-order --render 4 v10.wav 30   # 离线渲染 30 秒 V10
  ./firing-order                   # 实时 TUI：W 油门 / S 刹车 / ←→ 换引擎 / A 自动驾驶 / R 录音
  ```
- **可直接搬的 4 个模式**：
  1. **给可合成系统配"数字验收"**：像 `--test` 一样把目标（怠速、峰值、响度）写成断言并提供 `--render` 离线产物，让不能直接感知输出的 Agent 用测量闭环调参；
  2. **参数表 + 涌现式合成**：用 `EngineSpec` 这类参数表描述对象，物理/信号链统一，新增一台引擎只加一行数据；
  3. **单文件零依赖 + 平台音频薄封装**：`dlopen` ALSA / AudioToolbox 回调 / `mmsystem` 各自几十行，核心 DSP 与 UI 全共享；
  4. **程序化机械/环境音效骨架**：脉冲激励→管道延迟网络（含接头反射与低通损耗）→非线性饱和，是引擎、电机、枪械、车轮等音效的通用起点。

## 6. 已核实出处

- https://github.com/Meenic/firing-order （核验日期 2026-12-24；MIT）
- 源码与文档：`firing-order.cpp`（2,164 行）、`CMakeLists.txt`、`README.md`、`ROADMAP.md`、`CONTRIBUTING.md`
- 提交：`feat: add 1.9 TDI engine (#1)`（2026-12-23T22:00:53Z）
