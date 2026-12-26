/* GENERATED FILE — do not edit by hand.
   Written by tools/fetch_market.py via .github/workflows/update-market.yml.
   Any edit here is overwritten on the next run. Curated fallbacks live in data.js.
   Generated 2026-12-26T02:24Z. */
window.MARKET = {
 "generated": "2026-12-26T02:24Z",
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
    0.36,
    0.47,
    -0.02,
    0.45,
    -0.22,
    0.6,
    0.5,
    0.11,
    -0.93,
    0.49
   ],
   [
    0.96,
    1.0,
    0.94,
    0.42,
    0.5,
    0.12,
    0.42,
    -0.23,
    0.61,
    0.49,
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
    0.44,
    -0.28,
    0.62,
    0.46,
    0.09,
    -0.86,
    0.42
   ],
   [
    0.36,
    0.42,
    0.38,
    1.0,
    0.85,
    0.4,
    -0.04,
    0.16,
    0.28,
    0.09,
    0.27,
    -0.31,
    -0.32
   ],
   [
    0.47,
    0.5,
    0.47,
    0.85,
    1.0,
    0.34,
    -0.01,
    0.02,
    0.3,
    0.22,
    0.25,
    -0.44,
    -0.19
   ],
   [
    -0.02,
    0.12,
    0.12,
    0.4,
    0.34,
    1.0,
    -0.26,
    0.17,
    -0.05,
    -0.12,
    0.05,
    -0.0,
    -0.39
   ],
   [
    0.45,
    0.42,
    0.44,
    -0.04,
    -0.01,
    -0.26,
    1.0,
    -0.38,
    0.61,
    0.17,
    0.11,
    -0.39,
    0.43
   ],
   [
    -0.22,
    -0.23,
    -0.28,
    0.16,
    0.02,
    0.17,
    -0.38,
    1.0,
    -0.15,
    -0.14,
    -0.01,
    0.29,
    -0.15
   ],
   [
    0.6,
    0.61,
    0.62,
    0.28,
    0.3,
    -0.05,
    0.61,
    -0.15,
    1.0,
    0.34,
    0.25,
    -0.49,
    0.32
   ],
   [
    0.5,
    0.49,
    0.46,
    0.09,
    0.22,
    -0.12,
    0.17,
    -0.14,
    0.34,
    1.0,
    0.12,
    -0.44,
    0.22
   ],
   [
    0.11,
    0.16,
    0.09,
    0.27,
    0.25,
    0.05,
    0.11,
    -0.01,
    0.25,
    0.12,
    1.0,
    -0.04,
    0.12
   ],
   [
    -0.93,
    -0.9,
    -0.86,
    -0.31,
    -0.44,
    -0.0,
    -0.39,
    0.29,
    -0.49,
    -0.44,
    -0.04,
    1.0,
    -0.47
   ],
   [
    0.49,
    0.44,
    0.42,
    -0.32,
    -0.19,
    -0.39,
    0.43,
    -0.15,
    0.32,
    0.22,
    0.12,
    -0.47,
    1.0
   ]
  ],
  "asof": "2026-12-22",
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
   "v": 8.6,
   "asof": "2026-12-24",
   "src": "yahoo:^GSPC"
  },
  "CHN": {
   "v": -15.7,
   "asof": "2026-12-24",
   "src": "yahoo:510300.SS"
  },
  "JPN": {
   "v": 14.9,
   "asof": "2026-12-25",
   "src": "yahoo:1306.T",
   "proxy": "TOPIX tracker"
  },
  "IND": {
   "v": -3.2,
   "asof": "2026-12-24",
   "src": "yahoo:^NSEI"
  },
  "DEU": {
   "v": 7.4,
   "asof": "2026-12-23",
   "src": "yahoo:^GDAXI"
  },
  "GBR": {
   "v": 10.1,
   "asof": "2026-12-24",
   "src": "yahoo:^FTSE"
  },
  "FRA": {
   "v": 2.9,
   "asof": "2026-12-24",
   "src": "yahoo:^FCHI"
  },
  "ITA": {
   "v": 13.9,
   "asof": "2026-12-23",
   "src": "yahoo:FTSEMIB.MI"
  },
  "CAN": {
   "v": 11.8,
   "asof": "2026-12-24",
   "src": "yahoo:^GSPTSE"
  },
  "BRA": {
   "v": 3.6,
   "asof": "2026-12-23",
   "src": "yahoo:^BVSP"
  },
  "KOR": {
   "v": 24.5,
   "asof": "2026-12-24",
   "src": "yahoo:^KS11"
  },
  "AUS": {
   "v": 3.6,
   "asof": "2026-12-24",
   "src": "yahoo:^AXJO"
  },
  "ESP": {
   "v": 12.9,
   "asof": "2026-12-24",
   "src": "yahoo:^IBEX"
  },
  "MEX": {
   "v": 10.1,
   "asof": "2026-12-24",
   "src": "yahoo:^MXX"
  },
  "IDN": {
   "v": -40.0,
   "asof": "2026-12-23",
   "src": "yahoo:^JKSE"
  },
  "NLD": {
   "v": 19.6,
   "asof": "2026-12-24",
   "src": "yahoo:^AEX"
  },
  "CHE": {
   "v": 13.7,
   "asof": "2026-12-23",
   "src": "yahoo:^SSMI"
  },
  "TWN": {
   "v": 31.3,
   "asof": "2026-12-24",
   "src": "yahoo:^TWII"
  },
  "TUR": {
   "v": -1.5,
   "asof": "2026-12-24",
   "src": "yahoo:XU100.IS"
  },
  "SGP": {
   "v": 3.9,
   "asof": "2026-12-24",
   "src": "yahoo:^STI"
  },
  "HKG": {
   "v": -11.4,
   "asof": "2026-12-24",
   "src": "yahoo:^HSI"
  },
  "SWE": {
   "v": 16.7,
   "asof": "2026-12-23",
   "src": "yahoo:^OMX"
  },
  "ZAF": {
   "v": -4.2,
   "asof": "2026-12-24",
   "src": "yahoo:^J200.JO"
  },
  "ARE": {
   "v": 20.9,
   "asof": "2026-12-24",
   "src": "yahoo:UAE",
   "proxy": "MSCI UAE ETF proxy"
  }
 },
 "failed": [
  "POL",
  "SAU"
 ]
};
