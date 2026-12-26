/* Side sales by tax year. Everything runs in this browser: nothing is sent or saved. */
(function (root) {
  'use strict';
  var LINE = 1000, REP_N = 30, REP_GBP = 1700, NEAR = 100;   // GOV.UK, read 26 Dec 2026
  var SLOTS = ['jan', 'feb', 'mar', 'a1', 'a6', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
  var MON = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
  var LABEL = { jan: 'Jan', feb: 'Feb', mar: 'Mar', a1: '1 to 5 Apr', a6: '6 to 30 Apr', may: 'May', jun: 'Jun', jul: 'Jul', aug: 'Aug', sep: 'Sep', oct: 'Oct', nov: 'Nov', dec: 'Dec' };
  var NAMES = { vinted: 'Vinted', ebay: 'eBay', etsy: 'Etsy', depop: 'Depop', gumtree: 'Gumtree', amazon: 'Amazon', work: 'Other work', unnamed: 'Unnamed sales' };

  function money(n) {
    var s = (Math.round(Math.abs(n) * 100) / 100).toFixed(2).replace(/\.00$/, '');
    s = s.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return (n < -0.004 ? '-£' : '£') + s;
  }
  function capped(n) { return Math.abs(n) <= 1000000 ? n : null; }   // over £1 million in one box is a slip, and no total can run to infinity
  function amount(text) {   // one typed box: pounds only
    var t = String(text || '').replace(/[£\s]/g, '');
    if (!t) return 0;
    var k = /^-?\d+(\.\d{1,3})?k$/i.test(t);   // 1.2k is £1,200
    if (k) return capped(Math.round(parseFloat(t) * 1000));
    if (t.indexOf(',') >= 0 && !/^-?\d{1,3}(,\d{3})+(\.\d{0,2})?$/.test(t)) return null;   // 12,50 is not 1250
    t = t.replace(/,/g, '');
    return /^-?(\d+(\.\d{0,2})?|\.\d{1,2})$/.test(t) ? capped(parseFloat(t)) : null;
  }
  function slotOf(month, day) { return month === 4 ? (day <= 5 ? 'a1' : 'a6') : SLOTS[month <= 3 ? month - 1 : month]; }
  function taxYear(year, slot) { return SLOTS.indexOf(slot) >= 4 ? year : year - 1; }

  var M = '(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)';
  var DATES = [
    [/\b(\d{4})-(\d{1,2})-(\d{1,2})\b/, function (m) { return [m[1], m[2], m[3]]; }],
    [/\b(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4}|\d{2})\b/, function (m) { return [m[3], m[2], m[1]]; }],
    [new RegExp('\\b(\\d{1,2})(?:st|nd|rd|th)?[ -]' + M + '\\b[ ,-]*(\\d{4}|\\d{2}\\b(?![.,]\\d))', 'i'), function (m) { return [m[3], m[2], m[1]]; }],
    [new RegExp('\\b' + M + ' (\\d{1,2})(?:st|nd|rd|th)?,? (\\d{4})\\b', 'i'), function (m) { return [m[3], m[1], m[2]]; }],
    [new RegExp('\\b' + M + '\\b[ ,-]*(\\d{4})\\b', 'i'), function (m) { return [m[2], m[1], null]; }]
  ];
  var FOREIGN = /[€$¥₹]|zł|\b(eur|usd|euros?|dollars?|chf|francs?|sek|nok|dkk|kron(?:a|e|or|er)|pln|zloty|aud|cad|nzd|hkd|sgd|jpy|yen|cny|inr|zar|czk|huf)\b/i;
  /* "x3", "3x", "qty 3", "3 sales": the words that say so, or '' for one item. Sizes such as 4x4 are left alone. */
  function several(rest) {
    var t = rest.replace(/(^|[^\w.£])(1\s*[x×](?!\w)|[x×]\s*1(?![\w.,])|(?:qty|quantity)\s*[:=.]?\s*1(?![\w.,]))/gi, '$1 ');
    var m = /(?:^|[^\w.])([x×]\s*\d+)(?![\w.])/i.exec(t) || /(?:^|[^\w.£])(\d+\s*[x×])(?!\w)/i.exec(t) || /£[\d.,]+([x×]\d+)\b/i.exec(t) ||
      /\b((?:qty|quantity)\s*[:=.]?\s*\d+)\b/i.exec(t) || /(?:^|[^\w.£])(\d+\s*(?:sales|sold|items|orders|@))/i.exec(t);
    if (!m && (t.match(/£/g) || []).length === 1) m = /(?:^|[,;\t])\s*([2-9]|[1-9]\d)\s*(?=$|[,;\t])/.exec(t);   // a quantity column beside a £ amount
    return m ? m[1].trim() : '';
  }
  /* as: {platform, kind} for a line that names neither; without it, such a line is an unnamed trading sale */
  function parseLine(line, as) {
    if (FOREIGN.test(line)) return { bad: 'not in pounds: type the pounds you received' };
    var rest = line, date = null, i, m;
    for (i = 0; i < DATES.length && !date; i++) {
      m = DATES[i][0].exec(rest);
      if (m) { date = DATES[i][1](m); rest = rest.slice(0, m.index) + ' ' + rest.slice(m.index + m[0].length); }
    }
    if (!date) return { bad: 'no date with a year found' };
    var year = +date[0], month = isNaN(+date[1]) ? MON.indexOf(date[1].slice(0, 3).toLowerCase()) + 1 : +date[1];
    var day = date[2] === null ? null : +date[2];
    if (year < 100) year += 2000;
    if (month < 1 || month > 12 || (day !== null && (day < 1 || day > new Date(year, month, 0).getDate()))) return { bad: 'that date does not exist' };
    if (day === null && month === 4) return { bad: 'April needs a day: 1 to 5 April is the earlier tax year' };
    if (year < 2025) return { bad: 'before 2025, so not in the tax years here', off: year >= 2010 };   // off: it cannot change these totals
    if (year > 2026 && new Date(year, month - 1, day === null ? 1 : day) > new Date()) return { bad: 'that date has not come yet: check the year' };
    if (year > 2027 || (year === 2027 && taxYear(year, slotOf(month, day === null ? 1 : day)) > 2026)) return { bad: 'after 5 April 2027, so not in the tax years here', off: true };
    var platform = 'unnamed', p = /\b(vinted|ebay|etsy|depop|gumtree|amazon|other work)\b/i.exec(rest);
    if (p) { platform = p[1].toLowerCase() === 'other work' ? 'work' : p[1].toLowerCase(); rest = rest.replace(p[0], ' '); }
    var own = /\bown\b/i.test(rest), trade = /\b(trade|trading|to sell)\b/i.test(rest), refund = /\brefund(ed)?\b/i.test(rest);
    if (own && trade) return { bad: 'says both own and trade: keep one' };
    var many = several(rest);
    if (many) return { bad: 'more than one item (' + many + '): type one line per sale. If one buyer took them all, type the total without “' + many + '”' };
    if (/(^|[^\d.])\d+,\d{1,2}(?![\d,.])/.test(rest)) return { bad: 'comma before the pence: use a full stop, such as 12.50' };
    var re = /(^|[\s,;:|(="“”])(-?£?-?(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d{1,2})?)(?=$|[\s,;:|)"“”])/g, all = [], x;
    while ((x = re.exec(rest))) { all.push(x[2]); re.lastIndex = x.index + x[0].length; }
    var pounds = all.filter(function (a) { return a.indexOf('£') >= 0; });
    var pick = pounds.length === 1 ? pounds : all;
    if (!pick.length) return { bad: 'no amount found' };
    if (pick.length > 1) return { bad: 'more than one number: keep one amount on the line' };
    var v = capped(parseFloat(pick[0].replace(/[£,]/g, '')));
    if (v === null) return { bad: 'amount over £1 million' };
    if (refund && v > 0) v = -v;
    if (!p && as && !(own && as.platform === 'work')) platform = as.platform;
    var kind = platform === 'work' ? 'trade' : own ? 'own' : trade ? 'trade' : as ? as.kind : 'trade';
    return { year: year, slot: slotOf(month, day === null ? 1 : day), platform: platform, kind: kind, amount: v, sale: v > 0,   // one line, one sale
      noShop: !p, noKind: !own && !trade && platform !== 'work' };
  }
  function parse(text, as) {
    var ok = [], early = [], bad = [];
    String(text || '').split(/\r?\n/).forEach(function (l, i) {
      if (!l.trim()) return;
      var r = parseLine(l.trim(), as);
      if (r.bad) bad.push({ n: i + 1, text: l.trim().slice(0, 60), why: r.bad, off: !!r.off }); else (taxYear(r.year, r.slot) < 2025 ? early : ok).push(r);
    });
    return { ok: ok, early: early, bad: bad };   // early: tax year 2024/25
  }
  /* rows: {year, slot, platform, kind, amount, sale}; counts: {'vinted|2025': 34}; fees: {'vinted|2025': 12.5}, taken from the seller */
  function totals(rows, counts, fees) {
    var ty = { 2025: { trade: 0, own: 0 }, 2026: { trade: 0, own: 0 } }, before = { trade: 0, own: 0 }, cal = {}, sold = {};
    rows.forEach(function (r) {
      var t = taxYear(r.year, r.slot);
      if (ty[t]) ty[t][r.kind] += r.amount; else if (t === 2024) before[r.kind] += r.amount;
      if (r.sale) sold[r.platform + '|' + r.year] = (sold[r.platform + '|' + r.year] || 0) + 1;
      if (r.platform !== 'work' && r.platform !== 'unnamed') cal[r.platform + '|' + r.year] = (cal[r.platform + '|' + r.year] || 0) + r.amount;
    });
    Object.keys(counts || {}).forEach(function (k) { if (counts[k] > 0 && k.indexOf('work|') !== 0 && !(k in cal)) cal[k] = 0; });
    var report = Object.keys(cal).sort(function (a, b) { var x = a.split('|'), y = b.split('|'); return x[1] - y[1] || (x[0] < y[0] ? -1 : 1); }).map(function (k) {
      var typed = counts && counts[k] != null ? counts[k] : null, pasted = sold[k] || 0, s;
      var n = typed !== null ? Math.max(typed, pasted) : pasted >= REP_N ? pasted : null;   // under 30 pasted: there may be more
      var f = fees && fees[k] != null ? fees[k] : null, a = Math.round((cal[k] - (f || 0)) * 100) / 100;   // the 2,000 euro test is after fees
      if (n !== null && n >= REP_N) s = 'yes';
      else if (a >= REP_GBP + NEAR) s = f === null ? 'fees' : 'yes';
      else if (a > REP_GBP - NEAR) s = 'close';
      else s = +k.split('|')[1] === 2027 ? 'part' : n === null ? 'count' : 'no';   // 2027 stops at 5 April here, and the test is for the whole calendar year
      return { platform: k.split('|')[0], year: +k.split('|')[1], amount: a, fees: f, n: n, status: s };
    });
    [2025, 2026].forEach(function (y) { ty[y].trade = Math.round(ty[y].trade * 100) / 100; ty[y].own = Math.round(ty[y].own * 100) / 100; ty[y].over = ty[y].trade > LINE; });
    before.trade = Math.round(before.trade * 100) / 100; before.own = Math.round(before.own * 100) / 100;
    return { ty: ty, before: before, report: report };
  }
  if (typeof module !== 'undefined' && module.exports) { module.exports = { money: money, amount: amount, parseLine: parseLine, parse: parse, totals: totals }; return; }

  /* ---------- the page ---------- */
  var $ = function (id) { return document.getElementById(id); };
  var form = $('ss'); if (!form) return;
  var example = JSON.parse($('ss-example').textContent);
  var state, platform = 'vinted', year = 2025, kind = 'own', picker, last;
  var pasteAs = { platform: 'vinted', kind: 'own' }, asSet = false;   // what a pasted line is when it does not say
  function fresh() { return { cells: {}, counts: {}, fees: {} }; }
  function count(text) { var t = String(text || '').trim(); return /^\d{1,6}$/.test(t) ? +t : null; }   // whole sales only
  function view(p, k, y) { return NAMES[p] + ', ' + y + (p === 'work' || !k ? '' : k === 'own' ? ', own used things' : ', trading'); }
  /* Every box that cannot be counted, on screen or not. here: it is on screen now. */
  function wrongs() {
    var out = [], now = key() + '|', shown = platform + '|' + year;
    Object.keys(state.cells).forEach(function (k) {
      var p = k.split('|');
      if (amount(state.cells[k]) === null) out.push({ view: view(p[0], p[1], p[2]), box: LABEL[p[3]], at: SLOTS.indexOf(p[3]), here: k.indexOf(now) === 0, trade: p[1] === 'trade', ty: taxYear(+p[2], p[3]) });
    });
    function extra(list, box, isBad) { Object.keys(list).forEach(function (k) { var p = k.split('|'); if (String(list[k]).trim() && isBad(list[k])) out.push({ view: view(p[0], '', p[1]), box: box, at: 99, here: k === shown }); }); }
    extra(state.counts, 'number of sales', function (v) { return count(v) === null; });
    extra(state.fees, 'fees', function (v) { v = amount(v); return v === null || v < 0; });
    return out.sort(function (a, b) { return a.at - b.at; });
  }
  /* "Vinted, 2025, trading: May, Aug; eBay, 2026, trading: Jun" */
  function where(list) {
    var by = {}; list.forEach(function (w) { (by[w.view] = by[w.view] || []).push(w.box); });
    return Object.keys(by).map(function (v) { return v + ': ' + by[v].join(', '); }).join('; ');
  }
  function key() { return platform + '|' + (platform === 'work' ? 'trade' : kind) + '|' + year; }
  function each(sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); }
  /* An empty paste box follows the choices at the top. Once it holds lines, or was set by hand, it stays: pasted sales never change side unseen. */
  function follow() { if (!asSet && !$('ss-paste').value.trim()) pasteAs = { platform: platform, kind: kind }; paintAs(); }
  function paintAs() {
    var work = pasteAs.platform === 'work';
    $('ss-from').value = pasteAs.platform;
    each('[data-pastekind]', function (b) { var v = b.getAttribute('data-pastekind'); b.setAttribute('aria-pressed', String(v === (work ? 'trade' : pasteAs.kind))); b.disabled = work && v === 'own'; });
  }
  function fill() {
    var k = key();
    follow();
    SLOTS.forEach(function (s) { var el = $('ss-' + s), v = state.cells[k + '|' + s]; el.value = v === undefined ? '' : v; });
    var c = state.counts[platform + '|' + year]; $('ss-count').value = c === undefined ? '' : c;
    var f = state.fees[platform + '|' + year]; $('ss-fees').value = f === undefined ? '' : f;
    $('ss-countwrap').hidden = platform === 'work';
    $('ss-kinds').hidden = platform === 'work';
    SLOTS.forEach(function (s, i) { var cell = $('ss-' + s).parentNode; if (cell) cell.hidden = year === 2027 && i > 3; });   // 2027 stops at 5 April, the end of 2026/27
    $('ss-showing').textContent = view(platform, kind, year);
    each('[data-year]', function (b) { b.setAttribute('aria-pressed', String(+b.getAttribute('data-year') === year)); });
    each('[data-kind]', function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-kind') === kind)); });
    check();
  }
  function mark(el, no) { if (no) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid'); }
  function check() {
    var bad = [];
    SLOTS.forEach(function (s) { var el = $('ss-' + s), no = amount(el.value) === null; mark(el, no); if (no) bad.push(LABEL[s]); if (el.parentNode && el.parentNode.classList) el.parentNode.classList.toggle('bad', no); });
    var fee = amount($('ss-fees').value), noFee = fee === null || fee < 0;
    mark($('ss-fees'), noFee);
    $('ss-fees-err').textContent = noFee ? 'Not counted. Type pounds only, up to £1 million, such as 25.50.' : '';
    var n = $('ss-count'), noCount = (n.value !== '' && count(n.value) === null) || !!(n.validity && n.validity.badInput);
    mark(n, noCount);
    $('ss-count-err').textContent = noCount ? 'Not counted. Type a whole number, such as 12.' : '';
    var away = where(wrongs().filter(function (w) { return !w.here; }));   // left behind under another platform, kind or year
    var err = (bad.length ? 'Not counted: ' + bad.join(', ') + '. Type pounds only, up to £1 million, such as 25.50.' : '') +
      (away ? (bad.length ? ' Also not counted: ' : 'Not counted: ') + away + '. Use the choices above to go back and fix that.' : '');
    if ($('ss-err').textContent !== err) $('ss-err').textContent = err;   // unchanged: not read out again
  }
  /* Is the box in use half typed, or wrong? Then nothing is said until the visitor leaves it or pauses. */
  function unfinished(el) {
    if (el.id === 'ss-count') return (el.value !== '' && count(el.value) === null) || !!(el.validity && el.validity.badInput);
    if (el.id === 'ss-paste') return parse(el.value, pasteAs).bad.length > 0;
    var v = amount(el.value); return v === null || (el.id === 'ss-fees' && v < 0);
  }
  /* Half-typed: the last good answer stays and nothing is marked wrong until the visitor leaves the box or pauses. */
  var waiting = 0;
  function hold(ms) { clearTimeout(waiting); waiting = setTimeout(settle, ms); }
  function settle() { if (waiting) { clearTimeout(waiting); waiting = 0; redraw(); } }
  /* The box in use stays put on the screen when text above it changes length. */
  function steady(draw) {
    var f = document.activeElement, on = !!f && f !== document.body && form.contains(f), was = on ? f.getBoundingClientRect().top : 0;
    draw();
    var by = on && f.getClientRects().length ? f.getBoundingClientRect().top - was : 0;
    if (by) window.scrollBy({ top: by, behavior: 'instant' });
  }
  function redraw(boxes) { clearTimeout(waiting); waiting = 0; typing = false; steady(function () { if (boxes) fill(); else check(); render(); }); }
  var typing = false, FEES_HIGH = 'These fees are more than the sales you have put in. Check both.';
  function rows() {
    var out = [];
    Object.keys(state.cells).forEach(function (k) { var p = k.split('|'), v = amount(state.cells[k]); if (v) out.push({ platform: p[0], kind: p[1], year: +p[2], slot: p[3], amount: v }); });
    return out;
  }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  /* How the pasted lines were counted, in words: " (2 own used things, £1,300)" */
  function tally(list) {
    var out = [['own', 'own used things'], ['trade', 'trading']].map(function (w) {
      var l = list.filter(function (r) { return r.kind === w[0]; });
      return l.length ? l.length + ' ' + w[1] + ', ' + money(l.reduce(function (n, r) { return n + r.amount; }, 0)) : '';
    }).filter(Boolean);
    return out.length ? ' (' + out.join('; ') + ')' : '';
  }
  function unsaid(list) {
    var shop = list.filter(function (r) { return r.noShop && r.platform !== 'unnamed'; }).length, k = list.filter(function (r) { return r.noKind; }).length, out = [];
    if (shop) out.push(shop + ' as ' + NAMES[pasteAs.platform]);
    if (k) out.push(k + ' as ' + (pasteAs.kind === 'own' ? 'own used things' : 'trading'));
    return out.length ? ' Did not say, so counted as chosen here: ' + out.join(', ') + '.' : '';
  }
  function render() {
    var pasted = parse($('ss-paste').value, pasteAs);
    // Theirs only once something typed or pasted can be counted: a box of nonsense must not read as "Your figures £0".
    var cells = Object.keys(state.cells).filter(function (k) { return String(state.cells[k]).trim(); });
    var wrong = wrongs(), lost = wrong.length + pasted.bad.length;
    var used = cells.some(function (k) { return amount(state.cells[k]) !== null; }) || pasted.ok.length + pasted.early.length > 0;
    var counts = {}; Object.keys(state.counts).forEach(function (k) { var n = count(state.counts[k]); if (n !== null) counts[k] = n; });
    var fees = {}; Object.keys(state.fees).forEach(function (k) { var v = amount(state.fees[k]); if (String(state.fees[k]).trim() && v !== null && v >= 0) fees[k] = v; });
    var data = used ? totals(rows().concat(pasted.ok, pasted.early), counts, fees) : totals(example.rows, example.counts);
    var a = data.ty[2025], b = data.ty[2026]; last = data;
    $('ss-tag').textContent = used ? 'Your figures' + (lost ? ': ' + lost + ' not counted, see below' : '') : 'Example figures, not yours' + (lost ? ': what you put in is not counted, see below' : '');
    var high = !$('ss-fees-err').textContent && used && data.report.some(function (r) { return r.platform === platform && r.year === year && r.fees && r.amount < 0 && r.amount + r.fees > 0; });
    if (high && typing) hold(1200); else if (high) $('ss-fees-err').textContent = FEES_HIGH;   // 19 on the way to 190 is not a fault yet
    $('ss-big').textContent = money(a.trade); $('ss-big').style.setProperty('--n', money(a.trade).length);   // long sums shrink to fit a small phone
    /* "Not over" is only said when everything was counted and that tax year has something in it. */
    var typedIn = cells.filter(function (k) { return amount(state.cells[k]) !== null; }).map(function (k) { var p = k.split('|'); return { year: +p[2], slot: p[3] }; }).concat(pasted.ok);
    var none = function (t) { return used && !typedIn.some(function (r) { return taxYear(r.year, r.slot) === t; }); };
    var badLines = pasted.bad.some(function (x) { return !x.off; });
    var hold25 = wrong.filter(function (w) { return w.trade && w.ty === 2025; }), hold26 = wrong.filter(function (w) { return w.trade && w.ty === 2026; });
    var miss = function (list) { return used && (badLines || list.length > 0); };
    var missed = miss(hold25), missedB = miss(hold26), noneA = none(2025), noneB = none(2026), open = !a.over && !b.over && (missed || missedB || noneA);
    $('ss-verdict').textContent = a.over ? 'Trading sales: over the £1,000 line.' : missed ? 'No answer yet: some sales are not counted.' : noneA ? 'No answer yet: no sales put in for this tax year.' : 'Trading sales: not over the £1,000 line.';
    $('ss-next-ty').textContent = '6 April 2026 to 5 April 2027' + (new Date() < new Date(2027, 3, 6) ? ', so far' : '') + ': ' + money(b.trade) + (b.over ? ', over £1,000.' : missedB ? ', but some sales are not counted.' : noneB ? ', none put in.' : ', not over £1,000.');
    $('ss-own').textContent = 'Own used things, left out: ' + money(a.own) + ' (2025/26), ' + money(b.own) + ' (2026/27).';
    var e = data.before;
    $('ss-early').hidden = !(used && (e.trade || e.own));
    $('ss-early').textContent = $('ss-early').hidden ? '' : 'Dated 1 January to 5 April 2025: ' + money(e.trade) + ' trading and ' + money(e.own) + ' own things. That is tax year 2024/25, so it is not in the tax-year totals here. If your trading sales for the whole of 2024/25 were over £1,000, its deadline has passed: check GOV.UK and send anything due as soon as possible.';
    var holes = {}; cells.forEach(function (k) { var p = k.split('|'); if (amount(state.cells[k]) === null) holes[p[0] + '|' + p[2]] = 1; });
    var words = { fees: 'likely reported, unless platform fees bring it under about £1,700: add your fees', yes: 'likely reported to HMRC', close: 'close to the line: check with the platform', count: 'under £1,700: add your number of sales', no: 'under the reporting line', part: 'only 1 January to 5 April is counted here, so no answer for the full year' };
    $('ss-report').innerHTML = data.report.length ? data.report.map(function (r) {
      var hole = used && (badLines || holes[r.platform + '|' + r.year]), said = words[r.status];
      if (hole && r.status === 'part') said = 'some sales are not counted, and ' + said; else if (hole && (r.status === 'no' || r.status === 'count')) said = 'no answer yet: some sales are not counted';
      return '<li><b>' + esc(NAMES[r.platform]) + ' ' + r.year + ':</b> ' + money(r.amount) + (r.fees ? ' after ' + money(r.fees) + ' fees' : '') + (r.n === null ? '' : ', ' + r.n + ' sales') + ', ' + said + '.</li>';
    }).join('') : '<li>No sales with a platform name yet.</li>';
    $('ss-bar').textContent = (used ? '' : 'Example, ') + '2025/26: ' + money(a.trade) + (a.over ? ', over £1,000' : missed ? ', not all counted' : !a.trade && a.own ? ' trading, ' + money(a.own) + ' own things' : noneA ? ', none put in' : ', not over £1,000');
    $('ss-over').hidden = !a.over;
    $('ss-later').hidden = a.over || !b.over;
    $('ss-under').hidden = a.over || b.over || open;
    $('ss-open').hidden = !open;
    var fix = function (list) { return [where(list), badLines ? 'the pasted lines listed as not counted' : ''].filter(Boolean).join('; ') + '.'; };
    $('ss-open-h').textContent = missed || noneA ? 'No answer yet' : '2025/26 is not over £1,000';   // the last: only 2026/27 is held up
    $('ss-open-why').textContent = missed ? 'Fix these: ' + fix(hold25.concat(hold26)) + ' The answer then shows here.' :
      (noneA ? 'Put in your sales from 6 April 2025 to 5 April 2026. If you had none, type 0 in May 2025.' : 'No answer yet for 2026/27.') + (missedB ? (noneA ? ' For 2026/27, fix' : ' Fix') + ' these: ' + fix(hold26) : '');
    $('ss-bad').hidden = !pasted.bad.length;
    $('ss-badlist').innerHTML = pasted.bad.map(function (x) { return '<li>Line ' + x.n + ' “' + esc(x.text) + '”: ' + esc(x.why) + '.</li>'; }).join('');
    $('ss-read').textContent = $('ss-paste').value.trim() ? 'Lines added: ' + pasted.ok.length + tally(pasted.ok) + '. Not read: ' + pasted.bad.length + '.' +
      (pasted.early.length ? ' Dated 1 January to 5 April 2025, so 2024/25 and not added to the tax years: ' + pasted.early.length + ' (still in the 2025 platform test).' : '') + unsaid(pasted.ok.concat(pasted.early)) : '';
    var big = pasted.ok.concat(pasted.early).some(function (r) { return r.amount > 6000; });   // single sales only: a month box is a total
    $('ss-6k-note').hidden = !($('ss-6k').checked || big);
  }
  function copy(text, btn) {
    var was = btn.getAttribute('data-was') || btn.textContent; btn.setAttribute('data-was', was);
    function done(ok) { btn.textContent = ok ? 'Copied' : 'Select and copy'; setTimeout(function () { btn.textContent = was; }, 1600); }
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(false); });
    else done(false);
  }
  /* Scrolls just enough that el is not under the total bar (or a phone keyboard). */
  function clear(el) {
    if (!el) return;
    var v = window.visualViewport, low = Math.min($('ss-bar').getBoundingClientRect().top, v ? v.offsetTop + v.height : 1e9), over = el.getBoundingClientRect().bottom + 10 - low;
    if (over > 0) window.scrollBy({ top: over, behavior: 'instant' });
  }
  $('ss-who').addEventListener('click', function (e) { if (e.target.closest('.ltp-other')) clear(document.querySelector('#ss-who .ltp-box:not([hidden])')); });
  form.addEventListener('keyup', function (e) { if (e.key === 'Tab') clear(e.target); });   // a tall box is only scrolled to its typing line by the browser
  form.addEventListener('submit', function (e) { e.preventDefault(); });
  form.addEventListener('input', function (e) {
    var id = e.target.id;
    if (e.target.hasAttribute('data-slot')) { state.cells[key() + '|' + id.slice(3)] = e.target.value; }
    if (id === 'ss-count') state.counts[platform + '|' + year] = e.target.value;
    if (id === 'ss-fees') state.fees[platform + '|' + year] = e.target.value;
    if (!/^ss-/.test(id || '')) { clear(document.querySelector('#ss-who .ltp-list:not([hidden])')); return; }   // the shop picker's own search box
    if (id === 'ss-from') { pasteAs.platform = e.target.value; asSet = true; paintAs(); redraw(); return; }
    if (id === 'ss-paste') follow();
    if (id !== 'ss-6k' && !(id === 'ss-paste' && e.inputType === 'insertFromPaste') && unfinished(e.target)) { hold(1200); return; }
    clearTimeout(waiting); waiting = 0; typing = id !== 'ss-6k';
    var said = $('ss-fees-err').textContent === FEES_HIGH;
    if (said) typing = false;   // already said: it goes when it is put right
    steady(function () { check(); render(); }); typing = false;
  });
  form.addEventListener('focusout', function () { if (waiting) hold(200); });   // a beat, so a button being tapped does not move first
  each('[data-year]', function (b) { b.addEventListener('click', function () { year = +b.getAttribute('data-year'); redraw(true); }); });
  each('[data-kind]', function (b) { b.addEventListener('click', function () { kind = b.getAttribute('data-kind'); redraw(true); }); });
  each('[data-pastekind]', function (b) { b.addEventListener('click', function () { pasteAs.kind = b.getAttribute('data-pastekind'); asSet = true; paintAs(); redraw(); }); });
  $('ss-reset').addEventListener('click', function () {
    asSet = false;
    state = fresh(); year = 2025; kind = 'own'; platform = 'vinted'; form.reset(); picker.set('vinted'); redraw(true);
  });
  $('ss-copy').addEventListener('click', function () { copy($('ss-prompt').textContent, this); });
  $('ss-record').addEventListener('click', function () {
    settle();
    var t = [$('ss-tag').textContent, '6 April 2025 to 5 April 2026, trading sales before costs: ' + money(last.ty[2025].trade), $('ss-next-ty').textContent, $('ss-own').textContent]
      .concat($('ss-early').hidden ? [] : [$('ss-early').textContent])
      .concat(Array.prototype.map.call($('ss-report').children, function (li) { return li.textContent; }));
    var w = wrongs(); if (w.length) t.push('Not counted: ' + where(w) + '.');
    if ($('ss-paste').value.trim()) t = t.concat(['', $('ss-read').textContent, 'Pasted lines:', $('ss-paste').value.trim()]);
    copy(t.join('\n'), this);
  });
  each('[data-year="2027"]', function (b) { b.hidden = new Date() < new Date(2027, 0, 1); if (!b.hidden) b.parentNode.classList.add('three'); });   // from 1 January 2027
  if (new Date() > new Date(2027, 0, 31, 23, 59)) {
    $('ss-ics').textContent = '31 January 2027 has passed. If you have not paid, or your date to file has passed, do it now.';
    $('ss-due').textContent = 'Any tax for 2025/26 was due by 11:59pm on 31 January 2027. If HMRC told you in a letter or email to file later, that date is 3 months from the date on it. Being late can bring a penalty (GOV.UK, read 26 Dec 2026).';
  }
  state = fresh();
  picker = root.LTIPicker.mount($('ss-who'), {
    label: 'Where did you sell?', notSure: false, topTiles: ['vinted', 'ebay', 'etsy'], otherLabel: 'Other', notFound: 'Not listed? Type "other work": it still counts towards £1,000.',
    items: [{ id: 'vinted', name: 'Vinted' }, { id: 'ebay', name: 'eBay' }, { id: 'etsy', name: 'Etsy' }, { id: 'depop', name: 'Depop' }, { id: 'gumtree', name: 'Gumtree' }, { id: 'amazon', name: 'Amazon' },
      { id: 'work', name: 'Other work', aliases: ['dog walking', 'cleaning', 'tutoring', 'delivery', 'side job', 'gardening'] }],
    onPick: function (item) { if (item) { platform = item.id; redraw(true); } }
  });
  picker.set(platform);
  fill(); render();
})(typeof window !== 'undefined' ? window : this);
