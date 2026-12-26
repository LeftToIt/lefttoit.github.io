window.LOS={"vodafone": [2.5, 1.8], "basics": [1.5, 1.0], "ee": [2.5, 1.5], "eePhone": [4.0, 1.5], "eeOver": [2.5, 4.0], "o2": [2.5, 0.75], "three": [1.8, 1.9, 2.3, 1.0, 1.25, 1.5]};
/* Leave now or wait? Runs in the browser only; nothing typed is sent or stored.
   Built by build_leave.py, which puts window.LOS (every mobile rise figure for EE, O2, Vodafone and Three, read from phone-checker/src/rises.json) in front. */
(function () {
  'use strict';
  var D = window.LOS, $ = function (id) { return document.getElementById(id); };
  var form = $('lf'), service = 'mobile', provider = 'ee', picker = null, dirty = false;
  var PROVIDERS = {
    mobile: [['ee', 'EE'], ['o2', 'O2'], ['three', 'Three'], ['vodafone', 'Vodafone'], ['bt', 'BT'], ['sky', 'Sky']],
    broadband: [['ee', 'EE'], ['bt', 'BT'], ['sky', 'Sky'], ['virgin', 'Virgin Media'], ['vodafone', 'Vodafone'], ['talktalk', 'TalkTalk'], ['plusnet', 'Plusnet'], ['three', 'Three']]
  };
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  function iso(s) { var p = String(s || '').split('-'); return p.length === 3 ? new Date(+p[0], +p[1] - 1, +p[2]) : null; }
  function nice(d) { return d.getDate() + ' ' + MONTHS[d.getMonth()] + ' ' + d.getFullYear(); }
  function addMonths(d, n) { var x = new Date(d.getFullYear(), d.getMonth() + n, 1); x.setDate(Math.min(d.getDate(), new Date(x.getFullYear(), x.getMonth() + 1, 0).getDate())); return x; }
  function today() { var n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); }
  function gbp(n) { return (n < 0 ? '-£' : '£') + Math.abs(n).toFixed(2); }
  function mths(n) { return n + (n === 1 ? ' month' : ' months'); }
  function days(a, b) { return Math.round((b - a) / 864e5); }
  function about(n) { n = Math.abs(n); return n >= 0.005 && n < 1 ? gbp(n) : '£' + Math.round(n); }   /* pence under £1, so a real saving never reads £0 */
  /* K7: a box we cannot use gets a message beside it and no verdict. Nothing typed is changed or cleared. */
  var LABEL = { price: 'Monthly price now', months: 'Months left', 'new': 'New deal price', setup: 'New deal setup', signed: 'Date you signed up',
    quote: 'Fee your provider quoted', credit: 'Switching credit', hand: 'Phone payments owed', end: 'Exact end date' };
  var hints = {}, bad = [];
  function flag(k, msg) { bad.push({ k: k, msg: msg }); return 0; }
  /* o.blank: empty counts as 0. o.pos: must be more than 0. o.max, o.whole. "abc" in a number box reads as empty, or as badInput. */
  function num(k, o, msg) {
    var el = $('lf-' + k), s = String(el.value == null ? '' : el.value).replace(/^\s+|\s+$/g, ''), junk = !!(el.validity && el.validity.badInput);
    if (s === '' && !junk) return o.blank ? 0 : flag(k, msg);
    var v = Number(s);
    if (junk || !isFinite(v) || v < 0 || (o.pos && v <= 0) || (o.max != null && v > o.max) || (o.whole && v % 1)) return flag(k, msg);
    return v;
  }   /* the limits (£1,000 a month, £10,000 one-off) catch slips such as 3000 for 30.00, and stop a sum running to infinity */
  function showErrors() {
    Object.keys(LABEL).forEach(function (k) {
      var e = $('e-' + k), hit = bad.filter(function (b) { return b.k === k; })[0];
      if (hints[k] === undefined) hints[k] = e.textContent;
      var say = hit ? hit.msg : hints[k];
      if (e.textContent !== say) e.textContent = say;   /* only on a change, so a screen reader hears it once */
      e.className = hit ? 'err' : ''; $('lf-' + k).setAttribute('aria-invalid', hit ? 'true' : 'false');
    });
    if (bad.length && /^(quote|credit|hand|end)$/.test(bad[0].k)) $('lf-more').open = true;
  }
  function nameOf() { var r = PROVIDERS[service].filter(function (p) { return p[0] === provider; })[0]; return r ? r[1] : 'your provider'; }

  /* Inflation-linked terms: the Telecoms Consumer Charter (gov.uk, 19 June 2026) says April 2026 was the last such rise on the core
     subscription. It gives no pounds figure for those contracts, so none is shown until a letter or a provider page does. */
  var NOFIG = 'No figure found: check your letter.';

  /* the day the term ends: the exact date if given, else m months from today */
  function termEnd(m) { return iso($('lf-end').value) || addMonths(today(), m); }

  /* Vodafone: set amounts by sign-up date, from its terms (FACT-CHECK.md, "Vodafone rises by sign-up date"). Terms that say "during your
     minimum period" give no figure for a term that is over by 1 April: all before 12 Nov 2025, and broadband until 11 Nov 2026. */
  function vodafoneRise(m, from, R) {
    var bb = service === 'broadband', now = from('2025-11-12'), basics = $('lf-vmob').value === 'basics';
    if (bb && $('lf-vplan').value === 'ess') return R(null, 3, 1, '', 'Vodafone Essentials Broadband has no yearly rise.');
    if (!from('2024-07-02')) return R(null, 3, 1, '', NOFIG);
    if (!now || (bb && !from('2026-11-12'))) {
      if (m === 0) return R(null, 3, 1, '', 'Vodafone gives no figure once your term has ended: check your letter.');
      if (termEnd(m) < new Date(2027, 3, 1)) return R(null, 3, 1, '', 'Your term ends before 1 April 2027 and Vodafone gives no figure after that: check your letter.');
    }
    return R(bb ? (now ? 3.5 : 3) : (basics ? D.basics : D.vodafone)[now ? 0 : 1], 3, 1);
  }

  /* April 2027 rise: {amt, month, day, why, note}. amt null = nothing to add for this contract. m = months left. */
  function riseFor(m) {
    var s = iso($('lf-signed').value) || today();
    function from(d) { return s >= iso(d); }
    /* EE and BT mobile: 31 March during the minimum term, 1 March once it has ended (EE’s annual price changes page) */
    var over = m === 0 || termEnd(m) < new Date(2027, 2, 1);
    function R(amt, month, day, note, why) { return { amt: amt, month: month, day: day, note: note || '', why: why || '' }; }
    /* EE, term over by 1 March or a 30-day plan: its latest amount, whenever you signed up (price-change-explained page, read 23 Dec 2026).
       Signed before 10 Apr 2024: only if the term is over today, because EE gives no figure for one still running at the March 2026 change. */
    function eeOver(latest, own) {
      if (!from('2024-04-10')) return m === 0 ? R(latest, 2, 1, 'EE’s latest amount. If you were still in contract in March 2026, yours may differ.') : R(null, 2, 1, '', NOFIG);
      return R(latest, 2, 1, own === latest ? '' : 'Once your term is over, EE uses its latest amount.');
    }
    if (service === 'mobile') {
      if (provider === 'ee') {
        var phone = $('lf-eeplan').value === 'phone', eeAmt = phone ? D.eePhone[from('2024-09-10') ? 0 : 1] : D.ee[from('2025-07-31') ? 0 : 1];
        if (over) return eeOver(D.eeOver[phone ? 1 : 0], eeAmt);
        return from('2024-04-10') ? R(eeAmt, 2, 31) : R(null, 2, 31, '', NOFIG);
      }
      if (provider === 'o2') return R(/^data/.test($('lf-o2plan').value) ? D.o2[1] : D.o2[0], 3, 1, 'O2 does not say which sign-up dates this covers: your contract wins.');
      if (provider === 'three') return threeRise(m, from, R, D.three[+$('lf-data').value], D.three[3 + +$('lf-data').value]);
      if (provider === 'vodafone') return vodafoneRise(m, from, R);
      if (provider === 'bt') return from('2024-04-10') ? (over ? R(2.5, 2, 1, 'BT’s summary for a 1-month plan gives 1 March.') : R(2.5, 2, 31)) : R(null, 2, 31, '', 'BT’s set amount is for products bought from 10 April 2024.');
      return R(null, 3, 1, '', 'We found no confirmed 2027 figure for Sky.');
    }
    if (provider === 'ee') {
      var bbAmt = $('lf-eebb').value === 'mobile' ? (from('2025-07-31') ? 4 : from('2024-09-10') ? 3 : 1.5) : from('2025-08-06') ? 4 : 3;
      if (over) return eeOver(4, bbAmt);
      return from('2024-04-10') ? R(bbAmt, 2, 31) : R(null, 2, 31, '', NOFIG);
    }
    if (provider === 'bt') return from('2024-04-10') ? R(4, 2, 31) : R(null, 2, 31, '', 'BT’s set amount is for products bought from 10 April 2024.');
    if (provider === 'sky') return R(null, 3, 1, '', 'We found no confirmed 2027 figure for Sky. Sky says prices may change.');
    if (provider === 'virgin') {
      if (!from('2025-01-09')) return R(null, 3, 1, '', NOFIG);
      return R(from('2025-10-03') ? 4 : 3.5, 3, 1, $('lf-signed').value === '2025-10-02' ? 'Virgin’s page gives both £3.50 and £4 for 2 October 2025: your contract wins.' : '');
    }
    if (provider === 'vodafone') return vodafoneRise(m, from, R);
    if (provider === 'talktalk') return from('2025-11-16') ? R(4, 3, 1) : from('2024-08-12') ? R(3, 3, 1) : R(null, 3, 1, '', m === 0 ? 'TalkTalk’s page gives £4 if you are out of contract: check your letter.' : NOFIG);
    if (provider === 'plusnet') return from('2025-08-05') ? R(4, 2, 31) : from('2024-07-11') ? R(3, 2, 31) : R(null, 2, 31, '', NOFIG);
    return threeRise(m, from, R, 3.5, 2);
  }

  /* Three: set amounts by sign-up date. Before 8 Sep 2024 they apply only once out of the minimum term. */
  function threeRise(m, from, R, newer, older) {
    if (from('2025-11-09')) return R(newer, 3, 1);
    if (from('2024-09-08')) return R(older, 3, 1);
    if (m === 0) return R(newer, 3, 1, 'This is Three’s figure if you were out of your minimum term on 31 March 2026.');
    return R(null, 3, 1, '', NOFIG);
  }

  /* Sky’s monthly early termination charge, broadband with line rental, ending on or after 1 April 2026 (standard prices). */
  var SKY = { ff75: ['Full Fibre 75', 26.79], ff100: ['Full Fibre 100', 21.43], ff150: ['Full Fibre 150', 22.89], ff300: ['Full Fibre 300', 20.21], ff500: ['Full Fibre 500', 22.69],
    giga: ['Full Fibre Gigafast', 23.12], ess: ['Sky Broadband Essential', 32.64], essp: ['Sky Broadband Essential Plus', 35.12], bff100: ['Sky Broadband Full Fibre 100', 27.38],
    bff300: ['Sky Broadband Full Fibre 300', 18.07], bgiga: ['Sky Broadband Gigafast', 29.98], sf35: ['Sky Broadband Superfast 35', 26.89], sf: ['Sky Broadband Superfast', 27.52],
    uf: ['Sky Broadband Ultrafast', 28.01], ufp: ['Sky Broadband Ultrafast Plus', 32.60], fupro: ['Sky Fibre Unlimited Pro (taken after 15 May 2019)', 48.48] };

  /* days to the exact end date, or null */
  function daysLeft() { var e = iso($('lf-end').value); return e ? days(today(), e) : null; }

  /* The term left when an exact end date falls inside a month: n = months with the part month by days (1 day = about 0.03),
     part = the size of that last month, say = "2 months 5 days". Otherwise n = m and say is empty. */
  function termLeft(m) {
    var now = today(), e = iso($('lf-end').value), from = addMonths(now, m - 1), to = addMonths(now, m);
    if (!m || !e || !(e > from && e < to)) return { n: m, part: 1, say: '' };
    var d = days(from, e), part = d / days(from, to);
    return { n: m - 1 + part, part: part, say: (m > 1 ? mths(m - 1) + ' ' : '') + d + (d === 1 ? ' day' : ' days') };
  }

  /* A part month: EE (daily rate) and Sky charge by days. The rest publish a sum per month left and do not say, so it counts as
     a whole month and the fee is shown as the most it should be. rem and riseIn count whole months; byDay has both by days. */
  /* Exit fee. kind: calc (published sum), ask (most it could be), quote, free, social, ended. most = an upper figure. */
  function feeFor(m, price, rem, riseIn, t, byDay) {
    var q = $('lf-quote').value;
    if (m === 0) return { kind: 'ended', fee: 0, lines: ['Your minimum term has ended: no exit fee.'] };
    if (String(q).replace(/\s/g, '') !== '' && isFinite(+q) && +q >= 0) return { kind: 'quote', fee: +q, lines: ['Exit fee your provider quoted: ' + gbp(+q) + ' (used instead of our estimate).'] };
    if ($('lf-unstated').checked) return { kind: 'free', fee: 0, lines: ['A rise that was not in your contract, or is bigger than it says: you get 30 days from when you are told to leave without exit fees. Exit fee £0.00.'] };
    if ($('lf-social').checked) return { kind: 'social', fee: 0, lines: ['Moving to your own provider’s social tariff because you are eligible: you should be able to switch without a penalty. Exit fee £0.00 (confirm first).'] };
    var whole = 'You have ' + t.say + ' left. We count the part month as a whole one, so this is the most it should be.';
    function monthly(f) { if (t.say) { f.most = true; f.low = f.fee * t.n / m; f.lines.push(whole); } return f; }
    var daily = t.say && provider === 'ee' && (service === 'mobile' || $('lf-eebb').value === 'mobile');
    if (daily) { rem = byDay.rem; riseIn = byDay.riseIn; }
    var times = gbp(price) + (daily ? ' a month for ' + t.say : ' × ' + m);
    var sum = gbp(rem) + ' left to pay' + (riseIn ? ' (' + times + ', plus ' + gbp(riseIn) + ' in yearly rises)' : ' (' + times + ')');
    function pct(off, who) { return { kind: 'calc', fee: rem * (1 - off / 100), lines: [sum + '.', 'Less ' + who + '’s ' + off + '% early payment discount: −' + gbp(rem * off / 100) + '.', 'Estimated exit fee: ' + gbp(rem * (1 - off / 100)) + '.'] }; }
    if (service === 'mobile' && provider === 'ee') {
      var left = daysLeft();
      if (left === null ? m <= 1 : left <= 30) return { kind: 'calc', fee: 0, lines: ['EE charges no early termination fee with 30 days or fewer left. You still pay for service up to the day you switch.'] };
      return pct(4, 'EE');
    }
    if (service === 'broadband' && provider === 'ee' && $('lf-eebb').value === 'mobile') return pct(4, 'EE');
    if (provider === 'o2') {
      if (/refresh$/.test($('lf-o2plan').value)) return { kind: 'calc', fee: 0, lines: ['O2 Refresh: no early termination charge on the airtime plan. You still pay off the phone or device (in full within its first 24 months): put that under More, Phone payments owed.'] };
      return monthly(pct(4, 'O2'));
    }
    if (provider === 'three') return monthly(pct(3, 'Three'));
    if (service === 'broadband' && provider === 'vodafone') {
      if ($('lf-vplan').value === 'ess') return { kind: 'calc', fee: 0, lines: ['Vodafone Essentials Broadband: no early termination charge.'] };
      /* 80% is in the price plan from 12 Nov 2026. The Nov 2024 and Nov 2025 plans take off savings Vodafone gives no figure for: see "ask" below. */
      if (iso($('lf-signed').value) >= iso('2026-11-12')) return monthly({ kind: 'calc', fee: price * 0.8 * m, lines: ['80% of ' + gbp(price) + ' × ' + mths(m) + ' = ' + gbp(price * 0.8 * m) + '.'] });
    }
    if (service === 'broadband' && provider === 'talktalk' && $('lf-tt').value !== 'other') {
      var f = +$('lf-tt').value;
      return monthly({ kind: 'calc', fee: f * m, lines: ['TalkTalk’s listed charge ' + gbp(f) + ' × ' + mths(m) + ' = ' + gbp(f * m) + '.'] });
    }
    if (service === 'broadband' && provider === 'sky' && SKY[$('lf-sky').value]) {
      var p = SKY[$('lf-sky').value], sky = Math.ceil(Math.round(p[1] * t.n * 100) / 25) / 4;
      return { kind: 'calc', most: true, fee: sky, lines: ['Sky’s listed charge for ' + p[0] + ': ' + gbp(p[1]) + (t.say ? ' a month for ' + t.say : ' × ' + mths(m)) + ', rounded up to the next 25p = ' + gbp(sky) + '.', 'This is at standard price. Sky charges less if you pay an offer price, and works it out by days.'] };
    }
    var most = rem, less = '';
    if (service === 'mobile' && provider === 'bt') { most = rem * 0.99; less = ', less BT’s 1% discount = ' + gbp(most); }
    var why = provider === 'sky' ? (service === 'mobile' ? 'Sky lists a monthly charge for each Sky Mobile plan in its Early Termination Charges table (linked below).' : 'Find your package in Sky’s Early Termination Charges table (linked below).') :
      provider === 'vodafone' ? (service === 'mobile' ? 'Vodafone’s current mobile sum is not confirmed.' : 'Vodafone plans from before 12 November 2026 take off costs it saves, which we have no figure for.') :
      provider === 'virgin' ? 'Virgin’s estimate table is dated July 2023, so we do not use it.' :
      provider === 'talktalk' ? 'TalkTalk lists no charge for your package here.' :
      nameOf() + ' takes off costs it saves, which we have no figure for.';
    return { kind: 'ask', fee: most, lines: [why, 'Ask ' + nameOf() + ' for your exit fee and type it in. Until then we use the most it could be: ' + sum + less + '.'].concat(t.say ? [whole] : [],
      provider === 'vodafone' && riseFor(m).why === NOFIG && termEnd(m) >= new Date(2027, 3, 1) ? ['This leaves out any April 2027 rise: no figure found.'] : []) };
  }

  function calc() {
    bad = [];
    var price = num('price', { pos: true, max: 1000 }, 'Type your monthly price, e.g. 30.'), m = num('months', { max: 36, whole: true }, 'Type whole months, 0 to 36.'),
      nu = num('new', { pos: true, max: 1000 }, 'Type the new deal price, e.g. 10.'), setup = num('setup', { blank: true, max: 10000 }, 'Type 0 or more.'),
      sg = iso($('lf-signed').value), ed = $('lf-end').value ? iso($('lf-end').value) : null;
    if (!sg || isNaN(sg)) flag('signed', 'Pick the date you signed up.');
    else if (sg > today()) flag('signed', 'That date is in the future.');
    else if (sg.getFullYear() < 1990) flag('signed', 'Check the year.');
    var quote = num('quote', { blank: true, max: 10000 }, 'Type 0 or more, or leave blank.'), credit = num('credit', { blank: true, max: 10000 }, 'Type 0 or more, or leave blank.'),
      hand = service === 'mobile' ? num('hand', { blank: true, max: 10000 }, 'Type 0 or more, or leave blank.') : 0;
    if (ed && addMonths(today(), 36) < ed) flag('end', 'Over 36 months away. Check it.');
    var now = today(), rise = riseFor(m), t = termLeft(m), stay = [], riseIn = 0, riseDays = 0, share, years = [], until = iso($('lf-end').value), i, k, y;
    for (i = 1; i <= m; i++) {
      var bill = addMonths(now, i), count = 0;
      if (until && until < bill) bill = until;
      if (rise.amt != null) for (y = 2027; y <= bill.getFullYear(); y++) { var rd = new Date(y, rise.month, rise.day); if (rd > now && rd <= bill) { count++; if (years.indexOf(y) < 0) years.push(y); } }
      k = count * (rise.amt || 0);
      share = i === m ? t.part : 1;   /* a part month is paid for by days */
      riseIn += k; riseDays += k * share; stay.push((price + k) * share);
    }
    var rem = price * t.n + riseDays, fee = feeFor(m, price, price * m + riseIn, riseIn, t, { rem: rem, riseIn: riseDays });
    var stayT = rem + hand, swT = fee.fee + setup - credit + nu * t.n + hand, diff = stayT - swT, even = 0, cs = 0, cw = fee.fee + setup - credit;
    for (i = 0; i < m; i++) { cs += stay[i]; cw += nu * (i === m - 1 ? t.part : 1); if (cw <= cs + 0.001) { even = i + 1; break; } }
    return { bad: bad[0] || null, m: m, t: t, price: price, nu: nu, setup: setup, credit: credit, hand: hand, rise: rise, riseIn: riseDays, years: years, rem: rem, fee: fee, stayT: stayT, swT: swT, diff: diff, even: even, end: $('lf-end').value ? iso($('lf-end').value) : addMonths(now, m) };
  }

  var SAME = 1;   /* under £1 either way is "about the same", never a saving */
  function text(id, t) { $(id).textContent = t; }
  function list(id, rows) { var u = $(id); u.textContent = ''; rows.forEach(function (r) { var li = document.createElement('li'); li.textContent = r; u.appendChild(li); }); }

  /* The one answer: leave, stay, same (under £1 either way) or ask (we only hold the most the fee could be, and the real one decides it).
     at = the exit fee at which both sides cost the same. saves = pounds saved by the best option (a month once the term has ended). */
  function bestOf(r) {
    if (r.fee.kind === 'ended') {
      var mo = r.price - r.nu, back = r.setup - r.credit;
      if (Math.abs(mo) <= 0.004) return { best: back > 0.004 ? 'stay' : 'same', saves: 0 };
      if (mo > 0 && back > mo * 24) return { best: 'stay', saves: 0, slow: Math.ceil(back / mo - 1e-9) };
      return { best: mo > 0 ? 'leave' : 'stay', saves: Math.abs(mo), pay: mo > 0 && back > 0.004 ? Math.ceil(back / mo - 1e-9) : 0 };
    }
    var most = r.fee.kind === 'ask' || !!r.fee.most, at = r.fee.fee + r.diff, low = r.fee.low || 0;
    if (r.diff >= SAME) return { best: 'leave', saves: r.diff, least: most };
    if (!most) return Math.abs(r.diff) < SAME ? { best: 'same', saves: 0 } : { best: 'stay', saves: -r.diff };
    if (at - low < SAME) return { best: 'stay', saves: Math.max(0, low - at), least: true };
    return { best: 'ask', saves: 0, at: at };   /* at the lowest fee it could be, leaving would save £1 or more */
  }
  /* The two options side by side: the best one green with a tick and the word, the other red with what it costs you. */
  function option(id, amount, note, how) { text(id + '-amt', amount); text(id + '-cap', note); $(id).className = 'opt ' + how; }

  function render() {
    var r = calc(), big, sub, k = r.fee.kind, most = k === 'ask' || !!r.fee.most, bb = service === 'broadband';
    showErrors();
    $('nx-mobile').hidden = bb; $('nx-bb').hidden = !bb;
    if (r.bad) {   /* no verdict from a box we cannot use */
      option('op-l', '–', 'Fix the box', 'even'); option('op-s', '–', 'to see it', 'even'); text('lv-exit', 'No answer until that box is fixed.'); text('nx-do', 'Fix the box marked above first.');
      text('lv-swl', 'Leave now'); text('lv-stl', 'Stay to the end'); text('lv-swb', '\u00a0'); text('lv-stb', '\u00a0');
      text('lv-tag', 'Check “' + LABEL[r.bad.k] + '”'); text('lv-big', 'One box to fix'); text('lv-sub', r.bad.msg);
      text('lv-bar1', 'One box needs fixing'); text('lv-bar2', LABEL[r.bad.k]);
      text('lv-sw', '–'); text('lv-st', '–');
      text('lv-rise', '2027 rise: shows when the box is fixed.'); text('lv-even', 'Break-even: shows when the box is fixed.');
      list('lv-sum', ['Fix the box marked above to see the sum.']); list('lv-notes', []); $('lv-notes').hidden = true;
      text('lv-end', 'Your term end date shows here.'); $('lv-calrow').hidden = true;
      $('nx-ad').hidden = true;
      return;
    }
    var b = bestOf(r), best = b.best, ended = k === 'ended', nofee = !ended && r.fee.fee < 0.005 && !most, win = '✓ Best', at = b.at ? about(b.at) : '';
    big = best === 'leave' ? 'Best: leave now' : best === 'stay' ? 'Best: stay' : best === 'ask' ? 'Ask for your fee' : 'Same cost either way';
    if (ended) {
      sub = best === 'leave' ? 'Saves about ' + about(b.saves) + ' a month.' + (b.pay > 1 ? ' Setup paid back by month ' + b.pay + '.' : '') :
        b.slow ? 'The setup cost takes ' + b.slow + ' months to earn back.' : best === 'stay' ? (b.saves ? 'The new deal costs ' + about(b.saves) + ' a month more.' : 'The new deal costs the same, plus setup.') : 'Both cost the same each month.';
    } else {
      sub = best === 'ask' ? 'Under ' + at + ', leave now. Over ' + at + ', stay.' : best === 'same' ? 'There’s under £1 in it, so it’s your call.' :
        best === 'leave' ? (b.least ? 'Even at the highest fee, leaving saves you ' + about(b.saves) + '.' : 'Leaving saves you about ' + about(b.saves) + '.') :
        (b.least ? (b.saves >= SAME ? 'Staying saves at least ' + about(b.saves) + '. Switch when your contract ends.' : 'Staying is cheaper, even with no exit fee.') : 'Staying saves you about ' + about(b.saves) + '. Switch when your contract ends.');
    }
    text('lv-big', big); text('lv-sub', sub);
    var more = b.slow ? 'slow to pay back' : ended && !b.saves ? 'plus setup' : b.saves >= 0.005 ? (b.least ? 'at least ' : '') + about(b.saves) + ' more' : 'costs more';
    if (best === 'ask') { option('op-l', 'Under ' + at, 'exit fee', 'even'); option('op-s', 'Over ' + at, 'exit fee', 'even'); }
    else {
      option('op-l', gbp(ended ? r.nu : r.swT), best === 'leave' ? win : best === 'same' ? 'about the same' : more, best === 'leave' ? 'win' : best === 'same' ? 'even' : 'lose');
      option('op-s', gbp(ended ? r.price : r.stayT), best === 'stay' ? win : best === 'same' ? 'about the same' : more, best === 'stay' ? 'win' : best === 'same' ? 'even' : 'lose');
    }
    /* phone payments are owed if you leave, so this line counts them */
    text('lv-exit', (best === 'ask' ? '' : ended ? 'Cost a month. ' : 'Cost to contract end. ') +
      (ended || nofee ? (r.hand ? 'No exit fee, but ' + about(r.hand) + ' phone still owed.' : ended ? 'No exit fee: your term has ended.' : 'No exit fee if you leave now.') :
        'Exit fee now: ' + (most ? 'at most ' : '') + 'about ' + about(r.fee.fee) + (r.hand ? ', plus ' + about(r.hand) + ' phone.' : '.')));
    text('lv-bar1', big);
    text('lv-bar2', best === 'ask' ? 'Under ' + at + ' leave, over ' + at + ' stay' : best === 'same' ? 'Under £1 in it' : b.saves >= 0.005 ? 'Saves ' + (b.least ? 'at least ' : 'about ') + about(b.saves) + (ended ? ' a month' : '') : ended ? 'Setup cancels the saving' : 'Leaving costs more');
    text('lv-tag', dirty ? 'Your figures' : 'Example: change to yours');
    text('lv-sw', gbp(ended ? r.nu + 0 : r.swT)); text('lv-st', gbp(ended ? r.price : r.stayT));
    text('lv-swl', ended ? 'New deal, a month' : 'Leave now'); text('lv-swb', best === 'leave' ? win : '\u00a0');
    text('lv-stl', ended ? 'Now, a month' : 'Stay to the end'); text('lv-stb', best === 'stay' ? win : '\u00a0');
    text('nx-do', best === 'leave' ? 'Best: leave now. Check your exit fee, then switch.' : best === 'stay' ? (ended ? 'Best: stay, unless you find a cheaper deal.' : 'Best: stay. Add your end date to your calendar, then switch.') :
      best === 'ask' ? 'Get your exit fee, then type it in above.' : 'Stay or go: the cost is about the same.');
    var rl;
    if (r.rise.amt == null) rl = '2027 rise: not added. ' + r.rise.why;
    else {
      var day = r.rise.day + ' ' + MONTHS[r.rise.month] + ' ', adds;
      if (r.years.length > 1) adds = 'Your term also reaches ' + r.years.slice(1).map(function (y) { return day + y; }).join(' and ') + ': we assume the same rise again. Together they add ' + gbp(r.riseIn) + ' to staying.';
      else adds = r.riseIn ? 'It adds ' + gbp(r.riseIn) + ' to staying.' : r.m ? 'Your term ends before it bites.' : 'Out of contract, check your own letter.';
      rl = '2027 rise: ' + gbp(r.rise.amt) + ' a month from ' + day + '2027. ' + adds + (r.rise.note ? ' ' + r.rise.note : '');
    }
    text('lv-rise', rl);
    var back = r.setup - r.credit, gain = r.price - r.nu;
    text('lv-even', ended ? (gain <= 0.004 ? 'Break-even: never, the new deal is not cheaper.' : back <= 0 ? 'Break-even: straight away.' : 'Break-even: month ' + Math.ceil(back / gain - 1e-9) + ' on the new deal.') :
      r.even && r.diff > -0.5 ? (r.t.say ? 'Break-even: within month ' + r.even + '.' : 'Break-even: month ' + r.even + ' of ' + r.m + '.') : 'Break-even: not before your term ends.');
    var rows = r.fee.lines.slice();
    if (!ended) {
      var nd = r.nu * r.t.n, forT = r.t.say ? ' a month for ' + r.t.say : '';
      rows.push('New deal: ' + gbp(r.nu) + (forT || ' × ' + mths(r.m)) + ' = ' + gbp(nd) + '.');
      if (r.setup) rows.push('Setup cost: +' + gbp(r.setup) + ' (counted on the switching side only).');
      if (r.credit) rows.push('Switching credit: −' + gbp(r.credit) + '.');
      if (r.hand) rows.push('Phone payments still owed: +' + gbp(r.hand) + ' on both sides.');
      rows.push('Leave now: ' + gbp(r.fee.fee) + ' + ' + gbp(nd) + (r.setup ? ' + ' + gbp(r.setup) : '') + (r.credit ? ' − ' + gbp(r.credit) : '') + (r.hand ? ' + ' + gbp(r.hand) : '') + ' = ' + gbp(r.swT) + '.');
      rows.push('Stay: ' + gbp(r.price) + (forT || ' × ' + r.m) + (r.riseIn ? ' + ' + gbp(r.riseIn) + (r.years.length > 1 ? ' rises' : ' rise') : '') + (r.hand ? ' + ' + gbp(r.hand) + ' phone' : '') + ' = ' + gbp(r.stayT) + '.');
    } else if (r.hand) rows.push('Phone payments still owed: ' + gbp(r.hand) + ', whether you switch or stay.');
    list('lv-sum', rows);
    var notes = [];
    if (provider === 'sky') notes.push('Sky: the 2027 price change is not confirmed.' + (service === 'mobile' ? ' A Sky Mobile 30-day plan has no exit fee.' : ''));
    if (service === 'mobile' && provider === 'vodafone') notes.push('Vodafone mobile: current leaving terms are not confirmed. Ask for your figure.');
    if (provider === 'vodafone') notes.push('Bought your Vodafone plan at Currys? Your dates and rise can differ: check your letter.');
    if (ended) notes.push('If you only cancel, you may still pay up to 30 days’ notice. Switching with a code or One Touch Switch stops charges on the switch date.');
    list('lv-notes', notes); $('lv-notes').hidden = !notes.length;
    text('lv-end', r.m ? 'Term ends about ' + nice(r.end) + '.' : 'Your term has already ended.');
    $('lv-calrow').hidden = !r.m;   /* the whole row: the shell forces a bare hidden button back on screen */
    /* the plain Ofcom link is always the first next step; the Vodafone lines join it below only when the result says leaving pays */
    var pays = best === 'leave' && k !== 'ask';   /* never beside a fee we do not know (README) */
    $('nx-ad').hidden = !(bb && provider !== 'vodafone' && pays);
  }

  function fields() {
    $('w-hand').hidden = service !== 'mobile';
    $('w-eeplan').hidden = !(service === 'mobile' && provider === 'ee');
    $('w-data').hidden = !(service === 'mobile' && provider === 'three');
    $('w-tt').hidden = !(service === 'broadband' && provider === 'talktalk');
    $('w-o2plan').hidden = provider !== 'o2';
    $('w-eebb').hidden = !(service === 'broadband' && provider === 'ee');
    $('w-vmob').hidden = !(service === 'mobile' && provider === 'vodafone');
    $('w-vplan').hidden = !(service === 'broadband' && provider === 'vodafone');
    $('w-sky').hidden = !(service === 'broadband' && provider === 'sky');
    Array.prototype.forEach.call(document.querySelectorAll('[data-svc]'), function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-svc') === service)); });
  }
  function mountPicker() {
    var old = $('lf-who'), el = document.createElement('div'); el.id = 'lf-who'; old.parentNode.replaceChild(el, old);
    var items = PROVIDERS[service].map(function (p) { return { id: p[0], name: p[1] }; });
    picker = window.LTIPicker.mount(el, {
      items: items, topTiles: items.map(function (i) { return i.id; }), notSure: false, label: 'Who are you with now?',
      onPick: function (item, child, how) { if (how === 'clear') return; if (item) { provider = item.id; } if (how !== 'initial') { dirty = true; text('lv-calsaid', ''); } mark(); fields(); render(); },
    });
    mark();
  }
  /* every name stays on screen with the chosen one pressed, so the row never changes size */
  function mark() {
    var el = $('lf-who'), row = el.querySelector('.ltp-row');
    if (!row) { picker.clear(); row = el.querySelector('.ltp-row'); }
    Array.prototype.forEach.call(row.querySelectorAll('[data-id]'), function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-id') === provider)); });
  }

  Array.prototype.forEach.call(document.querySelectorAll('[data-svc]'), function (b) {
    b.addEventListener('click', function () { var v = b.getAttribute('data-svc'); if (v === service) return; service = v; provider = 'ee'; dirty = true; text('lv-calsaid', ''); mountPicker(); fields(); render(); });
  });
  function changed(e) {
    dirty = true; text('lv-calsaid', '');   /* the saved file was for the old figures */
    if (e.target.id === 'lf-end' && e.target.value) {
      var end = iso(e.target.value), now = today(), n = 0; while (n < 36 && addMonths(now, n) < end) n++;  /* part months round up */
      if (end && !isNaN(end) && !(addMonths(now, 36) < end)) $('lf-months').value = n;   /* a date over 36 months away is flagged in calc() */
    }
    if (e.target.id === 'lf-months') $('lf-end').value = '';
    render();
  }
  form.addEventListener('input', changed); form.addEventListener('change', changed);
  form.addEventListener('submit', function (e) { e.preventDefault(); });
  $('lf-reset').addEventListener('click', function () { form.reset(); service = 'mobile'; provider = 'ee'; dirty = false; mountPicker(); fields(); render(); text('lv-calsaid', ''); });
  $('lv-cal').addEventListener('click', function () {
    var r = calc(); if (r.bad || !r.m) return;   /* never a calendar file for a term that has ended */
    var p = function (n) { return (n < 10 ? '0' : '') + n; }, d = function (x) { return '' + x.getFullYear() + p(x.getMonth() + 1) + p(x.getDate()); };
    var next = new Date(r.end.getFullYear(), r.end.getMonth(), r.end.getDate() + 1);
    var ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Left To It//Leave or stay//EN', 'BEGIN:VEVENT', 'UID:' + d(r.end) + '-' + service + '-' + provider + '@lefttoit.com',
      'DTSTAMP:' + d(today()) + 'T000000Z', 'DTSTART;VALUE=DATE:' + d(r.end), 'DTEND;VALUE=DATE:' + d(next),
      'SUMMARY:' + nameOf() + ' ' + service + ' contract ends', 'DESCRIPTION:Compare deals and switch. https://lefttoit.com/leave-or-stay/',
      'BEGIN:VALARM', 'TRIGGER:-P30D', 'ACTION:DISPLAY', 'DESCRIPTION:Contract ends in 30 days', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR', ''].join('\r\n');
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })); a.download = 'contract-end.ics'; document.body.appendChild(a); a.click(); a.remove();
    text('lv-calsaid', 'Calendar file saved. Open it to add the date.');
  });
  $('lv-copy').addEventListener('click', function () {
    var b = this, t = $('lv-prompt').textContent;
    function done(ok) { b.textContent = ok ? 'Copied' : 'Select and copy'; setTimeout(function () { b.textContent = 'Copy prompt'; }, 2000); }
    if (navigator.clipboard) navigator.clipboard.writeText(t).then(function () { done(true); }, function () { done(false); }); else done(false);
  });
  /* the bar repeats the answer only once the answer box has gone off screen or under the pinned site header,
     so it never covers the first screen and there is never a moment with no answer in view */
  function bar(on) { $('lv-bar').className = on ? 'lbar' : 'lbar off'; }
  var head = document.querySelector ? document.querySelector('header') : null, under = head && head.offsetHeight ? head.offsetHeight : 0;
  if (window.IntersectionObserver) new window.IntersectionObserver(function (es) { bar(es[es.length - 1].intersectionRatio < 0.6); }, { rootMargin: '-' + under + 'px 0px 0px 0px', threshold: 0.6 }).observe($('lv-box')); else bar(true);
  mountPicker(); fields(); render();
})();
