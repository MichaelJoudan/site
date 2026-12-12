/* GENERATED FILE — do not edit by hand.
   Written by tools/fetch_market.py via .github/workflows/update-market.yml.
   Any edit here is overwritten on the next run. Curated fallbacks live in data.js.
   Generated 2026-12-12T11:52Z. */
window.MARKET = {
 "generated": "2026-12-12T11:52Z",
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
    0.27,
    0.36,
    -0.01,
    0.49,
    -0.34,
    0.52,
    0.53,
    0.02,
    -0.95,
    0.5
   ],
   [
    0.95,
    1.0,
    0.94,
    0.36,
    0.42,
    0.14,
    0.44,
    -0.31,
    0.57,
    0.52,
    0.04,
    -0.9,
    0.44
   ],
   [
    0.9,
    0.94,
    1.0,
    0.29,
    0.36,
    0.09,
    0.45,
    -0.35,
    0.63,
    0.47,
    -0.05,
    -0.85,
    0.42
   ],
   [
    0.27,
    0.36,
    0.29,
    1.0,
    0.84,
    0.45,
    -0.09,
    0.16,
    0.12,
    0.05,
    0.23,
    -0.27,
    -0.4
   ],
   [
    0.36,
    0.42,
    0.36,
    0.84,
    1.0,
    0.44,
    -0.08,
    0.01,
    0.13,
    0.18,
    0.24,
    -0.38,
    -0.28
   ],
   [
    -0.01,
    0.14,
    0.09,
    0.45,
    0.44,
    1.0,
    -0.18,
    0.12,
    -0.04,
    -0.13,
    0.3,
    -0.01,
    -0.38
   ],
   [
    0.49,
    0.44,
    0.45,
    -0.09,
    -0.08,
    -0.18,
    1.0,
    -0.4,
    0.56,
    0.24,
    -0.04,
    -0.41,
    0.45
   ],
   [
    -0.34,
    -0.31,
    -0.35,
    0.16,
    0.01,
    0.12,
    -0.4,
    1.0,
    -0.26,
    -0.25,
    0.01,
    0.33,
    -0.22
   ],
   [
    0.52,
    0.57,
    0.63,
    0.12,
    0.13,
    -0.04,
    0.56,
    -0.26,
    1.0,
    0.31,
    -0.01,
    -0.45,
    0.34
   ],
   [
    0.53,
    0.52,
    0.47,
    0.05,
    0.18,
    -0.13,
    0.24,
    -0.25,
    0.31,
    1.0,
    -0.0,
    -0.45,
    0.25
   ],
   [
    0.02,
    0.04,
    -0.05,
    0.23,
    0.24,
    0.3,
    -0.04,
    0.01,
    -0.01,
    -0.0,
    1.0,
    -0.0,
    -0.02
   ],
   [
    -0.95,
    -0.9,
    -0.85,
    -0.27,
    -0.38,
    -0.01,
    -0.41,
    0.33,
    -0.45,
    -0.45,
    -0.0,
    1.0,
    -0.48
   ],
   [
    0.5,
    0.44,
    0.42,
    -0.4,
    -0.28,
    -0.38,
    0.45,
    -0.22,
    0.34,
    0.25,
    -0.02,
    -0.48,
    1.0
   ]
  ],
  "asof": "2026-12-10",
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
   "v": 3.2,
   "asof": "2026-12-11",
   "src": "yahoo:^GSPC"
  },
  "CHN": {
   "v": -14.4,
   "asof": "2026-12-11",
   "src": "yahoo:510300.SS"
  },
  "JPN": {
   "v": 10.9,
   "asof": "2026-12-11",
   "src": "yahoo:1306.T",
   "proxy": "TOPIX tracker"
  },
  "IND": {
   "v": -0.8,
   "asof": "2026-12-11",
   "src": "yahoo:^NSEI"
  },
  "DEU": {
   "v": 3.4,
   "asof": "2026-12-11",
   "src": "yahoo:^GDAXI"
  },
  "GBR": {
   "v": 8.7,
   "asof": "2026-12-11",
   "src": "yahoo:^FTSE"
  },
  "FRA": {
   "v": 1.0,
   "asof": "2026-12-11",
   "src": "yahoo:^FCHI"
  },
  "ITA": {
   "v": 9.5,
   "asof": "2026-12-11",
   "src": "yahoo:FTSEMIB.MI"
  },
  "CAN": {
   "v": 9.5,
   "asof": "2026-12-11",
   "src": "yahoo:^GSPTSE"
  },
  "BRA": {
   "v": 2.5,
   "asof": "2026-12-11",
   "src": "yahoo:^BVSP"
  },
  "KOR": {
   "v": 20.2,
   "asof": "2026-12-11",
   "src": "yahoo:^KS11"
  },
  "AUS": {
   "v": 1.8,
   "asof": "2026-12-11",
   "src": "yahoo:^AXJO"
  },
  "ESP": {
   "v": 10.0,
   "asof": "2026-12-11",
   "src": "yahoo:^IBEX"
  },
  "MEX": {
   "v": 7.5,
   "asof": "2026-12-11",
   "src": "yahoo:^MXX"
  },
  "IDN": {
   "v": -39.9,
   "asof": "2026-12-11",
   "src": "yahoo:^JKSE"
  },
  "NLD": {
   "v": 15.8,
   "asof": "2026-12-11",
   "src": "yahoo:^AEX"
  },
  "CHE": {
   "v": 12.1,
   "asof": "2026-12-11",
   "src": "yahoo:^SSMI"
  },
  "TWN": {
   "v": 27.1,
   "asof": "2026-12-11",
   "src": "yahoo:^TWII"
  },
  "TUR": {
   "v": -4.3,
   "asof": "2026-12-11",
   "src": "yahoo:XU100.IS"
  },
  "SGP": {
   "v": 2.8,
   "asof": "2026-12-11",
   "src": "yahoo:^STI"
  },
  "HKG": {
   "v": -13.3,
   "asof": "2026-12-11",
   "src": "yahoo:^HSI"
  },
  "SWE": {
   "v": 14.0,
   "asof": "2026-12-11",
   "src": "yahoo:^OMX"
  },
  "ZAF": {
   "v": -6.6,
   "asof": "2026-12-11",
   "src": "yahoo:^J200.JO"
  },
  "ARE": {
   "v": 20.8,
   "asof": "2026-12-11",
   "src": "yahoo:UAE",
   "proxy": "MSCI UAE ETF proxy"
  }
 },
 "failed": [
  "POL",
  "SAU"
 ]
};
