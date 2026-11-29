# Phase 1 — agent tranche (τ²-bench published rows) — v0.4

| Field | Value |
| --- | --- |
| Initial author / coordinator | yorkerhodes3 |
| Prepared | 2026-11-28 under rubric `0.4.0`; re-evaluated the same day under `0.4.1`, and under [`0.4.2`](WORKLOAD-RUBRICS.md#change-log) on 2026-11-29: no reference is saturated or non-flagship, so nothing changed |
| Status | **Benchmark clock from published rows, unpaired.** Primary set: two references, label "insufficient references". Secondary set (`banking_knowledge`): label "refuted" on two matches, a fragile reading. Draft for review |
| Data | [Pinned submissions](../data/raw/tau2-leaderboard/SOURCE.md): 46 text and legacy leaderboard rows at `sierra-research/tau2-bench@768f3d8`; SHA-256 checksums in `MANIFEST.csv` |
| Reproduce | `node tools/evaluate-agent-history.mjs --check` (offline); refetch with `node tools/fetch-tau2-leaderboard.mjs` |
| Outputs | [models](../data/derived/agent-history-models.csv) · [pairs](../data/derived/agent-history-pairs.csv) · [summary](../data/derived/agent-history-summary.json) |
| Feeds | Paper [P04](../paper/PAPER-DRAFT.md#p04); claims CL-056–CL-058; BACKLOG T-015 |

<a id="ph1a-method"></a>
## 1. Method and interpretation choices

The rubric makes τ²-bench the primary agent set and, since `0.4.1`, its `banking_knowledge` domain the secondary set. It compares published rows only when they share one user simulator. The choices below apply that rule to the leaderboard; a reviewer can contest each one.

1. **Protocol (adopted).** A row qualifies if it meets all of these conditions:
   - it is a text, *standard* submission (default scaffold, tasks, tools and grader);
   - it uses the gpt-5.2 user simulator and harness 1.0.x;
   - it has pass^1 for all three adopted domains.

   The pooled score weights each domain's pass^1 by its task count: airline 50, retail 114, telecom 114, giving **278 tasks** and δ = 4 points. Of 46 rows, 27 use this simulator and version. The 19 others are excluded:
   - 4 custom submissions;
   - 15 legacy rows with the gpt-4.1 simulator, a self-simulator or none reported, on harness 0.x or the original τ-bench.

   Only 8 of the 27 rows report all three adopted domains. The rest are `banking_knowledge` only.
2. **Unpaired comparison.** Trajectories are on S3, which is unreachable from this environment, so tests use published pass^1 with 278 tasks as the binomial unit. Each row averages four trials per task, so this standard error is, if anything, too large: the test is conservative.
3. **Model score:** the best configuration per model (GPT-5.2 "high" rather than "none"). Row notes show that infrastructure errors and step-limit terminations count as failures (for example, 20 telecom simulations for Gemini 3 Flash). This can understate a model, and it is not corrected.
4. **Frontier references (T9):** the same rule as the coding tranche, applied within this protocol: an Anthropic or OpenAI model that beats every earlier one. Claude Sonnet 4.5 is the oldest closed model here and becomes a reference by construction. Whether it was the frontier on this protocol at release cannot be checked, because GPT-5's only rows use another simulator; this is the start-of-data artifact described in the coding note.
5. **Open-weight register (T10).** The leaderboard has no open-weight field, so the tool uses an explicit register (`WEIGHTS`) built from indexed excerpts of model cards and release posts ([SRC-034](../SOURCES.md#src-034)). Open models are dated by **when weights became downloadable**, not by hosted launch. Kimi K3 was evaluated through its API on 2026-07-24; its weights came on 2026-07-27, eleven days after launch. Hosted-only vendors (Anthropic, OpenAI, Google, xAI) are closed. Two judgement calls:
   - **Muse Spark 1.1** is treated as closed: Meta's open release (2026-10-15) is a different checkpoint built on Muse Spark 1.3.
   - **Qwen 3.8 Max** is treated as closed, as rubric `0.4.1` (T10) requires: the hosted multimodal API was evaluated, and the text-only open checkpoint Qwen3.8-2.4T-A95B (2026-08-12, custom licence) is described as distinct from it. A sensitivity treats it as open from 2026-08-12.
6. **Release dates** for closed models are as submitted (`model_release.release_date`, each with an announcement URL), not independently verified.
7. **Follow-up and summary (T13, `0.4.1`):** unmatched references are censored at the earlier of the 2026-11-30 cutoff and the source's last observation: 2026-05-26 for the primary set and 2026-08-03 for the secondary set (the last evaluation dates in those rows). The reading censored at 2026-11-30 is reported beside it. Summaries are Kaplan–Meier medians with Brookmeyer–Crowley 95% intervals, labelled by T14 per set.

<a id="ph1a-results"></a>
## 2. Results on the primary set (278 tasks, δ = 4)

| Frontier reference (released, pooled pass^1) | First confirmed open match | Difference (95% lower bound) | Lag |
| --- | --- | --- | ---: |
| Claude Sonnet 4.5 (2025-09-29, 77.4%) — oldest in subset | GLM-5 (2026-02-11, 80.7%) | +3.2 pts (−2.4) | 135 d |
| Claude Opus 4.5 (2025-11-24, 85.6%) | Qwen3.5-397B-A17B (2026-02-16, 89.4%) | +3.8 pts (−0.8) | 84 d |

GPT-5.2 (2025-12-11, 85.2%) is not a reference because it scored below Claude Opus 4.5. Both matches are also nominal matches; neither open model was a pre-existing match.

| Summary | Matches / references | Kaplan–Meier median | 95% interval | T14 label (`0.4.1`) |
| --- | --- | ---: | --- | --- |
| Confirmed match | 2 / 2 | 2.8 months (84 d) | 2.8 – 4.4 months | insufficient references (under `0.4.0`: consistent) |

**Reading:** on the primary agent set, open-weight models matched both covered frontier releases in under four and a half months. The coverage is narrow: no Anthropic or OpenAI model released after GPT-5.2 has a row on all three adopted domains, because the leaderboard maintainers have reported only `banking_knowledge` for newer models since May 2026. The primary agent clock therefore says nothing about 2026 frontier releases, and two references are too few for a label.

<a id="ph1a-banking"></a>
## 3. Secondary set: `banking_knowledge` (97 tasks, δ = 8)

`banking_knowledge` is a retrieval-heavy domain (BM25, dense retrieval and a shell over a document base) that the leaderboard reports for every newer model, all with the same simulator and the 1.0.1 grader. Rubric `0.4.1` adds it as the secondary agent set: it is labelled on its own and never pooled with the primary set.

| Frontier reference (released, pass^1) | Confirmed open match (lag) | Nominal match (lag) | With Qwen 3.8 Max as open from 2026-08-12 |
| --- | --- | --- | --- |
| Claude Opus 4.5 (2025-11-24, 24.7%) | GLM-5.2 (204 d) | GLM-5.2 (204 d) | same |
| GPT-5.2 (2025-12-11, 32.2%) | GLM-5.2 (187 d) | GLM-5.2 (187 d) | same |
| GPT-5.4 (2026-03-05, 39.4%) | not observed | GLM-5.2 (103 d, −2.3 pts) | Qwen 3.8 Max (160 d) |
| Claude Opus 4.7 (2026-04-16, 40.2%) | not observed | GLM-5.2 (61 d, −3.1 pts) | Qwen 3.8 Max (118 d) |
| GPT-5.5 (2026-04-23, 44.6%) | not observed | GLM-5.2 (54 d, −7.5 pts) | Qwen 3.8 Max (111 d) |
| GPT-5.6-sol (2026-07-09, 46.9%) | not observed | not observed | Qwen 3.8 Max (34 d) |
| Claude Opus 5 (2026-07-24, 48.7%) | not observed | not observed | Qwen 3.8 Max (19 d) |

| Summary (7 references) | Events | Median | 95% interval | T14 label (`0.4.1`) |
| --- | ---: | ---: | --- | --- |
| **Confirmed, follow-up to 2026-08-03 (rubric reading)** | 2 | 6.1 months | 6.1 – 6.7 months | **refuted** (fragile; see below) |
| Confirmed, censored at the 2026-11-30 cutoff | 2 | not reached | 6.1 months – not reached | inconclusive |
| Nominal, follow-up to 2026-08-03 | 5 | 3.4 months | 1.8 – 6.7 months | consistent |
| Confirmed, Qwen 3.8 Max as open from 2026-08-12 (sensitivity) | 7 | 3.9 months | 1.1 – 6.1 months | consistent |

**Reading:** on this harder domain, the open models evaluated by mid-2026 confirmed matches only for the late-2025 references, after about six to seven months, and came within the margin of three 2026 references on point estimate alone. The rubric's label is "refuted": the interval lies just above six months. That label is fragile. It rests on two matches, and the five newer references were followed for only 10–151 days because the leaderboard stopped publishing this set on 2026-08-03. Censored at the study cutoff instead, the same data are inconclusive. The answer for the newest references turns almost entirely on one classification: whether a hosted model counts once a distinct open checkpoint of the same family appears. The two open models that matched on the adopted domains (GLM-5, Qwen3.5) were run on this domain only with dense-embedding retrieval, not `alltools`, so they are excluded here, and their result under the shared configuration is unknown.

<a id="ph1a-issues"></a>
## 4. Issues raised for the author — decided 2026-11-28

The author approved all four recommendations as part of rubric `0.4.1` and approved Phase 2 spend ([decisions](../SOURCES.md#author-decisions-2026-11-28b)):

1. **Coverage gap in the primary agent set:** `banking_knowledge` is now the secondary set (§3), and own Phase 2 runs are approved to cover 2026 references on the primary domains once model API access is available.
2. **Hosted versus released checkpoints:** a model counts as open only when the evaluated system is the released checkpoint; the Qwen 3.8 Max sensitivity is always shown beside it.
3. **Minimum references:** T14 labels need at least five references; the primary set now reads "insufficient references".
4. **Follow-up end:** censoring at the earlier of the cutoff and the source's last observation, with both readings reported. This change moved the secondary set from "inconclusive" to "refuted". Both readings appear in §3.

**Observation for the next rubric review (no change proposed now):** with follow-up ending at a source's last observation, a label can rest on very few matches, as in §3. A minimum number of matches, or of references followed for at least six months, would make labels sturdier.

<a id="ph1a-coverage"></a>
## 5. Terminal-Bench (secondary set): no evaluable pairs — superseded 2026-11-29

**Update:** the 2.0 leaderboard's per-trial data are public on Hugging Face and mirrored on GitHub. The Terminus 2 rows are evaluated in the [Terminal-Bench tranche](PHASE1-AGENT-TERMINAL-BENCH.md) (SRC-039, CL-063). The original note, kept for the record:

The rubric admits only Terminal-Bench 2.0 rows run with the neutral Terminus 2 harness. Those rows are served from the Harbor hub API, which is unreachable from this environment and not mirrored on GitHub. In the data that is committed (2.1 submissions, the website's 2.1 snapshot and the 4.x submissions), every Terminus 2 row is a closed model, and open models appear only under vendor or third-party harnesses ([SRC-031](../SOURCES.md#src-031)). Comparing across harnesses would break the rubric's protocol match, so the secondary agent clock is **not evaluable** from reachable data. This is a coverage gap, not a finding about catch-up. Hub access from another environment would close it.

**Correction made in this tranche.** The interval code took the start of the last step inside the confidence band as the upper limit, instead of the first event time at which the band falls below one half. This understated upper limits. The [coding history](PHASE1-CODING-HISTORY.md#ph1-results) nominal interval changes from 2.1–4.9 to 2.1–6.3 months; no other published value changed. A regression test covers the case.

**Rubric erratum.** Retail has 114 tasks in the `base` split at the pinned commit, not 115 as recorded from a secondary summary. The pooled set is 278 tasks, the margin stays at 4 points, and the Phase 2 agent ceiling becomes $834 per model.
