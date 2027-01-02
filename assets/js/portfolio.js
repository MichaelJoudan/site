/* ============================================================
   portfolio.js — Quantitative Multi-Strategy Portfolio
   Interactive SVG returns/drawdown chart, year-by-year table,
   and filterable current holdings (bilingual EN / 中文).
   ============================================================ */
(() => {
  "use strict";

  const $ = (s, r = document) => r.querySelector(s);
  const t = (p, f) => (window.t ? window.t(p, f) : f);

  let state = {
    range: "all",     // all | 5y | 3y | 1y | ytd
    scale: "linear",  // linear | log
    mode: "growth",   // growth | dd
    filter: "all"     // all | core | equity | btc
  };

  function fmtPct(v, signed = true, digits = 2) {
    if (v == null || Number.isNaN(Number(v))) return "—";
    const n = Number(v);
    const s = signed && n > 0 ? "+" : "";
    return s + n.toFixed(digits) + "%";
  }

  function fmtDateShort(iso) {
    const d = new Date(String(iso).slice(0, 10) + "T00:00:00Z");
    if (Number.isNaN(+d)) return iso;
    return d.toLocaleDateString(window.LANG === "zh" ? "zh-CN" : "en-GB",
      { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" });
  }

  function filterSeries(series, range) {
    if (!series || !series.length || range === "all") return series;
    const lastIso = series[series.length - 1][0];
    const lastYr = Number(lastIso.slice(0, 4));
    let cutoff = "2017-01-01";
    if (range === "ytd") cutoff = `${lastYr - 1}-12-31`;
    else if (range === "1y") cutoff = `${lastYr - 1}${lastIso.slice(4)}`;
    else if (range === "3y") cutoff = `${lastYr - 3}${lastIso.slice(4)}`;
    else if (range === "5y") cutoff = `${lastYr - 5}${lastIso.slice(4)}`;
    let idx = series.findIndex((p) => p[0] >= cutoff);
    if (idx < 0) idx = 0;
    if (idx > 0 && series[idx][0] > cutoff) idx -= 1;
    return series.slice(idx);
  }

  function renderKPIs(D) {
    const host = $("#qpStatbar");
    if (!host) return;
    const m = D.metrics, b = D.benchmark;
    const latestYr = (D.yearly && D.yearly.length) ? D.yearly[D.yearly.length - 1] : null;
    const isPartialYr = latestYr && String(latestYr.label || "").includes("YTD");
    const ytdLbl = latestYr
      ? (window.LANG === "zh"
        ? (isPartialYr ? `${latestYr.year} 年初至今` : `${latestYr.year} 全年`)
        : (isPartialYr ? `${latestYr.year} YTD` : `${latestYr.year} Return`))
      : t("ui.qpYtd", "YTD");
    const ytdVal = latestYr ? fmtPct(latestYr.port_pct, true, 1) : "—";
    const ytdCls = latestYr ? (latestYr.port_pct >= 0 ? "pos" : "neg") : "";
    const ytdSub = `${t("ui.qpAsOf", "As of")} ${fmtDateShort(D.as_of)}`;
    const rows = [
      [t("ui.qpTotRet", "Cumulative return"), fmtPct(m.total_return_pct, true, 1),
       `S&P 500: ${fmtPct(b.total_return_pct, true, 1)}`, "pos"],
      [t("ui.qpCagr", "Annualised (CAGR)"), fmtPct(m.cagr_pct, true, 2),
       `S&P 500: ${fmtPct(b.cagr_pct, true, 2)}`, "pos"],
      [t("ui.qpSharpe", "Sharpe ratio"), m.sharpe.toFixed(2),
       `${t("ui.qpSortino", "Sortino")} ${m.sortino.toFixed(2)} · SPY ${b.sharpe.toFixed(2)}`, ""],
      [t("ui.qpMaxDD", "Max drawdown"), fmtPct(m.max_dd_pct, false, 2),
       `S&P 500: ${fmtPct(b.max_dd_pct, false, 2)}`, "neg"],
      [t("ui.qpVol", "Annualised vol"), fmtPct(m.ann_vol_pct, false, 2),
       `${t("ui.qpCalmar", "Calmar")} ${m.calmar.toFixed(2)}`, ""],
      [ytdLbl, ytdVal, ytdSub, ytdCls]
    ];
    host.innerHTML = rows.map(([lbl, val, sub, cls]) =>
      `<div>
        <div class="t-label">${lbl}</div>
        <div class="v num ${cls}">${val}</div>
        <div class="t-caption num" style="margin-top:0.2rem;font-size:0.74rem">${sub}</div>
      </div>`
    ).join("");
  }

  function renderChart(D) {
    const svg = $("#qpChart");
    const tip = $("#qpTip");
    const toolbar = $("#qpChartBar");
    if (!svg || !D.series || !D.series.length) return;

    // Build toolbar controls cleanly
    if (toolbar) {
      const ranges = [
        ["all", t("ui.qpRangeAll", "All")],
        ["5y", "5Y"], ["3y", "3Y"], ["1y", "1Y"], ["ytd", "YTD"]
      ];
      const modes = [
        ["growth", t("ui.qpModeGrowth", "Cumulative return")],
        ["dd", t("ui.qpModeDD", "Drawdown")]
      ];
      const scales = [
        ["linear", t("ui.qpScaleLin", "Linear")],
        ["log", t("ui.qpScaleLog", "Log")]
      ];
      toolbar.innerHTML = `
        <div class="metric-seg" role="group" aria-label="Timeframe">
          ${ranges.map(([k, l]) =>
            `<button type="button" data-qp-range="${k}" aria-pressed="${state.range === k}">${l}</button>`
          ).join("")}
        </div>
        <div class="metric-seg" role="group" aria-label="Chart view">
          ${modes.map(([k, l]) =>
            `<button type="button" data-qp-mode="${k}" aria-pressed="${state.mode === k}">${l}</button>`
          ).join("")}
        </div>
        ${state.mode === "growth" ? `
        <div class="metric-seg" role="group" aria-label="Scale">
          ${scales.map(([k, l]) =>
            `<button type="button" data-qp-scale="${k}" aria-pressed="${state.scale === k}">${l}</button>`
          ).join("")}
        </div>` : ""}
      `;
    }

    const raw = filterSeries(D.series, state.range);
    const p0 = raw[0][1] || 100;
    const s0 = raw[0][2] || 100;

    // Rebased series for selected range
    let peakP = -Infinity, peakS = -Infinity;
    const pts = raw.map(([dt, navP, navS]) => {
      const rp = (navP / p0) * 100;
      const rs = (navS / s0) * 100;
      if (rp > peakP) peakP = rp;
      if (rs > peakS) peakS = rs;
      const ddp = ((rp / peakP) - 1) * 100;
      const dds = ((rs / peakS) - 1) * 100;
      return { dt, rp, rs, retP: rp - 100, retS: rs - 100, ddp, dds };
    });

    const W = 960, H = 340;
    const PAD = { t: 18, r: 34, b: 34, l: 56 };
    const cw = W - PAD.l - PAD.r;
    const ch = H - PAD.t - PAD.b;

    const isDD = state.mode === "dd";
    const isLog = !isDD && state.scale === "log";

    let vals = [];
    pts.forEach((p) => {
      if (isDD) { vals.push(p.ddp, p.dds, 0); }
      else { vals.push(p.rp, p.rs); }
    });
    let yMin = Math.min(...vals);
    let yMax = Math.max(...vals);
    if (isDD) {
      yMax = 0;
      yMin = Math.min(-5, Math.floor(yMin / 5) * 5);
    } else if (isLog) {
      yMin = Math.max(10, yMin * 0.94);
      yMax = yMax * 1.06;
    } else {
      const span = Math.max(10, yMax - yMin);
      yMin = Math.max(0, yMin - span * 0.08);
      yMax = yMax + span * 0.08;
    }

    const xOf = (i) => PAD.l + (pts.length > 1 ? (i / (pts.length - 1)) * cw : 0);
    const yOf = (v) => {
      if (isLog) {
        const lv = Math.log(Math.max(1, v));
        const lmin = Math.log(Math.max(1, yMin));
        const lmax = Math.log(Math.max(1.01, yMax));
        return PAD.t + (1 - (lv - lmin) / Math.max(1e-6, lmax - lmin)) * ch;
      }
      return PAD.t + (1 - (v - yMin) / Math.max(1e-6, yMax - yMin)) * ch;
    };

    // Grid ticks (5 horizontal lines)
    const gridTicks = [];
    const nTicks = 5;
    for (let i = 0; i < nTicks; i += 1) {
      const f = i / (nTicks - 1);
      const val = isLog
        ? Math.exp(Math.log(yMin) + f * (Math.log(yMax) - Math.log(yMin)))
        : yMin + f * (yMax - yMin);
      gridTicks.push({ val, y: yOf(val) });
    }

    // X-axis year ticks
    const xTicks = [];
    let lastLabel = "";
    const step = Math.max(1, Math.floor(pts.length / 7));
    for (let i = 0; i < pts.length; i += 1) {
      const lbl = state.range === "ytd" || state.range === "1y"
        ? pts[i].dt.slice(0, 7)
        : pts[i].dt.slice(0, 4);
      if (lbl !== lastLabel && (i === 0 || i >= pts.length - 1 || xTicks.length === 0 || (xOf(i) - xTicks[xTicks.length - 1].x) > 74)) {
        xTicks.push({ lbl, x: xOf(i) });
        lastLabel = lbl;
      }
    }
    if (xTicks.length && (W - PAD.r - xTicks[xTicks.length - 1].x) > 65) {
      xTicks.push({ lbl: pts[pts.length - 1].dt.slice(0, 7), x: xOf(pts.length - 1) });
    }

    const pathP = pts.map((p, i) => `${i ? "L" : "M"}${xOf(i).toFixed(1)} ${yOf(isDD ? p.ddp : p.rp).toFixed(1)}`).join(" ");
    const pathS = pts.map((p, i) => `${i ? "L" : "M"}${xOf(i).toFixed(1)} ${yOf(isDD ? p.dds : p.rs).toFixed(1)}`).join(" ");
    const baseY = isDD ? yOf(0) : (PAD.t + ch);
    const areaP = `${pathP} L${xOf(pts.length - 1).toFixed(1)} ${baseY.toFixed(1)} L${xOf(0).toFixed(1)} ${baseY.toFixed(1)} Z`;

    const strokeP = isDD ? "var(--neg)" : "var(--accent)";
    const fillId = isDD ? "qpAreaDD" : "qpAreaMain";
    const fillStop = isDD ? "#c62b3e" : "#0b63e5";

    const fmtTick = (v) => {
      if (isDD) return v.toFixed(0) + "%";
      const pct = v - 100;
      return (pct >= 0 ? "+" : "") + Math.round(pct) + "%";
    };

    svg.innerHTML = `
      <defs>
        <linearGradient id="${fillId}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${fillStop}" stop-opacity="${isDD ? "0.04" : "0.18"}"/>
          <stop offset="100%" stop-color="${fillStop}" stop-opacity="${isDD ? "0.22" : "0.01"}"/>
        </linearGradient>
      </defs>
      ${gridTicks.map((g) => `
        <line x1="${PAD.l}" y1="${g.y.toFixed(1)}" x2="${W - PAD.r}" y2="${g.y.toFixed(1)}"
              stroke="rgba(14,22,40,0.08)" stroke-width="1"/>
        <text x="${PAD.l - 9}" y="${(g.y + 4).toFixed(1)}" text-anchor="end"
              class="qp-axis-txt num">${fmtTick(g.val)}</text>
      `).join("")}
      ${!isDD && yMin < 100 && yMax > 100 ? `
        <line x1="${PAD.l}" y1="${yOf(100).toFixed(1)}" x2="${W - PAD.r}" y2="${yOf(100).toFixed(1)}"
              stroke="rgba(14,22,40,0.22)" stroke-dasharray="3 4" stroke-width="1"/>
      ` : ""}
      ${xTicks.map((tk, ti) => `
        <text x="${tk.x.toFixed(1)}" y="${H - 10}" text-anchor="${ti === xTicks.length - 1 ? "end" : "middle"}" class="qp-axis-txt num">${tk.lbl}</text>
      `).join("")}
      <path d="${areaP}" fill="url(#${fillId})"/>
      <path d="${pathS}" fill="none" stroke="rgba(14,20,32,0.38)" stroke-width="1.6"
            stroke-dasharray="4 4" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="${pathP}" fill="none" stroke="${strokeP}" stroke-width="2.35"
            stroke-linejoin="round" stroke-linecap="round"/>
      <g id="qpHoverG" style="display:none">
        <line id="qpCross" x1="0" y1="${PAD.t}" x2="0" y2="${PAD.t + ch}"
              stroke="rgba(14,22,40,0.26)" stroke-dasharray="3 3" stroke-width="1"/>
        <circle id="qpDotS" r="4" fill="#ffffff" stroke="rgba(14,20,32,0.55)" stroke-width="2"/>
        <circle id="qpDotP" r="4.8" fill="#ffffff" stroke="${strokeP}" stroke-width="2.4"/>
      </g>
      <rect id="qpHit" x="${PAD.l}" y="${PAD.t}" width="${cw}" height="${ch}"
            fill="transparent" style="cursor:crosshair"/>
    `;

    // Update legend summary with exact period returns
    const last = pts[pts.length - 1];
    const leg = $("#qpChartLegend");
    if (leg) {
      const portLbl = t("ui.qpPortSeries", "Quantitative Multi-Strategy");
      const spyLbl  = t("ui.qpSpySeries", "S&P 500 Total Return (SPY)");
      const pVal = isDD ? fmtPct(Math.min(...pts.map((x) => x.ddp)), false, 2) : fmtPct(last.retP, true, 1);
      const sVal = isDD ? fmtPct(Math.min(...pts.map((x) => x.dds)), false, 2) : fmtPct(last.retS, true, 1);
      const tag = isDD ? t("ui.qpPeriodMaxDD", "Period max DD") : t("ui.qpPeriodRet", "Period return");
      leg.innerHTML = `
        <span class="qp-leg-item"><i style="background:${strokeP}"></i>${portLbl} <strong class="num">${pVal}</strong></span>
        <span class="qp-leg-item"><i class="is-dash"></i>${spyLbl} <strong class="num">${sVal}</strong></span>
        <span class="t-caption num" style="margin-left:auto">${tag} · ${pts[0].dt} → ${last.dt}</span>
      `;
    }

    // Bind pointer crosshair
    const hit = $("#qpHit", svg);
    const hg = $("#qpHoverG", svg);
    const cross = $("#qpCross", svg);
    const dotP = $("#qpDotP", svg);
    const dotS = $("#qpDotS", svg);
    const wrap = svg.closest(".qp-chart-wrap");

    function showAt(clientX) {
      const rect = svg.getBoundingClientRect();
      const relX = ((clientX - rect.left) / Math.max(1, rect.width)) * W;
      const frac = Math.max(0, Math.min(1, (relX - PAD.l) / cw));
      const idx = Math.round(frac * (pts.length - 1));
      const p = pts[idx];
      const cx = xOf(idx);
      const cyP = yOf(isDD ? p.ddp : p.rp);
      const cyS = yOf(isDD ? p.dds : p.rs);
      hg.style.display = "";
      cross.setAttribute("x1", cx.toFixed(1));
      cross.setAttribute("x2", cx.toFixed(1));
      dotP.setAttribute("cx", cx.toFixed(1));
      dotP.setAttribute("cy", cyP.toFixed(1));
      dotS.setAttribute("cx", cx.toFixed(1));
      dotS.setAttribute("cy", cyS.toFixed(1));
      if (tip && wrap) {
        const spread = p.retP - p.retS;
        tip.innerHTML = `
          <div style="font-weight:640;margin-bottom:0.2rem">${fmtDateShort(p.dt)}</div>
          <div class="num" style="color:${strokeP}">${t("ui.qpShortPort", "Portfolio")}: <strong>${isDD ? fmtPct(p.ddp, false, 2) : fmtPct(p.retP, true, 1)}</strong> ${isDD ? "" : `(${p.rp.toFixed(1)})`}</div>
          <div class="num" style="color:var(--ink-2)">S&amp;P 500: <strong>${isDD ? fmtPct(p.dds, false, 2) : fmtPct(p.retS, true, 1)}</strong> ${isDD ? "" : `(${p.rs.toFixed(1)})`}</div>
          ${!isDD ? `<div class="num t-caption" style="margin-top:0.15rem">${t("ui.qpSpread", "Active spread")}: <strong class="${spread >= 0 ? "pos" : "neg"}">${fmtPct(spread, true, 1)}</strong> · DD ${fmtPct(p.ddp, false, 1)}</div>` : ""}
        `;
        const wRect = wrap.getBoundingClientRect();
        let left = clientX - wRect.left + 14;
        if (left + 215 > wRect.width) left = Math.max(8, clientX - wRect.left - 215);
        tip.style.left = left + "px";
        tip.style.top = "14px";
        tip.classList.add("is-on");
      }
    }

    if (hit) {
      hit.addEventListener("pointermove", (e) => showAt(e.clientX));
      hit.addEventListener("pointerdown", (e) => showAt(e.clientX));
      hit.addEventListener("pointerleave", () => {
        hg.style.display = "none";
        tip && tip.classList.remove("is-on");
      });
    }
  }

  function renderYearly(D) {
    const body = $("#qpYearBody");
    if (!body) return;
    const maxAbs = Math.max(10, ...D.yearly.map((y) => Math.max(Math.abs(y.port_pct), Math.abs(y.spy_pct))));
    const firstYr = D.yearly.length ? D.yearly[0].year : 2017;
    const lastRow = D.yearly.length ? D.yearly[D.yearly.length - 1] : null;
    const yrTitle = $('[data-i18n="qpYearTitle"]');
    if (yrTitle && lastRow) {
      const endLbl = window.LANG === "zh"
        ? String(lastRow.label || lastRow.year).replace(" YTD", " 年初至今")
        : String(lastRow.label || lastRow.year);
      yrTitle.textContent = window.LANG === "zh"
        ? `年度业绩拆分（${firstYr} – ${endLbl}）`
        : `Performance by year (${firstYr} – ${endLbl})`;
    }
    const disc = $('[data-i18n="qpDisclaimer"]');
    if (disc && D.as_of) {
      const asOfFmt = fmtDateShort(D.as_of);
      disc.textContent = window.LANG === "zh"
        ? `自 ${fmtDateShort(D.inception || "2017-09-01")} 至 ${asOfFmt} 的系统化模型表现，基于收盘行情数据计算并扣除模型化交易成本及现货 ETF 费用，配合持续收盘盯市跟踪。不保证未来表现。仅供个人量化研究之用，不构成投资建议。`
        : `Model performance from ${fmtDateShort(D.inception || "2017-09-01")} through ${asOfFmt}, computed on end-of-day market data net of modeled transaction costs and spot ETF expenses, paired with ongoing end-of-day mark-to-market tracking. Does not guarantee future performance. Personal quantitative research only; not investment advice.`;
    }
    body.innerHTML = D.yearly.slice().reverse().map((y) => {
      const bw = Math.min(100, (Math.abs(y.port_pct) / maxAbs) * 100);
      const isPos = y.port_pct >= 0;
      const rawLbl = String(y.label || y.year);
      const lbl = window.LANG === "zh" ? rawLbl.replace(" YTD", " 年初至今") : rawLbl;
      return `<tr>
        <td><strong>${lbl}</strong></td>
        <td class="num ${isPos ? "pos" : "neg"}"><strong>${fmtPct(y.port_pct, true, 2)}</strong></td>
        <td class="qp-bar-cell">
          <div class="qp-mini-bar">
            <span class="${isPos ? "is-pos" : "is-neg"}" style="width:${bw.toFixed(1)}%"></span>
          </div>
        </td>
        <td class="num ${y.spy_pct >= 0 ? "pos" : "neg"}">${fmtPct(y.spy_pct, true, 2)}</td>
        <td class="num ${y.spread_pct >= 0 ? "pos" : "neg"}"><strong>${fmtPct(y.spread_pct, true, 2)}</strong></td>
        <td class="num neg">${fmtPct(y.max_dd_pct, false, 2)}</td>
        <td class="num t-caption">${fmtPct(y.vol_pct, false, 1)}</td>
      </tr>`;
    }).join("");
  }

  function renderHoldings(D) {
    const bar = $("#qpSleeveBar");
    const filtHost = $("#qpHoldFilter");
    const body = $("#qpHoldBody");
    if (!body) return;

    const corePct = Number((D.sleeves && D.sleeves.core_pct) || 0);
    const eqPct = Number((D.sleeves && D.sleeves.equity_pct) || 0);
    const btcPct = Number((D.sleeves && D.sleeves.btc_pct) || 0);
    const coreCnt = D.holdings.filter((h) => h.sleeve === "core").length;
    const eqCnt = D.holdings.filter((h) => h.sleeve === "equity").length;
    const btcCnt = D.holdings.filter((h) => h.sleeve === "btc").length;
    const hasBtc = btcPct > 0 || btcCnt > 0;
    if (state.filter === "btc" && !hasBtc) state.filter = "all";

    const regLbl = D.regime ? (window.LANG === "zh" ? D.regime.label_zh : D.regime.label_en) : "";
    const btcRegLbl = D.btc_regime
      ? (window.LANG === "zh" ? D.btc_regime.label_zh : D.btc_regime.label_en)
      : "";

    if (bar) {
      bar.innerHTML = `
        <div class="qp-sleeve-head">
          <div class="qp-sleeve-chips">
            <span class="chip chip-accent">${t("ui.qpSleeveCore", "Macro Core")} <strong class="num">${corePct.toFixed(1)}%</strong></span>
            <span class="chip">${t("ui.qpSleeveEq", "Equity Satellite")} <strong class="num">${eqPct.toFixed(1)}%</strong></span>
            ${hasBtc ? `<span class="chip chip-btc">${t("ui.qpSleeveBtc", "Bitcoin")} <strong class="num">${btcPct.toFixed(1)}%</strong></span>` : ""}
          </div>
          <div class="qp-regime-chips">
            ${regLbl ? `<span class="chip">${t("ui.qpRegimeLbl", "Active State")}: <strong>${regLbl}</strong></span>` : ""}
            ${btcRegLbl ? `<span class="chip chip-btc">${t("ui.qpBtcRegimeLbl", "Bitcoin State")}: <strong>${btcRegLbl}</strong></span>` : ""}
          </div>
        </div>
        <div class="qp-split-track" aria-label="Sleeve allocation split">
          <span class="is-core" style="width:${corePct.toFixed(2)}%"></span>
          <span class="is-eq" style="width:${eqPct.toFixed(2)}%"></span>
          ${hasBtc ? `<span class="is-btc" style="width:${btcPct.toFixed(2)}%"></span>` : ""}
        </div>
      `;
    }

    if (filtHost) {
      const fOpts = [
        ["all", `${t("ui.qpFiltAll", "All")} (${D.holdings.length})`],
        ["core", `${t("ui.qpSleeveCore", "Macro Core")} (${coreCnt})`],
        ["equity", `${t("ui.qpSleeveEq", "Equity Satellite")} (${eqCnt})`]
      ];
      if (hasBtc) {
        fOpts.push(["btc", `${t("ui.qpFiltBtc", "Bitcoin")} (${btcCnt})`]);
      }
      filtHost.innerHTML = `<div class="metric-seg" role="group" aria-label="Filter holdings">
        ${fOpts.map(([k, l]) =>
          `<button type="button" data-qp-filt="${k}" aria-pressed="${state.filter === k}">${l}</button>`
        ).join("")}
      </div>
      <span class="t-caption num" style="margin-left:auto">${t("ui.qpHoldAsOf", "Holdings snapshot as of")} ${D.as_of}</span>`;
    }

    const visible = D.holdings.filter((h) => state.filter === "all" || h.sleeve === state.filter);
    body.innerHTML = visible.map((h) => {
      const isCore = h.sleeve === "core";
      const isBtc = h.sleeve === "btc";
      const slvTxt = isCore
        ? t("ui.qpSleeveCore", "Macro Core")
        : (isBtc ? t("ui.qpSleeveBtc", "Bitcoin") : t("ui.qpSleeveEq", "Equity Satellite"));
      const chipCls = isCore ? "chip-accent" : (isBtc ? "chip-btc" : "");
      const retCls = h.ret_entry_pct >= 0 ? "pos" : "neg";
      return `<tr>
        <td><span class="chip ${chipCls}">${slvTxt}</span></td>
        <td class="num"><strong>${h.symbol}</strong></td>
        <td>${h.name}</td>
        <td class="num t-caption">${h.entry}</td>
        <td class="num"><strong>${h.weight_pct.toFixed(2)}%</strong></td>
        <td class="num ${retCls}"><strong>${fmtPct(h.ret_entry_pct, true, 1)}</strong></td>
      </tr>`;
    }).join("");
  }

  function renderPortfolio() {
    const D = window.QUANT_PORTFOLIO;
    if (!D) return;
    renderKPIs(D);
    renderChart(D);
    renderYearly(D);
    renderHoldings(D);
  }

  document.addEventListener("click", (e) => {
    const r = e.target.closest("[data-qp-range]");
    if (r) { state.range = r.dataset.qpRange; renderChart(window.QUANT_PORTFOLIO); return; }
    const m = e.target.closest("[data-qp-mode]");
    if (m) { state.mode = m.dataset.qpMode; renderChart(window.QUANT_PORTFOLIO); return; }
    const s = e.target.closest("[data-qp-scale]");
    if (s) { state.scale = s.dataset.qpScale; renderChart(window.QUANT_PORTFOLIO); return; }
    const f = e.target.closest("[data-qp-filt]");
    if (f) { state.filter = f.dataset.qpFilt; renderHoldings(window.QUANT_PORTFOLIO); return; }
  });

  window.renderPortfolio = renderPortfolio;
})();
