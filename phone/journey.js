// Local event interface, and the Copy button on the travel eSIM page. No storage, requests, user inputs, URLs or IDs.
(function () {
  'use strict';
  var h = new URLSearchParams(location.hash.slice(1));
  var travel = location.pathname === '/phone/travel-esim/';
  // The travel eSIM page does not load phone.js, which runs the Copy buttons on the other phone pages (28 Dec 2026). Same words and behaviour as there.
  if (travel) document.querySelectorAll('[data-copy]').forEach(function (b) {
    var from = document.getElementById(b.getAttribute('data-copy'));
    if (!from) { b.hidden = true; return; }
    b.setAttribute('aria-live', 'polite');
    var byHand = function () {   // if the browser will not copy, pick the words out and say so
      var r = document.createRange(), s = getSelection(); r.selectNodeContents(from); s.removeAllRanges(); s.addRange(r);
      b.textContent = 'Not copied: words selected';
    };
    b.addEventListener('click', function () {
      try { navigator.clipboard.writeText(from.textContent).then(function () { b.textContent = 'Copied'; }, byHand); } catch (e) { byHand(); }
    });
  });
  if (!travel && location.pathname !== '/phone/') return;
  var channel = h.get('via');
  if (h.get('v') !== '1' || !['openapi', 'mcp'].includes(channel)) return;
  var tool = travel ? 'travel_esim' : 'uk_sim';
  function report(step) {
    document.dispatchEvent(new CustomEvent('lti:comparison', {detail: {step:step, channel:channel, tool:tool}}));
  }
  function init() {
    var root = document.querySelector(travel ? '.tw' : '.checker[data-hash]');
    if (!root || !root.querySelector(travel ? '.trow .tacts a.btn' : '.best a.btn')) return;
    var current = new URLSearchParams(location.hash.slice(1));
    if (travel ? ['to','days','gb'].some(function(k){return !h.get(k) || h.get(k)!==current.get(k);}) :
      (!h.has('need') || h.get('need')!==current.get('need') || (current.get('term')||'rolling')!==h.get('term') || (current.get('net')||'any')!==h.get('net'))) return;
    report('view');
    root.addEventListener('click', function(e){
      var a=e.target.closest('a.btn');
      if (!a || !a.closest(travel ? '.tacts' : '.best') || a.protocol!=='https:' || a.hostname===location.hostname) return;
      report(a.relList.contains('sponsored')?'sponsored_click':'provider_click');
    },true);
  }
  if (document.readyState!=='complete') document.addEventListener('DOMContentLoaded',init,{once:true});
  else init();
})();
