# Third-party evaluation results — survey and research plan — v0.4

| Field | Value |
| --- | --- |
| Initial author / coordinator | yorkerhodes3 |
| Prepared | 2026-11-29, following the author's direction of the same day ([decisions](../SOURCES.md#author-decisions-2026-11-29)) |
| Status | **Research task T-043, survey stage. Draft for review.** Nothing in this note enters a clock until it is ingested as its own pinned, reviewed tranche |
| Method | GitHub repositories read through the GitHub API and raw file host, pinned to the commits given. Websites and Hugging Face pages known from indexed search excerpts only. A run of this repository's GitHub Actions showed that S3 and Hugging Face are reachable from there ([SRC-036](../SOURCES.md#src-036)) |
| Feeds | Paper [P04](../paper/PAPER-DRAFT.md#p04) and [P11](../paper/PAPER-DRAFT.md#p11); [Phase 2 plan](PHASE2-RUN-PLAN.md) (paused); BACKLOG T-043 |

<a id="tp-why"></a>
## 1. Why own runs were planned, and what changes now

The approved plan used own model runs (Phase 2) for four things the public record did not supply:

1. **The workload clock.** Rubric T3 and T7 ask for success on a fixed workload under one protocol, with three runs per task so reliability (pass^3) can be compared. Published results are almost always single runs.
2. **The extraction workload.** `ffx-0.4` was built from this project's filings, so by construction no one else has results on it.
3. **2026 coverage.** The sets with per-task results stopped covering new frontier releases: τ²-bench's adopted domains after GPT-5.2, and SWE-Bench Pro after October 2025 ([primary coding tranche](PHASE1-CODING-PRO.md)).
4. **Cost per successful task on one price basis** (T7, T8). Published logs mix prices, caching discounts and token accounting ([SWE-Bench Pro §4](PHASE1-CODING-PRO.md#ph1p-cost)).

On 2026-11-29 the author directed that other projects' results be researched and reused first, and that running our own models be treated as a research task only where complex results are needed. Accordingly:
- Own runs are paused. The Phase 2 spend approval stands but is not drawn on.
- This note surveys what third-party results can replace.
- Own runs come back only as a scoped proposal for a gap no published source fills, decided by the author.

<a id="tp-replace"></a>
## 2. What third-party results can and cannot replace

| Need | Best third-party evidence found | Can it replace own runs? |
| --- | --- | --- |
| Benchmark clock, coding, 2026 releases | OpenHands Index per-instance results (one harness; models through June 2026); SWE-rebench (fresh tasks every month, one harness, cost per problem; aggregates only) | **Partly.** OpenHands gives paired 2026 comparisons, but on SWE-bench Verified (contamination-flagged) and on smaller sets. SWE-rebench is the best design but is aggregate-only |
| Benchmark clock, agents, 2026 releases | τ²-bench banking (already the secondary set, rows to 2026-08-04); Terminal-Bench 2.0 per-trial mirror (five trials per task) | **Partly.** Terminal-Bench gives reliability, but settings vary by submitter and error rates are high |
| Reliability (pass^k) | Terminal-Bench 2.0 (5 trials); τ²-bench pass^1–4 aggregates; METR repeated runs (no 2026 open models) | **Partly**, for agents only |
| Extraction workload | No third-party per-task results for frontier and 2026 open models. Nearest proxies: Vals CorpFin and Finance Agent (aggregates on a website; held-out sets). Public task sets without 2026 results: FinanceBench, FinTagging, LEDGER | **No.** A proxy can only be unpaired and in another domain |
| Cost per successful task, one price basis | SWE-rebench and Vals publish cost per problem (aggregate); OpenHands publishes per-instance cost at each submitter's prices; SWE-Bench Pro logs tokens per task | **Partly.** Tokens per task can be repriced with one registry ([SRC-035](../SOURCES.md#src-035)), but caching and reasoning-token accounting differ |
| Energy per task | None for agentic tasks or closed models; ML.ENERGY measures open models per request | **No** |

<a id="tp-sources"></a>
## 3. Sources found, by access route

Labels: **[F]** fetched and inspected at the commit shown; **[I]** indexed search excerpt only.

**Reachable directly (GitHub):**

| Source | Data | Coverage | Licence | Use |
| --- | --- | --- | --- | --- |
| OpenHands Index, `OpenHands/openhands-index-results` @ `3015ac6` [F] | Per-instance resolved and cost for SWE-bench Verified (500), SWT-bench (~430), GAIA (165), multimodal and commit0; `metadata.json` with release dates and prices | Closed: Claude Opus 4.5–4.8, Fable 5, GPT-5.2–5.5. Open: GLM-4.7/5/5.1, Kimi K2.5/K2.6, MiniMax M2.5/M2.7/M3, DeepSeek V3.2/V4 Pro, Qwen3-Coder. **Missing:** Opus 5, GPT-5.6, GLM-5.2, Kimi K3 | README says MIT; no LICENSE file | Paired coding clock as a separate protocol; cost inputs |
| Terminal-Bench 2.0 mirror, `prime-radiant-inc/terminal-bench-analysis` @ `a15c7a4` [F] | Per-trial `result.json`, 89 tasks × 5 trials, tokens and cost where reported | Terminus 2 rows: GLM-5, Kimi K2.5, MiniMax M2.5, DeepSeek V3.2, GLM-4.7 against Claude Opus 4.6 and GPT-5.3-Codex | None stated | Secondary agent set (already selected); reliability |
| METR, `METR/eval-analysis-public` @ `52cb829` [F] | Per-run time-horizon data | Through Claude Opus 4.6 and GPT-5.3-Codex; open models only from 2025 | Undeclared | Context only |
| τ²-bench, pinned at `768f3d8` [F] | Sierra-run 2026 batch, banking only | Already used in the [agent tranche](PHASE1-AGENT-HISTORY.md) | MIT | No action |
| ML.ENERGY, `ml-energy/leaderboard` @ `2bdd007` [F] | Joules per request and per token | Open models only, no 2026 releases | Benchmark repository Apache-2.0 | Energy context only |

**Reachable through GitHub Actions** (Hugging Face and websites), subject to a terms check before any fetch:

| Source | Data | Coverage | Use |
| --- | --- | --- | --- |
| SWE-rebench (Nebius) [I] | Leaderboard on Hugging Face: resolved ± SE over 5 runs, pass@5, cost and tokens per problem. Trajectories went private on 2026-11-09 [F] | 2026 models including GLM-5.2, GPT-5.6 Sol, Claude Opus 4.5/4.6, Fable 5 | Best-designed coding source; unpaired |
| LiveBench [F config files; I results] | Per-question judgments on Hugging Face | Broadest 2026 coverage, including Kimi K3, GLM-5.x, Qwen 3.8 and GPT-5.6 configurations | Possible paired source; data terms unknown |
| Vals.ai CorpFin v2, Finance Agent v2.1 [I] | Accuracy ± CI, cost and tokens per test (website) | Claude Opus 5/5.5, Kimi K3, GLM 5.3, DeepSeek V4.1 | Extraction proxy, unpaired; reuse terms unknown |
| Scale SEAL, SWE-Bench Pro V2 [I] | Aggregates under the locked V2 protocol (website) | Mostly proprietary entries | Aggregate check on the primary coding set; V1 and V2 never mixed |

**Not used:** aggregator sites, which disagree with each other; a "cost benchmark" repository whose numbers are modelled rather than measured; Artificial Analysis, whose API needs a key and attribution, and whose detail is paid.

<a id="tp-plan"></a>
## 4. Proposed order of work (for the author's approval)

Each step is its own tranche: pinned revision, checksums, source record, an evaluator under rubric `0.4.1` rules (one protocol, one scorer, paired by task where possible), tests and a reviewed PR.

1. **Terminal-Bench 2.0 per-trial results — done 2026-11-29** ([tranche](PHASE1-AGENT-TERMINAL-BENCH.md), SRC-039, CL-063, CL-064). This is already the rubric's secondary agent set, now evaluable through the mirror. It adds reliability from five trials. The error policy is decided before scoring.
2. **OpenHands Index — done 2026-11-29** ([tranche](PHASE1-CODING-OPENHANDS.md), SRC-040, CL-065, CL-066). A second coding protocol with 2026 releases, paired by instance. The SWE-bench Verified results stay contamination-flagged. SWT-bench and GAIA are not in rubric `0.4.2`; adding them needs a further amendment.
3. **SWE-rebench leaderboard**, through Actions after a terms check. It brings fresh-task coding results with cost per problem. It is unpaired, and needs amendment `0.4.2`.
4. **Vals finance aggregates**, after a terms check, as a labelled extraction proxy; never on the extraction clock itself.
5. **LiveBench judgments**, if terms allow; to be decided after steps 1–3.

<a id="tp-gaps"></a>
## 5. Gaps that remain — candidates for a scoped own-run proposal

- **The extraction workload clock.** No third-party results exist.
- **Paired, repeated results for the second-half-2026 releases:** Claude Opus 5, GPT-5.6, GLM-5.2, Kimi K3, Qwen 3.8, Inkling and Muse Spark Open. Only aggregates exist.
- **Cost per successful task at production endpoints, on one price basis,** for the commercial clock.

If these gaps still decide the paper's findings after steps 1–3, a narrow own-run proposal returns to the author as a separate research task. The ready runner (`tools/run-ffx.mjs`) and the plan's ceilings are kept for that purpose.

<a id="tp-limits"></a>
## 6. Limits of this survey

- The survey was done by an AI research assistant under the coordinator's direction. Every [I] item is an indexed excerpt, often from a secondary site, and must be confirmed before use.
- Coverage lists come from directory names and metadata, not from scored results.
- Reuse terms for data hosted on Hugging Face and websites have not been read.
