# W5 — Provider profiles, first pass (v0.4)

| Field | Value |
| --- | --- |
| Author | yorkerhodes3 |
| Status | draft for review, 2026-11-29 (T-016) |
| Feeds | P06, P09; F05 `providers.html#provider-candidates`; CL-067, CL-068, CL-069 |
| Data | [Profile register](../data/extracted/w5-provider-profiles.csv): 7 providers × 10 fields, one row each. [Captures](../data/raw/provider-disclosures/SOURCE.md): 22 pages with SHA-256 (SRC-041 to SRC-045) |
| Reproduce | `node tools/build-provider-profiles.mjs --check` validates the register and rebuilds the summary |

<a id="w5-method"></a>
## 1. Method

1. **Cohort.** The seven research candidates fixed in the plan: CoreWeave, Nebius, Lambda and Crusoe (infrastructure), and Together AI, Fireworks AI and Baseten (managed inference). The cohort is a research choice, not a list of Anthropic suppliers.
2. **Fields.** Ten fields per provider: relationship to Anthropic, active capacity, contracted capacity, sites, revenue, capital expenditure, contract value, latest financing, hosting of the seven open candidates, and utilization.
3. **Sources, in order of authority:**
   - Anthropic's filings (W1).
   - The providers' own releases, results and pages.
   - The LiteLLM price registry (SRC-035), for hosting only.
   - A secondary source is kept only as an **unverified lead**, never as a value.
4. **Access.** The build environment cannot reach these sites. Pages were captured by the repository's `capture-web` workflow on 2026-11-29, and their SHA-256 hashes are recorded. Page copies are not committed. The register keeps each announced value and lead with a short verbatim evidence quote, and every quote was checked against the captured text. Filed values cite their ledger claim, and their dollar amounts are checked against the W1 filing facts.
   - SEC EDGAR and CoreWeave's investor site returned **403** to the workflow, so filing text is requested from the author ([R4](DATA-REQUESTS.md#r4-provider-filings)).
5. **Status of each field.** One of:
   - `filed`, `company-announced`, `registry` or `lead-unverified`, which carry a value;
   - `awaiting-filing` or `not-disclosed`, which record why there is none.

   The validator rejects a provider with a missing or duplicated field, a value without a status that carries one, an announced value without a successful capture and an evidence quote, and a filed dollar amount missing from the W1 filing facts, and a registry count that disagrees with the commercial-availability data. Provider names are mapped to the registry's host groups explicitly; CoreWeave's is its W&B Inference group.
6. **No comparison.** Definitions differ between companies ("active power", "gross contracted capacity", "contracted power"). The profiles are therefore descriptive. Nothing is summed or ranked (FR-08).

<a id="w5-findings"></a>
## 2. What the providers disclose

| Provider | Relationship to Anthropic | Capacity | Money | Latest financing |
| --- | --- | --- | --- | --- |
| CoreWeave | **Company-announced** multi-year agreement (2026-04-10): compute online "starting later this year", phased, no amount | 1.7+ GW active, 4.6+ GW contracted, 52 data centers (page captured 2026-11-29) | Awaiting 10-K/10-Q text | Awaiting filing text |
| Nebius | Not named in company sources; a secondary source (unverified lead) names Anthropic as a 2025 customer | More than 4 GW contracted; 5 GW expected by year-end 2026 | Q3 2026 revenue $980.8M (unaudited); Q3 capex $7.3B; 2027 capex $40–45B anticipated | $3.5B Citi facility, 364 days (2026-10-22) |
| Lambda | **Filed**: about $41.3B into 2034; the $34.9B August agreement currently terminable (CL-023) | Not disclosed | Not disclosed | $1.008B investment-grade term loan backed by two hyperscale customers (2026-10-01) |
| Crusoe | None found | 1 GW+ operational; 6 GW+ gross contracted | Over $140B total contracted value | $3.9B Series F at $30.9B post-money (2026-09-17) |
| Together AI, Fireworks AI, Baseten | None found | Not disclosed | Not disclosed | Not disclosed |

Per-field status counts are in `data/derived/w5-provider-profiles-summary.json`.

**What this shows.**
- **Two of the seven have a sourced edge to Anthropic.** Lambda's is filed. CoreWeave's is announced by CoreWeave alone, about six months before the S-1.
- **The infrastructure providers disclose scale and financing, but no one discloses utilization.** That is the field the stress chapter most needs (P09, FR-14).
- **The three managed-inference platforms disclose none of the capacity or money fields** in the pages captured. Their one observable trait is hosting the open candidates: Together AI lists 7 of 7, and Fireworks AI and Baseten 5 of 7. Among the infrastructure providers, Nebius lists 4, and CoreWeave 1 through its W&B Inference group. Hosting is the commercial clock's substitution channel (T8).
- **Where both are given, contracted capacity runs well ahead of active capacity:** CoreWeave 4.6+ against 1.7+ GW, Crusoe 6+ against 1+ GW. Delivery, not signing, is when revenue and obligations start. The S-1's "fees only as capacity is delivered and accepted" clause for Lambda (CL-023) is the same point from the buyer's side.

<a id="w5-edges"></a>
## 3. Edges: filings against announcements

The W1 name search found Lambda, Nscale and Fluidstack in Anthropic's filings and none of the other six candidates (CL-023). CoreWeave's 2026-04-10 release announces an agreement with Anthropic, but the later S-1 and its amendments do not name CoreWeave. Possible reasons, which the evidence cannot separate:
- the agreement is below the issuer's naming threshold;
- it sits inside a cloud provider's or partner's arrangement;
- it is described without the counterparty's name.

The project records the edge as **company-announced, not filed**. It does not add CoreWeave to any Anthropic commitment figure.

Nebius's Q3 2026 release and letter name Microsoft as a capacity customer and do not name Anthropic. A secondary page lists Anthropic among Nebius's 2025 customers. That is kept as an unverified lead to check against the 20-F.

<a id="w5-gaps"></a>
## 4. Gaps and what would close them

| Gap | Closes with |
| --- | --- |
| CoreWeave revenue, capex, backlog and debt | 10-K for 2025 and the latest 10-Q ([R4](DATA-REQUESTS.md#r4-provider-filings)) |
| Nebius's 2025 customers, and active capacity | 20-F for 2025 ([R4](DATA-REQUESTS.md#r4-provider-filings)) |
| Lambda, Crusoe, Together AI, Fireworks AI, Baseten financials | No public filings found. Private-company figures would need the companies' own disclosure; press reports would enter only as leads |
| Utilization, for all seven | Not disclosed anywhere captured. Treated as unknown in P09's stress boundaries, never imputed |
| Which sites serve Anthropic | Not linked in any captured source; the W6 location tranche (T-017) records this |

<a id="w5-issues"></a>
## 5. Issues raised for the author

1. **Company-announced edges.** Should a provider's announcement of an Anthropic agreement count as a sourced edge in F05 when the filing is silent? This pass shows it, labelled, but outside any commitment total.
2. **Secondary leads.** Is keeping a Wikipedia statement as an unverified lead acceptable, or should leads be dropped until a primary source is found?
