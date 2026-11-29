# Phase 2 — own-run plan — v0.4

| Field | Value |
| --- | --- |
| Initial author / coordinator | yorkerhodes3 |
| Prepared | 2026-11-28 under rubric [`0.4.1`](WORKLOAD-RUBRICS.md#change-log) |
| Status | **Paused 2026-11-29** by author direction: third-party published results are researched first ([decisions](../SOURCES.md#author-decisions-2026-11-29), [survey](THIRD-PARTY-RESULTS.md)). The spend approval of 2026-11-28 ([decisions](../SOURCES.md#author-decisions-2026-11-28b)) stands but is not drawn on. **Nothing has run and nothing has been spent.** This plan returns only as a scoped proposal for gaps no published source fills |
| Ready now | Stage A extraction runner and scorer: `node tools/run-ffx.mjs --dry-run`, tested offline (`tests/ffx-runner.test.mjs`) |
| Registry | [`phase2/models.json`](phase2/models.json): models, API IDs, hosts, dated prices and status. Every entry is "to confirm", so the runner refuses to call any model |

<a id="ph2-purpose"></a>
## 1. What Phase 2 adds

The benchmark clock uses published leaderboard rows ([agent tranche](PHASE1-AGENT-HISTORY.md), [coding history](PHASE1-CODING-HISTORY.md)). Own runs add the **workload clock** (T7: quality match on the adopted workload, with reliability also non-inferior) and the cost inputs of the **commercial clock** (T8). They also cover 2026 frontier releases, which the primary agent set's published rows miss.

<a id="ph2-stages"></a>
## 2. Stages and ceilings

The approved ceilings are per model. The number of models sets the total, so the plan runs in stages and fixes each stage's model list before it spends.

| Stage | Workload | Task set | Runs (T3, T5) | Per-model ceiling | Proposed models | Stage ceiling |
| --- | --- | --- | --- | --- | --- | --- |
| **A** | Extraction | `ffx-0.4`, 90 instances, frozen | 3 repeats; at most 2 attempts and $0.10 per passage | **$27** (90 × 3 × $0.10; rubric allows $60) | 15 registry entries (§3) | **$405** |
| B | Agents | τ²-bench airline, retail, telecom (278 tasks) | 3 repeats; harness defaults; ≤ $1.00 agent spend per episode; gpt-5.2 user simulator | $834 plus simulator | To fix after Stage A: about 2 frontier and 3 open | about $4,170 plus simulator |
| C | Coding | SWE-Bench Pro, 150 stratified tasks (see §6) | 3 repeats at $3.00 and 250 steps, plus one run each at $1.00 and $0.30 | $1,545 | To fix after Stage A: about 2 frontier and 3 open | about $7,725 |

**Proposal:** run Stage A as soon as access exists, with a hard cap of $450. Confirm the Stage B and C model lists with the author before either stage spends.

<a id="ph2-models"></a>
## 3. Stage A model list (to confirm)

**Frontier references (T9).** Anthropic and OpenAI flagships that span the period the primary agent set misses (late 2025 to 2026), plus the newest flagship of each at the time the list is frozen. Release dates are submitter-reported from the τ²-bench leaderboard ([SRC-033](../SOURCES.md#src-033)):
- Claude Opus 4.5 (2025-11-24)
- GPT-5.2 (2025-12-11)
- Claude Opus 4.7 (2026-04-16)
- GPT-5.5 (2026-04-23)
- GPT-5.6-sol (2026-07-09)
- Claude Opus 5 (2026-07-24)
- the newest Anthropic and OpenAI flagships at freeze

**Open candidates (T10).** Released checkpoints dated by weight availability ([SRC-034](../SOURCES.md#src-034)), each served by a host that runs the released weights:
- GLM-5 (2026-02-11, MIT)
- Qwen3.5-397B-A17B (2026-02-16, Apache-2.0)
- GLM-5.2 (2026-06-16, MIT)
- Inkling (2026-07-15, Apache-2.0)
- Kimi K3 (2026-07-27, custom licence)
- Qwen3.8-2.4T-A95B (2026-08-12, custom licence; the released checkpoint, not the hosted Qwen 3.8 Max)
- Muse Spark Open (2026-10-15, custom licence)

Older models may already be retired from vendor APIs. A retired endpoint is recorded as "not comparable (endpoint retired)", not dropped.

<a id="ph2-needs"></a>
## 4. What is needed to start

1. **An execution host.** Stage A needs only Node 20 or later and outbound HTTPS. Stages B and C need Docker: a B3IQ server over SSH (loopback-only ports, per the bare-metal conventions) or a managed sandbox such as Modal, which the SWE-Bench Pro V2 tooling supports.
2. **API keys as environment variables at run time:** `ANTHROPIC_API_KEY`, `OPENAI_API_KEY`, and `OPEN_HOST_API_KEY` for an OpenAI-compatible host serving the open checkpoints. Keys are never committed. If runs happen in GitHub Actions, they belong in repository secrets.
3. **Registry confirmation.** For each model, record the API model ID, host base URL, and the public per-token price with its source URL and date, then set `status` to `"confirmed"`.
4. **The Stage A cap** (proposed: $450).

<a id="ph2-procedure"></a>
## 5. Stage A procedure

```bash
node tools/run-ffx.mjs --dry-run                 # ceilings and readiness for every model; no network
node tools/run-ffx.mjs --model claude-opus-5     # one model: 90 passages × 3 repeats
```

- **Outputs** go to `data/runs/ffx-0.4/<model>/`:
  - `attempts.jsonl`: every call's raw text, tokens, cost, served model ID and time;
  - `scores.json`: per-instance outcomes and the T6 summary;
  - `manifest.json`: set checksum, prompt version, limits, model entry without the key variable, and spend.
- **Scoring (rubric §3, T6):**
  - Amounts must match exactly after scale normalization; months must match exactly.
  - Null gold requires null: any value is a hallucinated field, and a missing value where gold exists is an abstention.
  - Success requires a schema-valid answer with every field correct. One validator repair is allowed.
- **Workload match (T6, T7):** document success non-inferior with δ = 8 points, paired by instance; numeric micro-accuracy at least 0.98; hallucinated-field rate at most the frontier model's plus one point; reliability (solved in all three repeats) also non-inferior. The pair evaluator will be written when the first two models have run.
- **Validity checks:**
  - Record the served model ID: API endpoints can silently substitute models.
  - Prices are dated, because price lists drift.
  - Reasoning tokens count as output.
  - The filings postdate most training cutoffs, but contamination cannot be ruled out.

<a id="ph2-pro-v2"></a>
## 6. Proposed for rubric `0.4.2` (not adopted): SWE-Bench Pro V2 for own coding runs

SWE-Bench Pro released **V2** on 2026-09-22 ([SRC-029](../SOURCES.md#src-029)). It has 642 validated tasks (89 of the 731 V1 tasks were dropped after review) and ships Harbor task directories and a **locked protocol**:
- the agent phase runs offline;
- the agent's patch is re-graded in a fresh sandbox;
- locked mini-SWE-agent, Claude Code and Codex agents are provided.

Rubric `0.4.1` names the 731-task V1 set.

- **Proposal:**
  - Stage C draws its 150 stratified tasks from V2 and runs the locked mini-SWE-agent, the closest V2 equivalent of a neutral harness.
  - Published-row comparisons never mix V1 and V2 rows.
  - The margin is unchanged at 3 points for 642 tasks.
- **Decision needed before Stage C,** not before Stage A.
