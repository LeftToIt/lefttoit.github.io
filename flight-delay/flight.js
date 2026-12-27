/* Flight delay money checker (Left To It). Plain ES5, runs under script-src 'self'. Nothing typed leaves the page.
   Rules: UK261 (CAA delays page and CAA "which flights" table), EU261 (EU Your Europe page), read 13 Dec 2026.
   Must match owed() in build_flight.py. */
(function () {
  var A = {}, from = null, to = null, EX = false, dataUnavailable = false, provenance = {from:'missing',to:'missing',airline:'missing',delay:'missing',cause:'missing'};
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
    var options = r.owed.map(function(o){return o.law + ': ' + o.cur + o.n;}).join(' OR ');
    return "To the airline's claims team,\n\nPlease review my potential delay compensation for flight [flight number], " + dep.name + ' to ' + arr.name + ', on [date]. Booking reference: [reference]. Passengers: [names].\n' +
      'My verified final arrival delay was [actual delay]. The checker estimates possible compensation per passenger, subject to eligibility: ' + options +
      '. These are alternative regimes, not cumulative. I am asking for one compensation assessment only and will disclose any prior compensation or claim. Please explain the cause and any extraordinary circumstances and measures taken.\n\n[Your name]';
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
  function step(t) { var s = $('fd-step'); if (s) s.textContent = t; }
  function show() {
    var out = $('fd-out'), lateRaw = $('fd-late').value, late = +lateRaw, why = $('fd-why').value, al = $('fd-airline').value;
    var explicit = function(k){return /^(query|user)$/.test(provenance[k]);};
    var route = !!(from && to && from.id !== to.id && isFinite(from.lat) && isFinite(from.lon) && isFinite(to.lat) && isFinite(to.lon));
    var choices = /^(2|3|4)$/.test(lateRaw) && /^(uk|eu|other)$/.test(al);
    var complete = route && choices && !EX && ['from','to','airline','delay'].every(explicit);
    var band = choices ? (late===2?'under_3_hours':late===3?'3_to_under_4_hours':'4_hours_or_more') : null;
    var cause = why==='no'?'possible_extraordinary':why==='pay'?'possible_airline_fault':'unknown';
    var r = route && choices && (complete || EX) ? owed(from,to,al,late) : null;
    var status = dataUnavailable?'data_unavailable':!route ? (from && to?'invalid_route':'incomplete_inputs') : !complete && !EX?'incomplete_inputs':EX?'example':!r.uk&&!r.eu?'outside_calculator_scope':late<3?'below_delay_threshold':why==='no'?'needs_cause_review':'needs_cause_review';
    var action = !complete||!r||!r.owed.length?'none':why==='no'?'ask_airline_for_evidence':'review_with_airline';
    var res = {schema_version:2,from:from?from.id.toUpperCase():null,to:to?to.id.toUpperCase():null,airline:/^(uk|eu|other)$/.test(al)?al:null,
      km:r?r.km:null,uk261:r?r.uk:null,eu261:r?r.eu:null,valid_route:route,example:EX,inputs_complete:complete,input_source:Object.assign({},provenance),
      arrival_delay_band:band,cause_status:cause,eligibility_status:status,entitlement_confirmed:false,possible_amounts_each:r?r.owed:[],
      claim_once:true,amounts_are_alternatives:true,requires_review:['actual_final_arrival','operating_carrier','booking_and_travel_evidence','delay_cause','prior_compensation'],action:action,owed_each:[],hours_late:null};
    $('results-json').textContent = JSON.stringify(res);
    step('Check actual final arrival, carrier, cause and prior compensation before asking the airline.');
    if (dataUnavailable) {out.innerHTML='<p>Airport data unavailable. No estimate yet. Try reloading.</p>';return;}
    if (!route) { out.innerHTML = from && to ? '<p>Pick two different airports.</p>' : '<p>Choose both airports. No estimate yet.</p>'; return; }
    if (!complete && !EX || !r) { out.innerHTML='<p>Confirm both airports, the operating airline and your arrival delay. No estimate yet.</p>'; return; }
    var demo=EX?'<p class="fd-ex">Example only: London Gatwick to Malaga. Choose both airports, airline and arrival delay for your own flight.</p>':'';
    if (!r.uk && !r.eu) { out.innerHTML=demo+'<b class="big">Outside this checker</b><p>Check the rules where you flew from.</p>'; return; }
    if (late<3) {out.innerHTML=demo+'<b class="big">No estimated delay compensation in this band</b><p>Other care or expense rights may still apply.</p>';return;}
    var both=r.owed.length>1?'<p>Possible alternatives: claim once, under one ('+r.owed.map(function(x){return esc(x.cur+x.n);}).join(' or ')+'). Do not add them together.</p>':'';
    var amounts=r.owed.map(function(o){return esc(o.cur+o.n);}).join(' or ');
    out.innerHTML=demo+'<b class="big">Possible '+amounts+' each</b><p>Conditional estimate, not confirmed entitlement. '+fmt(r.km)+' km. Confirm the actual final arrival, operating airline and cause.</p>'+both;
    if (EX) return;
    if (why==='no') {out.innerHTML='<p><b>Likely no compensation if extraordinary circumstances are proven.</b> Ask the airline to explain the cause and reasonable measures taken.</p><p>Hypothetical amount if eligible: '+amounts+' each. Conditional estimate, not confirmed entitlement.</p>'+both;step('Ask the airline for evidence before deciding whether to claim.');return;}
    var prompt='Find my booking in my email. Check actual final arrival delay, operating carrier, booking and travel evidence, the cause and any previous compensation or claim. Draft one conditional request for review under one applicable regime. Show me before you send anything.';
    step('Review the evidence and draft one request to the airline if appropriate.');
    out.innerHTML+='<p><b>Review first, then use the airline’s own form:</b> '+forms(al)+'</p>'+
      '<details><summary>Draft an enquiry: letter to copy</summary><div class="fd-letter" id="fd-letter">'+esc(letter(r,from,to))+'</div>'+
      '<button type="button" class="fd-copy" data-copy="fd-letter">Copy letter</button>'+
      '<p>Or ask your assistant to draft it for your review:</p><div class="fd-letter" id="fd-prompt">'+esc(prompt)+'</div>'+
      '<button type="button" class="fd-copy" data-copy="fd-prompt">Copy prompt</button></details>';
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('button.fd-copy'); if (!b) return;
    var t = $(b.getAttribute('data-copy')).textContent;
    if (navigator.clipboard) navigator.clipboard.writeText(t).then(function () { b.textContent = 'Copied'; });
  });
  // Details in a link go after # so the browser never sends them. Older links with ? still work: they are moved after # on opening.
  function raw() {
    var h=location.hash.replace(/^#/,''); if (/(^|&)(from|to|airline|late)=/.test(h)) return h;
    var s=(location.search||'').replace(/^\?/,'');
    if (!/(^|&)(from|to|airline|late)=/.test(s)) return '';
    if (window.history && history.replaceState) history.replaceState(null,'',location.pathname+'#'+s);
    return s;
  }
  function query(text) {
    var fields=Object.create(null), invalid=Object.create(null);
    text.split('&').filter(Boolean).forEach(function(part){
      var i=part.indexOf('='), k='', v='';
      try {k=decodeURIComponent(i<0?part:part.slice(0,i));} catch(e) {return;}
      try {v=decodeURIComponent(i<0?'':part.slice(i+1));} catch(e) {invalid[k]=true;return;}
      if (Object.prototype.hasOwnProperty.call(fields,k)) invalid[k]=true;
      else fields[k]=v;
    });
    return {fields:fields,invalid:invalid};
  }
  var NONE = 'Airport not found. Try the city name or 3-letter code.';
  function start(items) {
    items.forEach(function(i){A[i.id]=i;});
    var given=raw(), q=query(given), f=q.fields, bad=q.invalid;
    function set(key,valid){var qkey=key==='delay'?'late':key;provenance[key]=bad[qkey]||Object.prototype.hasOwnProperty.call(f,qkey)&&!valid?'invalid':valid?'query':'missing';}
    var al=!bad.airline&&/^(uk|eu|other)$/.test(f.airline||'')?f.airline:'';
    var h=typeof f.late==='string'&&/^\d+(?:\.\d+)?$/.test(f.late)&&!bad.late?Number(f.late):NaN;
    var lt=isFinite(h)&&h>=0?(h>=4?'4':h>=3?'3':'2'):'';
    var f0=!bad.from&&/^[a-z]{3}$/i.test(f.from||'')?(f.from||'').toLowerCase():'',t0=!bad.to&&/^[a-z]{3}$/i.test(f.to||'')?(f.to||'').toLowerCase():'';
    set('from',!!A[f0]);set('to',!!A[t0]);set('airline',!!al);set('delay',!!lt);
    if (!given) {EX=true;f0='lgw';t0='agp';al='uk';lt='4';['from','to','airline','delay'].forEach(function(k){provenance[k]='example';});}
    $('fd-airline').value=al;$('fd-late').value=lt;
    function select(k,it,how) {
      if(k==='from')from=it||null;else to=it||null;
      if(how!=='initial'){
        if(EX){EX=false;['airline','delay'].forEach(function(v){if(provenance[v]==='example'){provenance[v]='missing';$(v==='airline'?'fd-airline':'fd-late').value='';}});}
        provenance[k]=it?'user':'missing';
      }
      show();
    }
    LTIPicker.mount($('fd-from'),{items:items,label:'Flying from',notFound:NONE,topTiles:['lhr','lgw','man','stn','bhx','edi'],notSure:false,initial:A[f0]?{id:f0}:undefined,onPick:function(it,c,how){select('from',it,how);}});
    LTIPicker.mount($('fd-to'),{items:items,label:'Flying to',notFound:NONE,topTiles:['agp','pmi','tfs','alc','fao','dub'],notSure:false,initial:A[t0]?{id:t0}:undefined,onPick:function(it,c,how){select('to',it,how);}});
    ['fd-late','fd-why','fd-airline'].forEach(function(id){$(id).addEventListener('change',function(){var k=id==='fd-late'?'delay':id==='fd-airline'?'airline':'cause';provenance[k]=$(id).value?'user':'missing';show();});});
    show();
  }
  function go() {
    var x = new XMLHttpRequest(); x.open('GET', '/flight-delay/airports.json');
    x.onload = function () { try { if(x.status && x.status!==200) throw Error('Unavailable');var items=JSON.parse(x.responseText).items;if(!Array.isArray(items)||!items.length)throw Error('Unavailable');start(items); } catch (e) { dataUnavailable=true;from=to=null;show(); } }; x.onerror=function(){dataUnavailable=true;from=to=null;show();}; x.send();
  }
  window.addEventListener('hashchange',function(){if(/[#&](from|to|airline|late)=/.test(location.hash))location.reload();});
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
