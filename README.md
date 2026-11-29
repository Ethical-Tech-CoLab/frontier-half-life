# frontier-half-life — v0.4
Models, Megawatts, and Moats: Testing the Six-Month Open-Model Equivalency Hypothesis and Its Consequences for Anthropic, Neoclouds, and Energy Demand

**Initial author:** yorkerhodes3. Start at **v0.4** and update the working version
as the research proceeds; the label does not imply a completed release.

**Site:** [Open on Pages](https://ethical-tech-colab.github.io/frontier-half-life/).
It includes an overview, the **live research reader** (the full P00–P12 review
draft rendered from `paper/PAPER-DRAFT.md`, with claim and figure links), an
**evidence room** (filing lineage and a claim inspector), the indexed **rebound
lab** (F04/F07), **efficiency denominators** (F02, `efficiency.html`), **commitment exposure** (F05, `providers.html`), **stress
boundaries** (F08, `uncertainty.html`), and 13 presentation themes. The reader
prints or saves to PDF with its static figure explanations. GitHub Pages deployment succeeded on 2026-11-28;
the published artifact matches the locally checked shell and excludes research
captures/source documents. Public HTTP access is blocked in this session, so
remote browser verification is not claimed.

**Review snapshot r1:** tag [`v0.4-review.1`](https://github.com/Ethical-Tech-CoLab/frontier-half-life/tree/v0.4-review.1),
with [paper](docs/snapshots/v0.4-review.1/frontier-half-life-v0.4-review.1-paper.pdf)
and [evidence](docs/snapshots/v0.4-review.1/frontier-half-life-v0.4-review.1-evidence.pdf)
PDFs whose repository links point at the tag ([checksums](docs/snapshots/v0.4-review.1/SHA256SUMS)).
Review questions are in P11. Review draft, not an analytical release.

**Rebound lab (published for review; Pages run 46110772364 succeeded):**
`docs/rebound.html` adds F04 (`#elasticity-threshold`) and F07
(`#scenario-comparison`) for paper sections P05/P08. It runs the shared
deterministic [task-energy model](docs/assets/js/model/task-energy.mjs) on
**illustrative indexed scenarios — not calibrated, not forecasts**: three
declared futures, field-level validation, sensitivity to elasticity, and JSON
run-manifest export/import. No company calibration exists (filing claims are
verified, but the filings disclose no task volumes or energy) and the workload stays
abstract until own runs on the adopted rubrics (T-005) exist. See the [data dictionary](DATA-DICTIONARY.md).

Start with [CONCEPT-IDEA.md](CONCEPT-IDEA.md), which records the working scope,
decisions on the open questions (§9), and the research approach (§11).
[INITIAL-RESEARCH.md](INITIAL-RESEARCH.md) preserves the supplied research draft;
its claims remain research leads until verified.

**Key deliverables:** an evidence-backed paper draft for review and the dashboard.
The paper is a **live linked research reader**: text connects sources and methods
to specific Pages visuals or replayable interactions, with static explanations
so it remains readable without them.

| Read | Purpose |
| --- | --- |
| [SPECIFICATION.md](SPECIFICATION.md) | Revised v0.4 behaviors, data, reader links, and acceptance criteria |
| [PLAN.md](PLAN.md) | Coordinated research, paper-section ownership, dashboard dependencies, and review milestones |
| [BACKLOG.md](BACKLOG.md) | Ordered, bounded tasks and evidence-access blockers |
| [paper/PAPER-DRAFT.md](paper/PAPER-DRAFT.md) | P00–P12 manuscript draft with evidence/method references, static explanations and planned contextual visuals |
| [research/INDEPENDENT-EVIDENCE.md](research/INDEPENDENT-EVIDENCE.md) | Independent literature synthesis and analytical threshold/energy checks |
| [DATA-DICTIONARY.md](DATA-DICTIONARY.md) | Task-energy metric dictionary: symbols, units, domains, classifications, edge cases and manifest fields (draft for review) |
| [SOURCES.md](SOURCES.md) / [CLAIM-LEDGER.csv](CLAIM-LEDGER.csv) | Source-access records, provisional evidence and explicit verification gaps |
| [research/FILING-INTAKE-REVIEW.md](research/FILING-INTAKE-REVIEW.md) | Completed requested text intake, provenance limitations, and claim-reconciliation work |
| [research/WORKLOAD-RUBRICS.md](research/WORKLOAD-RUBRICS.md) | Adopted rubric `0.4.2`: task sets, thresholds, saturation and exposure flags, and the four-to-six-month decision rule |
| [research/PHASE1-CODING-PRO.md](research/PHASE1-CODING-PRO.md) / [PHASE1-CODING-HISTORY.md](research/PHASE1-CODING-HISTORY.md) / [PHASE1-AGENT-HISTORY.md](research/PHASE1-AGENT-HISTORY.md) / [PHASE1-AGENT-TERMINAL-BENCH.md](research/PHASE1-AGENT-TERMINAL-BENCH.md) / [PHASE1-CODING-OPENHANDS.md](research/PHASE1-CODING-OPENHANDS.md) / [ffx-0.4/](research/ffx-0.4/README.md) | Phase 1: SWE-Bench Pro primary coding clock (per-task to October 2025; Scale's published aggregates for 2026); contamination-flagged coding history in two harnesses; τ²-bench and Terminal-Bench 2.0 agent clocks; cost per success; extraction set (gold reviewed, frozen) |
| [research/PHASE1-COMMERCIAL-AVAILABILITY.md](research/PHASE1-COMMERCIAL-AVAILABILITY.md) | Commercial-clock availability conditions (T8) for the open candidates, from a pinned price registry |
| [research/THIRD-PARTY-RESULTS.md](research/THIRD-PARTY-RESULTS.md) | Survey of published third-party evaluation results: what they can replace, sources, proposed order, remaining gaps (T-043) |
| [research/PHASE2-RUN-PLAN.md](research/PHASE2-RUN-PLAN.md) / [DATA-REQUESTS.md](research/DATA-REQUESTS.md) | Phase 2 own-run plan (paused 2026-11-29, nothing run) and data requests |
| [research/LITERATURE-TRANCHE-02.md](research/LITERATURE-TRANCHE-02.md) / [research-model-gap.md](research/research-model-gap.md) | The author's open-model brief and its check against primary sources; published lag estimates; UKERC rebound review read in full |
| [research/W6-LOCATION-COVERAGE.md](research/W6-LOCATION-COVERAGE.md) | W6 first pass: where Anthropic's capacity is (2 of 11 arrangements located below country level, 8 not at all), eGRID2023 factor sensitivity, LBNL boundaries |
| [research/W5-PROVIDER-PROFILES.md](research/W5-PROVIDER-PROFILES.md) | W5 first pass: the seven provider candidates from their own disclosures, with each gap's reason; two sourced Anthropic edges (one filed, one company-announced) |
| [research/W4-DEMAND-IDENTIFICATION.md](research/W4-DEMAND-IDENTIFICATION.md) | What would identify a demand elasticity; why the filing series cannot |
| [research/W1-FILING-RECONSTRUCTION.md](research/W1-FILING-RECONSTRUCTION.md) | Reproducible filing reconstruction: located passages, revisions, commitments, provider edges and derived checks |
| [data/](data/) | Extracted filing facts and derived checks generated by `tools/extract-filing-facts.mjs` |

**Status:** Revised specification, plan and backlog approved 2026-11-28.
The original S-1, three amendments, final prospectus, November 25
8-K and requested indices/exhibits are received. The
[intake review](research/FILING-INTAKE-REVIEW.md) confirms 80 manifest-listed
file hashes/sizes. **Use the extracted text; original PDFs are not required.**
Intake completion does not authenticate every financial value. The
[W1 reconstruction](research/W1-FILING-RECONSTRUCTION.md) now locates every
initial company claim with line locators across all versions (22 derived checks
pass): four figures are supported, the $895.4B commitment total is superseded by
~$900.9B, and CL-020–CL-025 add conditionality, named arrangements and the Lambda
edge. The author attested the filing copies authentic on 2026-11-28 and is the
financial reviewer for now ([decisions](SOURCES.md#author-decisions-2026-11-28)). The financial review was
recorded on 2026-11-28: the 15 company claims are **verified** with reviewer and date
([decisions](SOURCES.md#author-decisions-2026-11-28b)).
A first non-analytical demo shell is authorized for Pages while full manuscript
rendering, calibrated models and analytical interactions remain gated. The
indexed rebound lab (T-023/T-025) is uncalibrated, illustrative and awaiting review.

Follow CONCEPT-IDEA → SPECIFICATION → PLAN + BACKLOG, with human approval between
stages and before full implementation. Specification and plan/backlog approval
are now recorded; the separate non-analytical shell authorization and those
document verdicts do not authorize unreconciled claims or analytical release.

## Maintaining the shell

Serve the repository root with a local static HTTP server (for example
`python3 -m http.server`) and open `docs/`. The checked-in site needs no build
to serve; after changing its content, model presets or theme registry, run
`node tools/render-shell.mjs`, `node tools/render-shell.mjs --check`, then
`node --test tests/` (shell, model, manifest and lab tests).
After changing the filing extraction patterns, run
`node tools/extract-filing-facts.mjs`; `--check` fails if outputs are stale or a
derived check fails.
Pages uses the existing `main` root, whose forwarder opens `docs/`;
`_config.yml` keeps research and source records out of the Pages artifact.
See [shell notes](docs/SHELL-NOTES.md) for design provenance and scope.
The CoLab/Daylight presets use self-hosted **Bebas Neue and Space Mono**, with a
compact sticky masthead, pill links, brand dropdown and mobile menu following
the lab/neocloud-supply-os design. Font copyright and OFL notices are included.

## License

Original repository code and documentation are available under the
[MIT License](LICENSE). Third-party source material, model weights, fonts,
and brand assets retain their respective licenses; company names and trademarks
do not imply affiliation or endorsement.
