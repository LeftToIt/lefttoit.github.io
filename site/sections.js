/* Left To It: "On this page" chips and folding sections (shared component, 13 Dec 2026).
 *
 * Markup, all built by the page; this file only adds behaviour:
 *   <nav class="lti-onpage" aria-label="On this page">
 *     <a href="#deals">SIM-only deals</a> <a href="#abroad">Travel eSIM</a> ...   (a chip may also link to another page)
 *   </nav>
 *   <details class="more lti-sec" id="abroad" open><summary><h2>Going abroad?</h2></summary> ... </details>
 *
 * What it does:
 *  - the chip row sticks under the site's sticky header as you scroll (CSS position:sticky; --lti-hdr is the header's height);
 *  - the chip for the section on screen is marked aria-current="true" (IntersectionObserver), and the row scrolls sideways
 *    on its own to keep that chip in view (the page itself never scrolls sideways);
 *  - tapping a chip opens its section if it is folded, then scrolls to it (smoothly, unless the visitor asked for less motion);
 *  - sections fold to their title with the shell's shared drop-down style (details.more): closed until tapped or linked to
 *    (26 Dec 2026), nothing remembered.
 * Nothing is stored or sent anywhere. Pages without a .lti-onpage nav are left alone.
 *
 * Share buttons (any page that loads this file):
 *   <button type="button" class="lti-share" data-share-text="Morocco eSIM: Airalo 5GB, 7 days, £8. Found on Left To It:"
 *           data-share-url="https://lefttoit.com/phone/" data-share-hash="need,net,term">Share</button>
 *   On touch phones it opens the phone's own share sheet (WhatsApp, Messages...); elsewhere it copies "text url" and the
 *   button says "Copied" for a moment (fixed width, so nothing moves). data-share-hash names the settings after the #
 *   that may go in the link; everything else in the hash (what you pay, who you are with) stays out. No tracking added.
 */
(function () {
  // A shared link never carries the sharer's own channel tag. Only "Send to a friend" buttons (.lti-send) add ch=friend:
  // deal rows keep no tracking in the link (13 Dec 2026).
  // "from" is dropped only when it names a channel: the flight page uses it for the airport.
  function clean(u, send) {
    var h = '', i = u.indexOf('#'); if (i >= 0) { h = u.slice(i); u = u.slice(0, i); }
    var j = u.indexOf('?'), q = j < 0 ? '' : u.slice(j + 1);
    if (j >= 0) u = u.slice(0, j);
    var keep = q.split('&').filter(function (kv) { return kv && !/^ch=/i.test(kv) && !/^from=(tiktok|instagram|threads|youtube|medium|reddit|pinterest|x|bluesky|linkedin|hukd|email|muse|linkinbio|friend)$/i.test(kv); });
    if (send) keep.push('ch=friend');
    return u + (keep.length ? '?' + keep.join('&') : '') + h;
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.lti-share'); if (!b) return;
    e.preventDefault();
    var url = b.getAttribute('data-share-url') || location.href.split('#')[0], keys = (b.getAttribute('data-share-hash') || '').split(',').filter(Boolean);
    if (keys.length && url.indexOf('#') < 0) {
      var parts = location.hash.replace(/^#/, '').split('&').filter(function (kv) { return kv && keys.indexOf(kv.split('=')[0]) >= 0; });
      if (parts.length) url += '#' + parts.join('&');
    }
    url = clean(url, b.classList.contains('lti-send'));
    var text = b.getAttribute('data-share-text') || document.title;
    function done(t) {
      var lbl = b.querySelector('span') || b; if (!b._lbl) b._lbl = lbl.textContent; lbl.textContent = t; b.classList.add('done');
      clearTimeout(b._t); b._t = setTimeout(function () { lbl.textContent = b._lbl; b.classList.remove('done'); }, 1800);
    }
    if (navigator.share && window.matchMedia && matchMedia('(pointer:coarse)').matches) {
      navigator.share({ title: 'Left To It', text: text, url: url }).catch(function () {}); return;
    }
    var all = text + ' ' + url;
    function old() {
      var t = document.createElement('textarea'); t.value = all; t.setAttribute('readonly', ''); t.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
      document.body.appendChild(t); t.select(); var ok = false; try { ok = document.execCommand('copy'); } catch (x) {} t.remove(); b.focus(); done(ok ? 'Copied' : 'Copy failed');
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(all).then(function () { done('Copied'); }, old); else old();
  });
})();
(function () {
  var nav = document.querySelector('nav.lti-onpage');
  if (!nav) return;
  var root = document.documentElement, hdr = document.querySelector('.lti-h');
  var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function setTop() { root.style.setProperty('--lti-hdr', (hdr ? Math.round(hdr.getBoundingClientRect().height) : 0) + 'px'); }
  setTop(); addEventListener('resize', setTop);
  if (hdr && window.ResizeObserver) new ResizeObserver(setTop).observe(hdr);   // the header can change height after loading, which left a gap above these buttons on phones

  var links = [].slice.call(nav.querySelectorAll('a[href^="#"]'));
  function box(t) {   // a section laid out with display:contents has no box of its own: use its first child
    while (t && getComputedStyle(t).display === 'contents' && t.firstElementChild) t = t.firstElementChild;
    return t;
  }
  var targets = links.map(function (a) { return box(document.getElementById(a.getAttribute('href').slice(1))); });
  targets.forEach(function (t) { if (t) t.classList.add('lti-sec-target'); });
  function sectionHash(h) {
    return !h || !!document.getElementById(h.slice(1));
  }


  // Keep the selected heading active until the reader scrolls away.
  var selected=-1;
  // An observer can report an intermediate heading during a jump.
  // Only user scrolling relinquishes the explicitly selected destination.
  function releaseSelection() { selected=-1; }
  addEventListener('wheel',releaseSelection,{passive:true});
  addEventListener('touchmove',releaseSelection,{passive:true});
  addEventListener('pointerdown',function(e){ if (!nav.contains(e.target)) releaseSelection(); });
  addEventListener('keydown',function(e){
    if (['ArrowDown','ArrowUp','PageDown','PageUp','Home','End',' ','Tab'].indexOf(e.key)>=0) releaseSelection();
  });
  addEventListener('hashchange',releaseSelection);
  function mark(i) {
    links.forEach(function (a, j) { if (j === i) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
    var a = links[i]; if (!a) return;
    var l = a.offsetLeft - nav.offsetLeft, r = l + a.offsetWidth;
    if (l < nav.scrollLeft || r > nav.scrollLeft + nav.clientWidth) nav.scrollTo({ left: Math.max(0, l - 12), behavior: calm ? 'auto' : 'smooth' });
  }

  links.forEach(function (a, i) {
    a.addEventListener('click', function (e) {
      var t = targets[i]; if (!t) return;
      e.preventDefault();
      if (window.__ltiOpenAt) window.__ltiOpenAt(document.getElementById(a.getAttribute('href').slice(1)) || t);
      if (t.tagName === 'DETAILS') t.open = true;
      var p = t.closest('details:not([open])'); if (p) p.open = true;
      if (t.parentElement && t.parentElement.tagName === 'DETAILS' && t.tagName === 'SUMMARY') t.parentElement.open = true;
      t.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
      // Keep parameter hashes that hold tool settings. Ordinary section links are shareable.
      if (history.replaceState && sectionHash(location.hash))
        history.replaceState(history.state, '', location.pathname + location.search + a.getAttribute('href'));
      selected=i; mark(i);
    });
  });

  if ('IntersectionObserver' in window) {
    var seen = targets.map(function () { return false; });
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { var i = targets.indexOf(e.target); if (i >= 0) seen[i] = e.isIntersecting; });
      if (selected>=0) return;
      var i = seen.lastIndexOf(true); if (i >= 0) mark(i);
    }, { rootMargin: '-35% 0px -55% 0px' });
    targets.forEach(function (t) { if (t) io.observe(t); });
  }
})();

/* First screen (22 Dec 2026). html.lti-top: not scrolled yet. html.lti-used: the visitor has picked something.
   shell.css keeps the stuck bottom bars out of the way until one of those changes. Also shortens one menu label for phones. */
(function () {
  var root = document.documentElement;
  function top() { root.classList.toggle('lti-top', window.scrollY < 8); }
  addEventListener('scroll', top, { passive: true }); addEventListener('pageshow', top); top();
  function used(e) { if (e.target.closest && e.target.closest('main') && e.target.closest('button,select,label,input[type=checkbox],input[type=radio],input[type=range]')) root.classList.add('lti-used'); }
  document.addEventListener('click', used, true); document.addEventListener('change', used, true);
  var a = document.querySelector('.lti-nav>a[href="/links/"]'), t = a && a.lastChild;
  if (t && t.nodeType === 3 && t.nodeValue === 'Codes and links') {
    var w = document.createElement('span'), s = document.createElement('span'); s.className = 'lti-long'; s.textContent = ' and links';
    w.textContent = 'Codes'; w.appendChild(s); a.replaceChild(w, t);
  }
})();
