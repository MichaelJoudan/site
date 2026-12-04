/* GENERATED FILE — do not edit by hand.
   Written by tools/fetch_market.py via .github/workflows/update-market.yml.
   Any edit here is overwritten on the next run. Curated fallbacks live in data.js.
   Generated 2026-12-04T11:05Z. */
window.MARKET = {
 "generated": "2026-12-04T11:05Z",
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
    0.25,
    0.31,
    0.05,
    0.5,
    -0.37,
    0.5,
    0.59,
    0.04,
    -0.94,
    0.47
   ],
   [
    0.95,
    1.0,
    0.93,
    0.34,
    0.37,
    0.19,
    0.42,
    -0.33,
    0.53,
    0.56,
    0.06,
    -0.89,
    0.41
   ],
   [
    0.89,
    0.93,
    1.0,
    0.28,
    0.31,
    0.13,
    0.42,
    -0.37,
    0.6,
    0.49,
    -0.04,
    -0.84,
    0.37
   ],
   [
    0.25,
    0.34,
    0.28,
    1.0,
    0.84,
    0.48,
    -0.12,
    0.18,
    0.12,
    0.04,
    0.27,
    -0.27,
    -0.4
   ],
   [
    0.31,
    0.37,
    0.31,
    0.84,
    1.0,
    0.47,
    -0.13,
    0.04,
    0.11,
    0.16,
    0.28,
    -0.35,
    -0.29
   ],
   [
    0.05,
    0.19,
    0.13,
    0.48,
    0.47,
    1.0,
    -0.18,
    0.12,
    -0.03,
    -0.07,
    0.32,
    -0.08,
    -0.35
   ],
   [
    0.5,
    0.42,
    0.42,
    -0.12,
    -0.13,
    -0.18,
    1.0,
    -0.39,
    0.55,
    0.48,
    -0.05,
    -0.41,
    0.45
   ],
   [
    -0.37,
    -0.33,
    -0.37,
    0.18,
    0.04,
    0.12,
    -0.39,
    1.0,
    -0.3,
    -0.37,
    0.02,
    0.36,
    -0.3
   ],
   [
    0.5,
    0.53,
    0.6,
    0.12,
    0.11,
    -0.03,
    0.55,
    -0.3,
    1.0,
    0.41,
    -0.0,
    -0.43,
    0.34
   ],
   [
    0.59,
    0.56,
    0.49,
    0.04,
    0.16,
    -0.07,
    0.48,
    -0.37,
    0.41,
    1.0,
    0.03,
    -0.44,
    0.32
   ],
   [
    0.04,
    0.06,
    -0.04,
    0.27,
    0.28,
    0.32,
    -0.05,
    0.02,
    -0.0,
    0.03,
    1.0,
    -0.02,
    -0.03
   ],
   [
    -0.94,
    -0.89,
    -0.84,
    -0.27,
    -0.35,
    -0.08,
    -0.41,
    0.36,
    -0.43,
    -0.44,
    -0.02,
    1.0,
    -0.44
   ],
   [
    0.47,
    0.41,
    0.37,
    -0.4,
    -0.29,
    -0.35,
    0.45,
    -0.3,
    0.34,
    0.32,
    -0.03,
    -0.44,
    1.0
   ]
  ],
  "asof": "2026-12-02",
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
   "v": 8.2,
   "asof": "2026-12-03",
   "src": "yahoo:^GSPC"
  },
  "CHN": {
   "v": -14.2,
   "asof": "2026-12-04",
   "src": "yahoo:510300.SS"
  },
  "JPN": {
   "v": 14.9,
   "asof": "2026-12-04",
   "src": "yahoo:1306.T",
   "proxy": "TOPIX tracker"
  },
  "IND": {
   "v": -1.6,
   "asof": "2026-12-04",
   "src": "yahoo:^NSEI"
  },
  "DEU": {
   "v": 5.7,
   "asof": "2026-12-04",
   "src": "yahoo:^GDAXI"
  },
  "GBR": {
   "v": 10.5,
   "asof": "2026-12-04",
   "src": "yahoo:^FTSE"
  },
  "FRA": {
   "v": 2.8,
   "asof": "2026-12-04",
   "src": "yahoo:^FCHI"
  },
  "ITA": {
   "v": 11.1,
   "asof": "2026-12-04",
   "src": "yahoo:FTSEMIB.MI"
  },
  "CAN": {
   "v": 11.9,
   "asof": "2026-12-03",
   "src": "yahoo:^GSPTSE"
  },
  "BRA": {
   "v": 5.9,
   "asof": "2026-12-03",
   "src": "yahoo:^BVSP"
  },
  "KOR": {
   "v": 24.4,
   "asof": "2026-12-04",
   "src": "yahoo:^KS11"
  },
  "AUS": {
   "v": 5.1,
   "asof": "2026-12-04",
   "src": "yahoo:^AXJO"
  },
  "ESP": {
   "v": 13.1,
   "asof": "2026-12-04",
   "src": "yahoo:^IBEX"
  },
  "MEX": {
   "v": 11.5,
   "asof": "2026-12-03",
   "src": "yahoo:^MXX"
  },
  "IDN": {
   "v": -37.4,
   "asof": "2026-12-04",
   "src": "yahoo:^JKSE"
  },
  "NLD": {
   "v": 17.6,
   "asof": "2026-12-04",
   "src": "yahoo:^AEX"
  },
  "CHE": {
   "v": 14.5,
   "asof": "2026-12-04",
   "src": "yahoo:^SSMI"
  },
  "TWN": {
   "v": 41.4,
   "asof": "2026-12-04",
   "src": "yahoo:^TWII"
  },
  "TUR": {
   "v": -3.3,
   "asof": "2026-12-04",
   "src": "yahoo:XU100.IS"
  },
  "SGP": {
   "v": 7.8,
   "asof": "2026-12-04",
   "src": "yahoo:^STI"
  },
  "HKG": {
   "v": -13.1,
   "asof": "2026-12-04",
   "src": "yahoo:^HSI"
  },
  "SWE": {
   "v": 16.5,
   "asof": "2026-12-04",
   "src": "yahoo:^OMX"
  },
  "ZAF": {
   "v": -6.2,
   "asof": "2026-12-04",
   "src": "yahoo:^J200.JO"
  },
  "ARE": {
   "v": 20.2,
   "asof": "2026-12-03",
   "src": "yahoo:UAE",
   "proxy": "MSCI UAE ETF proxy"
  }
 },
 "failed": [
  "POL",
  "SAU"
 ]
};
