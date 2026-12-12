/* Left To It: shared menu, find box and copy buttons. No tracking, no cookies, nothing sent anywhere. */
(function(){
'use strict';
var PAGES=[{"u": "/", "t": "Home", "d": "Jobs you can hand to an AI assistant such as Muse, Meta's AI assistant: the exact prompt, what really happened, and free energy bill checkers.", "k": "Jobs your AI assistant can do for you", "s": "Page"}, {"u": "/energy/tariff/", "t": "Which Octopus tariff would cost you least?", "d": "Put in your own smart meter readings and see what each Octopus Energy electricity tariff would cost on your real usage, using Octopus's live published prices.", "k": "Which Octopus tariff would cost you least?", "s": "Tool"}, {"u": "/energy/", "t": "Free energy bill checker", "d": "Put in your usage, your monthly payment or your smart meter file and see your energy bill at Ofgem's price cap from 1 January 2027, straight away.", "k": "Could you pay less for your energy?", "s": "Tool"}, {"u": "/energy/price-cap/", "t": "Price cap checker", "d": "Put in your yearly electricity and gas use and your region, and see what you would pay at Ofgem's price cap from 1…", "k": "What does the new price cap cost you?", "s": "Tool"}, {"u": "/energy/heat-pump/", "t": "Heat pump running costs", "d": "Put in your yearly gas use and see what the same heat would cost from a heat pump, at Ofgem's price cap rates or your…", "k": "Would a heat pump cost less to run?", "s": "Tool"}, {"u": "/energy/solar/", "t": "Solar payback", "d": "Put in your system size, quote and export rate and see yearly generation, bill savings, export earnings and payback, with or without a battery.", "k": "When would solar pay for itself?", "s": "Tool"}, {"u": "/energy/ev/", "t": "Electric car charging costs", "d": "Put in your miles and car's efficiency and see the yearly cost and pence per mile of charging at home, at Ofgem's price…", "k": "What does home charging cost you?", "s": "Tool"}, {"u": "/energy/compare/", "t": "Compare every supplier", "d": "How to compare every UK energy supplier on your own usage: what to have ready, what an Ofgem-accredited comparison site…", "k": "Compare every supplier", "s": "Tool"}, {"u": "/phone/", "t": "SIM-only checker", "d": "Free SIM-only checker: put in what you pay and how much data you use, and see the cheapest UK SIM-only deals, April…", "k": "Find your cheapest SIM-only deal", "s": "Tool"}, {"u": "/guides/", "t": "All guides", "d": "Muse, Meta's AI assistant, in three parts: the jobs it offers you, the secret menu of jobs it won't mention, and how to upgrade it.", "k": "Muse, in three parts: the menu, the secret menu, the upgrade", "s": "Page"}, {"u": "/guides/airalo-referral-code/", "t": "Airalo referral code", "d": "Airalo referral code for UK travellers: about £2.50 off your first eSIM.", "k": "Airalo referral code UK: about £2.50 off your first eSIM", "s": "Guide"}, {"u": "/guides/build-a-connector/", "t": "Build a connector", "d": "Muse, Meta's AI assistant, can guide you through a custom connector for a service it doesn't support.", "k": "My Muse has a custom connector Meta doesn't review. It kept failing to sign in. Here's the safe way to build one", "s": "Guide"}, {"u": "/guides/car-hire-compare/", "t": "Compare car hire", "d": "A copy-and-paste prompt that has your AI assistant compare car hire for your trip, flag the deposit and excess, and…", "k": "Compare car hire with your AI assistant before you book", "s": "Guide"}, {"u": "/guides/energy-review/", "t": "Energy review", "d": "Ask your AI assistant to treat gas and electricity as two decisions, not one bundle.", "k": "Two decisions, not one: how Muse found about £200 a year on my energy (its estimate)", "s": "Guide"}, {"u": "/guides/find-money-owed/", "t": "Find money you're owed", "d": "Copy one prompt and your AI assistant searches your email for refunds, cashback and delay pay you never collected.", "k": "Muse found £8.52 I'd forgotten about. Here's the prompt (it takes 1 minute to paste)", "s": "Guide"}, {"u": "/guides/muse-and-claude/", "t": "Muse and Claude", "d": "I pair Muse, Meta's AI assistant, with Claude through a shared folder.", "k": "I gave my assistant a colleague. Claude fixed 4 wrong posts before any went out", "s": "Guide"}, {"u": "/guides/muse-invite-code/", "t": "Muse invite code", "d": "How to redeem a Muse invite code in the UK: where to type it (Settings, Redeem invite code), the 48-hour window, what…", "k": "Muse invite code (UK): 9XMS47. Redeem it inside 48 hours, then give the tokens a job", "s": "Guide"}, {"u": "/guides/muse-mac-notes/", "t": "Muse and Apple Notes", "d": "The Muse Mac app can read your Apple Notes.", "k": "Claude writes in an Apple Note. Muse reads it on my Mac. That's how my two assistants talk now", "s": "Guide"}, {"u": "/guides/muse-menu/", "t": "Muse's menu", "d": "The 12 jobs Muse, Meta's AI assistant, offers you itself, on one page.", "k": "Muse's menu: 12 jobs it will offer you, and the prompt that gets the most from each", "s": "Guide"}, {"u": "/guides/muse-upgraded/", "t": "Muse, upgraded", "d": "Make Muse, Meta's AI assistant, more powerful, level by level: phone, connectors, Chrome, Mac app, Claude.", "k": "Muse, upgraded: 5 levels from phone app to Claude checking its work (and the job that ran 336 times a week)", "s": "Guide"}, {"u": "/guides/price-drop-watch/", "t": "Price-drop watch", "d": "Watch prices on total cost, not sticker price, and catch drops inside a returns window.", "k": "The 'bargain' was more expensive than new. Muse's price watch caught the delivery charge", "s": "Guide"}, {"u": "/guides/prize-draw-finder/", "t": "Prize-draw finder", "d": "Find free UK prize draws, read the rules, list the ones you can enter.", "k": "46 free prize draws checked. Not one says Muse may enter for you. Here's the job that's allowed", "s": "Guide"}, {"u": "/guides/renewal-haggler/", "t": "Renewal haggler", "d": "Every contract from your email on one list, worked six weeks before renewal, with quotes and a drafted haggle you approve.", "k": "Muse starts on every renewal 6 weeks early. The catch: some contracts never email you the date", "s": "Guide"}, {"u": "/guides/secret-menu/", "t": "Muse's secret menu", "d": "Jobs Muse, Meta's AI assistant, can do but won't suggest.", "k": "Muse's secret menu: what it can do but won't tell you", "s": "Guide"}, {"u": "/guides/solar-battery-predbat/", "t": "Solar, battery and Predbat", "d": "Solar, a 23 kWh battery and Octopus Agile then Flux, run by Predbat. Real numbers, what went wrong, what to buy first.", "k": "Solar, a big battery and Octopus smart tariffs, run by Predbat", "s": "Guide"}, {"u": "/guides/tapo-referral-code/", "t": "Tapo referral code", "d": "Tapo referral code UK: £5 off a first order of £40+ at uk.store.tapo.com.", "k": "Tapo referral code UK: £5 off a first order of £40+", "s": "Guide"}, {"u": "/guides/unsubscribe-sweep/", "t": "Unsubscribe sweep", "d": "It groups the marketing mail you never open, unsubscribes from the senders you approve and lists the ones it can't finish.", "k": "Muse clears my junk mail every week. The clever bit is the 'stuck list' it hands back instead of guessing", "s": "Guide"}, {"u": "/links/", "t": "Codes and links", "d": "Ad: links and codes from Left To It. Each one pays me if you use it.", "k": "Codes and links", "s": "Ad"}, {"u": "/about/", "t": "About", "d": "Who writes Left To It, how it earns (every paid link is marked Ad), how pages are checked, and links for AI assistants.", "k": "About Left To It", "s": "Page"}, {"u": "/energy/all/", "t": "All energy tools", "d": "Free UK energy checkers: your bill at the price cap, which Octopus tariff would cost you least, heat pump, solar and electric car costs.", "k": "Free energy tools", "s": "Tool"}];
var d=document,$=function(s,r){return (r||d).querySelector(s)};
// phone menu
var sheet=$('#lti-menu'),openBtn=$('.lti-btn-menu');
function setMenu(on){if(!sheet)return;sheet.classList.toggle('lti-open',on);openBtn&&openBtn.setAttribute('aria-expanded',on);d.documentElement.style.overflow=on?'hidden':'';if(on){var c=$('.lti-sheet-close',sheet);c&&c.focus()}else{openBtn&&openBtn.focus()}}
openBtn&&openBtn.addEventListener('click',function(){setMenu(true)});
sheet&&$('.lti-sheet-close',sheet).addEventListener('click',function(){setMenu(false)});
// find
var dlg=$('#lti-find'),inp=dlg&&$('input',dlg),list=dlg&&$('ul',dlg),sel=0,shown=[];
function norm(s){return (s||'').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g,'')}
function score(p,words){var t=norm(p.t),x=norm(p.t+' '+p.d+' '+p.k),s=0;for(var i=0;i<words.length;i++){var w=words[i];if(x.indexOf(w)<0)return -1;s+=t.indexOf(w)>=0?3:1}return s}
function render(){var q=norm(inp.value).trim(),words=q?q.split(/\s+/):[];shown=PAGES.map(function(p,i){return{p:p,s:words.length?score(p,words):100-i}}).filter(function(o){return o.s>=0}).sort(function(a,b){return b.s-a.s}).slice(0,12).map(function(o){return o.p});
 sel=0;list.innerHTML='';if(!shown.length){list.innerHTML='<li class="lti-find-empty">Nothing matches that. Try a job, such as “refund”, “energy” or “renewal”.</li>';return}
 shown.forEach(function(p,i){var li=d.createElement('li'),a=d.createElement('a');a.href=p.u;a.setAttribute('role','option');a.setAttribute('aria-selected',i===0);var e=d.createElement('em');e.textContent=p.s;var b=d.createElement('b');b.textContent=p.t;var sm=d.createElement('small');sm.textContent=p.d;a.appendChild(e);a.appendChild(b);a.appendChild(sm);li.appendChild(a);list.appendChild(li)})}
function move(n){var as=list.querySelectorAll('a');if(!as.length)return;as[sel].setAttribute('aria-selected','false');sel=(sel+n+as.length)%as.length;as[sel].setAttribute('aria-selected','true');as[sel].scrollIntoView({block:'nearest'})}
function openFind(){if(!dlg)return;if(sheet&&sheet.classList.contains('lti-open'))setMenu(false);if(dlg.showModal){dlg.showModal()}else{dlg.setAttribute('open','')}inp.value='';render();inp.focus()}
function closeFind(){if(dlg.close)dlg.close();else dlg.removeAttribute('open')}
d.querySelectorAll('[data-lti-find]').forEach(function(b){b.addEventListener('click',openFind)});
if(dlg){inp.addEventListener('input',render);$('.lti-find-top button',dlg).addEventListener('click',closeFind);
 dlg.addEventListener('click',function(e){if(e.target===dlg)closeFind()});
 inp.addEventListener('keydown',function(e){if(e.key==='ArrowDown'){e.preventDefault();move(1)}else if(e.key==='ArrowUp'){e.preventDefault();move(-1)}else if(e.key==='Enter'){var a=list.querySelectorAll('a')[sel];if(a){e.preventDefault();location.href=a.href}}})}
d.addEventListener('keydown',function(e){var t=e.target,typing=t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.tagName==='SELECT'||t.isContentEditable);
 if(e.key==='/'&&!typing&&!e.metaKey&&!e.ctrlKey){e.preventDefault();openFind()}
 if((e.key==='k'||e.key==='K')&&(e.metaKey||e.ctrlKey)){e.preventDefault();openFind()}
 if(e.key==='Escape'&&sheet&&sheet.classList.contains('lti-open'))setMenu(false)});
// For AI agents: WebMCP (a draft Chrome API). Only runs where the browser offers it; ordinary browsers skip this.
// One read-only tool: find the guides and checkers on this site. The energy checkers register their own tools.
try{if(d.modelContext&&d.modelContext.registerTool){d.modelContext.registerTool({name:'find_left_to_it_pages',
 description:'Search Left To It (lefttoit.com) for guides to jobs you can hand to an AI assistant, and free UK energy checkers. Returns matching pages with title, summary and URL.',
 inputSchema:{type:'object',properties:{query:{type:'string',description:'What the person wants to do, e.g. "money owed", "energy tariff", "renewal"'}},required:['query']},
 annotations:{readOnlyHint:true},
 execute:function(input){var q=norm(input&&input.query).trim(),w=q?q.split(/\s+/):[];var r=PAGES.map(function(p){return{p:p,s:w.length?score(p,w):0}}).filter(function(o){return o.s>0}).sort(function(a,b){return b.s-a.s}).slice(0,8).map(function(o){return{title:o.p.t,kind:o.p.s,summary:o.p.d,url:location.origin+o.p.u}});
  return JSON.stringify(r.length?r:[{title:'Home',kind:'Page',summary:'Nothing matched; the home page lists every job and checker.',url:location.origin+'/'}])}})}}catch(e){}
// copy buttons
d.querySelectorAll('[data-lti-copy]').forEach(function(b){b.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();b.click()}});b.addEventListener('click',function(e){if(e){e.preventDefault();e.stopPropagation()}var t=b.getAttribute('data-lti-copy'),old=b.textContent;
 function done(){b.setAttribute('aria-live','polite');b.textContent='Copied';b.classList.remove('lti-copied');void b.offsetWidth;b.classList.add('lti-copied');setTimeout(function(){b.textContent=old},1600)}
 if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(t).then(done,fb)}else fb();
 function fb(){var a=d.createElement('textarea');a.value=t;a.style.position='fixed';a.style.opacity='0';d.body.appendChild(a);a.select();try{d.execCommand('copy');done()}catch(x){}d.body.removeChild(a)}})});
})();

// Footer link groups start folded on phones (12 Dec 2026)
try{if(matchMedia('(max-width:600px)').matches)document.querySelectorAll('.lti-fcol').forEach(function(d){d.removeAttribute('open')})}catch(e){}

/* 12 Dec 2026 smooth feel: instant-feeling page changes and a loading bar (see shell.css "smooth feel") */
(function(){
  var d=document, html=d.documentElement;
  // Fetch the next page as soon as a finger or mouse rests on a link, so it opens instantly
  try{ if(HTMLScriptElement.supports&&HTMLScriptElement.supports('speculationrules')){
    var r=d.createElement('script'); r.type='speculationrules';
    r.textContent=JSON.stringify({prefetch:[{where:{and:[{href_matches:'/*'},{not:{selector_matches:'[target],[download]'}}]},eagerness:'moderate'}]});
    d.head.appendChild(r);
  }}catch(e){}
  // A slim bar at the top while the next page loads, so a tap never looks ignored
  var bar=d.createElement('div'); bar.className='lti-going-bar'; bar.setAttribute('aria-hidden','true'); d.body.appendChild(bar);
  d.addEventListener('click',function(e){
    if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey) return;
    var a=e.target.closest&&e.target.closest('a[href]'); if(!a||a.target||a.hasAttribute('download')) return;
    var u; try{u=new URL(a.href,location.href)}catch(x){return}
    if(u.origin!==location.origin||(u.pathname===location.pathname&&u.search===location.search)) return;
    html.classList.add('lti-going');
  });
  addEventListener('pageshow',function(){html.classList.remove('lti-going')});
})();

/* No table scrolls sideways (12 Dec 2026): tables of 3+ columns get labels so phones show each row as a card */
(function () {
  function lab(t) {
    if (t.closest('.ltc') || t.getAttribute('data-lti-stack') === 'fit') return;
    var hs = t.querySelectorAll('thead th'); var h = [].map.call(hs, function (x) { return x.textContent.trim(); });
    if (h.length < 3) { t.setAttribute('data-lti-stack', 'fit'); return; }
    t.setAttribute('data-lti-stack', 'stack');
    [].forEach.call(t.querySelectorAll('tbody tr'), function (r) {
      [].forEach.call(r.children, function (c, i) { if (h[i] && !c.hasAttribute('data-label')) c.setAttribute('data-label', h[i]); });
    });
  }
  function all() { if (document.body.classList.contains('lti-nomf')) return; [].forEach.call(document.querySelectorAll('main table'), lab); }
  all();
  var m = document.querySelector('main');
  if (m && window.MutationObserver) { var q = 0; new MutationObserver(function () { if (!q) { q = 1; requestAnimationFrame(function () { q = 0; all(); }); } }).observe(m, { childList: true, subtree: true }); }
})();
