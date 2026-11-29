# Literature tranche 02: the author's open-model brief, checked against its sources, and the UKERC rebound review (v0.4)

| Field | Value |
| --- | --- |
| Initial author | yorkerhodes3 |
| Drafting support | AI assistance; human review required |
| Status | draft for review, 2026-11-29 |
| Inputs | The author's brief [`research-model-gap.md`](research-model-gap.md), dated 2026-11-28 (SRC-048); its primary sources, captured 2026-11-29 ([captures](../data/raw/literature-02/captures.csv)); the UKERC summary report (SRC-006) |
| Records | [Brief checks](../data/extracted/lit02-brief-checks.csv) (23 items); SRC-004 (updated), SRC-048 to SRC-052; CL-073 to CL-076 |
| Feeds | P01, P04, P05, P11; W3, W4 |

<a id="lit02-method"></a>
## 1. Method

1. **The brief stays the author's.** It is used as supplied and not edited. 23 selected statements from its tables and counter-evidence section became items (B01 to B23) in the check register. They are the figures the project might cite; several statements were not checked, among them Kimi K3.1 Pro's v4.3.2 score and Terminal-Bench 4.0 result, Helmcode's per-domain gaps, and the licence note.
2. **Primary sources first.** Every source the brief cites was captured by the `capture-web` workflow where reachable: arXiv, Vals AI, Epoch AI, Plotly, Helmcode, Artificial Analysis, UK AISI, Mozilla, Stanford HAI. Press coverage the brief cites alongside them (ArtificialWatch, Crypto Briefing and others) was not used where the primary page was available.
3. **Status per item:**
   - `verified`: the figure is on the primary page. A short verbatim quote is kept and was checked against the captured text.
   - `discrepancy`: the primary page was reached but does not carry the brief's figure. The quote records what the page says now.
   - `not-captured`: the page was blocked (403) or not attempted.
4. **What "verified" means.** As with tranche 01, it means accurately reported, not independently true. These are other parties' measurements, on their own benchmarks and definitions.

<a id="lit02-checks"></a>
## 2. What the check found

Of 23 items, **19 are verified**, **2 differ from the primary page**, and **2 could not be captured**.

| Item | Finding |
| --- | --- |
| B22, Vals CyberOffense | The brief's earlier two-network figures (72.8% against 80.8%, and a first-network tie at under $3 against about $22) are no longer on the page. It now reports three ranges, whose averages the brief also quotes (B03, verified). Probably overtaken by the 11 November update rather than wrong; an archived copy would settle it |
| B23, Plotly | The brief says the exam was run on 57 models. The page now says 58 and logs updates on 19, 20, 25 and 28 November that add models, so the count was probably overtaken. The 42 against 43 result is verified (B06) |
| B05, Forbes | 403. It describes vendor client projects, so it would carry little weight in any case |
| B19, Nagle and Yue (SSRN) | 403. The figures (about 80% of tokens at roughly 6× the price) stay unverified |
| B21, Artificial Analysis standings | Checked on 2026-11-29, not 26 November. The page data give Claude Fable 5.2 (max) 64.8 and Kimi K3.1 Pro 46.6, which round to the brief's 65 and 47 |

The brief's framing survives the check: parity on specific tasks, not overall; benchmark design moves the answer; cost advantages are real but contested; and the lag is measured in months.

<a id="lit02-lag"></a>
## 3. Published lag estimates, set against the project's clocks

| Source (date) | Measure | Lag |
| --- | --- | --- |
| Epoch AI (2026-05-29; SRC-004) | Epoch Capabilities Index; open frontier against closed frontier since January 2026 | **About 4 months**, or **6** if the open model's point estimate must be strictly higher; average gap 8 ECI points (90% interval 7 to 11). Epoch says the estimate may understate the gap |
| UK AISI (2026-07-17) | Cyber tasks and ranges; GLM-5.2 and DeepSeek V4-Pro against earlier closed models | **4 to 7 months**, down from 6 to 10 months in most of 2025 |
| Mozilla, State of Open Source AI v1.1 (2026-09) | METR 50% time horizons | **About 4.4 months** |
| Helmcode (2026-11-24) | Per benchmark; open-weight against the best model | **2 to 11 months**, by task. The publisher operates open-model inference and discloses the interest |

**Our reading.**
- **Every published estimate overlaps the project's four-to-six-month frame.** Epoch gives 4 months, or 6 under a stricter rule; AISI 4 to 7; Mozilla 4.4; Helmcode 2 to 11. None settles which side of the frame the lag falls, and the stricter the rule, the longer the lag. The project's confirmed readings likewise stay inconclusive.
- **They are not the same measurement as the project's clocks.** They compare the best open model's score with the best closed model's on an index or a benchmark aggregate. The project pairs a named open model with a named record-setting reference on shared tasks, with a non-inferiority margin (rubric `0.4.2`). So these estimates inform P04 as external context. They do not decide the hypothesis under T14.

<a id="lit02-design"></a>
## 4. Benchmark design moves the gap

- **The gap widened when the index was rebuilt.** Artificial Analysis's v5 (2026-10-27) moved 60% of its Intelligence Index to private or held-out sets. It also added, upgraded and removed benchmarks. With v5 the open-weights gap widened from 3 points to 12. The best models with released weights scored 32, 26 points behind the leader. The publisher says the gap is widest on HLE-Diamond and Terminal-Bench-Science; on the latter the best released-weight model scored 13% against 63% for GPT-6 Astra. The change coincides with the rebuild; which part of it widened the gap is not separated.
- **Separately, a time trend on Arena.** Stanford's AI Index reports that the top closed model led the top open one by 3.3% in March 2026, up from 0.5% in August 2024 (CL-073).

**Our reading.** Epoch suggests open models may do worse on private benchmarks because they optimise for public ones. The project's rubric guards against the same risk with T12 (contamination and exposure flags) and T1 (saturation). Its own fastest readings come from such sets: Scale's saturated, exposure-flagged V2 aggregates (16 to 17 days, CL-062) and the contamination-flagged OpenHands nominal reading (2.1 months, CL-065).

<a id="lit02-cost"></a>
## 5. Cost per completed task is contested

- **For open models:**
  - Helmcode finds that in 18 of 28 like-for-like pairs within three points, the open model cost less per solved task, a median 2.6 times less. On Vals's Terminal-Bench 4.0, Kimi K3.1 Pro completed 63.6% at $7.18 per solved task, against 65.2% at $18.48 for Claude Opus 5.5.
  - The CTI-REALM preprint finds that an open-weight model matched the strongest closed models "at less than a tenth of their cost, provided it is given enough turns".
- **Against:** Plotly finds that closed models "are still the most accurate, and usually the cheapest and fastest at a given accuracy".

**Our reading.** The project's OpenHands cost data (CL-066) are not a like-for-like comparison. The best open models resolved 7 to 11 points fewer instances than Claude Opus 4.8, outside the project's 3-point margin, and cost from about a sixteenth of its cost per resolved task to more than twice it. They do agree with the sources on one point: cost per success depends on the model, the provider's price and how many tokens the model spends.

<a id="lit02-ukerc"></a>
## 6. UKERC, *The Rebound Effect* (Sorrell, 2007): summary report read in full

The 123-page summary report (captured 2026-11-29) replaces the indexed description behind CL-008. Its preface says the full assessment is in five technical reports, which were not read. Its executive summary says:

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
- **Its estimates do not carry over to AI tasks.**
  - The below-30% direct rebound is measured for household heating, cooling and car transport in developed countries.
  - Separately, it expects direct rebound to be smaller still where energy is a small share of total costs, as for appliances. What share energy is of the price of an AI task is not established in this project.
  - It expects larger rebound where demand is far from saturated, and links the expected future decline in household rebound to saturation. Reported token growth (CL-046) is not evidence that AI demand is unsaturated: tokens are not tasks, and CL-046's own source says the trackers overstate underlying demand.

  So the report gives no basis for assuming the small direct rebound measured for household services.
- **The task-demand identity in P05 is a direct-rebound model.** UKERC's distinction between direct and economy-wide rebound confirms that the threshold `e = 1` speaks only to the direct response.

<a id="lit02-issues"></a>
## 7. Issues raised for the author

1. **External lag estimates.** P04 now cites the published estimates as context beside the project's clocks. Should any of them be given weight in the hypothesis decision, for example as a sensitivity row, or should they stay context only?
2. **Overtaken figures in the brief.** B22 (Vals two-network figures) and B23 (Plotly model count) were probably overtaken by later page updates. Should the brief carry a note, or stay as written with this register as the record?
