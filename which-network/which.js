/* Which network works at home. Everything is worked out here from the plans in the page; nothing is sent. */
(function () {
  'use strict';
  var box = document.getElementById('wn-data');
  if (!box) return;
  var DATA = JSON.parse(box.textContent), NETS = ['EE', 'O2', 'Three', 'Vodafone'], GBS = [5, 10, 30, 100, 9999];
  var OFCOM = 'https://www.ofcom.org.uk/mobile-coverage-checker';
  var now = new Date().toLocaleDateString('en-CA', { timeZone: 'Europe/London' });
  var fresh = !!DATA.read && (Date.parse(now) - Date.parse(DATA.read)) / 864e5 <= 7;
  var items = fresh ? DATA.items.filter(function (o) { return !o.ends || o.ends >= now; }) : [];
  var state;
  function start() { return { net: [], none: false, gb: 10, term: 'any' }; }
  function $(id) { return document.getElementById(id); }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
  function gbp(n) { return '£' + (Math.round(n * 100) % 100 ? n.toFixed(2) : String(Math.round(n))); }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function gbText(g) { return g >= 9999 ? 'unlimited data' : g + 'GB'; }
  function netText(o) { return o.nets.join(' and '); }
  function term(o) { return o.term === 1 ? '30-day plan' : o.term + '-month contract'; }
  // Talkmobile and SMARTY started on one network and are getting the other area by area. Warn when only the newer one was tapped.
  function unsure(o) {
    if (o.nets.length < 2 || !state.net.length || state.net.indexOf(o.home) > -1) return '';
    return o.nets.filter(function (n) { return state.net.indexOf(n) > -1; })[0] || '';
  }
  function warn(o) { return 'May not use ' + unsure(o) + ' in your area yet: ask ' + o.brand + ' first.'; }
  function per(o) { return o.flat ? 'a month' : 'a month on average'; }
  function date(iso) { return new Date(iso + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }); }
  function order(a, b) { return a.year - b.year || a.term - b.term || (a.id < b.id ? -1 : 1); }   // exact pennies over the same 12 months; a tie goes to the shorter plan
  function cheapest(net) {
    return items.filter(function (o) { return o.nets.indexOf(net) > -1 && o.gb >= state.gb && (state.term === 'any' || o.term === 1); })
      .sort(order)[0];
  }
  function hash() {
    var bits = [];
    if (state.none) bits.push('net=none'); else if (state.net.length) bits.push('net=' + state.net.join(',').toLowerCase());
    if (state.gb !== 10) bits.push('gb=' + state.gb);
    if (state.term !== 'any') bits.push('term=rolling');
    return bits.join('&');
  }
  function row(o) {
    var li = el('li', 'wn-row'), top = el('p', 'wn-line');
    top.appendChild(el('b', '', o.brand)); top.appendChild(el('span', 'wn-p', gbp(o.avg))); li.appendChild(top);
    li.appendChild(el('p', 'wn-sub', netText(o) + ' signal · ' + cap(gbText(o.gb)) + ' · ' + term(o)));
    if (unsure(o)) li.appendChild(el('p', 'wn-sub wn-warn', warn(o)));
    li.appendChild(el('p', 'wn-sub', (o.flat ? cap(o.bill) : gbp(o.avg) + ' ' + per(o) + '. ' + cap(o.bill)) + '. ' + cap(o.total)));
    li.appendChild(el('p', 'wn-sub wn-note', (o.note ? o.note + '. ' : '') + 'Checked ' + date(o.checked) + '.'));
    var acts = el('p', 'wn-acts'), a = el('a', 'wn-btn', 'See plan');
    a.href = o.link; a.rel = 'noopener noreferrer'; a.target = '_blank'; a.setAttribute('aria-label', 'See the ' + o.brand + ' plan');
    var s = el('button', 'lti-share'); s.type = 'button'; s.appendChild(el('span', '', 'Share'));
    s.setAttribute('aria-label', 'Share this ' + o.brand + ' plan');
    s.setAttribute('data-share-url', DATA.url + (hash() ? '#' + hash() : ''));
    s.setAttribute('data-share-text', 'Cheapest SIM we checked: ' + o.brand + ' ' + gbText(o.gb) + ', ' + term(o) + ', ' + o.bill + ' on ' + netText(o) + '. Found on Left To It:');
    acts.appendChild(a); acts.appendChild(s); li.appendChild(acts); return li;
  }
  function show() {
    var chosen = state.net.length ? NETS.filter(function (n) { return state.net.indexOf(n) > -1; }) : NETS;
    var rows = state.none ? [] : chosen.map(cheapest).filter(function (o, i, all) { return o && all.indexOf(o) === i; }).sort(order);
    var missing = state.none ? [] : chosen.filter(function (n) { return !cheapest(n); });
    var need = state.gb >= 9999 ? 'unlimited' : state.gb + 'GB';
    var go = $('wn-go'), list = $('wn-list');
    $('wn-for').textContent = state.net.length ? 'Your good networks, ' + need : (state.none ? 'None came out good' : 'Example: all four good, ' + need);
    list.textContent = '';
    go.target = '_blank'; go.rel = 'noopener noreferrer';
    if (rows.length) {
      var b = rows[0];
      $('wn-big').textContent = gbp(b.avg) + ' ' + per(b);
      $('wn-what').textContent = b.brand + ', ' + gbText(b.gb) + ', ' + term(b) + ' on ' + netText(b);
      $('wn-tip').textContent = unsure(b) ? warn(b) : b.need ? b.need.trim() : 'Price read on ' + b.brand + '’s own page on ' + date(b.checked) + '.';
      go.href = b.link; go.textContent = 'See this plan';
      rows.forEach(function (o) { list.appendChild(row(o)); });
    } else {
      $('wn-big').textContent = state.none ? 'Try Wi-Fi calling' : (fresh ? 'No plan in our list' : 'Prices need a check');
      $('wn-what').textContent = state.none ? 'Or ' : (fresh ? 'Try less data or any plan length.' : 'These are old, so we hide them.');
      $('wn-tip').textContent = state.none ? 'Wi-Fi calling uses your home broadband for calls and texts.' : fresh ? 'We only list plans whose price we could confirm ourselves.' : 'We show a price for 7 days after we read it, then hide it.';
      if (state.none) {
        var sim = el('a', '', 'test a cheap 30-day SIM'); sim.href = '/phone/';
        $('wn-what').appendChild(sim); $('wn-what').appendChild(el('span', '', ' first.'));
      }
      go.href = state.none ? OFCOM : '/phone/';
      go.textContent = state.none ? 'Check again on Ofcom' : 'Open the SIM checker';
      if (!state.none) go.removeAttribute('target');
    }
    // The same answer in the bar that stays on screen while the steps are tapped. Tapping it goes to the list, or back up to the answer if there is no list.
    $('wn-bar1').textContent = $('wn-big').textContent;
    $('wn-bar2').textContent = rows.length ? rows[0].brand + ', ' + (rows[0].gb >= 9999 ? 'unlimited' : rows[0].gb + 'GB') + ', ' + (rows[0].term === 1 ? '30-day plan' : rows[0].term + ' months') : (state.none ? 'None came out good' : (fresh ? 'Try less data or any length' : 'None shown for now'));
    $('wn-bar3').textContent = !rows.length ? 'See what to do' : (unsure(rows[0]) ? 'See plan and ' + unsure(rows[0]) + ' warning' : (rows.length > 1 ? 'See the ' + rows.length + ' plans below' : 'See this plan below'));
    $('wn-bar').setAttribute('href', rows.length ? '#wn-h' : '#wn-for');
    if (rows.length && missing.length) list.appendChild(el('li', 'wn-empty', 'No ' + (state.term === 'any' ? '' : '30-day ') + need + ' plan in our list on ' + missing.join(' or ') + '.'));
    if (state.none) list.appendChild(el('li', 'wn-empty', 'Tap a network above if one works after all.'));
    [].forEach.call(document.querySelectorAll('.wn-chip'), function (c) {
      var k = c.getAttribute('data-k'), v = c.getAttribute('data-v');
      var on = k === 'net' ? (v === 'none' ? state.none : state.net.indexOf(v) > -1) : String(state[k]) === v;
      c.setAttribute('aria-pressed', String(on));
    });
  }
  function read() {
    state = start();
    location.hash.slice(1).split('&').forEach(function (bit) {
      var kv = bit.split('=');
      if (kv[0] === 'net') {
        if (kv[1] === 'none') state.none = true;
        else state.net = NETS.filter(function (n) { return (kv[1] || '').split(',').indexOf(n.toLowerCase()) > -1; });
      } else if (kv[0] === 'gb' && GBS.indexOf(+kv[1]) > -1) state.gb = +kv[1];
      else if (kv[0] === 'term' && kv[1] === 'rolling') state.term = 'rolling';
    });
  }
  function save() { var h = hash(); history.replaceState(null, '', h ? '#' + h : location.pathname + location.search); }
  document.querySelector('main').addEventListener('click', function (ev) {
    var bar = ev.target.closest && ev.target.closest('#wn-bar');
    if (bar) {   // scroll by script: a new #address would be read as new picks
      ev.preventDefault();
      var to = $(bar.getAttribute('href').slice(1)), calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
      to.setAttribute('tabindex', '-1'); to.focus({ preventScroll: true });
      to.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
      return;
    }
    var b = ev.target.closest && ev.target.closest('button');
    if (!b) return;
    if (b.id === 'wn-reset') state = start();
    else if (b.classList.contains('wn-chip')) {
      var k = b.getAttribute('data-k'), v = b.getAttribute('data-v');
      if (k === 'gb') state.gb = +v;
      else if (k === 'term') state.term = v;
      else if (v === 'none') { state.none = !state.none; state.net = []; }
      else { var i = state.net.indexOf(v); if (i > -1) state.net.splice(i, 1); else state.net.push(v); state.none = false; }
    } else return;
    save(); show();
  });
  window.addEventListener('hashchange', function () { read(); show(); });
  read(); show();
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) {
    $('wn-bar').classList.toggle('on', !es[es.length - 1].isIntersecting);
  }, { rootMargin: '-110px 0px 0px 0px' }).observe($('wn-big'));
})();
