/* Prompt maker (/prompt-maker/), 14 Dec 2026. Left To It.
   Turns one of our tasks and three quick answers into a ready-to-paste prompt for Muse, ChatGPT, Claude or Gemini.
   Everything happens on this page: nothing you pick or type is sent anywhere or stored.
   The same make() runs at build time (node) so the page opens already showing an example prompt. */
(function (root) {
  'use strict';

  var HOW = {
    show: "Only find and show me. Don't draft, change or send anything.",
    draft: "Draft anything that needs sending, but don't send it.",
    'do': "Once I say yes, do it and keep going until it's finished."
  };
  var LOOK = {
    email: 'You can search my email.',
    both: 'You can search my email and calendar.',
    ask: "Don't look in my accounts. Ask me short questions instead, one at a time."
  };
  var OFTEN = {
    once: '',
    month: "Do this again on the 1st of every month and only tell me what's new. If you can't repeat tasks on a schedule, set me a reminder instead.",
    week: "Do this again every Monday and only tell me what's new. If you can't repeat tasks on a schedule, set me a reminder instead."
  };
  var CHECK = 'Check in with me before you buy, book, send, cancel or sign up to anything.';

  function lc(s) { return s.charAt(0).toLowerCase() + s.slice(1); }
  function clean(s) { return String(s || '').replace(/[\u0000-\u001f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 200); }

  function rules(g, o, affiliate) {
    var r = [LOOK[o.look], HOW[o.how], CHECK];
    if (affiliate && g.affiliateNeed) r.push(g.affiliateNeed);
    if (!g.once && OFTEN[o.often]) r.push(OFTEN[o.often]);
    if (clean(o.extra)) r.push('Something to know: ' + clean(o.extra));
    return r;
  }

  function make(g, o, who, affiliate) {
    var steps = affiliate && g.paidSteps ? g.paidSteps : g.steps, r = rules(g, o, affiliate), i, out = [];
    if (who === 'muse') {
      out.push('Hi Muse. I want to ' + lc(g.title) + '.', '');
      for (i = 0; i < steps.length; i++) out.push((i + 1) + '. ' + steps[i]);
      out.push('', 'When you\'re done: ' + lc(g.output), '', r.join(' '));
    } else if (who === 'chatgpt') {
      out.push('Goal: ' + g.title + '.', '', 'Steps:');
      for (i = 0; i < steps.length; i++) out.push((i + 1) + '. ' + steps[i]);
      out.push('', 'What I want back: ' + g.output, '', 'Rules:');
      for (i = 0; i < r.length; i++) out.push('- ' + r[i]);
    } else if (who === 'claude') {
      out.push('Please help me with this task.', '', '<goal>' + g.title + '.</goal>', '', '<steps>');
      for (i = 0; i < steps.length; i++) out.push((i + 1) + '. ' + steps[i]);
      out.push('</steps>', '', '<output>' + g.output + '</output>', '', '<rules>');
      for (i = 0; i < r.length; i++) out.push('- ' + r[i]);
      out.push('</rules>');
    } else {   // gemini
      out.push('Goal: ' + g.title + '.');
      if (o.look === 'email') out.push('Use @Gmail for this.');
      if (o.look === 'both') out.push('Use @Gmail and @Google Calendar for this.');
      out.push('', 'Steps:');
      for (i = 0; i < steps.length; i++) out.push((i + 1) + '. ' + steps[i]);
      out.push('', 'Give me: ' + g.output, '', 'Ground rules:');
      for (i = 0; i < r.length; i++) out.push('- ' + r[i]);
    }
    return out.join('\n');
  }

  var api = { make: make };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; return; }

  /* ---------- the page ---------- */
  var d = root.document, box = d.querySelector('.pm');
  if (!box) return;
  var data = JSON.parse(d.getElementById('pm-data').textContent);
  var G = {}, i;
  for (i = 0; i < data.goals.length; i++) G[data.goals[i].id] = data.goals[i];
  var DEF = data.start;
  var st = {}, touched = false;

  function reset() {
    st = { group: DEF.group, goal: DEF.goal, how: DEF.how, look: DEF.look, often: DEF.often, who: DEF.who, extra: '' };
  }
  reset();
  var q = /[?&]task=([a-z-]+)/.exec(root.location.search);
  if (q && Object.prototype.hasOwnProperty.call(G, q[1])) { st.goal = q[1]; st.group = G[q[1]].group; st.often = G[q[1]].often || 'once'; touched = true; }

  var $ = function (s) { return box.querySelector(s); }, $$ = function (s) { return box.querySelectorAll(s); };
  var pre = $('.pmout'), copy = $('.pmcopy'), open = $('.pmopen'), lbl = $('.pmlbl'), tip = $('.pmtip'), next = d.querySelector('.pmnext'), extra = $('#pmx');

  function press(sel, attr, val) {
    var b = $$(sel);
    for (var k = 0; k < b.length; k++) {
      var on = b[k].getAttribute(attr) === val;
      b[k].setAttribute(b[k].getAttribute('role') === 'tab' ? 'aria-selected' : 'aria-pressed', on ? 'true' : 'false');
      if (b[k].getAttribute('role') === 'tab') b[k].tabIndex = on ? 0 : -1;
    }
  }

  function a(href, text) {
    var e = d.createElement('a'); e.href = href; e.textContent = text;
    if (/^https?:/.test(href)) { e.rel = 'noopener noreferrer'; e.target = '_blank'; }
    return e;
  }

  function draw() {
    var g = G[st.goal], who = data.who[st.who];
    press('.pmgrp', 'data-grp', st.group);
    var tasks = $$('.pmtask');
    for (var k = 0; k < tasks.length; k++) tasks[k].hidden = tasks[k].getAttribute('data-grp') !== st.group;
    press('.pmtask', 'data-goal', st.goal);
    press('[data-how]', 'data-how', st.how);
    press('[data-look]', 'data-look', st.look);
    press('[data-often]', 'data-often', st.often);
    press('.pmwho', 'data-who', st.who);
    $('.pmoften').hidden = !!g.once;
    var p = make(g, st, st.who);
    pre.textContent = p;
    copy.setAttribute('data-lti-copy', p);
    var paid = $('.pmaffcopy'), note = $('.pmaffnote');
    if (paid && note) {
      paid.parentElement.hidden = note.hidden = !g.affiliateNeed;
      copy.textContent = g.affiliateNeed ? 'Copy plain prompt' : 'Copy prompt';
      if (g.affiliateNeed) paid.setAttribute('data-lti-copy', make(g, st, st.who, true));
      else paid.removeAttribute('data-lti-copy');
    }
    open.href = who.url; open.textContent = 'Open ' + who.name;
    tip.textContent = who.tip;
    lbl.textContent = (touched ? 'Your prompt for ' : 'Example prompt for ') + who.name;
    if (next) {
      while (next.childNodes.length > 1) next.removeChild(next.lastChild);
      next.appendChild(a(g.guide, g.guideLabel));
      if (g.link) next.appendChild(a(g.link, g.linkLabel));
      next.appendChild(a('/guides/', 'Every task'));
    }
  }

  function pick(e) {
    var b = e.target.closest('button');
    if (!b || !box.contains(b)) return;
    if (b.classList.contains('pmrs')) { reset(); touched = false; if (extra) extra.value = ''; draw(); return; }
    if (b.classList.contains('pmcopy') || b.classList.contains('pmaffcopy')) return;
    if (b.hasAttribute('data-grp') && b.classList.contains('pmgrp')) {
      st.group = b.getAttribute('data-grp');
      if (G[st.goal].group !== st.group) { for (var id in G) if (G[id].group === st.group) { st.goal = id; break; } st.often = G[st.goal].often || 'once'; }
    } else if (b.hasAttribute('data-goal')) { st.goal = b.getAttribute('data-goal'); st.often = G[st.goal].often || 'once'; }
    else if (b.hasAttribute('data-how')) st.how = b.getAttribute('data-how');
    else if (b.hasAttribute('data-look')) st.look = b.getAttribute('data-look');
    else if (b.hasAttribute('data-often')) st.often = b.getAttribute('data-often');
    else if (b.hasAttribute('data-who')) st.who = b.getAttribute('data-who');
    else return;
    touched = true; draw();
  }
  box.addEventListener('click', pick);
  if (extra) extra.addEventListener('input', function () { st.extra = extra.value; touched = true; draw(); });
  var tl = $('.pmwhos');
  if (tl) tl.addEventListener('keydown', function (e) {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    var t = [].slice.call($$('.pmwho')), n = t.indexOf(d.activeElement);
    if (n < 0) return;
    n = (n + (e.key === 'ArrowRight' ? 1 : t.length - 1)) % t.length;
    t[n].focus(); t[n].click(); e.preventDefault();
  });
  d.documentElement.classList.add('pmjs');
  draw();
})(typeof window !== 'undefined' ? window : this);
