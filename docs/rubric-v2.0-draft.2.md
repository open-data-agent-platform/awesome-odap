# ODAP Five Musts, Rubric and registry evidence | v2.0-draft.2

[Simplified Chinese](rubric-v2.0-draft.2.zh-CN.md)

**2026-12-24 · Public review draft · NOT ADOPTED**

[Existing standard](../RUBRIC.md) ·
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
