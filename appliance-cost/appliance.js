/* What one use costs: the page. Sums and figures are in logic.js (see DATA.md). Nothing leaves the page. */
(function () {
  'use strict';
  var L = window.ApplianceCost, tool = document.getElementById('ac-tool');
  if (!L || !tool) return;
  var START = 'dryer-vented';
  var FIRST = { dryer: 'dryer-vented', oven: 'oven-60', heater: 'fan-heater' };
  var MAX = { r: 200, k: 100, w: 20000, m: 1440 };
  var HINT = { r: 'Type pence per kWh, like 26.32', k: 'Type kWh, like 1.7', w: 'Type watts, like 2000', m: 'Type minutes, up to 1440' };
  var TIP = {
    dryer: 'A smaller load uses less. Tap Heat pump to compare.',
    'dryer-heatpump': 'This is an efficient model. Next, try your own price.',
    oven: 'One test oven, warm-up included. A bigger oven can use more.',
    heater: 'Full power the whole time. A thermostat makes it cost less.'
  };
  var id = START, typed = {}, touched = false, day = L.today(), named = '';
  function $(x) { return document.getElementById(x); }
  function group(a) { return a.indexOf('dryer') === 0 ? 'dryer' : a.indexOf('oven') === 0 ? 'oven' : 'heater'; }
  function keys() { return group(id) === 'heater' ? ['r', 'w', 'm'] : ['r', 'k']; }
  function preset(k) {
    var a = L.APPLIANCES[id];
    return String(k === 'r' ? L.capRate().p : k === 'k' ? (a.kwh || '') : k === 'w' ? (a.watts || '') : (a.minutes || ''));
  }
  function value(k) { return typed[k] === undefined ? preset(k) : typed[k]; }

  // On the page this must stay on one line at 360px wide, whatever is typed, so long names and times are cut; Share gives them in full.
  function lead(n, full) {
    var a = L.APPLIANCES[id], g = group(id);
    if (g === 'dryer') return (full ? a.name : a.name.replace(/ tumble| \(.*\)/g, '')) + ', one full load';
    if (g === 'oven') return a.name + ', ' + (id === 'oven-60' ? 'one hour' : a.per);
    return a.name + ', ' + (n.m === null ? 'your time' : n.m === 60 ? 'one hour' : n.m < 1 && !full ? 'under a minute' : tidy(n.m) + (n.m === 1 ? ' minute' : tidy(n.m).length > 5 && !full ? ' min' : ' minutes'));
  }
  function tidy(n) { return n < 0.001 ? 'under 0.001' : String(Number(n.toFixed(3))); }

  // What is wrong with a box, or ''. 0.26 is a price in pounds.
  function fault(k) {
    var n = L.number(value(k), MAX[k], k);
    return n === null ? HINT[k] : k === 'r' && n < 1 ? 'Type pence, like 26.32, not pounds' : '';
  }
  /* Half-typed: the last good answer stays and nothing is marked wrong until the visitor leaves the box or pauses. */
  var waiting = 0;
  function hold(ms) { clearTimeout(waiting); waiting = setTimeout(settle, ms); }
  function settle() { if (waiting) { clearTimeout(waiting); waiting = 0; show(); reveal(); } }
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
    // Page left open into a new day: the price box must follow the cap, like the sum does.
    if (day !== L.today()) { day = L.today(); if (typed.r === undefined) $('ac-r').value = preset('r'); }
    var g = group(id), n = {}, opts = {}, bad = false, cap = L.capRate(day);
    var until = new Date(cap.to + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
    var old = cap.stale && typed.r === undefined; // nobody has given a price that is still good
    keys().forEach(function (k) {
      var err = $('ac-e-' + k), says = fault(k);
      n[k] = says ? null : L.number(value(k), MAX[k], k);
      err.hidden = !says;
      err.textContent = says;
      $('ac-' + k).setAttribute('aria-invalid', String(n[k] === null));
      if (n[k] === null) bad = true;
    });
    opts.rate = n.r;
    if (g === 'heater') { opts.watts = n.w; opts.minutes = n.m; } else opts.kwh = n.k;
    var res = L.cost(id, opts);
    // Which figures are still ours, so the answer never passes them off as the visitor's.
    var left = keys().filter(function (k) { return typed[k] === undefined; }).map(function (k) { return { r: 'price', k: 'power', w: 'power', m: 'time' }[k]; }).join(', ').replace(/, (\w+)$/, ' and $1');
    var per = g === 'dryer' ? 'a full load' : g === 'oven' ? 'a cook' : 'for that time';
    $('ac-for').textContent = old ? 'Old price, ended ' + until.replace(/ \d{4}$/, '') + ': type yours' : !touched ? 'Example: change it to yours below' : left ? 'Your answer, using our ' + left : 'Your answer';
    $('ac-lead').textContent = lead(n); named = lead(n, true);
    $('ac-big').textContent = res ? res.text : 'Check your numbers';
    $('ac-big').setAttribute('data-bad', String(!res));
    $('ac-text').textContent = res ? tidy(res.kwh) + ' kWh at ' + tidy(res.rate) + (res.kwh < 0.001 ? 'p/kWh.' : 'p per kWh.') : 'Fix the marked box, or tap Reset.';
    $('ac-tip').textContent = TIP[id] || TIP[g];
    $('ac-now').textContent = bad || !res ? 'Check the marked box' : (old ? 'Old price: ' : 'Now: ') + res.text + ' ' + per;
    $('ac-said').textContent = '';

    $('ac-cap').textContent = typed.r !== undefined ? (n.r === null ? '' : 'Using your price. ') + 'Reset brings back the price cap figure.'
      : cap.stale ? 'Our price cap figure ended on ' + until + '. Type your own price.' : 'Filled in: price cap average, until ' + until + '.';
    $('ac-jan').hidden = day > '2026-12-31';

    var chips = tool.querySelectorAll('.ac-chip'), i;
    for (i = 0; i < chips.length; i++) chips[i].setAttribute('aria-pressed', String(chips[i].getAttribute('data-g') === g || chips[i].getAttribute('data-a') === id));
    var rows = tool.querySelectorAll('.ac-types');
    for (i = 0; i < rows.length; i++) rows[i].hidden = rows[i].getAttribute('data-for') !== g;
  }

  // Writes the boxes. Not called while someone types, so their text is never changed under them.
  function fill() {
    var use = keys();
    ['r', 'k', 'w', 'm'].forEach(function (k) {
      $('ac-f-' + k).hidden = use.indexOf(k) < 0;
      $('ac-' + k).value = value(k);
    });
    $('ac-f-k').querySelector('label').textContent = 'Electricity per ' + (group(id) === 'oven' ? 'cook' : 'full load') + ' (kWh)';
  }

  // A new appliance gets its own power figures; a typed price is kept.
  function pick(a) { if (a !== id) { id = a; typed = typed.r === undefined ? {} : { r: typed.r }; } }

  function hash() {
    var h = '#a=' + id;
    // Only a figure that passes the box's own check goes in the address, never half-typed or stray text.
    keys().forEach(function (k) { if (typed[k] !== undefined && !fault(k)) h += '&' + k + '=' + encodeURIComponent(typed[k]); });
    return h;
  }
  // A shared figure says which price it used, so it still makes sense after the price changes.
  function priced() {
    if (typed.r !== undefined) return 'at my own price per kWh';
    var to = L.capRate(day).to;
    return 'price cap average until ' + new Date(to + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  }
  function save() { history.replaceState(null, '', hash()); }

  function read() {
    var q = {};
    location.hash.slice(1).split('&').forEach(function (bit) {
      var kv = bit.split('=');
      try { q[kv[0]] = decodeURIComponent(kv[1] || ''); } catch (e) { /* a broken link: keep the example */ }
    });
    if (!Object.prototype.hasOwnProperty.call(L.APPLIANCES, q.a)) return;
    id = q.a; typed = {}; touched = true;
    keys().forEach(function (k) { if (L.number(q[k], MAX[k], k) !== null) typed[k] = q[k]; });
  }

  tool.addEventListener('input', function (ev) {
    var k = (ev.target.id || '').replace('ac-', '');
    if (!MAX[k]) return;
    typed[k] = ev.target.value; touched = true;
    save();
    if (fault(k)) hold(1200); else show();
    reveal();
  });
  tool.addEventListener('focusout', function () { if (waiting) hold(200); }); // a beat, so a button being tapped does not move first

  tool.addEventListener('click', function (ev) {
    var b = ev.target.closest ? ev.target.closest('button') : null;
    if (!b) { reveal(); return; } // back in a box already marked wrong: show its hint
    settle();
    if (b.id === 'ac-reset') {
      id = START; typed = {}; touched = false;
      history.replaceState(null, '', location.pathname + location.search); fill(); show();
    } else if (b.classList.contains('ac-chip')) {
      var g = b.getAttribute('data-g');
      if (g) { if (g !== group(id)) pick(FIRST[g]); } else pick(b.getAttribute('data-a'));
      touched = true; save(); fill(); show();
    } else if (b.id === 'ac-share') {
      var url = 'https://lefttoit.com/appliance-cost/' + (touched ? hash() : '');
      var said = $('ac-said');
      if ($('ac-big').getAttribute('data-bad') === 'true') { said.textContent = 'Fix the marked box first, then share.'; return; }
      var line = (touched ? '' : 'Example. ') + named + ': ' + $('ac-big').textContent + ' in electricity (' + $('ac-text').textContent.slice(0, -1) + ', ' + priced() + ').';
      var copy = function () {
        if (!navigator.clipboard) { said.textContent = url; return; }
        navigator.clipboard.writeText(line + ' ' + url).then(function () { said.textContent = 'Copied: paste it anywhere.'; }, function () { said.textContent = url; });
      };
      if (navigator.share) navigator.share({ title: 'What one use costs', text: line, url: url }).catch(function (e) { if (e.name !== 'AbortError') copy(); });
      else copy();
    }
  });
  window.addEventListener('hashchange', function () { read(); fill(); show(); });
  /* The "Now" line sticks just under the site header. With a phone keyboard open the screen can slide down over the page:
     the line then moves down with it (not while pinch-zoomed). */
  var vv = window.visualViewport;
  function under() {
    var h = document.querySelector('.lti-h'), tall = h && h.getBoundingClientRect ? h.getBoundingClientRect().height : 0;
    var slid = vv && vv.scale < 1.05 ? vv.offsetTop : 0;
    tool.style.setProperty('--ac-hdr', Math.round(Math.max(tall, slid)) + 'px');
  }
  /* A keyboard opening, or typing, must not leave the box in use, or the line saying how to fix it, behind the keyboard
     or under the "Now" line. */
  function reveal() {
    var f = document.activeElement, k = f && (f.id || '').replace('ac-', '');
    if (!vv || vv.scale >= 1.05 || !MAX[k]) return;
    var err = $('ac-e-' + k), box = f.getBoundingClientRect(), end = err.hidden ? box.bottom : err.getBoundingClientRect().bottom, low = vv.offsetTop + vv.height - 12;
    var high = parseFloat(tool.style.getPropertyValue('--ac-hdr')) + 6 + $('ac-now').offsetHeight + 34; // the line, then the box's label
    var by = box.top < high ? box.top - high : end > low ? Math.min(end - low, box.top - high) : 0;
    if (by) window.scrollBy({ top: by, behavior: 'instant' });
  }
  function resized() { under(); reveal(); }
  if (tool.style.setProperty) {
    under(); window.addEventListener('resize', resized); window.addEventListener('load', under);
    if (vv) { vv.addEventListener('resize', resized); vv.addEventListener('scroll', under); }
  }
  // Left open past midnight, or a phone tab opened again days later: check the date again.
  function newDay() { if (day !== L.today()) show(); }
  document.addEventListener('visibilitychange', newDay); window.addEventListener('pageshow', newDay); setInterval(newDay, 60000);
  read(); fill(); show();
})();
