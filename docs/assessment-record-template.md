# Assessment Record Template

[Simplified Chinese](assessment-record-template.zh-CN.md)

**Template version: 2.0-draft.1.** This is a blank record for the
[candidate methodology](rubric-v2.0-draft.md), not an assessment or sign-off.
Unfilled fields remain UNSET/NE; do not interpret them as passing evidence.
All tests need an authorized, isolated environment and synthetic or appropriately
approved data. This template does not authorize production access or spending.

## Scope

| Field | Value |
|---|---|
| Record ID and immutable revision | UNSET |
| Rubric version | 2.0-draft.1; not adopted |
| Record state | DRAFT; no accepted score |
| Kind | UNSET: end-to-end or component |
| Named product surface or composition | UNSET |
| Versions, builds and artifact hashes | UNSET |
| Edition, paid add-ons and licensing limits | UNSET |
| Regions and deployment mode | UNSET |
| Assessed configuration and factory defaults | UNSET |
| Engines, sources, formats and operations | UNSET |
| User, agent, delegation and tenant model | UNSET |
| Reachable SQL/API/MCP/A2A/direct paths | UNSET |
| Enforcement ownership for each component | UNSET |
| Exclusions and how access is blocked | UNSET |
| Source cutoff, test date and validity triggers | UNSET |
| Author and conflicts | UNSET |
| Consenting non-author reviewer and conflicts | UNSET; unassigned |
| Review scope, date and artifact | UNSET |

Version/configuration/identity-policy changes require checking whether evidence
is still applicable. Record invalidation triggers; an old passing run is not a
permanent guarantee. A component record must not be promoted into a platform
assessment without testing the full composition.

## Cost Coverage

List **every** database, model, tool and orchestration chargeable domain. Add rows
as needed. Include cache misses, retries, fan-out, cancellation/residual billing,
fixed-capacity allocations and third-party charges where applicable. Do not infer
zero cost from an unavailable invoice or an unpriced engine estimate.

| Domain | Unit, tariff/version or fixed-cost allocation | Estimate/bound and uncertainty | Admission/reservation/settlement control | Evidence |
|---|---|---|---|---|
| UNSET | UNSET | UNKNOWN | UNSET | NE |

- Monetary coverage: **unverified** until all relevant domains are established.
- Resource coverage: UNSET; record units and enforcement limits separately.
- Excluded exposure and approved exception ceilings: UNSET.
- Tested overshoot bound and cancellation limits: UNSET.

## Evidence Card

Repeat this card for each clause/gate and use stable evidence IDs in the matrices.

| Field | Required content |
|---|---|
| Evidence ID; clause/gate IDs | UNSET |
| Exact claim, scope and status | UNSET; distinguish GA/preview/beta/draft |
| Provenance | D, T or R; review vs reproduction stated separately |
| Primary source and immutable reference | URL/commit/version/section, publication and access dates |
| Test environment and procedure | Versions, sanitized config, fixture IDs, commands, preconditions |
| Expected positive result | Exact allowed action, result/cardinality and matching identity/resource |
| Expected negative result | Exact refusal/failure behavior and absence of forbidden side effects |
| Actual observations | UNSET; do not fill from expectation |
| Process completion | Exit status, completed assertions, timeouts/abort/crash status |
| Evidence location, digest and retrieval check | Protected artifact/reference with access/retention policy |
| Contradictions, unsupported cases and residual risk | UNSET |
| Author or consenting reviewer; scope actually checked | UNSET; never infer independent approval |

Do not attach credentials, private model reasoning, unredacted personal data or
unapproved business records. A digest is only an integrity aid; record where the
evidence is retained and whether an authorized reviewer can retrieve it. Clearly
identify deleted/unavailable inputs and the resulting replay limitations.

An abnormal test exit, timeout, zero executed assertions or incomplete log is not
a pass. Classify evidence sufficiency and any demonstrated failure separately.

## Critical Gates

Use PASS / FAIL / NE. PASS requires scoped T evidence with positive and negative
cases; a D-only claim remains NE. Link each contradictory observation as well.

| Gate | State | Positive evidence | Negative evidence | Limitations |
|---|---|---|---|---|
| O-GATE | NE | UNSET | UNSET | UNSET |
| S-GATE | NE | UNSET | UNSET | UNSET |
| G-GATE | NE | UNSET | UNSET | UNSET |
| A-GATE | NE | UNSET | UNSET | UNSET |
| C-GATE | NE | UNSET | UNSET | UNSET |

## Clause Matrix

Use 1 / 3 / 5 / NE, never N/A or zero. Keep all twenty rows. Evidence labels are
not points; link the card rather than using a vendor announcement as test output.

| Clause | Proposed score | Evidence cards | Reason and limitations |
|---|---|---|---|
| O1.1 | NE | UNSET | UNSET |
| O1.2 | NE | UNSET | UNSET |
| O1.3 | NE | UNSET | UNSET |
| O1.4 | NE | UNSET | UNSET |
| S2.1 | NE | UNSET | UNSET |
| S2.2 | NE | UNSET | UNSET |
| S2.3 | NE | UNSET | UNSET |
| S2.4 | NE | UNSET | UNSET |
| G3.1 | NE | UNSET | UNSET |
| G3.2 | NE | UNSET | UNSET |
| G3.3 | NE | UNSET | UNSET |
| G3.4 | NE | UNSET | UNSET |
| A4.1 | NE | UNSET | UNSET |
| A4.2 | NE | UNSET | UNSET |
| A4.3 | NE | UNSET | UNSET |
| A4.4 | NE | UNSET | UNSET |
| C5.1 | NE | UNSET | UNSET |
| C5.2 | NE | UNSET | UNSET |
| C5.3 | NE | UNSET | UNSET |
| C5.4 | NE | UNSET | UNSET |

## Outcome and Review

| Field | Initial state |
|---|---|
| Numeric coverage | 0/20 |
| Known gate states | 0/5 |
| Exact dimension means | Unavailable |
| Total | Unavailable |
| Candidate calculation | INCOMPLETE; no qualification |
| Independent reproduction | Not established |
| Adoption of this rubric | Not adopted |
| Accepted assessment decision | None |
| Changes from prior record | UNSET; keep old records and version |

The [reference calculator](../tools/rubric-v2.mjs) checks arithmetic and state
handling only. An entered PASS is not authenticated evidence. Publish author
findings, objections and the actual reviewer decision separately. Never turn an
unassigned reviewer, an elapsed response deadline or a successful local test into
an accepted public score. Different rubric versions are not a like-for-like trend.
