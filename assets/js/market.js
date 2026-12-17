/* GENERATED FILE — do not edit by hand.
   Written by tools/fetch_market.py via .github/workflows/update-market.yml.
   Any edit here is overwritten on the next run. Curated fallbacks live in data.js.
   Generated 2026-12-17T02:31Z. */
window.MARKET = {
 "generated": "2026-12-17T02:31Z",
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
    0.92,
    0.28,
    0.39,
    0.02,
    0.46,
    -0.32,
    0.53,
    0.53,
    0.1,
    -0.94,
    0.49
   ],
   [
    0.95,
    1.0,
    0.94,
    0.35,
    0.43,
    0.16,
    0.44,
    -0.33,
    0.56,
    0.52,
    0.15,
    -0.91,
    0.44
   ],
   [
    0.92,
    0.94,
    1.0,
    0.29,
    0.37,
    0.13,
    0.46,
    -0.36,
    0.6,
    0.49,
    0.06,
    -0.86,
    0.41
   ],
   [
    0.28,
    0.35,
    0.29,
    1.0,
    0.84,
    0.47,
    -0.07,
    0.18,
    0.13,
    0.07,
    0.31,
    -0.26,
    -0.41
   ],
   [
    0.39,
    0.43,
    0.37,
    0.84,
    1.0,
    0.44,
    -0.05,
    0.04,
    0.13,
    0.22,
    0.29,
    -0.38,
    -0.28
   ],
   [
    0.02,
    0.16,
    0.13,
    0.47,
    0.44,
    1.0,
    -0.17,
    0.17,
    -0.0,
    -0.09,
    0.13,
    -0.01,
    -0.38
   ],
   [
    0.46,
    0.44,
    0.46,
    -0.07,
    -0.05,
    -0.17,
    1.0,
    -0.4,
    0.6,
    0.18,
    0.08,
    -0.4,
    0.44
   ],
   [
    -0.32,
    -0.33,
    -0.36,
    0.18,
    0.04,
    0.17,
    -0.4,
    1.0,
    -0.26,
    -0.24,
    0.06,
    0.35,
    -0.25
   ],
   [
    0.53,
    0.56,
    0.6,
    0.13,
    0.13,
    -0.0,
    0.6,
    -0.26,
    1.0,
    0.32,
    0.19,
    -0.45,
    0.32
   ],
   [
    0.53,
    0.52,
    0.49,
    0.07,
    0.22,
    -0.09,
    0.18,
    -0.24,
    0.32,
    1.0,
    0.12,
    -0.44,
    0.24
   ],
   [
    0.1,
    0.15,
    0.06,
    0.31,
    0.29,
    0.13,
    0.08,
    0.06,
    0.19,
    0.12,
    1.0,
    -0.04,
    0.06
   ],
   [
    -0.94,
    -0.91,
    -0.86,
    -0.26,
    -0.38,
    -0.01,
    -0.4,
    0.35,
    -0.45,
    -0.44,
    -0.04,
    1.0,
    -0.48
   ],
   [
    0.49,
    0.44,
    0.41,
    -0.41,
    -0.28,
    -0.38,
    0.44,
    -0.25,
    0.32,
    0.24,
    0.06,
    -0.48,
    1.0
   ]
  ],
  "asof": "2026-12-15",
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
   "v": 1.9,
   "asof": "2026-12-16",
   "src": "yahoo:^GSPC"
  },
  "CHN": {
   "v": -14.0,
   "asof": "2026-12-17",
   "src": "yahoo:510300.SS"
  },
  "JPN": {
   "v": 11.8,
   "asof": "2026-12-17",
   "src": "yahoo:1306.T",
   "proxy": "TOPIX tracker"
  },
  "IND": {
   "v": -1.8,
   "asof": "2026-12-16",
   "src": "yahoo:^NSEI"
  },
  "DEU": {
   "v": 1.4,
   "asof": "2026-12-16",
   "src": "yahoo:^GDAXI"
  },
  "GBR": {
   "v": 5.7,
   "asof": "2026-12-16",
   "src": "yahoo:^FTSE"
  },
  "FRA": {
   "v": -1.7,
   "asof": "2026-12-16",
   "src": "yahoo:^FCHI"
  },
  "ITA": {
   "v": 7.4,
   "asof": "2026-12-16",
   "src": "yahoo:FTSEMIB.MI"
  },
  "CAN": {
   "v": 8.0,
   "asof": "2026-12-16",
   "src": "yahoo:^GSPTSE"
  },
  "BRA": {
   "v": 1.5,
   "asof": "2026-12-16",
   "src": "yahoo:^BVSP"
  },
  "KOR": {
   "v": 22.1,
   "asof": "2026-12-17",
   "src": "yahoo:^KS11"
  },
  "AUS": {
   "v": 0.4,
   "asof": "2026-12-17",
   "src": "yahoo:^AXJO"
  },
  "ESP": {
   "v": 7.7,
   "asof": "2026-12-16",
   "src": "yahoo:^IBEX"
  },
  "MEX": {
   "v": 4.9,
   "asof": "2026-12-16",
   "src": "yahoo:^MXX"
  },
  "IDN": {
   "v": -41.4,
   "asof": "2026-12-17",
   "src": "yahoo:^JKSE"
  },
  "NLD": {
   "v": 14.0,
   "asof": "2026-12-16",
   "src": "yahoo:^AEX"
  },
  "CHE": {
   "v": 10.4,
   "asof": "2026-12-16",
   "src": "yahoo:^SSMI"
  },
  "TWN": {
   "v": 31.6,
   "asof": "2026-12-17",
   "src": "yahoo:^TWII"
  },
  "TUR": {
   "v": -4.9,
   "asof": "2026-12-16",
   "src": "yahoo:XU100.IS"
  },
  "SGP": {
   "v": 1.1,
   "asof": "2026-12-17",
   "src": "yahoo:^STI"
  },
  "HKG": {
   "v": -14.7,
   "asof": "2026-12-17",
   "src": "yahoo:^HSI"
  },
  "SWE": {
   "v": 11.4,
   "asof": "2026-12-16",
   "src": "yahoo:^OMX"
  },
  "ZAF": {
   "v": -7.8,
   "asof": "2026-12-15",
   "src": "yahoo:^J200.JO"
  },
  "ARE": {
   "v": 21.3,
   "asof": "2026-12-16",
   "src": "yahoo:UAE",
   "proxy": "MSCI UAE ETF proxy"
  }
 },
 "failed": [
  "POL",
  "SAU"
 ]
};
