/* GENERATED FILE — do not edit by hand.
   Written by tools/fetch_market.py via .github/workflows/update-market.yml.
   Any edit here is overwritten on the next run. Curated fallbacks live in data.js.
   Generated 2026-12-22T03:22Z. */
window.MARKET = {
 "generated": "2026-12-22T03:22Z",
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
    0.92,
    0.35,
    0.45,
    -0.02,
    0.44,
    -0.21,
    0.59,
    0.53,
    0.09,
    -0.93,
    0.48
   ],
   [
    0.96,
    1.0,
    0.94,
    0.42,
    0.49,
    0.12,
    0.42,
    -0.23,
    0.6,
    0.53,
    0.15,
    -0.9,
    0.44
   ],
   [
    0.92,
    0.94,
    1.0,
    0.38,
    0.47,
    0.12,
    0.44,
    -0.28,
    0.61,
    0.5,
    0.08,
    -0.86,
    0.42
   ],
   [
    0.35,
    0.42,
    0.38,
    1.0,
    0.84,
    0.41,
    -0.03,
    0.16,
    0.28,
    0.09,
    0.27,
    -0.31,
    -0.33
   ],
   [
    0.45,
    0.49,
    0.47,
    0.84,
    1.0,
    0.37,
    0.01,
    0.01,
    0.3,
    0.24,
    0.27,
    -0.43,
    -0.2
   ],
   [
    -0.02,
    0.12,
    0.12,
    0.41,
    0.37,
    1.0,
    -0.24,
    0.17,
    -0.03,
    -0.1,
    0.08,
    0.0,
    -0.37
   ],
   [
    0.44,
    0.42,
    0.44,
    -0.03,
    0.01,
    -0.24,
    1.0,
    -0.38,
    0.62,
    0.19,
    0.12,
    -0.39,
    0.44
   ],
   [
    -0.21,
    -0.23,
    -0.28,
    0.16,
    0.01,
    0.17,
    -0.38,
    1.0,
    -0.15,
    -0.2,
    0.0,
    0.28,
    -0.17
   ],
   [
    0.59,
    0.6,
    0.61,
    0.28,
    0.3,
    -0.03,
    0.62,
    -0.15,
    1.0,
    0.35,
    0.27,
    -0.48,
    0.31
   ],
   [
    0.53,
    0.53,
    0.5,
    0.09,
    0.24,
    -0.1,
    0.19,
    -0.2,
    0.35,
    1.0,
    0.12,
    -0.46,
    0.23
   ],
   [
    0.09,
    0.15,
    0.08,
    0.27,
    0.27,
    0.08,
    0.12,
    0.0,
    0.27,
    0.12,
    1.0,
    -0.03,
    0.11
   ],
   [
    -0.93,
    -0.9,
    -0.86,
    -0.31,
    -0.43,
    0.0,
    -0.39,
    0.28,
    -0.48,
    -0.46,
    -0.03,
    1.0,
    -0.47
   ],
   [
    0.48,
    0.44,
    0.42,
    -0.33,
    -0.2,
    -0.37,
    0.44,
    -0.17,
    0.31,
    0.23,
    0.11,
    -0.47,
    1.0
   ]
  ],
  "asof": "2026-12-18",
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
   "v": 7.4,
   "asof": "2026-12-21",
   "src": "yahoo:^GSPC"
  },
  "CHN": {
   "v": -14.8,
   "asof": "2026-12-22",
   "src": "yahoo:510300.SS"
  },
  "JPN": {
   "v": 15.6,
   "asof": "2026-12-22",
   "src": "yahoo:1306.T",
   "proxy": "TOPIX tracker"
  },
  "IND": {
   "v": -2.2,
   "asof": "2026-12-21",
   "src": "yahoo:^NSEI"
  },
  "DEU": {
   "v": 5.3,
   "asof": "2026-12-21",
   "src": "yahoo:^GDAXI"
  },
  "GBR": {
   "v": 8.3,
   "asof": "2026-12-21",
   "src": "yahoo:^FTSE"
  },
  "FRA": {
   "v": 0.9,
   "asof": "2026-12-21",
   "src": "yahoo:^FCHI"
  },
  "ITA": {
   "v": 12.0,
   "asof": "2026-12-21",
   "src": "yahoo:FTSEMIB.MI"
  },
  "CAN": {
   "v": 10.2,
   "asof": "2026-12-21",
   "src": "yahoo:^GSPTSE"
  },
  "BRA": {
   "v": 3.9,
   "asof": "2026-12-21",
   "src": "yahoo:^BVSP"
  },
  "KOR": {
   "v": 23.4,
   "asof": "2026-12-22",
   "src": "yahoo:^KS11"
  },
  "AUS": {
   "v": 1.9,
   "asof": "2026-12-22",
   "src": "yahoo:^AXJO"
  },
  "ESP": {
   "v": 10.6,
   "asof": "2026-12-21",
   "src": "yahoo:^IBEX"
  },
  "MEX": {
   "v": 8.3,
   "asof": "2026-12-21",
   "src": "yahoo:^MXX"
  },
  "IDN": {
   "v": -40.3,
   "asof": "2026-12-22",
   "src": "yahoo:^JKSE"
  },
  "NLD": {
   "v": 17.8,
   "asof": "2026-12-21",
   "src": "yahoo:^AEX"
  },
  "CHE": {
   "v": 11.7,
   "asof": "2026-12-21",
   "src": "yahoo:^SSMI"
  },
  "TWN": {
   "v": 35.6,
   "asof": "2026-12-22",
   "src": "yahoo:^TWII"
  },
  "TUR": {
   "v": -1.5,
   "asof": "2026-12-21",
   "src": "yahoo:XU100.IS"
  },
  "SGP": {
   "v": 3.0,
   "asof": "2026-12-22",
   "src": "yahoo:^STI"
  },
  "HKG": {
   "v": -13.0,
   "asof": "2026-12-22",
   "src": "yahoo:^HSI"
  },
  "SWE": {
   "v": 14.6,
   "asof": "2026-12-21",
   "src": "yahoo:^OMX"
  },
  "ZAF": {
   "v": -6.3,
   "asof": "2026-12-21",
   "src": "yahoo:^J200.JO"
  },
  "ARE": {
   "v": 19.7,
   "asof": "2026-12-21",
   "src": "yahoo:UAE",
   "proxy": "MSCI UAE ETF proxy"
  }
 },
 "failed": [
  "POL",
  "SAU"
 ]
};
