/* Left To It energy hub: today's Octopus electricity prices for one region, read live from Octopus's public feed,
   then priced on a visitor's usage in the browser. Same sums as the tariff checker (engine.js), fewer tariffs:
   only ones priced by time of day (not Agile's half-hourly prices, which the full tariff checker handles). */
(function () {
  'use strict';
  var API = 'https://api.octopus.energy/v1', DAY = 86400000, HH = 1800000, cache = {}, gcache = {};
  // PD: the day the next price cap starts, if under two months away. As on the tariff checker (/energy/tariff/), prices are
  // read for that day where Octopus has set them, and compared with that cap, so both pages give the same saving (13 Dec 2026).
  var PD = (function () { var C = window.EnergyCalc; if (!C) return null; var t = Date.parse(C.CAPS[0].from + 'T00:00:00Z'), n = Date.now(); return t > n && t - n < 62 * DAY ? t : null; })();
  function E() { return window.TariffEngine; }
  function iso(t) { return new Date(t).toISOString().replace('.000', ''); }
  function getJSON(url) { return fetch(url).then(function (r) { if (!r.ok) throw new Error('Octopus prices unavailable (' + r.status + ')'); return r.json(); }); }
  function getAll(url) { var out = []; function step(u) { return getJSON(u).then(function (d) { out = out.concat(d.results || []); return d.next ? step(d.next) : out; }); } return step(url); }
  function link(t, rel) { var l = (t.links || []).filter(function (x) { return x.rel === rel; })[0]; return l && l.href; }

  function one(p, region) {
    var rule = E().ruleFor(p.code) || {};
    if (rule.dynamic) return Promise.resolve(null);
    return getJSON(API + '/products/' + p.code + '/').then(function (d) {
      var now = Date.now();
      var g = (d.single_register_electricity_tariffs || {})['_' + region], t = g && (g.direct_debit_monthly || g.varying);
      var base = { code: p.code, name: d.display_name, fixed: !p.is_variable, needs: rule.needs || [], note: rule.note || '', avail: p.available_from, atPD: false };
      if (!t) { // EV tariffs: day rate plus a cheap window named in the description
        var ev = (d.four_rate_ev_electricity_tariffs || {})['_' + region]; ev = ev && ev.direct_debit_monthly;
        if (!ev) return null;
        var ready = ev.day_unit_rate_inc_vat != null ? Promise.resolve(ev) : !link(ev, 'day_unit_rates') ? Promise.resolve(null) :
          // Newer EV tariffs publish their rates only as lists (Intelligent Go 12M Fixed, 12 Dec 2026).
          Promise.all(['day_unit_rates', 'night_unit_rates', 'standing_charges'].map(function (rel) {
            return getAll(link(ev, rel) + '?period_from=' + iso(now - 2 * DAY)).then(function (r) { r = E().cleanRates(r); var x = E().rateAt(r, now); return isNaN(x) && r.length ? r[r.length - 1].v : x; });
          })).then(function (v) { return isNaN(v[0]) || isNaN(v[1]) ? null : { day_unit_rate_inc_vat: v[0], night_unit_rate_inc_vat: v[1], standing_charge_inc_vat: isNaN(v[2]) ? 0 : v[2] }; });
        return ready.then(function (ev) { if (!ev) return null;
        var w = (d.description || '').match(/(\d{2}):(\d{2})\s*-\s*(\d{2}):(\d{2})/), a = w ? (+w[1]) * 2 + (+w[2] >= 30 ? 1 : 0) : 47, b = w ? (+w[3]) * 2 + (+w[4] >= 30 ? 1 : 0) : 11, tb = [];
        for (var s = 0; s < 48; s++) { var night = a < b ? (s >= a && s < b) : (s >= a || s < b); tb.push(night ? ev.night_unit_rate_inc_vat : ev.day_unit_rate_inc_vat); }
        base.table = tb; base.standing = ev.standing_charge_inc_vat; return base; });
      }
      var urs = link(t, 'standard_unit_rates'), scs = link(t, 'standing_charges');
      return getAll(urs + '?page_size=1500&period_from=' + iso(now - 3 * DAY) + '&period_to=' + iso((PD || now) + DAY)).then(function (raw) {
        var recent = E().cleanRates(raw), table = PD ? E().todayTable(recent.filter(function (z) { return z.to > PD; }), PD + DAY - HH) : null;
        if (table && !isNaN(E().rateAt(recent, PD))) base.atPD = true; else table = E().todayTable(recent, now);
        if (!table) return null;
        base.table = table;
        if (!scs) { base.standing = 0; return base; }
        return getAll(scs + '?period_from=' + iso(now - 2 * DAY)).then(function (sr) { sr = E().cleanRates(sr); var v = base.atPD ? E().rateAt(sr, PD) : NaN; if (isNaN(v)) v = E().rateAt(sr, now); base.standing = isNaN(v) ? 0 : v; return base; });
      });
    }).catch(function () { return null; });
  }

  // Today's prices for every Octopus import tariff in a region (cached per region for this visit).
  function load(region) {
    if (!/^[A-HJ-NP]$/.test(region || '')) return Promise.reject(new Error('no region'));
    if (cache[region]) return cache[region];
    cache[region] = getAll(API + '/products/?brand=OCTOPUS_ENERGY&is_business=false&page_size=100').then(function (list) {
      return Promise.all(E().pickImportProducts(list).map(function (p) { return one(p, region); }));
    }).then(function (rows) {
      var seen = {}; rows = rows.filter(Boolean).sort(function (x, y) { return String(y.avail).localeCompare(String(x.avail)); });
      rows = rows.filter(function (r) { if (seen[r.name]) return false; seen[r.name] = 1; return true; });
      if (!rows.length) throw new Error('no prices');
      rows.readAt = new Date().toISOString();
      return rows;
    });
    cache[region].catch(function () { delete cache[region]; });
    return cache[region];
  }
  // Yearly cost of each tariff on these half-hour slots, cheapest first.
  function price(rows, slots) {
    return rows.map(function (r) { var c = E().price(slots, { table: r.table, standing: r.standing }); return { name: r.name, code: r.code, fixed: r.fixed, needs: r.needs, note: r.note, atPD: r.atPD, exact: c.total, yearGBP: Math.round(c.total) }; })
      .sort(function (a, b) { return a.yearGBP - b.yearGBP; });
  }
  // Gas: every Octopus gas tariff in a region, at the price on PD where set, else today's (same list and sums as the tariff checker's gasSet).
  function loadGas(region) {
    if (!/^[A-HJ-NP]$/.test(region || '')) return Promise.reject(new Error('no region'));
    if (gcache[region]) return gcache[region];
    var now = Math.floor(Date.now() / 600000) * 600000;
    gcache[region] = getAll(API + '/products/?brand=OCTOPUS_ENERGY&is_business=false&page_size=100').then(function (list) {
      var ps = list.filter(function (p) { return p.direction === 'IMPORT' && !p.is_prepay && !p.is_business && !p.is_restricted && (!p.available_to || Date.parse(p.available_to) > Date.now()) && !/^AGILE|^GO-|^IOG|^INTELLI|^COSY|^FLUX|^SNUG|^OUTGOING/.test(p.code); });
      return Promise.all(ps.map(function (p) {
        return getJSON(API + '/products/' + p.code + '/').then(function (d) {
          var g = (d.single_register_gas_tariffs || {})['_' + region]; g = g && (g.direct_debit_monthly || g.varying); if (!g) return null;
          var urs = link(g, 'standard_unit_rates'), scs = link(g, 'standing_charges'); if (!urs) return null;
          return getAll(urs + '?period_from=' + iso(now - 3 * DAY) + '&period_to=' + iso((PD || now) + DAY)).then(function (ur) {
            ur = E().cleanRates(ur); var u = PD ? E().rateAt(ur, PD) : NaN, atPD = !isNaN(u); if (!atPD) u = E().rateAt(ur, now); if (isNaN(u)) return null;
            var done = function (sc) { return { code: p.code, name: d.display_name, fixed: !p.is_variable, tracker: /SILVER|TRACKER/.test(p.code), unit: u, standing: sc, atPD: atPD, avail: p.available_from }; };
            if (!scs) return done(0);
            return getAll(scs + '?period_from=' + iso(now - 2 * DAY)).then(function (sr) { sr = E().cleanRates(sr); var v = atPD ? E().rateAt(sr, PD) : NaN; if (isNaN(v)) v = E().rateAt(sr, now); return done(isNaN(v) ? 0 : v); });
          });
        }).catch(function () { return null; });
      }));
    }).then(function (rows) {
      var seen = {}; rows = rows.filter(Boolean).sort(function (x, y) { return String(y.avail || '').localeCompare(String(x.avail || '')); });
      rows = rows.filter(function (r) { if (seen[r.name]) return false; seen[r.name] = 1; return true; });
      if (!rows.length) throw new Error('no gas prices');
      return rows;
    });
    gcache[region].catch(function () { delete gcache[region]; });
    return gcache[region];
  }
  function priceGas(rows, kwh) {
    return rows.map(function (r) { return { name: r.name, code: r.code, fixed: r.fixed, tracker: r.tracker, atPD: r.atPD, exact: (kwh * r.unit + 365 * r.standing) / 100, yearGBP: Math.round((kwh * r.unit + 365 * r.standing) / 100) }; })
      .sort(function (a, b) { return a.exact - b.exact; });
  }
  window.OctopusLive = { load: load, price: price, loadGas: loadGas, priceGas: priceGas, PD: PD };
})();
