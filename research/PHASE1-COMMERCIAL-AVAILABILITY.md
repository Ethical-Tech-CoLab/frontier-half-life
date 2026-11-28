# Phase 1 — commercial availability of the open candidates (rubric T8) — v0.4

| Field | Value |
| --- | --- |
| Initial author / coordinator | yorkerhodes3 |
| Prepared | 2026-11-28 under rubric [`0.4.1`](WORKLOAD-RUBRICS.md#change-log) |
| Status | **Availability conditions only.** The commercial clock is the later of the workload match and availability (T8); no workload match exists yet, so **no commercial-clock date is claimed**. Draft for review |
| Data | [Weekly extracts](../data/raw/litellm-prices/SOURCE.md) of LiteLLM's model price registry, 43 dates from 2026-02-07 to 2026-11-28, pinned by commit with full-file SHA-256 ([SRC-035](../SOURCES.md#src-035)) |
| Reproduce | `node tools/evaluate-commercial-availability.mjs --check` (offline); refetch with `node tools/fetch-litellm-prices.mjs` |
| Outputs | [models](../data/derived/commercial-availability.csv) · [hosts](../data/derived/commercial-availability-hosts.csv) · [summary](../data/derived/commercial-availability-summary.json) |
| Feeds | Paper [P04](../paper/PAPER-DRAFT.md#p04); F03; claim CL-059; BACKLOG T-016 (first hosting batch) |

<a id="ca-method"></a>
## 1. Method and interpretation choices

Rubric T8 requires, for the open model:
- a licence permitting commercial use;
- at least two independent hosted providers with public per-token prices;
- context of at least the frontier model's in own runs (128K tokens as the placeholder);
- availability in the United States.

Provider websites are unreachable from the build environment, so this tranche uses a reproducible proxy: the price registry maintained by the LiteLLM client library (MIT). The registry records each provider's model ID, list prices and context window. The choices below can each be contested.

1. **Models:** the seven open candidates in the [Phase 2 Stage A list](PHASE2-RUN-PLAN.md#ph2-models), matched by explicit key patterns (`MODELS` in the tool). Serving tiers ("fast", "us", "spot") and the developer's official FP8 checkpoint count as the same model; differently named models (for example Kimi K3.1 Pro or Inkling-Small) do not.
2. **Licence class** from [SRC-034](../SOURCES.md#src-034):
   - **permissive:** MIT or Apache-2.0;
   - **conditions:** commercial use allowed, with revenue thresholds for model-as-a-service businesses (Kimi K3, Qwen3.8);
   - **unknown:** the Muse Model License's terms are not in hand, so Muse Spark Open is **not evaluable**.
3. **Independent hosts** (`PROVIDERS` register, coordinator classification, to confirm):
   - A company that serves the model and lists per-token prices counts as an independent host.
   - Listings by one company form one group: AWS's three Bedrock APIs are one host, and Azure listings prefixed `FW-` are grouped with Fireworks, which operates them.
   - **Excluded:** routers and resellers (OpenRouter, AIHubMix and similar), APIs that are not public per-token offers, and the model developer's own API. Three providers that could not be classified (`sail`, `scx-ai`, `tensormesh`) are also excluded and listed.
4. **US availability, two readings:**
   - **strict:** a qualifying listing names a US region (for example Bedrock `us-east-1` or a Fireworks `-us` tier);
   - **provider-level:** a qualifying host is US-headquartered (Together AI, Fireworks AI, DeepInfra, Baseten, Cloudflare, Databricks, CoreWeave's W&B Inference, Google Cloud and others in the register).

   The provider-level reading is the headline; the strict date is reported beside it.
5. **Dating:** a model meets the conditions in the first weekly snapshot where all of them hold. The previous snapshot brackets the date. A registry listing can lag a provider's launch, so **every date here is an upper bound** on availability.

<a id="ca-results"></a>
## 2. Results

| Open model (weights downloadable) | Licence | Conditions first met (provider-level US) | Not met at | Days after weights (upper bound) | US region named | Hosts at cutoff | Lowest list price at cutoff ($ per M input / output tokens) |
| --- | --- | --- | --- | ---: | --- | ---: | --- |
| GLM-5 (2026-02-11) | MIT | 2026-08-15 | 2026-08-08 | 185 | 2026-08-15 | 8 | 0.60 / 1.92 |
| Qwen3.5-397B-A17B (2026-02-16) | Apache-2.0 | 2026-06-20 | 2026-06-13 | 124 | — | 7 | 0.45 / 3.00 |
| GLM-5.2 (2026-06-16) | MIT | 2026-06-27 | 2026-06-20 | **11** | 2026-08-22 | 15 | 0.62 / 2.40 |
| Inkling (2026-07-15) | Apache-2.0 | 2026-08-29 | 2026-08-22 | 45 | — | 4 | 0.95 / 4.05 |
| Kimi K3 (2026-07-27) | Kimi K3 License (conditions) | 2026-08-29 | 2026-08-22 | 33 | 2026-08-29 | 10 | 2.10 / 10.50 |
| Qwen3.8-2.4T-A95B (2026-08-12) | Qwen3.8-Max License (conditions) | 2026-08-29 | 2026-08-22 | 17 | — | 3 | 2.00 / 6.00 |
| Muse Spark Open (2026-10-15) | Muse Model License (terms unknown) | not evaluable | — | — | — | 4 | 1.25 / 4.25 |

**Reading:** by 2026-11-28, all six evaluable candidates met the availability conditions, each through three to fifteen independent hosts. For these models, the commercial clock would therefore be set by the workload match, not by availability, once own runs exist.

The registry dates are loose upper bounds for models released before late August. Its coverage grew about fourfold over the period (the file went from 1.3 MB to 5.2 MB). In the week of 2026-08-29, sixteen host listings appear at once, including DeepInfra, Novita and Together AI for models released months earlier. That is consistent with a catalogue sync, not with new availability. The tighter observations are GLM-5.2 (two independent hosts within 11 days of its weights, before the sync) and Muse Spark Open (three hosts within two days, but its licence is unknown). Strict US-region evidence exists only for GLM-5, GLM-5.2 and Kimi K3. The other three rely on US-headquartered hosts.

List prices are per token and are **not** cost per successful task. Tokens per task differ by model and protocol (CL-040, CL-048), so these prices do not enter the commercial clock's cost condition. That condition needs own runs.

<a id="ca-issues"></a>
## 3. Limits and next steps

- **Proxy, not the providers' pages:** the registry is community-maintained. A listing can lag a launch, outlive a withdrawal, or carry a stale price. A later pass should confirm the first-met hosts against provider changelogs or archived pages.
- **Provider register:** independence groups and US headquarters are coordinator judgements (`PROVIDERS`). Regional availability per model is rarely stated.
- **Licence terms:** the Muse Model License needs its text before Muse Spark Open can be evaluated. For Kimi K3 and Qwen3.8, hosting by many providers suggests their revenue-threshold terms are workable, but the agreements are not public.
- **Frontier side:** availability of the frontier references is not in question. The clock needs their workload results.
