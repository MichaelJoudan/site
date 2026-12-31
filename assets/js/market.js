/* GENERATED FILE — do not edit by hand.
   Written by tools/fetch_market.py via .github/workflows/update-market.yml.
   Any edit here is overwritten on the next run. Curated fallbacks live in data.js.
   Generated 2026-12-31T02:49Z. */
window.MARKET = {
 "generated": "2026-12-31T02:49Z",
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
    0.45,
    -0.19,
    0.59,
    0.49,
    0.07,
    -0.94,
    0.5
   ],
   [
    0.96,
    1.0,
    0.93,
    0.49,
    0.55,
    0.12,
    0.43,
    -0.2,
    0.59,
    0.44,
    0.11,
    -0.92,
    0.45
   ],
   [
    0.91,
    0.93,
    1.0,
    0.47,
    0.55,
    0.14,
    0.44,
    -0.24,
    0.6,
    0.42,
    0.06,
    -0.87,
    0.41
   ],
   [
    0.42,
    0.49,
    0.47,
    1.0,
    0.84,
    0.37,
    -0.01,
    0.11,
    0.36,
    0.11,
    0.23,
    -0.37,
    -0.21
   ],
   [
    0.52,
    0.55,
    0.55,
    0.84,
    1.0,
    0.31,
    0.02,
    -0.01,
    0.37,
    0.17,
    0.17,
    -0.5,
    -0.09
   ],
   [
    -0.02,
    0.12,
    0.14,
    0.37,
    0.31,
    1.0,
    -0.27,
    0.14,
    -0.05,
    -0.18,
    0.02,
    -0.01,
    -0.37
   ],
   [
    0.45,
    0.43,
    0.44,
    -0.01,
    0.02,
    -0.27,
    1.0,
    -0.37,
    0.63,
    0.2,
    0.12,
    -0.39,
    0.44
   ],
   [
    -0.19,
    -0.2,
    -0.24,
    0.11,
    -0.01,
    0.14,
    -0.37,
    1.0,
    -0.12,
    -0.04,
    0.01,
    0.29,
    -0.11
   ],
   [
    0.59,
    0.59,
    0.6,
    0.36,
    0.37,
    -0.05,
    0.63,
    -0.12,
    1.0,
    0.31,
    0.24,
    -0.49,
    0.3
   ],
   [
    0.49,
    0.44,
    0.42,
    0.11,
    0.17,
    -0.18,
    0.2,
    -0.04,
    0.31,
    1.0,
    -0.01,
    -0.48,
    0.25
   ],
   [
    0.07,
    0.11,
    0.06,
    0.23,
    0.17,
    0.02,
    0.12,
    0.01,
    0.24,
    -0.01,
    1.0,
    -0.04,
    0.2
   ],
   [
    -0.94,
    -0.92,
    -0.87,
    -0.37,
    -0.5,
    -0.01,
    -0.39,
    0.29,
    -0.49,
    -0.48,
    -0.04,
    1.0,
    -0.48
   ],
   [
    0.5,
    0.45,
    0.41,
    -0.21,
    -0.09,
    -0.37,
    0.44,
    -0.11,
    0.3,
    0.25,
    0.2,
    -0.48,
    1.0
   ]
  ],
  "asof": "2026-12-29",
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
   "v": 7.1,
   "asof": "2026-12-30",
   "src": "yahoo:^GSPC"
  },
  "CHN": {
   "v": -15.3,
   "asof": "2026-12-31",
   "src": "yahoo:510300.SS"
  },
  "JPN": {
   "v": 17.2,
   "asof": "2026-12-30",
   "src": "yahoo:1306.T",
   "proxy": "TOPIX tracker"
  },
  "IND": {
   "v": -4.0,
   "asof": "2026-12-30",
   "src": "yahoo:^NSEI"
  },
  "DEU": {
   "v": 8.6,
   "asof": "2026-12-30",
   "src": "yahoo:^GDAXI"
  },
  "GBR": {
   "v": 10.2,
   "asof": "2026-12-30",
   "src": "yahoo:^FTSE"
  },
  "FRA": {
   "v": 3.1,
   "asof": "2026-12-30",
   "src": "yahoo:^FCHI"
  },
  "ITA": {
   "v": 15.0,
   "asof": "2026-12-30",
   "src": "yahoo:FTSEMIB.MI"
  },
  "CAN": {
   "v": 11.4,
   "asof": "2026-12-30",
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
   "v": 3.0,
   "asof": "2026-12-31",
   "src": "yahoo:^AXJO"
  },
  "ESP": {
   "v": 13.1,
   "asof": "2026-12-30",
   "src": "yahoo:^IBEX"
  },
  "MEX": {
   "v": 9.8,
   "asof": "2026-12-30",
   "src": "yahoo:^MXX"
  },
  "IDN": {
   "v": -40.4,
   "asof": "2026-12-30",
   "src": "yahoo:^JKSE"
  },
  "NLD": {
   "v": 20.6,
   "asof": "2026-12-30",
   "src": "yahoo:^AEX"
  },
  "CHE": {
   "v": 13.9,
   "asof": "2026-12-30",
   "src": "yahoo:^SSMI"
  },
  "TWN": {
   "v": 33.8,
   "asof": "2026-12-31",
   "src": "yahoo:^TWII"
  },
  "TUR": {
   "v": 2.3,
   "asof": "2026-12-30",
   "src": "yahoo:XU100.IS"
  },
  "SGP": {
   "v": 4.1,
   "asof": "2026-12-31",
   "src": "yahoo:^STI"
  },
  "HKG": {
   "v": -11.7,
   "asof": "2026-12-31",
   "src": "yahoo:^HSI"
  },
  "SWE": {
   "v": 17.3,
   "asof": "2026-12-30",
   "src": "yahoo:^OMX"
  },
  "ZAF": {
   "v": -5.1,
   "asof": "2026-12-30",
   "src": "yahoo:^J200.JO"
  },
  "ARE": {
   "v": 21.8,
   "asof": "2026-12-30",
   "src": "yahoo:UAE",
   "proxy": "MSCI UAE ETF proxy"
  }
 },
 "failed": [
  "POL",
  "SAU"
 ]
};
