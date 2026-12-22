/* Flight delay money checker (Left To It). Plain ES5, runs under script-src 'self'. Nothing typed leaves the page.
   Rules: UK261 (CAA delays page and CAA "which flights" table), EU261 (EU Your Europe page), read 13 Dec 2026.
   Must match owed() in build_flight.py. */
(function () {
  var A = {}, from = null, to = null, EX = false;
  function $(id) { return document.getElementById(id); }
  function km(a, b) {
    var r = Math.PI / 180, la1 = a.lat * r, la2 = b.lat * r, dl = (b.lat - a.lat) * r, dn = (b.lon - a.lon) * r;
    var h = Math.pow(Math.sin(dl / 2), 2) + Math.cos(la1) * Math.cos(la2) * Math.pow(Math.sin(dn / 2), 2);
    return 2 * 6371 * Math.asin(Math.sqrt(h));
  }
  function owed(dep, arr, airline, hours) {
    var d = km(dep, arr), a = dep.area, b = arr.area, out = [];
    var uk = a === 'UK' || (b === 'UK' && (airline === 'uk' || airline === 'eu')) || (b === 'EU' && a === 'X' && airline === 'uk');
    var eu = a === 'EU' || (b === 'EU' && airline === 'eu');
    if (hours >= 3 && uk) out.push({ law: 'UK law (UK261)', cur: '£', n: d <= 1500 ? 220 : d <= 3500 ? 350 : (hours >= 4 ? 520 : 260) });
    if (hours >= 3 && eu) { var intra = a === 'EU' && b === 'EU';
      out.push({ law: 'EU law (EU261)', cur: '€', n: d <= 1500 ? 250 : (d <= 3500 || intra) ? 400 : (hours >= 4 ? 600 : 300) }); }
    return { km: Math.round(d), uk: uk, eu: eu, owed: out };
  }
  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function letter(r, dep, arr) {
    var o = r.owed[0];
    return 'To the airline\'s claims team,\n\nFlight [flight number] from ' + dep.name + ' to ' + arr.name + ' on [date] landed more than 3 hours late. ' +
      'Booking reference: [reference]. Passengers: [names].\n\nUnder ' + o.law + ' I am owed ' + o.cur + o.n + ' for each passenger, as the flight is ' +
      fmt(r.km) + ' km. Please pay within 28 days, or tell me in writing what extraordinary circumstances you say caused the delay.\n\n[Your name]';
  }
  // The airlines' own claim pages, by the group picked (read 22 Dec 2026; BA's is linked from its delays page).
  var FORMS = {
    uk: [['British Airways', 'https://www.britishairways.com/travel/feedbackclaims/public/en_gb'], ['easyJet', 'https://www.easyjet.com/en/claim/eu261'], ['Virgin Atlantic', 'https://www.virginatlantic.com/en-GB/help/delays-and-cancellations']],
    eu: [['Ryanair', 'https://onlineform.ryanair.com/gb/en/eu-261']]
  };
  function forms(al) {
    var f = FORMS[al];
    if (!f) return 'use the "delay compensation" form on your airline\'s own site.';
    return f.map(function (x) { return '<a href="' + x[1] + '" rel="noopener">' + x[0] + '</a>'; }).join(' · ') + ' · others: the "delay compensation" form on its site.';
  }
  // "Send to them": each passenger can claim. Only for a flight the visitor picked, 3+ hours late, and not for a cause
  // that likely pays nothing. The link holds the two airports, airline group and delay: no names, dates or booking.
  function send(o, late, why, al) {
    if (EX || why === 'no') return '';
    var a = from.id.toUpperCase(), b = to.id.toUpperCase();
    var url = 'https://lefttoit.com/flight-delay/?from=' + a + '&to=' + b + '&airline=' + al + '&late=' + late;
    var text = a + ' to ' + b + ', landed 3+ hours late: ' + o.cur + o.n + ' each under ' + (o.cur === '£' ? 'UK' : 'EU') +
      ' law, unless the airline shows it wasn\'t at fault. Worth checking:';
    return '<p class="lti-sendline"><b>Flying with others? Each passenger can claim.</b><button type="button" class="lti-share lti-send" data-share-url="' +
      esc(url) + '" data-share-text="' + esc(text) + '"><span>Send to them</span></button></p>';
  }
  function step(t) { var s = $('fd-step'); if (s) s.textContent = t; }
  function show() {
    var out = $('fd-out'), late = +$('fd-late').value, why = $('fd-why').value, al = $('fd-airline').value;
    if (!from || !to) return;
    var r = owed(from, to, al, late), res = { from: from.id.toUpperCase(), to: to.id.toUpperCase(), airline: al, hours_late: late, km: r.km, uk261: r.uk, eu261: r.eu, owed_each: r.owed };
    $('results-json').textContent = JSON.stringify(res);
    step(from.id !== to.id && r.owed.length ? 'Claim free on the airline\'s own form. Your answer above says where.' : 'Nothing to claim on the flight picked above.');
    if (from.id === to.id) { out.innerHTML = '<p>Pick two different airports.</p>'; return; }
    if (!r.uk && !r.eu) { out.innerHTML = '<b class="big">Not covered</b><p>Neither UK nor EU law covers this flight with this airline (' + fmt(r.km) + ' km). Check the rules where you flew from.</p>'; return; }
    if (late < 3) { out.innerHTML = '<b class="big">£0</b><p>Under 3 hours late: no money, but the airline must give food and drink while you wait. ' + fmt(r.km) + ' km.</p>'; return; }
    var o = r.owed, main = o[0].cur + o[0].n + ' each';
    var both = o.length > 1 ? '<p>Both UK and EU law cover this flight: claim once, under one (' + o.map(function (x) { return x.cur + x.n; }).join(' or ') + ').</p>' : '';
    var warn = why === 'no' ? '<p><b>Likely £0 for this cause.</b> Weather, air traffic control and airport strikes count as extraordinary. Ask the airline to show it.</p>' : '';
    var prompt = 'Find my booking for my ' + from.name + ' to ' + to.name + ' flight in my email. Fill in this claim letter with the flight number, date, booking reference and names, find the airline\'s claim form, and show me before you send anything.';
    out.innerHTML = (EX ? '<p class="fd-ex">Example: London Gatwick to Malaga, landed 4 hours late, UK airline. UK261 rates (CAA). Change the flight to yours.</p>' : '') +
      '<b class="big">' + esc(main) + '</b><p>' + esc(o[0].law) + ', ' + fmt(r.km) + ' km. Per passenger with a ticket.</p>' + both + warn +
      '<p><b>Claim it free from the airline:</b> ' + forms(al) + '</p>' +
      send(o[0], late, why, al) +
      '<p>Or a claims firm does it: <a href="https://www.airhelp.com/en-gb/" rel="noopener">AirHelp</a>, <a href="https://www.flightright.co.uk/" rel="noopener">Flightright</a>. No win, no fee; they keep a share.</p>' +
      '<details><summary>Claim it: letter to copy</summary><div class="fd-letter" id="fd-letter">' + esc(letter(r, from, to)) + '</div>' +
      '<button type="button" class="fd-copy" data-copy="fd-letter">Copy letter</button>' +
      '<p>Or let your assistant do it. Copy this into Muse, Claude, ChatGPT or Gemini:</p><div class="fd-letter" id="fd-prompt">' + esc(prompt) + '</div>' +
      '<button type="button" class="fd-copy" data-copy="fd-prompt">Copy prompt</button></details>';
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('button.fd-copy'); if (!b) return;
    var t = $(b.getAttribute('data-copy')).textContent;
    if (navigator.clipboard) navigator.clipboard.writeText(t).then(function () { b.textContent = 'Copied'; });
  });
  function q(k) { var m = location.search.match(new RegExp('[?&]' + k + '=([^&]+)')); if (!m) return ''; try { return decodeURIComponent(m[1]); } catch (e) { return ''; } }
  var NONE = 'Airport not found. Try the city name or 3-letter code. Still missing? Claim on the airline\u2019s own delay form: it works out what you\u2019re owed.';
  function start(items) {
    items.forEach(function (i) { A[i.id] = i; });
    var lt = parseFloat(q('late')); if (lt) $('fd-late').value = lt >= 4 ? '4' : lt >= 3 ? '3' : '2';
    var al = q('airline'); if (/^(uk|eu|other)$/.test(al)) $('fd-airline').value = al;
    var f0 = q('from').toLowerCase(), t0 = q('to').toLowerCase();
    // B10: no flight in the link, so open on an example: London Gatwick to Malaga, 4 hours late, UK airline (13 Dec 2026)
    if (!f0 && !t0) { EX = true; f0 = 'lgw'; t0 = 'agp'; if (!q('late')) $('fd-late').value = '4'; }
    LTIPicker.mount($('fd-from'), { items: items, label: 'Flying from', notFound: NONE, topTiles: ['lhr', 'lgw', 'man', 'stn', 'bhx', 'edi'], notSure: false,
      initial: A[f0] ? { id: f0 } : undefined, onPick: function (it, c, how) { from = it || null; if (how !== 'initial') EX = false; show(); } });
    LTIPicker.mount($('fd-to'), { items: items, label: 'Flying to', notFound: NONE, topTiles: ['agp', 'pmi', 'tfs', 'alc', 'fao', 'dub'], notSure: false,
      initial: A[t0] ? { id: t0 } : undefined, onPick: function (it, c, how) { to = it || null; if (how !== 'initial') EX = false; show(); } });
    if (A[f0]) from = A[f0]; if (A[t0]) to = A[t0];
    ['fd-late', 'fd-why', 'fd-airline'].forEach(function (id) { $(id).addEventListener('change', function () { EX = false; show(); }); });
    show();
  }
  function go() {
    var x = new XMLHttpRequest(); x.open('GET', '/flight-delay/airports.json');
    x.onload = function () { try { start(JSON.parse(x.responseText).items); } catch (e) {} }; x.send();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
