# Publishing Checklist

Use this checklist to maintain the existing organizational repository. Do not
create another repository or assume the signed-in account is the publication
target. Authenticate through the official GitHub flow without copying tokens
into commands or changing global credentials.

## GitHub Repository

Canonical repository:

```text
open-data-agent-platform/awesome-odap
```

Recommended description:

```text
Awesome ODAP: tools, research and evidence for the open semantic governance protocol for enterprise AI agents. Explore semantic layers, approvals, audit trails and cost controls.
```

Recommended topics:

```text
open-data-agent-platform
odap
awesome-list
genbi
text-to-sql
semantic-layer
data-governance
lakehouse
ai-agents
analytics
```

Before publishing, verify the account, target and branch, inspect the worktree
and review the exact diff:

```powershell
gh api user --jq .login
gh repo view open-data-agent-platform/awesome-odap --json nameWithOwner,defaultBranchRef,viewerPermission
git status --short --branch
git diff --check
npm ci --ignore-scripts
npm run check
```

Repository URL:

```text
https://github.com/open-data-agent-platform/awesome-odap
```

Use a reviewed feature branch and a draft PR by default. Push only the intended
commits to the explicitly verified organization repository; never force-push to
replace others' work. Direct updates to `main` require maintainer authorization,
a fresh remote-head check and the same successful checks. After publication,
verify the remote commit, rendered links and the **Repository checks** Actions
run. A failed, cancelled or incomplete run is not success.

Keep source publications, test evidence and normative adoption separate:

- Retain historical PDFs, images and scores, adding date/version notices at
  their entry points instead of silently replacing their contents.
- [Rubric v2.0-draft.1](docs/rubric-v2.0-draft.md) is not adopted. A documentation
  merge or passing CI does not enact it or grant a product score.
- Review license/edition boundaries, attribution and unsupported claims before
  listing a resource. Link primary evidence; local tests are not upstream approval.
- Publishing these repository files does not publish articles to third-party
  services or deploy GoogleSQL.com. Those are separate actions and scopes.

## dev.to

Draft:

```text
articles/devto-open-data-agent-platform.md
```

Suggested title:

```text
What Is an Open Data Agent Platform?
```

Suggested tags:

```text
ai, dataengineering, analytics, opensource
```

Publishing notes:

- Keep `published: false` while reviewing.
- Confirm the repository URL is visible before publishing.
- Add the repository URL near the top once it is public.

## Medium

Draft:

```text
articles/medium-open-data-agent-platform.md
```

Suggested title:

```text
Open Data Agent Platform: A Definition for the AI Data Stack
```

Suggested tags:

```text
AI, Data Engineering, Analytics, Semantic Layer, GenBI
```

Publishing notes:

- Use the GitHub repository as the canonical reference.
- Keep the tone category-defining, not vendor-first.
- Add a canonical link to the GitHub README if Medium offers that option.

## HackerNoon

Draft:

```text
articles/hackernoon-open-data-agent-platform.md
```

Suggested title:

```text
Open Data Agent Platform: The Missing Category Between Text-to-SQL and BI
```

Suggested tags:

```text
ai, data-engineering, business-intelligence, text-to-sql, open-data
```

Publishing notes:

- Confirm the repository URL is visible before submitting.
- HackerNoon reviews submitted stories, so this should be framed as an
  explanatory category article rather than a product announcement.
