/* Do it once, or keep watching (27 Dec 2026). On guides with two kinds of prompt, a tap swaps the prompt for the other one.
   Nothing is sent. The pick is kept for this visit only (sessionStorage), so the next guide opens on the same kind. */
(function () {
  'use strict';
  var box = document.querySelector('[data-lti-ai]'), data = box && box.querySelector('.lti-ai-data'), d;
  if (!data) return;
  try { d = JSON.parse(data.textContent); } catch (e) { return; }
  var pre = box.querySelector('.copy pre'), pv = box.querySelector('.lti-pv'), tip = box.querySelector('.lti-ai-tip'), br = box.querySelector('.lti-ai-br'),
      chips = box.querySelectorAll('.lti-ai-chip'), opens = box.querySelectorAll('.lti-ai-opens'), first = box.getAttribute('data-first');
  box.classList.add('lti-ai-on');
  function short(t) { if (t.length <= 170) return t; t = t.slice(0, 170); return t.slice(0, t.lastIndexOf(' ')) + ' …'; }
  function pick(k) {
    if (!d.p[k]) k = first;
    for (var i = 0; i < chips.length; i++) chips[i].setAttribute('aria-pressed', chips[i].getAttribute('data-kind') === k ? 'true' : 'false');
    pre.textContent = d.p[k]; pre.scrollTop = 0;
    if (pv) pv.textContent = short(d.p[k]);
    tip.textContent = d.t[k];
    if (br) br.hidden = !/\[[^\]]+\]/.test(d.p[k]);
    for (i = 0; i < opens.length; i++) opens[i].hidden = opens[i].getAttribute('data-kind') !== k;
  }
  box.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.lti-ai-reset, .lti-ai-chip'), k;
    if (!b) return;
    if (b.classList.contains('lti-ai-reset')) { try { sessionStorage.removeItem('lti-kind'); } catch (x) {} pick(first); return; }
    k = b.getAttribute('data-kind'); pick(k);
    try { sessionStorage.setItem('lti-kind', k); } catch (x) {}
  });
  var was = null;
  try { was = sessionStorage.getItem('lti-kind'); } catch (e) {}
  if (was) pick(was);
})();
