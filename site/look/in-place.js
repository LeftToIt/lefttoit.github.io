// Tools shown at the top of another page.
(function () {
  // A shared SIM link (#need=..., #term=...) opens at the SIM deals, not at the globe above them.
  // Only when the link is opened: the SIM tool writes the same settings itself, so a reload stays where it was.
  var BACK = 'lti-sim-reset', back = false;
  try { back = sessionStorage.getItem(BACK) === '1'; sessionStorage.removeItem(BACK); } catch (e) {}
  // The SIM Reset reloads the page: come back to the SIM deals, not to the top.
  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('#compare [data-lti-reset]')) try { sessionStorage.setItem(BACK, '1'); } catch (x) {}
  }, true);
  var nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
  var fresh = !nav || nav.type === 'navigate', target = '';
  if (location.pathname === '/phone/' && (back || (fresh && /(^#|&)(need|term|net|type|now)=/.test(location.hash)))) target = 'compare';
  // The same for the bill check: a link to it, or one that carries someone's own figures.
  if (location.pathname === '/energy/' && fresh && (location.hash === '#checker' || /[?&](elec|gas|pay|payat|region|postcode|fuel)=/.test(location.search))) target = 'checker';
  if (target) window.addEventListener('load', function () { var c = document.getElementById(target); if (c) c.scrollIntoView({ block: 'start', behavior: 'instant' }); });
  // The 3D house is a big file: it is fetched at once, side by side with the page, and it starts as soon as the page is read and the house is about to be seen.
  if (location.pathname === '/energy/' && !target) {
    var early = document.createElement('link'); early.rel = 'preload'; early.as = 'script'; early.href = '/energy/house/house.js'; document.head.appendChild(early);
  }
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('[data-load]').forEach(function (box) {
      var done = false;
      function load() { if (done) return; done = true; var s = document.createElement('script'); s.src = box.getAttribute('data-load'); document.body.appendChild(s); }
      if (!('IntersectionObserver' in window)) { load(); return; }
      var io = new IntersectionObserver(function (es) { if (es.some(function (e) { return e.isIntersecting; })) { io.disconnect(); load(); } }, { rootMargin: '300px 0px' });
      // A link straight to the bill check moves there once the page has loaded, so the house waits to see whether it is on the screen at all.
      if (target) window.addEventListener('load', function () { setTimeout(function () { io.observe(box); }, 0); }); else io.observe(box);
    });
  });
})();
