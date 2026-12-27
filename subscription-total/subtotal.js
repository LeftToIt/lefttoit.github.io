/* Subscription total: the page. Sums and prices are logic.js (window.SubTotal). Nothing is sent or stored. */
(function () {
  'use strict';
  var S = window.SubTotal, tool = document.getElementById('st-tool');
  if (!S || !tool) return;
  var PER = { week: 'a week', fourweeks: 'every 4 weeks', month: 'a month', quarter: 'every 3 months', year: 'a year' };
  var READ = day(S.PRICES_READ, 'long'), today;
  /* Asked for each time, so a page left open past midnight is right the next day. */
  function clock() { today = new Date().toLocaleDateString('en-CA', { timeZone: 'Europe/London' }); }
  var rows, example, gone = null, serial = 0, blob = null, offTop = false, byHand = '';
  function $(id) { return document.getElementById(id); }
  function make(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  }
  function button(cls, text, act, key) {
    var b = make('button', cls, text);
    b.type = 'button';
    b.setAttribute('data-act', act);
    if (key !== undefined) b.setAttribute('data-key', key);
    return b;
  }
  function row(id) {
    var r = S.preset(id) || { name: '', pence: null, cycle: 'month', next: '' };
    r.id = id;
    r.key = 'r' + (++serial);
    r.text = r.pence ? (r.pence / 100).toFixed(2) : '';
    return r;
  }
  function start() { rows = S.EXAMPLE.map(row); rows.forEach(function (r) { r.ex = true; }); example = true; gone = null; }
  function find(key) { for (var i = 0; i < rows.length; i++) if (rows[i].key === key) return rows[i]; return null; }
  function label(r) { return r.name.trim() || 'Something else'; }
  function named() { return rows.map(function (r) { return { name: label(r), pence: r.pence, cycle: r.cycle, next: r.next }; }); }
  function price(r) { return r.pence ? S.money(r.pence) + ' ' + PER[r.cycle] : 'Add the price'; }
  function count(n) { return n + (n === 1 ? ' subscription' : ' subscriptions'); }
  /* Rows the visitor kept from our example without changing them, and rows left out of the total. */
  function kept() { var n = rows.filter(function (r) { return r.ex && r.pence; }).length; return n ? ', ' + n + ' from our example' : ''; }
  function missed() { var n = rows.filter(function (r) { return !r.pence; }).length; return n ? ', ' + n + (n === 1 ? ' has' : ' have') + ' no price' : ''; }
  function day(iso, month) {
    return new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', day: 'numeric', month: month || 'short', year: 'numeric' }).format(new Date(iso + 'T00:00:00Z'));
  }

  /* The total, biggest, next payment, calendar and bar. Safe to run while someone is typing. */
  function sums() {
    clock();
    var items = named(), t = S.totals(items), top = S.ranked(items)[0], soon = S.upcoming(items, today)[0];
    $('st-for').textContent = example ? 'Example: ' + count(t.count) + ', prices read ' + READ : 'Your total: ' + count(t.count) + kept() + missed();
    var big = yearText(t);
    $('st-big').textContent = big; $('st-big').style.setProperty('--n', big.length);   // long sums shrink to fit a small phone
    $('st-month').textContent = t.count ? S.money(t.month) + ' a month on average' : 'Nothing is counted so far.';
    $('st-top').textContent = top ? 'Biggest: ' + top.name + ', ' + S.money(top.year) + ' a year' : rows.length ? 'Type a price in your list below.' : 'Tap what you pay for below.';
    $('st-next').textContent = soon ? 'Next: ' + soon.name + ', ' + day(soon.date) : rows.length ? 'Tap Change to add a payment date and get a reminder.' : '';
    var file = S.ics(items, today);
    if (blob) { URL.revokeObjectURL(blob); blob = null; }
    $('st-calrow').hidden = !file;
    if (file) { blob = URL.createObjectURL(new Blob([file], { type: 'text/calendar' })); $('st-cal').href = blob; }
    $('st-hint').textContent = example ? 'Tap what you pay for. It replaces the example.' : 'Tap what you pay for. Tap again to take it off.';
    byHand = ''; shared('Share total');
    bar();
  }
  function yearText(t) { return t.count ? S.money(t.year) + ' a year' : 'No total yet'; }
  /* Under the price box: what is wrong with it, or what it comes to. One line, always there. */
  function comes(r) { return r.pence ? 'That is ' + S.money(S.yearly(r)) + ' a year' : r.text ? 'Type a price like 9.99' : 'Not counted until you add a price'; }
  function verdict(r) {
    var e = $('st-err-' + r.key), bad = !!r.text && !r.pence;
    if (!e) return;
    e.textContent = comes(r); e.className = bad ? 'st-err bad' : 'st-err';
    $('st-price-' + r.key).setAttribute('aria-invalid', String(bad));
    $('st-due-' + r.key).textContent = due(r);
  }
  /* Under the date box, for the same reason. */
  function due(r) {
    var on = S.nextDate({ pence: 1, cycle: r.cycle, next: r.next }, today);
    return on ? 'Next one: ' + day(on) + (r.pence ? '. Calendar button is under your list.' : '. Add a price too.') : r.next ? 'Pick a date between 2000 and 2100' : 'Add a date to get a reminder';
  }
  /* Stays on screen once the total has scrolled away, and says what was removed, or the line to copy when the browser will not copy it. */
  function bar() {
    var t = S.totals(named()), total = yearText(t);
    $('st-barsay').textContent = byHand ? byHand : gone ? 'Removed ' + label(gone.row) + '. ' + total : (example ? 'Example: ' : '') + total + ', ' + count(t.count) + (example ? '' : kept() + missed());
    $('st-undo').hidden = !gone;
    $('st-bar').hidden = !gone && !offTop && !byHand;
  }

  function field(r, name, text, input) {
    var box = make('div', 'st-field'), l = make('label', '', text);
    input.id = 'st-' + name + '-' + r.key;
    input.setAttribute('data-field', name);
    input.setAttribute('data-key', r.key);
    l.htmlFor = input.id;
    box.appendChild(l);
    box.appendChild(input);
    return box;
  }
  function input(type, value) { var i = make('input'); i.type = type; i.value = value; return i; }
  function editor(r) {
    var box = make('div', 'st-edit');
    var n = input('text', r.name);
    n.maxLength = 30; n.placeholder = 'e.g. Gym'; n.autocomplete = 'off';
    box.appendChild(field(r, 'name', 'Name', n));
    var p = input('text', r.text);
    p.inputMode = 'decimal'; p.placeholder = 'e.g. 9.99'; p.autocomplete = 'off';
    box.appendChild(field(r, 'price', 'Price in pounds', p));
    var err = make('p', r.text && !r.pence ? 'st-err bad' : 'st-err', comes(r));
    err.id = 'st-err-' + r.key; err.setAttribute('role', 'status');
    p.setAttribute('aria-describedby', err.id); p.setAttribute('aria-invalid', String(!!r.text && !r.pence));
    box.appendChild(err);
    var often = make('fieldset');
    often.appendChild(make('legend', '', 'How often?'));
    var opts = make('div', 'st-opts');
    Object.keys(PER).forEach(function (c) {
      var b = button('st-chip', PER[c], 'cycle', r.key);
      b.setAttribute('data-cycle', c);
      b.setAttribute('aria-pressed', String(r.cycle === c));
      opts.appendChild(b);
    });
    often.appendChild(opts);
    box.appendChild(often);
    box.appendChild(field(r, 'next', 'Next payment (optional)', input('date', r.next)));
    var when = make('p', 'st-err', due(r));
    when.id = 'st-due-' + r.key; when.setAttribute('role', 'status');
    box.appendChild(when);
    return box;
  }

  function list() {
    var ul = $('st-rows');
    ul.textContent = '';
    rows.forEach(function (r) {
      var li = make('li', 'st-row');
      var name = make('p', 'st-name', label(r)), cost = make('p', 'st-price', price(r));
      name.id = 'st-n-' + r.key; cost.id = 'st-p-' + r.key;
      li.appendChild(name);
      li.appendChild(cost);
      var acts = make('div', 'st-acts');
      var change = button('st-btn dk', r.open ? 'Done' : 'Change', 'change', r.key);
      change.setAttribute('aria-expanded', String(!!r.open));
      change.setAttribute('aria-describedby', name.id);
      var remove = button('st-btn', 'Remove', 'remove', r.key);
      remove.setAttribute('data-ui-removes', '');
      remove.setAttribute('aria-describedby', name.id);
      acts.appendChild(change);
      acts.appendChild(remove);
      li.appendChild(acts);
      if (r.open) li.appendChild(editor(r));
      ul.appendChild(li);
    });
    if (!rows.length) ul.appendChild(make('li', 'st-row', 'Nothing on your list yet.'));
  }

  /* One fold per group, one button per price. Built once; only the pressed marks change. */
  function picks() {
    var box = $('st-picks'), groups = {};
    box.textContent = '';
    S.PRESETS.forEach(function (p) {
      if (!groups[p.group]) {
        var d = make('details', 'st-fold');
        d.appendChild(make('summary', '', p.group));
        groups[p.group] = make('div', 'st-list');
        d.appendChild(groups[p.group]);
        box.appendChild(d);
      }
      var b = button('st-chip st-pick', undefined, 'pick');
      b.setAttribute('data-id', p.id);
      b.appendChild(make('span', '', p.name));
      b.appendChild(make('span', 'st-cost', S.money(p.pence) + ' ' + PER[p.cycle]));
      groups[p.group].appendChild(b);
    });
  }
  function marks() {
    var on = {};
    if (!example) rows.forEach(function (r) { on[r.id] = true; });
    var all = tool.querySelectorAll('.st-pick');
    for (var i = 0; i < all.length; i++) all[i].setAttribute('aria-pressed', String(!!on[all[i].getAttribute('data-id')]));
  }
  function show() { clearTimeout(waiting); waiting = 0; edited = null; steady(function () { list(); marks(); sums(); }); }

  /* Half-typed: the last good answer stays and nothing is marked wrong until the visitor leaves the box or pauses. */
  var waiting = 0;
  function hold(ms) { clearTimeout(waiting); waiting = setTimeout(settle, ms); }
  function settle() { if (waiting) { clearTimeout(waiting); waiting = 0; redraw(); } }
  /* The box in use stays put on the screen when text above it changes length. */
  function steady(draw) {
    var f = document.activeElement, on = !!f && f !== document.body && tool.contains(f), was = on ? f.getBoundingClientRect().top : 0;
    draw();
    var by = on && f.getClientRects().length ? f.getBoundingClientRect().top - was : 0;
    if (by) window.scrollBy({ top: by, behavior: 'instant' });
  }
  /* The row being typed in, brought up to date without rebuilding its boxes. */
  var edited = null;
  function redraw() {
    clearTimeout(waiting); waiting = 0;
    steady(function () {
      var r = edited;
      if (r && find(r.key) && r.open) {
        $('st-n-' + r.key).textContent = label(r);
        $('st-p-' + r.key).textContent = price(r);
        verdict(r);
      }
      marks(); sums();
    });
  }
  /* Scrolls just far enough for a box to sit clear of the bottom bar and any open keyboard. The bar may still be
     hidden here and turn up because of this scroll, so its room is always kept. */
  function clear(box) {
    var b = $('st-bar'), was = b.hidden, v = window.visualViewport;
    b.hidden = false;
    var end = b.getBoundingClientRect().top;
    b.hidden = was;
    if (v) end = Math.min(end, v.offsetTop + v.height);
    var by = Math.ceil(box.getBoundingClientRect().bottom + 8 - end);
    if (by > 0) window.scrollBy({ top: by, behavior: 'instant' });
  }
  function focus(act, key) {
    var b = tool.querySelector('[data-act="' + act + '"][data-key="' + key + '"]');
    if (b) b.focus({ preventScroll: true });
  }
  function drop(key) {
    var r = find(key);
    if (!r) return;
    gone = { row: r, at: rows.indexOf(r), example: example };
    rows.splice(gone.at, 1);
    example = false;
    show();
  }

  /* What sharing did is said on the button itself, which keeps its size, so nothing below it moves. */
  var sharing = 0;
  function shared(text, ms) {
    clearTimeout(sharing);
    if ($('st-share').textContent !== text) $('st-share').textContent = text;   // read out only when it changes
    if (ms) sharing = setTimeout(function () { shared('Share total'); }, ms);
  }
  function share() {
    var t = S.totals(named()), url = 'https://lefttoit.com/subscription-total/';
    var line = t.count ? (example ? 'Example: ' : 'My ') + count(t.count) + (example ? '' : kept()) + ': ' + S.money(t.year) + ' a year.' : 'See what your subscriptions cost a year.';
    var put = function () {
      var no = function () { byHand = 'Copy this: ' + line + ' ' + url; bar(); };
      if (!navigator.clipboard) { no(); return; }
      navigator.clipboard.writeText(line + ' ' + url).then(function () { byHand = ''; bar(); shared('Copied', 2000); }, no);
    };
    if (navigator.share) navigator.share({ title: 'Subscription total', text: line, url: url }).catch(function (e) { if (e.name !== 'AbortError') put(); });
    else put();
  }

  tool.addEventListener('click', function (ev) {
    var b = ev.target.closest ? ev.target.closest('button') : null;
    if (!b) return;
    settle();
    var act = b.getAttribute('data-act'), key = b.getAttribute('data-key');
    if (b.id === 'st-reset') {
      start();
      var folds = tool.querySelectorAll('.st-fold');
      for (var i = 0; i < folds.length; i++) folds[i].open = false;
      show();
    } else if (b.id === 'st-share') {
      share();
    } else if (b.id === 'st-undo') {
      if (!gone) return;
      rows.splice(gone.at, 0, gone.row);
      example = gone.example && rows.every(function (r) { return r.ex; });
      gone = null;
      show();
    } else if (b.id === 'st-own') {
      if (example) { rows = []; example = false; }
      var mine = row('own');
      mine.open = true;
      rows.unshift(mine);   // newest first, so it opens right under the button
      gone = null;
      show();
      var first = $('st-name-' + mine.key);
      if (first) { first.focus({ preventScroll: true }); clear(first); }
    } else if (act === 'pick') {
      var id = b.getAttribute('data-id'), had = false;
      if (example) { rows = []; example = false; }
      else had = rows.some(function (r) { return r.id === id; });
      if (had) rows = rows.filter(function (r) { return r.id !== id; });
      else rows.unshift(row(id));
      gone = null;
      show();
    } else if (act === 'change') {
      var it = find(key);
      if (!it) return;
      it.open = !it.open;   // each row on its own: closing another one above would move this button
      show();
      focus('change', key);
    } else if (act === 'cycle') {
      var r = find(key);
      if (!r) return;
      r.cycle = b.getAttribute('data-cycle'); r.ex = false;
      example = false;
      var all = b.parentNode.querySelectorAll('button');
      for (var j = 0; j < all.length; j++) all[j].setAttribute('aria-pressed', String(all[j] === b));
      $('st-p-' + key).textContent = price(r);
      verdict(r);
      marks(); sums();
    } else if (act === 'remove') {
      if (b.disabled) return;
      b.disabled = true;
      b.textContent = 'Removed';
      setTimeout(function () { drop(key); }, 400);
    }
  });

  /* Update in place, so the field being typed in is never rebuilt. */
  function typed(ev) {
    var f = ev.target.getAttribute('data-field'), r = find(ev.target.getAttribute('data-key'));
    if (!f || !r) return;
    var v = ev.target.value, was = f === 'price' ? r.text : f === 'name' ? r.name : r.next;
    if (v === was) return;
    /* A name waits, so the line above its box does not grow with each letter. So does a price or date that is not whole yet. */
    var half = f === 'name';
    if (f === 'name') r.name = v;
    else if (f === 'next') { r.next = v; half = !S.nextDate({ pence: 1, cycle: 'month', next: v }, today); }
    else { r.text = v; r.pence = S.pence(v); half = !r.pence; }
    r.ex = false;
    example = false;
    edited = r;
    if (half) hold(1200); else redraw();
  }
  tool.addEventListener('input', typed);
  tool.addEventListener('change', typed);
  tool.addEventListener('focusout', function () { if (waiting) hold(200); }); // a beat, so a button being tapped does not move first

  document.addEventListener('visibilitychange', function () { var was = today; clock(); if (today !== was) sums(); });

  clock();
  start();
  picks();
  show();
  /* The bar takes over as soon as any of the yearly figure is under the page header, which stays on screen. */
  if (window.IntersectionObserver) {
    var head = document.querySelector('header'), tall = head ? Math.round(head.getBoundingClientRect().height) : 0;
    new IntersectionObserver(function (seen) { offTop = seen[seen.length - 1].intersectionRatio < 0.98; bar(); },
      { rootMargin: '-' + tall + 'px 0px 0px 0px', threshold: [0, 0.98, 1] }).observe($('st-big'));
  }
})();
