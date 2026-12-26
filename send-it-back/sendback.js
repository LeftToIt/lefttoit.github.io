/* Send it back. Shop windows read 26 December 2026 on each shop's own page (sources in README.md). Nothing typed leaves the page.
   The logic above the "page" line is pure: test_dates.js runs it in node. */
(function () {
  'use strict';

  /* days: the shop's usual window (null = we have no page we opened that states it).
     from: 'got' = counted from delivery, 'buy' = counted from the purchase date (also used when the source does
     not say which: the earlier date is the safer one). dispatch: online orders count from a date we do not ask for.
     refund: money back only within this many days of buying; after that exchange or gift card.
     x: Christmas extension: bought a..b (open:true = the source gave no end date, we stop at 24 December), back by 'by'.
     online: online orders only. gift: gifts only, so it is told in a note and never used as the date.
     src: 'own' = the shop's own page; 'round' = a news round-up, not the shop's page (none now: those shops wait in parked-shops.js).
     note: shown with the answer. row, usual: wording for the "Each shop's dates" list. */
  var SHOPS = {
    amazon: { n: 'Amazon', days: 30, from: 'got', x: { a: '2026-11-01', b: '2026-12-25', by: '2027-01-31' }, src: 'own',
      note: 'Most items, not all: the product page shows the return date. Amazon Haul has its own rules.', row: 'most items, not Amazon Haul' },
    dunelm: { n: 'Dunelm', days: 28, from: 'buy', x: { a: '2026-10-12', b: '2026-12-24', by: '2027-01-31' }, src: 'own',
      note: 'Personalised or made to measure items and live plants: only if faulty. Bedding, cosmetics and other hygiene items must be unused with seals intact.',
      row: 'some items only if faulty or still sealed' },
    ikea: { n: 'IKEA', days: 365, from: 'buy', src: 'own' },
    jd: { n: 'JD Sports', days: 28, from: 'got', x: { a: '2026-11-01', b: '2026-12-24', open: true, by: '2027-01-22' }, src: 'own',
      note: 'Take your receipt. JD says returns run from 1 November to 22 January; we take that as things bought from 1 November. Items sent direct by a brand, such as adidas or The North Face, go back to that brand within 28 days of delivery.',
      row: 'items sent direct by a brand, such as adidas, go back to that brand within 28 days of delivery' },
    jl: { n: 'John Lewis', days: 30, from: 'got', x: { a: '2026-10-01', b: '2026-12-24', by: '2027-01-23', gift: true }, src: 'own',
      note: 'Not covered, unless faulty or your legal 14 days apply: food and hampers, live plants, personalised or made to measure items, bedding, earrings and underwear. Beauty and swimwear need the seal intact.',
      row: 'not food, hampers, live plants, personalised items, bedding, earrings or underwear unless faulty; beauty and swimwear only if still sealed' },
    mands: { n: 'M&S', days: 28, from: 'buy', x: { a: '2026-10-22', b: '2026-12-24', open: true, by: '2027-01-17' }, src: 'own',
      note: 'Full price items only. Sale items have 14 days and no Christmas extension. Not covered, unless faulty or your legal 14 days apply: food, hampers, wine, flowers, plants, and personalised or made to measure items. Beauty, toiletries, swimwear, pillows and duvets must be unopened with the seal intact. Furniture: ask first, as the M&S page is not clear.',
      row: 'full price items only: sale items have 14 days and no Christmas extension; not food, hampers, wine, flowers, plants or personalised items; beauty, toiletries, swimwear, pillows and duvets only if still sealed; ask first about furniture' },
    next: { n: 'Next', days: 28, from: 'got', x: { a: '2026-10-23', b: '2026-12-25', by: '2027-01-05' }, src: 'own',
      note: 'Returns made on or before 24 December follow the usual 28 days. The 5 January date does not cover Outlet or Clearance store buys, or Christmas decorations.',
      row: 'the Christmas date does not cover Outlet or Clearance store buys, or Christmas decorations' },
    zara: { n: 'Zara', days: 30, from: 'buy', dispatch: true, src: 'own', usual: '30 days (online from dispatch, in a shop from purchase)' },
    other: { n: 'Another shop', days: null, note: 'Many shops give longer for Christmas buys: check the shop’s own returns page.' }
  };
  var EXAMPLE = { shop: 'jl', buy: '2026-12-18', got: '2026-12-22', how: 'online' };

  function ms(iso) {
    var m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(iso || '');
    if (!m || +m[1] < 2020 || +m[1] > 2100) return null;
    var t = Date.UTC(+m[1], +m[2] - 1, +m[3]);
    return new Date(t).toISOString().slice(0, 10) === iso ? t : null;
  }
  function add(iso, days) { return new Date(ms(iso) + days * 864e5).toISOString().slice(0, 10); }
  var DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var MONTH = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  function short(iso) { var d = new Date(ms(iso)); return d.getUTCDate() + ' ' + MONTH[d.getUTCMonth()] + ' ' + d.getUTCFullYear(); }
  function long(iso) { var d = new Date(ms(iso)); return DAY[d.getUTCDay()] + ' ' + d.getUTCDate() + ' ' + MONTH[d.getUTCMonth()] + ' ' + d.getUTCFullYear(); }

  /* st: {shop, buy, got, how:'online'|'store'}. Either date is enough.
     In a shop only the purchase date counts: 'got' is ignored.
     Returns {big, text, notes[], end?, kind?, passed?, legal?, xmas?}. kind: 'shop' | 'law' | 'gift' (only a gift can still go back).
     No end when only an order date could tell: big then asks for it.
     end = the last day we can stand behind; legal = last day to tell an online seller. */
  function answer(st, today) {
    var s = SHOPS[st.shop] || SHOPS.other, buy = ms(st.buy) === null ? null : st.buy, got = ms(st.got) === null ? null : st.got;
    var notes = [], online = st.how !== 'store';
    if (!online) got = null;
    if (!buy && !got) return { big: 'Add a date', text: online ? 'The day you ordered it or the day it arrived.' : 'The day you bought it.', notes: notes };
    if (buy && got && got < buy) return { big: 'Check your dates', text: 'It can’t arrive before you ordered it.', notes: notes };
    var bought = buy || got, end = null, why = '', xmas = false, exchange = false, gift = null;
    var need = online && !buy && s.from === 'buy'; /* the shop counts from a day we were not given: no date from its usual days */
    if (need) {
      if (s.dispatch) notes.push('Add the order date. ' + s.n + ' counts ' + s.days + ' days from dispatch, so counting from delivery would give a date that is too late.');
    } else if (s.days) {
      end = add(s.from === 'got' ? (got || buy) : bought, s.days);
      why = s.n + '’s usual ' + s.days + ' days';
    }
    if (s.dispatch && !online) notes.push('In a shop, ' + s.n + ' counts ' + s.days + ' days from purchase.');
    if (s.dispatch && online && buy) notes.push(s.n + ' counts from the day your order is dispatched, so you may have a little longer.');
    var x = s.x;
    if (x && bought >= x.a && bought <= x.b && !(x.online && !online)) {
      if (x.gift) {
        if (x.by >= today) { gift = x.by; notes.push('If it was bought as a gift and is unwanted or unsuitable, you have until ' + long(x.by) + '.'); }
      }
      else if (!end || x.by > end) { end = x.by; why = s.n + '’s Christmas returns date'; xmas = true; }
      if (!buy) notes.push('This assumes you ordered on or after ' + long(x.a) + '. Add the order date to check.');
      if (x.open) notes.push('Our source gives no last buying day. We count buys up to 24 December.');
    }
    /* Ask for the other date only where it could change the date shown. */
    if (need && !s.dispatch && (!xmas || s.refund)) notes.unshift('Add the order date: ' + s.n + ' counts its usual ' + s.days + ' days from then.');
    if (got && !buy && !need && x && !x.gift && got > x.b && (!end || x.by > end)) /* delivered after the Christmas window closed, maybe ordered inside it */
      notes.unshift('Add the order date: if you ordered from ' + short(x.a) + ' to ' + short(x.b) + ', you have until ' + long(x.by) + '.');
    if (end && s.from === 'got' && !got && online) {
      if (!xmas) notes.unshift('Add the delivery date: ' + s.n + ' counts from then, which may give you longer.');
      else if (add(today, s.days) > end) notes.unshift('If it arrived after ' + short(add(end, -s.days)) + ', add the delivery date: the usual ' + s.days + ' days would then end later.');
    }
    if (s.refund && end) {
      var money = add(bought, s.refund);
      if (money >= end) { why = s.n + '’s ' + s.refund + ' days for a refund'; notes.push('After that it is exchange or gift card only.'); }
      else if (money >= today) {
        notes.push('After that it is exchange or gift card only, until ' + long(end) + '.');
        end = money; why = s.n + '’s ' + s.refund + ' days for a refund';
      } else {
        exchange = true; why = 'Exchange or gift card only';
        notes.push('The ' + s.refund + ' days for a refund ended on ' + long(money) + '.');
      }
    }
    if (s.note) notes.push(s.note);
    if (s.src === 'round' && end) notes.push('This comes from a news round-up, not ' + s.n + '’s own page. ' + (online ? 'Check your order email.' : 'Check your receipt or ask in the shop.'));

    var legal = null;
    if (online) {
      if (got) legal = add(got, 14);
      else notes.push('Add the delivery date to see your legal 14 days too.');
    }
    var r = { notes: notes, legal: legal, xmas: xmas, exchange: exchange };
    var last = end, kind = 'shop';
    if (legal && (!last || legal > last)) { last = legal; kind = 'law'; why = 'Your legal right: 14 days from delivery to tell them'; r.exchange = false; }
    if (!last) {
      r.big = 'Ask the shop';
      r.text = !online ? 'We have no date for this one. The law gives no right to return a shop purchase because you changed your mind.'
        : 'We have no date for this one. Add the delivery date for your legal 14 days.';
      return r;
    }
    /* Delivery date only: the latest day any order date could give. Never "Passed" before that. */
    var late = null, atmost = '';
    if (got && !buy) {
      if (s.from === 'buy') late = add(got, s.days);
      if (x && !x.gift && got >= x.a && (!late || x.by > late)) late = x.by;
    }
    if (last < today && (late || (kind === 'law' && !end))) {
      r.notes = s.note ? [s.note] : []; /* the others are about a date no longer shown */
      if (!late || late >= today) {
        r.big = late ? 'Add the order date' : 'Ask the shop';
        r.text = (legal < today ? 'Your legal 14 days ended on ' + short(legal) + '. ' : '') + (!late ? 'We have no return date for this shop, and it may give longer.'
          : (need ? s.n + ' goes by the ' + (s.dispatch ? 'dispatch' : 'order') + ' date' : s.n + '’s Christmas date depends on the day you ordered') + ', so you may still have time.');
        return r;
      }
      if (late > last) { last = late; kind = 'shop'; atmost = 'That’s the latest it could be. '; }
    }
    r.end = last; r.kind = kind;
    var left = Math.round((ms(last) - ms(today)) / 864e5);
    if (left < 0 && gift) {
      r.end = gift; r.kind = 'gift'; r.big = long(gift);
      r.text = 'Only for a gift that is unwanted or unsuitable. If it wasn’t a gift, your last day was ' + short(last) + ': ask anyway.';
      r.notes = notes.filter(function (t) { return t.indexOf('If it was bought as a gift') !== 0; });
    } else if (left < 0) {
      r.passed = true; r.big = 'Passed: ' + short(last);
      r.text = atmost + 'Ask anyway. If it’s faulty, you have other rights that this date does not cover.';
    } else {
      r.big = long(last);
      r.text = why + '. ' + (left === 0 ? 'That’s today.' : left + (left === 1 ? ' day' : ' days') + ' from today.') +
        (kind === 'law' ? ' You then have 14 days from telling them to send it back, unless they offer to collect it.' : '');
    }
    return r;
  }

  /* The example on the first screen, moved on with today once any date it shows has passed. */
  function example(today) {
    var ex = {}; for (var k in EXAMPLE) ex[k] = EXAMPLE[k];
    if (today > answer(ex, today).legal) { ex.buy = add(today, -12); ex.got = add(today, -8); }
    return ex;
  }
  function exampleLine(ex) { return 'Example: ' + SHOPS[ex.shop].n + ', ordered ' + short(ex.buy).replace(/ ([A-Z]..)[a-z]* /, ' $1 '); }
  function legalLine(a, today) {
    return a.legal && a.kind === 'shop' ? 'Legal right (online orders): tell them by ' + long(a.legal) + (a.legal < today ? ', now passed.' : ', then 14 days to send it.') : '';
  }

  function message(st, today, item, order) {
    var s = SHOPS[st.shop] || SHOPS.other, a = answer(st, today), store = st.how === 'store';
    var lines = ['Hello,', '', 'I want to return ' + (item || 'an item') + (store ? ' I bought in your shop' + (order ? ', receipt ' + order : '') : order ? ', order ' + order : ' I ordered from you') + '.'];
    if (ms(st.buy) !== null) lines.push((store ? 'Bought: ' : 'Ordered: ') + long(st.buy) + '.');
    if (!store && ms(st.got) !== null) lines.push('Delivered: ' + long(st.got) + '.');
    if (a.legal && a.legal >= today) lines.push('I am cancelling this contract under the Consumer Contracts Regulations 2013.');
    else if (a.end && !a.passed && a.xmas) lines.push('I understand it is covered by your Christmas returns period.');
    else if (a.kind === 'gift') lines.push('I understand gifts bought in this period can come back until ' + long(a.end) + '.');
    lines.push('Please tell me ' + (store ? 'where I can bring it back and what to bring, and' : 'how to send it back and') + ' confirm my ' + (a.exchange ? 'exchange or gift card.' : 'refund.'), '', 'Thank you');
    return (s === SHOPS.other ? '' : 'To: ' + s.n + '\n\n') + lines.join('\n');
  }

  function ics(end, shop, kind) {
    var tell = kind === 'law'; /* the legal date is for telling the seller, not for the goods arriving back */
    var d = end.replace(/-/g, ''), n = add(end, 1).replace(/-/g, '');
    var name = (SHOPS[shop] || SHOPS.other).n.replace('&', 'and');
    return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Left To It//Send it back//EN', 'BEGIN:VEVENT',
      'UID:send-it-back-' + shop + '-' + d + '@lefttoit.com', 'DTSTAMP:20261222T000000Z', 'DTSTART;VALUE=DATE:' + d, 'DTEND;VALUE=DATE:' + n,
      'SUMMARY:' + (tell ? 'Last day to tell them you are returning: ' : kind === 'gift' ? 'Last day to return a gift: ' : 'Last day to return: ') + name,
      'DESCRIPTION:' + (tell ? 'Tell the seller by this day and keep proof. Then send it back within 14 days of telling them.' : 'Check the shop’s terms and keep proof of when you sent it.'),
      'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:3 days left to ' + (tell ? 'tell them' : 'return it'), 'TRIGGER:-P3D', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR', ''].join('\r\n');
  }

  if (typeof module !== 'undefined') { module.exports = { SHOPS: SHOPS, EXAMPLE: EXAMPLE, answer: answer, example: example, exampleLine: exampleLine, legalLine: legalLine, message: message, ics: ics, add: add, long: long, short: short }; return; }

  /* ---- page ---- */
  var tool = document.getElementById('sb-tool');
  if (!tool) return;
  var today = new Date().toLocaleDateString('en-CA', { timeZone: 'Europe/London' });
  var ex = example(today);
  var state = copy(ex), touched = false, mine = false, blob = null; /* mine: the dates are the visitor's, not the example's */
  function copy(o) { var r = {}; for (var k in o) r[k] = o[k]; return r; }
  function $(id) { return document.getElementById(id); }

  /* A line under a date we can't use or that looks wrong; what was picked stays there. */
  function fault(k) {
    if (k === 'got' && state.how === 'store') return ''; /* not used, and the box is off */
    var v = state[k];
    if ((v && ms(v) === null) || $('sb-' + k).validity.badInput) return 'Pick a real date, like 10 December 2026.';
    if (k === 'got' && ms(state.buy) !== null && ms(v) !== null && v < state.buy) return 'This is before the order date. Check both dates.';
    return v > today ? 'That date is in the future. Check it.' : '';
  }
  function dates() {
    ['buy', 'got'].forEach(function (k) {
      var text = fault(k), p = $('sb-' + k + '-err');
      p.textContent = text; p.hidden = !text; $('sb-' + k).setAttribute('aria-invalid', String(!!text));
    });
  }

  /* Half-typed: the last good answer stays and nothing is marked wrong until the visitor leaves the box or pauses. */
  var waiting = 0;
  function hold(ms) { clearTimeout(waiting); waiting = setTimeout(settle, ms); }
  function settle() { if (waiting) { clearTimeout(waiting); waiting = 0; show(); } }
  /* The box in use stays put on the screen when text above it changes length. */
  function steady(draw) {
    var f = document.activeElement, on = !!f && f !== document.body && tool.contains(f), was = on ? f.getBoundingClientRect().top : 0;
    draw();
    var by = on && f.getClientRects().length ? f.getBoundingClientRect().top - was : 0;
    if (by) window.scrollBy({ top: by, behavior: 'instant' });
  }
  function show() { steady(draw); }
  function draw() {
    clearTimeout(waiting); waiting = 0;
    var a = fault('buy') || fault('got') ? { big: 'Check your dates', text: 'Fix the date marked in red below.', notes: [] } : answer(state, today);
    $('sb-for').textContent = !touched ? exampleLine(ex) : mine ? 'Your answer: ' + SHOPS[state.shop].n : SHOPS[state.shop].n + ', our example dates';
    dates();
    var has = !!a.end && !a.passed, lead = has ? (a.kind === 'law' ? 'Last day to tell the seller' : a.kind === 'gift' ? 'Last day if it was a gift' : 'Last day to return it') : 'Your return';
    $('sb-lead').textContent = lead;
    $('sb-cond').textContent = has && a.notes.length ? 'Conditions apply: they are under the boxes.' : '';
    $('sb-bar-lead').textContent = touched ? lead : 'Example: ' + lead.charAt(0).toLowerCase() + lead.slice(1);
    $('sb-bar-big').textContent = a.end ? (a.passed ? 'Passed: ' : '') + short(a.end) : a.big;
    $('sb-conds').hidden = !a.notes.length;
    $('sb-big').textContent = a.big;
    $('sb-text').textContent = a.text;
    $('sb-legal').textContent = legalLine(a, today);
    var list = $('sb-notes'); list.textContent = '';
    a.notes.forEach(function (t) { var li = document.createElement('li'); li.textContent = t; list.appendChild(li); });
    var cal = $('sb-cal');
    cal.hidden = !has; $('sb-ask').hidden = has; /* one of the two always shows, so nothing below moves */
    if (blob) { URL.revokeObjectURL(blob); blob = null; }
    if (has) { blob = URL.createObjectURL(new Blob([ics(a.end, state.shop, a.kind)], { type: 'text/calendar' })); cal.href = blob; }
    /* In a shop the delivery box stays in place but off, so the buttons under it never move; its date comes back with "Online". */
    var store = state.how === 'store';
    $('sb-got').disabled = store;
    $('sb-got-label').textContent = store ? 'Delivered on (not needed)' : 'Delivered on (if it was)';
    $('sb-order-label').textContent = store ? 'Receipt number (optional)' : 'Order number (optional)';
    $('sb-order').placeholder = store ? 'from your receipt' : 'from your order email';
    ['shop', 'buy', 'got'].forEach(function (k) { var v = store && k === 'got' ? '' : state[k]; if ($('sb-' + k).value !== v) $('sb-' + k).value = v; });
    var chips = tool.querySelectorAll('.sb-chip');
    for (var i = 0; i < chips.length; i++) chips[i].setAttribute('aria-pressed', String(state.how === chips[i].getAttribute('data-how')));
    write();
  }
  function write() {
    var st = copy(state);
    if (!mine) st.buy = st.got = ''; /* our example dates never go into their message */
    ['buy', 'got'].forEach(function (k) { if (fault(k)) st[k] = ''; }); /* nor a date marked wrong */
    $('sb-msg').textContent = message(st, today, $('sb-item').value.trim(), $('sb-order').value.trim());
  }

  /* only shop, dates and how go in the address; the item and order number never do */
  function changed(typing) {
    touched = true; $('sb-said').textContent = '';
    history.replaceState(null, '', '#' + Object.keys(EXAMPLE).filter(function (k) { return mine || (k !== 'buy' && k !== 'got'); }).map(function (k) { return k + '=' + state[k]; }).join('&'));
    if (typing && (fault('buy') || fault('got'))) hold(1200); else show();
  }
  function read() {
    var found = {};
    location.hash.slice(1).split('&').forEach(function (bit) {
      var kv = bit.split('='), k = kv[0], v = kv[1] || '';
      if ((k === 'shop' && SHOPS.hasOwnProperty(v)) || (k === 'how' && (v === 'online' || v === 'store')) ||
          ((k === 'buy' || k === 'got') && (v === '' || ms(v) !== null))) found[k] = v;
    });
    if (!Object.keys(found).length) return;
    touched = true; state = copy(ex);
    mine = 'buy' in found || 'got' in found;
    if (mine) state.buy = state.got = '';
    for (var k in found) state[k] = found[k];
  }
  function edit(ev) {
    var id = ev.target.id;
    if (id === 'sb-item' || id === 'sb-order') { write(); return; }
    var k = id.slice(3);
    if (k !== 'shop' && k !== 'buy' && k !== 'got') return;
    if (state[k] === ev.target.value) return;
    if (!mine && k !== 'shop') { state.buy = state.got = ''; mine = true; } /* the example's other date must not mix with yours */
    state[k] = ev.target.value; changed(k !== 'shop');
  }
  tool.addEventListener('input', edit);
  tool.addEventListener('change', edit);
  tool.addEventListener('focusout', function () { if (waiting) hold(200); }); // a beat, so a button being tapped does not move first
  tool.addEventListener('click', function (ev) {
    settle();
    var b = ev.target.closest ? ev.target.closest('button,#sb-cal') : null;
    if (!b) return;
    if (b.id === 'sb-cal') { if (b.hidden) ev.preventDefault(); return; }
    if (b.id === 'sb-ask') { $('sb-write').scrollIntoView({ block: 'start' }); $('sb-item').focus({ preventScroll: true }); return; }
    if (b.id === 'sb-reset') {
      state = copy(ex); touched = mine = false; $('sb-item').value = $('sb-order').value = $('sb-buy').value = $('sb-got').value = ''; $('sb-said').textContent = '';
      history.replaceState(null, '', location.pathname + location.search); show();
    } else if (b.classList.contains('sb-chip')) {
      state.how = b.getAttribute('data-how'); changed();
    } else if (b.id === 'sb-copy') {
      var said = $('sb-said');
      var fail = function () { said.textContent = 'Press and hold the message to copy it.'; };
      if (!navigator.clipboard) { fail(); return; }
      navigator.clipboard.writeText($('sb-msg').textContent).then(function () {
        var gaps = [];
        if (!$('sb-item').value.trim()) gaps.push('what it is');
        if (!$('sb-order').value.trim()) gaps.push(state.how === 'store' ? 'the receipt number' : 'the order number');
        said.textContent = 'Copied: paste it to the shop.' + (gaps.length ? ' It leaves out ' + gaps.join(' and ') + ': add that if you can.' : '');
      }, fail);
    }
  });
  window.addEventListener('hashchange', function () { read(); show(); });
  if (window.IntersectionObserver) new IntersectionObserver(function (seen) {
    $('sb-bar').classList.toggle('stick', !seen[seen.length - 1].isIntersecting);
  }).observe($('sb-big'));
  read();
  show();
})();
