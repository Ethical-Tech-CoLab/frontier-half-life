# BACKLOG: Research, paper, and dashboard — v0.4

| Field | Value |
| --- | --- |
| Initial author / coordinator | yorkerhodes3 |
| Last groomed | 2026-11-29 |
| Current milestone | M0 published; M1 reconstruction reviewed (financial review recorded 2026-11-28); literature tranche reviewed 2026-11-29; Phase 1 benchmark clocks drafted, including the primary coding set; own runs paused 2026-11-29 in favour of third-party results (T-043) |
| Status | Specification, plan and backlog approved 2026-11-28; claim/release review still required |

IDs are stable. **S** means less than an hour of active work; **M** means a few hours. These are proposed sizes, not measured effort. Tasks larger than a source batch or one view must be split before work. Dependencies are explicit, not inferred from order. References point to [SPECIFICATION.md](SPECIFICATION.md) requirements and [PLAN §3](PLAN.md#3-evidence-work-packages) work packages. Drafted artifacts are not marked reviewed or merged merely because they exist.

## Now — independent research and document review

| ID | Task | Ref | Size / state | Acceptance / dependency |
| --- | --- | --- | --- | --- |
| T-001 | Review revised v0.4 specification, including live-reader and evidence boundaries | FR-15, FR-16 | M / done | Author approved 2026-11-28; source access does not waive claim or release review |
| T-002 | Review coordinated plan, backlog, milestones and paper-section dependencies | FR-16; W8 | M / done | Author separately approved 2026-11-28 after specification approval; not inferred from drafting request |
| T-003 | Inspect full UKERC review and Masanet methods once public access works | FR-01, FR-02; W4 | M / UKERC done 2026-11-29 (review); Masanet blocked (403) | UKERC summary report read in full (its five technical reports were not): executive-summary findings located by page ([tranche 02 §6](research/LITERATURE-TRANCHE-02.md#lit02-ukerc), CL-076); P01/P05 revised without borrowing an AI elasticity. Masanet et al. (Science) returned 403 and no open copy was confirmed; CL-015 stays indexed |
| T-004 | Inspect inference-energy and SWE-bench method/version/annotation records | FR-03, FR-04; W2 | M / blocked by independent-source access | Record task/hardware/harness/license boundaries; revise R02/P03/P04; no invented current frontier-energy inputs |
| T-005 | Define proposed coding, extraction and bounded-agent rubrics for reviewer selection | FR-03, FR-05; W2 | M / done | Rubric [`0.4.0`](research/WORKLOAD-RUBRICS.md#selections) adopted by the author 2026-11-28 (OQ-02 resolved): SWE-Bench Pro primary coding set, Verified Bash Only as flagged history, project-built `ffx-0.4` extraction set, τ²-bench primary agent set, Terminal-Bench 2.0 secondary, size-dependent δ, confirmed-match rule, cost in the commercial clock. Task-set licences still to confirm against origin before use |
| T-006 | Review reader prose and citation/figure links as a coordinated artifact | FR-15; W8 | M / review — now readable on Pages (`paper.html`) | P00–P12 are readable without interactions; F01–F09 and every empirical claim have support or explicit gaps; do not promote provisional summaries to findings |

The author authorized a narrow non-analytical demo-shell/Pages exception on 2026-11-28. T-020–T-022 and shell-only theme work may proceed under it. Complete analytical models and later implementation still wait for T-001/T-002 and the relevant evidence.

<a id="next-evidence-reconstruction"></a>
## Next — evidence reconstruction

The requested texts are received; T-010 is complete for this scope. T-011–T-014 now have a reproducible text-based draft in [the W1 reconstruction](research/W1-FILING-RECONSTRUCTION.md) (`node tools/extract-filing-facts.mjs --check`). Review, not further extraction, is the next step for the selected claims.

| ID | Task | Ref / package | Size | Depends on / acceptance |
| --- | --- | --- | --- | --- |
| T-010 | Inventory S-1, three amendments, final prospectus, 8-K and requested exhibits | FR-01; W1 | S / done | All 80 manifest-listed present files hash/size matched; selected text intake complete; see intake review |
| T-011 | Authenticate filing identities and enumerate changes through cutoff | FR-01, FR-02; W1 | M / done | Identity/chronology and per-version lineage drafted ([W1 §2](research/W1-FILING-RECONSTRUCTION.md#w1-identity)); capture authenticity attested by the author 2026-11-28 ([decisions](SOURCES.md#author-decisions-2026-11-28)); not network-verified |
| T-012 | Reconstruct revenue and compute/infrastructure definitions for one source batch | FR-02, FR-04; W1 | M / review | Seven quarters, annual and nine-month values located with footings and recomputed ratios; definition and 2026 composition change recorded ([W1 §3](research/W1-FILING-RECONSTRUCTION.md#w1-revenue-compute)); Note 8 cost of revenue not extracted |
| T-013 | Reconstruct short-term compute, pricing adjustments and commitments | FR-02, FR-08; W1 | M / review | Short-term, pricing, aggregate decomposition, conditionality, exclusions and ten named arrangements with revision lineage drafted ([W1 §4–6](research/W1-FILING-RECONSTRUCTION.md#w1-short-term-pricing)); exhibit-level terms and Notes 13/17 not extracted |
| T-014 | Reconcile original/amended/final findings and paper impacts | FR-02, FR-15; W1/W8 | M / done | CL-001–CL-004 supported, CL-005 superseded, CL-020–CL-025 added; P02/P03/P05/P06/P09 revised; unknowns listed ([W1 §8–10](research/W1-FILING-RECONSTRUCTION.md#w1-claims)). Financial review recorded by yorkerhodes3 on 2026-11-28; the 15 company claims are `verified` with reviewer and date |
| T-015 | Inspect Epoch method and create one workload-specific release-pair tranche | FR-03; W3 | M / Phase 1 history tranche done (review) | [Coding history tranche](research/PHASE1-CODING-HISTORY.md): SWE-bench Verified Bash Only, 48 pinned submissions, paired tests, Kaplan–Meier summary; contamination-flagged (T12). [Primary SWE-Bench Pro tranche](research/PHASE1-CODING-PRO.md) done 2026-11-29 from the maintainers' public bucket: two references, no match by 2025-10-22, no 2026 per-task data (CL-060). 2026 gap captured from Scale's published aggregates the same day (§6; CL-061, CL-062). τ²-bench tranche done; Terminal-Bench 2.0 not evaluable in reachable data |
| T-016 | Acquire one provider/counterparty profile batch | FR-08; W5 | M / first pass done (review); CoreWeave and Nebius filings requested (R4) | [Commercial availability](research/PHASE1-COMMERCIAL-AVAILABILITY.md) gives open-model hosting (SRC-035, CL-059). [W5 provider profiles](research/W5-PROVIDER-PROFILES.md) cover the seven candidates × ten fields, from their own releases, results and pages (SRC-041 to SRC-045; CL-067 to CL-069). Each value has a status and date, announced values and leads an evidence quote, and each gap its reason. Still to do: fill CoreWeave and Nebius fields from the 10-K, 10-Q and 20-F ([R4](research/DATA-REQUESTS.md#r4-provider-filings)) |
| T-017 | Inspect LBNL/IEA/eGRID/Cambium boundaries and one regional evidence tranche | FR-09, FR-10; W6 | M / first pass done (review) | [W6 note](research/W6-LOCATION-COVERAGE.md): a location register for eleven capacity arrangements (CL-070). Two have a sub-national location, one only a country and eight none; none has a load share. eGRID2023 rev2 is committed and extracted; factors are shown as sensitivity only (SRC-047, CL-071). The LBNL report is read in full with page locators (CL-072). F06 is live on `impacts.html`. Still to do: IEA and Masanet are blocked (403); Cambium edition choice; site-level evidence such as utility and interconnection filings |
| T-043 | Research third-party evaluation results to replace own runs where possible | FR-03, FR-08; W3 | M / survey done; Terminal-Bench 2.0 and OpenHands Index ingested (review) | Author direction 2026-11-29 ([decisions](SOURCES.md#author-decisions-2026-11-29)). [Survey](research/THIRD-PARTY-RESULTS.md): what published results can and cannot replace, the sources by access route, a proposed order of ingestion (Terminal-Bench 2.0, OpenHands Index, SWE-rebench, Vals, LiveBench) and the gaps left for a possible scoped own-run proposal. Each source enters as its own pinned, reviewed tranche. Step 1 done: [Terminal-Bench 2.0](research/PHASE1-AGENT-TERMINAL-BENCH.md) (CL-063, CL-064). Step 2 done: [OpenHands Index](research/PHASE1-CODING-OPENHANDS.md) (CL-065, CL-066) |
| T-018 | Write demand-identification note with competing empirical studies | FR-02, FR-06; W4 | M / draft (review) | [W4 identification note](research/W4-DEMAND-IDENTIFICATION.md): estimand, the filing supply constraint (CL-026) that invalidates naive estimation, confounders, five candidate strategies with data needs, and review questions. No elasticity estimated; P05 updated |

## Implementation queue — shell exception; full phase still gated

| ID | Task | Ref / milestone | Size | Depends on / acceptance |
| --- | --- | --- | --- | --- |
| T-020 | Confirm Pages eligibility/settings | FR-16; M0 | S / done | Existing legacy Pages site inspected; docs-only publication authorized; full reviewer assignments remain open |
| T-021 | Build branded reader/evidence shell with explicit draft states | FR-11, FR-12, FR-15, FR-16; M0 | M / done | Three static pages, 13 themes, P00–P12 orientation and six-filing timeline; local browser/theme/mobile and focused tests pass |
| T-022 | Deploy and verify the walking reader URL and fragments | FR-15, FR-16; M0 | S / done | PR #3 merged; GitHub Pages run 46100801021 succeeded and artifact matches local root/shell/assets; public HTTP blocked here, local navigation checked; no analytical publication |
| T-023 | Add metric dictionary and shared deterministic fixture validation | FR-04, FR-05; M3 | M / review (indexed, uncalibrated) | T-001/T-002 done; T-005 rubrics still open, so [DATA-DICTIONARY.md](DATA-DICTIONARY.md) defines an abstract “illustrative indexed workload”. Shared engine `docs/assets/js/model/task-energy.mjs` (`task-energy/0.4.0`) passes the §8 fixtures (2.4 / 2.4 / 4.8 kWh), the g^(1−e) identity, threshold edge cases, positive-price, zero-success and indexed-only rules in `tests/model.test.mjs`. No company calibration without T-014; human methods review pending |
| T-024 | Build one evidence view with bidirectional P02/F01 source references | FR-01, FR-02, FR-15; M3 | M / done (review) | `evidence.html#filing-timeline` lineage table and `#claims` inspector generated from the W1 extraction and ledger; text-labeled states, empty/no-match states, line locators and “Return to Pnn” links; claims remain unverified |
| T-025 | Build the deterministic scenario view and compatible manifest replay | FR-05, FR-06, FR-07, FR-15; M3 | M / review (indexed, uncalibrated) | T-021/T-023; `docs/rebound.html` F04 `#elasticity-threshold` and F07 `#scenario-comparison` use the shared engine: three illustrative presets labeled `scenario` / `assumed — not calibrated`, field-level errors that withhold results and mark output stale, sensitivity, build-time static fallback, P05/P08 return links, run-manifest export/import (≤ 1 MiB, strict schema/version checks) and URL replay; results are theme-invariant. Pages deployment and human review pending |
| T-026 | Source all 13 theme metadata records and contrast-tested tokens | FR-11, FR-12; M3 | M | T-001/T-002; bounded batches if needed; official/approximate distinction and font/license notes, no logos |
| T-027 | Integrate theme switching independently of research state | FR-11, FR-12; M3 | M | T-021/T-026; keyboard, URL/state and unchanged-result checks |
| T-028 | Implement one release-pair/provider/impact view at a time | FR-03, FR-08, FR-09, FR-10, FR-15; M3 | M per view / F05 provider view and F03 release-pair view done (review) | `providers.html#commitment-exposure` (F05) from W1 facts: issuer decomposition, excluded and conditional amounts, named arrangements never summed, seven candidates with unknown fields; every dollar amount traced to an extracted fact by test. `equivalency.html#release-pairs` (F03) renders the Phase 1 benchmark-clock pairs from derived CSVs, with censored references and unevaluated workload and commercial clocks. `impacts.html#location-coverage` (F06) renders the W6 location register, eGRID factor sensitivity and LBNL boundaries (first pass, review). `impacts.html#community-evidence` (F09) lists documented commitments, benefits, contests and rules with their standing, without scores (first pass, review) |
| T-030 | Specify evidence/assumptions for one uncertainty parameter batch | FR-13; M4 | M | T-018/T-023 and relevant W5/W6 evidence; record distribution/correlation rationale |
| T-031 | Add bounded seeded Monte Carlo with failure counts and replay | FR-07, FR-13; M4 | M | T-025/T-030; deterministic checks first; publish trial settings and model limitations |
| T-032 | Implement each stress search in a separately reviewable tranche | FR-14; M4 | M per test / compute-pressure tranche done (review) | `uncertainty.html#stress-boundaries` (F08) evaluates the >60% four-quarter compute-pressure trigger on reported quarters with an adjustable threshold, strict-above and gap-interrupt rules; capacity-use and regional-power tests show insufficient evidence. Comparability across the 2026 composition change needs reviewer judgment |
| T-040 | Integrate paper chapters and F01–F09 against shared evidence/manifests | FR-15; M5 | M per chapter | Relevant evidence/views; split chapter batches; no conflicting values or broken return/replay links |
| T-041 | Produce static/versioned paper review snapshot and reviewer questions | FR-15, FR-16; M5 | M / snapshots r1 and r2 published (review) | Tags `v0.4-review.1` and `v0.4-review.2` pin sources; paper and evidence PDFs (repository links pinned to each tag) at `docs/snapshots/<tag>/` with SHA-256 checksums; reviewer questions consolidated in P11. GitHub releases are not permitted for this session token |
| T-042 | Complete three scoped reviews and release disposition | FR-16; M5 | M coordination | T-041 and actual reviewers; blockers resolved or analytical release withheld; no fabricated sign-offs |

## Blockers and handoffs

| Blocker | Affects | Owner / unblocker | Since / next action |
| --- | --- | --- | --- |
| Financial review of company claims | CL-001–CL-005/CL-011/CL-012/CL-020–CL-027; `ffx-0.4` gold | yorkerhodes3 | **Resolved 2026-11-28:** review recorded; claims `verified`; `ffx-0.4` frozen ([decisions](SOURCES.md#author-decisions-2026-11-28b)). Company calibration still lacks a task-volume denominator |
| Public-source full-text retrieval fails DNS | T-003/T-004 and full-method portions of T-015–T-018 | Session environment/access restoration or lawful accessible documents | 2026-11-27; provisional indexed synthesis remains limited, not falsely complete |
| Author decisions 2026-11-28 | Claim promotion; rubric adoption; literature use | yorkerhodes3 | Decided: filing copies authentic; financial reviewer is yorkerhodes3; literature files usable as attributed input ([decisions](SOURCES.md#author-decisions-2026-11-28)). Rubric selections approved as proposed (T-005, OQ-02). Pending: Phase 2 spend decision |
| Phase 1 decisions raised 2026-11-28 | Primary coding clock; hypothesis decision rule; agent coverage | yorkerhodes3 | **Decided 2026-11-28** ([decisions](SOURCES.md#author-decisions-2026-11-28b)): `ffx-0.4` gold approved; rubric `0.4.1` approved as proposed; Bash Only kept as one protocol; Phase 2 spend approved. SWE-Bench Pro per-task data obtained 2026-11-29 ([R1](research/DATA-REQUESTS.md#r1-swebench-pro)) |
| Phase 2 execution access | Own runs (workload and commercial clocks) | yorkerhodes3 | **Paused 2026-11-29** by author direction: third-party results first (T-043); own runs return only as a scoped proposal. Spend approval of 2026-11-28 stands, not drawn on. Previously needed: an execution host, API keys as environment variables, the confirmed [model registry](research/phase2/models.json), and the Stage A cap ([plan §4](research/PHASE2-RUN-PLAN.md#ph2-needs)) |
| SWE-Bench Pro per-task data | Primary coding benchmark clock | — | **Resolved 2026-11-29:** fetched anonymously from the maintainers' bucket through GitHub Actions, following their README ([R1](research/DATA-REQUESTS.md#r1-swebench-pro), SRC-036). Remaining gap: no 2026 per-task results exist there ([note §5](research/PHASE1-CODING-PRO.md#ph1p-issues)) |
| Release reviewers not assigned | T-042 and public analytical release | yorkerhodes3 | 2026-11-27; proposed assignment/access checkpoint 2026-12-01, not an automated reminder |

## Open for author review (2026-11-29)

Items marked **decide** need an author answer before the related work continues. The others are review items: drafts that are published with "for review" status and wait for the author or a named reviewer.

| Item | What to check | Where | Type |
| --- | --- | --- | --- |
| SWE-Bench Pro 2026 gap | **Decided 2026-11-29: aggregates for now.** Captured and evaluated: V1 SWE-agent rows show no match through 2026-01-27 (CL-061); V2 mini-swe-agent rows match two non-flagship references on a saturated, possibly exposed set (CL-062) | [Coding tranche §6](research/PHASE1-CODING-PRO.md#ph1p-board) | review |
| Non-flagship definition | Rubric `0.4.2` was adopted 2026-11-29. Confirm the coordinator's operational reading: a reference is non-flagship when the same source shows a different model from the same vendor ahead by more than δ in another uncapped harness. A tier-based reading would have changed the Verified-history label | [Rubric change log](research/WORKLOAD-RUBRICS.md#change-log) | review |
| Third-party order of work | Approve, reorder or cut the proposed ingestion order, and which gaps would justify a scoped own-run proposal | [Survey §4–5](research/THIRD-PARTY-RESULTS.md#tp-plan) | **decide** |
| Literature review scope | Confirm that the review verifies CL-040–CL-051 as accurately reported (not as true findings), or narrow it | [Decisions 2026-11-29](SOURCES.md#author-decisions-2026-11-29) | **decide** (confirm) |
| Phase 1 clock tranches | Methods, interpretation choices and results of the primary coding, coding-history, agent and commercial-availability tranches; claims CL-052–CL-060 | [Primary coding](research/PHASE1-CODING-PRO.md), [coding history](research/PHASE1-CODING-HISTORY.md), [agents](research/PHASE1-AGENT-HISTORY.md), [availability](research/PHASE1-COMMERCIAL-AVAILABILITY.md) | review |
| Classification registers | Open-weight status and weight dates (SRC-034); host independence and US presence (SRC-035) are coordinator classifications from indexed excerpts | [SRC-034](SOURCES.md#src-034), [SRC-035](SOURCES.md#src-035) | review |
| Rubric questions | Should a label also need a minimum number of matches, or of references followed for six months? Phase 2 plan §6 (SWE-Bench Pro V2 for own runs) is moot while own runs are paused | [P11 questions](paper/PAPER-DRAFT.md#p11), [Phase 2 plan §6](research/PHASE2-RUN-PLAN.md) | review |
| Provider edges and leads | Should a provider's own announcement of an Anthropic agreement (CoreWeave) count as a sourced edge when the filings are silent? Should secondary statements be kept as unverified leads? | [W5 note §5](research/W5-PROVIDER-PROFILES.md#w5-issues), F05 | decide |
| Provider filings | CoreWeave 10-K and 10-Q, Nebius 20-F: EDGAR blocks the capture workflow | [DATA-REQUESTS R4](research/DATA-REQUESTS.md#r4-provider-filings) | data request |
| Location evidence | Factor sensitivity without load shares; which site evidence to pursue next | [W6 note §6](research/W6-LOCATION-COVERAGE.md#w6-issues), F06 | review |
| Literature tranche 02 | 23 statements from the author's brief checked against sources (19 verified, 2 overtaken, 2 blocked); external lag estimates as context; UKERC summary report | [Tranche 02](research/LITERATURE-TRANCHE-02.md), CL-073 to CL-076 | review |
| Community evidence | Statements about communities, not by them; whether to pursue public-comment dockets or reviewer outreach next | [W6 note §5–6](research/W6-LOCATION-COVERAGE.md#w6-community), F09 | review |
| Demand identification | Estimand and candidate strategies | [W4 note](research/W4-DEMAND-IDENTIFICATION.md#w4-review) (T-018) | review |
| Model and lab | Data dictionary, task-energy engine and the indexed rebound lab | [DATA-DICTIONARY.md](DATA-DICTIONARY.md), `rebound.html` (T-023, T-025) | review (methods reviewer) |
| Views | F02, F03, F05 and F08 against their sources | `equivalency.html`, `providers.html`, `uncertainty.html` (T-028, T-032) | review |
| Snapshot r2 questions | The review questions published with snapshot `v0.4-review.2` | `docs/snapshots/v0.4-review.2/` (T-041) | review |
| Independent evidence | R01–R06 summaries; indexed-source claims CL-006–CL-019 (still `unknown`) | [INDEPENDENT-EVIDENCE.md](research/INDEPENDENT-EVIDENCE.md) | review |
| Site design | Recorded deviations from the lab design system | [SHELL-NOTES](docs/SHELL-NOTES.md) | review |
| Release reviewers | Three scoped reviewers are not yet assigned | T-042; checkpoint 2026-12-01 | **assign** |

<a id="milestone-status"></a>
## Milestone status (2026-11-29)

M2 and M3 now exist in first-pass form. Each is published for review and none is signed off. Each row says what exists and what is still missing.

| Milestone / package | What exists | Still missing |
| --- | --- | --- |
| **M2 — W2 useful-task economics** | Cost per success from third-party runs: Terminal-Bench 2.0 (CL-064) and OpenHands (CL-066). Published cost comparisons, which are contested (CL-075) | Energy per successful task: no measured inference energy is in hand. Own runs are paused |
| **M2 — W3 clocks** | Benchmark-clock release pairs on SWE-Bench Pro (primary), SWE-bench Verified in two harnesses, τ²-bench and Terminal-Bench 2.0. Commercial-availability conditions. External lag estimates as context (CL-073) | Labels are mostly inconclusive or "insufficient references". The workload and commercial clocks are not evaluated. There is no 2026 per-task data for the primary set |
| **M2 — W4 demand and rebound** | Identification note (T-018). UKERC summary report read (CL-076). Literature tranches 01 and 02 | No AI demand elasticity, measured or borrowed. The Masanet paper is blocked (403) |
| **M2 — W5 providers** | Seven profiles × ten fields, each value or gap explained (CL-067 to CL-069) | CoreWeave and Nebius filing text (R4). Utilization, for all seven |
| **M2 — W6 impacts** | Location register (CL-070), eGRID factor sensitivity (CL-071), LBNL boundaries (CL-072), community register (CL-077, CL-078) | Load shares at any location. IEA, Cambium edition choice, and site-level utility or interconnection evidence |
| **M2 — methods prose** | P01 and P03 to P07 and P10 state methods, evidence and limits, each linked to its notes and claims | Reviewer sign-off |
| **M3 — views** | All nine figure routes are live (F01 to F09). F03, F05, F06, F08 and F09 render from data files, and tests check their rendered rows against those files (for F09, rows per group, statements and standings). F01 renders from the extracted filing facts and a filing list in the renderer, with tests on dates and links but not cell by cell. F02 is a located-values table; F04 and F07 are model outputs | A full cross-document number audit has not been run. No view is calibrated |
| **M3 — futures and P08** | Three illustrative indexed futures with replayable manifests (F07) and synthetic checks (P08) | Calibrated futures: blocked by the missing task-volume denominator. The model dictionary (T-023) awaits approval |

## Draft research status

| Artifact | Current completion boundary | Ref |
| --- | --- | --- |
| v0.4 specification/plan and author attribution | Author approved 2026-11-28; evidence/release verdicts remain separate | FR-15, FR-16 |
| Source register and ledger | Received filing-text provenance; W1 passages located for company claims (CL-001–CL-005, CL-011/012, CL-020–CL-025); company claims verified 2026-11-28 and literature claims 2026-11-29; benchmark-clock, indexed-source and model claims still `unknown` | FR-01, FR-02 |
| Independent evidence synthesis R01–R06 | Scoped source summaries and checked algebra; not full W2–W6 research | FR-03, FR-04, FR-05 |
| Literature tranche 01 | Seven supplied `05-lit` texts analyzed with line locators in [research/LITERATURE-TRANCHE-01.md](research/LITERATURE-TRANCHE-01.md). **Reviewed by the author 2026-11-29**; CL-040–CL-051 `verified` as accurately reported from the supplied texts, not independently established ([decisions](SOURCES.md#author-decisions-2026-11-29)). Recorded as SRC-020–SRC-026; the three formerly license-pending files are usable as attributed input (2026-11-28) | FR-02, FR-03, FR-05 |
| Paper P00–P12 | Prose/methods/synthetic checks and gaps linked to work and planned figures | FR-15 |
| Task-energy model and rebound lab | Dictionary, engine, fixtures and F04/F07 illustrative indexed views; uncalibrated and unreviewed | FR-04–FR-07, FR-15 |

## Done — previously merged

| ID | Work | Completed | PR |
| --- | --- | --- | --- |
| T-028 (F09), milestone status | Community register of 13 quoted statements with standing and no scores (SRC-053; CL-077, CL-078); F09 live; M2/M3 status recorded | 2026-11-29 | #41 |
| T-003 (UKERC), lit. tranche 02 | Author's brief checked against primary sources; published lag estimates, benchmark-design and cost evidence; UKERC summary report (SRC-004, SRC-048 to SRC-052; CL-073 to CL-076) | 2026-11-29 | #40 |
| T-017 (first pass) | W6 location coverage: eleven-arrangement location register, eGRID2023 factor sensitivity, LBNL boundaries; F06 live (CL-070 to CL-072) | 2026-11-29 | #39 |
| T-016 (first pass) | W5 provider profiles: seven candidates × ten fields with status, date and source (SRC-041 to SRC-045; CL-067 to CL-069); F05 profiles | 2026-11-29 | #38 |
| OpenHands Index | SWE-bench Verified per-instance results in the OpenHands agent (SRC-040): flagged history with five references (CL-065), cost per resolved instance (CL-066) | 2026-11-29 | #36 |
| Terminal-Bench 2.0 | Per-trial tranche (SRC-039), secondary agent clock (CL-063) and cost per success (CL-064); `0.4.2` non-flagship δ clarification | 2026-11-29 | #35 |
| Rubric 0.4.2 | Adopted and applied to every Phase 1 clock; no label changed; V2 reading report-only; Scale figures stay on Pages | 2026-11-29 | #34 |
| SWE-Bench Pro aggregates | Scale V1/V2 leaderboard aggregates captured through Actions (SRC-037), date register (SRC-038), unpaired clock per board, tab and harness (CL-061, CL-062), rubric `0.4.2` proposals | 2026-11-29 | #33 |
| Review record and third-party direction | Literature tranche review recorded (CL-040–CL-051); own runs paused; third-party results survey (T-043); author review list | 2026-11-29 | #32 |
| Phase 1 primary coding | SWE-Bench Pro per-task extract (SRC-036), uniform rescoring checked against the maintainers' files, paired benchmark clock (CL-060) | 2026-11-29 | #31 |
| Commercial availability | T8 availability conditions for the Phase 2 open candidates from 43 weekly registry extracts (CL-059) | 2026-11-28 | #30 |
| Phase 2 preparation | Extraction runner and scorer (offline-tested), model registry, run plan, data requests | 2026-11-28 | #26 |
| Rubric 0.4.1 | Amendment applied to both Phase 1 tranches; CL-058 (T14 labels per set) | 2026-11-28 | #25 |
| Financial review | 15 company claims `verified`; `ffx-0.4` frozen; second author decisions recorded | 2026-11-28 | #24 |
| T-000 | Initial concept, preserved research and MIT license | 2026-11-27 | #1 |
| M0 | Non-analytical v0.4 overview, paper guide, evidence timeline and 13 themes | 2026-11-28 | #3 |
| Phase 1 tranche 1 | Coding history (contamination-flagged) benchmark clock; SRC-032, CL-055 | 2026-11-28 | #18 |
| Phase 1 extraction set | `ffx-0.4` built (90 instances); gold reviewed and frozen 2026-11-28 | 2026-11-28 | #19, #24 |
| Phase 1 tranche 2 | τ²-bench agent benchmark clock (CL-056, CL-057); KM interval correction | 2026-11-28 | #20 |
| Phase 1 coverage checks | Terminal-Bench (no Terminus 2 open rows reachable) and SWE-Bench Pro GitHub files (no lag observation) | 2026-11-28 | #21 |
| T-011–T-014 (draft) | W1 filing reconstruction: extractor, 22 checks, CL-020–CL-025, P02/P03/P05/P06/P09 | 2026-11-28 | #5 |
| T-005 (draft) | Literature tranche 01 (SRC-020–SRC-026, CL-040–CL-051) and proposed rubrics | 2026-11-28 | #6, #8 |
| T-024, T-006 | Live paper reader generated from the manuscript; claim inspector and F01 lineage | 2026-11-28 | #7 |
| T-023, T-025 (review) | Data dictionary, task-energy engine, indexed rebound lab F04/F07 with manifests | 2026-11-28 | #9 |
| T-028 (F05), T-032 (compute pressure) | Commitment exposure and stress-boundary views | 2026-11-28 | #10 |
| F02, T-041 (print) | Efficiency denominators view; reader print/PDF export; 1240px navigation collapse | 2026-11-28 | #12 |
| T-018 (draft) | Demand-identification note; CL-026/CL-027; P05 | 2026-11-28 | #13 |
| T-041 (snapshot r1) | Abstract refresh, P11 review table, tag `v0.4-review.1`, snapshot PDFs | 2026-11-28 | #14, #15 |

The v0.4 research-planning package was merged in #2. The author separately approved the revised specification and plan/backlog on 2026-11-28; those verdicts are recorded in the documents and do not approve financial findings.

## Later / cuts

Agent-based markets, comprehensive facility maps, additional cohorts, 2035 extensions, full lifecycle estimates, and generalized consumer-chat equivalency remain deferred. They do not silently enter the current milestone. Do not cut evidence provenance, static paper readability, missing-data disclosure or human release review to make the package look complete.

## Grooming and review

At each evidence tranche, update its claim/source records, R/P/F references, remaining blockers, and actual review state. Split aggregate acquisition/view tasks before execution. Recheck the evidence cutoff and version before publishing. Keep unresolved questions in [SPECIFICATION §12](SPECIFICATION.md#12-open-questions-carried-forward) and do not treat changed task status as a scientific finding.
