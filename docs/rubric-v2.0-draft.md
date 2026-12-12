# ODAP Rubric v2.0-draft.1 / ODAP 评分细则修订候选

- **Date / 日期:** 2026-12-12
- **Status / 状态:** Public review draft; NOT ADOPTED / 公开评审草案，尚未生效
- **Scope / 范围:** Assessment methodology; the Five Musts are retained / 评估方法修订，保留五个必须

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

---

## 中文：状态与五个必须

本候选版本改变资格判定、算法和证据规则，按 **v2.0-draft.1** 公示，不作为
v1.0 的静默小版本替换。v1.0 已发布基线、历史评分和五个必须保持原记录。
合并草案、通过本地测试或维护者认可都不等于社区采纳、独立认证或生产验收；
ODAP Gateway 同样适用，不得为关联项目降低门槛。

| 原则 | 候选解释 |
|---|---|
| 开放 | 要求可实现的互操作接口和有用的导出，不要求所有组件免费或开源；声明异构源与开放格式的支持边界。 |
| 语义化 | 在相同定义、版本、数据快照和授权上下文下保持业务逻辑等价；不同租户、时间窗、行权限可以产生不同结果。 |
| 受治理 | 统一的是不可绕过的逻辑控制边界，可以跨多个服务；绑定用户、代理、委托、租户、资源与动作。 |
| 可审计 | 保留可归因、可验证的来源、计划、SQL、审批和执行证据，不要求暴露模型内部思维或未脱敏秘密。 |
| 成本可控 | 执行前限制数据库、模型与工具的支出；资源上限不自动等于金额上限，未知费用不能当作零。 |

持久记忆是可选增强，不是第六个准入条件；使用时仍须纳入来源、审批、保留和隔离控制。

## 中文：范围与证据规则

每份记录必须固定产品/组合、版本、套餐与附加项、地域、部署、配置、引擎、身份系统、
动作类别及可达接口；说明排除项及阻断方式，不得将单个安全演示推广为全平台结论。
端到端评估覆盖完整代理到数据的执行路径；组件评估只产生能力描述，不产生端到端资格。

逐条记录主张、证据日期/版本、预期与实际行为、复现步骤、证据位置/摘要、限制、作者、
复核人及利益冲突。证据等级是来源说明，不是加分项：D 为文档或厂商演示，T 为可复现
作者测试，R 为具名复核/复现并说明具体范围。作者自查不是独立签核，文档审阅不是实测。
门槛 PASS 必须有本范围的 T 证据；正式接受的评估还须有披露身份与利益冲突的非作者复核。
新的反例优先于一般性的正面公告。只有实际独立验证的范围才能声称独立验收。

NE 表示证据未建立，包括缺失、过期、矛盾或不足，不等于能力不存在。
不设可缩小分母的 N/A；固定二十条，受限或只读能力按其声明范围证明相应结果。
分数 1=已证明缺失/失效，3=部分/有条件/手工/覆盖不足，5=在记录范围内可重复且强制，
NE=无法确定。记录出厂默认和实测配置的区别；代理可绕过的开关不能算 5 分。

## 中文：关键控制门槛

| 门槛 | 必须证明的结果与反例 |
|---|---|
| O-GATE | 本范围内授权第三方可访问，语义/策略/审计可移植；验证标识、版本、策略含义与证据完整性，不只检查能下载文件。 |
| S-GATE | 定义、所有者批准的版本及授权上下文绑定到计划与结果；验证正确答案并拒绝或澄清未知含义、旧版本、跨租户语义替换。 |
| G-GATE | 绑定用户/代理委托、租户、资源、动作、参数；执行前复查权限，拒绝过期/撤销审批、变更计划、授权重放和旁路接口。 |
| A-GATE | 生成、估算、审批/拒绝、派发、失败/取消和结果证据可关联、可归因，能够验证保留并检测篡改；必要的执行前持久决策记录写入失败时拒绝执行，后续证据失败不能伪称完整审计。 |
| C-GATE | 列全收费域，执行前准入；测试并发原子预留、重试、扇出、例外审批、取消和结算。仅限制 token 不覆盖 SQL 费用，未知金额暴露不能通过金额成本主张。 |

门槛状态为 PASS/FAIL/NE。必须有正反例、威胁模型与范围限制；已知违规为 FAIL，证据
不足为 NE。仅检查 owner 角色或调用者传入的 tenant 不足以证明授权；只断言“至多一次”
而允许合法动作零次发生，也不能证明正常路径。必须核验预期成功与预期拒绝的确切行为。

## 中文：二十条成熟度锚点

下表与英文条款对应，不形成另一套计分规则。发现语言歧义应公开记录并澄清，不能选择
较宽松译文给分。

| 条款 | 1 分 | 3 分 | 5 分 |
|---|---|---|---|
| O1.1 | 不能读取所需开放数据 | 已声明格式存在保真或覆盖缺口 | 本范围开放格式操作的结构、类型、快照语义经验证；只读范围无需增加写权限才能得高分 |
| O1.2 | 声称的异构路径不存在 | 多源支持有覆盖或控制缺口 | 声明的跨源路径保持身份、类型、语义与控制，不按连接器数量奖励 |
| O1.3 | 所需定义/策略/证据不能导出 | 导出不完整或含义/引用/保留丢失 | 版本化导出经消费者验证保持语义、策略含义与审计完整性，列明未解决依赖 |
| O1.4 | 只能依赖不可获得的私有客户端 | API 有文档但兼容性/身份不完整 | 第三方可实现的文档化接口通过版本协商及认证互操作测试，协议名称不自动加分 |
| S2.1 | 定义缺乏归属或控制 | 所有者、评审或版本管理不全 | 所有者通过可审计流程批准版本化定义；UI、经审核 YAML 与代码工作流同等对待 |
| S2.2 | 同一授权上下文逻辑不一致 | 仅部分范围一致 | 声明的消费者在定义/版本/上下文绑定下逻辑等价，合法行过滤可以不同 |
| S2.3 | 缺少上下文时静默猜测 | 假设或消歧不完整 | 时间、实体、单位、维度、策略假设明确，未知或歧义触发澄清/安全拒绝 |
| S2.4 | 不支持的模型或变更静默损坏含义 | 支持范围存在未验证限制 | 关系/嵌套形态、NULL、单位、连接和聚合有区分错误实现的回归测试，拒绝不支持情况并评审版本变更 |
| G3.1 | 错误主体/资源可能执行 | 上下文过滤或执行鉴权仅部分覆盖 | 上下文访问与执行前新鲜鉴权绑定完整身份和资源，撤销及检查后变更测试通过，可包含数据库控制 |
| G3.2 | 敏感动作缺少必要审批 | 审批可选或绑定不足 | 风险审批绑定身份、计划/参数、语义/策略版本、预算与有效期，变更使审批失效并控制授权重放 |
| G3.3 | 生成即执行可绕过控制 | 某条范围内路径绕过校验 | 所有派发路径强制校验和准入，不以进程数量评价架构，直连凭据和其他协议不能绕过 |
| G3.4 | 风险动作缺少必要检查 | 检查/隔离手工或不完整 | 按风险类别采用静态检查、引擎规划、沙箱或等效隔离；不能将真实执行伪称 dry run |
| A4.1 | 关键链路缺失 | 提示/上下文/身份/计划/结果部分可关联 | 版本化证据关联完整链路并持久保存、验证完整性，敏感内容最小化或限制访问 |
| A4.2 | 决策没有可归因记录 | 只记录部分结果 | 审批、拒绝、变化、失败、取消有主体、时间、原因与保留验证，审计失败可见 |
| A4.3 | 答案没有可检查依据 | SQL/来源仅部分可见 | 默认提供来源、定义、假设、计划/SQL及验证状态，置信度如提供需校准，不强制编造数字 |
| A4.4 | 无法重建历史决定 | 依赖未文档化或手工步骤 | 版本证据包支持授权离线重建、完整性检查及复现限制，不自动重做副作用 |
| C5.1 | 没有可用估算/上界 | 部分引擎/费用域有界或不确定性未说明 | 所有范围内动作采用适当估算/界限，记录单位、假设、价格版本或资源映射及不确定性 |
| C5.2 | 只有事后报表 | 告警或并发/重试/例外控制有缺口 | 原子预算预留覆盖扇出和重试，有界例外与对账，并披露已测超支上界 |
| C5.3 | 只有账户总量且费用域缺失 | 用户/动作归因不完整 | 用户、代理、租户、动作关联数据库/模型/工具的估算与实际，包括重试、取消和残余费用 |
| C5.4 | 更便宜的建议破坏语义 | 静态建议或缺少等价证据 | 版本绑定、等价验证的方案披露节省假设；无安全替代时有证据的不改写/拒绝同样有效 |

G3.1 不要求让模型无法写出禁用对象名，而是控制可见上下文及真实访问。A4.3 不要求
模型内部思维；秘密和个人信息应最小化、脱敏、受控引用并有保留/删除规则。摘要不等于
证据仍在。A4.4 离线决策重建不等于重现相同结果；原始数据变化或删除时需说明限制。
真实重跑是新动作，必须重新鉴权、预算准入并满足必要审批。

C5.1 不强制每种数据库提供原生 dry run；可使用规划/统计、保守价格上界与可执行资源
上限，但不能虚构引擎保证。固定容量服务需说明分摊、账户预算和排除的增量成本。
未知的收费域金额暴露使 monetary coverage 为 unverified；不能改名为“资源受控”就
通过端到端候选门槛。

## 中文：算法与迁移

固定二十条、五个门槛。维度为四条均值，判定与合计不取整；总分为五个均值之和。
任何条款 NE 则总分不可用并显示覆盖率。任何门槛 FAIL 优先判 BLOCKED；无已知失败
的组件评估为 CAPABILITY_ONLY。端到端记录存在条款/门槛 NE 或金额覆盖未验证，
则为 INCOMPLETE；否则任一维度低于 3 为 BELOW_THRESHOLD；全部完整、门槛 PASS、
金额覆盖验证且各精确均值至少 3，才为 CRITERIA_MET。

例如 5/1/5/5 均值为 4，但预算门槛失败仍 BLOCKED；5/5/5/3 的均值为 4.5，
五维均如此总分 22.5 而非 25；1/1/3/5 为 2.5，不能取整达标。
即使二十条都是 5，只要某个门槛 NE，仍 INCOMPLETE。CRITERIA_MET 只代表候选算法
的条件结果，不是现行资格、认证、独立复核或生产验收；计算器不能核实证据真假。

公开评审必须记录异议、具名同意的复核人、关联关系与具体复核范围。采纳前须形成可查
社区共识、批准版本、理由和生效日期；没有自动通过期限。五个必须本身的变化继续遵循
重大版本及社区共识要求。每家产品另建带规范版本的逐条评估和非作者复核，保留历史
证据与分数，不把新旧规范分数当作同口径趋势。已有 v1.0 主张可按原挑战流程纠正；
维护者 14 日内回应不等于自动批准。正式采纳后再协调网站、报告及其他规范入口，
不能静默重写历史 PDF、图片、采纳决议或 Gateway 条款映射。
