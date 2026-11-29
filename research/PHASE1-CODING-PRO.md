# Phase 1 — primary coding tranche (SWE-Bench Pro per-task results) — v0.4

| Field | Value |
| --- | --- |
| Initial author / coordinator | yorkerhodes3 |
| Prepared | 2026-11-29 under rubric [`0.4.1`](WORKLOAD-RUBRICS.md#change-log); §6 added the same day after the author chose to capture the 2026 gap with aggregates |
| Status | **Benchmark clock, paired by task (§1–5).** Two frontier references, no open-weight match by 2025-10-22, when the per-task data end: label "insufficient references". **Published aggregates (§6),** unpaired. On V1 SWE-agent rows, no match through 2026-01-27. On V2 mini-swe-agent rows, open models match two non-flagship 2026 references, but the scores are saturated. Every set reads "insufficient references". Draft for review |
| Data | [Pinned extract](../data/raw/swebench-pro/SOURCE.md) (SRC-036): every per-task test report in the maintainers' public bucket, rescored with the official rule; the maintainers' nine GitHub files kept alongside; SHA-256 checksums in `MANIFEST.csv` |
| Reproduce | `node tools/evaluate-coding-pro.mjs --check` and `node tools/evaluate-coding-pro-board.mjs --check` (offline). Refetch: run the `fetch-swebench-pro` workflow, then `node tools/score-swebench-pro.mjs --fetch <dir> --hf <dir>`; for the boards, run `capture-web`, then `node tools/extract-scale-leaderboard.mjs --capture <dir>` |
| Outputs | Per-task: [models](../data/derived/coding-pro-models.csv) · [pairs](../data/derived/coding-pro-pairs.csv) · [gaps](../data/derived/coding-pro-gaps.csv) · [summary](../data/derived/coding-pro-summary.json). Aggregates: [groups](../data/derived/coding-pro-board-groups.csv) · [pairs](../data/derived/coding-pro-board-pairs.csv) · [gaps](../data/derived/coding-pro-board-gaps.csv) · [summary](../data/derived/coding-pro-board-summary.json) |
| Feeds | Paper [P04](../paper/PAPER-DRAFT.md#p04); claims CL-058 (updated), CL-060–CL-062; BACKLOG T-015; [data request R1](DATA-REQUESTS.md#r1-swebench-pro) |

<a id="ph1p-fetch"></a>
## 1. How the data were obtained

The repository's instructions (`traj/README.md`) say results and trajectories are in the public bucket `s3://scaleapi-results/swe-bench-pro/` and ask for an AWS account. The bucket turned out to allow anonymous reads, so no account was created. The build sandbox cannot resolve S3, so a GitHub Actions workflow in this repository did the fetch and uploaded the files as a build artifact. It never writes to the repository. The fetch kept:
- all 10,271 per-task test reports;
- a summary of each of the 10,598 trajectories, read from the end of the file. The summary has the exit status, API calls, tokens, the cost SWE-agent logged, and the model name and limits the run recorded.

The roughly 123 GB of trajectories were never downloaded.

A second workflow step read the Hugging Face dataset's full history. This gives the test lists as they stood when the runs were scored. Details and checksums are in the [source record](../data/raw/swebench-pro/SOURCE.md).

<a id="ph1p-method"></a>
## 2. Method and interpretation choices

1. **Protocol (rubric §0.2).** Only the maintainers' standard configuration counts: SWE-agent, a 250-call limit and uncapped cost. The six rows on their results page that ran this way are used:
   - Claude Sonnet 4, Claude Sonnet 4.5, Claude Haiku 4.5 and GPT-5 (high);
   - two open-weight models, Kimi K2 Instruct and GLM-4.5.

   The rest are excluded:
   - The page's gpt-oss-120b row (16.20%) is the 50-call, $1-capped "paper" run, so it is excluded.
   - The "paper" runs use three different limit sets ($4 and 100 calls; $2 and 100; $1 and 50), and the two Claude paper folders are mislabelled. None is used.
   - Two "debug" runs (Gemini 2.5 Pro, GPT-5 Codex) are not on the page and are left out. Neither could be a reference here: Gemini is not an Anthropic or OpenAI model, and GPT-5 Codex scores 26.7%.
2. **One scorer on both sides.** Each comparison uses the same scorer for both models:
   - Where both runs have bucket reports, we rescore them with the official rule and the test lists in force on the run dates.
   - Otherwise both sides use the maintainers' per-task files. This applies only to Kimi K2 Instruct, which has no bucket trajectories.

   The two scorers agree on 98.2–98.9% of tasks. In the standard runs, however, our rescoring credits 8–13 more tasks per model than the maintainers' files do, on the same reports. Mixing the two scorers would therefore bias a comparison by one to two points.
3. **Attempted tasks, paired.** A task counts as attempted when the run has a trajectory for it; an attempted task without a test report is a failure, as in the official scorer. Claude Sonnet 4 attempted only 563 of 731 tasks. Each comparison is paired over the tasks both runs attempted, and δ comes from that count (3 points throughout).
4. **Frontier references (T9).** The same rule as the other tranches: an Anthropic or OpenAI model that beats every earlier one, scored over its own attempted tasks. Claude Sonnet 4 (44.0%) and Claude Sonnet 4.5 (45.2%) qualify. GPT-5 (38.1%) and Claude Haiku 4.5 (40.9%) do not. The maintainers' files give the same two references.
5. **Dates.** Release dates and open-weight status are taken as reported in the pinned SWE-bench Bash Only metadata ([SRC-032](../SOURCES.md#src-032)): Kimi K2 Instruct 2025-07-11 and GLM-4.5 2025-07-28, both open weights.
6. **Follow-up (T13).** Follow-up ends at the source's last observation, 2025-10-22, the last standard run. The reading censored at the 2026-11-30 study cutoff is reported beside it.

<a id="ph1p-results"></a>
## 3. Results (731 tasks, δ = 3)

| Run (released) | Scorer | Attempted | Resolved | Maintainers' file | Published |
| --- | --- | ---: | ---: | ---: | ---: |
| Claude Sonnet 4 (2025-05-22) — **reference** | rescored | 563 | 44.0% | 42.7% | 42.70% |
| Kimi K2 Instruct (2025-07-11, open) | maintainers' | 729 | 27.7% | 27.7% | 27.67% |
| GLM-4.5 (2025-07-28, open) | rescored | 730 | 36.6% | — | 35.52% |
| GPT-5, high (2025-08-07) | rescored | 730 | 38.1% | 36.4% | 36.30% |
| Claude Sonnet 4.5 (2025-09-29) — **reference** | rescored | 730 | 45.2% | 43.7% | 43.72% |
| Claude Haiku 4.5 (2025-10-15) | rescored | 729 | 40.9% | — | 39.45% |

| Frontier reference | Closest open model after it (paired) | Difference (95% lower bound) | Status |
| --- | --- | --- | --- |
| Claude Sonnet 4 (2025-05-22) | GLM-4.5, 563 common tasks | −6.9 pts (−10.1) | not observed by 2025-10-22: censored at 153 days (5.0 months); 557 days at the study cutoff |
| Claude Sonnet 4.5 (2025-09-29) | none released after it in the data | — | not observed by 2025-10-22: censored at 23 days; 427 days at the study cutoff |

Kimi K2 Instruct trails Claude Sonnet 4 by 15.0 points (lower bound −18.4, maintainers' scorer, 561 common tasks). Released before Claude Sonnet 4.5, GLM-4.5 and Kimi K2 trail it by 8.6 and 16.0 points, so neither is a pre-existing match.

| Summary | Matches / references | Kaplan–Meier median | T14 label (`0.4.1`) |
| --- | --- | --- | --- |
| Confirmed match (primary) | 0 / 2 | not reached | insufficient references |
| Maintainers' files where both sides have them | 0 / 2 | not reached | insufficient references |
| V2 tasks only (642) | 0 / 2 | not reached | insufficient references |

**What this shows.** On the contamination-resistant primary set, no open-weight model released by October 2025 came within three points of Claude Sonnet 4 in the maintainers' standard configuration. The best, GLM-4.5, was about seven points behind on the same tasks five months after Claude Sonnet 4's release. For comparison, on the contamination-flagged Verified Bash Only view the same pair differs by 10.7 points: 54.2% against 64.9%, in different harness versions ([coding history](PHASE1-CODING-HISTORY.md)). Both sets agree that no match had occurred by then.

**What it cannot show.** Anything about 2026. The bucket's newest object is dated 2025-11-17, and the per-task data end with these six standard runs. Two references are below the rubric's minimum of five, so the set gets no label. The censored durations are lower bounds on lag for 2025 releases only.

<a id="ph1p-cost"></a>
## 4. Tokens and logged cost (descriptive; not a clock input)

| Run | Input tokens per attempted task | Logged cost per resolved task |
| --- | ---: | ---: |
| Claude Sonnet 4 | 2.16 M | $20.16 |
| GLM-4.5 | 1.86 M | not logged (Fireworks route unpriced) |
| GPT-5, high | 2.85 M | $4.75 |
| Claude Sonnet 4.5 | 2.81 M | $25.16 |
| Claude Haiku 4.5 | 2.74 M | $9.09 |

These are SWE-agent's own logs at October 2025 prices. They are not comparable across vendors:
- prompt-cache discounts differ by provider;
- GPT-5's logged output (0.6 M tokens over 730 tasks) evidently excludes reasoning tokens;
- the open models' route was not priced at all.

They show only that the standard configuration is uncapped, and that frontier runs logged about $5 to $25 per resolved task. The commercial clock needs repriced, like-for-like costs (rubric T7, T8), which these logs cannot supply.

<a id="ph1p-issues"></a>
## 5. Issues raised for the author

1. **The primary coding clock has no 2026 per-task data.** The maintainers' README says newer results go to the bucket, but none have. **Decided 2026-11-29: capture the aggregates for now** (§6). Asking the maintainers for per-task V2 results remains possible later.
2. **Which scorer is primary.** The uniform rescoring is the primary scorer because it is the only one available for GLM-4.5 and Claude Haiku 4.5. The maintainers' files disagree on 38 tasks for reasons the public data cannot explain. A sensitivity using their files where both sides have them gives the same result.
3. **Kimi K2 Instruct's configuration is unverified.** Its standard run has no trajectories in the bucket, only the maintainers' per-task file.

<a id="ph1p-board"></a>
## 6. The 2026 gap from published aggregates (Scale leaderboards)

On 2026-11-29 the author chose to cover the 2026 gap with Scale's published aggregates for now.

**Data.** Scale's V1 and V2 leaderboard pages and the V2 blog were captured through GitHub Actions. Their embedded rows were pinned as factual fields ([source record](../data/raw/swebench-pro-leaderboard/SOURCE.md), SRC-037). Release and weight dates come from pinned sources, or from a new register of indexed excerpts (SRC-038).

**Rules.** These follow rubric `0.4.1`, applied to aggregates:
- **One group at a time.** Comparisons stay within one board, tab and harness. V1 and V2 are never mixed, nor are SWE-agent, mini-swe-agent, Claude Code and Codex rows.
- **Unpaired.** Comparisons use the published 95% intervals (T2). A sensitivity with binomial standard errors gives the same status for every pair.
- **Separate from §3.** The board was revised after the per-task files, so it is a different scorer from the per-task clock.
- **Follow-up** ends at each group's last posting date.
- **Exclusions.** The gpt-oss-120b row is excluded for the reason given in §2. Three open models without a sourced day-level weights date are "not comparable" (T11); each scores more than 20 points below every reference.

<a id="ph1p-board-groups"></a>
### 6.1 Which groups can be compared

| Group | Tasks (δ) | Anthropic/OpenAI rows | Open-weight rows | Evaluable? |
| --- | --- | ---: | ---: | --- |
| V1 Public, SWE-agent (standard configuration) | 730 (3) | 7 | 10 | Yes; rows end 2026-01-27 |
| V1 Public, mini-swe-agent | 730 (3) | 2 (Claude Opus 4.6, GPT-5.4) | 0 | No open-weight model in this harness |
| V2 Full, mini-swe-agent | 642 (3) | 3 (Claude Sonnet 5.5, GPT-6.1 Sol, Claude Haiku 5.5) | 6 | Yes; saturated (§6.3) |
| V2 Full, Claude Code / Codex | 642 (3) | 3 / 3 | 0 | No open-weight model in these harnesses |
| V2 HARD, any harness | 51 | — | — | Report only (fewer than 80 tasks) |

The V1 Private tab (276 tasks, 14 rows) has no open-weight model. The V2 private results (272 tasks) appear only in the blog, for five models, and the only Anthropic or OpenAI model among them ran in Claude Code. The open models ran in mini-swe-agent, so no rubric comparison is possible.

<a id="ph1p-board-v1"></a>
### 6.2 V1 Public, SWE-agent: no match through January 2026

| Frontier reference (released, board score) | Closest open model released after it | Difference (95% lower bound) | Status |
| --- | --- | --- | --- |
| Claude Sonnet 4 (2025-05-22, 42.7%) | Qwen3-Coder-480B-A35B (2025-07-22, 38.7%) | −4.0 pts (−8.2) | not observed by 2026-01-27: 250 days |
| Claude Sonnet 4.5 (2025-09-29, 43.6%) | MiniMax-M2.1 (2025-12-23, 36.8%) | −6.8 pts (−11.0) | not observed: 120 days |
| Claude Opus 4.5 (2025-11-24, 45.9%) | MiniMax-M2.1 (2025-12-23, 36.8%) | −9.1 pts (−13.3) | not observed: 64 days |

This agrees with the per-task reading (§3). It extends follow-up by three months and adds open models released after the references, among them Qwen3-Coder-480B-A35B, MiniMax-M2.1 and DeepSeek-V3.2. Three references are fewer than five: "insufficient references" (CL-061). Scale added no SWE-agent rows after January 2026. Its later 2026 V1 rows, posted in April and July, used mini-swe-agent and include no open-weight model.

<a id="ph1p-board-v2"></a>
### 6.3 V2 Full, mini-swe-agent: matches on a saturated set

| Frontier reference (released, score) | First confirmed open match after it | Difference (95% lower bound) | Lag | Already within the margin before release |
| --- | --- | --- | ---: | --- |
| Claude Sonnet 5.5 (2026-09-28, 95.79%) | Muse Spark Open (weights 2026-10-15, 95.02%) | −0.8 pts (−2.4) | 17 d | Kimi K3 (97.7%), GLM-5.3 (95.6%) |
| GPT-6.1 Sol (2026-09-29, 96.11%) | Muse Spark Open (95.02%) | −1.1 pts (−2.7) | 16 d | Kimi K3, GLM-5.3 |

MiniMax M3.1 Flash (2026-10-23, 96.6%) also matches both references. Inkling 2 Small (97.7%) would too, but its weights came on 2026-11-12, after the group's last posting (2026-11-06), so it falls outside follow-up. Inkling (89.9%) does not. Claude Haiku 5.5 (87.2%) is not a reference, because it scored below the earlier Sonnet 5.5.

By the rubric's letter, both references have a confirmed match within about two and a half weeks, and two open models already matched them before release (pre-existing matches, T11). With two references the label is "insufficient references" (CL-062). Three facts limit what this reading means:
1. **Saturation.** Every score in this group lies between 87.2% and 99.2%. With little headroom left, a three-point margin no longer separates models. The rubric has no ceiling rule; one is proposed below.
2. **Exposure.** Scale's own V2 blog reports a large public-versus-private gap: Claude Opus 5 resolves 638/642 public tasks but 222/272 private ones. It names training-time exposure to the public repositories as the more plausible cause. Like the Verified history, V2 public scores may partly measure exposure.
3. **The references are not the flagships.** Anthropic's and OpenAI's flagships ran only in their own harnesses: Claude Opus 5 at 99.4% and Claude Fable 5.1 in Claude Code; GPT-6 Astra in Codex. Claude Opus 5.5 (2026-09-22) is not on the board. The same-harness references here are Claude Sonnet 5.5 and GPT-6.1 Sol. T9 says "flagship"; the tranches have used "best Anthropic or OpenAI model so far in the harness", and here the two differ.

**HARD-51 (report only).** On the 51 tasks Scale selected to separate frontier models, the mini-swe-agent scores are:
- open models: Kimi K3 88.2%, Inkling 2 Small 86.3%, MiniMax M3.1 Flash 84.3%, GLM-5.3 84.3%, Muse Spark Open 82.35% and Inkling 56.9%;
- Anthropic: Claude Sonnet 5.5 70.6% and Claude Haiku 5.5 52.9%.

With fewer than 80 tasks, no match can be declared.

**Private set, across harnesses (context only).** Claude Opus 5 (Claude Code) resolves 81.6% of 272 tasks. Kimi K3, an open model run in mini-swe-agent or OpenCode, resolves 78.7%. GLM-5.3 resolves 77.6%. These use different harnesses, so they are not a rubric comparison. They are the closest look at flagship-versus-open on unexposed code that the public record gives.

<a id="ph1p-board-issues"></a>
### 6.4 Issues raised for the author

1. **Publishing Scale's figures.** Scale's Website Terms license use of the site for internal purposes and assert ownership of its data compilation. Only factual fields with attribution are committed, and no page copies. Should these figures appear on Pages, or only be cited in the paper text?
2. **Proposed for rubric `0.4.2` (not adopted):**
   - A **saturation rule**: when the reference scores 90% or more, report only.
   - Treat **publisher-reported exposure** like contamination under T12: flagged, never the sole basis.
   - When the vendors' flagships are absent from a harness, label the best same-harness Anthropic or OpenAI model a **non-flagship reference**, and keep it out of the four-to-six-month decision.

   Under these rules, §6.3 would be report-only. No label changes either way, because every group has fewer than five references.
3. **Per-task V2 results.** Only per-task results on the HARD subset or the private set could discriminate between models. Neither is published. The request to the maintainers stays open for later.
