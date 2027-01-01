/* Holiday data: roaming or a travel eSIM? Browser only: nothing leaves the page.
   The same compute() draws the built example (the build calls it with node) and every change. */
(function (root) {
  'use strict';
  var RATE = { light: 0.3, normal: 0.75, heavy: 1.5 }, UNL = 9999, SHOPS = ['Simbye', 'Airalo', 'Saily'];
  var AWIN = 'https://www.awin1.com/cread.php?awinmid=107814&awinaffid=3185726&ued=';
  var CODE = 'DANIEL67516';
  var START = { net: 'three', plan: 'mid', to: 'spain', days: 7, use: 'normal', fee: null };

  function gbp(n) { return '£' + (Math.round(n * 100) % 100 ? n.toFixed(2) : String(Math.round(n))).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  /* a real calendar date written YYYY-MM-DD: "2027-02-30", a number or nothing is not one */
  function real(stamp) {
    if (typeof stamp !== 'string' || !/^\d{4}-\d\d-\d\d$/.test(stamp)) return false;
    var d = new Date(stamp + 'T00:00:00Z');
    return !isNaN(d) && d.toISOString().slice(0, 10) === stamp;
  }
  function fresh(stamp, today) {
    if (!real(stamp)) return false;
    var age = (Date.parse(today) - Date.parse(stamp)) / 864e5;
    return age >= 0 && age <= 7;
  }
  function has(list, x) { return (list || []).indexOf(x) >= 0; }

  /* The network's published price for this place and plan: {fee, passes, cap, note}. fee null = no price we can stand behind. */
  function rule(D, net, plan, to) {
    var n = D.networks[net], eu = has(D.europe, to), r = { fee: null, passes: [], cap: null, note: '' };
    if (to === 'ship') { r.note = 'Ships and ferries have their own mobile network, charged separately. Daily roaming charges and travel eSIMs for a country do not cover it. Turn data roaming off at sea and use the ship’s wifi.'; return r; }
    if (to === 'other') { r.note = 'No plan found for this place. Check it with your network before you go.'; return r; }
    if (net === 'o2') {
      if (eu) { r.fee = 0; r.cap = n.europeCap; }
      else if (has(n.travel, to)) {
        r.fee = plan === 'ult' || (plan === 'plus' && has(n.inclusive27, to)) ? 0 : n.travelFee;
        r.note = 'O2 caps data speed at 2Mbps outside Europe on these add-ons.';
      } else r.note = 'This place is not on O2’s £7 a day list, so standard rates apply. Check with O2.';
    } else if (net === 'three') {
      var band = to === 'ireland' ? -1 : eu ? 0 : has(n.aroundWorld, to) ? 1 : has(n.extra, to) ? 2 : null;
      if (band === -1) r.fee = 0;
      else if (band !== null) { r.fee = n.fees[plan][band]; r.passes = r.fee ? n.passes[band] : []; r.cap = n.cap; }
      if (r.fee === null) r.note = 'Three does not offer Go Roam here on your plan. Check Three’s standard rates.';
      else if (to !== 'ireland') r.note = 'Some Three plans include roaming or passes: check yours in the Three app.';
    } else if (net === 'ee') {
      if (to === 'ireland') r.fee = 0;
      else if (eu) { r.fee = plan === 'paid' ? n.europe.fee : 0; r.passes = plan === 'paid' ? n.europe.passes : []; r.cap = n.cap; }
      else ['zone1', 'zone2', 'zone3'].forEach(function (z) {
        var Z = n[z]; if (!has(Z.ids, to)) return;
        var inc = plan === 'full' && z === 'zone1' && to !== 'india';
        if (plan === 'full' && to === 'india') r.note = 'EE’s Full Works plan does not list India as included, so the daily charge applies.';
        r.fee = inc ? 0 : Z.fee; r.passes = inc ? [] : Z.passes; r.cap = n.cap; r.capPerDay = Z.capPerDay;
      });
    } else if (net === 'vodafone') {
      if (has(n.zoneA, to)) { r.fee = 0; r.cap = n.cap; }
      else if (eu) {
        r.fee = plan === 'paid' ? n.europeFee : 0; r.passes = plan === 'paid' ? n.passes : []; r.cap = n.cap;
        if (plan === 'old') r.note = 'Vodafone says roaming on these older plans has not changed. We show £0: check your own plan.';
      } else if (has(n.zoneC, to) || has(n.zoneD, to)) {
        r.fee = plan === 'global' && has(n.zoneC, to) ? 0 : plan === 'old' ? n.oldWorldFee : n.worldFee; r.cap = n.cap;
      } else r.note = 'We have not confirmed Vodafone’s zone for this place. Check your price with Vodafone.';
    } else r.note = 'Type the daily fee from your network’s roaming page.';
    return r;
  }

  /* Cheapest way to cover the days with the daily fee and any multi-day passes. Same price: the fewest passes to buy. */
  function total(fee, passes, days) {
    var best = [{ c: 0, n: 0 }];
    for (var i = 1; i <= days; i++) {
      best[i] = { c: best[i - 1].c + fee, n: best[i - 1].n };
      passes.forEach(function (p) {
        var from = best[Math.max(0, i - p[0])], c = from.c + p[1], n = from.n + 1, d = c - best[i].c;
        if (d < -1e-9 || (d < 1e-9 && n < best[i].n)) best[i] = { c: c, n: n };
      });
    }
    return { c: best[days].c, pass: best[days].c < fee * days - 1e-9, count: best[days].n };
  }

  /* GB over a monthly limit, by where the bill date falls in the trip. most: the whole trip in one bill month (trips over 31 days: one month after another). least: the kindest bill date. */
  function overGb(perDay, days, cap) {
    var most = 0, least = Infinity;
    for (var first = 1; first <= 31; first++) {
      var x = 0;
      for (var left = days, d = Math.min(first, days); left > 0; left -= d, d = Math.min(31, left)) x += Math.max(0, perDay * d - cap);
      most = Math.max(most, x); least = Math.min(least, x);
    }
    return { most: Math.round(most * 100) / 100, least: Math.round(least * 100) / 100 };
  }

  function cheapest(D, to, days, need, today) {
    var c = null, out = null, stale = 0;
    D.esim.forEach(function (x) { if (x.id === to) c = x; });
    if (!c) return { best: null, stale: false, skipped: [] };
    var skipped = SHOPS.filter(function (p) { return !c.plans[p] || !c.checked[p] || !fresh(c.checked[p], today); });
    Object.keys(c.plans).forEach(function (prov) {
      var stamp = c.checked[prov];
      if (!stamp || !fresh(stamp, today)) { stale++; return; }
      c.plans[prov].forEach(function (p) {
        if (p.days >= days && p.gb >= need && (!out || p.price < out.p.price || (p.price === out.p.price && p.gb > out.p.gb)))
          out = { prov: prov, p: p, checked: stamp, plain: p.url || c.links[prov] };
      });
    });
    return { best: out, stale: !out && stale > 0, skipped: skipped };
  }

  function compute(D, s, today) {
    var need = Math.max(1, Math.ceil(RATE[s.use] * s.days));
    var old = !fresh(D.read, today), shipOrOther = s.to === 'ship';
    /* once our reading is over 7 days old, its limits, passes and notes go with its prices */
    var R = old && !shipOrOther && s.to !== 'other' ? { fee: null, passes: [], cap: null, note: '' } : rule(D, s.net, s.plan, s.to);
    var own = s.fee !== null && !shipOrOther;
    var fee = own ? s.fee : old ? null : R.fee;
    var blind = own && (old || R.fee === null);   /* we know the visitor's fee but not their data limit */
    var T = fee === null ? null : total(fee, own || old ? [] : R.passes, s.days);
    var e = cheapest(D, s.to, s.days, need, today);
    /* limits run per day or per month, never per trip, so compare the unrounded use in one day or one month (31 days at most) */
    var over = R.capPerDay ? RATE[s.use] > R.capPerDay : !!R.cap && RATE[s.use] * Math.min(s.days, 31) > R.cap + 1e-9;
    var limit = R.capPerDay ? R.capPerDay * 1000 + 'MB a day' : R.cap ? R.cap + 'GB a month' : '';
    var selected = !own && s.net === 'o2' && s.plan === 'plus' && R.fee === 0 && has(D.networks.o2.inclusive27, s.to);
    var name = s.net === 'other' ? 'your network' : D.networks[s.net].name;
    /* the network's own price per GB past its limit, where we have read one this week. extra(days on the plan's data) is added to the roaming total. */
    var perGb = over && !old && !R.capPerDay && T ? D.networks[s.net].overPerGb || null : null;
    var extra = function (days, end) { return perGb ? Math.round(overGb(RATE[s.use], days, R.cap)[end || 'most'] * perGb * 100) / 100 : 0; };
    var gone = perGb ? overGb(RATE[s.use], s.days, R.cap) : null;
    var o = { need: need, fee: fee, extra: extra(s.days), roam: T ? Math.round((T.c + extra(s.days)) * 100) / 100 : null, pass: T ? T.pass : false, esim: e.best, over: over, limit: limit, selected: selected, skipped: e.skipped, own: own, name: name, notes: [] };
    var eP = e.best ? e.best.p.price : null;
    /* Three's data-only passes sit outside the plan's allowance: named in a note, not in the roaming total. low = the total with them, when it is lower. */
    var dp = s.net === 'three' && !own && !old && T && T.c > 0 && D.networks.three.dataPasses, low = null, lowKind = Infinity, least = 0;
    if (dp && has(dp.ids, s.to)) {
      if (!perGb) low = total(fee, R.passes.concat(dp.passes), s.days).c;
      else for (var a = 0; a * dp.passes[0][0] < s.days + dp.passes[0][0]; a++) for (var b = 0; b * dp.passes[1][0] < s.days + dp.passes[1][0]; b++) {
        /* days on a data-only pass use none of the plan's data, so they add nothing to the charge past the limit */
        var rest = Math.max(0, s.days - a * dp.passes[0][0] - b * dp.passes[1][0]);
        var paid = a * dp.passes[0][1] + b * dp.passes[1][1] + total(fee, R.passes, rest).c, way = paid + extra(rest);
        lowKind = Math.min(lowKind, paid + extra(rest, 'least'));
        if (low === null || way < low) low = Math.round(way * 100) / 100;
      }
      if (low >= o.roam - 1e-9) low = null;
    }
    /* the charge past the limit depends on where the bill date falls: roamFrom is the total on the kindest date, o.roam on the worst */
    o.roamFrom = perGb ? Math.round((T.c + extra(s.days, 'least')) * 100) / 100 : o.roam;
    if (shipOrOther) { o.kind = 'none'; o.verdict = 'No price for ships: check yours.'; }
    else if (perGb && eP !== null) {   /* a winner is named only when it wins on every bill date, by the smallest gap */
      var worst = low === null ? o.roam : low, kindest = Math.round(Math.min(o.roamFrom, lowKind) * 100) / 100;
      var by = kindest < worst ? 'at least ' : 'about ', up = Math.round((kindest - eP) * 100) / 100, down = Math.round((eP - worst) * 100) / 100;
      o.kind = up >= 0 && worst > eP ? 'esim' : down >= 0 ? 'roam' : 'depends';
      o.verdict = o.kind === 'depends' ? 'Which is cheaper depends on your bill date.' :
        up > 0 ? 'An eSIM is cheaper by ' + by + gbp(up) + '.' :
        down > 0 ? (low !== null ? 'Three’s data-only passes cost ' + by + gbp(down) + ' less.' : 'Roaming is cheaper by ' + by + gbp(down) + '.') :
        kindest === worst ? 'Both cost about ' + gbp(eP) + '.' : (o.kind === 'esim' ? 'An eSIM' : 'Roaming') + ' costs the same or less.';
    }
    else if (over && !perGb && o.roam !== null) {   /* we hold no price for the extra, so only "at least" can be claimed */
      least = eP === null ? 0 : Math.round(((low === null ? o.roam : low) - eP) * 100) / 100;
      o.kind = least > 0 ? 'esim' : e.best ? 'depends' : 'roam';
      var dodge = !R.capPerDay && overGb(RATE[s.use], s.days, R.cap).least === 0;   /* a bill date part-way through could keep the trip inside the limit */
      o.verdict = least > 0 ? 'An eSIM is cheaper by at least ' + gbp(least) + '.' : 'Over ' + limit + ': roaming ' + (dodge ? 'may cost' : 'costs') + ' extra.';
    }
    else if (old && !own && s.to !== 'other') { o.kind = 'none'; o.verdict = 'Prices need a re-check: type your daily fee.'; }
    else if (blind && (o.roam === 0 || eP !== null)) {   /* a typed fee and no data limit we can stand behind: no tie, no "free", no roaming winner */
      var past = eP === null ? 0 : Math.round((o.roam - eP) * 100) / 100;
      o.kind = past > 0 ? 'esim' : 'depends';
      o.verdict = past > 0 ? 'An eSIM beats the daily fees by ' + gbp(past) + '.' :
        o.roam === 0 ? 'The cost depends on your data limit.' : 'Which is cheaper depends on your data limit.';
    }
    else if (selected) { o.kind = 'roam'; o.verdict = 'Free on selected O2 plans only: check My O2.'; }
    else if (o.roam === 0) { o.kind = 'roam'; o.verdict = 'Roaming is free with ' + (s.net === 'other' ? 'your network' : name) + '.'; }
    else if (o.roam !== null && eP !== null) {
      var d = Math.round((eP - o.roam) * 100) / 100;
      if (d > 0) { o.kind = 'roam'; o.verdict = 'Roaming is cheaper by ' + gbp(d) + '.'; }
      else if (d < 0) { o.kind = 'esim'; o.verdict = 'An eSIM is cheaper by ' + gbp(-d) + '.'; }
      else { o.kind = 'roam'; o.verdict = 'Both cost ' + gbp(eP) + '.'; }
    } else if (o.roam === null && eP !== null) { o.kind = 'esim'; o.verdict = 'Add your daily fee to compare.'; }
    else if (o.roam !== null) { o.kind = 'roam'; o.verdict = e.stale ? 'eSIM prices need a re-check.' : 'No eSIM price found for this trip.'; }
    else { o.kind = 'none'; o.verdict = 'No plan found for this trip.'; }

    var long3 = s.net === 'three' && s.days > 30 && R.fee !== null && !shipOrOther;
    if (long3 && s.days >= 59 && o.kind === 'roam') o.verdict += ' Three may suspend long stays.';

    if (over && s.net === 'ee' && R.capPerDay) o.notes.push('EE’s pass here gives ' + limit + '. Using more means buying another pass, which is not in the sums.');
    else if (perGb) {
      var limitNote = 'The roaming limit is ' + limit + ': ' + D.networks[s.net].over + '. ';
      if (gone.least < gone.most) {
        o.notes.push(limitNote + (s.days > 31 ? 'At most' : 'If the whole trip falls in one bill month') + ' you go ' + gone.most + 'GB over, about ' + gbp(o.extra) + ' on top.');
        o.notes.push('The limit starts again on your bill date, so roaming costs between ' + gbp(o.roamFrom) + ' and ' + gbp(o.roam) + ', depending on when that falls. Check your bill date with ' + name + '.');
      } else o.notes.push(limitNote + 'The total has about ' + gbp(o.extra) + ' in it for ' + gone.most + 'GB extra.');
      if (s.net === 'three' && o.extra > 54) o.notes.push('Three stops roaming data once extra charges reach £45 plus VAT, unless you ask it to lift that limit.');
    }
    else if (over) o.notes.push('The roaming limit is ' + limit + ': ' + D.networks[s.net].over + '. That charge is not in the sums.');
    if (selected) o.notes.push('O2 includes this only with selected Plus Plans, or chosen as an Extra, and not on 30 day SIM only plans. Without it, O2 Travel is ' + gbp(D.networks.o2.travelFee) + ' a day.');
    if (s.net === 'vodafone' && !own && !old) {
      var vn = D.networks.vodafone;
      if (s.plan === 'old' && has(vn.zoneC, s.to)) o.notes.push('The £6 a day applies only if your older plan does not already include this country: check your plan.');
      if (has(D.europe, s.to) && s.to !== 'europe' && !has(vn.zoneA, s.to) && !has(vn.named, s.to)) o.notes.push('We have priced this as Vodafone’s Europe zone, but the pages we read do not name this country: check with Vodafone.');
    }
    if (s.net === 'vodafone' && s.days > 62 && !shipOrOther && !old) o.notes.push('Vodafone may charge extra after more than 62 days of roaming in four months.');
    if (long3) o.notes.push('Three says that if you roam only in Go Roam places for any two complete months in a rolling 12 months, it may suspend your roaming.');
    if (R.note && !(own && s.net === 'other')) o.notes.push(R.note);
    if (blind) o.notes.push('Using the daily fee you typed. We don’t have a current data limit for ' + (s.net === 'other' ? 'your network' : name) + ' here. Going over a limit costs extra, and that is not in the sums: check yours.');
    if (old && !own) o.notes.push('We have no roaming prices confirmed in the last 7 days, so none are shown. Type your daily fee.');
    if (e.stale) o.notes.push('We have no eSIM prices confirmed in the last 7 days, so none are shown.');
    else if (e.skipped.length && !shipOrOther) o.notes.push('Not compared here: ' + e.skipped.join(' and ') + ' (no price read in the last 7 days).');
    if (!e.stale && !e.best && !shipOrOther && s.to !== 'other') o.notes.push('No eSIM plan we price covers ' + s.days + ' days with ' + need + 'GB.');
    if (low !== null) o.notes.push('Three also sells data-only passes here: ' + dp.says + '. They are not in the roaming total, but could bring it down to about ' + gbp(low) + '.' + (perGb && eP !== null ? ' The answer above allows for that.' : least > 0 ? ' “At least ' + gbp(least) + '” allows for that.' : ''));
    /* EE sells its passes outside Europe on arrival: ee.co.uk country pages, 26 Dec 2026 */
    var eeAway = s.net === 'ee' && !has(D.europe, s.to);
    if (o.pass && s.net === 'vodafone' && T.count > 1) o.notes.push('Roaming total uses ' + T.count + ' passes. Vodafone does not sell two at once: buy the next when the first runs out.');
    else if (o.pass && T.count > 1) o.notes.push('Roaming total uses ' + T.count + ' multi-day passes: check with ' + name + ' when to add each one.');
    else if (o.pass && !eeAway) o.notes.push('Roaming total uses a multi-day pass: add it before you go.');
    else if (o.pass) o.notes.push('Roaming total uses a multi-day pass.');
    if (o.pass && eeAway) o.notes.push('EE says you can only buy its passes here once you arrive, and it texts you how. Some can be booked early if you log in.');
    /* 1 Jan 2027: EE's price guide has a 15-day pass for these places, its country pages showed only 24-hour and 7-day ones */
    if (o.pass && eeAway && ['zone1', 'zone2'].some(function (z) { return has(D.networks.ee[z].no15, s.to); })) {
      var no15 = total(fee, R.passes.filter(function (p) { return p[0] !== 15; }), s.days).c;
      if (no15 > T.c) o.notes.push('The roaming total uses EE’s 15-day pass. It is in EE’s price guide, but EE’s page for this country did not show it on 1 January 2027. Without it, roaming is ' + gbp(no15) + '.');
    }
    if (o.pass && s.net === 'three') o.notes.push('Pass prices are from Three’s guide for plans joined from 19 April 2026: check yours in the Three app.');
    if (s.to === 'europe') o.notes.push('Several countries: check each one is on both your network’s list and the eSIM’s list.');

    o.roamSub = o.roam === null ? 'no price' : own ? gbp(fee) + ' a day, ' + s.days + (s.days > 1 ? ' days' : ' day') :
      T.c === 0 ? 'included' : o.pass ? 'with a pass' : gbp(fee) + ' a day, ' + s.days + (s.days > 1 ? ' days' : ' day');
    if (selected) o.roamSub = 'selected plans only';
    else if (perGb) o.roamSub += ', ' + (o.roamFrom < o.roam ? gbp(extra(s.days, 'least')) + '–' : 'plus ') + gbp(o.extra) + ' extra data';
    else if (over && o.roam !== null) o.roamSub += ', plus extra data';
    o.esimSub = e.best ? e.best.prov + ' ' + (e.best.p.gb >= UNL ? 'unlimited' : +e.best.p.gb + 'GB') + ', ' + e.best.p.days + ' days' : 'none found';
    o.checked = e.best ? e.best.checked : null;
    return o;
  }

  function niceDate(iso) { if (!real(iso)) return 'date not known'; var p = iso.split('-'); return +p[2] + ' ' + 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')[+p[1] - 1] + ' ' + p[0]; }

  function ext(url, label) { return '<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + label + '</a>'; }

  /* the next step: one main button and one other, by the verdict. The eSIM shop is the main button only when the eSIM wins;
     when it depends, the network's own page comes first. */
  function nextHtml(D, s, o) {
    var known = D.esim.some(function (c) { return c.id === s.to; });
    var finder = '/phone/travel-esim/' + (known ? '#to=' + s.to + '&days=' + s.days + '&use=' + s.use + '&gb=' + o.need : '');
    var all = '<a href="' + esc(finder) + '" target="_blank" rel="noopener">Compare travel eSIMs</a>';
    var n = D.networks[s.net], netLink = n.url ? ext(n.url, esc(n.name) + ' roaming page') : '';
    var main = '', extra = '';
    if (o.roam === null) main = netLink;   /* fee unknown: find it before buying */
    else if (o.kind === 'esim' && o.esim) {
      var b = o.esim;
      if (b.prov === 'Simbye') {
        main = '<a href="' + esc(AWIN + encodeURIComponent(b.plain)) + '" target="_blank" rel="sponsored noopener" data-lti-name="Simbye" data-lti-gets="our link gets us a small payment, which helps keep the lights on" data-lti-plain="' + esc(b.plain) + '">Go to Simbye</a> <span class="adq lti-adl">Ad</span>';
        extra = '<p class="rx-plain" data-ui-free>' + 'Using ours keeps this site free. ' + ext(b.plain, 'Or go to Simbye directly') + '</p>';
      } else {
        main = ext(b.plain, 'Go to ' + esc(b.prov));
        if (b.prov === 'Airalo') extra = '<p class="rx-plain" data-ui-free><span class="adq lti-adl">Ad</span> Code <b>' + CODE + '</b>: £2.50 off your first eSIM. We get Airalo credit too.</p>';
      }
    } else if ((o.kind === 'roam' || o.kind === 'depends') && netLink) main = netLink;
    var second = main ? all : all + netLink;
    /* data-ui-free: this line is swapped for a different provider's, so it is new content, not text that wraps (UI-RULES C6) */
    var phone = main && o.roam !== null && o.kind === 'esim' ? '<span class="rx-phone">Your phone must be unlocked and take an eSIM.</span>' : '';
    /* rx-next first: the shell moves a plain class="lti-next" row to the foot of the page, where this script could not update it */
    return '<nav class="rx-next lti-next" aria-label="Next step"><b>Next:</b>' + phone + main + second + '</nav>' + extra;
  }

  function view(D, s, today) {
    var o = compute(D, s, today), span = o.roamFrom < o.roam;
    var plan = D.networks[s.net].plans.filter(function (p) { return p[0] === s.plan; })[0];
    return {
      o: o, verdict: o.verdict, live: o.verdict,
      liveSums: 'Roaming ' + (o.roam === null ? '–' : (span ? gbp(o.roamFrom) + ' to ' : '') + gbp(o.roam)) + (s.kept && o.own ? ' at ' + gbp(s.fee) + ' a day' : '') + ' · eSIM ' + (o.esim ? gbp(o.esim.p.price) : '–'),
      // s.mine: the visitor picked the network. s.touched: they changed something. Until then the answer is our example.
      who: plan ? (s.mine ? 'For ' : s.touched ? 'Still our example network, ' : 'Example, change it below. ') + o.name + ': ' + D.networks[s.net].who[s.plan] : 'For your network: the fee you type.',
      roamName: (s.net === 'other' ? 'Your network' : D.networks[s.net].name) + ' roaming',
      roam: o.roam === null ? '–' : (span ? gbp(o.roamFrom) + '–' : '') + gbp(o.roam), roamSub: o.roamSub,
      esimName: o.skipped.length ? 'Cheapest eSIM checked' : 'Cheapest eSIM',
      esim: o.esim ? gbp(o.esim.p.price) : '–', esimSub: o.esimSub,
      need: 'About ' + o.need + 'GB for this trip\n' + (o.limit ? 'Roaming limit ' + o.limit : 'Roaming limit: check with your network'),   // always two lines
      // a typed fee carried over to a new country or plan we hold no price for
      kept: s.kept && o.own ? 'Still using ' + gbp(s.fee) + ' a day: check it for this ' + s.kept + '.' : '',
      dated: 'Roaming read ' + niceDate(D.read) + (o.checked ? ' · eSIM price ' + niceDate(o.checked) : ''),
      notes: o.notes.map(function (t) { return '<p>' + esc(t) + '</p>'; }).join(''),
      next: nextHtml(D, s, o),
      /* built into the page: no shop button until this script has checked today's date */
      still: nextHtml(D, s, { roam: o.roam, kind: 'depends', need: o.need })
    };
  }

  var API = { view: view, compute: compute, START: START };
  if (typeof module !== 'undefined' && module.exports) { module.exports = API; return; }

  var doc = root.document, D = JSON.parse(doc.getElementById('rx-data').textContent);
  var s = {}, picker, $ = function (id) { return doc.getElementById(id); };
  function today() { return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London' }).format(new Date()); }
  function copyState(from) { var o = {}; for (var k in from) o[k] = from[k]; return o; }

  function fillPlans() {
    var n = D.networks[s.net], sel = $('rx-plan');
    $('rx-planbox').hidden = !n.plans.length;
    $('rx-planq').textContent = n.ask;
    sel.innerHTML = n.plans.map(function (p) { return '<option value="' + p[0] + '">' + esc(p[1]) + '</option>'; }).join('') || '<option value="">None</option>';
    sel.value = s.plan;
  }
  // The choices go in the address so a reload or Back keeps them. The network goes in only once it is theirs.
  function hash(all) {
    return '#' + (all || s.mine ? 'n=' + s.net + (s.plan ? '&plan=' + s.plan : '') + '&' : '') + 'to=' + s.to + '&days=' + s.days + '&use=' + s.use + (s.fee !== null && (all || s.mine) ? '&fee=' + s.fee : '');
  }
  function changed(network) { s.touched = true; if (network) s.mine = true; }
  function save() { if (s.touched) root.history.replaceState(null, '', hash()); }
  function feeSays(text) { $('rx-feemsg').textContent = text; $('rx-feemsg').hidden = !text; $('rx-fee').setAttribute('aria-invalid', String(!!text)); }
  /* Half-typed: the last good answer stays and nothing is marked wrong until the visitor leaves the box or pauses. */
  var waiting = 0;
  function hold(ms) { clearTimeout(waiting); waiting = setTimeout(settle, ms); }
  function settle() { if (waiting) { clearTimeout(waiting); waiting = 0; draw(true); } }
  /* The box in use stays put on the screen when text above it changes length. */
  function steady(draw) {
    var f = document.activeElement, on = !!f && f !== document.body && doc.body.contains(f), was = on ? f.getBoundingClientRect().top : 0;
    draw();
    var by = on && f.getClientRects().length ? f.getBoundingClientRect().top - was : 0;
    if (by) window.scrollBy({ top: by, behavior: 'instant' });
  }
  /* What the fee box holds: a price, or null with the line that says what is wrong. */
  function readFee() {
    var v = $('rx-fee').value.replace(/[£\s]/g, '').replace(',', '.'), ok = /^(\d{1,3}(\.\d{0,2})?|\.\d{1,2})$/.test(v);
    return { fee: ok ? +v : null, half: !ok || +v === 0,   // 0 and 0. are on the way to 0.50
      says: ok ? '' : s.net === 'other' ? (v ? 'Type pounds, like 2.50.' : '') : (v ? 'Type pounds, like 2.50. We' : 'Empty: we') + ' are using the published fee for now.' };
  }
  /* A new country or plan brings its own published fee. Where we hold none, the typed fee stays, with a line saying so. */
  function moved(what) {
    var none = s.net === 'other' || !fresh(D.read, today()) || rule(D, s.net, s.plan, s.to).fee === null;
    var keep = none && (s.fee !== null || s.net === 'other');
    if (keep) s.kept = s.fee === null ? '' : what; else { s.fee = null; s.kept = ''; }
    draw(keep);
  }
  function draw(keepFee) { steady(function () { put(keepFee); }); }
  function put(keepFee) {
    clearTimeout(waiting); waiting = 0;
    save();
    feeSays(keepFee ? readFee().says : '');
    var v = view(D, s, today());
    ['verdict', 'who', 'roamName', 'roam', 'roamSub', 'esimName', 'esim', 'esimSub', 'need', 'dated', 'live', 'liveSums', 'kept'].forEach(function (k) { $('rx-' + k).textContent = v[k]; });
    $('rx-kept').hidden = !v.kept;
    ['roam', 'esim'].forEach(function (k) { $('rx-' + k).style.setProperty('--n', v[k].length + (v[k].indexOf('–') > 0 ? 1.5 : 0)); });   // long sums shrink to fit a small phone
    $('rx-notes').innerHTML = v.notes; $('rx-next').innerHTML = v.next;
    if (!keepFee) $('rx-fee').value = v.o.fee === null ? '' : String(v.o.fee % 1 ? v.o.fee.toFixed(2) : v.o.fee);
    Array.prototype.forEach.call(doc.querySelectorAll('[data-use]'), function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-use') === s.use)); });
  }
  function setNet(id) {
    changed(true);
    s.net = id; s.plan = D.networks[id].plan; s.fee = null; s.kept = ''; fillPlans(); draw();
  }
  function fromHash() {
    var q = new URLSearchParams(root.location.hash.slice(1)), n = q.get('n'), d = +q.get('days'), f = q.get('fee');
    if (D.networks.hasOwnProperty(n)) { s.net = n; s.plan = D.networks[n].plan; changed(true); }
    if (D.networks[s.net].plans.some(function (p) { return p[0] === q.get('plan'); })) s.plan = q.get('plan');
    var to = q.get('to'); if (to && Array.prototype.some.call($('rx-to').options, function (o) { return o.value === to; })) { s.to = to; changed(); }
    if (Array.prototype.some.call($('rx-days').options, function (o) { return +o.value === d; })) { s.days = d; changed(); }
    if (RATE.hasOwnProperty(q.get('use'))) { s.use = q.get('use'); changed(); }
    if (f !== null && /^\d{1,3}(\.\d{1,2})?$/.test(f)) s.fee = +f;
  }
  function sync() { $('rx-to').value = s.to; $('rx-days').value = String(s.days); fillPlans(); draw(); if (s.fee !== null) $('rx-fee').value = String(s.fee); }

  s = copyState(START); fromHash();
  var names = { o2: ['o 2', 'giffgaff is not O2'], three: ['3'], ee: ['e e'], vodafone: ['voda', 'vodaphone'], other: ['other', 'giffgaff', 'sky', 'tesco', 'id mobile', 'voxi', 'smarty', 'lebara', 'lyca'] };
  picker = root.LTIPicker.mount($('rx-net'), {
    label: 'Your network', notSure: false, topTiles: ['o2', 'three', 'ee', 'vodafone', 'other'],
    items: Object.keys(D.networks).map(function (k) { return { id: k, name: k === 'other' ? 'Other' : D.networks[k].name, aliases: k === 'o2' ? [] : names[k] }; }),
    initial: { id: s.net },
    onPick: function (item, child, how) { if (item && how !== 'initial') setNet(item.id); }
  });
  sync();
  $('rx-to').addEventListener('change', function () { changed(); s.to = this.value; moved('country'); });
  $('rx-days').addEventListener('change', function () { changed(); s.days = +this.value; draw(); });
  $('rx-plan').addEventListener('change', function () { changed(true); s.plan = this.value; moved('plan'); });
  $('rx-fee').addEventListener('input', function () {
    var f = readFee();
    s.fee = f.fee; s.kept = ''; changed(true);
    if (f.half) hold(1200); else draw(true);
  });
  $('rx-fee').addEventListener('focusout', function () { if (waiting) hold(200); });   // a beat, so a button being tapped does not move first
  Array.prototype.forEach.call(doc.querySelectorAll('[data-use]'), function (b) { b.addEventListener('click', function () { changed(); s.use = b.getAttribute('data-use'); draw(); }); });
  $('rx-reset').addEventListener('click', function () {
    s = copyState(START); root.history.replaceState(null, '', root.location.pathname);
    picker.set(s.net, undefined, 'initial'); sync();
  });
  /* The short answer between the boxes sticks to the foot of the screen only while the main answer is out of view. */
  if (root.IntersectionObserver) new root.IntersectionObserver(function (seen) {
    $('rx-bar').classList.toggle('rx-stick', seen[seen.length - 1].intersectionRatio < .9);
  }, { threshold: [0, .9], rootMargin: '-' + Math.round((doc.querySelector('.lti-h') || $('rx-net')).getBoundingClientRect().height) + 'px 0px 0px 0px' }).observe($('rx-verdict'));
  /* The shell's shared Share button (sections.js) does the sharing; this only gives it a link that reopens this answer. */
  $('rx-share').addEventListener('click', function () {
    settle();
    this.setAttribute('data-share-url', 'https://lefttoit.com/roaming-or-esim/' + hash(true));
  });
})(typeof window !== 'undefined' ? window : this);
