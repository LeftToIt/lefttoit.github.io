/* Sign-up bonuses (/bonuses/), 14 Dec 2026. Lovable's logic (bonuses/lovable/src/lib/bonuses.ts and routes/index.tsx)
   as plain JS for the Left To It shell. Runs in the browser only: nothing sent, nothing stored. The ticks live in the
   page address after a # (#have=a,b), which browsers never send to the web host, so Back keeps them. Every card is in the page already (so the shell's Ad and
   "use our link?" choice work on each); this hides the ones you already use and renumbers the rest. */
(function () {
  var d = document, data = JSON.parse(d.getElementById('bn-data').textContent);
  var picks = [].slice.call(d.querySelectorAll('.lv-pick'));
  var cards = [].slice.call(d.querySelectorAll('.lv-result[data-id]')), haves = [].slice.call(d.querySelectorAll('.lv-havecard'));
  var H1 = d.querySelector('.lv-h1'), H1TXT = H1.textContent, used = {}, BY = {}; data.forEach(function (b) { BY[b.id] = b; });
  function todayISO() { var n = new Date(); return n.getFullYear() + '-' + ('0' + (n.getMonth() + 1)).slice(-2) + '-' + ('0' + n.getDate()).slice(-2); }
  // "Up to £50 cash" -> "up to £50 cash"; leaves "US$20", "£15" and "500 MB" alone (Lovable's lowerFirst)
  function lowerFirst(s) { return /[A-Z]/.test(s[0] || '') && /[a-z]/.test(s[1] || '') ? s[0].toLowerCase() + s.slice(1) : s; }
  var today = todayISO();
  function offer(b) { return b.until && b.after && today > b.until ? b.after : b.get; }
  // offers past their "until" date switch here too, in case the page was built before the date
  data.forEach(function (b) {
    if (!(b.until && b.after && today > b.until)) return;
    var c = d.getElementById('b-' + b.id), g = c && c.querySelector('.lv-get');
    if (g) g.textContent = 'You get ' + lowerFirst(b.after);
  });
  function summarise() {
    var total = 0, perks = 0, best = {};
    data.forEach(function (b) {
      if (used[b.id]) return;
      if (b.v == null) perks++;
      else if (b.g) best[b.g] = Math.max(best[b.g] || 0, b.v);
      else total += b.v;
    });
    for (var k in best) total += best[k];
    return { total: total, perks: perks };
  }
  function summaryLine(n, total) {
    var w = (n === 1 ? ' bonus' : ' bonuses') + (n < data.length ? ' left for you' : ' for you');
    if (!n) return 'You have them all';
    return n + w + (total > 0 ? ', about £' + Math.round(total) : '');
  }
  function readUrl() {
    var m = /[?&#]have=([^&#]*)/.exec(location.hash) || /[?&]have=([^&#]*)/.exec(location.search); used = {};
    if (m) decodeURIComponent(m[1]).split(',').forEach(function (k) { if (k) used[k] = 1; });
  }
  function writeUrl() {
    var k = Object.keys(used).join(',');
    try { history.replaceState(null, '', location.pathname + (k ? '#have=' + k : '')); } catch (e) {}
  }
  // what: the row just tapped. The bar stays on screen and says what that tap did, so nobody has to scroll to find out.
  function draw(what) {
    var s = summarise(), n = data.filter(function (b) { return !used[b.id]; }).length, hid = data.length - n;
    d.querySelector('.lv-tmain').textContent = !what ? summaryLine(n, s.total) : what.name + (used[what.id] ? ' removed. ' : ' is back. ') + (n ? n + ' left' + (s.total > 0 ? ', about £' + Math.round(s.total) : '') : 'None left');
    d.querySelector('.lv-tmore').textContent = what && used[what.id] ? what.short : what ? 'Added to your list' : hid ? hid + ' removed' : 'Tap what you have: this changes';
    H1.textContent = s.total > 0 ? H1TXT.replace(/£\d+/, '£' + Math.round(s.total)) : n ? 'You could still claim ' + n + (n === 1 ? ' perk' : ' perks') : 'You have every sign-up bonus we know';
    d.querySelector('.lv-jump').hidden = !hid;
    d.querySelector('.lv-jump a').textContent = 'Still worth it for you: ' + hid + ' you have ↓';
    d.getElementById('left-h').textContent = n ? n + ' joining ' + (n === 1 ? 'bonus' : 'bonuses') + (hid ? ' left for you' : ' for you') : 'No joining bonuses left';
    d.querySelector('.lv-have').hidden = !hid;
    haves.forEach(function (c) { c.hidden = !used[c.getAttribute('data-have')]; });
    [].forEach.call(d.querySelectorAll('.lv-hint,.lv .stamp'), function (p) { p.hidden = !n && p.className === 'lv-hint'; });
    var bar = d.querySelector('.lv-bar'); bar.classList.remove('lv-pulse');
    if (what) { void bar.offsetWidth; bar.classList.add('lv-pulse'); }
    n = 0;
    picks.forEach(function (p) {
      var on = !!used[p.getAttribute('data-id')], b = p.querySelector('.lv-pickbtn');
      if (!(on && what && what.id === p.getAttribute('data-id'))) p.hidden = on;   // the row just tapped folds away, below
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.classList.toggle('lv-pill-on', on);
      b.textContent = on ? '✓ Removed' : 'I have this';
    });
    cards.forEach(function (c) {
      var id = c.getAttribute('data-id'), hide = !!used[id];
      c.hidden = hide;
      if (!hide) { n++; c.querySelector('.lv-rank').textContent = n; }
    });
    d.querySelector('.lv-notice').hidden = n > 0;
    var q = 'Sign-up bonuses you can still get, from Left To It: ' + data.filter(function (b) { return !used[b.id]; })
      .sort(function (a, b) { return (a.v == null) - (b.v == null) || (b.v || 0) - (a.v || 0); })
      .map(function (b) { return b.name + ': ' + lowerFirst(offer(b)); }).join('; ') +
      '. These are referral links and codes: you get the bonus, and we get a reward too, except on Muse, where the reward goes to the code owner, not us. Tick the ones you already have at https://lefttoit.com/bonuses/';
    var ql = d.querySelector('.quoteline'), qb = d.querySelector('.lv-quote');
    if (ql) ql.textContent = n ? q : 'Every sign-up bonus Left To It has is already claimed. More ways to get money back: https://lefttoit.com/guides/find-money-owed/';
    if (qb) qb.setAttribute('data-lti-copy', ql.textContent);
  }
  // the whole card is the tap area (Lovable's choice; UI-RULES D3)
  function fold(p) {   // shows "Removed" where the finger is, then the row closes and the rest move up
    var still = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches, id = p.getAttribute('data-id');
    p.classList.add('lv-pick-on');
    function end() { p.classList.remove('lv-pick-on'); p.hidden = !!used[id]; }
    setTimeout(function () {
      if (still || !p.animate) { end(); return; }
      var h = p.offsetHeight;
      p.animate([{ height: h + 'px', minHeight: h + 'px', opacity: 1, overflow: 'hidden' }, { height: 0, minHeight: 0, paddingTop: 0, paddingBottom: 0, opacity: 0, overflow: 'hidden' }], { duration: 280, easing: 'ease-out', fill: 'forwards' }); setTimeout(function () { end(); p.getAnimations().forEach(function (x) { x.cancel(); }); }, 290);
    }, 420);
  }
  function next(p) {   // keyboard and screen readers carry on from the next row
    var q = p; while ((q = q.nextElementSibling)) if (!q.hidden && !used[q.getAttribute('data-id')]) return q.querySelector('.lv-pickbtn');
    return d.querySelector('.lv-see');
  }
  picks.forEach(function (p) {
    p.addEventListener('click', function () {
      var k = p.getAttribute('data-id'); if (used[k]) return;
      var had = p.contains(d.activeElement); used[k] = 1;
      writeUrl(); draw(BY[k]); if (had) next(p).focus({ preventScroll: true }); fold(p);
    });
  });
  [].forEach.call(d.querySelectorAll('.lv-back'), function (b) {
    b.addEventListener('click', function () { var k = b.getAttribute('data-back'); delete used[k]; writeUrl(); draw(BY[k]);   // back to the row itself, so the visitor sees it return
      var r = d.querySelector('.lv-pick[data-id="' + k + '"]'); r.scrollIntoView({ block: 'center' }); r.querySelector('.lv-pickbtn').focus({ preventScroll: true }); });
  });
  // Share: the phone's own share menu with one line and a link back to the same card; copy as a fallback. No tracking in the link.
  [].slice.call(d.querySelectorAll('.lv-share')).forEach(function (b) {
    b.addEventListener('click', function () {
      var t = b.getAttribute('data-share-text'), u = b.getAttribute('data-share-url'), old = b.textContent;
      if (navigator.share) { navigator.share({ text: t, url: u }).catch(function () {}); return; }
      if (navigator.clipboard) navigator.clipboard.writeText(t + ' ' + u).then(function () { b.textContent = 'Copied'; setTimeout(function () { b.textContent = old; }, 1600); });
    });
  });
  d.querySelector('.lv-round').addEventListener('click', function () { used = {}; writeUrl(); draw(); });
  d.documentElement.classList.add('lvjs');
  readUrl(); draw();
})();
