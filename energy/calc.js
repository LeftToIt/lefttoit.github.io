/* Left To It energy hub: shared figures and sums. Pure functions, no page code.
   Works in a browser (window.EnergyCalc) and in Node (module.exports).
   The only prices written into this file are Ofgem's published price cap figures, with their source.
   Supplier prices are never typed in: they come live from the supplier's own feed, or from the visitor. */
(function (root) {
  'use strict';

  /* Ofgem price cap, Direct Debit, per region. Electricity has no VAT from 1 Oct 2026 to 30 Jun 2027; gas includes 5% VAT.
     Source: Ofgem, "Energy price cap unit rates and standing charges" (GB averages read 11 Dec 2026) and Ofgem's regional tables.
     Refresh every quarter: Ofgem announces the next cap about five weeks before it starts. */
  var REGIONS = {
    A: 'Eastern England', B: 'East Midlands', C: 'London', D: 'Merseyside and North Wales', E: 'West Midlands',
    F: 'North East England', G: 'North West England', H: 'Southern England', J: 'South East England',
    K: 'South Wales', L: 'South West England', M: 'Yorkshire', N: 'South Scotland', P: 'North Scotland'
  };
  // [electricity p/kWh, electricity p/day, gas p/kWh, gas p/day]
  var CAPS = [
    {
      id: '2027Q1', label: '1 January to 31 March 2027', from: '2027-01-01', to: '2027-03-31',
      source: 'https://www.ofgem.gov.uk/your-energy-supply/your-energy-bill/energy-price-cap-unit-rates-and-standing-charges',
      typicalBill: 2166,
      gb: [32.69, 54.77, 10.96, 29.65],
      r: {
        A: [33.05, 51.76, 10.90, 29.28], B: [31.65, 51.38, 10.81, 29.37], C: [33.08, 42.88, 11.14, 30.19],
        D: [34.44, 67.59, 10.90, 30.06], E: [32.00, 57.16, 10.89, 29.68], F: [31.69, 61.51, 10.92, 29.77],
        G: [32.85, 45.62, 10.85, 29.78], H: [32.78, 47.74, 11.16, 29.10], J: [33.29, 52.25, 11.04, 29.21],
        K: [32.92, 55.35, 11.08, 29.94], L: [32.86, 55.51, 11.11, 29.26], M: [32.11, 61.59, 10.89, 29.73],
        N: [32.57, 61.33, 10.86, 29.86], P: [32.40, 55.07, 10.86, 29.84]
      }
    },
    {
      id: '2026Q4', label: '1 October to 31 December 2026', from: '2026-10-01', to: '2026-12-31',
      source: 'https://www.ofgem.gov.uk/your-energy-supply/your-energy-bill/energy-price-cap-unit-rates-and-standing-charges',
      typicalBill: 1723,
      gb: [26.32, 54.83, 7.97, 29.68],
      r: {
        A: [26.61, 51.84, 7.91, 29.34], B: [25.36, 51.45, 7.82, 29.41], C: [26.60, 42.92, 8.15, 30.20],
        D: [27.86, 67.66, 7.91, 30.08], E: [25.60, 57.23, 7.90, 29.71], F: [25.46, 61.58, 7.92, 29.79],
        G: [26.49, 45.68, 7.86, 29.81], H: [26.47, 47.81, 8.17, 29.16], J: [26.88, 52.32, 8.05, 29.26],
        K: [26.55, 55.41, 8.09, 29.96], L: [26.58, 55.58, 8.12, 29.31], M: [25.60, 61.67, 7.90, 29.77],
        N: [26.11, 61.41, 7.87, 29.89], P: [26.35, 55.14, 7.87, 29.87]
      }
    }
  ];
  // Ofgem's typical use from 1 Jan 2027 (its reviewed figures: at its published rates, with each line in whole pounds, these give its £2,166 typical bill).
  var TYPICAL = { elec: 2500, gas: 9500 };
  var COOK_GAS_TO_ELEC = 0.5; // kWh of electric cooking per kWh of gas cooking (gas hobs waste about half their heat)

  function r2(x) { return Math.round(x * 100) / 100; }
  function r0(x) { return Math.round(x); }
  function capFor(id) { for (var i = 0; i < CAPS.length; i++) if (CAPS[i].id === id) return CAPS[i]; return CAPS[0]; }
  function capOn(dateStr) { // the cap in force on a date (YYYY-MM-DD), or the latest one
    for (var i = 0; i < CAPS.length; i++) if (dateStr >= CAPS[i].from && dateStr <= CAPS[i].to) return CAPS[i];
    // Past the last cap we know: return it, marked stale, so pages can stop giving cap-based advice.
    if (dateStr > CAPS[0].to) { var c = {}; for (var k in CAPS[0]) c[k] = CAPS[0][k]; c.stale = true; return c; }
    return CAPS[0];
  }
  // True when today is past the end of the newest cap in this file: the figures need updating.
  function capStale(dateStr) { return (dateStr || new Date().toISOString().slice(0, 10)) > CAPS[0].to; }
  function rates(cap, region) {
    var a = (region && cap.r[region]) || cap.gb;
    return { elecUnit: a[0], elecDay: a[1], gasUnit: a[2], gasDay: a[3] };
  }
  function num(v, d) { var n = parseFloat(v); return isFinite(n) ? n : d; }

  /* Yearly cost of given use at a set of rates. Pence in, pounds out. */
  function yearCost(rt, elecKwh, gasKwh, opts) {
    opts = opts || {};
    var days = opts.days || 365;
    // Each line in whole pounds, so the lines shown add up to the total shown (and match Ofgem's £2,166 typical bill).
    var e = { energy: r0(elecKwh * rt.elecUnit / 100), standing: elecKwh > 0 || opts.elecMeter !== false ? r0(days * rt.elecDay / 100) : 0 };
    var hasGas = gasKwh > 0 || opts.gasMeter === true;
    var g = { energy: r0(gasKwh * rt.gasUnit / 100), standing: hasGas ? r0(days * rt.gasDay / 100) : 0 };
    e.total = e.energy + e.standing; g.total = g.energy + g.standing;
    return { elec: e, gas: g, total: e.total + g.total };
  }

  /* Price cap checker: what your use costs at the new cap versus the last one, and versus your own rates. */
  function priceCap(o) {
    var region = o.region && REGIONS[o.region] ? o.region : null;
    var elec = num(o.elec, TYPICAL.elec), gas = o.gas === undefined || o.gas === '' ? TYPICAL.gas : num(o.gas, 0);
    var now = capFor(o.cap || CAPS[0].id), before = CAPS[CAPS.indexOf(now) + 1] || null;
    var rn = rates(now, region), cNow = yearCost(rn, elec, gas, { gasMeter: gas > 0 });
    var out = {
      tool: 'price-cap', region: region, regionName: region ? REGIONS[region] : 'Great Britain average',
      use: { elecKwh: elec, gasKwh: gas },
      cap: { period: now.label, source: now.source, rates: rn, yearGBP: r0(cNow.total), monthGBP: r0(cNow.total / 12),
        standingOnlyGBP: r0(cNow.elec.standing + cNow.gas.standing), elecGBP: r0(cNow.elec.total), gasGBP: r0(cNow.gas.total) },
      notes: ['Estimates at Ofgem price cap rates for Direct Debit. The cap limits each unit rate and standing charge, not your total bill.',
        'Electricity has no VAT from 1 October 2026 to 30 June 2027 (Ofgem). Gas includes 5% VAT.']
    };
    if (before) {
      var rb = rates(before, region), cB = yearCost(rb, elec, gas, { gasMeter: gas > 0 });
      out.previous = { period: before.label, rates: rb, yearGBP: r0(cB.total) };
      out.change = { yearGBP: r0(cNow.total - cB.total), monthGBP: r0((cNow.total - cB.total) / 12), pct: cB.total ? r2((cNow.total / cB.total - 1) * 100) : null };
    }
    var mine = o.mine || {};
    if (['elecUnit', 'elecDay', 'gasUnit', 'gasDay'].some(function (k) { return isFinite(parseFloat(mine[k])); })) {
      var rm = { elecUnit: num(mine.elecUnit, rn.elecUnit), elecDay: num(mine.elecDay, rn.elecDay), gasUnit: num(mine.gasUnit, rn.gasUnit), gasDay: num(mine.gasDay, rn.gasDay) };
      var cM = yearCost(rm, elec, gas, { gasMeter: gas > 0 });
      var blanks = ['elecUnit', 'elecDay'].concat(gas > 0 ? ['gasUnit', 'gasDay'] : []).filter(function (k) { return !isFinite(parseFloat(mine[k])); });
      out.yours = { rates: rm, yearGBP: r0(cM.total), vsCapGBP: r0(cM.total - cNow.total), capUsedFor: blanks,
        aboveCap: { elecUnit: rm.elecUnit > rn.elecUnit + 0.005, elecDay: rm.elecDay > rn.elecDay + 0.005, gasUnit: rm.gasUnit > rn.gasUnit + 0.005, gasDay: rm.gasDay > rn.gasDay + 0.005 } };
    }
    return out;
  }

  /* Heat pump versus gas boiler running cost. Heat needed = gas used x boiler efficiency. */
  function heatPump(o) {
    var region = o.region && REGIONS[o.region] ? o.region : null;
    var cap = capFor(o.cap || CAPS[0].id), rc = rates(cap, region);
    var gas = num(o.gas, TYPICAL.gas), eff = num(o.boilerEff, 0.85), scop = num(o.scop, 3.0);
    // Cooking: 'move' (gas hob moves to electric, gas meter removed: the default), 'keep' (keep gas for cooking),
    // or 'electric' (already cook on electric, so all the gas is heating and hot water). keepGas=1 is the old name for 'keep'.
    var cook = o.cook === 'keep' || o.cook === 'electric' ? o.cook : (o.keepGas === true || o.keepGas === '1' ? 'keep' : 'move');
    var keepGas = cook === 'keep';
    var heatShare = num(o.heatShare, cook === 'electric' ? 1 : 0.95); // share of gas used for heating and hot water (rest: cooking)
    var gasUnit = num(o.gasUnit, rc.gasUnit), gasDay = num(o.gasDay, rc.gasDay);
    var hpUnit = num(o.hpUnit, rc.elecUnit); // a heat pump tariff rate the visitor brings, else the cap rate
    var heatGas = gas * heatShare, otherGas = gas - heatGas;
    var heat = heatGas * eff;
    var hpKwh = heat / scop;
    // An electric or induction hob needs about half the energy of a gas hob for the same cooking.
    var cookElecKwh = cook === 'move' ? otherGas * COOK_GAS_TO_ELEC : 0;
    var nowCost = (gas * gasUnit + 365 * gasDay) / 100;           // the whole gas bill a year at these rates
    var other = keepGas ? (otherGas * gasUnit + 365 * gasDay) / 100  // keep gas for cooking, with its standing charge
                        : cookElecKwh * rc.elecUnit / 100;         // or cook on electric and drop the gas standing charge
    var hpCost = hpKwh * hpUnit / 100;
    var diff = nowCost - hpCost - other;
    var standingSaved = keepGas ? 0 : 365 * gasDay / 100;
    return {
      tool: 'heat-pump', region: region, regionName: region ? REGIONS[region] : 'Great Britain average', period: cap.label,
      inputs: { gasKwh: gas, boilerEfficiency: eff, scop: scop, heatShare: heatShare, gasUnit: gasUnit, gasDay: gasDay, hpUnit: hpUnit, cook: cook, keepGas: keepGas },
      heatNeededKwh: r0(heat), heatPumpKwh: r0(hpKwh), cookingGasKwh: r0(otherGas), cookingElecKwh: r0(cookElecKwh),
      gasBillGBP: r0(nowCost), heatPumpGBP: r0(hpCost), otherGBP: r0(other), gasStandingSavedGBP: r0(standingSaved),
      yearDifferenceGBP: r0(diff), cheaper: diff > 0 ? 'heat pump' : 'gas boiler',
      breakEvenSCOP: nowCost - other > 0 ? r2(heat * hpUnit / 100 / (nowCost - other)) : null,
      notes: ['Running costs only. Not the cost of fitting, which the Boiler Upgrade Scheme (England and Wales) or a Home Energy Scotland grant can cut.',
        'SCOP is how many units of heat a heat pump gives per unit of electricity over a year. Installers quote it; 3 is a common, cautious figure.']
    };
  }

  /* Solar panels (and battery) payback. */
  var YIELD = { A: 930, B: 900, C: 930, D: 850, E: 880, F: 820, G: 840, H: 970, J: 960, K: 900, L: 980, M: 840, N: 800, P: 760 };
  function solar(o) {
    var region = o.region && REGIONS[o.region] ? o.region : null;
    var cap = capFor(o.cap || CAPS[0].id), rc = rates(cap, region);
    var kwp = num(o.kwp, 4), yieldPer = num(o.yield, region ? YIELD[region] : 880);
    var battery = o.battery === true || o.battery === '1';
    var use = num(o.elec, TYPICAL.elec);
    var gen = kwp * yieldPer;
    var selfShare = num(o.selfUse, battery ? 0.7 : 0.35);
    var selfKwh = Math.min(gen * selfShare, use * (battery ? 0.8 : 0.5));
    // Battery loss applies only to the solar the battery moves into the evening: about 10% of it is lost charging and
    // discharging. Power sent straight to the grid never goes through the battery (12 Dec 2026 audit fix).
    var shifted = battery ? Math.max(0, selfKwh - Math.min(gen * 0.35, use * 0.5)) : 0;
    var lossKwh = Math.min(Math.max(0, gen - selfKwh), shifted * 0.1);
    var exportKwh = Math.max(0, gen - selfKwh - lossKwh);
    var importUnit = num(o.importUnit, rc.elecUnit), exportUnit = num(o.exportUnit, 0);
    var saved = r0(selfKwh * importUnit / 100), earned = r0(exportKwh * exportUnit / 100); // whole pounds, so the parts add up to the total shown
    var cost = num(o.cost, 0);
    var yearly = saved + earned;
    return {
      tool: 'solar', region: region, regionName: region ? REGIONS[region] : 'Great Britain average', period: cap.label,
      inputs: { kwp: kwp, yieldPerKwp: yieldPer, battery: battery, elecKwh: use, selfUseShare: selfShare, importUnit: importUnit, exportUnit: exportUnit, costGBP: cost },
      generationKwh: r0(gen), usedAtHomeKwh: r0(selfKwh), exportedKwh: r0(gen) - r0(selfKwh) - r0(lossKwh), batteryLossKwh: r0(lossKwh),
      billSavingGBP: r0(saved), exportEarningsGBP: r0(earned), yearBenefitGBP: r0(yearly),
      paybackYears: cost > 0 && yearly > 0 ? Math.round(cost / yearly * 10) / 10 : null,
      notes: ['Rough estimate. Your installer’s MCS estimate for your roof is better than the regional yield used here, which is our own cautious estimate: the EU’s PVGIS figures for 2023 average about 10% higher for a south-facing roof.',
        exportUnit ? 'Export earnings use the export rate given.' : 'No export rate given, so export earns nothing here. Add your supplier’s export rate (Smart Export Guarantee).']
    };
  }

  /* Electric car charging at home. */
  function ev(o) {
    var region = o.region && REGIONS[o.region] ? o.region : null;
    var cap = capFor(o.cap || CAPS[0].id), rc = rates(cap, region);
    var miles = num(o.miles, 8000), mpk = num(o.milesPerKwh, 3.5), loss = num(o.chargeLoss, 0.1);
    var kwh = miles / mpk / (1 - loss);
    var opts = [{ name: 'Price cap standard rate', p: rc.elecUnit, source: 'Ofgem price cap, ' + cap.label }];
    if (o.offPeak) opts.push({ name: o.offPeakName || 'Your EV tariff off-peak rate', p: num(o.offPeak, 0), source: 'Rate you entered' });
    var out = opts.map(function (x) { var gbp = kwh * x.p / 100; return { name: x.name, pPerKwh: x.p, yearGBP: r0(gbp), pencePerMile: r2(gbp * 100 / miles), source: x.source }; });
    var res = { tool: 'ev', region: region, regionName: region ? REGIONS[region] : 'Great Britain average', period: cap.label,
      inputs: { miles: miles, milesPerKwh: mpk, chargeLoss: loss }, chargingKwh: r0(kwh), options: out,
      notes: ['Home charging only. Assumes ' + Math.round((1 - loss) * 100) + '% charging efficiency (' + Math.round(loss * 100) + '% lost between plug and battery).'] };
    if (o.offPeak) res.notes.push('Assumes all home charging is at the off-peak rate. EV tariffs have their own daytime rate for the rest of the home, which can be higher than the cap: the Octopus tariff checker prices both on your usage.');
    if (num(o.fuelPence, 0) > 0) { // a typed fuel price is enough: 45 mpg unless another figure is given
      var litres = miles / num(o.mpg, 45) * 4.54609, fuel = litres * num(o.fuelPence, 0) / 100;
      res.petrol = { mpg: num(o.mpg, 45), pencePerLitre: num(o.fuelPence, 0), yearGBP: r0(fuel), pencePerMile: r2(fuel * 100 / miles) };
    }
    return res;
  }

  /* Input checks: say what was wrong, out of range or assumed, so a fallback is never shown as the visitor's own figure.
     spec.nums: { key: [min, max] } for numbers; spec.defaults: { key: 'what was assumed' } for figures used when absent. */
  function inputCheck(o, spec) {
    var w = [], bad = [];
    if (o.region !== undefined && o.region !== '' && o.region !== null && !REGIONS[o.region])
      w.push('Region "' + o.region + '" is not a letter A to P, so Great Britain average prices were used instead.');
    Object.keys(spec.nums).forEach(function (k) {
      if (o[k] === undefined || o[k] === null || o[k] === '') return;
      var n = parseFloat(o[k]), lim = spec.nums[k];
      if (!isFinite(n)) { w.push('Enter ' + (LABEL[k] || k) + ' as a number: "' + o[k] + '" isn\u2019t one, so the typical figure is used for now.'); bad.push(k); }
      else if (n < lim[0] || n > lim[1]) { w.push('Enter ' + (LABEL[k] || k) + ' between ' + lim[0] + ' and ' + lim[1].toLocaleString('en-GB') + ': ' + n + ' is outside that, so the typical figure is used for now.'); bad.push(k); }
    });
    var assumed = Object.keys(spec.defaults).filter(function (k) { return o[k] === undefined || o[k] === null || o[k] === ''; })
      .map(function (k) { return { input: k, assumed: spec.defaults[k] }; });
    return { warnings: w, assumed: assumed, bad: bad };
  }
  var LABEL = { elec: 'electricity a year (kWh)', gas: 'gas a year (kWh)', mineEu: 'your electricity unit rate', mineEd: 'your electricity standing charge', mineGu: 'your gas unit rate', mineGd: 'your gas standing charge',
    boilerEff: 'boiler efficiency', scop: 'the heat pump SCOP', hpUnit: 'the heat pump tariff rate', heatShare: 'the heating share', kwp: 'system size (kWp)', cost: 'the quote', yield: 'the yield', importUnit: 'your import rate', exportUnit: 'the export rate', selfUse: 'the share used at home',
    chargeLoss: 'the charging loss (0 to 0.5)', miles: 'miles a year', milesPerKwh: 'miles per kWh', offPeak: 'the off-peak rate', mpg: 'miles per gallon', fuelPence: 'the fuel price' };
  var CHECK = {
    'price-cap': { nums: { elec: [0, 100000], gas: [0, 200000], mineEu: [0, 200], mineEd: [0, 200], mineGu: [0, 200], mineGd: [0, 200] },
      defaults: { elec: 'electricity ' + TYPICAL.elec + ' kWh a year (typical home)', gas: 'gas ' + TYPICAL.gas + ' kWh a year (typical home)' } },
    'heat-pump': { nums: { gas: [1, 200000], boilerEff: [0.5, 1], scop: [1, 6], hpUnit: [0, 200], heatShare: [0, 1] },
      defaults: { gas: 'gas ' + TYPICAL.gas + ' kWh a year (typical home)', boilerEff: 'boiler efficiency 0.85', scop: 'SCOP 3.0' } },
    'solar': { nums: { kwp: [0, 100], cost: [0, 100000], yield: [300, 1500], elec: [0, 100000], importUnit: [0, 200], exportUnit: [0, 200], selfUse: [0, 1] },
      defaults: { kwp: 'system size 4 kWp', elec: 'electricity ' + TYPICAL.elec + ' kWh a year (typical home)', cost: 'no installation cost (no payback given)', exportUnit: 'no export rate (export earns nothing)' } },
    'ev': { nums: { miles: [1, 100000], milesPerKwh: [1, 10], offPeak: [0, 200], mpg: [1, 200], fuelPence: [0, 500], chargeLoss: [0, 0.5] },
      defaults: { miles: '8000 miles a year', milesPerKwh: '3.5 miles per kWh' } }
  };
  function checked(fn, key) {
    return function (o) { o = o || {}; var M = { mineEu: 'elecUnit', mineEd: 'elecDay', mineGu: 'gasUnit', mineGd: 'gasDay' }, all = {}, o2 = {};
      Object.keys(o).forEach(function (k) { all[k] = o[k]; });
      if (o.mine) Object.keys(M).forEach(function (k) { if (all[k] === undefined) all[k] = o.mine[M[k]]; });
      var c = inputCheck(all, CHECK[key]); Object.keys(o).forEach(function (k) { if (c.bad.indexOf(k) < 0) o2[k] = o[k]; });
      if (o2.mine) { var mine = {}; Object.keys(o2.mine).forEach(function (k) { mine[k] = o2.mine[k]; }); c.bad.forEach(function (k) { if (M[k]) delete mine[M[k]]; }); o2.mine = mine; }
      var r = fn(o2); r.warnings = c.warnings; r.assumed = c.assumed; return r; };
  }

  var api = { REGIONS: REGIONS, CAPS: CAPS, TYPICAL: TYPICAL, YIELD: YIELD, capFor: capFor, capOn: capOn, capStale: capStale, rates: rates, yearCost: yearCost,
    priceCap: checked(priceCap, 'price-cap'), heatPump: checked(heatPump, 'heat-pump'), solar: checked(solar, 'solar'), ev: checked(ev, 'ev') };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.EnergyCalc = api;
})(this);

// Retires itself (13 Dec 2026): on a page whose form says data-cap-tool, once the newest cap in this file has
// ended (UK date), hide the calculator and its results and say so, so no out-of-date bill is ever shown.
(function () {
  if (typeof document === 'undefined' || !window.EnergyCalc) return;
  var C = window.EnergyCalc, t = document.querySelector('[data-cap-tool]'), d;
  try { d = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London' }).format(new Date()); } catch (e) { d = new Date().toISOString().slice(0, 10); }
  if (!t || !C.capStale(d)) return;
  document.documentElement.classList.add('lti-capstale');
  var n = document.createElement('p'); n.className = 'card capstale-note';
  n.innerHTML = 'These sums used Ofgem\'s price cap to ' + C.CAPS[0].to.split('-').reverse().join('/') + ', which has ended. New figures are on the way. For today\'s Octopus prices, use <a href="/energy/tariff/">the tariff checker</a>.';
  t.parentNode.insertBefore(n, t);
})();
// Today's Agile line (the site shell writes it for Eastern England at build time): once a page knows the visitor's region,
// rewrite it from /energy/agile-today/today.json, which holds every region (fresh-eyes fix, 13 Dec 2026: northern postcodes
// were shown Eastern England's prices). Call EnergyCalc.agileLine(regionLetter or null).
(function () {
  if (typeof document === 'undefined' || !window.EnergyCalc) return;
  var data = null, want;
  function fill(reg) {
    var box = document.querySelector('.lti-today'); if (!box || !data || !data.regions) return;
    var d; try { d = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London' }).format(new Date()); } catch (e) { d = new Date().toISOString().slice(0, 10); }
    var r = data.regions[reg] || data.regions.A; if (!r || data.date !== d) return;
    var t0 = r.times[r.best[0]] || '', hm = t0.split(':'), m = (+hm[0]) * 60 + (+hm[1]) + 120, t1 = ('0' + Math.floor(m / 60) % 24).slice(-2) + ':' + ('0' + m % 60).slice(-2);
    var day = new Date(data.date + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
    box.setAttribute('aria-live', 'polite');   // it changes once the region is known
    var p = box.querySelectorAll('p');
    if (p[0]) p[0].innerHTML = '<b>Today, ' + day + ':</b> Octopus Agile averages <b>' + r.avg.toFixed(1) + 'p</b> a kWh' + (data.regions[reg] ? ' in ' + r.name : '') + '.';
    if (p[1]) p[1].textContent = r.name + (data.regions[reg] ? ', your region' : ' (example: add your postcode for your region)') + '. Range ' + r.low.toFixed(1) + 'p to ' + r.high.toFixed(1) + 'p. Cheapest two hours: ' + t0 + ' to ' + t1 + '.';
  }
  window.EnergyCalc.agileLine = function (reg) {
    want = reg; if (data) return fill(want);
    if (data === false || !document.querySelector('.lti-today')) return;
    data = false;
    fetch('/energy/agile-today/today.json', { credentials: 'omit' }).then(function (x) { return x.ok ? x.json() : null; }).then(function (j) { data = j || false; if (j) fill(want); }, function () {});
  };
})();
