# LiteLLM model price registry — weekly extracts

- **Source:** https://github.com/BerriAI/litellm, file `model_prices_and_context_window.json`. For each date, the last commit touching the file by 23:59 UTC; commits and full-file SHA-256 are listed in `MANIFEST.csv`.
- **Retrieved:** 2026-11-28 by `tools/fetch-litellm-prices.mjs` (43 weekly dates, 2026-02-07 to 2026-11-28).
- **Kept:** entries whose key matches a Phase 2 open candidate in `tools/evaluate-commercial-availability.mjs` (`MODELS`), with fields `litellm_provider`, `mode`, `input_cost_per_token`, `output_cost_per_token`, `max_input_tokens`, `max_tokens`. Values are copied unchanged.
- **Licence:** the file is MIT-licensed (the repository's licence covers everything outside `litellm/enterprise/`).
- **What it is:** a community-maintained registry of provider model IDs, list prices and context windows, used by a widely deployed client library. It is a proxy for public availability and list prices, not the providers' own pages; a listing date is an upper bound on when a provider began offering a model.
