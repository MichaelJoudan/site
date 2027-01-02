#!/usr/bin/env python3
"""
tools/update_portfolio.py — Rebuild assets/js/portfolio_data.js from:
  1. portfolio_updates/nav_returns.xlsx (or any uploaded .xlsx in portfolio_updates/)
     with automatic fallback/base-history merge from portfolio_updates/nav_returns.csv
  2. portfolio_updates/positions.json (current holdings, sleeve split, active regime)

Works with Python 3 standard library only (includes a built-in .xlsx XML reader)
and uses openpyxl automatically when installed.

Usage:
  python3 tools/update_portfolio.py
  python3 tools/update_portfolio.py --export-xlsx path/to/website_nav_returns.xlsx
"""
from __future__ import annotations

import argparse
import csv
import datetime as dt
import json
import math
import os
import re
import sys
import urllib.request
import xml.etree.ElementTree as ET
import zipfile
from pathlib import Path
from typing import Any

REPO_ROOT = Path(__file__).resolve().parent.parent
DEFAULT_UPDATES_DIR = REPO_ROOT / "portfolio_updates"
DEFAULT_OUT_JS = REPO_ROOT / "assets" / "js" / "portfolio_data.js"
RF_ANNUAL = 0.025  # 2.50% annual cash/T-bill hurdle matching historical SHV average


# ---------------------------------------------------------------------------
# Date & numeric parsing helpers
# ---------------------------------------------------------------------------
def parse_date(val: Any) -> str | None:
    if val is None:
        return None
    if isinstance(val, dt.datetime):
        return val.date().isoformat()
    if isinstance(val, dt.date):
        return val.isoformat()
    if isinstance(val, (int, float)) and not isinstance(val, bool):
        if 25000 <= val <= 80000:
            # Excel 1900 date serial (day 0 = 1899-12-30)
            return (dt.date(1899, 12, 30) + dt.timedelta(days=int(round(val)))).isoformat()
        return None
    s = str(val).strip()
    if not s:
        return None
    # Numeric serial stored as string
    if re.fullmatch(r"\d+(\.\d+)?", s):
        num = float(s)
        if 25000 <= num <= 80000:
            return (dt.date(1899, 12, 30) + dt.timedelta(days=int(round(num)))).isoformat()
    for fmt in (
        "%Y-%m-%d",
        "%Y/%m/%d",
        "%m/%d/%Y",
        "%d/%m/%Y",
        "%d-%b-%Y",
        "%d %b %Y",
        "%b %d, %Y",
        "%Y%m%d",
    ):
        try:
            return dt.datetime.strptime(s[:20], fmt).date().isoformat()
        except ValueError:
            pass
    m = re.match(r"^(\d{4}-\d{2}-\d{2})", s)
    if m:
        return m.group(1)
    return None


def parse_float(val: Any) -> tuple[float | None, bool]:
    """Returns (number, was_percent_string)."""
    if val is None or isinstance(val, bool):
        return None, False
    if isinstance(val, (int, float)):
        if math.isnan(val) or math.isinf(val):
            return None, False
        return float(val), False
    s = str(val).strip()
    if not s or s.lower() in {"na", "n/a", "nan", "null", "-", "—"}:
        return None, False
    is_pct = s.endswith("%")
    s_clean = s.rstrip("%").replace(",", "").replace("$", "").strip()
    try:
        v = float(s_clean)
        if math.isnan(v) or math.isinf(v):
            return None, False
        return (v / 100.0 if is_pct else v), is_pct
    except ValueError:
        return None, False


# ---------------------------------------------------------------------------
# Pure-stdlib + optional openpyxl XLSX reader
# ---------------------------------------------------------------------------
def _col_letters_to_idx(col: str) -> int:
    idx = 0
    for ch in col:
        if "A" <= ch <= "Z":
            idx = idx * 26 + (ord(ch) - ord("A") + 1)
    return idx - 1


def read_xlsx_rows(path: Path) -> list[list[Any]]:
    """Read the NAV sheet (or first sheet) from an .xlsx workbook."""
    try:
        import openpyxl  # type: ignore

        wb = openpyxl.load_workbook(path, data_only=True, read_only=True)
        chosen = None
        for name in wb.sheetnames:
            if name.strip().lower() in {"nav", "returns", "nav_returns", "performance", "data"}:
                chosen = wb[name]
                break
        if chosen is None:
            chosen = wb[wb.sheetnames[0]]
        rows = [list(r) for r in chosen.iter_rows(values_only=True)]
        wb.close()
        return rows
    except ImportError:
        pass

    # Pure standard-library fallback (.xlsx is a ZIP archive of XML sheets)
    ns_main = "http://schemas.openxmlformats.org/spreadsheetml/2006/main"
    ns_rel = "http://schemas.openxmlformats.org/officeDocument/2006/relationships"
    with zipfile.ZipFile(path, "r") as zf:
        shared: list[str] = []
        if "xl/sharedStrings.xml" in zf.namelist():
            root = ET.fromstring(zf.read("xl/sharedStrings.xml"))
            for si in root.findall(f"{{{ns_main}}}si"):
                parts = [t.text or "" for t in si.iter(f"{{{ns_main}}}t")]
                shared.append("".join(parts))

        # Locate preferred worksheet target
        sheet_target = "xl/worksheets/sheet1.xml"
        if "xl/workbook.xml" in zf.namelist() and "xl/_rels/workbook.xml.rels" in zf.namelist():
            wb_root = ET.fromstring(zf.read("xl/workbook.xml"))
            rels_root = ET.fromstring(zf.read("xl/_rels/workbook.xml.rels"))
            rid_to_target = {
                rel.attrib["Id"]: rel.attrib["Target"].lstrip("/")
                for rel in rels_root
                if "Id" in rel.attrib and "Target" in rel.attrib
            }
            sheets = wb_root.findall(f".//{{{ns_main}}}sheet")
            pick_rid = None
            for sh in sheets:
                nm = sh.attrib.get("name", "").strip().lower()
                if nm in {"nav", "returns", "nav_returns", "performance", "data"}:
                    pick_rid = sh.attrib.get(f"{{{ns_rel}}}id")
                    break
            if pick_rid is None and sheets:
                pick_rid = sheets[0].attrib.get(f"{{{ns_rel}}}id")
            if pick_rid and pick_rid in rid_to_target:
                tgt = rid_to_target[pick_rid]
                sheet_target = tgt if tgt.startswith("xl/") else f"xl/{tgt}"

        s_root = ET.fromstring(zf.read(sheet_target))
        rows_out: list[list[Any]] = []
        for row_el in s_root.findall(f".//{{{ns_main}}}sheetData/{{{ns_main}}}row"):
            cells: dict[int, Any] = {}
            max_c = -1
            for c_el in row_el.findall(f"{{{ns_main}}}c"):
                ref = c_el.attrib.get("r", "")
                m = re.match(r"^([A-Z]+)", ref)
                c_idx = _col_letters_to_idx(m.group(1)) if m else (max_c + 1)
                max_c = max(max_c, c_idx)
                ctype = c_el.attrib.get("t", "")
                if ctype == "inlineStr":
                    val: Any = "".join(t.text or "" for t in c_el.iter(f"{{{ns_main}}}t"))
                else:
                    v_el = c_el.find(f"{{{ns_main}}}v")
                    raw = v_el.text if v_el is not None else None
                    if raw is None:
                        val = None
                    elif ctype == "s":
                        val = shared[int(raw)] if int(raw) < len(shared) else raw
                    elif ctype == "str":
                        val = raw
                    elif ctype == "b":
                        val = raw == "1"
                    else:
                        try:
                            val = float(raw)
                        except ValueError:
                            val = raw
                cells[c_idx] = val
            if max_c >= 0:
                rows_out.append([cells.get(i) for i in range(max_c + 1)])
        return rows_out


def read_csv_rows(path: Path) -> list[list[Any]]:
    with path.open("r", encoding="utf-8-sig", newline="") as f:
        return [row for row in csv.reader(f) if any(cell.strip() for cell in row)]


# ---------------------------------------------------------------------------
# Parse tabular NAV or Daily Return series
# ---------------------------------------------------------------------------
def _norm_header(h: Any) -> str:
    return re.sub(r"[^a-z0-9]+", "_", str(h or "").strip().lower()).strip("_")


def parse_nav_table(rows: list[list[Any]], source_name: str) -> dict[str, tuple[float | None, float | None]]:
    """
    Parses rows into {iso_date: (portfolio_nav, spy_nav)}.
    Supports NAV levels OR daily returns (auto-detected from column names / scale).
    """
    if not rows:
        raise ValueError(f"{source_name} is empty.")

    # Find header row (first row with >=2 non-empty cells containing a date-like header)
    header_idx = 0
    for idx, r in enumerate(rows[:10]):
        norms = [_norm_header(c) for c in r]
        if any(n in {"date", "as_of", "as_of_date", "trading_date", "day", "time"} for n in norms):
            header_idx = idx
            break

    headers = [_norm_header(c) for c in rows[header_idx]]
    data_rows = rows[header_idx + 1 :]

    date_col = None
    port_col = None
    spy_col = None

    for i, h in enumerate(headers):
        if date_col is None and h in {"date", "as_of", "as_of_date", "trading_date", "day", "time"}:
            date_col = i
        elif port_col is None and (
            h in {"portfolio_nav", "nav", "portfolio", "strategy_nav", "strategy", "port_nav", "equity_curve", "portfolio_return", "daily_return", "return", "port_ret"}
            or ("port" in h and ("nav" in h or "ret" in h or "val" in h))
            or ("strat" in h and ("nav" in h or "ret" in h))
        ):
            port_col = i
        elif spy_col is None and (
            h in {"spy_nav", "spy", "benchmark_nav", "benchmark", "sp500_nav", "sp500", "s_p_500", "spy_return", "spy_ret", "benchmark_return"}
            or "spy" in h
            or "sp500" in h
            or "bench" in h
        ):
            spy_col = i

    if date_col is None:
        date_col = 0
    if port_col is None:
        port_col = 1 if len(headers) > 1 else None
    if port_col is None:
        raise ValueError(f"{source_name}: could not find Portfolio NAV / Return column in headers {headers}")

    port_hdr = headers[port_col] if port_col < len(headers) else ""
    spy_hdr = headers[spy_col] if (spy_col is not None and spy_col < len(headers)) else ""

    raw_items: list[tuple[str, float, bool, float | None, bool]] = []
    for r in data_rows:
        if date_col >= len(r):
            continue
        iso = parse_date(r[date_col])
        if not iso:
            continue
        pv, p_is_pct = parse_float(r[port_col] if port_col < len(r) else None)
        if pv is None:
            continue
        sv, s_is_pct = (None, False)
        if spy_col is not None and spy_col < len(r):
            sv, s_is_pct = parse_float(r[spy_col])
        raw_items.append((iso, pv, p_is_pct, sv, s_is_pct))

    if not raw_items:
        raise ValueError(f"{source_name}: no valid date + numeric NAV/return rows found.")

    raw_items.sort(key=lambda x: x[0])

    # Detect whether portfolio column is daily returns vs NAV level
    p_vals = [x[1] for x in raw_items]
    p_med = sorted(abs(v) for v in p_vals)[len(p_vals) // 2]
    port_is_ret = (
        any(k in port_hdr for k in ("ret", "chg", "pct"))
        or all(x[2] for x in raw_items[:5])
        or (p_med < 0.25 and min(p_vals) < 0)
    )

    s_vals = [x[3] for x in raw_items if x[3] is not None]
    spy_is_ret = False
    if s_vals:
        s_med = sorted(abs(v) for v in s_vals)[len(s_vals) // 2]
        spy_is_ret = (
            any(k in spy_hdr for k in ("ret", "chg", "pct"))
            or (s_med < 0.25 and min(s_vals) < 0)
        )

    out: dict[str, tuple[float | None, float | None]] = {}
    if port_is_ret:
        nav_p = 100.0
        nav_s = 100.0
        for iso, pv, _, sv, _ in raw_items:
            nav_p *= 1.0 + pv
            if sv is not None:
                nav_s = (nav_s * (1.0 + sv)) if spy_is_ret else sv
            out[iso] = (nav_p, nav_s if sv is not None else None)
    else:
        for iso, pv, _, sv, _ in raw_items:
            if sv is not None and spy_is_ret:
                sv = None  # handled below if mixed
            out[iso] = (pv, sv)
    return out


# ---------------------------------------------------------------------------
# Optional automatic SPY backfill for newly uploaded dates missing SPY_NAV
# ---------------------------------------------------------------------------
def fetch_yahoo_spy_adjclose(start_iso: str, end_iso: str) -> dict[str, float]:
    """Fetch SPY adjusted closes from Yahoo Finance chart API (stdlib only)."""
    try:
        d0 = dt.date.fromisoformat(start_iso) - dt.timedelta(days=10)
        d1 = dt.date.fromisoformat(end_iso) + dt.timedelta(days=5)
        p1 = int(dt.datetime(d0.year, d0.month, d0.day, tzinfo=dt.timezone.utc).timestamp())
        p2 = int(dt.datetime(d1.year, d1.month, d1.day, tzinfo=dt.timezone.utc).timestamp())
        url = (
            f"https://query1.finance.yahoo.com/v8/finance/chart/SPY"
            f"?period1={p1}&period2={p2}&interval=1d&events=div%2Csplits"
        )
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(req, timeout=12) as resp:
            payload = json.loads(resp.read().decode("utf-8"))
        res = payload["chart"]["result"][0]
        ts = res.get("timestamp") or []
        adj = res["indicators"].get("adjclose", [{}])[0].get("adjclose")
        closes = adj or res["indicators"]["quote"][0].get("close") or []
        out: dict[str, float] = {}
        for t_sec, val in zip(ts, closes):
            if val is None:
                continue
            d_str = dt.datetime.fromtimestamp(t_sec, tz=dt.timezone.utc).date().isoformat()
            out[d_str] = float(val)
        return out
    except Exception as exc:
        print(f"[warn] SPY auto-backfill skipped ({exc}); using last known SPY_NAV.", file=sys.stderr)
        return {}


def fill_missing_spy(dates: list[str], spy_navs: list[float | None]) -> list[float]:
    missing_idx = [i for i, v in enumerate(spy_navs) if v is None]
    if not missing_idx:
        return [float(v) for v in spy_navs]  # type: ignore[arg-type]

    first_missing = missing_idx[0]
    anchor_idx = first_missing - 1
    while anchor_idx >= 0 and spy_navs[anchor_idx] is None:
        anchor_idx -= 1

    yahoo = fetch_yahoo_spy_adjclose(
        dates[max(0, anchor_idx)],
        dates[missing_idx[-1]],
    )

    filled = list(spy_navs)
    # Find nearest prior Yahoo close for anchor date
    def _nearest_yahoo(iso: str) -> float | None:
        if iso in yahoo:
            return yahoo[iso]
        prior = [d for d in yahoo if d <= iso]
        return yahoo[max(prior)] if prior else None

    for i in range(len(filled)):
        if filled[i] is not None:
            continue
        prev_val = filled[i - 1] if i > 0 and filled[i - 1] is not None else 100.0
        if i > 0 and yahoo:
            c_prev = _nearest_yahoo(dates[i - 1])
            c_cur = _nearest_yahoo(dates[i])
            if c_prev and c_cur and c_prev > 0:
                filled[i] = prev_val * (c_cur / c_prev)
                continue
        filled[i] = prev_val
    return [float(v) for v in filled]  # type: ignore[arg-type]


# ---------------------------------------------------------------------------
# Metrics, yearly breakdown, and thinned chart series
# ---------------------------------------------------------------------------
def compute_metrics(navs: list[float], dates: list[str] | None = None, rf_annual: float = RF_ANNUAL) -> dict[str, float]:
    n_obs = len(navs) - 1
    if n_obs < 2:
        raise ValueError("Need at least 3 NAV observations to compute portfolio metrics.")

    # Auto-detect daily (~252/yr) vs thinned/weekly cadence
    ann_factor = 252.0
    if dates and len(dates) == len(navs):
        d0 = dt.date.fromisoformat(dates[0])
        d1 = dt.date.fromisoformat(dates[-1])
        cal_days = max(1, (d1 - d0).days)
        avg_gap = cal_days / n_obs
        if avg_gap > 2.5:
            ann_factor = 365.25 / avg_gap

    rets = [(navs[i] / navs[i - 1]) - 1.0 for i in range(1, len(navs))]
    rf_p = rf_annual / ann_factor
    ex = [r - rf_p for r in rets]
    mean_ex = sum(ex) / len(ex)
    mean_r = sum(rets) / len(rets)
    var_r = sum((r - mean_r) ** 2 for r in rets) / (len(rets) - 1)
    var_ex = sum((e - mean_ex) ** 2 for e in ex) / (len(ex) - 1)
    ann_vol = math.sqrt(var_r) * math.sqrt(ann_factor)
    sharpe = (mean_ex / math.sqrt(var_ex)) * math.sqrt(ann_factor) if var_ex > 0 else 0.0

    dn_sq = [min(e, 0.0) ** 2 for e in ex]
    dn_rms = math.sqrt(sum(dn_sq) / len(dn_sq)) * math.sqrt(ann_factor)
    sortino = (mean_ex * ann_factor) / dn_rms if dn_rms > 0 else 0.0

    total_ret = (navs[-1] / navs[0]) - 1.0
    cagr = (navs[-1] / navs[0]) ** (ann_factor / n_obs) - 1.0

    peak = navs[0]
    max_dd = 0.0
    for v in navs:
        if v > peak:
            peak = v
        dd = (v / peak) - 1.0
        if dd < max_dd:
            max_dd = dd

    calmar = cagr / abs(max_dd) if max_dd < 0 else 0.0
    return {
        "total_return_pct": round(total_ret * 100.0, 2),
        "cagr_pct": round(cagr * 100.0, 2),
        "ann_vol_pct": round(ann_vol * 100.0, 2),
        "sharpe": round(sharpe, 2),
        "sortino": round(sortino, 2),
        "max_dd_pct": round(max_dd * 100.0, 2),
        "calmar": round(calmar, 2),
        "final_nav": round(navs[-1], 2),
    }


def compute_yearly(dates: list[str], p_navs: list[float], s_navs: list[float]) -> list[dict[str, Any]]:
    # Day 0 is the inception anchor (e.g. 2017-08-31 = 100.0); trading returns begin at index 1
    by_year: dict[int, list[int]] = {}
    for i in range(1, len(dates)):
        yr = int(dates[i][:4])
        by_year.setdefault(yr, []).append(i)

    years = sorted(by_year.keys())
    last_date = dates[-1]
    last_year = int(last_date[:4])
    last_md = last_date[5:]

    rows: list[dict[str, Any]] = []
    for idx_y, yr in enumerate(years):
        idxs = by_year[yr]
        prev_i = idxs[0] - 1
        end_i = idxs[-1]
        p_ret = (p_navs[end_i] / p_navs[prev_i] - 1.0) * 100.0
        s_ret = (s_navs[end_i] / s_navs[prev_i] - 1.0) * 100.0

        # Intra-year daily returns & drawdown
        d_rets = [(p_navs[i] / p_navs[i - 1]) - 1.0 for i in idxs]
        if len(d_rets) > 1:
            mu = sum(d_rets) / len(d_rets)
            vol = math.sqrt(sum((r - mu) ** 2 for r in d_rets) / (len(d_rets) - 1)) * math.sqrt(252.0) * 100.0
        else:
            vol = 0.0

        pk = p_navs[prev_i]
        mdd = 0.0
        for i in idxs:
            if p_navs[i] > pk:
                pk = p_navs[i]
            dd = (p_navs[i] / pk - 1.0) * 100.0
            if dd < mdd:
                mdd = dd

        if idx_y == 0 and dates[idxs[0]][5:] > "01-15":
            lbl = f"{yr}*"
        elif yr == last_year and last_md < "12-28":
            lbl = f"{yr} YTD"
        else:
            lbl = str(yr)

        rows.append(
            {
                "year": yr,
                "label": lbl,
                "days": len(idxs),
                "port_pct": round(p_ret, 2),
                "spy_pct": round(s_ret, 2),
                "spread_pct": round(p_ret - s_ret, 2),
                "max_dd_pct": round(mdd, 2),
                "vol_pct": round(vol, 2),
            }
        )
    return rows


def build_thinned_series(dates: list[str], p_navs: list[float], s_navs: list[float]) -> list[list[Any]]:
    """Keep inception, first day, every Friday, every month-end, and latest date."""
    out: list[list[Any]] = []
    peak = p_navs[0]
    n = len(dates)
    for i in range(n):
        if p_navs[i] > peak:
            peak = p_navs[i]
        dd = (p_navs[i] / peak - 1.0) * 100.0
        d_obj = dt.date.fromisoformat(dates[i])
        is_first = i in (0, 1)
        is_last = i == n - 1
        is_fri = d_obj.weekday() == 4
        is_me = (i < n - 1) and (dates[i][:7] != dates[i + 1][:7])
        if is_first or is_last or is_fri or is_me:
            out.append([dates[i], round(p_navs[i], 2), round(s_navs[i], 2), round(dd, 2)])
    return out


# ---------------------------------------------------------------------------
# Export clean formatted Excel template (optional, uses openpyxl)
# ---------------------------------------------------------------------------
def export_xlsx_template(path: Path, dates: list[str], p_navs: list[float], s_navs: list[float]) -> None:
    import openpyxl  # type: ignore
    from openpyxl.styles import Alignment, Font, PatternFill  # type: ignore

    wb = openpyxl.Workbook()
    ws = wb.active
    ws.title = "NAV"

    headers = ["Date", "Portfolio_NAV", "SPY_NAV"]
    ws.append(headers)
    hdr_fill = PatternFill("solid", fgColor="0B63E5")
    hdr_font = Font(name="Calibri", size=11, bold=True, color="FFFFFF")
    for col_i in range(1, 4):
        cell = ws.cell(row=1, column=col_i)
        cell.fill = hdr_fill
        cell.font = hdr_font
        cell.alignment = Alignment(horizontal="center")

    for d_str, pn, sn in zip(dates, p_navs, s_navs):
        ws.append([d_str, round(pn, 4), round(sn, 4)])

    ws.freeze_panes = "A2"
    ws.column_dimensions["A"].width = 14
    ws.column_dimensions["B"].width = 16
    ws.column_dimensions["C"].width = 14
    for r_i in range(2, len(dates) + 2):
        ws.cell(row=r_i, column=2).number_format = "0.0000"
        ws.cell(row=r_i, column=3).number_format = "0.0000"

    ws2 = wb.create_sheet("How_To_Update")
    notes = [
        ("How to update the Returns Plot on jayandanna.com", ""),
        ("Step 1", "Open the 'NAV' tab and append your latest Date and Portfolio_NAV rows at the bottom (SPY_NAV is optional — if left blank, GitHub Actions auto-fetches SPY)."),
        ("Step 2", "Save this workbook as nav_returns.xlsx."),
        ("Step 3", "Go to github.com/MichaelJoudan/site -> open folder 'portfolio_updates' -> click 'Add file' -> 'Upload files'."),
        ("Step 4", "Drag and drop nav_returns.xlsx -> click 'Commit changes' to main."),
        ("Step 5", "Wait ~1 minute: GitHub Actions rebuilds assets/js/portfolio_data.js automatically and jayandanna.com updates live."),
        ("Tip", "You can upload EITHER the full workbook (2017–latest) OR a small Excel with only new recent dates — the script merges new dates onto the existing history automatically."),
    ]
    for row in notes:
        ws2.append(list(row))
    ws2["A1"].font = Font(name="Calibri", size=13, bold=True, color="0B63E5")
    ws2.column_dimensions["A"].width = 14
    ws2.column_dimensions["B"].width = 110

    path.parent.mkdir(parents=True, exist_ok=True)
    wb.save(path)


# ---------------------------------------------------------------------------
# Main build pipeline
# ---------------------------------------------------------------------------
def discover_xlsx(updates_dir: Path) -> Path | None:
    preferred = updates_dir / "nav_returns.xlsx"
    if preferred.exists():
        return preferred
    cands = sorted(
        [p for p in updates_dir.glob("*.xlsx") if not p.name.startswith("~$")],
        key=lambda p: p.stat().st_mtime,
        reverse=True,
    )
    return cands[0] if cands else None


def load_merged_nav(
    updates_dir: Path,
    explicit_input: Path | None = None,
    existing_js: dict[str, Any] | None = None,
) -> tuple[list[str], list[float], list[float], str]:
    base_csv = updates_dir / "nav_returns.csv"
    base_map: dict[str, tuple[float | None, float | None]] = {}
    base_label = base_csv.name
    if base_csv.exists():
        base_map = parse_nav_table(read_csv_rows(base_csv), base_csv.name)
    elif existing_js and existing_js.get("series"):
        base_map = {str(pt[0]): (float(pt[1]), float(pt[2])) for pt in existing_js["series"]}
        base_label = "portfolio_data.js(base)"

    src_path = explicit_input or discover_xlsx(updates_dir)
    src_desc = base_label

    if src_path is not None and src_path.exists():
        if src_path.suffix.lower() in {".xlsx", ".xlsm"}:
            up_map = parse_nav_table(read_xlsx_rows(src_path), src_path.name)
        else:
            up_map = parse_nav_table(read_csv_rows(src_path), src_path.name)
        up_dates = sorted(up_map.keys())
        src_desc = src_path.name

        # If uploaded Excel starts after inception, merge onto base history cleanly
        if base_map and up_dates[0] > "2017-09-15":
            merged = dict(base_map)
            for d, pair in up_map.items():
                old_p, old_s = merged.get(d, (None, None))
                merged[d] = (pair[0] if pair[0] is not None else old_p, pair[1] if pair[1] is not None else old_s)
            src_desc = f"{base_label} + {src_path.name}"
        else:
            merged = up_map
    elif base_map:
        merged = base_map
    else:
        raise FileNotFoundError(f"No nav_returns.xlsx or nav_returns.csv found in {updates_dir}")

    dates = sorted(merged.keys())
    p_raw = [merged[d][0] for d in dates]
    s_raw = [merged[d][1] for d in dates]

    # Ensure starting NAV is positive and normalize to 100.0 at inception
    p_clean = [float(v) for v in p_raw if v is not None]
    if len(p_clean) != len(dates) or p_clean[0] <= 0:
        raise ValueError("Portfolio NAV contains missing or non-positive values.")
    p0 = p_clean[0]
    p_navs = [(v / p0) * 100.0 for v in p_clean]

    s_filled = fill_missing_spy(dates, s_raw)
    s0 = s_filled[0] if s_filled[0] > 0 else 100.0
    s_navs = [(v / s0) * 100.0 for v in s_filled]

    return dates, p_navs, s_navs, src_desc


def load_positions(updates_dir: Path) -> dict[str, Any]:
    pos_path = updates_dir / "positions.json"
    if not pos_path.exists():
        raise FileNotFoundError(f"Missing {pos_path}")
    raw = json.loads(pos_path.read_text(encoding="utf-8"))
    holdings = raw.get("holdings") or []
    cleaned_holdings = []
    core_sum = 0.0
    eq_sum = 0.0
    btc_sum = 0.0
    for h in holdings:
        raw_slv = str(h.get("sleeve", "equity")).strip().lower()
        if raw_slv in {"core", "macro", "macro_core", "macro core"}:
            slv = "core"
        elif raw_slv in {"btc", "bitcoin", "crypto", "digital", "btc_sleeve", "bitcoin_sleeve"}:
            slv = "btc"
        else:
            slv = "equity"
        w = round(float(h.get("weight_pct", 0.0)), 2)
        ret = round(float(h.get("ret_entry_pct", 0.0)), 2)
        if slv == "core":
            core_sum += w
        elif slv == "btc":
            btc_sum += w
        else:
            eq_sum += w
        cleaned_holdings.append(
            {
                "sleeve": slv,
                "symbol": str(h.get("symbol", "")).strip().upper(),
                "name": str(h.get("name", "")).strip(),
                "entry": str(h.get("entry", "")).strip(),
                "weight_pct": w,
                "ret_entry_pct": ret,
            }
        )

    core_pct = round(core_sum, 2)
    eq_pct = round(eq_sum, 2)
    btc_pct = round(btc_sum, 2)
    if abs((core_pct + eq_pct + btc_pct) - 100.0) <= 0.15 and eq_pct > 0:
        eq_pct = round(100.0 - core_pct - btc_pct, 2)

    sleeves_obj: dict[str, float] = {"core_pct": core_pct, "equity_pct": eq_pct}
    if btc_pct > 0.0 or any(h["sleeve"] == "btc" for h in cleaned_holdings) or raw.get("btc_regime"):
        sleeves_obj["btc_pct"] = btc_pct

    regime = raw.get("regime") or {
        "label_en": "Elevated Stress · Defensive Hedged Core",
        "label_zh": "压力偏高 · 防御型对冲核心",
    }
    out: dict[str, Any] = {
        "as_of": str(raw.get("as_of", "")).strip(),
        "sleeves": sleeves_obj,
        "regime": {
            "label_en": str(regime.get("label_en", "")).strip(),
            "label_zh": str(regime.get("label_zh", "")).strip(),
        },
        "holdings": cleaned_holdings,
    }
    btc_regime = raw.get("btc_regime")
    if isinstance(btc_regime, dict) and (btc_regime.get("label_en") or btc_regime.get("label_zh")):
        out["btc_regime"] = {
            "label_en": str(btc_regime.get("label_en", "")).strip(),
            "label_zh": str(btc_regime.get("label_zh", "")).strip(),
        }
    return out


def write_portfolio_js(out_path: Path, payload: dict[str, Any]) -> None:
    # Readable pretty JSON with compact single-line series rows (strict RFC 8259 allow_nan=False)
    series = payload["series"]
    clone = dict(payload)
    clone["series"] = "__SERIES_PLACEHOLDER__"
    body = json.dumps(clone, indent=2, ensure_ascii=False, allow_nan=False)
    series_compact = json.dumps(series, separators=(",", ":"), ensure_ascii=False, allow_nan=False)
    body = body.replace('"__SERIES_PLACEHOLDER__"', series_compact)

    start_yr = payload["inception"][:4]
    end_yr = payload["as_of"][:4]
    header = (
        "/* ============================================================\n"
        f"   portfolio_data.js — Simulated quantitative multi-strategy\n"
        f"   portfolio dataset ({start_yr} – {end_yr}).\n\n"
        "   GENERATED by tools/update_portfolio.py from:\n"
        "     - portfolio_updates/nav_returns.xlsx (or nav_returns.csv)\n"
        "     - portfolio_updates/positions.json\n"
        "   Contains only public ticker symbols, aggregate weights, and\n"
        "   historical return series — zero proprietary alpha formulas.\n"
        "   ============================================================ */\n"
        "window.QUANT_PORTFOLIO = "
    )
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(header + body + ";\n", encoding="utf-8")


def read_existing_portfolio_js(path: Path) -> dict[str, Any] | None:
    if not path.exists():
        return None
    text = path.read_text(encoding="utf-8")
    marker = "window.QUANT_PORTFOLIO ="
    idx = text.find(marker)
    if idx < 0:
        return None
    raw = text[idx + len(marker) :].strip().rstrip(";").strip()
    return json.loads(raw)


def main() -> int:
    ap = argparse.ArgumentParser(description="Rebuild jayandanna.com Quant Portfolio dataset.")
    ap.add_argument("--updates-dir", type=Path, default=DEFAULT_UPDATES_DIR)
    ap.add_argument("--input", type=Path, default=None, help="Optional explicit .xlsx or .csv NAV file")
    ap.add_argument("--out", type=Path, default=DEFAULT_OUT_JS)
    ap.add_argument("--export-xlsx", type=Path, default=None, help="Optional path to write formatted Excel workbook")
    ap.add_argument("--check", action="store_true", help="Validate and print summary without writing JS")
    args = ap.parse_args()

    pos = load_positions(args.updates_dir)
    has_nav_source = (
        (args.input is not None and args.input.exists())
        or (discover_xlsx(args.updates_dir) is not None)
        or (args.updates_dir / "nav_returns.csv").exists()
    )

    def _format_sleeves_summary(sleeves: dict[str, float]) -> str:
        base = f"Core {sleeves['core_pct']:.2f}% / Equity {sleeves['equity_pct']:.2f}%"
        if sleeves.get("btc_pct", 0.0) > 0.0 or "btc_pct" in sleeves:
            base += f" / Bitcoin {sleeves.get('btc_pct', 0.0):.2f}%"
        return base

    if not has_nav_source:
        existing = read_existing_portfolio_js(args.out)
        if existing is None:
            raise FileNotFoundError(
                f"No nav_returns.xlsx / nav_returns.csv in {args.updates_dir} and no existing {args.out}."
            )
        payload = dict(existing)
        if pos["as_of"]:
            payload["as_of"] = max(str(existing.get("as_of", "")), pos["as_of"])
        payload["sleeves"] = pos["sleeves"]
        payload["regime"] = pos["regime"]
        if "btc_regime" in pos:
            payload["btc_regime"] = pos["btc_regime"]
        elif pos["sleeves"].get("btc_pct", 0.0) <= 0.0:
            payload.pop("btc_regime", None)
        payload["holdings"] = pos["holdings"]
        print(
            f"Positions-only update (no NAV spreadsheet in {args.updates_dir.name}/): "
            f"{len(pos['holdings'])} rows ({_format_sleeves_summary(pos['sleeves'])}) | as_of={payload['as_of']}"
        )
        if not args.check:
            write_portfolio_js(args.out, payload)
            print(f"Updated -> {args.out}")
        return 0

    existing = read_existing_portfolio_js(args.out)
    dates, p_navs, s_navs, src_desc = load_merged_nav(args.updates_dir, args.input, existing)

    metrics = compute_metrics(p_navs, dates)
    bench = compute_metrics(s_navs, dates)
    yearly = compute_yearly(dates, p_navs, s_navs)
    series = build_thinned_series(dates, p_navs, s_navs)
    pos_years = sum(1 for y in yearly if y["port_pct"] > 0)

    inception = dates[1] if len(dates) > 1 else dates[0]
    as_of = max(dates[-1], pos["as_of"]) if pos["as_of"] else dates[-1]

    payload = {
        "as_of": as_of,
        "inception": inception,
        "trading_days": len(dates) - 1,
        "positive_years": pos_years,
        "total_years": len(yearly),
        "sleeves": pos["sleeves"],
        "regime": pos["regime"],
    }
    if "btc_regime" in pos:
        payload["btc_regime"] = pos["btc_regime"]
    payload.update(
        {
            "metrics": metrics,
            "benchmark": bench,
            "yearly": yearly,
            "series": series,
            "holdings": pos["holdings"],
        }
    )

    print(f"Source NAV : {src_desc} ({len(dates)} rows: {dates[0]} -> {dates[-1]})")
    print(f"Portfolio  : Return {metrics['total_return_pct']:+.2f}% | CAGR {metrics['cagr_pct']:.2f}% | Sharpe {metrics['sharpe']:.2f} | MaxDD {metrics['max_dd_pct']:.2f}%")
    print(f"S&P 500    : Return {bench['total_return_pct']:+.2f}% | CAGR {bench['cagr_pct']:.2f}% | Sharpe {bench['sharpe']:.2f} | MaxDD {bench['max_dd_pct']:.2f}%")
    print(f"Holdings   : {len(pos['holdings'])} rows ({_format_sleeves_summary(pos['sleeves'])}) | as_of={as_of}")

    if args.export_xlsx:
        export_xlsx_template(args.export_xlsx, dates, p_navs, s_navs)
        print(f"Exported Excel template -> {args.export_xlsx}")

    if not args.check:
        write_portfolio_js(args.out, payload)
        print(f"Updated -> {args.out}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
