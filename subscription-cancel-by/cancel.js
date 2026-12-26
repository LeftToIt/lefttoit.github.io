/* Cancel-by date. Rules: DMCC Act 2024 ss.254-272, SI 2026/1275 and Schedule 22; before 2027, SI 2013/3134 regs 28 and 30. Read 26 December 2026. Nothing leaves the page. */
(function () {
  'use strict';
  var START_DATE = '2027-01-01';
  var KINDS = { svc: 'gym or club', dig: 'apps, streaming or downloads', box: 'goods box', out: 'bills or cover' };
  var WHENS = { new: 'just signed up', trial: 'trial or discount ended', year: 'renewed for 12 months or more', month: 'monthly renewal' };

  function ms(iso) {
    var m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(iso || '');
    if (!m || +m[1] < 1990 || +m[1] > 2200) return null;
    var t = Date.UTC(+m[1], +m[2] - 1, +m[3]);
    return new Date(t).toISOString().slice(0, 10) === iso ? t : null;
  }
  function add(iso, days) { return new Date(ms(iso) + days * 864e5).toISOString().slice(0, 10); }
  function longstop(end) {
    var d = new Date(ms(end));
    d.setUTCFullYear(d.getUTCFullYear() + 1);
    return new Date(d.getTime() - 864e5).toISOString().slice(0, 10);
  }
  function long(iso) {
    return new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(ms(iso)).replace(',', '');
  }

  function short(iso) {
    return new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }).format(ms(iso)).replace(',', '');
  }

  function plain(iso) { return short(iso).replace(/^\S+ /, ''); }
  /* A date we can use: real, and no more than two years ahead (further off is a mistyped year). */
  function usable(iso, today) { return ms(iso) !== null && iso <= add(today, 731); }
  /* Our example joins on the 4th: this month while its last day (the 18th) is still to come, else next month. Never before the rules start. */
  function example(today) {
    var y = +today.slice(0, 4), m = +today.slice(5, 7) - 1 + (+today.slice(8) > 18 ? 1 : 0);
    var s = new Date(Date.UTC(y, m, 4)).toISOString().slice(0, 10);
    if (s < START_DATE) s = '2027-01-04';
    return { k: 'svc', s: s, w: 'new', g: add(s, 4), c: add(s, 30), x: 'no' };
  }

  var DELIVERED = 'date the whole first delivery arrived';
  function addDate(key, what) { return { fix: key, big: 'Add the ' + what, text: 'The 14 days are counted from it.' }; }
  function tooEarly(key, what) { return { fix: key, big: 'Check your dates', text: 'The ' + what + ' can’t be before the sign-up date.' }; }

  /* The whole rule. Returns {big, text, end?, passed?, note?, fix?, older?}. older = the older rule's last day, or 'ask' when the delivery date would give it. fix = the date box (s, g or c) to put right first. */
  function answer(st, today) {
    if (st.k === 'out') return { big: 'Not covered', text: 'Energy, water, broadband, mobile, insurance and banking are outside these rules. You may have other rights to cancel: check the firm’s own terms.' };
    if (!usable(st.s, today)) return { fix: 's', big: 'Add your sign-up date', text: 'The date you agreed to the contract decides it.' };
    var goods = st.w === 'new' && st.k === 'box' && st.x !== 'yes';
    if (st.s < START_DATE) {
      /* SI 2013/3134 regs 28-30: distance sign-ups before 2027 have their own 14 days (goods: from delivery; fresh or custom goods: none). */
      if (goods && st.g && !usable(st.g, today)) return addDate('g', DELIVERED);
      if (goods && st.g && st.g < st.s) return tooEarly('g', DELIVERED);
      var last = add(goods && st.g ? st.g : st.s, 14);
      var older = st.w !== 'new' ? '' : st.k === 'box' && !goods ? ' Fresh or custom goods usually have no older 14-day right either. Check the firm’s terms.'
        : goods && !st.g ? ' Ordered online or by phone? Older rules may give you 14 days from delivery: add that date.'
        : today > last ? '' : (st.k === 'dig' ? '' : goods ? ' Ordered online or by phone?' : ' Joined online or by phone?') + ' Older rules may let you cancel until ' + long(last) + (st.k === 'dig' ? ', or sooner if you agreed to start at once.' : '.'); /* apps: reg 37 */
      return { big: 'Not covered', older: /until/.test(older) ? last : /add that/.test(older) ? 'ask' : '', text: 'Signed up before 1 January 2027, so these rules don’t apply' + (older ? '.' + older : ', even if it renews later. Check the firm’s terms.') };
    }
    if (st.w === 'month') return { big: 'No new 14 days', text: 'A monthly renewal gives no new 14 days. First payment after a free or cheap period? Pick Trial ended. You can still end it before the next payment.' };
    var from = st.w !== 'new' ? st.c : (goods ? st.g : st.s);
    var key = st.w !== 'new' ? 'c' : 'g';
    var what = st.w !== 'new' ? 'payment date' : (goods ? DELIVERED : 'sign-up date');
    if (!usable(from, today)) return addDate(key, what);
    if (from < st.s) return tooEarly(key, what);
    var end = add(from, 14), left = Math.round((ms(end) - ms(today)) / 864e5);
    if (left < 0) {
      /* SI 2026/1275 regs 5-6: never later than 12 months beginning with the original last day. */
      var latest = longstop(end);
      return { big: 'Passed: ' + long(end), end: end, passed: true,
        text: today > latest ? 'Any extra time for missing cooling-off details has run out too. Check the firm’s own terms.'
          : 'If the firm never sent the cooling-off details it had to, you may still be able to cancel, until ' + long(latest) + ' at the latest. If it has since sent them late, you get 14 days starting the day it sent them. Ask it in writing.' };
    }
    var r = { big: long(end), end: end,
      text: 'Send your cancellation by the end of this day' + (left === 0 ? ': that’s today.' : ' (' + left + (left === 1 ? ' day' : ' days') + ' from today).') };
    if (st.k === 'dig' && st.w === 'new') r.note = 'Sooner if you agreed to start at once and to lose this right.';
    else if (st.w === 'new') r.note = 'You may not get every penny back.';
    else r.note = 'You may only get part of that payment back.';
    return r;
  }

  function ics(end) {
    var d = end.replace(/-/g, ''), n = add(end, 1).replace(/-/g, '');
    return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Left To It//Cancel by//EN', 'BEGIN:VEVENT',
      'UID:cancel-by-' + d + '@lefttoit.com', 'DTSTAMP:20261222T000000Z', 'DTSTART;VALUE=DATE:' + d, 'DTEND;VALUE=DATE:' + n,
      'SUMMARY:Last day to cancel (14-day cooling-off)',
      'DESCRIPTION:Send a clear cancellation in writing by the end of today.', '  Keep a copy showing when you sent it.',
      'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:2 days left to cancel', 'TRIGGER:-P2D', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR', ''].join('\r\n');
  }

  if (typeof module !== 'undefined') { module.exports = { answer: answer, ics: ics, add: add, example: example }; return; }

  var tool = document.getElementById('sc-tool');
  if (!tool) return;
  function now() { /* today in London, as 2027-01-04 */
    var p = {};
    new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
    return p.year + '-' + p.month + '-' + p.day;
  }
  var today = now(), EXAMPLE = example(today);
  var state = copy(EXAMPLE), touched = false, mine = {}, blob = null; /* mine: which dates the visitor has put in */
  function copy(o) { var r = {}; for (var k in o) r[k] = o[k]; return r; }
  function $(id) { return document.getElementById(id); }

  /* The dates this answer is worked out from, and whether they are all the visitor's. */
  function uses() {
    if (state.k === 'out') return [];
    if (state.w === 'month') return ['s'];
    if (state.w !== 'new') return ['s', 'c'];
    return state.k === 'box' && state.x !== 'yes' && (state.g || !before()) ? ['s', 'g'] : ['s'];
  }
  /* Signed up before the rules start: "Not covered" needs no delivery date; one only adds the older rule's last day. */
  function before() { return usable(state.s, today) && state.s < START_DATE; }
  function theirs() { return touched && uses().every(function (k) { return mine[k] && usable(state[k], today); }); }
  /* Picked or half-picked, but not a date we can use (an empty box is one to add, not one to fix). */
  function wrong(k) { return early(k) || (!usable(state[k], today) && (!!state[k] || $('sc-' + k).validity.badInput)); }
  function unfinished() {
    if (uses().some(wrong)) return 'Not finished: check the date';
    return 'Not finished: ' + (uses().filter(function (k) { return !state[k]; }).length > 1 ? 'two dates' : 'one date') + ' to add';
  }
  /* A line under a date we can't use; what was picked stays there. */
  function early(k) { return k !== 's' && uses().indexOf(k) > -1 && usable(state[k], today) && usable(state.s, today) && state[k] < state.s; }
  function fault(k) {
    if ((state[k] && ms(state[k]) === null) || $('sc-' + k).validity.badInput) return 'Pick a real date, like 4 January 2027.';
    if (state[k] && !usable(state[k], today)) return 'Check the year: this is over two years away.';
    return early(k) && mine[k] && mine.s ? 'This is before the sign-up date. Check both dates.' : '';
  }
  /* Their date against our example's proves nothing: empty ours and ask for it. */
  function dropOurs() {
    if (before() && !mine.g) state.g = ''; /* our example delivery is after the start, so it says nothing about theirs */
    ['g', 'c'].forEach(function (k) {
      if (early(k) && mine.s && !mine[k]) state[k] = '';
      else if (early(k) && mine[k] && !mine.s) state.s = '';
    });
  }
  function dates() {
    ['s', 'g', 'c'].forEach(function (k) {
      var text = fault(k), p = $('sc-' + k + '-err');
      p.textContent = text; p.hidden = !text; $('sc-' + k).setAttribute('aria-invalid', String(!!text));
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
  function show() {
    var had = seen();
    steady(draw);
    seen().forEach(function (id) { if (had.indexOf(id) < 0) clear($(id)); });
  }
  /* A date box or red line that has just appeared is never left under the answer bar. */
  function seen() { return ['sc-box', 'sc-gf', 'sc-cf', 'sc-s-err', 'sc-g-err', 'sc-c-err'].filter(function (id) { return !$(id).hidden; }); }
  function clear(el) {
    if (!touched || !el.getClientRects().length) return;
    var by = el.getBoundingClientRect().bottom - (window.innerHeight - $('sc-bar').offsetHeight - 24);
    if (by > 0 && by < window.innerHeight / 2) window.scrollBy({ top: by, behavior: 'instant' });
  }
  function draw() {
    clearTimeout(waiting); waiting = 0;
    today = now(); /* the page may have been open since yesterday */
    if (!touched) state = copy(EXAMPLE = example(today));
    dropOurs();
    var a = answer(state, today), bad = !!a.fix && wrong(a.fix);
    if (bad) a.big = a.big.replace(/^Add/, 'Check'); /* a half-cleared date is one to fix everywhere it is named */
    $('sc-for').textContent = !touched ? 'Example: gym joined ' + plain(state.s) : a.fix ? unfinished() : theirs() ? 'Your answer: ' + KINDS[state.k] : 'Still using our example date: add yours';
    $('sc-lead').textContent = a.end && !a.passed ? 'Last day to cancel' : 'New subscription rules';
    $('sc-big').textContent = a.big;
    $('sc-text').textContent = a.text;
    $('sc-note').textContent = a.note || '';
    var cal = $('sc-cal'), has = !!a.end && !a.passed;
    cal.hidden = !has; $('sc-next').hidden = has || !!a.fix;
    /* A date to put right: the main button goes to its box, and there is no answer to share yet. */
    $('sc-fix').hidden = !a.fix; $('sc-share').hidden = !!a.fix;
    if (a.fix) $('sc-fix').textContent = bad ? 'Fix the date' : 'Add the date';
    /* The same answer in a few words, on screen while the box above is not. */
    $('sc-bar-lead').textContent = !touched ? 'Example: last day to cancel' : a.fix ? 'Not finished' : theirs() ? (has ? 'Last day to cancel' : 'Your answer') : has ? 'Last day, with our example date' : 'With our example date';
    $('sc-bar-big').textContent = a.end ? (a.passed ? 'Passed: ' : '') + short(a.end) : a.fix && a.big !== 'Check your dates' ? (bad ? 'Check the ' : 'Add the ') + { s: 'sign-up', g: 'delivery', c: 'payment' }[a.fix] + ' date' : a.big;
    if (a.older) { /* so a date typed down here shows its effect here */
      $('sc-bar-lead').textContent = 'Not covered. Older rules: maybe';
      $('sc-bar-big').textContent = a.older === 'ask' ? 'Add the delivery date' : 'Until ' + short(a.older);
    }
    if (blob) { URL.revokeObjectURL(blob); blob = null; }
    if (has) { blob = URL.createObjectURL(new Blob([ics(a.end)], { type: 'text/calendar' })); cal.href = blob; }
    var btns = tool.querySelectorAll('.sc-chip');
    for (var i = 0; i < btns.length; i++) btns[i].setAttribute('aria-pressed', String(state[btns[i].getAttribute('data-k')] === btns[i].getAttribute('data-v')));
    ['s', 'g', 'c'].forEach(function (k) { if ($('sc-' + k).value !== state[k]) $('sc-' + k).value = state[k]; });
    dates();
    var later = state.w === 'trial' || state.w === 'year', off = state.k === 'out' || state.w === 'month';
    $('sc-box').hidden = !(state.k === 'box' && state.w === 'new');
    $('sc-gf').hidden = state.x === 'yes';
    $('sc-cf').hidden = !later || off;
  }

  /* A date goes in the address only once it is theirs, so a reload never passes ours off as theirs. */
  function hash() { return '#' + Object.keys(EXAMPLE).filter(function (k) { return !/^[sgc]$/.test(k) || mine[k]; }).map(function (k) { return k + '=' + state[k]; }).join('&'); }
  function changed(typing) { touched = true; $('sc-said').textContent = ''; history.replaceState(null, '', hash()); if (typing && ['s', 'g', 'c'].some(fault)) hold(1200); else show(); }

  function read() {
    var found = false;
    today = now(); state = copy(EXAMPLE = example(today)); mine = {};
    location.hash.slice(1).split('&').forEach(function (bit) {
      var kv = bit.split('='), k = kv[0], v = kv[1];
      var ok = (k === 'k' && KINDS.hasOwnProperty(v)) || (k === 'w' && WHENS.hasOwnProperty(v)) ||
        (k === 'x' && (v === 'no' || v === 'yes')) || ((k === 's' || k === 'g' || k === 'c') && usable(v, today));
      if (ok) { state[k] = v; found = true; if (/^[sgc]$/.test(k)) mine[k] = true; }
    });
    touched = found;
  }

  function day(ev) {
    var id = ev.target.id || '';
    if (!/^sc-[sgc]$/.test(id) || (mine[id.slice(3)] && state[id.slice(3)] === ev.target.value)) return; /* typing the same day as our example still makes it theirs */
    state[id.slice(3)] = ev.target.value; mine[id.slice(3)] = true; changed(true);
  }
  tool.addEventListener('input', day);
  tool.addEventListener('change', day);
  tool.addEventListener('focusout', function () { if (waiting) hold(200); }); // a beat, so a button being tapped does not move first
  tool.addEventListener('click', function (ev) {
    settle();
    var b = ev.target.closest ? ev.target.closest('button,#sc-cal') : null;
    if (!b) return;
    if (b.id === 'sc-cal') { if (b.hidden) ev.preventDefault(); return; }
    if (b.id === 'sc-fix') {
      var f = $('sc-' + answer(state, today).fix);
      f.focus({ preventScroll: true }); f.scrollIntoView({ block: 'center', behavior: 'instant' }); return;
    }
    if (b.id === 'sc-reset') {
      state = copy(EXAMPLE); touched = false; mine = {}; $('sc-said').textContent = $('sc-s').value = $('sc-g').value = $('sc-c').value = '';
      history.replaceState(null, '', location.pathname + location.search); show();
    } else if (b.classList.contains('sc-chip')) {
      var k = b.getAttribute('data-k'), v = b.getAttribute('data-v');
      state[k] = k === 'x' && state.x === 'yes' ? 'no' : v; changed();
    } else if (b.id === 'sc-share') {
      var url = 'https://lefttoit.com/subscription-cancel-by/' + (touched ? hash() : '');
      var line = (theirs() ? '' : 'Example. ') + $('sc-lead').textContent + ': ' + $('sc-big').textContent + '.';
      var said = $('sc-said');
      var put = function () {
        if (!navigator.clipboard) { said.textContent = url; return; }
        navigator.clipboard.writeText(line + ' ' + url).then(function () { said.textContent = 'Copied: paste it anywhere.'; }, function () { said.textContent = url; });
      };
      if (navigator.share) navigator.share({ title: 'My cancel-by date', text: line, url: url }).catch(function (e) { if (e.name !== 'AbortError') put(); });
      else put();
    }
  });
  window.addEventListener('hashchange', function () { read(); show(); });
  window.addEventListener('visibilitychange', function () { if (now() !== today) show(); });
  if (window.IntersectionObserver) new IntersectionObserver(function (e) {
    $('sc-bar').classList.toggle('stick', e[e.length - 1].intersectionRatio < .9);
  }, { rootMargin: '-110px 0px 0px 0px', threshold: [0, .9] }).observe($('sc-big')); // 110px: the site header
  read();
  show();
})();
