# ODAP Ecosystem Registry

**ODAP 开放技术生态名录** · [中文说明](#中文说明)

[Browse listings](../README.md#ecosystem-navigation) · [Nominate](https://github.com/open-data-agent-platform/awesome-odap/issues/new?template=registry-listing.md) · [Submit evidence](https://github.com/open-data-agent-platform/awesome-odap/issues/new?template=registry-evidence.md) · [Request a correction](https://github.com/open-data-agent-platform/awesome-odap/issues/new?template=registry-correction.md)

The directory helps readers distinguish **what a tool does** from **what
someone has demonstrated with ODAP**. Listing is free. Competitors, commercial
products and adjacent tools are welcome on equal terms. There is no exchange of
links, stars, sponsorship, membership or favorable assessments for placement.

- The root README is the listing record. The [merged contribution review](history.md)
  explains historical entries and corrections. A legacy listing does not imply
  the project applied or that today's submission disclosures were collected.
- [Accepted evidence](evidence.json) is a separate ledger. An empty array means
  no L2-L5 records have been accepted, not that projects failed. A pending PR,
  draft decision or passing CI has no standing until merged into `main`.
- Labels describe evidence, not product quality, membership, certification,
  regulatory compliance or protocol adoption. They do not change the
  [Five Musts, Rubric](../RUBRIC.md) or historical scores.

## Evidence levels

The table below is in effect. The [draft.2 evidence proposal](../docs/rubric-v2.0-draft.2.md#proposed-registry-evidence-rules)
is open for review only. It does not change current submissions or grant any
listing a higher level. [中文草案](../docs/rubric-v2.0-draft.2.md#中文修订内容)

Each row adds to the previous one. L2-L5 apply only to one **release or commit,
edition and claim**. A different release, hosted edition or deployment does
not inherit the result. Multiple scopes can coexist without a product-wide rank.

| Label | Minimum public evidence | Boundary |
|---|---|---|
| L1 Listed | One relevant, factual [directory entry](../CONTRIBUTING.md#entry-template) with an official source, accepted by a maintainer. | Discovery only. No integration required. |
| L2 Reviewed | A named reviewer documents a versioned claim, primary evidence, limitations, conflicts and a public decision. | Documentation review, not a runtime test. |
| L3 Integrated | Versioned ODAP profile, implementation source and repeatable run with inputs, steps, environment and observed output across the integration boundary. | No blanket compatibility claim. |
| L4 Conformance Tested | A pinned public suite for that profile, expected and actual results for every required case, successful exit, no failures or skips. | Only that suite and scope. Not certification. |
| L5 Independently Verified | A consenting external party reruns the same scope and suite, publishes its own attributable results and discloses affiliations and funding. | Separate from project authors, the original reviewer and control groups; no material conflict. |

A general MCP endpoint is not an ODAP integration. A local adapter demo, a
historical score, a vendor statement or an unsigned claim that tests passed
cannot substitute for the missing steps. If no applicable public suite exists,
stop at L3. Keep negative and inconclusive results in the public review thread.

## Review and corrections

1. **Submitter:** Search for duplicates. Follow the [contribution guide](../CONTRIBUTING.md)
   or use the forms above. Use only public sources and synthetic or public data.
   Never include private logs, credentials or customer material.
2. **Maintainer:** Check the primary source, category, edition, access terms,
   attribution, limits and duplicate entries. Record the decision and reasons
   on the Issue or PR. Ask for revisions when a claim exceeds its source.
   Authors, sponsors and parties with material conflicts must not decide
   their own case. Leave it pending when nobody eligible is available.
3. **Evidence reviewer:** For each higher level compare the actual release,
   case identities and expected outcomes, not just totals. Verify provenance,
   independence and consent manually. Publish the bounded decision before
   a separate evidence PR. No automatic promotion or payment for review.
4. **Corrections:** Link the disputed claim and evidence. For a material
   contradiction, missing proof or failed rerun, suspend the affected label by
   removing the unsupported step and higher steps, or the whole scoped record.
   Correct or remove the listing if its basic source fails. Link the reason in
   the PR, preserving the old decision in Git. Restore only after a fresh review.
   A different eligible reviewer should handle appeals. Scoring challenges
   follow the separate [rubric process](../RUBRIC.md).

## JSON export

With Node.js 22 or newer, run from the repository root:

```sh
npm ci --ignore-scripts
npm run check
npm run --silent registry
```

The last command writes a JSON array to stdout without contacting projects.
Each entry has a name, official URL, categories, README maintainer-affiliation
marker, `listing: "L1"` and a list of scoped evidence records. A repeated entry
in a different category shares one URL; `not-marked` is not proof of independence.
No generated copy of the README needs maintaining.

**For maintainers:** In [evidence.json](evidence.json) use one object per
`url`, `version`, `scope` combination. Include edition and exclusions in
`scope` and `limits`. Use HTTPS for all links. Omit unearned steps entirely.

| Object | Required fields |
|---|---|
| Base | `url` (directory URL), `version`, `scope`, `limits`, `review` |
| `review` | `date` (YYYY-MM-DD), `reviewer`, `affiliation`, `source` (primary link), `decision` (permalink to this repository's Issue/PR comment or review covering all accepted steps) |
| `integration` | `profile` (with revision), `code` and `run` links |
| `conformance` | `suite` and `report` links, integer counts `passed`, `failed`, `skipped` and process `exitCode` |
| `independent` | `verifier`, `affiliation`, `projectAffiliation`, `disclosure` and separate `report` links, same three counts and `exitCode` |

Do not supply a `level` field. The [exporter](../tools/registry.mjs) derives it
from complete steps. Structural checks cannot establish whether a URL works,
a decision is authentic or a reviewer is independent. Human review is required.

## 中文说明

[浏览名录](../README.md#ecosystem-navigation) · [免费申请](https://github.com/open-data-agent-platform/awesome-odap/issues/new?template=registry-listing.md) · [提交证据](https://github.com/open-data-agent-platform/awesome-odap/issues/new?template=registry-evidence.md) · [纠错或撤回](https://github.com/open-data-agent-platform/awesome-odap/issues/new?template=registry-correction.md)

名录向开源项目、商业产品和竞争方案平等开放。无需采用 ODAP、赞助、入会、互链或点星。
历史条目仅列为 **L1 收录**。**L2 证据审阅、L3 完成集成、L4 一致性测试通过、L5 独立复验**
逐级要求公开证据，只针对特定版本、产品形态和用途，不是认证、排名或商业背书。
未提交证据不等于不具备能力。投稿者和利益相关方须披露关系、回避裁决，无合适复核人时保持待审。
发现证据缺失、复跑失败或范围错误，公开记录原因，撤下受影响的等级，复核后才可恢复。
