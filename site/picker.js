/* Left To It picker: "Who are you with now?" for any checker (phone networks, energy suppliers, ...).
   Served at /site/picker.js (+ /site/picker.css). Plain ES5, no dependencies, no eval, no inline scripts,
   no network calls except loading its own JSON from the same site, so it runs under a strict CSP
   (script-src 'self'; connect-src 'self' if items is a URL). Nothing the visitor types leaves the page.

   HOW IT LOOKS (copied from how the big comparison sites do it, in our own design):
     1. A row of name tiles for the biggest names, then "Other" and "Not sure".
     2. "Other" opens a type-ahead box (ARIA combobox): the closest 5 matches as you type,
        "Not sure / not listed" always last. Arrow keys, Enter, Escape all work.
     3. After a pick, that item's own options ("children": plans, tariffs) show as tiles,
        plus "Something else: I'll type it". One row at a time; "Change" goes back.

   USE
     <div id="who"></div>
     <link rel="stylesheet" href="/site/picker.css"><script src="/site/picker.js"></script>
     var p = LTIPicker.mount(document.getElementById('who'), {
       items: '/phone/networks.json',     // URL (same site) or an array; a URL may return {items:[...]} or [...]
       label: 'Who are you with now?',    // question shown above the tiles
       topTiles: ['ee', 'o2', 'vodafone', 'three'],  // ids shown as tiles (default: first 8 items)
       notSure: 'Not sure',               // label for the not-sure tile/option; false to hide it
       notFound: 'Not found. ...',          // line shown when nothing matches and notSure is false
       childLabel: 'Which plan?',         // question above the child tiles
       childOther: 'Something else: I’ll type it',
       initial: { id: 'o2', child: 'o2-unl' },        // optional, e.g. read from the address after #
       onPick: function (item, child, how) {}          // see EVENTS
     });
     p.get()  -> {item, child}      p.set(id, childId)      p.clear()

   DATA (one object per item)
     { "id": "vodafone",                       // stable, lower case, used after the #
       "name": "Vodafone",                     // what people see
       "aliases": ["vodaphone", "voda"],       // other names and common misspellings
       "group": "Vodafone",                    // optional (phone: host network; energy: anything)
       "help": "Where to find your plan ...",  // optional one line shown under the picker after a pick
       "children": [ { "id": "voda-unl", "label": "Unlimited", "sub": "£23 a month", "values": {...} } ] }
     Any other fields ride along untouched and come back in onPick.

   MATCHING what people type: lower-case, strip everything but a-z and 0-9 (so "O 2", "o2." and "02" style
   slips are close), then rank: exact name or alias, then starts with, then contains, then a typo allowance
   (edit distance 1 for 3-5 letters, 2 for 6+). Ties go to the shorter name. LTIPicker.match(items, text, n)
   is exported for tests and other pages.

   EVENTS: onPick(item, child, how) and a bubbling 'lti-pick' CustomEvent on el with detail {item, child, how}.
     how = 'tile' | 'search' | 'child' | 'child-other' | 'not-sure' | 'clear' | 'initial'.
     item is null for "Not sure"; child is null until a child tile is picked.
*/
(function (root) {
  'use strict';
  function norm(t) { return String(t || '').toLowerCase().replace(/[^a-z0-9]/g, ''); }
  function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function dist(a, b) {
    if (Math.abs(a.length - b.length) > 2) return 9;
    var prev = [], cur, i, j;
    for (j = 0; j <= b.length; j++) prev[j] = j;
    for (i = 1; i <= a.length; i++) {
      cur = [i];
      for (j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[b.length];
  }
  function match(items, text, n) {
    var q = norm(text); if (!q) return [];
    var out = [];
    items.forEach(function (it) {
      var keys = [it.name].concat(it.aliases || []).map(norm).filter(Boolean), best = 99;
      keys.forEach(function (k) {
        var s = 99;
        if (k === q) s = 0;
        else if (k.indexOf(q) === 0) s = 1;
        else if (q.length >= 2 && k.indexOf(q) > 0) s = 2;
        else if (q.length >= 3) {
          var lim = q.length >= 6 ? 2 : 1, d = Math.min(dist(q, k), dist(q, k.slice(0, q.length)));
          if (d <= lim) s = 3 + d;
        }
        if (s < best) best = s;
      });
      if (best < 99) out.push({ it: it, s: best });
    });
    out.sort(function (a, b) { return (a.s - b.s) || (a.it.name.length - b.it.name.length); });
    return out.slice(0, n || 5).map(function (o) { return o.it; });
  }

  var uid = 0;
  function mount(el, o) {
    o = o || {}; var n = ++uid, items = [], state = { item: null, child: null, notSure: false }, api;
    var notSure = o.notSure === false ? '' : (o.notSure || 'Not sure');
    el.classList.add('ltp');
    function fire(how) {
      if (o.onPick) o.onPick(state.item, state.child, how);
      var ev; try { ev = new CustomEvent('lti-pick', { bubbles: true, detail: { item: state.item, child: state.child, how: how } }); } catch (e) { ev = document.createEvent('CustomEvent'); ev.initCustomEvent('lti-pick', true, false, { item: state.item, child: state.child, how: how }); }
      el.dispatchEvent(ev);
    }
    function byId(id) { for (var i = 0; i < items.length; i++) if (items[i].id === id) return items[i]; return null; }
    function tiles() {
      var top = (o.topTiles || items.slice(0, 8).map(function (i) { return i.id; })).map(byId).filter(Boolean);
      return top.map(function (it) { return '<button type="button" class="ltp-tile" data-id="' + esc(it.id) + '">' + esc(it.name) + '</button>'; }).join('') +
        '<button type="button" class="ltp-tile ltp-other" aria-expanded="false" aria-controls="ltp-box-' + n + '">' + esc(o.otherLabel || 'Other') + '</button>' +
        (notSure ? '<button type="button" class="ltp-tile ltp-soft" data-id="">' + esc(notSure) + '</button>' : '');
    }
    function render() {
      var h = '<span class="ltp-q" id="ltp-q-' + n + '">' + esc(o.label || 'Who are you with now?') + '</span>';
      if (!state.item && !state.notSure) {
        h += '<div class="ltp-row" role="group" aria-labelledby="ltp-q-' + n + '">' + tiles() + '</div>' +
          '<div class="ltp-box" id="ltp-box-' + n + '" hidden><label class="ltp-sr" for="ltp-in-' + n + '">Type a name</label>' +
          '<input id="ltp-in-' + n + '" class="ltp-in" type="text" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="ltp-list-' + n + '" autocomplete="off" spellcheck="false" placeholder="Start typing, e.g. ' + esc((items[items.length - 1] || { name: '' }).name) + '">' +
          '<ul class="ltp-list" id="ltp-list-' + n + '" role="listbox" hidden></ul></div>';
      } else {
        var it = state.item, kids = it && it.children || [];
        h += '<div class="ltp-chosen"><b>' + esc(it ? it.name : notSure) + '</b> <button type="button" class="ltp-change">Change</button></div>';
        if (kids.length) {
          h += '<span class="ltp-q" id="ltp-c-' + n + '">' + esc(o.childLabel || 'Which one?') + '</span><div class="ltp-row" role="group" aria-labelledby="ltp-c-' + n + '">' +
            kids.map(function (c) { return '<button type="button" class="ltp-tile ltp-kid" data-kid="' + esc(c.id) + '" aria-pressed="' + (state.child && state.child.id === c.id) + '">' + esc(c.label) + (c.sub ? '<small>' + esc(c.sub) + '</small>' : '') + '</button>'; }).join('') +
            '<button type="button" class="ltp-tile ltp-soft ltp-kid" data-kid="">' + esc(o.childOther || 'Something else: I’ll type it') + '</button></div>';
        }
        if (it && it.help) h += '<p class="ltp-help">' + esc(it.help) + '</p>';
      }
      el.innerHTML = h; wire();
    }
    function pick(it, how) { state.item = it; state.child = null; state.notSure = !it; render(); fire(how); var f = el.querySelector('.ltp-kid,.ltp-change'); if (f && how !== 'initial') f.focus(); }
    function wire() {
      Array.prototype.forEach.call(el.querySelectorAll('[data-id]'), function (b) { b.addEventListener('click', function () { var id = b.getAttribute('data-id'); pick(id ? byId(id) : null, id ? 'tile' : 'not-sure'); }); });
      Array.prototype.forEach.call(el.querySelectorAll('[data-kid]'), function (b) {
        b.addEventListener('click', function () {
          var id = b.getAttribute('data-kid'), kids = state.item && state.item.children || [];
          state.child = null; for (var i = 0; i < kids.length; i++) if (kids[i].id === id) state.child = kids[i];
          Array.prototype.forEach.call(el.querySelectorAll('[data-kid]'), function (x) { x.setAttribute('aria-pressed', String(x === b)); });
          fire(id ? 'child' : 'child-other');
        });
      });
      var ch = el.querySelector('.ltp-change');
      if (ch) ch.addEventListener('click', function () { state = { item: null, child: null, notSure: false }; render(); fire('clear'); var t = el.querySelector('.ltp-tile'); if (t) t.focus(); });
      var other = el.querySelector('.ltp-other'), box = el.querySelector('.ltp-box'), input = el.querySelector('.ltp-in'), list = el.querySelector('.ltp-list');
      if (!other) return;
      var opts = [], active = -1;
      other.addEventListener('click', function () { box.hidden = !box.hidden; other.setAttribute('aria-expanded', String(!box.hidden)); if (!box.hidden) input.focus(); });
      function show() {
        opts = match(items, input.value, 5);
        var rows = opts.map(function (it, i) { return '<li role="option" id="ltp-o-' + n + '-' + i + '" data-i="' + i + '" aria-selected="false">' + esc(it.name) + '</li>'; });
        if (notSure) rows.push('<li role="option" id="ltp-o-' + n + '-x" data-i="-1" aria-selected="false" class="ltp-soft">' + esc(notSure + ' / not listed') + '</li>');
        if (!rows.length && o.notFound) rows.push('<li role="presentation" class="ltp-none">' + esc(o.notFound) + '</li>');
        list.innerHTML = input.value ? rows.join('') : ''; list.hidden = !input.value; input.setAttribute('aria-expanded', String(!!input.value)); active = -1; input.removeAttribute('aria-activedescendant');
        Array.prototype.forEach.call(list.querySelectorAll('[data-i]'), function (li) { li.addEventListener('mousedown', function (e) { e.preventDefault(); choose(+li.getAttribute('data-i')); }); });
      }
      function move(d) {
        var lis = list.querySelectorAll('[role=option]'); if (!lis.length) return;
        active = (active + d + lis.length) % lis.length;
        Array.prototype.forEach.call(lis, function (li, i) { li.setAttribute('aria-selected', String(i === active)); });
        input.setAttribute('aria-activedescendant', lis[active].id);
      }
      function choose(i) { pick(i >= 0 ? opts[i] : null, i >= 0 ? 'search' : 'not-sure'); }
      input.addEventListener('input', show);
      input.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowDown') { e.preventDefault(); move(1); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); move(-1); }
        else if (e.key === 'Enter') { e.preventDefault(); var lis = list.children; if (active >= 0) choose(+lis[active].getAttribute('data-i')); else if (opts.length) choose(0); }
        else if (e.key === 'Escape') { list.hidden = true; input.setAttribute('aria-expanded', 'false'); }
      });
    }
    function start(data) {
      items = (data && data.items) || data || [];
      render();
      if (o.initial && (o.initial.id || o.initial.notSure)) api.set(o.initial.id, o.initial.child, 'initial');
    }
    api = {
      get: function () { return { item: state.item, child: state.child }; },
      set: function (id, childId, how) {
        var it = id ? byId(id) : null; if (id && !it) return;
        state.item = it; state.notSure = !it; state.child = null;
        (it && it.children || []).forEach(function (c) { if (c.id === childId) state.child = c; });
        render(); fire(how || 'tile');
      },
      clear: function () { state = { item: null, child: null, notSure: false }; render(); fire('clear'); },
      items: function () { return items; }
    };
    if (typeof o.items === 'string') {
      var x = new XMLHttpRequest(); x.open('GET', o.items); x.onload = function () { try { start(JSON.parse(x.responseText)); } catch (e) { start([]); } }; x.onerror = function () { start([]); }; x.send();
    } else start(o.items);
    return api;
  }
  root.LTIPicker = { mount: mount, match: match, norm: norm };
})(window);
