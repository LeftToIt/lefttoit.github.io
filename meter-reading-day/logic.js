/* Meter reading day. Pure functions; figures and sources in DATA.md (read 26 December 2026). Dates are 'YYYY-MM-DD'. */
(function (root) {
  'use strict';
  // url = the page with their words on when to read; send = where a reading goes in (DATA.md says which need a sign-in).
  // day, from, to: days relative to the change date. from null = no start stated.
  var SUPPLIERS = {
    eon: { name: 'E.ON Next', day: -1, from: -5, to: 5, url: 'https://www.eonnext.com/electricity-and-gas/price-cap',
      send: 'https://www.eonnext.com/dashboard/dashboard-services/meter-reading' },
    bg: { name: 'British Gas', day: -1, from: null, to: 14, url: 'https://www.britishgas.co.uk/energy/guides/when-to-send-meter-readings.html',
      send: 'https://www.britishgas.co.uk/meterreads' },
    so: { name: 'So Energy', day: -1, from: -7, to: 0, url: 'https://www.so.energy/article/when-to-submit-a-meter-read',
      send: 'https://www.so.energy/myaccount/readings' },
    uw: { name: 'Utility Warehouse', day: -1, from: -1, to: 0, url: 'https://uw.co.uk/energy/the-energy-price-cap',
      send: 'https://myaccount.uw.co.uk/energy/submit-meter-reading' },
    octopus: { name: 'Octopus', day: 0, from: null, to: 0, url: 'https://octopus.energy/help-and-faqs/articles/when-should-i-send-a-meter-reading/',
      send: 'https://octopus.energy/dashboard/' },
    edf: { name: 'EDF', day: -1, from: null, to: -1, url: 'https://www.edfenergy.com/gas-and-electricity/energy-price-cap',
      send: 'https://edfenergy.com/myaccount/meter-readings' },
    ovo: { name: 'OVO', day: -1, from: null, to: -1, url: 'https://www.ovoenergy.com/price-cap',
      send: 'https://www.ovoenergy.com/help/article/how-to-submit-your-gas-and-electricity-readings' },
    other: { name: 'Another supplier', day: -1, from: null, to: null, url: null, send: null }
  };
  var CHECKED_CHANGE = '2027-01-01';
  var LATE_DAYS = 14; // our choice: for this long after a change, say "send it now" and do not jump to the next one

  function ms(iso) {
    var m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(iso || '');
    if (!m) return null;
    var t = Date.UTC(+m[1], +m[2] - 1, +m[3]);
    return new Date(t).toISOString().slice(0, 10) === iso ? t : null;
  }
  function add(iso, days) { return new Date(ms(iso) + days * 864e5).toISOString().slice(0, 10); }
  function need(iso) { if (ms(iso) === null) throw new Error('Bad date: ' + iso); }

  /* The change being dealt with: a recent one (within LATE_DAYS) or else the next one. */
  function changeDate(today) {
    need(today);
    var from = add(today, -LATE_DAYS), y = +from.slice(0, 4);
    for (;; y++) {
      var q = ['01', '04', '07', '10'];
      for (var i = 0; i < 4; i++) {
        var d = y + '-' + q[i] + '-01';
        if (d >= from) return d;
      }
    }
  }

  /* opts: {supplier, today, fixed, fixEnds, smart, prepay}. smart = a smart meter that is sending readings. */
  function plan(opts) {
    var today = opts.today;
    need(today);
    var id = Object.prototype.hasOwnProperty.call(SUPPLIERS, opts.supplier) ? opts.supplier : 'other';
    var s = SUPPLIERS[id], c = changeDate(today);
    var r = { supplier: id, name: s.name, url: s.url, send: s.send, change: c, checked: c === CHECKED_CHANGE && id !== 'other' };
    if (opts.smart) { r.status = 'not-needed'; r.why = 'smart'; return r; }
    if (opts.prepay) { r.status = 'not-needed'; r.why = 'prepay'; return r; }
    if (opts.fixed) {
      // A fix that has not ended yet: the day it ends is the date that matters.
      if (opts.fixEnds) need(opts.fixEnds);
      if (opts.fixEnds && opts.fixEnds >= today) {
        r.status = 'fix-ending'; r.change = null; r.checked = false; r.day = opts.fixEnds; return r;
      }
      if (!opts.fixEnds) { r.status = 'not-needed'; r.why = 'fixed'; return r; }
    }
    r.from = s.from === null ? null : add(c, s.from);
    r.to = s.to === null ? null : add(c, s.to);
    var day = add(c, s.day), last = r.to || day;
    if (today > last) { r.status = 'late'; r.day = today; }
    else if (today >= day) { r.status = 'now'; r.day = today; }
    else { r.status = 'wait'; r.day = day; }
    return r;
  }

  function esc(t) { return String(t).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n'); }
  function fold(line) { // 75 octets; ASCII only is emitted here
    var out = line.slice(0, 75);
    for (var i = 75; i < line.length; i += 74) out += '\r\n ' + line.slice(i, i + 74);
    return out;
  }

  /* Calendar file for a plan() result; null when there is nothing to remind. */
  function ics(r, today) {
    need(today);
    if (!r || !r.day) return null;
    var d = r.day.replace(/-/g, ''), n = add(r.day, 1).replace(/-/g, '');
    var desc = 'Read your gas and electricity meters, take a photo, and send the readings to your supplier today.';
    if (r.send) desc += '\nSend it here: ' + r.send;
    return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Left To It//Meter reading day//EN', 'BEGIN:VEVENT',
      'UID:meter-' + r.supplier + '-' + d + '@lefttoit.com', 'DTSTAMP:' + today.replace(/-/g, '') + 'T000000Z',
      'DTSTART;VALUE=DATE:' + d, 'DTEND;VALUE=DATE:' + n,
      'SUMMARY:' + esc('Meter reading day' + (r.supplier === 'other' ? '' : ' (' + r.name + ')')),
      'DESCRIPTION:' + esc(desc),
      'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Read your meter today', 'TRIGGER:PT9H', 'END:VALARM',
      'END:VEVENT', 'END:VCALENDAR'].map(fold).join('\r\n') + '\r\n';
  }

  var api = { SUPPLIERS: SUPPLIERS, add: add, changeDate: changeDate, plan: plan, ics: ics };
  if (typeof module !== 'undefined') module.exports = api; else root.MeterDay = api;
})(this);
