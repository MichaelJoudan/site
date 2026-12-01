/* GENERATED FILE — do not edit by hand.
   Written by tools/fetch_market.py via .github/workflows/update-market.yml.
   Any edit here is overwritten on the next run. Curated fallbacks live in data.js.
   Generated 2026-12-01T10:57Z. */
window.MARKET = {
 "generated": "2026-12-01T10:57Z",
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
    0.51,
    0.54,
    0.02,
    -0.94,
    0.5
   ],
   [
    0.95,
    1.0,
    0.92,
    0.32,
    0.35,
    0.16,
    0.42,
    -0.33,
    0.55,
    0.51,
    0.05,
    -0.89,
    0.44
   ],
   [
    0.88,
    0.92,
    1.0,
    0.27,
    0.29,
    0.07,
    0.44,
    -0.36,
    0.63,
    0.5,
    -0.06,
    -0.83,
    0.4
   ],
   [
    0.22,
    0.32,
    0.27,
    1.0,
    0.83,
    0.49,
    -0.14,
    0.2,
    0.1,
    0.0,
    0.31,
    -0.23,
    -0.39
   ],
   [
    0.3,
    0.35,
    0.29,
    0.83,
    1.0,
    0.44,
    -0.13,
    0.04,
    0.11,
    0.14,
    0.28,
    -0.33,
    -0.27
   ],
   [
    0.03,
    0.16,
    0.07,
    0.49,
    0.44,
    1.0,
    -0.26,
    0.11,
    -0.04,
    -0.16,
    0.36,
    -0.04,
    -0.37
   ],
   [
    0.49,
    0.42,
    0.44,
    -0.14,
    -0.13,
    -0.26,
    1.0,
    -0.38,
    0.55,
    0.52,
    -0.12,
    -0.41,
    0.45
   ],
   [
    -0.37,
    -0.33,
    -0.36,
    0.2,
    0.04,
    0.11,
    -0.38,
    1.0,
    -0.3,
    -0.32,
    0.02,
    0.36,
    -0.32
   ],
   [
    0.51,
    0.55,
    0.63,
    0.1,
    0.11,
    -0.04,
    0.55,
    -0.3,
    1.0,
    0.39,
    -0.03,
    -0.43,
    0.35
   ],
   [
    0.54,
    0.51,
    0.5,
    0.0,
    0.14,
    -0.16,
    0.52,
    -0.32,
    0.39,
    1.0,
    -0.0,
    -0.41,
    0.33
   ],
   [
    0.02,
    0.05,
    -0.06,
    0.31,
    0.28,
    0.36,
    -0.12,
    0.02,
    -0.03,
    -0.0,
    1.0,
    0.01,
    -0.08
   ],
   [
    -0.94,
    -0.89,
    -0.83,
    -0.23,
    -0.33,
    -0.04,
    -0.41,
    0.36,
    -0.43,
    -0.41,
    0.01,
    1.0,
    -0.48
   ],
   [
    0.5,
    0.44,
    0.4,
    -0.39,
    -0.27,
    -0.37,
    0.45,
    -0.32,
    0.35,
    0.33,
    -0.08,
    -0.48,
    1.0
   ]
  ],
  "asof": "2026-11-27",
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
   "v": 7.3,
   "asof": "2026-11-30",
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
   "v": -0.9,
   "asof": "2026-12-01",
   "src": "yahoo:^NSEI"
  },
  "DEU": {
   "v": 4.4,
   "asof": "2026-12-01",
   "src": "yahoo:^GDAXI"
  },
  "GBR": {
   "v": 8.1,
   "asof": "2026-12-01",
   "src": "yahoo:^FTSE"
  },
  "FRA": {
   "v": 0.5,
   "asof": "2026-12-01",
   "src": "yahoo:^FCHI"
  },
  "ITA": {
   "v": 10.8,
   "asof": "2026-12-01",
   "src": "yahoo:FTSEMIB.MI"
  },
  "CAN": {
   "v": 10.2,
   "asof": "2026-11-30",
   "src": "yahoo:^GSPTSE"
  },
  "BRA": {
   "v": 10.7,
   "asof": "2026-11-30",
   "src": "yahoo:^BVSP"
  },
  "KOR": {
   "v": 25.4,
   "asof": "2026-12-01",
   "src": "yahoo:^KS11"
  },
  "AUS": {
   "v": 3.3,
   "asof": "2026-12-01",
   "src": "yahoo:^AXJO"
  },
  "ESP": {
   "v": 12.5,
   "asof": "2026-12-01",
   "src": "yahoo:^IBEX"
  },
  "MEX": {
   "v": 11.9,
   "asof": "2026-11-30",
   "src": "yahoo:^MXX"
  },
  "IDN": {
   "v": -36.7,
   "asof": "2026-12-01",
   "src": "yahoo:^JKSE"
  },
  "NLD": {
   "v": 15.9,
   "asof": "2026-12-01",
   "src": "yahoo:^AEX"
  },
  "CHE": {
   "v": 12.0,
   "asof": "2026-12-01",
   "src": "yahoo:^SSMI"
  },
  "TWN": {
   "v": 43.4,
   "asof": "2026-12-01",
   "src": "yahoo:^TWII"
  },
  "TUR": {
   "v": -1.4,
   "asof": "2026-12-01",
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
   "v": 14.7,
   "asof": "2026-12-01",
   "src": "yahoo:^OMX"
  },
  "ZAF": {
   "v": -6.0,
   "asof": "2026-12-01",
   "src": "yahoo:^J200.JO"
  },
  "ARE": {
   "v": 18.4,
   "asof": "2026-11-30",
   "src": "yahoo:UAE",
   "proxy": "MSCI UAE ETF proxy"
  }
 },
 "failed": [
  "POL",
  "SAU"
 ]
};
