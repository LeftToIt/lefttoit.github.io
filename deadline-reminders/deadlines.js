/* Money dates and reminders. Browser only: nothing stored; only the Google Calendar link sends anything. Calendar code (fold, escape, all-day
   event, Google link) copied from energy-checker/site/planner.js, which is left as it is. */
(function (root) {
  'use strict';
  var DAY = 86400000, SITE = 'https://lefttoit.com', PAGE = SITE + '/deadline-reminders/';
  var M = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var WD = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var GWR = 'https://www.gwr.com/help-and-support/refunds-and-compensation/delay-repay';
  var AVANTI = 'https://www.avantiwestcoast.co.uk/help-and-support/delay-repay';
  // Each operator's own Delay Repay page, opened 26 December 2026. Those with no address could not be read by
  // our check, so they go to National Rail's page, which lists every operator's own page or claim form.
  var RAIL = 'https://www.nationalrail.co.uk/help-and-assistance/compensation-and-refunds/';
  var OPS = [
    ['LNER', 'https://www.lner.co.uk/support/delay-repay/', ['london north eastern railway']],
    ['Northern', '', ['northern rail', 'northern railway', 'northern trains']],
    ['Southeastern', 'https://www.southeasternrailway.co.uk/help/refunds-and-compensation/delay-repay-compensation', ['southeastern railway', 'southeastern trains']],
    ['Southern', 'https://www.southernrailway.com/help-and-support/delay-repay-compensation', ['southern rail', 'southern railway']],
    ['Thameslink', 'https://www.thameslinkrailway.com/help-and-support/delay-repay', ['thameslink railway']],
    ['South Western Railway', 'https://www.southwesternrailway.com/contact-and-help/delay-repay', ['swr', 'southwestern trains']],
    ['CrossCountry', '', ['cross country trains', 'xc']],
    ['TransPennine Express', 'https://www.tpexpress.co.uk/help/delay-repay-compensation', ['tpe']],
    ['ScotRail', ''],
    ['Transport for Wales', 'https://tfw.wales/help-and-contact/rail/delay-repay', ['tfw']],
    ['East Midlands Railway', '', ['emr', 'east midlands trains']],
    ['Greater Anglia', 'https://greateranglia.delayrepaycompensation.com/', ['abellio greater anglia']],
    ['Chiltern', 'https://www.chilternrailways.co.uk/compensation', ['chiltern railways']],
    ['c2c', 'https://www.c2c-online.co.uk/help-feedback/delay-repay/'],
    ['West Midlands Railway', 'https://www.westmidlandsrailway.co.uk/about-us/delay-repay', ['wmr', 'west midlands trains']]
  ].map(function (o) { return { id: o[0].toLowerCase().replace(/[^a-z0-9]/g, ''), name: o[0], url: o[1], aliases: o[2] }; });

  // Dates are 'YYYY-MM-DD' strings; sums are done at UTC midnight so clocks changing can't shift a day.
  function ms(d) { return Date.parse(d + 'T00:00:00Z'); }
  function iso(t) { return new Date(t).toISOString().slice(0, 10); }
  function add(d, n) { return iso(ms(d) + n * DAY); }
  function addMonths(d, n) { // month ends: 31 March less a month is the last day of February
    var x = new Date(ms(d)), y = x.getUTCFullYear(), m = x.getUTCMonth() + n;
    var last = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
    return iso(Date.UTC(y, m, Math.min(x.getUTCDate(), last)));
  }
  // A date box accepts years such as 20277: anything but a real YYYY-MM-DD date this century is no date.
  function valid(s) {
    var t = /^20\d\d-\d\d-\d\d$/.test(s) ? ms(s) : NaN;
    return isFinite(t) && iso(t) === s ? s : '';
  }
  function ukDay(now) {
    var p = {};
    new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', year: 'numeric', month: '2-digit', day: '2-digit' })
      .formatToParts(now || new Date()).forEach(function (x) { p[x.type] = x.value; });
    return p.year + '-' + p.month + '-' + p.day;
  }
  function fold(line) { // RFC 5545: lines over 75 octets continue on the next line after a space
    var out = '', cur = '', n = 0;
    Array.from(line).forEach(function (c) {
      var b = new TextEncoder().encode(c).length;
      if (n + b > (out ? 74 : 75)) { out += (out ? '\r\n ' : '') + cur; cur = ''; n = 0; }
      cur += c; n += b;
    });
    return out ? out + '\r\n ' + cur : cur;
  }
  function esc(s) { return String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n'); }
  function rrule(d, months) { // keeps a 29th, 30th or 31st on the last day of shorter months instead of skipping them
    if (!months) return '';
    var day = +d.slice(8), month = +d.slice(5, 7), rule = months === 12 ? 'FREQ=YEARLY' : 'FREQ=MONTHLY' + (months === 3 ? ';INTERVAL=3' : '');
    if (months === 12) return day === 29 && month === 2 ? rule + ';BYMONTH=2;BYMONTHDAY=-1' : rule;
    if (day > 28) { var days = []; for (var i = 28; i <= day; i++) days.push(i); rule += ';BYMONTHDAY=' + days.join(',') + ';BYSETPOS=-1'; }
    return rule;
  }
  // The day the reminder goes in. A usual day that has gone, or is today with the 9am alert already past, moves to
  // tomorrow, never beyond the last day. It is today and silent only when today is the last day.
  function remindOn(usual, last, now, rung) {
    if (usual > now || (usual === now && !rung)) return usual;
    var next = add(now, 1);
    return next > last ? last : next;
  }
  function compact(d) { return d.replace(/-/g, ''); }
  function ics(ev) {
    var L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Left To It//Money dates//EN', 'CALSCALE:GREGORIAN', 'BEGIN:VEVENT',
      'UID:lefttoit-' + compact(ev.on) + '-' + Date.now() + '@lefttoit.com',
      'DTSTAMP:' + new Date().toISOString().replace(/[-:]|\.\d{3}/g, ''),
      'DTSTART;VALUE=DATE:' + compact(ev.on), 'DTEND;VALUE=DATE:' + compact(add(ev.on, 1))];
    if (ev.rule) L.push('RRULE:' + ev.rule);
    L.push('SUMMARY:' + esc(ev.title), 'DESCRIPTION:' + esc(ev.text),
      'BEGIN:VALARM', 'TRIGGER:PT9H', 'ACTION:DISPLAY', 'DESCRIPTION:' + esc(ev.title), 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR');
    return L.map(fold).join('\r\n') + '\r\n';
  }
  function google(ev) {
    return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(ev.title) +
      '&dates=' + compact(ev.on) + '/' + compact(add(ev.on, 1)) + '&details=' + encodeURIComponent(ev.text) +
      (ev.rule ? '&recur=' + encodeURIComponent('RRULE:' + ev.rule) : '');
  }
  var api = { valid: valid, add: add, addMonths: addMonths, ukDay: ukDay, rrule: rrule, remindOn: remindOn, OPS: OPS, RAIL: RAIL, ics: ics, google: google };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; return; }

  function $(id) { return document.getElementById(id); }
  function all(s) { return Array.prototype.slice.call(document.querySelectorAll(s)); }
  var today = ukDay(), rows = JSON.parse($('dr-data').textContent), st, picker, blob;

  function nice(d) { var x = new Date(ms(d)); return WD[x.getUTCDay()] + ' ' + x.getUTCDate() + ' ' + M[x.getUTCMonth()] + ' ' + x.getUTCFullYear(); }
  function plain(d) { var x = new Date(ms(d)); return x.getUTCDate() + ' ' + M[x.getUTCMonth()] + ' ' + x.getUTCFullYear(); }
  function count(d, starts) {
    var n = Math.round((ms(d) - ms(today)) / DAY);
    if (n === 0) return starts ? 'Today' : 'Last day today';
    if (n < 0) return 'Passed';
    return n + (n === 1 ? ' day ' : ' days ') + (starts ? 'to go' : 'left');
  }
  // The alert is 9am UK time, so an entry made for today after that never rings.
  function rung() { return +new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', hour: '2-digit', hourCycle: 'h23' }).format(new Date()) >= 9; }
  function live() { return rows.filter(function (r) { return r.until >= today; }); }
  function first(l) { return l.filter(function (r) { return r.open; })[0] || l[0]; } // the row the page opens on
  function start() {
    var l = live();
    st = { tab: l.length ? 'nat' : 'own', id: l.length ? first(l).id : '', type: 'ret', how: 'online', rep: 0, op: 'gwr', mine: {} };
    $('dr-got').value = add(today, -4); $('dr-told').value = ''; $('dr-window').value = '';
    $('dr-shop').value = ''; $('dr-expiry').value = add(today, 75);
    $('dr-journey').value = add(today, -3); $('dr-opdays').value = '';
    $('dr-ends').value = add(today, 60);
  }

  // What to show: {label, big, title, date, detail, remind, event, prompt, link, linkText, source, message}
  function national() {
    var l = live(), r = l.filter(function (x) { return x.id === st.id; })[0] || first(l);
    if (!r) return { label: 'Money dates', big: 'No dates', title: 'Use your own date', detail: 'Tap “My own date” above.' };
    return { label: r === l[0] ? 'Next money date' : 'Money date', big: count(r.date, r.kind === 'start'), title: r.title, date: r.date,
      detail: r.detail, remind: add(r.date, -r.remind), event: r.title + ': ' + plain(r.date), prompt: r.prompt, link: r.action, linkText: r.action_text, source: r.source[0][1] };
  }
  function val(id) { return valid($(id).value); }
  function days(id, max) { var n = Number($(id).value); return Number.isInteger(n) && n >= 1 && n <= max ? n : 0; }
  // A message beside the box when what is typed or picked can't be used; what was typed is left there.
  function warn(id, text) { var p = $(id + '-err'); p.textContent = text; p.hidden = !text; $(id).setAttribute('aria-invalid', String(!!text)); }
  function errors() {
    var e = {};
    [['dr-window', 730], ['dr-opdays', 365]].forEach(function (f) {
      var el = $(f[0]), bad = (el.value !== '' || el.validity.badInput) && !days(f[0], f[1]);
      e[f[0]] = bad ? 'Type a whole number of days, 1 to ' + f[1] + '.' : '';
    });
    e['dr-told'] = val('dr-told') > today ? 'That date is in the future. Leave this empty until you have told the shop.' : '';
    return e;
  }
  function check() { var e = errors(); Object.keys(e).forEach(function (id) { warn(id, e[id]); }); }
  // Half-typed values look wrong or passed. A usable answer shows at once; an error, a passed date or a short-notice
  // line waits until the visitor leaves the box or stops for a second.
  var wait = 0;
  function usable() {
    var v = own(), e = errors();
    return !!v.date && v.date >= today && !v.note && !Object.keys(e).some(function (id) { return e[id]; });
  }
  function typed() {
    clearTimeout(wait); wait = 0;
    if (usable()) render(); else wait = setTimeout(render, 1000);
  }
  function settle() { if (wait) render(); }
  // The answer is the visitor's own only once they have put in the date it is worked out from.
  var KIND = { ret: 'Return', gift: 'Gift card', train: 'Train delay', end: 'Contract end' };
  var KEY = { 'dr-got': 'ret', 'dr-expiry': 'gift', 'dr-journey': 'train', 'dr-ends': 'end' };
  function own() {
    var v = own1();
    // With no date worked out there is no example to change.
    v.label = !v.date ? KIND[st.type] : st.mine[st.type] ? 'Your date' : 'Example: change it to yours';
    return v;
  }
  function own1() {
    var v = {}, d, got, told, win;
    function none(big, title, detail) { v.big = big; v.title = title; v.detail = detail; v.date = ''; v.message = ''; return v; }
    function due(date, title, detail, remind) {
      v.date = date; v.title = title; v.detail = detail; v.big = count(date); v.event = title + ': by ' + plain(date);
      v.remind = remind; return v;
    }
    if (st.type === 'gift') {
      d = val('dr-expiry'); var shop = $('dr-shop').value.trim();
      v.link = '/guides/expiring-points-vouchers/'; v.linkText = 'Find other points and vouchers';
      v.prompt = 'Find gift cards and vouchers in my email, with balance and expiry date. Do not spend anything. Check in with me.';
      if (!d) return none('No date', 'Gift card or voucher', 'Pick the expiry date on the card.');
      v.check = 'the balance and expiry date on the card.';
      due(d, 'Use your ' + (shop ? shop + ' ' : '') + 'gift card', 'We remind you a month before. Check the card’s own terms.', addMonths(d, -1));
      if (remindOn(v.remind, d, today, rung()) !== v.remind) { v.note = true; v.detail = 'A month or less left, so the reminder is for tomorrow. Check the card’s own terms.'; }
      if (d === today) { v.note = true; v.detail = 'Use it today. Check the card’s own terms.'; }
      if (d < today) v.detail = 'The date has gone. Ask the shop anyway: some still honour it.';
      return v;
    }
    if (st.type === 'train') {
      d = val('dr-journey');
      var known = st.op === 'gwr' || st.op === 'avanti', n = known ? 28 : days('dr-opdays', 365);
      v.check = 'any delayed journeys since last time. The claim days run from each journey.';
      v.link = '/guides/delay-repay-monthly/'; v.linkText = 'Claim Delay Repay';
      v.prompt = 'Find my train tickets in my email and list delayed journeys I could claim for. Do not submit anything. Check in with me.';
      v.source = st.op === 'gwr' ? GWR : st.op === 'avanti' ? AVANTI : opPage().url;
      if (!d) return none('No date', 'Train delay claim', 'Pick the date of the journey.');
      if (d > today) return none('Not yet', 'That journey is in the future', 'Claim after you travel.');
      if (!n) return none('Check', 'Check your operator', 'Open the page linked under the claim days box, then type its number of days there, 1 to 365. None shown? Ask the operator.');
      due(add(d, n), 'Claim your train delay money', (st.op === 'gwr' ? 'GWR: ' : st.op === 'avanti' ? 'Avanti West Coast: ' : 'The days you typed: ') + n + ' days from your journey.', add(d, n - 7));
      if (v.date < today) v.detail = 'More than ' + n + ' days ago. Ask the operator, but it may refuse.';
      return v;
    }
    if (st.type === 'end') {
      d = val('dr-ends');
      v.link = '/guides/renewal-haggler/'; v.linkText = 'Insurance? Haggle the renewal';
      v.link2 = '/guides/broadband-mobile-contract-end/'; v.linkText2 = 'Phone or broadband? Compare deals';
      v.prompt = 'Find my contract or renewal letter, tell me the price now, the new price and the end date. Do not cancel or agree anything. Check in with me.';
      if (!d) return none('No date', 'Contract or insurance end', 'Pick the end date.');
      v.check = 'the end date and price on your latest renewal letter.';
      var act = add(d, -30);
      if (act >= today) {
        due(act, 'Compare before your contract ends', 'It ends ' + plain(d) + '. This is 30 days before.', act);
        v.last = d; // the compare day can pass: the contract end cannot
        v.event = 'Contract or insurance ends ' + plain(d) + ': compare now';
        v.again = 'Contract or insurance: check the end date and price';
        // The compare date is only our suggestion, so never call it the last day.
        var wait = Math.round((ms(act) - ms(today)) / DAY);
        v.big = wait ? 'Compare in ' + wait + (wait === 1 ? ' day' : ' days') : 'Compare today';
      } else {
        v.note = true;
        due(d, 'Your contract ends', d < today ? 'It has ended. Check if it renewed, and at what price.' : 'Under 30 days away: compare now.', act);
      }
      return v;
    }
    // returns
    got = val('dr-got'); told = val('dr-told'); win = days('dr-window', 730);
    if (st.how === 'online' && win && win <= 14) v.note = true; // may be the first digit of a longer number
    if (told > today) told = ''; // not told yet: the message beside the box says so
    v.check = 'whether this return is still open, and the shop\u2019s own terms.';
    v.link = '/guides/return-refund-deadlines/'; v.linkText = 'Get your return sorted';
    v.prompt = 'Find the order email, tell me when it was delivered and how this shop takes returns. Do not send anything. Check in with me.';
    if (!got) return none('No date', 'Return', 'Pick the date you got it.');
    if (got > today) return none('Not yet', 'That date is in the future', 'Pick the day it arrived.');
    var order = 'Hello,\n\nOrder number: [add it]\nReceived: ' + (st.mine.ret ? plain(got) : '[add the date]') + '\n\n';
    if (st.how === 'faulty') {
      v.source = 'https://www.legislation.gov.uk/ukpga/2015/15/section/22';
      v.message = order + 'The item is faulty: [say what is wrong]. I am rejecting it under the Consumer Rights Act 2015 and asking for a refund.\n\nThank you.';
      due(add(got, 30), 'Reject faulty goods', '30 days for most goods, less if they go off sooner.', add(got, 23));
      if (v.date < today) { v.detail = 'The 30 days have gone. You can still ask for a repair or replacement.'; v.message = order + 'The item is faulty: [say what is wrong]. Please repair or replace it.\n\nThank you.'; }
      return v;
    }
    if (st.how === 'custom') return none('No right', 'Left out of the 14 days', 'Custom or fresh goods, opened sealed hygiene items, audio, video or software, magazines, dated bookings and public auctions you could attend. Faulty? Tap “Faulty”.');
    if (st.how === 'shop') {
      if (!win) return none('No legal right', 'Change of mind in a shop', 'The law gives none. If the shop offers it, type its days above, 1 to 730.');
      v.message = order + 'I would like to return this under your ' + win + '-day returns policy. I have my receipt.\n\nThank you.';
      due(add(got, win), 'Return it to the shop', 'The shop’s own rule, not the law. Check the receipt.', add(got, win - 3));
      if (v.date < today) { v.detail = 'The shop’s days have gone. It is up to the shop now.'; v.message = ''; }
      return v;
    }
    v.source = 'https://www.legislation.gov.uk/uksi/2013/3134/regulation/30/made';
    v.longer = true;
    v.message = order + 'I am cancelling this order and would like a refund. Please tell me how to send it back.\n\nThank you.';
    var last = add(got, 14);
    // Regulation 31(3): at the very longest, 12 months after the usual 14 days.
    var longest = addMonths(last, 12);
    function ended() {
      v.longer = false;
      return none('Ended', 'The right to cancel has ended', 'At the longest it ran 12 months past the usual 14 days, to ' + plain(longest) + '. Faulty? Tap “Faulty”.');
    }
    function shopRule() {
      if ((told || today) > longest) v.longer = false;
      due(add(got, win), 'Return it to the shop', 'The shop’s ' + win + ' days, not the law. Check its terms.', add(got, win - 3));
      v.source = ''; if (v.date < today) v.message = '';
      return v;
    }
    if (told) {
      v.message = '';
      if (told < got) return none('Check', 'Check the dates', 'You told the shop before it arrived: check both dates.');
      if (told > longest) return win > 14 ? shopRule() : ended();
      if (told > last) return win > 14 ? shopRule() : none('Check', 'Told after 14 days', 'That is after the usual 14 days. Ask the shop, and see below.');
      v.source = 'https://www.legislation.gov.uk/uksi/2013/3134/regulation/35/made';
      due(add(told, 14), 'Send your return back', '14 days from the day you told the shop.', add(told, 11));
      if (v.date < today) v.detail = 'The 14 days to send it back have gone. Contact the shop now.';
      return v;
    }
    if (last < today && win > 14) return shopRule();
    if (longest < today) return ended();
    if (last < today) {
      var letter = v.message;
      none('Check', 'The usual 14 days have gone', 'You may still have time: see below. Or tap “Faulty” if it is broken.');
      v.message = letter; return v;
    }
    due(last, 'Tell the shop you’re returning it', 'Then 14 days to send it back.' + (win > 14 ? ' Shop’s own days end ' + plain(add(got, win)) + '.' : ''), add(got, 11));
    return v;
  }

  // Said right under the box: the date these days give is otherwise only in the full answer, far below. (In a shop,
  // it is the main date, so the short answer already shows it.)
  function windowNote() {
    var win = days('dr-window', 730), got = val('dr-got'), end;
    if (!win || st.how !== 'online') return '';
    if (!got || got > today) return 'Check the date you got it, above.';
    if (win <= 14) return 'Not longer than your legal 14 days, so nothing changes.';
    end = add(got, win);
    return (st.mine.ret ? '' : 'Example: ') + 'Shop’s own days ' + (end < today ? 'ended ' : 'end ') + plain(end) + '.';
  }
  // Where the chosen operator says how long you have to claim.
  function opPage() {
    var o = OPS.filter(function (x) { return x.id === st.op; })[0];
    if (o && o.url) return { url: o.url, text: o.name + ': Delay Repay ' + (o.id === 'greateranglia' ? 'claim form' : 'page') };
    return { url: RAIL, text: 'National Rail: find ' + (o ? o.name + '’s' : 'your operator’s') + ' page' };
  }
  function link(p, href, text) {
    // The same link is kept while it changes: a tap that starts on it must end on it to count.
    var a = p.querySelector('a');
    if (!href) { p.textContent = ''; return; }
    if (!a) { a = document.createElement('a'); p.appendChild(a); }
    a.href = href; a.textContent = text; a.removeAttribute('target'); a.removeAttribute('rel');
    // My own date is not saved, so leaving in the same tab would lose what was typed.
    if (/^https:/.test(href) || st.tab === 'own') { a.target = '_blank'; a.rel = 'noopener'; }
  }
  function press(sel, fn) { all(sel).forEach(function (b) { b.setAttribute('aria-pressed', String(!!fn(b.dataset))); }); }
  function render() {
    clearTimeout(wait); wait = 0;
    if (st.tab === 'nat') st.rep = 0; // a national date happens once
    var v = st.tab === 'nat' ? national() : own();
    press('[data-tab]', function (d) { return d.tab === st.tab; });
    press('button.dr-d', function (d) { return d.id === st.id; });
    all('button.dr-d').forEach(function (b) { b.hidden = !live().some(function (r) { return r.id === b.dataset.id; }); });
    press('[data-type]', function (d) { return d.type === st.type; });
    press('[data-how]', function (d) { return d.how === st.how; });
    press('[data-rep]', function (d) { return +d.rep === st.rep; });
    all('li[data-until]').forEach(function (li) { li.hidden = li.dataset.until < today; });
    $('dr-none').hidden = live().length > 0;
    all('[data-hows]').forEach(function (p) { p.hidden = p.dataset.hows.split(' ').indexOf(st.how) < 0; });
    $('dr-other').hidden = st.op === 'gwr' || st.op === 'avanti';
    link($('dr-oplink'), opPage().url, opPage().text);
    check();
    var note = windowNote(); if ($('dr-window-note').textContent !== note) $('dr-window-note').textContent = note;
    all('[data-for]').forEach(function (p) { p.hidden = p.dataset.for !== st.type; });
    $('dr-nat').hidden = st.tab !== 'nat'; $('dr-own').hidden = st.tab !== 'own';
    $('dr-ex').textContent = v.label; $('dr-big').textContent = v.big; $('dr-title').textContent = v.title;
    $('dr-date').textContent = v.date ? nice(v.date) : ''; $('dr-date').hidden = !v.date;
    $('dr-detail').textContent = v.detail || '';
    link($('dr-next'), v.link, v.linkText);
    link($('dr-next2'), v.link2, v.linkText2); $('dr-next2').hidden = !v.link2;
    $('dr-longer').hidden = !(st.tab === 'own' && v.longer);
    // The short answer stays on screen beside the fields, which push the full one below the fold.
    $('dr-short').hidden = st.tab !== 'own';
    $('dr-sbig').textContent = v.big;
    $('dr-ssub').textContent = (st.mine[st.type] || !v.date ? '' : 'Example: ') + (v.date ? nice(v.date) : v.title);
    var on = !!v.date && v.date >= today;
    $('dr-cal').hidden = !on; $('dr-again').hidden = !on; $('dr-reps').hidden = st.tab === 'nat';
    if (on) {
      var when = remindOn(v.remind, v.last || v.date, today, rung());
      var ev = { on: when, title: st.rep ? v.again || (st.tab === 'own' ? v.title : v.event) : v.event, rule: rrule(when, st.rep),
        text: (st.rep ? 'First date: ' + plain(v.date) + '. Later repeats have their own dates.\nEach time, check: ' + (v.check || 'the next date on the page linked below.') : 'Date: ' + plain(v.date)) + '\n\nAsk your assistant: ' + v.prompt + '\n\nMore: ' + (v.link.charAt(0) === '/' ? SITE + v.link : v.link) + (v.link2 ? '\n' + v.linkText2 + ': ' + SITE + v.link2 : '') +
          (v.source && v.source !== v.link ? '\nRule: ' + v.source : '') + '\nDays left: ' + PAGE };
      if (blob) URL.revokeObjectURL(blob);
      blob = URL.createObjectURL(new Blob([ics(ev)], { type: 'text/calendar;charset=utf-8' }));
      $('dr-ics').href = blob;
      $('dr-gcal').href = google(ev);
      $('dr-today').hidden = when !== today;
      $('dr-today').textContent = 'This reminder is for today' + (rung() ? ' and will not alert: 9am has passed. Do it now.' : '. It alerts at 9am.');
      $('dr-when').textContent = 'Reminder: ' + plain(when).replace(/([A-Z][a-z]{2})[a-z]*/, '$1') + (st.rep === 1 ? ', monthly.' : st.rep === 3 ? ', every 3 months.' : st.rep === 12 ? ', yearly.' : '.');
    }
    var msg = (st.tab === 'own' && st.type === 'ret' && v.message) || '';
    $('dr-msg').hidden = !msg;
    if ($('dr-letter').textContent !== msg) { $('dr-letter').textContent = msg; $('dr-copied').textContent = ''; $('dr-copy').textContent = 'Copy message'; }
  }

  document.querySelector('.dr-card').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var d = b.dataset;
    if (d.tab) { st.tab = d.tab; st.rep = 0; }
    else if (b.classList.contains('dr-d')) { st.id = d.id; st.rep = 0; }
    else if (d.type) { st.type = d.type; st.rep = 0; }
    else if (d.how) st.how = d.how;
    else if (d.rep !== undefined) st.rep = +d.rep;
    else return;
    render();
  });
  ['input', 'change'].forEach(function (t) {
    $('dr-own').addEventListener(t, function (e) { if (e.target.id && e.target.id.indexOf('dr-') === 0) { if (KEY[e.target.id]) st.mine[KEY[e.target.id]] = true; typed(); } });
  });
  $('dr-own').addEventListener('focusout', settle);
  // Phones can leave the box focused when a button is tapped: catch up first, so the tap uses what was typed.
  document.querySelector('.dr-card').addEventListener('pointerdown', settle, true);
  $('dr-copy').addEventListener('click', function () {
    var btn = this, text = $('dr-letter').textContent;
    function no() {
      var r = document.createRange(); r.selectNodeContents($('dr-letter'));
      var s = root.getSelection(); s.removeAllRanges(); s.addRange(r);
      $('dr-copied').textContent = 'Selected: press and hold to copy.';
    }
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(function () { btn.textContent = 'Copied'; $('dr-copied').textContent = 'Fill in the [gaps], then send it to the shop.'; }, no); else no();
  });
  $('dr-reset').addEventListener('click', function () { start(); if (picker) picker.set('gwr', null, 'initial'); render(); });
  // The short answer sticks just under the site header, so it is never hidden behind it.
  function headerHeight() {
    var h = document.querySelector('.lti-h');
    document.documentElement.style.setProperty('--dr-hdr', (h ? Math.round(h.getBoundingClientRect().height) : 0) + 'px');
  }
  headerHeight(); root.addEventListener('resize', headerHeight); root.addEventListener('load', headerHeight);
  start();
  if (root.LTIPicker) picker = root.LTIPicker.mount($('dr-op'), {
    label: 'Train operator', topTiles: ['gwr', 'avanti'], notSure: 'Not sure', initial: { id: 'gwr' },
    items: [{ id: 'gwr', name: 'GWR', aliases: ['great western', 'great western railway', 'first great western'] }, { id: 'avanti', name: 'Avanti', aliases: ['avanti west coast'] }].concat(OPS),
    onPick: function (item, child, how) { if (how === 'initial' || how === 'clear') return; /* “Change”: keep the last answer until a new pick */ st.op = item ? item.id : ''; render(); }
  });
  render();
  // In-app browsers often do nothing with a calendar file, so say so right by the button.
  if (/FBAN|FBAV|Instagram|TikTok|musical_ly|BytedanceWebview|LinkedInApp|Twitter|; wv\)/i.test(navigator.userAgent))
    $('dr-cal').insertBefore($('dr-inapp'), $('dr-cal').firstChild);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) { today = ukDay(); render(); } // a new day, or 9am has passed
  });
})(this);
