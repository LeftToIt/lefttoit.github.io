// Every prompt box is one standard size, with a button that opens it. Copy always takes all of it.
(function(){
 var boxes='main .copy>pre,main pre.hq-pre,main pre.pmout,main pre.sl-out,main .lti-v2card>pre,main .hero>.lti-ask>blockquote,main #lv-prompt';
 function set(pre){
  if(pre.closest('.lvl-off')||pre.id==='results-json')return;
  var b=document.createElement('button'),open=false;
  b.type='button';b.className='hl-more';
  function draw(){
   pre.classList.add('hl-std');
   if(!pre.getClientRects().length)return;
   pre.classList.remove('hl-open','hl-fit','hl-clip');
   var fits=pre.scrollHeight<=172;
   b.hidden=fits;b.style.display=fits?'none':'';
   pre.classList.add(fits?'hl-fit':open?'hl-open':'hl-clip');
   b.textContent=open?'Close the prompt':'Open the whole prompt';b.setAttribute('aria-expanded',String(open));
  }
  b.addEventListener('click',function(){open=!open;draw();if(!open)pre.scrollIntoView({block:'nearest'})});
  if(!pre.closest('.copy,.hq-out')){var d=document.createElement('div');d.className='hl-pbox';pre.before(d);d.append(pre)}
  pre.after(b);draw();
  new MutationObserver(draw).observe(pre,{childList:true,characterData:true,subtree:true});
  if(window.ResizeObserver){var w=0;new ResizeObserver(function(){var n=pre.clientWidth;if(n!==w){w=n;draw()}}).observe(pre.parentElement)}
 }
 document.documentElement.classList.add('hl-js');
 document.querySelectorAll(boxes).forEach(set);
})();

/* a page link reached by keyboard is brought fully into view (Dot, 29 Dec 2026) */
document.addEventListener('focusin',function(e){var a=e.target.closest&&e.target.closest('nav.lti-onpage a');if(a)a.scrollIntoView({block:'nearest',inline:'center'})});
