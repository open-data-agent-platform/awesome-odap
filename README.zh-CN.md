# Awesome ODAP

[英文版](README.md)

> **ODAP：面向企业 AI 智能体的开放语义治理协议。**
>
> **任何智能体，任何数据平台，治理皆可验证。**

[开放技术生态名录](registry/README.zh-CN.md)围绕三个问题整理工具与研究：智能体依据哪一版业务定义？谁授权它行动？事后有哪些可复核的证据？

[生态目录](#生态目录) · [评估清单](#评估清单) · [参与贡献](#参与贡献) · [ODAP 宣言](https://googlesql.com/odap/manifesto)

[ODAP Gateway](https://github.com/open-data-agent-platform/odap-gateway) 是维护方关联的参考实现，仍在预览阶段。审核者可使用[离线验证器](https://github.com/open-data-agent-platform/odap-gateway/blob/main/docs/EVIDENCE_VERIFIER.md)检查导出证据，无需运行网关。名录收录不等于技术兼容、认证或背书。

## 报告及标准状态

- [中文白皮书](reports/ODAP_Whitepaper_v1.0_Chinese.pdf) · [中文行业报告](reports/ODAP_Landscape_2026_Chinese_Report.pdf) · [技术参考资料](docs/ODAP-Technical-Reference-v0.1-EN.md) · [官网报告页](https://googlesql.com/odap#professional-reports)。
- **历史评分**：2026 年 7 月 4 日报告与后来的 [v1.2 矩阵](ODAP-Landscape-2026-v1.2.png)采用不同维度。六行总分加总无误，不代表能按条款完整复算，也不是当前排名。参见[纠错记录](docs/score-review-2026-12.zh-CN.md)和[重新评估登记](docs/reassessment-2026-12.zh-CN.md)。
- **公开评议**：[五项要求、评分与名录证据修订草案](docs/rubric-v2.0-draft.2.zh-CN.md)尚未生效。它把检查延伸到结果交付，包括权限变化后能否复用缓存。
- [可选设计提案](docs/design-proposals.md)涉及人工审核的语义候选、智能体身份、会话策略、成本和审计证据，不修改现行标准。[11 月](docs/ecosystem-review-2026-11.md)和[12 月](docs/ecosystem-review-2026-12.md)的生态复核基于公开资料，不是产品实测。
- CloudSystem Association 将五项要求与评分细则 v1.0 用于其智能 SQL 工作流参考架构项目。[治理档案](https://cloudsystem.org/standards/governance/)列出决议及利益关系披露。这不代表独立认证。

[资源与能源条款提案](docs/zh-CN/issue-2.md) · [中国版候选征集](docs/zh-CN/issue-4.md)

## 五项要求与参考架构

评估关注开放、语义化、受治理、可审计和成本可控。下列五层是参考架构，不是额外准入门槛。

1. 通用数据网关：连接仓库、数据库、对象存储和开放表格式。
2. 智能语义层：把业务语言映射到指标、维度、实体、策略及底层数据结构。
3. 多智能体查询引擎：规划、生成、验证、修复和解释查询或分析工作流。
4. 持久记忆（可选）：跨会话保留纠错、偏好和组织上下文。
5. 治理与可观测性：记录审计、权限、费用、质量、隔离和数据血缘。

## 生态目录

以下分类用于查找工具，不增加协议要求。商业产品和开源项目采用相同的技术审核标准。产品名称保留原文，支持某个协议不代表已经通过 ODAP 验证。

### 开放表格式

- [Apache Iceberg](https://iceberg.apache.org/)：面向大型分析数据集的表格式，支持模式及分区演进和历史版本读取。
- [Delta Lake](https://delta.io/)：提供事务和版本管理的数据湖表格式。
- [Apache Hudi](https://hudi.apache.org/)：面向增量处理、更新与删除的数据湖表格式。

### 查询引擎与湖仓执行

- [Trino](https://trino.io/)：跨异构数据源的分布式查询引擎。
- [PrestoDB](https://prestodb.io/)：面向多数据源交互分析的分布式查询引擎。
- [DuckDB](https://duckdb.org/)：可嵌入应用的分析型数据库。
- [Apache Spark](https://spark.apache.org/)：用于分布式处理与分析的计算引擎。
- [ClickHouse](https://clickhouse.com/)：面向实时分析的列式数据库。

### 元数据、目录与语义上下文

- [Apache Ossie (incubating)](https://github.com/apache/ossie)：原名 OSI，使用 JSON 和 YAML 在分析工具间交换语义模型的孵化项目。
- [AWS Context](https://aws.amazon.com/data/context)：商业托管业务上下文图及 MCP 服务，部分本体、学习和连接器功能仍处于预览阶段。
- [NVIDIA Auto Ontology](https://github.com/NVIDIA/auto-ontology)：用于生成语义上下文和本体的开源框架；自动生成的候选定义仍需审核。
- [Databricks metric views](https://docs.databricks.com/gcp/en/uc-semantics/metric-views/yaml-reference)：声明式指标定义，支持自然语言辅助编写 YAML。
- [Snowflake semantic views](https://docs.snowflake.com/en/user-guide/views-semantic/best-practices-modeling)：面向 Cortex Agents 的语义建模及辅助生成。
- [OpenMetadata](https://open-metadata.org/)：元数据、语义上下文与血缘平台；Collate 是独立商业产品。
- [DataHub](https://datahubproject.io/)：开源数据发现、可观测性和治理平台，云服务另有商业条款。
- [dbt Semantic Layer](https://docs.getdbt.com/docs/use-dbt-semantic-layer/dbt-sl)：托管业务指标服务，与 MetricFlow 查询引擎不同。
- [Cube](https://cube.dev/)：指标和分析语义层，开源核心与商业云服务的功能不同。
- [DOSI](https://dosi.datus.ai/)：将 Apache Ossie 模型上的指标查询编译成 SQL，并通过 MCP 提供给智能体。
- [MetricFlow](https://github.com/dbt-labs/metricflow)：dbt 使用的语义查询引擎。

### 智能体协议与受控运行环境

- [A2A Protocol](https://a2a-protocol.org/)：跨框架的智能体通信与协作协议。
- [Amazon Bedrock AgentCore](https://aws.amazon.com/bedrock/agentcore/)：托管运行环境、身份和工具访问服务，须按组件核实可用性与权限。
- [Model Context Protocol (MCP)](https://modelcontextprotocol.io/)：连接人工智能应用、外部工具和数据源的开放协议。
- [NVIDIA AI Factory Operations Agent](https://github.com/NVIDIA/AI-Factory-Operations-Agent)：用于集群检查与隔离命令执行的实验性参考方案，并非语义交换格式。

### 行业数据服务

行业接口、数据集或查询服务须说明具体数据任务、来源、访问条件与更新政策。仅通过 MCP 提供服务，不代表它就是协议或受控运行环境。

### 智能体编排与开发框架

- [AutoGen](https://github.com/microsoft/autogen)：用于多智能体协作的开发框架。
- [CrewAI](https://crewai.com/)：通过角色、任务和工作流组织智能体。
- [DSPy](https://github.com/stanfordnlp/dspy)：用于构建和优化语言模型程序的框架。
- [LangGraph](https://www.langchain.com/langgraph)：使用状态图编排智能体工作流。
- [LlamaIndex](https://www.llamaindex.ai/)：连接数据、检索和智能体工作流的开发框架。
- [Microsoft Agent Framework](https://github.com/microsoft/agent-framework)：用于构建智能体和多步骤工作流的开发框架。

### 向量记忆与检索

- [Qdrant](https://qdrant.tech/)：向量数据库与相似度检索。
- [Weaviate](https://weaviate.io/)：向量和混合检索数据库。
- [Milvus](https://milvus.io/)：面向大规模相似度搜索的向量数据库。
- [pgvector](https://github.com/pgvector/pgvector)：为 PostgreSQL 提供向量存储和相似度查询。

### 自然语言分析与生成式商业智能

- [BigQuery Conversational Analytics](https://cloud.google.com/blog/products/data-analytics/conversational-analytics-in-bigquery-now-ga)：在 BigQuery 中以自然语言开展数据分析。
- [Databricks Genie Agents](https://www.databricks.com/product/genie/agents)：湖仓环境中的对话式分析智能体。
- [Looker Conversational Analytics](https://docs.cloud.google.com/looker/docs/conversational-analytics-overview)：面向 Looker 数据模型的对话式分析。
- [Microsoft Fabric data agents](https://learn.microsoft.com/en-us/fabric/fundamentals/whats-new)：面向 Fabric 数据的自然语言访问。
- [MindsHub](https://github.com/mindsdb/mindshub)：面向数据分析的智能体工具。
- [Snowflake Cortex AI](https://www.snowflake.com/en/product/features/cortex/)：面向 Snowflake 数据的人工智能服务。
- [Starburst AIDA](https://www.starburst.io/blog/starburst-aida-shared-context-layer-governed-answers/)：面向 Starburst 数据平台的分析助手。
- [Tableau Next](https://www.tableau.com/products/tableau-next)：面向智能体的商业分析平台。
- [Wren AI](https://www.getwren.ai/)：生成式商业智能实现，开源项目与商业云服务能力应分开判断。

### 治理、可观测性与质量

- [OpenTelemetry](https://opentelemetry.io/)：用于生成、采集和传送遥测数据的开放框架。
- [Prometheus](https://prometheus.io/)：时序指标监控与告警。
- [Grafana](https://grafana.com/)：可观测性数据展示与仪表盘。
- [Great Expectations (GX Core)](https://github.com/fivetran/great_expectations)：基于数据期望的质量校验。
- [Soda](https://www.soda.io/)：数据质量检查与监控。
- [OpenLineage](https://openlineage.io/)：数据作业、运行与数据集的血缘事件标准。
- [Speakeasy MCP Gateway](https://www.speakeasy.com/docs/ai-control-plane/mcp-gateway)：处理 MCP 工具访问的网关。

### 评估与文档溯源

- [Docling](https://github.com/docling-project/docling)：文档解析与结构化转换。
- [Document Parsing Protocol](https://www.llamaindex.ai/blog/introducing-the-document-parsing-protocol)：描述文档解析结果的协议。
- [Langfuse](https://langfuse.com/)：语言模型应用的追踪与评估。
- [OpenLineage document pipelines](https://openlineage.io/blog/docling-pipelines/)：文档处理任务的血缘记录。

### 参考产品与实现

- [Databricks Genie Agents](https://www.databricks.com/product/genie/agents)：湖仓环境中的对话式分析智能体。
- [Wren AI](https://www.getwren.ai/)：生成式商业智能实现，开源项目与商业云服务能力应分开判断。
- [GoogleSQL.com](https://googlesql.com/)（维护方关联）：项目资料与网关预览入口。
- [ODAP Gateway](https://github.com/open-data-agent-platform/odap-gateway)（维护方关联）：受控数据访问的开源参考实现，仍处于预览阶段。

### 关联关系与验证范围

维护方与 ODAP Gateway 和 GoogleSQL.com 有关联。网关[预览版说明](https://github.com/open-data-agent-platform/odap-gateway/releases/tag/v0.3.0-preview.1)涵盖 BigQuery 工作流和单独的 PostgreSQL 主机。后者仅支持受限单表计数与求和，不支持任意查询，也不是托管查询服务。实际费用、独立验收和真实试点尚未确认。托管预览不会自动授予身份或仓库权限。

[集成证据索引](docs/integration-evidence-2026-12.md)记录了本地转换和验证工具的检查范围，包括 DataHub 证据留存缺口。这些检查不代表完整集成、上游背书或独立验收。

## 评估清单

[评分细则 v1.0](RUBRIC.zh-CN.md)是已发布基线。取整可能掩盖关键控制缺失。请勿将候选算法套用于历史总分。[第一版草案](docs/rubric-v2.0-draft.zh-CN.md)将门槛和成熟度分开，[第二版草案](docs/rubric-v2.0-draft.2.zh-CN.md)进一步检查结果交付。参见[逐条评估记录模板](docs/assessment-record-template.zh-CN.md)。

- **开放**：能否连接开放数据源、仓库、湖仓表或对象存储？
- **语义化**：能否保留业务定义，而不只是从表结构生成查询？
- **受治理**：权限和策略是否在执行路径中强制生效？是否区分规划、生成、验证、执行与复核？生产操作前能否人工审核或隔离试运行？
- **可审计**：查询、批准和执行能否追溯？答案是否说明可信度、血缘或验证依据？
- **成本可控**：执行前能否估算或限制费用？
- **可选增强**：是否能跨会话记住纠正意见和用户反馈？

## 参与贡献

收录免费，欢迎竞争方案。无需采用 ODAP、加入组织、赞助、点星或交换链接。

- [推荐项目](https://github.com/open-data-agent-platform/awesome-odap/issues/new?template=registry-listing.md)或按[单条提交格式](CONTRIBUTING.md#entry-template)提交变更。
- [补充特定版本的证据](https://github.com/open-data-agent-platform/awesome-odap/issues/new?template=registry-evidence.md)。
- [纠错、提出异议或申请撤回](https://github.com/open-data-agent-platform/awesome-odap/issues/new?template=registry-correction.md)。

提交前请阅读[审核规则](registry/README.zh-CN.md)。请勿公开凭据或客户私有数据。

## 许可

本名录采用 CC0 1.0 通用许可。
