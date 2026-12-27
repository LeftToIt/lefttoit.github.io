/* Water meter switch-back: company + meter date -> whether, and until when. Sources in README.md, opened 26 December 2026.
   Plain ES5. Nothing typed leaves the page. The same file is read by node for the build and the test. */
(function () {
  'use strict';
  var READ = '2026-12-26';
  var ENDS = '2027-03-31'; /* last day of the 2026-27 charges year: new schemes start on 1 April 2027 */
  var EXAMPLE = { c: 'uu', d: '2026-03-01', w: 'me' };
  var WEB = 'its website, read 26 December 2026';
  var LAW = 'https://www.legislation.gov.uk/ukpga/1991/56/section/144A';
  var AFF = 'https://www.affinitywater.co.uk/docs/charges/202627/charges-scheme-2026-27.pdf';

  /* kind: yes | no | ask | none. months: counted from the day the meter was fitted (the earliest clock any of them uses).
     open: the answer of a company that gives a right with no time limit (no months).
     later: a bill-based route that can run past that date. after: a route left once the date has passed.
     from: what the rule was read in (left out: the company's 2026-27 charges scheme).
     name1, name2: what the two source buttons open (left out: Company’s rule).
     long: a second, longer published figure for an 'ask' company. warn: what can take the right away. */
  var C = [
    { id: 'affe', name: 'Affinity Water, East region', kind: 'yes', months: 12, later: '30 days after your second metered bill', warn: 'Not if you use a sprinkler or other automatic garden watering, or have a pool or pond over 10,000 litres that refills itself.', url: AFF },
    { id: 'affc', name: 'Affinity Water, Central or South East', kind: 'no', why: 'Both are compulsory metering areas.', url: AFF },
    { id: 'ang', name: 'Anglian Water', kind: 'yes', months: 24, later: 'one month after the reading that completes 24 months of use', warn: 'It ends sooner if Anglian’s switching programme reaches your area. Ask first if you have a sprinkler, or a pool or pond over 10,000 litres that refills itself: Anglian can insist on a meter.', from: 'its website and 2026-27 scheme', url: 'https://anglianwater.co.uk/switching', url2: 'https://www.anglianwater.co.uk/siteassets/household/account--bill/household-charges-scheme-2026-2027.pdf', name1: 'Its switching page', name2: 'Its 2026-27 scheme' },
    { id: 'angh', name: 'Anglian Water, Hartlepool', kind: 'yes', months: 24, later: 'one month after the reading that completes 24 months of use', warn: 'Ask first if you use a sprinkler or other automatic garden watering, or have a pool or pond over 10,000 litres that refills itself, a bath over 230 litres or a reverse osmosis unit. Anglian can insist on a meter for those homes.', url: 'https://www.anglianwater.co.uk/siteassets/household/account--bill/household-charges-scheme-2026-2027.pdf' },
    { id: 'bou', name: 'Bournemouth Water', kind: 'yes', months: 24, after: 'For recently fitted meters its lowest bill guarantee may still help: if the final 24-month review shows the metered bill is higher than your old unmetered charge, it refunds the difference and you can choose to switch back.', warn: 'Not if you have a sprinkler or other automatic garden watering, a pool or pond over 10,000 litres that refills itself, a bath over 230 litres or a reverse osmosis unit (some water softeners).', url: 'https://www.bournemouthwater.co.uk/siteassets/documents/charges/household-charges/202627/bw-household-charges-scheme-2026-27-v1.1.pdf' },
    { id: 'bri', name: 'Bristol Water', kind: 'yes', months: 24, later: 'one month after your fourth metered bill', warn: 'Not if you water the garden other than by hand, have a pool, lake or pond over 10,000 litres, a bath over 230 litres, a power shower, or a reverse osmosis or similar water treatment unit.', url: 'https://www.bristolwater.co.uk/hubfs/BRL%20Household%20Charges%20Scheme%202026-27.pdf' },
    { id: 'cam', name: 'Cambridge Water', kind: 'no', why: 'Its meter questions page says you can’t revert once a meter is in, even if you asked for it.', from: WEB, url: 'https://www.cambridge-water.co.uk/household/my-water-meter/meters-faqs' },
    { id: 'ess', name: 'Essex & Suffolk Water', kind: 'yes', months: 24, later: 'one month after the bills for your first 24 months of use', warn: 'Not for meters fitted under its change-of-occupier programme or when the home was built, or if you use a sprinkler or have a pool of 10,000 litres or more. Its area is short of water and being metered throughout, which can remove the right: get it confirmed in writing.', from: 'its May 2026 booklet and 2026-27 scheme', url: 'https://www.eswater.co.uk/globalassets/customer-pdfs/gss/your_water_meter_esw-may_2026.pdf', url2: 'https://www.eswater.co.uk/globalassets/customer-pdfs/charges-2026/charges-scheme-2026-27---hh-esw.pdf', name1: 'Its May 2026 booklet', name2: 'Its 2026-27 scheme' },
    { id: 'haf', name: 'Hafren Dyfrdwy', kind: 'ask', months: 12, long: 24, why: 'Its 2026-27 scheme says 12 months, or 30 days after your second bill. Its metering policy says 24 months, or 30 days after your fourth bill.', from: 'its 2026-27 scheme and metering policy', url: 'https://www.hdcymru.co.uk/content/dam/stw/my-account/our-charges/2026/hd-end-user-charges-scheme-hh-2026-27.pdf', url2: 'https://www.hdcymru.co.uk/help-and-contact/legal/metering-installation-policy/', name1: 'Its 2026-27 scheme', name2: 'Its metering policy' },
    { id: 'nor', name: 'Northumbrian Water', kind: 'yes', months: 24, later: 'one month after the bill that covers your first 24 months', warn: 'Not if you use a sprinkler or other automatic garden watering, or have a pool or pond over 10,000 litres that refills itself. Northumbrian keeps those homes on a meter.', url: 'https://www.nwl.co.uk/globalassets/customer-pdfs/charges-2026/charges-scheme-2026-27---hh-nw.pdf' },
    { id: 'por', name: 'Portsmouth Water', kind: 'ask', months: 12, long: 24, why: 'Its code of practice gives one chance: up to one month after your fourth bill, or 24 months after fitting, whichever is longer, unless compulsory metering applies. Its 2026-27 scheme gives no time limit and says it is now metering its whole area.', from: 'its code of practice and 2026-27 scheme', url: 'https://www.portsmouthwater.co.uk/wp-content/uploads/2025/02/COP-DOMESTIC-CUSTOMERS.pdf', url2: 'https://www.portsmouthwater.co.uk/wp-content/uploads/2026/03/Scheme-of-charges-Household-2026-27-Final.pdf', name1: 'Its code of practice', name2: 'Its 2026-27 scheme' },
    { id: 'ses', name: 'SES Water', kind: 'yes', months: 24, warn: 'Not where metering is compulsory or its area is officially short of water, or if you have a sprinkler, a pool or pond over 10,000 litres that refills itself, a bath over 230 litres or a reverse osmosis unit. Get it confirmed in writing.', url: 'https://www.seswater.co.uk/siteassets/documents/your-account/our-charges-explained/ses-hh-retail-2026-27.pdf' },
    { id: 'sev', name: 'Severn Trent', kind: 'yes', months: 12, later: '30 days after your second six-monthly bill', warn: 'Not if you use a sprinkler or other automatic garden watering, or have a pool over 10,000 litres that refills itself. Building work such as an extension can end the right too.', url: 'https://www.stwater.co.uk/content/dam/stw/my-account/our-charges/2026/st-end-user-charges-scheme-2026-27-hh.pdf' },
    { id: 'sew', name: 'South East Water', kind: 'ask', months: 12, why: 'Its website says you can’t go back once a meter is in. Its 2026-27 scheme says the same for homes metered in its programme, which covered its whole area by March 2020, but gives some people who asked for a meter later 12 months to go back.', from: 'its website and 2026-27 scheme', name1: 'Its 2026-27 scheme', name2: 'Its website answer', url2: 'https://www.southeastwater.co.uk/help/how-to/price-increase/', url: 'https://cdn.southeastwater.co.uk/Publications/Our+charges/SEW_HH_Charges_Scheme_26_27.pdf' },
    { id: 'sst', name: 'South Staffs Water', kind: 'no', why: 'Its meter questions page says you can’t revert once a meter is in, even if you asked for it.', from: WEB, url: 'https://www.south-staffs-water.co.uk/household/my-water-meter/meters-faqs' },
    { id: 'sww', name: 'South West Water', kind: 'yes', months: 24, later: 'one month after a metered bill covering use in those 24 months', warn: 'Not if you have a sprinkler or other automatic garden watering, a pool or pond over 10,000 litres that refills itself, a bath over 230 litres or a reverse osmosis unit (some water softeners).', url: 'https://www.southwestwater.co.uk/siteassets/documents/charges/household-charges/202627/sww-household-charges-scheme-2026-27.pdf' },
    { id: 'sou', name: 'Southern Water', kind: 'no', why: 'Its whole area is officially short of water. Metered charges stay unless Southern itself decides otherwise.', url: 'https://www.southernwater.co.uk/media/a3yagef1/household-charges-scheme-2026-27.pdf' },
    { id: 'tha', name: 'Thames Water', kind: 'yes', months: 12, later: 'one month after your second metered bill', warn: 'Not where metering is compulsory, or if you have a sprinkler, a pool or pond over 10,000 litres, a bath over 230 litres or a reverse osmosis unit. Its questions page says you can’t go back; section 7.2 of its 2026-27 scheme says you can.', from: 'its 2026-27 scheme and website', url: 'https://www.thameswater.co.uk/media-library/toecnx2l/charges-scheme-2026-27.pdf', url2: 'https://www.thameswater.co.uk/help/account-and-billing/understand-your-bill/value/frequently-asked-charges-questions', name1: 'Its 2026-27 scheme', name2: 'Its questions page' },
    { id: 'uu', name: 'United Utilities', kind: 'yes', months: 24, warn: 'Homes that must have a meter can’t switch back: ones with a sprinkler, a pool or pond over 10,000 litres that refills itself, a bath over 230 litres, a high-use shower or a reverse osmosis unit, and some that were substantially altered, split or merged. Nor can a home that has switched back before.', from: 'its website and 2026-27 scheme', url: 'https://www.unitedutilities.com/faq/water-meters/after-the-meter-has-been-fitted-can-i-change-my-mind', url2: 'https://www.unitedutilities.com/globalassets/documents/pdf/household-charges-scheme.pdf', name1: 'Its switch-back answer', name2: 'Its 2026-27 scheme' },
    { id: 'wel', name: 'Welsh Water (Dŵr Cymru)', kind: 'yes', months: 24, later: 'one month after the bills for your first 24 months', warn: 'Not if you have a pool that refills itself or automatic garden watering: those homes must have a meter. Nor if you have had a meter fitted before.', from: 'its website and 2026-27 scheme', url: 'https://contact.dwrcymru.com/en/online-services/request-to-revert-back-to-unmeasured-charges', url2: 'https://corporate.dwrcymru.com/-/media/project/files/page-documents/corporate/library/our-charges/scheme-of-charges/scheme-of-charges-2026-2027.ashx', name1: 'Its switch-back form', name2: 'Its 2026-27 scheme' },
    { id: 'wes', name: 'Wessex Water', kind: 'yes', months: 24, later: '30 days after your bill at the end of year two', warn: 'Keep the meter the full two years or you lose its money-back guarantee. You can’t switch back at all if you use a sprinkler or automatic watering, top up a pool or pond over 10,000 litres automatically, or have asked for a meter here twice.', from: WEB, url: 'https://www.wessexwater.co.uk/water-meters/going-back-to-unmetered-charges' },
    { id: 'yor', name: 'Yorkshire Water', kind: 'yes', months: 24, later: '28 days after the last bill for your first 24 months', warn: 'Don’t expect to if you have a sprinkler or a swimming pool: Yorkshire’s policy is to keep those homes on a meter. You can only switch back once.', from: 'its website and 2026-27 scheme', url: 'https://www.yorkshirewater.com/bill-account/water-meters/request-a-meter/', url2: 'https://www.yorkshirewater.com/media/bjcdy5ih/48694_yw_charges-scheme-book_26-27_accessible_aw.pdf', name1: 'Its meter page', name2: 'Its 2026-27 scheme' },
    { id: 'ni', name: 'NI Water (Northern Ireland)', kind: 'none', from: WEB, url: 'https://www.niwater.com/about-us/news/ni-water-announce-2026-27-charges' },
    { id: 'sco', name: 'Scottish Water', kind: 'yes', open: 'Its guide says you are entitled to go back to unmetered charges and must tell Scottish Water in writing. It gives no time limit. If you don’t own the home, you need the owner’s permission.', why: 'Its guide says people who choose a meter can go back if they ask in writing. It doesn’t say what happens if the meter wasn’t your choice.', from: 'its 2026-27 charges guide', url: 'https://www.scottishwater.co.uk/-/media/scottishwater/document-hub/your-home/charges/2026/your-charges-explained-2026-27.pdf' }
  ];

  function company(id) { for (var i = 0; i < C.length; i++) if (C[i].id === id) return C[i]; return null; }
  function ms(iso) {
    var m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(iso || '');
    if (!m || +m[1] < 1990 || +m[1] > 2100) return null;
    var t = Date.UTC(+m[1], +m[2] - 1, +m[3]);
    return new Date(t).toISOString().slice(0, 10) === iso ? t : null;
  }
  /* The day before the anniversary; a day the month lacks clamps to its last day, so never later than the rule. */
  function lastDay(iso, months) {
    var p = iso.split('-'), y = +p[0], m = +p[1] - 1 + months, d = +p[2];
    var len = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
    return new Date(Date.UTC(y, m, Math.min(d, len)) - 864e5).toISOString().slice(0, 10);
  }
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  function long(iso) { var p = iso.split('-'); return +p[2] + ' ' + MONTHS[+p[1] - 1] + ' ' + p[0]; }

  /* st: {c: company id, d: date fitted, w: me | firm | home}. today: YYYY-MM-DD.
     Returns {status: yes|passed|no|ask|none|need, big, text, more?, until?, days?, law?}
     big stays on screen over the form; text and more (the catch) sit under it. law: the general rule, not the company's own words. */
  var CATCH = ' Read the catch below.';
  function answer(st, today) {
    var f = company(st.c);
    if (!f) return { status: 'need', big: 'Pick your company', text: 'It is the name on your water bill.' };
    if (f.kind === 'none') return { status: 'none', big: 'Nothing to switch', text: 'Household water charges are still deferred in Northern Ireland.' };
    if (f.kind === 'no') return { status: 'no', big: 'No', text: f.why };
    if (!f.months) return st.w === 'me' ? { status: 'yes', big: 'Yes, ask in writing', text: f.open } : { status: 'ask', big: 'Ask them now', text: f.why };
    if (st.w === 'home') return { status: 'no', law: true, big: 'Don’t expect to', text: 'Moving into a metered home rarely gives a way back.' + ' The law makes one narrow exception.' + CATCH,
      more: 'The law allows it within 12 months of metered charging starting, if the person who asked for the meter has left, neither they nor the new bill payer had asked for one before, someone who lived there then still does, and the usual conditions are met. A water-shortage metering programme or compulsory metering can remove this. Ask your company in writing.' };
    /* Welsh Water's form also gives two years to people metered by its programme, counted from opting in. */
    var welsh = st.w === 'firm' && f.id === 'wel';
    if (st.w === 'firm' && !welsh) return { status: 'no', law: true, big: 'Assume not', text: 'The legal right to go back is for homes that asked for the meter. One the company fitted under a compulsory programme usually can’t be switched back. Ask it in writing if you were never told.' };
    var fitted = ms(st.d) === null ? null : st.d;
    if (!fitted) return { status: 'need', big: welsh ? 'Add the date you opted in' : 'Add the meter date', text: 'The time limit is counted from it.' };
    if (fitted > today) return { status: 'need', big: 'Check the date', text: 'That date is in the future. Enter ' + (welsh ? 'the day you opted in.' : 'the day the meter was fitted.') };
    var until = lastDay(fitted, f.months), days = Math.round((ms(until) - ms(today)) / 864e5);
    var left = days === 0 ? 'that’s today' : days + (days === 1 ? ' day' : ' days') + ' left';
    if (f.kind === 'ask') {
      return { status: 'ask', big: 'Ask them now', until: until, days: days, more: f.why,
        text: 'Its own documents don’t match. ' + (days < 0 ? '12 months from fitting ended on ' + long(until) + (f.long && today <= lastDay(fitted, f.long) ? ', but the longer period may still be open.' : ', so it may be too late.') : 'To be safe, ask by ' + long(until) + ' (' + left + ').') + CATCH };
    }
    if (days < 0) {
      return { status: 'passed', big: (f.later && !welsh) || f.after ? 'Probably too late' : 'Too late', until: until, days: days, more: f.after || '',
        text: f.months + ' months ended on ' + long(until) + '.' + (f.later && !welsh ? ' There is still time only if it is no more than ' + f.later + '.' : '') + (f.after ? ' One other route may help: read it below.' : '') };
    }
    return { status: 'yes', big: 'Yes, until ' + long(until), until: until, days: days, more: f.warn || '',
      text: 'Ask by then: ' + left + '.' + (welsh ? ' Count from the date you opted in to metered billing.' : '') + (f.later && !welsh ? ' You may have longer: up to ' + f.later + '.' : '') + (f.warn ? CATCH : f.later ? '' : ' Ask in writing. The meter stays: only the way you are billed changes.') };
  }

  /* Where the rule came from and when it can change. After the charges year ends the page says so instead. */
  function basis(f, today, a) {
    if (!f || !f.url) return '';
    if (a && a.law) return 'This is the general rule in the Water Industry Act, read 26 December 2026, not ' + f.name + '’s own words. ' + (today > ENDS ? 'It may have changed: check the company’s page too.' : 'Check the company’s page too.');
    return today > ENDS ? 'These are the April 2026 to March 2027 rules, and that year has ended. Check the company’s page first.'
      : 'From ' + (f.from || 'its 2026-27 charges scheme') + '. New rules can start 1 April 2027.';
  }

  /* The one or two source buttons: [address, words]. A general answer links the law first, then the company as the place to check. */
  function sources(f, a) {
    if (!f || !f.url) return [];
    var own = [f.url, f.name1 || 'Company’s rule'];
    return a && a.law ? [[LAW, 'The law: section 144A'], own] : f.url2 ? [own, [f.url2, f.name2]] : [own];
  }
  /* Two companies are listed by region: how to tell which one you are in (regions as named in their schemes). */
  function regions(id) {
    return /^aff/.test(id) ? 'East: Tendring, Essex. South East: Folkestone and Dover. Central: the rest.'
      : /^ang/.test(id) ? 'Pick Hartlepool only if your home is there. It has its own charges scheme.' : '';
  }

  /* The message the visitor copies. */
  var ASKED = { me: ' I asked for it.', firm: ' You fitted it; I did not ask for it.', home: ' It was already here when I moved in.' };
  function message(st, today) {
    var opted = st.c === 'wel' && st.w === 'firm';
    var fact = opted ? ['I opted in to metered billing', ' on '] : ['I have a water meter', ', fitted on '];
    return fact[0] + (ms(st.d) === null || st.d > today ? '' : fact[1] + long(st.d)) +
      '.' + (opted ? '' : ASKED[st.w]) + ' Can I switch back to unmetered charges? If so, by what date must I ask, and what would stop me? If not, which rule says so? Please reply in writing.';
  }

  if (typeof module !== 'undefined') { module.exports = { message: message, sources: sources, regions: regions, LAW: LAW, READ: READ, ENDS: ENDS, basis: basis, EXAMPLE: EXAMPLE, COMPANIES: C, company: company, lastDay: lastDay, long: long, answer: answer }; return; }

  var tool = document.getElementById('wm-tool');
  if (!tool) return;
  var today = new Date().toLocaleDateString('en-CA', { timeZone: 'Europe/London' });
  var state = copy(EXAMPLE), touched = false, mine = {}; /* mine: whether the company and the date are the visitor's */
  function copy(o) { return { c: o.c, d: o.d, w: o.w }; }
  function $(id) { return document.getElementById(id); }

  /* Whether the answer is worked out from the date. */
  function dated(f) { return !!f && !!f.months && f.kind !== 'none' && f.kind !== 'no' && (state.w === 'me' || (state.w === 'firm' && f.id === 'wel')); }
  function heading(f) {
    if (!touched) return 'Example: United Utilities, meter fitted 1 March 2026. Change to yours.';
    if (!f) return 'Your answer';
    if (!mine.c) return 'Still our example company, ' + f.name + ': pick yours.';
    return dated(f) && !mine.d ? f.name + ': our example date, ' + long(state.d) + '. Add yours.' : f.name;
  }
  /* Half-typed: the last good answer stays and nothing is marked wrong until the visitor leaves the box or pauses. */
  var waiting = 0;
  function hold(ms) { clearTimeout(waiting); waiting = setTimeout(settle, ms); }
  function settle() { if (waiting) { clearTimeout(waiting); waiting = 0; show(); } }
  /* The box in use stays put on the screen when text above it changes length. */
  function steady(draw) {
    var f = document.activeElement, on = !!f && f !== document.body && tool.contains(f), was = on ? f.getBoundingClientRect().top : 0;
    draw();
    var by = on && f.getClientRects().length ? f.getBoundingClientRect().top - was : 0;
    if (by) window.scrollBy({ top: by, behavior: 'instant' });
  }
  function dateFault() {
    return $('wm-date').validity.badInput || (state.d && ms(state.d) === null) ? 'Pick a real date, like 1 March 2026.'
      : state.d > today ? 'That date is in the future. Put the day it happened.' : '';
  }
  function show() { steady(draw); }
  function draw() {
    clearTimeout(waiting); waiting = 0;
    var a = answer(state, today), f = company(state.c), example = !touched || !!f && (!mine.c || (dated(f) && !mine.d));
    $('wm-for').textContent = heading(f);
    $('wm-big').textContent = a.big;
    $('wm-text').textContent = a.text;
    $('wm-more').hidden = !a.more; $('wm-more-text').textContent = a.more || '';
    var from = basis(f, today, a); $('wm-basis').textContent = from; $('wm-basis').hidden = !from;
    var links = sources(f, a);
    [$('wm-src'), $('wm-src2')].forEach(function (b, i) {
      b.hidden = !links[i]; if (links[i]) { b.href = links[i][0]; b.textContent = links[i][1]; }
    });
    var where = regions(state.c); $('wm-region').textContent = where; $('wm-region').hidden = !where; $('wm-find').hidden = !!where;
    $('wm-msg').textContent = message(touched && !mine.d ? { c: state.c, d: '', w: state.w } : state, today); /* our example date never goes into their message */
    /* Northern Ireland has no household water charge, so there is no company to ask. */
    $('wm-ask').hidden = $('wm-next').hidden = a.status === 'none';
    $('wm-company').value = state.c;
    if ($('wm-date').value !== state.d) $('wm-date').value = state.d;
    var opted = state.w === 'firm' && state.c === 'wel', wrong = dateFault();
    $('wm-dl').textContent = opted ? 'Date you opted in' : 'Date the meter was fitted';
    $('wm-date-err').textContent = wrong; $('wm-date-err').hidden = !wrong; $('wm-date').setAttribute('aria-invalid', String(!!wrong));
    var b = tool.querySelectorAll('.wm-chip');
    for (var i = 0; i < b.length; i++) b[i].setAttribute('aria-pressed', String(b[i].getAttribute('data-v') === state.w));
    $('results-json').textContent = JSON.stringify({ company: state.c, meter_date: state.d, who: state.w, example: example, status: a.status, answer: a.big, source: links.length ? links[0][0] : null, general_rule: !!a.law, ask_by: a.until || null, detail: a.text, 'catch': a.more || null, rules_read: READ, rules_year_ends: ENDS, rules_year_over: today > ENDS });
  }
  /* The hash (never sent to a server) lets a link or an assistant fill the tool in. */
  function changed(typing) {
    touched = true; $('wm-said').textContent = '';
    history.replaceState(null, '', '#' + (mine.c ? 'company=' + state.c + '&' : '') + (mine.d && ms(state.d) !== null ? 'date=' + state.d + '&' : '') + 'who=' + state.w);
    if (typing && dateFault()) hold(1200); else show();
  }
  function read() {
    state = copy(EXAMPLE); touched = false; mine = {};
    location.hash.slice(1).split('&').forEach(function (bit) {
      var kv = bit.split('='), k = kv[0], v = kv[1];
      if (k === 'company' && company(v)) { state.c = v; touched = mine.c = true; }
      else if (k === 'date' && ms(v) !== null) { state.d = v; touched = mine.d = true; }
      else if (k === 'who' && /^(me|firm|home)$/.test(v)) { state.w = v; touched = true; }
    });
  }
  $('wm-company').addEventListener('change', function () { state.c = this.value; mine.c = true; changed(); });
  function day() { if (state.d !== this.value) { state.d = this.value; mine.d = true; changed(true); } }
  $('wm-date').addEventListener('input', day);
  $('wm-date').addEventListener('change', day);
  tool.addEventListener('focusout', function () { if (waiting) hold(200); }); // a beat, so a button being tapped does not move first
  function tap(e) {
    var b = e.target.closest ? e.target.closest('button') : null;
    if (!b) return;
    settle();
    if (b.id === 'wm-reset') {
      state = copy(EXAMPLE); touched = false; mine = {}; $('wm-said').textContent = $('wm-date').value = '';
      history.replaceState(null, '', location.pathname + location.search); show();
    } else if (b.classList.contains('wm-chip')) {
      state.w = b.getAttribute('data-v'); changed();
    } else if (b.id === 'wm-copy') {
      var said = $('wm-said'), t = $('wm-msg').textContent, no = function () { said.textContent = 'Select the message and copy it.'; };
      if (navigator.clipboard) navigator.clipboard.writeText(t).then(function () { said.textContent = 'Copied.'; }, no); else no();
    }
  }
  tool.addEventListener('click', tap);
  $('wm-ask').addEventListener('click', tap); // Copy message sits outside the tool box
  window.addEventListener('hashchange', function () { read(); show(); });
  /* The short answer sticks just under the site header, never behind it. */
  function header() {
    var h = document.querySelector('.lti-h');
    if (h && h.getBoundingClientRect) tool.style.setProperty('--wm-hdr', Math.round(h.getBoundingClientRect().height) + 'px');
  }
  header(); window.addEventListener('resize', header); window.addEventListener('load', header);
  read();
  show();
})();
