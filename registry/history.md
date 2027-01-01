# ODAP Ecosystem Registry: retrospective listing review

**2026-12-24 · Editorial review · [Baseline 189e9ac](https://github.com/open-data-agent-platform/awesome-odap/tree/189e9ac9b9c00d02ba2383bbc1fd6b7ac9922b9d)**

[Directory](../README.md#ecosystem-navigation) · [Evidence rules](README.md#evidence-levels) · [Request a correction](https://github.com/open-data-agent-platform/awesome-odap/issues/new?template=registry-correction.md)

At the December 24 review, the GitHub merged-PR list and the README commit
history differed. Three merged threads were available, plus one additional
listing commit referencing #15. See the [subsequent recheck](#third-party-recheck).
This review covers **six historical entries**: five remain listed and one
was removed. It does not cover all older resources.
It preserves the original decisions and records what a reader can check today.
The registry maintainer is affiliated with ODAP and did not run any product,
approve a specification or independently reproduce a claim.

| Contribution | Directory disposition | Submission context |
|---|---|---|
| [#6](https://github.com/open-data-agent-platform/awesome-odap/pull/6) | Retain Speakeasy MCP Gateway at L1 | Submitter disclosed directory outreach for Speakeasy. |
| [#9](https://github.com/open-data-agent-platform/awesome-odap/pull/9) | Retain three context entries at L1; exclude design documents from levels | Maintainer-authored; not vendor submissions or endorsements. |
| [#15 commit](https://github.com/open-data-agent-platform/awesome-odap/commit/489a46379d23d7d1157bc208db47f03be629aecd) | Removed sqlite-graph-memory; no registry level | Discussion unavailable at the December 24 review. Maintainer disclosure subsequently recovered. |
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

Removed on 2026-12-24 from **Vector Memory and Retrieval** and the registry
export. The original repository returned 404 during review. The package
metadata could not establish a publicly accessible source repository, so
the earlier decision to list the package at L1 is superseded.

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

## Third-party recheck

**2026-12-31** · [Directory baseline](https://github.com/open-data-agent-platform/awesome-odap/tree/35c6f4521653cc4efe92fc6a40d1d8a27356136a)
· [Contribution criteria used](https://github.com/open-data-agent-platform/awesome-odap/blob/35c6f4521653cc4efe92fc6a40d1d8a27356136a/CONTRIBUTING.md)

This editorial recheck covers all three merged third-party PRs at that
baseline (four submitted commits). It assesses the contributions, not the
contributors. All three proposed a single README entry, with an official
HTTPS link, no tracking parameters, level badges, score changes or changes
to standards. No duplicate listing was found. These are tools, not domain
datasets. All three authors disclosed a relationship. A disclosure is not
an approval. No formal approving GitHub review was found on these PRs;
historical comments are not retroactive approvals.

| PR and disclosure | Evidence and limits | Directory decision |
|---|---|---|
| [#6](https://github.com/open-data-agent-platform/awesome-odap/pull/6) · hashkader47 · directory outreach for Speakeasy | The initial homepage link was revised. The merged text links to the [MCP Gateway documentation](https://www.speakeasy.com/docs/ai-control-plane/mcp-gateway) and limits identity checks, policy enforcement and call logging to routed traffic. [Service plans](https://www.speakeasy.com/pricing) establish the commercial context. | Retain L1 in Governance, Observability, and Quality. The specific control and its boundary are documented; this is not a paid placement or a claim about other traffic. |
| [#15](https://github.com/open-data-agent-platform/awesome-odap/pull/15) · tonydzi · maintainer self-submission | The PR and [original README](https://github.com/tonydzi/sqlite-graph-memory/blob/86ddba0e56978654928d6cf52662c9d7fecf8dce/README.md) are now readable. The [current upstream snapshot](https://github.com/tonydzi/sqlite-graph-memory/tree/fb5e9b95aa0b410f5310540d0b759ebe81cc46a4) describes local Markdown and link indexing under MIT. Persistent memory is eligible independently of MCP support. The submission did not spell out operating limits. | Remain delisted, no level. The earlier 404 was a dated observation, not a current finding. Restored access corrects the record but does not undo the removal or establish authorization controls. Reconsideration requires fresh review. |
| [#16](https://github.com/open-data-agent-platform/awesome-odap/pull/16) · joannahe · employment at Datus | [Dosi](https://dosi.datus.ai/) documents Apache Ossie models. The [MCP reference](https://dosi.datus.ai/mcp/) distinguishes metric discovery and optional SQL compilation from execution. The [binary distribution](https://github.com/Datus-ai/dosi-dist/blob/cb75c89fddb26322c88e9bf0aac77cc18c05aac7/README.md) identifies Elastic License 2.0. The latter terms and interface limits supplement the original submission. | Retain L1 in Metadata, Catalog, and Semantic Context. No inference of per-user access enforcement, an open-source engine license or verified runtime behavior. |

This review used public documentation and repository checks, not product
execution. It does not reinstate a listing, change evidence levels or
establish conformance, independent verification or certification.
