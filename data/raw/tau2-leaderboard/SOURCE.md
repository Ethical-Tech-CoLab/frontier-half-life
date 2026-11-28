# τ²-bench text leaderboard submissions — pinned copy

- **Source:** https://github.com/sierra-research/tau2-bench at commit `768f3d8fe8528b4f32a5096f9ed008ae50f48ead`, directory `web/leaderboard/public/submissions/`.
- **Retrieved:** 2026-11-28 by `tools/fetch-tau2-leaderboard.mjs`.
- **Selection:** every submission listed in the manifest's `submissions` (text) and `legacy_submissions` tabs (46 submissions). Voice tabs are not copied.
- **Not copied:** trajectories (hosted on S3 by the maintainers, unreachable from the build environment), so per-task pairing is unavailable.
- **Task counts** (`base` split, `data/tau2/domains/*/split_tasks.json` at the same commit): airline 50, retail 114, telecom 114; `banking_knowledge` has 97 task files.
- **Licence:** the repository is MIT. Files are copied unchanged; see `MANIFEST.csv` for SHA-256 checksums and source URLs.
- **Use:** τ²-bench benchmark clock under rubric 0.4.0 (published rows, unpaired, single submissions; run variance unmeasured beyond the four trials each row averages).
