/* GENERATED FILE — do not edit by hand.
   Written by tools/fetch_market.py via .github/workflows/update-market.yml.
   Any edit here is overwritten on the next run. Curated fallbacks live in data.js.
   Generated 2026-12-11T11:36Z. */
window.MARKET = {
 "generated": "2026-12-11T11:36Z",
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
    0.28,
    0.36,
    0.09,
    0.49,
    -0.35,
    0.51,
    0.51,
    0.03,
    -0.94,
    0.46
   ],
   [
    0.95,
    1.0,
    0.93,
    0.36,
    0.42,
    0.22,
    0.44,
    -0.32,
    0.56,
    0.5,
    0.05,
    -0.9,
    0.41
   ],
   [
    0.89,
    0.93,
    1.0,
    0.3,
    0.36,
    0.17,
    0.44,
    -0.35,
    0.62,
    0.44,
    -0.04,
    -0.85,
    0.37
   ],
   [
    0.28,
    0.36,
    0.3,
    1.0,
    0.84,
    0.48,
    -0.1,
    0.17,
    0.12,
    0.05,
    0.23,
    -0.28,
    -0.41
   ],
   [
    0.36,
    0.42,
    0.36,
    0.84,
    1.0,
    0.47,
    -0.09,
    0.03,
    0.12,
    0.17,
    0.25,
    -0.38,
    -0.3
   ],
   [
    0.09,
    0.22,
    0.17,
    0.48,
    0.47,
    1.0,
    -0.17,
    0.13,
    -0.0,
    -0.06,
    0.3,
    -0.1,
    -0.34
   ],
   [
    0.49,
    0.44,
    0.44,
    -0.1,
    -0.09,
    -0.17,
    1.0,
    -0.41,
    0.56,
    0.23,
    -0.05,
    -0.41,
    0.46
   ],
   [
    -0.35,
    -0.32,
    -0.35,
    0.17,
    0.03,
    0.13,
    -0.41,
    1.0,
    -0.27,
    -0.25,
    0.02,
    0.34,
    -0.28
   ],
   [
    0.51,
    0.56,
    0.62,
    0.12,
    0.12,
    -0.0,
    0.56,
    -0.27,
    1.0,
    0.3,
    -0.01,
    -0.44,
    0.33
   ],
   [
    0.51,
    0.5,
    0.44,
    0.05,
    0.17,
    -0.06,
    0.23,
    -0.25,
    0.3,
    1.0,
    0.01,
    -0.42,
    0.21
   ],
   [
    0.03,
    0.05,
    -0.04,
    0.23,
    0.25,
    0.3,
    -0.05,
    0.02,
    -0.01,
    0.01,
    1.0,
    -0.01,
    -0.03
   ],
   [
    -0.94,
    -0.9,
    -0.85,
    -0.28,
    -0.38,
    -0.1,
    -0.41,
    0.34,
    -0.44,
    -0.42,
    -0.01,
    1.0,
    -0.44
   ],
   [
    0.46,
    0.41,
    0.37,
    -0.41,
    -0.3,
    -0.34,
    0.46,
    -0.28,
    0.33,
    0.21,
    -0.03,
    -0.44,
    1.0
   ]
  ],
  "asof": "2026-12-09",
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
   "v": 2.9,
   "asof": "2026-12-10",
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
   "v": 2.7,
   "asof": "2026-12-11",
   "src": "yahoo:^GDAXI"
  },
  "GBR": {
   "v": 8.4,
   "asof": "2026-12-11",
   "src": "yahoo:^FTSE"
  },
  "FRA": {
   "v": 0.1,
   "asof": "2026-12-11",
   "src": "yahoo:^FCHI"
  },
  "ITA": {
   "v": 8.7,
   "asof": "2026-12-11",
   "src": "yahoo:FTSEMIB.MI"
  },
  "CAN": {
   "v": 9.9,
   "asof": "2026-12-10",
   "src": "yahoo:^GSPTSE"
  },
  "BRA": {
   "v": 2.8,
   "asof": "2026-12-10",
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
   "v": 9.8,
   "asof": "2026-12-11",
   "src": "yahoo:^IBEX"
  },
  "MEX": {
   "v": 8.1,
   "asof": "2026-12-10",
   "src": "yahoo:^MXX"
  },
  "IDN": {
   "v": -39.9,
   "asof": "2026-12-11",
   "src": "yahoo:^JKSE"
  },
  "NLD": {
   "v": 14.8,
   "asof": "2026-12-11",
   "src": "yahoo:^AEX"
  },
  "CHE": {
   "v": 11.6,
   "asof": "2026-12-11",
   "src": "yahoo:^SSMI"
  },
  "TWN": {
   "v": 27.1,
   "asof": "2026-12-11",
   "src": "yahoo:^TWII"
  },
  "TUR": {
   "v": -4.1,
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
   "v": 13.4,
   "asof": "2026-12-11",
   "src": "yahoo:^OMX"
  },
  "ZAF": {
   "v": -6.0,
   "asof": "2026-12-11",
   "src": "yahoo:^J200.JO"
  },
  "ARE": {
   "v": 19.2,
   "asof": "2026-12-10",
   "src": "yahoo:UAE",
   "proxy": "MSCI UAE ETF proxy"
  }
 },
 "failed": [
  "POL",
  "SAU"
 ]
};
