/* When-to-switch planner. Pure maths, no network. Browser: window.SwitchPlanner; Node: module.exports.
   Works out, month by month, which tariff pair (import + export) costs least, then plans the fewest
   worthwhile switches, keeping at least one month on each tariff (Octopus asks for 30 days between smart tariffs). */
(function (root) {
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  function monthOf(t) { return new Date(t).getUTCMonth(); }

  // £ for each calendar month (12 numbers). slots: [{t,kwh,ls}]; priceAt(slot) p/kWh; standing p/day.
  // sign +1 for import (you pay), -1 for export (you earn).
  function monthly(slots, priceAt, standing, sign) {
    var p = new Array(12).fill(0), days = new Array(12).fill(0);
    for (var i = 0; i < slots.length; i++) {
      var s = slots[i], m = monthOf(s.t), v = priceAt(s);
      if (isFinite(v)) p[m] += sign * s.kwh * v;
      days[m] += 1 / 48;
    }
    return p.map(function (x, m) { return (x + (sign > 0 ? (standing || 0) * days[m] : 0)) / 100; });
  }

  function add(a, b) { return a.map(function (x, i) { return x + (b ? b[i] : 0); }); }

  function when(s) { var a = MONTHS[s.months[0]], b = MONTHS[s.months[s.months.length - 1]]; return a === b ? 'in ' + a : 'from ' + a + ' to ' + b; }
  // options: [{name, monthly:[12] net £ (import cost minus export earnings)}]
  // o: {start: month 0-11 the plan starts, switchCost: £ hassle per switch (default 5), minMonths: 1}
  function plan(options, o) {
    o = o || {};
    var start = o.start || 0, pen = o.switchCost == null ? 5 : o.switchCost, n = options.length;
    if (!n) return null;
    var order = []; for (var k = 0; k < 12; k++) order.push((start + k) % 12);
    // DP: best[k][j] = least cost for months order[0..k] ending on option j.
    var best = [], from = [];
    for (k = 0; k < 12; k++) {
      best.push([]); from.push([]);
      for (var j = 0; j < n; j++) {
        var c = options[j].monthly[order[k]];
        if (k === 0) { best[k][j] = c; from[k][j] = -1; continue; }
        var b = Infinity, bi = -1;
        for (var i = 0; i < n; i++) { var v = best[k - 1][i] + (i === j ? 0 : pen); if (v < b) { b = v; bi = i; } }
        best[k][j] = b + c; from[k][j] = bi;
      }
    }
    var end = 0; for (j = 1; j < n; j++) if (best[11][j] < best[11][end]) end = j;
    var seq = new Array(12); seq[11] = end;
    for (k = 11; k > 0; k--) seq[k - 1] = from[k][seq[k]];
    // Best single tariff all year, for comparison.
    var totals = options.map(function (op) { return op.monthly.reduce(function (x, y) { return x + y; }, 0); });
    var single = 0; for (j = 1; j < n; j++) if (totals[j] < totals[single]) single = j;
    var segs = [];
    for (k = 0; k < 12; k++) {
      var last = segs[segs.length - 1];
      if (last && last.option === seq[k]) last.months.push(order[k]);
      else segs.push({ option: seq[k], name: options[seq[k]].name, months: [order[k]] });
    }
    // The year repeats: if the plan ends on the tariff it started on, show them as one stretch (e.g. Flux from October to March).
    var cyc = segs.map(function (s) { return { option: s.option, name: s.name, months: s.months.slice() }; });
    if (cyc.length > 2 && cyc[0].option === cyc[cyc.length - 1].option) { var tail = cyc.pop(); cyc[0].months = tail.months.concat(cyc[0].months); }
    var planCost = 0; for (k = 0; k < 12; k++) planCost += options[seq[k]].monthly[order[k]];
    var switches = segs.length - 1;
    return {
      segments: segs.map(function (s) { return { name: s.name, from: MONTHS[s.months[0]], to: MONTHS[s.months[s.months.length - 1]], months: s.months, when: when(s) }; }),
      switches: switches,
      planCost: planCost,
      bestSingle: { name: options[single].name, cost: totals[single] },
      extraSaving: totals[single] - planCost,
      start: start,
      months: order.map(function (m, k) { return { month: MONTHS[m], name: options[seq[k]].name, cost: options[seq[k]].monthly[m], stay: options[single].monthly[m] }; }),
      names: options.map(function (o) { return o.name; }),
      cycle: cyc.map(function (s) { return { name: s.name, months: s.months, when: when(s) }; }),
      worthIt: switches > 0 && totals[single] - planCost >= Math.max(o.minGain == null ? 50 : o.minGain, pen * switches * 2)
    };
  }

  // Dates to act on, from today: each change of tariff in the next 12 months (wrapping into next year).
  // p.start is the current month, so segment 0 is "right now".
  function reminders(p, now) {
    if (!p || !p.worthIt) return [];
    var d = new Date(now), y = d.getUTCFullYear(), out = [];
    var n = p.segments.length, cyc = p.segments.slice();
    if (n > 1 && p.segments[n - 1].name !== p.segments[0].name) cyc.push(p.segments[0]); // the switch back that starts next year's cycle
    cyc.forEach(function (s, i) {
      if (i === 0) return;
      var m = s.months[0], yr = y + (m <= d.getUTCMonth() ? 1 : 0), prev = cyc[i - 1].name;
      var watch = 'Switch on or after this date: Octopus asks for 30 days on a smart tariff before you move to another, and moving to a standard tariff locks you out of smart tariffs for 30 days.';
      if (/agile/i.test(s.name)) watch += ' Joining Agile starts a new 12-month Agile term at that day\'s standing charge (no exit fee).';
      if (/flux/i.test(s.name)) watch += ' On the old Feed-in Tariff? Moving to Flux stops your FiT export payments: check first.';
      watch += ' Re-run the checker first: prices change.';
      out.push({ date: new Date(Date.UTC(yr, m, 1)).toISOString().slice(0, 10), action: 'Switch from ' + prev + ' to ' + s.name,
        why: s.name + ' is likely to cost less ' + s.when + ', going by last year\'s prices and your use.', watch: watch });
    });
    return out.sort(function (a, b) { return a.date < b.date ? -1 : 1; });
  }

  function fold(line) { // RFC 5545: lines over 75 octets continue on the next line after a space
    var out = '', cur = '', n = 0;
    for (var i = 0; i < line.length; i++) { var c = line[i], b = unescape(encodeURIComponent(c)).length;
      if (n + b > (out ? 74 : 75)) { out += (out ? '\r\n ' : '') + cur; cur = ''; n = 0; }
      cur += c; n += b; }
    return out ? out + '\r\n ' + cur : cur;
  }
  function icsEsc(s) { return String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n'); }
  // A calendar file made on the visitor's own device. url: the checker link to re-run.
  function ics(list, url, stamp) {
    var L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Left To It//Tariff checker//EN', 'CALSCALE:GREGORIAN'];
    list.forEach(function (r, i) {
      var d = r.date.replace(/-/g, ''), nd = new Date(Date.parse(r.date) + 86400000).toISOString().slice(0, 10).replace(/-/g, '');
      L.push('BEGIN:VEVENT', 'UID:lefttoit-' + d + '-' + i + '@lefttoit.com', 'DTSTAMP:' + (stamp || '20260101T000000Z'),
        'DTSTART;VALUE=DATE:' + d, 'DTEND;VALUE=DATE:' + nd, 'SUMMARY:' + icsEsc(r.action),
        'DESCRIPTION:' + icsEsc(r.why + '\n' + r.watch + (url ? '\nCheck again: ' + url : '')),
        'BEGIN:VALARM', 'TRIGGER:-P2D', 'ACTION:DISPLAY', 'DESCRIPTION:' + icsEsc(r.action), 'END:VALARM', 'END:VEVENT');
    });
    L.push('END:VCALENDAR');
    return L.map(fold).join('\r\n') + '\r\n';
  }
  function googleLink(r, url) {
    var d = r.date.replace(/-/g, ''), nd = new Date(Date.parse(r.date) + 86400000).toISOString().slice(0, 10).replace(/-/g, '');
    return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(r.action) +
      '&dates=' + d + '/' + nd + '&details=' + encodeURIComponent(r.why + '\n' + r.watch + (url ? '\nCheck again: ' + url : ''));
  }

  // Advice that switches itself off: items {text, until:'YYYY-MM-DD', source?, sourceDate?}. Expired ones are dropped.
  function fresh(items, now) { return items.filter(function (a) { return a.until && Date.parse(a.until + 'T23:59:59Z') >= now; }); }

  function nice(d) { var x = new Date(d + 'T12:00:00Z'); return x.getUTCDate() + ' ' + MONTHS[x.getUTCMonth()] + ' ' + x.getUTCFullYear(); }
  // Line an assistant can say to the person.
  function agentLine(p, rem) {
    if (!p) return '';
    if (!p.worthIt) return 'Staying on ' + p.bestSingle.name + ' all year looks best; switching wouldn\'t save enough to be worth it. Want me to remind you to check again in six months?';
    var first = rem[0];
    return 'Right now: ' + p.segments[0].name + '. The plan is ' + p.cycle.map(function (s) { return s.name + ' (' + s.when + ')'; }).join(', then ') +
      ', about £' + Math.round(p.extraSaving) + ' a year less than staying on ' + p.bestSingle.name + '. Watch out: Octopus asks for 30 days between smart tariffs, and prices change, so re-check before each switch.' +
      (first ? ' Want me to set a reminder for ' + nice(first.date) + ' (' + first.action + ')?' : '');
  }

  var api = { MONTHS: MONTHS, monthly: monthly, add: add, plan: plan, reminders: reminders, ics: ics, googleLink: googleLink, fresh: fresh, agentLine: agentLine };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.SwitchPlanner = api;
})(this);
