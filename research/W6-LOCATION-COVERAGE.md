# W6 — Location coverage and regional factors, first pass (v0.4)

| Field | Value |
| --- | --- |
| Author | yorkerhodes3 |
| Status | draft for review, 2026-11-29 (T-017) |
| Feeds | P07; F06 `impacts.html#location-coverage`; CL-070, CL-071, CL-072 |
| Data | [Location register](../data/extracted/w6-location-register.csv) (11 arrangements); [eGRID2023 extract](../data/raw/egrid-2023/SOURCE.md); [LBNL boundaries](../data/extracted/w6-sector-boundaries.csv); [captures](../data/raw/location-evidence/SOURCE.md) |
| Reproduce | `node tools/extract-egrid-summary.mjs --check` and `node tools/build-location-coverage.mjs --check` |

<a id="w6-method"></a>
## 1. Method

1. **Denominator.**
   - The ten named arrangements in F05 (W1, CL-022, CL-023), plus CoreWeave's company-announced agreement (CL-067): eleven in all.
   - Anthropic's own directly executed leases are mentioned in the filing but never located or sized, so they cannot be a row.
2. **Location level.** Each arrangement gets the finest level any source *ties to Anthropic*:
   - site, county or state;
   - country, when only the prospectus's statement covers it;
   - none.

   The prospectus's statement, "Our data center infrastructure projects are currently located primarily in the United States" (424B4 L20131), closes its "Our Data Center Strategy" section on **Anthropic Direct**: accelerators leased and run in dedicated facilities on Anthropic's behalf. It therefore locates direct arrangements only, not capacity bought as a cloud service.

   A provider's own sites (for example Lambda's Alabama and Oklahoma campuses) are not counted unless a source links them to Anthropic.
3. **Evidence.**
   - The final prospectus (424B4, L20131), for Anthropic Direct arrangements only.
   - Anthropic's own posts:
     - 2025-11-12: Fluidstack, Texas and New York;
     - 2026-04-06: Google and Broadcom, "vast majority" in the United States.
   - AWS's Project Rainier post (2025-10-29): St. Joseph County, Indiana, "one of the Project Rainier sites".
   - Every quote was checked against the filing text or the captured page.
4. **Factors.**
   - EPA eGRID2023 revision 2 (released 2025-06-12), the current edition on EPA's summary page when captured. Rates are annual-average CO₂ output rates.
   - State rates are generation-based: in-state emissions over in-state generation.
   - Subregion non-baseload rates are shown only for New York's three subregions, to show the spread within one state.
   - Every factor is a **sensitivity**, "if a megawatt-hour were here". None is an allocation.
5. **Sector boundaries.** LBNL's 2024 report to Congress, retrieved in full (82 pages). Values are located by printed page.
   - The IEA report returned 403 and stays indexed-only (SRC-008).
   - The Masanet et al. Science paper returned 403. An OSTI search was captured, but no open copy was confirmed. Both attempts are in the capture log.

<a id="w6-coverage"></a>
## 2. Coverage

| Level | Arrangements |
| --- | --- |
| County | Amazon (St. Joseph County, Indiana: one Project Rainier site) |
| State | Fluidstack (Texas and New York) |
| Country only | Broadcom equipment leases (Anthropic Direct) |
| None | Google CSP hosting, Google additional TPU, Microsoft, SpaceXAI, Nscale, Lambda, AMD, CoreWeave |

**What this shows.**
- **Location is known below country level for 2 of 11 arrangements, at country level for 1 more, and load share for none.** Eight arrangements, including every cloud arrangement but Amazon's, have no location in any source. The filing names no site. The two sub-national locations come from announcements, and neither says how much of Anthropic's load runs there. Rainier is one part of the Amazon arrangement. Fluidstack's sites are "coming online throughout 2026", "with more sites to come".
- **A location-weighted emission factor for Anthropic cannot be computed.** P07 therefore reports factor sensitivity and coverage, not a company footprint. This is the FR-09 outcome the specification anticipated: unknown locations stay visible.
- **The prospectus itself flags location risk.** Its risk factors cite moratoriums and curtailment (New York's permitting pause, Texas's grid-emergency rules). That is community and regulatory evidence for P10, not an energy input.

<a id="w6-factors"></a>
## 3. Factor sensitivity (eGRID2023, annual average CO₂)

| State | Why shown | kg CO₂/MWh | × US |
| --- | --- | ---: | ---: |
| Indiana | Amazon (Rainier site) | 661.0 | 1.90 |
| New York | Fluidstack | 211.0 | 0.61 |
| Texas | Fluidstack | 348.5 | 1.00 |
| Vermont | lowest state | 19.5 | 0.06 |
| West Virginia | highest state | 886.5 | 2.55 |
| United States | national average | 348.0 | 1.00 |

Within New York, the annual average runs from 109.8 (Upstate) to 535.5 kg/MWh (Long Island). Non-baseload rates run from 412.5 to 597.1.

**What this shows.**
- **A megawatt-hour in Indiana carries about three times the average-rate CO₂ of one in New York** (661.0 against 211.0 kg). Across states the spread is about 45-fold.
- **A state is not precise enough to choose a factor.** New York's subregions differ almost fivefold.

**What it cannot show.** None of these rates is Anthropic's. They are annual averages of generation, not:
- the hourly profile of a data center;
- the marginal generator that serves new load;
- the long-run grid response to persistent load (SRC-013, Cambium).

Imports and exports across state lines are not reflected.

<a id="w6-sector"></a>
## 4. Sector boundaries (LBNL 2024)

| Measure | Value | Page |
| --- | --- | ---: |
| US data-center electricity, 2023 | 176 TWh (4.4% of US use) | 7 |
| 2028 scenario range | 325–580 TWh (6.7–12.0%); 74–132 GW at 50% average utilization | 7 |
| Direct water, 2023 | 66 billion litres | 56 |
| Hyperscale direct water, 2028 range | 60–124 billion litres | 56 |
| Indirect water through electricity, 2023 | nearly 800 billion litres | 57 |
| GHG of that electricity, 2023 | 74 billion kg CO₂e | 57 |

The report has an internal inconsistency on electricity use: its summary gives 176 TWh for 2023, and its water and emissions section about 178 TWh. Both are recorded.

Its method is bottom-up, from an installed base of equipment (p. 7). Its intensities are balancing-authority averages (p. 56), the same family as eGRID's annual rates.

Indirect water is about twelve times direct water, so a water figure that leaves out generation misstates the footprint by an order of magnitude. That supports P07's rule of reporting direct and indirect water separately.

<a id="w6-issues"></a>
## 5. Issues raised for the author

1. **Sensitivity framing.** Is showing evidenced-state factors acceptable when no load share is known, or should F06 show only the coverage table?
2. **Next evidence.** Which would most improve coverage: utility filings or interconnection queues for the named sites; Fluidstack's own site disclosures; or Anthropic's later reports? Each would need a separate capture tranche.
