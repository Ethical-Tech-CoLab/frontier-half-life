# Data requests for the author — v0.4

| Field | Value |
| --- | --- |
| Initial author / coordinator | yorkerhodes3 |
| Prepared | 2026-11-28 |
| Purpose | Data that the build environment cannot reach. Each request says what to fetch, where it may be, and how to hand it over |

<a id="r1-swebench-pro"></a>
## R1 — SWE-Bench Pro per-task leaderboard results (primary coding set)

**Status:** **obtained 2026-11-29.** The maintainers' instructions name the bucket below, and it turned out to allow anonymous reads. A GitHub Actions workflow in this repository fetched every per-task test report and a summary of every trajectory. The data are pinned as [SRC-036](../SOURCES.md#src-036) and evaluated in the [primary coding tranche](PHASE1-CODING-PRO.md). The bucket holds only V1 runs from October and November 2025, in 15 folders. Five are leaderboard rows in the standard configuration; the sixth such row, Kimi K2 Instruct, has a GitHub per-task file only. The other ten folders are "paper" and "debug" runs. No 2026 or V2 per-task results exist there. The 2026 gap is raised in the [note's issues](PHASE1-CODING-PRO.md#ph1p-issues). The text below is the original request, kept for the record.

**Why:** the primary coding benchmark clock (rubric §0.2) needs per-task results for leaderboard rows run in one configuration. Here, only four V1 files are reachable, and they contain no lag observation ([SRC-029](../SOURCES.md#src-029)).

**What to fetch, for every row on the public leaderboard:**
1. **Per-task results:** instance ID → resolved (true/false). This is the format of `traj/<run>/eval_results.json` in `scaleapi/SWE-bench_Pro-os`.
2. **Row metadata:**
   - model name and snapshot or API ID, and developer;
   - dataset version: **V1 (731 tasks) or V2 (642 tasks)**;
   - agent harness and version, turn limit and cost cap, and reasoning effort;
   - the published score;
   - evaluation date, and the source URL.

**Where it may be:**
- The public results bucket `s3://scaleapi-results/swe-bench-pro/`. Try an anonymous listing first:

  ```bash
  aws s3 ls --no-sign-request s3://scaleapi-results/swe-bench-pro/
  aws s3 sync --no-sign-request s3://scaleapi-results/swe-bench-pro/ ./swebench-pro-results/ --exclude "*" --include "*eval_results.json" --include "*.yaml" --include "*.json"
  ```

  If anonymous access is denied, the same commands with AWS credentials should work. Check that the bucket is not requester-pays before syncing.
- The leaderboard pages: https://scale.com/leaderboard/swe_bench_pro_public (V1) and any V2 board. Save the page, or its data request, so that scores and dates are kept.

**How to hand it over:** commit the files under `data/raw/swebench-pro/<retrieval date>/` with their original names, plus a short `SOURCE.md`: where, when and how they were retrieved. Alternatively, attach an archive to an issue. The pinning, checksums, source record and evaluator follow on arrival; the evaluator reuses the tested clock statistics.

**Already reachable here (no need to fetch):** the four V1 250-turn result files on GitHub, and the repository's October 2025 results page (seven rows, 730 tasks).

<a id="r2-terminal-bench"></a>
## R2 — Terminal-Bench 2.0 leaderboard rows (optional, same environment)

**Status:** **no longer needed (2026-11-29).** Per-trial results came from the dataset's public GitHub mirror instead ([SRC-039](../SOURCES.md#src-039), [tranche](PHASE1-AGENT-TERMINAL-BENCH.md)). The text below is the original request, kept for the record.

The secondary agent set's Terminus 2 rows are served by the Harbor hub, which is unreachable here ([agent tranche §5](PHASE1-AGENT-HISTORY.md#ph1a-coverage)). The public leaderboard website requests them with this call, taken from `harbor-framework/terminal-bench-website`, `lib/leaderboard.ts`:

```bash
curl -s -X POST https://ofhuhcpkvzjlejydnvyd.supabase.co/functions/v1/leaderboard-read \
  -H 'content-type: application/json' \
  -d '{"package":"terminal-bench/terminal-bench-2","name":"2-0"}' -o tb2-leaderboard.json
```

Hand the file over as in R1, under `data/raw/terminal-bench-2/<retrieval date>/`.

<a id="r3-phase2-access"></a>
## R3 — Phase 2 execution access

**Status: paused 2026-11-29**, with own runs ([decisions](../SOURCES.md#author-decisions-2026-11-29)); no action is needed now. Originally, these items were needed before any own run: an execution host, API keys provided as environment variables, the confirmed model registry, and the Stage A cap ([Phase 2 plan §4](PHASE2-RUN-PLAN.md#ph2-needs)).

<a id="r4-provider-filings"></a>
## R4 — Provider filings from SEC EDGAR (W5)

**Status:** open, 2026-11-29. EDGAR returns 403 to the capture workflow, because SEC asks automated clients to declare a contact. The project will not put a personal address into requests on the author's behalf.

| Filing | Company | Fills |
| --- | --- | --- |
| Form 10-K for fiscal 2025 | CoreWeave, Inc. (CIK 0001769628) | Revenue, capex, backlog (remaining performance obligations), debt, customer concentration, and any Anthropic mention |
| Latest Form 10-Q (quarter ended 2026-09-30) | CoreWeave, Inc. | The same fields for 2026 |
| Form 20-F for fiscal 2025 | Nebius Group N.V. (CIK 0001513845) | 2025 customers (to test the unverified Anthropic lead), capacity, financing |

Hand the files over as text extracts, as with the Anthropic filings, under `research/` (for example `06-provider__coreweave-10-q-2026-q3.md`). Each extract should keep the accession number and filing date. The profiles' `awaiting-filing` fields will then be filled from them ([W5 note §4](W5-PROVIDER-PROFILES.md#w5-gaps)).

