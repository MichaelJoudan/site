/* GENERATED FILE — do not edit by hand.
   Written by tools/fetch_market.py via .github/workflows/update-market.yml.
   Any edit here is overwritten on the next run. Curated fallbacks live in data.js.
   Generated 2026-12-09T06:57Z. */
window.MARKET = {
 "generated": "2026-12-09T06:57Z",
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
    0.89,
    0.27,
    0.34,
    0.08,
    0.48,
    -0.34,
    0.51,
    0.52,
    0.03,
    -0.94,
    0.46
   ],
   [
    0.95,
    1.0,
    0.93,
    0.37,
    0.4,
    0.22,
    0.43,
    -0.31,
    0.56,
    0.51,
    0.05,
    -0.9,
    0.41
   ],
   [
    0.89,
    0.93,
    1.0,
    0.31,
    0.35,
    0.17,
    0.43,
    -0.35,
    0.62,
    0.44,
    -0.05,
    -0.85,
    0.36
   ],
   [
    0.27,
    0.37,
    0.31,
    1.0,
    0.84,
    0.48,
    -0.13,
    0.17,
    0.15,
    0.1,
    0.26,
    -0.29,
    -0.39
   ],
   [
    0.34,
    0.4,
    0.35,
    0.84,
    1.0,
    0.47,
    -0.15,
    0.03,
    0.13,
    0.19,
    0.27,
    -0.37,
    -0.28
   ],
   [
    0.08,
    0.22,
    0.17,
    0.48,
    0.47,
    1.0,
    -0.18,
    0.13,
    0.01,
    -0.05,
    0.31,
    -0.1,
    -0.33
   ],
   [
    0.48,
    0.43,
    0.43,
    -0.13,
    -0.15,
    -0.18,
    1.0,
    -0.4,
    0.53,
    0.24,
    -0.06,
    -0.39,
    0.44
   ],
   [
    -0.34,
    -0.31,
    -0.35,
    0.17,
    0.03,
    0.13,
    -0.4,
    1.0,
    -0.27,
    -0.24,
    0.03,
    0.34,
    -0.27
   ],
   [
    0.51,
    0.56,
    0.62,
    0.15,
    0.13,
    0.01,
    0.53,
    -0.27,
    1.0,
    0.28,
    -0.01,
    -0.44,
    0.32
   ],
   [
    0.52,
    0.51,
    0.44,
    0.1,
    0.19,
    -0.05,
    0.24,
    -0.24,
    0.28,
    1.0,
    -0.01,
    -0.42,
    0.19
   ],
   [
    0.03,
    0.05,
    -0.05,
    0.26,
    0.27,
    0.31,
    -0.06,
    0.03,
    -0.01,
    -0.01,
    1.0,
    -0.01,
    -0.03
   ],
   [
    -0.94,
    -0.9,
    -0.85,
    -0.29,
    -0.37,
    -0.1,
    -0.39,
    0.34,
    -0.44,
    -0.42,
    -0.01,
    1.0,
    -0.43
   ],
   [
    0.46,
    0.41,
    0.36,
    -0.39,
    -0.28,
    -0.33,
    0.44,
    -0.27,
    0.32,
    0.19,
    -0.03,
    -0.43,
    1.0
   ]
  ],
  "asof": "2026-12-07",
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
   "v": 6.0,
   "asof": "2026-12-08",
   "src": "yahoo:^GSPC"
  },
  "CHN": {
   "v": -14.3,
   "asof": "2026-12-09",
   "src": "yahoo:510300.SS"
  },
  "JPN": {
   "v": 13.6,
   "asof": "2026-12-09",
   "src": "yahoo:1306.T",
   "proxy": "TOPIX tracker"
  },
  "IND": {
   "v": -0.8,
   "asof": "2026-12-09",
   "src": "yahoo:^NSEI"
  },
  "DEU": {
   "v": 5.2,
   "asof": "2026-12-08",
   "src": "yahoo:^GDAXI"
  },
  "GBR": {
   "v": 10.3,
   "asof": "2026-12-08",
   "src": "yahoo:^FTSE"
  },
  "FRA": {
   "v": 2.0,
   "asof": "2026-12-08",
   "src": "yahoo:^FCHI"
  },
  "ITA": {
   "v": 10.7,
   "asof": "2026-12-08",
   "src": "yahoo:FTSEMIB.MI"
  },
  "CAN": {
   "v": 11.7,
   "asof": "2026-12-08",
   "src": "yahoo:^GSPTSE"
  },
  "BRA": {
   "v": 4.1,
   "asof": "2026-12-08",
   "src": "yahoo:^BVSP"
  },
  "KOR": {
   "v": 24.8,
   "asof": "2026-12-09",
   "src": "yahoo:^KS11"
  },
  "AUS": {
   "v": 4.2,
   "asof": "2026-12-09",
   "src": "yahoo:^AXJO"
  },
  "ESP": {
   "v": 12.1,
   "asof": "2026-12-08",
   "src": "yahoo:^IBEX"
  },
  "MEX": {
   "v": 10.2,
   "asof": "2026-12-08",
   "src": "yahoo:^MXX"
  },
  "IDN": {
   "v": -39.0,
   "asof": "2026-12-09",
   "src": "yahoo:^JKSE"
  },
  "NLD": {
   "v": 18.0,
   "asof": "2026-12-08",
   "src": "yahoo:^AEX"
  },
  "CHE": {
   "v": 14.0,
   "asof": "2026-12-08",
   "src": "yahoo:^SSMI"
  },
  "TWN": {
   "v": 33.4,
   "asof": "2026-12-09",
   "src": "yahoo:^TWII"
  },
  "TUR": {
   "v": -5.3,
   "asof": "2026-12-08",
   "src": "yahoo:XU100.IS"
  },
  "SGP": {
   "v": 5.4,
   "asof": "2026-12-09",
   "src": "yahoo:^STI"
  },
  "HKG": {
   "v": -12.6,
   "asof": "2026-12-09",
   "src": "yahoo:^HSI"
  },
  "SWE": {
   "v": 16.3,
   "asof": "2026-12-08",
   "src": "yahoo:^OMX"
  },
  "ZAF": {
   "v": -4.9,
   "asof": "2026-12-08",
   "src": "yahoo:^J200.JO"
  },
  "ARE": {
   "v": 20.0,
   "asof": "2026-12-08",
   "src": "yahoo:UAE",
   "proxy": "MSCI UAE ETF proxy"
  }
 },
 "failed": [
  "POL",
  "SAU"
 ]
};
