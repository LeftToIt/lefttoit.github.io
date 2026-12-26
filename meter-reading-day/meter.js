/* Meter reading day: the page. Dates come from logic.js; supplier words from DATA.md (read 26 December 2026). Nothing leaves the page. */
(function () {
  'use strict';
  var M = typeof module !== 'undefined' ? require('./logic.js') : window.MeterDay;
  var START = { s: 'eon', m: 'normal', t: 'var', f: '' };
  var SAID = {
    eon: 'from 5 days before the price cap changes to 5 days after',
    bg: 'a few days before, or up to 14 days after a new price cap is set',
    so: 'Any time in the week before the change works well.',
    uw: 'submit a meter reading on 31 December or 1 January',
    octopus: 'on - or close to - the date your prices change',
    edf: 'make sure your meter readings are up to date before your prices change on 1 January',
    ovo: 'Send a reading before the price cap changes'
  };
  var CAP = '/energy/price-cap/', COMPARE = '/energy/compare/';

  function long(iso, year, short) {
    var o = { timeZone: 'UTC', weekday: year || short ? 'short' : 'long', day: 'numeric', month: 'long' };
    if (year) o.year = 'numeric';
    return new Intl.DateTimeFormat('en-GB', o).format(Date.parse(iso + 'T00:00:00Z')).replace(',', '');
  }
  function plan(st, today) {
    return M.plan({ supplier: st.s, today: today, smart: st.m === 'smart', prepay: st.m === 'prepay', fixed: st.t === 'fixed', fixEnds: st.t === 'fixed' ? st.f : '' });
  }

  /* Why bother, in one line. "Go up" is only known for 1 January 2027 (DATA.md); any other change may go either way. */
  function reason(change, today) {
    var on = new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', day: 'numeric', month: 'long' }).format(Date.parse(change + 'T00:00:00Z'));
    var past = today >= change, up = change === '2027-01-01';
    return 'Energy prices ' + (up ? (past ? 'went up' : 'go up') : past ? 'may have changed' : 'can change') + ' on ' + on +
      '. A reading helps you pay the ' + (up ? 'old' : 'right') + ' price for what you ' + (past ? 'used' : 'use') + ' before then.';
  }

  /* Every result: {lead, big, text, said, href, go, cal, bar}. bar = the answer in a few words, on screen beside the choices. */
  function words(r, today) {
    var page = r.send ? { href: r.send, go: 'Send reading' } : { href: CAP, go: 'Check price cap' };
    var o = { lead: '', big: '', text: '', said: '', bar: '', href: page.href, go: page.go, cal: false };
    if (r.status === 'not-needed') {
      o.lead = 'For this price change';
      o.big = 'No reading needed';
      o.href = CAP; o.go = 'Check price cap'; o.bar = 'No reading needed';
      if (r.why === 'smart') o.text = 'A smart meter that is sending readings does it for you.', o.said = 'If it has stopped sending, tap “Normal”.';
      else if (r.why === 'prepay') { o.big = o.bar = 'Nothing to send'; o.text = 'A prepayment meter has no reading to send.'; o.said = 'On a traditional prepayment meter, OVO says new prices start with the first top-up on or after the change.'; }
      else o.text = 'A fixed deal isn’t affected while it lasts.', o.said = 'Add its end date below to get that day.';
      return o;
    }
    if (r.status === 'fix-ending') {
      o.lead = 'Fix ends: read your meter on';
      o.big = long(r.day, true); o.bar = 'Read it ' + o.big;
      o.text = 'Your price can change when your fix ends. A reading helps you pay the fixed price until then.';
      o.href = COMPARE; o.go = 'Compare tariffs'; o.cal = true;
      return o;
    }
    if (r.status === 'wait') {
      o.lead = 'Read your meter on';
      o.big = long(r.day); o.bar = 'Read it ' + long(r.day, false, true);
      o.cal = true;
    } else if (r.status === 'now') {
      o.lead = 'Read your meter and send it';
      o.big = 'Today'; o.bar = 'Read it today';
    } else {
      o.lead = 'Our suggested day has passed';
      o.big = 'Read and send it now'; o.bar = 'Read and send it now';
    }
    o.text = reason(r.change, today);
    if (r.checked) o.said = r.name + ' says: “' + SAID[r.supplier] + '”';
    else if (r.supplier === 'other') o.said = 'Send it in your supplier’s app or website. The day is our general advice, not its words.';
    else o.said = 'For the change on ' + long(r.change, true) + ' we haven’t read ' + r.name + '’s advice yet. Its page is in “Good to know”.';
    return o;
  }

  if (typeof module !== 'undefined') { module.exports = { words: words, plan: plan, START: START }; return; }

  var tool = document.getElementById('md-tool');
  if (!tool) return;
  var today = new Date().toLocaleDateString('en-CA', { timeZone: 'Europe/London' });
  var state = copy(START), touched = false, mine = false, blob = null; // mine: they picked the supplier
  function copy(o) { var r = {}; for (var k in o) r[k] = o[k]; return r; }
  function $(id) { return document.getElementById(id); }
  function has(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
  function goodDate(v) { try { M.add(v, 0); M.changeDate(v); return v >= '2020-01-01' && v <= '2100-12-31'; } catch (e) { return false; } } // 0202 is a year half typed
  function bad() { var f = $('md-f'); return f.validity.badInput || (!!f.value && !goodDate(f.value)); }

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

  /* The date box and its red line sit clear of the answer bar whenever one of them has just appeared. */
  function clear() {
    var fix = $('md-fix'), bar = $('md-bar');
    if (fix.hidden || !fix.getBoundingClientRect) return;
    var by = fix.getBoundingClientRect().bottom - (window.innerHeight - bar.offsetHeight - 24);
    if (by > 0) window.scrollBy({ top: by, behavior: 'instant' });
  }
  function seen() { return $('md-fix').hidden ? '' : 'box' + $('md-f-err').textContent; }
  function show() {
    var was = seen();
    steady(draw);
    if (touched && seen().length > was.length) clear();
  }
  function draw() {
    clearTimeout(waiting); waiting = 0;
    // A wrong date never sits beside an answer: the old date is dropped and the box says what to do.
    if (bad() && state.f) { state.f = ''; history.replaceState(null, '', hash()); }
    var wrong = bad() && state.t === 'fixed' && state.m === 'normal';
    var r = plan(state, today), a = wrong ? { lead: 'When does your fix end?', big: 'Check the date', text: 'Put a real date below and we’ll show the day to read your meter.', said: '', bar: 'Check the date', href: CAP, go: 'Check price cap', cal: false } : words(r, today);
    $('md-lead').textContent = a.lead;
    $('md-big').textContent = a.big;
    $('md-text').textContent = a.text;
    $('md-quote').textContent = a.said;
    $('md-bar').textContent = wrong || mine || (touched && (r.status === 'not-needed' || r.status === 'fix-ending')) ? a.bar : 'Example: ' + a.bar.replace('Read it ', '');
    var go = $('md-go');
    go.href = a.href; go.textContent = a.go;
    var cal = $('md-cal');
    if (blob) { URL.revokeObjectURL(blob); blob = null; }
    cal.hidden = !a.cal;
    $('md-share').hidden = wrong; // no answer to share
    if (a.cal) { blob = URL.createObjectURL(new Blob([M.ics(r, today)], { type: 'text/calendar' })); cal.href = blob; }
    // Two short lines, always two: a longer supplier name never moves the choices below.
    var set = { normal: 'Normal meter', smart: 'Smart meter', prepay: 'Prepay' }[state.m] + (state.m !== 'normal' ? '' : state.t === 'fixed' ? ', fixed' : ', not fixed');
    $('md-for').textContent = !touched ? 'Example: E.ON Next' : mine ? 'For ' + (state.s === 'other' ? 'another supplier' : r.name) : 'Our example: E.ON Next';
    $('md-set').textContent = !touched ? 'Tap yours below' : mine ? set : 'Tap your supplier';
    dateError(bad() ? 'Pick a real date, like 31 March 2027.' : state.f && state.f < today ? 'That date has passed, so this is the day for a tariff that isn’t fixed. Fixed again? Put the new end date.' : '');
    $('md-said').textContent = '';
    var btns = tool.querySelectorAll('.md-chip');
    for (var i = 0; i < btns.length; i++) btns[i].setAttribute('aria-pressed', String(state[btns[i].getAttribute('data-k')] === btns[i].getAttribute('data-v')));
    $('md-fix').hidden = !(state.t === 'fixed' && state.m === 'normal');
    if ($('md-f').value !== state.f && !bad()) $('md-f').value = state.f; // never wipe what is being typed
  }

  function dateError(text) {
    var p = $('md-f-err');
    p.textContent = text; p.hidden = !text; $('md-f').setAttribute('aria-invalid', String(!!text));
  }
  // The supplier goes in the address only once picked, so a reload never passes our example off as theirs.
  function hash() { return '#' + (mine ? 's=' + state.s + '&' : '') + 'm=' + state.m + '&t=' + state.t + (state.f ? '&f=' + state.f : ''); }
  function changed() { touched = true; history.replaceState(null, '', hash()); show(); }

  function read() {
    var found = false;
    mine = false;
    state = copy(START);
    location.hash.slice(1).split('&').forEach(function (bit) {
      var kv = bit.split('='), k = kv[0], v = kv[1];
      var ok = (k === 's' && has(M.SUPPLIERS, v)) || (k === 'm' && (v === 'normal' || v === 'smart' || v === 'prepay')) ||
        (k === 't' && (v === 'var' || v === 'fixed')) || (k === 'f' && goodDate(v));
      if (ok) { state[k] = v; found = true; if (k === 's') mine = true; }
    });
    touched = found;
  }

  function date(ev) {
    if (ev.target.id !== 'md-f') return;
    var v = ev.target.value;
    if (bad()) { hold(1200); return; }
    if (v === state.f) { show(); return; }
    state.f = v;
    if (v && v < today) { touched = true; history.replaceState(null, '', hash()); hold(1200); } else changed();
  }
  tool.addEventListener('input', date);
  tool.addEventListener('change', date);
  /* Leaving the date box always looks again: with nothing good in it before, Chrome says nothing (no input or change)
     when an impossible date is typed, or when one is rubbed out. A beat first, so a button being tapped does not move. */
  tool.addEventListener('focusout', function (ev) { if (waiting || ev.target.id === 'md-f') hold(200); });
  tool.addEventListener('click', function (ev) {
    var b = ev.target.closest ? ev.target.closest('button,#md-cal') : null;
    if (!b) return;
    settle();
    if (b.hidden) { ev.preventDefault(); return; } // settle() has just taken it away
    if (b.id === 'md-cal') return;
    if (b.id === 'md-reset') {
      $('md-f').value = '';
      state = copy(START); touched = mine = false;
      history.replaceState(null, '', location.pathname + location.search); show();
    } else if (b.classList.contains('md-chip')) {
      state[b.getAttribute('data-k')] = b.getAttribute('data-v');
      if (b.getAttribute('data-k') === 's') mine = true;
      changed();
    } else if (b.id === 'md-share') {
      var url = 'https://lefttoit.com/meter-reading-day/' + (touched ? hash() : '');
      var line = (mine ? '' : 'Example, E.ON Next. ') + $('md-lead').textContent + ': ' + $('md-big').textContent + '.';
      var said = $('md-said');
      var put = function () {
        if (!navigator.clipboard) { said.textContent = url; return; }
        navigator.clipboard.writeText(line + ' ' + url).then(function () { said.textContent = 'Copied: paste it anywhere.'; }, function () { said.textContent = url; });
      };
      if (navigator.share) navigator.share({ title: 'Meter reading day', text: line, url: url }).catch(function (e) { if (e.name !== 'AbortError') put(); });
      else put();
    }
  });
  window.addEventListener('hashchange', function () { read(); $('md-f').value = state.f; show(); });
  // The short answer follows the choices only while the full one is off screen, so it never covers the first screen.
  if (window.IntersectionObserver) new IntersectionObserver(function (e) { $('md-bar').classList.toggle('stick', !e[e.length - 1].isIntersecting); }, { rootMargin: '-110px 0px 0px 0px' }).observe($('md-big'));
  read();
  show();
})();
