# Awesome ODAP

> **ODAP — The Open Semantic Governance Protocol for Enterprise AI Agents.**
>
> **ODAP：面向企业 AI 智能体的开放语义治理协议。**
>
> **Any Agent. Any Data Platform. Verifiable Governance.**
>
> 任何智能体，任何数据平台，治理皆可验证。

**[ODAP Ecosystem Registry](registry/README.md) · ODAP 开放技术生态名录**

This is the [ODAP](https://googlesql.com/odap) ecosystem guide. Use it to find
tools and research for three questions about an agent's work: **Which definition
did it use? Who authorized the action? What evidence remains afterward?**

[Browse by category](#ecosystem-navigation) · [Submit a project](#contributing) · [Check evidence levels](registry/README.md#evidence-levels) · [Compare capabilities](#evaluation-checklist) · [Read the Five Musts](https://googlesql.com/odap/manifesto)

The [ODAP Gateway](https://github.com/open-data-agent-platform/odap-gateway)
is a maintainer-affiliated reference implementation in preview. Its
[offline verifier](https://github.com/open-data-agent-platform/odap-gateway/blob/main/docs/EVIDENCE_VERIFIER.md)
lets reviewers check exported evidence without running the Gateway. Inclusion in
this list does not imply compatibility, certification or endorsement.

**Historical scores · July 2026:** the July 4 PDFs and the later
[v1.2 matrix](ODAP-Landscape-2026-v1.2.png) use different dimensions. All six
v1.2 totals add up, but the published clause evidence does not support a full
recalculation. These are not current rankings. Read the [corrections, new
sources and outstanding questions](docs/score-review-2026-12.md).

**Open for review:** [Five Musts, Rubric and registry evidence v2.0-draft.2](docs/rubric-v2.0-draft.2.md)
is **not adopted**. It proposes checks at result delivery, including cache
reuse after permissions change. [中文修订内容](docs/rubric-v2.0-draft.2.md#中文修订内容)

## Professional Reports

- [ODAP Technical Reference v0.1](https://github.com/open-data-agent-platform/awesome-odap/blob/main/docs/ODAP-Technical-Reference-v0.1-EN.md)
- [ODAP Whitepaper v1.0 English PDF](https://github.com/open-data-agent-platform/awesome-odap/blob/main/reports/ODAP_Whitepaper_v1.0_English.pdf)
- [ODAP Whitepaper v1.0 Chinese PDF](https://github.com/open-data-agent-platform/awesome-odap/blob/main/reports/ODAP_Whitepaper_v1.0_Chinese.pdf)
- [ODAP Landscape 2026 English Report](https://github.com/open-data-agent-platform/awesome-odap/blob/main/reports/ODAP_Landscape_2026_English_Report.pdf)
- [ODAP Landscape 2026 Chinese Report](https://github.com/open-data-agent-platform/awesome-odap/blob/main/reports/ODAP_Landscape_2026_Chinese_Report.pdf)
- [ODAP data-room cover documents](https://github.com/open-data-agent-platform/awesome-odap/blob/main/reports/DATA_ROOM_COVER.md)
- [ODAP professional report page on GoogleSQL.com](https://googlesql.com/odap#professional-reports)

## Draft Design Proposals

[Optional, non-normative design proposals](docs/design-proposals.md) cover
human-reviewed semantic candidates, agent identity and session policy, and
cost controls with audit evidence. They do not amend the Five Musts or Rubric.
Parts of these directions are implemented in
[ODAP Gateway v0.3.0-preview.1](https://github.com/open-data-agent-platform/odap-gateway/releases/tag/v0.3.0-preview.1).
Its versioned release notes distinguish implemented scope from open deployment
and acceptance requirements; the preview is not a production-readiness claim.
The Gateway's July 2026 v0.1.0 clause mapping remains a historical assessment,
not an updated evaluation of this preview.

See the [November 2026 ecosystem review](docs/ecosystem-review-2026-11.md)
for official sources and historical claims requiring reassessment. Existing
Landscape scores remain dated assessments pending individual review, tracked in
[reassessment issue #10](https://github.com/open-data-agent-platform/awesome-odap/issues/10).
See the [November update's sources and boundaries](docs/update-notes-2026-11.md).

The [December 2026 ecosystem review](docs/ecosystem-review-2026-12.md)
records sources checked through **2026-12-12**, including project status,
commercial-edition boundaries and feature-specific preview labels. It is a
documentation review, not a product test, score update or integration claim.

## Adoption

- **CloudSystem Association** — adopted the Five Musts & Scoring Rubric v1.0
  as the evaluation framework for its "Intelligent SQL Workflows Reference
  Architecture" program (Resolution CloudSystem-TC-2026-001; conflict-of-interest
  disclosure published with the resolution).
  [Governance archive](https://cloudsystem.org/standards/governance/)

## Why This List Exists

Governance often spans several tools. A catalog can describe a metric, an
agent can request it, and a query engine can record the result. This guide
maps those roles across projects, including alternatives and competing tools.

Earlier ODAP reports use **Open Data Agent Platform** for the category of
systems that govern agent access to data. The [Five Musts](RUBRIC.md) remain
the basis of those assessments. Persistent memory is an optional architecture
enhancement, not a category requirement.

## Category Definition

The category rests on two complementary artifacts:

- **The Five Musts** (principles) — *what any agent-to-data access must be*:
  Open, Semantic, Governed, Auditable, Cost-controlled.
  Defined in [The ODAP Manifesto](https://googlesql.com/odap/manifesto).
- **The Five Layers** (reference architecture) — *how a platform implements
  those principles in practice*, described below.

The reference architecture groups capabilities into five layers. This is an
illustrative organization, not five additional qualification requirements;
persistent memory is optional:

1. **Universal Data Gateway** - connects warehouses, databases, object storage,
and open table formats.
2. **Smart Semantic Layer** - maps business language to metrics, dimensions,
entities, policies, and physical schemas.
3. **Multi-Agent SQL Engine** - plans, generates, validates, repairs, and
explains SQL or analytical workflows.
4. **Persistent Memory (optional)** - learns from user corrections, query history,
preferred definitions, and organizational context.
5. **Governance & Observability** - provides audit logs, access controls, cost
controls, quality scoring, sandboxing, and lineage.

### How the Five Musts map to the Five Layers

| Principle (Must) | Implementing layer(s) |
|---|---|
| **Open** | Universal Data Gateway |
| **Semantic** | Smart Semantic Layer |
| **Governed** | Multi-Agent SQL Engine (validator) + Governance & Observability |
| **Auditable** | Governance & Observability (audit logs, lineage) |
| **Cost-controlled** | Multi-Agent SQL Engine (dry-run estimation) + Governance & Observability (budgets, circuit-breakers) |
| — | Persistent Memory *(architecture enhancement: improves accuracy over time; not an entry criterion)* |

A platform that satisfies all Five Musts qualifies as an ODAP. Persistent
Memory strengthens an implementation but is not required for category
membership.

## Reference Architecture

```
User or Agent
    |
Natural-language request
    |
Semantic context + policy + optional memory
    |
Planner agent -> SQL generator -> validator -> executor -> reviewer
    |
Open data / warehouses / lakehouse tables / APIs
    |
Answer + table + chart + confidence + audit trail
```

## Ecosystem Navigation

Directory entries are **L1 Listed** by default. For a particular version and
use case, consult the [public evidence records](registry/evidence.json) for
L2 Reviewed, L3 Integrated, L4 Conformance Tested or L5 Independently Verified.
These are evidence labels, not scores, certification or a vendor ranking.
See the [registry rules and JSON export](registry/README.md) and the
[retrospective review of merged contributions](registry/history.md).

| Find | Categories |
|---|---|
| Data access | [Open tables](#open-table-formats) · [Query engines](#query-engines-and-lakehouse-execution) · [Domain data services](#domain-data-services) |
| Meaning and context | [Metadata and semantics](#metadata-catalog-and-semantic-context) · [Memory and retrieval](#vector-memory-and-retrieval) |
| Agents | [Protocols and runtimes](#agent-protocols-and-governed-runtimes) · [Orchestration](#agent-orchestration-and-ai-frameworks) · [Analytics and GenBI](#natural-language-analytics-and-genbi) |
| Assurance | [Governance and quality](#governance-observability-and-quality) · [Evaluation and provenance](#evaluation-and-document-provenance) |
| Implementations | [Reference products](#reference-products-and-implementations) |

These are browsing categories within the existing architecture, not new ODAP
requirements. Open-source projects, commercial services and draft specifications
are identified separately; inclusion does not imply compatibility with Gateway.

- [Context lifecycle](#metadata-catalog-and-semantic-context): definitions,
  curation, review and reuse of business context.
- [Agent identity and tool governance](#agent-protocols-and-governed-runtimes):
  protocols, runtime services and policy enforcement boundaries.
- [Evaluation and document provenance](#evaluation-and-document-provenance):
  parsing, evidence, traces and repeatable checks.

## Open Table Formats

- [Apache Iceberg](https://iceberg.apache.org/) - Open table format for large
analytic datasets, with schema evolution, partition evolution, time travel,
and multi-engine support.
- [Delta Lake](https://delta.io/) - Open source storage layer for reliable data
lakes, widely used in lakehouse architectures.
- [Apache Hudi](https://hudi.apache.org/) - Open source data lake platform for
incremental processing, transactional data lakes, and streaming ingestion.

## Query Engines and Lakehouse Execution

- [Trino](https://trino.io/) - Distributed SQL query engine for big data and
federated analytics across heterogeneous sources.
- [PrestoDB](https://prestodb.io/) - Distributed SQL query engine originally
developed at Facebook and now governed by the Presto Foundation.
- [DuckDB](https://duckdb.org/) - In-process analytical database often used for
local analytics, data apps, and agent sandboxes.
- [Apache Spark](https://spark.apache.org/) - Large-scale data processing engine
used across lakehouse, ETL, and analytical workloads.
- [ClickHouse](https://clickhouse.com/) - Fast columnar database for analytical
workloads.

## Metadata, Catalog, and Semantic Context

- [Apache Ossie (incubating)](https://github.com/apache/ossie) - Formerly Open
  Semantic Interchange (OSI); an Apache-2.0 specification for exchanging semantic
  models across analytics, AI and BI tools using JSON and YAML.
- [AWS Context](https://aws.amazon.com/data/context) - Commercial managed
  business-context graph and MCP service; GA with selected ontology, learning
  and connector features still in preview.
- [NVIDIA Auto Ontology](https://github.com/NVIDIA/auto-ontology) - Open-source
  framework for semantic context and ontology generation; a potential source
  of candidates for the [proposed approval workflow](docs/auto-ontology-integration.md).
- [Databricks metric views](https://docs.databricks.com/gcp/en/uc-semantics/metric-views/yaml-reference)
  - Declarative metric definitions with natural-language-assisted YAML authoring.
- [Snowflake semantic views](https://docs.snowflake.com/en/user-guide/views-semantic/best-practices-modeling)
  - Semantic modeling for Cortex Agents, including assisted generation.

These entries describe capabilities, not ODAP conformance or certification.

- [OpenMetadata](https://open-metadata.org/) - Open-source metadata, semantic
  context and lineage platform; [Collate](https://www.getcollate.io/) is a separate
  commercial offering with additional ontology, approval and governance features.
- [DataHub](https://datahubproject.io/) - Open source metadata platform for data
  discovery, observability, and governance; DataHub Cloud features have separate
  availability and commercial terms.
- [dbt Semantic Layer](https://docs.getdbt.com/docs/use-dbt-semantic-layer/dbt-sl)
  - Managed semantic service for business metrics, distinct from the MetricFlow
  engine below.
- [Cube](https://cube.dev/) - Semantic layer for metrics and analytics;
  Apache-2.0 Cube Core and commercial Cube Cloud have different feature sets.
- [DOSI](https://dosi.datus.ai/) - Datus semantic engine that compiles metric
  queries over Apache Ossie models into SQL and exposes them to agents via MCP.
- [MetricFlow](https://github.com/dbt-labs/metricflow) - Semantic layer query
engine used by dbt Labs.

## Agent Protocols and Governed Runtimes

Adjacent layers, listed for context rather than ODAP conformance or certification.
Protocol support or runtime isolation alone does not establish semantic binding,
effective tenant authorization, audit completeness or budget enforcement.

- [A2A Protocol](https://a2a-protocol.org/) - An open protocol for communication
  and collaboration between agents built on different frameworks.
- [Amazon Bedrock AgentCore](https://aws.amazon.com/bedrock/agentcore/) -
  Commercial managed agent services, including runtime, identity and tool access;
  availability and permissions must be checked for each component.
- [Model Context Protocol (MCP)](https://modelcontextprotocol.io/) - An open
  protocol connecting AI applications to external tools and data sources.
- [NVIDIA AI Factory Operations Agent](https://github.com/NVIDIA/AI-Factory-Operations-Agent) -
  Experimental Apache-2.0 blueprint for cluster operations, including read-only
  inspection and sandboxed command execution; not a semantic interchange format.

## Domain Data Services

Industry-specific APIs, datasets and MCP services belong here when they
document a concrete data task, source, access conditions and update policy.
Serving data over MCP does not make the service a protocol or governed runtime.
See [how to nominate a service](CONTRIBUTING.md#inclusion-criteria).

## Agent Orchestration and AI Frameworks

- [AutoGen](https://github.com/microsoft/autogen) - Historical multi-agent
  framework; the repository was archived on 2026-11-20 and is read-only.
- [CrewAI](https://crewai.com/) - Platform and framework for building,
deploying, governing, and optimizing multi-agent workflows.
- [DSPy](https://github.com/stanfordnlp/dspy) - Framework for programming and
optimizing language model pipelines.
- [LangGraph](https://www.langchain.com/langgraph) - Open-source orchestration
  for stateful agents; LangSmith is a separate platform with commercial services.
- [LlamaIndex](https://www.llamaindex.ai/) - Framework for connecting LLM
  applications and agents to enterprise data; hosted parsing and cloud services
  have separate terms.
- [Microsoft Agent Framework](https://github.com/microsoft/agent-framework) -
  MIT-licensed framework for agents and workflows; maturity varies by language
  package and integration.

## Vector Memory and Retrieval

- [Qdrant](https://qdrant.tech/) - Vector database and similarity search engine.
- [Weaviate](https://weaviate.io/) - AI-native vector database for semantic
search, RAG, and agent memory.
- [Milvus](https://milvus.io/) - Open source vector database for scalable
similarity search.
- [pgvector](https://github.com/pgvector/pgvector) - PostgreSQL extension for
vector search.
- [sqlite-graph-memory](https://pypi.org/project/sqlite-graph-memory/) - Local
  indexing and link traversal over Markdown notes for coding agents. The
  original source repository was unavailable at the December 2026 review.

## Natural-Language Analytics and GenBI

- [BigQuery Conversational Analytics](https://cloud.google.com/blog/products/data-analytics/conversational-analytics-in-bigquery-now-ga)
  - Commercial Google Cloud data-agent service for natural-language analytics;
  distinct from Looker and from previews for other database products.
- [COSMO DataMind](https://github.com/cosmoplat-opensource/cosmo-datamind) -
  Open-source workbench that builds an ontology from relational databases, answers
  questions with registered metric definitions, and shows the SQL behind each answer.
- [Databricks Genie Agents](https://www.databricks.com/product/genie/agents) -
Conversational analytics agents for business users on the Databricks
platform.
- [Looker Conversational Analytics](https://docs.cloud.google.com/looker/docs/conversational-analytics-overview)
  - Natural-language analytics experience in Looker.
- [Microsoft Fabric data agents](https://learn.microsoft.com/en-us/fabric/fundamentals/whats-new)
  - Commercial analytics agents and MCP capabilities within Fabric; not the
  same product or license as Microsoft Agent Framework.
- [MindsHub](https://github.com/mindsdb/mindshub) - Agent workspace from MindsDB;
  the top-level repository is MIT-licensed, with component-specific licenses.
- [Snowflake Cortex AI](https://www.snowflake.com/en/product/features/cortex/)
  - AI features inside Snowflake for natural language, analytical, and
enterprise AI workflows.
- [Starburst AIDA](https://www.starburst.io/blog/starburst-aida-shared-context-layer-governed-answers/)
  - Commercial agentic analytics using Starburst Context Studio and data access
  policies; these are not features of the open-source Trino project.
- [Tableau Next](https://www.tableau.com/products/tableau-next) - Commercial
  agentic analytics and semantic modeling, with feature-specific availability.
- [Wren AI](https://www.getwren.ai/) - Open-source GenBI project and separate
  commercial cloud offering for semantic modeling and natural-language analytics;
  cloud release features should not be attributed automatically to the OSS edition.

## Governance, Observability, and Quality

- [OpenTelemetry](https://opentelemetry.io/) - Open observability framework for
traces, metrics, and logs.
- [Prometheus](https://prometheus.io/) - Monitoring and alerting toolkit.
- [Grafana](https://grafana.com/) - Observability dashboards and visualization.
- [Great Expectations (GX Core)](https://github.com/fivetran/great_expectations) -
  Open-source data quality validation and documentation, now hosted under Fivetran;
  separate from the GX Cloud service transition announced in May 2026.
- [Soda](https://www.soda.io/) - Data quality monitoring and testing.
- [OpenLineage](https://openlineage.io/) - Open standard for data lineage.
- [Speakeasy MCP Gateway](https://www.speakeasy.com/docs/ai-control-plane/mcp-gateway) -
  Commercial MCP gateway with documented identity-based access controls,
  policy enforcement and tool-call logging for traffic routed through it.

## Evaluation and Document Provenance

Adjacent resources for testing and tracing data-agent workflows, not ODAP
certification. Model-judge scores and parsing benchmarks do not establish
authorization, correct business semantics or complete evidence retention.

- [Docling](https://github.com/docling-project/docling) - MIT-licensed document
  conversion toolkit for structured extraction; model assets have their own
  licenses and lineage requires additional instrumentation.
- [Document Parsing Protocol](https://www.llamaindex.ai/blog/introducing-the-document-parsing-protocol)
  - LlamaIndex's draft v0.1 conventions for structure and citation-preserving
  parsing; a proposal, not a ratified interoperability standard.
- [Langfuse](https://langfuse.com/) - Open-source and hosted tooling for agent
  traces, prompt management and evaluation; deployment and feature terms differ.
- [OpenLineage document pipelines](https://openlineage.io/blog/docling-pipelines/)
  - Community discussion of tracing extraction, chunking and embedding steps;
  not evidence of a complete ODAP integration.

## Reference Products and Implementations

- (maintainer-affiliated) [GoogleSQL.com](https://googlesql.com/) - Project site
  for ODAP materials and the [hosted Gateway preview](https://googlesql.com/gateway).
- (maintainer-affiliated) [ODAP Gateway](https://github.com/open-data-agent-platform/odap-gateway) -
  Apache-2.0 reference implementation; the
  [v0.3.0-preview.1 release](https://github.com/open-data-agent-platform/odap-gateway/releases/tag/v0.3.0-preview.1)
  includes BigQuery workflows and a separate, bounded
  [PostgreSQL Node host](https://github.com/open-data-agent-platform/odap-gateway/blob/v0.3.0-preview.1/docs/POSTGRESQL_CONNECTOR.md)
  for released single-table COUNT/SUM reads with tenant RLS, scoped approval,
  signed Agent delegation and bounded evidence export. Synthetic real-engine
  checks cover exact PostgreSQL 15.20, 16.16, 17.12 and 18.7 builds; this is not
  arbitrary SQL support, a hosted PostgreSQL query service or independent acceptance.
  Monetary cost remains unpriced and real pilot acceptance remains open.

- [Wren AI](https://www.getwren.ai/) - Adjacent GenBI implementation;
  distinguish its open-source project from commercial cloud capabilities.
- [Databricks Genie Agents](https://www.databricks.com/product/genie/agents) -
  Commercial implementation of conversational analytics in a lakehouse
environment.

The [July 2026 v0.1.0 clause mapping](https://github.com/open-data-agent-platform/odap-gateway/blob/af57728ffbe96f67dcf5341582b8ac04307cba54/ODAP_CLAUSE_MAPPING.md)
is historical, not a certification or a reassessment of the preview. The hosted
preview does not by itself configure OAuth, enroll administrators or authorize
warehouse queries. See the release's explicit limitations.

The [public integration evidence index](docs/integration-evidence-2026-12.md)
links commit-pinned, ODAP-maintained checks for Ossie converters,
DataHub/OpenLineage conversion and Python evidence tools including LlamaIndex.
These are bounded local checks, including a known DataHub evidence-retention
gap, not complete integrations, upstream endorsements or independent acceptance.
They are separate from the published Gateway release scope.

### Affiliation Disclosure

The maintainers are affiliated with ODAP Gateway and GoogleSQL.com; their entries
are labeled above. The CloudSystem Association adoption statement has its own
conflict-of-interest disclosure linked under [Adoption](#adoption). Inclusion,
affiliation disclosure and reference-implementation status are not independent
conformance assessments or endorsements of the other listed projects.

## Evaluation Checklist

Published scoring baseline: [ODAP Scoring Rubric v1.0](RUBRIC.md), retained with
an editorial notice about averaging and rounding limitations. Neither a score
nor inclusion in this list is a production-readiness certificate.

For a historical correction, use the [v1.0 audit](docs/score-review-2026-12.md)
and [reassessment register](docs/reassessment-2026-12.md). Do not apply either
draft to an old total.

For a methodology review, [draft.1](docs/rubric-v2.0-draft.md) separates
critical controls from maturity scores. [Draft.2](docs/rubric-v2.0-draft.2.md)
extends all five controls to result delivery. See the [assessment record](docs/assessment-record-template.md),
[delivery supplement](docs/rubric-v2.0-draft.2.md#assessment-supplement) and
[executable counterchecks](tests/rubric-v2-draft2.test.mjs).

Use this checklist to evaluate whether a product belongs in the ODAP category.
Questions are grouped by the Five Musts:

**Open**
- Does it connect to open data sources, warehouses, lakehouse tables, or object
storage?

**Semantic**
- Does it preserve business semantics rather than only generating SQL from raw
schema?

**Governed**
- Does it enforce permissions and policies in the path of the query?
- Does it separate planning, generation, validation, execution, and review?
- Does it support human review or sandbox execution before production actions?

**Auditable**
- Does it keep audit logs of generated queries, approvals, and executions?
- Does it expose answer confidence, lineage, or validation evidence?

**Cost-controlled**
- Does it estimate or control query cost before execution?

**Architecture enhancement (optional)**
- Does it remember corrections and user feedback across sessions?

## Related Terms

- Agentic analytics
- Conversational analytics
- GenBI
- Text-to-SQL
- Semantic layer
- Metrics layer
- Data catalog
- Lakehouse
- Open table format
- Data governance
- AI data agent

## Contributing

Listing is free and open to competing tools. No ODAP implementation, membership,
sponsorship, star or backlink is required. Choose one route:

- [Nominate a project](https://github.com/open-data-agent-platform/awesome-odap/issues/new?template=registry-listing.md) or submit a [one-entry pull request](CONTRIBUTING.md#entry-template).
- [Submit evidence for a specific version](https://github.com/open-data-agent-platform/awesome-odap/issues/new?template=registry-evidence.md).
- [Correct or challenge a listing](https://github.com/open-data-agent-platform/awesome-odap/issues/new?template=registry-correction.md).

Read the [review process](registry/README.md#review-and-corrections) before
sharing public material. Never post credentials or private customer data.

## License

This list is released under the Creative Commons Zero v1.0 Universal license.
