/* Left To It energy: "Who supplies you now, and on which tariff?" (12 Dec 2026: match people's providers
   and tariffs, easy to select, match what they type).

   Uses the shared picker (/site/picker.js) twice: once for the supplier (tiles for the biggest, type-ahead with
   misspellings for the rest), then for that supplier's tariff (most common as tiles, every tariff searchable,
   for Octopus, Co-op and London Power every tariff they have ever sold). A pasted Octopus-platform tariff code
   (E-1R-AGILE-24-10-01-C, or just AGILE-24-10-01) is matched exactly before any fuzzy matching.

   Data: /energy/suppliers.json and /energy/octopus-products.json, built weekly on the Mac by build_suppliers.py
   from Octopus's and E.ON Next's public product lists. Nothing the visitor picks or types leaves the page.

   Pricing for each choice (resolve):
     cap / unsure  -> Ofgem's price cap for their region (the page's normal comparison), labelled as such
     rates         -> that tariff's own regional rates from the supplier's list (E.ON Next, Sainsbury's)
     octopus-code  -> the exact tariff code, priced by the page from Octopus's public API (old tariffs too)
     typed         -> they type the rates from their bill (the help line says where to find them)
     monthly       -> they give their monthly payment
   Usable in Node for tests: module.exports = { parseCode, findCode, tariffItems, resolveChoice, supplierItems }. */
(function (root) {
  'use strict';
  var BASE = '/energy/';
  var HELP = {
    bill: 'Your tariff name is on your bill or app. On an Octopus, Co-op or London Power bill you can paste the tariff code (E-1R-…).',
    unsure: 'Not sure? Most people who have never switched or fixed are on the standard variable tariff, which the price cap limits. We use that and say so.',
    monthly: 'Your monthly Direct Debit is set to spread a year’s cost, so it is a rough guide. Your unit rate and standing charge are better.'
  };

  // Octopus-platform tariff codes: E-1R-<PRODUCT>-<REGION> (electricity, 1 or 2 rates), G-1R-... (gas), or a bare product code.
  var FULL = /\b([EG])-([12])R-([A-Z0-9]+(?:-[A-Z0-9]+)+)-([A-HJ-NP])\b/i;
  var BARE = /^\s*([A-Z][A-Z0-9_]*(?:-[A-Z0-9_]+)*-\d{2}-\d{2}(?:-\d{2})?(?:-[A-Z0-9_]+)*)\s*$/i;
  function parseCode(text) {
    var t = String(text || '').trim().toUpperCase(), m = t.match(FULL);
    if (m) return { fuel: m[1] === 'E' ? 'electricity' : 'gas', rates: +m[2], product: m[3], region: m[4], tariff: m[0] };
    m = t.match(BARE);
    return m ? { fuel: 'electricity', rates: 1, product: m[1], region: null, tariff: null } : null;
  }
  // Exact lookup in the Octopus-platform product list: { group, version: [code, from, to, fixed] } or null.
  function findCode(products, code) {
    var p = parseCode(code); if (!p || !products) return null;
    var gs = products.groups || products;
    for (var i = 0; i < gs.length; i++) for (var j = 0; j < gs[i].v.length; j++)
      if (gs[i].v[j][0] === p.product) return { group: gs[i], version: gs[i].v[j], parsed: p };
    return null;
  }
  function when(v) { // "from Oct 2024" for a version's dates
    var d = v[1] ? new Date(v[1] + 'T12:00:00Z') : null;
    return d ? 'from ' + d.toLocaleDateString('en-GB', { month: 'short', year: 'numeric' }) : '';
  }
  // Picker items for suppliers (no children: the tariff question is its own picker, so every tariff can be searched).
  function supplierItems(data) {
    return data.items.map(function (s) {
      return { built: s.tariffSource === 'eon-api' ? (data.eonChecked || data.built) : data.built, id: s.id, name: s.name, aliases: s.aliases, help: HELP.bill, top: s.top, tariffSource: s.tariffSource, search: s.search, tariffs: s.tariffs };
    });
  }
  // Picker items for one supplier's tariffs: its own list, then the generic choices; for Octopus-platform suppliers
  // also every tariff that brand has ever sold (latest version first, older versions as their own entries).
  function tariffItems(supplier, products) {
    var out = [], seen = {};
    function add(it) { if (!seen[it.id]) { seen[it.id] = 1; out.push(it); } }
    (supplier.tariffs || []).forEach(function (t) {
      add({ id: t.id, name: t.name, aliases: t.aliases || [], price: t.price, rates: t.rates || null, code: t.price === 'octopus-code' ? t.id : null, fixed: !!t.fixed });
    });
    var brand = { octopus: 'OCTOPUS_ENERGY', 'co-op': 'COOP_ENERGY', 'london-power': 'LONDON_POWER' }[supplier.id];
    if (brand && products) (products.groups || products).forEach(function (g) {
      if (g.brand !== brand && !(brand === 'OCTOPUS_ENERGY' && g.brand === 'BULB')) return;
      g.v.forEach(function (v, i) {
        add({ id: v[0], name: g.name + (g.v.length > 1 || !g.now ? ' (' + (when(v) || v[0]) + ')' : ''), aliases: i === 0 ? [g.name, v[0]] : [v[0]],
          price: 'octopus-code', code: v[0], fixed: !!v[3], old: !g.now });
      });
    });
    return out;
  }
  function day(iso) { var d = new Date(iso + 'T12:00:00Z'); return isNaN(d) ? iso : d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }); }
  // "E.ON Next" + "Next Flex" -> "E.ON Next Flex"; "Octopus Energy" + "Agile Octopus" -> "Agile Octopus".
  function both(sup, name) {
    if (!sup) return name; var sw = sup.name.split(' '), last = sw[sw.length - 1], first = sw[0].replace(/\W/g, '');
    if (name.indexOf(last + ' ') === 0) return sup.name + name.slice(last.length);
    if (new RegExp('\\b' + first + '\\b', 'i').test(name)) return name;
    return sup.name + ' ' + name;
  }
  // What to price for a choice in a region. tariff is a tariffItems() entry (or null for "not sure").
  function resolveChoice(supplier, tariff, region, typed) {
    if (!tariff || tariff.price === 'unsure') return { mode: 'cap', label: 'Not sure: compared with the price cap', note: HELP.unsure };
    if (tariff.price === 'cap') return { mode: 'cap', label: (supplier ? supplier.name + ' ' : '') + 'standard variable (price cap)' };
    if (tariff.price === 'rates') {
      var r = tariff.rates && (tariff.rates[region] || null);
      if (r) return { mode: 'rates', label: both(supplier, tariff.name), rates: r, source: supplier.name + ' published rates' + (supplier.built ? ', checked ' + day(supplier.built) : '') };
      return { mode: 'typed', label: both(supplier, tariff.name), note: 'We don’t have this tariff’s prices for your area: type them from your bill.' };
    }
    if (tariff.price === 'octopus-code') {
      var p = parseCode(tariff.code) || {};
      return { mode: 'code', label: both(supplier, tariff.name), code: 'E-1R-' + (p.product || tariff.code) + '-' + region };
    }
    if (tariff.price === 'monthly') return { mode: 'monthly', label: 'Your monthly payment', note: HELP.monthly };
    var gen = { fixed: 'fixed deal', tou: 'time-of-use tariff', prepay: 'prepay tariff', other: 'tariff' }[tariff.id];
    return { mode: 'typed', label: gen ? (supplier ? supplier.name + ' ' : 'Your ') + gen + ' (your figures)' : both(supplier, tariff.name), note: HELP.bill, rates: typed || null };
  }

  var api = { parseCode: parseCode, findCode: findCode, supplierItems: supplierItems, tariffItems: tariffItems, resolveChoice: resolveChoice, HELP: HELP };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; return; }

  // ---- In the page ----
  var state = { supplier: null, tariff: null, codeHit: null }, data = null, products = null, listeners = [];
  // The choice goes in the page address as now=<supplier id>&nowt=<tariff id> ('unsure' for Not sure), never a cookie or
  // storage, so a reload or a shared link brings it back (fresh-eyes fix, 13 Dec 2026).
  var INIT = (function () { var o = {}; (location.search || '').replace(/^\?/, '').split('&').forEach(function (kv) { var i = kv.indexOf('='); if (i > 0) { var k = kv.slice(0, i); if (k === 'now' || k === 'nowt') { try { o[k] = decodeURIComponent(kv.slice(i + 1).replace(/\+/g, ' ')); } catch (e) {} } } }); return o; })();
  var ORIG = { now: INIT.now, nowt: INIT.nowt }, picked = false;   // until the visitor picks, keep what the link said
  api.urlParams = function () {
    var q = [];
    if (!picked && ORIG.now && (!state.supplier || !state.tariff) && !state.unsure) return ['now=' + encodeURIComponent(ORIG.now)].concat(ORIG.nowt ? ['nowt=' + encodeURIComponent(ORIG.nowt)] : []);
    if (state.supplier) { q.push('now=' + encodeURIComponent(state.supplier.id)); if (state.tariff) q.push('nowt=' + encodeURIComponent(state.tariff.id || (state.tariff.price === 'unsure' ? 'unsure' : ''))); }
    else if (state.unsure) q.push('now=unsure');
    return q.filter(function (x) { return !/=$/.test(x); });
  };
  function saveURL() {
    try {
      if (!history.replaceState) return;
      var keep = (location.search || '').replace(/^\?/, '').split('&').filter(function (kv) { return kv && !/^(now|nowt)=/.test(kv); });
      var q = keep.concat(api.urlParams());
      history.replaceState(history.state, '', location.pathname + (q.length ? '?' + q.join('&') : '') + location.hash);
    } catch (e) {}
  }
  function getJSON(u) { return fetch(u, { credentials: 'omit' }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }); }
  function loadProducts() { return products ? Promise.resolve(products) : getJSON(BASE + 'octopus-products.json').then(function (d) { products = d; return d; }); }
  function emit() { saveURL(); listeners.forEach(function (f) { try { f(api.current()); } catch (e) {} }); }
  api.onChange = function (f) { listeners.push(f); };
  api.current = function () { return { supplier: state.supplier, tariff: state.tariff, picked: !!(state.supplier || state.tariff || state.unsure), unsure: !!state.unsure }; };
  api.resolve = function (region) {
    var c = api.current(); if (!c.picked) return null;
    return resolveChoice(c.supplier, c.tariff, region);
  };

  // Mount: el gets the supplier picker; a second box under it gets the tariff picker; a line shows the help.
  api.mount = function (el, opts) {
    opts = opts || {};
    if (!root.LTIPicker || !el) return;
    var supBox = document.createElement('div'), tarBox = document.createElement('div'), help = document.createElement('p'), hit = document.createElement('p');
    help.className = 'hint now-help'; hit.className = 'now-code'; hit.hidden = true; help.hidden = true; tarBox.hidden = true;
    el.appendChild(supBox); el.appendChild(hit); el.appendChild(tarBox); el.appendChild(help);
    var tarPicker = null;
    getJSON(BASE + 'suppliers.json').then(function (d) {
      data = d;
      var items = supplierItems(d), top = items.filter(function (s) { return s.top; }).sort(function (a, b) { return a.top - b.top; }).map(function (s) { return s.id; });
      LTIPicker.mount(supBox, {
        items: items, label: opts.label || 'Who supplies your energy now?', topTiles: top, notSure: 'Not sure',
        initial: INIT.now === 'unsure' ? { notSure: true } : INIT.now ? { id: INIT.now } : null,
        onPick: function (item, child, how) {
          if (how !== 'initial') { INIT.nowt = null; picked = true; }   // a new pick starts its tariff question afresh
          state.supplier = item; state.tariff = null; state.unsure = !item && (how === 'not-sure' || (how === 'initial' && INIT.now === 'unsure'));
          help.hidden = !state.unsure; help.textContent = state.unsure ? HELP.unsure : '';
          tarBox.innerHTML = ''; tarBox.hidden = !item; tarPicker = null;
          if (item) showTariffs(item);
          emit();
        }
      });
      // Pasted tariff code: exact match before the picker's fuzzy matching (listen on the whole block).
      el.addEventListener('input', function (e) {
        var t = e.target && e.target.value, p = parseCode(t);
        if (!p) { hit.hidden = true; return; }
        loadProducts().then(function (pr) {
          var f = findCode(pr, t); hit.hidden = false; hit.innerHTML = '';
          if (!f) { hit.textContent = 'We couldn’t find the tariff code ' + p.product + ' on Octopus, Co-op or London Power.'; return; }
          var b = document.createElement('button'); b.type = 'button'; b.className = 'lti-press now-use';
          b.textContent = 'Use ' + f.group.name + (when(f.version) ? ' (' + when(f.version) + ')' : '') + ': exact match for ' + p.product;
          b.onclick = function () { useCode(f); };
          hit.appendChild(b);
        });
      }, true);
    }).catch(function () { el.hidden = true; });

    function useCode(f) {
      var sid = { COOP_ENERGY: 'co-op', LONDON_POWER: 'london-power' }[f.group.brand] || 'octopus';
      var sup = supplierItems(data).filter(function (s) { return s.id === sid; })[0];
      state.supplier = sup; state.unsure = false;
      state.tariff = { id: f.version[0], name: f.group.name + (when(f.version) ? ' (' + when(f.version) + ')' : ''), price: 'octopus-code', code: f.version[0] };
      picked = true; hit.hidden = true; tarBox.hidden = false; tarBox.innerHTML = '<p class="now-picked"><b>' + esc(sup.name) + ':</b> ' + esc(state.tariff.name) + ' <span class="hint">(from your tariff code)</span></p>';
      help.hidden = true; emit();
    }
    function showTariffs(sup) {
      var draw = function (pr) {
        var items = tariffItems(sup, pr), top = [];
        var POP = ['flexible octopus', 'octopus 12m fixed', 'intelligent octopus go', 'agile octopus', 'cosy octopus', 'octopus tracker'];
        POP.forEach(function (n) { var t = items.filter(function (x) { return !x.old && x.name.toLowerCase() === n; })[0]; if (t && top.length < 4) top.push(t.id); });
        items.forEach(function (t) { if (top.length < 4 && !t.old && t.price !== 'typed' && t.price !== 'monthly' && t.price !== 'unsure') top.push(t.id); });
        ['fixed', 'tou', 'other', 'monthly'].forEach(function (id) { if (top.length < 9) top.push(id); });
        var init = INIT.nowt === 'unsure' ? { notSure: true } : INIT.nowt ? { id: INIT.nowt } : null; INIT.nowt = null;
        tarPicker = LTIPicker.mount(tarBox, {
          items: items, label: 'Which tariff?', topTiles: top, notSure: 'Not sure', initial: init,
          onPick: function (item, child, how) {
            if (how !== 'initial') picked = true;
            state.tariff = item || { price: 'unsure' };
            var r = state.tariff.price === 'rates' && state.tariff.rates ? {} : resolveChoice(sup, state.tariff, null);   // no region yet: its rates are applied per region later
            help.hidden = !(r.note || r.source); help.textContent = r.note || r.source || '';
            if (r.mode === 'typed' && opts.onTyped && how !== 'initial') opts.onTyped(r);
            if (r.mode === 'monthly' && opts.onMonthly && how !== 'initial') opts.onMonthly(r);
            emit();
          }
        });
      };
      if (sup.search === 'octopus-products') loadProducts().then(draw, function () { draw(null); }); else draw(null);
    }
  };
  function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  root.CurrentTariff = api;
})(typeof window !== 'undefined' ? window : this);
