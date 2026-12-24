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

## Not Accepted

- Pure affiliate links.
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
