# Phase 1 — OpenHands Index tranche (coding history, second harness) — v0.4

| Field | Value |
| --- | --- |
| Initial author / coordinator | yorkerhodes3 |
| Prepared | 2026-11-29 under rubric [`0.4.2`](WORKLOAD-RUBRICS.md#change-log); step 2 of the [third-party results survey](THIRD-PARTY-RESULTS.md#tp-plan) (T-043) |
| Status | **Contamination-flagged history (T12), paired by instance.** Five frontier references. Confirmed rule: one match, label "inconclusive". Nominal rule: three matches within 41–114 days. Never the sole basis for dating a catch-up. Draft for review |
| Data | [Pinned extract](../data/raw/openhands-index/SOURCE.md) (SRC-040): 34 models × 500 SWE-bench Verified instances, resolved and cost, in one agent (OpenHands) |
| Reproduce | `node tools/evaluate-coding-openhands.mjs --check` (offline). Refetch: GitHub tarball of the pinned commit, then `node tools/extract-openhands-index.mjs --repo <dir>` |
| Outputs | [models](../data/derived/coding-openhands-models.csv) · [pairs](../data/derived/coding-openhands-pairs.csv) · [summary](../data/derived/coding-openhands-summary.json) |
| Feeds | Paper [P03](../paper/PAPER-DRAFT.md#p03) and [P04](../paper/PAPER-DRAFT.md#p04); claims CL-058 (updated), CL-065, CL-066; BACKLOG T-043 |

<a id="oh-method"></a>
## 1. Method and interpretation choices

1. **Set and protocol.** These are SWE-bench Verified's 500 instances run with the OpenHands agent: a second harness for the contamination-flagged coding history, never mixed with the Bash Only view (T12). OpenHands versions differ by model, from v1.8.3 to v1.28.0. As the author decided for Bash Only on 2026-11-28, the versions are kept as one protocol, and each row records its version.
2. **Paired by instance**, δ = 3 points (T1). Every per-instance file reproduces its published score.
3. **References (T9).** An Anthropic or OpenAI model that beats every earlier one, from 2025 on. These are:
   - Claude Sonnet 4.5 (74.2%);
   - Claude Opus 4.5 (76.6%);
   - Claude Opus 4.6 (76.8%);
   - Claude Opus 4.7 (81.6%);
   - Claude Opus 4.8 (83.8%);
   - Claude Fable 5 (95.8%), which is saturated and therefore report-only under rubric `0.4.2`.

   No OpenAI model set a record in this harness: GPT-5.5 reached 78.2%. The index runs one harness, so the T9 non-flagship test cannot apply.
4. **Dates.** Release dates and open-weight status come from the index's metadata, entered by its maintainers with a sourced quote. They are not checked against the project's register. For models in both, they differ by 1 to 35 days: GPT-5.2-Codex (7 days later here than SRC-032), Gemini-3-Flash (5 days later), Qwen3-Coder-480B (1 day later), MiniMax-M2.5 (1 day earlier), GLM-4.7 (1 day earlier than the Terminal-Bench register) and Gemini-3.1-Pro (35 days earlier than τ²-bench's Preview row). None of them is a reference or a first match, so no result changes.
5. **Follow-up (T13)** ends at the index's last SWE-bench submission, 2026-06-12. The reading censored at 2026-11-30 is reported beside it.

<a id="oh-results"></a>
## 2. Results (500 instances, δ = 3)

| Frontier reference (released, resolved) | First confirmed open match | First nominal match | Status |
| --- | --- | --- | --- |
| Claude Sonnet 4.5 (2025-09-29, 74.2%) | MiniMax-M2.7 (2026-03-18, 75.6%; +1.4 pts, bound −1.25), **170 d** | DeepSeek-V3.2-Reasoner (2025-12-01, 71.6%), 63 d | confirmed match |
| Claude Opus 4.5 (2025-11-24, 76.6%) | — | MiniMax-M2.7, 114 d | not observed by 2026-06-12: 200 d |
| Claude Opus 4.6 (2026-02-05, 76.8%) | — | MiniMax-M2.7, 41 d | not observed: 127 d |
| Claude Opus 4.7 (2026-04-16, 81.6%) | — | — | not observed: 57 d |
| Claude Opus 4.8 (2026-05-28, 83.8%) | — | — | not observed: 15 d |
| Claude Fable 5 (2026-06-09, 95.8%) | — | — | report only (saturated) |

| Summary (five references) | Matches | Kaplan–Meier median | 95% interval | T14 label |
| --- | --- | ---: | --- | --- |
| Confirmed (primary) | 1 | 5.6 months (170 d) | 5.6 – not reached | inconclusive |
| Confirmed, censored at 2026-11-30 | 1 | not reached | 5.6 – not reached | inconclusive |
| Nominal | 3 | 2.1 months (63 d) | 1.3 – 3.7 months (41–114 d) | refuted (faster than four months) |

**What this shows.** This is the first coding set in the project with enough references for a T14 label, and it is contamination-flagged.
- **Confirmed rule:** open models caught Claude Sonnet 4.5 after 5.6 months. The 5.6-month median comes only from the early end of follow-up. Censored at the study cutoff instead, all five references stay at risk on day 170 and the median is not reached. By June 2026 they had not caught any Claude Opus release from 4.5 on. The best open model then, MiniMax-M3 (76.4%, 2026-06-01), trailed Claude Opus 4.8 by 7.4 points.
- **Point-estimate rule:** open models came within three points of three references in 41 to 114 days, faster than the four-to-six-month frame.

The two rules disagree because the open models' leads are small and noisy against a three-point margin.

**What it cannot show.**
- **Contamination.** Verified's tasks are contaminated (CL-052). Under T12 this set never dates a catch-up on its own.
- **Versions.** OpenHands versions improved over the period, so later models may gain from the harness as well as the model.

<a id="oh-cost"></a>
## 3. Cost per resolved instance (W2; descriptive)

Costs are as recorded at each run's provider prices. The index lists the list prices per million input and output tokens. Models with more than 2% zero-cost instances are left out.

Costs here are summed per-instance records, because they can be audited and paired with outcomes. They run below the index's published cost per instance, which is rounded to cents and whose derivation is not documented. Nineteen of 34 models differ by more than 1%, all but two of them lower, by up to 9.7% (MiniMax-M3). On the published figures, MiniMax-M3 costs $0.22 per resolved instance, Claude Opus 4.7 $1.63, Claude Opus 4.5 $2.38 and Claude Opus 4.8 $0.89. The patterns below do not change.

| Model (resolved) | List price, input / output ($ per M tokens) | Cost per resolved instance |
| --- | --- | ---: |
| Claude Opus 4.5 (76.6%) | 5 / 25 | $2.34 |
| Claude Opus 4.6 (76.8%) | 5 / 25 | $1.01 |
| Claude Opus 4.7 (81.6%) | 5 / 25 | $1.56 |
| Claude Opus 4.8 (83.8%) | 5 / 25 | $0.89 |
| GPT-5.5 (78.2%) | 5 / 30 | $1.93 |
| GLM-5.1 (75.0%) | 1 / 3.2 | $2.04 |
| Kimi-K2.6 (74.6%) | 0.95 / 4 | $0.89 |
| GLM-4.7 (73.4%) | 0.28 / 1.11 | $0.70 |
| MiniMax-M2.7 (75.6%) | 0.3 / 1.2 | $0.24 |
| MiniMax-M3 (76.4%) | 0.6 / 2.4 | $0.20 |
| DeepSeek-V4-Pro (73.2%) | 0.435 / 0.87 | $0.05 |

Two patterns stand out:
- **At unchanged list prices, Claude Opus's cost per resolved instance fell from $2.34 to $0.89** between Opus 4.5 and Opus 4.8, while the resolved share rose 7.2 points. The fall was not steady: Opus 4.7 cost $1.56. This is efficiency per successful task, not per token. The harness also changed (v1.8.3 to v1.24.0), so it cannot all be credited to the model.
- **The open models closest to Claude Opus 4.8 range from about a sixteenth of its cost to more than twice it, while resolving 7 to 11 points fewer instances.** Against Claude Opus 4.8's $0.89 (83.8%), the six evaluated open models at 73% or more are: MiniMax-M3 $0.20 (76.4%), MiniMax-M2.7 $0.24 (75.6%), GLM-5.1 $2.04 (75.0%), Kimi-K2.6 $0.89 (74.6%), GLM-4.7 $0.70 (73.4%) and DeepSeek-V4-Pro $0.05 (73.2%). On quality they sit near Claude Opus 4.5 and 4.6 (76.6% and 76.8%), which cost $2.34 and $1.01. That spread is what the commercial clock and the rebound question depend on. These are list prices on the index's chosen providers, not like-for-like serving costs (T7, T8).

<a id="oh-issues"></a>
## 4. Issues raised for the author

1. **A label on flagged history.** This set carries a label, inconclusive (confirmed) and refuted (nominal), but T12 forbids it from deciding the hypothesis alone. It is shown as history beside the primary sets, which remain unlabelled.
2. **Harness versions.** Should a same-version sensitivity be required? Most January 2026 runs used v1.8.3, and later runs used newer versions.
