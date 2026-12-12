/* Left To It SIM-only checker. Runs only in the visitor's browser: nothing typed is sent anywhere.
   Settings live after the # in the address, so they never reach a server. */
(function () {
  'use strict';
  document.documentElement.classList.add('js');
  var dataEl = document.getElementById('deals-data');
  if (!dataEl) return;
  var DATA = JSON.parse(dataEl.textContent);
  var DEALS = DATA.deals;
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  function gbp(n) { return '£' + (Math.round(n * 100) % 100 ? n.toFixed(2) : String(Math.round(n))); }
  function dataText(gb) { return gb >= 9999 ? 'Unlimited data' : gb + 'GB data'; }
  function termText(d) { return d.term_months === 1 ? '30-day plan' : d.term_months + '-month contract'; }
  function monthName(iso) { var p = iso.split('-'); return MON[+p[1] - 1] + ' ' + p[0]; }

  // Price in month m (0 = this month), counting intro offers and set April rises.
  function priceIn(d, m, start) {
    var p = (d.intro_months && m < d.intro_months) ? d.intro_price : d.price;
    if (d.rise.type === 'fixed') {
      var when = new Date(start.getFullYear(), start.getMonth() + m, 1);
      var from = new Date(d.rise.from + 'T00:00:00');
      if (when >= new Date(from.getFullYear(), from.getMonth(), 1)) p += d.rise.amount;
    }
    return p;
  }
  function cost12(d, start) {
    var t = d.upfront || 0;
    for (var m = 0; m < 12; m++) t += priceIn(d, m, start);
    return Math.round(t * 100) / 100;
  }
  function nowLine(d) {
    if (d.intro_months) return gbp(d.intro_price) + '/mo for ' + d.intro_months + (d.intro_months === 1 ? ' month' : ' months');
    return gbp(d.price) + '/mo';
  }
  function futureLine(d) {
    var rise = d.rise.type === 'fixed' ? gbp(d.price + d.rise.amount) + '/mo from ' + monthName(d.rise.from) : '';
    if (d.intro_months) return 'then ' + gbp(d.price) + '/mo' + (rise ? ', ' + rise : '');
    if (rise) return rise;
    if (d.rise.type === 'variable') return 'No set rise; can change with notice';
    if (d.term_months === 1) return 'No set rise';
    return 'Fixed price';
  }

  // What the person's own plan does in April, from our checked rise table (DATA.rises). Never guesses a figure
  // for a network we have not read: amt is null then, and the words say where to look.
  function aprilYear(start) { return start.getMonth() >= 3 ? start.getFullYear() + 1 : start.getFullYear(); }
  function monthsFromApril(start) {
    var n = 0, ay = aprilYear(start);
    for (var m = 0; m < 12; m++) { var d = new Date(start.getFullYear(), start.getMonth() + m, 1); if (d >= new Date(ay, 3, 1)) n++; }
    return n;
  }
  function curRise(s, item) {
    var need = +s.need || 0, R = DATA.rises || {}, name = item ? item.name : 'your network';
    if (s.type === 'payg') return { amt: 0, text: 'Pay as you go has no April rise.' };
    if (!item) return s.cur === 'unsure' ? { amt: 2.5, typical: true, text: 'Most big networks add £2.50 a month from April. We don’t know your network, so we’ve used that.' } : null;
    if (item.rise === 'none') return { amt: 0, text: name + ' has no set April rise.' };
    if (item.rise === 'check' || !R[item.rise]) return { amt: null, text: 'We haven’t checked ' + name + '’s April rise yet: your contract or price-rise letter has it.' };
    var r = R[item.rise], b = r.bands[0];
    if (item.rise === 'Three') b = need >= 100 || need >= 9999 ? r.bands[2] : need >= 5 ? r.bands[1] : r.bands[0];
    if (typeof b[1] === 'string') return { amt: null, text: r.note };
    if (b[1] === null) return { amt: null, text: name + ' has no set amount. ' + r.note };
    if (b[1] === 0) return { amt: 0, text: name + ' (' + b[0] + '): no rise. ' + r.note };
    return { amt: b[1], text: name + ' adds ' + gbp(b[1]) + ' a month from April' + (s.type === 'phone' ? ' (airtime part)' : '') + '.' };
  }
  function inContract(s, start) {
    if (!(s.type === 'contract' || s.type === 'phone') || !/^\d{4}-\d{2}$/.test(s.end)) return null;
    var p = s.end.split('-'), end = new Date(+p[0], +p[1] - 1, 1);
    return end > new Date(start.getFullYear(), start.getMonth(), 1) ? MON[+p[1] - 1] + ' ' + p[0] : null;
  }

  function readHash() {
    var s = {};
    location.hash.replace(/^#/, '').split('&').forEach(function (kv) {
      var i = kv.indexOf('='); if (i > 0) s[decodeURIComponent(kv.slice(0, i))] = decodeURIComponent(kv.slice(i + 1));
    });
    return s;
  }

  function Checker(root) {
    var self = this;
    this.root = root;
    var preset = {};
    try { preset = JSON.parse(root.getAttribute('data-preset') || '{}'); } catch (e) {}
    var h = root.hasAttribute('data-hash') ? readHash() : {};
    this.s = {
      now: h.now || preset.now || '',
      need: h.need || preset.need || '30',
      net: h.net || preset.net || 'any',
      term: h.term || preset.term || 'any',
      sort: h.sort || preset.sort || 'cost',
      cur: h.cur || '', type: h.type || '', end: h.end || ''
    };
    this.net0 = null;   // the picked network item (from /phone/networks.json via the shared picker)
    var who = root.querySelector('.who'), whoMore = root.querySelector('.who-more'), endRow = root.querySelector('.endrow'), endIn = root.querySelector('[name=end]');
    var showMore = function () {
      if (whoMore) whoMore.hidden = !self.s.cur;
      if (endRow) endRow.hidden = !(self.s.type === 'contract' || self.s.type === 'phone');
    };
    if (endIn) { endIn.value = this.s.end; endIn.addEventListener('change', function () { self.s.end = endIn.value; self.update(); }); }
    if (who && window.LTIPicker && root.hasAttribute('data-hash')) {
      this.picker = LTIPicker.mount(who, {
        items: '/phone/networks.json', label: 'Who are you with now?', topTiles: ['ee', 'o2', 'vodafone', 'three', 'giffgaff', 'tesco', 'sky', 'voxi'],
        notSure: 'Not sure', childLabel: 'Which plan are you on?', childOther: 'Something else: I’ll type my price and data',
        initial: this.s.cur ? (this.s.cur === 'unsure' ? { notSure: true } : { id: this.s.cur }) : null,
        onPick: function (item, child, how) {
          if (how === 'clear') { self.s.cur = ''; self.net0 = null; }
          else if (how === 'child' && child) {
            self.s.now = String(child.values.now); self.s.need = String(child.values.need);
            if (!self.s.type) self.s.type = child.values.months > 1 ? 'contract' : 'rolling';
            var ni = self.$('[name=now]'); if (ni) ni.value = self.s.now;
          } else if (how === 'child-other') { var n2 = self.$('[name=now]'); if (n2) n2.focus(); }
          else if (how !== 'child') { self.s.cur = item ? item.id : 'unsure'; self.net0 = item; }
          showMore(); self.update();
        }
      });
    }
    showMore();
    this.showMore = showMore;
    this.$ = function (sel) { return root.querySelector(sel); };
    this.$$ = function (sel) { return Array.prototype.slice.call(root.querySelectorAll(sel)); };
    var nowIn = this.$('[name=now]');
    if (nowIn) { nowIn.value = this.s.now; nowIn.addEventListener('input', function () { self.s.now = nowIn.value.replace(/[^0-9.]/g, ''); self.update(); }); }
    var netIn = this.$('[name=net]');
    if (netIn) { netIn.value = this.s.net; netIn.addEventListener('change', function () { self.s.net = netIn.value; self.update(); }); }
    this.$$('[data-set]').forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.getAttribute('data-set'), v = b.getAttribute('data-val');
        self.s[k] = v; if (self.showMore) self.showMore(); self.update();
      });
    });
    var optBox = this.$('details.opt');
    if (optBox && root.hasAttribute('data-hash') && (this.s.net !== 'any' || this.s.term !== 'any')) optBox.open = true;
    var form = this.$('form');
    if (form) form.addEventListener('submit', function (e) { e.preventDefault(); self.update(); var r = self.$('.results'); if (r && r.scrollIntoView) r.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
    this.update();
  }
  Checker.prototype.list = function () {
    var s = this.s, start = new Date(), need = +s.need || 0;
    var out = DEALS.filter(function (d) {
      if (d.data_gb < need) return false;
      if (s.net !== 'any' && d.network !== s.net) return false;
      if (s.term === 'rolling' && d.term_months !== 1) return false;
      if (s.term === 'norise' && d.rise.type !== 'none') return false;
      return true;
    }).map(function (d) { return { d: d, c: cost12(d, start) }; });
    out.sort(function (a, b) {
      if (s.sort === 'data') return (b.d.data_gb - a.d.data_gb) || (a.c - b.c);
      if (s.sort === 'monthly') return (a.d.price - b.d.price) || (a.c - b.c);
      return a.c - b.c;
    });
    return out;
  };
  Checker.prototype.update = function () {
    var s = this.s, self = this;
    this.$$('[data-set]').forEach(function (b) { b.setAttribute('aria-pressed', String(s[b.getAttribute('data-set')] === b.getAttribute('data-val'))); });
    var rows = this.list();
    var cheapest = rows.slice().sort(function (a, b) { return a.c - b.c; })[0];
    var now = parseFloat(s.now);
    var best = this.$('.best');
    if (best) {
      if (!cheapest) { best.innerHTML = '<div><div class="big">No deals match</div><p>Try less data or any network.</p></div>'; }
      else {
        var start = new Date(), cr = curRise(s, this.net0), rise = cr && cr.amt ? cr.amt : 0;
        var d = cheapest.d, yr = now > 0 ? Math.round((now * 12 + rise * monthsFromApril(start)) * 100) / 100 : 0, save = yr ? yr - cheapest.c : null;
        var ends = inContract(s, start);
        var cur = (cr && now > 0 ? '<p class="curline"><b>You now:</b> ' + esc(cr.text) + (rise ? ' So ' + gbp(now + rise) + '/mo, ' + gbp(yr) + ' a year.' : '') + '</p>' : cr ? '<p class="curline">' + esc(cr.text) + '</p>' : '') +
          (ends ? '<p class="curnote">In contract until ' + esc(ends) + ': leaving early costs a fee (text INFO to 85075). Free to switch from then.</p>' : '');
        this.yearNow = yr; this.host = this.net0 ? this.net0.group : '';
        var bars = yr && save > 0 ? '<div class="vs"><div><span>You now</span><i style="width:100%"></i><b>' + gbp(yr) + ' a year</b></div>' +
          '<div class="us"><span>This deal</span><i style="width:' + Math.max(4, Math.round(cheapest.c / yr * 100)) + '%"></i><b>' + gbp(cheapest.c) + '</b></div></div>' : '';
        best.innerHTML = '<div><span class="label">Best for you</span><div class="big">' + esc(d.brand) + ' ' + esc(dataText(d.data_gb).replace(' data', '')) + '</div>' +
          '<p class="price">' + esc(nowLine(d)) + ' <span class="future">' + esc(futureLine(d)) + '</span></p>' +
          '<p class="why">' + esc(d.network) + ' network · ' + esc(termText(d)) + ' · £' + (d.upfront || 0) + ' upfront' + (this.host && d.network === this.host ? '<span class="tag">' + (yr && cheapest.c < yr ? 'Same network, cheaper' : 'Same network') + '</span>' : '') + '</p>' + bars + cur +
          '<a class="btn' + (d.paid ? ' ad' : '') + '" href="' + esc(d.link) + '" rel="' + (d.paid ? 'sponsored noopener' : 'noopener noreferrer') + '" target="_blank">' + (d.paid ? 'Ad: go to deal' : 'Go to ' + esc(d.brand)) + '</a></div>' +
          (save === null ? '<div class="save soft">Add what you pay to see your saving</div>' :
            save > 0 ? '<div class="save">Save ' + gbp(save) + '<small>a year</small></div>' : '<div class="save soft">You’re already on a good price</div>');
      }
    }
    var count = this.$('.count');
    if (count) count.textContent = rows.length + (rows.length === 1 ? ' matching deal' : ' matching deals');
    var list = this.$('.list');
    if (list) {
      var lim = this.all ? rows.length : (+this.root.getAttribute('data-limit') || rows.length);
      list.innerHTML = rows.slice(0, lim).map(function (r) {
        var d = r.d, ad = !!d.paid;
        return '<div class="deal' + (r === cheapest ? ' top1' : '') + '"><div><div class="name">' + esc(d.brand) + ' <span class="data">' + esc(dataText(d.data_gb).replace(' data', '')) + '</span></div>' +
          '<div class="why">' + esc(d.network) + ' · ' + esc(termText(d)) + (self.host && d.network === self.host ? '<span class="tag">' + (self.yearNow && r.c < self.yearNow ? 'Same network, cheaper' : 'Same network') + '</span>' : '') + '</div></div>' +
          '<div class="costcell"><div class="price">' + esc(nowLine(d)) + '</div><div class="future">' + esc(futureLine(d)) + '</div>' +
          '<div class="upfront">' + gbp(r.c) + ' over 12 months</div></div>' +
          '<div class="gocell"><a class="btn' + (ad ? ' ad' : '') + '" href="' + esc(d.link) + '" rel="' + (ad ? 'sponsored noopener' : 'noopener noreferrer') + '" target="_blank">' + (ad ? 'Ad: go to deal' : 'Go to deal') + '</a></div></div>';
      }).join('') + (rows.length > lim ? '<button type="button" class="showall">Show all ' + rows.length + ' deals</button>' : '');
      var more = list.querySelector('.showall');
      if (more) more.addEventListener('click', function () { self.all = true; self.update(); });
    }
    if (this.root.hasAttribute('data-hash') && history.replaceState) {
      var parts = [];
      ['now', 'need', 'net', 'term', 'sort', 'cur', 'type', 'end'].forEach(function (k) { if (s[k] && !(k === 'net' && s[k] === 'any') && !(k === 'term' && s[k] === 'any') && !(k === 'sort' && s[k] === 'cost')) parts.push(k + '=' + encodeURIComponent(s[k])); });
      history.replaceState(null, '', location.pathname + location.search + (parts.length ? '#' + parts.join('&') : ''));
      var share = document.getElementById('share-link');
      if (share) share.textContent = 'lefttoit.com' + location.pathname + (parts.length ? '#' + parts.join('&') : '');
    }
  };
  function cap(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
  function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  var checkers = Array.prototype.slice.call(document.querySelectorAll('.checker')).map(function (el) { return new Checker(el); });
  window.addEventListener('hashchange', function () {
    checkers.forEach(function (c) { if (c.root.hasAttribute('data-hash')) { var h = readHash(); ['now', 'need', 'net', 'term', 'sort', 'type', 'end'].forEach(function (k) { if (h[k]) c.s[k] = h[k]; }); if (c.picker && (h.cur || '') !== c.s.cur) { if (!h.cur) c.picker.clear(); else if (h.cur === 'unsure') c.picker.set(null, null, 'not-sure'); else c.picker.set(h.cur); } var e = c.$('[name=end]'); if (e) e.value = c.s.end; if (c.showMore) c.showMore(); var n = c.$('[name=now]'); if (n) n.value = c.s.now; var w = c.$('[name=net]'); if (w) w.value = c.s.net; c.update(); } });
  });

  // April rise calculator (question page)
  var calc = document.getElementById('rise-calc');
  if (calc) {
    var RISES = JSON.parse(document.getElementById('rise-data').textContent);
    var net = calc.querySelector('[name=rnet]'), band = calc.querySelector('[name=rband]'), pay = calc.querySelector('[name=rpay]'), out = calc.querySelector('.calcout'), note = calc.querySelector('.calcnote');
    var fill = function () {
      var r = RISES[net.value]; band.innerHTML = r.bands.map(function (b, i) { return '<option value="' + i + '">' + esc(b[0]) + '</option>'; }).join(''); run();
    };
    var run = function () {
      var r = RISES[net.value], b = r.bands[+band.value || 0], p = parseFloat(pay.value);
      if (typeof b[1] === 'string') { out.textContent = b[1]; note.textContent = r.note; return; }
      if (b[1] === 0) { out.textContent = 'No rise'; note.textContent = r.note; return; }
      if (b[1] === null) { out.textContent = 'No set amount'; note.textContent = r.note; return; }
      out.textContent = '+' + gbp(b[1]) + ' a month' + (p > 0 ? ': ' + gbp(p) + ' becomes ' + gbp(p + b[1]) : '');
      note.textContent = (p > 0 ? 'That’s ' + gbp(b[1] * 12) + ' more a year. ' : '') + r.note;
    };
    net.addEventListener('change', fill); band.addEventListener('change', run); pay.addEventListener('input', run); fill();
  }

  // Copy buttons
  Array.prototype.slice.call(document.querySelectorAll('[data-copy]')).forEach(function (b) {
    b.addEventListener('click', function () {
      var t = document.getElementById(b.getAttribute('data-copy')).textContent;
      if (navigator.clipboard) navigator.clipboard.writeText(t).then(function () { b.textContent = 'Copied'; });
    });
  });

  // WebMCP (draft standard): lets an assistant in the browser run the same comparison. Read-only.
  var mc = navigator.modelContext || document.modelContext;
  if (mc && typeof mc.registerTool === 'function') {
    try {
      mc.registerTool({
        name: 'compare_sim_only_deals',
        description: 'Compare UK SIM-only deals on lefttoit.com. Returns the cheapest matching deals with the price now, any April price rise in pounds, and the total over the next 12 months. Runs in the browser; nothing is sent to Left To It.',
        inputSchema: { type: 'object', properties: {
          need_gb: { type: 'number', description: 'Least data needed per month in GB (9999 = unlimited)' },
          current_monthly: { type: 'number', description: 'What the person pays now per month in pounds (optional)' },
          network: { type: 'string', enum: ['any', 'EE', 'O2', 'Three', 'Vodafone'] },
          contract: { type: 'string', enum: ['any', 'rolling', 'norise'], description: 'rolling = 30-day plans only; norise = no set price rises' },
          current_provider: { type: 'string', description: 'Who the person is with now, as they would say it (e.g. Vodafone, voda, Tesco, giff gaff). Optional.' },
          plan_type: { type: 'string', enum: ['contract', 'rolling', 'payg', 'phone'], description: 'Their current plan: contract, 30-day rolling, pay as you go, or paying off a phone. Optional.' },
          contract_end: { type: 'string', description: 'When their contract ends, YYYY-MM. Optional.' }
        } },
        execute: function (a) {
          var finish = function (items) {
            var it = a.current_provider && window.LTIPicker ? (LTIPicker.match(items, a.current_provider, 1)[0] || null) : null;
            var st = { need: String(a.need_gb || 0), type: a.plan_type || '', cur: a.current_provider ? (it ? it.id : 'unsure') : '', end: a.contract_end || '' };
            var cr = a.current_provider ? curRise(st, it) : null, ends = inContract(st, new Date());
          var c = { s: { now: a.current_monthly || '', need: String(a.need_gb || 0), net: a.network || 'any', term: a.contract || 'any', sort: 'cost' } };
          var rows = Checker.prototype.list.call(c).slice(0, 5).map(function (r) {
            return { provider: r.d.brand, network: r.d.network, data: dataText(r.d.data_gb), price_now: nowLine(r.d), after: futureLine(r.d), total_12_months: gbp(r.c), link: r.d.link, pays_us: !!r.d.paid };
          });
          var link = 'https://lefttoit.com/phone/#need=' + (a.need_gb || 0) + (a.current_monthly ? '&now=' + a.current_monthly : '');
          link += (it ? '&cur=' + it.id : '') + (a.plan_type ? '&type=' + a.plan_type : '') + (a.contract_end ? '&end=' + a.contract_end : '');
          return { content: [{ type: 'text', text: JSON.stringify({ checked: DATA.checked, current: a.current_provider ? { matched: it ? it.name : 'not matched', host_network: it ? it.group : null, april: cr ? cr.text : null, in_contract_until: ends } : undefined, deals: rows, open_on_lefttoit: link }) }] };
          };
          return fetch('/phone/networks.json').then(function (r) { return r.json(); }).then(function (j) { return finish(j.items); }, function () { return finish([]); });
        }
      });
    } catch (e) {}
  }
})();
