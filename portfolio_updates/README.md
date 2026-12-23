# Portfolio Updates (`portfolio_updates/`)

Drop your updated Excel NAV file here or edit `positions.json` right in GitHub.
GitHub Actions (`Update quant portfolio`) automatically rebuilds `assets/js/portfolio_data.js`
and redeploys `jayandanna.com` within ~1 minute.

## 1. Updating the Returns Plot & Performance Stats (Excel Upload)
- Upload an Excel workbook named **`nav_returns.xlsx`** (or any `.xlsx` file) into this folder:
  - Click **Add file → Upload files** → drag & drop `nav_returns.xlsx` → **Commit changes** to `main`.
- **Expected columns** (on sheet `NAV` or the first sheet):
  - `Date` (`YYYY-MM-DD` or standard Excel date)
  - `Portfolio_NAV` (NAV level starting at 100, e.g. `374.63`, `381.20` — daily returns column also auto-detected)
  - `SPY_NAV` *(optional)* — if omitted or left blank on new dates, GitHub Actions automatically fetches `SPY` adjusted closes and chain-links them.
- You can upload **either** the full 2017–latest history **or** a small Excel containing only new recent dates (it merges automatically onto `nav_returns.csv`).

## 2. Manually Updating Rebalanced Positions (`positions.json`)
- Open **`positions.json`** → click the pencil (**Edit this file**) icon.
- Update `"as_of"`, `"regime"` (`label_en` / `label_zh`), or any row inside `"holdings"`:
  - `"sleeve"`: `"core"` (Macro Core) or `"equity"` (Equity Satellite)
  - `"symbol"`, `"name"`, `"entry"` (`YYYY-MM-DD`), `"weight_pct"`, `"ret_entry_pct"`
- Click **Commit changes…** to `main`. Core and Equity sleeve totals are summed automatically.
