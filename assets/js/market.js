/* GENERATED FILE — do not edit by hand.
   Written by tools/fetch_market.py via .github/workflows/update-market.yml.
   Any edit here is overwritten on the next run. Curated fallbacks live in data.js.
   Generated 2026-12-08T07:45Z. */
window.MARKET = {
 "generated": "2026-12-08T07:45Z",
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
    0.07,
    0.48,
    -0.35,
    0.5,
    0.55,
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
    0.21,
    0.43,
    -0.32,
    0.55,
    0.54,
    0.05,
    -0.9,
    0.4
   ],
   [
    0.89,
    0.93,
    1.0,
    0.31,
    0.35,
    0.16,
    0.44,
    -0.36,
    0.61,
    0.47,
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
    0.11,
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
    0.2,
    0.27,
    -0.37,
    -0.28
   ],
   [
    0.07,
    0.21,
    0.16,
    0.48,
    0.47,
    1.0,
    -0.18,
    0.12,
    -0.02,
    -0.02,
    0.31,
    -0.09,
    -0.35
   ],
   [
    0.48,
    0.43,
    0.44,
    -0.13,
    -0.15,
    -0.18,
    1.0,
    -0.4,
    0.53,
    0.23,
    -0.06,
    -0.4,
    0.44
   ],
   [
    -0.35,
    -0.32,
    -0.36,
    0.17,
    0.03,
    0.12,
    -0.4,
    1.0,
    -0.28,
    -0.23,
    0.02,
    0.35,
    -0.28
   ],
   [
    0.5,
    0.55,
    0.61,
    0.15,
    0.13,
    -0.02,
    0.53,
    -0.28,
    1.0,
    0.3,
    -0.01,
    -0.43,
    0.31
   ],
   [
    0.55,
    0.54,
    0.47,
    0.11,
    0.2,
    -0.02,
    0.23,
    -0.23,
    0.3,
    1.0,
    -0.0,
    -0.44,
    0.21
   ],
   [
    0.03,
    0.05,
    -0.05,
    0.26,
    0.27,
    0.31,
    -0.06,
    0.02,
    -0.01,
    -0.0,
    1.0,
    -0.01,
    -0.04
   ],
   [
    -0.94,
    -0.9,
    -0.85,
    -0.29,
    -0.37,
    -0.09,
    -0.4,
    0.35,
    -0.43,
    -0.44,
    -0.01,
    1.0,
    -0.43
   ],
   [
    0.46,
    0.4,
    0.36,
    -0.39,
    -0.28,
    -0.35,
    0.44,
    -0.28,
    0.31,
    0.21,
    -0.04,
    -0.43,
    1.0
   ]
  ],
  "asof": "2026-12-04",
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
   "v": 5.5,
   "asof": "2026-12-07",
   "src": "yahoo:^GSPC"
  },
  "CHN": {
   "v": -14.0,
   "asof": "2026-12-08",
   "src": "yahoo:510300.SS"
  },
  "JPN": {
   "v": 14.4,
   "asof": "2026-12-08",
   "src": "yahoo:1306.T",
   "proxy": "TOPIX tracker"
  },
  "IND": {
   "v": -0.4,
   "asof": "2026-12-08",
   "src": "yahoo:^NSEI"
  },
  "DEU": {
   "v": 5.3,
   "asof": "2026-12-07",
   "src": "yahoo:^GDAXI"
  },
  "GBR": {
   "v": 10.5,
   "asof": "2026-12-07",
   "src": "yahoo:^FTSE"
  },
  "FRA": {
   "v": 2.4,
   "asof": "2026-12-07",
   "src": "yahoo:^FCHI"
  },
  "ITA": {
   "v": 10.7,
   "asof": "2026-12-07",
   "src": "yahoo:FTSEMIB.MI"
  },
  "CAN": {
   "v": 11.3,
   "asof": "2026-12-07",
   "src": "yahoo:^GSPTSE"
  },
  "BRA": {
   "v": 4.8,
   "asof": "2026-12-07",
   "src": "yahoo:^BVSP"
  },
  "KOR": {
   "v": 26.4,
   "asof": "2026-12-08",
   "src": "yahoo:^KS11"
  },
  "AUS": {
   "v": 4.8,
   "asof": "2026-12-08",
   "src": "yahoo:^AXJO"
  },
  "ESP": {
   "v": 12.7,
   "asof": "2026-12-07",
   "src": "yahoo:^IBEX"
  },
  "MEX": {
   "v": 10.4,
   "asof": "2026-12-07",
   "src": "yahoo:^MXX"
  },
  "IDN": {
   "v": -38.3,
   "asof": "2026-12-08",
   "src": "yahoo:^JKSE"
  },
  "NLD": {
   "v": 18.0,
   "asof": "2026-12-07",
   "src": "yahoo:^AEX"
  },
  "CHE": {
   "v": 14.1,
   "asof": "2026-12-07",
   "src": "yahoo:^SSMI"
  },
  "TWN": {
   "v": 34.6,
   "asof": "2026-12-08",
   "src": "yahoo:^TWII"
  },
  "TUR": {
   "v": -5.0,
   "asof": "2026-12-08",
   "src": "yahoo:XU100.IS"
  },
  "SGP": {
   "v": 5.9,
   "asof": "2026-12-08",
   "src": "yahoo:^STI"
  },
  "HKG": {
   "v": -11.9,
   "asof": "2026-12-08",
   "src": "yahoo:^HSI"
  },
  "SWE": {
   "v": 16.4,
   "asof": "2026-12-07",
   "src": "yahoo:^OMX"
  },
  "ZAF": {
   "v": -4.9,
   "asof": "2026-12-08",
   "src": "yahoo:^J200.JO"
  },
  "ARE": {
   "v": 20.2,
   "asof": "2026-12-07",
   "src": "yahoo:UAE",
   "proxy": "MSCI UAE ETF proxy"
  }
 },
 "failed": [
  "POL",
  "SAU"
 ]
};
