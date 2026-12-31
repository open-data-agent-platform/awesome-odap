# Contributing to Awesome ODAP

Thanks for helping map the Open Data Agent Platform landscape.

## Inclusion Criteria

A project, paper, product, or standard can be included if it supports at least
one ODAP layer:

- universal data access
- open table formats
- semantic layers or metric governance
- natural-language analytics
- text-to-SQL
- multi-agent orchestration
- persistent memory
- observability, lineage, quality, audit, policy, or cost controls

Use [Domain Data Services](README.md#domain-data-services) for a specialized
dataset or lookup service, even if accessed via MCP. Include a public source,
coverage, access terms, refresh policy and known limitations in the submission.
Keep reports and standard proposals separate from project listings.

Listing is free. Sponsorship, membership, ODAP adoption, backlinks and stars
are neither required nor rewarded. The same criteria apply to affiliated
projects. See the [ODAP Ecosystem Registry](registry/README.md).

## Review priorities

Issues and pull requests are open. You can [nominate a project](https://github.com/open-data-agent-platform/awesome-odap/issues/new?template=registry-listing.md)
or open a listing PR directly. Use one thread per proposal. Corrections,
evidence submissions, score challenges and methodology discussions have
separate [templates](https://github.com/open-data-agent-platform/awesome-odap/issues/new/choose).

Priority changes the order of review, **never the evidence required**.
Commercial, open-source and competing products face the same technical
standard. The examples below do not replace the eligible layers above.

| Proposal | Review order | What the source should show |
|---|---|---|
| AI agent governance | Priority | A concrete decision, control or review step for an agent |
| AI security and permissions | Priority | Where access is checked, restricted or revoked |
| Audit, evidence and observability | Priority | What is recorded and what that record can establish |
| MCP and A2A tools | Regular | A specific data or governance task, not just protocol support |
| Data governance and semantic layers | Regular | How definitions, policies or lineage affect a data task |
| General chat tools | Conditional | A documented capability in an eligible layer beyond chat itself |
| Promotional submissions | Restricted | Only factual, independently checkable descriptions; no advertisements or paid placement |
| Unrelated projects | Decline | Explain the missing connection to an eligible layer |

## Style

- Use neutral descriptions.
- Prefer official websites, docs, or repositories.
- Avoid superlatives unless the project itself uses them and the wording is
  attributed.
- Include competitors and adjacent tools. The list is meant to map the field,
  not promote a single vendor.
- Keep entries alphabetized inside each section when possible.

## Entry Template

Check for an existing entry or PR first. For L1, edit only the appropriate
directory section in the root README. Use one official HTTPS link, preferably
human-readable documentation. Do not add tracking parameters or level badges.

```markdown
- [Project Name](https://example.com/) - Neutral one-sentence description.
```

In the PR body, identify the category, concrete data task, official source for
the claim, edition, license or commercial terms (or unknown), limitations and
your relationship to the project (including none). No separate Issue is
required. Existing submissions can supply missing details in comments.

For L2-L5, use the [evidence process](registry/README.md#evidence-levels) in
a separate request. Applicants cannot award themselves a level.

## How maintainers review PRs

1. Check scope, category and duplicates. Open the primary source and match
   the claim to the documented edition and limitations. Ask for missing
   evidence in the same thread. Give a reason for declining a submission
   and explain what could change the decision.
2. Disclose relevant relationships. Self-nominations are welcome, but
   anyone with a conflict must recuse themselves from the decision.
3. Require all applicable checks to pass, resolve blocking comments and
   obtain at least one qualified human maintainer's approval of the current
   head commit. The author and last pusher cannot supply that approval.
   New commits require fresh review. If no eligible reviewer is available,
   keep the PR pending. Neither an automated review nor CI is approval.
4. **Merge manually. Do not enable auto-merge for any PR in this repository.**
   A listing is not endorsement, integration, conformance or certification.

Recheck older listings against the same evidence standard. A previous merge
is not evidence. Withdraw only the unsupported claim or level if the basic
listing still holds. If the listing itself cannot be substantiated, remove
it through a reviewed PR and preserve the [correction history](registry/history.md).
Reinstatement requires a fresh decision. Missing evidence is not proof of
missing capability.

## Not Accepted

- Pure advertising, affiliate links and paid placement.
- Unverifiable claims.
- Duplicate entries.
- Products unrelated to data, analytics, agents, semantics, or governance.

## Assessment and Normative Changes

Keep ecosystem-list edits separate from score changes and normative adoption.

- To correct a historical score, [read the audit](docs/score-review-2026-12.md)
  and [challenge a v1.0 clause](https://github.com/open-data-agent-platform/awesome-odap/issues/new?template=score-challenge.md).
  Do not use a v2 score sheet to reconstruct a v1.0 result.
- To change the proposed Five Musts, Rubric or registry rules, [read draft.2](docs/rubric-v2.0-draft.2.md)
  and [submit a counterexample or amendment](https://github.com/open-data-agent-platform/awesome-odap/issues/new?template=methodology-review.md).
  For a candidate evaluation, use the [draft.1 record](docs/assessment-record-template.md)
  and [draft.2 supplement](docs/rubric-v2.0-draft.2.md#assessment-supplement).
  Disclose authorship, review scope and conflicts. Unknown or unavailable
  evidence is not proof that a capability is absent.

Publishing or merging draft documentation is not adoption. Do not
rewrite historical scores, claim certification, assign reviewers without consent
or infer upstream endorsement from a local test. The existing v1.0 challenge
process remains available; its 14-day response commitment is not automatic
approval or a completed independent review.

Run all repository checks with Node.js 22 or later:

```sh
npm ci --ignore-scripts
npm run check
git diff --check
```

The [Repository checks workflow](.github/workflows/checks.yml) runs on pull
requests and pushes to `main`, with read-only permissions and no publishing or
deployment step. It runs the synthetic rubric tests, historical-content hashes,
and Markdown/HTML local file and heading-link checks. External URLs are checked
for syntax only, not fetched; availability, product claims and licenses still
need human source review. Passing CI is not evidence of normative adoption,
vendor conformance or independent acceptance. The workflow is not a branch
protection rule or a substitute for maintainer review.

The original dependency-free rubric checks remain available as
`node --test tests/rubric-v2.test.mjs tests/rubric-docs.test.mjs`.
