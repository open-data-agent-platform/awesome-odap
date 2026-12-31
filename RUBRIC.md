# ODAP Scoring Rubric v1.0

[Simplified Chinese](RUBRIC.zh-CN.md)

> **2026-12-24:** [Corrections under v1.0](docs/score-review-2026-12.md)
> distinguish allowed clause inputs (1, 3, 5) from rounded dimension scores.
> [Five Musts, Rubric and registry evidence v2.0-draft.2](docs/rubric-v2.0-draft.2.md)
> is a separate public proposal, not adopted or applied to historical scores.

> **2026-12-12 editorial notice:** The v1.0 text below is retained as the published
> baseline for historical assessments. Its averaging/rounding rules can mask
> missing critical controls and give a dimension 5 when a clause is only 3;
> a total of 25 is not evidence of production readiness or independent certification.
> See [known issues, migration and v2.0-draft.1](docs/rubric-v2.0-draft.md).
> That proposal is not adopted, does not change existing scores and cannot be
> applied retroactively without a separately reviewed assessment.

**Status:** Public standard · **Version:** 1.0 · **Date:** July 2026
**Maintained by:** the Open Data Agent Platform community · github.com/open-data-agent-platform
**Normative basis:** [The ODAP Manifesto — The Five Musts](https://googlesql.com/odap/manifesto)

---

# ENGLISH VERSION

## How to Use This Rubric

Each of the Five Musts is decomposed into 3–4 assessable clauses. Each clause is scored on a three-anchor scale:

- **1 = Weak** — capability absent or purely manual
- **3 = Partial** — capability exists but is optional, incomplete, or not enforced by default
- **5 = Strong** — capability is enforced by default, in the path of every query

**Dimension score** = average of its clause scores, rounded to the nearest integer.
**Total score** = sum of the five dimension scores (maximum 25).

A platform qualifies as an ODAP when **every dimension scores ≥ 3**. A total of 25 indicates full ODAP readiness; no platform assessed to date reaches it.

Scoring is editorial and evidence-based: public documentation, product demos, and vendor disclosures. Any score may be challenged by filing a GitHub issue citing the relevant clause.

---

## MUST 1 — OPEN

*The gateway must speak open formats and heterogeneous sources. A gateway that locks you in is a wall with a toll booth.*

**O1.1 — Open table format support.** Does the platform natively read/write open table formats (Apache Iceberg, Delta Lake, Apache Hudi)?
- 1 = No open format support; proprietary storage only
- 3 = Read-only support, or one format via connector
- 5 = Native read/write across two or more open formats

**O1.2 — Heterogeneous source connectivity.** Can it query warehouses, lakes, object storage, and operational databases?
- 1 = Single source/engine only
- 3 = Multiple sources within one vendor ecosystem
- 5 = Cross-vendor federation including on-prem and object storage

**O1.3 — Exit cost.** Can semantic definitions, policies, and audit history be exported in open formats?
- 1 = No export; definitions locked to platform
- 3 = Partial export (e.g., SQL only, not policies)
- 5 = Full export of semantics, policies, and audit logs in documented open formats

**O1.4 — Protocol openness.** Does it expose open APIs/protocols (e.g., open catalogs, standard SQL interfaces) for third-party agents?
- 1 = Proprietary SDK only
- 3 = Documented REST API, vendor-specific
- 5 = Standards-based interfaces third parties can implement against

## MUST 2 — SEMANTIC

*Agents must query meaning, not tables. Without a semantic layer, a thousand agents produce a thousand truths.*

**S2.1 — Metric definition.** Can business metrics be defined once, in business language, by metric owners?
- 1 = No semantic layer; agents see raw schema
- 3 = Technical semantic layer (YAML/code) maintained by engineers only
- 5 = Business-editable definitions with ownership and versioning

**S2.2 — Consistent resolution.** Does the same business question resolve to the same logic for every agent and user?
- 1 = Each query generated independently from raw schema
- 3 = Consistent within one tool; not shared across consumers
- 5 = One definition resolves identically across all agents, tools, and departments

**S2.3 — Context awareness.** Does resolution incorporate time, entity, dimension, and policy context (e.g., "last quarter," "our EU customers")?
- 1 = Literal translation only
- 3 = Time/dimension handling with manual disambiguation
- 5 = Dynamic contextual resolution with explicit assumptions surfaced to the user

**S2.4 — Complex model support.** Does the semantic layer handle nested/complex types (STRUCT, ARRAY) without flattening?
- 1 = Flat tables only
- 3 = Partial nested support with workarounds
- 5 = Native nested-model semantics

## MUST 3 — GOVERNED

*Governance is enforced in the path of the query — not reported after the damage.*

**G3.1 — Pre-generation permission resolution.** Are user/agent permissions resolved before SQL is generated (not just at execution)?
- 1 = Permissions checked only at database level
- 3 = Checked at execution time by the platform
- 5 = Resolved before generation; agents cannot even draft queries against forbidden objects

**G3.2 — Approval routing.** Can sensitive or high-cost operations be routed to human reviewers before execution?
- 1 = No approval concept
- 3 = Manual/optional approval workflows
- 5 = Policy-driven automatic routing with configurable thresholds

**G3.3 — Pipeline separation.** Are planning, generation, validation, and execution separated stages with independent controls?
- 1 = Single-step generate-and-run
- 3 = Validation exists but can be bypassed
- 5 = Enforced staged pipeline; no stage skippable by the agent

**G3.4 — Sandbox validation.** Can generated SQL be validated against masked/sample data before touching production?
- 1 = No sandbox
- 3 = Manual sandbox available
- 5 = Automatic sandbox validation for defined risk classes

## MUST 4 — AUDITABLE

*"The AI did it" is not an acceptable line in an audit report. Work must be shown. Always.*

**A4.1 — Generation trail.** Is every generated query logged with its prompt, context, and producing agent identity?
- 1 = Only executed SQL logged
- 3 = Prompt + SQL logged; agent identity partial
- 5 = Full chain: prompt → context → agent → SQL → result, attributable and immutable

**A4.2 — Decision trail.** Are approvals, rejections, policy decisions, and rollbacks recorded with actor and timestamp?
- 1 = Not recorded
- 3 = Recorded for some action types
- 5 = All governance decisions recorded and queryable

**A4.3 — Explainability.** Does every answer expose its reasoning — tables used, joins chosen, confidence, and validation evidence?
- 1 = Answer only
- 3 = SQL visible on request
- 5 = Work shown by default: lineage, confidence score, and validation status per answer

**A4.4 — Replayability.** Can an auditor reconstruct and re-execute any historical query decision?
- 1 = No
- 3 = Reconstruction possible with manual effort
- 5 = One-click replay with original context preserved

## MUST 5 — COST-CONTROLLED

*When machines can spend money at machine speed, cost control at human speed is no control at all.*

**C5.1 — Pre-execution estimation.** Is every query estimated (bytes scanned, cost, runtime) before execution?
- 1 = No estimation
- 3 = Estimation available on request or for some engines
- 5 = Mandatory dry-run estimate on every query by default

**C5.2 — Budget enforcement.** Are over-budget queries blocked, or merely reported?
- 1 = Post-hoc cost reporting only
- 3 = Alerts issued but execution proceeds
- 5 = Automatic circuit-breaker with an approval-based exception path

**C5.3 — Attribution granularity.** Can cost be attributed to the specific agent, user, and query?
- 1 = Account-level only
- 3 = User-level
- 5 = Per-query and per-agent attribution

**C5.4 — Optimization loop.** Does the platform propose cheaper equivalents for expensive queries?
- 1 = No
- 3 = Static best-practice hints
- 5 = Automated rewrite suggestions with estimated savings

---

## Scoring Sheet Template

| Clause | Score (1/3/5) | Evidence / Source |
|---|---|---|
| O1.1 – O1.4 | | |
| S2.1 – S2.4 | | |
| G3.1 – G3.4 | | |
| A4.1 – A4.4 | | |
| C5.1 – C5.4 | | |

**Dimension score** = round(mean of clauses) · **Total** = Σ dimensions · **ODAP-qualified** = all dimensions ≥ 3

## Challenge Process

1. Open a GitHub issue titled `[Score Challenge] <Vendor> — <Clause ID>`
2. Cite the clause, the current score, and public evidence for a different score
3. Maintainers respond within 14 days; accepted challenges update the next Landscape revision with credit to the challenger

## Versioning

Clauses may be added or refined in minor versions (v1.x). The Five Musts themselves change only in major versions and only with community consensus.

---

*ODAP Scoring Rubric v1.0 · CC0 · github.com/open-data-agent-platform*
