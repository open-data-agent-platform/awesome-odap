# Landscape scoring corrections | 2026-12-24

**Editorial audit under [Rubric v1.0](../RUBRIC.md), not a new ranking.**
[中文结论](#中文结论) · [December evidence](#new-evidence-and-open-questions) ·
[Challenge a score](https://github.com/open-data-agent-platform/awesome-odap/issues/new?template=score-challenge.md)

All six published v1.2 totals add up. None of the six totals can be independently
reconstructed from a complete, valid v1.0 clause sheet in the reviewed material.
**Cite them as dated totals only.** Semantic was below 5 in all six historical
rows, but so was Auditable in five. This describes this table, not the entire
industry. A dimension rounded to 5 does not establish four strong clauses.
No current qualification, demotion or replacement score follows from this correction.

Review scope: the two July PDFs, [matrix image](../ODAP-Landscape-2026-v1.2.png),
[archived table](landscape.md#landscape-v12--july-2026), linked public scoring
threads and the sources below. Maintainer review, affiliated with ODAP Gateway;
no vendor environment accessed, independent reviewer assigned or sign-off claimed.

## Two different July instruments

The [English report](../reports/ODAP_Landscape_2026_English_Report.pdf)
and [Chinese report](../reports/ODAP_Landscape_2026_Chinese_Report.pdf)
are dated **July 4**. Section 6, page 10, agrees in both. The PDFs are **not**
the six-row v1.2 table. Their five columns are data reach, semantic layer,
multi-agent pipeline, pre-execution governance and auditability. They have no
separate cost column. Equal totals do not make the instruments equivalent.

| July 4 label | Reach | Semantic | Pipeline | Pre-execution | Audit | Total |
|---|---|---|---|---|---|---|
| Databricks | 5 | 4 | 4 | 5 | 5 | 23 |
| Google | 4 | 4 | 4 | 5 | 5 | 22 |
| Starburst | 5 | 2 | 2 | 4 | 5 | 18 |
| Acceldata | 4 | 1 | 2 | 4 | 5 | 16 |
| Agent Cloud* | 2 | 1 | 5 | 2 | 2 | 12 |

The asterisk denotes a category. TiDB Cloud was not in that table. Do not
attribute a one-point change to a specific clause by subtracting these PDFs
from v1.2, or copy their pipeline column into Governed.

## v1.2 reconciliation under v1.0

The image and Markdown table agree. A **clause** must be 1, 3 or 5. A
**dimension** may be 2 or 4 after averaging and rounding its four clauses.
Use nearest integer, halves up as specified in the Chinese text. Here
**unresolved** means that a valid reconstruction is unavailable; it is
neither a score of zero nor a new anchor. No v2 gates or registry levels enter
this calculation.

| v1.2 label | Published O/S/G/A/C | Historical total | Recomputed sum | v1.0 correction |
|---|---|---|---|---|
| Databricks | 5/4/5/5/5 | 24 | 24 | Unresolved: partial sheet and C5.4 outside the scale. No current 24/25 claim. |
| Google Agentic Data Cloud | 4/4/5/4/5 | 22 | 22 | Unresolved: no complete clause sheet for a named deployment. Separate BigQuery from Looker. |
| Starburst | 5/4/3/3/3 | 18 | 18 | Unresolved: no complete clause sheet. Do not substitute Galaxy features for upstream Trino. |
| Acceldata | 3/3/3/4/3 | 16 | 16 | Unresolved: no complete clause sheet. Observability alone cannot substantiate pre-dispatch controls. |
| TiDB Cloud (PingCAP) | 3/2/2/3/3 | 13 | 13 | Open recalculates to 3. The other four dimensions and total are unresolved under v1.0. |
| Agent-first cloud platforms | 3/2/2/2/3 | 12 | 12 | Retire from current comparisons: not one identifiable product. Keep the historical row only. |

### Clause-level findings

These are **transcribed inputs**, including the errors, not proposed anchors.
Within each cell the order is .1, .2, .3, .4; a dash means not supplied.
For #1 the table shows the proposed values, not the superseded ones.

| Source | O1 | S2 | G3 | A4 | C5 |
|---|---|---|---|---|---|
| [Databricks #1](https://github.com/open-data-agent-platform/awesome-odap/issues/1) | -/3/-/- | -/-/-/- | -/5/-/5 | -/-/-/- | -/5/-/4 |
| [TiDB Cloud #3](https://github.com/open-data-agent-platform/awesome-odap/issues/3) | 1/1/3/5 | 2/2/3/2 | 3/1/2/3 | 2/3/3/3 | 1/4/2/3 |

- **Databricks:** #1 supplies five post-change clause values, not twenty.
  C5.4 = 4 is invalid; G3.4 and C5.2 also describe prior 4s but propose 5s.
  Model routing is not an equivalent SQL rewrite with savings; an isolated
  execution environment alone does not show automatic validation of risky SQL.
  Request the missing 15 values and evidence for the adjusted clauses.
- **TiDB Cloud:** S2.1, S2.2, S2.4, G3.3, A4.1 and C5.3 use 2; C5.2 uses 4.
  Raw means are 2.50, 2.25, 2.25, 2.75 and 2.50. These explain the published
  13 mechanically, but only Open has four permitted inputs (2.50 rounds to 3).
  Replace the seven invalid inputs only with justified anchors through public
  review. Do not round them to the nearest allowed anchor or impute missing data.

**How to correct two disputed inputs under v1.0:**

- G3.3 in #3: if the assessed path is a single generate-and-run stage without
  separate validation, the applicable anchor is **1**, not 2. If validation exists
  but can be bypassed, it is **3**. One API call alone does not distinguish these
  cases. Request a versioned stage trace and a refusal case.
- C5.4 in #1: cheaper model selection by itself establishes neither static SQL
  advice (**3**) nor automated rewrite suggestions with estimated savings (**5**).
  It also does not establish absence (**1**). Leave the clause unresolved until
  a scoped source shows which behavior applies.

## New evidence and open questions

Sources checked on 2026-12-24 are **documentation**, not proof of July behavior
or of a tested configuration. Confirm edition, region, default vs opt-in settings
and the exact execution path before proposing scores.

| Subject | New or clarified evidence | Still to verify |
|---|---|---|
| Databricks | [Unity Gateway spending](https://docs.databricks.com/aws/en/ai-gateway/coding-agent-costs) describes estimated enforcement and possible overshoot for in-flight requests. [Metric views](https://docs.databricks.com/gcp/en/uc-semantics/metric-views/yaml-reference) support assisted YAML editing. | C5.2/C5.4: establish SQL admission, exceptions and equivalent rewrites; do not combine AWS model controls and GCP authoring into one deployment. S2.1/G3.2/G3.4: show version ownership, approval and sandbox triggers. |
| Google Agentic Data Cloud | The [Conversational Analytics API FAQ](https://docs.cloud.google.com/gemini/data-agents/conversational-analytics-api/frequently-asked-questions) distinguishes BigQuery SQL test runs, read restrictions and optional bytes-billed limits. | G3.1/G3.4/C5.1/C5.2: verify identity before generation, risk-specific isolation, enforced bounds across queries and exceptions on a named BigQuery path. |
| Starburst | [AIDA example](https://www.starburst.io/blog/starburst-aida-shared-context-layer-governed-answers/) shows metric rules and SQL. The [Galaxy announcement](https://www.starburst.io/blog/starburst-galaxy-managed-iceberg-governed-data-products/) distinguishes preview Context Studio from generally available guardrails. | S2.2/G3.3/A4.3: check identical definitions under the same permissions, alternate routes and retained explanations in the chosen edition. |
| Acceldata | [Agentic Data Management](https://www.acceldata.io/adm) describes role inheritance, approvals and reviewable recommendations. | G3.1/G3.2/A4.2/C5.2: separate ADOC management actions from generated warehouse queries. Establish denial, approval records and budget enforcement on that query path. |
| TiDB Cloud (PingCAP) | [Starter limits](https://docs.pingcap.com/tidbcloud/manage-serverless-spend-limit/) distinguish blocking new connections from throttling existing ones. | C5.2/C5.3: test per-query enforcement and agent attribution separately. Resolve S2.1/S2.2/S2.4/G3.3/A4.1 on the named Chat2Query version, not the storage engine. |
| Agent-first cloud platforms | [Scope issue #10](https://github.com/open-data-agent-platform/awesome-odap/issues/10) identifies the collective label. | Require separate products, versions, service boundaries and twenty-clause sheets. No replacement aggregate. |

Use [the public challenge process](../RUBRIC.md#challenge-process) for a numerical
replacement. Link the earlier score, new anchors, primary sources, conflicting
evidence and a decision. The 14 days are a response commitment, not automatic
approval. The [open review queue](reassessment-2026-12.md) remains separate.

## 中文结论

7 月 4 日中英文 PDF 是五行方向性矩阵，列中包含多智能体流水线，没有独立成本维度。
后来的 v1.2 是六行矩阵，两者不能按列换算。六行总分加总无误，但现有公开材料
不足以按 v1.0 的二十条款完整复算任何一行。Databricks 的 C5.4 和 TiDB Cloud 的
七项条款超出 1、3、5 锚点。TiDB Cloud 仅开放维度可复算为 3 分，其余不得插值。
泛化云平台只保留历史记录，不再作为单一厂商排名。新资料和待验证项见上表。
本次纠正引用、计算依据和适用范围，不用新资料倒推旧分数，不授予认证。
