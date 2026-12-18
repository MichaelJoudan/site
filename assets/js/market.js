/* GENERATED FILE — do not edit by hand.
   Written by tools/fetch_market.py via .github/workflows/update-market.yml.
   Any edit here is overwritten on the next run. Curated fallbacks live in data.js.
   Generated 2026-12-18T01:31Z. */
window.MARKET = {
 "generated": "2026-12-18T01:31Z",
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
    0.3,
    0.4,
    0.05,
    0.42,
    -0.3,
    0.53,
    0.53,
    0.09,
    -0.94,
    0.49
   ],
   [
    0.96,
    1.0,
    0.94,
    0.37,
    0.43,
    0.19,
    0.4,
    -0.3,
    0.56,
    0.52,
    0.15,
    -0.9,
    0.44
   ],
   [
    0.92,
    0.94,
    1.0,
    0.3,
    0.38,
    0.16,
    0.42,
    -0.33,
    0.6,
    0.49,
    0.05,
    -0.86,
    0.42
   ],
   [
    0.3,
    0.37,
    0.3,
    1.0,
    0.84,
    0.48,
    -0.1,
    0.19,
    0.13,
    0.07,
    0.3,
    -0.27,
    -0.4
   ],
   [
    0.4,
    0.43,
    0.38,
    0.84,
    1.0,
    0.45,
    -0.07,
    0.04,
    0.13,
    0.22,
    0.29,
    -0.39,
    -0.27
   ],
   [
    0.05,
    0.19,
    0.16,
    0.48,
    0.45,
    1.0,
    -0.2,
    0.22,
    0.01,
    -0.08,
    0.11,
    -0.03,
    -0.36
   ],
   [
    0.42,
    0.4,
    0.42,
    -0.1,
    -0.07,
    -0.2,
    1.0,
    -0.43,
    0.59,
    0.18,
    0.09,
    -0.38,
    0.43
   ],
   [
    -0.3,
    -0.3,
    -0.33,
    0.19,
    0.04,
    0.22,
    -0.43,
    1.0,
    -0.28,
    -0.24,
    0.06,
    0.33,
    -0.24
   ],
   [
    0.53,
    0.56,
    0.6,
    0.13,
    0.13,
    0.01,
    0.59,
    -0.28,
    1.0,
    0.32,
    0.19,
    -0.46,
    0.33
   ],
   [
    0.53,
    0.52,
    0.49,
    0.07,
    0.22,
    -0.08,
    0.18,
    -0.24,
    0.32,
    1.0,
    0.12,
    -0.45,
    0.24
   ],
   [
    0.09,
    0.15,
    0.05,
    0.3,
    0.29,
    0.11,
    0.09,
    0.06,
    0.19,
    0.12,
    1.0,
    -0.04,
    0.05
   ],
   [
    -0.94,
    -0.9,
    -0.86,
    -0.27,
    -0.39,
    -0.03,
    -0.38,
    0.33,
    -0.46,
    -0.45,
    -0.04,
    1.0,
    -0.48
   ],
   [
    0.49,
    0.44,
    0.42,
    -0.4,
    -0.27,
    -0.36,
    0.43,
    -0.24,
    0.33,
    0.24,
    0.05,
    -0.48,
    1.0
   ]
  ],
  "asof": "2026-12-16",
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
   "v": 5.1,
   "asof": "2026-12-17",
   "src": "yahoo:^GSPC"
  },
  "CHN": {
   "v": -14.3,
   "asof": "2026-12-16",
   "src": "yahoo:510300.SS"
  },
  "JPN": {
   "v": 13.2,
   "asof": "2026-12-18",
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
   "v": 8.9,
   "asof": "2026-12-17",
   "src": "yahoo:^GSPTSE"
  },
  "BRA": {
   "v": 2.4,
   "asof": "2026-12-17",
   "src": "yahoo:^BVSP"
  },
  "KOR": {
   "v": 23.3,
   "asof": "2026-12-18",
   "src": "yahoo:^KS11"
  },
  "AUS": {
   "v": 0.8,
   "asof": "2026-12-18",
   "src": "yahoo:^AXJO"
  },
  "ESP": {
   "v": 7.7,
   "asof": "2026-12-16",
   "src": "yahoo:^IBEX"
  },
  "MEX": {
   "v": 6.0,
   "asof": "2026-12-17",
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
   "v": 10.4,
   "asof": "2026-12-16",
   "src": "yahoo:^SSMI"
  },
  "TWN": {
   "v": 34.7,
   "asof": "2026-12-18",
   "src": "yahoo:^TWII"
  },
  "TUR": {
   "v": -4.9,
   "asof": "2026-12-16",
   "src": "yahoo:XU100.IS"
  },
  "SGP": {
   "v": 1.4,
   "asof": "2026-12-18",
   "src": "yahoo:^STI"
  },
  "HKG": {
   "v": -14.3,
   "asof": "2026-12-16",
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
