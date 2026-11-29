# eGRID2023 revision 2 summary tables — pinned extract (SRC-047)

- **Publisher:** US Environmental Protection Agency, Emissions & Generation Resource Integrated Database (eGRID). This is US government work.
- **Edition:** eGRID2023 revision 2, released 2025-06-12 (`egrid2023_release_notes.txt`). EPA's summary-data page listed it as current when captured on 2026-11-29.
- **Files:**
  - `summary_tables_rev2.xlsx`: EPA's workbook, committed unchanged and pinned by SHA-256 in `MANIFEST.csv` and in `tools/extract-egrid-summary.mjs`.
  - `egrid2023_release_notes.txt`: EPA's release notes, committed unchanged.
  - `subregion-rates.csv`: Table 1. For each of 27 subregions and the US, annual total output CO₂ and CO₂e rates and the non-baseload CO₂ rate, in lb/MWh.
  - `state-rates.csv`: Table 3. For each state, DC, Puerto Rico and the US, annual total output CO₂ and CO₂e rates, in lb/MWh.
- **Retrieved:** the `capture-web` workflow, run [46226647405](https://github.com/Ethical-Tech-CoLab/frontier-half-life/actions/runs/46226647405), from `https://www.epa.gov/system/files/documents/2025-06/summary_tables_rev2.xlsx`.
- **Extraction:** `node tools/extract-egrid-summary.mjs` reads the workbook with a minimal ZIP/XML reader and checks its hash and table layout. `--check` verifies the CSVs are current.
- **Boundaries (EPA FAQ, SRC-012):**
  - Output rates are annual emissions divided by annual generation in the area.
  - State rates are generation-based, so imports and exports are not reflected.
  - Non-baseload rates are EPA's proxy for the generation displaced by efficiency. They are not an hourly marginal rate or a long-run response to new load.
- **Use:** W6 factor sensitivity ([note §3](../../../research/W6-LOCATION-COVERAGE.md#w6-factors)); `data/derived/w6-state-factors.csv`; CL-071.
