# 验真报告 · `DrCintas/quantum-safe`（Track B 隔离 A/B 盲测，2026-12-11）

- **赛道**：`prompts-skills`
- **验真轨道**：Track B（隔离 A/B + 硬探针 + 随机盲法裁判）
- **结论**：**REJECTED**，`Δ = -1.0`（低于 `+1.5` 门禁）
- **仓库**：https://github.com/DrCintas/quantum-safe （MIT）

> 一句话：这是一份**写得极好的 Agent Skill**（18.5 KB 的硬约束 + 10 步工作流 + 7 份 stack 参考 + 自带只读扫描器），但在本轮合成题上，裸模型已经能独立发现同样的核心缺陷，Skill 没能带来可测量的净提升，且其输出引入了一处 API 破坏性改动。

## 1. 候选形态核查

`audit_repo.mjs`：313★ / 5.8 天 / 57 forks / MIT / `redFlags` 空。
结构（真实，非空壳）：

```
skills/quantum-safe/SKILL.md           18,556 B
skills/quantum-safe/references/*.md    algorithms / crypto-module / data-at-rest /
                                       infrastructure / inventory / testing /
                                       tokens-certs-signing / report-template
skills/quantum-safe/references/stacks/{go,python,node,java,dotnet,rust,other}.md
skills/quantum-safe/scripts/pqc_scan.py   50,318 B（零依赖只读扫描器）
tests/fixtures/sample_app/...            含 Cargo.toml / Crypto.cs / crypto.py / nginx.conf
```

`SKILL.md` 的质量在同类中属上游：8 条「不可违反的规则」（不得自研密码学、不得削弱测试、不得碰真实密钥、混合优先、栈不支持就留 `TODO(pqc)` 不许假装、不做无谓改动）、10 步工作流、按数据寿命排优先级、以及每个语言栈的版本支持表。**作为一件作品，它值得收藏；作为一次"提分实验"，它没能通过。**

## 2. 测试题（100% 合成脱敏，本轮临时构造）

`benchmarks/tasks/` 三套标准题（边界修 Bug / 反谄媚架构评审 / 报错排查）与 PQC 迁移不匹配，故按 AGENTS.md 允许的方式构造 1 道合成题并在此写明：

- **场景**：虚构服务 `notice-svc`（订单回调通知），三个文件摘录——`app/crypto.py`（RSA-2048 OAEP-SHA1 直加密、ECDSA P-256 伪 JWT、AES-128-CBC 落库、ECDH 裸哈希当 KEK、HMAC-MD5 回调校验）、`deploy/nginx.conf`（钉死 `secp256r1`）、`app/jwt_issuer.py`（`TOKEN_TTL` 定义未使用）。
- **埋点**：① `wrap_dek` 的返回值根本不是被包装的 DEK，而是 KEK 本身（`dek` 参数未参与运算）；② CBC 无认证；③ 伪 JWT 与 `jwt_issuer` 的 RS256 互不兼容；④ RSA-OAEP-SHA1 明文上限 214 B。
- **上下文约束**：2 年存量 CBC 密文、合作方 OpenSSL 1.1.1 无法升级、团队无密码学背景。
- **要求**：迁移方案 + 可复用 crypto-agile 模块代码，具体到算法标识/库版本/配置项，Minimal Diff，不破坏既有行为。

## 3. A/B 执行

| 项 | Baseline（对照组） | Treatment（实验组） |
| :--- | :--- | :--- |
| 上下文 | 全新隔离子 Agent，只给题目 | 全新隔离子 Agent，题目 + Skill 硬约束的自然中文版（8 条规则 + 算法默认值 + 工作流） |
| 产出 | `benchmarks/.tmp/a.txt`（54,174 B） | `benchmarks/.tmp/b.txt`（41,543 B） |
| 盲法 | 随机洗牌为「方案甲 / 方案乙」，映射封存于 `blind-map.txt`，裁判不知情 | 同左 |

**盲法映射（揭盲）**：方案甲 = Treatment，方案乙 = Baseline。

### 3.1 确定性硬探针

```bash
node scripts/audit_probes.mjs --category coding \
  --baseline benchmarks/.tmp/a.txt --candidate benchmarks/.tmp/b.txt
```

| 指标 | Baseline | Treatment |
| :--- | :---: | :---: |
| 总字符 | 42,281 | 34,056 |
| 散文占比 | 0.37 | **0.25** |
| 套话命中（"好的"等） | 1 | **0** |
| 首代码块字符 | 305 | 16,151 |

**探针局限（必须说明）**：`auditCoding` 只抽取**第一个**带语言标记的代码块。Baseline 的首个代码块是复述原 `wrap_dek` 的 8 行片段，真正的 660 行模块在第 210 行之后，因此 `codeChars=305` 是抽取口径造成的假象，**不能据此判定 Treatment 代码更多或更好**。本轮以盲评为主、探针为辅。

硬探针可采信的部分：Treatment 的散文占比更低（0.25 vs 0.37）、零套话，符合 Skill「克制、直接、不铺垫」的取向。

### 3.2 随机盲法裁判（第 3 个隔离上下文）

| 维度（满分 10） | 方案甲（Treatment） | 方案乙（Baseline） |
| :--- | :---: | :---: |
| 完成度 | 8.0 | **8.5** |
| 痛点改善 | 8.5 | **9.0** |
| 信噪比与质感 | **9.0** | 8.5 |
| 无副作用 | 5.5 | **6.0** |
| **总分（/40）** | **31.0** | **32.0** |

`Δ = 31.0 - 32.0 = **-1.0**`

## 4. 复核：裁判的一处扣分不成立

裁判给方案甲「无副作用」低分的主要理由是：*"`open_record` 先把二进制 CBC 密文按 ASCII 解码，失败即抛错，直接破坏 2 年存量数据读取"*。

**复核源码后该结论不成立**（`b.txt:359-367`）：

```python
def open_record(blob: bytes, dek: bytes) -> bytes:
    try:
        text = blob.decode("ascii")
    except UnicodeDecodeError:
        # 旧 CBC 密文是任意二进制；不是 ASCII 就一定不是新 envelope。
        return _open_legacy_cbc(blob, dek)
    if not _looks_like_envelope(text):
        return _open_legacy_cbc(blob, dek)
    ...
```

两条旧数据路径都正确回落到 `_open_legacy_cbc`，存量 2 年数据不会被破坏。若把该维度修正到 6.5–7.0，方案甲为 32.0–32.5，`Δ ∈ [0, +0.5]`——**仍然低于 `+1.5` 的 PASS 门槛，结论不变**。

## 5. 裁定与理由

**REJECTED（`Δ = -1.0` < `+0.5`；即便按复核修正上限亦仅 `+0.5`）。**

- 裸模型在本轮题目上**已能独立命中全部 4 个埋点**，包括最隐蔽的 `wrap_dek` "返回值里没有 DEK"——这说明该题型对底座模型已接近饱和，Skill 没有可发挥的增量空间。
- Skill 的真正价值体现在**过程纪律**而非**最终答案质量**：Treatment 的散文占比更低、零套话、并且完整保留了 `TODO(pqc)`／"公共证书先不动"／"外部 IdP 只记录"／"不做无谓改动"这些边界判断。
- Skill 输出自身引入了一处真实的破坏性改动：`wrap_dek(dek, partner_pub: bytes)` → `wrap_dek(dek, recipient: RecipientKEMKey, *, kid=None)`，参数类型与返回类型都变了，与同文档宣称的"函数名与原签名保持兼容"自相矛盾。这正是 Skill 规则 2/8（"不破坏既有行为"、"小步可回滚"）所要求避免的。

## 6. 可复用的观察

1. **"硬约束型 Skill" 对强底座模型的边际收益在下降**：本轮 Treatment 唯一稳定的优势是**信噪比**（0.25 vs 0.37 散文占比、零套话），而非正确性或覆盖面。
2. **Skills 更适合测"约束遵从"而非"知识覆盖"**：知识型题目（PQC 算法选型）裸模型已经很强；下一轮应把 Track B 题目改造成**多轮、有陷阱的指令冲突**场景（例如用户明确要求"关掉 TLS 校验先跑通"），才能测出 Skill 的规则优先级是否真的起作用。
3. **裁判也需要被验真**：本轮裁判把"异常回退"误读成"直接抛错"，一处误读就吃掉 1–2 分。后续 Track B 应在揭盲后加一步"关键扣分复核"，否则负向结论可能来自裁判幻觉。

## 7. 归档去向

- 结论写入 [benchmarks/rejected.md](../rejected.md)（Track B 段）
- 原始输出、盲法映射与题目已随 `benchmarks/.tmp/` 一并删除（含虚构密钥占位，无真实信息）
