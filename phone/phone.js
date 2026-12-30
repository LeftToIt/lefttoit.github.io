/* Left To It SIM-only checker. Runs only in the visitor's browser: nothing typed is sent anywhere.
   Settings live after the # in the address, so they never reach a server. */
(function () {
  'use strict';
  document.documentElement.classList.add('js');
  var dataEl = document.getElementById('deals-data');
  if (!dataEl && !document.querySelector('.checker')) return;
  // Each part of the page says when it works. Until then phone.css keeps its controls off, and after 6 seconds shows a plain message instead.
  // One part that fails never stops the next (28 Dec 2026).
  function part(name, start) {
    try { start(); document.documentElement.classList.add(name + '-ready'); return true; } catch (e) { if (window.console) console.error(e); return false; }
  }
  var DATA = {};
  try { DATA = JSON.parse(dataEl.textContent) || {}; } catch (e) { if (window.console) console.error(e); }
  // What the page needs from its data files, checked before anything is marked ready (28 Dec 2026).
  function words(x) { return typeof x === 'string' && !!x.trim(); }
  function pounds(x) { return typeof x === 'number' && isFinite(x) && x >= 0; }
  // The sums below pick these networks' plans by position. sums: these need an amount. words: these need their extra line. last: the oldest plans, with no figure yet.
  var RISE_NEEDS = {
    EE: { sums: [0, 1, 2, 5, 6], words: [5], last: true, from: true },
    Vodafone: { sums: [0, 1, 2, 3], words: [1], last: true },
    Three: { sums: [0, 1, 2, 3, 4, 5], words: [6], last: true },
    O2: { sums: [0] },
    'iD Mobile': { sums: [0, 1] }
  };
  function goodRise(name, r) {
    var need = RISE_NEEDS[name] || { sums: [] };
    if (!r || !words(r.note) || !Array.isArray(r.bands) || !r.bands.length) return false;
    if (r.from === undefined ? need.from : !/^20\d\d-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(words(r.from) ? r.from : '')) return false;
    // each plan: a name, then pounds, null for no figure yet, or "set per plan", then up to two extra lines
    if (!r.bands.every(function (b) {
      return Array.isArray(b) && words(b[0]) && (b[1] === null || pounds(b[1]) || words(b[1]) && /^set per plan/i.test(b[1])) && b.slice(2).every(words);
    })) return false;
    var end = r.bands[r.bands.length - 1];
    return need.sums.every(function (i) { return r.bands[i] && pounds(r.bands[i][1]); }) &&
      (need.words || []).every(function (i) { return r.bands[i] && words(r.bands[i][2]); }) && (!need.last || end[1] === null && words(end[2]));
  }
  // A broken entry counts as a network we have not checked, never as a wrong sum.
  if (!DATA.rises || typeof DATA.rises !== 'object') DATA.rises = {};
  Object.keys(DATA.rises).forEach(function (k) { if (!goodRise(k, DATA.rises[k])) delete DATA.rises[k]; });
  // The list of networks: a broken network or plan is left out and the rest still work.
  function goodNetworks(list) {
    return (Array.isArray(list) ? list : []).filter(function (i) { return i && words(i.id) && words(i.name); }).map(function (i) {
      return Object.assign({}, i, { aliases: (Array.isArray(i.aliases) ? i.aliases : []).filter(words), children: (Array.isArray(i.children) ? i.children : []).filter(function (c) {
        var v = c && c.values; return v && words(c.id) && words(c.label) && pounds(v.need) && pounds(v.months) && (v.paid ? pounds(v.paid) : pounds(v.now));
      }) });
    });
  }
  var DEALS = DATA.deals;
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  function gbp(n) { return '£' + (Math.round(n * 100) % 100 ? n.toFixed(2) : String(Math.round(n))); }
  function dataText(gb) { return gb >= 9999 ? 'Unlimited data' : gb + 'GB data'; }
  // A typed price: "£20" and "25,50" are fine (a comma is the decimal point); a minus sign is refused.
  function money(t) {
    t = String(t || '');
    if (/[-\u2212]/.test(t)) return { v: '', bad: true };
    var v = t.replace(/,(?=\d{3}(\D|$))/g, '').replace(/,/g, '.').replace(/[^0-9.]/g, '');
    if (parseFloat(v) > 1000) return { v: '', bad: true, high: true };   // a slip such as 2500 for 25.00, and no sum can run to infinity
    return { v: v, bad: false };
  }
  var NO_MINUS = 'Enter a price of £0 or more, without a minus sign.';
  var TOO_HIGH = 'That looks too high. Enter a monthly price up to £1,000.';
  var SHORT = { 'Community Fibre Mobile': 'Community Fibre', 'Carphone Warehouse': 'Carphone', 'Mobiles.co.uk': 'Mobiles' };
  function nets(d) { return d.networks || [d.network]; }
  function netText(d) { var n = nets(d); return n.length ? n.join(' and ') + (n.length > 1 ? ' networks' : ' network') : 'host network not named'; }
  function soldBy(d) { return d.seller ? ' · sold by ' + d.seller : ''; }
  // A plan paid for once at the start: its whole cost is the first bill, so that bill leads everywhere and the monthly average never does (27 Dec 2026).
  function once(d) { return !d.price && !d.intro_months && d.upfront > 0; }
  function termText(d) { return d.term_months === 1 ? '30-day plan' : d.term_months + (once(d) ? '-month plan' : '-month contract'); }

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
  // Last day to order at this price, from the provider's own page: "Offer ends 27 Jan 2027". An ended offer is never shown, even on an old copy of the page.
  function endsText(d) {
    var m = /^(\d{4})-(\d\d)-(\d\d)/.exec(d.offer_ends || '');
    return m ? 'Offer ends ' + (+m[3]) + ' ' + ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][m[2] - 1] + ' ' + m[1] : '';
  }
  function ended(d) {
    var m = /^(\d{4})-(\d\d)-(\d\d)/.exec(d.offer_ends || '');
    return !!m && new Date() >= new Date(+m[1], m[2] - 1, +m[3] + 1);
  }
  function notes(d) {
    return [d.data_note, d.price_note, /not shown/.test(d.upfront_note || '') ? '' : d.upfront_note]
      .filter(Boolean).map(function (t) { return /^(iD |eSIM)/.test(t) ? t : t.charAt(0).toUpperCase() + t.slice(1); }).join('. ');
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
    return once(d) ? gbp(d.upfront) + ' at the start' : gbp(d.price) + '/mo';
  }
  function futureLine(d) {
    if (once(d)) return 'No monthly bills for those ' + d.term_months + ' months';
    var rise = riseSteps(d, new Date()).map(function (r, i) { return gbp(d.price + d.rise.amount * (i + 1)) + (i ? '' : '/mo') + ' from ' + r.label; }).join(', ');
    if (d.intro_months) return 'then ' + gbp(d.price) + '/mo' + (rise ? ', ' + rise : '') + (d.can_change ? '; can change with notice' : '');
    if (rise) return rise;
    if (d.rise.type === 'variable' || d.can_change) return 'No set rise; can change with notice';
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
  // A 1 March rise is billed for one more of the next 12 months than an April one.
  function riseMonths(c) { return monthsFromApril(new Date()) + (c.march ? 1 : 0); }
  function curRise(s, item) {
    if (s.paid) return null;   // they already paid: what they pay later is a new plan, so the old one's rise is never added
    var need = +s.need || 0, R = DATA.rises || {}, name = item ? item.name : 'your network';
    if (s.type === 'payg') return { amt: 0, text: 'Pay as you go has no April rise.' };
    if (s.type === 'rolling' && item && ['Vodafone', 'Three', 'Tesco Mobile'].indexOf(item.rise) !== -1) return { amt: null, text: 'We haven’t confirmed whether ' + name + ' 30-day plans rise in April: check your price-rise letter.' };
    if (s.type === 'rolling' && !(item && (item.rise === 'EE' || item.rise === 'O2' || item.rise === 'check' || (item.rise !== 'none' && !R[item.rise]) || (R[item.rise] && R[item.rise].rolling)))) return { amt: 0, text: '30-day plans have no set April rise.' };
    if (!item) return s.cur === 'unsure' ? { amt: 2.5, typical: true, text: 'Most big networks add £2.50 a month from April. We don’t know your network, so we’ve used that.' } : null;
    if (item.rise === 'none') return { amt: 0, text: name + ' has no set April rise.' };
    if (item.rise === 'check' || !R[item.rise]) return { amt: null, text: 'We haven’t checked ' + name + '’s April rise yet: your contract or price-rise letter has it.' };
    var r = R[item.rise], b = r.bands[0], guess = false;
    if (item.rise === 'Three') {
      // Bands 0-2: from 9 Nov 2025 (or older and out of contract). Bands 3-5: 8 Sep 2024 to 8 Nov 2025. Each by data size.
      if (s.joined === 'oldin') return { amt: null, old: true, text: r.bands[6][2] };
      guess = !s.joined;   // not told: use the lower set amount, so a saving is never overstated by it
      b = r.bands[(need >= 100 ? 2 : need >= 5 ? 1 : 0) + (s.joined === 'new' || s.joined === 'oldout' ? 0 : 3)];
    }
    if (item.rise === 'EE') {
      // Minimum term over by 1 March, or a 30-day plan: EE's latest amounts, a month earlier (bands 5 and 6; its price-change-explained page, 23 Dec 2026).
      var yr = r.from.slice(0, 4), over = s.type === 'rolling' || s.joined === 'oldout' || (s.joined === 'mid' && (s.type === 'contract' || s.type === 'phone') && /^\d{4}-\d{2}$/.test(s.end) && s.end < yr + '-03');
      if (over) return { amt: r.bands[5][1], march: true, from: yr + '-03-01', text: 'EE adds ' + gbp(r.bands[5][1]) + ' a month from 1 Mar ' + yr + (s.type === 'rolling' ? ' to 30-day plans.' : ', its latest amount, as your minimum term is over.') + (s.type === 'phone' ? ' If your phone and airtime are one handset plan, it’s ' + gbp(r.bands[6][1]) + '.' : '') + (s.joined === 'oldout' ? ' ' + r.bands[5][2].split('. ').slice(1).join('. ') : '') };
    }
    if (item.rise === 'EE' || item.rise === 'Vodafone') {
      // Bands 0 and 1: newer and earlier airtime plans. The last band: before the pounds figures began.
      if (s.joined === 'oldin') return { amt: null, old: true, text: r.bands[r.bands.length - 1][2] };
      guess = !s.joined; b = r.bands[s.joined === 'new' ? 0 : 1];
      var when = ' a month from ' + (item.rise === 'EE' ? '31 Mar 2027' + (s.joined === 'new' ? ' (1 Mar once your minimum term has ended)' : '') : '1 Apr 2027') + '.' + (item.rise === 'EE' && s.joined === 'mid' && !/^\d{4}-\d{2}$/.test(s.end) ? ' Minimum term over by 1 March? It’s ' + gbp(r.bands[5][1]) + '.' : '');
      if (item.rise === 'EE' && s.type === 'phone') return { amt: b[1], guess: guess, from: r.from, text: 'EE adds ' + gbp(b[1]) + when + ' If your phone and airtime are one handset plan from 10 Sep 2024 or later, it’s ' + gbp(r.bands[2][1]) + '.' };
      return { amt: b[1], guess: guess, from: r.from, text: name + ' adds ' + gbp(b[1]) + when + (item.rise === 'Vodafone' ? ' Basics plans: ' + gbp(r.bands[s.joined === 'new' ? 2 : 3][1]) + '.' + (s.joined === 'mid' ? ' ' + b[2] : '') : '') };
    }
    if (item.rise === 'iD Mobile') {
      if (s.type !== 'phone') return { amt: 0, text: 'iD Mobile SIM-only plans have no set April rise.' };
      return { amt: r.bands[1][1], from: r.from, text: 'iD Mobile adds ' + gbp(r.bands[1][1]) + ' a month to phone contracts from 15 Jan 2025, or ' + gbp(r.bands[0][1]) + ' from 11 Mar 2026. We’ve used ' + gbp(r.bands[1][1]) + '.' };
    }
    if (typeof b[1] === 'string') return { amt: null, text: r.note };
    if (b[1] === null) return { amt: null, text: name + ' has no set amount. ' + r.note };
    if (b[1] === 0) return { amt: 0, text: name + ' (' + b[0] + '): no rise. ' + r.note };
    return { amt: b[1], guess: guess, from: r.from, text: name + ' adds ' + gbp(b[1]) + ' a month from ' + riseWhen(r.from) + (item.rise === 'O2' && s.type === 'rolling' ? '. Its page gives no exception for 30-day plans' : '') + (s.type === 'phone' ? ' (airtime part)' : '') + '.' };
  }
  var OFCOM_SWITCH = 'https://www.ofcom.org.uk/phones-and-broadband/switching-provider/switching-mobile-phone-provider';
  function inContract(s, start) {
    if (!(s.type === 'contract' || s.type === 'phone') || !/^\d{4}-\d{2}$/.test(s.end)) return null;
    var p = s.end.split('-'), end = new Date(+p[0], +p[1] - 1, 1);
    return end > new Date(start.getFullYear(), start.getMonth(), 1) ? MON[+p[1] - 1] + ' ' + p[0] : null;
  }

  function readHash(hash) {
    var s = {};
    (hash === undefined ? location.hash : hash).replace(/^#/, '').split('&').forEach(function (kv) {
      var i = kv.indexOf('='); if (i > 0) { try { s[decodeURIComponent(kv.slice(0, i))] = decodeURIComponent(kv.slice(i + 1)); } catch (_) {} }
    });
    return s;
  }

  // What they paid at the start for a plan that has not ended: the amount, or 'yes' when an assistant only knows that they paid.
  function paidIn(h) { return h.paid === 'yes' ? 'yes' : h.paid > 0 ? h.paid : ''; }

  var GBS = [0, 5, 10, 15, 20, 30, 50, 100, 9999];
  function gbText(g) { return g >= 9999 ? 'Unlimited' : g ? g + 'GB' : 'Any'; }
  // the provider button: glossy, "Go to X"; paid links get one quiet Ad beside them and the plain address for the shared sheet
  // Where our link can't open the deal itself, the line under the button says exactly what to pick (fresh-eyes fix, 13 Dec 2026).
  function pickText(d) {
    var now = /is giving (\d+)GB for now/.exec(d.data_note || '');   // their page shows today's extra data, so that's the plan to look for; we still count the usual amount
    return 'the ' + (now ? now[1] + 'GB' : gbText(d.data_gb)) + ' ' + (d.term_months === 1 ? '30-day plan' : d.term_months + (!d.price && d.upfront ? '-month plan' : '-month contract')) + ', ' +
      (d.intro_months ? gbp(d.intro_price) + ' a month for ' + d.intro_months + (d.intro_months === 1 ? ' month' : ' months') : !d.price && d.upfront ? gbp(d.upfront) + ' in one payment' : gbp(d.price) + ' a month');
  }
  function pickShort(d) {
    return gbText(d.data_gb) + ', ' + (d.term_months === 1 ? '30-day' : d.term_months + ' months') + ', ' +
      (d.intro_months ? gbp(d.intro_price) + '/mo for ' + d.intro_months + (d.intro_months === 1 ? ' month' : ' months') : once(d) ? gbp(d.upfront) + ' once' : gbp(d.price) + '/mo');
  }
  function goBtn(d, cls) {
    var who = d.seller || d.brand, nm = SHORT[who] || who, lbl = d.deal_page ? 'Go to ' + who + ': opens this deal' : 'Go to ' + who + ': pick ' + (d.seller ? d.brand + ', ' : '') + pickText(d);
    var a = '<a class="btn' + (cls ? ' ' + cls : '') + (d.paid ? ' ad' : '') + '" href="' + esc(d.link) + '" rel="' + (d.paid ? 'sponsored noopener' : 'noopener noreferrer') + '" target="_blank" aria-label="' + esc(lbl) + '"' +
      (d.paid ? ' data-lti-name="' + esc(d.brand) + '"' + (d.plain ? ' data-lti-plain="' + esc(d.plain) + '"' : '') + (d.gets ? ' data-lti-gets="' + esc(d.gets) + '"' : '') : '') + '>Go to ' + esc(nm) + '</a>';
    var sh = '<button type="button" class="lti-share" data-share-url="https://lefttoit.com/phone/" data-share-hash="need,net,term,norise,intro,esim,roaming,cashback,type" data-share-text="' +
      esc(d.brand + (d.seller ? ' from ' + d.seller : '') + ' SIM-only: ' + pickShort(d) + '. Found on Left To It:') + '" aria-label="Share this ' + esc(d.brand) + ' deal"><span>Share</span></button>';
    return '<span class="gowrap"><span class="pgo">' + a + sh + (d.paid ? '<span class="adq">Ad</span>' : '<span class="adslot" aria-hidden="true"></span>') + '</span>' +
      (d.paid && d.plain ? '<a class="lti-direct" style="margin-left:0" href="' + esc(d.plain) + '" rel="noopener noreferrer" target="_blank">or go to ' + esc(nm) + ' directly</a>' : '') + '</span>';
  }
  // Vodafone and Three refer-a-friend: a quiet Ad line beside their own deals; the Go button stays the plain provider link (13 Dec 2026)
  var REF = {Vodafone: ['https://aklam.io/ke1R4CuM', '£20 on a SIM-only plan, £40 on a phone, £50 on broadband', 'you get £20 on a SIM-only plan, £40 on a phone, £50 on broadband, once Vodafone confirms your order; going direct gets you nothing extra. We get a reward too'], Three: ['https://aklam.io/qg8821fc', '£20 on a 12 or 24-month SIM, £40 on a phone or broadband (in a shop or by phone, give code WXCJARUN)', 'you get £20 on a 12 or 24-month SIM, £40 on a phone or broadband; going direct gets you nothing extra. We get a reward too']};
  function refLine(d) {
    var r = REF[d.brand]; if (!r || d.seller) return '';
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
      term: normalizeTerm(h.term || preset.term),
      norise: (h.term || preset.term) === 'norise' || h.norise === '1',
      intro: h.intro === '1', esim: h.esim === '1', roaming: h.roaming === '1', cashback: h.cashback === '1',
      cur: h.cur || '', paid: paidIn(h), type: h.type || '', end: h.end || '', joined: h.joined || ''
    };
    this.preset = preset;
    this.net0 = null;   // the picked network item (from /phone/networks.json via the shared picker)
    var who = root.querySelector('.who'), whoMore = root.querySelector('.who-more'), endRow = root.querySelector('.endrow'), joinRows = [].slice.call(root.querySelectorAll('.joinrow')), endIn = root.querySelector('[name=end]');
    var showMore = function () {
      if (whoMore) whoMore.hidden = !self.s.cur;
      if (endRow) endRow.hidden = !(self.s.type === 'contract' || self.s.type === 'phone');
      joinRows.forEach(function (j) { j.hidden = !(!self.s.paid && self.s.cur === j.getAttribute('data-net') && self.s.type !== 'payg' && self.s.type !== 'rolling'); });
    };
    if (endIn) { endIn.value = this.s.end; endIn.addEventListener('change', function () { self.s.end = endIn.value; self.update(); }); }
    if (who && root.hasAttribute('data-hash')) {
      var showPicker = function (items) { self.picker = LTIPicker.mount(who, {
        items: items, label: 'Who are you with now?', topTiles: ['ee', 'o2', 'vodafone', 'three', 'giffgaff', 'tesco', 'sky', 'voxi'],
        notSure: 'Not sure', childLabel: 'Which plan are you on?', childOther: 'Something else: I’ll type my price and data',
        initial: self.s.cur ? (self.s.cur === 'unsure' ? { notSure: true } : { id: self.s.cur }) : null,
        onPick: function (item, child, how) {
          if (how !== 'initial') self.s.paid = '';
          if (how === 'clear') { self.s.cur = ''; self.net0 = null; }
          else if (how === 'child' && child) {
            self.s.paid = child.values.paid ? String(child.values.paid) : ''; if (self.s.paid) self.s.type = 'contract';   // paid for at the start: nothing monthly to save on, so no saving is claimed
            self.s.now = self.s.paid ? '' : String(child.values.now); self.s.need = String(child.values.need);
            if (!self.s.type) self.s.type = child.values.months > 1 ? 'contract' : 'rolling';
            var ni = self.$('[name=now]'); if (ni) ni.value = self.s.now;
          } else if (how === 'child-other') { var n2 = self.$('[name=now]'); if (n2) n2.focus(); }
          else if (how !== 'child') {
            var was = self.s.cur; self.s.cur = item ? item.id : 'unsure'; self.net0 = item;
            if (was && was !== self.s.cur) self.s.joined = '';   // each network has its own dates
          }
          showMore(); self.update();
        }
      }); };
      var noList = function () { who.innerHTML = '<p>The list of networks did not load. You can still type what you pay.</p>'; };
      var ask = new XMLHttpRequest(); ask.open('GET', '/phone/networks.json');
      ask.timeout = 8000;
      ask.onload = function () {
        try {
          var items = ask.status >= 200 && ask.status < 300 ? goodNetworks(JSON.parse(ask.responseText).items) : [];
          if (!items.length) throw new Error('no networks');
          showPicker(items);
        } catch (e) { noList(); }
      };
      ask.onerror = ask.ontimeout = ask.onabort = noList;
      if (window.LTIPicker) ask.send(); else noList();
    }
    showMore();
    this.showMore = showMore;
    this.$ = function (sel) { return root.querySelector(sel); };
    this.$$ = function (sel) { return Array.prototype.slice.call(root.querySelectorAll(sel)); };
    var nowIn = this.$('[name=now]');
    if (nowIn) {
      var bad = document.createElement('p');
      bad.className = 'hint nowbad'; bad.setAttribute('role', 'alert'); bad.hidden = true; bad.textContent = NO_MINUS;
      nowIn.parentNode.insertBefore(bad, nowIn.nextSibling);
      this.readNow = function (text) { var m = money(text); self.s.now = m.v; bad.textContent = m.high ? TOO_HIGH : NO_MINUS; bad.hidden = !m.bad; };
      nowIn.value = this.s.now; this.readNow(this.s.now);
      nowIn.addEventListener('input', function () { self.readNow(nowIn.value); self.update(); });
    }
    var netIn = this.$('[name=net]');
    if (netIn) { netIn.value = this.s.net; netIn.addEventListener('change', function () { self.s.net = netIn.value; self.update(); }); }
    this.$$('[data-set]').forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.getAttribute('data-set'), v = b.getAttribute('data-val');
        self.s[k] = v; if (k === 'need' && inputNeed) inputNeed.value = ''; if (self.showMore) self.showMore(); self.update();
      });
    });
    var gbr = this.$('.gbr'), payr = this.$('.payr');
    if (gbr) gbr.addEventListener('input', function () { self.s.need = String(GBS[+gbr.value]); self.update(); });
    if (payr) payr.addEventListener('input', function () { self.s.now = payr.value; if (nowIn) nowIn.value = payr.value; self.update(); });
    var inputNeed = this.$('[name=need_custom]');
    if (inputNeed) {
      inputNeed.value = GBS.indexOf(+this.s.need) === -1 ? this.s.need : '';
      inputNeed.addEventListener('input', function () { if (inputNeed.value !== '' && inputNeed.validity.valid) { self.s.need = inputNeed.value; self.update(); } });
    }
    this.$$('[data-filter]').forEach(function (input) {
      input.addEventListener('change', function () { self.s[input.dataset.filter] = input.checked; self.update(); });
    });
    var optBox = this.$('details.opt');
    if (optBox && root.hasAttribute('data-hash') && (this.s.net !== 'any' || this.s.norise || this.s.esim || this.s.roaming || this.s.intro)) optBox.open = true;
    var form = this.$('form');
    if (form) form.addEventListener('submit', function (e) { e.preventDefault(); self.update(); var r = self.$('.results'); if (r && r.scrollIntoView) r.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
    this.update();
  }
  function normalizeTerm(term) {
    return ['12', '24', 'any'].indexOf(String(term)) !== -1 ? String(term) : 'rolling';
  }
  function amount(p) { return gbp(p / 100); }
  function scope(d) { return d.term_months < d.summary.months ? 'over ' + d.summary.months + ' months if the price stays the same' : 'over the ' + d.term_months + '-month contract'; }
  // Every total covers the same months: 24 if someone picks 24, otherwise 12 (27 Dec 2026).
  function longest(s) { return s.term === 'rolling' ? 1 : s.term === 'any' ? 24 : +s.term; }
  var over24={};
  function sameMonths(d,s) {   // a shorter plan, costed over 24 months so it can be set against a 24-month one
    if (s.term !== '24' || !d.summary24) return d;
    return over24[d.id] || (over24[d.id]=Object.assign({},d,{summary:d.summary24}));
  }
  function displayPrice(d) {
    var p = d.summary;
    return amount(p.average_pence) + '/month' + (d.term_months === 1 && p.bills.length === 1 && p.upfront_pence === 0 ? '' : ' average');
  }
  function bills(d) {
    if (once(d)) return amount(d.summary.upfront_pence) + ' at the start, then no monthly bills for ' + d.term_months + ' months';
    return d.summary.bills.map(function (b) {
      return (b.from_month === b.through_month ? 'Month ' + b.from_month : 'Months ' + b.from_month + '–' + b.through_month) + ': ' + amount(b.monthly_pence) + '/month';
    }).join(' · ');
  }
  function score(d, s, reward) {
    var p = d.summary;
    return (s.term === 'any' ? p.first_year_pence : p.total_pence) - (reward ? p.cashback_pence : 0);
  }
  function shortlist(s,reward) {
    return DEALS.filter(function (d) {
      if (ended(d)) return false;
      if ((d.ongoing_data_gb == null ? d.data_gb : d.ongoing_data_gb) < (+s.need || 0)) return false;
      if (s.net && s.net !== 'any' && nets(d).indexOf(s.net) === -1) return false;
      if (d.term_months > longest(s)) return false;   // a shorter plan counts too: you can leave sooner
      if (s.norise && d.rise.type !== 'none') return false;
      if (s.intro && !d.intro_months || s.esim && !d.esim || s.roaming && !d.eu_roaming) return false;
      if (reward) return s.term !== 'any' && d.summary.cashback_pence > 0;
      return !d.cashback || d.cashback.kind !== 'redemption';
    }).map(function (d) { return sameMonths(d,s); }).sort(function (a,b) { return score(a,s,reward)-score(b,s,reward) || a.term_months-b.term_months || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0); });
  }
  function settingsHash(s) {
    var parts=[];
    ['need','now','net','term','cur','paid','type','end','joined','norise','intro','esim','roaming','cashback'].forEach(function (k) {
      if (s[k] && !(k === 'net' && s[k] === 'any') && !(k === 'term' && s[k] === 'rolling')) parts.push(k + '=' + encodeURIComponent(s[k] === true ? '1' : s[k]));
    });
    return parts.length ? '#' + parts.join('&') : '';
  }
  // What to compare: the cheapest plan from each of up to three providers. If fewer than three fit, the closest others fill up, each saying how it differs.
  function nearWhy(d,s) {
    var gb=d.ongoing_data_gb == null ? d.data_gb : d.ongoing_data_gb, need=+s.need || 0, w=[];
    if (d.term_months > longest(s)) w.push(termText(d) + ', not ' + (s.term === 'rolling' ? '30-day' : s.term + ' months'));
    if (gb < need) w.push(gb + 'GB, ' + (need - gb) + 'GB less than you asked for');
    return w.join(' and ');
  }
  // Cashback deals that end up cheaper than the best match: one that is sent to you, and one you have to claim if that saves more again.
  // Money you have to claim, or a cheque you have to bank, is left out unless the visitor turns it on (27 Dec 2026).
  // Only cashback marked as paid straight to a bank account or off the bill counts as automatic. Anything unmarked stays off.
  function handsFree(c) { return !!c && c.kind === 'automatic' && (c.paid_by === 'bank' || c.paid_by === 'bill'); }
  function cashOn(d,s) { return !!d.cashback && d.summary.cashback_pence > 0 && (!!s.cashback || handsFree(d.cashback)); }
  // A cheque is not money in hand: say it comes later, and that the shop gives no clear date (Dot, 27 Dec 2026).
  function chequeLater(c,back) { return back + ' cheque later' + (c.timing === 'unclear' ? ', date unclear' : ''); }
  function byCheque(c) { return handsFree(c) ? ', paid automatically' : ' by cheque'; }
  function afterCash(d) { return d.summary.total_pence-d.summary.cashback_pence; }
  function cashDeals(s,d) {
    if (s.term === 'any') return [];
    var all=shortlist(s,true).filter(function (x) { return cashOn(x,s); }).sort(function (a,b) { return afterCash(a)-afterCash(b) || b.data_gb-a.data_gb; }), low=d ? d.summary.total_pence-(cashOn(d,s) ? d.summary.cashback_pence : 0) : Infinity;
    var sent=all.filter(function (x) { return x.cashback.kind === 'automatic' && afterCash(x) < low; })[0];
    var claim=all.filter(function (x) { return x.cashback.kind === 'redemption' && afterCash(x) < (sent ? afterCash(sent) : low); })[0];
    return [sent,claim].filter(Boolean);
  }
  function choices(s) {
    var all=shortlist(s,false), seen={}, first=function (d) { if (seen[d.brand]) return false; seen[d.brand]=1; return true; };
    var top=all.filter(first).slice(0,3), near=[], ids=function (d) { return d.id; }, own=null;
    // The cheapest goes first, whatever its length. The best contract of the length they picked always shows too.
    if ((s.term === '12' || s.term === '24') && top.length) {
      own=all.filter(function (d) { return d.term_months === +s.term; })[0] || null;
      if (own && top.indexOf(own) === -1) top=top.slice(0,2).concat(own);
    }
    if (top.length < 3) {
      seen={}; top.forEach(function (d) { seen[d.brand]=1; });
      var other=function (k,v) { var t={}; Object.keys(s).forEach(function (x) { t[x]=s[x]; }); t[k]=v; return t; };
      var less=+s.need < 9999 ? shortlist(other('need',Math.ceil(+s.need * 0.8)),false) : [];   // at most a fifth less data, same contract length
      var terms=s.term === 'any' ? [] : shortlist(other('term','any'),false).sort(function (a,b) { return a.summary.average_pence-b.summary.average_pence; });
      var had=all.map(ids);
      near=less.concat(terms).filter(function (d) { return had.indexOf(d.id) === -1; }).filter(first).slice(0,3-top.length);
    }
    return {all:all, top:top, own:own, near:near, cash:cashDeals(s,top[0]), rest:all.filter(function (d) { return top.indexOf(d) === -1; })};
  }
  // A card lists the bills month by month, so it leaves out the words that would only say the same prices again.
  function rowPrice(d) {
    if (d.summary.bills.length < 2) return futureLine(d);
    return bills(d) + (d.rise.type === 'fixed' ? '. Includes the set April rise' : d.can_change ? '. Can change with notice' : '');
  }
  function rowNotes(d) { return cap(notes(d).replace(/^(£[\d.]+ a month for the first|Half price for the first) (\d+ )?months?,? \(?then £[\d.]+( a month)?\)?[;.]? ?/,'')); }
  function cashNote(d,s) {   // on a deal ranked by its full bills
    var c=d.cashback; if (!c || c.kind !== 'automatic' || !d.summary.cashback_pence) return '';
    return cashOn(d,s) ? '<p>The ' + amount(d.summary.cashback_pence) + ' cashback is not taken off the price above.</p>' + cashTerms(c) : '<p>It also comes with ' + amount(d.summary.cashback_pence) + ' cashback by cheque. We don’t count that.</p>';
  }
  function cashTerms(c) {
    var when=c.kind !== 'automatic' || /payment date clear/.test(c.how) ? '' : c.timing === 'unclear' ? ' The shop’s pages don’t make the payment date clear.' : c.within_days ? ' Sent within ' + c.within_days + ' days.' : '';
    return '<p>' + esc(c.how) + when + ' <a href="' + esc(c.terms_url) + '" rel="noopener noreferrer" target="_blank">Cashback terms</a></p>';
  }
  function upfrontToo(d) { return d.summary.upfront_pence ? '. Includes ' + amount(d.summary.upfront_pence) + ' to pay at the start' : ''; }
  // Every card shows four things: the deal, the price, one line on what you commit to, and the button (27 Dec 2026: no wall of text).
  // Anything that changes what you really pay, or who can have it, stays in sight. The rest folds under "Details".
  function cardPrice(d) { return once(d) ? amount(d.summary.upfront_pence) + ' paid at the start' : amount(d.summary.average_pence) + ' a month' + (d.summary.bills.length === 1 && !d.summary.upfront_pence ? '' : ' average'); }
  function steps(d) {
    var b=d.summary.bills; if (b.length < 2) return '';
    return b.map(function (x,i) { var n=x.through_month-x.from_month+1; return (i ? 'then ' : '') + amount(x.monthly_pence) + (i === b.length-1 ? '' : n > 1 ? ' for ' + n + ' months' : i ? ' for a month' : ' the first month'); }).join(', ');
  }
  function mustKnow(d,s) {
    var n=d.price_note || '', c=d.cashback;
    return [steps(d), once(d) ? 'If you leave early, it may cost you money' : d.summary.upfront_pence ? amount(d.summary.upfront_pence) + ' to pay at the start' : '', /new customers only/i.test(n) ? 'New customers only' : '', /needs a free Tesco Clubcard/i.test(n) ? 'Needs a free Clubcard' : '', (n.match(/Needs a [\w ]+ account/) || [''])[0], /eSIM only/.test(n) ? 'eSIM only' : '',
      d.term_months > 1 && (d.can_change || d.rise.type === 'variable') ? 'Price can change' : '', c && c.kind === 'automatic' && cashOn(d,s) ? (handsFree(c) ? 'Then ' + amount(d.summary.cashback_pence) + ' cashback' + byCheque(c) : chequeLater(c,amount(d.summary.cashback_pence) + ' cashback')) : ''].filter(Boolean).join(' · ');
  }
  function card(d,o) {
    return '<' + o.tag + ' class="card simwinner' + (o.other ? ' simother' : '') + '">' + (o.label ? '<span class="label' + (o.other ? ' simnear' : '') + '">' + esc(o.label) + '</span>' : '') +
      '<h3>' + esc(d.brand + ' · ' + gbText(d.data_gb)) + '</h3><p class="simprice">' + esc(o.price) + '</p><p class="simline">' + esc(o.line) + '</p>' +
      (o.key ? '<p class="simkey">' + esc(o.key) + '</p>' : '') + standout(d) + goBtn(d) +
      '<details class="more simd"><summary>Details</summary>' + o.more + '<p>' + esc(cap(netText(d))) + (d.seller ? '. Sold by ' + esc(d.seller) : '') + '.</p>' + (endsText(d) ? '<p>' + esc(endsText(d)) + '.</p>' : '') +
      (rowNotes(d) ? '<p>' + esc(rowNotes(d)) + '.</p>' : '') + (d.deal_page ? '' : '<p>On their page, pick ' + esc(pickText(d) + (o.cash ? ', ' + amount(d.summary.cashback_pence) + ' cashback' : '')) + '.</p>') + refLine(d) + '</details></' + o.tag + '>';
  }
  // One small line when a cashback site is paying unusually well on this exact deal (the owner's yes, 27 Dec 2026).
  // It never changes a price or the order, and hides itself after its last day, UK time. The list is standouts.json, empty most weeks.
  var JOIN={Quidco:{ad:'https://quidco.com/raf/357087/',plain:'https://www.quidco.com/',bonus:'with a bonus once your first £5 of cashback is confirmed',gets:'you get a bonus once your first £5 of cashback is confirmed; going direct gets you nothing extra. We get a bonus too'},TopCashback:{plain:'https://www.topcashback.co.uk/'}};
  function standout(d) {
    var t=new Date().toLocaleDateString('en-CA',{timeZone:'Europe/London'});
    var o=(DATA.standouts || []).filter(function (x) { return x.deal === d.id && x.checked <= t && t <= x.until && JOIN[x.site]; })[0]; if (!o) return '';
    var j=JOIN[o.site], shop=esc(o.shop), c=o.checked.split('-');
    return '<details class="standout"><summary>' + o.site + ': claim up to ' + gbp(o.amount) + ' back</summary><p>It isn’t automatic. Join ' + o.site + ' free, search for ' + shop + ' there, then buy in one go. It pays weeks or months later, only if ' + shop + ' approves it.</p>' +
      (o.our_bonus ? '<p>Choose this or our ' + shop + ' bonus. Don’t count on getting both.</p>' : '') + '<p>' + (j.ad ? '<span class="adq">Ad</span> <a href="' + j.ad + '" rel="sponsored noopener" target="_blank" data-lti-name="' + o.site + ' referral" data-lti-gets="' + esc(j.gets) + '" data-lti-plain="' + j.plain + '">Join ' + o.site + '</a>, ' + j.bonus + ', or ' : '') +
      '<a href="' + j.plain + '" rel="noopener noreferrer" target="_blank">go to ' + o.site + (j.ad ? ' directly' : '') + '</a></p><p class="hint">Seen ' + (+c[2]) + ' ' + MON[c[1]-1] + '. Rates change often, so check before you buy.</p></details>';
  }
  function dealLine(d,s) {
    var p=d.summary, len=termText(d) + ' · ';
    if (once(d)) return len + 'works out at ' + amount(p.average_pence) + ' a month';
    return p.months > 12 && s.term !== '24' ? len + amount(p.first_year_pence) + ' over 12 months, ' + amount(p.total_pence) + ' in all' : len + amount(p.total_pence) + ' over ' + p.months + ' months';
  }
  function costs(d) { return once(d) ? '<p>' + amount(d.summary.total_pence) + ' is the whole cost for ' + d.term_months + ' months. You pay it all at the start.</p>' : '<p>' + amount(d.summary.total_pence) + ' total ' + scope(d) + upfrontToo(d) + '. ' + esc(rowPrice(d)) + '.</p>'; }
  function dealRow(d,s,first,why,label) {
    return card(d,{tag:'article',other:true,cash:cashOn(d,s),label:label || (why ? 'Close match: ' + why : ''),price:cardPrice(d),line:dealLine(d,s),key:mustKnow(d,s),more:costs(d) + cashNote(d,s)});
  }
  function othersHtml(c,s,shown) {
    var first=c.top[0], more=c.rest.slice(0,shown), left=c.rest.length-more.length;
    return c.top.slice(1).map(function (d) { return dealRow(d,s,first,'',d === c.own ? 'Cheapest ' + s.term + '-month contract' : ''); }).join('') + c.near.map(function (d) { return dealRow(d,s,first,nearWhy(d,s)); }).join('') +
      more.map(function (d) { return dealRow(d,s,first); }).join('') +
      (left > 0 ? '<button type="button" class="btn simmore">Show ' + (more.length ? Math.min(10,left) + ' more' : left === 1 ? '1 more deal' : left > 10 ? '10 more of ' + left + ' deals' : left + ' more deals') + '</button>' : '');
  }
  function resultCard(d,s,near,claim,off) {
    if (!d && claim) return '<div class="card"><h3>No match without a claim</h3><p>The deal below fits, but you have to claim its cashback yourself.' + (near ? ' The closest deals without a claim are below too.' : '') + '</p></div>';
    if (!d) return '<div class="card"><h3>No verified match</h3><p>' + (off ? 'One fits if you switch on cashback you claim or bank.' : 'Try another contract length, less data or fewer filters.') + (near ? ' The closest deals are below.' : '') + '</p></div>';
    var big=+s.need > 0 && +s.need < 9999 && d.data_gb >= 2 * +s.need;
    return card(d,{tag:'div',cash:cashOn(d,s),label:d.term_months < longest(s) && s.term !== 'any' ? (d.term_months === 1 ? 'Cheapest, with no long contract' : 'Cheapest, on a shorter contract') : 'Cheapest verified',price:cardPrice(d),line:dealLine(d,s),key:mustKnow(d,s),
      more:(big ? '<p>More data than you asked for, and still the cheapest ' + (s.term === 'rolling' ? '30-day plan we checked' : s.term === 'any' ? 'we checked' : 'we checked over ' + s.term + ' months') + '.</p>' : '') + costs(d) + cashNote(d,s) +
        (s.term === 'any' ? '<p>Mixed terms ranked by first-year cost. Fixed plans still show their full commitment.</p>' : '')});
  }
  // What it costs once the cashback has come. The bills come first and in full, because that is what leaves the bank.
  // "only": nothing matches at full price, so there is no other price to call it cheaper than.
  function cashbackCard(d,only) {
    var p=d.summary, c=d.cashback, sent=c.kind === 'automatic', back=amount(p.cashback_pence), length=p.months === 12 ? 'for the year' : 'for ' + p.months + ' months', n=d.price_note || '';
    return card(d,{tag:'article',other:true,cash:true,label:only ? 'Only match, ' + (sent ? 'with cashback sent to you' : 'with cashback you claim') : sent ? (handsFree(c) ? 'Cheaper after cashback, sent to you' : 'Cheaper if the cashback is paid') : 'Cheaper if you claim the cashback',
      price:amount(afterCash(d)) + ' ' + length + (!sent ? ' if every claim is paid' : handsFree(c) ? ' after cashback' : ' if the cashback is paid'),
      line:'You pay ' + amount(p.total_pence) + ' first' + (!sent ? ', then claim ' + back + ' back' : handsFree(c) ? ', then get ' + back + ' back' + byCheque(c) : '. ' + chequeLater(c,back)),
      key:[p.upfront_pence ? amount(p.upfront_pence) + ' to pay at the start' : '', /new customers only/i.test(n) ? 'New customers only' : '', d.can_change || d.rise.type === 'variable' ? 'Price can change' : ''].filter(Boolean).join(' · '),
      more:'<p>' + esc(bills(d)) + upfrontToo(d) + '. ' + (sent && handsFree(c) ? 'After the cashback' : 'If the cashback is paid,') + ' it works out at ' + amount(Math.round(afterCash(d)/p.months)) + ' a month.</p>' + cashTerms(c)});
  }
  // Step 3, "Your switch plan": the saving, the PAC code, when to switch, and a reminder for when the new deal's price changes.
  var LEAVE = '<a href="/leave-or-stay/">leave now or wait?</a>';
  // We can only say "order now" to someone who told us the old plan is finished: 30-day, pay as you go, or an end month that has passed.
  function currentEndMonth(s, start) {
    return (s.type === 'contract' || s.type === 'phone') && s.end === start.getFullYear() + '-' + ('0' + (start.getMonth() + 1)).slice(-2);
  }
  function maybeTied(s) { return !(s.type === 'rolling' || s.type === 'payg' || /^\d{4}-(0[1-9]|1[0-2])$/.test(s.end)) || currentEndMonth(s, new Date()); }
  function switchingCaution(s, start) {
    var ends = inContract(s, start);
    if (s.paid) return 'You already paid for your plan. Check its end date before switching; you may lose the months you paid for.';
    if (ends) return 'Your contract ends in ' + esc(ends) + '. Check any exit fee before switching sooner (text INFO to 85075): ' + LEAVE;
    if (currentEndMonth(s, start)) return 'Your contract ends this month. Check the exact end date and any exit fee before switching (text INFO to 85075): ' + LEAVE;
    if (maybeTied(s)) return 'First check your contract has ended and your phone is paid off. Leaving early can cost a fee: ' + LEAVE;
    return '';
  }
  Checker.prototype.planFill = function () {
    var sv = this.$('.p-save'), wh = this.$('.p-when'), d = this.cheapest, s = this.s, start = new Date();
    if (sv) sv.innerHTML = !d ? 'No deal fits yet: try less data or any network above.'
      : (this.save > 0 ? (this.own ? 'You’d save <b>' : 'Against a typical bill you’d save <b>') + gbp(this.save) + ' a year</b>' + (inContract(s, start) || maybeTied(s) ? ' before any exit fee' : '') : 'Your price is already good') + ' with ' + esc(d.brand) + ' ' + gbText(d.data_gb) + ', ' + esc(nowLine(d)) + '.';
    var ends = inContract(s, start);
    var pac = this.$('.p-pac'); if (pac) pac.hidden = !d || !!s.paid;
    var tied = !!ends || maybeTied(s);   // not known to be free to go: check first, then ask for the code
    if (pac && wh && wh.parentNode) wh.parentNode.insertBefore(tied ? wh : pac, tied ? pac : wh);
   // asking for the code is only for someone who is switching now
    if (wh && s.paid) wh.innerHTML = 'You already paid for your plan. Stay until it ends' + (ends ? ' in ' + esc(ends) : '') + ', or you may lose the months you paid for. Check its end date and what it costs after that.';
    else if (wh && !d) wh.innerHTML = (ends ? 'Your contract ends in ' + esc(ends) + '. Leaving sooner costs an exit fee (text INFO to 85075 to see it). ' : '') +
      (this.cashOnly ? 'The only deal that fits relies on cashback. Read its terms before you decide.' : 'No checked deal fits yet.') + ' Keep your old plan for now.';
    else if (wh) wh.innerHTML = ends ? 'Switch date: your contract ends in ' + esc(ends) + '. Order the new SIM that month and give them the code; leaving sooner costs an exit fee (text INFO to 85075 to see it): ' + LEAVE
      : maybeTied(s) ? switchingCaution(s, start) + ' Then order your new SIM.'
      : 'Order your new SIM and give them the code. Your old plan then ends.';
    var r = this.remindPlan(), n = this.$('.remindnote');
    if (n) n.textContent = r.note;
  };
  // What the reminder is for: the new deal's intro price ending, else the user's own contract end, else the new contract's end, else 30 days.
  Checker.prototype.remindPlan = function () {
    var d = this.cheapest, now = new Date(), s = this.s, nm = d ? (SHORT[d.brand] || d.brand) : '';
    var on = function (dt) { return dt.getDate() + ' ' + MON[dt.getMonth()] + ' ' + dt.getFullYear(); };
    var ends = inContract(s, now);
    if (ends) { var p = s.end.split('-'), e = new Date(+p[0], +p[1] - 2, 1); if (e > now) return { d: e, what: 'Phone contract ends next month: check SIM-only deals', note: 'A reminder on ' + on(e) + ', a month before your contract ends.' }; }
    if (s.paid) d = null;   // they are not switching yet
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
    var self=this;
    var s=this.s, c=choices(s), d=c.top[0], more=this.$('.more-deals'), key=settingsHash(s), best=this.$('.best'), cash=this.$('.cashback-result');
    this.cheapest=d || null; this.cashOnly=!d && c.cash.length > 0;
    this.own=parseFloat(s.now)>0; this.now=this.own ? parseFloat(s.now) : 0;
    var cr=curRise(s,this.net0), current=this.now*12+(cr && cr.amt ? cr.amt*riseMonths(cr) : 0);
    this.save=d && this.own ? Math.round((current-d.summary.first_year_pence/100)*100)/100 : 0;
    this.$$('[data-set]').forEach(function (b) {
      var v=b.dataset.set==='need' ? String(s.need) : s[b.dataset.set];
      b.setAttribute('aria-pressed', String(v === b.dataset.val));
    });
    this.$$('[data-filter]').forEach(function (i) { i.checked=!!s[i.dataset.filter]; });
    if (best) {
      best.innerHTML=resultCard(d,s,c.near.length,c.cash.length,!d && !s.cashback && s.term !== 'any' && shortlist(s,true).length);
      var caution = switchingCaution(s, new Date());
      if (caution) {
        var check = document.createElement('p');
        check.className = 'hint contract-first';
        check.innerHTML = caution;
        best.prepend(check);
      }
    }
    if (more) {
      if (key !== this.shownFor) { this.shownFor=key; this.shown=0; }   // a new search starts from the top three again
      more.innerHTML=othersHtml(c,s,this.shown);
      var mb=more.querySelector('.simmore');
      if (mb) mb.addEventListener('click',function () {
        var at=more.querySelectorAll('.simother').length; self.shown+=10; self.update();
        var next=more.querySelectorAll('.simother')[at]; if (next) { next.tabIndex=-1; next.focus({preventScroll:true}); }
      });
    }
    if (best && this.root.hasAttribute('data-hash')) {
      var incoming = readHash();
      if (incoming.v === '1' && incoming.price && (!d || +incoming.price !== d.summary.total_pence)) {
        var note = document.createElement('p');
        note.textContent = 'Offers have changed. Check the latest comparison before switching.';
        best.prepend(note);
      }
    }
    if (cash) cash.innerHTML=c.cash.map(function (x) { return cashbackCard(x,!d); }).join('');
    var hash=settingsHash(s);
    if (this.root.hasAttribute('data-hash') && history.replaceState) history.replaceState(null,'',location.pathname+location.search+hash);
    var share=document.getElementById('share-link');
    if (share) share.textContent='lefttoit.com'+location.pathname+hash;
    var el=this.root.hasAttribute('data-hash') && document.querySelector('p.answer.live');
    if (el) {
      var headline=document.createElement('span');
      headline.className='comparison-headline';
      headline.textContent=d ? 'Cheapest '+(s.term === 'any' ? '' : d.term_months === longest(s) ? (d.term_months === 1 ? '30-day ' : d.term_months+'-month ') : '')+'deal: '+d.brand+' '+gbText(d.data_gb)+', '+cardPrice(d)+(s.term !== 'any' && d.term_months < longest(s) ? ', '+termText(d) : '')+'.' : c.cash.length ? 'The only match is a deal with cashback you claim.' : 'No verified match for these settings.';
      el.replaceChildren(headline);
    }
    this.planFill();
    // the pick shows its effect right under the buttons, not only further down the page
    this.$$('.joinnote').forEach(function (jn) { jn.textContent=jn.parentNode.hidden ? '' : !s.joined ? 'Pick one to see your April rise.' : cr ? cr.text : ''; });
    var sv=this.$('.p-save');
    if (sv) sv.hidden=!!d && !this.own && !s.paid;
    if (sv) sv.textContent=!d ? (this.cashOnly ? 'No deal fits without cashback.' : 'No verified deal fits these settings.') : s.paid && !this.own ? 'You paid '+(s.paid === 'yes' ? '' : gbp(+s.paid)+' ')+'at the start, so there is no monthly bill to save on until that plan ends. To compare, type the monthly price it will cost after that.' :
      s.paid ? (this.save>0 ? 'After your paid plan ends, you could save '+gbp(this.save)+' in the first year.' : 'This deal does not beat the price you typed.') : !this.own ? 'Add your current bill to compare first-year costs.' :
      (this.save>0 ? 'Estimated first-year saving: '+gbp(this.save)+(inContract(s,new Date()) || maybeTied(s) ? ' before any exit fee.' : '.') : 'This deal does not beat your estimated first-year cost.') +
      (cr && cr.amt === null ? (cr.old ? ' Your April rise is not included: we found no figure for it.' : ' Your current provider’s unverified rise is not included.') : '') +
      (cr && cr.amt && s.type === 'rolling' ? ' ' + cr.text : '') +
      (cr && cr.guess ? ' We’ve used the lower April rise for ' + this.net0.name + ': pick when you joined for yours.' : '');
  };
  function cap(t) { return /^(iD |eSIM)/.test(t) ? t : t.charAt(0).toUpperCase() + t.slice(1); }
  function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  var checkers = [];
  var simWorks = part('sim', function () {
    if (!DEALS.length) throw new Error('no deals');
    DEALS.forEach(function (d) { if (!d.id || !d.rise || !d.summary || !d.summary.bills) throw new Error('a deal is incomplete'); });
    checkers = Array.prototype.slice.call(document.querySelectorAll('.checker')).map(function (el) { return new Checker(el); });
    checkers.forEach(function (c) { var f = c.$('form'); if (f) f.removeAttribute('inert'); });
  });
  document.addEventListener('click', function (e) {
    var a=e.target.closest && e.target.closest('.qs a[href^="#"]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var preset = readHash(a.getAttribute('href'));
    var checker = checkers.find(function (c) { return c.root.hasAttribute('data-hash'); });
    if (!checker || (!preset.term && !preset.need)) return;
    e.preventDefault();
    // every shortcut starts from the defaults, so one tap never inherits another's term or no-rise filter (Gemini 20 Dec 04#1)
    checker.s.term = normalizeTerm(preset.term);
    checker.s.norise = preset.term === 'norise';
    if (preset.need) {
      checker.s.need = preset.need;
      var custom = checker.$('[name=need_custom]');
      if (custom) custom.value = '';
    }
    if (checker.showMore) checker.showMore();
    checker.update();
    var results = checker.$('.results');
    if (results) {
      results.tabIndex = -1;
      results.focus({ preventScroll: true });
      results.scrollIntoView({ block: 'start' });
    }
  });
  window.addEventListener('hashchange',function () {
    var h=readHash();
    checkers.forEach(function(c) {
      if (!c.root.hasAttribute('data-hash')) return;
      c.s.need=h.need || c.preset.need || '30'; c.s.net=h.net || 'any';
      c.s.term=normalizeTerm(h.term || c.preset.term);
      c.s.norise=(h.term || c.preset.term)==='norise' || h.norise==='1';
      ['intro','esim','roaming','cashback'].forEach(function(k) { c.s[k]=h[k]==='1'; });
      ['now','cur','type','end','joined'].forEach(function(k) { c.s[k]=h[k] || ''; });
      ['net','now','end'].forEach(function(k) { var i=c.$('[name='+k+']'); if (i) i.value=c.s[k]; });
      if (c.readNow) c.readNow(c.s.now);
      var custom=c.$('[name=need_custom]'); if (custom) custom.value=GBS.indexOf(+c.s.need)===-1 ? c.s.need : '';
      if (c.picker && c.s.cur) { if (c.s.cur==='unsure') c.picker.set(null,null,'not-sure'); else c.picker.set(c.s.cur); }
      else if (c.picker && c.net0) c.picker.clear();
      c.s.paid=paidIn(h);   // after the picker, which clears it
      if (c.showMore) c.showMore();
      c.update();
    });
  });

  // April rise calculator (question page)
  var calc = document.getElementById('rise-calc');
  if (calc) part('rise', function () {
    var RISES = JSON.parse(document.getElementById('rise-data').textContent);
    var net = calc.querySelector('[name=rnet]'), band = calc.querySelector('[name=rband]'), pay = calc.querySelector('[name=rpay]'), out = calc.querySelector('.calcout'), note = calc.querySelector('.calcnote');
    var fill = function () {
      var r = RISES[net.value]; band.innerHTML = r.bands.map(function (b, i) { return '<option value="' + i + '">' + esc(b[0]) + '</option>'; }).join(''); run();
    };
    var run = function () {
      var r = RISES[net.value], b = r.bands[+band.value || 0], m = money(pay.value), p = parseFloat(m.v);
      var two = function (a, c) { out.innerHTML = '<span class="l1">' + esc(a) + '</span><span class="l1">' + (c ? esc(c) : '&nbsp;') + '</span>'; };
      // Long plan names don't fit the closed drop-down on a phone, so the chosen one is written out in full.
      var chosen = b[0].length > 30 ? 'Your pick: ' + b[0] + '. ' : '';
      if (typeof b[1] === 'string') { two('Set per plan'); note.textContent = cap(b[1]) + '. ' + r.note; return; }
      if (b[1] === 0) { two('No rise'); note.textContent = r.note; return; }
      if (b[1] === null) { two(b[2] ? 'No figure yet' : 'No set amount'); note.textContent = chosen + (b[2] || r.note); return; }
      two('+' + gbp(b[1]) + ' a month', p > 0 ? gbp(p) + ' becomes ' + gbp(p + b[1]) : '');
      note.textContent = chosen + (p > 0 ? 'That’s ' + gbp(b[1] * 12) + ' more a year. ' : '') + (b[2] ? b[2] + ' ' : '') + (b[3] || r.note);   // b[3]: this plan's own start date
      if (m.bad) note.textContent = m.high ? TOO_HIGH : NO_MINUS;
    };
    net.addEventListener('change', fill); band.addEventListener('change', run); pay.addEventListener('input', run);
    [].forEach.call(net.options, function (o) { if (!goodRise(o.value, RISES[o.value])) throw new Error('a rise is missing'); });
    fill(); calc.querySelector('.calc').removeAttribute('inert');
  });

  // Copy buttons
  part('copy', function () { Array.prototype.slice.call(document.querySelectorAll('[data-copy]')).forEach(function (b) {
    var from = document.getElementById(b.getAttribute('data-copy'));
    if (!from) { b.hidden = true; return; }
    // if the browser will not copy, pick the words out and say what to do
    var byHand = function () {
      var r = document.createRange(), s = window.getSelection(); r.selectNodeContents(from); s.removeAllRanges(); s.addRange(r);
      b.textContent = 'Not copied: words selected';
    };
    b.addEventListener('click', function () {
      if (!navigator.clipboard || !navigator.clipboard.writeText) { byHand(); return; }
      try { navigator.clipboard.writeText(from.textContent).then(function () { b.textContent = 'Copied'; }, byHand); } catch (e) { byHand(); }
    });
  }); });

  // WebMCP (draft standard): lets an assistant in the browser run the same comparison. Read-only.
  var mc = navigator.modelContext || document.modelContext;
  if (simWorks && mc && typeof mc.registerTool === 'function') {
    try {
      mc.registerTool({
        name: 'compare_sim_only_deals',
        description: 'Compare verified SIM-only deals for the requested data. Every total covers the same months: 12, or 24 for a 24-month request. The cheapest from up to three providers come first, shorter plans included because the buyer can leave sooner; best_of_length_asked is the cheapest contract of the exact length, then labelled close matches if fewer than three fit. Cashback the buyer must claim or bank as a cheque is left out unless include_cashback is true. Reports actual bills, averages, full costs and a Left To It result link. Main prices never include cashback.',
        inputSchema: { type: 'object', properties: {
          need_gb:{type:'number',minimum:0,maximum:9999,description:'Minimum data per month; 9999 = unlimited'},
          contract:{type:'string',enum:['rolling','12','24','any','norise'],description:'30-day rolling by default. Any is a legacy mixed-term first-year comparison.'},
          network:{type:'string',enum:['any','EE','O2','Three','Vodafone']},
          no_scheduled_rise:{type:'boolean'}, intro_only:{type:'boolean'}, esim:{type:'boolean'}, eu_roaming:{type:'boolean'}, include_cashback:{type:'boolean',description:'Also return deals that cost less only after cashback the buyer claims or banks. Off by default.'},
          current_monthly:{type:'number',description:'What they still pay each month. Leave it out for a plan already paid for at the start: there is no monthly bill to save on until it ends.'}, already_paid_upfront:{type:'boolean',description:'True if they paid for their whole current plan at the start and it has not ended. No saving is then claimed, and the link keeps this.'}, current_provider:{type:'string'}, plan_type:{type:'string'}, joined:{type:'string',enum:['new','mid','oldout','oldin'],description:'EE, Vodafone and Three customers only: when they joined or last upgraded. The dates for each are in /phone/tools.json'}, contract_end:{type:'string'}
        }},
        execute: function (a) {
          if (a.already_paid_upfront) a=Object.assign({},a,{current_monthly:undefined,plan_type:'contract'});
          var s={need:String(a.need_gb == null ? 30 : a.need_gb),net:a.network || 'any',term:normalizeTerm(a.contract),
            norise:a.contract==='norise' || !!a.no_scheduled_rise,intro:!!a.intro_only,esim:!!a.esim,roaming:!!a.eu_roaming,cashback:!!a.include_cashback,
            now:a.current_monthly>0 && a.current_monthly<=1000 ? a.current_monthly : '',type:a.plan_type || '',end:a.contract_end || '',joined:a.joined || '',paid:a.already_paid_upfront ? 'yes' : ''};
          var finish=function(items){
            var it=a.current_provider && window.LTIPicker ? (LTIPicker.match(items,a.current_provider,1)[0] || null) : null;
            s.cur=it ? it.id : a.current_provider ? 'unsure' : '';
            var cur=a.current_provider ? curRise(s,it) : null, ends=inContract(s,new Date());
            var pick=choices(s), d=pick.top[0];
            function fact(x) { return x ? {provider:x.brand,sold_by:x.seller,network:netText(x),data:dataText(x.data_gb),term_months:x.term_months,price_now:nowLine(x),
              after:futureLine(x),average_monthly:displayPrice(x),total:amount(x.summary.total_pence),total_covers_months:x.summary.months,total_12_months:amount(x.summary.first_year_pence),
              cost:cashOn(x,s) ? x.summary : Object.assign({},x.summary,{cashback_pence:undefined}),cashback:cashOn(x,s) ? x.cashback : undefined,actual_bills:bills(x),notes:notes(x),offer_ends:x.offer_ends,link:x.plain || x.link,pays_us:false,checked:x.checked || DATA.checked} : null; }
            var result=fact(d);
            if (result && a.already_paid_upfront) result.saving_12_months='none claimed: the current plan is already paid for, so there is no monthly bill to save on. Stay until it ends, then compare with what it costs after that.';
            if (result && a.current_monthly>0 && a.current_monthly<=1000) {
              var prior=a.current_monthly*12+(cur && cur.amt ? cur.amt*riseMonths(cur) : 0);
              result.saving_12_months=prior>d.summary.first_year_pence/100 ? gbp(Math.round((prior-d.summary.first_year_pence/100)*100)/100) : 'none';
            }
            return {content:[{type:'text',text:JSON.stringify({checked:DATA.checked,scope:DATA.scope,deals:result ? [result].concat(pick.top.slice(1).map(fact)) : [],close_matches:pick.near.map(function(x){return Object.assign(fact(x),{differs:nearWhy(x,s)});}),best_of_length_asked:s.term === '12' || s.term === '24' ? fact(pick.all.filter(function(x){return x.term_months === +s.term;})[0]) || undefined : undefined,after_cashback:pick.cash.map(function(x){return Object.assign(fact(x),{total_after_cashback:amount(afterCash(x)),only_if:x.cashback.kind === 'redemption' ? 'every claim is made on time and paid' : 'the shop sends the cashback as its terms say',full_price_match:!!d});}),
              current:a.current_provider ? {matched:it ? it.name : 'not matched',host_network:it ? it.group : null,april:cur ? cur.text : null,in_contract_until:ends} : undefined,
              open_on_lefttoit:'https://lefttoit.com/phone/'+settingsHash(s)})}]};
          };
          return a.current_provider ? fetch('/phone/networks.json').then(function(r){if(!r.ok) throw new Error('no networks');return r.json();}).then(function(j){return finish(goodNetworks(j.items));}).catch(function(){return finish([]);}) : finish([]);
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
      'SUMMARY:' + what, 'DESCRIPTION:Check again: https://lefttoit.com/phone/ . If you switch, text PAC to 65075 (free) to keep your number.',
      'BEGIN:VALARM', 'TRIGGER:-P1D', 'ACTION:DISPLAY', 'DESCRIPTION:' + what, 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n') + '\r\n';
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })); a.download = 'sim-only-reminder.ics';
    document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  });
})();
