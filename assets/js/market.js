/* GENERATED FILE — do not edit by hand.
   Written by tools/fetch_market.py via .github/workflows/update-market.yml.
   Any edit here is overwritten on the next run. Curated fallbacks live in data.js.
   Generated 2026-12-15T16:03Z. */
window.MARKET = {
 "generated": "2026-12-15T16:03Z",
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
    0.95,
    0.9,
    0.26,
    0.36,
    -0.01,
    0.49,
    -0.34,
    0.51,
    0.53,
    0.04,
    -0.94,
    0.5
   ],
   [
    0.95,
    1.0,
    0.94,
    0.35,
    0.41,
    0.13,
    0.44,
    -0.33,
    0.55,
    0.52,
    0.06,
    -0.9,
    0.45
   ],
   [
    0.9,
    0.94,
    1.0,
    0.29,
    0.36,
    0.09,
    0.45,
    -0.36,
    0.62,
    0.47,
    -0.04,
    -0.85,
    0.42
   ],
   [
    0.26,
    0.35,
    0.29,
    1.0,
    0.84,
    0.46,
    -0.09,
    0.18,
    0.13,
    0.05,
    0.22,
    -0.25,
    -0.41
   ],
   [
    0.36,
    0.41,
    0.36,
    0.84,
    1.0,
    0.44,
    -0.08,
    0.04,
    0.13,
    0.17,
    0.24,
    -0.36,
    -0.29
   ],
   [
    -0.01,
    0.13,
    0.09,
    0.46,
    0.44,
    1.0,
    -0.18,
    0.15,
    -0.03,
    -0.13,
    0.28,
    -0.01,
    -0.39
   ],
   [
    0.49,
    0.44,
    0.45,
    -0.09,
    -0.08,
    -0.18,
    1.0,
    -0.39,
    0.55,
    0.24,
    -0.03,
    -0.41,
    0.45
   ],
   [
    -0.34,
    -0.33,
    -0.36,
    0.18,
    0.04,
    0.15,
    -0.39,
    1.0,
    -0.23,
    -0.25,
    -0.0,
    0.36,
    -0.25
   ],
   [
    0.51,
    0.55,
    0.62,
    0.13,
    0.13,
    -0.03,
    0.55,
    -0.23,
    1.0,
    0.31,
    -0.01,
    -0.43,
    0.32
   ],
   [
    0.53,
    0.52,
    0.47,
    0.05,
    0.17,
    -0.13,
    0.24,
    -0.25,
    0.31,
    1.0,
    0.0,
    -0.44,
    0.25
   ],
   [
    0.04,
    0.06,
    -0.04,
    0.22,
    0.24,
    0.28,
    -0.03,
    -0.0,
    -0.01,
    0.0,
    1.0,
    -0.02,
    -0.0
   ],
   [
    -0.94,
    -0.9,
    -0.85,
    -0.25,
    -0.36,
    -0.01,
    -0.41,
    0.36,
    -0.43,
    -0.44,
    -0.02,
    1.0,
    -0.49
   ],
   [
    0.5,
    0.45,
    0.42,
    -0.41,
    -0.29,
    -0.39,
    0.45,
    -0.25,
    0.32,
    0.25,
    -0.0,
    -0.49,
    1.0
   ]
  ],
  "asof": "2026-12-11",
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
   "v": 1.5,
   "asof": "2026-12-15",
   "src": "yahoo:^GSPC"
  },
  "CHN": {
   "v": -14.4,
   "asof": "2026-12-14",
   "src": "yahoo:510300.SS"
  },
  "JPN": {
   "v": 12.2,
   "asof": "2026-12-14",
   "src": "yahoo:1306.T",
   "proxy": "TOPIX tracker"
  },
  "IND": {
   "v": -0.9,
   "asof": "2026-12-15",
   "src": "yahoo:^NSEI"
  },
  "DEU": {
   "v": 2.5,
   "asof": "2026-12-15",
   "src": "yahoo:^GDAXI"
  },
  "GBR": {
   "v": 6.8,
   "asof": "2026-12-15",
   "src": "yahoo:^FTSE"
  },
  "FRA": {
   "v": -0.4,
   "asof": "2026-12-15",
   "src": "yahoo:^FCHI"
  },
  "ITA": {
   "v": 8.2,
   "asof": "2026-12-15",
   "src": "yahoo:FTSEMIB.MI"
  },
  "CAN": {
   "v": 8.1,
   "asof": "2026-12-15",
   "src": "yahoo:^GSPTSE"
  },
  "BRA": {
   "v": 1.5,
   "asof": "2026-12-15",
   "src": "yahoo:^BVSP"
  },
  "KOR": {
   "v": 21.8,
   "asof": "2026-12-14",
   "src": "yahoo:^KS11"
  },
  "AUS": {
   "v": 1.4,
   "asof": "2026-12-15",
   "src": "yahoo:^AXJO"
  },
  "ESP": {
   "v": 9.1,
   "asof": "2026-12-15",
   "src": "yahoo:^IBEX"
  },
  "MEX": {
   "v": 6.1,
   "asof": "2026-12-15",
   "src": "yahoo:^MXX"
  },
  "IDN": {
   "v": -40.8,
   "asof": "2026-12-15",
   "src": "yahoo:^JKSE"
  },
  "NLD": {
   "v": 14.3,
   "asof": "2026-12-15",
   "src": "yahoo:^AEX"
  },
  "CHE": {
   "v": 10.9,
   "asof": "2026-12-15",
   "src": "yahoo:^SSMI"
  },
  "TWN": {
   "v": 27.8,
   "asof": "2026-12-14",
   "src": "yahoo:^TWII"
  },
  "TUR": {
   "v": -3.2,
   "asof": "2026-12-15",
   "src": "yahoo:XU100.IS"
  },
  "SGP": {
   "v": 3.8,
   "asof": "2026-12-14",
   "src": "yahoo:^STI"
  },
  "HKG": {
   "v": -12.9,
   "asof": "2026-12-14",
   "src": "yahoo:^HSI"
  },
  "SWE": {
   "v": 12.4,
   "asof": "2026-12-15",
   "src": "yahoo:^OMX"
  },
  "ZAF": {
   "v": -7.8,
   "asof": "2026-12-15",
   "src": "yahoo:^J200.JO"
  },
  "ARE": {
   "v": 20.2,
   "asof": "2026-12-15",
   "src": "yahoo:UAE",
   "proxy": "MSCI UAE ETF proxy"
  }
 },
 "failed": [
  "POL",
  "SAU"
 ]
};
