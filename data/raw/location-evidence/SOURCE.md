# Location and sector evidence — captured pages (SRC-007, SRC-046, SRC-047)

- **Why:** W6 location coverage (T-017). The task is to find where Anthropic's capacity is, as far as the evidence says, and which sector boundaries frame it.
- **Retrieved:** 2026-11-29 by the `capture-web` workflow. The build sandbox cannot resolve these sites. Runs:
  - [46226480661](https://github.com/Ethical-Tech-CoLab/frontier-half-life/actions/runs/46226480661);
  - [46226647405](https://github.com/Ethical-Tech-CoLab/frontier-half-life/actions/runs/46226647405);
  - [46227067186](https://github.com/Ethical-Tech-CoLab/frontier-half-life/actions/runs/46227067186).
- **Files:**
  - `captures.csv`: 14 pages with URL, HTTP status, capture time, run and SHA-256. Three are failed attempts (two IEA, one Science; 403), and one is the OSTI search.
  - The extracted facts are in [`data/extracted/w6-location-register.csv`](../../extracted/w6-location-register.csv) and [`data/extracted/w6-sector-boundaries.csv`](../../extracted/w6-sector-boundaries.csv).
  - Each quote was checked against the captured text: `pdftotext` for the LBNL PDF, DOM text for pages.
  - Publication dates come from each page's `datePublished` metadata.
- **Not kept:** page copies, including the LBNL PDF (82 pages, SHA-256 `0f49a9f9…6c383d9e43`). The eGRID workbook is public-domain US government work and is committed separately ([egrid-2023](../egrid-2023/SOURCE.md)).
- **Access failures:**
  - IEA's *Energy and AI* pages returned 403 (SRC-008 stays indexed-only).
  - The Science article by Masanet et al. returned 403. An OSTI search was captured but no open copy was confirmed (SRC-009).
- **Use:** [W6 note](../../../research/W6-LOCATION-COVERAGE.md); F06 `impacts.html`; CL-070 to CL-072.
