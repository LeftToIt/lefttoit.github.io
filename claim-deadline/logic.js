/* Last day to claim. Pure functions: no DOM, no storage, no clock. Figures and sources: DATA.md (all read again 26 Dec 2026).
   Dates are 'YYYY-MM-DD'. Browser: window.ClaimDeadline. Node: require. */
(function (root) {
  'use strict';
  var DAY = 86400000, CHECKED = '2026-12-26';
  var RM = 'https://help.royalmail.com/personal/s/article/Royal-Mail-Claims-Centre-process-and-options';
  var SRC = {
    rail: 'https://assets.nationalrail.co.uk/e8xgegruud3g/7iflSDtwN50mQZMP6SKWH0/3bded7549df32c2f5eeadefac8bcb5d9/National_Rail_Conditions_of_Travel_July_2026.pdf',
    caa: 'https://www.caa.co.uk/air-passengers/travel-problems-and-rights/travel-complaints/how-the-caa-can-help/',
    caaAdr: 'https://www.caa.co.uk/air-passengers/travel-problems-and-rights/travel-complaints/alternative-dispute-resolution/',
    bags: 'https://www.caa.co.uk/air-passengers/about-your-trip/baggage/lost-delayed-or-damaged-baggage/',
    ofcomAuto: 'https://www.ofcom.org.uk/phones-and-broadband/service-quality/automatic-compensation-need-know',
    ofcomAdr: 'https://www.ofcom.org.uk/phones-and-broadband/service-quality/adr-schemes',
    rm: RM, evri: 'https://www.evri.com/terms-and-conditions',
    risk: 'https://www.legislation.gov.uk/ukpga/2015/15/section/29',
    reject: 'https://www.legislation.gov.uk/ukpga/2015/15/section/22',
    six: 'https://www.legislation.gov.uk/ukpga/2015/15/section/19',
    ew: 'https://www.legislation.gov.uk/ukpga/1980/58/section/5',
    sco: 'https://www.legislation.gov.uk/ukpga/1973/52/section/6',
    ni: 'https://www.legislation.gov.uk/nisi/1989/1339/article/4'
  };
  var YEARS = { ew: 6, sco: 5, ni: 6 };
  var NATION = { ew: 'England and Wales', sco: 'Scotland', ni: 'Northern Ireland' };

  function ms(d) {
    var t = typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d) ? Date.parse(d + 'T00:00:00Z') : NaN;
    if (isNaN(t) || new Date(t).toISOString().slice(0, 10) !== d) throw new Error('Not a date: ' + d);
    return t;
  }
  function real(d) { try { ms(d); return true; } catch (e) { return false; } }
  function addDays(d, n) { return new Date(ms(d) + n * DAY).toISOString().slice(0, 10); }
  function addMonths(d, n) { // 31 August plus 6 months is the last day of February
    var x = new Date(ms(d)), y = x.getUTCFullYear(), m = x.getUTCMonth() + n;
    var last = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
    return new Date(Date.UTC(y, m, Math.min(x.getUTCDate(), last))).toISOString().slice(0, 10);
  }
  function nation(n) { n = n || 'ew'; if (!Object.prototype.hasOwnProperty.call(YEARS, n)) throw new Error('Not a nation: ' + n); return n; }
  // kind: 'last' = last day to act; 'soft' = recommended, not a legal cut-off; 'from' = earliest day; 'due' = they should have paid by
  function item(kind, id, date, label, src, note) { return { kind: kind, id: id, date: date, label: label, source: src, note: note || '' }; }
  function court(date, n) {
    return item('last', 'court', addMonths(date, 12 * YEARS[n]), 'Last day to start a court claim (' + NATION[n] + ', ' + YEARS[n] + ' years)',
      n === 'sco' ? SRC.sco : n === 'ni' ? SRC.ni : SRC.ew);
  }

  var RULES = {
    // { date: journey date, or the date you meant to travel, travelled: true|false }
    train: function (o) {
      var t = o.travelled !== false;
      return [item('last', 'train', addDays(o.date, 28), t ? 'Last day to claim delay compensation' : 'Last day to ask for a refund', SRC.rail,
        t ? 'The train company may allow longer. Great Britain only, not London Underground or trams.' : 'Write to the train company (season tickets differ). Great Britain only, not London Underground or trams.')];
    },
    // { date: flight date, nation, finalReply?: date of the airline's final answer }
    flight: function (o) {
      var n = nation(o.nation), c = court(o.date, n), out = [c];
      if (n === 'ni') c.note = 'For delay or cancellation compensation. Our reading of the Northern Ireland time limit; the CAA page gives none.';
      else { c.source = SRC.caa; c.note = 'For delay or cancellation compensation.'; }
      if (o.finalReply) {
        var a = addDays(addMonths(o.finalReply, 12), -1);
        out.push(item('last', 'adr', a < c.date ? a : c.date, 'Last day to take it to the airline complaint scheme', SRC.caaAdr,
          'Only if the airline is signed up to a scheme.'));
      }
      return out;
    },
    // { date: when you got the bag, problem: 'damaged'|'lost'|'delayed' }
    bags: function (o) {
      var days = { damaged: 7, lost: 7, delayed: 21 }[o.problem];
      if (!days) throw new Error('Not a bag problem: ' + o.problem);
      return [item('last', 'bags', addDays(o.date, days), 'Last day to write to the airline', SRC.bags,
        { damaged: '', lost: 'For things missing from your bag, counted from the day you got it. A whole bag that never turns up: tell the airline at once.', delayed: 'Count from the day the late bag reached you.' }[o.problem])];
    },
    // { fixed?: date fixed / missed visit / late start, complained?: date, deadlock?: date of deadlock letter }
    broadband: function (o) {
      var out = [];
      if (o.fixed) out.push(item('due', 'credit', addDays(o.fixed, 30), 'Automatic compensation should be on your account by', SRC.ofcomAuto, 'Only providers in Ofcom\'s scheme. No claim needed.'));
      if (o.complained) out.push(item('from', 'adr-from', addDays(o.complained, 42), 'You can go to the dispute scheme from', SRC.ofcomAdr, 'Sooner if you get a deadlock letter: your provider\'s final answer, saying it can\'t settle your complaint.'));
      if (o.deadlock) out.push(item('last', 'adr', addDays(addMonths(o.deadlock, 12), -1), 'Last day to take it to the dispute scheme', SRC.ofcomAdr,
        'A deadlock letter is your provider\'s final answer, saying it can\'t settle your complaint.'));
      if (!out.length) throw new Error('Give a fixed, complained or deadlock date');
      return out;
    },
    // { date: posting date (Royal Mail) or order date (Evri), or delivery due date (shop), carrier: 'shop'|'royalmail'|'tracked'|'evri', nation, abroad? }
    parcel: function (o) {
      if (o.carrier === 'shop') return [court(o.date, nation(o.nation))].map(function (c) {
        c.note = 'For a claim against the shop. The parcel is the shop\'s risk until you have it, unless you chose your own courier: ask the shop.'; return c;
      });
      if (o.carrier === 'royalmail') return [item('last', 'royalmail', addDays(o.date, 80), 'Last day to claim for lost or damaged post', RM, 'For UK post by 1st Class, 2nd Class, Signed For and Special Delivery. Special Delivery arrived late? Claim within 14 days of posting. Sent abroad: 6 months. Lost: you can claim from 10 working days after it was due (Special Delivery: 5). Bought the postage through eBay, Vinted or similar? Claim there.')];
      if (o.carrier === 'tracked') return [item('last', 'tracked', addDays(o.date, 37), 'Last day to claim for lost or damaged post', RM, 'For Royal Mail Tracked in the UK only. Signed For and Special Delivery have a tracking number too, but count as Other Royal Mail. Lost: you can claim from 7 working days after it was due. Business accounts have their own limit. Bought the postage through eBay, Vinted or similar? Claim there.')];
      if (o.carrier === 'evri') return [item('soft', 'evri', addDays(o.date, o.abroad ? 45 : 28), 'Evri recommends claiming by', SRC.evri, 'Sending as a private person, this does not remove your legal rights.')];
      throw new Error('Not a carrier: ' + o.carrier);
    },
    // { date: day the goods were delivered, installed?: day the shop said installation was done, nation }
    goods: function (o) {
      var n = nation(o.nation), c = court(o.date, n);
      var start = o.installed && ms(o.installed) > ms(o.date) ? o.installed : o.date; // only the 30 days waits for installation
      c.note = 'A time limit for going to court, not a promise the goods should last that long.';
      return [
        item('last', 'reject', addDays(start, 30), 'Last day to reject faulty goods for a full refund', SRC.reject, 'Shorter for food and other perishables. Paused while a repair or replacement is under way.'),
        item('last', 'six-months', addDays(addMonths(o.date, 6), -1), 'Up to this day, a fault is taken to have been there at delivery', SRC.six, 'Unless the shop shows otherwise. After it, you can still claim but may need to prove it.'),
        c
      ];
    }
  };

  // claim(type, opts, today) -> items in date order, each with daysLeft (0 = today) and passed
  function claim(type, opts, today) {
    if (!Object.prototype.hasOwnProperty.call(RULES, type)) throw new Error('Not a claim type: ' + type);
    var now = ms(today);
    return RULES[type](opts || {}).map(function (x) {
      x.daysLeft = Math.round((ms(x.date) - now) / DAY);
      x.passed = x.daysLeft < 0 && x.kind !== 'from'; // an opening date in the past is still open
      return x;
    }).sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : 0; });
  }

  var api = { claim: claim, real: real, addDays: addDays, addMonths: addMonths, SOURCES: SRC, CHECKED: CHECKED, TYPES: Object.keys(RULES) };
  if (typeof module === 'object' && module.exports) module.exports = api; else root.ClaimDeadline = api;
})(this);
