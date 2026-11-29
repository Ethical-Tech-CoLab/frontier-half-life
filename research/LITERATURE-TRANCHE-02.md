# Literature tranche 02: the author's open-model brief, checked against its sources, and the UKERC rebound review (v0.4)

| Field | Value |
| --- | --- |
| Initial author | yorkerhodes3 |
| Drafting support | AI assistance; human review required |
| Status | draft for review, 2026-11-29 |
| Inputs | The author's brief [`research-model-gap.md`](research-model-gap.md), dated 2026-11-28 (SRC-048); its primary sources, captured 2026-11-29 ([captures](../data/raw/literature-02/captures.csv)); the full UKERC report (SRC-006) |
| Records | [Brief checks](../data/extracted/lit02-brief-checks.csv) (21 items); SRC-048 to SRC-052; CL-073 to CL-076 |
| Feeds | P01, P04, P05, P11; W3, W4 |

<a id="lit02-method"></a>
## 1. Method

1. **The brief stays the author's.** It is used as supplied and not edited. Each factual statement in its tables and its counter-evidence section became an item (B01 to B21) in the check register.
2. **Primary sources first.** Every source the brief cites was captured by the `capture-web` workflow where reachable: arXiv, Vals AI, Epoch AI, Plotly, Helmcode, Artificial Analysis, UK AISI, Mozilla, Stanford HAI. Press coverage the brief cites alongside them (ArtificialWatch, Crypto Briefing and others) was not used where the primary page was available.
3. **Status per item:**
   - `verified`: the figure is on the primary page. A short verbatim quote is kept and was checked against the captured text.
   - `discrepancy`: the primary page was reached but does not carry the brief's figure.
   - `not-captured`: the page was blocked (403) or not attempted.
4. **What "verified" means.** As with tranche 01, it means accurately reported, not independently true. These are other parties' measurements, on their own benchmarks and definitions.

<a id="lit02-checks"></a>
## 2. What the check found

Of 21 items, **17 are verified**, **2 differ from the primary page**, and **2 could not be captured**.

| Item | Finding |
| --- | --- |
| B03, Vals CyberOffense | The page now carries the three-range averages the brief also quotes (Claude Opus 5.5 77.1%, GPT-6 Sol 65.9%, DeepSeek V4.1 Flash 1017 54.8%, Kimi K3.1 Pro 53.8%). The brief's earlier two-network figures (72.8% against 80.8%) are no longer on the page, which was updated after 11 November. Treated as a discrepancy until an archived copy is checked |
| B06, Plotly | 42 against 43 of 43 is verified. The brief's "run on 57 models" is not on the page |
| B05, Forbes | 403. It describes vendor client projects, so it would carry little weight in any case |
| B19, Nagle and Yue (SSRN) | 403. The figures (about 80% of tokens at roughly 6× the price) stay unverified |
| B21, Artificial Analysis standings | Checked on 2026-11-29, not 26 November. The page data give Claude Fable 5.2 (max) 64.8 and Kimi K3.1 Pro 46.6, which round to the brief's 65 and 47 |

The brief's framing survives the check: parity on specific tasks, not overall; benchmark design moves the answer; cost advantages are real but contested; and the lag is measured in months.

<a id="lit02-lag"></a>
## 3. Published lag estimates, set against the project's clocks

| Source (date) | Measure | Lag |
| --- | --- | --- |
| Epoch AI (2026-05-29) | Epoch Capabilities Index; open frontier against closed frontier since January 2026 | **About 4 months**; average gap 8 ECI points (90% interval 7 to 11). Epoch says the estimate may understate the gap |
| UK AISI (2026-07-17) | Cyber tasks and ranges; GLM-5.2 and DeepSeek V4-Pro against earlier closed models | **4 to 7 months**, down from 6 to 10 months in most of 2025 |
| Mozilla, State of Open Source AI v1.1 (2026-09) | METR 50% time horizons | **About 4.4 months** |
| Helmcode (2026-11-24) | Per benchmark; open-weight against the best model | **2 to 11 months**, by task. The publisher operates open-model inference and discloses the interest |

**Our reading.**
- **Every published estimate sits at or near the lower edge of the project's four-to-six-month frame**, and two reach below it. That agrees with the direction of the project's nominal OpenHands reading (2.1 months, CL-065). The project's confirmed readings stay inconclusive.
- **They are not the same measurement as the project's clocks.** They compare the best open model's score with the best closed model's on an index or a benchmark aggregate. The project pairs a named open model with a named record-setting reference on shared tasks, with a non-inferiority margin (rubric `0.4.2`). So these estimates inform P04 as external context. They do not decide the hypothesis under T14.

<a id="lit02-design"></a>
## 4. Benchmark design moves the gap

- **Private test sets widen it.** When Artificial Analysis moved 60% of its Intelligence Index to private or held-out sets (v5, 2026-10-27), the open-weights gap widened from 3 points to 12. Among models with released weights it was 26 points. On its new Terminal-Bench-Science, the best released-weight model scored 13% against 63% for GPT-6 Astra.
- **Arena preference shows a reopening gap.** Stanford's AI Index reports that the top closed model led the top open one by 3.3% in March 2026, up from 0.5% in August 2024.

**Our reading.** This is the same pattern the project's rubric guards against with T12 (contamination flags) and T1 (saturation). Published, saturated or contaminated sets flatter open models. The project's own contaminated history (OpenHands on SWE-bench Verified) gives the fastest nominal lag.

<a id="lit02-cost"></a>
## 5. Cost per completed task is contested

- **For open models:**
  - Helmcode finds that in 18 of 28 like-for-like pairs within three points, the open model cost less per solved task, a median 2.6 times less. On Vals's Terminal-Bench 4.0, Kimi K3.1 Pro completed 63.6% at $7.18 per solved task, against 65.2% at $18.48 for Claude Opus 5.5.
  - The CTI-REALM preprint finds that an open-weight model matched the strongest closed models "at less than a tenth of their cost, provided it is given enough turns".
- **Against:** Plotly finds that closed models "are still the most accurate, and usually the cheapest and fastest at a given accuracy".

**Our reading.** This matches the project's OpenHands cost data (CL-066). Open models close to Claude Opus 4.8's quality ranged from about a sixteenth of its cost per resolved task to more than twice it. Cost per success depends on the model, the provider's price and how many tokens the model spends.

<a id="lit02-ukerc"></a>
## 6. UKERC, *The Rebound Effect* (Sorrell, 2007), read in full

The full report (123 pages; captured 2026-11-29) replaces the indexed description behind CL-008. Its executive summary says:

| Finding | Page |
| --- | --- |
| "promoting energy efficiency remains an effective way of reducing energy consumption and carbon emissions" | v |
| "the evidence does not suggest that improvements in energy efficiency routinely lead to economy-wide increases in energy consumption" | vi |
| "economy-wide rebound effects will be at least 10% and often higher" | vi |
| For household heating, cooling and personal transport in developed countries, "the direct rebound effect is likely to be less than 30% and may be closer to 10% for transport" | vi |
| "Direct rebound effects are likely to be smaller where energy forms a relatively small proportion of total costs and has little influence on operating decisions"; electricity in electronic appliances is "a good example" | vi |
| Economy-wide rebound "may frequently exceed 50%", although "little confidence can be placed in the available estimates" | vii |
| Rebound is expected to be larger "where demand for energy services is far from saturated" | vii |
| The Khazzoom-Brookes backfire "hypothesis" "cannot be considered to have been verified" | vii |

**Our reading for this project.**
- **The report bounds rebound for mature household energy services.** It does not estimate the response of demand for AI tasks to price.
- **Its conditions do not carry over to AI tasks.**
  - Its small direct rebound rests on energy being a small share of cost, as in appliances. What share energy is of the price of an AI task is not established in this project.
  - It expects larger rebound where demand is far from saturated. Reported token growth (CL-046) suggests AI demand is not saturated, although tokens are not tasks.

  So the report gives no basis for assuming the small direct rebound typical of household services.
- **The task-demand identity in P05 is a direct-rebound model.** UKERC's distinction between direct and economy-wide rebound confirms that the threshold `e = 1` speaks only to the direct response.

<a id="lit02-issues"></a>
## 7. Issues raised for the author

1. **External lag estimates.** P04 now cites the published estimates as context beside the project's clocks. Should any of them be given weight in the hypothesis decision, for example as a sensitivity row, or should they stay context only?
2. **Discrepancies in the brief.** Should B03 (Vals two-network figures) and B06 (Plotly model count) be corrected in the brief itself, or kept as written with this register as the record?
