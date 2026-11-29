# Phase 1 — primary coding tranche (SWE-Bench Pro per-task results) — v0.4

| Field | Value |
| --- | --- |
| Initial author / coordinator | yorkerhodes3 |
| Prepared | 2026-11-29 under rubric [`0.4.1`](WORKLOAD-RUBRICS.md#change-log) |
| Status | **Benchmark clock, paired by task.** Two frontier references, no open-weight match by 2025-10-22, when the per-task data end: label "insufficient references". Draft for review |
| Data | [Pinned extract](../data/raw/swebench-pro/SOURCE.md) (SRC-036): every per-task test report in the maintainers' public bucket, rescored with the official rule; the maintainers' nine GitHub files kept alongside; SHA-256 checksums in `MANIFEST.csv` |
| Reproduce | `node tools/evaluate-coding-pro.mjs --check` (offline). Refetch: run the `fetch-swebench-pro` workflow, then `node tools/score-swebench-pro.mjs --fetch <dir> --hf <dir>` |
| Outputs | [models](../data/derived/coding-pro-models.csv) · [pairs](../data/derived/coding-pro-pairs.csv) · [gaps](../data/derived/coding-pro-gaps.csv) · [summary](../data/derived/coding-pro-summary.json) |
| Feeds | Paper [P04](../paper/PAPER-DRAFT.md#p04); claims CL-058 (updated), CL-060; BACKLOG T-015; [data request R1](DATA-REQUESTS.md#r1-swebench-pro) |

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

1. **The primary coding clock has no 2026 data.** The maintainers' README says newer results go to the bucket, but none have. 2026 rows, mostly on V2 and in Scale's own locked protocol, exist only as aggregates on Scale's website. The options, all within the third-party-results direction of 2026-11-29, are:
   - capture those aggregates, unpaired, with V1 and V2 never mixed;
   - ask the maintainers for per-task V2 results;
   - accept that the primary coding set covers only 2025, and rely on the other sets for 2026.
2. **Which scorer is primary.** The uniform rescoring is the primary scorer because it is the only one available for GLM-4.5 and Claude Haiku 4.5. The maintainers' files disagree on 38 tasks for reasons the public data cannot explain. A sensitivity using their files where both sides have them gives the same result.
3. **Kimi K2 Instruct's configuration is unverified.** Its standard run has no trajectories in the bucket, only the maintainers' per-task file.
