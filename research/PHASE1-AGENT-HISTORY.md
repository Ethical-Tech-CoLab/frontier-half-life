# Phase 1 — agent tranche (τ²-bench published rows) — v0.4

| Field | Value |
| --- | --- |
| Initial author / coordinator | yorkerhodes3 |
| Prepared | 2026-11-28 under rubric [`0.4.0`](WORKLOAD-RUBRICS.md#selections) |
| Status | **Benchmark clock from published rows, unpaired.** Primary agent set, but only two frontier references are covered, too few to decide the hypothesis. Draft for review |
| Data | [Pinned submissions](../data/raw/tau2-leaderboard/SOURCE.md): 46 text and legacy leaderboard rows at `sierra-research/tau2-bench@768f3d8`; SHA-256 checksums in `MANIFEST.csv` |
| Reproduce | `node tools/evaluate-agent-history.mjs --check` (offline); refetch with `node tools/fetch-tau2-leaderboard.mjs` |
| Outputs | [models](../data/derived/agent-history-models.csv) · [pairs](../data/derived/agent-history-pairs.csv) · [summary](../data/derived/agent-history-summary.json) |
| Feeds | Paper [P04](../paper/PAPER-DRAFT.md#p04); claim CL-056; BACKLOG T-015 |

<a id="ph1a-method"></a>
## 1. Method and interpretation choices

Rubric 0.4.0 makes τ²-bench the primary agent set and compares published rows only when they share one user simulator. The choices below apply that rule to the leaderboard; a reviewer can contest each one.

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
   - **Qwen 3.8 Max** is treated as closed in the primary reading. The hosted multimodal API was evaluated; the text-only open checkpoint Qwen3.8-2.4T-A95B (2026-08-12, custom licence) is described as distinct from it. A sensitivity treats it as open from 2026-08-12.
6. **Release dates** for closed models are as submitted (`model_release.release_date`, each with an announcement URL), not independently verified.
7. **Cutoff and summary (T13):** censoring at 2026-11-30, Kaplan–Meier median with Brookmeyer–Crowley 95% interval. The leaderboard's last batch was evaluated by 2026-08-03, so no match after that date could be observed here. A sensitivity therefore censors at the source's last evaluation date.

<a id="ph1a-results"></a>
## 2. Results on the adopted set (278 tasks, δ = 4)

| Frontier reference (released, pooled pass^1) | First confirmed open match | Difference (95% lower bound) | Lag |
| --- | --- | --- | ---: |
| Claude Sonnet 4.5 (2025-09-29, 77.4%) — oldest in subset | GLM-5 (2026-02-11, 80.7%) | +3.2 pts (−2.4) | 135 d |
| Claude Opus 4.5 (2025-11-24, 85.6%) | Qwen3.5-397B-A17B (2026-02-16, 89.4%) | +3.8 pts (−0.8) | 84 d |

GPT-5.2 (2025-12-11, 85.2%) is not a reference because it scored below Claude Opus 4.5. Both matches are also nominal matches; neither open model was a pre-existing match.

| Summary | Matches / references | Kaplan–Meier median | 95% interval | Adopted T14 label |
| --- | --- | ---: | --- | --- |
| Confirmed match | 2 / 2 | 2.8 months (84 d) | 2.8 – 4.4 months | consistent (two references; see §4) |

**Reading:** on the adopted agent set, open-weight models matched both covered frontier releases in under four and a half months. The coverage is narrow: no Anthropic or OpenAI model released after GPT-5.2 has a row on all three adopted domains, because the leaderboard maintainers have reported only `banking_knowledge` for newer models since May 2026. The adopted agent clock therefore says nothing about 2026 frontier releases.

<a id="ph1a-banking"></a>
## 3. Sensitivity: `banking_knowledge` (97 tasks, δ = 8) — not adopted

`banking_knowledge` is a retrieval-heavy domain (BM25, dense retrieval and a shell over a document base) that the leaderboard reports for every newer model, all with the same simulator and the 1.0.1 grader. It is **not** in rubric 0.4.0, so the results below inform the author's decision in §4 and decide nothing.

| Frontier reference (released, pass^1) | Confirmed open match (lag) | Nominal match (lag) | With Qwen 3.8 Max as open from 2026-08-12 |
| --- | --- | --- | --- |
| Claude Opus 4.5 (2025-11-24, 24.7%) | GLM-5.2 (204 d) | GLM-5.2 (204 d) | same |
| GPT-5.2 (2025-12-11, 32.2%) | GLM-5.2 (187 d) | GLM-5.2 (187 d) | same |
| GPT-5.4 (2026-03-05, 39.4%) | not observed | GLM-5.2 (103 d, −2.3 pts) | Qwen 3.8 Max (160 d) |
| Claude Opus 4.7 (2026-04-16, 40.2%) | not observed | GLM-5.2 (61 d, −3.1 pts) | Qwen 3.8 Max (118 d) |
| GPT-5.5 (2026-04-23, 44.6%) | not observed | GLM-5.2 (54 d, −7.5 pts) | Qwen 3.8 Max (111 d) |
| GPT-5.6-sol (2026-07-09, 46.9%) | not observed | not observed | Qwen 3.8 Max (34 d) |
| Claude Opus 5 (2026-07-24, 48.7%) | not observed | not observed | Qwen 3.8 Max (19 d) |

| Summary (7 references) | Events | Median | 95% interval | Adopted T14 label |
| --- | ---: | ---: | --- | --- |
| Confirmed, primary classification | 2 | not reached | 6.1 months – not reached | inconclusive |
| Confirmed, censored at the source's last evaluation (2026-08-03) | 2 | 6.1 months | 6.1 – 6.7 months | refuted (only two at risk; fragile) |
| Nominal, primary classification | 5 | 6.1 months | 2.0 – 6.7 months | consistent |
| Confirmed, Qwen 3.8 Max as open | 7 | 3.9 months | 1.1 – 6.1 months | consistent |

**Reading:** on this harder domain, the open models evaluated by mid-2026 confirmed matches only for the late-2025 references, after about six to seven months, and came within the margin of three 2026 references on point estimate alone. The answer for the newest references turns almost entirely on one classification: whether a hosted model counts once a distinct open checkpoint of the same family appears. The two open models that matched on the adopted domains (GLM-5, Qwen3.5) were run on this domain only with dense-embedding retrieval, not `alltools`, so they are excluded here, and their result under the shared configuration is unknown.

<a id="ph1a-issues"></a>
## 4. Issues raised for the author

1. **Coverage gap in the adopted agent set.** The adopted three-domain set ends with references from late 2025. Options:
   - (a) add `banking_knowledge` as a *secondary* agent set in amendment `0.4.1` (published data to August 2026);
   - (b) close the gap with own runs in Phase 2 (spend decision);
   - (c) accept the gap and say so in the paper.

   *Recommendation:* (a) now and (b) if Phase 2 is approved.
2. **Hosted versus released checkpoints.** *Recommendation:* count a model as open only when the evaluated system is the released checkpoint, as in the primary reading, and always show the Qwen 3.8 Max sensitivity beside it.
3. **Minimum references for a T14 label.** The adopted "consistent" label here rests on two references, and one sensitivity yields "refuted" with two models at risk. *Proposed addition to `0.4.1`:* apply T14 labels only when at least five references are in the summary; otherwise report "insufficient references". Under this addition, the adopted agent result becomes "insufficient references", and the coding and banking summaries keep their labels.
4. **Censoring at the study cutoff versus the source's last observation.** The adopted rule censors at 2026-11-30 even when a source stopped publishing earlier, which overstates follow-up. *Recommendation:* censor at the earlier of the cutoff and the source's last evaluation date, and report both.

<a id="ph1a-coverage"></a>
## 5. Terminal-Bench (secondary set): no evaluable pairs

The rubric admits only Terminal-Bench 2.0 rows run with the neutral Terminus 2 harness. Those rows are served from the Harbor hub API, which is unreachable from this environment and not mirrored on GitHub. In the data that is committed (2.1 submissions, the website's 2.1 snapshot and the 4.x submissions), every Terminus 2 row is a closed model, and open models appear only under vendor or third-party harnesses ([SRC-031](../SOURCES.md#src-031)). Comparing across harnesses would break the rubric's protocol match, so the secondary agent clock is **not evaluable** from reachable data. This is a coverage gap, not a finding about catch-up. Hub access from another environment would close it.

**Correction made in this tranche.** The interval code took the start of the last step inside the confidence band as the upper limit, instead of the first event time at which the band falls below one half. This understated upper limits. The [coding history](PHASE1-CODING-HISTORY.md#ph1-results) nominal interval changes from 2.1–4.9 to 2.1–6.3 months; no other published value changed. A regression test covers the case.

**Rubric erratum.** Retail has 114 tasks in the `base` split at the pinned commit, not 115 as recorded from a secondary summary. The pooled set is 278 tasks, the margin stays at 4 points, and the Phase 2 agent ceiling becomes $834 per model.
