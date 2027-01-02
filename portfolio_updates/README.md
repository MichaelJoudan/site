# Portfolio Updates (`portfolio_updates/`)

This folder stores the public input files used by `tools/update_portfolio.py` and GitHub Actions to keep the **Quant Portfolio** tab on `jayandanna.com` up to date.

## Files

- **`positions.json`** — Current look-through holdings, entry dates, aggregate weights (summing to `100.00%`), since-entry returns, and active status labels (`regime` for the macro core and optional `btc_regime` for the Bitcoin sleeve).
  - Valid `"sleeve"` values:
    - `"core"` — Adaptive macro core ETF holding(s)
    - `"equity"` — Systematic US equity satellite holdings
    - `"btc"` — Systematic Bitcoin sleeve holding(s) (spot Bitcoin ETF when invested, or short-term Treasury ETF when in defensive cash)
- **`nav_returns.xlsx` or `nav_returns.csv`** *(optional)* — End-of-day portfolio NAV and S&P 500 Total Return (`SPY_NAV`) time series. If omitted, `tools/update_portfolio.py` performs a positions-only update that preserves the existing historical return series, KPIs, and yearly breakdown in `assets/js/portfolio_data.js`.

## Updating the Site

1. Update `positions.json` (and optionally `nav_returns.xlsx` or `nav_returns.csv`) and commit to `main`.
2. GitHub Actions runs `python3 tools/update_portfolio.py`, which validates strict JSON formatting, aggregates `"core"`, `"equity"`, and `"btc"` sleeve weights, and regenerates `assets/js/portfolio_data.js` automatically.
3. Only public ticker symbols, aggregate weights, and historical return series are stored here — zero proprietary alpha formulas or signal calibrations.
