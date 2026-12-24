# December 2026 Reassessment Register / 重新评估登记

**2026-12-24 update:** [Six-row v1.0 audit, new sources and unresolved clauses](score-review-2026-12.md).
The queue below is the earlier snapshot. The audit assigns no reviewer or
replacement score. Keep the generic cloud category out of current rankings.

**As of / 截止:** 2026-12-12. **No new scores or accepted assessments. / 无新分数或获采纳评估。**

This register turns the [ecosystem review](ecosystem-review-2026-12.md) into
clause-specific evidence questions. It does not replace the
[July Landscape v1.2](landscape.md), assign reviewers or implement a scoring run.
[Issue #10](https://github.com/open-data-agent-platform/awesome-odap/issues/10)
remains the public reassessment tracker.

The [v2.0-draft.1 methodology](rubric-v2.0-draft.md) is not adopted. A correction
under published v1.0 and a future v2 assessment are different records. Do not mix
their anchors or reuse a total without a separately reviewed migration.

## Existing Historical Entries

Every row currently has **unassigned reviewer, no agreed date and no accepted
replacement score**. Named surfaces below are scoping proposals, not completed
coverage or claims that a vendor has agreed to participate.

| Priority | Historical label | Surface to identify | Evidence lead and clauses to examine | What remains unverified |
|---|---|---|---|---|
| P1 | Databricks | Genie/metric-view execution path with exact Unity Catalog, gateway, edition and region configuration | [December product notes](https://docs.databricks.com/aws/en/release-notes/product/2026/december) describe industry context and metric-view publishing. Recheck S2.1-S2.4 and G3.1-G3.3; separately establish C5.1-C5.3. | Whether context versions, user permissions, approval and spend enforcement bind the same query path. Model gateway limits do not establish SQL budget admission. |
| P1 | Google Agentic Data Cloud | Separate BigQuery Conversational Analytics, Looker and any composed agent/runtime services | [Data Cloud update](https://cloud.google.com/blog/products/data-analytics/whats-new-with-google-data-cloud) describes agent-configuration promotion and separate database previews. Examine S2.1-S2.3, G3.1-G3.3, A4.1-A4.4 and C5.1-C5.3 for each surface. | The historical umbrella name is not a precise configuration. Verify region, identity propagation, query billing and evidence retention; Bigtable/Firestore preview status cannot inherit BigQuery GA. |
| P1 | Starburst | AIDA + Context Studio + named execution/catalog deployment | [2026-12-07 AIDA description](https://www.starburst.io/blog/starburst-aida-shared-context-layer-governed-answers/) supports questions about S2.1-S2.3, G3.1-G3.3 and A4.3. | Exact product availability, default/enabled configuration, negative authorization tests, cost admission and retained evidence. Do not attribute commercial features to upstream Trino. |
| P2 | Acceldata | Exact AI-to-data product surface and controlled execution path | The [historical entry](landscape.md) is the starting point, not fresh clause evidence. Gather current primary sources before proposing any replacement. | Current scoped evidence for all five dimensions. This review has not established absence or presence of the required controls. |
| P2 | TiDB Cloud (PingCAP) | Exact Chat2Query/agent-facing surface, service tier and region, not the SQL engine alone | Preserve the [historical assessment](landscape.md); gather current documentation and scoped tests for S2, G3, A4 and C5, plus source/format coverage under O1. | No current end-to-end clause record has been completed here. Database authentication and EXPLAIN alone do not prove agent authorization or monetary limits. |
| P0 scope repair | Agent-first cloud platforms | Replace the collective label in a future comparison with named products/configurations, or retain it only as a qualitative category | [Issue #10](https://github.com/open-data-agent-platform/awesome-odap/issues/10) already identifies the unresolved scope. | A single collective numeric score is not reproducibly assessable. Preserve the old row as history; do not assign a new aggregate score. |

## New Evidence Candidates, Not New Rankings

| Candidate | Assessment treatment | Evidence lead / boundary |
|---|---|---|
| AWS Context + named AgentCore/IAM components | A composition needs its own end-to-end scope; do not award a score to the AWS brand | [Context GA announcement](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-context-is-now-generally-available/) separates preview ontology/learning/connectors. Identity, query permissions and budgets still need scoped tests. |
| Snowflake semantic views + Cortex AI Gateway | Identify the full data/agent path, role model, preview settings and paid add-ons | [Tools release](https://docs.snowflake.com/en/release-notes/2026/other/2026-12-08-cortex-ai-gateway-tools-ga) distinguishes paid fine-grained governance and feature-specific preview status. No default all-edition score. |
| Microsoft Fabric data agents | Treat Fabric separately from the OSS Agent Framework and from generic Microsoft products | [Fabric release index](https://learn.microsoft.com/en-us/fabric/fundamentals/whats-new) names individual MCP features. Do not substitute SDK maturity for deployed authorization and evidence behavior. |
| Cube, DataHub, OpenMetadata/Collate, dbt/MetricFlow | Begin with component capability records; assess a complete declared composition only when the execution path is specified | Use the [dated ecosystem matrix](ecosystem-review-2026-12.md). OSS and commercial capabilities, source versions, reviewer workflows and runtime enforcement must remain separate. |
| Wren AI, Tableau Next, MindsHub | First establish exact edition and execution scope; no automatic promotion from list inclusion to qualification | See the [December sources and unresolved availability wording](ecosystem-review-2026-12.md). Account configuration, evidence retention and all cost domains remain test questions. |

## Record Lifecycle

1. Identify the exact surface and agreed rubric version using the
   [assessment template](assessment-record-template.md). Leave unknowns NE.
2. Collect dated primary sources and reproducible authorized test artifacts.
   Separate D claims from T results; record failures and contradictions.
3. Publish proposed findings without an accepted score. Obtain consent from a
   named non-author reviewer, disclose conflicts and agree their actual scope.
4. Record review/reproduction results and unresolved objections. Use the existing
   challenge process for v1.0 corrections; await explicit adoption for v2 decisions.
5. Publish an accepted, dated assessment only after the applicable process is
   complete. Link the predecessor rather than overwriting it or its reports.

## 中文说明

本登记已把历史六类条目拆成具体证据问题，但没有开始正式评分，也没有新增、上调或下调
任何分数。所有复核人均未指定、日期未约定、替代分数未获采纳。公开主张只能标为文档
证据，不得代替同范围的实测与非作者复核；没找到证据不等于产品没有能力。

优先重评 Databricks、Google 和 Starburst；Acceldata、TiDB 先补齐当前产品范围与一手
证据。“Agent-first cloud platforms”下一版应拆成具名产品或只保留定性分类，历史行
不删除。AWS、Snowflake、Fabric 等是待建立记录的候选，不是新增排名。Cube、DataHub、
OpenMetadata/Collate、dbt/MetricFlow 等组件先做能力记录，不能单凭组件功能推定全栈资格。

规范未生效前，v2 候选记录不得当作正式 ODAP 评分；v1.0 旧结论可以按既有挑战流程
单独纠错。保留原评估、PDF、图片及其日期，正式新记录另列规范版本与证据范围。
ODAP Gateway 的作者测试、样例数量和生态集成检查同样不构成独立验收或评分。
