/* Delay Repay: what you get and the last day to claim. Rules read 26 December 2026 (sources in README.md).
   The top half is plain logic (node: test_delay.js and the build); the rest draws it. Nothing leaves the page. */
(function () {
  'use strict';
  var EXAMPLE = { o: 'avanti', m: '45', t: 'single', p: '40', d: '' }; /* d: the page makes it yesterday, so the example never runs out */
  var TICKETS = { single: 'Single', ret: 'Return, one way late', week: 'Weekly season', month: 'Monthly season', quarter: '3-month season', year: 'Annual season' };
  var NR = 'https://assets.nationalrail.co.uk/e8xgegruud3g/7iflSDtwN50mQZMP6SKWH0/3bded7549df32c2f5eeadefac8bcb5d9/National_Rail_Conditions_of_Travel_July_2026.pdf';

  /* One entry for each name on the train, in A to Z order, even where one firm runs several: people look for the name they rode.
     bands: [from minute, % of a single, % of a return price]. season: price divided by this = one journey; both: two
     journeys from 120 minutes; one: the page says it stays one; neither: the page does not say. per: the season price divided by this is the amount from 60 minutes (twice it below 60).
     strict: its own page says a claim after 28 days is refused.
     auto: paid without a claim, smartcard only: 3p at 2 minutes, 6p at 3 (c2c's own example). src: where the figures were read, when that is not the claim page. */
  var STANDARD = [[15, 25, 12.5], [30, 50, 25], [60, 100, 50], [120, 100, 100]];
  var THIRTY = [[30, 50, 25], [60, 100, 50]];
  var TEN = { week: 10, month: 40, year: 464 };
  var FOUR = { week: 10, month: 40, quarter: 120, year: 464 };
  var TFL = 'https://content.tfl.gov.uk/tfl-conditions-of-carriage.pdf';
  var O = [
    { id: 'avanti', name: 'Avanti West Coast', strict: true, bands: STANDARD, season: FOUR, url: 'https://www.avantiwestcoast.co.uk/help-and-support/delay-repay' },
    { id: 'c2c', name: 'c2c', bands: STANDARD, url: 'https://www.c2c-online.co.uk/help-feedback/delay-repay/', auto: { from: 2, pence: 3 }, src: 'https://www.c2c-online.co.uk/tickets-and-fares/automatic-delay-repay/', note: 'c2c says more than 15 minutes. With a c2c smartcard, delays of 2 to 14 minutes also pay automatically, from 3p up to 39p.' },
    { id: 'caledonian', name: 'Caledonian Sleeper', strict: true, from: 30, url: 'https://www.sleeper.scot/help-support/after-your-trip/' },
    { id: 'chiltern', name: 'Chiltern Railways', bands: STANDARD, season: FOUR, both: true, url: 'https://www.chilternrailways.co.uk/compensation', src: 'https://www.chilternrailways.co.uk/sites/default/files/files/timetables/Chiltern%20Railways%20Passenger%20Charter_September_2026.pdf' },
    { id: 'crosscountry', name: 'CrossCountry', unread: true, url: 'https://www.crosscountrytrains.co.uk/help-support/delay-repay' },
    { id: 'dlr', name: 'DLR', short: 'TfL', tfl: 15, url: 'https://tfl.gov.uk/fares/refunds-and-replacements', src: TFL },
    { id: 'emr', name: 'East Midlands Railway', unread: true, url: 'https://www.eastmidlandsrailway.co.uk/delay-repay' },
    { id: 'elizabeth', name: 'Elizabeth line', tfl: 30, url: 'https://tfl.gov.uk/fares/refunds-and-replacements', src: TFL },
    { id: 'gatwick', name: 'Gatwick Express', bands: STANDARD, season: FOUR, both: true, url: 'https://www.gatwickexpress.com/help-and-support/delay-repay-compensation' },
    { id: 'grandcentral', name: 'Grand Central', bands: [[60, 50, 25], [120, 75, 37.5], [181, 100, 50]], url: 'https://www.grandcentralrail.com/help/refunds-and-compensation' },
    { id: 'greatnorthern', name: 'Great Northern', bands: STANDARD, season: FOUR, both: true, url: 'https://www.greatnorthernrail.com/help-and-support/delay-repay-compensation' },
    { id: 'gwr', name: 'Great Western (GWR)', short: 'GWR', strict: true, bands: STANDARD, season: TEN, both: true, url: 'https://www.gwr.com/help-and-support/refunds-and-compensation/delay-repay' },
    { id: 'greateranglia', name: 'Greater Anglia', unread: true, url: 'https://www.greateranglia.co.uk/about-us/our-performance/delay-repay' },
    { id: 'heathrow', name: 'Heathrow Express', bands: [[30, 25, 25], [60, 50, 50]], url: 'https://www.heathrowexpress.com/docs/heathrow-express-conditions-of-carriage-july-2026.pdf', note: 'Their table is a share of the ticket price and does not split returns: they may work a return out differently. It starts at 30 minutes, though their text says more than 30.' },
    { id: 'hull', name: 'Hull Trains', strict: true, bands: THIRTY, per: FOUR, url: 'https://www.hulltrains.co.uk/support-and-contact/refunds-and-compensation' },
    { id: 'lner', name: 'LNER', bands: [[30, 50, 25], [60, 100, 50], [120, 100, 100]], url: 'https://www.lner.co.uk/support/delay-repay/', note: 'LNER’s table starts at 30 minutes, though one line on its page says more than 30.' },
    { id: 'lnr', name: 'London Northwestern', bands: STANDARD, season: TEN, both: true, url: 'https://www.westmidlandsrailway.co.uk/about-us/delay-repay' },
    { id: 'overground', name: 'London Overground', tfl: 30, url: 'https://tfl.gov.uk/fares/refunds-and-replacements', src: TFL },
    { id: 'tube', name: 'London Underground', short: 'TfL', tfl: 15, url: 'https://tfl.gov.uk/fares/refunds-and-replacements', src: TFL },
    { id: 'lumo', name: 'Lumo', strict: true, bands: THIRTY, per: FOUR, url: 'https://www.lumo.co.uk/help/delay-repay' },
    { id: 'merseyrail', name: 'Merseyrail', bands: [[30, 100, 50]], weekly: 20, url: 'https://merseyrail.org/help-support/refunds-and-compensation/refunds-day-tickets', note: 'For trips wholly on the Northern or Wirral line. A ticket that also covers other lines may get 20%.' },
    { id: 'northern', name: 'Northern', bands: STANDARD, season: TEN, one: true, url: 'https://www.northernrailway.co.uk/delay-repay', src: 'https://help.northernrailway.co.uk/s/article/Delay-Repay' },
    { id: 'scotrail', name: 'ScotRail', unread: true, url: 'https://www.scotrail.co.uk/plan-your-journey/our-delay-repay-guarantee' },
    { id: 'swr', name: 'South Western Railway', short: 'South Western', strict: true, bands: STANDARD, season: TEN, both: true, url: 'https://www.southwesternrailway.com/contact-and-help/delay-repay' },
    { id: 'southeastern', name: 'Southeastern', bands: STANDARD, season: FOUR, both: true, url: 'https://www.southeasternrailway.co.uk/help/refunds-and-compensation/delay-repay-compensation', src: 'https://www.southeasternrailway.co.uk/help/support/faqs/refunds/delay-repay' },
    { id: 'southern', name: 'Southern', bands: STANDARD, season: FOUR, both: true, url: 'https://www.southernrailway.com/help-and-support/delay-repay-compensation' },
    { id: 'stansted', name: 'Stansted Express', unread: true, url: 'https://www.greateranglia.co.uk/about-us/our-performance/delay-repay' },
    { id: 'thameslink', name: 'Thameslink', bands: STANDARD, season: FOUR, both: true, url: 'https://www.thameslinkrailway.com/help-and-support/delay-repay' },
    { id: 'tpe', name: 'TransPennine Express', short: 'TransPennine', bands: STANDARD, season: FOUR, both: true, url: 'https://www.tpexpress.co.uk/help/delay-repay-compensation' },
    { id: 'tfw', name: 'Transport for Wales', bands: STANDARD, season: TEN, url: 'https://tfw.wales/help-and-contact/rail/delay-repay', note: 'Transport for Wales says more than 15 minutes.' },
    { id: 'wmr', name: 'West Midlands Railway', short: 'West Midlands', bands: STANDARD, season: TEN, both: true, url: 'https://www.westmidlandsrailway.co.uk/about-us/delay-repay' }
  ];

  function find(id) { for (var i = 0; i < O.length; i++) if (O[i].id === id) return O[i]; return null; }
  function ms(iso) {
    var m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(iso || '');
    if (!m || +m[1] < 2000 || +m[1] > 2100) return null;
    var t = Date.UTC(+m[1], +m[2] - 1, +m[3]);
    return new Date(t).toISOString().slice(0, 10) === iso ? t : null;
  }
  function add(iso, days) { return new Date(ms(iso) + days * 864e5).toISOString().slice(0, 10); }
  function long(iso) {
    return new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(ms(iso)).replace(',', '');
  }
  function gbp(n) { var p = Math.round(n * 100 + 1e-7); return '£' + (p % 100 ? (p / 100).toFixed(2) : String(p / 100)).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function short(op) { return op.short || op.name; }
  var EST = 'Our estimate';   // never 'You should get': the train company decides (29 Dec 2026)
  function band(bands, mins) { var hit = null; bands.forEach(function (b) { if (mins >= b[0]) hit = b; }); return hit; }

  /* lead, big, text and byText sit above the controls: keep text and byText to two lines on a 320px phone, so the boxes
     below never jump. Anything longer goes in note, which is shown under the controls.
     Returns {lead, big, text, note, by, byText, passed}. today: 'YYYY-MM-DD'. */
  function answer(st, today) {
    var op = find(st.o), mins = /^\d{1,4}$/.test(st.m) ? +st.m : null;
    var price = /^\d{1,5}(\.\d{1,2})?$/.test(st.p) ? +st.p : null;
    var r = { lead: 'Delay Repay', big: '', text: '', note: '', by: null, byText: '', passed: false };
    function out(big, text) {
      r.big = big; r.text = text;
      if (r.passed && r.by && !(op && (op.tfl || op.strict))) {
        if (r.lead === EST) r.lead = 'It would have been';
        r.note += (r.note ? ' ' : '') + 'National Rail rules give 28 days unless the company allows longer. You can still ask.';
      }
      return r;
    }
    if (!op || !TICKETS[st.t]) return out('Pick your train company', 'Each one has its own rules.');

    if (ms(st.d) !== null && st.d > today) r.byText = 'Pick the day you travelled to see your last day to claim.';
    else if (ms(st.d) !== null) {
      r.by = add(st.d, 28);
      r.passed = r.by < today;
      r.byText = (r.passed ? 'The 28 days ended on ' : 'Claim by ') + long(r.by) + '.';
    } else r.byText = 'Add the travel date to see your last day to claim.';

    if (mins === null) return out('Add the minutes late', 'Count how late you arrived at your destination.');
    if (op.auto && mins >= op.auto.from && mins < op.bands[0][0]) {
      r.by = null; r.byText = 'No smartcard? Nothing due under ' + op.bands[0][0] + ' minutes.'; r.lead = 'With a ' + op.name + ' smartcard';
      return out(gbp((mins - op.auto.from + 1) * op.auto.pence / 100), op.auto.pence + 'p a minute from the second minute, paid automatically.');
    }
    var first = op.tfl || op.from || (op.unread ? null : op.bands[0][0]);
    if (first && mins < first) {
      r.by = null; r.byText = 'No claim to make for this delay.';
      return out('Nothing due', short(op) + ' pays from ' + first + ' minutes. You put ' + mins + '.');
    }
    if ((op.tfl || op.strict) && r.passed) {
      return out('Too late to claim', op.tfl ? 'TfL allows 28 days from the delayed journey.' : short(op) + ' turns down claims made after 28 days.');
    }
    if (price === null || price <= 0) return out('Add the ticket price', 'In pounds, for example 24.50.');

    var season = st.t === 'week' || st.t === 'month' || st.t === 'quarter' || st.t === 'year';
    r.lead = EST;
    r.note = op.note || '';

    if (op.tfl) {
      if (season) { r.lead = 'Delay refund'; return out('One single fare', 'We can’t work out a single fare from a season price.'); }
      r.note = 'Only for delays within TfL’s control. Strikes and planned works don’t count.';
      return out(gbp(st.t === 'ret' ? price / 2 : price),
        (st.t === 'ret' ? 'Half your return price' : 'Your single fare') + ', if the delay was within TfL’s control.');
    }

    if (op.unread || !op.bands) {
      var who = op.unread ? 'we could not read their own page' : 'their page gives no amounts';
      if (mins >= 60 && !season) {
        r.lead = 'At least';
        r.note = 'National Rail rules give at least half the price of the late journey from 60 minutes. Their own scheme may pay more.';
        return out(gbp(price * (st.t === 'ret' ? 0.25 : 0.5)), 'The National Rail minimum: ' + who + '.');
      }
      r.lead = 'Delay Repay'; r.note = '';
      return out('Check their page', 'No figure from us: ' + who + '.');
    }

    if (season && op.weekly) {
      if (st.t !== 'week') { r.lead = 'Delay Repay'; r.note = ''; return out('Check their page', 'We found no delay amount for this season ticket.'); }
      r.note = 'One claim per weekly ticket.';
      return out(gbp(price * op.weekly / 100), op.weekly + '% of your weekly ticket.');
    }

    var b = band(op.bands, mins);
    if (season && op.per) {
      var by = op.per[st.t] * (mins < 60 ? 2 : 1);
      return out(gbp(price / by), 'Your season price ÷ ' + by + ', the figure ' + short(op) + ' publishes.');
    }
    if (season) {
      var parts = op.season && op.season[st.t];
      if (!parts) { r.lead = 'Delay Repay'; r.note = ''; return out('Check their page', 'We did not read how they price this season ticket.'); }
      var two = mins >= 120;
      var journeys = two && op.both ? 2 : 1;
      if (two && !op.both && !op.one) { r.lead = 'At least'; r.note = 'From 2 hours they may count a second journey too.'; }
      return out(gbp(price / parts * journeys * b[1] / 100),
        b[1] + '% of ' + (journeys === 2 ? 'two journeys, each' : 'one journey, which is') + ' your price ÷ ' + parts + '.');
    }

    var pct = st.t === 'ret' ? b[2] : b[1];
    return out(gbp(price * pct / 100), short(op) + ' pays ' + pct + '% of a ' + (st.t === 'ret' ? 'return' : 'single') + ' price at this delay.');
  }

  /* What was typed, as the plain number answer() reads, or null when it can't be one. '' stays ''. */
  function pounds(text) {
    var v = String(text || '').replace(/[£\s]/g, '');
    if (/^\d{1,3}(,\d{3})+(\.\d{1,2})?$/.test(v)) v = v.replace(/,/g, ''); /* 1,200 is a thousand; 12,50 is not 1250 */
    var k = /^(\d{1,2}(?:\.\d{1,3})?)k$/i.exec(v);
    if (k) v = String(Math.round(+k[1] * 1000));
    v = v.replace(/^\./, '0.').replace(/\.$/, '');
    return v === '' || /^\d{1,5}(\.\d{1,2})?$/.test(v) ? v : null;
  }
  function minutes(text) {
    var v = String(text || '').trim().replace(/\s*(m|mins?|minutes?)\.?$/i, '');
    return v === '' || /^\d{1,4}$/.test(v) ? v : null;
  }

  var api = { pounds: pounds, minutes: minutes, answer: answer, operators: O, tickets: TICKETS, example: EXAMPLE, add: add, long: long, gbp: gbp, conditions: NR };
  if (typeof module !== 'undefined') { module.exports = api; return; }

  var tool = document.getElementById('dr-tool');
  if (!tool) return;
  function london() { return new Date().toLocaleDateString('en-CA', { timeZone: 'Europe/London' }); }
  var today = london();
  EXAMPLE.d = add(today, -1);
  var state = copy(EXAMPLE), touched = false, mine = {}, confirmed = false; /* mine: which of minutes, price and date the visitor has put in */
  function copy(o) { var r = {}; for (var k in o) r[k] = o[k]; return r; }
  function $(id) { return document.getElementById(id); }

  /* What was typed stays in state; this is the cleaned copy the sum is worked out from. */
  function clean() { var c = copy(state); c.m = minutes(state.m) || ''; c.p = pounds(state.p) || ''; return c; }
  function ours() { return ['m', 'p', 'd'].filter(function (k) { return !mine[k]; }).map(function (k) { return { m: 'minutes', p: 'price', d: 'date' }[k]; }); }
  function err(k, text) { var p = $('dr-' + k + '-err'); p.textContent = text; p.hidden = !text; $('dr-' + k).setAttribute('aria-invalid', String(!!text)); }
  /* Is this box half typed, or wrong? 4 on the way to 45 must not flash "Nothing due". */
  function half(k) {
    var c = clean();
    if (k === 'm') return c.m.length < 2 || answer(c, today).big === 'Nothing due';
    if (k === 'p') return !(+c.p > 0);
    return k === 'd' && !!dateFault();
  }
  function dateFault() { return $('dr-d').validity.badInput || (state.d && ms(state.d) === null) ? 'Pick a real date.' : state.d > today ? 'That date is in the future. Claim once you have travelled.' : ''; }
  // The example stays useful, but cannot enable a claim. Explicit confirmation covers
  // unchanged example-like values as well as typed values. This never changes answer().
  function complete(c) {
    return !!find(c.o) && TICKETS.hasOwnProperty(c.t) && /^\d{1,4}$/.test(c.m) &&
      +c.p > 0 && ms(c.d) !== null && c.d <= today && !dateFault();
  }
  function gate(c, a, op, editing) {
    var link = $('dr-claim'), status = $('dr-claim-status'), confirm = $('dr-confirm');
    link.removeAttribute('href'); link.setAttribute('aria-disabled', 'true'); link.tabIndex = -1;
    link.textContent = 'Their claim page'; confirm.disabled = !!editing || !complete(c) || confirmed;
    if (editing) { status.textContent = 'Updating your estimate. Check your details again.'; return; }
    if (!complete(c)) { status.textContent = 'Complete your train, minutes late, ticket price, type and travel date.'; return; }
    if (!confirmed) { status.textContent = 'Confirm your own journey details before using the claim link.'; return; }
    if (!a || !op) return;
    // Date elapsed alone cannot imply a possible claim: short-delay and automatic
    // smartcard results can retain passed=true even after answer() clears their date.
    var positive = /^£/.test(a.big) && Number(a.big.replace(/[£,]/g, '')) > 0;
    var claimable = positive && a.lead === EST && a.by && !a.passed;
    var check = (a.big === 'Check their page' && !a.passed) ||
      (positive && a.by && !a.passed && a.lead === 'At least') ||
      (positive && a.by && a.passed && !op.strict && !op.tfl &&
        (a.lead === 'It would have been' || a.lead === 'At least'));
    if (claimable || check) {
      link.href = op.url; link.removeAttribute('aria-disabled'); link.removeAttribute('tabindex');
      if (claimable) status.textContent = 'Estimate only — not submitted or paid.';
      else { link.textContent = 'Check their rules'; status.textContent = 'Check the train company’s rules; this is not a confirmed claim amount.'; }
    } else if (/smartcard/.test(a.lead)) status.textContent = 'Smartcard compensation is paid automatically if eligible.';
    else if (a.passed) status.textContent = 'The 28-day claim window has ended.';
    else status.textContent = 'No claim link for this result. Check the estimate above.';
  }
  function errors(c) {
    err('m', c.m ? '' : 'Whole minutes only, like 45.');
    err('p', +c.p > 0 ? '' : 'Pounds only, like 24.50.');
    err('d', dateFault());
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
    today = london(); EXAMPLE.d = add(today, -1); /* a page left open past midnight keeps up */
    if (!mine.d) state.d = EXAMPLE.d;
    var c = clean(), left = ours(), a = answer(c, today), op = find(state.o);
    $('dr-for').textContent = !touched ? 'Example: Avanti, 45 minutes late, £40 single. Put yours in above.' : left.length ? short(op) + ', still our example ' + left.join(', ').replace(/, (\w+)$/, ' and $1') : 'Your answer for ' + short(op) + ', from what you put in above.';
    $('dr-lead').textContent = a.lead;
    $('dr-big').textContent = a.big;
    $('dr-big').dataset.words = String(!/^£/.test(a.big));
    $('dr-text').textContent = a.text;
    $('dr-by').textContent = a.byText;
    $('dr-note').textContent = a.note;
    live(a, left.length);

    ['o', 't', 'm', 'p', 'd'].forEach(function (k) { if ($('dr-' + k).value !== state[k]) $('dr-' + k).value = state[k]; });
    errors(c);
    gate(c, a, op, false);
    place();
  }

  /* The short answer in the row above the boxes. It takes the place of the hint once the amount has gone up off the screen,
     and that row sticks under the header, so a change always shows. Two short lines at 320px. */
  function live(a, some) {
    var amount = /^£/.test(a.big);
    $('dr-live-lead').textContent = !amount ? '' : !touched ? 'Example' : /smartcard/.test(a.lead) ? 'Smartcard' : a.lead === EST ? (some ? 'So far' : 'Estimate') : a.lead === 'It would have been' ? 'Was' : a.lead;
    $('dr-live-big').textContent = a.big;
    $('dr-live-by').textContent = a.by ? (a.passed ? '28 days ended ' : 'Claim by ') + brief(a.by) : a.big === 'Nothing due' ? 'No claim to make' : /smartcard/.test(a.lead) ? 'Paid automatically' : 'Add the travel date';
  }
  function brief(iso) { return new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', day: 'numeric', month: 'short', year: 'numeric' }).format(ms(iso)); }
  function place() {
    var h = document.querySelector('.lti-h'), tall = h ? Math.round(h.getBoundingClientRect().height) : 0;
    tool.style.setProperty('--dr-hdr', tall + 'px');
    $('dr-top').classList.toggle('live', touched && !waiting);
  }

  /* Our example's minutes, price and date stay out of the address, so a reload never passes them off as theirs. */
  function hash() {
    var c = clean();
    return '#' + Object.keys(EXAMPLE).filter(function (k) { return k === 'o' || k === 't' || (mine[k] && c[k]); }).map(function (k) { return k + '=' + encodeURIComponent(c[k]); }).join('&');
  }
  function read() {
    var found = false;
    state = copy(EXAMPLE); mine = {}; confirmed = false;
    location.hash.slice(1).split('&').forEach(function (bit) {
      var kv = bit.split('='), k = kv[0], v = kv[1] || '';
      var ok = (k === 'o' && !!find(v)) || (k === 't' && TICKETS.hasOwnProperty(v)) || (k === 'm' && /^\d{1,4}$/.test(v)) ||
        (k === 'p' && /^\d{1,5}(\.\d{1,2})?$/.test(v)) || (k === 'd' && ms(v) !== null);
      if (ok) { state[k] = v; found = mine[k] = true; }
    });
    touched = found;
  }
  function field(ev) {
    var m = /^dr-([otmpd])$/.exec(ev.target.id || '');
    if (!m) return;
    var v = ev.target.value;
    if (state[m[1]] === v) return;
    state[m[1]] = v; touched = mine[m[1]] = true; confirmed = false; $('dr-said').textContent = '';
    gate(clean(), null, null, true); $('dr-top').classList.toggle('live', false);
    history.replaceState(null, '', hash());
    if (half(m[1])) hold(1200); else show();
  }
  tool.addEventListener('input', field);
  tool.addEventListener('change', field);
  tool.addEventListener('focusout', function () { if (waiting) hold(200); }); // a beat, so a button being tapped does not move first
  tool.addEventListener('click', function (ev) {
    var b = ev.target.closest ? ev.target.closest('button') : null;
    if (!b) return;
    settle();
    if (b.id === 'dr-confirm') {
      var c = clean();
      if (!complete(c)) return;
      confirmed = true; touched = true;
      ['o', 't', 'm', 'p', 'd'].forEach(function(k) { mine[k] = true; });
      history.replaceState(null, '', hash()); show();
      // Move keyboard/screen-reader focus to result, not an outbound link.
      $('dr-lead').setAttribute('tabindex', '-1'); $('dr-lead').focus({preventScroll:true});
      $('dr-lead').scrollIntoView({block:'center',behavior:'instant'});
    } else if (b.id === 'dr-reset') {
      state = copy(EXAMPLE); touched = false; mine = {}; confirmed = false; $('dr-said').textContent = '';
      history.replaceState(null, '', location.pathname + location.search); show();
    } else if (b.id === 'dr-share') {
      var url = 'https://lefttoit.com/delay-repay/' + (touched ? hash() : '');
      var line = (touched && !ours().length ? '' : 'Example. ') + $('dr-lead').textContent + ': ' + $('dr-big').textContent + '. ' + $('dr-by').textContent;
      var said = $('dr-said');
      var put = function () {
        if (!navigator.clipboard) { said.textContent = url; return; }
        navigator.clipboard.writeText(line + ' ' + url).then(function () { said.textContent = 'Copied: paste it anywhere.'; }, function () { said.textContent = url; });
      };
      if (navigator.share) navigator.share({ title: 'Delay Repay', text: line, url: url }).catch(function (e) { if (e.name !== 'AbortError') put(); });
      else put();
    }
  });
  window.addEventListener('hashchange', function () { read(); show(); });
  document.addEventListener('visibilitychange', function () { if (london() !== today) show(); });
  addEventListener('scroll', place, { passive: true });
  addEventListener('resize', place);
  read();
  show();
  place();
})();
