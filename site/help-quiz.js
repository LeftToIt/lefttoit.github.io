/* "How can we help?" on the home page, 19 Dec 2026. Left To It.
   Tick what you want, get one prompt for all of it. Runs in the browser only: nothing ticked is sent or stored. The AI you
   pick is remembered for this visit only, so the guides open on it too (same key as ai-picker.js).
   Links can open with tasks ticked: /?t=trains,energy */
(function () {
  'use strict';
  var d = document, box = d.querySelector('.hq'); if (!box) return;
  var data = JSON.parse(d.getElementById('hq-data').textContent), T = {}, open, picks, who, example, timer;
  data.tasks.forEach(function (t) { T[t.id] = t; });
  function $(s) { return box.querySelector(s); }
  function all(s) { return [].slice.call(box.querySelectorAll(s)); }
  function plural(n) { return n + (n === 1 ? ' task' : ' tasks'); }

  function kept() { try { var k = sessionStorage.getItem('lti-ai'); return data.who[k] ? k : ''; } catch (e) { return ''; } }
  function start(ids) {
    open = {}; picks = {}; who = kept() || 'muse';
    ids.forEach(function (id) { picks[id] = 1; open[T[id].group] = 1; });
  }
  function isPage(t) { return !t.steps.length; }   // a pick that opens one of our pages and needs no prompt
  function count(c) {
    var g = c.filter(isPage).length, n = c.length - g;
    return [n || !g ? plural(n) : '', g ? g + (g === 1 ? ' page' : ' pages') : ''].filter(Boolean).join(' and ');
  }
  function chosen() { return data.tasks.filter(function (t) { return picks[t.id]; }); }
  function readsEmail(s) { return /\bemails?\b/i.test(s) && /^(search|find|list|look|check|read|scan)\b/i.test(s); }
  function make(tasks) {
    var out = ["Hi. I'd like your help with " + plural(tasks.length) + '.', ''];
    tasks.forEach(function (t, i) {
      var b = [(i + 1) + '. ' + t.title].concat(t.steps.map(function (s) { return '   - ' + (who === 'gemini' && readsEmail(s) ? '@Gmail ' : '') + s; }), ['   Show me: ' + t.output]);
      if (who === 'claude') b = ['<task>'].concat(b, ['</task>']);
      out = out.concat(b, ['']);
    });
    return out.concat([data.closing]).join('\n');
  }
  function byHand(text) { var a = d.createElement('textarea'); a.value = text; a.style.cssText = 'position:fixed;opacity:0'; d.body.appendChild(a); a.select(); d.execCommand('copy'); a.remove(); }
  function press(sel, attr, on) { all(sel).forEach(function (b) { b.setAttribute('aria-pressed', on(b.getAttribute(attr)) ? 'true' : 'false'); }); }

  // main, more, to: what the bar at the bottom of the screen says after a tap, and where it takes you
  function draw(main, more, to) {
    var c = chosen(), n = c.length, ask = c.filter(function (t) { return !isPage(t); }), any = Object.keys(open).length;
    press('.hq-want', 'data-want', function (k) { return open[k]; });
    press('.hq-task', 'data-task', function (k) { return picks[k]; });
    press('.hq-who', 'data-who', function (k) { return k === who; });
    all('.hq-group').forEach(function (g) { g.hidden = !open[g.getAttribute('data-group')]; });
    $('.hq-none').hidden = !!any;
    $('.hq-out').hidden = n > 0 && !ask.length;
    var text = ask.length ? make(ask) : 'Tick a task above. Your prompt shows up here.';
    $('.hq-pre').textContent = text;
    var copy = $('.hq-copy'); copy.disabled = !ask.length; copy.setAttribute('data-lti-copy', ask.length ? text : '');
    var o = $('.hq-open'); o.href = data.who[who].url; o.textContent = 'Open ' + data.who[who].name;
    all('.hq-links li').forEach(function (li) { li.hidden = !picks[li.getAttribute('data-id')]; });
    all('[data-for]').forEach(function (p) { p.hidden = p.getAttribute('data-for') !== who; });
    $('.hq-go').hidden = !n;
    if (main === false) return;   // switching assistant leaves the bar as it is
    var bar = $('.hq-bar');
    $('.hq-main').textContent = main || (n ? count(c) + ' picked' + (example ? ' as an example' : '') : 'No tasks picked yet');
    $('.hq-more').textContent = more || (ask.length ? 'Your prompt is ready below' : n ? 'Open your pages below' : 'Tick one and your prompt appears');
    bar.setAttribute('href', to || (ask.length ? '#hq-prompt' : n ? '#hq-go' : '#hq-tasks'));
    bar.classList.toggle('hq-still', example && !main);   // the starter example does not float over the page
    if (main) { bar.classList.remove('hq-pulse'); void bar.offsetWidth; bar.classList.add('hq-pulse'); }
  }

  box.addEventListener('click', function (ev) {
    var b = ev.target.closest('button'); if (!b || !box.contains(b)) return;
    var k, n;
    if (b.classList.contains('hq-want')) {
      k = b.getAttribute('data-want');
      // Opening a new category replaces the starter example, never shared or personal picks.
      if (example && !open[k]) { picks = {}; open = {}; }
      example = false; var g = data.groups[k];
      if (open[k]) {
        delete open[k]; data.tasks.forEach(function (t) { if (t.group === k) delete picks[t.id]; });
        n = chosen().length; draw(g + ': closed', n ? count(chosen()) + ' still picked' : 'No tasks picked now');
      } else {
        open[k] = 1; n = data.tasks.filter(function (t) { return t.group === k; }).length;
        draw(g + ': ' + n + ' to choose from', 'Tick the ones that fit you, below', '#hq-g-' + k);
      }
    } else if (b.classList.contains('hq-task')) {
      k = b.getAttribute('data-task');
      if (example && !picks[k]) picks = {};
      example = false;
      if (picks[k]) delete picks[k]; else picks[k] = 1;
      n = chosen().length;
      var pg = isPage(T[k]);
      draw(n ? count(chosen()) + ' picked' : 'No tasks picked now', !n ? 'Tick one and your prompt appears' :
        T[k].chip + (picks[k] ? (pg ? ': link added below' : ' is in your prompt') : (pg ? ': link removed' : ' is out of your prompt')),
        picks[k] && pg ? '#hq-go' : '');
    } else if (b.classList.contains('hq-who')) { who = b.getAttribute('data-who'); try { sessionStorage.setItem('lti-ai', who); } catch (e) {} draw(false); }
    else if (b.classList.contains('hq-reset')) { example = true; try { sessionStorage.removeItem('lti-ai'); } catch (e) {} start(data.start); draw('Back to the example', 'Tap what you want to change it'); }
    else if (b.classList.contains('hq-share')) {
      var u = 'https://lefttoit.com/#t=' + chosen().map(function (t) { return t.id; }).join(',');   // after the #: never sent to the web host
      var done = function () { b.textContent = 'Link copied'; clearTimeout(timer); timer = setTimeout(function () { b.textContent = 'Share my picks'; }, 2000); };
      if (navigator.share) navigator.share({ title: 'Left To It', text: 'One prompt for all of this', url: u }).catch(function () {});
      else if (navigator.clipboard) navigator.clipboard.writeText(u).then(done, function () { byHand(u); done(); });
      else { byHand(u); done(); }
    }
  });

  all('.hq-group').forEach(function (g) { g.id = 'hq-g-' + g.getAttribute('data-group'); });
  var m = /^#t=([a-z,%C0-9]+)/i.exec(location.hash) || /[?&]t=([a-z,%C0-9]+)/i.exec(location.search), ids = m ? decodeURIComponent(m[1]).split(',').filter(function (id, i, a) { return T[id] && a.indexOf(id) === i; }) : [];
  example = !ids.length; start(ids.length ? ids : data.start);
  d.documentElement.classList.add('hqjs'); draw();
  if (ids.length && (!location.hash || /^#t=/.test(location.hash))) box.scrollIntoView();
})();
