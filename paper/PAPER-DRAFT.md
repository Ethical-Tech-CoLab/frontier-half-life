# Models, Megawatts, and Moats

## Testing open-model catch-up, AI efficiency, demand rebound, and infrastructure consequences

**Initial author:** yorkerhodes3

**Working version:** v0.4

**Evidence cutoff:** indexed literature 2026-11-27; supplied literature tranche analyzed 2026-11-28; filing captures through 2026-11-25 (8-K)

**Status:** Early, incomplete research draft for review. Filing passages are now located and internally checked ([W1 reconstruction](../research/W1-FILING-RECONSTRUCTION.md)), and the company figures are **verified**: the author attested the filing copies authentic and, as financial reviewer, recorded the review of the 15 company claims on 2026-11-28 ([decisions](../SOURCES.md#author-decisions-2026-11-28b)). Literature, model and benchmark-clock claims are not yet reviewed. No company energy estimates or empirical stress findings are presented.

This is the manuscript source for the **live linked research reader**, a key deliverable alongside the dashboard. Pages renders this file directly as the reader, so the published text and the reviewed source cannot drift. Claim IDs open the evidence room; figure panels state whether their view is live or planned. Publishing the review draft is not an analytical release, and versioned replay snapshots remain later work.

The requested primary filing texts and exhibits are received, including all three amendments and the November 25 8-K. The author directed text-based review and waived original PDFs. A reproducible text-based reconstruction (T-011–T-014) now locates every initial company claim, recomputes footings and ratios, and records revisions; the author has attested the copies authentic, and the financial review of the company claims was recorded on 2026-11-28. Independent literature summaries still distinguish inspected indexed passages from full-text review.

## Reader guide

Read the argument below; inspect [the evidence register](../SOURCES.md), [claim ledger](../CLAIM-LEDGER.csv), and [independent research sections R01–R06](../research/INDEPENDENT-EVIDENCE.md) for support and caveats. [PLAN §4](../PLAN.md#4-paper-coordination-and-pages-link-contract) defines the contextual figure/replay contract. Proposed routes are shown as text rather than falsely clickable live destinations.

| Paper section | Evidence/work connection | Planned visual |
| --- | --- | --- |
| [P00 Abstract](#p00) | Synthesis after research and remediation | None |
| [P01 Question and literature](#p01) | R01; W4 | None |
| [P02 Evidence method](#p02) | Source register/ledger; W1 | F01 filing chronology |
| [P03 Efficiency decomposition](#p03) | R02; W1/W2 | F02 denominators |
| [P04 Open-model equivalency](#p04) | R03; W2/W3 | F03 release-pair clocks |
| [P05 Demand response](#p05) | R01/R05; W4/W7 | F04 rebound threshold |
| [P06 Provider/capacity economics](#p06) | W1/W5 | F05 commitment exposure |
| [P07 Energy and geography](#p07) | R04; W2/W6 | F06 location coverage |
| [P08 Deterministic futures](#p08) | R05; W4/W7 | F07 scenario comparison |
| [P09 Uncertainty and stress](#p09) | W5/W6/W7 | F08 stress boundaries |
| [P10 Ethics and communities](#p10) | R04; W6 | F09 community evidence |
| [P11 Discussion and limitations](#p11) | All packages | None |
| [P12 References and reproducibility](#p12) | Source/method records | Versioned artifact downloads |

<a id="p00"></a>
## P00 — Provisional abstract

Lower AI task costs can reduce the resource intensity of an operation while also making additional use attractive. Open-model catch-up may further change price, model routing, and who earns revenue from that use. This draft examines those mechanisms together without equating a benchmark score, token price, or compute-expense ratio with useful-task or system efficiency.

The draft contributes a source-addressable method and four evidence bases. A reproducible reconstruction of the supplied filing texts supports four of five initial financial figures (CL-001–CL-004). It supersedes the fifth: the aggregate commitment rose from $895.4B to about $900.9B after the first amendment (CL-005, CL-020). The same reconstruction locates material conditional and excluded amounts (CL-021) and one evidenced, currently terminable neocloud edge (CL-023). The filings also show why they cannot identify a demand response: the issuer reports demand exceeding available compute, so observed usage measures allocated capacity (CL-026). A first literature tranche finds no measured AI price elasticity and no measured open/closed lag, and shows that benchmark scores depend on inference budget and protocol (CL-040, CL-042). An analytical identity locates the energy break-even at an elasticity of one only under proportional price and intensity reductions with unchanged success and facility conditions (CL-013). An indexed, uncalibrated lab lets readers vary those conditions. A first pass of the adopted benchmark rubric over published leaderboards finds open-weight models matching some 2025 frontier releases within about three to six and a half months (CL-055, CL-056). On the primary coding set, per-task results show no open-weight match for either 2025 frontier reference by October 2025, when those data end (CL-060). The publisher's own aggregates extend that to January 2026 (CL-061). On its revised 2026 set, open models match two references within weeks. Under the amended rubric (0.4.2) that reading is report-only, because the scores are near the ceiling, the publisher reports exposure, and stronger models from the same vendors ran elsewhere (CL-062). Coverage is thin: two references each on the primary coding and agent sets, and almost no 2026 frontier release. Under the amended decision rule (rubric 0.4.1), no primary task set can yet decide the four-to-six-month hypothesis. The retrieval-heavy secondary agent set reads "refuted", with matches after six to seven months, but that label rests on two matches and short follow-up (CL-058).

Every company figure is located in author-attested filing copies and was verified by the financial reviewer on 2026-11-28. No elasticity, workload or commercial catch-up lag, cost or energy per successful task, or company energy estimate is claimed; benchmark-clock lags are reported only as unreviewed observations. The abstract will be rewritten when reviewed results exist.

<a id="p01"></a>
## P01 — The efficiency question and competing mechanisms

The consequential question is not whether a particular AI operation becomes cheaper. It is whether cheaper, more capable useful work reduces total resource demand or induces enough additional use to offset the improvement, and how benefits and burdens are distributed.

The literature gives reasons to consider more than one regime. UKERC's summary report, now read in full, concludes that efficiency remains an effective way to save energy. It also finds economy-wide rebound "at least 10% and often higher", possibly above 50% though with little confidence, and finds that backfire has not been verified ([SRC-006](../SOURCES.md#src-006), CL-076; [tranche 02 §6](../research/LITERATURE-TRANCHE-02.md#lit02-ukerc)). Its direct-rebound estimates, below 30%, are measured for household heating, cooling and car transport in developed countries. It expects rebound to be smaller where energy is a small share of cost, and larger where demand is far from saturated. Neither condition is established for AI tasks. Indexed text from Masanet and colleagues describes historical data-center compute growth outpacing energy growth ([SRC-009](../SOURCES.md#src-009), CL-015). These sources motivate both rebound and effective resource-conservation scenarios. Neither estimates frontier-AI elasticity today.

The proposed causal chain is technical/task efficiency → useful-task cost → price and product design → demand and workload mix → model/provider allocation → capacity and energy consequences. Each arrow needs evidence or an explicitly labeled assumption. The task-demand identity captures a direct response; spending elsewhere, capability change, and economy-wide effects require additional analysis.

The first supplied literature tranche sharpens what is missing rather than settling the question ([tranche 01 S4](../research/LITERATURE-TRANCHE-01.md#s4)). None of its seven sources measures or borrows an AI price elasticity. Rapid token growth is reported from vendor trackers ([SRC-022](../SOURCES.md#src-022), CL-046), but tokens are not tasks, and the same source lists ways those trackers overstate demand. The source's solvency corridor and scenario probabilities are outputs of assumed parameters, so they can structure a stress test but cannot calibrate one (CL-045).

**Research backing:** [R01](../research/INDEPENDENT-EVIDENCE.md#r01), [tranche 01](../research/LITERATURE-TRANCHE-01.md#synthesis), W4 in [PLAN §3](../PLAN.md#3-evidence-work-packages). Full-text review and empirical AI-demand literature remain open.

<a id="p02"></a>
## P02 — Evidence method and filing chronology

Anthropic is the initial company anchor; the author attested the supplied primary documents authentic on 2026-11-28. The source hierarchy favors filings and official disclosures, then independent research, with estimates and scenarios labeled separately. A claim described as “reported” is not automatically verified; classification, verification state, source confidence, and review status answer different questions.

The original S-1 and Amendment 1 are received text captures ([SRC-001](../SOURCES.md#src-001), [SRC-002](../SOURCES.md#src-002)), alongside Amendments 2/3, the final prospectus and November 25 8-K (SRC-014–SRC-017). All six headers name the same issuer and CIK, with accessions and acceptance times matching the captured indices (CL-011). That is internal agreement. Authentication rests on the author's attestation of 2026-11-28 ([decisions](../SOURCES.md#author-decisions-2026-11-28)), not on a network check against SEC, which remains unavailable in the research environment.

The [W1 reconstruction](../research/W1-FILING-RECONSTRUCTION.md) applies one declared pattern per fact to all five registration-sequence documents and records each value with its line locator, so a reader can see where a figure first appears, when it changes, and where a version left a placeholder. Derived checks recompute quarterly footings, rounded ratios, growth rates and the commitment decomposition; all 22 pass. The lineage matters: the original S-1 reports results only through June 30, 2026 and leaves every commitment amount blank; Amendment 1 adds the September quarter and first quantifies commitments; Amendment 2 revises the commitment total and adds termination and exclusion disclosures; Amendment 3 and the final prospectus leave the extracted facts unchanged. The 8-K covers closing, governance and placement items, not a new compute or revenue series.

Four of the five initial financial claims are supported by located passages (CL-001–CL-004) and one is superseded (CL-005, see P06). “Supported” is a reconstruction disposition. The financial reviewer (the author, for now) confirmed the dispositions on 2026-11-28, and each company claim now carries `verification_state=verified` with reviewer and date; CL-005 is verified as the Amendment 1 figure only. Successive filings by the same issuer are not independent corroboration. Amendment 1's joined text is not used to assert table alignment.

**F01 — Filing chronology and revision lineage:** `evidence.html#filing-timeline`. Static fallback: [W1 §2 identity table](../research/W1-FILING-RECONSTRUCTION.md#w1-identity) and the per-version [extracted facts](../data/extracted/w1-filing-facts.csv). Return destination: `paper.html#p02`.

<a id="p03"></a>
## P03 — Decomposing efficiency without collapsing denominators

Financial ratios can change through pricing, product/revenue mix, accounting boundaries, procurement terms, utilization, or technical efficiency. The ratio of compute expense to revenue alone cannot distinguish those drivers, and is not a measure of gross margin unless the accounting definitions support that relationship. Company revenue cannot be converted to physical energy without workload and infrastructure evidence.

The filings illustrate the problem. The issuer reports compute and infrastructure expense falling from 251% of revenue in Q1-2025 to 48% in Q2-2026, then rising to 58% in Q3-2026 when $5.0B of short-term compute was delivered (CL-002, CL-003). It defines “compute efficiency” as intelligence produced and revenue generated per dollar of compute invested (CL-024). That is a financial and capability definition. The expense line covers research, model development, serving and internal use as one shared pool, and its composition widens in 2026 as leases and depreciation begin. The ratio therefore mixes revenue growth, prepaid capacity coming online, procurement terms and workload mix; it reports no task, token or energy denominator. It is evidence that financial efficiency improved during a ramp, not a measure of useful-task or physical efficiency ([W1 §3](../research/W1-FILING-RECONSTRUCTION.md#w1-revenue-compute)).

The provisional task-energy literature describes different deployment costs across tasks and model configurations ([SRC-005](../SOURCES.md#src-005), CL-007). The appropriate denominator therefore includes useful output and quality, not just tokens or requests. For coding, test-defined issue resolution offers a candidate operational criterion ([SRC-010](../SOURCES.md#src-010), CL-016). Different task subsets and harnesses, including SWE-bench Verified, must not be merged into one supposedly comparable score ([SRC-011](../SOURCES.md#src-011), CL-017).

Inference-time compute makes the denominator harder still. A controlled evaluation of six frontier models found that larger token budgets added about 12 points on some benchmarks and about 0.3 on SWE-Bench Pro, and that repeated submissions raised scores everywhere ([SRC-021](../SOURCES.md#src-021), CL-040, CL-043). Success rate and energy per attempt are therefore set together by the reasoning budget and protocol; a falling price per token need not mean a falling price per successful task. Larger models in one distilled family did not give shorter correct answers (CL-044), and realized serving cost on identical hardware varied more than seventyfold with utilization (CL-048). Cost per successful task without protocol and serving metadata is not comparable ([tranche 01 S2](../research/LITERATURE-TRANCHE-01.md#s2)). The first measured figures on common tasks show why. On Terminal-Bench, under one harness, Claude Opus 4.6 recorded $1.08 per successful trial and DeepSeek-V3.2 $0.08, at success rates of 61% and 38%. The open models also used 1.4 to 7.5 times as many input tokens per success as the frontier models ([Terminal-Bench tranche §3](../research/PHASE1-AGENT-TERMINAL-BENCH.md#tb2-cost), CL-064). These costs are each submitter's own billing, not like-for-like prices. Even so, per-token and per-success efficiency can move in opposite directions. The OpenHands runs show the same thing over time. At unchanged list prices, Claude Opus's cost per resolved coding task fell from $2.34 (Opus 4.5) to $0.89 (Opus 4.8) as its success rate rose, though the harness also changed. The open models closest to Claude Opus 4.8 cost from about a sixteenth of it to more than twice it per resolved task, while resolving 7 to 11 points fewer ([OpenHands tranche §3](../research/PHASE1-CODING-OPENHANDS.md#oh-cost), CL-066).

The proposed useful-task measures count failed attempts, retries, context and tools. They display success rate alongside cost and energy per successful outcome. Extraction and bounded-agent rubrics must be defined in advance; they cannot inherit a coding rubric by analogy. The author adopted rubric [`0.4.0`](../research/WORKLOAD-RUBRICS.md#selections) on 2026-11-28. Coding success is a single delivered patch passing the task's tests; extraction success requires every field correct, numeric accuracy of at least 0.98 and a hallucination rate within one point of the frontier model's; agent success is a final-state check with no prohibited action. Each counts every attempt, and reliability is reported as the share of tasks solved in all three runs.

**F02 — Denominator comparison (live; mostly unknown by design):** `efficiency.html#task-and-financial-measures`. Six measures each keep their own unit and denominator; only the financial ratio has located values, and every other row states why it is unknown. Static caption: show model/operation compute, successful-task cost, financial ratios, capacity use and operational energy as distinct measures with their units and missing-data states. The financial row may show the reported ratio series with its composition caveat once reviewed; no task or energy row is populated from filings, which disclose neither. Return: `paper.html#p03`.

**Research backing:** [R02](../research/INDEPENDENT-EVIDENCE.md#r02), [W1 §3](../research/W1-FILING-RECONSTRUCTION.md#w1-revenue-compute), [tranche 01 S2](../research/LITERATURE-TRANCHE-01.md#s2), [rubric 0.4.0](../research/WORKLOAD-RUBRICS.md#selections), W2; financial series located and verified (2026-11-28).

<a id="p04"></a>
## P04 — What it would mean for an open model to catch up

The initial four-to-six-month hypothesis is testable only after specifying equivalency. Epoch's indexed analysis concerns an aggregate ECI gap, with a caution about public/private benchmark differences ([SRC-004](../SOURCES.md#src-004), CL-006). It is not an observed distribution of production substitutes for a particular Claude workload.

We distinguish benchmark catch-up, workload catch-up, and commercial catch-up. The second requires a matched task rubric and quality/cost configuration; the third adds licensing, serving availability, region, throughput, reliability and operational requirements. Open weights alone do not settle those requirements.

The benchmark clock is more fragile than it looks. Scores move with token budget, feedback, submission rule and parallel sampling, and 42 of 61 published evaluation citations do not record a token budget at all ([SRC-021](../SOURCES.md#src-021), CL-040, CL-042). Many published open-versus-closed score pairs will therefore be **not comparable**, a status distinct from matched or censored. Release type and licence also vary: in 2025, 47 of 102 notable models were released through API access, and 81 of 102 without training code (CL-051). Two supplied preprints assert open-weight parity without a stated method, and one relays a press claim that an open-weight model matches proprietary flagships at a fraction of the price (CL-047). These are leads, not measurements. No source in the tranche measures the lag, so CL-006 and the four-to-six-month hypothesis are unchanged ([tranche 01 S1](../research/LITERATURE-TRANCHE-01.md#s1)).

The adopted rubric fixes the comparison before any data are gathered ([rubric 0.4.0](../research/WORKLOAD-RUBRICS.md#selections), amended to 0.4.1 after first use and to [0.4.2](../research/WORKLOAD-RUBRICS.md#change-log) for saturated, exposed and non-flagship cases). Coding uses the SWE-Bench Pro public set, comparing only leaderboard rows run in one harness configuration; SWE-bench Verified serves as contamination-flagged history because its tasks have leaked into training data (CL-052, CL-053). Agents use τ²-bench, with its retrieval-heavy banking domain as a secondary set, and extraction uses a set built from this project's own attested filings. An open model **matches** a frontier release when its success rate is statistically no worse than the frontier model's by a margin that shrinks with task count (three points at 731 tasks, four at 278). Both the confirmed and the point-estimate match dates are reported. Each clock is summarized per task set by a Kaplan–Meier median lag, with follow-up ending when the source stops publishing if that comes before the study cutoff. The four-to-six-month hypothesis is judged in advance as consistent, refuted or inconclusive from that median's 95% interval. A set with fewer than five frontier references gets no label, and an interval without an upper limit is inconclusive. With few frontier releases, inconclusive is the likely first outcome.

The release-pair investigation will retain frontier releases without a match by the cutoff as censored records. It will also record configuration and endpoint availability, rather than treating a model-release date as immediate commercial readiness. The first Phase 1 tranche applies the rubric to history only ([coding history](../research/PHASE1-CODING-HISTORY.md), CL-055). SWE-bench Verified's "Bash Only" view runs 48 models in one minimal harness. On it, four of five Anthropic and OpenAI frontier references released in 2025 had an open-weight model that matched them statistically after 120 to 194 days, a Kaplan–Meier median of about 6.3 months. Point-estimate matches came sooner, with a median of about 3.2 months. Claude Opus 4.5 had no confirmed open match a year after release, although one open model came within a point after 80 days. These numbers are **contamination-flagged history** (CL-052). A second harness gives the same history with 2026 models ([OpenHands tranche](../research/PHASE1-CODING-OPENHANDS.md), CL-065). SWE-bench Verified run with the OpenHands agent covers five Claude references through Claude Opus 4.8. Open models confirmed a match for Claude Sonnet 4.5 only, after 170 days. The 170-day median rests on the early end of follow-up; censored at the study cutoff, it is not reached. Under the point-estimate rule they came within three points of three references in 41 to 114 days. By June 2026 the best open model trailed Claude Opus 4.8 by 7.4 points. The confirmed reading is inconclusive and the point-estimate reading falls below four months, but both are contamination-flagged. By the rubric's own rule they cannot date a catch-up or decide the hypothesis. They also shift with the match rule and harness version, and their interval has no upper bound, so they read "inconclusive". The first rubric version would have called that unbounded interval "consistent"; the author approved an amendment that closes the gap. Developers stopped reporting the contaminated benchmark, so the 2026 frontier models named in the filings are absent from it. The primary SWE-Bench Pro set now has per-task results for every run in the maintainers' public results bucket, rescored with the official rule ([primary coding tranche](../research/PHASE1-CODING-PRO.md), CL-060). In the maintainers' standard configuration, two frontier references qualify: Claude Sonnet 4 and Claude Sonnet 4.5. No open-weight model matched either by October 2025, when the per-task data end. The closest, GLM-4.5, trailed Claude Sonnet 4 by about seven points on the same 563 tasks, five months after Claude Sonnet 4's release. Two references are too few for a label, and the bucket holds no 2026 runs. On the author's decision, the 2026 gap is covered for now by Scale's published leaderboard aggregates, compared unpaired within one board and harness at a time (CL-061, CL-062). On the original set, the SWE-agent rows add four open models released after the references and three months of follow-up, still with no match for Claude Sonnet 4, Claude Sonnet 4.5 or Claude Opus 4.5 by January 2026. On the revised V2 set, the only harness that ran both kinds of model is mini-swe-agent. There, open models matched Claude Sonnet 5.5 and GPT-6.1 Sol within 16 to 17 days, and Kimi K3 and GLM-5.3 were already level before either release. Under rubric 0.4.2, adopted by the author on 2026-11-29, that reading is report-only and does not count toward the hypothesis. Every score in that group lies between 87% and 99%, where a three-point margin cannot separate models. The publisher attributes much of the public-set performance to training-time exposure. And stronger models from the same vendors, Claude Opus 5 and GPT-6 Astra, ran only in their own harnesses. On the 51 hardest tasks, five of the six open models scored 82 to 88% against Claude Sonnet 5.5's 71%, but 51 tasks are too few to declare a match. Own model runs for the workload and commercial clocks are paused. On 2026-11-29 the author directed that other projects' published results be researched and reused first, with own runs reserved for gaps they cannot fill ([third-party results survey](../research/THIRD-PARTY-RESULTS.md)). No model has been run. The extraction workload has no third-party results, so its clock waits on that decision.

The second Phase 1 tranche uses published τ²-bench rows that share one user simulator ([agent tranche](../research/PHASE1-AGENT-HISTORY.md), CL-056). On the adopted airline, retail and telecom tasks, both covered frontier references had a confirmed open-weight match: Claude Sonnet 4.5 by GLM-5 after 135 days, and Claude Opus 4.5 by Qwen3.5-397B-A17B after 84 days. Two references are too few for a label. The leaderboard stopped reporting these domains for new models in 2026, so no Anthropic or OpenAI release after GPT-5.2 is covered. The retrieval-heavy banking domain, now the secondary agent set, covers 2026 and tells a less settled story (CL-057). Open models confirmed matches for the two late-2025 references only after six to seven months. None of the five 2026 references has a confirmed match in rows evaluated through August. By the rubric's letter this set reads "refuted", because its interval lies just above six months (CL-058). The label is fragile: it rests on two matches, and the newer references were followed for at most five months. Censored at the study cutoff, it is inconclusive. If a later open checkpoint counted for the hosted model it shares a name with, it would be consistent; the rubric counts only released checkpoints. Open weights are dated here by when they became downloadable, not by hosted launch. The commercial clock also needs market availability. By the cutoff, six of the seven candidates for own runs met the rubric's availability conditions, each through three to fifteen independent hosts with public per-token prices ([availability note](../research/PHASE1-COMMERCIAL-AVAILABILITY.md), CL-059). For these models, the commercial clock will be set by the workload match rather than by hosting. The registry dates are upper bounds, from 11 to 185 days after the weights became downloadable, and the early ones are loose. Terminal-Bench, the other secondary agent set, became evaluable once its per-trial leaderboard data were found on Hugging Face ([Terminal-Bench tranche](../research/PHASE1-AGENT-TERMINAL-BENCH.md), CL-063). Under its neutral Terminus 2 harness, the open models released by February 2026 trailed the reference GPT-5.3-Codex by 22 to 31 points on terminal tasks (14 counting GLM-5), and were less reliable across five trials. No open model matched it by the last run on 2026-03-30. One reference is too few for a label, and the most competitive open run, GLM-5, used an unconfirmed checkpoint and counts only as a sensitivity.

**Published lag estimates.** Other researchers' estimates of the open-closed lag in 2026 overlap the four-to-six-month frame without settling it ([tranche 02 §3](../research/LITERATURE-TRANCHE-02.md#lit02-lag), CL-073):
- Epoch AI: about four months on its Capabilities Index, or six under a stricter rule, which it says may understate the gap.
- The UK AI Security Institute: 4 to 7 months on cyber tasks, down from 6 to 10.
- Mozilla: about 4.4 months on METR time horizons.
- Helmcode: 2 to 11 months, by task.

These are index-level, frontier-to-frontier comparisons, not the paired, margin-tested clocks above. They are context and do not decide the hypothesis.

Benchmark design also moves the answer (CL-074). When Artificial Analysis rebuilt its index, moving most of it to private or held-out tests, the open-weights gap widened from 3 points to 12, and the best released-weight models stood 26 points behind the leader. Epoch reports evidence that open models tend to do worse on private benchmarks. This is the risk the rubric's contamination, exposure and saturation flags guard against.

**F03 — Release-pair clocks (live; benchmark clock only):** `equivalency.html#release-pairs`. For each frontier reference, the view shows the first confirmed and the first nominal open-weight match with the lag in days, or an explicit “not observed by” state with the censored duration and the date follow-up ended. It covers the primary SWE-Bench Pro coding set, the primary τ²-bench agent set, its banking and Terminal-Bench secondary sets, and the contamination-flagged coding history in two harnesses, each with its own decision-rule label. The workload and commercial clocks are marked not evaluated, and the uncovered task sets are listed. Static caption: two SWE-Bench Pro references, neither matched when the per-task data end on 2025-10-22 (insufficient references); on Scale's V2 aggregates in mini-swe-agent, two references were matched after 16 and 17 days but are report-only under rubric 0.4.2 because the set is saturated (insufficient references); two τ²-bench references, matched after 84 and 135 days (insufficient references); one Terminal-Bench reference, not matched by 2026-03-30 and censored at 53 days (insufficient references); two of seven banking references, matched after 187 and 204 days (refuted, fragile); four of five coding-history references, matched after 120 to 194 days, with Claude Opus 4.5 censored (inconclusive); in the OpenHands harness, one of five matched after 170 days (inconclusive). Return: `paper.html#p04`.

**Research backing:** [R03](../research/INDEPENDENT-EVIDENCE.md#r03), [tranche 01 S1](../research/LITERATURE-TRANCHE-01.md#s1), [rubric 0.4.0](../research/WORKLOAD-RUBRICS.md#selections), [coding history tranche](../research/PHASE1-CODING-HISTORY.md), [primary coding tranche](../research/PHASE1-CODING-PRO.md), W2/W3.

<a id="p05"></a>
## P05 — Demand response and the conditional rebound threshold

For a defined workload, use nonnegative price-elasticity magnitude `e`. With positive prices, the scenario demand ratio is `(P1/P0)^(-e)`. This is a modeling assumption about price response, not a fitted relationship. Identifying real elasticity requires variation that distinguishes price from capability, customer growth, budgets, routing and other changes. A simultaneous price reduction and revenue increase does not identify it by itself. The filings show exactly that pattern: from Q2 to Q3 2026 revenue rose $5.4B while the issuer attributes an offset of about $600M to price reductions with new model versions and contractual discounts (CL-004). New models, products and customers arrived in the same quarter, so the observation is co-movement, not an elasticity estimate. The literature tranche adds named confounders for any future estimate: supply-injected volume, channel substitution, subsidies, low-value context re-reading, base effects, budget rationing and relocation from metered cloud to owned hardware. Relocation moves load out of a provider's revenue without removing it from the grid ([SRC-022](../SOURCES.md#src-022); [tranche 01 S4](../research/LITERATURE-TRANCHE-01.md#s4)).

A further obstacle is specific to this case. The issuer says it has consistently operated with customer demand exceeding available compute, and that it has changed usage and rate limits (CL-026). When supply binds, observed usage measures capacity allocated, not demand at the posted price; non-price rationing changes the effective price without changing the list price; and new capacity arrived in the same quarter as the reported price cuts. Revenue is mainly consumption-based and not under long-term contracts (CL-027), so a demand response would show up quickly, but the quarterly series cannot isolate it. While the constraint binds, near-term energy use may follow **delivered capacity** more than price response, which ties this section to the commitments in P06 and the stress boundaries in P09. That is a framing hypothesis for review. The [identification note](../research/W4-DEMAND-IDENTIFICATION.md) lists confounders and candidate strategies, each with the data it would need; none is feasible with evidence in hand.

Facility energy is expected attempted work times IT energy per attempt times matched PUE. Under the declared repeated-attempt model, successful task demand `S` and success rate `s>0` imply expected attempts `S/s`. Combining these definitions gives:

```text
E1/E0 = (P1/P0)^(-e) × (s0/s1) × (I1/I0) × (p1/p0)
```

If price and IT energy per attempt both decline by factor `g`, with `0<g<1` and success/PUE unchanged, `E1/E0=g^(1-e)`. Thus the threshold `e=1` is a conditional analytical result (CL-013), not a universal rule. It concerns direct rebound only. UKERC's review distinguishes direct rebound from the indirect and economy-wide effects that this identity leaves out (CL-076). Partial pass-through, quality changes, routing and changed facility intensity can move the boundary.

**F04 — Rebound threshold (live, illustrative):** `rebound.html#elasticity-threshold`. The explorer computes the threshold `e*=ln(k)/ln(q)` and the energy ratio across elasticities with the shared `task-energy/0.4.0` engine; every input is a declared scenario value, not a measurement. Static caption: under the stated proportional conditions, energy falls for `e<1`, stays unchanged for `e=1`, and rises for `e>1`; changing other conditions requires recalculation. Return: `paper.html#p05`.

**Research backing:** [R05](../research/INDEPENDENT-EVIDENCE.md#r05), [W4 identification note](../research/W4-DEMAND-IDENTIFICATION.md), [specification modeling rules](../SPECIFICATION.md#8-modeling-rules-and-edge-cases), W4/W7. No actual elasticity estimate is available.

<a id="p06"></a>
## P06 — Provider economics and committed capacity

Open-model substitution may change who serves a workload without reducing aggregate useful-task demand. A frontier lab could retain high-value tasks while losing repeatable price-sensitive traffic; conversely, product integration, governance, reliability and migration costs could slow substitution. These are hypotheses to investigate, not findings about Anthropic's realized margins.

Capacity economics must distinguish installed, available, contractually committed, and economically demanded capacity, with compatible units and delivery dates. Price pressure does not automatically imply insolvency. Cancellation rights, financing conditions, contract amendments, hardware usability, fixed obligations and realized utilization require contract-level evidence.

The initial research candidates are CoreWeave, Nebius, Lambda and Crusoe for infrastructure, and Together AI, Fireworks AI and Baseten for managed inference. They are research cohorts, not a list of Anthropic counterparties or a ranking.

The final prospectus states aggregate contractual obligations and commitments of about $900.9B, substantially all compute and infrastructure, as of and after September 30, 2026 (CL-020). This replaces Amendment 1's $895.4B, which the initial draft carried (CL-005, superseded); the whole change is $5.5B of commitments signed after the quarter. Exposure is not one number. About $186.2B is subject to termination rights or contingent conditions, and an estimated $150–175B of variable arrangements is excluded from the total (CL-021). The named arrangements, including Amazon, Google, Microsoft, SpaceXAI, Broadcom and AMD, use different instruments, terms and conditions and must not be summed (CL-022).

Of the seven research candidates, only Lambda is named as a counterparty: about $41.3B of agreements into 2034, with fees only as capacity is delivered and accepted, of which an August 2026 agreement of about $34.9B is currently terminable by either party because Lambda did not secure a facility lease in time (CL-023). Nscale and Fluidstack are also named. The other six candidates are not named in these documents, which is not evidence that no relationship exists. This gives the provider chapter one evidenced, explicitly fragile edge, and shows why delivery and financing conditions matter more than headline totals ([W1 §5–6](../research/W1-FILING-RECONSTRUCTION.md#w1-commitments)).

The providers' own disclosures add a second edge and some scale, but not the field that matters most ([W5 note](../research/W5-PROVIDER-PROFILES.md#w5-findings)).
- **A second edge, announced only by the provider.** CoreWeave announced a multi-year Anthropic agreement on 2026-04-10, phased and with no amount, and the later S-1 does not name CoreWeave (CL-067). It is shown as company-announced, outside any commitment total.
- **Where both are given, contracted capacity runs well ahead of active capacity.** CoreWeave reports 1.7+ GW active and 4.6+ GW contracted. Crusoe reports 1+ GW operational, 6+ GW contracted and over $140B of contracted value. Nebius reports more than 4 GW contracted, without an active figure, and Q3 2026 capital expenditure of $7.3B against revenue of $980.8M (CL-068).
- **The build-outs are externally financed.** Lambda's $1.008B investment-grade loan is backed by two hyperscale customers' contracted cash flows. Nebius has a $3.5B, 364-day facility from Citi, and Crusoe raised a $3.9B Series F (CL-068).
- **No one discloses utilization.** The three managed-inference platforms disclose no capacity or money figures at all; what they show is hosting the open candidates (CL-069).

These are company statements with differing definitions, so they are not summed or ranked. CoreWeave's and Nebius's filings are requested to replace them where possible.

**F05 — Commitment exposure (live; commitments located and verified, provider profiles for review):** `providers.html#commitment-exposure`. The view shows the issuer's decomposition of the aggregate, the excluded variable estimate and the conditional amount as a characteristic rather than a component, the named arrangements with their instruments and revisions, and the seven research candidates' profiles, each value with its status, date and source and each gap with its reason. Static caption: separate fixed, variable, conditional and excluded commitments; show the evidenced Lambda edge with its termination status; retain unknown relationships and incompatible metrics. No summed exposure across instruments. Return: `paper.html#p06`.

**Research backing:** [W1 §5–6](../research/W1-FILING-RECONSTRUCTION.md#w1-commitments); CL-012/CL-020–CL-023 located and verified (2026-11-28). [W5 provider profiles](../research/W5-PROVIDER-PROFILES.md) (first pass, 2026-11-29); CL-067–CL-069. Filing text for CoreWeave and Nebius is requested ([R4](../research/DATA-REQUESTS.md#r4-provider-filings)).

<a id="p07"></a>
## P07 — Operational energy, geography, and excluded impacts

Sector energy reports provide context, not a shortcut to company allocation. LBNL's 2024 report to Congress, now read in full, estimates US data-center electricity at 176 TWh in 2023 (4.4% of US use) and 325–580 TWh in 2028 ([SRC-007](../SOURCES.md#src-007), CL-072). It builds these bottom-up from an installed base of equipment. Its own water and emissions section uses about 178 TWh for the same year, a discrepancy we record rather than resolve. Direct on-site water was 66 billion litres. Water consumed through electricity generation was nearly 800 billion litres, about twelve times as much. That is why direct and indirect water are reported separately below. The IEA's global report could not be retrieved and stays indexed-only ([SRC-008](../SOURCES.md#src-008), CL-010). Neither total is inserted into the company model.

Operational electricity, historical emissions accounting, fixed-grid marginal response, and long-run effects of persistent load are different questions. Indexed EPA and Cambium records identify candidate methods, but annual inventory rates and long-run modeled rates are not interchangeable ([SRC-012](../SOURCES.md#src-012), CL-018; [SRC-013](../SOURCES.md#src-013), CL-019). Each calculation must disclose year, geography, units, factor type, grid assumptions, and coverage.

**Where Anthropic's capacity is, the evidence mostly does not say** ([W6 note](../research/W6-LOCATION-COVERAGE.md#w6-coverage), CL-070).
- Of eleven capacity arrangements, one is located to a county: Amazon's Project Rainier has a site in St. Joseph County, Indiana.
- One is located to states: Fluidstack's data centers are in Texas and New York.
- One is located only to the country: Broadcom's equipment leases, through the prospectus's statement that Anthropic's own (Direct) data-center projects are "primarily in the United States". That statement does not cover capacity bought as a cloud service.
- The other eight, every cloud arrangement except Amazon's plus CoreWeave's announced agreement, have no location in any source.
- No source gives any site's capacity or share of Anthropic's load.

So an Anthropic emission factor cannot be computed, and this draft does not compute one.

What the evidence does show is how much location would matter (CL-071).
- A megawatt-hour at the annual-average rate emits 661.0 kg of CO₂ in Indiana, 348.5 in Texas and 211.0 in New York. The US average is 348.0, and the spread across states is about 45-fold.
- New York's own subregions run from 109.8 to 535.5 kg, so even a state does not fix the factor.

These are sensitivities, not allocations.

Unlocated capacity remains unlocated; US factors are not applied to non-US commitments. Direct cooling water is separate from electricity-generation water, and both are distinct from embodied/construction impacts. Missing factors produce unknowns or clearly labeled sensitivity scenarios, not zero impact.

**F06 — Location coverage (live, for review):** `impacts.html#location-coverage`. The view shows each capacity arrangement's location evidence and source, eGRID2023 factors for the evidenced states beside the US and the extreme states, New York's subregion spread, and LBNL's sector boundaries with page locators. Static caption: two of eleven arrangements have a sub-national location, one a country, and eight none; no load share is known anywhere, so no factor is allocated. There is no regional capacity allocation or company energy total in this draft. Return: `paper.html#p07`.

Secondary energy figures in the tranche illustrate the boundary problem. One estimate converts chip power ratings into about 29.6 GW of AI data-center capacity using a roughly 2.5× multiplier (CL-049). Modeled per-prompt estimates span roughly 5 to 23 Wh depending on model and reasoning setting (CL-050). Neither is company metering, and neither is energy per successful task. Both are order-of-magnitude context only ([tranche 01 S5](../research/LITERATURE-TRANCHE-01.md#s5)).

**Research backing:** [R04](../research/INDEPENDENT-EVIDENCE.md#r04), [tranche 01 S5](../research/LITERATURE-TRANCHE-01.md#s5), [W6 location coverage](../research/W6-LOCATION-COVERAGE.md) (first pass, 2026-11-29); CL-070–CL-072.

<a id="p08"></a>
## P08 — Deterministic futures: synthetic checks before empirical results

The first scenario families are efficient abundance, rebound acceleration, and demand air pocket / open-model substitution. They are not forecasts or calibrated probabilities. Their implementation must separate exogenous task demand, price response, model routing, success rates and physical intensity, without applying the same demand response repeatedly.

Before company calibration, the following checks expose the accounting logic (CL-014). Baseline desired successful tasks are 100, success rate is 0.5, IT energy is 0.01 kWh per attempt and PUE is 1.2. Baseline expected attempts are 200 and facility energy is 2.4 kWh.

| Synthetic check | Price ratio | IT intensity ratio | Elasticity magnitude | Facility energy | Meaning |
| --- | --- | --- | --- | --- | --- |
| Baseline | 1 | 1 | Response not applied | 2.4 kWh | Accounting fixture |
| Halved price/intensity | 0.5 | 0.5 | 1 | 2.4 kWh | Conditional break-even |
| Halved price/intensity | 0.5 | 0.5 | 2 | 4.8 kWh | Illustrative rebound, not observed AI demand |

These examples are verified arithmetic, not research measurements. The actual three futures, calibration and versioned run manifests have not been implemented. Without sufficient data, the eventual tool must label its results indexed or assumed rather than imply empirical absolute company energy.

**F07 — Scenario comparison (live, illustrative):** `rebound.html#scenario-comparison`. Three uncalibrated indexed futures (efficient abundance, rebound acceleration, demand air pocket / open-model substitution) with editable inputs, field-level errors, sensitivity and exportable run manifests that replay inputs and results with the pinned model version. Static fallback: the table above and the declared equations. Return: `paper.html#p08`.

**Research backing:** [R05](../research/INDEPENDENT-EVIDENCE.md#r05), W7; real scenario results pending.

<a id="p09"></a>
## P09 — Uncertainty and reverse stress tests

Monte Carlo methods can propagate declared uncertainty but do not transform assumed distributions into measured event probabilities. Distribution choice, parameter correlations, seeds, failures, and model/data versions must accompany the results. No stochastic trials have been run for this paper.

The initial reverse tests investigate compute-cost pressure, committed-capacity mismatch, and regional power constraints. The two illustrative financial/capacity boundaries are expense above 60% of revenue and use below 60% of available committed capacity, respectively, for four consecutive comparable quarters. The regional boundary compares required load with documented deliverable supply in a matched period.

These are research triggers, not solvency, covenant, climate, or community acceptability certificates. Applying the compute-pressure trigger to the reported quarters shows why (CL-025): expense exceeded 60% of revenue in every 2025 quarter (251%, 177%, 148%, 144%) and in Q1-2026 (72%), so the four-quarter boundary was met during 2025, a period when revenue grew more than fivefold while committed capacity came online. Q2 and Q3 2026 were 48% and 58%. Crossing the boundary during a deliberate ramp is not a failure signal, and continuity across 2025–2026 depends on the composition change noted in P03 ([W1 §7](../research/W1-FILING-RECONSTRUCTION.md#w1-stress)). The capacity-use and regional-power tests remain unevaluated: the filings disclose no utilization or facility-level supply. A search finding no breach within its domain is not evidence of safety outside that domain; claiming a minimal shock requires publishing the search method and admissible assumptions.

**F08 — Stress boundaries (live for compute pressure only):** `uncertainty.html#stress-boundaries`. The view evaluates the compute-pressure history with an adjustable illustrative threshold and shows capacity use, regional power and Monte Carlo as insufficient evidence or not yet run. Static fallback: the three definitions above; the compute-pressure history as a derived table with its comparability caveat; “insufficient evidence” for capacity use and regional power. No forward probability. Return: `paper.html#p09`.

**Research backing:** [PLAN §3 W7](../PLAN.md#3-evidence-work-packages), [specification](../SPECIFICATION.md#8-modeling-rules-and-edge-cases), W5/W6/W7.

<a id="p10"></a>
## P10 — Distributional consequences and contestability

A useful task can benefit one group while shifting infrastructure burdens to another. The research therefore retains questions about affordability, water, land, noise, pollution and who participates in decisions, even where the initial quantitative boundary is operational electricity and emissions. Omitting an impact from a numerical total does not establish its absence.

Affected communities are participants who can contest sources, boundaries and acceptable tradeoffs, not merely constraints in a simulation. No stakeholder consultation or community-threshold agreement is claimed here.

The first community evidence records statements made about communities, not by them ([W6 note §5](../research/W6-LOCATION-COVERAGE.md#w6-community)).
- **Anthropic's commitments.** In February 2026 Anthropic committed to pay 100% of the grid upgrades needed to interconnect its data centers. It also committed to bring net-new generation online or cover estimated demand-driven price increases, and to curtail at peak demand (CL-077).
- **Their scope.** It makes these commitments directly only where it develops data centers with partners. For capacity leased in existing data centers it is "exploring further ways". The share of its capacity in partner-developed data centers is not disclosed, and most of its named arrangements are cloud purchases (CL-070), which the pledges do not address.
- **Contest, in the prospectus.** The prospectus treats community contest as a business risk: moratoriums under consideration, New York's permitting pause, Texas's curtailment rules, and opposition that is "more organized and coordinated" (CL-078). New York and Texas are also the two states where Anthropic's Fluidstack sites are announced, a coincidence of record rather than evidence of cause.
- **The provider cohort.** Among the provider candidates, ratepayer protection appears both as a company pledge (Lambda in Alabama) and as compliance with a named state act (Lambda in Oklahoma).

None of this shows whether a pledge has been kept, or how residents weigh the trade-offs. Those remain open questions for reviewers and, eventually, for the communities themselves.

**F09 — Community evidence (live, for review):** `impacts.html#community-evidence`. The view lists each documented commitment, benefit, contest and rule with its party, place, standing and source. Anthropic's own items are grouped apart from the provider cohort's. Static caption: identify who benefits, who bears burdens, documented local evidence, exclusions, and who can challenge an assumption. No invented community score or threshold is supplied. Return: `paper.html#p10`.

**Research backing:** [R04](../research/INDEPENDENT-EVIDENCE.md#r04), the [initial ethical review questions](../INITIAL-RESEARCH.md#13-ethical-tech-colab-review-questions), [W6 note §5](../research/W6-LOCATION-COVERAGE.md#w6-community) (first pass, 2026-11-29); CL-077, CL-078.

<a id="p11"></a>
## P11 — Discussion, limits, and review questions

The present contribution is a bounded method and provisional synthesis, not an empirical verdict about Anthropic, neocloud viability, or total AI energy. The derived rebound identity supplies a conditional boundary, while the literature leads motivate multiple possible regimes and measurable workload definitions. Much of the central evidence remains to be acquired and inspected.

The first filing pass confirmed four of the five initial figures and superseded the fifth; later passes and review can still correct numbers or change the case-study framing. Failure to authenticate the anchor must produce an evidence-gap analysis, not a modeled company result. Failure of the six-month hypothesis is a valid finding. Future results should distinguish task price, workload growth, model substitution, provider allocation and facility intensity rather than report one efficiency score.

Still unknown after the first literature tranche ([S7](../research/LITERATURE-TRANCHE-01.md#s7)) and Phase 1:
- a benchmark-clock distribution on a primary task set with enough frontier references to label (Phase 1 reaches a label only on the secondary agent set, and that label is fragile);
- any workload- or commercial-clock lag;
- dollar cost and energy per successful task for any current model;
- whether token-efficiency gains offset rising test-time budgets;
- any identified AI price elasticity.

**Questions for review.** Each question points to the record a reviewer would check.

| Area | Question | Where to check |
| --- | --- | --- |
| Filing evidence | The author's financial review confirmed the W1 dispositions on 2026-11-28. Does an independent reviewer agree, including the four-quarter comparison across the 2026 change in expense composition? | [W1 §8–10](../research/W1-FILING-RECONSTRUCTION.md#w1-claims), `evidence.html#claims` |
| Commitments | Is treating the conditional $186.2B as a characteristic rather than a component the right reading? Should Nscale and Fluidstack enter the provider cohort? | [W1 §5–6](../research/W1-FILING-RECONSTRUCTION.md#w1-commitments), `providers.html` |
| Rubrics | Rubric `0.4.1` requires five references for a label and ends follow-up when a source stops publishing. The banking secondary set reads "refuted" on two matches: should a minimum number of matches, or of references followed for six months, also be required? | [Agent tranche §3–4](../research/PHASE1-AGENT-HISTORY.md#ph1a-issues), [rubric change log](../research/WORKLOAD-RUBRICS.md#change-log) |
| Equivalency | Are the three clocks and the separate “not comparable” status the right structure for P04? Is dating open models by weight availability, and counting only released checkpoints (the Qwen 3.8 Max case), right? | [Tranche 01 S1](../research/LITERATURE-TRANCHE-01.md#s1), [agent tranche §1](../research/PHASE1-AGENT-HISTORY.md#ph1a-method), `equivalency.html` |
| Third-party results | Terminal-Bench 2.0 and the OpenHands Index are ingested. Should SWE-rebench's aggregates enter next, and which remaining gaps would justify a scoped own-run proposal? Should OpenHands history need a same-version sensitivity? | [Survey §4–5](../research/THIRD-PARTY-RESULTS.md#tp-plan) |
| Provider edges | Should a provider's own announcement of an Anthropic agreement (CoreWeave) count as a sourced edge in F05 when the filings are silent? Should secondary statements be kept as unverified leads or dropped? | [W5 note §5](../research/W5-PROVIDER-PROFILES.md#w5-issues), `providers.html#provider-candidates` |
| Location evidence | Is showing factors for evidenced states acceptable when no load share is known? Which evidence should come next: utility or interconnection filings for named sites, Fluidstack's disclosures, or Anthropic's later reports? | [W6 note §6](../research/W6-LOCATION-COVERAGE.md#w6-issues), `impacts.html#location-coverage` |
| External lag estimates | Published estimates (Epoch 4 or 6 months, UK AISI 4–7, Mozilla 4.4, Helmcode 2–11) overlap the four-to-six-month frame. Should any enter the decision as a sensitivity, or stay context only? Should the two figures in the author's brief that later page updates overtook be noted in the brief? | [Tranche 02 §7](../research/LITERATURE-TRANCHE-02.md#lit02-issues) |
| Community participation | F09 records statements about communities, not by them. Should the next step be public-comment records (utility-commission dockets for the named sites) or reviewer outreach? | [W6 note §6](../research/W6-LOCATION-COVERAGE.md#w6-issues), `impacts.html#community-evidence` |
| Primary coding | The 2026 gap is covered by published aggregates; rubric `0.4.2` makes the saturated V2 reading report-only. Is the evidence-based definition of a non-flagship reference (a different model from the same vendor shown ahead by more than δ in another harness) the right one? | [Coding tranche §6.3](../research/PHASE1-CODING-PRO.md#ph1p-board-v2), [rubric change log](../research/WORKLOAD-RUBRICS.md#change-log) |
| Demand | Is the successful-task own-price elasticity the right estimand? Should the scenarios add a capacity-constrained regime? | [W4 note](../research/W4-DEMAND-IDENTIFICATION.md#w4-review) |
| Model | Are the indexed presets and the threshold explorer clear about what they are not? | [Data dictionary](../DATA-DICTIONARY.md), `rebound.html` |
| Stress triggers | Are the illustrative 60% triggers useful, given that the reported history crosses one during a ramp? | [W1 §7](../research/W1-FILING-RECONSTRUCTION.md#w1-stress), `uncertainty.html` |
| Traceability | Can every number be followed to a source line or a formula? | `evidence.html`, [extracted facts](../data/extracted/w1-filing-facts.csv) |
| Impacts | Which local impacts and participant perspectives are still missing? | P07, P10 |

Follow [PLAN milestones and dependencies](../PLAN.md#6-milestones-and-dependencies) and [the backlog](../BACKLOG.md) to see what is unfinished. The author approved the revised specification and plan/backlog on 2026-11-28. Three actual reviewers and resolution of blocking findings are still required before analytical release.

<a id="p12"></a>
## P12 — References, reproducibility, and version history

The following references are stable **discovery records**, not claims of completed primary-document review. Their exact available URLs, inspection scope, and limitations are maintained in the source register.

| Reference | Work | Use here |
| --- | --- | --- |
| [SRC-001](../SOURCES.md#src-001), [SRC-002](../SOURCES.md#src-002), [SRC-003](../SOURCES.md#src-003), [SRC-014](../SOURCES.md#src-014), [SRC-015](../SOURCES.md#src-015), [SRC-016](../SOURCES.md#src-016), [SRC-017](../SOURCES.md#src-017) | Received S-1/amendments/final/8-K text captures and chronology | P02/P03/P06; claim reconciliation pending, no PDF prerequisite |
| [SRC-004](../SOURCES.md#src-004) | Epoch AI, open/closed ECI gap | P04; indexed analysis, not commercial parity |
| [SRC-005](../SOURCES.md#src-005) | Luccioni, Jernite and Strubell, *Power Hungry Processing* | P03/P07; task-measurement method |
| [SRC-006](../SOURCES.md#src-006) | UKERC, rebound review | P01/P05; competing mechanisms |
| [SRC-007](../SOURCES.md#src-007), [SRC-008](../SOURCES.md#src-008) | LBNL US report; IEA *Energy and AI* | P07; sector context and scenario limits |
| [SRC-009](../SOURCES.md#src-009) | Masanet and colleagues, *Recalibrating global data center energy-use estimates* | P01/P11; historical counterpoint |
| [SRC-010](../SOURCES.md#src-010), [SRC-011](../SOURCES.md#src-011) | SWE-bench paper; OpenAI Verified announcement | P03/P04; coding rubric/harness provenance |
| [SRC-012](../SOURCES.md#src-012), [SRC-013](../SOURCES.md#src-013) | EPA eGRID FAQ; NREL Cambium documentation/data descriptions | P07; different emissions questions |
| CL-013/CL-014 in [CLAIM-LEDGER.csv](../CLAIM-LEDGER.csv) | Local algebra and synthetic checks | P05/P08; not empirical inputs |
| [SRC-020](../SOURCES.md#src-020)–[SRC-026](../SOURCES.md#src-026); [literature tranche 01](../research/LITERATURE-TRANCHE-01.md) | Four arXiv preprints (2026), Stanford AI Index 2026 Ch. 1, Anthropic provable-inference post | P01/P03/P04/P05/P07/P11; CL-040–CL-051; supplied local text, reviewed by the author 2026-11-29 as accurately reported; three files usable as attributed input (author decision 2026-11-28) |
| [Workload rubrics `0.4.0`](../research/WORKLOAD-RUBRICS.md#selections); [SRC-027](../SOURCES.md#src-027)–[SRC-031](../SOURCES.md#src-031) | Adopted coding, extraction and bounded-agent rubrics; task-set sources from indexed search | P03/P04; adopted 2026-11-28 (OQ-02) |
| [SRC-032](../SOURCES.md#src-032)–[SRC-034](../SOURCES.md#src-034); [coding](../research/PHASE1-CODING-HISTORY.md) and [agent](../research/PHASE1-AGENT-HISTORY.md) tranches | Pinned SWE-bench Verified Bash Only and τ²-bench leaderboard rows; open-weight register from indexed excerpts | P04; CL-055–CL-057; benchmark clock only |
| [SRC-037](../SOURCES.md#src-037), [SRC-038](../SOURCES.md#src-038); [coding tranche §6](../research/PHASE1-CODING-PRO.md#ph1p-board) | Scale's SWE-Bench Pro V1 and V2 leaderboard aggregates (factual fields only) and a release-date register (`node tools/evaluate-coding-pro-board.mjs --check`) | P04; CL-061, CL-062 |
| [SRC-036](../SOURCES.md#src-036); [primary coding tranche](../research/PHASE1-CODING-PRO.md) | SWE-Bench Pro per-task results from the maintainers' public bucket, rescored with the official rule (`node tools/evaluate-coding-pro.mjs --check`) | P04; CL-058, CL-060 |
| [W1 reconstruction](../research/W1-FILING-RECONSTRUCTION.md), [extracted facts](../data/extracted/w1-filing-facts.csv), [derived checks](../data/derived/w1-reconciliation-checks.csv) | Reproducible filing extraction (`node tools/extract-filing-facts.mjs --check`) | P02/P03/P05/P06/P09; CL-001–CL-005, CL-011/CL-012, CL-020–CL-025 |

**Reproducibility status:** The indexed rebound lab (F04/F07) uses the shared deterministic engine `task-energy/0.4.0`, defined in [DATA-DICTIONARY.md](../DATA-DICTIONARY.md), and exports run manifests (`frontier-half-life/run-manifest` 1.0.0) that replay its illustrative scenarios. No company-calibrated dataset or Monte Carlo trial set exists. Current algebra and synthetic inputs are fully shown in P05/P08 and [R05](../research/INDEPENDENT-EVIDENCE.md#r05). Later snapshots must pin paper, source/data/model versions and manifests; a live update must not silently change a reviewed result.

**v0.4, 2026-11-27:** Initial coordinated manuscript, independent literature synthesis, source-access triage, and synthetic identities. Primary filings are being gathered by the author; remediation is planned, not completed. The initial author is **yorkerhodes3**. Repository original work is MIT licensed; third-party materials retain their respective terms.

**v0.4 intake update, 2026-11-28:** Requested text intake complete; claim reconciliation pending. PDF retrieval waived by author; non-analytical demo shell authorized and revised specification/plan/backlog separately approved. Evidence cutoff stays 2026-11-27; analytical release is not approved.

**v0.4 W1 update, 2026-11-28:** Text-based filing reconstruction: located passages and line locators for all initial company claims; 22 derived checks pass; CL-005 superseded by CL-020; new claims CL-020–CL-025; P02/P03/P05/P06/P09 revised. All company claims remain unverified pending origin authentication and financial review.

**v0.4 F09 community evidence and milestone status, 2026-11-29:** A first community register of 13 quoted statements, each with its standing and no scores: Anthropic's ratepayer commitments and their scope (SRC-053, CL-077), and the prospectus's contest risks with the provider cohort's ratepayer terms (CL-078). F09 is live, so all nine figures now have a live view. P10 updated; M2 and M3 status recorded in the backlog.

**v0.4 Literature tranche 02, 2026-11-29:** 23 statements from the author's open-model brief (SRC-048) were checked against their primary sources: 19 verified, 2 discrepancies (probably overtaken by page updates), 2 not captured. The checks yield published lag estimates (CL-073), benchmark-design effects (CL-074) and contested cost per task (CL-075). UKERC's rebound summary report was read in full (CL-076). P01, P04, P05 and P11 updated.

**v0.4 W6 location coverage, 2026-11-29:** Location register for eleven capacity arrangements (CL-070), eGRID2023 factor sensitivity (SRC-047, CL-071) and LBNL's report read in full (CL-072). F06 is live on a new `impacts.html`; P07 updated. The IEA and Masanet sources remain indexed-only (403).

**v0.4 W5 provider profiles, 2026-11-29:** First pass over the seven provider candidates from their own releases, results and pages (SRC-041 to SRC-045). Each provider has ten fields with a status, date and source, and each gap has its reason. CoreWeave's company-announced Anthropic agreement is a second edge (CL-067). Capacity and financing are described without comparison (CL-068), and the disclosure gaps are recorded, utilization above all (CL-069). P06 and F05 updated. SEC filings are requested (R4).

**v0.4 OpenHands Index tranche, 2026-11-29:** SWE-bench Verified per-instance results with the OpenHands agent for 34 models through June 2026 (SRC-040). This is a second harness for the contamination-flagged coding history (CL-065). It also gives cost per resolved instance at list prices (CL-066). P03, P04, P11 and F03 updated.

**v0.4 Terminal-Bench tranche, 2026-11-29:** Per-trial Terminal-Bench 2.0 leaderboard data (SRC-039; Apache-2.0, sample-verified against Hugging Face). The Terminus 2 rows give one reference with no open match by 2026-03-30 (CL-063), and the first measured cost and tokens per successful trial (CL-064). The rubric `0.4.2` non-flagship rule is clarified to require a lead of more than δ. P03, P04, P11 and F03 updated.

**v0.4 rubric 0.4.2, 2026-11-29:** The author adopted the proposed amendment: saturated references (90% or more) are report-only, publisher-reported exposure is flagged like contamination, and non-flagship references stay out of the hypothesis decision. Applied to every Phase 1 clock, it changed no label; the V2 SWE-Bench Pro reading became report-only. The author also decided that Scale's figures may stay on Pages. P04, P11 and F03 updated.

**v0.4 SWE-Bench Pro aggregates, 2026-11-29:** On the author's decision, the 2026 SWE-Bench Pro gap is covered with Scale's published leaderboard aggregates (SRC-037), captured through GitHub Actions, with a release-date register (SRC-038). The comparison is unpaired, within one board, tab and harness at a time. The V1 SWE-agent rows show no match through January 2026 (CL-061). The V2 mini-swe-agent rows show matches against two non-flagship references on a saturated set (CL-062). Rubric `0.4.2` proposals raised; P00, P04, P11 and F03 updated.

**v0.4 review record and third-party direction, 2026-11-29:** The author's review of literature tranche 01 is recorded: CL-040–CL-051 are `verified` as accurately reported from the supplied texts. On the author's direction, own runs are paused in favour of researching third-party results. A survey ranks the reachable sources and lists the gaps that only own runs could fill (T-043). P00, P04 and P11 updated.

**v0.4 Phase 1 primary coding, 2026-11-29:** SWE-Bench Pro per-task results were fetched from the maintainers' public bucket, following their instructions, through GitHub Actions (SRC-036). Every bucket run is rescored with the official rule, and the maintainers' own files are kept beside it as a check. On the paired benchmark clock, two references have no open match by 2025-10-22 (CL-060); CL-058 updated; P04 revised.

**v0.4 commercial availability, 2026-11-28:** The T8 availability conditions were evaluated for the seven Phase 2 open candidates from 43 weekly extracts of a public price registry (SRC-035, CL-059): six met them by the cutoff, and Muse Spark Open is not evaluable. No commercial-clock date is claimed. P04 and F03 updated after snapshot r2.

**v0.4 review snapshot r2, 2026-11-28:** The git tag `v0.4-review.2` pins the commit containing this entry. PDFs of this reader and the evidence room, printed from that commit with every repository link pointing at the tag, are published under `docs/snapshots/v0.4-review.2/` with SHA-256 checksums. Changes since r1:
- the author's decisions;
- rubric `0.4.0`, then `0.4.1`;
- the Phase 1 benchmark clocks (CL-055–CL-058) and the live F03 view;
- the frozen `ffx-0.4` extraction set;
- the recorded financial review, with the 15 company claims now `verified`;
- the Phase 2 plan, with spend approved and nothing run;
- the lab design-system presentation.

Review comments should cite r2. This is still a review draft, not an analytical release.

**v0.4 Phase 2 preparation, 2026-11-28:** Extraction runner and scorer for `ffx-0.4` (rubric §3, T5, T6), a model registry with every entry unconfirmed, a staged run plan with ceilings, and data requests for SWE-Bench Pro and Terminal-Bench. Nothing has run and nothing has been spent. SWE-Bench Pro V2 (642 tasks, locked protocol) is noted and proposed for own coding runs in `0.4.2`.

**v0.4 rubric 0.4.1, 2026-11-28:** The approved amendment is applied to both Phase 1 tranches. The changes: labels need five references, an unreached limit is inconclusive, banking is the secondary agent set, only released checkpoints count as open, and follow-up ends at the source's last observation. Labels: τ²-bench primary, insufficient references; banking secondary, refuted (fragile; inconclusive at the study cutoff); coding history, inconclusive. CL-057 revised; CL-058 added; P00, P04 and F03 updated.

**v0.4 financial review and second author decisions, 2026-11-28:** The financial reviewer recorded the review of CL-001–CL-005, CL-011, CL-012 and CL-020–CL-027, which are now `verified`; CL-005 is verified as the Amendment 1 figure and stays superseded. The `ffx-0.4` gold is reviewed and frozen. The author approved rubric amendment `0.4.1` and Phase 2 spend within the per-model ceilings, kept the Bash Only view as one protocol, and will source SWE-Bench Pro data from another environment ([decisions](../SOURCES.md#author-decisions-2026-11-28b)). P00, P02, P03, P06 and the evidence room updated.

**v0.4 F03 and abstract, 2026-11-28:** The release-pair clocks view (F03) is live with the Phase 1 benchmark-clock data. P00 now states what those observations show and why they cannot test the hypothesis.

**v0.4 Phase 1 agent tranche, 2026-11-28:** τ²-bench benchmark clock from 46 pinned leaderboard rows (SRC-033), with an open-weight register (SRC-034) and claims CL-056 and CL-057; P04 revised. Proposed additions to amendment `0.4.1` and an erratum to `0.4.0` (retail has 114 tasks; pooled 278). **Correction:** the interval code understated Kaplan–Meier upper limits; the coding-history nominal interval changes from 2.1–4.9 to 2.1–6.3 months, and no other published value changed.

**v0.4 Phase 1 coding history, 2026-11-28:** First benchmark-clock tranche on the contamination-flagged SWE-bench Verified Bash Only protocol (CL-055, SRC-032); data-quality guard for inconsistent per-instance files; proposed T14 amendment `0.4.1` for the author.

**v0.4 rubric adoption, 2026-11-28:** The author approved the workload-rubric selections as proposed (rubric `0.4.0`, OQ-02 resolved). P03, P04, P11 and P12 updated; CL-052–CL-054 added. Phase 1 (no spend) begins.

**v0.4 author decisions, 2026-11-28:** The author attested the supplied filing copies authentic, named themself financial reviewer for now, and approved using the supplied literature files as attributed input ([decisions](../SOURCES.md#author-decisions-2026-11-28)). No claim changes state until the financial review is recorded. Workload-rubric selections were proposed separately for the author's review.

**Correction to snapshot r1, 2026-11-28:** The entry below says a GitHub pre-release attaches the PDF. Creating releases is not permitted for the session that produced the snapshot, so no release exists. The tag `v0.4-review.1` exists as described. The PDFs, printed from the tagged commit with every repository link pointing at the tag, are published at `docs/snapshots/v0.4-review.1/` with SHA-256 checksums and linked from the top of this reader. The snapshot text is left unchanged, so its PDF still contains the original sentence.

**v0.4 review snapshot r1, 2026-11-28:** The git tag `v0.4-review.1` pins the commit containing this entry: manuscript, claim ledger, figure registry, W1 extraction, model `task-energy/0.4.0` and manifest schema 1.0.0. A pre-release with the same tag attaches a PDF of this reader whose source links point at the tag, not at `main`. The live reader keeps changing; review comments should cite the snapshot. This is a review draft, not an analytical release.

**v0.4 demand-identification update, 2026-11-28:** T-018 note added; CL-026 (supply constraint and non-price rationing) and CL-027 (consumption-based revenue) located; P05 states why the filing series cannot identify an elasticity.

**v0.4 literature update, 2026-11-28:** Literature tranche 01 (SRC-020–SRC-026, CL-040–CL-051) and draft workload rubrics integrated into P01/P03/P04/P05/P07/P11/P12. No elasticity or open/closed lag is measured by any supplied source; CL-006 unchanged. The manuscript is published on Pages as the live reader (review draft).
