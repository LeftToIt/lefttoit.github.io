/* Left To It travel eSIM finder (lefttoit.com/phone/travel-esim/). Plain browser JS, CSP-safe (script-src 'self'), no network
   calls except the map file from our own site. Data: the JSON in <script id="travel-data">. Settings live after the #:
   to=spain&days=7&use=normal (to also takes a two-letter country code, e.g. to=pe). Nothing you pick leaves the page.
   Step 1: where (spinning globe, search, regions). Step 2: how long and how much data. Then the answer and the top 3. */
(function () {
  var el = document.getElementById('travel-data'); if (!el) return;
  var D = JSON.parse(el.textContent), UNL = 9999, W = D.world;
  // Without real places to pick, stop here: the finder is never marked .on, so travel.css shows the plain message (28 Dec 2026).
  function full(list, keys) { return Array.isArray(list) && list.length > 0 && list.every(function (x) { return !!x && keys.every(function (k) { return !!x[k]; }); }); }
  if (!full(D.countries, ['id', 'name', 'plans']) || !W || !full(W.countries, ['c', 'n', 'r']) || !full(W.regions, ['r', 'll'])) throw new Error('travel data is incomplete');
  var RATE = { light: 0.3, normal: 0.75, heavy: 1.5 };          // GB a day
  var USE = { light: 1, normal: 1, heavy: 1, unlimited: 1 };
  function has(o,k){return Object.prototype.hasOwnProperty.call(o,k);}
  function validDays(v){return typeof v==='number'&&Number.isInteger(v)&&v>=1&&v<=90;}
  function londonDay(){return new Date().toLocaleDateString('en-GB',{timeZone:'Europe/London'}).split('/').reverse().join('-');}
  function validStamp(v){if(typeof v!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(v))return false;var d=new Date(v+'T00:00:00Z');return Number.isFinite(d.getTime())&&d.toISOString().slice(0,10)===v;}
  function checkThrough(v){return new Date(Date.parse(v+'T00:00:00Z')+7*86400000).toISOString().slice(0,10);}
  function freshState(){return {to:null,days:7,use:'normal',gb:10,manual:false};}
  var AWIN = 'https://www.awin1.com/cread.php?awinmid=107814&awinaffid=3185726&ued=';
  var MQ = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)'), REDUCED = !!MQ && MQ.matches;
  if (MQ && MQ.addEventListener) MQ.addEventListener('change', function () { REDUCED = MQ.matches; });   // a change while the page is open counts too
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function gbp(n) { return '£' + (Math.round(n * 100) % 100 ? n.toFixed(2) : String(Math.round(n))); }
  function gbText(g) { return g >= UNL ? 'Unlimited' : (g % 1 ? String(g) : g) + 'GB'; }
  function ukDate(iso) { var p = String(iso).split('-'); return p.length === 3 ? (+p[2]) + ' ' + ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+p[1] - 1] + ' ' + p[0] : String(iso); }
  var GBS = [1, 3, 5, 10, 15, 20, 30, 50, 9999];   // slider stops; the last is Unlimited
  function snap(gb) { for (var i = 0; i < GBS.length; i++) if (GBS[i] >= gb) return GBS[i]; return GBS[GBS.length - 1]; }
  function band(gb, days) { return gb >= UNL ? 'unlimited' : gb <= need('light', days) ? 'light' : gb <= need('normal', days) ? 'normal' : 'heavy'; }
  function need(use, days) { if (typeof use === 'number') return use; return use === 'unlimited' ? UNL : Math.max(1, Math.ceil(RATE[use] * days)); }
  function byId(id) { for (var i = 0; i < D.countries.length; i++) if (D.countries[i].id === id) return D.countries[i]; return null; }
  // our paid link, only ever to a page on simbye.com; anything else gets no paid link, so the plain one is used
  function paidLink(prov, plain) {
    if (prov !== 'Simbye' || !/^https:\/\/(?:www\.)?simbye\.com(?:[\/?#]|$)/.test(String(plain))) return null;   // read as written: no sign-in part and no port, not even :443
    try { var u = new URL(plain); return u.protocol === 'https:' && !u.port && !u.username && !u.password && (u.hostname === 'simbye.com' || u.hostname === 'www.simbye.com') ? AWIN + encodeURIComponent(u.href) : null; } catch (e) { return null; }
  }
  function flag(cc) { return cc && cc.length === 2 ? String.fromCodePoint(0x1F1E6 + cc.charCodeAt(0) - 65, 0x1F1E6 + cc.charCodeAt(1) - 65) : ''; }
  function current(c, prov) {
    var stamp = c.provider_checked ? c.provider_checked[prov] : c.checked;
    var day = Date.parse(stamp + 'T00:00:00Z');
    if (!Number.isFinite(day) || new Date(day).toISOString().slice(0,10) !== stamp) return false;
    var today = new Date().toLocaleDateString('en-GB', {timeZone:'Europe/London'}).split('/').reverse().join('-');
    var age = (Date.parse(today) - day) / 86400000;
    return age >= 0 && age <= 7;
  }
  function ownCode(prov) {               // a firm's own new-customer code, only between its dates (London time)
    var o = (D.own_codes || {})[prov], today = new Date().toLocaleDateString('en-GB', {timeZone:'Europe/London'}).split('/').reverse().join('-');
    return o && o.from <= today && today <= o.until ? o : null;
  }
  function codeOffer(prov, price) {      // the cheaper first-order code, whoever it pays; the same rule for every provider
    var off = (D.code_off || {})[prov], o = ownCode(prov), b = null;
    if (off) b = { price: Math.max(0, price - off), text: gbp(Math.max(0, price - off)), own: null };
    if (o) {
      var half = price * o.pct / 100, cost = price - Math.min(half, o.cap);
      if (!b || cost <= b.price) b = { price: cost, text: half <= o.cap ? gbp(Math.round(cost * 100) / 100) : 'Up to ' + o.cap_text + ' off', own: o };
    }
    return b;
  }
  function rank(c, days, use) {          // cheapest plan per provider that lasts the trip and has enough data
    var n = need(use, days), out = [];
    Object.keys(c.plans).forEach(function (prov) {
      if (!current(c, prov)) return;
      var best = null;
      c.plans[prov].forEach(function (p) {
        if (p.days < days || !(p.price > 0)) return;
        if (use === 'unlimited' ? p.gb < UNL : p.gb < n) return;
        if (!best || p.price < best.price || (p.price === best.price && p.gb > best.gb)) best = p;
      });
      if (!best) return;
      var plain = best.url || c.links[prov], paid = paidLink(prov, plain);
      out.push({ checked: (c.provider_checked || {})[prov] || c.checked || D.checked, prov: prov, p: best, url: plain, plain: plain, paid: paid, ad: !!paid, code: D.codes[prov] || null, first: codeOffer(prov, best.price) });
    });
    return out.sort(function (a, b) { return a.p.price - b.p.price; });
  }
  // every place: country code -> {c, n, r, ll, a, p}; plus the two plans that cover many countries
  var BYCC = Object.create(null), BYNUM = Object.create(null); W.countries.forEach(function (w) { BYCC[w.c] = w; if (w.id) BYNUM[w.id] = w; });
  // places the map's data has no middle point for, so the globe can still go to them
  var MORE = { BQ: [-68.27, 12.18], CX: [105.63, -10.49], CC: [96.87, -12.17], GF: [-53.1, 4], GI: [-5.35, 36.14], GP: [-61.5, 16.2], XK: [20.9, 42.58], MQ: [-61.02, 14.65], YT: [45.15, -12.82], RE: [55.53, -21.12], SJ: [17, 78.5], TK: [-171.8, -9.2], TV: [179.2, -8.52] };
  for (var mc in MORE) if (BYCC[mc] && !BYCC[mc].ll) BYCC[mc].ll = MORE[mc];
  var OURS = Object.create(null); W.countries.forEach(function (w) { if (w.p) OURS[w.p] = w; });
  var MULTI = { europe: { c: '', n: 'Europe (several countries)', p: 'europe', r: 'Europe' }, world: { c: '', n: 'Worldwide (several regions)', p: 'world', r: '' } };
  function place(key) {                  // an id after the # (spain, pe, europe) -> a place
    if (!key) return null; key = String(key).toLowerCase();
    if (has(MULTI,key) && byId(key)) return MULTI[key];
    if (OURS[key]) return OURS[key];
    return BYCC[key.toUpperCase()] || null;
  }
  function planFor(w) {                  // our priced data for a place, or the regional plan that may cover it
    if (w.p && byId(w.p)) return { c: byId(w.p), wide: false };
    var c = byId(w.r === 'Europe' ? 'europe' : 'world');
    return c ? { c: c, wide: true } : null;
  }
  function keyOf(w) { return w.p || w.c.toLowerCase(); }
  window.LTITravel = { data: D, rank: rank, need: need, byId: byId, place: place };

  var root = document.querySelector('.tw'); if (!root) return;
  // On another page (Phone) the address belongs to that page's own tool: never read or change it here.
  var GUEST = root.hasAttribute('data-guest'), addr = !GUEST && history.replaceState;
  var s = freshState(), all = false;
  var slider = root.querySelector('#tgb'), sval = root.querySelector('.tgbv');
  function tileGb() { s.gb = snap(need(s.use, s.days)); }
  function paintSlider() {
    if (!slider) return; var i = GBS.indexOf(s.gb); if (i < 0) i = GBS.indexOf(snap(s.gb));
    slider.value = i; var t = gbText(s.gb); sval.textContent = t; slider.setAttribute('aria-valuetext', t === 'Unlimited' ? 'Unlimited data' : t + ' for the trip');
    var lf = root.querySelector('.tgbl'); if (lf) lf.classList.toggle('tup', i === GBS.length - 1);   // Unlimited: Lefty cheers
    slider.style.setProperty('--p', (i / (GBS.length - 1) * 100) + '%');
  }
  var out = root.querySelector('.tout'), ans = document.querySelector('.answer.tans') || document.createElement('p'), picked = root.querySelector('.tpicked');
  var custom = root.querySelector('.tcustom input');
  var chooserText='Choose a destination, then days and data to see recently checked plans.';

  var exampleMode=false;
  function showExample(){
    var country=byId('spain'),rows=country?rank(country,7,10):[],b=rows[0];
    var msg='Example: Spain, 7 days, at least 10GB. '+(b?'<b>'+esc(b.prov)+' '+esc(gbText(b.p.gb))+', '+b.p.days+'-day plan, '+gbp(b.p.price)+'</b> before codes. Checked on the provider’s site '+esc(ukDate(b.checked))+'; check window through '+esc(ukDate(checkThrough(b.checked)))+'. Historical checked price, not a live quote.':'No recent matching checked price; prices withheld.')+' Pick your own destination to compare.';
    if(ans)ans.innerHTML=msg;if(out)out.innerHTML='<p>'+msg+'</p>';exampleMode=true;
  }
  var cur = null, receipt=null;   // the active comparison and optional historical receipt metadata
  function shareBtn(r) {
    if (!cur) return '';
    var t = cur.name + ' eSIM: ' + r.prov + ' ' + gbText(r.p.gb) + ', ' + r.p.days + ' days, ' + gbp(r.p.price) +
      (r.first && r.first.own ? '. ' + r.prov + '’s own code ' + r.first.own.code + ' takes ' + r.first.own.pct + '% off a first order, up to ' + r.first.own.cap_text + ', by ' + r.first.own.until_text + ' while it lasts' : r.code ? '. Left To It’s code ' + r.code + ' takes £2.50 off a first Airalo eSIM (we get Airalo credit too)' : '') + '. Checked '+ukDate(r.checked)+'; verify price and coverage before buying. Found on Left To It:';
    var q = 'days=' + s.days + '&use=' + s.use + (s.manual ? '&gb=' + (s.gb >= UNL ? 'unl' : s.gb) : '');
    var u = 'https://lefttoit.com/phone/travel-esim/' + (cur.page ? cur.page + '/#' + q : '#to=' + cur.key + '&' + q);
    return '<button type="button" class="lti-share" data-share-url="' + esc(u) + '" data-share-text="' + esc(t) + '" aria-label="Share this ' + esc(r.prov) + ' plan"><span>Share</span></button>';
  }
  function go(r) {   // one row of actions: Go, Share, and one quiet "Ad" only where the link is paid (the same widths on every row)
    var a = !r.ad ? '<a class="btn" href="' + esc(r.url) + '" rel="noopener noreferrer" target="_blank">Go to ' + esc(r.prov) + '</a>'
      : '<a class="btn ad" href="' + esc(r.paid) + '" rel="sponsored noopener" target="_blank" data-lti-name="' + esc(r.prov) + '" data-lti-plain="' + esc(r.plain) + '">Go to ' + esc(r.prov) + '</a>';
    return '<span class="tacts">' + a + shareBtn(r) + (r.ad ? '<span class="adq">Ad</span>' : '<span class="adslot" aria-hidden="true"></span>') + '</span>';
  }
  function tcode(rows) {   // the plain Simbye address beside its paid buttons; the Airalo code only when Airalo is listed (Gemini 13 Dec 04#3)
    var sim = null, air = false; rows.forEach(function (r) { if (r.prov === 'Simbye' && r.ad && !sim) sim = r; if (r.prov === 'Airalo') air = true; });
    var o = air ? ownCode('Airalo') : null;
    var b = (sim ? 'Simbye buttons pay us. <a href="' + esc(sim.plain) + '" rel="noopener noreferrer" target="_blank">Or go to Simbye directly</a>. ' : '') +
      (o ? '<b>' + esc(o.code) + '</b> is Airalo’s own code: ' + o.pct + '% off a new customer’s first order, up to ' + esc(o.cap_text) + '. It ends on ' + esc(o.until_text) + ', or sooner once ' + esc(o.limit_text) + ' new customers have bought. It pays us nothing and can’t be used with ours. If it’s refused, use ours. ' : '') +
      (air ? 'Our Airalo code <b>' + esc(D.codes.Airalo) + '</b> takes £2.50 off your first eSIM; we get Airalo credit too.' : '');
    return '<p class="tcode">' + (b ? '<span class="adq">Ad</span> ' + b : '') + '</p>';
  }
  function codeNote(rows) {   // one honest line when a first-order code beats the lowest list price; the order never changes
    var b = null; rows.forEach(function (r) { if (r.first && (!b || r.first.price < b.first.price)) b = r; });
    return b && b.first.price < rows[0].p.price ? ' First ' + b.prov + ' order? ' + b.first.text + ' with ' + (b.first.own ? 'its code ' + b.first.own.code + ', by ' + b.first.own.until_text + ' while it lasts' : 'our code') + '.' : '';
  }
  function row(r, i) {
    return '<li class="trow' + (i === 0 ? ' top1' : '') + '"><div><b class="tprov">' + esc(r.prov) + '</b> <span class="tdata">' + esc(gbText(r.p.gb)) + ', ' + r.p.days + ' days · checked ' + esc(ukDate(r.checked)) + ' · check window through '+esc(ukDate(checkThrough(r.checked)))+'</span>' +
      (r.first ? '<small class="tfirst"><b>' + esc(r.first.text) + ' with ' + (r.first.own ? 'code ' + esc(r.first.own.code) : 'our code') + '</b>, first order' + (r.first.own ? ', while it lasts' : '') + '</small>' : '') + '</div>' +
      '<span class="tp">' + gbp(r.p.price) + '</span>' + go(r) + '</li>';
  }
  function update(keepHash) {
    var w = place(s.to); if(!w||w.c==='GB')return;
    if(!validDays(s.days)){invalidateDuration();return;}

    root.querySelectorAll('[data-set]').forEach(function (b) { b.setAttribute('aria-pressed', String(String(s[b.getAttribute('data-set')]) === b.getAttribute('data-val'))); });
    if (!s.manual) tileGb(); else s.use = band(s.gb, s.days);
    root.querySelectorAll('[data-set=use]').forEach(function (b) { b.setAttribute('aria-pressed', String(s.use === b.getAttribute('data-val'))); });
    paintSlider();
    var pl = planFor(w), rows = pl ? rank(pl.c, s.days, s.gb) : [], n = s.gb;
    var nm = w.c ? w.n : w.n.replace(/ \(.*\)$/, '');
    cur = { rows: rows, name: nm, key: keyOf(w), page: pl && !pl.wide ? pl.c.id : null };
    var note = '<p class="twide">' + (pl&&!w.c?esc(nm)+' plan. Check coverage of each country.':pl && pl.wide ? (pl.c.id === 'europe' ? 'Europe' : 'Worldwide') + ' plan. Check ' + 'it covers ' + esc(nm) + '.' : esc(nm) + ' plans, from ' + Object.keys((pl && pl.c.plans) || {}).length + ' providers.') + '</p>';
    picked.innerHTML = '<span class="tflag" aria-hidden="true">' + flag(w.c) + '</span><b class="tname' + (w.n.length > 13 ? ' tlong' : '') + '">' + esc(w.n) + '</b><button type="button" class="tchange">Change</button>';
    var partial = pl && (pl.c.withheld || Object.keys(pl.c.plans).some(function(p){ return !current(pl.c,p); }));
    if (partial) note += '<p class="twide">Older prices are hidden. Only checks from the last seven days are shown.</p>';
    if(pl){var checkedCount=Object.keys(pl.c.plans||{}).filter(function(p){return current(pl.c,p)}).length;note+='<p class="hint">Recent prices from '+checkedCount+' of the 3 providers we check, not the whole market. Confirm the current price and coverage directly.</p>';}

    if (!rows.length && partial) {
      ans.textContent = 'No recent matching price for ' + nm + '.';
      out.innerHTML = note + '<p>Check the provider directly before buying.</p>';
    } else if (!rows.length) {
      ans.innerHTML = 'No plan we check fits ' + esc(nm) + ', ' + s.days + ' days.';
      var alt = s.use === 'unlimited' ? 'heavy' : s.use === 'heavy' ? 'normal' : s.use === 'normal' ? 'light' : null;   // step down, never up (Gemini 13 Dec 04#15)
      out.innerHTML = note + '<p class="hint">Nothing fits that much data for ' + s.days + ' days.</p><ol class="tlist"><li class="trow tnone"><div>' + (alt === 'heavy' ? 'Unlimited isn’t sold here' : alt ? 'Try less data' : 'Try a shorter trip') + '</div><span class="tp"></span>' + (alt ? '<a class="btn" href="#to=' + esc(keyOf(w)) + '&days=' + s.days + '&use=' + alt + '">Try ' + alt + '</a>' : '<a class="btn" href="#to=' + esc(keyOf(w)) + '&days=7&use=light">Try 7 days</a>') + '</li></ol>' +
        tcode([]) + '<button type="button" class="showall tghost" tabindex="-1" aria-hidden="true">Show all</button>';
    } else {
      var b = rows[0];
      ans.innerHTML = 'Lowest checked price for ' + esc(nm) + ', ' + s.days + ' days: <b>' + esc(b.prov) + ' ' + esc(gbText(b.p.gb)) + ' ' + gbp(b.p.price) + '</b>' + (codeNote(rows) ? '.' : '') + esc(codeNote(rows));
      var lim = all ? rows.length : 3;
      out.innerHTML = note +
        '<p class="hint">' + (s.gb >= UNL ? 'Unlimited data' : n + 'GB or more') + ', ' + s.days + '+ days. Cheapest first.</p>' +
        '<ol class="tlist">' + rows.slice(0, lim).map(row).join('') + '</ol>' +
        tcode(rows.slice(0, lim)) +
        (rows.length > 3 ? '<button type="button" class="showall">' + (all ? 'Show top 3' : 'Show all ' + rows.length) + '</button>' : '<button type="button" class="showall tghost" tabindex="-1" aria-hidden="true">Show all</button>');
    }
    if(receipt&&(receipt.asof!==D.checked||(receipt.price&&(!cur.rows.length||+receipt.price!==Math.round(cur.rows[0].p.price*100))))){
      var notice=document.createElement('p');notice.textContent='Check the latest price below. Offers may have changed since your comparison.';out.prepend(notice);
    }
    if (!keepHash && addr) history.replaceState(null, '', '#to=' + keyOf(w) + '&days=' + s.days + '&use=' + s.use + (s.manual ? '&gb=' + (s.gb >= UNL ? 'unl' : s.gb) : ''));
  }
  if (slider) slider.addEventListener('input', function () { if(!s.to||!GBS[+slider.value])return;receipt=null;s.gb = GBS[+slider.value]; s.manual = true; all = false; update(); react(0, true); });
  // Phones: slide the page so this part sits just under the sticky header, or in the middle of the space below it.
  function bring(el, middle) {
    var box = el.getBoundingClientRect(), head = 0, gap = 12;
    document.querySelectorAll('header').forEach(function (h) { var p = getComputedStyle(h).position; if (p === 'sticky' || p === 'fixed') head = Math.max(head, h.getBoundingClientRect().bottom); });
    if (middle) gap = Math.max(8, (innerHeight - head - box.height) / 2);
    if (innerWidth < 860) window.scrollTo({ top: Math.max(0, scrollY + box.top - head - gap), behavior: REDUCED ? 'auto' : 'smooth' });
  }
  // Lefty and Lee cheer and hop at every choice. A held slider keeps them going instead of starting over.
  var reactT = 0;
  function react(ms, held) {
    if (!(held && root.classList.contains('tcheer'))) { root.classList.remove('tcheer'); void root.offsetWidth; root.classList.add('tcheer'); }
    clearTimeout(reactT); reactT = setTimeout(function () { root.classList.remove('tcheer'); }, ms || 1500);
  }
  function choose(w, how) {               // a place was picked: move to step 2
    if(!w){clearState('Choose a supported destination.',false);return;}
    if(w.c==='GB'){clearState('You’re home: no travel eSIM needed. Going somewhere else?',false);react();showList('<p class="thome">You’re home: no eSIM needed. Going somewhere else?</p>');if(globe&&how!=='load'){globe.select('GB');globe.country(w);bring(svg.parentNode,true);}return;}
    if(!validDays(s.days))s.days=7;if(how!=='load'&&how!=='hash')receipt=null;
    exampleMode=false;s.to = keyOf(w); all = false;
    root.classList.add('picked'); picked.hidden = false;
    if (globe && w.ll) { globe.select(w.c); globe.country(w, how === 'load'); } else if (globe) { globe.select(null); globe.out(); }
    update();
    if (how !== 'load') { react(); var f = root.querySelector('.ts2'); f.classList.remove('tin'); void f.offsetWidth; f.classList.add('tin'); if (innerWidth < 860) bring(root.classList.contains('noglobe') || !svg ? picked : svg.parentNode); else f.querySelector('legend').scrollIntoView({ block: 'nearest', behavior: REDUCED ? 'auto' : 'smooth' }); }
  }
  function clearState(message,focus,clearHash){
    exampleMode=false;s=freshState();cur=null;receipt=null;all=false;root.classList.remove('picked');picked.hidden=true;picked.innerHTML='';
    if(ans)ans.innerHTML=esc(message||chooserText);
    if(out)out.innerHTML='<p>'+esc(message||chooserText)+'</p>';
    if(custom)custom.value='';paintSlider();
    root.querySelectorAll('[data-set]').forEach(function(b){b.setAttribute('aria-pressed',String(String(s[b.getAttribute('data-set')])===b.getAttribute('data-val')));});
    var q=root.querySelector('#tq');if(q){q.value='';if(focus)q.focus();}
    if(globe){globe.select(null);globe.out();}if(clearHash!==false&&addr)history.replaceState(null,'',location.pathname);
  }
  function back(){clearState(chooserText,true);react();}
  function invalidateDuration(){cur=null;receipt=null;all=false;s.days=null;ans.innerHTML='Enter a whole number of days from 1 to 90.';out.innerHTML='<p>Correct the trip length to see matching plans.</p>';if(addr)history.replaceState(null,'',location.pathname);}


  root.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target : null; if (!t) return;
    var b = t.closest('[data-set]');
    if (b) { if(!s.to)return;var k = b.getAttribute('data-set'), v = b.getAttribute('data-val');if(k==='days'&&!validDays(+v)||k==='use'&&!has(USE,v))return;receipt=null;s[k] = k === 'days' ? +v : v; if (k === 'use') s.manual = false; if (k === 'days' && custom) custom.value = ''; all = false; update(); react(); return; }
    if (t.closest('.tchange')) { back(); return; }
    if (t.closest('.trs')) {root.querySelectorAll('.treg').forEach(function(x){x.setAttribute('aria-pressed','false');});showList('');if(globe)globe.world();clearState(chooserText,true);react();return;}
    if (t.closest('.showall')) { all = !all; update(); return; }
    var r = t.closest('.treg'); if (r) { region(r.getAttribute('data-reg'), r); return; }
    var c = t.closest('button[data-cc]'); if (c) { var k2 = c.getAttribute('data-cc'); choose((has(MULTI,k2)?MULTI[k2]:BYCC[k2]), 'list'); }
  });
  if(custom)custom.addEventListener('input',function(){if(!s.to)return;var raw=String(custom.value).trim(),v=+raw;if(!/^[0-9]+$/.test(raw)||!validDays(v)){invalidateDuration();return;}receipt=null;s.days=v;all=false;update();react();});
  var sel = root.querySelector('select[name=to]');
  if (sel) sel.addEventListener('change', function () { choose(place(sel.value), 'list'); });

  // ---------- regions: fly the globe there and list its places ----------
  var listc = root.querySelector('.tlistc');
  function showList(h) { listc.innerHTML = h; listc.hidden = !h; }
  function chip(w) { return '<button type="button" class="tcty' + (w.p ? ' priced' : '') + '" data-cc="' + esc(w.c) + '"><span aria-hidden="true">' + flag(w.c) + '</span>' + esc(w.n) + '</button>'; }
  function region(name, btn) {
    root.querySelectorAll('.treg').forEach(function (x) { x.setAttribute('aria-pressed', String(x === btn)); });
    if (name === 'Worldwide') { choose(MULTI.world, 'list'); return; }
    var R = null; W.regions.forEach(function (x) { if (x.r === name) R = x; });
    var list = W.countries.filter(function (w) { return w.r === name; });
    var top = list.filter(function (w) { return w.p; }), rest = list.filter(function (w) { return !w.p; });
    var multi = name === 'Europe' ? '<button type="button" class="tcty multi" data-cc="europe">Several countries: one Europe plan</button>' : '<button type="button" class="tcty multi" data-cc="world">Several countries: one worldwide plan</button>';
    showList('<p class="tlh">' + esc(name) + '</p><div class="tcts">' + multi + top.map(chip).join('') +
      (rest.length ? '<details class="tmore"><summary>' + rest.length + ' more places</summary><div class="tcts">' + rest.map(chip).join('') + '</div></details>' : '') + '</div>');
    if (globe) { if (globe.flyRegion) globe.flyRegion(name); else { globe.region(name); if (R) globe.fly(R.ll, 800); } }
  }

  // ---------- search: the shared picker's matching (aliases, typos), shown as a combobox ----------
  var q = root.querySelector('#tq'), lb = root.querySelector('#tqlist'), act = -1, hits = [];
  var ITEMS = W.countries.map(function (w) { return { id: w.c, name: w.n, aliases: w.a, w: w }; })
    .concat([{ id: 'europe', name: 'Europe (several countries)', aliases: ['europe', 'eu', 'interrail', 'european'], w: MULTI.europe },
             { id: 'world', name: 'Worldwide (several regions)', aliases: ['worldwide', 'world', 'global', 'round the world', 'travelling', 'backpacking'], w: MULTI.world }]);
  function match(text, n) { return window.LTIPicker ? LTIPicker.match(ITEMS, text, n) : ITEMS.filter(function (i) { return i.name.toLowerCase().indexOf(String(text).toLowerCase()) === 0; }).slice(0, n); }
  // Closest place for a slip the shared matcher misses, such as two letters swapped ("spian").
  function near(text) {
    var norm = function (t) { return String(t).toLowerCase().replace(/[^a-z0-9]/g, ''); }, a = norm(text), best = null, bd = a.length >= 6 ? 3 : 2;
    if (a.length < 3) return null;
    ITEMS.forEach(function (it) {
      [it.name].concat(it.aliases || []).map(norm).forEach(function (b) {
        if (b.length < 3 || Math.abs(a.length - b.length) >= bd) return;
        var d = [], i, j;
        for (i = 0; i <= a.length; i++) { d[i] = [i]; for (j = 1; j <= b.length; j++) {
          d[i][j] = i ? Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)) : j;
          if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
        } }
        if (d[a.length][b.length] < bd) { bd = d[a.length][b.length]; best = it; }
      });
    });
    return best;
  }
  var none = '';
  function paint() {
    lb.innerHTML = (none ? '<li class="tqnone" role="presentation">' + esc(none) + '</li>' : '') + hits.map(function (it, i) {
      var w = it.w, tag = w.c === 'GB' ? 'home' : w.p ? 'priced' : (w.r === 'Europe' ? 'Europe plan' : 'worldwide plan');
      return '<li role="option" id="tqo' + i + '" aria-selected="' + (i === act) + '" data-i="' + i + '"><span aria-hidden="true">' + flag(w.c) + '</span>' + esc(it.name) + '<small>' + tag + '</small></li>';
    }).join('');
    lb.hidden = !hits.length && !none; q.setAttribute('aria-expanded', String(!!hits.length));
    if (act >= 0) q.setAttribute('aria-activedescendant', 'tqo' + act); else q.removeAttribute('aria-activedescendant');
  }
  if (q && window.matchMedia && matchMedia('(max-width:359px)').matches) q.placeholder = 'Country or city';
  if (q) {
    q.addEventListener('input', function () { hits = match(q.value, 6); none = '';
      var typed = q.value.trim();
      if (typed && !hits.length) { var c = near(typed); if (c) hits = [c]; none = 'No match for “' + typed + '”.' + (c ? ' Did you mean:' : ' Check the spelling, or pick a region.'); }
      act = hits.length ? 0 : -1; paint(); if (globe && hits[0] && hits[0].w.ll) globe.peek(hits[0].w); });
    q.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown' && hits.length) { act = (act + 1) % hits.length; paint(); e.preventDefault(); }
      else if (e.key === 'ArrowUp' && hits.length) { act = (act - 1 + hits.length) % hits.length; paint(); e.preventDefault(); }
      else if (e.key === 'Enter' && hits[act]) { var w = hits[act].w; hits = []; paint(); q.value = w.n; choose(w, 'search'); e.preventDefault(); }
      else if (e.key === 'Escape') { hits = []; none = ''; paint(); }
    });
    lb.addEventListener('mousedown', function (e) { var li = e.target.closest('li[data-i]'); if (!li) return; e.preventDefault(); var w = hits[+li.getAttribute('data-i')].w; hits = []; paint(); q.value = w.n; choose(w, 'search'); });
    q.addEventListener('blur', function () { setTimeout(function () { hits = []; none = ''; paint(); }, 150); });
  }

  // ---------- the globe: d3-geo orthographic, world-atlas 110m, drawn as SVG; drag, keys, tap ----------
  var globe = null, svg = root.querySelector('.tglobe svg');
  function makeGlobe(topo) {
    // Zoom (pinch, wheel, ctrl+wheel trackpad pinch, + / - buttons), hover or tap for a name and price, tap a country to zoom
    // right in on it, names that appear as you get close. Everything is drawn once per animation frame at most.
    var NS = 'http://www.w3.org/2000/svg', R = 196, rot = [-4, -38], vel = [0, 0], idle = true, raf = 0, selected = null, hot = null, z = 1, ZMIN = 1, ZMAX = 90;
    function tilt(v, zz) { var m = (zz || z) > 2 ? 84 : 62; return Math.max(-m, Math.min(m, v)); }   // close up, the far north and south can sit in the middle too
    var proj = d3.geoOrthographic().scale(R).translate([200, 200]).clipAngle(90).precision(0.6), path = d3.geoPath(proj);
    var feats = topojson.feature(topo, topo.objects.countries).features;
    function mk(tag, attrs, parent) { var e = document.createElementNS(NS, tag); for (var k in attrs) e.setAttribute(k, attrs[k]); (parent || svg).appendChild(e); return e; }
    svg.innerHTML = '';
    var sea = mk('circle', { cx: 200, cy: 200, r: 200, fill: '#2E2B38' });
    var grat = mk('path', { class: 'tgrat' }), coast = mk('path', { class: 'tcoast' }), gland = mk('g', {}), gdots = mk('g', {}), gfly = mk('g', { class: 'tfly', 'pointer-events': 'none', 'aria-hidden': 'true' }), glab = mk('g', { class: 'tlabs', 'pointer-events': 'none', 'aria-hidden': 'true' });
    // the ball's shade, ink outline and glint stay still while the world turns under them
    mk('path', { d: 'M0 0H400V400H0ZM-14 180a196 196 0 1 0 392 0a196 196 0 1 0 -392 0Z', class: 'tshade', 'fill-rule': 'evenodd', 'pointer-events': 'none' });
    mk('circle', { cx: 200, cy: 200, r: 197.5, class: 'trim', 'pointer-events': 'none' });
    var glint = mk('path', { d: 'M34 153A172 172 0 0 1 87 70M106 56l3 -2', class: 'tglint', 'pointer-events': 'none' });
    var gratData = d3.geoGraticule10();
    function whose(f) { return BYNUM[f.id] || (f.properties && f.properties.name === 'Kosovo' ? BYCC.XK : null); }
    // how far a shape reaches from its middle, so whatever is out of sight can be skipped when zoomed in
    function reach(f, c) { var m = 0, i = d3.geoRotation([-c[0], -c[1]]); (f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates).forEach(function (p) { p[0].forEach(function (q2) { var u = i(q2), v = Math.cos(u[0] * Math.PI / 180) * Math.cos(u[1] * Math.PI / 180); if (1 - v > m) m = 1 - v; }); }); return Math.acos(Math.max(-1, 1 - m)); }
    var shapes = feats.map(function (f) {
      var w = whose(f), e = mk('path', { class: 'tc' + (w && w.p ? ' priced' : '') + (w ? '' : ' none') }, gland);
      if (w) { e.setAttribute('data-cc', w.c); var t = mk('title', {}, e); t.textContent = w.n; }
      // from far off, tiny islands clot into a black scribble: leave them out until the visitor zooms in
      var far = f; if (f.geometry.type === 'MultiPolygon') { var ps = f.geometry.coordinates.map(function (p) { return { p: p, a: d3.geoArea({ type: 'Polygon', coordinates: p }) }; }).sort(function (x, y) { return y.a - x.a; }); far = { type: 'MultiPolygon', coordinates: ps.filter(function (x, j) { return !j || x.a > .0011; }).map(function (x) { return x.p; }) }; }
      var mid = w && w.ll ? w.ll : d3.geoCentroid(f);
      return { f: f, far: far, e: e, w: w, a: d3.geoArea(f), c: mid, rad: reach(f, mid) };
    });
    var have = {}; shapes.forEach(function (s2) { if (s2.w) have[s2.w.c] = 1; });
    var dots = W.countries.filter(function (w) { return w.ll && !have[w.c]; }).map(function (w) {  // small places with no shape at this scale (Malta): priced ones always show, the rest once you are close or have picked them
      var e = mk('circle', { r: 5, class: 'tdot' + (w.p ? ' priced' : ''), 'data-cc': w.c }, gdots); var t = mk('title', {}, e); t.textContent = w.n; return { w: w, e: e };
    });
    // names: biggest places first; a name shows once its place would be big enough on screen to carry it
    var labs = shapes.filter(function (s2) { return s2.w; }).concat(dots.map(function (d) { return { w: d.w, a: 0.00002, c: d.w.ll, dot: d }; }))
      .sort(function (a, b) { return b.a - a.a; }).map(function (s2) {
        var t = mk('text', { class: 'tlab' + (s2.w.p ? ' priced' : '') }, glab); t.textContent = short(s2.w.n); t.style.display = 'none';
        return { s: s2, t: t, wd: short(s2.w.n).length * 6.6 + 6 };
      });
    function short(n) { return n.replace(/ \(.*\)$/, '').replace(/^United Kingdom$/, 'UK').replace(/^United States.*$/, 'USA').replace(/^United Arab Emirates$/, 'UAE').replace(/^Democratic Republic of the Congo$/, 'DR Congo').replace(/^Bosnia and Herzegovina$/, 'Bosnia').replace(/^Central African Republic$/, 'C. African Rep.'); }
    var quick = false, wasQuick = false;      // while it spins: rougher shapes and no names, so older phones keep up
    function hideLabels() { labs.forEach(function (l) { if (l.on) { l.t.style.display = 'none'; l.on = 0; } }); }
    function labels() {
      if (z < 1.25) { labs.forEach(function (l) { if (l.on) { l.t.style.display = 'none'; l.on = 0; } }); return; }
      var c = [-rot[0], -rot[1]], taken = [], px = R * z, k = 400 / svg.getBoundingClientRect().width, fs = Math.max(10, Math.min(24, 12 * k)), lim = 900 * k * k;
      labs.sort(function (a, b) { return (b.s.w.c === selected) - (a.s.w.c === selected) || b.s.a - a.s.a; });   // the picked place gets its name first
      for (var i = 0; i < labs.length; i++) {
        var l = labs[i], show = false, p = null;
        if (d3.geoDistance(l.s.c, c) < 1.35 && (l.s.a * px * px > lim || l.s.w.c === selected || (l.s.dot && z > 5) || (l.s.w.p && l.s.a * px * px > lim * .35))) {
          p = proj(l.s.c); var big = (l.s.dot ? l.s.dot.rad || 0 : Math.sqrt(l.s.a / Math.PI)) * px; if (p && l.s.w.c === selected && big < 26) p[1] += Math.max(9, big) + fs;   // a tiny place: its name goes under it, not over it
          var w2 = l.wd * fs / 11 / 2, h2 = fs * .62;
          if (p && [[-w2, -h2], [w2, -h2], [-w2, h2], [w2, h2]].every(function (o) { return Math.hypot(p[0] + o[0] - 200, p[1] + o[1] - 200) < 194; })) {  // whole name inside the round window
            var box = [p[0] - w2, p[1] - h2, p[0] + w2, p[1] + h2];
            show = !taken.some(function (b) { return box[0] < b[2] && box[2] > b[0] && box[1] < b[3] && box[3] > b[1]; });
            if (show) taken.push(box);
          }
        }
        if (show) { l.t.setAttribute('x', p[0]); l.t.setAttribute('y', p[1]); l.t.style.fontSize = fs + 'px'; if (!l.on) { l.t.style.display = ''; l.on = 1; } }
        else if (l.on) { l.t.style.display = 'none'; l.on = 0; }
      }
    }
    var pend = 0;
    function draw() {                     // at most once per frame
      if (pend) return;
      pend = requestAnimationFrame(function () { pend = 0; paint(); });
    }
    function paint() {
      proj.rotate(rot).scale(R * z).precision(quick ? 2 : z > 2 ? 0.3 : 0.6).clipExtent(z > 2 ? [[-60, -60], [460, 460]] : null);
      glint.style.display = z > 1.2 ? 'none' : '';
      grat.setAttribute('d', quick ? '' : path(gratData) || '');
      var all = [];
      var mid = [-rot[0], -rot[1]], view = Math.asin(Math.min(1, 1.5 / z));
      for (var i = 0; i < shapes.length; i++) {
        var sh = shapes[i], g = z < 1.3 || quick ? sh.far : z > 3 && sh.hi ? sh.hi : sh.f, dd = !g || (z > 2 && d3.geoDistance(sh.c, mid) > view + sh.rad) ? '' : path(g) || '';
        if (dd !== sh.d) { sh.e.setAttribute('d', dd); sh.d = dd; } all.push(dd);
      }
      coast.setAttribute('d', all.join(''));   // the thick ink coast lies under the countries, so only its outer edge shows
      var c = [-rot[0], -rot[1]];
      dots.forEach(function (d) { var on = d3.geoDistance(d.w.ll, c) < 1.45, p = proj(d.w.ll); d.e.setAttribute('cx', p[0]); d.e.setAttribute('cy', p[1]); d.e.setAttribute('r', Math.min(9, 4 + z)); d.e.style.display = on && !(d.rad && d.rad * R * z > 10 && z > 3) && (d.w.p || z > 5 || d.w.c === selected) ? '' : 'none'; });
      paintPlane();
      if (!quick) labels(); else if (!wasQuick) hideLabels();
      wasQuick = quick;
      svg.parentNode.classList.toggle('tzoomed', z > 1.05); grip();
    }
    // Whole world: a swipe up or down still scrolls the page. But at the top of the page there is nothing above to scroll to, so a finger
    // pulling down there turns the globe: the browser would refresh the page instead. A slanted swipe turns the globe too.
    var hold = '';
    function grip() { var g = z > 1.05 ? 'none' : scrollY <= 1 ? 'pan-down' : 'pan-y'; if (g !== hold) { hold = g; svg.style.touchAction = 'pan-y'; svg.style.touchAction = g; } }
    addEventListener('scroll', grip, { passive: true });
    var tch = null;
    svg.addEventListener('touchstart', function (e) { var t = e.touches[0]; tch = e.touches.length === 1 ? { x: t.clientX, y: t.clientY, ours: null } : null; }, { passive: true });
    svg.addEventListener('touchmove', function (e) {
      if (!tch || !e.cancelable) return;
      if (tch.ours === null) { var dx = Math.abs(e.touches[0].clientX - tch.x), dy = e.touches[0].clientY - tch.y; if (!dx && !dy) return; tch.ours = z > 1.05 || dx > Math.abs(dy) * .7 || (dy > 0 && scrollY <= 1); }
      if (tch.ours) e.preventDefault();
    }, { passive: false });
    function mark() {
      svg.classList.toggle('thot', !!hot);
      shapes.forEach(function (s2) { s2.e.classList.toggle('sel', !!(s2.w && s2.w.c === selected)); s2.e.classList.toggle('reg', !!(s2.w && hot && s2.w.r === hot)); });
      dots.forEach(function (d) { d.e.classList.toggle('sel', d.w.c === selected); });
    }
    // a little plane: it waits over the Atlantic and flies to the sea beside each part of the world you pick, dots behind it, clear of the names
    var HOME = [-21, 47], SEA = { Europe: [3, 56.6], Asia: [89, 14], 'North America': [-62, 34], 'South & Central America': [-31, -14], 'Middle East': [62, 17], Africa: [-1, -5], Oceania: [160, -38] }, trail = mk('g', {}, gfly), jet = mk('image', { href: '/phone/esim/plane.webp', width: 74, height: 49.5, x: -37, y: -24.75 }, gfly), jetAt = HOME, leg = null, jetRaf = 0, TD = [];
    for (var ti = 0; ti < 14; ti++) TD.push(mk('circle', { r: 4.2, class: 'ttrail' }, trail));
    function paintPlane() {
      var c = [-rot[0], -rot[1]], k = leg ? leg.k : 1, here = leg ? leg.i(k) : jetAt, on = d3.geoDistance(here, c) < 1.5, p = proj(here);
      gfly.style.display = root.classList.contains('picked') ? 'none' : ''; if (root.classList.contains('picked')) return;   // never parked on the country somebody picked
      TD.forEach(function (d, j) {
        var u = (j + .5) / TD.length, q2 = leg && u < k - .06 ? leg.i(u) : null, vis = q2 && d3.geoDistance(q2, c) < 1.5; d.style.display = vis ? '' : 'none';
        if (vis) { var t2 = lift(proj(q2), u); d.setAttribute('cx', t2[0]); d.setAttribute('cy', t2[1]); }
      });
      jet.style.display = on ? '' : 'none'; if (!on) return;
      var ang = -20, f = 1, sc = leg ? 1 - .35 * Math.max(0, (k - .85) / .15) : .85;   // smaller once it has landed, so names stay clear
      if (leg) {
        var a = lift(proj(leg.i(Math.max(0, Math.min(k, .999) - .02))), Math.max(0, k - .02)), b = lift(proj(leg.i(Math.min(1, Math.min(k, .999) + .02))), Math.min(1, k + .02));
        ang = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI; p = lift(p, k); if (Math.abs(ang) > 90) f = -1;
      }
      jet.setAttribute('transform', 'translate(' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + ') rotate(' + ang.toFixed(1) + ') scale(' + sc + ' ' + sc * f + ')');
    }
    function lift(p, u) { var h = 1 + .10 * Math.sin(Math.PI * u) / Math.max(1, z * .6); return [200 + (p[0] - 200) * h, 200 + (p[1] - 200) * h - 16 * Math.sin(Math.PI * u)]; }
    function jetTo(ll) {
      cancelAnimationFrame(jetRaf); var from = leg ? leg.i(leg.k) : jetAt;
      if (d3.geoDistance(from, ll) < .02) return;
      leg = { i: d3.geoInterpolate(from, ll), k: 0 }; jetAt = ll; trail.setAttribute('class', '');
      if (REDUCED) { leg.k = 1; paintPlane(); return; }
      var t0 = 0, L = leg;
      jetRaf = requestAnimationFrame(function step(t) {
        if (!t0) t0 = t; var u = REDUCED ? 1 : Math.min(1, Math.max(0, t - t0) / 1500); L.k = u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; paintPlane();
        if (u < 1 && L === leg) jetRaf = requestAnimationFrame(step);
        else if (L === leg) setTimeout(function () { if (L === leg) trail.setAttribute('class', 'tgone'); }, 700);
      });
    }
    var visible = true, hinted = false;
    function stopHint() { hinted = true; }
    function hint() {                    // show, don't tell: the globe turns a little one way, then the other, then back (once)
      if (hinted || REDUCED || root.classList.contains('picked')) return; hinted = true;
      var a0 = rot[0], t0 = performance.now(), D2 = 1400;
      raf = requestAnimationFrame(function step(t) {
        if (!idle) return;
        var k = REDUCED ? 1 : Math.min(1, (t - t0) / D2); rot[0] = a0 + 22 * Math.sin(k * Math.PI * 2) * (1 - k * .3); paint();
        if (k < 1) raf = requestAnimationFrame(step); else { rot[0] = a0; paint(); }
      });
    }
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { visible = es[0].isIntersecting; if (es[0].intersectionRatio >= .6) setTimeout(hint, 300); }, { threshold: [0, .6] }).observe(svg);
    if (q) q.addEventListener('input', stopHint);
    function loop() {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(function step() {
        var moving = false; if (REDUCED) vel = [0, 0];
        if (Math.abs(vel[0]) * z > 0.02 || Math.abs(vel[1]) * z > 0.02) { rot[0] += vel[0]; rot[1] = tilt(rot[1] + vel[1]); vel[0] *= 0.93; vel[1] *= 0.93; moving = true; }
        if (moving) paint();
        if (moving && visible && !document.hidden) raf = requestAnimationFrame(step);
      });
    }
    function clampZ(v) { return Math.max(ZMIN, Math.min(ZMAX, v)); }
    function fly(ll, ms, zt) {          // turn (and zoom) smoothly to a place; jumps when the visitor asked for less motion
      idle = false; vel = [0, 0]; cancelAnimationFrame(raf); stopHint();
      var z0 = z, z1 = zt ? clampZ(zt) : z, a = rot.slice(), b = [-ll[0], tilt(-ll[1], z1)];
      var d = ((b[0] - a[0]) % 360 + 540) % 360 - 180; b[0] = a[0] + d;
      if (!ms || REDUCED) { rot = b; z = z1; paint(); return; }
      // between two close-ups, pull back far enough to see both, then go in; going in, turn first and zoom second; going out, the other way round
      var far = d3.geoDistance([-a[0], -a[1]], ll), both = Math.max(1, .8 / Math.max(.01, Math.sin(Math.min(1.5, far)))), dip = Math.max(0, Math.log(Math.min(z0, z1) / both));
      var t0 = performance.now(), into = z1 > z0 * 1.5, outof = z0 > z1 * 1.5;
      function ease(k) { k = Math.max(0, Math.min(1, k)); return k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; }
      raf = requestAnimationFrame(function step(t) {
        var k = REDUCED ? 1 : Math.max(0, Math.min(1, (t - t0) / ms)), e = ease(dip ? (k - .15) / .7 : into ? k / .65 : outof ? (k - .3) / .7 : k), ez = ease(into && !dip ? (k - .2) / .8 : outof && !dip ? k / .8 : k);
        rot = [a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e]; z = Math.max(1, z0 * Math.pow(z1 / z0, ez) * Math.exp(-dip * Math.sin(Math.PI * k))); paint();
        if (k < 1) raf = requestAnimationFrame(step);
      });
    }
    function zoomBy(f) { stopHint(); idle = false; cancelAnimationFrame(raf); vel = [0, 0]; z = clampZ(z * f); rot[1] = tilt(rot[1]); if (z > 3) detail(); draw(); }
    // one country: the middle of its main land and the zoom that fills the globe's face with it. Far-off parts (Alaska, French Guiana) are left out
    var fits = {};
    function xyz(p) { var a = p[0] * Math.PI / 180, b = p[1] * Math.PI / 180; return [Math.cos(b) * Math.cos(a), Math.cos(b) * Math.sin(a), Math.sin(b)]; }
    function lonlat(v) { return [Math.atan2(v[1], v[0]) * 180 / Math.PI, Math.asin(Math.max(-1, Math.min(1, v[2] / Math.hypot(v[0], v[1], v[2])))) * 180 / Math.PI]; }
    function round(pts) {                 // the middle of the smallest circle round these points, and how big it is
      var c = [0, 0, 0], far = null, i, j, m;
      pts.forEach(function (p) { c[0] += p[0]; c[1] += p[1]; c[2] += p[2]; });
      for (i = 0; i < 160; i++) {
        var l = Math.hypot(c[0], c[1], c[2]); c = [c[0] / l, c[1] / l, c[2] / l]; m = 2;
        for (j = 0; j < pts.length; j++) { var q2 = c[0] * pts[j][0] + c[1] * pts[j][1] + c[2] * pts[j][2]; if (q2 < m) { m = q2; far = pts[j]; } }
        var st = 1 / (i + 2); if (i < 159) c = [c[0] + (far[0] - c[0]) * st, c[1] + (far[1] - c[1]) * st, c[2] + (far[2] - c[2]) * st];
      }
      return { ll: lonlat(c), r: Math.acos(Math.min(1, m)) };
    }
    function fitCountry(w) {
      if (fits[w.c]) return fits[w.c];
      var sh = null; shapes.forEach(function (s2) { if (s2.w === w) sh = s2; });
      var f = sh && (sh.f || sh.hi);
      if (!f) return { ll: w.ll, z: 24, guess: 1 };
      var ps = (f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates).map(function (p) { return { a: d3.geoArea({ type: 'Polygon', coordinates: p }), b: round(p[0].map(xyz)), p: p[0] }; }).sort(function (x, y) { return y.a - x.a; });
      var m = ps[0], keep = ps.filter(function (x) { var d = d3.geoDistance(x.b.ll, m.b.ll); return x === m || d < m.b.r * 1.6 || (x.a > m.a * .25 && d < 1); });
      var b = round([].concat.apply([], keep.map(function (x) { return x.p; })).map(xyz));
      return (fits[w.c] = { ll: b.ll, z: clampZ(Math.max(1.25, .84 / Math.sin(Math.min(1.5, b.r)))) });
    }
    function country(w, jump) {
      hot = null; clearTimeout(jetT); mark(); detail();
      var f = fitCountry(w), c = [-rot[0], -rot[1]]; aim = f.guess ? w : null;
      fly(f.ll, jump ? 0 : 1100 + 500 * Math.min(1, d3.geoDistance(c, f.ll)), f.z);
    }
    // finer coastlines, and shapes for the smallest places, arrive only once somebody uses the globe
    var asked = false, aim = null;
    function detail() {
      if (asked || !gs) return; asked = true;
      fetch(gs.getAttribute('data-globe').replace('110m', '50m')).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (t50) {
        topojson.feature(t50, t50.objects.countries).features.forEach(function (f) {
          var w = whose(f), sh = null, dot = null;
          shapes.forEach(function (s2) { if (w ? s2.w === w : !s2.w && s2.f && s2.f.properties.name === f.properties.name) sh = s2; });
          if (sh) { sh.hi = f; sh.rad = Math.max(sh.rad, reach(f, sh.c)); return; }
          var e = mk('path', { class: 'tc' + (w && w.p ? ' priced' : '') + (w ? '' : ' none') }, gland), c = w && w.ll ? w.ll : d3.geoCentroid(f);
          if (w) { e.setAttribute('data-cc', w.c); var t = mk('title', {}, e); t.textContent = w.n; }
          sh = { f: null, far: null, hi: f, e: e, w: w, a: d3.geoArea(f), c: c, rad: reach(f, c) }; shapes.push(sh);
          dots.forEach(function (d) { if (d.w === w) dot = d; }); if (dot) dot.rad = Math.min(sh.rad, Math.sqrt(sh.a / Math.PI));
        });
        mark(); draw(); if (aim && aim.c === selected) country(aim);   // a tiny place was picked before its shape was here: settle on the real thing
      }).catch(function () {});
    }
    // a region's shapes: centre and the zoom that fits them on the globe's face
    var regFit = {};
    function fitRegion(r) {
      if (regFit[r]) return regFit[r];
      var fs = shapes.filter(function (s2) { return s2.w && s2.w.r === r; }).map(function (s2) { return s2.f; });
      if (!fs.length) return null;
      var fc = { type: 'FeatureCollection', features: fs }, RR = null;  // fc: centre when the region has none
      W.regions.forEach(function (x) { if (x.r === r) RR = x; });
      var c = RR && RR.ll ? RR.ll : d3.geoCentroid(fc);
      // fit most of the region's countries (the outliers, such as Russia for Europe, may run off the edge)
      var ds = shapes.filter(function (s2) { return s2.w && s2.w.r === r; }).map(function (s2) { return d3.geoDistance(s2.c, c); }).sort(function (x, y) { return x - y; });
      var far = Math.min(1.5, ds[Math.floor((ds.length - 1) * 0.85)] + 0.1);
      return (regFit[r] = { ll: c, z: clampZ(Math.max(1.4, 0.95 / Math.sin(Math.max(far, 0.12)))) });
    }
    var jetT = 0;
    function flyRegion(r) {
      var f = fitRegion(r); if (!f) return; hot = r; mark(); react(2600); bring(svg.parentNode, true); clearTimeout(jetT); detail();
      var ms = spinTo(f.ll, f.z), to = SEA[r] || f.ll;
      if (ms) jetT = setTimeout(function () { if (hot === r) jetTo(to); }, ms * .62); else jetTo(to);
    }
    function spinTo(ll, zt) {            // once all the way round (and a bit more, to reach the place), then zoom in; returns how long it takes
      if (REDUCED) { fly(ll, 0, zt); return 0; }
      idle = false; vel = [0, 0]; cancelAnimationFrame(raf); stopHint();
      var a = rot.slice(), z0 = z, z1 = clampZ(zt), tl = tilt(-ll[1], z1), d = ((-ll[0] - a[0]) % 360 + 540) % 360 - 180;
      var turn = d + (d < 0 ? -360 : 360), ms = 1500 + Math.abs(turn) * 1.8, t0 = 0;
      function ease(k) { return k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; }
      raf = requestAnimationFrame(function step(t) {
        if (!t0) t0 = t; var k = REDUCED ? 1 : Math.min(1, (t - t0) / ms), e = ease(k);
        rot = [a[0] + turn * e, a[1] + (tl - a[1]) * e];
        z = k < .25 ? z0 * Math.pow(1 / z0, ease(k / .25)) : k < .6 ? 1 : Math.pow(z1, ease((k - .6) / .4));
        if (k === 1) { rot = [-ll[0], tl]; z = z1; }
        quick = k < .9; paint(); quick = false; if (k < 1) raf = requestAnimationFrame(step);
      });
      return ms;
    }
    // tooltip: a fixed-size label, so nothing on the page moves
    var tip = document.createElement('div'); tip.className = 'ttip'; tip.setAttribute('aria-hidden', 'true'); tip.hidden = true; svg.parentNode.appendChild(tip);
    function tipFor(w, x, y) {
      if (!w) { tip.hidden = true; return; }
      var pl = planFor(w), r = pl && !pl.wide && validDays(s.days) ? rank(pl.c, s.days, s.gb) : [];
      tip.innerHTML = '<b>' + esc(short(w.n)) + '</b><span>' + (r.length ? 'from ' + gbp(r[0].p.price) + ', ' + s.days + ' days · checked '+ukDate(r[0].checked) : (pl ? (w.r === 'Europe' ? 'Europe plan' : 'Worldwide plan') : '')) + '</span>';
      var box = svg.parentNode.getBoundingClientRect(), tw = 168;
      var lx = Math.max(0, Math.min(box.width - tw, x - box.left - tw / 2)), ly = y - box.top - 64; if (ly < 0) ly = y - box.top + 22;
      tip.style.transform = 'translate(' + Math.round(lx) + 'px,' + Math.round(ly) + 'px)'; tip.hidden = false;
    }
    var tipT = 0;
    function hideTip() { clearTimeout(tipT); tip.hidden = true; }
    function hitAt(x, y) { var t = document.elementFromPoint(x, y), cc = t && t.getAttribute && t.getAttribute('data-cc'); return cc && BYCC[cc] ? BYCC[cc] : null; }
    // pointers: one drags to spin, two pinch to zoom; a tap on a country picks it and zooms right in
    var pts = {}, down = null, last = null, moved = 0, pinch = null;
    function n() { return Object.keys(pts).length; }
    function pdist() { var k = Object.keys(pts), a = pts[k[0]], b = pts[k[1]]; return Math.hypot(a[0] - b[0], a[1] - b[1]); }
    svg.addEventListener('pointerdown', function (e) {
      stopHint(); pts[e.pointerId] = [e.clientX, e.clientY]; idle = false; vel = [0, 0]; cancelAnimationFrame(raf);
      try { svg.setPointerCapture(e.pointerId); } catch (x) {}
      svg.classList.add('grab'); root.classList.add('tused'); detail();
      if (n() === 2) { pinch = { d: pdist(), z: z }; down = null; moved = 99; return; }
      down = last = [e.clientX, e.clientY, e.timeStamp]; moved = 0;
    });
    svg.addEventListener('pointermove', function (e) {
      if (pts[e.pointerId]) pts[e.pointerId] = [e.clientX, e.clientY];
      if (pinch && n() >= 2) { z = clampZ(pinch.z * pdist() / Math.max(1, pinch.d)); rot[1] = tilt(rot[1]); tip.hidden = true; draw(); return; }
      if (!down) { if (e.pointerType === 'mouse') tipFor(hitAt(e.clientX, e.clientY), e.clientX, e.clientY); return; }
      var k = 90 / (R * z) * (400 / svg.getBoundingClientRect().width), dx = e.clientX - last[0], dy = e.clientY - last[1];
      moved += Math.abs(dx) + Math.abs(dy); if (moved > 8) tip.hidden = true;
      rot[0] += dx * k; rot[1] = tilt(rot[1] - dy * k);
      var dt = Math.max(8, e.timeStamp - last[2]); vel = [dx * k * 16 / dt, -dy * k * 16 / dt];
      last = [e.clientX, e.clientY, e.timeStamp]; draw();
    });
    function up(e) {
      delete pts[e.pointerId];
      if (pinch) { if (n() < 2) pinch = null; if (!n()) svg.classList.remove('grab'); return; }
      if (!down) return; svg.classList.remove('grab');
      var tap = moved < 8; down = null; if (e.type === 'pointercancel') { vel = [0, 0]; return; }
      if (!tap) { if (REDUCED) vel = [0, 0]; else loop(); return; }
      vel = [0, 0];
      var w = hitAt(e.clientX, e.clientY); if (!w) { tip.hidden = true; return; }
      tipFor(w, e.clientX, e.clientY); clearTimeout(tipT); tipT = setTimeout(hideTip, 2200);
      choose(w, 'globe');
    }
    svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
    svg.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse' && !down) tip.hidden = true; });
    svg.addEventListener('wheel', function (e) {   // mouse wheel and trackpad pinch (ctrl+wheel); at the limits the page scrolls as usual
      var f = Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0025));
      if ((f > 1 && z >= ZMAX) || (f < 1 && z <= ZMIN)) return;
      e.preventDefault(); tip.hidden = true; zoomBy(f);
    }, { passive: false });
    svg.addEventListener('keydown', function (e) {
      var st = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -10], ArrowDown: [0, 10] }[e.key];
      if (st) { stopHint(); idle = false; vel = [0, 0]; rot[0] += st[0] / z; rot[1] = tilt(rot[1] + st[1] / z); draw(); e.preventDefault(); return; }
      if (e.key === '+' || e.key === '=') { zoomBy(1.4); e.preventDefault(); return; }
      if (e.key === '-' || e.key === '_') { zoomBy(1 / 1.4); e.preventDefault(); return; }
      if (e.key === 'Enter' || e.key === ' ') {
        var c = [-rot[0], -rot[1]], hit = null;
        shapes.forEach(function (s2) { if (!hit && s2.w && d3.geoContains(s2.hi || s2.f, c)) hit = s2.w; });
        if (hit) choose(hit, 'globe'); e.preventDefault();
      }
    });
    function world() { hot = null; clearTimeout(jetT); react(); mark(); hideTip(); fly([-rot[0], -rot[1]], z > 6 ? 1000 : 600, 1); }
    var zb = svg.parentNode.querySelector('.tzoom');
    if (zb) zb.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || b.hasAttribute('data-lti-pause')) return;
      if (b.classList.contains('tzin')) { detail(); zoomBy(1.6); }
      else if (b.classList.contains('tzout')) zoomBy(z > 6 ? 1 / 2.5 : 1 / 1.6);
      else { world(); root.querySelectorAll('.treg').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); }); showList(''); }
    });
    paint();
    return {
      fly: fly, country: country, out: function () { aim = null; if (z > 1.05) fly([-rot[0], -rot[1]], 800, 1); }, select: function (cc) { selected = cc; mark(); hideTip(); }, region: function (r) { hot = r; mark(); }, flyRegion: function (r) { hideTip(); flyRegion(r); }, world: world,
      peek: function (w) { if (w.ll) { hot = null; clearTimeout(jetT); react(); selected = w.c; mark(); fly(w.ll, z > 3 ? 900 : 500, z > 3 ? 2 : 0); detail(); jetTo([w.ll[0] - 7, w.ll[1] + 5]); } }
    };
  }
  // the scene around the globe: a stand, a sign, a traveller and Lefty. Decoration only: no words a screen reader needs, no taps
  function pals(n) { return '<span class="tpal t' + n + '"><img src="/phone/esim/' + n + '.webp" alt=""><img class="tblink" src="/phone/esim/' + n + '-b.webp" alt=""><img class="tjoy" src="/phone/esim/' + n + '-j.webp" alt=""></span>'; }
  // Lefty is left-handed, so the hand that points or waves is always the one on the visitor's right: never mirror the Lefty pictures
  if (svg) {
    var set = document.createElement('div'); set.className = 'tset'; set.setAttribute('aria-hidden', 'true');
    set.innerHTML = '<svg viewBox="0 0 354 388"><g transform="translate(354 0) scale(-1 1)"><g class="tcloud"><path d="M-28 0C-37 0 -37 -13 -26 -13C-24 -25 -7 -26 -2 -18C5 -23 18 -19 18 -11C28 -12 30 0 21 0Z" transform="translate(34 118)"/><path d="M-28 0C-37 0 -37 -13 -26 -13C-24 -25 -7 -26 -2 -18C5 -23 18 -19 18 -11C28 -12 30 0 21 0Z" transform="translate(338 118) scale(.8)"/></g><path class="tfloor" d="M-9 348H363V400H-9Z"/><path class="tring a" d="M248 21A152 152 0 0 1 120 296"/><path class="tring b" d="M248 21A152 152 0 0 1 120 296"/><path class="tring a" d="M177 300V312"/><path class="tring b" d="M177 300V312"/></g></svg>';
    svg.parentNode.insertBefore(set, svg);
    var front = document.createElement('div'); front.className = 'tset tfront'; front.setAttribute('aria-hidden', 'true');
    front.innerHTML = '<span class="tsign">Spin it.<br>Tap a place.</span>' + pals('lee') + pals('lefty');
    svg.parentNode.insertBefore(front, svg.nextSibling);
    var gb = root.querySelector('.tgb');
    if (gb) { var lf = document.createElement('span'); lf.className = 'tgbl'; lf.setAttribute('aria-hidden', 'true'); lf.innerHTML = pals('lefty'); gb.insertBefore(lf, gb.querySelector('.tgbv')); }
    var duo = document.createElement('div'); duo.className = 'tduo'; duo.setAttribute('aria-hidden', 'true'); duo.innerHTML = pals('lee');   // Lee waits on the ticket once a place is picked
    var s1 = root.querySelector('.ts1'), lc = root.querySelector('.tlistc');   // the globe stays when a place is picked, with the ticket right under it (beside it on a laptop)
    s1.insertBefore(picked, lc); s1.insertBefore(duo, picked);
    if (!REDUCED && 'IntersectionObserver' in window) {   // the cartoon loops, but only on screen, and one button stops it all
      var loops = [svg.parentNode, duo].concat(lf ? [lf] : []), seen = [], stopped = false, bySetting = false, zp = document.createElement('button');
      var setLoops = function () { loops.forEach(function (l, i) { l.classList.toggle('on', !!seen[i] && !stopped); });
        zp.setAttribute('aria-label', stopped ? 'Play the cartoon' : 'Pause the cartoon');
        zp.innerHTML = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="' + (stopped ? 'M4 2l10 6-10 6Z' : 'M3 2h4v12H3ZM9 2h4v12H9Z') + '"/></svg>'; };
      zp.type = 'button'; zp.className = 'tzpause'; zp.setAttribute('data-lti-pause', ''); zp.setAttribute('data-icon', '');
      zp.addEventListener('click', function () { stopped = !stopped; bySetting = false; setLoops(); });
      var tz = svg.parentNode.querySelector('.tzoom'); if (tz) { tz.appendChild(zp); setLoops();
        var lio = new IntersectionObserver(function (es) { es.forEach(function (x) { seen[loops.indexOf(x.target)] = x.isIntersecting; }); setLoops(); });
        if (MQ && MQ.addEventListener) MQ.addEventListener('change', function () {   // the device setting never undoes a pause the visitor chose
          if (MQ.matches ? stopped : !bySetting) return;
          stopped = bySetting = MQ.matches; setLoops(); });
        loops.forEach(function (l) { l.classList.add('lti-loop'); lio.observe(l); }); }
    }
  }
  var gs = document.querySelector('script[data-globe]');
  if (svg && window.d3 && d3.geoOrthographic && window.topojson && gs) {
    fetch(gs.getAttribute('data-globe')).then(function (r) { return r.json(); }).then(function (topo) {
      globe = makeGlobe(topo);
      var w = place(s.to); if (w && w.ll) { globe.select(w.c); globe.country(w, true); }
    }).catch(function () { root.classList.add('noglobe'); });
  } else root.classList.add('noglobe');

  // ---------- start: from the address if it names a place, otherwise at step 1 ----------
  function readHash(from){
    var raw=(from||(GUEST?'':location.hash)).replace(/^#/,'');if(!raw)return {empty:true};
    if(raw.indexOf('=')<0&&raw.indexOf('&')<0){
      var known=['where','days-data','results','your-network','every-place','how-we-rank','questions','other-discounts','t-q','main'];
      if(known.indexOf(raw)>=0||document.getElementById(raw))return {anchor:true};
      return {bad:true};
    }
    var h=Object.create(null),allowed=['to','days','use','gb','v','asof','price','via'];
    for(var part of raw.split('&')){var i=part.indexOf('=');if(i<1)return {bad:true};try{var k=decodeURIComponent(part.slice(0,i)),v=decodeURIComponent(part.slice(i+1));if(allowed.indexOf(k)<0||has(h,k)||v.length>120)return {bad:true};h[k]=v;}catch(e){return {bad:true};}}
    if(!h.to||!/^[a-z0-9-]+$/i.test(h.to)||!place(h.to))return {bad:true};
    if(has(h,'days')&&(!/^\d+$/.test(h.days)||!validDays(+h.days)))return {bad:true};
    if(has(h,'use')&&!has(USE,h.use))return {bad:true};
    if(has(h,'gb')&&h.gb!=='unl'&&(!/^\d+(?:\.\d+)?$/.test(h.gb)||!(+h.gb>0&&+h.gb<=UNL)))return {bad:true};
    if(has(h,'v')&&(h.v!=='1'||!has(h,'days')||!has(h,'gb')))return {bad:true};
    if(has(h,'via')&&(h.v!=='1'||(h.via!=='mcp'&&h.via!=='openapi')))return {bad:true};   // links made by our own assistant service
    if(has(h,'asof')&&!validStamp(h.asof)||has(h,'price')&&(!/^\d+$/.test(h.price)||!Number.isSafeInteger(+h.price)||+h.price<=0))return {bad:true};
    return h;
  }
  function fromHash(how,from){
    var h=readHash(from);if(h.anchor){if(how==='load')showExample();return;}
    if(h.empty){clearState(chooserText,false,false);if(how==='load')showExample();return;}
    if(h.bad){clearState('The trip link is invalid. Choose a destination and valid settings again.',false);return;}
    s=freshState();receipt=h.v==='1'?{asof:h.asof,price:h.price}:null;if(has(h,'days'))s.days=+h.days;if(has(h,'use'))s.use=h.use;
    if(has(h,'gb')){s.gb=h.gb==='unl'?UNL:+h.gb;s.manual=true;}
    if(custom)custom.value=[3,7,10,14,30].indexOf(s.days)<0?s.days:'';
    choose(place(h.to),how);
  }
  fromHash('load');if(!GUEST)window.addEventListener('hashchange',function(){fromHash('hash');});
  else root.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href^="#to="]');if(a){e.preventDefault();fromHash('hash',a.getAttribute('href'));}});
  // A long-open page must not retain an expired price or timed code when the London day rolls over.
  var lastDay=londonDay();
  function reconsider(){var now=londonDay();if(now!==lastDay){lastDay=now;var tip=root.querySelector('.ttip');if(tip)tip.hidden=true;if(s.to&&validDays(s.days))update(true);else if(exampleMode)showExample();}}
  window.addEventListener('pageshow',reconsider);window.addEventListener('focus',reconsider);
  if(typeof document.addEventListener==='function')document.addEventListener('visibilitychange',reconsider);
  if(typeof setInterval==='function')setInterval(reconsider,60000);
  document.documentElement.classList.add('js');
  root.querySelectorAll('[data-travel-ready]').forEach(function(el){el.disabled=false;});
  root.querySelectorAll('[inert]').forEach(function(el){el.removeAttribute('inert');});
  document.documentElement.classList.add('travel-ready');
  root.classList.add('on');

  // WebMCP (draft standard): lets an assistant in the browser run the same comparison. Read-only.
  var mc = navigator.modelContext || document.modelContext;
  if (mc && typeof mc.registerTool === 'function') {
    try {
      mc.registerTool({
        name: 'compare_travel_esims',
        description: 'Compare travel eSIM prices for a trip from the UK on lefttoit.com: cheapest plans from Simbye, Airalo and Saily that last the trip and have enough data, in pounds, read on each provider\'s own site. Any country; places not priced on their own get Europe or worldwide plans, flagged. Runs in the browser; nothing is sent anywhere.',
        inputSchema: { type: 'object', properties: {
          destination: { type: 'string', description: 'Country, island, city or region as the person says it (e.g. Spain, USA, america, Bali, Dubai, Europe, worldwide)' },
          days: { type: 'number', description: 'Trip length in days' },
          data_use: { type: 'string', enum: ['light', 'normal', 'heavy', 'unlimited'], description: 'light = maps and messages, normal = plus social media, heavy = video and hotspot' }
        }, required: ['destination'] },
        execute: function (a) {
          function error(note){return {content:[{type:'text',text:JSON.stringify({plans:[],error:note})}]};}
          a=a||{};if(typeof a.destination!=='string'||!a.destination.trim()||a.destination.length>120)return error('Choose a destination.');
          var days=has(a,'days')?a.days:7,use=has(a,'data_use')?a.data_use:'normal';
          if(!validDays(days))return error('Trip length must be a whole number from 1 to 90 days.');
          if(!has(USE,use))return error('Choose light, normal, heavy or unlimited.');
          var it=match(a.destination.trim(),1)[0], w=it?it.w:null;
          if(!w)return error('Destination not matched. Choose a country or region.');
          var pl=planFor(w.c?w:{p:w.p,r:w.r});

          if (w && w.c === 'GB') return { content: [{ type: 'text', text: JSON.stringify({ checked: D.checked, destination: w.n, plans: [], note: 'Home for a UK visitor: no travel eSIM needed, your own UK plan works here.' }) }] };
          var rows = pl ? rank(pl.c, days, use).map(function (r) { return { provider: r.prov, checked: r.checked, data: gbText(r.p.gb), days: r.p.days, check_window_through:checkThrough(r.checked), price: gbp(r.p.price), link: r.url, plain_link: r.plain, paid_link: r.paid ? { url: r.paid, label: 'Ad', note: 'Optional. Left To It is paid if you buy through it. Ask the person before using it.' } : null, ad: r.ad || !!r.code, code: r.code, first_order_best: r.first ? { price: r.first.text, code: r.first.own ? r.first.own.code : r.code, whose: r.first.own ? r.prov : 'Left To It (referral)', until: r.first.own ? r.first.own.until : null, limit: r.first.own ? 'first ' + r.first.own.limit_text + ' new customers' : null } : null }; }) : [];
          return { content: [{ type: 'text', text: JSON.stringify({ checked: D.checked, destination: w ? w.n : 'not matched', plan_type: pl ? ((pl.wide||!w.c) ? (pl.c.id === 'europe' ? 'Europe plan: check each country is covered' : 'worldwide plan: check each country is covered') : 'country plan') : null,
            days: days, data_use: use, plans: rows, recent_checked_providers:pl?Object.keys(pl.c.plans||{}).filter(function(p){return current(pl.c,p)}):[], checked_scope:'Three providers, not the whole market', note: (pl&&(pl.wide||!w.c)?'Regional or worldwide plan: confirm coverage of each selected country. ':'')+(pl&&(pl.c.withheld||Object.keys(pl.c.plans).some(function(p){return !current(pl.c,p)}))?'Older prices are hidden. ':'')+(rows.length?'Only prices checked within seven days; verify current availability.':'No recent match. Verify directly.'), page: 'https://lefttoit.com/phone/travel-esim/#to=' + (w ? keyOf(w) : '') + '&days=' + days + '&use=' + use }) }] };
        }
      });
    } catch (e) {}
  }
})();
