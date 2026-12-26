/* Last day to claim: the page. Rules and sums are in logic.js (window.ClaimDeadline). Nothing leaves the page.
   In Node it exports view() and ics(), so the build writes its example answer from the same code. */
(function () {
  'use strict';
  var node = typeof module === 'object' && !!module.exports;
  var C = node ? require('./logic.js') : window.ClaimDeadline;
  var URL_ = 'https://lefttoit.com/claim-deadline/';
  var COMPLAIN = '/guides/write-a-complaint/';
  var SUBS = { train: ['went', 'stayed'], bags: ['damaged', 'lost', 'delayed'], broadband: ['fixed', 'complained', 'deadlock'], parcel: ['shop', 'royalmail', 'tracked', 'evri'] };
  var NATIONS = ['ew', 'sco', 'ni'];

  function start(today) {
    return { t: 'train', train: 'went', bags: 'damaged', broadband: 'fixed', parcel: 'shop', n: 'ew', a: 'uk', d: C.addDays(today, -7), r: '', i: '' };
  }
  function dateLabel(s) {
    if (s.t === 'train') return s.train === 'went' ? 'Journey date' : 'Date you meant to travel';
    if (s.t === 'flight') return 'Flight date';
    if (s.t === 'bags') return { damaged: 'Day you got the bag', lost: 'Day you got the bag', delayed: 'Day the late bag reached you' }[s.bags];
    if (s.t === 'broadband') return { fixed: 'Day fixed, visit missed or late start', complained: 'Day you first complained', deadlock: 'Date of the deadlock (final) letter' }[s.broadband];
    if (s.t === 'parcel') return { shop: 'Day it was due', royalmail: 'Day it was posted', tracked: 'Day it was posted', evri: 'Day you ordered the sending' }[s.parcel];
    return 'Day it was delivered';
  }
  function next(s) {
    if (s.t === 'train') return s.train === 'went' ? ['Claim Delay Repay', '/guides/delay-repay-monthly/'] : ['Write to them', COMPLAIN];
    if (s.t === 'flight') return ['What you’re owed', '/flight-delay/'];
    if (s.t === 'bags') return ['Write to them', COMPLAIN];
    if (s.t === 'broadband') return s.broadband === 'fixed' ? ['Check what’s due', '/guides/broadband-compensation/'] : ['Dispute schemes', C.SOURCES.ofcomAdr];
    if (s.t === 'parcel') {
      if (s.parcel === 'shop') return ['Write to the shop', COMPLAIN];
      return s.parcel === 'evri' ? ['Evri’s terms', C.SOURCES.evri] : ['Royal Mail claims', C.SOURCES.rm];
    }
    return ['Write to the shop', COMPLAIN];
  }
  function nice(d) {
    return new Date(d + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  }
  function brief(d) { return +d.slice(8) + ' ' + ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+d.slice(5, 7) - 1] + ' ' + d.slice(0, 4); }
  // the bar that stays on screen: a few words, one line at 320px
  function bar(s, x) {
    if (x.id === 'court' && x.daysLeft > 90 && !(s.t === 'flight' && s.r)) return 'Ask now. Court limit';
    if (x.id === 'train' && s.train === 'stayed') return 'Last day for a refund';
    return { train: 'Last day to claim', court: 'Last day to go to court', adr: 'Last day for the scheme', 'adr-from': 'Dispute scheme opens', bags: 'Last day to write to them',
      credit: 'Money due by', reject: 'Last day for a full refund', 'six-months': 'Fault presumed until' }[x.id] || 'Claim by';
  }
  function days(n) { return n + (n === 1 ? ' day' : ' days'); }
  // over: every date has gone, the court limit too
  function status(x, s, over) {
    var n = x.daysLeft;
    // Years off: lead with asking now, or the date reads as time to wait. Not once the airline has given its final reply.
    if (x.id === 'court' && n > 90 && !(s.t === 'flight' && s.r)) return 'Ask the ' + (s.t === 'flight' ? 'airline' : 'shop') + ' now. This date is only for going to court.';
    if (x.kind === 'from') return n <= 0 ? 'Open now.' : 'In ' + days(n) + '.';
    if (x.kind === 'due') return n < 0 ? 'That was ' + days(-n) + ' ago. Not there? Chase your provider.' : n === 0 ? 'That is today.' : 'In ' + days(n) + '. Check your bill then.';
    if (x.kind === 'soft') return n < 0 ? days(-n) + ' past that date. Still ask: your legal rights stay.' : n === 0 ? 'That is today. Do it now.' : days(n) + ' left. Don’t leave it to the last day.';
    // Only the benefit of the doubt ends here (section 19(14)), not the claim, until the court limit has gone too.
    if (x.id === 'six-months' && n < 0 && !over) return 'That was ' + days(-n) + ' ago. You can still claim, but may need to prove the fault was there.';
    return n < 0 ? 'Passed ' + days(-n) + ' ago. You can still ask, but they can refuse.' : n === 0 ? 'That is today. Do it now.' : days(n) + ' left. Don’t leave it to the last day.';
  }
  function opts(s) {
    if (s.t === 'train') return { date: s.d, travelled: s.train === 'went' };
    if (s.t === 'flight') return { date: s.d, nation: s.n, finalReply: s.r };
    if (s.t === 'bags') return { date: s.d, problem: s.bags };
    if (s.t === 'broadband') { var o = {}; o[s.broadband] = s.d; return o; }
    if (s.t === 'parcel') return { date: s.d, carrier: s.parcel, nation: s.n, abroad: s.a === 'abroad' };
    return { date: s.d, installed: s.i, nation: s.n };
  }
  // What is wrong with each date, by box: {d, r, i}. Only boxes this type uses.
  // s.ours: the main date is still our example, so their other date is never held against it.
  function problems(s, today) {
    var p = { d: '', r: '', i: '' }, future = 'That date is in the future', unreal = 'That is not a real date', early = 'Check the year', from = '1990-01-01';
    var d = s.ours ? '' : s.d;
    p.d = !s.d ? 'Pick the date' : !C.real(s.d) ? unreal : s.d > today ? future : s.d < from ? early : '';
    if (s.t === 'flight' && s.r) p.r = !C.real(s.r) ? unreal : s.r > today ? future : s.r < from ? early : d && s.r < d ? 'The reply is before the flight' : '';
    if (s.t === 'goods' && s.i) p.i = !C.real(s.i) ? unreal : s.i > today ? future : s.i < from ? early : d && s.i < d ? 'Installed before it was delivered' : '';
    return p;
  }
  // what to show for a state: the nearest date still open, or the latest one if all have gone
  function view(s, today) {
    var go = next(s), items = null;
    var p = problems(s, today), err = p.d || p.r || p.i;
    if (!err) try { items = C.claim(s.t, opts(s), today); } catch (e) { err = 'Check the date'; }
    if (err) return { lead: 'Your last day', big: 'Check your dates', text: 'Fix the date marked in red below.', bar: 'Fix the date in red', note: '', rows: [], source: '', go: go, item: null };
    var main = items.filter(function (x) { return !x.passed; })[0] || items[items.length - 1];
    return { lead: main.label, big: nice(main.date), text: status(main, s), bar: bar(s, main), note: main.note, source: main.source, go: go, item: main,
      rows: items.filter(function (x) { return x !== main; }).map(function (x) { return x.label + ': ' + nice(x.date) + '. ' + status(x, s, main.passed); }) };
  }
  // all-day reminder on the date itself, with a nudge before when there is time for one
  function ics(x, today) {
    var day = x.date.replace(/-/g, ''), before = Math.min(7, Math.max(0, x.daysLeft - 1));
    var text = x.label.replace(/\\/g, '\\\\').replace(/([,;])/g, '\\$1');
    var out = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Left To It//Claim deadline//EN', 'BEGIN:VEVENT',
      'UID:claim-' + x.id + '-' + day + '@lefttoit.com', 'DTSTAMP:' + today.replace(/-/g, '') + 'T000000Z',
      'DTSTART;VALUE=DATE:' + day, 'DTEND;VALUE=DATE:' + C.addDays(x.date, 1).replace(/-/g, ''),
      'SUMMARY:' + text];
    if (before && x.kind !== 'from') out.push('BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + text, 'TRIGGER:-P' + before + 'D', 'END:VALARM');
    out.push('END:VEVENT', 'END:VCALENDAR', '');
    // RFC 5545: lines of 75 octets at most
    return out.map(function (l) { return l.replace(/(.{60})(?=.)/g, '$1\r\n '); }).join('\r\n');
  }

  if (node) { module.exports = { start: start, view: view, problems: problems, ics: ics, dateLabel: dateLabel }; return; }

  var tool = document.getElementById('cd-tool');
  if (!tool || !C) return;
  function now() { return new Date().toLocaleDateString('en-CA', { timeZone: 'Europe/London' }); }
  var today = now();
  var state = start(today), touched = false, mine = false, blob = null; // mine: the main date is the visitor's, not our example's
  function $(id) { return document.getElementById(id); }

  function valid(k, v) {
    if (k === 't') return C.TYPES.indexOf(v) > -1;
    if (k === 'n') return NATIONS.indexOf(v) > -1;
    if (k === 'a') return v === 'uk' || v === 'abroad';
    if (k === 'd' || k === 'r' || k === 'i') return /^\d{4}-\d{2}-\d{2}$/.test(v);
    return Object.prototype.hasOwnProperty.call(SUBS, k) && SUBS[k].indexOf(v) > -1;
  }
  // The day can change while the page is open. True if it has; the caller redraws. Our example moves with the day, their date never does.
  function newDay() {
    if (now() === today) return false;
    today = now(); if (!mine) $('cd-d').value = state.d = C.addDays(today, -7);
    return true;
  }
  // The last day each date box offers. Setting it throws Chrome back to the day part, so never in the box they are typing in.
  function limit(typing) {
    ['d', 'r', 'i'].forEach(function (k) { var f = $('cd-' + k); if (f.max !== today && !(typing && document.activeElement === f)) f.max = today; });
  }
  function lookAgain() { if (newDay()) show(); limit(); }
  function hash() {
    var keys = mine && state.d ? ['t', 'd'] : ['t'];  // our example date stays out, so a reload never passes it off as theirs
    if (SUBS[state.t]) keys.push(state.t);
    if (state.t === 'flight' || state.t === 'goods' || (state.t === 'parcel' && state.parcel === 'shop')) keys.push('n');
    if (state.t === 'parcel' && state.parcel === 'evri') keys.push('a');
    if (state.t === 'flight' && state.r) keys.push('r');
    if (state.t === 'goods' && state.i) keys.push('i');
    return '#' + keys.map(function (k) { return k + '=' + state[k]; }).join('&');
  }
  function read() {
    var s = start(today), found = false;
    mine = false;
    location.hash.slice(1).split('&').forEach(function (bit) {
      var kv = bit.split('=');
      if (valid(kv[0], kv[1])) { s[kv[0]] = kv[1]; found = true; if (kv[0] === 'd') mine = true; }
    });
    state = s; touched = found;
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
  function wrongs() {
    state.ours = !mine;
    var w = problems(state, today);
    ['d', 'r', 'i'].forEach(function (k) { if ($('cd-' + k).validity.badInput) w[k] = 'That is not a real date'; });
    return w;
  }
  function draw() {
    clearTimeout(waiting); waiting = 0;
    var wrong = wrongs(), v = view(state, today);
    $('cd-for').textContent = !touched ? 'Example: train delayed ' + brief(state.d) : mine ? 'Your answer' : 'Example date ' + brief(state.d) + ': add yours';
    $('cd-lead').textContent = v.lead;
    $('cd-big').textContent = v.big;
    $('cd-text').textContent = v.text;
    $('cd-bar-lead').textContent = (mine || !v.item ? '' : 'Example: ') + (mine || !v.item ? v.bar : v.bar.charAt(0).toLowerCase() + v.bar.slice(1));
    $('cd-bar-big').textContent = v.item ? (v.item.passed ? 'Passed: ' : '') + brief(v.item.date) : v.big;
    $('cd-note').textContent = v.note;
    $('cd-about').hidden = !v.source;
    $('cd-rows').textContent = '';
    v.rows.forEach(function (r) { var li = document.createElement('li'); li.textContent = r; $('cd-rows').appendChild(li); });
    var src = $('cd-src'); src.hidden = !v.source; if (v.source) src.href = v.source;
    var go = $('cd-go'); go.textContent = v.go[0]; go.href = v.go[1];
    if (/^https:/.test(v.go[1])) { go.target = '_blank'; go.rel = 'noopener'; } else { go.removeAttribute('target'); go.removeAttribute('rel'); }
    var cal = $('cd-cal'), has = !!v.item && v.item.daysLeft >= 0;
    if (blob) { URL.revokeObjectURL(blob); blob = null; }
    cal.hidden = !has;
    if (has) { blob = URL.createObjectURL(new Blob([ics(v.item, today)], { type: 'text/calendar' })); cal.href = blob; }
    $('cd-said').textContent = '';
    var btns = tool.querySelectorAll('.cd-chip');
    for (var i = 0; i < btns.length; i++) btns[i].setAttribute('aria-pressed', String(state[btns[i].getAttribute('data-k')] === btns[i].getAttribute('data-v')));
    var boxes = tool.querySelectorAll('[data-for]');
    for (var j = 0; j < boxes.length; j++) {
      var want = boxes[j].getAttribute('data-for').split(' ');
      boxes[j].hidden = want.indexOf(state.t) < 0 && want.indexOf(state.t + '-' + state[state.t]) < 0;
    }
    $('cd-dl').textContent = dateLabel(state);
    limit(true);
    ['d', 'r', 'i'].forEach(function (k) {
      var f = $('cd-' + k);
      if (document.activeElement !== f && f.value !== state[k]) f.value = state[k];
      var e = $('cd-' + k + '-err'), says = wrong[k];
      e.textContent = says ? says + '.' : ''; e.hidden = !says; f.setAttribute('aria-invalid', String(!!says));
    });
  }
  function changed(typing) {
    touched = true; history.replaceState(null, '', hash());
    var w = typing ? wrongs() : {};
    if (w.d || w.r || w.i) hold(1200); else show();
  }

  tool.addEventListener('click', function (ev) {
    lookAgain(); // before the phone opens its calendar, so the new day can be picked
    var b = ev.target.closest ? ev.target.closest('button,#cd-cal') : null;
    if (!b) return;
    settle();
    if (b.id === 'cd-cal') { if (b.hidden) ev.preventDefault(); return; }
    if (b.id === 'cd-reset') {
      state = start(today); touched = mine = false;
      $('cd-d').value = state.d; $('cd-r').value = $('cd-i').value = '';
      history.replaceState(null, '', location.pathname + location.search); show();
    } else if (b.classList.contains('cd-chip')) {
      var k = b.getAttribute('data-k');
      if (k === 't' && b.getAttribute('data-v') !== state.t) state.r = state.i = $('cd-r').value = $('cd-i').value = '';
      state[k] = b.getAttribute('data-v'); changed();
    } else if (b.id === 'cd-share') {
      var v = view(state, today);
      if (!v.item) { // no answer, so nothing to share: say so and go to the date that needs fixing
        var w = wrongs();
        $('cd-said').textContent = 'Fix the date first.'; $(w.d ? 'cd-d' : w.r ? 'cd-r' : 'cd-i').focus(); return;
      }
      var url = URL_ + (touched ? hash() : ''), line = (mine ? '' : 'Example. ') + v.lead + ': ' + v.big + '.', said = $('cd-said');
      var copy = function () {
        if (!navigator.clipboard) { said.textContent = url; return; }
        navigator.clipboard.writeText(line + ' ' + url).then(function () { said.textContent = 'Copied: paste it anywhere.'; }, function () { said.textContent = url; });
      };
      if (navigator.share) navigator.share({ title: 'Last day to claim', text: line, url: url }).catch(function (e) { if (e.name !== 'AbortError') copy(); });
      else copy();
    }
  });
  function typed(ev) {
    var k = { 'cd-d': 'd', 'cd-r': 'r', 'cd-i': 'i' }[ev.target.id];
    if (k && state[k] !== ev.target.value) { state[k] = ev.target.value; if (k === 'd') mine = true; newDay(); changed(true); }
  }
  tool.addEventListener('input', typed);
  tool.addEventListener('change', typed);
  tool.addEventListener('focusin', lookAgain);
  tool.addEventListener('focusout', function () { if (waiting) hold(200); }); // a beat, so a button being tapped does not move first
  window.addEventListener('hashchange', function () { newDay(); read(); show(); });
  // a tab left open overnight: count from the new day when it is looked at again
  window.addEventListener('visibilitychange', function () {
    if (!document.hidden) lookAgain();
  });
  if (window.IntersectionObserver) new IntersectionObserver(function (seen) {
    $('cd-bar').classList.toggle('stick', !seen[seen.length - 1].isIntersecting);
  }).observe($('cd-big'));
  read();
  show();
})();
