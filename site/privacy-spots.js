(function(){
var b=document.querySelector(".res,.st-res,.sc-res,#lv-box,.dr-res,.cd-res,.sb-res,.ep-res,.md-res,.wm-res,.ac-res");
if(b&&document.body.hasAttribute('data-pvr')){var add=function(){if(b.querySelector('.lti-pvr')||!b.textContent.trim())return;
b.insertAdjacentHTML('beforeend','<p class="lti-pvr">Your figures stay on this device. <a href="/private/">Test it</a></p>')};
new MutationObserver(add).observe(b,{childList:true,subtree:true});add()}
var a=document.querySelector('main .lti-adl');
if(a){var e=a.closest('article,li,.card,.lti-gbox,section')||a.parentElement;
e.insertAdjacentHTML('beforeend','<p class="lti-pvr">We count paid-link taps. No cookies or IDs. <a href="/private/">What we count</a></p>')}
})();
