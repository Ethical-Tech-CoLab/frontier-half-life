# Have Open Models Matched the Frontier?

**Research from October–November 2026 on the open-weight vs. closed-model gap**

- **Prepared for:** Yorke Rhodes
- **Date:** 28 November 2026
- **Scope:** Research and independent benchmark results published October–November 2026, with earlier-2026 context

---

## Bottom line

- Research published in October and November 2026 shows open-weight models **matching or nearly matching closed frontier models on specific tasks**: long agentic work in a terminal, simulated cyberattacks, security detection, data analysis and graduate-level science.
- It does **not** show overall parity. When Artificial Analysis moved most of its Intelligence Index onto private test sets on 27 October, the measured open-weight gap widened from 3 points to 12, and to 26 points for models whose weights had actually been released.
- Open models often win on **cost per completed task**, but not in every test.
- Most defensible framing: **open models now match the frontier on a growing set of tasks and trail it overall by months, not years.**

---

## 1. October–November 2026 results suggesting parity

| Date | Source | Finding | Caveat |
|---|---|---|---|
| 9 Oct | [Unconstrained CTI-REALM with Open-Weights](https://arxiv.org/abs/2610.14180) (arXiv preprint, Averlon) | Tested 26 models (19 open-weight, 7 closed) with one harness and scorer. An open-weight model matched the strongest closed models at under a tenth of the cost when given enough turns. With the turn limit relaxed, open-weight models earned the highest rewards. | Covers one security workflow: turning a threat-intelligence report into a working detection. The benchmark's own message limit partly measures which models finish in time. |
| Page dated 23 Oct; released 6 Nov | [Vals AI: CyberOffense](https://www.vals.ai/benchmarks/cyber_offense) | Open-weight DeepSeek V4.1 Flash 1017 completed 72.8% of simulated attack objectives, against 80.8% for OpenAI's restricted GPT-6 Sol (Daybreak). The two tied on the first network, at under $3 per run for DeepSeek against about $22. A Vals researcher said gated models are "starting to be matched by open models that anybody can download." WIRED covered the results on 6 November. | The 11 November update added a cloud range and Claude Opus 5.5. Three-range averages: Claude Opus 5.5 77.1%, GPT-6 Sol 65.9%, DeepSeek 54.8%, Kimi K3.1 Pro 53.8%. DeepSeek used two to four times as many tokens as GPT-6 Sol. The networks are simulated, and no other lab has replicated the runs. |
| 23 Oct (weights 4 Nov) | Kimi K3.1 Pro (Moonshot AI) | Launched at 55 on the Artificial Analysis Intelligence Index (v4.3.2), fourth overall and three points behind Claude Opus 5.5. On Artificial Analysis's own Terminal-Bench 4.0 run, it posted the top score of any model (67%). Full weights were published on 4 November. | Four days after launch, the revised index scored it 46. Epoch AI ranks it 20th of 247 models on its capability index. Its licence is custom and not OSI-approved. |
| 26 Oct | [Forbes: "Jensen Huang Says Open Models Can Beat The Frontier"](https://www.forbes.com/sites/timkeary/2026/10/26/jensen-huang-says-open-models-can-beat-the-frontier-heres-how/) | AI21 Labs post-trained NVIDIA's Nemotron 3.5 Super VL to answer Deel's payroll questions: 72% accuracy, 8 points above Claude Opus 5.5, at 33x lower cost per query. For Gong, Nemotron matched Opus 5.5 on data extraction. | Narrow, customised use cases from vendor client projects. |
| 18 Nov | [Plotly: Open Models vs. Closed Models in 2026](https://plotly.com/blog/open-models-vs-closed-models-2026/) | On a 43-question data-analytics exam, run on 57 models, the best open models (Kimi K3.1 Pro and Tencent Hy4) scored 42, against 43 for the best closed models. | Plotly concludes closed models remain the most accurate and are usually cheaper and faster at a given accuracy. Covers data analytics, not long coding tasks. |
| 24 Nov | [Helmcode Research: The State of Open Models 2026](https://helmcode.com/state-of-open-models/press) | On Vals AI's Terminal-Bench 4.0 (66 long tasks, same agent for every model), Kimi K3.1 Pro completed 63.6% at $7.18 per solved task; Claude Opus 5.5 completed 65.2% at $18.48. Among 28 open/closed pairs within three points of each other, the open model was cheaper per solved task in 18 (median 2.6x less). Open models reach what the best models achieve 2 to 11 months later. | Gaps of 2.2 points in graduate-level science, 16.8 in advanced mathematics and 31.8 in factual knowledge. The publisher runs open-model inference infrastructure and discloses a commercial interest. |

---

## 2. Counter-evidence from the same period

- **Artificial Analysis Intelligence Index v5 (27 October).** 60% of the index now rests on private test sets or held-out answers. The open-weight gap widened from 3 points to 12, with Kimi K3.1 Pro at 46 before its weights were out. Among models with released weights, the best (DeepSeek V4.1 Flash 1017 and GLM-5.3, both at 32) sat 26 points behind the leader and below Claude Haiku 5.5. On the new Terminal-Bench-Science evaluation, the best released-weight model scored 13% against 63% for GPT-6 Astra.
- **Latest standings (26 November).** All ten top places on the index are held by US closed models. Claude Fable 5.2 leads at 65; Kimi K3.1 Pro scores 47.
- **Epoch AI.** Kimi K3.1 Pro ranks 20th of 247 models on the Epoch Capabilities Index (13th of 236 at release). Epoch has cautioned that open-weight models tend to do worse on private benchmarks, plausibly because they optimise more aggressively for public ones.

---

## 3. Context: how the gap was measured earlier

| Date | Source | Estimate |
|---|---|---|
| Nov 2025 | Nagle & Yue, *The Latent Role of Open Models in the AI Economy* (MIT / Linux Foundation; Georgia Tech) | Frontier open models typically reach parity with frontier closed models within months, yet closed models still carried about 80% of tokens at roughly 6x the price. |
| 2026 (data to March 2026) | Stanford HAI, *2026 AI Index Report* | The top closed model led the top open model by 3.3% on the Arena leaderboard, up from 0.5% in August 2024. |
| 29 May 2026 | Epoch AI | The best open-weight models lagged the closed frontier by an average of four months since January 2026 (8 points on its capability index). |
| 17 Jul 2026 | UK AI Security Institute | On cyber tasks, leading open-weight models trailed by 4 to 7 months, down from 6 to 10 months through most of 2025. |
| 15 Sep 2026 | Mozilla, *State of Open Source AI* v1.1 | An open–closed lag of about 4.4 months, fitted on METR time-horizon data. |

---

## 4. How to read the evidence

1. **Parity is task-specific.** Results are closest on long agentic terminal tasks, simulated cyber operations, security detection, data analytics and graduate-level science questions. Gaps remain wide in advanced mathematics, factual knowledge and hard scientific research workflows.
2. **Benchmark design changes the answer.** Private or held-out test sets widen the measured gap; public sets may flatter open models. Turn and token budgets matter too: open models in the CTI-REALM and CyberOffense studies improved markedly when allowed to run longer.
3. **Cost is the strongest case for open models, but not universal.** Vals and Helmcode found large per-task savings; Plotly found closed models usually cheaper at a given accuracy.
4. **"Open" means downloadable weights, not open source.** Licences vary; Kimi K3.1 Pro's is custom and not OSI-approved. Check terms before commercial use.
5. **Scores are not comparable across index versions.** Artificial Analysis v4.3.2 and v5 scores, for example, sit on different scales.
6. **The lag is measured in months.** Estimates run from about four months (Epoch, Mozilla) to 2–11 months depending on the test (Helmcode).

---

## 5. Suggested language

- **Defensible:** "Independent tests from late 2026 show open-weight models matching or nearly matching closed frontier models on several specific tasks, often at a fraction of the cost per task. On broad, contamination-resistant measures, they still trail by months."
- **Avoid:** "Open models have matched frontier models," without naming the task and the benchmark.

---

## Sources

**October–November 2026**

- Garg, Gottumukkala, Agarwal & Vishwakarma, "Unconstrained CTI-REALM with Open-Weights," arXiv:2610.14180 (9 Oct 2026): https://arxiv.org/abs/2610.14180
- Vals AI, CyberOffense leaderboard and methodology (updated 23 Oct and 11 Nov 2026): https://www.vals.ai/benchmarks/cyber_offense
- ArtificialWatch, "Vals publishes CyberOffense" (9 Nov 2026): https://artificialwatch.com/wire/vals-cyberoffense-published-gpt-6-sol-daybreak-deepseek-flash
- Crypto Briefing, "Vals finds open AI models closing the hacking gap with gated frontier systems" (6 Nov 2026): https://cryptobriefing.com/vals-open-ai-models-close-hacking-gap/
- Top AI Tools, "Open-weight AI models nearly match OpenAI's gated cyber model at a tenth of the cost" (9 Nov 2026): https://www.topai-tools.org/articles/vals-ai-cyberoffense-open-weight-deepseek-daybreak
- Inferama, "Kimi K3.1 Pro: Moonshot AI's open-weight model closing the gap with proprietary leaders" (24 Oct 2026): https://www.inferama.com/en/news/kimi-k31-pro-moonshot-ais-open-weight-model-closing-the-gap-with-proprietary-leaders
- AI in China, "The Download That Shrank the Open-Source Gap to Three Points" (5 Nov 2026): https://www.ainchina.com/blog/kimi-k3-1-pro-open-weights-frontier-gap-2026/
- o-mega, "Kimi K3.1 Pro: Benchmarks, Real Cost and Open Weights 2026": https://o-mega.ai/articles/kimi-k3-1-pro-benchmarks-price-and-open-weights-2026
- Epoch AI, Kimi K3.1 Pro model page: https://epoch.ai/models/kimi-k3-1-pro
- Forbes, "Jensen Huang Says Open Models Can Beat The Frontier. Here's How" (26 Oct 2026): https://www.forbes.com/sites/timkeary/2026/10/26/jensen-huang-says-open-models-can-beat-the-frontier-heres-how/
- Plotly, "Open Models vs. Closed Models in 2026" (18 Nov 2026): https://plotly.com/blog/open-models-vs-closed-models-2026/
- Helmcode Research, "The State of Open Models 2026" (press kit, 24 Nov 2026): https://helmcode.com/state-of-open-models/press
  - Executive summary: https://helmcode.com/state-of-open-models/essential-five
  - Methodology: https://helmcode.com/state-of-open-models/methodology
- Artificial Analysis, "Announcing Artificial Analysis Intelligence Index v5" (27 Oct 2026): https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v5
- NYU Shanghai RITS, "Artificial Analysis Rebuilds Its Index: 60% Now Private" (29 Oct 2026): https://rits.shanghai.nyu.edu/ai/artificial-analysis-rebuilds-its-index-60-now-private/
- Zhongguancun Academy, "Paradigm Shifts in Frontier AI Evaluation (2026)" (26 Nov 2026): https://zgcagi.github.io/Frontier-Benchmark/en.html

**Earlier context**

- Nagle & Yue, "The Latent Role of Open Models in the AI Economy" (SSRN, Nov 2025): https://papers.ssrn.com/sol3/papers.cfm?abstract_id=5767103
- Stanford HAI, 2026 AI Index Report, Technical Performance: https://hai.stanford.edu/ai-index/2026-ai-index-report/technical-performance
- Epoch AI, "Open models lag state-of-the-art closed models by 4 months" (29 May 2026): https://epoch.ai/data-insights/open-closed-eci-gap
- UK AI Security Institute, "How Far Behind the Frontier are Leading Open Weight Models on Cyber?" (17 Jul 2026): https://www.aisi.gov.uk/blog/how-far-behind-the-frontier-are-leading-open-weight-models-on-cyber
- Mozilla, State of Open Source AI v1.1 (Sep 2026): https://stateofopensource.ai/state-of-open-source-ai-v1-1.pdf
- Ars Technica, "Exclusive: Paying for frontier AI models buys 4-month head start at 5x the cost" (15 Sep 2026): https://arstechnica.com/ai/2026/09/exclusive-open-chinese-models-close-gap-with-silicon-valleys-frontier-ai-models/

---

*Figures are as reported by each source on the dates shown. Model names, scores and rankings change quickly; check the live leaderboards before citing numbers.*
