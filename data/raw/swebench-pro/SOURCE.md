# SWE-Bench Pro per-task results — pinned extract (SRC-036)

- **Instructions followed:** `scaleapi/SWE-bench_Pro-os` `traj/README.md` at commit `66f92766bba642462d4bbe5479e83f91f9211862`. Results and trajectories are in the public bucket `s3://scaleapi-results/swe-bench-pro/`. The README asks for an AWS account. The bucket also allows **anonymous** reads, so no account or credentials were used.
- **Retrieved:** 2026-11-29 by GitHub Actions, because the build sandbox cannot resolve S3 or Hugging Face:
  - **Bucket:** workflow `fetch-swebench-pro`, run [46218842697](https://github.com/Ethical-Tech-CoLab/frontier-half-life/actions/runs/46218842697), `tools/fetch-swebench-pro.mjs`.
    - The bucket lists 37,409 objects, about 123 GB, in 15 run folders.
    - Saved: all 10,271 per-task test reports (`…/<instance>/_output.json`) and 5 run-level files.
    - Each of the 10,598 trajectories was read only from its tail. Kept from each: exit status, SWE-agent `model_stats` (API calls, tokens sent and received, cost as logged) and the model block of `replay_config` (model name, call limit, cost limit, reasoning effort). API keys and endpoints are dropped.
  - **Dataset history:** run [46219286892](https://github.com/Ethical-Tech-CoLab/frontier-half-life/actions/runs/46219286892), `tools/fetch-swebench-pro-dataset.py`. It reads every commit and tag of the Hugging Face dataset `ScaleAI/SWE-bench_Pro` and keeps the test lists of each data file.
  - **Artifacts:** both runs uploaded artifacts with 30-day retention. To refetch, rerun the workflow; the raw reports are not committed because of their size (92 MB).
- **Scoring (`tools/score-swebench-pro.mjs`):** the v1 rule of `swe_bench_pro_eval.py` (lines 555–558). A task is resolved when every `FAIL_TO_PASS` and `PASS_TO_PASS` test is `PASSED` in its report.
  - **Test lists:** as they stood on the run dates, from Hugging Face commit `9c13b199fe` (head from 2025-09-25 to 2026-02-09). Its README config loads `external_hf_v2.csv`, SHA-256 `5b3d3e1d…`.
  - **Later test removal:** on 2026-02-09 the maintainers removed outdated tests from 6 tasks (12 tests). Rescoring with the later lists (`c8cd7115…`) changes **no** result in any run (`runs.csv`, `flips_with_current_lists`).
  - **Missing reports:** an attempted task (one with a trajectory) without a readable report counts as unresolved, as in the official scorer.
- **Check against the maintainers' files:** the nine per-task files in the repository's `traj/` are kept unchanged in `github-eval-results/`. Our rescoring agrees with them on 98.2–98.9% of tasks in the six runs whose folder labels are consistent.
  - The 58 disagreements fall on 38 tasks across ten repositories, most often NodeBB (9), Ansible (8) and element-web (6).
  - In the three 250-call runs, all 32 disagreements go one way: the bucket report shows every listed test passing, but the maintainers' file marks the task unresolved.
  - In the three paper runs, 23 of 26 go the other way. Five of all disagreements involve a missing report.
  - The maintainers' files were committed on 2025-10-16, three days after the bucket reports. They were evidently scored in a separate pass, which this extract cannot reproduce.
  - Consequence: rescored counts run 8–13 tasks above the maintainers' counts in the 250-call runs.
- **Files:**
  - `tasks.csv`: the 731 V1 instance IDs, with repository, creation date, V2 membership (642), HARD-51 membership (51), and list lengths at the run dates and after the removal.
  - `runs.csv`: one row per run folder. Includes the model and limits recorded in the trajectories, counts, agreement with the maintainers' file, and logged token and cost totals.
  - `per-task.csv`: one row per (run, attempted task). Includes the report's SHA-256, the rescored result, the maintainers' result where one exists, exit status, API calls, tokens and logged cost.
  - `MANIFEST.csv`: SHA-256 checksums of every committed file and where each came from.
- **Data-quality findings:**
  - **Swapped paper folders.** The folder `claude-opus-4-1-paper` holds trajectories that record `claude-4-sonnet-20250514`, and `claude-sonnet-4-paper` holds trajectories that record `claude-opus-4-1-20250805`. The two maintainers' files for these runs agree on 639 of 663 tasks, which is unlikely for two different models. Neither run is used.
  - **"Paper" runs are not one protocol.** The README says they ran with a $2 cap. The trajectories record three limit sets:
    - 100 calls and $4: Claude and GPT-4o;
    - 100 calls and $2: Gemini;
    - 50 calls and $1: GPT-5, gpt-oss-120b and Kimi K2.

    A cost cap also binds only when SWE-agent can price the model. Kimi K2's paper run went through Fireworks with logged cost $0, so its $1 cap never applied. GPT-5 hit its $1 cap in 517 of 730 tasks. GLM-4.5, also on Fireworks, ran uncapped anyway.
  - **Mixed call limits in one leaderboard run.** In `claude-45sonnet-10132025`, 109 of 730 trajectories record an 85-call limit; the others record 250.
  - **Leaderboard page versus data.** The results page's gpt-oss-120b row (16.20%) equals the 50-call, $1-capped paper run (118/728), not the standard configuration. Claude Sonnet 4's 42.70% is over 562 attempted tasks, not 730.
  - **No 2026 runs.** The newest object is dated 2025-11-17. The README says newer results go to the bucket, but none are there; 2026 leaderboard rows exist only on Scale's website, as aggregates.
- **Licences:** the repository is MIT. The dataset's source repositories are copyleft (GPL family), and no dataset licence field was found ([SRC-029](../../../SOURCES.md#src-029)). Only results, identifiers and counts are kept, with no task text, patches or trajectories.
- **Use:** primary coding benchmark clock ([note](../../../research/PHASE1-CODING-PRO.md), `tools/evaluate-coding-pro.mjs`, CL-060).
