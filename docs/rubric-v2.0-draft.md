# ODAP Rubric v2.0-draft.1

[Simplified Chinese](rubric-v2.0-draft.zh-CN.md)

- **Date:** 2026-12-12
- **Status:** Public review draft; NOT ADOPTED
- **Scope:** Assessment methodology; the Five Musts are retained

## Status and Compatibility

This candidate proposes breaking changes to qualification, scoring and evidence
handling. It is not a minor wording update. [Rubric v1.0](../RUBRIC.md) remains the
published baseline, with an editorial limitations notice. Its
[original text](https://github.com/open-data-agent-platform/awesome-odap/blob/d0b975be23764073e6f0abb073c1a58bcda930a6/RUBRIC.md)
and the [July Landscape](landscape.md) remain historical records.

Publishing this draft, passing its synthetic tests or merging a documentation PR
does not adopt it, qualify a product, certify a deployment or change a score.
The same requirements apply to maintainer-affiliated ODAP Gateway. A candidate
must not be tailored or waived to make that implementation pass.

The [assessment template](assessment-record-template.md) and
[reassessment register](reassessment-2026-12.md) accompany this candidate.
Clause IDs remain recognizable for cross-reference, but the anchors change;
old clause scores cannot be copied into a v2 assessment without new review.

## Priority and Disposition

| Priority | Issue | Proposed revision |
|---|---|---|
| P0 | Critical failures can be averaged away | Five separate control gates; any known failure blocks the candidate criteria |
| P0 | Rounding can manufacture full marks | Exact means for decisions and totals; 25 requires all twenty clauses to be 5 |
| P0 | Missing evidence is confused with missing capability | Explicit NE; incomplete coverage has no total or positive outcome |
| P0 | Memory is simultaneously required and optional | Definition corrected to match the existing optional architecture enhancement |
| P1 | Product, edition and test scope are unclear | Immutable assessment scope and per-clause evidence records |
| P1 | Permissions can change after planning or approval | Identity/resource binding, fresh execution checks and revocation tests |
| P1 | Replay and explanation can disclose data or cause actions | Verifiable explanations, minimized evidence and safe offline reconstruction |
| P1 | Engine-specific dry runs and partial spend controls are overgeneralized | Engine-specific bounds; monetary and resource coverage reported separately |
| P2 | Anchors favor UI, storage or model shape over outcomes | Equivalent controls and read-only profiles are assessable without feature-count bonuses |
| P2 | Historical comparisons lack a migration boundary | New assessment records, public review and no retroactive score replacement |

## Five Musts: Proposed Interpretive Notes

The [manifesto](https://googlesql.com/odap/manifesto) is not edited by this draft.
These proposed notes require review alongside the scoring changes.

| Must | Interpretation for this candidate |
|---|---|
| Open | Documented interoperable access and usable exports; neither zero price nor an open-source license for every component is required. Supported heterogeneous-source and open-format boundaries must be explicit. |
| Semantic | Equal definitions, versions, data snapshots and authorized context should give equivalent business logic. Different tenant permissions, time windows or row filters may legitimately produce different results. |
| Governed | A logical, non-bypassable control boundary can span multiple services. Bind the user, agent/workload, delegation, tenant, resource and action; do not equate a role name or protocol connection with authorization. |
| Auditable | Retain attributable, verifiable decision and execution evidence. This means sources, assumptions, plans, SQL and validation results, not hidden model chain-of-thought or unredacted secrets. |
| Cost-controlled | Bound in-scope spending before dispatch, across database, model and tool calls. A resource ceiling is not automatically a monetary ceiling; unknown price/exposure is not zero. |

Persistent memory remains optional. If used, its provenance, retention,
approval and tenant-access controls become part of the declared execution path.

## Assessment Scope and Evidence

An assessment identifies one product surface or named composition of components,
exact versions/builds, edition/add-ons, regions, deployment mode, configuration,
engines, identity providers and allowed action classes. Enumerate all reachable
interfaces in that deployment, including SQL, APIs, MCP, A2A and direct credentials.
Record what is excluded, why, and how excluded access is blocked. Do not cherry-pick
one safe demonstration and apply its outcome to the entire platform.

An **end-to-end** assessment covers the full claimed agent-to-data path. A
**component** assessment documents capabilities and gaps; a catalog, framework,
adapter or database alone does not receive end-to-end qualification. A composed
assessment names every dependency and who enforces each control.

Each clause and gate records the claim, applicable scope, source version/date,
expected and observed behavior, test steps, artifacts/digests, limitations,
author, reviewer, conflicts and review date. Preserve contradictory evidence.

Evidence labels are provenance, not bonus points:

- **D: Documented.** Upstream documentation or vendor demonstration, with exact
  edition and feature maturity. It supports a claim, not verified enforcement.
- **T: Tested.** Reproducible author-run checks against the recorded scope, with
  positive and negative cases. Identify synthetic data and environment differences.
- **R: Reviewed/reproduced.** A named consenting reviewer records what they
  inspected or reran, their result and conflicts. Do not call an author self-check
  independent, or infer reproduction from a document review alone.

Numeric clause scores may be proposed from D or T evidence if limitations are
visible. A gate PASS requires T evidence in the assessed scope. An accepted
assessment additionally requires a disclosed, non-author review; independent
acceptance may be claimed only for the scope actually independently verified.
Current negative evidence takes precedence over a generic positive announcement.

NE means **not established**: missing, stale, contradictory, inaccessible or
insufficient evidence. It does not mean absent. There is no scored N/A: retain
twenty clauses and explain how a read-only or restricted profile meets their
outcomes. A clause that cannot be assessed stays NE; do not shrink denominators.

## Critical Control Gates

Gate states are PASS, FAIL or NE. FAIL means a demonstrated critical violation;
NE is unresolved evidence. Every gate needs positive and negative test evidence.
Unsupported features must be refused predictably, not silently executed outside
the recorded scope. A bounded profile must be labeled as such.

| Gate | Required outcome and minimum counterchecks |
|---|---|
| O-GATE | Demonstrate authorized third-party access and portable semantic/policy/audit exports for the claimed heterogeneous-source/open-format scope. Check identifiers, versions, policy meaning and evidence integrity survive export/import or documented consumer validation; a file download alone is insufficient. |
| S-GATE | Bind metric/entity definitions, owner-approved versions and authorized context to the plan and result. Reproduce a known answer and reject or clarify ambiguous/unknown definitions, stale versions and a cross-tenant semantic substitution. |
| G-GATE | Authenticate user/agent delegation and bind tenant, resource, action and parameters at the enforcement boundary. Revalidate relevant current permissions before dispatch, bind approvals to the approved scope and reject expired/revoked approvals, changed plans, replayed action grants and alternate-interface bypass. |
| A-GATE | Correlate generated plans, estimates, approvals/denials, dispatch, failures/cancellation and outcome evidence with attributable identities. Verify retained records and exports for completeness and tamper detection. If the required pre-dispatch durable decision record cannot be written, deny dispatch; subsequent evidence failures must be detected and reported, not labeled a successful complete audit. |
| C-GATE | Inventory all in-scope chargeable domains and enforce budget admission before dispatch. Test atomic reservations under concurrency, retries, fan-out, exception approvals, cancellation and settlement. A control over model tokens alone does not cover SQL spend; unknown monetary exposure cannot pass a monetary-cost claim. |

For each gate, document the threat and failure model and the tested limits.
A caller-controlled tenant string, an owner-role check without resource binding,
or an approval token for a different query does not demonstrate G-GATE.
A test that accepts zero successful authorized operations does not establish
positive behavior: check both the expected successful action and the forbidden
action, including exact result/cardinality where relevant.

## Maturity Anchors

Each clause is 1, 3, 5 or NE. A score is not a gate result:

- **1:** evidence shows the outcome absent or materially ineffective in scope.
- **3:** partial or conditional outcome, manual steps or incomplete coverage.
- **5:** repeatable outcome enforced throughout the recorded scope, with verifiable
  evidence. Record factory defaults separately from assessed configuration;
  equivalent controls may span services. A switch an agent can bypass is not 5.
- **NE:** no defensible determination. Never substitute 1 or 0 for uncertainty.

### Open

| Clause | Outcome | 1 | 3 | 5 |
|---|---|---|---|---|
| O1.1 | Open-format interoperability | Required open data cannot be consumed | A declared format works with documented fidelity/coverage gaps | Claimed open-format operations preserve schema, types and snapshot meaning in tested workflows; read-only scope may be strong without write privileges |
| O1.2 | Heterogeneous-source connectivity | Claimed heterogeneous path is absent | Multiple sources work with coverage or control gaps | Declared cross-source paths preserve identities, types, semantics and controls; no bonus merely for connector count |
| O1.3 | Exit and portability | Required definitions/policies/evidence cannot be exported | Some artifacts export but meaning, references or retention are incomplete | Versioned exports preserve semantics, policy meaning and audit integrity with consumer validation and explicit unresolved dependencies |
| O1.4 | Third-party interoperability | Access needs an unavailable proprietary-only client | Documented API exists but compatibility or identity behavior is incomplete | Independently implementable documented interfaces with version/negotiation and authentication interoperability tests; protocol names alone earn no score |

### Semantic

| Clause | Outcome | 1 | 3 | 5 |
|---|---|---|---|---|
| S2.1 | Owned, reviewed definitions | Definitions lack owner/control | Ownership or review/versioning is partial | Owners approve versioned definitions through an auditable workflow; UI, reviewed YAML and code-based workflows are equally eligible |
| S2.2 | Equivalent contextual resolution | Same authorized context resolves inconsistently | Consistency is demonstrated only for part of the scope | Reproducible equivalent logic across declared consumers with definition/version/context binding; authorized row filters may differ |
| S2.3 | Context and ambiguity | Missing context is silently guessed | Assumptions or disambiguation are incomplete | Time, entity, units, dimensions and policy assumptions are explicit; unknown/ambiguous meaning triggers clarification or safe refusal |
| S2.4 | Model correctness and evolution | Unsupported shapes or changes silently corrupt meaning | Supported shapes work with untested limitations | Declared relational/nested shapes, NULLs, units, joins and aggregation have discriminating regression tests; unsupported cases are refused and version changes reviewed |

### Governed

| Clause | Outcome | 1 | 3 | 5 |
|---|---|---|---|---|
| G3.1 | Bound identity and fresh authorization | Wrong principal/resource may execute | Context filtering or execution checks cover only part of the path | Authorized context access plus fresh execution checks bind user, agent, delegation, tenant and resource; revocation/TOCTOU tests pass, including backend enforcement |
| G3.2 | Scoped approval | Sensitive actions lack required approval | Approval is optional or insufficiently bound | Risk-based approval binds identity, plan/parameters, semantic/policy versions, budget scope and expiry; relevant changes invalidate it and action-grant replay is controlled |
| G3.3 | Non-bypassable execution controls | Generate-and-run bypasses controls | Validation exists but an in-scope route bypasses it | All dispatch paths enforce validation/admission, regardless of process count; direct credentials and alternate protocols cannot bypass policy |
| G3.4 | Risk-based preflight | Risky actions lack required checks | Checks or isolation are manual/incomplete | Appropriate static checks, engine planning, sandboxing or equivalent isolation run for declared risk classes; no unsafe execution is mislabeled a dry run |

G3.1 does not require making a language model incapable of drafting forbidden
object names. It requires controlling exposed context and actual data/tool access.
Backend row-level security may be an enforcement component when its configuration
and all reachable execution paths are included in the assessment.

### Auditable

| Clause | Outcome | 1 | 3 | 5 |
|---|---|---|---|---|
| A4.1 | Attributable generation/execution chain | Essential links are absent | Some prompt/context/identity/plan/outcome links exist | Correlated versioned evidence joins the chain, with durable storage and verifiable integrity; sensitive content is minimized or access-controlled |
| A4.2 | Governance decision completeness | Decisions lack attributable records | Only some outcomes are recorded | Approvals, denials, changes, failures and cancellations have actors, time, reason codes and retention verification; audit failures are visible |
| A4.3 | Verifiable answer explanation | No support for checking the answer | SQL or sources available only partially | Sources, applied definitions, assumptions, plan/SQL and validation outcomes are available by default; confidence is calibrated if supplied, not an unvalidated mandatory number |
| A4.4 | Safe decision reconstruction | Historical decisions cannot be reconstructed | Reconstruction requires undocumented/manual steps | A versioned evidence bundle supports authorized offline reconstruction, integrity checking and declared reproducibility limits without automatically repeating side effects |

Do not require storage of secrets, unredacted personal data or private model
reasoning. Use redaction, scoped references, access controls and digests with
documented retention/deletion behavior. A digest is neither the underlying evidence
nor proof that it has been retained. A live rerun is a new action requiring current
authorization, a new budget admission and any required approvals. If source data
has changed or been deleted, distinguish reconstructing a decision from reproducing
its original result; state the limitation rather than claiming exact replay.

### Cost-Controlled

| Clause | Outcome | 1 | 3 | 5 |
|---|---|---|---|---|
| C5.1 | Pre-dispatch cost/resource bounds | No usable estimate or bound | Only some engines/domains are bounded or uncertainty is unexplained | Every in-scope action has an engine-appropriate estimate/bound with units, assumptions, tariff/version or resource mapping and explicit uncertainty |
| C5.2 | Budget admission and settlement | Costs are only reported after execution | Alerts or controls leave concurrency/retry/exception gaps | Atomic budget reservations/admission cover fan-out and retries, with bounded exceptions and reconciliation; tested overshoot limits are disclosed |
| C5.3 | Complete attribution | Only account totals, with untracked domains | User/action attribution is incomplete | User, agent, tenant and operation correlation covers database/model/tool spend, estimates and actuals, including retries, cancellation and residual charges |
| C5.4 | Safe cost optimization | Recommended cheaper changes corrupt meaning | Static hints or estimates without adequate equivalence evidence | Version-bound, equivalence-checked alternatives show assumptions and savings; absent safe alternatives, an evidenced refusal or no-change decision is valid |

Native dry run is one method, not a universal engine requirement. Plan/statistics
estimates, conservative tariff-based upper bounds and enforceable resource caps
may be relevant, but do not claim an engine provides guarantees it lacks. Track
monetary coverage separately from resource coverage. For fixed-capacity services,
document the allocation/account budget and excluded marginal costs. If a chargeable
domain's monetary exposure remains unknown, monetary coverage is unverified;
the end-to-end candidate criteria cannot be met by relabeling it resource-only.

## Calculation and Candidate Outcome

There are exactly twenty clauses, four per dimension, and five gates.

1. Compute each complete dimension as the arithmetic mean of its four numeric
   scores. **Do not round for thresholds, totals or qualification.**
2. Total is the sum of the five exact means, maximum 25. If any clause is NE,
   total is null/unavailable; report coverage instead. Do not drop NE clauses.
3. Any gate FAIL produces **BLOCKED**, even if other evidence is missing or the
   arithmetic total is high.
4. With no known gate failure, component assessments are **CAPABILITY_ONLY**.
   They never meet end-to-end candidate criteria.
5. An end-to-end record with any clause/gate NE or unverified monetary coverage
   is **INCOMPLETE**. Otherwise, any dimension below 3 is **BELOW_THRESHOLD**.
6. Only a complete end-to-end record with every gate PASS, verified monetary
   coverage and every exact dimension mean at least 3 is **CRITERIA_MET**.

CRITERIA_MET is a candidate-method calculation, **not current ODAP qualification,
certification, independent review or production acceptance**. The reference
calculator validates arithmetic/state handling only; it cannot authenticate
evidence or determine whether a claimed gate PASS is truthful.

| Synthetic example | Candidate result |
|---|---|
| C scores 5,1,5,5; C-GATE FAIL | C mean 4, but BLOCKED; other strengths cannot compensate |
| Each dimension 5,5,5,3 | Each mean 4.5, total 22.5, never 25 |
| One dimension 1,1,3,5 | Mean 2.5; cannot round up to the threshold |
| One clause NE, other clauses known | Total unavailable and incomplete coverage |
| All clauses 5, but one gate NE | Arithmetic 25 may be displayed with INCOMPLETE; it confers no qualification |
| All gates/clauses known, monetary exposure unknown | INCOMPLETE, even with resource caps |
| All candidate checks pass for a component | CAPABILITY_ONLY, not end-to-end qualification |

Run `node --test tests/rubric-v2.test.mjs tests/rubric-docs.test.mjs` from the
repository root. [Reference calculator](../tools/rubric-v2.mjs) and
[synthetic tests](../tests/rubric-v2.test.mjs) are not vendor assessments.

## Review, Adoption and Migration

- Submit clause-specific comments with evidence and counterexamples. Record
  reviewer consent, affiliation and conflicts. No reviewer is assigned by this draft.
- Resolve open objections and document a community consensus/adoption decision,
  approved version, change rationale and effective date before replacing v1.0.
  There is no automatic approval deadline; a maintainer merge is not consensus.
- Changes to the Five Musts themselves still require the existing major-version
  community process. These notes and v2 anchors are proposals until adopted.
- Publish each reassessment separately with its rubric version, exact scope,
  sources, author, non-author review and accepted/disputed findings. Preserve old
  evidence and scores; do not compare unlike versions as a numeric trend.
- A documented legacy claim may be corrected through the existing v1.0 challenge
  process without pretending v2 is already active. Public list updates and new
  vendor announcements do not grant points automatically.
- After adoption, coordinate README, definition, assessment records, reports and
  the separately maintained manifesto/site. Do not silently rewrite historical
  PDFs, images, adoption resolutions or Gateway clause mappings.
