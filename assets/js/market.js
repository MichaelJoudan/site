/* GENERATED FILE — do not edit by hand.
   Written by tools/fetch_market.py via .github/workflows/update-market.yml.
   Any edit here is overwritten on the next run. Curated fallbacks live in data.js.
   Generated 2027-01-01T02:59Z. */
window.MARKET = {
 "generated": "2027-01-01T02:59Z",
 "heat": {
  "window": "60-day rolling, daily returns",
  "assets": [
   "S&P 500",
   "Nasdaq 100",
   "MSCI EM",
   "US 10y yield",
   "US 2y yield",
   "DXY",
   "Gold",
   "Brent",
   "Copper",
   "Bitcoin",
   "USDJPY",
   "VIX",
   "HY credit"
  ],
  "matrix": [
   [
    1.0,
    0.96,
    0.91,
    0.42,
    0.52,
    -0.02,
    0.46,
    -0.18,
    0.58,
    0.47,
    0.07,
    -0.94,
    0.5
   ],
   [
    0.96,
    1.0,
    0.94,
    0.5,
    0.55,
    0.12,
    0.44,
    -0.2,
    0.59,
    0.42,
    0.11,
    -0.92,
    0.45
   ],
   [
    0.91,
    0.94,
    1.0,
    0.48,
    0.55,
    0.14,
    0.44,
    -0.24,
    0.6,
    0.41,
    0.06,
    -0.87,
    0.41
   ],
   [
    0.42,
    0.5,
    0.48,
    1.0,
    0.84,
    0.37,
    -0.0,
    0.09,
    0.35,
    0.1,
    0.22,
    -0.38,
    -0.19
   ],
   [
    0.52,
    0.55,
    0.55,
    0.84,
    1.0,
    0.3,
    0.02,
    -0.01,
    0.36,
    0.16,
    0.16,
    -0.51,
    -0.08
   ],
   [
    -0.02,
    0.12,
    0.14,
    0.37,
    0.3,
    1.0,
    -0.27,
    0.13,
    -0.05,
    -0.18,
    0.01,
    -0.01,
    -0.37
   ],
   [
    0.46,
    0.44,
    0.44,
    -0.0,
    0.02,
    -0.27,
    1.0,
    -0.36,
    0.62,
    0.19,
    0.12,
    -0.39,
    0.44
   ],
   [
    -0.18,
    -0.2,
    -0.24,
    0.09,
    -0.01,
    0.13,
    -0.36,
    1.0,
    -0.14,
    -0.07,
    -0.01,
    0.28,
    -0.08
   ],
   [
    0.58,
    0.59,
    0.6,
    0.35,
    0.36,
    -0.05,
    0.62,
    -0.14,
    1.0,
    0.32,
    0.24,
    -0.48,
    0.29
   ],
   [
    0.47,
    0.42,
    0.41,
    0.1,
    0.16,
    -0.18,
    0.19,
    -0.07,
    0.32,
    1.0,
    -0.01,
    -0.46,
    0.23
   ],
   [
    0.07,
    0.11,
    0.06,
    0.22,
    0.16,
    0.01,
    0.12,
    -0.01,
    0.24,
    -0.01,
    1.0,
    -0.04,
    0.22
   ],
   [
    -0.94,
    -0.92,
    -0.87,
    -0.38,
    -0.51,
    -0.01,
    -0.39,
    0.28,
    -0.48,
    -0.46,
    -0.04,
    1.0,
    -0.48
   ],
   [
    0.5,
    0.45,
    0.41,
    -0.19,
    -0.08,
    -0.37,
    0.44,
    -0.08,
    0.29,
    0.23,
    0.22,
    -0.48,
    1.0
   ]
  ],
  "asof": "2026-12-30",
  "obs": 60,
  "sources": {
   "S&P 500": "yahoo:^GSPC",
   "Nasdaq 100": "yahoo:^NDX",
   "MSCI EM": "yahoo:EEM",
   "US 10y yield": "fred:DGS10",
   "US 2y yield": "fred:DGS2",
   "DXY": "yahoo:DX-Y.NYB",
   "Gold": "yahoo:GC=F",
   "Brent": "yahoo:BZ=F",
   "Copper": "yahoo:HG=F",
   "Bitcoin": "yahoo:BTC-USD",
   "USDJPY": "yahoo:JPY=X",
   "VIX": "fred:VIXCLS",
   "HY credit": "yahoo:HYG"
  }
 },
 "ytd": {
  "USA": {
   "v": 6.1,
   "asof": "2026-12-31",
   "src": "yahoo:^GSPC"
  },
  "CHN": {
   "v": -15.2,
   "asof": "2026-12-30",
   "src": "yahoo:510300.SS"
  },
  "JPN": {
   "v": 17.2,
   "asof": "2026-12-30",
   "src": "yahoo:1306.T",
   "proxy": "TOPIX tracker"
  },
  "IND": {
   "v": -3.1,
   "asof": "2026-12-31",
   "src": "yahoo:^NSEI"
  },
  "DEU": {
   "v": 8.6,
   "asof": "2026-12-30",
   "src": "yahoo:^GDAXI"
  },
  "GBR": {
   "v": 10.4,
   "asof": "2026-12-31",
   "src": "yahoo:^FTSE"
  },
  "FRA": {
   "v": 2.8,
   "asof": "2026-12-31",
   "src": "yahoo:^FCHI"
  },
  "ITA": {
   "v": 15.0,
   "asof": "2026-12-30",
   "src": "yahoo:FTSEMIB.MI"
  },
  "CAN": {
   "v": 10.9,
   "asof": "2026-12-31",
   "src": "yahoo:^GSPTSE"
  },
  "BRA": {
   "v": 4.3,
   "asof": "2026-12-30",
   "src": "yahoo:^BVSP"
  },
  "KOR": {
   "v": 22.9,
   "asof": "2026-12-30",
   "src": "yahoo:^KS11"
  },
  "AUS": {
   "v": 3.2,
   "asof": "2026-12-31",
   "src": "yahoo:^AXJO"
  },
  "ESP": {
   "v": 12.8,
   "asof": "2026-12-31",
   "src": "yahoo:^IBEX"
  },
  "MEX": {
   "v": 9.7,
   "asof": "2026-12-31",
   "src": "yahoo:^MXX"
  },
  "IDN": {
   "v": -40.4,
   "asof": "2026-12-30",
   "src": "yahoo:^JKSE"
  },
  "NLD": {
   "v": 20.6,
   "asof": "2026-12-31",
   "src": "yahoo:^AEX"
  },
  "CHE": {
   "v": 13.9,
   "asof": "2026-12-30",
   "src": "yahoo:^SSMI"
  },
  "TWN": {
   "v": 34.1,
   "asof": "2026-12-31",
   "src": "yahoo:^TWII"
  },
  "TUR": {
   "v": 4.4,
   "asof": "2026-12-31",
   "src": "yahoo:XU100.IS"
  },
  "SGP": {
   "v": 4.3,
   "asof": "2026-12-31",
   "src": "yahoo:^STI"
  },
  "HKG": {
   "v": -11.1,
   "asof": "2026-12-31",
   "src": "yahoo:^HSI"
  },
  "SWE": {
   "v": 17.3,
   "asof": "2026-12-30",
   "src": "yahoo:^OMX"
  },
  "ZAF": {
   "v": -4.9,
   "asof": "2026-12-31",
   "src": "yahoo:^J200.JO"
  },
  "ARE": {
   "v": 22.2,
   "asof": "2026-12-31",
   "src": "yahoo:UAE",
   "proxy": "MSCI UAE ETF proxy"
  }
 },
 "failed": [
  "POL",
  "SAU"
 ]
};
