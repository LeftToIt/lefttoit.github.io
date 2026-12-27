/* Subscription total: pure functions, no DOM, no network. Money is whole pence, dates are 'YYYY-MM-DD'.
   Presets: every figure is sourced in DATA.md, read on PRICES_READ. */
(function (root) {
  'use strict';
  var PRICES_READ = '2026-12-26';
  var PER_YEAR = { week: 52, fourweeks: 13, month: 12, quarter: 4, year: 1 };

  /* [id, group, name, pence, cycle] */
  var PRESETS = [
    ['netflix-ads', 'TV and film', 'Netflix Standard with adverts', 799, 'month'],
    ['netflix-std', 'TV and film', 'Netflix Standard', 1399, 'month'],
    ['netflix-prem', 'TV and film', 'Netflix Premium', 2099, 'month'],
    ['disney-ads', 'TV and film', 'Disney+ Standard with Ads', 699, 'month'],
    ['disney-std', 'TV and film', 'Disney+ Standard', 1199, 'month'],
    ['disney-std-y', 'TV and film', 'Disney+ Standard', 11990, 'year'],
    ['disney-prem', 'TV and film', 'Disney+ Premium', 1599, 'month'],
    ['disney-prem-y', 'TV and film', 'Disney+ Premium', 15990, 'year'],
    ['prime', 'TV and film', 'Amazon Prime', 899, 'month'],
    ['prime-y', 'TV and film', 'Amazon Prime', 9500, 'year'],
    ['prime-young', 'TV and film', 'Amazon Prime student or 18 to 24', 449, 'month'],
    ['appletv', 'TV and film', 'Apple TV', 999, 'month'],
    ['now-ent', 'TV and film', 'NOW Entertainment', 799, 'month'],
    ['now-enthbo', 'TV and film', 'NOW Entertainment and HBO Max', 999, 'month'],
    ['now-cinema', 'TV and film', 'NOW Cinema', 999, 'month'],
    ['now-sports', 'TV and film', 'NOW All Sky Sports', 3499, 'month'],
    ['hbo-ads', 'TV and film', 'HBO Max Standard With Ads', 599, 'month'],
    ['hbo-std', 'TV and film', 'HBO Max Standard', 999, 'month'],
    ['hbo-prem', 'TV and film', 'HBO Max Premium', 1499, 'month'],
    ['paramount', 'TV and film', 'Paramount+ cheapest plan', 599, 'month'],
    ['spotify', 'Music and books', 'Spotify Premium Individual', 1299, 'month'],
    ['spotify-duo', 'Music and books', 'Spotify Premium Duo', 1799, 'month'],
    ['spotify-fam', 'Music and books', 'Spotify Premium Family', 2199, 'month'],
    ['spotify-stu', 'Music and books', 'Spotify Premium Student', 599, 'month'],
    ['applemusic', 'Music and books', 'Apple Music Individual', 1199, 'month'],
    ['applemusic-fam', 'Music and books', 'Apple Music Family', 1999, 'month'],
    ['youtube-lite', 'Music and books', 'YouTube Premium Lite', 799, 'month'],
    ['youtube', 'Music and books', 'YouTube Premium Individual', 1299, 'month'],
    ['youtube-fam', 'Music and books', 'YouTube Premium Family', 1999, 'month'],
    ['audible', 'Music and books', 'Audible Standard', 599, 'month'],
    ['audible-prem', 'Music and books', 'Audible Premium', 899, 'month'],
    ['icloud-50', 'Storage and software', 'iCloud+ 50 GB', 99, 'month'],
    ['icloud-200', 'Storage and software', 'iCloud+ 200 GB', 299, 'month'],
    ['icloud-2tb', 'Storage and software', 'iCloud+ 2 TB', 899, 'month'],
    ['google-100', 'Storage and software', 'Google One Basic 100 GB', 159, 'month'],
    ['google-100-y', 'Storage and software', 'Google One Basic 100 GB', 1599, 'year'],
    ['google-ai-plus', 'Storage and software', 'Google AI Plus 2 TB', 799, 'month'],
    ['ms-personal', 'Storage and software', 'Microsoft 365 Personal', 849, 'month'],
    ['ms-personal-y', 'Storage and software', 'Microsoft 365 Personal', 8499, 'year'],
    ['ms-family', 'Storage and software', 'Microsoft 365 Family', 1049, 'month'],
    ['ms-family-y', 'Storage and software', 'Microsoft 365 Family', 10499, 'year'],
    ['xbox-ess', 'Games', 'Xbox Game Pass Essential', 699, 'month'],
    ['xbox-prem', 'Games', 'Xbox Game Pass Premium', 1099, 'month'],
    ['xbox-pc', 'Games', 'PC Game Pass', 1099, 'month'],
    ['xbox-ult', 'Games', 'Xbox Game Pass Ultimate', 1699, 'month'],
    ['ps-ess', 'Games', 'PS Plus Essential', 799, 'month'],
    ['ps-ess-y', 'Games', 'PS Plus Essential', 5999, 'year'],
    ['ps-extra', 'Games', 'PS Plus Extra', 1199, 'month'],
    ['ps-extra-y', 'Games', 'PS Plus Extra', 9999, 'year'],
    ['ps-prem', 'Games', 'PS Plus Premium', 1499, 'month'],
    ['ps-prem-y', 'Games', 'PS Plus Premium', 11999, 'year'],
    ['nso', 'Games', 'Nintendo Switch Online', 1799, 'year'],
    ['nso-fam', 'Games', 'Nintendo Switch Online family', 3149, 'year'],
    ['nso-exp', 'Games', 'Nintendo Switch Online + Expansion Pack', 3499, 'year'],
    ['nso-exp-fam', 'Games', 'Nintendo Switch Online + Expansion Pack family', 5999, 'year'],
    ['deliveroo', 'Delivery', 'Deliveroo Plus Gold', 499, 'month']
  ].map(function (p) { return { id: p[0], group: p[1], name: p[2], pence: p[3], cycle: p[4] }; });

  /* Shown before the visitor adds anything, labelled as an example. */
  var EXAMPLE = ['netflix-std', 'spotify', 'prime-y'];

  function preset(id) {
    for (var i = 0; i < PRESETS.length; i++) if (PRESETS[i].id === id) {
      var p = PRESETS[i];
      return { name: p.name, pence: p.pence, cycle: p.cycle, next: '' };
    }
    return null;
  }

  /* '£13.99', '13.99', '1,200', '1.2k', '99p' -> pence; anything else, zero or over £100,000 -> null */
  function pence(text) {
    var s = String(text == null ? '' : text).trim().replace(/[£\s]/g, '');
    var n;
    if (/^\d{1,3}p$/i.test(s)) n = +s.slice(0, -1);
    else if (/^\d{1,2}(\.\d{1,3})?k$/i.test(s)) n = Math.round(parseFloat(s) * 1e5);
    else if (/^(\d+|\d{1,3}(,\d{3})+)(\.\d{0,2})?$/.test(s) || /^\.\d{1,2}$/.test(s)) n = Math.round(parseFloat(s.replace(/,/g, '')) * 100);
    else return null;
    return n > 0 && n <= 1e7 ? n : null;
  }

  function money(p) {
    var s = (p / 100).toFixed(2).split('.');
    return '£' + s[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',') + '.' + s[1];
  }

  function valid(item) {
    return !!item && Number.isInteger(item.pence) && item.pence > 0 && Object.prototype.hasOwnProperty.call(PER_YEAR, item.cycle);
  }
  function yearly(item) { return valid(item) ? item.pence * PER_YEAR[item.cycle] : 0; }

  /* {count, year, month}: month is the year shared over 12, to the nearest penny. */
  function totals(items) {
    var good = (items || []).filter(valid);
    var year = good.reduce(function (t, i) { return t + yearly(i); }, 0);
    return { count: good.length, year: year, month: Math.round(year / 12) };
  }
  /* Most expensive first, for the list under the total. */
  function ranked(items) {
    return (items || []).filter(valid).map(function (i) { return { name: i.name, pence: i.pence, cycle: i.cycle, next: i.next, year: yearly(i) }; })
      .sort(function (a, b) { return b.year - a.year || String(a.name).localeCompare(String(b.name)); });
  }

  function ms(iso) {
    var m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(iso || '');
    if (!m || +m[1] < 2000 || +m[1] > 2100) return null;
    var t = Date.UTC(+m[1], +m[2] - 1, +m[3]);
    return new Date(t).toISOString().slice(0, 10) === iso ? t : null;
  }
  function iso(t) { return new Date(t).toISOString().slice(0, 10); }
  /* Always counted from the anchor, so 31 Jan gives 28 Feb then 31 Mar. */
  function step(anchor, cycle, n) {
    if (cycle === 'week' || cycle === 'fourweeks') return iso(ms(anchor) + n * (cycle === 'week' ? 7 : 28) * 864e5);
    var y = +anchor.slice(0, 4), m = +anchor.slice(5, 7) - 1, d = +anchor.slice(8);
    m += n * (cycle === 'month' ? 1 : cycle === 'quarter' ? 3 : 12);
    var last = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
    return iso(Date.UTC(y, m, Math.min(d, last)));
  }
  /* The first renewal on or after today, or null if there is no usable date. */
  function nextDate(item, today) {
    if (!valid(item) || ms(item.next) === null || ms(today) === null) return null;
    var out = item.next;
    for (var n = 1; out < today; n++) out = step(item.next, item.cycle, n);
    return out;
  }
  /* Dated subscriptions, soonest first. */
  function upcoming(items, today) {
    return (items || []).map(function (i) { return { name: i.name, pence: i.pence, cycle: i.cycle, date: nextDate(i, today) }; })
      .filter(function (r) { return r.date; })
      .sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : 0; });
  }

  /* Calendar repeat rule. Days 29 to 31 fall back to the month's last day instead of skipping months. */
  function rrule(anchor, cycle) {
    if (cycle === 'week') return 'FREQ=WEEKLY';
    if (cycle === 'fourweeks') return 'FREQ=WEEKLY;INTERVAL=4';
    var d = +anchor.slice(8), m = +anchor.slice(5, 7);
    if (cycle === 'year') return m === 2 && d === 29 ? 'FREQ=YEARLY;BYMONTH=2;BYMONTHDAY=28,29;BYSETPOS=-1' : 'FREQ=YEARLY';
    var base = cycle === 'quarter' ? 'FREQ=MONTHLY;INTERVAL=3' : 'FREQ=MONTHLY';
    if (d < 29) return base;
    var days = [];
    for (var x = 28; x <= d; x++) days.push(x);
    return base + ';BYMONTHDAY=' + days.join(',') + ';BYSETPOS=-1';
  }

  function esc(s) { return String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r\n|\r|\n/g, '\\n'); }
  /* Lines of at most 75 bytes, never splitting a character. */
  function fold(line) {
    var out = '', size = 0;
    Array.from(line).forEach(function (ch) {
      var c = ch.codePointAt(0), b = c < 128 ? 1 : c < 2048 ? 2 : c < 65536 ? 3 : 4;
      if (size + b > 75) { out += '\r\n '; size = 1; }
      out += ch; size += b;
    });
    return out;
  }
  function hash(s) {
    var h = 5381;
    for (var i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0;
    return h.toString(36);
  }

  /* One repeating all-day event per dated subscription. '' if none has a date.
     warnDays: reminder that many days before (default 3, 0 for none). */
  function ics(items, today, warnDays) {
    var warn = warnDays === undefined ? 3 : warnDays, stamp = String(today).replace(/-/g, '') + 'T000000Z', seen = {}, events = [];
    (items || []).forEach(function (i) {
      var date = nextDate(i, today);
      if (!date) return;
      var key = hash([i.name, i.pence, i.cycle, i.next].join('|'));
      seen[key] = (seen[key] || 0) + 1;
      var title = i.name + ' renews: ' + money(i.pence);
      events.push('BEGIN:VEVENT', 'UID:sub-' + key + '-' + seen[key] + '@lefttoit.com', 'DTSTAMP:' + stamp,
        'DTSTART;VALUE=DATE:' + date.replace(/-/g, ''), 'DTEND;VALUE=DATE:' + iso(ms(date) + 864e5).replace(/-/g, ''),
        'RRULE:' + rrule(i.next, i.cycle), 'TRANSP:TRANSPARENT', 'SUMMARY:' + esc(title),
        'DESCRIPTION:' + esc('Still using it? If not, cancel before this date. Check the price with the firm: it can change.'));
      if (warn > 0) events.push('BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + esc(title), 'TRIGGER:-P' + Math.floor(warn) + 'D', 'END:VALARM');
      events.push('END:VEVENT');
    });
    if (!events.length) return '';
    return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Left To It//Subscription total//EN', 'CALSCALE:GREGORIAN']
      .concat(events, 'END:VCALENDAR').map(fold).join('\r\n') + '\r\n';
  }

  var api = { PRICES_READ: PRICES_READ, PER_YEAR: PER_YEAR, PRESETS: PRESETS, EXAMPLE: EXAMPLE, preset: preset, pence: pence, money: money,
    yearly: yearly, totals: totals, ranked: ranked, nextDate: nextDate, upcoming: upcoming, rrule: rrule, ics: ics };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.SubTotal = api;
})(this);
