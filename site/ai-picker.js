/* Pick your AI (22 Dec 2026). One prompt box on each guide; tapping an AI rewrites it for that AI.
   Nothing is sent. The choice is kept for this visit only (sessionStorage), so the next guide opens on the same AI. */
(function () {
  'use strict';
  var box = document.querySelector('[data-lti-ai]');
  if (!box) return;
  var d;
  try { d = JSON.parse(box.querySelector('.lti-ai-data').textContent); } catch (e) { return; }
  var pre = box.querySelector('.copy pre'), pv = box.querySelector('.lti-pv'), lbl = box.querySelector('.lti-ai-lbl'),
      tip = box.querySelector('.lti-ai-tip span'), who = box.querySelector('.lti-ai-who'), open = box.querySelector('.lti-ai-open'),
      btn = box.querySelector('.copy .bar button'), chips = box.querySelectorAll('.lti-ai-chip');
  var more = [], mb = document.querySelectorAll('[data-lti-ai-more]');
  for (var q = 0; q < mb.length; q++) {
    try { more.push({ d: JSON.parse(mb[q].querySelector('.lti-ai-data').textContent), pre: mb[q].querySelector('pre'), lbl: mb[q].querySelector('.lti-ai-lbl') }); } catch (e) {}
  }
  box.classList.add('lti-ai-on');
  function short(t) { if (t.length <= 170) return t; t = t.slice(0, 170); return t.slice(0, t.lastIndexOf(' ')) + ' …'; }
  function pick(id, keep) {
    if (!d.p[id]) return;
    for (var i = 0; i < chips.length; i++) chips[i].setAttribute('aria-pressed', chips[i].getAttribute('data-ai') === id ? 'true' : 'false');
    pre.textContent = d.p[id];
    if (pv) pv.textContent = short(d.p[id]);
    lbl.textContent = 'Copy for ' + d.n[id];
    btn.setAttribute('aria-label', 'Copy the prompt for ' + d.n[id]);
    tip.textContent = d.t[id] || '';
    who.textContent = 'Can ' + d.n[id] + ' do it?';
    open.href = d.u[id]; open.textContent = 'Open ' + d.n[id];
    for (var k = 0; k < more.length; k++) { var m = more[k]; if (!m.d[id]) continue; m.pre.textContent = m.d[id]; m.lbl.textContent = d.n[id];   /* name only: the step cards are narrow and a label must stay on one line (UI rule C6) */ }
    if (keep) { try { sessionStorage.setItem('lti-ai', id); } catch (e) {} }
  }
  box.addEventListener('click', function (e) {
    var c = e.target.closest && e.target.closest('.lti-ai-chip');
    if (c) pick(c.getAttribute('data-ai'), true);
  });
  var was = null;
  try { was = sessionStorage.getItem('lti-ai'); } catch (e) {}
  pick(was && d.p[was] ? was : chips[0].getAttribute('data-ai'), false);   // also labels the prompts further down
})();
