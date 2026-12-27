/* What one use costs. Pure functions; figures and sources in DATA.md (read 26 December 2026). */
(function (root) {
  'use strict';
  var RATES = [ // p per kWh, Ofgem cap, GB average, Direct Debit
    { from: '2026-10-01', to: '2026-12-31', p: 26.32 },
    { from: '2027-01-01', to: '2027-03-31', p: 32.69 }
  ];
  var APPLIANCES = {
    'dryer-vented':    { name: 'Vented tumble dryer', per: 'full load', kwh: 5.02 },
    'dryer-condenser': { name: 'Condenser tumble dryer', per: 'full load', kwh: 4.71 },
    'dryer-heatpump':  { name: 'Heat pump tumble dryer (efficient model)', per: 'full load', kwh: 1.7 },
    'oven-20':         { name: 'Fan oven, 180C', per: '20 minutes', kwh: 0.46 },
    'oven-30':         { name: 'Fan oven, 180C', per: '30 minutes', kwh: 0.575 },
    'oven-60':         { name: 'Fan oven, 180C', per: 'hour', kwh: 0.89 },
    'fan-heater':      { name: 'Fan heater', per: 'hour', watts: 2000, minutes: 60 },
    'convector':       { name: 'Convector heater', per: 'hour', watts: 2000, minutes: 60 },
    'oil-radiator':    { name: 'Oil-filled radiator', per: 'hour', watts: 1500, minutes: 60 },
    'halogen':         { name: 'Halogen heater', per: 'hour', watts: 1200, minutes: 60 }
  };

  function ukToday() { return new Date().toLocaleDateString('en-CA', { timeZone: 'Europe/London' }); }
  // today: 'YYYY-MM-DD' in UK time; left out means now. After the last period the newest rate is kept
  // and marked stale. A date in any other form also gives the newest rate, marked stale.
  function capRate(today) {
    if (today === undefined) today = ukToday();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(today)) today = '9999-12-31';
    var r = RATES[0], i;
    for (i = 0; i < RATES.length; i++) if (today >= RATES[i].from) r = RATES[i];
    return { p: r.p, from: r.from, to: r.to, stale: today > r.to || today < r.from };
  }
  var UNIT = { r: /\s*(p|pence)(\s*(\/|per)\s*kwh)?\.?$/i, k: /\s*kwh\.?$/i, w: /\s*(w|watts?)\.?$/i, m: /\s*(m|mins?|minutes?)\.?$/i };
  // A typed box: a number above 0 and no more than max, else null. box: r price, k kWh, w watts, m minutes.
  function number(text, max, box) {
    // The box's own unit after the figure is fine ("26.32p", "1.7 kWh"). Any other is refused: "2kW" is not 2 watts.
    var t = String(text == null ? '' : text).trim().replace(UNIT[box] || /$/, '');
    // Commas only as thousands separators: "2,000" is 2000, "1,7" is refused (never read as 17).
    if (!/^(([1-9]\d{0,2}(,\d{3})+|\d+)(\.\d*)?|\.\d+)$/.test(t)) return null;
    var n = parseFloat(t.replace(/,/g, ''));
    return n > 0 && n <= max ? n : null;
  }
  function kwhFromWatts(watts, minutes) { return watts / 1000 * minutes / 60; }
  function money(p) {
    if (p < 0.5) return 'under 1p';
    if (Math.round(p) < 100) return Math.round(p) + 'p';
    return '£' + (Math.round(p) / 100).toFixed(2);
  }
  // opts: { rate, kwh } or { rate, watts, minutes }; anything left out comes from the preset.
  // A per-load preset switches to watts x time only when both watts and minutes are given.
  // A null box (bad typing) gives null, never a silent default.
  function cost(id, opts, today) {
    if (!Object.prototype.hasOwnProperty.call(APPLIANCES, id)) return null;
    var a = APPLIANCES[id], o = opts || {};
    var rate = o.rate === undefined ? capRate(today).p : o.rate;
    var kwh;
    if (o.kwh !== undefined) kwh = o.kwh;
    else if (o.watts !== undefined || o.minutes !== undefined || a.watts) {
      var w = o.watts !== undefined ? o.watts : a.watts, m = o.minutes !== undefined ? o.minutes : a.minutes;
      if (!(w > 0) || !(m > 0)) return null;
      kwh = kwhFromWatts(w, m);
    } else kwh = a.kwh;
    if (!(kwh > 0) || !(rate > 0)) return null;
    var p = kwh * rate;
    return { kwh: kwh, rate: rate, pence: p, text: money(p) };
  }

  var api = { today: ukToday, RATES: RATES, APPLIANCES: APPLIANCES, capRate: capRate, number: number, kwhFromWatts: kwhFromWatts, money: money, cost: cost };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.ApplianceCost = api;
})(this);
