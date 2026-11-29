# SWE-Bench Pro leaderboard aggregates — pinned extract (SRC-037)

- **Why:** author decision of 2026-11-29: the 2026 gap in the per-task SWE-Bench Pro data ([SRC-036](../swebench-pro/SOURCE.md)) is captured with Scale's published aggregates for now.
- **Pages:**

  | Page | URL | Contents |
  | --- | --- | --- |
  | V1 board | `https://labs.scale.com/leaderboard/swe_bench_pro` | Public and Private tabs. The old `scale.com/leaderboard/swe_bench_pro_public` URL redirects here |
  | V2 board | `https://labs.scale.com/leaderboard/swe_bench_pro_public_v2` | Full and HARD tabs |
  | V2 blog | `https://labs.scale.com/blog/swe-bench-pro-v2` | Dated 2026-09-22; public and private resolved counts for five models |

- **Retrieved:** 2026-11-29. GitHub Actions workflow `capture-web` ran `tools/capture-web.mjs`, which took the raw HTTP response and the DOM after scripts ran in headless Chrome. Runs: [46221791359](https://github.com/Ethical-Tech-CoLab/frontier-half-life/actions/runs/46221791359) and [46221903680](https://github.com/Ethical-Tech-CoLab/frontier-half-life/actions/runs/46221903680). The build sandbox cannot resolve scale.com. The artifacts are kept for 30 days.
- **Extraction:** `tools/extract-scale-leaderboard.mjs`.
  - The board pages embed their rows as JSON in the server-rendered payload. Each row has a label, score, 95% half-width, company, a `createdAt` timestamp, an API identifier where given, and a `deprecated` flag.
  - The extractor checks each capture's SHA-256 and keeps only factual fields.
  - The harness comes from the label. On V1, `*` means mini-swe-agent; the page legend says all other rows ran SWE-agent with a 250-turn limit and uncapped cost. On V2, the harness is named in parentheses: Claude Code, Codex or mini-swe-agent.
- **Files:**
  - `rows.csv`: 61 rows: V1 Public (25), V2 Full (18) and V2 HARD (18), each with the SHA-256 of its capture.
  - `blog-v2-counts.csv`: the blog's resolved counts for five models.
  - `captures.csv`: URL, final URL, time and SHA-256 of each capture used.
  - `tab-counts.json`: rows per tab. The V1 Private tab (14 rows) is counted but not kept, because it has no open-weight model.
  - `MANIFEST.csv`: checksums of the committed files.
- **What a row's date means:** `posted` is the board's `createdAt`, when the row was entered. It is not an evaluation or release date. Many older V1 rows were re-entered on 2026-01-27, and V2 launch rows share one timestamp. Release and weight dates come from the register in `tools/evaluate-coding-pro-board.mjs` ([SRC-038](../../../SOURCES.md#src-038)).
- **Observed:**
  - **The V1 board was revised after the per-task files.** On the board, GPT-5 (high) reads 41.78%. The maintainers' GitHub page showed 36.30%, and our rescoring of the bucket gives 38.1%. Claude Sonnet 4.5 reads 43.60% on the board, against 43.72% on GitHub and 45.2% rescored. The repository's 2026-05-18 note says leaderboard issues were being addressed. The board is therefore a separate scorer, and is never mixed with the per-task clock.
  - **gpt-oss-120b still reads 16.20%.** That equals the 50-call, $1-capped run (SRC-036), although the legend says greyed-out rows are capped and no row is greyed (every `deprecated` flag is false).
  - **The V2 published intervals are narrower than binomial at the top.** Claude Opus 5 shows 99.4 ± 0.4, where a binomial interval on 642 tasks would be ± 0.6. The HARD tab shows ± 0 for most rows.
  - **Exposure warning from the publisher.** The V2 blog reports a large public-versus-private gap: 638/642 public against 222/272 private for Claude Opus 5. It calls training-time exposure to the public repositories the more plausible explanation.
- **Terms:**
  - `robots.txt` on labs.scale.com allows `/leaderboard`, and allows the blog.
  - Scale's Website Terms (last updated 2021-08-25, captured at `https://scale.com/legal/terms`) license site use "for your own internal purposes". They assert ownership of the site's "compilation, information, data".
  - Accordingly, no page copies are committed: only factual fields with attribution and checksums. **Publishing these figures on Pages is raised for the author's decision.**
- **Use:** published-aggregate benchmark clock (`tools/evaluate-coding-pro-board.mjs`; [note §6](../../../research/PHASE1-CODING-PRO.md#ph1p-board); CL-061, CL-062).
