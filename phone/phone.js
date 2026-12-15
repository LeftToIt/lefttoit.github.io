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
  var SHORT = { 'Community Fibre Mobile': 'Community Fibre' };
  function termText(d) { return d.term_months === 1 ? '30-day plan' : d.term_months + '-month contract'; }

  // Every set April rise that falls inside the term: one for plans up to 12 months.
  // A rise dated after the 1st (EE: 31 March) is billed from the next month; its label keeps the real date.
  function riseSteps(d, start) {
    if (d.rise.type !== 'fixed') return [];
    var f = d.rise.from.split('-'), day = +f[2] || 1, y = +f[0], m = +f[1] - 1, out = [];
    var lbl = function (i) { return (day > 1 ? day + ' ' : '') + MON[+f[1] - 1] + ' ' + (+f[0] + i); };
    if (day > 1) { m++; if (m > 11) { m = 0; y++; } }
    do { out.push({ y: y + out.length, m: m, label: lbl(out.length) }); }
    while (d.term_months > 12 && (y + out.length - start.getFullYear()) * 12 + m - start.getMonth() < d.term_months);
    return out;
  }
  function upfrontText(d) { return /not shown/.test(d.upfront_note || '') ? 'upfront not shown' : '£' + (d.upfront || 0) + ' upfront'; }
  function shortNote(t) {   // list rows: same facts, fewer words, so every row fits its fixed slot
    return t.replace(/ \(needs a free Tesco Clubcard\)/, '').replace('frozen for the contract', 'frozen').replace('offer ends', 'ends')
      .replace(/(\d+GB) plan with an unlimited data boost for the (\d+) months; activate by ([^.]+)\. [Nn]o mid-contract price rises on .*/, 'Unlimited for $2 months (activate by $3). No mid-contract rises')
      .replace(/(\d+)GB plan with (\d+)GB of data for (£[\d.]+)/, '$2GB for $3');
  }
  function notes(d) {
    return [d.data_note, d.price_note, /not shown/.test(d.upfront_note || '') ? '' : d.upfront_note]
      .filter(Boolean).map(function (t) { return t.charAt(0).toUpperCase() + t.slice(1); }).join('. ');
  }

  // Price in month m (0 = this month), counting intro offers and set April rises.
  function priceIn(d, m, start) {
    var p = (d.intro_months && m < d.intro_months) ? d.intro_price : d.price;
    if (d.rise.type === 'fixed') {
      var when = new Date(start.getFullYear(), start.getMonth() + m, 1);
      riseSteps(d, start).forEach(function (r) { if (when >= new Date(r.y, r.m, 1)) p += d.rise.amount; });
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
    var rise = riseSteps(d, new Date()).map(function (r, i) { return gbp(d.price + d.rise.amount * (i + 1)) + (i ? '' : '/mo') + ' from ' + r.label; }).join(', ');
    if (d.intro_months) return 'then ' + gbp(d.price) + '/mo' + (rise ? ', ' + rise : '');
    if (rise) return rise;
    if (d.rise.type === 'variable') return 'No set rise; can change with notice';
    if (d.term_months === 1) return 'No set rise';
    return 'Fixed price';
  }

  // What the person's own plan does in April, from our checked rise table (DATA.rises). Never guesses a figure
  // for a network we have not read: amt is null then, and the words say where to look.
  function riseWhen(iso) { if (!iso) return 'April'; var p = iso.split('-'); return (+p[2] > 1 ? +p[2] + ' ' : '') + MON[+p[1] - 1] + ' ' + p[0]; }
  function niceDate(iso) { var p = iso.split('-'); return +p[2] + ' ' + MON[+p[1] - 1] + ' ' + p[0]; }
  function aprilYear(start) { return start.getMonth() >= 3 ? start.getFullYear() + 1 : start.getFullYear(); }
  function monthsFromApril(start) {
    var n = 0, ay = aprilYear(start);
    for (var m = 0; m < 12; m++) { var d = new Date(start.getFullYear(), start.getMonth() + m, 1); if (d >= new Date(ay, 3, 1)) n++; }
    return n;
  }
  function curRise(s, item) {
    var need = +s.need || 0, R = DATA.rises || {}, name = item ? item.name : 'your network';
    if (s.type === 'payg') return { amt: 0, text: 'Pay as you go has no April rise.' };
    if (s.type === 'rolling' && !(item && (item.rise === 'check' || (R[item.rise] && R[item.rise].rolling)))) return { amt: 0, text: '30-day plans have no set April rise.' };
    if (!item) return s.cur === 'unsure' ? { amt: 2.5, typical: true, text: 'Most big networks add £2.50 a month from April. We don’t know your network, so we’ve used that.' } : null;
    if (item.rise === 'none') return { amt: 0, text: name + ' has no set April rise.' };
    if (item.rise === 'check' || !R[item.rise]) return { amt: null, text: 'We haven’t checked ' + name + '’s April rise yet: your contract or price-rise letter has it.' };
    var r = R[item.rise], b = r.bands[0];
    if (item.rise === 'Three') b = need >= 100 || need >= 9999 ? r.bands[2] : need >= 5 ? r.bands[1] : r.bands[0];
    if (typeof b[1] === 'string') return { amt: null, text: r.note };
    if (b[1] === null) return { amt: null, text: name + ' has no set amount. ' + r.note };
    if (b[1] === 0) return { amt: 0, text: name + ' (' + b[0] + '): no rise. ' + r.note };
    return { amt: b[1], from: r.from, text: name + ' adds ' + gbp(b[1]) + ' a month from ' + riseWhen(r.from) + (s.type === 'phone' ? ' (airtime part)' : '') + '.' };
  }
  var OFCOM_SWITCH = 'https://www.ofcom.org.uk/phones-and-broadband/switching-provider/switching-mobile-phone-provider';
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

  var GBS = [0, 5, 10, 15, 20, 30, 50, 100, 9999];
  function gbText(g) { return g >= 9999 ? 'Unlimited' : g ? g + 'GB' : 'Any'; }
  // the provider button: glossy, "Go to X"; paid links get one quiet Ad beside them and the plain address for the shared sheet
  // Where our link can't open the deal itself, the line under the button says exactly what to pick (fresh-eyes fix, 13 Dec 2026).
  function pickText(d) {
    return 'the ' + gbText(d.data_gb) + ' ' + (d.term_months === 1 ? '30-day plan' : d.term_months + '-month contract') + ', ' +
      (d.intro_months ? gbp(d.intro_price) + ' a month for ' + d.intro_months + (d.intro_months === 1 ? ' month' : ' months') : gbp(d.price) + ' a month');
  }
  function pickShort(d) {
    return gbText(d.data_gb) + ', ' + (d.term_months === 1 ? '30-day' : d.term_months + ' months') + ', ' +
      (d.intro_months ? gbp(d.intro_price) + '/mo for ' + d.intro_months + (d.intro_months === 1 ? ' month' : ' months') : gbp(d.price) + '/mo');
  }
  function goBtn(d, cls) {
    var nm = SHORT[d.brand] || d.brand, lbl = d.deal_page ? 'Go to ' + d.brand + ': opens this deal' : 'Go to ' + d.brand + ': pick ' + pickText(d);
    var a = '<a class="btn' + (cls ? ' ' + cls : '') + (d.paid ? ' ad' : '') + '" href="' + esc(d.link) + '" rel="' + (d.paid ? 'sponsored noopener' : 'noopener noreferrer') + '" target="_blank" aria-label="' + esc(lbl) + '"' +
      (d.paid ? ' data-lti-name="' + esc(d.brand) + '"' + (d.plain ? ' data-lti-plain="' + esc(d.plain) + '"' : '') : '') + '>Go to ' + esc(nm) + '</a>';
    var sh = '<button type="button" class="lti-share" data-share-url="https://lefttoit.com/phone/" data-share-hash="need,net,term,sort,type" data-share-text="' +
      esc(d.brand + ' SIM-only: ' + pickShort(d) + '. Found on Left To It:') + '" aria-label="Share this ' + esc(d.brand) + ' deal"><span>Share</span></button>';
    return '<span class="gowrap"><span class="pgo">' + a + sh + (d.paid ? '<span class="adq">Ad</span>' : '<span class="adslot" aria-hidden="true"></span>') + '</span><span class="pick l1" aria-hidden="true" data-ui-free>' +
      (d.deal_page ? 'Opens this deal’s own page' : 'Then pick: ' + esc(pickShort(d))) + '</span></span>';
  }
  // Vodafone and Three refer-a-friend: a quiet Ad line beside their own deals; the Go button stays the plain provider link (13 Dec 2026)
  var REF = {Vodafone: ['https://aklam.io/ke1R4CuM', 'up to £50 each', 'you get up to £50 cash once Vodafone confirms your order; going direct gets you nothing extra. We get up to £50'], Three: ['https://aklam.io/qg8821fc', 'SIM only usually £20 each; we split up to £80 (in a shop or by phone, give code WXCJARUN)', 'you get about £20 on SIM only (we split up to £80, half each); going direct gets you nothing extra. We get the same']};
  function refLine(d) {
    var r = REF[d.brand]; if (!r) return '';
    return '<p class="refline l1"><span class="adq">Ad</span> New to ' + esc(d.brand) + '? <a href="' + r[0] + '" rel="sponsored noopener" target="_blank" data-lti-name="' + esc(d.brand) + ' referral" data-lti-gets="' + esc(r[2]) + '" data-lti-plain="' + esc(d.link) + '">Order through our referral link</a>: ' + esc(r[1]) + '. Same price. Or use the plain button.</p>';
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
    var gbr = this.$('.gbr'), payr = this.$('.payr');
    if (gbr) gbr.addEventListener('input', function () { self.s.need = String(GBS[+gbr.value]); self.update(); });
    if (payr) payr.addEventListener('input', function () { self.s.now = payr.value; if (nowIn) nowIn.value = payr.value; self.update(); });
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
      if (s.sort === 'monthly') return ((a.d.intro_months ? a.d.intro_price : a.d.price) - (b.d.intro_months ? b.d.intro_price : b.d.price)) || (a.c - b.c);
      return a.c - b.c;
    });
    return out;
  };
  // Live result bar (13 Dec 2026): while the form is on screen and the results are below it, the best deal and
  // the saving sit in a bar at the bottom of the screen, so every tap and slider move shows its effect at once.
  Checker.prototype.liveBar = function (r) {
    var self = this;
    if (!this.bar) {
      var b = this.bar = document.createElement('div');
      b.className = 'livebar'; b.setAttribute('data-ui-free', ''); b.hidden = true;
      b.innerHTML = '<div class="lbt"><span class="lb1"></span><span class="lb2"></span></div><button type="button" class="lbgo">See deals</button>';
      document.body.appendChild(b);
      b.querySelector('.lbgo').addEventListener('click', function () { var t = self.$('.results'); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
      var card = this.$('.card'), res = this.$('.results'), ticking = false;
      var check = function () {
        ticking = false;
        var c = card.getBoundingClientRect(), t = res.getBoundingClientRect(), vh = innerHeight;
        var show = c.bottom > 80 && c.top < vh - 80 && t.top > vh - 40;
        b.classList.toggle('on', show); b.hidden = false; b.setAttribute('aria-hidden', String(!show));
        b.querySelector('.lbgo').tabIndex = show ? 0 : -1;
      };
      var ask = function () { if (!ticking) { ticking = true; requestAnimationFrame(check); } };
      addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); this.barCheck = ask; ask();
    }
    var l1 = this.bar.querySelector('.lb1'), l2 = this.bar.querySelector('.lb2');
    var t1 = r ? r.name + ' · ' + r.price : 'No deals match', t2 = r ? r.save : 'Try less data or any network';
    if (l1.textContent !== t1 || l2.textContent !== t2) {
      l1.textContent = t1; l2.textContent = t2; this.bar.querySelector('.lbgo').textContent = r ? 'See ' + this.list().length + ' deals' : 'Change';
      this.bar.classList.remove('pop'); void this.bar.offsetWidth; this.bar.classList.add('pop');
    }
  };
  // The answer line under the heading (main page only): the visitor's own result first once they give their bill,
  // else the cheapest for the data they picked, of the N deals we check, dated (fresh-eyes fixes, 13 Dec 2026).
  Checker.prototype.answerLine = function (rows) {
    var el = this.root.hasAttribute('data-hash') && document.querySelector('p.answer.live'); if (!el) return;
    var s = this.s, d = this.cheapest, need = +s.need || 0, what = need >= 9999 ? ' unlimited' : need ? ' ' + need + 'GB+' : '';
    var kind = s.term === 'rolling' ? ' 30-day' : s.term === 'norise' ? ' fixed-price' : '', who = this.net0 ? this.net0.name + ' ' : 'You pay ';
    var h;
    if (!d) h = 'None of the ' + DEALS.length + ' deals we check fit: try less data or any network.';
    else if (this.own) h = esc(who) + gbp(this.now) + ' a month: ' + (this.save > 0 ? 'you’d save <b>' + gbp(this.save) + ' a year</b> with ' + esc(SHORT[d.brand] || d.brand) + ' ' + gbText(d.data_gb) + (this.riseIn ? ', price rise included.' : '.')
      : 'already a good price. Cheapest here: ' + esc(SHORT[d.brand] || d.brand) + ' ' + esc(nowLine(d)) + '.');
    else h = 'Cheapest' + what + kind + ' deal of the ' + DEALS.length + ' we check, ' + niceDate(DATA.checked) + ': <b>' + esc(SHORT[d.brand] || d.brand) + (need >= 9999 ? '' : ' ' + gbText(d.data_gb)) + ' ' + esc(nowLine(d)) + '</b>.';
    if (el.innerHTML !== h) el.innerHTML = h;
  };
  // Step 3, "Your switch plan": the saving, the PAC code, when to switch, and a reminder for when the new deal's price changes.
  Checker.prototype.planFill = function () {
    var sv = this.$('.p-save'), wh = this.$('.p-when'), d = this.cheapest, s = this.s, start = new Date();
    if (sv) sv.innerHTML = !d ? 'No deal fits yet: try less data or any network above.'
      : (this.save > 0 ? (this.own ? 'You’d save <b>' : 'Against a typical bill you’d save <b>') + gbp(this.save) + ' a year</b>' : 'Your price is already good') + ' with ' + esc(d.brand) + ' ' + gbText(d.data_gb) + ', ' + esc(nowLine(d)) + '.';
    var ends = inContract(s, start);
    if (wh) wh.innerHTML = ends ? 'Switch date: your contract ends in ' + esc(ends) + '. Order the new SIM that month and give them the code; leaving sooner costs an exit fee (text INFO to 85075 to see it).'
      : 'Order your new SIM and give them the code. Your number moves within one working day, and your old plan ends then.';
    var r = this.remindPlan(), n = this.$('.remindnote');
    if (n) n.textContent = r.note;
  };
  // What the reminder is for: the new deal's intro price ending, else the user's own contract end, else the new contract's end, else 30 days.
  Checker.prototype.remindPlan = function () {
    var d = this.cheapest, now = new Date(), s = this.s, nm = d ? (SHORT[d.brand] || d.brand) : '';
    var on = function (dt) { return dt.getDate() + ' ' + MON[dt.getMonth()] + ' ' + dt.getFullYear(); };
    var ends = inContract(s, now);
    if (ends) { var p = s.end.split('-'), e = new Date(+p[0], +p[1] - 2, 1); if (e > now) return { d: e, what: 'Phone contract ends next month: switch to a cheaper SIM', note: 'A reminder on ' + on(e) + ', a month before your contract ends.' }; }
    if (d && d.intro_months) {
      var i = new Date(now.getFullYear(), now.getMonth() + d.intro_months, now.getDate() - 7);
      return { d: i, what: nm + ' intro price ends soon: ' + gbp(d.intro_price) + ' becomes ' + gbp(d.price) + ' a month', note: 'A reminder on ' + on(i) + ', a week before ' + nm + '’s intro price ends.' };
    }
    if (d && d.term_months > 1) {
      var c = new Date(now.getFullYear(), now.getMonth() + d.term_months - 1, now.getDate());
      return { d: c, what: nm + ' contract ends next month: check SIM-only deals', note: 'A reminder on ' + on(c) + ', a month before a ' + d.term_months + '-month ' + nm + ' contract would end.' };
    }
    var t = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 30);
    return { d: t, what: 'Check SIM-only deals again', note: 'A reminder on ' + on(t) + ' to check prices again.' };
  };
  Checker.prototype.update = function () {
    var s = this.s, self = this;
    var band = function (g) { g = +g || 0; return g >= 9999 ? '9999' : g > 30 ? '100' : g > 5 ? '30' : '5'; };   // data tiles light up for the band the slider is in
    this.$$('[data-set]').forEach(function (b) { var k = b.getAttribute('data-set'), v = b.getAttribute('data-val'); b.setAttribute('aria-pressed', String(k === 'need' ? band(s.need) === v : s[k] === v)); });
    var gbr = this.$('.gbr'), gbv = this.$('.gbv'), payr = this.$('.payr');
    if (gbr) { var gi = 0; GBS.forEach(function (g, i) { if (+s.need >= g) gi = i; }); gbr.value = gi; gbr.style.setProperty('--p', gi / 8 * 100 + '%'); gbr.setAttribute('aria-valuetext', gbText(+s.need)); }
    if (gbv) gbv.textContent = gbText(+s.need);
    if (payr) { var pv = Math.min(60, Math.max(5, parseFloat(s.now) > 0 ? parseFloat(s.now) : 18)); if (document.activeElement !== payr) payr.value = pv; payr.style.setProperty('--p', (pv - 5) / 55 * 100 + '%'); payr.setAttribute('aria-valuetext', '£' + pv); }
    var rows = this.list();
    var cheapest = rows.slice().sort(function (a, b) { return a.c - b.c; })[0];
    // example until they fill it (13 Dec 2026): a typical UK SIM-only bill, Ofcom, Q2 2025 (report 26 Feb 2026)
    var TYPICAL = 18, own = parseFloat(s.now) > 0, now = own ? parseFloat(s.now) : TYPICAL;
    var crx = curRise(s, this.net0), cr0 = crx && crx.amt ? crx.amt * monthsFromApril(new Date()) : 0;
    // ONE yearly figure for what they pay now (fresh-eyes fix, 13 Dec 2026): the card, the bars, the chart line, the
    // answer line, the live bar and the switch plan all use yr and save, so they can never disagree.
    var yr = Math.round((now * 12 + (own ? cr0 : 0)) * 100) / 100, save = cheapest ? Math.round((yr - cheapest.c) * 100) / 100 : 0;
    this.yr = yr; this.save = save; this.own = own; this.now = now; this.cheapest = cheapest ? cheapest.d : null; this.riseIn = own && cr0 > 0;
    var best = this.$('.best');
    if (best) {
      var bar = function (label, w, val, cls) { return '<div' + (cls ? ' class="' + cls + '"' : '') + '><span>' + label + '</span><i style="width:' + w + '%"></i><b>' + val + '</b></div>'; };
      if (!cheapest) {
        best.innerHTML = '<div class="bmain"><span class="label">Best for you</span><div class="big"><span class="l1">No deals</span><span class="l1">match</span></div><p class="price">Try less data or any network.</p><p class="why"><span class="l1">Fewer filters show more deals.</span><span class="l1">&nbsp;</span></p><p class="why">&nbsp;</p></div>' +
          '<div class="bside"><div class="save soft">Nothing fits yet</div><div class="vs">' + bar(own ? 'You now' : 'Typical', 100, gbp(yr) + ' a year') + bar('This deal', 0, '–', 'us') + '</div><p class="curline">Pick less data, or any network, to see deals.</p></div>';
      } else {
        var start = new Date(), cr = curRise(s, this.net0), rise = cr && cr.amt ? cr.amt : 0;
        var d = cheapest.d;
        var ends = inContract(s, start);
        var ct = cr ? (cr.text.length <= 48 ? cr.text : cr.typical ? 'We’ve used the usual £2.50 April rise.' : (self.net0 ? self.net0.name + '’s April rise' : 'Your April rise') + ' is in your contract.') : '';
        var cur = (cr && own ? '<p class="curline"><b>You now:</b> ' + esc(ct) + (rise && monthsFromApril(start) ? ' So ' + gbp(now + rise) + '/mo, ' + gbp(yr) + ' a year.' : '') + '</p>' : cr ? '<p class="curline">' + esc(ct) + '</p>' : '<p class="curline">Pick your network above to see your April rise.</p>') +
          (ends ? '<p class="curnote">In contract until ' + esc(ends) + ': leaving early costs a fee (text INFO to 85075). Free to switch from then: text PAC to 65075 to keep your number, or STAC to 75075, both free. <a href="' + OFCOM_SWITCH + '" rel="noopener" target="_blank">How switching works (Ofcom)</a></p>' : '');
        this.yearNow = own ? yr : 0; this.host = this.net0 ? this.net0.group : '';
        // always what they pay (or the typical bill) against this deal: no unexplained "Highest" bar
        var top = Math.max(yr, cheapest.c) || 1;
        var bars = '<div class="vs">' + bar(own ? 'You now' : 'Typical', Math.max(4, Math.round(yr / top * 100)), gbp(yr) + ' a year') + bar('This deal', Math.max(4, Math.round(cheapest.c / top * 100)), gbp(cheapest.c), 'us') + '</div>';
        best.innerHTML = '<div class="bmain"><span class="label">Best for you</span><div class="big"><span class="l1">' + esc(SHORT[d.brand] || d.brand) + '</span><span class="l1">' + esc(dataText(d.data_gb).replace(' data', '')) + '</span></div>' +
          '<p class="price">' + esc(nowLine(d)) + ' <span class="future">' + esc(futureLine(d)) + '</span></p>' +
          '<p class="why"><span class="l1">' + esc(d.network) + ' network · ' + esc(termText(d)) + '</span><span class="l1">' + upfrontText(d) + (this.host && d.network === this.host ? '<span class="tag">' + (yr && cheapest.c < yr ? 'Same network, cheaper' : 'Same network') + '</span>' : '') + '</span></p>' + '<p class="why" data-ui-free>' + (notes(d) ? esc(notes(d)) : gbp(cheapest.c) + ' over 12 months, all in.') + '</p>' +
          goBtn(d) + refLine(d) + '<details class="more shareq"><summary>Copy this answer</summary><p class="quoteline" data-ui-free></p></details></div>' +
          '<div class="bside">' +
          '<div class="save' + (save > 0 ? '' : ' soft') + '"><span class="savel">' + (own ? 'You pay ' + gbp(now) + ' a month' : 'Typical bill ' + gbp(TYPICAL) + ' a month') + '</span>' +
            '<span class="savebig" data-ui-free>' + (save > 0 ? 'Save ' + gbp(save) + '<small> a year</small>' : 'Already a good price') + '</span>' +
            '<span class="saveto">' + (own ? (this.riseIn ? 'Your price rise included' : 'Over the next 12 months') : 'Type yours above for your saving') + '</span></div>' +
          bars + cur + '</div>';
      }
    }
    var rb = this.$('.rbars');
    if (rb) {
      var top = rows.slice().sort(function (a, b) { return a.c - b.c; }).slice(0, 5), yrRef = Math.round(yr);
      var max = Math.max(yrRef, top.length ? top[top.length - 1].c : 0) || 1;
      rb.innerHTML = '<span class="rref' + (yrRef / max < .5 ? ' rt' : '') + '" style="--w:' + (yrRef / max).toFixed(4) + '"><b>' + (own ? 'You now ' : 'Typical ') + gbp(yr) + '</b></span>' + [0, 1, 2, 3, 4].map(function (i) {
        var r = top[i]; if (!r) return '<div class="rb empty"><div class="rtrack"></div><span class="rn">&nbsp;</span></div>';
        var d = r.d, base = d.price * 12 + (d.upfront || 0), up = Math.max(0, r.c - base);
        var cls = i === 0 ? ' lo' : (i === top.length - 1 && top.length > 2 ? ' hi' : '');
        return '<div class="rb' + cls + '"><div class="rtrack"><i class="rfill" style="--w:' + Math.max(.06, r.c / max).toFixed(4) + '">' + (up > 0.5 ? '<i class="rrise" style="width:' + Math.max(8, up / r.c * 100) + '%" title="Price rise in the 12 months"></i>' : '') + '</i><b class="rv">' + gbp(Math.round(r.c)) + '</b></div>' +
          '<span class="rn">' + esc(SHORT[d.brand] || d.brand) + ' ' + esc(gbText(d.data_gb)) + (up > 0.5 ? ' · includes April rise' : '') + '</span></div>';
      }).join('');
      rb.setAttribute('aria-label', top.length ? '12-month cost, cheapest first: ' + top.map(function (r) { return (SHORT[r.d.brand] || r.d.brand) + ' ' + gbp(Math.round(r.c)); }).join(', ') + '. ' + (own ? 'You now ' : 'Typical bill ') + gbp(yr) + '.' : 'No deals match.');
    }
    this.liveBar(cheapest ? { name: (SHORT[cheapest.d.brand] || cheapest.d.brand) + ' ' + gbText(cheapest.d.data_gb), price: gbp(cheapest.d.intro_months ? cheapest.d.intro_price : cheapest.d.price) + '/mo' + (cheapest.d.intro_months ? ' at first' : ''),
      save: save > 0 ? 'Save ' + gbp(save) + ' a year' : 'Already a good price' } : null);
    this.answerLine(rows);
    this.planFill();
    var gob = this.$('button.go');
    if (gob) gob.textContent = rows.length ? 'Show ' + rows.length + (rows.length === 1 ? ' deal' : ' deals') + ' from ' + gbp(rows.reduce(function (m, r) { return Math.min(m, r.d.intro_months ? r.d.intro_price : r.d.price); }, 1e9)) : 'No deals: try less data';
    var count = this.$('.count');
    if (count) count.textContent = rows.length + (rows.length === 1 ? ' matching deal' : ' matching deals');
    var list = this.$('.list');
    if (list) {
      var lim = this.all ? rows.length : (+this.root.getAttribute('data-limit') || rows.length);
      list.innerHTML = rows.slice(0, lim).map(function (r) {
        var d = r.d, ad = !!d.paid;
        return '<div class="deal' + (r === cheapest ? ' top1' : '') + '"><div><div class="name l1">' + esc(d.brand) + ' <span class="data">' + esc(dataText(d.data_gb).replace(' data', '')) + '</span></div>' +
          '<div class="why">' + esc(d.network) + ' · ' + esc(termText(d)) + (self.host && d.network === self.host ? '<span class="tag">' + (self.yearNow && r.c < self.yearNow ? 'Same network, cheaper' : 'Same network') + '</span>' : '') + (notes(d) ? '<br>' + esc(shortNote(notes(d))) : '') + (/not shown/.test(d.upfront_note || '') ? '<br>Upfront not shown' : '') + '</div></div>' +
          '<div class="costcell"><div class="price">' + esc(nowLine(d)) + '</div><div class="future l1">' + esc(futureLine(d)) + '</div>' +
          '<div class="upfront l1">' + gbp(r.c) + ' over 12 months</div></div>' +
          '<div class="gocell">' + goBtn(d) + refLine(d) + '</div></div>';
      }).join('') + (this.all || rows.length >= lim || !rows.length ? '' : '<div class="deal fill" style="--fill:' + (lim - rows.length) + '"><p>' + (rows.length === 1 ? 'Only this deal fits.' : 'Only these ' + rows.length + ' deals fit.') + ' Pick less data or any network to see more.</p></div>') +
        (rows.length > lim ? '<button type="button" class="showall">Show all ' + rows.length + ' deals</button>' : (this.all ? '' : '<button type="button" class="showall ghost" tabindex="-1" aria-hidden="true">Show all</button>'));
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
    // ready-to-quote answer with this result's own link, so a person or assistant passing it on carries the link back (agent-link test, 13 Dec 2026)
    var q = this.$('.quoteline'), cd = this.cheapest;
    if (q && cd) {
      q.textContent = 'Cheapest SIM-only deal of the ' + DEALS.length + ' we check for these settings, ' + niceDate(DATA.checked) + ': ' + (SHORT[cd.brand] || cd.brand) + ' ' +
        dataText(cd.data_gb).replace(' data', '') + ', ' + nowLine(cd) + ' (' + cd.network + ' network, ' + termText(cd) + '). See it and switch: ' +
        'https://lefttoit.com' + location.pathname + location.hash + (REF[cd.brand] ? ' · New to ' + cd.brand + '? Our referral link (Ad): ' + REF[cd.brand][0] + ' (' + REF[cd.brand][1] + '; same price)' : '');
    }
  };
  function cap(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
  function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  var checkers = Array.prototype.slice.call(document.querySelectorAll('.checker')).map(function (el) { return new Checker(el); });
  // Situation shortcuts ("Monthly rolling", "Unlimited data"...) change only what they name: the network picked, what
  // you pay and your data stay as they are (fresh-eyes fix, 13 Dec 2026). Without JavaScript they are plain links.
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('.qs a[href^="#"]'); if (!a) return;
    var c = checkers.filter(function (x) { return x.root.hasAttribute('data-hash'); })[0]; if (!c) return;
    e.preventDefault();
    c.s.term = 'any'; c.s.net = 'any';   // a shortcut starts clean: a filter from the last shortcut never sticks (Gemini 13 Dec 04#8)
    a.getAttribute('href').slice(1).split('&').forEach(function (kv) { var i = kv.indexOf('='); if (i > 0) c.s[kv.slice(0, i)] = decodeURIComponent(kv.slice(i + 1)); });
    var w = c.$('[name=net]'); if (w) w.value = c.s.net;
    var o = c.$('details.opt'); if (o && c.s.term !== 'any') o.open = true;
    c.all = false; c.update();
    var r = c.$('.results'); if (r && r.scrollIntoView) r.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  window.addEventListener('hashchange', function () {
    checkers.forEach(function (c) { if (c.root.hasAttribute('data-hash')) { var h = readHash(); ['now', 'need', 'type', 'end'].forEach(function (k) { if (h[k]) c.s[k] = h[k]; }); c.s.net = h.net || 'any'; c.s.term = h.term || 'any'; c.s.sort = h.sort || 'cost'; if (c.picker && (h.cur || '') !== c.s.cur) { if (!h.cur) c.picker.clear(); else if (h.cur === 'unsure') c.picker.set(null, null, 'not-sure'); else c.picker.set(h.cur); } var e = c.$('[name=end]'); if (e) e.value = c.s.end; if (c.showMore) c.showMore(); var n = c.$('[name=now]'); if (n) n.value = c.s.now; var w = c.$('[name=net]'); if (w) w.value = c.s.net; c.update(); } });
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
      var two = function (a, c) { out.innerHTML = '<span class="l1">' + esc(a) + '</span><span class="l1">' + (c ? esc(c) : '&nbsp;') + '</span>'; };
      if (typeof b[1] === 'string') { two('Set per plan'); note.textContent = cap(b[1]) + '. ' + r.note; return; }
      if (b[1] === 0) { two('No rise'); note.textContent = r.note; return; }
      if (b[1] === null) { two('No set amount'); note.textContent = r.note; return; }
      two('+' + gbp(b[1]) + ' a month', p > 0 ? gbp(p) + ' becomes ' + gbp(p + b[1]) : '');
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
            var yr = a.current_monthly ? a.current_monthly * 12 + (cr && cr.amt ? cr.amt * monthsFromApril(new Date()) : 0) : 0;
            return { provider: r.d.brand, network: r.d.network, data: dataText(r.d.data_gb), price_now: nowLine(r.d), after: futureLine(r.d), total_12_months: gbp(r.c), saving_12_months: yr ? (yr > r.c ? gbp(Math.round((yr - r.c) * 100) / 100) : 'none') : undefined, notes: notes(r.d) || undefined, link: r.d.link, pays_us: !!r.d.paid };
          });
          var link = 'https://lefttoit.com/phone/#need=' + (a.need_gb || 0) + (a.current_monthly ? '&now=' + a.current_monthly : '');
          link += (a.network && a.network !== 'any' ? '&net=' + a.network : '') + (a.contract && a.contract !== 'any' ? '&term=' + a.contract : '');
          link += (it ? '&cur=' + it.id : '') + (a.plan_type ? '&type=' + a.plan_type : '') + (a.contract_end ? '&end=' + a.contract_end : '');
          return { content: [{ type: 'text', text: JSON.stringify({ checked: DATA.checked, current: a.current_provider ? { matched: it ? it.name : 'not matched', host_network: it ? it.group : null, april: cr ? cr.text : null, in_contract_until: ends } : undefined, deals: rows, open_on_lefttoit: link }) }] };
          };
          return fetch('/phone/networks.json').then(function (r) { return r.json(); }).then(function (j) { return finish(j.items); }, function () { return finish([]); });
        }
      });
    } catch (e) {}
  }
  // one-line slots: the full words stay readable on hover and to screen readers (UI-RULES B8)
  var titles = function () { [].forEach.call(document.querySelectorAll('.l1:not([title])'), function (e) { var t = e.textContent.trim(); if (t) e.title = t; }); };
  titles();
  try { new MutationObserver(titles).observe(document.body, { childList: true, subtree: true }); } catch (e) {}
  // Step 3: a calendar reminder made on the visitor's own device (same file format as the energy planner)
  function ymd(d) { return d.getFullYear() + ('0' + (d.getMonth() + 1)).slice(-2) + ('0' + d.getDate()).slice(-2); }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.remind'); if (!b) return;
    var sec = b.closest('.checker'), ck = checkers.filter(function (c) { return c.root === sec; })[0]; if (!ck) return;
    var r = ck.remindPlan(), d = ymd(r.d), nd = ymd(new Date(r.d.getFullYear(), r.d.getMonth(), r.d.getDate() + 1)), what = r.what;
    var ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Left To It//SIM-only checker//EN', 'CALSCALE:GREGORIAN', 'BEGIN:VEVENT',
      'UID:lefttoit-phone-' + d + '@lefttoit.com', 'DTSTAMP:' + ymd(new Date()) + 'T000000Z', 'DTSTART;VALUE=DATE:' + d, 'DTEND;VALUE=DATE:' + nd,
      'SUMMARY:' + what, 'DESCRIPTION:Check again: https://lefttoit.com/phone/ . To keep your number text PAC to 65075 (free).',
      'BEGIN:VALARM', 'TRIGGER:-P1D', 'ACTION:DISPLAY', 'DESCRIPTION:' + what, 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n') + '\r\n';
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })); a.download = 'sim-only-reminder.ics';
    document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  });
})();
