/* £100 energy payment check. Rules: GOV.UK factsheet and council guidance, Scottish and Welsh Government pages, nidirect, read 22 December 2026. Nothing leaves the page. */
(function () {
  'use strict';
  var LAST_DAY = '2027-03-01';
  var tool = document.getElementById('ep-tool');
  var now = new Date().toLocaleDateString('en-CA', { timeZone: 'Europe/London' });
  if (now > LAST_DAY) {
    var closed = document.getElementById('ep-closed'), after = document.getElementById('ep-next');
    if (tool && closed) tool.innerHTML = closed.innerHTML;
    if (after) after.innerHTML = '';
    return;
  }
  var out = document.getElementById('ep-out');
  if (!out) return;
  var START = { e: 'y', b: 'ad', p: 'dd' };
  var OK = { e: { y: 1, n: 1 }, b: { ad: 1, eh: 1, dk: 1 }, p: { dd: 1, no: 1, none: 1 } };
  var BAND_URL = 'https://www.gov.uk/council-tax-bands', COUNCIL = 'https://www.gov.uk/find-local-council';
  var state = { e: START.e, b: START.b, p: START.p }, touched = false;
  function $(id) { return document.getElementById(id); }
  var SCOT = 'https://www.gov.scot/news/support-with-energy-costs-2/', WALES = 'https://www.gov.wales/household-energy-payment-scheme-wales-2026';
  var NI = 'https://www.nidirect.gov.uk/information-and-services/environment-and-outdoors/energy-advice';
  var HELP = '/guides/benefits-grants-check/';
  /* An answer is [heading, text, first link, its label, second link, its label, third link, its label]; no first link means Find your council. */

  function answer(s) {
    if (s.e === 'n') return ['Outside this scheme', 'This one is England only. Scotland: £100 off council tax, no application, for bands A to D, or E to H with Council Tax Reduction. Wales: £100 from January 2027 for your main home on 28 October 2026, bands A to D, or any band with Council Tax Reduction or a disability band reduction; without direct debit you may need to register by 30 June 2027. Northern Ireland: we found no scheme like this one. A £63 electricity discount is automatic, and homes heated mainly by oil may get £100 if you apply by 31 March 2027.', SCOT, 'Scotland’s scheme', WALES, 'Wales’s scheme', NI, 'Northern Ireland’s help'];
    if (s.b === 'eh') return ['Not the main £100', 'Bands E to H are left out, except a band E home reduced to band D by the disabled band reduction (if that’s yours, tap A to D). Councils are asked to publish details of a separate fund by 12 February 2027. Nothing is promised.', COUNCIL, 'Find your council', HELP, 'Check for other help'];
    if (s.b === 'dk') {
      var then = { dd: 'it should arrive by itself if it’s your only or main home on 4 January and the direct debit is in the name of the person who owes the council tax', no: 'use your council’s official website (find it through GOV.UK), not an unexpected message, to give bank details by 1 March 2027 to get it in your bank', none: 'it depends who owes the council tax: tap A to D once you know' }[s.p];
      return ['Check your band first', 'If it’s A to D, ' + then + '.', BAND_URL, 'Look up your band'];
    }
    if (s.p === 'dd') return ['Usually by itself', '£100 to your bank from 4 January 2027, if it’s your only or main home that day and the direct debit is in the name of the person who owes the council tax. If someone else pays it, or the details don’t match, send bank details by <b>1 March 2027</b> using your council’s official website (find it through GOV.UK), not an unexpected message. Look for <b>GOV&nbsp;ENERGY&nbsp;PAYMENT</b>.'];
    if (s.p === 'no') return ['Send bank details', 'Use your council’s official website (find it through GOV.UK), not an unexpected message. To get it in your bank, send your details when the council says how, by <b>1 March 2027</b>. If not, it may be credited to your council tax account. It must be your only or main home on 4 January.'];
    return ['It depends', 'If the person who owes the council tax doesn’t live there, nobody gets it. You may qualify if it’s your only or main home on 4 January and you have 100% council tax support, or it’s exempt: all students, under 18 or severely mentally impaired, or a dependent relative’s annexe. Then send bank details by <b>1 March 2027</b> using your council’s official website (find it through GOV.UK), not an unexpected message, or it may go on a council tax account, which can be refunded. If someone you live with pays it, answer for them.'];
  }

  function hash() { return '#e=' + state.e + '&b=' + state.b + '&p=' + state.p; }

  function show() {
    var a = answer(state);
    $('ep-big').textContent = a[0];
    $('ep-text').innerHTML = a[1];
    var go = $('ep-go');
    go.href = a[2] || COUNCIL;
    go.textContent = a[3] || 'Find your council';
    var go2 = $('ep-go2');
    go2.hidden = !a[4];
    if (a[4]) {
      go2.href = a[4]; go2.textContent = a[5];
      if (a[4].charAt(0) === '/') { go2.removeAttribute('target'); go2.removeAttribute('rel'); }
      else { go2.setAttribute('target', '_blank'); go2.setAttribute('rel', 'noopener'); }
    }
    var go3 = $('ep-go3');
    go3.hidden = !a[6];
    if (a[6]) { go3.href = a[6]; go3.textContent = a[7]; }
    // Outside England the England next steps do not apply.
    var next = $('ep-next');
    if (next) next.hidden = state.e === 'n';
    // Bands E to H are left out: the 1 March bank details date is not theirs, the fund is.
    var remind = $('ep-remind'), fund = $('ep-fund');
    if (remind) remind.hidden = state.b === 'eh';
    if (fund) fund.hidden = state.b !== 'eh';
    $('ep-for').textContent = touched ? 'Your answer is below' : 'Example shown: tap yours';
    $('ep-said').textContent = '';
    var btns = tool.querySelectorAll('.ep-chip');
    for (var i = 0; i < btns.length; i++) btns[i].setAttribute('aria-pressed', String(state[btns[i].getAttribute('data-k')] === btns[i].getAttribute('data-v')));
  }

  function read() {
    var found = false;
    location.hash.slice(1).split('&').forEach(function (bit) {
      var kv = bit.split('=');
      if (OK[kv[0]] && Object.prototype.hasOwnProperty.call(OK[kv[0]], kv[1])) { state[kv[0]] = kv[1]; found = true; }
    });
    touched = found;
  }

  tool.addEventListener('click', function (ev) {
    var b = ev.target.closest ? ev.target.closest('button') : null;
    if (!b) return;
    if (b.id === 'ep-reset') {
      state = { e: START.e, b: START.b, p: START.p }; touched = false;
      history.replaceState(null, '', location.pathname + location.search); show();
    } else if (b.classList.contains('ep-chip')) {
      state[b.getAttribute('data-k')] = b.getAttribute('data-v'); touched = true;
      history.replaceState(null, '', hash()); show();
    } else if (b.id === 'ep-share') {
      var url = 'https://lefttoit.com/energy-payment-check/' + (touched ? hash() : '');
      // An untouched example is nobody's answer: share the question instead.
      var line = touched ? '£100 energy payment: ' + $('ep-big').textContent + '. ' + $('ep-text').textContent.replace(/\u00a0/g, ' ')
        : '£100 energy payment: will it arrive by itself? Check in three taps.';
      var said = $('ep-said');
      var copy = function () {
        if (!navigator.clipboard) { said.textContent = url; return; }
        navigator.clipboard.writeText(line + ' ' + url).then(function () { said.textContent = 'Copied: paste it anywhere.'; }, function () { said.textContent = url; });
      };
      if (navigator.share) navigator.share({ title: '£100 energy payment', text: line, url: url }).catch(function (e) { if (e.name !== 'AbortError') copy(); });
      else copy();
    }
  });
  window.addEventListener('hashchange', function () { read(); show(); });
  read();
  if (touched) show();
})();
