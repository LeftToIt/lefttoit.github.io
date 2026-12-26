/* Tax money back. Everything runs in this browser: nothing is sent or saved.
   Figures: GOV.UK pages read 22 Dec 2026 (see README.md). Tax year 2022 means 6 April 2022 to 5 April 2023. */
(function (root) {
  'use strict';
  var YEARS = [2022, 2023, 2024, 2025, 2026];
  var PA = 12570, TRANSFER = 1260, MA_MAX = 252, FALLBACK = 60, SA_OVER = 2500;
  var TOP = { uk: 50270, sc: 43662 };   // the higher earner's ceiling, the same in all five years

  function label(y) { return y + '/' + String(y + 1).slice(2); }
  function money(n) { return '£' + Math.round(n).toLocaleString('en-GB'); }
  var MOST = 10000000;   // £10 million: more than that is a slip, and no sum here can run to infinity
  function amount(t) {   // pounds, or thousands as 25k; '' is 0, anything odd is null. '9.' is 9: more may follow
    t = String(t == null ? '' : t).replace(/^\s+|\s+$/g, '').replace(/^£\s*/, '');
    if (!t) return 0;
    if (/^\d{1,3}([, ]\d{3})+(\.\d{0,2})?$/.test(t)) t = t.replace(/[, ]/g, '');   // 25,000 or 25 000, never "1,2" read as 12
    var n = /^\d+(\.\d{1,3})?\s?k$/i.test(t) ? Math.round(parseFloat(t) * 1000) : /^\d+(\.\d{0,2})?$/.test(t) ? parseFloat(t) : null;
    return n !== null && n <= MOST ? n : null;
  }
  /* One tax year of Marriage Allowance for the couple, net of any extra tax the lower earner pays. */
  function marriage(where, low, high) {
    if (low === null || high === null) return { net: 0, why: 'Marriage Allowance not counted: an income above needs fixing.' };
    if (low === undefined) return { net: 0, why: 'Marriage Allowance not counted: add the lower earner\u2019s income, or 0 if none.' };
    if (high === undefined) return { net: 0, why: 'Marriage Allowance not counted: add the higher earner\u2019s income.' };
    if (low >= PA) return { net: 0, why: 'No Marriage Allowance: the lower earner must usually have income below £12,570.' };
    if (high <= PA) return { net: 0, why: 'No Marriage Allowance: the higher earner pays no tax to reduce.' };
    if (high > TOP[where]) return { net: 0, why: 'No Marriage Allowance: the higher earner is over ' + money(TOP[where]) + '.' };
    var rate = where === 'sc' ? 0.19 : 0.2;
    var saved = Math.min(MA_MAX, (high - PA) * rate);
    var extra = Math.max(0, low - (PA - TRANSFER)) * rate;
    var net = Math.max(0, Math.round(saved - extra));
    if (!net) return { net: 0, why: 'No gain: the extra tax on the lower earner cancels it out.' };
    return { net: net, saved: saved, extra: extra, why: extra >= 0.5 ? 'Partner saves ' + money(saved) + ', lower earner pays ' + money(extra) + ' more: ' + money(net) + ' a year.' : 'You fit the rules: ' + money(net) + ' a year.' };
  }
  function rate(band, year) {
    var uk = { basic: 0.2, higher: 0.4, additional: 0.45, none: 0 };
    if (band in uk) return uk[band];
    var higher = year === 2022 ? 0.41 : 0.42;
    return { s19: 0.19, s20: 0.2, s21: 0.21, shigh: higher, sadv: year < 2024 ? higher : 0.45, stop: year === 2022 ? 0.46 : year === 2023 ? 0.47 : 0.48 }[band] || 0;
  }
  /* The highest band an income reaches in one tax year. Each list is [band, top income in it], allowance included. */
  function bandFor(where, income, year, free) {
    if (income <= free) return 'none';
    var top = year === 2022 ? 150000 : 125140;
    var list = where !== 'sc' ? [['basic', 50270], ['higher', top], ['additional', Infinity]] :
      [['s19', { 2024: 14876, 2025: 15397, 2026: 16537 }[year] || 14732], ['s20', { 2024: 26561, 2025: 27491, 2026: 29526 }[year] || 25688], ['s21', 43662]]
        .concat(year < 2024 ? [['shigh', top]] : [['shigh', 75000], ['sadv', top]], [['stop', Infinity]]);
    return list.filter(function (b) { return income <= b[1]; })[0][0];
  }
  /* The band the income points to, if the one picked fits none of the chosen years. '' if it fits, if the
     income is not known, or if no tax is due (the tax-paid limit already covers that). */
  function rateClash(where, income, band, years, free) {
    if (income === null || income === undefined || !years.length) return '';
    var fits = years.map(function (y) { return bandFor(where, income, y, free); });
    var last = fits[fits.length - 1];
    var same = years.some(function (y, i) { return fits[i] === band || (band !== 'none' && fits[i] !== 'none' && rate(fits[i], y) === rate(band, y)); });
    return same || last === 'none' ? '' : last;
  }
  /* What you can claim on for one year: the flat rate or your own spend, whichever is more, less what
     the employer paid. Nothing if the employer paid back all that you typed as spent. */
  function claimable(flat, spent, paid) {
    if (flat === null || spent === null || paid === null) return 0;
    if (spent && paid >= spent) return 0;
    return Math.max(0, Math.max(flat, spent) - paid);
  }
  /* The most relief one year can give: the Income Tax the worker paid, after any Marriage Allowance.
     Infinity if their income is not known. m is null in a year with no Marriage Allowance. */
  function taxPaid(where, income, worker, m) {
    if (income === null || income === undefined) return Infinity;
    var r = where === 'sc' ? 0.19 : 0.2;
    var free = m && worker === 'low' ? PA - TRANSFER : PA;
    var tax = Math.max(0, income - free) * r - (m && worker === 'high' ? m.saved : 0);
    return Math.max(0, Math.round(tax * 100) / 100);
  }
  /* s: {where, married, low, high (undefined = left blank, null = cannot be read), example ('low', 'high' or 'both' = that income is still the example, '' = neither), worker ('low' or 'high', if married), income (if not married; null = left blank), badIncome (it is there but cannot be read),
         mYears:{}, flat (null = no work costs), spent, paid, band, wYears:{}} */
  function calc(s) {
    // Typed the wrong way round: the larger income is the higher earner's. "Who had the costs" still means what it says.
    // Not if one of them is blank or still the example: then there is nothing of theirs to swap.
    var crossed = !!s.married && s.low !== null && s.high !== null && s.low > s.high;
    var swapped = crossed && !s.example, waiting = crossed && !!s.example;
    var low = swapped ? s.high : s.low, high = swapped ? s.low : s.high;
    // Their one income does not fit with our example: say so and wait for the other, never "no" on a made-up figure.
    var m = waiting ? { net: 0, why: 'Marriage Allowance not counted yet: the ' + (s.example === 'low' ? 'lower' : 'higher') + ' earner\u2019s income is still our example.' } :
      s.married ? marriage(s.where, low, high) : { net: 0, why: 'Not married or in a civil partnership: no Marriage Allowance.' };
    var base = claimable(s.flat, s.spent, s.paid);
    var worker = s.worker === 'low' ? 'low' : 'high';
    var income = waiting ? undefined : s.married ? (worker === 'low' ? low : high) : s.income;
    var capped = false;
    // The tax that person paid limits the refund. A couple's income is asked for, so with it missing or wrong nothing is counted.
    var held = s.flat !== null && (s.married ? !waiting && (income === null || income === undefined) : !!s.badIncome);
    var unread = s.flat !== null && (s.spent === null || s.paid === null);
    var missing = !!s.married && (s.low === null || s.low === undefined || s.high === null || s.high === undefined);
    var workYears = YEARS.filter(function (y) { return s.wYears[y]; });
    var clash = s.flat !== null ? rateClash(s.where, income, s.band, workYears, s.married && worker === 'low' && m.net ? PA - TRANSFER : PA) : '';
    var rows = YEARS.map(function (y) {
      var a = s.mYears[y] ? m.net : 0, w = 0;
      if (s.wYears[y] && !held) {
        var relief = Math.round(base * rate(s.band, y) * 100) / 100;
        w = Math.min(relief, taxPaid(s.where, income, s.married ? worker : null, a ? m : null));
        if (w < relief) capped = true;
      }
      return { year: y, marriage: a, work: w, total: a + w };
    });
    function sum(k) { return rows.reduce(function (t, r) { return t + r[k]; }, 0); }
    return { rows: rows, marriage: sum('marriage'), work: sum('work'), total: sum('total'), why: m.why, base: base,
      swapped: swapped, low: low, high: high, income: income, clash: clash, clashYear: workYears[workYears.length - 1],
      capped: capped, held: held, unread: unread, missing: missing, unfinished: missing || held || unread,
      unchecked: !s.married && s.flat !== null && !held && base > 0 && (s.income === null || s.income === undefined), actual: base > 0 && s.spent > s.flat, selfAssessment: base > SA_OVER };
  }
  if (typeof module !== 'undefined' && module.exports) { module.exports = { calc: calc, marriage: marriage, rate: rate, amount: amount, bandFor: bandFor }; return; }

  /* ---------- the page ---------- */
  var $ = function (id) { return document.getElementById(id); };
  var form = $('tm'); if (!form) return;
  var data = JSON.parse($('tm-flat').textContent);
  var names = Object.keys(data.industries);
  var where, married, worker, mYears, wYears, touched, mine, last, timer, held = false, late = false;
  var closed2022 = new Date() > new Date(2027, 3, 5, 23, 59);
  var BANDS = {
    uk: [['basic', 'Basic rate, 20%'], ['higher', 'Higher rate, 40%'], ['additional', 'Additional rate, 45%'], ['none', 'I paid no tax']],
    sc: [['s19', 'Starter rate, 19%'], ['s20', 'Basic rate, 20%'], ['s21', 'Intermediate rate, 21%'], ['shigh', 'Higher rate'], ['sadv', 'Advanced rate'], ['stop', 'Top rate'], ['none', 'I paid no tax']]
  };
  function each(sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); }
  function options(el, list, value) {
    el.textContent = '';
    list.forEach(function (o) { var x = document.createElement('option'); x.value = o[0]; x.textContent = o[1]; el.appendChild(x); });
    if (value !== undefined) el.value = value;
  }
  function jobs() {
    var ind = $('tm-ind').value, list = data.industries[ind];
    $('tm-jobwrap').hidden = !list;
    options($('tm-job'), (list || []).map(function (j, i) { return [String(i), j[0]]; }), '0');
  }
  function job() { var l = data.industries[$('tm-ind').value]; return l ? l[+$('tm-job').value] : null; }
  function nurse() { var j = job(); return !!j && j[0].indexOf('Nurses') === 0; }
  function flat() {
    var v = $('tm-ind').value;
    if (v === 'no') return null;
    var j = job(), f = j ? j[1] : FALLBACK;
    if (nurse()) f += ($('tm-shoes').checked ? 12 : 0) + ($('tm-tights').checked ? 6 : 0);
    return f;
  }
  function press() {
    each('[data-where]', function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-where') === where)); });
    each('[data-married]', function (b) { b.setAttribute('aria-pressed', String((b.getAttribute('data-married') === 'yes') === married)); });
    each('[data-worker]', function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-worker') === worker)); });
    each('[data-my]', function (b) { b.setAttribute('aria-pressed', String(!!mYears[b.getAttribute('data-my')])); });
    each('[data-wy]', function (b) { b.setAttribute('aria-pressed', String(!!wYears[b.getAttribute('data-wy')])); });
  }
  function yearsOn(years) {
    var n = YEARS.filter(function (y) { return years[y]; }).length;
    return n + (n === 1 ? ' year' : ' years') + ' on. Tap a year to change it.';
  }
  /* Says which parts of the answer are still the example, so its figures are never taken for the visitor's own. */
  function tag(r) {
    if (!touched) return 'Example: nurse £25k, partner £10k';
    if (r.unfinished) return blank('tm-low') || blank('tm-high') ? 'Not finished: add an income' : 'Not finished: check a box';
    var left = [], pay = married ? !mine['tm-low'] + !mine['tm-high'] : 0;
    if (r.work && !r.actual && !mine.job) left.push('nurse job');
    if (pay) left.push(pay === 2 ? 'incomes' : 'income');
    return left.length ? 'Part example: ' + left.join(', ') : r.unchecked ? 'Estimate: income not checked' : 'Your estimate';
  }
  function blank(id) { return married && !$(id).value.trim(); }
  function pct(band, year) { return Math.round(rate(band, year) * 100) + '%'; }
  function render() {
    clearTimeout(timer); timer = 0; late = false;
    var low = amount($('tm-low').value), high = amount($('tm-high').value);
    var spent = amount($('tm-spent').value), paid = amount($('tm-paid').value);
    if (blank('tm-low')) low = undefined;   // left blank is not known, not £0
    if (blank('tm-high')) high = undefined;
    var income = $('tm-income').value.trim() ? amount($('tm-income').value) : null;
    var badIncome = !married && $('tm-income').value.trim() !== '' && income === null;
    [['tm-low', low, 'Type pounds only, such as 9500.'], ['tm-high', high, 'Type pounds only, such as 25000.'],
      ['tm-income', badIncome ? null : 0, 'Work costs not counted: type pounds only, such as 14000.'],
      ['tm-paid', paid, 'Work costs not counted: type pounds only, such as 20.'],
      ['tm-spent', spent, 'Work costs not counted: type pounds only, such as 180.']].forEach(function (p) {
      if (p[1] === null) $(p[0]).setAttribute('aria-invalid', 'true'); else $(p[0]).removeAttribute('aria-invalid');
      $(p[0] + '-err').textContent = p[1] === null ? p[2] : '';   // right under the box that is wrong
    });
    var f = flat();
    var r = last = calc({ where: where, married: married, low: low, high: high, example: mine['tm-low'] ? (mine['tm-high'] ? '' : 'high') : mine['tm-high'] ? 'low' : 'both', worker: worker, income: income, badIncome: badIncome, mYears: mYears, flat: f, spent: spent, paid: paid, band: $('tm-band').value, wYears: wYears });
    $('tm-pay').hidden = !married;
    $('tm-who').hidden = !married;
    $('tm-own').hidden = married;
    $('tm-nurse').hidden = !nurse();
    $('tm-work').hidden = f === null;
    var j = job();
    $('tm-jobfull').textContent = f === null ? 'No work costs counted.' :
      (j ? j[0] + '. GOV.UK flat rate: ' : 'Job not listed. GOV.UK flat rate: ') + money(f) + ' a year.';
    // Below both boxes it depends on, so neither moves while it is being typed in.
    $('tm-used').textContent = f === null || !spent || paid === null ? '' : paid >= spent ? 'Your employer paid back all you spent, so there is nothing to claim.' :
      spent > f ? 'Your own ' + money(spent) + ' is used, not the ' + money(f) + ' flat rate.' : 'Your own ' + money(spent) + ' is not more than the flat rate, so ' + money(f) + ' is used.';
    $('tm-cap').textContent = r.held && married ? 'Work costs not counted: add the income of whoever had them.' : r.unchecked ? 'You can only get back tax you paid. Add your income above to check.' :
      r.capped ? 'Work costs relief is limited to the tax paid that year, after any Marriage Allowance.' : '';
    $('tm-swap').textContent = r.swapped ? 'These look the wrong way round, so we used ' + money(r.high) + ' as the higher income and ' + money(r.low) + ' as the lower.' : '';
    $('tm-rate').textContent = r.clash ? 'On ' + money(r.income) + ' a year the highest rate is usually ' + pct(r.clash, r.clashYear) + '. ' +
      ($('tm-band').value === 'none' ? 'You picked no tax, so work costs show £0.' : 'The estimate uses the ' + pct($('tm-band').value, r.clashYear) + ' you picked.') : '';
    $('tm-myon').textContent = yearsOn(mYears);
    $('tm-wyon').textContent = yearsOn(wYears);
    $('tm-how').textContent = r.actual ?
      'Your own spend is used, so choose \u201cOther expenses\u201d, not the flat rate. Send copies of receipts or other proof that you paid.' :
      'Choose \u201cUniform, work clothing and tools\u201d. No receipts are needed for the flat rate.';
    $('tm-claim').hidden = r.selfAssessment;
    $('tm-sa').hidden = !r.selfAssessment;
    $('tm-why').textContent = r.why;
    $('tm-tag').textContent = tag(r);
    // No £0 and no "nothing to claim" while a needed box is empty or wrong: a dash, and which part is waiting.
    var none = r.unfinished && !r.total;
    $('tm-big').textContent = none ? '\u2013' : money(r.total);
    $('tm-split').textContent = 'Marriage Allowance: ' + (r.missing ? 'not counted' : money(r.marriage));
    $('tm-split2').textContent = 'Work costs: ' + (r.held || r.unread ? 'not counted' : money(r.work));
    r.rows.forEach(function (row) { $('tm-y' + row.year).textContent = none ? '\u2013' : money(row.total); });
    $('tm-bar').textContent = none ? tag(r) : (!touched ? 'Example: ' : r.unfinished ? 'So far: ' : /^Estimate:/.test(tag(r)) ? 'Estimate, income not checked: ' : tag(r) === 'Your estimate' ? 'Your estimate: ' : 'Part example: ') + money(r.total);
    $('tm-go-m').hidden = !r.marriage;
    $('tm-go-w').hidden = !r.work;
    $('tm-go-none').hidden = !!(r.marriage || r.work);
    $('tm-none').textContent = r.unfinished ? 'Not finished: fill in the box above first' : 'Nothing to claim on these answers';
  }
  function start() {
    where = 'uk'; married = true; worker = 'high'; mYears = {}; wYears = {}; touched = false; mine = {};
    YEARS.forEach(function (y) { mYears[y] = wYears[y] = !(closed2022 && y === 2022); });
    form.reset();
    var health = names.filter(function (n) { return n.indexOf('Health') === 0; })[0];
    options($('tm-ind'), [['no', 'No uniform or work tools'], ['other', 'My job is not listed']].concat(names.map(function (n) {
      return [n, n.indexOf('Health') === 0 ? 'Health and care' : n.replace(/ \(.*\)$/, '')];
    })), health);
    jobs();
    var i = data.industries[health].map(function (j) { return j[0].indexOf('Nurses') === 0; }).indexOf(true);
    $('tm-job').value = String(i);
    options($('tm-band'), BANDS.uk, 'basic');
    press(); render();
  }
  function own(el) { mine[/^tm-(ind|job|shoes|tights)$/.test(el.id) ? 'job' : el.id] = true; touched = true; }
  function changed(el) { if (el) own(el); press(); touched = true; render(); }
  /* Half a number (4 on the way to 40000) is not an answer: wait for a pause, or for the visitor to leave the box.
     The short wait on leaving lets a tap land before any note appears and moves what was tapped. */
  function later(ms) { clearTimeout(timer); late = false; timer = setTimeout(function () { if (held) late = true; else render(); }, ms); }
  /* A slow press: nothing may move while the button is down, or the click is lost. The update waits for the release. */
  function release() { if (!held) return; held = false; if (late) later(200); }
  document.addEventListener('pointerdown', function (e) { held = e.button === 0 && e.target.tagName !== 'SELECT'; if (!held && late) later(200); }, true);
  ['pointerup', 'pointercancel', 'contextmenu', 'dragend', 'keydown'].forEach(function (t) { document.addEventListener(t, release, true); });
  document.addEventListener('pointermove', function (e) { if (!e.buttons) release(); }, true);   // let go outside the window
  function settle() { if (timer) render(); }
  form.addEventListener('submit', function (e) { e.preventDefault(); });
  form.addEventListener('input', function (e) {
    if (e.target.tagName !== 'INPUT') return;
    if (e.target.type === 'checkbox') changed(e.target); else { own(e.target); later(900); }
  });
  form.addEventListener('change', function (e) { if (e.target.id === 'tm-ind') jobs(); if (e.target.tagName === 'SELECT') changed(e.target); else if (timer) later(200); });
  form.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.id === 'tm-reset') { start(); return; }
    var w = b.getAttribute('data-where'), m = b.getAttribute('data-married'), a = b.getAttribute('data-my'), c = b.getAttribute('data-wy'), k = b.getAttribute('data-worker');
    if (w && w !== where) { where = w; options($('tm-band'), BANDS[w], w === 'sc' ? 's20' : 'basic'); }
    if (m) married = m === 'yes';
    if (k) worker = k;
    if (a) mYears[a] = !mYears[a];
    if (c) wYears[c] = !wYears[c];
    changed();
  });
  function copy(text, btn) {
    var was = btn.getAttribute('data-was') || btn.textContent; btn.setAttribute('data-was', was);
    function done(ok) { btn.textContent = ok ? 'Copied' : 'Select and copy'; setTimeout(function () { btn.textContent = was; }, 1600); }
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(false); });
    else done(false);
  }
  $('tm-copy').addEventListener('click', function () { copy($('tm-prompt').textContent, this); });
  $('tm-record').addEventListener('click', function () {
    settle();
    copy([$('tm-tag').textContent, 'Estimate: ' + $('tm-big').textContent + ' (' + $('tm-split').textContent + ', ' + $('tm-split2').textContent + ')']
      .concat(last.rows.map(function (r) { return label(r.year) + ': ' + money(r.total) + ' (marriage ' + money(r.marriage) + ', work ' + money(r.work) + ')'; }),
        ['An estimate, not a decision by HMRC.']).join('\n'), this);
  });
  if (closed2022) each('[data-my="2022"],[data-wy="2022"]', function (b) { b.disabled = true; });
  start();
})(typeof window !== 'undefined' ? window : this);
