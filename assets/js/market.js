/* GENERATED FILE — do not edit by hand.
   Written by tools/fetch_market.py via .github/workflows/update-market.yml.
   Any edit here is overwritten on the next run. Curated fallbacks live in data.js.
   Generated 2026-12-29T04:14Z. */
window.MARKET = {
 "generated": "2026-12-29T04:14Z",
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
    0.38,
    0.48,
    -0.02,
    0.46,
    -0.2,
    0.59,
    0.49,
    0.06,
    -0.94,
    0.49
   ],
   [
    0.96,
    1.0,
    0.93,
    0.45,
    0.5,
    0.12,
    0.44,
    -0.21,
    0.6,
    0.44,
    0.11,
    -0.92,
    0.44
   ],
   [
    0.91,
    0.93,
    1.0,
    0.41,
    0.48,
    0.12,
    0.45,
    -0.26,
    0.6,
    0.43,
    0.04,
    -0.87,
    0.42
   ],
   [
    0.38,
    0.45,
    0.41,
    1.0,
    0.85,
    0.39,
    -0.03,
    0.16,
    0.32,
    0.09,
    0.27,
    -0.33,
    -0.29
   ],
   [
    0.48,
    0.5,
    0.48,
    0.85,
    1.0,
    0.33,
    -0.01,
    0.05,
    0.32,
    0.15,
    0.21,
    -0.46,
    -0.17
   ],
   [
    -0.02,
    0.12,
    0.12,
    0.39,
    0.33,
    1.0,
    -0.27,
    0.17,
    -0.05,
    -0.19,
    0.03,
    -0.01,
    -0.39
   ],
   [
    0.46,
    0.44,
    0.45,
    -0.03,
    -0.01,
    -0.27,
    1.0,
    -0.38,
    0.62,
    0.2,
    0.11,
    -0.39,
    0.44
   ],
   [
    -0.2,
    -0.21,
    -0.26,
    0.16,
    0.05,
    0.17,
    -0.38,
    1.0,
    -0.13,
    -0.05,
    0.05,
    0.29,
    -0.16
   ],
   [
    0.59,
    0.6,
    0.6,
    0.32,
    0.32,
    -0.05,
    0.62,
    -0.13,
    1.0,
    0.32,
    0.23,
    -0.49,
    0.3
   ],
   [
    0.49,
    0.44,
    0.43,
    0.09,
    0.15,
    -0.19,
    0.2,
    -0.05,
    0.32,
    1.0,
    -0.01,
    -0.48,
    0.26
   ],
   [
    0.06,
    0.11,
    0.04,
    0.27,
    0.21,
    0.03,
    0.11,
    0.05,
    0.23,
    -0.01,
    1.0,
    -0.03,
    0.13
   ],
   [
    -0.94,
    -0.92,
    -0.87,
    -0.33,
    -0.46,
    -0.01,
    -0.39,
    0.29,
    -0.49,
    -0.48,
    -0.03,
    1.0,
    -0.47
   ],
   [
    0.49,
    0.44,
    0.42,
    -0.29,
    -0.17,
    -0.39,
    0.44,
    -0.16,
    0.3,
    0.26,
    0.13,
    -0.47,
    1.0
   ]
  ],
  "asof": "2026-12-24",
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
   "v": 8.4,
   "asof": "2026-12-28",
   "src": "yahoo:^GSPC"
  },
  "CHN": {
   "v": -16.0,
   "asof": "2026-12-29",
   "src": "yahoo:510300.SS"
  },
  "JPN": {
   "v": 16.1,
   "asof": "2026-12-29",
   "src": "yahoo:1306.T",
   "proxy": "TOPIX tracker"
  },
  "IND": {
   "v": -2.8,
   "asof": "2026-12-29",
   "src": "yahoo:^NSEI"
  },
  "DEU": {
   "v": 8.0,
   "asof": "2026-12-28",
   "src": "yahoo:^GDAXI"
  },
  "GBR": {
   "v": 10.1,
   "asof": "2026-12-24",
   "src": "yahoo:^FTSE"
  },
  "FRA": {
   "v": 3.1,
   "asof": "2026-12-28",
   "src": "yahoo:^FCHI"
  },
  "ITA": {
   "v": 14.4,
   "asof": "2026-12-28",
   "src": "yahoo:FTSEMIB.MI"
  },
  "CAN": {
   "v": 11.8,
   "asof": "2026-12-24",
   "src": "yahoo:^GSPTSE"
  },
  "BRA": {
   "v": 3.6,
   "asof": "2026-12-28",
   "src": "yahoo:^BVSP"
  },
  "KOR": {
   "v": 23.8,
   "asof": "2026-12-29",
   "src": "yahoo:^KS11"
  },
  "AUS": {
   "v": 4.1,
   "asof": "2026-12-29",
   "src": "yahoo:^AXJO"
  },
  "ESP": {
   "v": 12.9,
   "asof": "2026-12-28",
   "src": "yahoo:^IBEX"
  },
  "MEX": {
   "v": 10.5,
   "asof": "2026-12-28",
   "src": "yahoo:^MXX"
  },
  "IDN": {
   "v": -41.2,
   "asof": "2026-12-29",
   "src": "yahoo:^JKSE"
  },
  "NLD": {
   "v": 20.3,
   "asof": "2026-12-28",
   "src": "yahoo:^AEX"
  },
  "CHE": {
   "v": 14.3,
   "asof": "2026-12-28",
   "src": "yahoo:^SSMI"
  },
  "TWN": {
   "v": 33.6,
   "asof": "2026-12-29",
   "src": "yahoo:^TWII"
  },
  "TUR": {
   "v": -1.9,
   "asof": "2026-12-28",
   "src": "yahoo:XU100.IS"
  },
  "SGP": {
   "v": 4.9,
   "asof": "2026-12-29",
   "src": "yahoo:^STI"
  },
  "HKG": {
   "v": -11.8,
   "asof": "2026-12-29",
   "src": "yahoo:^HSI"
  },
  "SWE": {
   "v": 17.1,
   "asof": "2026-12-28",
   "src": "yahoo:^OMX"
  },
  "ZAF": {
   "v": -5.1,
   "asof": "2026-12-28",
   "src": "yahoo:^J200.JO"
  },
  "ARE": {
   "v": 22.0,
   "asof": "2026-12-28",
   "src": "yahoo:UAE",
   "proxy": "MSCI UAE ETF proxy"
  }
 },
 "failed": [
  "POL",
  "SAU"
 ]
};
