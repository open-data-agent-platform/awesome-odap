# December 2026 Ecosystem Review

**Evidence cutoff and review date: 2026-12-12 (Asia/Shanghai).**

This is an informative review of official documentation, release notes and
repositories relevant to the ODAP ecosystem. It does not amend the Five Musts,
Rubric or historical Landscape scores. The [November review](ecosystem-review-2026-11.md)
remains a historical snapshot; this document adds a new checkpoint rather than
silently rewriting it.

## How to Read the Evidence

- **Documented** means an upstream source describes a capability. We did not
  provision, benchmark or independently validate these services for this review.
- **GA, preview, beta and draft** apply to the named feature, not automatically
  to its whole product, SDK, connector set or deployment region.
- **OSS and commercial** are edition boundaries, not quality rankings. Check
  each component's license and commercial terms before using or redistributing it.
- Dates below identify announcements or release periods. An **observed** date
  is a documentation check, not an inferred release date. Rolling pages may change.
- Roadmaps, scheduled availability and announcements dated after the cutoff are
  not treated as delivered capabilities. Vendor benchmarks are not independent
  acceptance evidence.
- Inclusion is not a partnership, endorsement, ODAP certification or Gateway
  adapter/support claim. The [integration evidence index](integration-evidence-2026-12.md)
  separately records our bounded local checks and their known gaps.

## What Changed in the Ecosystem

Three themes inform navigation in the README without adding new requirements:

1. **Context lifecycle:** catalogs and semantic definitions are being combined
   with curation, review, versioning and agent-facing retrieval. AWS Context,
   Collate, DataHub, Cube and commercial warehouse products provide different
   examples in the sources below.
2. **Identity and tool governance:** protocol connectivity is increasingly paired
   with principal identity, per-tool permissions and approval paths. These must
   be evaluated separately from MCP/A2A support and separately for each edition.
3. **Evaluation and provenance:** answer calibration, trace evaluation and
   document lineage complement query logs. None alone proves correct business
   meaning, effective authorization or retention of all required evidence.

These are editorial observations from the sources, not measured market-share
claims. They make it inappropriate to describe governance or semantic context
as capabilities unique to ODAP. A useful comparison instead identifies where
semantics, execution identity, budgets and retained evidence are actually bound
together, and what must be supplied by the integrator.

## Context and Analytics Platforms

| Project or company | Dated official evidence | Availability and interpretation boundary |
|---|---|---|
| AWS Context | [2026-12-01 GA announcement](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-context-is-now-generally-available/) describes a business-context graph, MCP access, human-reviewed curation and context evaluation. | Commercial service, initially GA in N. Virginia, Oregon and Ireland. Ontologies, feedback learning and selected connectors, including Databricks and Snowflake, remain preview. Do not label every capability GA or free. |
| Google Cloud | [2026-12-10 Data Cloud update](https://cloud.google.com/blog/products/data-analytics/whats-new-with-google-data-cloud) describes Git/Cloud Build promotion of BigQuery data-agent configurations. [BigQuery Conversational Analytics GA](https://cloud.google.com/blog/products/data-analytics/conversational-analytics-in-bigquery-now-ga) was announced 2026-06-30. | Commercial managed analytics. [Bigtable and Firestore Enterprise conversational analytics](https://cloud.google.com/blog/products/databases/conversational-analytics-for-bigtable--firestore-on-google-cloud), announced 2026-12-02, are public preview, not extensions of BigQuery's GA status. Keep Looker as a distinct entry. |
| Databricks | [December release notes](https://docs.databricks.com/aws/en/release-notes/product/2026/december): 2026-12-08 Power BI publishing of Unity Catalog metric views GA; 2026-12-10 Genie for Industries GA with packaged industry context. | Commercial Databricks capabilities, not Apache Spark features. Releases are staged and may reach an account later. Source-document permissions remain relevant to Genie Search access. |
| Snowflake semantic context | [2026-12-09 Cortex Sense preview](https://docs.snowflake.com/en/release-notes/2026/other/2026-12-09-cortex-sense-preview) combines multiple business-context sources. [2026-12-11 caller's-rights semantic views](https://docs.snowflake.com/en/release-notes/2026/other/2026-12-11-semantic-views-callers-rights-preview) add an execution-rights option. | Commercial previews. Caller rights are opt-in; default owner-rights behavior must not be described as checking the querying user's privileges on every underlying table. A semantic-view grant and source-table authorization are distinct. |
| Microsoft Fabric | [Fabric release index](https://learn.microsoft.com/en-us/fabric/fundamentals/whats-new), September 2026 entries, marks Fabric IQ MCP Server and data-agent MCP tasks GA. | Commercial Fabric capabilities; not the MIT-licensed Agent Framework. Do not generalize the status of individual MCP features to all Fabric agent functionality. |
| Cube | [Cube Apps, 2026-11-19](https://cube.dev/blog/apps-in-cube), describes agent-created analytical artifacts over the semantic layer. The [official product overview](https://cube.dev/reinvent), observed 2026-12-12, distinguishes Core and Cloud. | Cube Core is Apache-2.0; Cube Cloud is commercial. The Apps announcement does not establish that all cloud agent features are included in Core or that vendor accuracy claims were independently reproduced. |
| DataHub | [DataHub Cloud 2.4, 2026-11-10](https://datahub.com/blog/datahub-cloud-v2-4/), adds certification of assets/context documents, shared Ask DataHub workspaces and ingestion-agent improvements. | Cloud release capabilities are not automatically DataHub Core features. This announcement does not resolve ODAP's separate DataHub evidence-retention gap or validate our end-to-end receiver integration. |
| OpenMetadata / Collate | [Collate 2.1, 2026-11-17](https://www.getcollate.io/blog/announcing-collate-21), publishes an explicit edition matrix for graph context, ontology and approval features. | Graph MCP tools, semantic/hierarchical metrics and file parsing are listed for both. Ontology Studio, Memory Agent, approval-before-apply and budget/billing enforcement are Collate-only; Audit Hub is Collate-only beta. Metadata scoring is not independent compliance certification. |
| dbt / MetricFlow | [November dbt platform notes](https://docs.getdbt.com/docs/dbt-versions/release-notes) describe per-tool/resource permissions for remote MCP. [MetricFlow v0.214.0](https://github.com/dbt-labs/metricflow/releases/tag/v0.214.0), published 2026-11-16, adds experimental ClickHouse support. | Distinguish the managed Semantic Layer, MCP service and MetricFlow engine. Token type and resource permission support vary by tool; an MCP endpoint is not necessarily read-only. Experimental ClickHouse support is not a production compatibility claim. |
| Starburst | [AIDA and shared context, 2026-12-07](https://www.starburst.io/blog/starburst-aida-shared-context-layer-governed-answers/), describes Context Studio, policy-aware analytical answers and human feedback/evaluation. | Commercial Starburst functionality, not a capability of upstream Trino. This article is evidence of a described product workflow, not an independent test or sufficient evidence for a blanket GA label. |
| Tableau / Salesforce | [November 2026 feature page](https://www.tableau.com/products/new-features) identifies Q&A Calibration and Headless Auto-Calibration MCP as GA; semantic-modeling assistance is beta. | Commercial features. The same page labels Batch Regression Testing GA in one section but uses scheduled November availability for Q&A Calibration Batch Regression Testing elsewhere. Record the inconsistent wording; exact feature scope and account availability need clarification. |
| Wren AI / Canner | [Cloud 0.66.0, 2026-11-27](https://docs.getwren.ai/cp/releases/0.66.0), covers model selection, workspace operations and knowledge updates. | This is a cloud release, not proof of matching OSS features. The [2026-11-17 Phison on-premises announcement](https://www.getwren.ai/post/wren-ai-phison-sc26-chicago) describes a joint deployment, not a license grant for every component. |
| MindsHub / MindsDB | [MindsHub repository](https://github.com/mindsdb/mindshub), observed 2026-12-12, describes an agent workspace assembled from multiple components. | The top-level project uses MIT; subcomponents retain their own licenses. Avoid conflating the workspace, hosted services and MindsDB engine under one license or capability statement. |
| NVIDIA | [Auto Ontology repository](https://github.com/NVIDIA/auto-ontology), observed 2026-12-12, provides a semantic-context/ontology framework. A [2026-09-10 Foundry/Nemotron case study](https://developer.nvidia.com/blog/from-wafer-out-to-first-token-codifying-supply-chain-expertise-with-nemotron-and-palantir-foundry/) describes expert review and backtesting in a specific deployment. | Keep the framework, operations-agent blueprint and commercial deployment case distinct. The case study is not proof that Auto Ontology implements all approval, policy or evaluation functions. |

## Agent Identity, Runtime and Frameworks

| Project or company | Dated official evidence | Availability and interpretation boundary |
|---|---|---|
| Amazon Bedrock AgentCore / AWS IAM | [AgentCore overview](https://aws.amazon.com/bedrock/agentcore/), observed 2026-12-12, separates runtime, identity and tool-access services. [IAM agent/workload identity, 2026-12-01](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-iam-agent-workload-identity/), introduces attested workload identities. | AgentCore is a commercial service family; check components separately. The new IAM identity features are preview, not blanket GA coverage for every agent or data source. |
| AWS Greenlight | [2026-12-01 preview announcement](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-greenlight-preview/) describes policy checks and reviewed rules for agent actions. | Preview. Its documented policy checks should not be rewritten as an independently verified guarantee that every deployment is impossible to bypass. |
| Snowflake Cortex AI Gateway | [Tools GA, 2026-12-08](https://docs.snowflake.com/en/release-notes/2026/other/2026-12-08-cortex-ai-gateway-tools-ga), describes MCP server/tool distribution and delegated administration. | Fine-grained role/user restrictions require the paid Advanced Governance add-on. CoCo in Snowsight and Cortex Agents integration is public preview, while Cortex Automations is GA; region exceptions also apply. |
| Microsoft AutoGen / Agent Framework | [AutoGen](https://github.com/microsoft/autogen) was archived 2026-11-20. [Agent Framework](https://github.com/microsoft/agent-framework) and its [overview](https://learn.microsoft.com/en-us/agent-framework/overview/), observed 2026-12-12, cover agents and workflow orchestration. | Preserve AutoGen as a historical resource, not an actively maintained default. Agent Framework is MIT-licensed; package/language maturity varies, including Go public preview. Do not imply a drop-in migration or whole-framework GA. |
| LangChain | [LangSmith changelog, 2026-11-30 to 2026-12-07](https://docs.langchain.com/langsmith/changelog), covers sandbox callback identity separation, agent/workspace identity and MCP permission/confirmation changes. [Deep Agents overview](https://docs.langchain.com/oss/javascript/deepagents/overview), observed 2026-12-12, documents an agent harness. | OSS LangGraph/Deep Agents and commercial LangSmith service features are separate. Identity propagation still requires correct issuer, audience and workspace validation; a trace ID is not authorization. |
| CrewAI | [v1.15.52 changelog, 2026-12-12](https://docs.crewai.com/v1.15.52/en/changelog), documents predicate guardrails and flow-state inspection; earlier December entries cover pauses before selected tools and MCP HTTP authentication. | Pin a tested version and distinguish framework features from managed platform offerings. Predicate checks and human confirmation are building blocks, not proof of complete tenant isolation or ODAP acceptance. |
| DSPy | [3.5.0, 2026-11-10](https://github.com/stanfordnlp/dspy/releases/tag/3.5.0), updates optimizer/agent APIs, including promotion of previously experimental modules and ReAct changes. | OSS framework release. API and prompt behavior changes require re-running application evaluations; upstream release status is not evidence of business-answer correctness. |

## Documents, Evaluation, Quality and Observability

| Project or company | Dated official evidence | Availability and interpretation boundary |
|---|---|---|
| LlamaIndex | [Document Parsing Protocol, 2026-10-28](https://www.llamaindex.ai/blog/introducing-the-document-parsing-protocol), proposes structure and citation-preservation conventions. [2026-12-03 parsing analysis](https://www.llamaindex.ai/blog/the-frontier-of-document-parsing) discusses evaluation. | DPP is draft v0.1, not a ratified standard. The parsing analysis is vendor-authored, not independent validation by this repository. Framework code and hosted parsing services have separate terms. |
| Docling / OpenLineage | [2026-11-22 document-pipeline article](https://openlineage.io/blog/docling-pipelines/) discusses lineage from extraction through chunking and embeddings. [Docling](https://github.com/docling-project/docling), observed 2026-12-12, is a document conversion toolkit. | Docling code is MIT; model assets have separate licenses. The article is an integration direction, not proof that every pipeline emits sufficient provenance or that Gateway supports a complete receiver path. |
| ClickHouse / Langfuse | [ClickHouse's 2026-11-20 newsletter](https://clickhouse.com/blog/202611-newsletter) reports Langfuse AI Gateway public beta and ClickHouse Observability public beta. [Langfuse](https://langfuse.com/changelog), observed 2026-12-12, documents trace-evaluation and model-access tooling. | Separate the database engine, hosted observability, Langfuse OSS and hosted features. Model-routing spend controls are not automatically warehouse-query budget enforcement. No release or license claim applies to every component. |
| Grafana | [Gavel 1, 2026-12-10](https://grafana.com/whats-new/2026-12-10-introducing-gavel-1--a-judge-for-your-ai-agents/), introduces agent-evaluation models. | Cloud-hosted judge service is private preview; named Flash/Nano open-weight models use Apache-2.0. Judge output is probabilistic evidence, not independent audit sign-off or deterministic semantic verification. |
| Great Expectations / Fivetran / FICO | [2026-05-06 announcement](https://greatexpectations.io/blog/an-update-from-great-expectations/) describes the GX Cloud acquisition agreement and Fivetran stewardship of GX Core. [GX Core repository](https://github.com/fivetran/great_expectations), observed 2026-12-12, is hosted under Fivetran. | GX Cloud's public availability ended beginning June 1 according to the announcement. GX Core remains a separate open-source project. Do not describe the entire project as discontinued or continue treating GX Cloud as the same public service. |
| Soda | [Root Cause Analysis Agent, 2026-11-17](https://soda.io/blog/root-cause-analysis-agent), describes investigation across pipeline context using MCP and Claude Code. | Separate Soda Core from commercial offerings. User-configured permissions and the decision to remediate remain relevant; diagnosis is not automatic authorization to modify a pipeline. |
| OpenTelemetry | [2026 agent-harness instrumentation article](https://opentelemetry.io/blog/2026/agent-harness-genai-instrumentation/), observed 2026-12-12, discusses GenAI semantic conventions and instrumentation. | Instrumentation conventions improve interoperability but do not guarantee complete coverage, retention, redaction or authorization evidence in a specific application. |
| Prometheus | [2026-11-26 project blog](https://prometheus.io/blog/2026/11/26/exploring-horizontally-scalable-prometheus-in-rust/) describes a Rust-based distributed experimentation effort. | An experiment is not a replacement release of the established monitoring project. Keep the main entry stable; monitoring is not by itself an enforcement mechanism. |

## Retrieval and Execution Compatibility Watch

These sources are useful for version-pinned adapter testing. They are not an
instruction to upgrade dependencies, a Gateway support matrix, or an assertion
that an observed release is the newest release of every project.

| Project | Dated source and relevant change | Boundary for this update |
|---|---|---|
| Qdrant | [Changelog: v1.20.3, 2026-12-01](https://qdrant.tech/changelog/) includes sparse/BM25 and snapshot fixes plus security-related changes. | Retain the vector-store entry; distinguish OSS, Cloud and Private Cloud features. No cross-tenant authorization test was run here. |
| Weaviate | [v1.40, 2026-10-30](https://weaviate.io/blog/weaviate-1-40-release) describes vector/filtering improvements. | Vector retrieval capability does not establish governed business memory. Managed-service availability is separate from the engine release. |
| Milvus / Zilliz | [Release notes: v3.0.7, 2026-11-30](https://milvus.io/docs/release_notes.md) include scheduling, authorization-context fixes and consistency-related changes. | Check server/SDK compatibility and consistency defaults. Do not equate Zilliz Cloud capabilities with every Milvus deployment. |
| pgvector | [Changelog: v1.0.0, 2026-12-08](https://github.com/pgvector/pgvector/blob/master/CHANGELOG.md) changes search defaults and drops PostgreSQL 13/14 support. | The next unreleased heading is not a shipped version. Exact PostgreSQL/extension combinations need fresh tests; this update changes no Gateway dependencies. |
| DuckDB / AWS Athena | [DuckDB news](https://duckdb.org/news/) records 2.0.1 LTS on 2026-11-20; [Athena notes](https://docs.aws.amazon.com/us_en/athena/latest/ug/release-notes.html) describe DuckDB integration preview on 2026-12-01. | Separate a released local engine from a managed-service preview. An embedded engine does not supply tenant controls automatically. |
| Trino / PrestoDB | [Trino release index](https://trino.io/docs/current/release.html), observed 2026-12-12, and [PrestoDB 0.300, 2026-11-04](https://github.com/prestodb/presto/releases/tag/0.300) provide upstream release evidence. | Keep separate project entries. Commercial Starburst AIDA does not change the feature claims of either OSS engine. |
| Iceberg / Delta Lake / Hudi / Spark | Retained foundation references: [Iceberg releases](https://iceberg.apache.org/releases/), [Delta Lake](https://delta.io/), [Hudi releases](https://hudi.apache.org/releases/release-1.1/), [Spark](https://spark.apache.org/), observed 2026-12-12. | No new agent-governance or certification claim is established here. Format version, connector, catalog and execution engine compatibility must be assessed together. |

## Protocol Compatibility

- [MCP versioning](https://modelcontextprotocol.io/docs/2026-07-28/learn/versioning),
  observed 2026-12-12, identifies specification version **2026-07-28**. Pin the
  implemented version and test negotiation/transport behavior rather than
  treating all MCP endpoints as interchangeable.
- [A2A v1 changes](https://a2a-protocol.org/latest/whats-new-v1/) describe a
  protocol version, not an authorization or audit certification for its users.
- [Apache Ossie updates](https://ossie.apache.org/updates/) record the July 2026
  rename from OSI; the project remains incubating. Its interchange model and a
  consuming system's runtime enforcement are different layers.

## Applied Editorial Changes

1. Mark AutoGen archived and point GX Core at its current repository.
2. Add missing AWS, Microsoft, BigQuery and Starburst entries with commercial
   or feature-specific maturity boundaries.
3. Separate OSS projects from cloud/platform capabilities for Cube, DataHub,
   OpenMetadata/Collate, Wren AI, MindsHub and agent tooling.
4. Add context-lifecycle, identity/tool-governance and evaluation/provenance
   navigation; add Docling, DPP and Langfuse as adjacent resources.
5. Preserve the November snapshot, historical reports and existing Gateway
   release/integration limits. Keep volatile release details in this review
   instead of filling the README with a product-news feed.

## Still Unverified or Requiring Separate Review

- Deployment-specific licensing, region rollout, price, quotas and end-to-end
  behavior are not tested here. An upstream GA label does not remove these checks.
- Tableau's checked page contains inconsistent Batch Regression Testing
  availability wording; exact scope and account availability need clarification.
  Starburst's article does not establish a blanket GA status.
- No comparative accuracy, cost or performance ranking is derived from vendor
  announcements. No automated project or company score was calculated.
- Historical Landscape reassessment remains separate in
  [issue #10](https://github.com/open-data-agent-platform/awesome-odap/issues/10).
  Each proposed score change needs clause-specific evidence and the existing
  review process; this documentation update supplies no replacement sign-off.
- ODAP-maintained integration checks remain author-run and bounded. In particular,
  the [DataHub evidence-retention limitation](integration-evidence-2026-12.md)
  is still open; upstream product news is not a fix or independent acceptance.
- No new Gateway release, database adapter, production deployment, vendor
  partnership or outreach submission is made by this repository update.
