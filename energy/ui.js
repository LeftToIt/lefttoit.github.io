/* Left To It energy hub: shared page code. Reads the form (or the link), runs EnergyCalc live as you type,
   shows the result as a bill and the same result as JSON for assistants. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  // Capture legacy link once, then remove the address data before any asynchronous action.
  var route = location.pathname.replace(/^\/tools\/tariff-checker\/?$/, '/energy/tariff/').replace(/^\/tools\/energy/, '/energy').replace(/index\.html$/, '').replace(/\/$/, '') || '/energy';
  var fields = {
    '/energy':'region postcode elec gas pay fuel payat now nowt run',
    '/energy/price-cap':'region postcode elec gas mineEu mineEd mineGu mineGd run',
    '/energy/heat-pump':'region postcode gas scop boilerEff hpUnit cook run',
    '/energy/solar':'region postcode kwp cost exportUnit importUnit elec battery yield selfUse run',
    '/energy/ev':'region postcode miles milesPerKwh offPeak mpg fuelPence run',
    '/energy/compare':'postcode supplier tariff ends exitFee pay elec gas smart ev solar heatpump',
    '/energy/tariff':'tab annual postcode region ev solar battery heatpump electricheat gas smart miles mpk kwp face day yield batt bkw beff heat htype curg curgs cur curs intel expnow expkwh charge evin s run now nowt monthly pay'
  };
  var QS=Object.create(null), hadQuery=!!location.search, allowed=(fields[route]||'').split(' ');
  var seen=Object.create(null), invalid=false;
  (location.search||'').replace(/^\?/,'').split('&').forEach(function(part){
    if(!part)return;
    try{var i=part.indexOf('='),k=decodeURIComponent((i<0?part:part.slice(0,i)).replace(/\+/g,' '));
      if(allowed.indexOf(k)<0||!k)return;
      if(seen[k]){delete QS[k];invalid=true;return;}seen[k]=true;
      var v=decodeURIComponent((i<0?'1':part.slice(i+1)).replace(/\+/g,' '));
      if(v.length>100||/[\x00-\x1f\x7f]/.test(v)){invalid=true;return;}
      QS[k]=/^\d{1,3}(,\d{3})+(\.\d+)?$/.test(v)?v.replace(/,/g,''):v;
    }catch(e){invalid=true;}
  });
  var hash=location.hash||'', publicAnchor=['#main','#out','#ways-h','#p-ai','#results-json','#ai-foot','#questions','#how-it-works','#more'].indexOf(hash)>=0;
  var target=hash&&document.getElementById(hash.slice(1));
  var anchor=(publicAnchor||(target&&/^(H[1-6]|SECTION|ARTICLE|NAV|MAIN)$/.test(target.tagName)))?hash:'';
  var scrubOK=true;
  try { if(hadQuery||location.hash!==anchor) history.replaceState(null,'',location.pathname+anchor); } catch(e){scrubOK=false}
  function ready(){
    var fs=document.querySelector('[data-energy-ready]'), help=$('energy-ready-help');
    if(!scrubOK)return false;
    if(invalid){var st=$('postcode-lookup-status')||$('tariff-postcode-status')||help;if(st){st.textContent='Some older link settings were invalid or duplicated and were ignored. Check your answers.';if(st===help){help.hidden=false;}}}
    if(fs)fs.disabled=false;if(help&&!(invalid&&!( $('postcode-lookup-status')||$('tariff-postcode-status'))))help.hidden=true;
    return true;
  }
  var C = window.EnergyCalc;
  function gbp(x) { return (x < 0 ? '-£' : '£') + Math.abs(Math.round(x)).toLocaleString('en-GB'); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function kwh(x) { return Math.round(x).toLocaleString('en-GB') + ' kWh'; }

  function fillRegions(sel) {
    var o = '<option value="">Not sure</option>';
    Object.keys(C.REGIONS).forEach(function (k) { o += '<option value="' + k + '">' + esc(C.REGIONS[k]) + '</option>'; });
    sel.innerHTML = o;
  }
  // Postcode to region: asks Octopus's public feed which electricity region a postcode is in. Nothing else is sent.
  function regionFromPostcode(pc) {
    pc = (pc || '').replace(/\s+/g, '').toUpperCase();
    if (!pc) return Promise.resolve(null);
    if(!/^[A-Z]{1,2}[0-9][A-Z0-9]?(?:[0-9][A-Z]{2})?$/.test(pc))return Promise.resolve(null);
    if (/^BT/.test(pc)) return Promise.resolve('NI'); // Northern Ireland: not under Ofgem's cap
    return fetch('https://api.octopus.energy/v1/industry/grid-supply-points/?postcode=' + encodeURIComponent(pc))
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) { var g = d && d.results && d.results[0] && d.results[0].group_id; return g ? g.replace(/^_/, '') : null; })
      .catch(function () { return 'offline'; });
  }
  var NIST = { on: false };   // true while the postcode is Northern Ireland: no Great Britain bill is shown (Gemini 20 Dec 04#8)
  var NI_MSG = 'Northern Ireland has its own regulator and isn\u2019t covered by Ofgem\u2019s price cap, so these Great Britain figures don\u2019t apply to you.';
  function wirePostcode(form, after) {
    var pc = form.elements.postcode, st = $('postcode-lookup-status');
    if (!pc) return;
    var btn=$('lookup-postcode'), ticket=0, fromLookup=false;
    if(!btn)return;
    pc.addEventListener('input',function(){ticket++;var stale=fromLookup||NIST.on;NIST.on=false;if(fromLookup){form.elements.region.value='';fromLookup=false;}st.className='';st.textContent=pc.value.trim()?'Choose Find my region to send your postcode to Octopus, or select the region manually.':'';if(stale)after();});
    if(form.elements.region)form.elements.region.addEventListener('change',function(){ticket++;NIST.on=false;fromLookup=false;st.textContent='';});
    btn.addEventListener('click', function () {
      var value=pc.value.trim(), id=++ticket;
      if(!value){st.className='err';st.textContent='Enter a postcode or choose a region.';return;}
      st.className='';st.textContent='Finding your region…';
      regionFromPostcode(value).then(function(r){
        if(id!==ticket)return;
        NIST.on=r==='NI';if(NIST.on)form.elements.region.value='';
        if(r&&C.REGIONS[r]){form.elements.region.value=r;fromLookup=true;st.textContent='Region: '+C.REGIONS[r]+'.';}
        else {st.className='err';st.textContent=r==='NI'?NI_MSG:r==='offline'?'The region lookup could not be reached. Pick your region from the list instead.':'That postcode was not found. Pick your region from the list instead.';}
        after();
      });
    });
  }

  function read(form) {
    var p = {};
    Array.prototype.forEach.call(form.elements, function (el) {
      if (!el.name || el.name === 'postcode') return;
      if (el.type === 'checkbox') p[el.name] = el.checked ? '1' : '0';
      else if (el.value !== '') p[el.name] = el.value;
    });
    return p;
  }
  var badLink = [];   // figures in the link a number box would not take: said, never silently swapped
  function prefill(form) {
    var any = false; badLink = [];
    Array.prototype.forEach.call(form.elements, function (el) {
      if (!el.name || QS[el.name] === undefined) return;
      any = true;
      if (el.type === 'checkbox') el.checked = QS[el.name] === '1'; else el.value = QS[el.name];
      if (el.type === 'number' && QS[el.name] !== '' && el.value === '') badLink.push({ el: el, text: 'Enter \u201c' + ((el.labels && el.labels[0] && el.labels[0].textContent) || el.name).trim() + '\u201d as a number: \u201c' + QS[el.name].slice(0, 20) + '\u201d from the link isn\u2019t one, so the typical figure is used for now.' });
    });
    return any;
  }
  /* Phone: a bar pinned to the bottom shows the headline result while the result itself is off screen. */
  function peek(out) {
    var a = document.createElement('a'); a.className = 'peek'; a.href = '#' + out.id; a.hidden = true; document.body.appendChild(a);
    var seen = false;
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { seen = es[0].isIntersecting; a.hidden = seen || !a.innerHTML; }).observe(out);
    return function () {
      var b = out.querySelector('.total b, .stat b'), l = out.querySelector('.total span, .stat span');
      var d = out.querySelector('[data-peek]');
      a.innerHTML = b ? '<span>' + esc(d ? d.getAttribute('data-peek') : (l ? l.textContent : 'Your result')) + '</span><b>' + esc(b.textContent) + '</b>' : '';
      a.hidden = seen || !b;
    };
  }
  function debounce(fn, ms) { var t; return function () { clearTimeout(t); t = setTimeout(fn, ms); }; }

  /* page: { tool, render(result, helpers) -> html, shape(params) -> params for calc } */
  window.EnergyPage = function (page) {
    var form = $('f'), out = $('out'), status = $('status');
    if (form.elements.region) fillRegions(form.elements.region);
    var touched = prefill(form);
    var last = null, showPeek = peek(out), pcErr = '';
    function run() {
      var p = read(form);
      if (NIST.on) {
        status.className = 'err'; status.textContent = NI_MSG;
        last={region:'Northern Ireland',error:NI_MSG};
        out.innerHTML='<p class="warnbox"><b>Not covered:</b> '+esc(NI_MSG)+'</p><details class="data"><summary>Results as data</summary><pre id="results-json"></pre></details>';
        $('results-json').textContent=JSON.stringify(last,null,1);
        out.hidden = false; showPeek(); return;
      }
      if (page.shape) p = page.shape(p);
      try { last = C[page.tool](p); } catch (err) { status.className = 'err'; status.textContent = 'That didn’t work: ' + err.message; return; }
      last.example = !touched; if (pcErr && !form.elements.region.value) (last.warnings = last.warnings || []).push(pcErr);
      badLink.forEach(function (b) { if (b.el.value === '') (last.warnings = last.warnings || []).push(b.text); });
      last.page = location.origin + location.pathname;
      last.checkedAt = new Date().toISOString();
      out.innerHTML = '<p class="stamp">' + (touched ? 'Worked out on your numbers.' : 'Example: a typical home, from Ofgem\'s typical use and the price cap ' + esc(last.period || (C.CAPS && C.CAPS[0] ? C.CAPS[0].label : '')) + '. Change any answer to yours.') + '</p>' +   // B10: example labelled with a named, dated source (13 Dec 2026)
        (last.warnings && last.warnings.length ? '<p class="warnbox"><b>Check this:</b> ' + last.warnings.map(esc).join(' ') + '</p>' : '') +
        page.render(last, { gbp: gbp, esc: esc, kwh: kwh }) +
        '<p class="fine">Estimates, not quotes. Check with your supplier or installer before you decide.</p>' +
        '<details class="data"><summary>Results as data</summary><pre id="results-json"></pre><button class="copy" id="copy" type="button">Copy results</button></details>';
      $('results-json').textContent = JSON.stringify(last, null, 1);
      $('copy').onclick = function () { (function(b,t){function say(ok){b.textContent=ok?'Copied':'Copy failed: select the text above'}
    function old(){var a=document.createElement('textarea'),ok=false;a.value=t;a.setAttribute('readonly','');a.style.cssText='position:fixed;top:0;opacity:0';document.body.appendChild(a);a.select();try{ok=document.execCommand('copy')}catch(x){}a.remove();b.focus();say(ok)}
    try{if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(t).then(function(){say(true)},old);else old()}catch(x){old()}})(this, JSON.stringify(last, null, 1)); };
      var notes = Array.prototype.filter.call(out.querySelectorAll('p.small'), function (x) { return !x.querySelector('b'); });
      if (notes.length) { var d = document.createElement('details'); d.className = 'worked'; d.innerHTML = '<summary>How this was worked out</summary>'; notes.forEach(function (x) { d.appendChild(x); }); var fine = out.querySelector('.fine'); out.insertBefore(d, fine); }
      out.hidden = false; showPeek();

    }
    // WebMCP (12 Dec 2026): lets an assistant in the browser run this checker. Read-only; the sums run on this device.
    try { if (document.modelContext && document.modelContext.registerTool) { var props = {};
      Array.prototype.forEach.call(form.elements, function (el) { if (el.name && el.type !== 'submit' && el.type !== 'button' && el.type !== 'file')
        props[el.name] = { type: el.type === 'checkbox' ? 'boolean' : 'string', description: el.name==='postcode'?'Only provide with the person’s approval: this explicit lookup sends the postcode directly to Octopus. Prefer their region if known.':((el.labels && el.labels[0] && el.labels[0].textContent) || el.name).trim().slice(0, 120) }; });
      document.modelContext.registerTool({ name: 'check_' + page.tool, description: document.title + '. Returns the results as JSON. Estimates, not quotes.',
        inputSchema: { type: 'object', properties: props }, annotations: { readOnlyHint: true },
        execute: async function (a) { if(!scrubOK)return JSON.stringify({error:'Calculator privacy setup failed. Reload.'}); a = a || {}; NIST.on=false; Object.keys(props).forEach(function (k) { var el = form.elements[k]; if (a[k] === undefined) return; if (el.type === 'checkbox') el.checked = !!a[k]; else el.value = String(a[k]).slice(0, 40); });
          if(a.postcode&&!C.REGIONS[a.region]&&form.elements.region){var r=await regionFromPostcode(String(a.postcode)).catch(function(){return null;});if(r==='NI'){NIST.on=true;form.elements.region.value='';run();return JSON.stringify({region:'Northern Ireland',error:NI_MSG});}if(r&&C.REGIONS[r])form.elements.region.value=r;else return JSON.stringify({error:'Postcode lookup failed. Provide a region.'});}   // never a GB bill for a BT postcode (Gemini 13 Dec 04#10)
          touched = true; run(); return JSON.stringify(last); } }); } } catch (e) { console.warn('webmcp', e); }
    var later = debounce(run, 200);
    form.addEventListener('input', function (e) { if (e.target.name !== 'postcode') { touched = true; later(); } });
    form.addEventListener('change', function (e) { if (e.target.name !== 'postcode') { if (e.target.name === 'region' && e.target.value) NIST.on = false; touched = true; run(); } });
    form.addEventListener('submit', function (e) { e.preventDefault(); touched = true; run(); });
    wirePostcode(form, function () { touched = true; run(); });
    if(QS.postcode && form.elements.postcode){form.elements.postcode.value=QS.postcode;if(!QS.region)$('postcode-lookup-status').textContent='Older link: postcode removed from the address. Choose Find my region or select a region.';}
    if(ready())run();
  };
  window.EnergyUI = { ready: ready, safe:function(){return scrubOK;}, hadQuery: hadQuery, NI_MSG: NI_MSG, NI: NIST, $: $, QS: QS, gbp: gbp, esc: esc, kwh: kwh, regionFromPostcode: regionFromPostcode, fillRegions: fillRegions, peek: peek, wirePostcode: wirePostcode, debounce: debounce };
})();
