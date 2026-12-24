# ODAP Ecosystem Registry: retrospective listing review

**2026-12-24 · Editorial review · [Baseline 189e9ac](https://github.com/open-data-agent-platform/awesome-odap/tree/189e9ac9b9c00d02ba2383bbc1fd6b7ac9922b9d)**

[Directory](../README.md#ecosystem-navigation) · [Evidence rules](README.md#evidence-levels) · [Request a correction](https://github.com/open-data-agent-platform/awesome-odap/issues/new?template=registry-correction.md)

The GitHub merged-PR list and the README commit history differ. Three merged
threads were available, plus one additional listing commit referencing #15.
This review covers their **six directory entries**, not all older resources.
It preserves the original decisions and records what a reader can check today.
The registry maintainer is affiliated with ODAP and did not run any product,
approve a specification or independently reproduce a claim.

| Contribution | Directory disposition | Submission context |
|---|---|---|
| [#6](https://github.com/open-data-agent-platform/awesome-odap/pull/6) | Retain Speakeasy MCP Gateway at L1 | Submitter disclosed directory outreach for Speakeasy. |
| [#9](https://github.com/open-data-agent-platform/awesome-odap/pull/9) | Retain three context entries at L1; exclude design documents from levels | Maintainer-authored; not vendor submissions or endorsements. |
| [#15 commit](https://github.com/open-data-agent-platform/awesome-odap/commit/489a46379d23d7d1157bc208db47f03be629aecd) | Correct the sqlite-graph-memory link and limit the description; L1 | PR discussion unavailable. Submitter affiliation is unknown. |
| [#16](https://github.com/open-data-agent-platform/awesome-odap/pull/16) | Retain DOSI at L1 | Submitter disclosed employment at Datus. |

## Speakeasy MCP Gateway

[Merge](https://github.com/open-data-agent-platform/awesome-odap/commit/3f14c7d516ffcc425e6a279f0881f849305c4d82)
and [original review](https://github.com/open-data-agent-platform/awesome-odap/pull/6#issuecomment-7647243956).
The [gateway documentation](https://www.speakeasy.com/docs/ai-control-plane/mcp-gateway)
and [service plans](https://www.speakeasy.com/pricing) support listing a
commercial control point for identity, policies and tool-call records in
**Governance, Observability, and Quality**. This describes calls routed through
the service, not all warehouse access or an integration with ODAP Gateway.

## Context entries and optional proposals

[Merge](https://github.com/open-data-agent-platform/awesome-odap/commit/50703ad1ccc64f56c85d401ddfd1bc64454b9831).
Keep the three entries in **Metadata, Catalog, and Semantic Context**:

- [NVIDIA Auto Ontology](https://github.com/NVIDIA/auto-ontology/tree/70e75e5b3ea1ee206a9c6e32518574e14f301016)
  generates ontology candidates. That does not approve a semantic release.
- [Databricks metric views](https://docs.databricks.com/gcp/en/uc-semantics/metric-views/yaml-reference)
  describe metrics in YAML and support assisted authoring.
- [Snowflake semantic views](https://docs.snowflake.com/en/user-guide/views-semantic/best-practices-modeling)
  support Cortex Agents; [assisted generation](https://docs.snowflake.com/en/user-guide/views-semantic/autopilot)
  does not show that a generated definition was reviewed.

The [design proposals](../docs/design-proposals.md) remain proposals. Their
inclusion in the same PR supplies no adoption or integration evidence.

## sqlite-graph-memory

The [listing diff](https://github.com/open-data-agent-platform/awesome-odap/commit/489a46379d23d7d1157bc208db47f03be629aecd)
establishes the earlier entry. GitHub returned 404 for PR #15 and the original
repository on the review date. No inference about the reason or original
disclosures follows. [PyPI release metadata](https://pypi.org/pypi/sqlite-graph-memory/0.3.12/json)
identifies the original repository and MCP name. The MIT classifier is package
metadata, not a license audit. Use the [package page](https://pypi.org/project/sqlite-graph-memory/)
in **Vector Memory and Retrieval**, limit the claim to local note indexing and
link traversal, and drop the single-file assumption. Restore a source link
only after its public provenance is confirmed.

## DOSI

[Merge](https://github.com/open-data-agent-platform/awesome-odap/commit/189e9ac9b9c00d02ba2383bbc1fd6b7ac9922b9d)
and [original review](https://github.com/open-data-agent-platform/awesome-odap/pull/16#issuecomment-7837747339).
The [Datus documentation](https://dosi.datus.ai/) and
[MCP reference](https://dosi.datus.ai/mcp/) describe Apache Ossie models,
metric discovery and compilation to SQL. Keep this in **Metadata, Catalog, and
Semantic Context**. No demo was run and no runtime authorization was assessed.

Open requests are not listings. [#12](https://github.com/open-data-agent-platform/awesome-odap/pull/12#issuecomment-6914526052)
closed as a duplicate of [#11](https://github.com/open-data-agent-platform/awesome-odap/pull/11);
neither was counted as a historical merge.
