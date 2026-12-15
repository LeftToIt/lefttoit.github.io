/* Left To It tariff checker engine. Pure functions, no page code.
   Works in a browser (window.TariffEngine) and in Node (module.exports). */
(function (root) {
  'use strict';
  var HH = 30 * 60 * 1000, DAY = 24 * 3600 * 1000;
  // UK time without formatToParts per half hour (slow on a year of slots): BST runs from the last Sunday of March
  // 01:00 UTC to the last Sunday of October 01:00 UTC.
  function lastSunday(y, month) { var d = new Date(Date.UTC(y, month + 1, 0, 1)); return d.getTime() - d.getUTCDay() * 86400000; }
  function parts(t) {
    var y = new Date(t).getUTCFullYear(), d = new Date(t + (t >= lastSunday(y, 2) && t < lastSunday(y, 9) ? 3600000 : 0));
    return { y: d.getUTCFullYear(), m: d.getUTCMonth() + 1, d: d.getUTCDate(), h: d.getUTCHours(), mi: d.getUTCMinutes() };
  }
  // UK local wall-clock time -> UTC ms
  function londonToUtc(y, m, d, h, mi) {
    var guess = Date.UTC(y, m - 1, d, h, mi);
    var p = parts(guess);
    var off = Date.UTC(p.y, p.m - 1, p.d, p.h, p.mi) - guess;
    var t = guess - off;
    var p2 = parts(t);
    var off2 = Date.UTC(p2.y, p2.m - 1, p2.d, p2.h, p2.mi) - t;
    return guess - off2;
  }
  function localSlot(t) { var p = parts(t); return p.h * 2 + (p.mi >= 30 ? 1 : 0); }

  /* ---------- reading usage files ---------- */
  function splitLine(line, delim) {
    var out = [], cur = '', q = false;
    for (var i = 0; i < line.length; i++) {
      var c = line[i];
      if (c === '"') { if (q && line[i + 1] === '"') { cur += '"'; i++; } else q = !q; }
      else if (c === delim && !q) { out.push(cur.trim()); cur = ''; }
      else cur += c;
    }
    out.push(cur.trim());
    return out;
  }
  function parseWhen(s, utcHint) {
    if (s == null) return NaN;
    s = String(s).trim().replace(/^"|"$/g, '');
    if (!s) return NaN;
    if (/^\d{10}(\.\d+)?$/.test(s)) return Math.round(parseFloat(s) * 1000);
    if (/^\d{13}$/.test(s)) return +s;
    var m;
    // ISO with zone
    if (/\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:?\d{2})$/i.test(s)) return Date.parse(s.replace(' ', 'T'));
    // YYYY-MM-DD HH:MM[:SS] no zone, or YYYYMMDDHHMM
    if ((m = s.match(/^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{1,2}):(\d{2})(?::\d{2})?)?$/)) ||
        (m = s.match(/^(\d{4})(\d{2})(\d{2})(\d{2})(\d{2})$/))) {
      var a = [+m[1], +m[2], +m[3], +(m[4] || 0), +(m[5] || 0)];
      return utcHint ? Date.UTC(a[0], a[1] - 1, a[2], a[3], a[4]) : londonToUtc(a[0], a[1], a[2], a[3], a[4]);
    }
    // DD/MM/YYYY [HH:MM[:SS]] (UK order)
    if ((m = s.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{2,4})(?:[ ,T]+(\d{1,2}):(\d{2})(?::\d{2})?)?$/))) {
      var y = +m[3]; if (y < 100) y += 2000;
      return utcHint ? Date.UTC(y, +m[2] - 1, +m[1], +(m[4] || 0), +(m[5] || 0)) : londonToUtc(y, +m[2], +m[1], +(m[4] || 0), +(m[5] || 0));
    }
    var t = Date.parse(s);
    return t;
  }
  function num(s) { var v = parseFloat(String(s).replace(/[",£\s]/g, '')); return isFinite(v) ? v : NaN; }

  // Returns {points:[{t,kwh}], stepMin, note}
  function parseUsageText(text) {
    var lines = String(text).replace(/^﻿/, '').split(/\r?\n/).filter(function (l) { return l.trim(); });
    if (lines.length < 2) throw new Error('We couldn\'t find any readings in that. Use a meter file with a time and a kWh column on each line.');
    var first = lines[0];
    var delim = [',', ';', '\t'].sort(function (a, b) { return first.split(b).length - first.split(a).length; })[0];
    var rows = lines.map(function (l) { return splitLine(l, delim); });
    // find header row: first row with a non-numeric cell among the first 5 rows
    var hi = 0;
    for (var r = 0; r < Math.min(5, rows.length); r++) { if (rows[r].some(function (c) { return c && isNaN(num(c)) && isNaN(parseWhen(c)); })) { hi = r; break; } }
    var head = rows[hi].map(function (h) { return h.toLowerCase(); });
    var body = rows.slice(hi + 1);
    var utcHint = head.some(function (h) { return /utc|gmt/.test(h); });
    var points = [];
    // wide format: a date column then 46-50 time-of-day columns
    var timeCols = [];
    head.forEach(function (h, i) { if (/^\d{1,2}:\d{2}/.test(h)) timeCols.push(i); });
    if (timeCols.length >= 46) {
      var dcol = head.findIndex(function (h) { return /date|day/.test(h); }); if (dcol < 0) dcol = 0;
      body.forEach(function (row) {
        var d0 = parseWhen(row[dcol], true); if (isNaN(d0)) return;
        var dd = new Date(d0), y = dd.getUTCFullYear(), mo = dd.getUTCMonth() + 1, da = dd.getUTCDate();
        timeCols.forEach(function (ci) {
          var hm = head[ci].match(/^(\d{1,2}):(\d{2})/); var v = num(row[ci]); if (isNaN(v)) return;
          points.push({ t: londonToUtc(y, mo, da, +hm[1], +hm[2]), kwh: v });
        });
      });
      return finish(points, 'wide');
    }
    var kcol = -1, tcol = -1, ecol = -1, dcol2 = -1, hcol = -1, xcol = -1;
    head.forEach(function (h, i) {
      // an export (or generation) column, when the file has one beside the import column
      if (xcol < 0 && /export|feed.?in|generat|outgoing/.test(h) && !/cost|£|price|rate|unit|time|date/.test(h)) { xcol = i; return; }
      if (kcol < 0 && (/kwh|consumption|usage|value|energy|import/.test(h) || /reading$/.test(h)) && !/cost|£|price|rate|unit/.test(h)) kcol = i;
      if (tcol < 0 && /start|from|interval|timestamp|reading date|datetime/.test(h)) tcol = i;
      if (ecol < 0 && /^end|end time|to$/.test(h)) ecol = i;
      if (dcol2 < 0 && /^date$|^day$/.test(h)) dcol2 = i;
      if (hcol < 0 && /^time$|^hour|period/.test(h)) hcol = i;
    });
    if (tcol < 0 && dcol2 >= 0 && hcol >= 0) tcol = -2; // separate date + time
    if (tcol === -1 && ecol >= 0) tcol = -3; // only an end column
    if (tcol === -1) tcol = head.findIndex(function (h) { return /date|time/.test(h); });
    if (tcol === -1) tcol = 0;
    if (kcol < 0) { // pick the first numeric-looking column that is not the time column
      for (var c = 0; c < head.length; c++) { if (c !== tcol && c !== xcol && body.length && !isNaN(num(body[0][c])) && isNaN(parseWhen(body[0][c]))) { kcol = c; break; } }
    }
    if (kcol < 0) throw new Error('Could not find a kWh column.');
    var xpoints = [];
    body.forEach(function (row) {
      var t;
      if (tcol === -2) t = parseWhen(row[dcol2] + ' ' + row[hcol], utcHint);
      else if (tcol === -3) t = parseWhen(row[ecol], utcHint) - HH; // assume half hours; corrected in finish
      else t = parseWhen(row[tcol], utcHint);
      var v = num(row[kcol]);
      if (!isNaN(t) && !isNaN(v)) points.push({ t: t, kwh: v });
      if (xcol >= 0) { var xv = num(row[xcol]); if (!isNaN(t) && !isNaN(xv)) xpoints.push({ t: t, kwh: xv }); }
    });
    var res = finish(points, tcol === -3 ? 'end' : 'long');
    if (xpoints.length >= 2 && xpoints.some(function (x) { return x.kwh > 0; })) { var xr = finish(xpoints, tcol === -3 ? 'end' : 'long'); res.exportPoints = xr.points; res.exportStepMin = xr.stepMin; }
    return res;
  }

  function finish(points, how) {
    if (points.length < 2) throw new Error('Fewer than two readings found.');
    points.sort(function (a, b) { return a.t - b.t; });
    var gaps = [];
    for (var i = 1; i < Math.min(points.length, 500); i++) gaps.push(points[i].t - points[i - 1].t);
    gaps.sort(function (a, b) { return a - b; });
    var step = gaps[Math.floor(gaps.length / 2)] || HH;
    var stepMin = Math.round(step / 60000);
    if (stepMin > 1440) throw new Error('These readings are further apart than a day. Use half-hourly, hourly or daily readings.');
    if (how === 'end' && stepMin !== 30) points.forEach(function (p) { p.t = p.t + HH - step; });
    return { points: points, stepMin: stepMin };
  }

  // Turn readings of any length into half-hour slots, keep the latest 365 days.
  function toHalfHours(points, stepMin) {
    var map = new Map();
    var n = Math.max(1, Math.round(stepMin / 30));
    points.forEach(function (p) {
      var base = Math.floor(p.t / HH) * HH;
      for (var k = 0; k < n; k++) { var key = base + k * HH; map.set(key, (map.get(key) || 0) + p.kwh / n); }
    });
    var keys = Array.from(map.keys()).sort(function (a, b) { return a - b; });
    var last = keys[keys.length - 1], cut = last - 365 * DAY;
    var slots = [];
    keys.forEach(function (k) { if (k > cut) slots.push({ t: k, kwh: Math.max(0, map.get(k)) }); });
    return slots;
  }

  /* ---------- usage for people with no smart meter data ---------- */
  // Typical home: low overnight, morning bump, big early-evening peak (UK local time). Our assumption, shown on the page.
  var SHAPE = [0.6,0.55,0.5,0.48,0.46,0.45,0.45,0.45,0.46,0.48,0.5,0.55,0.75,0.95,1.05,1.05,1,0.95,0.9,0.88,0.88,0.9,0.92,0.95,0.98,0.98,0.95,0.92,0.92,0.95,1.05,1.25,1.55,1.75,1.85,1.8,1.7,1.6,1.5,1.4,1.3,1.2,1.1,1,0.9,0.8,0.72,0.65];

  /* ---------- follow-up answers: a fuller made-up year when there are no readings ---------- */
  // All of these are our rough UK figures, shown on the page as assumptions.
  // Share of a year's heating in each month, Jan..Dec (from the shape of UK heating degree days).
  var HEAT_MONTH = [0.17,0.14,0.12,0.08,0.04,0.02,0.01,0.01,0.03,0.07,0.13,0.18];
  // Share of a year's solar output in each month, Jan..Dec.
  var SOLAR_MONTH = [0.03,0.05,0.08,0.11,0.13,0.13,0.13,0.12,0.09,0.07,0.04,0.02];
  // Rough sunrise and sunset (local clock hours) mid-month, Jan..Dec.
  var SUN = [[8,16],[7.5,17],[6.5,18],[6.5,20],[5.5,21],[5,21.5],[5,21.5],[6,20.5],[6.5,19.5],[7.5,18],[7.5,16.5],[8,16]];
  // Heat pump through the day: steady, with morning and evening bumps.
  var HP_SHAPE = []; for (var q = 0; q < 48; q++) HP_SHAPE.push(q < 12 ? 0.8 : q < 18 ? 1.4 : q >= 32 && q < 44 ? 1.25 : 1);
  // Storage heaters: charge overnight (00:30 to 07:30), small daytime top-up.
  var STORE_SHAPE = []; for (q = 0; q < 48; q++) STORE_SHAPE.push(q >= 1 && q < 15 ? 1 : 0.08);
  function norm(a) { var t = a.reduce(function (x, y) { return x + y; }, 0); return a.map(function (v) { return v / t; }); }
  function inWindow(s, a, b) { return a < b ? (s >= a && s < b) : (s >= a || s < b); }

  // o: { annualKwh (what you buy from the grid a year, not counting the car unless evIncluded), evMiles, milesPerKwh (3.5),
  //      chargeFrom, chargeTo (half-hour slots, default 1 to 11 = 00:30 to 05:30), evIncluded,
  //      heatKwh (heating's part of annualKwh), heatType ('heatpump' | 'storage' | 'direct'),
  //      solarKwp, solarYield (kWh per kWp a year, 850), solarFacing (1 south) , endT }
  // Returns { imp: [{t,kwh}], exp: [{t,kwh}] or null, notes: {...} }
  function synthHome(o) {
    o = o || {};
    var end = Math.floor((o.endT || Date.now()) / DAY) * DAY, start = end - 365 * DAY;
    var mpk = o.milesPerKwh > 0 ? o.milesPerKwh : 3.5;
    var evYear = (o.evMiles || 0) / mpk, cf = o.chargeFrom == null ? 1 : o.chargeFrom, ct = o.chargeTo == null ? 11 : o.chargeTo;
    var evSlots = 0; for (var s0 = 0; s0 < 48; s0++) if (inWindow(s0, cf, ct)) evSlots++;
    var annual = Math.max(0, o.annualKwh || 0);
    var heat = Math.min(Math.max(0, o.heatKwh || 0), annual * 0.9), squeezed = 0;
    // The car and heating come out of the yearly kWh you gave. If together they'd take more than 90% of it, both are scaled down
    // to fit (a home always has some other use), rather than quietly adding kWh you never said you buy (12 Dec 2026 audit).
    if (o.evIncluded && heat + evYear > annual * 0.9 && heat + evYear > 0) { var k = annual * 0.9 / (heat + evYear); squeezed = Math.round(heat + evYear - annual * 0.9); heat *= k; evYear *= k; }
    var baseYear = Math.max(0, annual - heat - (o.evIncluded ? evYear : 0));
    var shapeN = norm(SHAPE), heatN = norm(o.heatType === 'storage' ? STORE_SHAPE : HP_SHAPE), monthDays = [31,28,31,30,31,30,31,31,30,31,30,31];
    var genYear = (o.solarKwp || 0) * (o.solarYield || 850) * (o.solarFacing || 1);
    var base = [], extra = [], gen = [], ts = [], mo = [];
    for (var t = start; t < end; t += HH) {
      var pt = parts(t), s = pt.h * 2 + (pt.mi >= 30 ? 1 : 0), m = pt.m - 1;
      ts.push(t); mo.push(m);
      base.push(baseYear / 365 * shapeN[s]);
      var e = heat ? heat * HEAT_MONTH[m] / monthDays[m] * heatN[s] : 0;
      if (evYear && inWindow(s, cf, ct)) e += evYear / 365 / evSlots;
      extra.push(e);
      var g = 0;
      if (genYear) { var h = s / 2 + 0.25, rise = SUN[m][0], set = SUN[m][1];
        if (h > rise && h < set) g = Math.sin(Math.PI * (h - rise) / (set - rise)); }
      gen.push(g);
    }
    // Spread each month's solar over its daylight half hours.
    if (genYear) {
      var mt = new Array(12).fill(0);
      for (var i = 0; i < ts.length; i++) mt[mo[i]] += gen[i];
      for (i = 0; i < ts.length; i++) { var mm = mo[i]; gen[i] = mt[mm] ? gen[i] / mt[mm] * genYear * SOLAR_MONTH[mm] : 0; }
    }
    // With solar, the yearly figure is what you buy. Find the home use that, after the panels, leaves that much to buy.
    // Real days are lumpier than a smooth average, so only part of the overlap of use and sunshine is used at home (LUMP, our rough figure).
    var LUMP = o.lump > 0 ? o.lump : 0.6;
    function bought(f) { var tot = 0; for (var k = 0; k < ts.length; k++) { var uu = f * base[k] + extra[k]; tot += uu - LUMP * Math.min(uu, gen[k]); } return tot; }
    var target = baseYear + heat + evYear, f = 1;
    if (genYear && baseYear > 0) {
      var lo = 0, hi = 6;
      if (bought(hi) < target) f = hi; else if (bought(0) > target) f = 0;
      else { for (var it = 0; it < 40; it++) { var mid = (lo + hi) / 2; if (bought(mid) < target) lo = mid; else hi = mid; } f = (lo + hi) / 2; }
    }
    var imp = [], exp = genYear ? [] : null, use = 0, gT = 0, selfUse = 0;
    for (i = 0; i < ts.length; i++) {
      var u = f * base[i] + extra[i]; use += u; gT += gen[i];
      var own = genYear ? LUMP * Math.min(u, gen[i]) : 0;
      imp.push({ t: ts[i], kwh: u - own });
      if (exp) { exp.push({ t: ts[i], kwh: gen[i] - own }); selfUse += own; }
    }
    return { imp: imp, exp: exp, notes: { homeUseKwh: use, carKwh: evYear, heatKwh: heat, solarKwh: gT, solarUsedAtHomeKwh: selfUse, squeezedKwh: squeezed } };
  }
  // What if this home added solar? Takes half-hour slots {t,kwh,ls}; returns new import and export slots.
  function solarOn(slots, o) {
    o = o || {}; var genYear = (o.kwp || 4) * (o.yield || 850) * (o.facing || 0.95), lump = o.lump > 0 ? o.lump : 0.6;
    var g = [], mt = new Array(12).fill(0), mo = [], lastDay = -1, m = 0;
    for (var i = 0; i < slots.length; i++) {
      var d = Math.floor(slots[i].t / DAY); if (d !== lastDay) { m = parts(slots[i].t).m - 1; lastDay = d; }
      var h = slots[i].ls / 2 + 0.25, rise = SUN[m][0], set = SUN[m][1], v = h > rise && h < set ? Math.sin(Math.PI * (h - rise) / (set - rise)) : 0;
      g.push(v); mo.push(m); mt[m] += v;
    }
    // Each month gets its share of a year's output, in proportion to how many of its days the readings cover.
    var mDays = new Array(12).fill(0); for (i = 0; i < slots.length; i += 48) mDays[mo[i]] += 1;
    var imp = [], exp = [];
    for (i = 0; i < slots.length; i++) {
      var mm = mo[i], full = [31,28,31,30,31,30,31,31,30,31,30,31][mm];
      var gen = mt[mm] ? g[i] / mt[mm] * genYear * SOLAR_MONTH[mm] * (mDays[mm] / full) : 0;
      var own = lump * Math.min(slots[i].kwh, gen);
      imp.push({ t: slots[i].t, ls: slots[i].ls, kwh: slots[i].kwh - own }); exp.push({ t: slots[i].t, ls: slots[i].ls, kwh: gen - own });
    }
    return { imp: imp, exp: exp, genYear: genYear };
  }
  function synthYear(annualKwh, evMiles, endT) { return synthHome({ annualKwh: annualKwh, evMiles: evMiles, endT: endT }).imp; }

  /* ---------- home battery ---------- */
  // Rough day-by-day model, our assumption: the battery starts each day empty, fills first from spare solar
  // (which then isn't exported), then, where it pays, from the grid in the day's cheapest half hours, and empties
  // into the day's most expensive half hours of use. 90% round trip, charge and discharge limited by kw.
  function dayKey(t) { return Math.floor(t / DAY); }
  function batterySolar(exp, kwh) { // exp slots with ls; returns { exp: new export slots, solarIn: {day: kWh} }
    var solarIn = {}, byDay = {};
    exp.forEach(function (x) { var d = dayKey(x.t); byDay[d] = (byDay[d] || 0) + x.kwh; });
    Object.keys(byDay).forEach(function (d) { solarIn[d] = Math.min(kwh, byDay[d]); });
    var out = exp.map(function (x) { var d = dayKey(x.t), S = byDay[d]; return { t: x.t, ls: x.ls, kwh: S ? x.kwh * (S - solarIn[d]) / S : 0 }; });
    return { exp: out, solarIn: solarIn };
  }
  function batteryShift(imp, priceOf, o) { // imp slots with ls; priceOf(slot) in p/kWh; o {kwh, kw, eff, solarIn}
    var C = o.kwh || 0, L = (o.kw || 3) / 2, eff = o.eff || 0.9, solarIn = o.solarIn || {};
    var out = imp.map(function (x) { return { t: x.t, ls: x.ls, kwh: x.kwh }; });
    var days = {}; out.forEach(function (x, i) { var d = dayKey(x.t); (days[d] = days[d] || []).push(i); });
    Object.keys(days).forEach(function (d) {
      var idx = days[d], p = {}; idx.forEach(function (i) { p[i] = priceOf(out[i]); });
      var dear = idx.slice().sort(function (a, b) { return p[b] - p[a]; }), cheap = idx.slice().sort(function (a, b) { return p[a] - p[b]; });
      var store = (solarIn[d] || 0) * eff, gridRoom = Math.max(0, C - (solarIn[d] || 0)), took = {}, ci = 0, cRoom = L;
      for (var k = 0; k < dear.length; k++) {
        var i = dear[k], want = Math.min(L, out[i].kwh); if (want <= 0) continue;
        var a = Math.min(want, store); out[i].kwh -= a; store -= a; want -= a;
        while (want > 1e-9 && gridRoom > 1e-9 && ci < cheap.length) {
          var c = cheap[ci];
          if (c === i || took[c] || p[i] <= p[c] / eff + 1) { if (c === i || took[c]) { ci++; cRoom = L; continue; } want = 0; break; }
          var get = Math.min(want, gridRoom * eff, cRoom * eff);
          out[i].kwh -= get; want -= get; gridRoom -= get / eff; cRoom -= get / eff; out[c].kwh += get / eff; out[c].charged = true;
          if (cRoom <= 1e-9) { ci++; cRoom = L; }
        }
        took[i] = true;
        if (store <= 1e-9 && gridRoom <= 1e-9) break;
      }
    });
    return out;
  }

  /* ---------- prices ---------- */
  // entries: [{value_inc_vat, valid_from, valid_to, payment_method}] from Octopus's public API
  function cleanRates(entries) {
    return entries.filter(function (e) { return !e.payment_method || e.payment_method === 'DIRECT_DEBIT'; })
      .map(function (e) { return { from: Date.parse(e.valid_from), to: e.valid_to ? Date.parse(e.valid_to) : Infinity, v: e.value_inc_vat }; })
      .sort(function (a, b) { return a.from - b.from; });
  }
  function rateAt(rates, t) {
    var lo = 0, hi = rates.length - 1, best = -1;
    while (lo <= hi) { var mid = (lo + hi) >> 1; if (rates[mid].from <= t) { best = mid; lo = mid + 1; } else hi = mid - 1; }
    for (var i = best; i >= 0 && i > best - 4; i--) if (rates[i].from <= t && t < rates[i].to) return rates[i].v;
    return NaN;
  }
  // Today's price for each half hour of the day, from the last 3 days of published rates (latest wins).
  function todayTable(rates, now) {
    var table = new Array(48).fill(NaN);
    var start = Math.floor((now - 3 * DAY) / HH) * HH;
    for (var t = start; t <= now; t += HH) { var v = rateAt(rates, t); if (!isNaN(v)) table[localSlot(t)] = v; }
    // A tariff launched today has no earlier days: take its slots still empty from the rates already published for later today and tomorrow,
    // so its peak and evening prices are never copied over from the morning (12 Dec 2026, Cosy 12M Fixed).
    for (t = now + HH; t < now + DAY; t += HH) { var ls = localSlot(t); if (isNaN(table[ls])) { v = rateAt(rates, t); if (!isNaN(v)) table[ls] = v; } }
    var known = table.filter(function (v) { return !isNaN(v); });
    if (!known.length) return null;
    for (var s = 0; s < 48; s++) if (isNaN(table[s])) table[s] = table[(s + 47) % 48]; // fill any gap from the slot before
    for (s = 0; s < 48; s++) if (isNaN(table[s])) table[s] = known[0];
    return table;
  }

  // slots: [{t,kwh,ls}] ; tariff: {dynamic:bool, rates:[...], table:[48], standing:p/day}
  function price(slots, tariff) {
    var p = 0, missing = 0;
    for (var i = 0; i < slots.length; i++) {
      var s = slots[i], v = NaN;
      if (tariff.dynamic) v = rateAt(tariff.rates, s.t);
      if (isNaN(v)) { v = tariff.table[s.ls]; if (tariff.dynamic) missing++; }
      p += s.kwh * v;
    }
    var days = slots.length / 48;
    var energyP = p, standingP = (tariff.standing || 0) * days;
    var scale = days > 0 ? 365 / days : 1;
    return { energy: energyP * scale / 100, standing: standingP * scale / 100, total: (energyP + standingP) * scale / 100, days: days, missing: missing };
  }
  function withSlots(slots) { return slots.map(function (s) { return { t: s.t, kwh: s.kwh, ls: localSlot(s.t) }; }); }

  function summary(slots) {
    var tot = 0, byHour = new Array(48).fill(0);
    slots.forEach(function (s) { tot += s.kwh; byHour[s.ls] += s.kwh; });
    var days = slots.length / 48;
    var night = 0; for (var h = 0; h < 12; h++) night += byHour[h]; // 00:00 to 06:00
    var peak = 0; for (h = 32; h < 38; h++) peak += byHour[h];      // 16:00 to 19:00
    return { kwh: tot, days: days, annualKwh: days ? tot * 365 / days : 0, nightShare: tot ? night / tot : 0, peakShare: tot ? peak / tot : 0, first: slots.length ? slots[0].t : null, last: slots.length ? slots[slots.length - 1].t : null };
  }

  /* ---------- which tariffs, and who can have them ---------- */
  var RULES = [
    { re: /^AGILE-OUTGOING/, skip: true },
    { re: /^AGILE-/, needs: [], dynamic: true, note: 'Price changes every half hour, set the day before.' },
    { re: /^COSY-/, needs: ['heatpump'], note: 'For homes with a heat pump.' },
    { re: /^INTELLI-FLUX-IMPORT/, needs: ['solar', 'battery'], note: 'Needs solar, a compatible battery and the matching export tariff.' },
    { re: /^FLUX-IMPORT/, needs: ['solar', 'battery'], note: 'Needs solar and a battery, paired with Flux export.' },
    { re: /-OEV-/, skip: true }, // only for drivers leasing a car through Octopus EV (12 Dec 2026)
    { re: /^IOG-|^INTELLI-/, needs: ['ev'], note: 'Needs a compatible electric car or charger. Extra smart-charging hours are not counted here.' },
    { re: /^GO-/, needs: ['ev'], note: 'For electric car owners.' },
    { re: /^SNUG-/, needs: ['electricheat'], note: 'For homes heated by electricity.' },
    { re: /^SCOOT-/, skip: true },
    { re: /^ZERO-|^POWER-PACK|^PREPAY|^SMART-PREPAY/, skip: true },
    { re: /^SILVER-|^TRACKER/, needs: [], note: 'Price changes every day with the wholesale market; today’s price used for the whole year.' },
    { re: /^VAR-|^OE-FIX|^OE-/, needs: [] }
  ];
  function ruleFor(code) { for (var i = 0; i < RULES.length; i++) if (RULES[i].re.test(code)) return RULES[i]; return { needs: [], note: 'Check Octopus’s page for who can have it.' }; }
  function pickImportProducts(list) {
    return list.filter(function (p) { return p.direction === 'IMPORT' && !p.is_prepay && !p.is_business && onSale(p) && !ruleFor(p.code).skip; });
  }
  var EXPORT_RULES = [
    { re: /^AGILE-OUTGOING/, dynamic: true, needs: [], note: 'Price changes every half hour.' },
    { re: /^OUTGOING-VAR|^OUTGOING-SEG|^OUTGOING-FIX/, needs: [] },
    { re: /^FLUX-EXPORT/, needs: ['battery'], note: 'Only with Flux import.' },
    { re: /^OUTGOING-PRIME/, needs: [], note: 'Check eligibility on Octopus’s page.' }
  ];
  function exportRuleFor(code) { for (var i = 0; i < EXPORT_RULES.length; i++) if (EXPORT_RULES[i].re.test(code)) return EXPORT_RULES[i]; return null; }
  function pickExportProducts(list) { return list.filter(function (p) { return p.direction === 'EXPORT' && !p.is_business && onSale(p) && exportRuleFor(p.code); }); }
  function onSale(p) { return !p.is_restricted && (!p.available_to || Date.parse(p.available_to) > Date.now()); }

  var api = { londonToUtc: londonToUtc, localSlot: localSlot, parseUsageText: parseUsageText, toHalfHours: toHalfHours, synthYear: synthYear, synthHome: synthHome, solarOn: solarOn, batterySolar: batterySolar, batteryShift: batteryShift,
    cleanRates: cleanRates, rateAt: rateAt, todayTable: todayTable, price: price, withSlots: withSlots, summary: summary,
    ruleFor: ruleFor, exportRuleFor: exportRuleFor, pickImportProducts: pickImportProducts, pickExportProducts: pickExportProducts, SHAPE: SHAPE };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.TariffEngine = api;
})(this);
