# Source register and evidence-access record — v0.4

**Initial author:** yorkerhodes3. **Research cutoff / access check:** 2026-11-27.
**Status:** Discovery and access triage, not a completed literature review or authenticated financial dataset.

<a id="author-decisions-2026-11-29b"></a>
**Author decisions, 2026-11-29, second set (yorkerhodes3):**
1. **Scale's figures can stay on Pages.** The factual fields from Scale's SWE-Bench Pro leaderboards and V2 blog (SRC-037) may be shown on the site with attribution. Page copies are still not committed.
2. **Rubric `0.4.2` adopted as proposed:** saturation is report-only (T1), publisher-reported exposure is flagged like contamination (T12), and non-flagship references are kept out of the hypothesis decision (T9). The coordinator's operational definition of "flagship absent" is recorded in the [rubric change log](research/WORKLOAD-RUBRICS.md#change-log). Applying `0.4.2` changed no T14 label.
3. **Next milestones.** The author directed work to continue with the next two milestones, M2 (research dossier and paper methods) and M3 (paired paper and dashboard baseline) ([PLAN §6](PLAN.md#6-milestones-and-dependencies)). The third-party ingestion order proposed in [the survey](research/THIRD-PARTY-RESULTS.md#tp-plan) is followed unless the author changes it.

<a id="author-decisions-2026-11-29"></a>
**Author decisions, 2026-11-29 (yorkerhodes3):**
1. **Literature tranche 01 reviewed.** The author reported reviewing [LITERATURE-TRANCHE-01.md](research/LITERATURE-TRANCHE-01.md). CL-040–CL-051 are recorded `verified` with reviewer and date, as the financial review was. Here `verified` means the claim accurately reports what the supplied text says; it does not mean the finding is independently established. Confidence, classification and the other caveats are unchanged, and relayed figures remain relays. The coordinator inferred this scope from the review report; the author may narrow it.
2. **Third-party results first; own runs paused.** The author directed that other projects' published results be researched and reused rather than running models ourselves, with own runs treated as a research task only where complex results are needed. Own runs are paused. The Phase 2 spend approval of 2026-11-28 stands but is not drawn on. A survey and proposed order of work are in [research/THIRD-PARTY-RESULTS.md](research/THIRD-PARTY-RESULTS.md) (T-043). Own runs return only as a scoped proposal for a gap no published source fills.
3. **SWE-Bench Pro per-task data.** The author asked the coordinator to follow the maintainers' repository instructions. The public bucket allowed anonymous reads, so the data were fetched through GitHub Actions without an AWS account ([SRC-036](#src-036)). This supersedes item 3 of the [second 2026-11-28 set](#author-decisions-2026-11-28b).
4. **SWE-Bench Pro 2026 gap: capture aggregates for now** (decided later the same day). Scale's published leaderboard aggregates were captured and pinned as [SRC-037](#src-037), and evaluated unpaired within one board, tab and harness at a time ([note §6](research/PHASE1-CODING-PRO.md#ph1p-board)). Asking the maintainers for per-task V2 results stays open for later.

<a id="author-decisions-2026-11-28b"></a>
**Author decisions, 2026-11-28, second set (yorkerhodes3):**
1. **Financial review complete.** The reviewer reported the financial review complete. It covers the W1 §8 dispositions for CL-001–CL-005, CL-011, CL-012 and CL-020–CL-027, and the `ffx-0.4` extraction gold. These claims are recorded `verified` with reviewer and date. CL-005 is verified as the Amendment 1 figure only and stays superseded by CL-020. No item-level corrections were reported, so `ffx-0.4` is frozen unchanged. Confidence stays `medium`, because the captures are attested but not network-verified.
2. **Rubric amendment `0.4.1` approved as proposed.** The changes:
   - "inconclusive" when an interval's upper bound is not reached;
   - T14 labels only with at least five references;
   - τ²-bench `banking_knowledge` as a secondary agent set;
   - only released checkpoints count as open;
   - censoring at the earlier of the cutoff and the source's last evaluation, reporting both.
3. **SWE-Bench Pro data.** The author will source per-task leaderboard results from another environment.
4. **Coding-history protocol.** Keep the SWE-bench Verified Bash Only view as one protocol across harness versions; the same-major-version tables remain a sensitivity.
5. **Phase 2 spend approved** within the rubric's per-model ceilings: coding up to $1,545, extraction up to $60, agents up to $834 plus user-simulator cost. No spend has occurred. Runs need model API access, which the build environment does not have.

<a id="author-decisions-2026-11-28"></a>
**Author decisions, 2026-11-28 (yorkerhodes3):**
1. **Filing captures are authentic.** The author attests that the supplied copies of the S-1, the three amendments, the final prospectus, the 8-K and their exhibits (SRC-001, SRC-002, SRC-014–SRC-017) are authentic. This satisfies the document-authentication step of FR-01 by attestation; it is recorded as such and is not a network verification.
2. **Financial reviewer.** yorkerhodes3 is the financial reviewer for now. Company claims stay `unknown` until that review is recorded claim by claim with a date.
3. **Literature files.** The supplied literature captures, including the three previously "held back" files (SRC-024–SRC-026), may be used as attributed input to this project.

**2026-11-28 W1 update:** A reproducible text-based reconstruction ([research/W1-FILING-RECONSTRUCTION.md](research/W1-FILING-RECONSTRUCTION.md); `node tools/extract-filing-facts.mjs --check`) locates the company claims in SRC-001/002/014/015/016 with line locators and records per-version revisions. No source is origin-authenticated; no claim is promoted to `verified`.

**2026-11-28 intake update:** All requested text captures for the selected filing sequence are received: original S-1, three amendments, final prospectus, November 25 8-K and the requested exhibits/indices. All 80 present manifest-listed files match their recorded hashes and sizes. See [the intake review](research/FILING-INTAKE-REVIEW.md). Original PDFs are not required; the author directed use of the extracted text. Claim-level reconciliation and review remain pending.

**2026-11-28 literature update:** The seven supplied `05-lit` texts are registered as SRC-020–SRC-026 under [supplied literature tranche 01](#supplied-literature-tranche-01). The author reviewed their analysis on 2026-11-29 ([decisions](#author-decisions-2026-11-29)).

## Access and evidence policy

Direct `web_fetch` requests to the two supplied SEC filings, the issuer filing page, Epoch, and IEA failed hostname resolution. A second, direct HTTP attempt also failed DNS resolution for SEC submissions, the amended filing, issuer page, Epoch, arXiv, and IEA. These are environment access failures, not evidence that the sources or claims are false.

Earlier web search returned indexed passages attributed to official sources. For the SEC claims, the supplied local text captures now supersede snippet-only access. No claim in [CLAIM-LEDGER.csv](CLAIM-LEDGER.csv) has been upgraded to `verified` by file receipt alone. Check exact passages, definitions, periods, amendments and text-conversion caveats before changing a claim's status. The previously supplied figures remain unverified pending that work.

The ledger's `retrieval_date` records the discovery/check date, **not** successful archival download. `source_date` is the candidate date supplied by the original draft or indexed source; verify it against the document. A locator containing “pending” means no primary passage has yet been captured. Confidence in discovery is not confidence in the truth of the claim.

Use the received text files and their manifest identifiers/checksums to capture exact locators, metric boundaries and reviewer records. No PDF/HTML reacquisition gate is imposed. For independent sources still unavailable, retain access failures separately. Use revisions rather than overwriting contradictory or superseded evidence. See [PLAN §3](PLAN.md#3-evidence-work-packages) and [BACKLOG T-010](BACKLOG.md#next-evidence-reconstruction).

## Filing handoff and remediation

The 2026-11-27 gathering request has been fulfilled for the selected intake. On 2026-11-28 the author directed text-based review without original PDFs. The primary filing covers, indices, 8-K items and join-check limits have been inspected; financial claims have not yet been reconciled or signed off.

Continue [PLAN §6.1](PLAN.md#61-filing-intake-and-remediation) from the completed inventory: reconcile primary passages across the captured revisions, update claims individually, and revise P02/P03/P06/P09 plus any dependent figure/manifest. Receipt and hash matching do not establish every value's accuracy. The join-check explicitly excludes numeric/table alignment.

## Independent continuation pass

Further direct retrieval attempts for UKERC, the inference-energy study, Epoch, LBNL, Science and EPA also failed DNS resolution. Search returned original-paper and institutional excerpts useful for a **bounded, provisional literature synthesis** in [research/INDEPENDENT-EVIDENCE.md](research/INDEPENDENT-EVIDENCE.md). New source entries below identify their observed scope. None is represented as a full-text review, an authenticated company measure, or a measured AI elasticity.

The ledger also contains explicitly `derived` algebra/synthetic fixtures with local method locators. These are analytical checks, not externally reported observations; their pending verification/reviewer fields must not imply primary-source authentication.

<a id="src-001"></a>
## SRC-001 — Anthropic original S-1 candidate

- **Candidate:** 2026-10-26; accession `0001628280-26-067168`, CIK `2130357`.
- **Primary document:** https://www.sec.gov/Archives/edgar/data/2130357/000162828026067168/anthropicpbc-sx1.htm
- **Indexed official header:** https://www.sec.gov/Archives/edgar/data/2130357/000162828026067168/0001628280-26-067168-index-headers.html
- **Observed:** Search returned a header identifying Anthropic, PBC, that accession, and form S-1. Direct document retrieval failed DNS.
- **Received text:** [Primary capture](research/01-s1-2026-10-26__primary-document-anthropicpbc-sx1.md), index, header and exhibits in [research/MANIFEST.csv](research/MANIFEST.csv); received-text inventory confirmed 2026-11-28.
- **Authentication:** Attested authentic by the author, 2026-11-28 ([decisions](#author-decisions-2026-11-28)); not network-verified.
- **Next:** Financial review of the W1 dispositions. W1 found results only through 2026-06-30 and blank commitment placeholders in this version ([W1 §2](research/W1-FILING-RECONSTRUCTION.md#w1-identity)).
- **Feeds:** CL-001–CL-005, CL-012; paper P02/P03/P06.

<a id="src-002"></a>
## SRC-002 — Anthropic S-1/A candidate

- **Candidate:** 2026-11-02; accession `0001628280-26-068676`.
- **Primary document:** https://www.sec.gov/Archives/edgar/data/2130357/000162828026068676/anthropicpbc-sx1ax1.htm
- **Indexed official index:** https://www.sec.gov/Archives/edgar/data/2130357/000162828026068676/0001628280-26-068676-index.htm
- **Observed:** Search returned issuer/form/date and the named main document; searches for the amounts did not expose financial-table passages. Direct retrieval failed DNS.
- **Received text:** [Amendment 1](research/02-s1a1-2026-11-02__primary-document-anthropicpbc-sx1ax1.txt), index, header and revised exhibits; [join-check note](research/02-s1a1-2026-11-02__join-check-note.md) documents word-level continuity checks, not numeric alignment.
- **Authentication:** Attested authentic by the author, 2026-11-28 ([decisions](#author-decisions-2026-11-28)); not network-verified.
- **Next:** Financial review. W1 located the A1 values (first Q3-2026 data; $895.4B aggregate, later superseded); table cells are alignment-unverified per the join check ([W1 §5](research/W1-FILING-RECONSTRUCTION.md#w1-commitments)).
- **Feeds:** CL-001–CL-005; paper P02/P03/P06. No calibrated model inputs yet.

<a id="src-003"></a>
## SRC-003 — Issuer filing chronology candidate

- **Official listing:** https://investor.anthropic.com/sec-filings/default.aspx
- **Observed:** Earlier indexed listing identified the final prospectus and 8-K; their local captures/indices are now present (SRC-016/SRC-017), alongside all three amendments. Direct online listing access previously failed DNS.
- **Next:** Reconcile the selected sequence through the cutoff. Do not presume the prospectus equals an amendment or that receipt completes a census of every SEC filing.
- **Feeds:** Paper P02/P03/P06; T-010/T-011.

<a id="src-004"></a>
## SRC-004 — Epoch AI open/closed capability-gap analysis

- **Title:** Open models lag state-of-the-art closed models by 4 months.
- **URL:** https://epoch.ai/data-insights/open-closed-eci-gap
- **Observed:** Indexed text describes an average four-month gap since January 2026 on the Epoch Capabilities Index and cautions that public/private benchmark differences may understate the gap. Search metadata gives 2026-05-29; the publication/update history still needs document inspection. Direct retrieval failed DNS.
- **Supports as a lead:** Aggregate benchmark catch-up is worth investigating.
- **Does not establish:** Workload-specific or commercial parity, a universal six-month law, or an Anthropic margin effect.
- **Next:** Capture methodology, release coverage, index versions, censoring and benchmark caveats; build independent release-pair records.
- **Captured 2026-11-29** ([captures](data/raw/literature-02/captures.csv)). The page is dated 2026-05-29. The average lag is about four months, and "would grow to six months" if the open model's point estimate had to be strictly higher. The average ECI gap is 8 points (90% interval 7 to 11). Two factors may make it understate the gap: open models do worse on private benchmarks, and closed labs do not release every model ([tranche 02 §3](research/LITERATURE-TRANCHE-02.md#lit02-lag)).
- **Feeds:** CL-006, CL-073; paper P04; W3.

<a id="src-005"></a>
## SRC-005 — Task-dependent deployment energy research

- **Authors/title:** Alexandra Sasha Luccioni, Yacine Jernite, and Emma Strubell, *Power Hungry Processing: Watts Driving the Cost of AI Deployment?*
- **Publication record:** https://arxiv.org/abs/2311.16863
- **Version to inspect:** https://arxiv.org/abs/2311.16863v3
- **Observed:** Indexed abstract describes energy/carbon measurement for 1,000 inferences across task-specific and general-purpose models. Initial submission is indexed as 2023-11-28; final publication/version details need checking. Direct version retrieval failed DNS.
- **Use:** Motivate task-specific measurement and model/hardware boundary disclosure.
- **Limit:** Historical experimental configurations are not current Claude/OpenAI energy measurements and do not alone normalize by successful useful tasks.
- **Next:** Inspect full experiment design, hardware, batches, outputs, measurement method, and task quality before reusing results.
- **Feeds:** CL-007; paper P01/P03/P07; W2/W6.

<a id="src-006"></a>
## SRC-006 — Rebound evidence review

- **Institution/title:** UK Energy Research Centre, *The Rebound Effect: An Assessment of the Evidence for Economy-wide Energy Savings from Improved Energy Efficiency* (2007).
- **URL:** https://ukerc.ac.uk/publications/the-rebound-effect-an-assessment-of-the-evidence-for-economy-wide-energy-savings-from-improved-energy-efficiency/
- **Observed:** Indexed institutional description reviews rebound mechanisms/evidence and says efficiency remains useful while rebound requires explicit treatment. Full report and author metadata have not been retrieved.
- **Use:** Distinguish direct, indirect, and economy-wide rebound; avoid presenting backfire as inevitable.
- **Limit:** It is not an estimate of AI workload demand elasticity.
- **Next:** Read the report's definitions, empirical evidence, and limits; add peer-reviewed AI/service-demand evidence and competing findings.
- **Additional discovery:** The indexed [UKERC project description](https://ukerc.ac.uk/project/the-rebound-effect-report/) uses cheaper driving as an example of direct rebound. Its [microeconomic working-paper record](https://ukerc.ac.uk/publications/the-rebound-effect-microeconomic-defintions-extensions-and-limitations/) explicitly limits its scope to direct rebound for one service. This helps separate the proposed task-demand identity from an economy-wide claim; full reports still need inspection.
- **Summary report read in full, 2026-11-29:** Steve Sorrell, UKERC Technology and Policy Assessment, October 2007 (123 pages), captured by the `capture-web` workflow. The five technical reports behind it were not read. Executive-summary findings are located by page in [literature tranche 02 §6](research/LITERATURE-TRANCHE-02.md#lit02-ukerc):
  - economy-wide rebound "at least 10% and often higher";
  - direct rebound for household heating, cooling and transport "likely to be less than 30%";
  - economy-wide rebound "may frequently exceed 50%", with little confidence in the estimates;
  - backfire "cannot be considered to have been verified".
- **Feeds:** CL-008, CL-076; paper P01/P05; W4.

<a id="src-007"></a>
## SRC-007 — US data-center energy estimates

- **Institution/title:** Lawrence Berkeley National Laboratory, *2024 United States Data Center Energy Usage Report*, report `LBNL-2001637`.
- **Official record:** https://datacenters.lbl.gov/publications/2024-lbnl-data-center-energy-usage-report
- **Report:** https://eta-publications.lbl.gov/sites/default/files/2024-12/us_data_center_energy_usage_report_lbnl-2001637.pdf
- **Observed:** Indexed official record describes historical estimates using studies/shipment data and future demand scenarios through 2028. The indexed executive summary gives 176 TWh for 2023 and a 325–580 TWh range for 2028. The full report has since been retrieved (below).
- **Use:** Sector-level context and boundary checks, not a company/facility energy allocation.
- **Limit:** Historical estimates and future scenario ranges are neither direct meter readings for all facilities nor marginal regional emissions factors.
- **Next:** Inspect report assumptions, accelerator/load accounting, PUE, water, and uncertainty; do not transfer its sector totals into the company model.
- **Retrieved in full, 2026-11-29:** captured by the `capture-web` workflow (82 pages; [captures](data/raw/location-evidence/captures.csv)). Twelve values and method statements are located by printed page in [`w6-sector-boundaries.csv`](data/extracted/w6-sector-boundaries.csv) ([W6 §4](research/W6-LOCATION-COVERAGE.md#w6-sector)):
  - 176 TWh in 2023 (4.4%), p. 7;
  - 325–580 TWh in 2028 (6.7–12.0%; 74–132 GW at 50% utilization), p. 7;
  - direct water of 66 billion litres in 2023, p. 56;
  - indirect water of nearly 800 billion litres and 74 billion kg CO₂e for about 178 TWh, p. 57.

  The report gives 176 TWh in its summary and about 178 TWh in its water section; both are recorded. Its intensities are balancing-authority averages.
- **Feeds:** CL-009, CL-072; paper P07; W6.

<a id="src-008"></a>
## SRC-008 — Global data-center energy scenarios

- **Institution/title:** International Energy Agency, *Energy and AI*, executive summary.
- **URL:** https://www.iea.org/reports/energy-and-ai/executive-summary
- **Observed:** Indexed text gives approximately 415 TWh of data-center electricity in 2024 and approximately 945 TWh in 2030 in the described projection. Full retrieval failed DNS. The underlying report edition/date must be established; search crawl/update timestamps are not publication dates.
- **Use:** Global context and alternative scenario comparison.
- **Limit:** Data-center demand includes non-AI services; sector projections do not demonstrate a particular company's demand, marginal generator, or community impact.
- **Next:** Inspect scenario assumptions, geographic scope, definitions and edition, and compare with regional utility/grid evidence.
- **Retrieval, 2026-11-29:** `iea.org` returned 403 to the capture workflow for the report and its executive summary. The source stays indexed-only.
- **Feeds:** CL-010; paper P07; W6.

<a id="src-009"></a>
## SRC-009 — Historical data-center efficiency counterpoint

- **Authors/title:** Eric Masanet, Arman Shehabi, Nuoa Lei, Sarah Smith, and Jonathan Koomey, *Recalibrating global data center energy-use estimates* (2020).
- **Primary publication:** https://www.science.org/doi/10.1126/science.aba3758
- **Indexed publication text:** https://www.science.org/doi/pdf/10.1126/science.aba3758
- **Observed:** Indexed text compares global data-center estimates for 2010–2018, describing much faster compute-instance growth than energy growth and efficiency gains from equipment, virtualization, and shifts toward larger facilities. Direct Science retrieval failed DNS.
- **Use:** A historical counterpoint to treating explosive energy growth as an inevitable consequence of service growth.
- **Limit:** Sector-level estimates in that historical period are not modern frontier inference measurements, constant-elasticity calibration, or proof that future AI energy demand stays flat.
- **Next:** Inspect estimation methods, definitions, uncertainty, and supplemental data before quoting numerical estimates.
- **Retrieval, 2026-11-29:** science.org returned 403 to the capture workflow, and an OSTI search found no confirmed open copy. The source stays indexed-only.
- **Feeds:** CL-015; paper P01/P07/P11; W4/W6.

<a id="src-010"></a>
## SRC-010 — Test-defined software issue resolution

- **Title:** *SWE-bench: Can Language Models Resolve Real-World GitHub Issues?*
- **Publication / version:** https://arxiv.org/abs/2310.06770 ; https://arxiv.org/pdf/2310.06770v3
- **Observed:** Indexed original-paper passages describe GitHub issue/patch tasks evaluated by repository tests; successful resolution requires applying the patch and passing the relevant tests. The initial record is from 2023; the indexed v3 is dated 2024-11-11. Full text/version has not been downloaded.
- **Use:** A candidate operational definition of coding-task success and an example of a versioned evaluation harness.
- **Limit:** Test-defined resolution is not every aspect of usefulness, maintainability or enterprise reliability. Scores across different harnesses, task subsets, tools, and budgets are not automatically comparable.
- **Next:** Confirm version, authors, license, task population, test selection, contamination issues, and evaluator reproducibility before selecting the project rubric.
- **Feeds:** CL-016; paper P03/P04; W2/W3.

<a id="src-011"></a>
## SRC-011 — Human-reviewed coding-benchmark subset

- **Institution/title:** OpenAI, *Introducing SWE-bench Verified*.
- **URL:** https://openai.com/index/introducing-swe-bench-verified/
- **Observed:** Indexed official announcement dated 2024-08-13 describes a 500-sample subset selected with human annotations to address problematic benchmark tasks.
- **Use:** Evidence that task-set selection and version matter when comparing coding outcomes.
- **Limit:** “Verified” is the benchmark name, not a verification state for this ledger or a commercial-equivalency certificate. This is a vendor announcement, not an independent assessment of its own models.
- **Next:** Inspect annotations, dataset/harness license, selection method, and independent checks; do not mix original, Lite, and Verified scores.
- **Feeds:** CL-017; paper P03/P04; W2/W3.

<a id="src-012"></a>
## SRC-012 — Historical regional electricity-emission accounting

- **Institution/title:** US EPA, *Frequent Questions About eGRID*.
- **URL:** https://www.epa.gov/egrid/frequent-questions-about-egrid
- **Observed:** Indexed official FAQ describes output rates from emissions divided by generation at multiple geographic aggregations, alongside nonbaseload rates. Direct retrieval of the eGRID landing page failed DNS.
- **Use:** Specify geography, reporting year, units, and annual average versus nonbaseload accounting.
- **Limit:** Nonbaseload rates are a proxy described by EPA, not automatically a facility-specific hourly marginal dispatch factor or a long-run response to new data-center demand.
- **Next:** Inspect selected data edition, geographic matching, imports/exports, units, and rate definition before allocating any regional emissions.
- **Feeds:** CL-018; paper P07; W6.

<a id="src-013"></a>
## SRC-013 — Modeled long-run marginal electricity response

- **Institution/title:** NREL, *Cambium Documentation: Version 2021*, technical-report record.
- **Official publication record:** https://www.osti.gov/biblio/1835075
- **Official dataset description:** https://catalog.data.gov/dataset/long-run-marginal-emission-rates-for-electricity-workbooks-for-2022-cambium-data
- **Observed:** Indexed official records describe simulated hourly data for possible electricity-sector futures and long-run marginal rates that include possible grid operating and structural changes.
- **Use:** Distinguish consequences of a long-lived load intervention from annual inventory accounting or fixed-grid short-run marginal dispatch.
- **Limit:** A modeled scenario is not an observed marginal generator or a forecast guaranteed to hold. Documentation and data editions differ and must be matched.
- **Next:** Select a compatible edition, scenario, location and time horizon; inspect method/uncertainty and report all choices before using rates.
- **Feeds:** CL-019; paper P07/P09; W6/W7.

<a id="src-014"></a>
## SRC-014 — Amendment No. 2, received text

- **Accession / filing date:** `0001628280-26-072484`, 2026-11-10.
- **Local source:** [Primary capture](research/02b-s1a2-2026-11-10__primary-document-anthropicpbc-sx1ax2.md), index, header, fee table and eight exhibits.
- **Use:** Reconcile revisions from Amendment 1, including contract/note disclosures; do not treat newly added passages as capture gaps without checking.
- **Status:** Hash/size inventory complete. W1 extraction: commitment total revised to ~$900.9B, $150–175B variable exclusion and Lambda terminable status first appear here ([W1 §5](research/W1-FILING-RECONSTRUCTION.md#w1-commitments)).

<a id="src-015"></a>
## SRC-015 — Amendment No. 3, received text and new exhibits

- **Accession / filing date:** `0001628280-26-074338`, 2026-11-17.
- **Local source:** [Primary](research/03-s1a3-2026-11-17__primary-document-anthropicpbc-sx1ax3.md), [index](research/03-s1a3-2026-11-17__filing-index.md), SEC header, underwriting form 1.1 and consents 23.1/23.2.
- **Use:** Compare the later offering/underwriting terms with Amendment 2 and the final prospectus.
- **Status:** All indexed primary/text exhibits present and hash/size matched. W1 extraction found no change from A2 in the extracted facts; other passages were not compared.

<a id="src-016"></a>
## SRC-016 — Final prospectus, received text

- **Accession / filed date:** `0001628280-26-074944`, 2026-11-19; prospectus dated 2026-11-18.
- **Local source:** [Final 424B4](research/04-424b4-2026-11-19__primary-document-anthropicpbc-424b4.md), index, header and directory listing.
- **Use:** Final registration/prospectus reconciliation, separate from later IPO-close events.
- **Status:** Received text with recorded provenance. Reference version for [W1](research/W1-FILING-RECONSTRUCTION.md); attested authentic by the author 2026-11-28; company claims located with line locators, unverified pending financial review.

<a id="src-017"></a>
## SRC-017 — November 25 8-K, received primary and complete submission

- **Accession / filed date:** `0001628280-26-075973`, 2026-11-25; earliest reported event 2026-11-19.
- **Local sources:** [Primary](research/04b-8k-2026-11-25__primary-document-ant-20261119.md), [index](research/04b-8k-2026-11-25__filing-index.md), complete submission and five exhibits.
- **Inspected scope:** Items 1.01/3.02/3.03/5.03/7.01/8.01/9.01 concern closing agreements, placement/rights, governance, disclosure channels and IPO completion. Separate filed material from Item 7.01's furnished disclosures.
- **Use:** Financing/governance reconciliation in P02/P06; not a new historical compute-efficiency series.
- **Status:** Text/exhibit coverage and manifest integrity checked. No monetary claim or financing ratio has been promoted to verified by this intake pass.

<a id="supplied-literature-tranche-01"></a>
## Supplied literature tranche 01 (2026-11-28)

Seven supplied `05-lit` text captures were analyzed in [research/LITERATURE-TRANCHE-01.md](research/LITERATURE-TRANCHE-01.md). The author reviewed that analysis on 2026-11-29; CL-040–CL-051 are `verified` in the sense of accurately reported ([decisions](#author-decisions-2026-11-29)). On 2026-11-28 each file's SHA-256 and size matched [research/MANIFEST.csv](research/MANIFEST.csv). Origins were not network-authenticated, so receipt and hash matching establish intake integrity only. Line locators refer to the hashed local files. Three files remain marked "held back - license check": cite them with short quotations and locators only, and do not republish them. SRC-018–SRC-019 are reserved for concurrent filing-reconstruction records.

<a id="src-020"></a>
## SRC-020 — Open-weight commoditization thesis (argumentative preprint)

- **Author/title:** Jared James Grogan, *The End of the Foundation Model Era: Open-Weight Models, Sovereign AI, and Inference as Infrastructure*.
- **Identifier / version:** arXiv:2604.06217 v1. The capture records submission on 2026-03-18 and events covered through 2026-03-09. The `2604` prefix and the March date disagree; check at origin.
- **URL (manifest):** https://arxiv.org/pdf/2604.06217
- **Local source:** [Text capture](research/05-lit__arxiv-2604.06217-end-of-the-foundation-model-era.md); SHA-256 prefix `21c00a872203`.
- **Access / authentication:** Supplied local text; hash matched manifest; origin not network-authenticated.
- **License / redistribution:** CC BY 4.0 per manifest and capture header; attribution in [research/README.md](research/README.md#attribution-arxiv-papers-cc-by-40).
- **Observed:** A single-author structural argument with no dataset or measurement protocol. Its revenue figures come from press reporting.
- **Use:** Hypotheses about value migration and inference as a cost centre. Its "parity" framing conflicts with CL-006 and is recorded without adjudication.
- **Limit:** Its assertions are not measurements of catch-up, price, cost or demand, and its press-relayed revenue run-rate is not a W1 input.
- **Feeds:** [L01](research/LITERATURE-TRANCHE-01.md#l01); W3/W5 hypotheses only; no ledger claim.

<a id="src-021"></a>
## SRC-021 — Inference-compute sensitivity of frontier evaluation (UK AISI preprint)

- **Authors/title:** Jessica McFadyen, Ole Jorgensen, Harry Coppock, Kevin Wei and Cozmin Ududec, *How Inference Compute Shapes Frontier LLM Evaluation*.
- **Identifier / version:** arXiv:2606.17930. v1 is dated 2026-06-16 and v3 2026-07-16; the capture is v3. The intake corrected the identifier from 2606.1793.
- **URL (manifest):** https://arxiv.org/pdf/2606.17930
- **Local source:** [Text capture](research/05-lit__arxiv-2606.17930-inference-compute-and-frontier-evaluation.md); SHA-256 prefix `558de029d5bf`.
- **Access / authentication:** Supplied local text; hash matched manifest; origin not network-authenticated.
- **License / redistribution:** CC BY 4.0 per manifest; attribution in [research/README.md](research/README.md#attribution-arxiv-papers-cc-by-40).
- **Observed:** A controlled crossed design: six Anthropic/OpenAI models on five benchmarks, under two feedback conditions with 5 trajectories per task. Budgets run to 5M–30M tokens per trajectory, and a literature table covers 89 published harness setups.
- **Use:** Benchmark scores depend on inference budget, feedback, submission and sampling protocol. Most published setups omit those fields. Generational gains come mainly from reach and reliability.
- **Limit:** No open-weight models; tokens, not dollars or energy; up to 100-task subsets (12 for FrontierMath); one scaffold; unrefereed preprint. The authors had developer-provided model access.
- **Next:** Confirm the version at origin; inspect the appendices on the efficiency-model specification and budget conversions before reusing numbers.
- **Feeds:** CL-040–CL-043; [L02](research/LITERATURE-TRANCHE-01.md#l02); [proposed rubrics](research/WORKLOAD-RUBRICS.md); W2/W3; paper P03/P04.

<a id="src-022"></a>
## SRC-022 — Memory-scarcity scenario analysis (single-author preprint)

- **Author/title:** Satoshi Matsuoka, *Memory Scarcity, Open Models, and the Restructuring of the AI Industry, 2026–2030 — A quantitative scenario analysis of inference economics, training-cost divergence, and infrastructure solvency*.
- **Identifier / version:** arXiv:2607.07207 v1, 2026-07-08, captured from arXiv HTML.
- **URL (manifest):** https://arxiv.org/html/2607.07207v1
- **Local source:** [Text capture](research/05-lit__arxiv-2607.07207-memory-scarcity-open-models-ai-industry.md); SHA-256 prefix `4b6dac256c9f`.
- **Access / authentication:** Supplied local text; hash matched manifest; origin not network-authenticated.
- **License / redistribution:** CC BY 4.0 per manifest; attribution in [research/README.md](research/README.md#attribution-arxiv-papers-cc-by-40).
- **Observed:** A closed-form $/PB bandwidth cost model with assumed parameters. Only the caption of the appendix parameter table survived extraction. It sets out five scenarios with subjective probabilities. Market figures are relayed from press, vendors and analysts. The author discloses substantial AI assistance.
- **Use:** Stress-test structure, full versus marginal cost and metered versus total inference definitions, and a list of demand-tracker biases (confounders for T-018).
- **Limit:** Projections and probabilities are model outputs, not observations. No price elasticity is estimated or borrowed. Relayed figures, including a press-reported Anthropic compute lease, are not authenticated and do not substitute for filing reconciliation.
- **Next:** Inspect the cited serving-cost study, DRAM price surveys and tracker disclosures before using any number.
- **Feeds:** CL-045–CL-048; [L03](research/LITERATURE-TRANCHE-01.md#l03); W4/W5/W6 scenarios; paper P05/P06/P09 context.

<a id="src-023"></a>
## SRC-023 — Capability and token-efficiency scaling in a distilled reasoning family

- **Authors/title:** Moritz Laber, Zohair Shafi, Germans Savcisens, Brennan Klein, Matteo Chinazzi, Samuel V. Scarpino, Albert-László Barabási, Alessandro Vespignani and Tina Eliassi-Rad, *Scaling of Capability and Efficiency at Inference Time in Large Reasoning Models*.
- **Identifier / version:** arXiv:2609.27166 v2. v1 is dated 2026-09-22 and v2 2026-09-24; the text is dated 2026-09-25.
- **URL (manifest):** https://arxiv.org/pdf/2609.27166
- **Local source:** [Text capture](research/05-lit__arxiv-2609.27166-scaling-capability-and-efficiency.md); SHA-256 prefix `984d5732061f`.
- **Access / authentication:** Supplied local text; hash matched manifest; origin not network-authenticated.
- **License / redistribution:** CC BY 4.0 per manifest; attribution in [research/README.md](research/README.md#attribution-arxiv-papers-cc-by-40).
- **Observed:** Five DeepSeek-R1-Distill models (1.5B–70B) on four synthetic tasks, analyzed with hierarchical Bayesian models. Code is reported as released.
- **Use:** Within this family, larger models did not produce shorter correct answers; capability grew sublinearly with parameters.
- **Limit:** One distilled family, synthetic tasks and possible tokenizer confounding. Efficiency is conditioned on correct answers. No cost or energy is measured.
- **Feeds:** CL-044; [L04](research/LITERATURE-TRANCHE-01.md#l04); W2.

<a id="src-024"></a>
## SRC-024 — Stanford HAI AI Index 2026, Chapter 1 (full chapter text)

- **Institution/title:** Stanford Institute for Human-Centered AI, *2026 AI Index Report*, Chapter 1 "Research and Development" (57-page chapter).
- **Identifier / date:** The manifest gives 2026-04-13. The capture records the PDF as published 2026-07-16, so a later revision is possible; confirm the edition.
- **URL (manifest):** https://hai.stanford.edu/assets/files/ai_index_report_2026_chapter_1_research_development.pdf
- **Local source:** [Text capture](research/05-lit__stanford-hai-ai-index-2026-ch1-full-chapter.md); SHA-256 prefix `5020fdfa9768`.
- **Access / authentication:** Supplied local text; hash matched manifest; origin not network-authenticated.
- **License / redistribution:** Author decision 2026-11-28: usable as attributed input to this project. Short quotations with attribution and locators; the full text is not republished on Pages (`research/` stays excluded). The manifest notes that arXiv lists the full report (arXiv:2606.15708) under CC BY-NC-ND 4.0; those terms still apply to any reuse beyond quotation.
- **Observed:** A secondary synthesis of Epoch AI, Jegham et al. (2025), IEA (2025), de Vries and Gao (2025), Cloudscene and GitHub/Hugging Face data. Charts survive only as loose numbers.
- **Use:** Release-access and licence categories; pointers to underlying energy and compute estimates.
- **Limit:** Estimates and projections, not company metering. Per-prompt energy is not per successful task. The extraction has some suspect chart labels, and the capacity and demand estimates are not reconciled.
- **Feeds:** CL-049–CL-051; [L05](research/LITERATURE-TRANCHE-01.md#l05); W3/W6; T-004/T-017 discovery.

<a id="src-025"></a>
## SRC-025 — Stanford HAI AI Index 2026, Chapter 1 highlights page

- **Institution/title:** Stanford HAI, *Research and Development | The 2026 AI Index Report*, a highlights web page dated 2026-04-13.
- **URL (manifest):** https://hai.stanford.edu/ai-index/2026-ai-index-report/research-and-development
- **Local source:** [Text capture](research/05-lit__stanford-hai-ai-index-2026-ch1-web-page.md); SHA-256 prefix `c7f9cf183a68`.
- **Access / authentication:** Supplied local text; hash matched manifest; origin not network-authenticated.
- **License / redistribution:** No licence statement found. Author decision 2026-11-28: usable as attributed input to this project. Short quotations with attribution and locators; the full text is not republished on Pages (`research/` stays excluded).
- **Observed:** Ten takeaways that repeat the chapter's headline numbers.
- **Limit:** Adds nothing beyond SRC-024; cite the chapter instead.
- **Feeds:** [L06](research/LITERATURE-TRANCHE-01.md#l06); no ledger claim.

<a id="src-026"></a>
## SRC-026 — Anthropic provable-inference research post (issuer research)

- **Authors/title:** Roy Rinberg, Alex Allain and collaborators, *Progress on provable inference for large language models* (Anthropic research post, 2026-11-02).
- **URL (manifest):** https://www.anthropic.com/research/provable-inference
- **Local source:** [Text capture](research/05-lit__anthropic-provable-inference-progress.md); SHA-256 prefix `c3d138e2b30e`.
- **Access / authentication:** Supplied local text; hash matched manifest; origin not network-authenticated.
- **License / redistribution:** No licence stated for the article text; the post says its code, Lean proofs and documentation are Apache 2.0. Author decision 2026-11-28: usable as attributed input to this project. Short quotations with attribution and locators; the full text is not republished on Pages (`research/` stays excluded).
- **Observed:** A vendor-measured prototype: zkSNARK proofs for Llama 4 Maverick at about 110 tokens/s on one H100, roughly 70–95 times vLLM GPU time, with stated limits (greedy integer model, MoE only, 1,024-token context).
- **Use:** A validity threat. Served-model identity through APIs or routers cannot be verified from outputs, so evaluations must record endpoint and identity status.
- **Limit:** Issuer research on its own prototype; primary only for those prototype results. Not independent, not Claude serving, and not evidence of Anthropic efficiency or cost.
- **Feeds:** [L07](research/LITERATURE-TRANCHE-01.md#l07); [proposed rubrics](research/WORKLOAD-RUBRICS.md) metadata; no ledger claim.

<a id="task-set-sources"></a>
## Task-set sources for the adopted rubric selections (indexed search, 2026-11-28)

These records support the [rubric selections](research/WORKLOAD-RUBRICS.md#selections), adopted by the author on 2026-11-28. They come from indexed web-search excerpts; direct retrieval still fails in this environment. None has been inspected in full. Confirm each against its origin before results from that task set are used.

<a id="src-027"></a>
## SRC-027 — OpenAI, "Why we no longer evaluate SWE-bench Verified"

- **URL:** https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/ (dated 2026-02-23 in the index)
- **Access:** Indexed excerpt only.
- **Observed:** OpenAI states that Verified is increasingly contaminated: all frontier models it tested reproduced gold patches or verbatim problem details for some tasks. It also states that an audit found flawed tests in many hard tasks, that it stopped reporting Verified scores, and that it recommends SWE-bench Pro.
- **Limit:** Vendor statement. The contamination probe used LLM elicitation and judges.
- **Feeds:** CL-052; rubric selections T12 and §0.2.

<a id="src-028"></a>
## SRC-028 — SWE-bench "Bash Only" configuration and public submissions

- **URLs:** https://github.com/SWE-bench/swe-bench.github.io/blob/master/data/posts/250820-mini-roulette.md; https://github.com/swe-bench/experiments; settings as described by a third-party explainer, https://codepress.dev/benchmarks/swe-bench-verified
- **Access:** Indexed excerpts only.
- **Observed:** The Bash Only view runs every model in mini-SWE-agent with bash as the only tool. The explainer gives a 250-step limit, a $3.00 cost limit and a 60-second command timeout. Submissions publish per-instance predictions, results and trajectories.
- **Limit:** The limits come from a third-party page; confirm them in the SWE-bench configuration.
- **Feeds:** CL-054; rubric selections §0.2 and T5.

<a id="src-029"></a>
## SRC-029 — Scale AI, SWE-Bench Pro leaderboard and dataset card

- **URLs:** https://labs.scale.com/leaderboard/swe_bench_pro (indexed 2026-11-28); https://huggingface.co/datasets/ScaleAI/SWE-bench_Pro; third-party explainer https://codepress.dev/benchmarks/swe-bench-pro
- **Access:** Indexed excerpts only.
- **Observed:**
  - The public set has 731 instances drawn from copyleft-licensed repositories. Held-out and commercial sets are not published.
  - The leaderboard runs most entries with a 250-turn limit and uncapped cost, and marks older 50-turn cost-capped runs separately.
  - The explainer says asterisked rows use mini-SWE-agent, and that vendor model cards report scores under other harnesses, including one far above the board's top.
- **Limit:** The dataset licence field was not found. The leaderboard's method page has not been inspected.
- **Coverage check (2026-11-28):** The MIT repository `scaleapi/SWE-bench_Pro-os` at commit `66f92766bba642462d4bbe5479e83f91f9211862` publishes per-task `traj/*/eval_results.json` for four 250-turn leaderboard runs:
  - Claude Sonnet 4.5: 730 tasks, 43.7%;
  - GPT-5: 729 tasks, 36.4%;
  - Kimi K2 Instruct: 729 tasks, 27.7%;
  - Claude Sonnet 4: only 562 tasks.

  It also publishes five 50-turn "paper" runs on differing task subsets. The only open model was released before every reference, so these files give no lag observation.

  **Superseded for per-task data (2026-11-29):** the maintainers' public bucket adds two standard-configuration runs (GLM-4.5 and Claude Haiku 4.5) to those on GitHub, with every per-task test report and trajectory summary ([SRC-036](#src-036)). The "paper" runs turned out to use three different limit sets (50 or 100 calls; $1, $2 or $4), not one.
- **V2 and results page (checked 2026-11-28, same commit):**
  - The README announces **SWE-Bench Pro V2** (2026-09-22): 642 validated tasks, a subset of the 731 V1 tasks, shipped as Harbor tasks with a locked evaluation protocol (offline agent phase, fresh-sandbox re-grading).
  - The repository's results page (`index.html`, last changed 2025-10-28) lists seven uncapped 250-turn V1 rows over 730 tasks. Its open models (GLM-4.5 35.5%, Kimi K2 Instruct 27.7%, gpt-oss-120b 16.2%) trail the Claude references (Claude 4 Sonnet 42.7%, Claude 4.5 Sonnet 43.7%) by more than the margin, so it adds no lag observation.
  - Per-task data for newer rows is requested in [R1](research/DATA-REQUESTS.md#r1-swebench-pro).
- **Feeds:** CL-053; rubric selections §0.1 and §0.2.

<a id="src-030"></a>
## SRC-030 — Sierra, τ²-bench

- **URLs:** https://github.com/sierra-research/tau2-bench; secondary summary https://aiwiki.ai/wiki/tau2-bench
- **Access:** Indexed excerpts only.
- **Observed:** Airline (50), retail (115 per the secondary summary; **114** in the repository's `base` split, see [SRC-033](#src-033)) and telecom (114) tasks, scored on final database state and policy constraints, with pass^k reliability. The licence is MIT per the secondary summary. Leaderboard submissions report their user simulator; the submission guide recommends gpt-5.2.
- **Limit:** The licence and task counts come partly from a secondary page, and the repository's newer multilingual packs use different task frames. Pin a version tag before use.
- **Feeds:** Rubric selections §0.2 and T5.

<a id="src-031"></a>
## SRC-031 — Terminal-Bench 2.0

- **URLs:** https://github.com/harbor-framework/terminal-bench-2; leaderboard https://www.tbench.ai
- **Access:** Indexed excerpts only.
- **Observed:** Apache-2.0 tasks and harness; 89 tasks in release 2.0; run through the Harbor framework; audited leaderboard.
- **Limit:** Which leaderboard rows use the neutral Terminus 2 harness has not been confirmed.
- **Coverage check (2026-11-28):**
  - The 2.0 leaderboard is served from the Harbor hub API (`hub.harborframework.com`), which is unreachable from the build environment, and its rows are not committed to GitHub.
  - Committed data elsewhere has no open model under Terminus 2:
    - the 2.1 submissions in `harbor-framework/terminal-bench-2-1` (21 files) have Terminus 2 rows only for closed models;
    - the website's 2.1 snapshot (`terminal-bench-website/lib/terminal-bench-2-1-leaderboard-snapshot.ts`, 2026-07-14) lists GLM-5.1 only under Claude Code;
    - the 4.x submissions in `harbor-framework/terminal-bench` use native harnesses.
  - No Terminal-Bench pair can be evaluated from reachable data.
- **Superseded (2026-11-29):** the 2.0 leaderboard's per-trial data turned out to be public on Hugging Face (Apache-2.0) and mirrored on GitHub. Eight Terminus 2 submissions, including five open-weight models, are evaluated in [SRC-039](#src-039).
- **Feeds:** Rubric selections §0.2; [agent tranche §5](research/PHASE1-AGENT-HISTORY.md#ph1a-coverage).

<a id="src-032"></a>
## SRC-032 — SWE-bench Verified Bash Only submissions (pinned copy)

- **Source:** https://github.com/SWE-bench/experiments at commit `40f164d5b8f1d249bf95a6df8b74b577fd8e519d`, `evaluation/verified/*_mini-v*`.
- **Local copy:** [data/raw/swebench-verified-bash-only](data/raw/swebench-verified-bash-only/SOURCE.md): 48 submissions with `metadata.yaml`, and `per_instance_details.json` where published (41). SHA-256 and source URLs are listed in `MANIFEST.csv`.
- **Access:** Retrieved 2026-11-28 through the GitHub API and raw file host; content is MIT-licensed per the SWE-bench repository.
- **Observed limits:** Release dates are submitter-reported. Three per-instance files contradict their published scores and are excluded from paired tests. Llama 4 metadata marks the models closed-weight. Harness versions range from 0.0.0 to 2.4.2.
- **Use:** Contamination-flagged coding history (rubric T12) in [the Phase 1 coding history note](research/PHASE1-CODING-HISTORY.md).
- **Feeds:** CL-055.

<a id="src-033"></a>
## SRC-033 — τ²-bench text leaderboard submissions (pinned copy)

- **Source:** https://github.com/sierra-research/tau2-bench at commit `768f3d8fe8528b4f32a5096f9ed008ae50f48ead`, `web/leaderboard/public/submissions/` (the text and legacy tabs of `manifest.json`).
- **Local copy:** [data/raw/tau2-leaderboard](data/raw/tau2-leaderboard/SOURCE.md): 46 `submission.json` files and the manifest, with SHA-256 checksums and source URLs in `MANIFEST.csv`.
- **Access:** Retrieved 2026-11-28 through the GitHub API and raw file host; the repository is MIT. Trajectories sit on the maintainers' S3 bucket, which was unreachable, so per-task pairing is unavailable.
- **Observed:** Task counts in the `base` split at the same commit are airline 50, retail 114 and telecom 114; `banking_knowledge` has 97 task files. Since May 2026 the maintainers report only `banking_knowledge` for new models. Release dates are submitter-reported, with announcement links. Row notes count infrastructure errors as failures.
- **Use:** τ²-bench benchmark clock in [the Phase 1 agent note](research/PHASE1-AGENT-HISTORY.md).
- **Feeds:** CL-056, CL-057.

<a id="src-035"></a>
## SRC-035 — LiteLLM model price registry (weekly extracts)

- **Source:** https://github.com/BerriAI/litellm, `model_prices_and_context_window.json`. 43 weekly commits from 2026-02-07 to 2026-11-28 (the last is `89813239c4dadc032818ea0567bb13795ad5ee5c`). Commits and full-file SHA-256 are listed in [the manifest](data/raw/litellm-prices/MANIFEST.csv).
- **Local copy:** [data/raw/litellm-prices](data/raw/litellm-prices/SOURCE.md): extracts of the entries for the seven Phase 2 open candidates (provider, mode, per-token list prices, context window), copied unchanged.
- **Access:** Retrieved 2026-11-28 through the GitHub API and raw file host. The file is MIT-licensed (everything outside `litellm/enterprise/`).
- **Observed:**
  - A community-maintained registry of provider model IDs, list prices and context windows.
  - Its coverage grew about fourfold over 2026 (1.3 MB to 5.2 MB).
  - Sixteen host listings for earlier models appear in the week of 2026-08-29, consistent with a catalogue sync.
- **Limit:** A proxy for public availability, not the providers' own pages. A listing date is an upper bound on when a provider began offering a model. Provider independence and US headquarters are coordinator classifications.
- **Use:** T8 availability conditions in [the commercial-availability note](research/PHASE1-COMMERCIAL-AVAILABILITY.md).
- **Feeds:** CL-059.

<a id="src-034"></a>
## SRC-034 — Open-weight status register for τ²-bench models (indexed excerpts)

- **URLs:**
  - https://huggingface.co/zai-org/GLM-5 (MIT)
  - https://huggingface.co/Qwen/Qwen3.5-397B-A17B (Apache-2.0)
  - https://huggingface.co/zai-org/GLM-5.2 (MIT)
  - https://huggingface.co/thinkingmachines/Inkling (Apache-2.0)
  - https://k3-kimi.com/blog/kimi-k3-open-weights/ (Kimi K3 weights 2026-07-27, custom licence)
  - https://pytorch.org/blog/muse-spark-open/ (Muse Spark Open, 2026-10-15, based on Muse Spark 1.3)
  - https://llm-stats.com/blog/research/qwen3-8-max-open-weights (Qwen3.8-2.4T-A95B, 2026-08-12, distinct from the hosted API)
  - secondary summaries at aiwiki.ai for GLM-5 and GLM-5.2 release dates.
- **Access:** Indexed search excerpts only (Hugging Face and vendor pages are not reachable from the build environment); several are secondary sites.
- **Use:** The `WEIGHTS` register in `tools/evaluate-agent-history.mjs`: open/closed classification, licence class and weight-availability date.
- **Limit:** To be confirmed against the model cards before publication; the Qwen 3.8 Max classification is a judgement call shown with a sensitivity.
- **Feeds:** CL-056, CL-057.

<a id="src-036"></a>
## SRC-036 — SWE-Bench Pro per-task results from the maintainers' public bucket (pinned extract)

- **Source:** `s3://scaleapi-results/swe-bench-pro/`, named in `scaleapi/SWE-bench_Pro-os` `traj/README.md` at commit `66f92766bba642462d4bbe5479e83f91f9211862`. Read anonymously; the README's AWS-account step was not needed. The Hugging Face dataset `ScaleAI/SWE-bench_Pro` commit history supplied the test lists in force on the run dates.
- **Local copy:** [data/raw/swebench-pro](data/raw/swebench-pro/SOURCE.md):
  - task metadata;
  - run metadata recorded in the trajectories;
  - one row per (run, attempted task) with the rescored result, the maintainers' result, tokens and logged cost;
  - the maintainers' nine GitHub per-task files, unchanged.

  SHA-256 checksums are in `MANIFEST.csv`.
- **Access:** Retrieved 2026-11-29 through GitHub Actions workflow runs 46218842697 (bucket) and 46219286892 (dataset history); the build sandbox cannot resolve S3 or Hugging Face.
- **Observed:**
  - 15 run folders, all from 2025-10-13 to 2025-11-17. There are no 2026 runs.
  - Five runs on the maintainers' results page used the standard configuration (250 calls, uncapped cost), as did three unlisted "debug" folders (two copies of one Gemini 2.5 Pro run, and GPT-5 Codex). The page's sixth standard row, Kimi K2 Instruct, has a GitHub per-task file but no bucket folder. In the Claude Sonnet 4.5 run, 109 trajectories record an 85-call limit.
  - The "paper" runs use three different limit sets.
  - Two Claude paper folders hold the other model's trajectories.
  - The results page's gpt-oss-120b row is a capped paper run.
  - Rescoring with the official rule agrees with the maintainers' files on 98.2–98.9% of tasks, but credits 8–13 more tasks per standard run.
- **Limit:** Results stop in October 2025. Kimi K2 Instruct's standard run has a per-task file but no trajectories. Logged costs are not comparable across vendors.
- **Use:** Primary coding benchmark clock ([note](research/PHASE1-CODING-PRO.md)).
- **Feeds:** CL-058, CL-060.

<a id="src-037"></a>
## SRC-037 — Scale AI SWE-Bench Pro leaderboards and V2 blog (pinned aggregates)

- **Source:** `labs.scale.com/leaderboard/swe_bench_pro` (V1: Public and Private tabs), `labs.scale.com/leaderboard/swe_bench_pro_public_v2` (V2: Full and HARD tabs) and `labs.scale.com/blog/swe-bench-pro-v2` (2026-09-22).
- **Local copy:** [data/raw/swebench-pro-leaderboard](data/raw/swebench-pro-leaderboard/SOURCE.md). It holds 61 rows of factual fields: label, harness, effort, score, 95% half-width and posting date. It also holds the blog's resolved counts, and the SHA-256 of each capture.
- **Access:** Captured 2026-11-29 by GitHub Actions (`capture-web`, runs 46221791359 and 46221903680), because the build sandbox cannot resolve scale.com. robots.txt allows `/leaderboard`. Scale's Website Terms license use "for your own internal purposes", so no page copies are committed. The author decided on 2026-11-29 that the factual figures may stay on Pages ([decisions](#author-decisions-2026-11-29b)).
- **Observed:**
  - The V1 board has been revised since the maintainers' per-task files (GPT-5 high: 41.78% on the board against 36.30% on GitHub). The last V1 SWE-agent rows were posted on 2026-01-27; the later 2026 V1 rows (April and July) used mini-swe-agent and include no open-weight model.
  - On V2, the flagship models ran only in their vendors' harnesses: Claude Code for Claude Opus 5 and Fable 5.1, Codex for GPT-6 Astra and GPT-5.6. Open models ran in mini-swe-agent.
  - Scores on the V2 public set lie between 87.2% and 99.4%. The blog reports a large public-versus-private gap and names training-time exposure as the more plausible cause.
- **Limit:** Aggregates only, unpaired. Posting dates are not evaluation dates. Published V2 intervals are narrower than binomial ones.
- **Use:** Published-aggregate SWE-Bench Pro clock ([note §6](research/PHASE1-CODING-PRO.md#ph1p-board)).
- **Feeds:** CL-058, CL-061, CL-062.

<a id="src-038"></a>
## SRC-038 — Release and weight-date register for SWE-Bench Pro board models (indexed excerpts)

- **URLs:**
  - Claude Sonnet 5.5 (2026-09-28) and Claude Haiku 5.5 (2026-10-07): https://support.claude.com/en/articles/12138966-release-notes.md
  - GPT-6.1 Sol (2026-09-29): https://openai.com/research/index/release/ and https://en.wikipedia.org/wiki/GPT-6.1
  - GLM-5.3 (announced 2026-08-14; weights 2026-08-27 or 2026-08-28; the later date is used; custom MIT-style licence): https://www.llm-releases.com/models/glm-5-3 and https://docs.tokios.com/models/glm-5.3
  - MiniMax M3.1 Flash (public launch 2026-10-19; weights 2026-10-23; MiniMax Community License): https://llmlineage.com/en/models/minimax-m3-1-flash and https://www.llm-releases.com/models/minimax-m3-1-flash
  - Inkling 2 Small (announced 2026-11-05 with closed weights; weights released 2026-11-12; Apache-2.0 announced): https://thinkingmachines.ai/news/inkling-2-small/
  - Muse Spark Open (weights 2026-10-15; "Muse Model License with limited commercial terms"): https://research.meta.ai/blog/muse-spark-open and https://pytorch.org/blog/muse-spark-open/
  - MiniMax-M2.1 (weights 2025-12-23): https://epoch.ai/models/minimax-m2-1
  - Gemma 3 (2025-03-12; release log 2025-03-10): https://aiwiki.ai/wiki/gemma
  - GPT-6 Astra (limited preview 2026-09-03; general release 2026-09-04) and GPT-6.1 Sol (2026-09-29; GPT-6.1 Astra cancelled): https://en.wikipedia.org/wiki/GPT-6 and https://en.wikipedia.org/wiki/GPT-6.1, captured through GitHub Actions run 46224239481 on 2026-11-29
- **Access:** Indexed search excerpts only; several are secondary sites. The other dates in the register come from SRC-032, SRC-033 and SRC-034.
- **Use:** The `REGISTER` in `tools/evaluate-coding-pro-board.mjs`. Three open models have no sourced day-level weights date (Qwen3-235B-A22B, Llama 3.1 405B and Codestral 2405) and are "not comparable" (T11). Each scores more than 20 points below every reference.
- **Limit:** To be confirmed against vendor pages before publication.
- **Side finding:** The Muse Spark Open licence was missing in CL-059. It is now indexed as the "Muse Model License with limited commercial terms". The commercial-availability tranche has not been re-run.
- **Feeds:** CL-061, CL-062.

<a id="src-039"></a>
## SRC-039 — Terminal-Bench 2.0 leaderboard submissions, per-trial (pinned extract)

- **Source:** Hugging Face dataset `harborframework/terminal-bench-2-leaderboard` (Apache-2.0), revision `572b2614be2c0cb2527e14f5b1e4026f1072e6c1`. Read from the GitHub mirror `prime-radiant-inc/terminal-bench-analysis@a15c7a4`. A 72-file sample matched Hugging Face byte for byte.
- **Local copy:** [data/raw/terminal-bench-2](data/raw/terminal-bench-2/SOURCE.md):
  - 3,560 Terminus 2 trials with whitelisted fields only;
  - one row per submission for all 75 submissions.
- **Access:** 2026-11-29. The mirror tarball came through the GitHub API; the metadata files and the integrity sample came through GitHub Actions (`capture-web` runs 46224860231 and 46225052248). Release dates for GPT-5.3-Codex (2026-02-05), Claude Opus 4.6 (2026-02-05) and GLM-4.7 (December 2025) are from Wikipedia pages captured in the same runs.
- **Observed:**
  - Eight submissions ran the neutral Terminus 2 harness. The frontier models are Claude Opus 4.6 and GPT-5.3-Codex; the open models are DeepSeek-V3.2, GLM-4.7, Kimi K2.5, GLM-5 and MiniMax-M2.5; the eighth is a fine-tune.
  - Timeouts end 18–41% of trials. Settings and endpoints vary by submitter.
  - GLM-5 ran from a local checkpoint on a private endpoint.
  - Cost is recorded for two models only.
- **Limit:** Self-submitted, with submitter-chosen settings. No Terminus 2 row exists for a model released after 2026-02-12.
- **Use:** Secondary agent set ([note](research/PHASE1-AGENT-TERMINAL-BENCH.md)), plus the first measured cost-per-success figures (W2).
- **Feeds:** CL-058, CL-063.

<a id="src-040"></a>
## SRC-040 — OpenHands Index SWE-bench results, per-instance (pinned extract)

- **Source:** `OpenHands/openhands-index-results` at commit `3015ac612e7196f428e6e8a3948965d32d9a3331` (2026-06-30). The README says MIT; there is no licence file.
- **Local copy:** [data/raw/openhands-index](data/raw/openhands-index/SOURCE.md): 34 models' metadata, with list prices, and 17,000 per-instance resolved and cost rows on SWE-bench Verified.
- **Access:** GitHub tarball, 2026-11-29.
- **Observed:**
  - One agent (OpenHands), with versions from v1.8.3 to v1.28.0.
  - Every per-instance file reproduces its published score.
  - Models run from 2025 to June 2026: Claude Sonnet 4.5 to Claude Opus 4.8 and Fable 5, GPT-5.2 to GPT-5.5, and the open models GLM-5.1, Kimi-K2.6, MiniMax-M3 and DeepSeek-V4-Pro.
  - Three models have many zero-cost instances.
- **Limit:** SWE-bench Verified is contaminated (CL-052). Release dates are the index maintainers'. Costs are at each run's provider prices.
- **Use:** Contamination-flagged coding history in a second harness, and cost per resolved instance ([note](research/PHASE1-CODING-OPENHANDS.md)).
- **Feeds:** CL-058, CL-065, CL-066.

<a id="src-041"></a>
## SRC-041 — CoreWeave official pages (captured)

- **Pages:**
  - [Anthropic agreement release](https://www.coreweave.com/news/coreweave-announces-multi-year-agreement-with-anthropic), dated 2026-04-10;
  - [AI data centers page](https://www.coreweave.com/ai-data-centers), undated and captured 2026-11-29;
  - the newsroom listing.
- **Access:** `capture-web`, 2026-11-29. Hashes are in [captures.csv](data/raw/provider-disclosures/captures.csv). EDGAR and the investor site returned 403.
- **Observed:**
  - A multi-year agreement with Anthropic to run workloads "at production scale". Compute comes online "starting later this year", phased, and no amount is stated.
  - 52 data centers, 1.7+ GW of active power and 4.6+ GW of contracted power.
  - A 240 MW deployment planned in Navi Mumbai.
- **Limit:** Company announcements, not audited filings. The page's capacity figures carry no as-of date.
- **Feeds:** CL-067, CL-068, CL-069; [W5 note](research/W5-PROVIDER-PROFILES.md).

<a id="src-042"></a>
## SRC-042 — Nebius Q3 2026 results, shareholder letter and Citi facility (captured)

- **Documents:**
  - Q3 2026 results release, PDF, dated 2026-11-12;
  - Q3 2026 letter to shareholders, PDF;
  - Citi facility release, dated 2026-10-22.

  All are linked from [nebius.com/newsroom](https://nebius.com/newsroom).
- **Access:** `capture-web`, 2026-11-29. Hashes are in [captures.csv](data/raw/provider-disclosures/captures.csv).
- **Observed:**
  - Q3 2026 revenue of $980.8M, up 571% and unaudited.
  - Q3 purchases of property, equipment and intangibles of $7,300.4M.
  - 2026 revenue expected at the low end of $3.0–3.4B; 2027 capex of $40–45B anticipated.
  - More than 4 GW contracted, with 5 GW expected by year-end.
  - Annual contract value per MW above $25M in Q3.
  - New owned sites in Missouri, Finland and Alabama, with 100 MW planned in Alberta.
  - Microsoft tranches in New Jersey rescheduled to 2Q27.
  - A $3.5B, 364-day senior secured facility from Citi.
  - Anthropic is not named.
- **Limit:** Unaudited, consolidated results, including Avride and TripleTen. The 20-F has not been retrieved.
- **Feeds:** CL-067, CL-068, CL-069.

<a id="src-043"></a>
## SRC-043 — Lambda releases (captured)

- **Pages:** lambda.com blog releases dated 2026-09-27 (Mayes County, Oklahoma), 2026-10-01 ($1B financing) and 2026-11-04 (Lowndes County, Alabama).
- **Access:** `capture-web`, 2026-11-29.
- **Observed:**
  - A $1.008B investment-grade delayed-draw term loan, backed by contracted cash flows from two hyperscale customers. It is Lambda's second institutional facility, after a loan closed 2026-08-27.
  - A Lowndes County campus of about $33.1B, with construction from Q1 2027 for up to five years and power from Alabama Power pending approval.
  - A Mayes County site.
  - Closed-loop cooling and ratepayer commitments at both sites.
  - Neither capacity nor utilization is given, and Anthropic is not named.
- **Limit:** Company announcements. The "two hyperscale customers" are not named.
- **Feeds:** CL-067, CL-068, CL-069, CL-078; W6/P10 community evidence.

<a id="src-044"></a>
## SRC-044 — Crusoe releases (captured)

- **Pages:** crusoe.ai newsroom releases dated 2026-09-17 (Series F), 2026-09-28 (Armstrong County, Texas) and 2026-11-06 (Wyoming).
- **Access:** `capture-web`, 2026-11-29.
- **Observed:**
  - A $3.9B Series F initial closing at a $30.9B post-money valuation.
  - Over $140B of total contracted value.
  - 6 GW+ of gross contracted capacity, and 1 GW+ of gross capacity delivered and operational.
  - Developer of Google's Armstrong County campus, connected to adjacent wind farms.
  - A Wyoming site acquired by Google.
- **Limit:** Company announcements. "Gross" and "total contracted value" are not defined.
- **Feeds:** CL-067, CL-068, CL-069.

<a id="src-045"></a>
## SRC-045 — Together AI, Fireworks AI and Baseten sites (captured; no disclosures found)

- **Pages:** each company's blog listing and about page; Baseten's about page redirects to careers.
- **Access:** `capture-web`, 2026-11-29.
- **Observed:** No capacity, financial, utilization or Anthropic-relationship disclosure in the captured pages. Wikipedia has no articles on these companies.
- **Use:** Records the search behind the `not-disclosed` fields. Hosting comes from SRC-035.
- **Feeds:** CL-067, CL-069.

<a id="src-046"></a>
## SRC-046 — Anthropic and AWS announcements that locate Anthropic capacity (captured)

- **Pages:**
  - Anthropic, "Anthropic invests $50 billion in American AI infrastructure", published 2025-11-12;
  - Anthropic, "Anthropic expands partnership with Google and Broadcom for multiple gigawatts of next-generation compute", published 2026-04-06;
  - AWS, "AWS activates Project Rainier", published 2025-10-29.

  Publication dates come from each page's metadata.
- **Access:** `capture-web`, 2026-11-29. Hashes are in [captures.csv](data/raw/location-evidence/captures.csv).
- **Observed:**
  - Data centers built "with Fluidstack in Texas and New York, with more sites to come", coming online "throughout 2026".
  - Multiple gigawatts of TPU capacity from 2027, of which "the vast majority" will be in the United States.
  - Project Rainier serves Anthropic, and St. Joseph County, Indiana is "one of the Project Rainier sites".
  - No source gives capacity per site or Anthropic's share of load at any site.
- **Limit:** Company announcements. The Google and Broadcom agreement is not mapped to a specific filing arrangement.
- **Feeds:** CL-070, CL-077; [W6 note](research/W6-LOCATION-COVERAGE.md).

<a id="src-047"></a>
## SRC-047 — EPA eGRID2023 revision 2 summary tables (committed)

- **Publisher:** US EPA. The eGRID2023 rev2 summary tables were released 2025-06-12; EPA's summary page listed this edition as current at capture, 2026-11-29.
- **Local copy:** [data/raw/egrid-2023](data/raw/egrid-2023/SOURCE.md). The workbook is US government work and is committed with its SHA-256. Subregion and state rates are extracted to CSV.
- **Observed (annual-average CO₂ output rates, lb/MWh):**
  - US 767.2, Indiana 1,457.2, Texas 768.3, New York 465.1;
  - lowest state Vermont, 43.0; highest West Virginia, 1,954.4;
  - New York's subregions from 242.1 (Upstate) to 1,180.7 (Long Island).
- **Limit:** Annual generation-based averages. They are not hourly, marginal or long-run rates (SRC-012, SRC-013), and they are not Anthropic's emissions.
- **Feeds:** CL-071.

<a id="src-048"></a>
## SRC-048 — Author-supplied brief: *Have Open Models Matched the Frontier?* (2026-11-28)

- **File:** [research/research-model-gap.md](research/research-model-gap.md), added by the author in PR #37. It is prepared research from October and November 2026, with earlier context.
- **Use:** a map of recent evidence on the open-closed gap. 23 selected statements were checked against their primary sources ([tranche 02](research/LITERATURE-TRANCHE-02.md#lit02-checks)): 19 verified, 2 discrepancies (both probably overtaken by later page updates), 2 not captured.
- **Limit:** a secondary synthesis. Its figures are used only through the primary sources they cite.
- **Feeds:** CL-073, CL-075.

<a id="src-049"></a>
## SRC-049 — Published open-closed lag estimates (captured)

- **Pages:**
  - UK AI Security Institute, "How far behind the frontier are leading open weight models on cyber?" (2026-07-17);
  - Mozilla, *State of Open Source AI* v1.1 (PDF, 2026-09).

  Epoch AI's estimate is SRC-004, now captured.
- **Access:** `capture-web`, 2026-11-29 ([captures](data/raw/literature-02/captures.csv)).
- **Observed:**
  - AISI: GLM-5.2 and DeepSeek V4-Pro perform like closed models released 4 to 7 months earlier, down from 6 to 10 months in most of 2025.
  - Mozilla: about 4.4 months on METR time-horizon data.
- **Limit:** frontier-to-frontier comparisons on indices or task suites. They are not the project's paired, margin-tested clocks.
- **Feeds:** CL-073.

<a id="src-050"></a>
## SRC-050 — Artificial Analysis Intelligence Index v5 and leaderboard (captured)

- **Pages:** the v5 announcement (2026-10-27) and the models leaderboard, captured 2026-11-29.
- **Observed:**
  - 60% of the index now rests on private or held-out test sets, and benchmarks were added, upgraded and removed.
  - With v5 the open-weights gap widened from 3 points to 12. The best released-weight models scored 32, 26 points behind the leader.
  - On Terminal-Bench-Science, the best released-weight model scored 13% against GPT-6 Astra's 63%.
  - On the leaderboard at capture: Claude Fable 5.2 (max) 64.8, Kimi K3.1 Pro 46.6.
- **Limit:** a commercial index with its own weighting. v4 and v5 scores are on different scales.
- **Feeds:** CL-074.

<a id="src-051"></a>
## SRC-051 — Task-specific parity and cost studies (captured)

- **Pages:**
  - Garg et al., "Unconstrained CTI-REALM with Open-Weights", arXiv 2610.14180 (2026-10-09);
  - Vals AI, CyberOffense benchmark;
  - Plotly, "Open Models vs. Closed Models in 2026" (2026-11-18);
  - Helmcode Research, *The State of Open Models 2026*: press, summary and methodology (2026-11-24);
  - Epoch AI, Kimi K3.1 Pro model page.
- **Observed:**
  - CTI-REALM: 26 models; an open model matched the strongest closed models at under a tenth of the cost, given enough turns.
  - Vals: three-range averages of 77.1% (Claude Opus 5.5), 65.9% (GPT-6 Sol), 54.8% (DeepSeek V4.1 Flash 1017) and 53.8% (Kimi K3.1 Pro).
  - Plotly: 42 against 43 of 43; closed models usually cheapest at a given accuracy.
  - Helmcode: in 18 of 28 pairs the open model was cheaper per solved task, a median 2.6×; open models reach the best models' results 2 to 11 months later. Helmcode discloses a commercial interest.
  - Epoch: Kimi K3.1 Pro ranks 20th of 247 on the ECI.
- **Limit:** single benchmarks, some vendor-run. None is the project's rubric.
- **Feeds:** CL-073, CL-075.

<a id="src-052"></a>
## SRC-052 — Stanford HAI, AI Index 2026, Technical Performance chapter page (captured)

- **Observed:** "As of March 2026, the top closed model leads the top open model by 3.3%, up from 0.5% in August 2024" on the Arena leaderboard.
- **Limit:** a preference leaderboard, not a task-success measure.
- **Feeds:** CL-073.

<a id="src-053"></a>
## SRC-053 — Anthropic, *Covering electricity price increases from our data centers* (2026-02-11; captured)

- **URL:** https://www.anthropic.com/news/covering-electricity-price-increases. The publication date comes from the page metadata.
- **Access:** `capture-web`, 2026-11-29 ([captures](data/raw/location-evidence/captures.csv)).
- **Observed:**
  - Anthropic will pay 100% of the grid upgrades needed to interconnect its data centers.
  - It will bring net-new generation online, or estimate and cover demand-driven price effects with utilities and experts.
  - It will invest in curtailment at peak demand, and in water-efficient cooling.
  - The commitments are made directly where Anthropic works with partners to develop data centers for its own workloads. Where it leases capacity in existing data centers, it is "exploring further ways".
- **Limit:** Voluntary company commitments. No enforcement mechanism or estimation method is published.
- **Feeds:** CL-077; [W6 note §5](research/W6-LOCATION-COVERAGE.md#w6-community).

## Remaining source streams

Provider/counterparty filings and contracts; official model/system cards, release notes and price histories; task-evaluation results; inference-runtime/hardware measurements; regional grid/utility planning, interconnection, emissions, water, permitting, and community submissions remain acquisition tasks, **not completed research**. The first pass above is an evidence-discovery seed.

Research availability does not grant redistribution permission. Cite and retain lawful locators; do not relicense third-party source text, weights, or assets under the repository's MIT license.
