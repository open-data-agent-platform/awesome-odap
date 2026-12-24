# ODAP Five Musts, Rubric and registry evidence | v2.0-draft.2

**2026-12-24 · Public review draft · NOT ADOPTED · 公开修订草案，尚未生效**

[中文修订内容](#中文修订内容) · [Existing standard](../RUBRIC.md) ·
[Score corrections under v1.0](score-review-2026-12.md) ·
[Active registry rules](../registry/README.md) ·
[Discuss this proposal](https://github.com/open-data-agent-platform/awesome-odap/issues/new?template=methodology-review.md)

This is a **delta** to [v2.0-draft.1](rubric-v2.0-draft.md). Read both together.
Keep its twenty clauses, five gates, exact arithmetic, evidence classes and
review requirements. The rules below take precedence **only for draft.2
evaluations**. Neither the historical v1.0 baseline nor an existing registry
decision is migrated. This proposal changes neither the published manifesto
nor any Gateway schema, policy or implementation.

## Why revise the requirements?

An agent can start a permitted query, lose access and then receive the answer
from a cache. A successful query and a valid receipt for the original job are
not a current authorization to disclose the answer. The same gap appears when
an old metric is reinstated or an independent rerun merely copies a report.
A reviewer should be able to distinguish these cases without running a
particular vendor platform.

## Five Musts: proposed requirements

For this proposal MUST indicates a requirement. An equivalent architecture
is acceptable if it demonstrates the same result. No particular UI, gateway,
protocol transport, storage engine or commercial license is required.

| Must | Proposed requirement | Countercheck |
|---|---|---|
| Open | An authorized external consumer MUST be able to interpret the exported decision, scope, versions and unresolved states from a documented format. | A missing reference or unknown version cannot be treated as a verified decision. Export does not grant access. |
| Semantic | Every delivered result MUST identify the definition actually used, including source revision, release and material parameters. A change in meaning under the same source ID requires a new approval. | Replace v4 with v5 during execution. Never present a v4 result as v5. Reverting to the old formula must not revive a revoked grant. |
| Governed | Dispatch and disclosure MUST be separately authorized against the current recipient, delegation, tenant, resource, policy, release and action. Every cache read, export and retry is subject to the same disclosure rule. | Revocation after dispatch prevents delivery even when the job succeeds. A matching question, owner role or cache key is insufficient. |
| Auditable | Evidence MUST distinguish permission, actual dispatch, execution outcome, delivery decision and settlement. Correlate each decision with identity, authority, versions, time, reason and original job or result reference. | A completed job may have delivery denied. Missing output or acknowledgment remains unknown, never inferred from job success. |
| Cost-controlled | Admission MUST bound all in-scope charges before work, and settlement MUST retain actual or unresolved costs through cancellation, late completion and denied delivery. | A withheld result does not erase spend. A model limit, connection quota or cache hit cannot on its own prove zero SQL or delivery cost. |

### Decision boundaries

1. Before dispatch, bind the approved definition, parameters, identity and cost
   envelope to the operation. Refuse unknown, expired, changed or revoked scope.
   A lost acknowledgment requires reconciliation against the original reference,
   not a fresh dispatch under a consumed approval.
2. Before returning any result, including from storage, check the **current**
   disclosure authority and the **actual** result provenance together. If either is
   unknown, refuse release. Deny a superseded release by default. A separately
   authorized historical read may disclose it only when current policy explicitly
   permits that version and recipient. Label the version and age. Never reuse a
   revoked grant or relabel the output. A new execution needs new admission.
3. Record the delivery decision before exposing data. Distinguish an authorized
   attempt from confirmed delivery. On missing confirmation retain uncertainty;
   do not invent receipt by the recipient. Keep the original evidence, subject
   to lawful retention and minimization; append subsequent decisions.
4. Reapproval SHOULD show the old and new meaning, changed filters, unit,
   grain and cost impact. Use a permitted comparison on a common snapshot or
   mark it unavailable. A new release or rollback MUST preserve its own
   approval history. No silent overwrite.

## Rubric changes

The following amendments refine the level-5 requirements in draft.1. Retain
its weaker anchors and use NE for insufficient evidence. The additional check
in each row is **required** alongside the existing gate, not a sixth gate
or extra points.

| Gate | Affected clauses | Additional level-5 and gate test |
|---|---|---|
| O-GATE | O1.3, O1.4 | Reconstruct an allowed and a withheld result using an independent reader; enforce explicit unsupported-version handling. |
| S-GATE | S2.1, S2.2, S2.4 | Compare the pinned result before and after replacement, same-ID definition edits and rollback. Verify version and actual values, not merely successful execution. |
| G-GATE | G3.1, G3.2, G3.3 | Demonstrate allowed delivery and denial after revocation, expiry, recipient change and cross-tenant cache reuse, across all reachable paths. |
| A-GATE | A4.1, A4.2, A4.4 | Reconstruct success with denial, uncertain dispatch and missing delivery confirmation without resending or exposing payloads. |
| C-GATE | C5.1, C5.2, C5.3 | Reconcile a late charge after denied delivery; distinguish an unpriced domain from a measured zero and show no duplicate reservation or dispatch. |

For every gate, combine the draft.1 check and the new delivery check:
**FAIL overrides NE, which overrides PASS**. A documented feature alone is
not PASS. A missing, aborted or partial run is NE unless it demonstrates a
violation, which remains FAIL. If the evidence contradicts a level-5 claim,
reassess the affected clause; never infer a numeric downgrade from a gate.
The [candidate calculator](../tools/rubric-v2-draft2.mjs) requires explicit
delivery states for all five gates and keeps draft.1 arithmetic. It checks
neither the truth of an observation nor reviewer independence.

Call `assessDeliveryCandidate(input, deliveryGates)` with a fresh draft.2
assessment in the [draft.1 input shape](../tools/rubric-v2.mjs) and a second
record keyed by the same five gate IDs. Each record must state PASS, FAIL or
NE for every gate. For example, an observed disclosure after revocation is a
G-GATE FAIL and blocks the outcome even at 25/25. A correctly withheld result
is not a failure. See the [synthetic checks](../tests/rubric-v2-draft2.test.mjs).

### Assessment supplement

Use the [draft.1 record](assessment-record-template.md) as a base in a **new**
record marked `2.0-draft.2`. Do not reuse prior scores. For each gate supply
the baseline state, delivery state, effective state and evidence IDs. For each
disclosure attempt record the following separately:

| Record | Required evidence |
|---|---|
| Origin | Source, snapshot, release, intent, approval and original execution reference; distinguish a cache hit from a new dispatch. |
| Recipient | Effective actor and delegation, tenant/resource and current policy revision; minimize identifiers in public artifacts. |
| Decision | Checked time and validity window, delivery allow/deny and reason, actual delivery or unknown; evidence for both positive and negative observations. |
| Cost | Charge domains, approved boundaries, reservations, settlement or explicit uncertainty and reconciliation reference. |
| Review | Record revision, reviewer, conflicts, original results, rerun differences and unresolved objections. |

## Proposed registry evidence rules

These are **proposed revisions**, not additional requirements for current
applicants. Registry levels are independent of the architectural layers and
the 1/3/5 clause anchors. No label grants points, a gate PASS, endorsement,
membership, a seat, or permission to use data. The reverse also holds.

| Level | Additional evidence for a future decision |
|---|---|
| L1 Listed | Disclose source, product form and material affiliation; mark unknowns. A broken source requires a verified replacement or suspension. No adoption requirement. |
| L2 Reviewed | Pin release, edition, use case, limits, reviewer identity and dated decision. Record counterevidence; a general link review is not a versioned review. |
| L3 Integrated | Identify both implementations, profile versions, the exchanged objects and expected vs observed results for an authorized and a refused operation. Distinguish an author demo from an upstream integration. |
| L4 Conformance Tested | Pin public suite revision, required case IDs, input digests and expected outcomes before running. Match every case exactly once with observed results and successful process completion. Missing, duplicate, failed or skipped required cases block promotion. |
| L5 Independently Verified | A separate, consenting, conflict-free verifier repeats the same scope with independently produced artifacts. Compare case identities, inputs, outcomes and differences rather than equal counts. A copy or a second URL for the same report does not qualify. |

Suspend the disputed scope and dependent levels when evidence fails or becomes
unavailable. Preserve the reason, earlier record and dissent. A corrected or
new version needs a fresh decision; unrelated releases keep their own evidence.
Applicants can contest a decision publicly. Sponsors and affiliated maintainers
cannot decide their own cases.

## Adoption boundary

Publish objections, conflict disclosures and disposition before proposing a
major-version decision. Require community consensus, an explicit version and
effective date and a migration decision. A merge, passing tests, silence or
expiry of a response window is not adoption. Assess the reference implementation
on the same terms. No existing score, protocol or listing is upgraded by this text.

## 中文修订内容

本稿是 [v2.0-draft.1](rubric-v2.0-draft.md) 的增量修订，保留二十条款、五道门槛、
精确均值、证据类别和复核程序。以下仅用于候选评议，不改变 v1.0、历史分数、
现行名录或 Gateway 的协议与实现。

| 五个必须 | 修订要求与复核重点 |
|---|---|
| 开放 | 第三方须能识别导出决策、版本、授权范围及未知状态。缺引用或版本不支持时不得验真，导出不产生权限。 |
| 语义明确 | 交付时绑定实际使用的语义版本、来源修订与参数。同源换义须复批；回滚不得恢复旧授权，不得将旧结果标为新版。 |
| 受治理 | 派发和交付分别核权。结果返回前，须用当前授权复核接收者、委托、租户、资源、版本和策略。缓存、导出、重试同样适用。 |
| 可审计 | 分别记录授权、派发、作业结果、交付决定与实际送达。作业成功可以同时拒绝交付；丢失确认须保留未知并对原作业核对。 |
| 成本可控 | 事前覆盖全部计费域，事后追踪实际费用、未结算及撤销后的迟到费用。拒绝交付不抹去开支，未知不等于零。 |

默认不得交付已被替换的版本；只有现行策略明确允许、接收方另获该历史版本授权且标明
版本及时间时才可交付。复批建议展示定义、过滤条件、单位、粒度、费用和同快照差异。
没有可用对照时应明示；不得擅自重跑。每个门槛合并原要求和交付检查，失败优先，
其次为证据不足，两者均通过才通过。不得根据门槛自动换算条款分。

名录候选新增要求：L1 明示来源与关联；L2 限定版本和主张；L3 同时证明允许与拒绝；
L4 按固定套件逐案核对，不接受缺项、重复、失败、跳过或进程异常；L5 由独立方复跑，
逐项对照证据，不能只比通过数。发生争议时暂停对应范围及依赖等级，保留异议与修订链。
名录等级不是架构层级、评分、认证或席位。正式变更须经社区共识、明确版本、生效日及迁移决定。
