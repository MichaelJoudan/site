/* GENERATED FILE — do not edit by hand.
   Written by tools/fetch_market.py via .github/workflows/update-market.yml.
   Any edit here is overwritten on the next run. Curated fallbacks live in data.js.
   Generated 2026-12-23T02:33Z. */
window.MARKET = {
 "generated": "2026-12-23T02:33Z",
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
    0.46,
    -0.03,
    0.44,
    -0.21,
    0.6,
    0.53,
    0.1,
    -0.93,
    0.48
   ],
   [
    0.96,
    1.0,
    0.94,
    0.42,
    0.5,
    0.12,
    0.42,
    -0.22,
    0.61,
    0.52,
    0.16,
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
    0.43,
    -0.27,
    0.62,
    0.5,
    0.09,
    -0.86,
    0.42
   ],
   [
    0.35,
    0.42,
    0.38,
    1.0,
    0.84,
    0.4,
    -0.03,
    0.16,
    0.28,
    0.09,
    0.27,
    -0.31,
    -0.32
   ],
   [
    0.46,
    0.5,
    0.47,
    0.84,
    1.0,
    0.36,
    0.0,
    0.01,
    0.3,
    0.24,
    0.26,
    -0.43,
    -0.19
   ],
   [
    -0.03,
    0.12,
    0.12,
    0.4,
    0.36,
    1.0,
    -0.23,
    0.16,
    -0.03,
    -0.1,
    0.08,
    0.0,
    -0.38
   ],
   [
    0.44,
    0.42,
    0.43,
    -0.03,
    0.0,
    -0.23,
    1.0,
    -0.38,
    0.61,
    0.19,
    0.12,
    -0.38,
    0.44
   ],
   [
    -0.21,
    -0.22,
    -0.27,
    0.16,
    0.01,
    0.16,
    -0.38,
    1.0,
    -0.16,
    -0.2,
    -0.02,
    0.28,
    -0.16
   ],
   [
    0.6,
    0.61,
    0.62,
    0.28,
    0.3,
    -0.03,
    0.61,
    -0.16,
    1.0,
    0.35,
    0.26,
    -0.49,
    0.32
   ],
   [
    0.53,
    0.52,
    0.5,
    0.09,
    0.24,
    -0.1,
    0.19,
    -0.2,
    0.35,
    1.0,
    0.13,
    -0.46,
    0.22
   ],
   [
    0.1,
    0.16,
    0.09,
    0.27,
    0.26,
    0.08,
    0.12,
    -0.02,
    0.26,
    0.13,
    1.0,
    -0.04,
    0.13
   ],
   [
    -0.93,
    -0.9,
    -0.86,
    -0.31,
    -0.43,
    0.0,
    -0.38,
    0.28,
    -0.49,
    -0.46,
    -0.04,
    1.0,
    -0.47
   ],
   [
    0.48,
    0.44,
    0.42,
    -0.32,
    -0.19,
    -0.38,
    0.44,
    -0.16,
    0.32,
    0.22,
    0.13,
    -0.47,
    1.0
   ]
  ],
  "asof": "2026-12-21",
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
   "v": 6.9,
   "asof": "2026-12-22",
   "src": "yahoo:^GSPC"
  },
  "CHN": {
   "v": -15.0,
   "asof": "2026-12-23",
   "src": "yahoo:510300.SS"
  },
  "JPN": {
   "v": 14.7,
   "asof": "2026-12-23",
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
   "asof": "2026-12-22",
   "src": "yahoo:^GSPTSE"
  },
  "BRA": {
   "v": 3.0,
   "asof": "2026-12-22",
   "src": "yahoo:^BVSP"
  },
  "KOR": {
   "v": 23.6,
   "asof": "2026-12-23",
   "src": "yahoo:^KS11"
  },
  "AUS": {
   "v": 2.8,
   "asof": "2026-12-23",
   "src": "yahoo:^AXJO"
  },
  "ESP": {
   "v": 10.6,
   "asof": "2026-12-21",
   "src": "yahoo:^IBEX"
  },
  "MEX": {
   "v": 9.9,
   "asof": "2026-12-22",
   "src": "yahoo:^MXX"
  },
  "IDN": {
   "v": -39.5,
   "asof": "2026-12-23",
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
   "v": 29.9,
   "asof": "2026-12-23",
   "src": "yahoo:^TWII"
  },
  "TUR": {
   "v": -1.5,
   "asof": "2026-12-21",
   "src": "yahoo:XU100.IS"
  },
  "SGP": {
   "v": 3.3,
   "asof": "2026-12-23",
   "src": "yahoo:^STI"
  },
  "HKG": {
   "v": -11.2,
   "asof": "2026-12-23",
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
