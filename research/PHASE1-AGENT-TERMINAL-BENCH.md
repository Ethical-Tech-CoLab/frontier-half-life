# Phase 1 — Terminal-Bench 2.0 tranche (secondary agent set) — v0.4

| Field | Value |
| --- | --- |
| Initial author / coordinator | yorkerhodes3 |
| Prepared | 2026-11-29 under rubric [`0.4.2`](WORKLOAD-RUBRICS.md#change-log); the first ingestion step of the [third-party results survey](THIRD-PARTY-RESULTS.md#tp-plan) (T-043) |
| Status | **Benchmark clock, paired by task, five trials per task.** One frontier reference with no open-weight match by 2026-03-30: label "insufficient references". Draft for review |
| Data | [Pinned per-trial extract](../data/raw/terminal-bench-2/SOURCE.md) (SRC-039): 3,560 Terminus 2 trials from the Apache-2.0 leaderboard dataset, plus one row per submission for all 75 submissions |
| Reproduce | `node tools/evaluate-agent-terminal-bench.mjs --check` (offline). Refetch: download the mirror's tarball at `a15c7a4`, run `capture-web` for the metadata and sample, then `node tools/extract-terminal-bench.mjs --mirror <dir> --metadata <dir> --sample <dir>` |
| Outputs | [models](../data/derived/agent-tb2-models.csv) · [pairs](../data/derived/agent-tb2-pairs.csv) · [gaps](../data/derived/agent-tb2-gaps.csv) · [summary](../data/derived/agent-tb2-summary.json) |
| Feeds | Paper [P04](../paper/PAPER-DRAFT.md#p04) and [P03](../paper/PAPER-DRAFT.md#p03); claims CL-058 (updated), CL-063; BACKLOG T-043 |

<a id="tb2-method"></a>
## 1. Method and interpretation choices

1. **Protocol (rubric §0.2).** Only rows run with the benchmark's neutral **Terminus 2** harness (version 2.0.0) count. That gives eight of the 75 submissions. Terminus-KIRA is KRAFTON's fork, a separate harness. Every Terminus 2 model has all 89 tasks with exactly five trials each.
2. **Success rule, fixed before scoring (rubric §4).**
   - A trial succeeds when the verifier's reward is 1 and no exception occurred. A timeout is a failure, even if the verifier later passed.
   - A model's task score is its share of successful trials. Its success rate is the mean over the 89 tasks.
   - Two sensitivities:
     - the leaderboard's reading: reward 1 counts whatever the exception;
     - infrastructure errors (sandbox, test-setup and verifier-file errors) removed from the denominator.
3. **Paired by task.** Each comparison is over the 89 common tasks, using per-task success shares, so δ = 8 points (T1). Reliability is reported as pass^5, the share of tasks solved in all five trials (T3).
4. **Frontier references (T9).**
   - Claude Opus 4.6 and GPT-5.3-Codex were both released on 2026-02-05. Under the one-reference-per-date rule the higher scorer, GPT-5.3-Codex, is the reference.
   - It is not a non-flagship reference: no other OpenAI model released by then leads it by more than δ in another harness. The closest is GPT-5.2-Codex in Deep Agents, 1.1 points ahead on the same basis.
   - It is not saturated.
5. **Open candidates (T10).** Weights dates come from SRC-032 and SRC-034. GLM-4.7's date is an upper bound (2025-12-23).
   - **GLM-5** ran on a private endpoint from a local checkpoint path with no tokens recorded, so whether it is the released checkpoint is not established. It is shown as a sensitivity only.
   - **AfterQuery's gpt-oss-20b-rl** is a fine-tune with no public weights found, so it is not comparable (T11).
6. **Follow-up (T13)** ends at the last Terminus 2 run, 2026-03-30. Leaderboard submissions closed on 2026-05-14.

<a id="tb2-results"></a>
## 2. Results (89 tasks, δ = 8)

| Model (clock date) | Success (§4 rule) | Leaderboard reading | pass^5 | Timeouts / infrastructure errors |
| --- | ---: | ---: | ---: | --- |
| DeepSeek-V3.2 (2025-12-01, open) | 38.4% | 39.6% | 20.2% | 90 / 1 |
| GLM-4.7 (≤ 2025-12-23, open) | 32.6% | 33.0% | 16.9% | 143 / 18 |
| Kimi K2.5 (2026-01-27, open) | 41.1% | 42.5% | 20.2% | 91 / 10 |
| Claude Opus 4.6 (2026-02-05) | 61.1% | 62.9% | 40.4% | 81 / 0 |
| **GPT-5.3-Codex (2026-02-05) — reference** | **63.6%** | 64.7% | 42.7% | 92 / 0 |
| GLM-5 (2026-02-11, open; sensitivity only) | 49.7% | 51.9% | 31.5% | 108 / 3 |
| MiniMax-M2.5 (2026-02-12, open) | 38.7% | 42.2% | 16.9% | 179 / 2 |

| Frontier reference | First open model after it | Difference (95% lower bound) | Status |
| --- | --- | --- | --- |
| GPT-5.3-Codex (63.6%) | MiniMax-M2.5 (2026-02-12) | −24.9 pts (−31.3) | not observed by 2026-03-30: censored at 53 days (298 at the study cutoff) |

GLM-5 is shown as a sensitivity only: it trails the reference by 13.9 points (lower bound −19.1), so counting it would change nothing. All three scoring readings give the same statuses. One reference is below the five T14 requires: "insufficient references" (CL-063).

**What this shows.** The open-weight models released by February 2026 and run under the neutral Terminus 2 harness trailed the reference by 22 to 31 points on terminal tasks, or by 14 to 31 points counting GLM-5's unconfirmed checkpoint. They were also less reliable: no open model solved more than 20.2% of tasks in all five trials (31.5% counting GLM-5), against 42.7% for the reference. On the per-task SWE-Bench Pro clock, the gap to the 2025 references was 7 to 16 points.

**What it cannot show.** Settings and serving differ by submitter, so some of the gap may come from configuration rather than the model. No Terminus 2 row exists for any model released after February 2026, so the 2026 frontier is uncovered here too.

<a id="tb2-cost"></a>
## 3. Tokens and cost per successful trial (W2; descriptive)

| Model | Input tokens per successful trial | Recorded cost per successful trial |
| --- | ---: | ---: |
| GPT-5.3-Codex | 0.32 M | not recorded |
| Claude Opus 4.6 | 0.49 M | $1.08 ($293.61 over 272 successes) |
| MiniMax-M2.5 | 0.70 M | not recorded |
| DeepSeek-V3.2 | 1.74 M | $0.08 ($13.67 over 171 successes) |
| GLM-4.7 | 1.99 M | not recorded |
| Kimi K2.5 | 2.40 M | not recorded |

These are the first measured cost-per-successful-task figures in the project for the same tasks under one harness. They come from each submitter's own billing at its own prices, with cache accounting the files do not separate, so they are not like-for-like commercial costs (rubric T7, T8).

Two observations hold despite that:
- **Open models used 1.4 to 7.5 times as many input tokens per success** as the two frontier models.
- **DeepSeek's recorded cost per success was about one thirteenth of Claude Opus 4.6's**, at a 23-point lower success rate.

Both bear on the energy question. Per-token efficiency and per-success efficiency can move in opposite directions.

<a id="tb2-issues"></a>
## 4. Issues raised for the author

1. **GLM-5's checkpoint.** The only open model within 15 points of the reference cannot be confirmed as the released checkpoint. It stays a sensitivity unless Z.ai's run is shown to use the public weights.
2. **Single reference.** Terminal-Bench adds one reference to the agent clocks. Together with τ²-bench, the agent sets still have fewer than five references each.
