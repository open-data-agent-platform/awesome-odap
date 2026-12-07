# Public Integration Evidence Index

Reviewed: 2026-12-07. This informative index links existing public,
ODAP-maintained evidence; it does not report new test executions. The authors
are affiliated with ODAP Gateway. These are author-run checks, not upstream
endorsements, accepted upstream contributions or independent acceptance.

The snapshots below are on separate Gateway evidence branches. Their existence
does not mean that the changes are included in `main` or in
[v0.3.0-preview.1](https://github.com/open-data-agent-platform/odap-gateway/releases/tag/v0.3.0-preview.1).
Use the pinned source and its reproduction instructions for each check.

## Semantic Interchange

### Apache Ossie Converters

[Pinned harness and results](https://github.com/open-data-agent-platform/odap-gateway/blob/c144a3414324827814727690d3f0a328c22007e8/integrations/semantic-metadata/ossie-tests/README.md)
cover the replacement Python Databricks converter at upstream commit
`0180d94405ffeed669535b59641c73864f25893e`, tested on December 6.
Synthetic checks exercise filtered-source preservation through interchange and
local deployment-file generation, plus the boundary of metric-view wrapping.

Wrapping names a metric view; it does not snapshot or authenticate that view's
underlying definition. A wrapped-model digest alone therefore cannot establish
the required definition/version binding. This is a compatibility harness, not
a Gateway Ossie intake adapter, a live Databricks test or runtime certification.

## Lineage Conversion

### OpenLineage to DataHub

[Pinned receiver-converter harness](https://github.com/open-data-agent-platform/odap-gateway/blob/09acd57c63fe9c419551b38d0af9652fab69d08b/integrations/datahub/receiver-tests/README.md)
executes the converter in the official
`io.acryl:acryl-spark-lineage_2.12:1.7.0.20` artifact with synthetic events from
the Gateway's detached OpenLineage exporter. This is component-level evidence,
not an end-to-end running DataHub receiver.

The strict evidence-digest retention gate fails; passing behavior-characterization
checks does not resolve that missing capability. This does not imply that DataHub
promised support for an ODAP-specific facet. GMS HTTP handling, authentication,
ingestion, persistence and duplicate-write suppression were not validated.

## Framework Evidence Tools

### Python Tools, Including LlamaIndex

[Pinned package, reference behavior and validation instructions](https://github.com/open-data-agent-platform/odap-gateway/blob/2b8b99774ea9657feb814ef983d9c86cabf58801/integrations/python/README.md)
describe local evidence-verifier tools for FastMCP, LangChain, LangGraph and
LlamaIndex, with separate catalog/telemetry SDK projections. Framework and
catalog extras are checked in separate environments, not as one combined stack.

Opaque references are exact keys in a host-owned registry of local ODAP bundles.
They are not fetched URLs, credentials or proof of an external receipt's
authenticity. Host authorization and independently trusted pins remain necessary.
The checks do not establish foreign-format conformance, live warehouse query
execution, catalog-server delivery or a production pilot.

## Scope

These links make limited compatibility evidence and open gaps inspectable;
they are not a complete ecosystem support matrix or a new software release.
The Five Musts, [Rubric](../RUBRIC.md), historical reports and dated Landscape
scores remain unchanged. The [November review](ecosystem-review-2026-11.md)
retains its original sources and assessment dates.
