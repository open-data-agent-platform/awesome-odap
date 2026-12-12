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

## Style

- Use neutral descriptions.
- Prefer official websites, docs, or repositories.
- Avoid superlatives unless the project itself uses them and the wording is
  attributed.
- Include competitors and adjacent tools. The list is meant to map the field,
  not promote a single vendor.
- Keep entries alphabetized inside each section when possible.

## Entry Template

```markdown
- [Project Name](https://example.com/) - Neutral one-sentence description.
```

## Not Accepted

- Pure affiliate links.
- Unverifiable claims.
- Duplicate entries.
- Products unrelated to data, analytics, agents, semantics, or governance.

## Assessment and Normative Changes

Keep ecosystem-list edits separate from score changes and normative adoption.
Use the [assessment record template](docs/assessment-record-template.md) for
clause-level evidence and disclose authorship, review scope and conflicts.
Unknown or unavailable evidence is not proof that a capability is absent.

[Rubric v2.0-draft.1](docs/rubric-v2.0-draft.md) is open for review, not an adopted
standard. Publishing or merging draft documentation is not adoption. Do not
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
