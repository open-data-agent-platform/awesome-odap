# Assessment Record Template / 逐条评估记录模板

**Template version: 2.0-draft.1.** This is a blank record for the
[candidate methodology](rubric-v2.0-draft.md), not an assessment or sign-off.
Unfilled fields remain UNSET/NE; do not interpret them as passing evidence.
All tests need an authorized, isolated environment and synthetic or appropriately
approved data. This template does not authorize production access or spending.

## Scope / 评估范围

| Field / 字段 | Value / 待填写 |
|---|---|
| Record ID and immutable revision / 记录及不可变版本 | UNSET |
| Rubric version / 规范版本 | 2.0-draft.1; not adopted / 未生效 |
| Record state / 记录状态 | DRAFT; no accepted score / 草案，无获采纳分数 |
| Kind / 类型 | UNSET: end-to-end or component / 端到端或组件 |
| Named product surface or composition / 具体产品或组件组合 | UNSET |
| Versions, builds and artifact hashes / 版本、构建及摘要 | UNSET |
| Edition, paid add-ons and licensing limits / 套餐、附加项、许可边界 | UNSET |
| Regions and deployment mode / 地域与部署 | UNSET |
| Assessed configuration and factory defaults / 实测配置与出厂默认 | UNSET |
| Engines, sources, formats and operations / 引擎、来源、格式、动作 | UNSET |
| User, agent, delegation and tenant model / 用户、代理、委托、租户模型 | UNSET |
| Reachable SQL/API/MCP/A2A/direct paths / 全部可达路径 | UNSET |
| Enforcement ownership for each component / 各组件控制责任 | UNSET |
| Exclusions and how access is blocked / 排除项及阻断方式 | UNSET |
| Source cutoff, test date and validity triggers / 来源截止、测试日期与失效条件 | UNSET |
| Author and conflicts / 作者及利益冲突 | UNSET |
| Consenting non-author reviewer and conflicts / 同意参与的非作者复核人及冲突 | UNSET; unassigned / 未指定 |
| Review scope, date and artifact / 复核范围、日期与证据 | UNSET |

Version/configuration/identity-policy changes require checking whether evidence
is still applicable. Record invalidation triggers; an old passing run is not a
permanent guarantee. A component record must not be promoted into a platform
assessment without testing the full composition.

## Cost Coverage / 成本覆盖

List **every** database, model, tool and orchestration chargeable domain. Add rows
as needed. Include cache misses, retries, fan-out, cancellation/residual billing,
fixed-capacity allocations and third-party charges where applicable. Do not infer
zero cost from an unavailable invoice or an unpriced engine estimate.

| Domain / 费用域 | Unit, tariff/version or fixed-cost allocation / 单位及计价依据 | Estimate/bound and uncertainty / 估算、上界、不确定性 | Admission/reservation/settlement control / 准入、预留、结算 | Evidence / 证据 |
|---|---|---|---|---|
| UNSET | UNSET | UNKNOWN | UNSET | NE |

- Monetary coverage / 金额覆盖: **unverified** until all relevant domains are established.
- Resource coverage / 资源覆盖: UNSET; record units and enforcement limits separately.
- Excluded exposure and approved exception ceilings / 排除费用与批准例外上限: UNSET.
- Tested overshoot bound and cancellation limits / 实测超支与取消限制: UNSET.

## Evidence Card / 证据卡

Repeat this card for each clause/gate and use stable evidence IDs in the matrices.

| Field / 字段 | Required content / 必填内容 |
|---|---|
| Evidence ID; clause/gate IDs / 证据及条款编号 | UNSET |
| Exact claim, scope and status / 精确主张、范围与状态 | UNSET; distinguish GA/preview/beta/draft / 区分成熟度 |
| Provenance / 来源类别 | D, T or R; review vs reproduction stated separately / 文档、作者实测、复核或复现 |
| Primary source and immutable reference / 一手来源与固定引用 | URL/commit/version/section, publication and access dates / 发布及查阅日期 |
| Test environment and procedure / 环境及步骤 | Versions, sanitized config, fixture IDs, commands, preconditions / 脱敏配置、样本、命令与前置条件 |
| Expected positive result / 正向预期 | Exact allowed action, result/cardinality and matching identity/resource / 确切允许行为、结果与主体资源 |
| Expected negative result / 反向预期 | Exact refusal/failure behavior and absence of forbidden side effects / 确切拒绝及无越权副作用 |
| Actual observations / 实际观察 | UNSET; do not fill from expectation / 不得从预期复制为实测 |
| Process completion / 进程完成情况 | Exit status, completed assertions, timeouts/abort/crash status / 退出码、完成断言及异常 |
| Evidence location, digest and retrieval check / 证据位置、摘要与可取回验证 | Protected artifact/reference with access/retention policy / 受控存储、权限与保留策略 |
| Contradictions, unsupported cases and residual risk / 矛盾、不支持项与风险 | UNSET |
| Author or consenting reviewer; scope actually checked / 作者或复核人及实际范围 | UNSET; never infer independent approval / 不推定独立签核 |

Do not attach credentials, private model reasoning, unredacted personal data or
unapproved business records. A digest is only an integrity aid; record where the
evidence is retained and whether an authorized reviewer can retrieve it. Clearly
identify deleted/unavailable inputs and the resulting replay limitations.

An abnormal test exit, timeout, zero executed assertions or incomplete log is not
a pass. Classify evidence sufficiency and any demonstrated failure separately.

## Critical Gates / 关键门槛

Use PASS / FAIL / NE. PASS requires scoped T evidence with positive and negative
cases; a D-only claim remains NE. Link each contradictory observation as well.

| Gate / 门槛 | State / 状态 | Positive evidence / 正例 | Negative evidence / 反例 | Limitations / 限制 |
|---|---|---|---|---|
| O-GATE | NE | UNSET | UNSET | UNSET |
| S-GATE | NE | UNSET | UNSET | UNSET |
| G-GATE | NE | UNSET | UNSET | UNSET |
| A-GATE | NE | UNSET | UNSET | UNSET |
| C-GATE | NE | UNSET | UNSET | UNSET |

## Clause Matrix / 条款矩阵

Use 1 / 3 / 5 / NE, never N/A or zero. Keep all twenty rows. Evidence labels are
not points; link the card rather than using a vendor announcement as test output.

| Clause / 条款 | Proposed score / 建议分 | Evidence cards / 证据卡 | Reason and limitations / 理由与限制 |
|---|---|---|---|
| O1.1 | NE | UNSET | UNSET |
| O1.2 | NE | UNSET | UNSET |
| O1.3 | NE | UNSET | UNSET |
| O1.4 | NE | UNSET | UNSET |
| S2.1 | NE | UNSET | UNSET |
| S2.2 | NE | UNSET | UNSET |
| S2.3 | NE | UNSET | UNSET |
| S2.4 | NE | UNSET | UNSET |
| G3.1 | NE | UNSET | UNSET |
| G3.2 | NE | UNSET | UNSET |
| G3.3 | NE | UNSET | UNSET |
| G3.4 | NE | UNSET | UNSET |
| A4.1 | NE | UNSET | UNSET |
| A4.2 | NE | UNSET | UNSET |
| A4.3 | NE | UNSET | UNSET |
| A4.4 | NE | UNSET | UNSET |
| C5.1 | NE | UNSET | UNSET |
| C5.2 | NE | UNSET | UNSET |
| C5.3 | NE | UNSET | UNSET |
| C5.4 | NE | UNSET | UNSET |

## Outcome and Review / 结果与复核

| Field / 字段 | Initial state / 初始状态 |
|---|---|
| Numeric coverage / 已有数值条款 | 0/20 |
| Known gate states / 已确定门槛 | 0/5 |
| Exact dimension means / 精确维度均值 | Unavailable / 不可用 |
| Total / 总分 | Unavailable / 不可用 |
| Candidate calculation / 候选计算 | INCOMPLETE; no qualification / 不完整，不产生资格 |
| Independent reproduction / 独立复现 | Not established / 未建立 |
| Adoption of this rubric / 规范生效 | Not adopted / 未生效 |
| Accepted assessment decision / 正式评估决定 | None / 无 |
| Changes from prior record / 相对旧记录的变化 | UNSET; keep old records and version / 保留历史版本 |

The [reference calculator](../tools/rubric-v2.mjs) checks arithmetic and state
handling only. An entered PASS is not authenticated evidence. Publish author
findings, objections and the actual reviewer decision separately. Never turn an
unassigned reviewer, an elapsed response deadline or a successful local test into
an accepted public score. Different rubric versions are not a like-for-like trend.
