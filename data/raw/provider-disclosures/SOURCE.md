# Provider disclosures — captured pages (SRC-041 to SRC-045)

- **Why:** W5 provider profiles (T-016). The plan asks for official disclosures from the seven research candidates.
- **Retrieved:** 2026-11-29 by the `capture-web` GitHub Actions workflow (`tools/capture-web.mjs`). The build sandbox cannot resolve these sites. Runs:
  - [46226375182](https://github.com/Ethical-Tech-CoLab/frontier-half-life/actions/runs/46226375182): EDGAR probe;
  - [46226448938](https://github.com/Ethical-Tech-CoLab/frontier-half-life/actions/runs/46226448938);
  - [46226584757](https://github.com/Ethical-Tech-CoLab/frontier-half-life/actions/runs/46226584757);
  - [46226833215](https://github.com/Ethical-Tech-CoLab/frontier-half-life/actions/runs/46226833215).

  Artifacts are kept for 30 days.
- **Files:**
  - `captures.csv` lists the 22 pages used: purpose, URL, final URL, HTTP status, capture time, run and SHA-256 of the raw response. Three of them are failed access attempts (403).
  - The facts are in [`data/extracted/w5-provider-profiles.csv`](../../extracted/w5-provider-profiles.csv). Each value carries a short verbatim evidence quote, checked against the captured text: the DOM text for HTML, `pdftotext` for PDF.
- **Not kept:** page copies. Releases and pages are the companies' content, so only factual fields with attribution and hashes are committed.
- **Access failures:**
  - `data.sec.gov` returned 403 to the workflow's User-Agent (SEC requires a declared contact).
  - `investors.coreweave.com` also returned 403.

  Filing text is requested in [DATA-REQUESTS R4](../../../research/DATA-REQUESTS.md#r4-provider-filings).
- **Search:** DuckDuckGo's HTML endpoint returned a bot challenge, and Wikipedia has no articles for Lambda, Crusoe, Together AI, Fireworks AI or Baseten. One secondary page, Wikipedia's Nebius article, is kept as an unverified lead only.
- **Use:** [W5 note](../../../research/W5-PROVIDER-PROFILES.md); F05 `providers.html#provider-candidates`; CL-067 to CL-069.
