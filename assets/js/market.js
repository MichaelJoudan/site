/* GENERATED FILE — do not edit by hand.
   Written by tools/fetch_market.py via .github/workflows/update-market.yml.
   Any edit here is overwritten on the next run. Curated fallbacks live in data.js.
   Generated 2026-12-02T17:32Z. */
window.MARKET = {
 "generated": "2026-12-02T17:32Z",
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
    0.88,
    0.22,
    0.3,
    0.03,
    0.49,
    -0.37,
    0.5,
    0.53,
    0.02,
    -0.94,
    0.5
   ],
   [
    0.95,
    1.0,
    0.92,
    0.32,
    0.36,
    0.17,
    0.42,
    -0.33,
    0.54,
    0.51,
    0.06,
    -0.89,
    0.45
   ],
   [
    0.88,
    0.92,
    1.0,
    0.25,
    0.3,
    0.09,
    0.45,
    -0.36,
    0.6,
    0.49,
    -0.05,
    -0.84,
    0.4
   ],
   [
    0.22,
    0.32,
    0.25,
    1.0,
    0.83,
    0.49,
    -0.14,
    0.2,
    0.1,
    0.01,
    0.3,
    -0.23,
    -0.39
   ],
   [
    0.3,
    0.36,
    0.3,
    0.83,
    1.0,
    0.44,
    -0.13,
    0.04,
    0.1,
    0.14,
    0.28,
    -0.33,
    -0.26
   ],
   [
    0.03,
    0.17,
    0.09,
    0.49,
    0.44,
    1.0,
    -0.25,
    0.11,
    -0.04,
    -0.16,
    0.37,
    -0.05,
    -0.36
   ],
   [
    0.49,
    0.42,
    0.45,
    -0.14,
    -0.13,
    -0.25,
    1.0,
    -0.37,
    0.54,
    0.52,
    -0.11,
    -0.42,
    0.45
   ],
   [
    -0.37,
    -0.33,
    -0.36,
    0.2,
    0.04,
    0.11,
    -0.37,
    1.0,
    -0.3,
    -0.32,
    0.02,
    0.36,
    -0.32
   ],
   [
    0.5,
    0.54,
    0.6,
    0.1,
    0.1,
    -0.04,
    0.54,
    -0.3,
    1.0,
    0.39,
    -0.03,
    -0.42,
    0.35
   ],
   [
    0.53,
    0.51,
    0.49,
    0.01,
    0.14,
    -0.16,
    0.52,
    -0.32,
    0.39,
    1.0,
    -0.01,
    -0.41,
    0.33
   ],
   [
    0.02,
    0.06,
    -0.05,
    0.3,
    0.28,
    0.37,
    -0.11,
    0.02,
    -0.03,
    -0.01,
    1.0,
    0.01,
    -0.08
   ],
   [
    -0.94,
    -0.89,
    -0.84,
    -0.23,
    -0.33,
    -0.05,
    -0.42,
    0.36,
    -0.42,
    -0.41,
    0.01,
    1.0,
    -0.48
   ],
   [
    0.5,
    0.45,
    0.4,
    -0.39,
    -0.26,
    -0.36,
    0.45,
    -0.32,
    0.35,
    0.33,
    -0.08,
    -0.48,
    1.0
   ]
  ],
  "asof": "2026-11-30",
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
   "v": 8.3,
   "asof": "2026-12-02",
   "src": "yahoo:^GSPC"
  },
  "CHN": {
   "v": -12.5,
   "asof": "2026-12-01",
   "src": "yahoo:510300.SS"
  },
  "JPN": {
   "v": 14.8,
   "asof": "2026-12-01",
   "src": "yahoo:1306.T",
   "proxy": "TOPIX tracker"
  },
  "IND": {
   "v": -1.8,
   "asof": "2026-12-02",
   "src": "yahoo:^NSEI"
  },
  "DEU": {
   "v": 5.4,
   "asof": "2026-12-02",
   "src": "yahoo:^GDAXI"
  },
  "GBR": {
   "v": 10.0,
   "asof": "2026-12-02",
   "src": "yahoo:^FTSE"
  },
  "FRA": {
   "v": 2.6,
   "asof": "2026-12-02",
   "src": "yahoo:^FCHI"
  },
  "ITA": {
   "v": 12.2,
   "asof": "2026-12-02",
   "src": "yahoo:FTSEMIB.MI"
  },
  "CAN": {
   "v": 11.4,
   "asof": "2026-12-02",
   "src": "yahoo:^GSPTSE"
  },
  "BRA": {
   "v": 7.7,
   "asof": "2026-12-02",
   "src": "yahoo:^BVSP"
  },
  "KOR": {
   "v": 25.4,
   "asof": "2026-12-01",
   "src": "yahoo:^KS11"
  },
  "AUS": {
   "v": 4.0,
   "asof": "2026-12-02",
   "src": "yahoo:^AXJO"
  },
  "ESP": {
   "v": 13.5,
   "asof": "2026-12-02",
   "src": "yahoo:^IBEX"
  },
  "MEX": {
   "v": 11.6,
   "asof": "2026-12-02",
   "src": "yahoo:^MXX"
  },
  "IDN": {
   "v": -36.7,
   "asof": "2026-12-01",
   "src": "yahoo:^JKSE"
  },
  "NLD": {
   "v": 17.3,
   "asof": "2026-12-02",
   "src": "yahoo:^AEX"
  },
  "CHE": {
   "v": 14.2,
   "asof": "2026-12-02",
   "src": "yahoo:^SSMI"
  },
  "TWN": {
   "v": 43.4,
   "asof": "2026-12-01",
   "src": "yahoo:^TWII"
  },
  "TUR": {
   "v": -1.4,
   "asof": "2026-12-02",
   "src": "yahoo:XU100.IS"
  },
  "SGP": {
   "v": 7.6,
   "asof": "2026-12-01",
   "src": "yahoo:^STI"
  },
  "HKG": {
   "v": -11.0,
   "asof": "2026-12-01",
   "src": "yahoo:^HSI"
  },
  "SWE": {
   "v": 15.7,
   "asof": "2026-12-02",
   "src": "yahoo:^OMX"
  },
  "ZAF": {
   "v": -5.5,
   "asof": "2026-12-02",
   "src": "yahoo:^J200.JO"
  },
  "ARE": {
   "v": 19.0,
   "asof": "2026-12-02",
   "src": "yahoo:UAE",
   "proxy": "MSCI UAE ETF proxy"
  }
 },
 "failed": [
  "POL",
  "SAU"
 ]
};
