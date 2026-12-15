/* Sign-up bonuses (/bonuses/), 14 Dec 2026. Lovable's logic (bonuses/lovable/src/lib/bonuses.ts and routes/index.tsx)
   as plain JS for the Left To It shell. Runs in the browser only: nothing sent, nothing stored. The ticks live in the
   page address (?have=a,b) so Back keeps them. Every card is in the page already (so the shell's Ad and
   "use our link?" choice work on each); this hides the ones you already use and renumbers the rest. */
(function () {
  var d = document, data = JSON.parse(d.getElementById('bn-data').textContent);
  var picks = [].slice.call(d.querySelectorAll('.lv-pick'));
  var cards = [].slice.call(d.querySelectorAll('.lv-result'));
  var used = {};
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
  function summaryLine(total, perks) {
    var w = perks === 1 ? 'perk' : 'perks';
    if (total > 0) return { main: 'You could still get about £' + Math.round(total), more: perks > 0 ? 'and ' + perks + ' more ' + w : '' };
    if (perks > 0) return { main: 'You could still get ' + perks + ' ' + w, more: '' };
    return { main: 'Nothing left to claim', more: '' };
  }
  function readUrl() {
    var m = /[?&]have=([^&#]*)/.exec(location.search); used = {};
    if (m) decodeURIComponent(m[1]).split(',').forEach(function (k) { if (k) used[k] = 1; });
  }
  function writeUrl() {
    var k = Object.keys(used).join(',');
    try { history.replaceState(null, '', location.pathname + (k ? '?have=' + k : '') + location.hash); } catch (e) {}
  }
  function draw() {
    var s = summarise(), line = summaryLine(s.total, s.perks), n = 0, left = [];
    d.querySelector('.lv-tmain').textContent = line.main;
    d.querySelector('.lv-tmore').textContent = line.more || '\u00a0';   // the line always keeps its place, so ticking never moves the tiles (C6)
    picks.forEach(function (p) {
      var on = !!used[p.getAttribute('data-id')], b = p.querySelector('.lv-pickbtn');
      p.classList.toggle('lv-pick-on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.classList.toggle('lv-pill-on', on);
      b.textContent = on ? '✓ I already use this' : 'I already use this';
    });
    cards.forEach(function (c) {
      var id = c.getAttribute('data-id'), hide = !!used[id];
      c.hidden = hide;
      if (!hide) { n++; c.querySelector('.lv-rank').textContent = n; left.push(id); }
    });
    d.querySelector('.lv-notice').hidden = n > 0;
    var q = 'Sign-up bonuses you can still get, from Left To It: ' + data.filter(function (b) { return !used[b.id]; })
      .sort(function (a, b) { return (a.v == null) - (b.v == null) || (b.v || 0) - (a.v || 0); })
      .map(function (b) { return b.name + ': ' + lowerFirst(offer(b)); }).join('; ') +
      '. These are our referral links and codes: you get the bonus, and we get a reward too. Tick the ones you already use at https://lefttoit.com/bonuses/';
    var ql = d.querySelector('.quoteline'), qb = d.querySelector('.lv-quote');
    if (ql) ql.textContent = n ? q : 'Every sign-up bonus Left To It has is already claimed. More ways to get money back: https://lefttoit.com/guides/find-money-owed/';
    if (qb) qb.setAttribute('data-lti-copy', ql.textContent);
  }
  // the whole card is the tap area (Lovable's choice; UI-RULES D3)
  picks.forEach(function (p) {
    p.addEventListener('click', function () {
      var k = p.getAttribute('data-id');
      if (used[k]) delete used[k]; else used[k] = 1;
      writeUrl(); draw();
    });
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
