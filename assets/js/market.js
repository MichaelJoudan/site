/* GENERATED FILE — do not edit by hand.
   Written by tools/fetch_market.py via .github/workflows/update-market.yml.
   Any edit here is overwritten on the next run. Curated fallbacks live in data.js.
   Generated 2026-12-16T09:52Z. */
window.MARKET = {
 "generated": "2026-12-16T09:52Z",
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
    0.38,
    0.01,
    0.48,
    -0.34,
    0.51,
    0.53,
    0.13,
    -0.94,
    0.49
   ],
   [
    0.95,
    1.0,
    0.94,
    0.35,
    0.43,
    0.15,
    0.44,
    -0.33,
    0.55,
    0.51,
    0.13,
    -0.9,
    0.44
   ],
   [
    0.9,
    0.94,
    1.0,
    0.29,
    0.37,
    0.1,
    0.45,
    -0.36,
    0.62,
    0.47,
    -0.01,
    -0.85,
    0.41
   ],
   [
    0.27,
    0.35,
    0.29,
    1.0,
    0.84,
    0.45,
    -0.07,
    0.18,
    0.14,
    0.06,
    0.24,
    -0.26,
    -0.41
   ],
   [
    0.38,
    0.43,
    0.37,
    0.84,
    1.0,
    0.42,
    -0.05,
    0.04,
    0.15,
    0.2,
    0.21,
    -0.37,
    -0.28
   ],
   [
    0.01,
    0.15,
    0.1,
    0.45,
    0.42,
    1.0,
    -0.13,
    0.15,
    -0.02,
    -0.09,
    0.17,
    -0.01,
    -0.37
   ],
   [
    0.48,
    0.44,
    0.45,
    -0.07,
    -0.05,
    -0.13,
    1.0,
    -0.41,
    0.55,
    0.21,
    0.14,
    -0.41,
    0.44
   ],
   [
    -0.34,
    -0.33,
    -0.36,
    0.18,
    0.04,
    0.15,
    -0.41,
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
    0.14,
    0.15,
    -0.02,
    0.55,
    -0.23,
    1.0,
    0.3,
    0.06,
    -0.43,
    0.31
   ],
   [
    0.53,
    0.51,
    0.47,
    0.06,
    0.2,
    -0.09,
    0.21,
    -0.25,
    0.3,
    1.0,
    0.15,
    -0.45,
    0.24
   ],
   [
    0.13,
    0.13,
    -0.01,
    0.24,
    0.21,
    0.17,
    0.14,
    -0.0,
    0.06,
    0.15,
    1.0,
    -0.06,
    0.06
   ],
   [
    -0.94,
    -0.9,
    -0.85,
    -0.26,
    -0.37,
    -0.01,
    -0.41,
    0.36,
    -0.43,
    -0.45,
    -0.06,
    1.0,
    -0.48
   ],
   [
    0.49,
    0.44,
    0.41,
    -0.41,
    -0.28,
    -0.37,
    0.44,
    -0.25,
    0.31,
    0.24,
    0.06,
    -0.48,
    1.0
   ]
  ],
  "asof": "2026-12-14",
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
   "v": 2.0,
   "asof": "2026-12-14",
   "src": "yahoo:^GSPC"
  },
  "CHN": {
   "v": -14.3,
   "asof": "2026-12-16",
   "src": "yahoo:510300.SS"
  },
  "JPN": {
   "v": 10.1,
   "asof": "2026-12-16",
   "src": "yahoo:1306.T",
   "proxy": "TOPIX tracker"
  },
  "IND": {
   "v": -1.8,
   "asof": "2026-12-16",
   "src": "yahoo:^NSEI"
  },
  "DEU": {
   "v": 2.1,
   "asof": "2026-12-16",
   "src": "yahoo:^GDAXI"
  },
  "GBR": {
   "v": 6.2,
   "asof": "2026-12-16",
   "src": "yahoo:^FTSE"
  },
  "FRA": {
   "v": -1.1,
   "asof": "2026-12-16",
   "src": "yahoo:^FCHI"
  },
  "ITA": {
   "v": 8.3,
   "asof": "2026-12-16",
   "src": "yahoo:FTSEMIB.MI"
  },
  "CAN": {
   "v": 8.5,
   "asof": "2026-12-14",
   "src": "yahoo:^GSPTSE"
  },
  "BRA": {
   "v": 1.5,
   "asof": "2026-12-14",
   "src": "yahoo:^BVSP"
  },
  "KOR": {
   "v": 19.6,
   "asof": "2026-12-16",
   "src": "yahoo:^KS11"
  },
  "AUS": {
   "v": 0.1,
   "asof": "2026-12-16",
   "src": "yahoo:^AXJO"
  },
  "ESP": {
   "v": 8.3,
   "asof": "2026-12-16",
   "src": "yahoo:^IBEX"
  },
  "MEX": {
   "v": 6.3,
   "asof": "2026-12-14",
   "src": "yahoo:^MXX"
  },
  "IDN": {
   "v": -41.3,
   "asof": "2026-12-16",
   "src": "yahoo:^JKSE"
  },
  "NLD": {
   "v": 14.0,
   "asof": "2026-12-16",
   "src": "yahoo:^AEX"
  },
  "CHE": {
   "v": 10.6,
   "asof": "2026-12-16",
   "src": "yahoo:^SSMI"
  },
  "TWN": {
   "v": 27.3,
   "asof": "2026-12-16",
   "src": "yahoo:^TWII"
  },
  "TUR": {
   "v": -3.8,
   "asof": "2026-12-16",
   "src": "yahoo:XU100.IS"
  },
  "SGP": {
   "v": 2.3,
   "asof": "2026-12-16",
   "src": "yahoo:^STI"
  },
  "HKG": {
   "v": -14.3,
   "asof": "2026-12-16",
   "src": "yahoo:^HSI"
  },
  "SWE": {
   "v": 11.8,
   "asof": "2026-12-16",
   "src": "yahoo:^OMX"
  },
  "ZAF": {
   "v": -7.3,
   "asof": "2026-12-14",
   "src": "yahoo:^J200.JO"
  },
  "ARE": {
   "v": 21.5,
   "asof": "2026-12-14",
   "src": "yahoo:UAE",
   "proxy": "MSCI UAE ETF proxy"
  }
 },
 "failed": [
  "POL",
  "SAU"
 ]
};
