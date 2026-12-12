# Which Octopus tariff would cost you least? Free checker | Left To It

Source: https://lefttoit.com/energy/tariff/
Last built: 2026-12-12

# Which Octopus tariff would cost you least?

Your yearly kWh and postcode are enough. [Or let your assistant do it](#p-ai).

**How it works**

Bring your usage the quickest way you can and tell us what you have at home. We price every Octopus tariff for electricity and gas on your use at today's live prices, and show what you pay now, what homes like yours pay, and the best set-up for you. Octopus tariffs only: to compare every supplier, use a comparison site.

Everything is worked out on your phone or computer. We don't store your readings, we can't see them, and nothing is sent to us. An Octopus API key goes straight from your browser to Octopus and is never saved. We never ask for a password.

Electricity a year (kWh)

Postcode

**Stays on your device.** Nothing is sent to us.

**More options: meter file, Octopus, gas, solar, car**

1. Bring your usage

Not sure of your kWh? Pick the nearest:

**Only know your monthly payment?**

Your monthly Direct Debit (£)

It covers

**Rough: worked back from the price cap.?More about this**

We work back from today's price cap, split like a typical home. It's rough: payments are often set high or low.

**Typical home: 2,500 kWh.?More about this**

Typical home: 2,500 kWh a year (Ofgem's figure). Smaller and bigger are our rough figures. Without readings we shape a typical day from your answers below.

Account number
API key

Nothing is sent to Octopus until you press this.

**On Octopus's API access page.?More about this**

Find both on Octopus's [API access page](https://octopus.energy/dashboard/new/accounts/personal-details/api-access) (you need to be signed in). This brings in your usage, your solar export readings and your current tariff in one go.

**Is it safe to use my API key?**

Treat the key like a password. Anyone holding it can read your Octopus account details (name, address, meters, tariff and usage), and Octopus's other API accepts it for some account actions too. This page only reads your readings and tariff.

**What happens to it here:** it goes from your browser straight to Octopus and nowhere else. We don't store it or see it, and your browser won't offer to save it. A security setting tells your browser to block the page's code from connecting to anywhere except Octopus. That guards against anything being slipped into the page; it can't protect a key you've copied elsewhere.

**Check it yourself:** on a computer, press F12 (or right-click, Inspect), open the Network tab, and run the check: apart from the page itself, every request goes to Octopus (api.octopus.energy, and api.oegb-kraken.energy for some prices). The page's code is public: [engine.js](engine.js) and this page's source.

**Afterwards:** if someone else or an AI assistant saw your key, you can make a new one on the same Octopus page. The old key then stops working, so anything else that uses it (like Home Assistant) needs the new one. Rather not use a key at all? Download your readings from the Octopus app or website and use "Meter file" instead.

**Add your electricity meter file** Tap to choose it, or drag it here (CSV)

**Most meter files work.?More about this**

Works with the download from your Octopus dashboard, the free Bright app (any smart meter, any supplier: see below for getting the CSV), Home Assistant and most supplier apps: any file with a time column and a kWh column, or one row per day with 48 half-hour columns. Hourly or daily readings also work, but time-of-day tariffs are judged less well.

Not with Octopus? Get your half-hourly readings free from Bright

**Bright: free, reads any smart meter.?More about this**

Bright is a free app from Hildebrand that reads any UK smart meter, whoever supplies you. It's the easiest way to get the readings that make this checker most accurate.

- Get the free [Bright app](https://glowmarkt.com/bright) (Hildebrand's own page) and sign up. Then tap "Set up Smart Meter": it checks your home is yours using your in-home display's ID, a recent bill or a card check.

- Once your readings show in Bright, sign in with the same account at [glowmarkt.com](https://glowmarkt.com/login), go to "My Account" and download your electricity readings as a CSV file.

- Drop that file in the box above.

**Why can't you just log in here?** We never ask for your Bright (or any) password. You fetch the file yourself, and it stays on your device. After you sign up, Bright fetches the history your meter holds (up to 13 months), usually within 48 hours. Even a few weeks of readings gives a useful answer.

**Or paste readings**

Any of the layouts above, pasted as text. Handy for AI assistants.

Export readings, if you have solar (optional)

**Copy this to your assistant.?More about this**

Copy this to your assistant. It can find your usage in your email or energy app, fill in this page, run it and report back. It should ask you before switching anything.

```
Check whether I'd pay less on an Octopus Energy tariff. Open https://lefttoit.com/energy/tariff/ .
1. Get my usage the least sensitive way you can. Best: a half-hourly usage download (CSV) from my supplier's website or app, or the Bright app's website, dropped into "Meter file". That replays my real use against every tariff. Next best: my yearly electricity and gas kWh from a bill, in "Type it in" (a rough estimate on a typical daily pattern). Roughest: my monthly Direct Debit.
2. Only if I want to use my Octopus account: ask me first. Say: "I'll see your Octopus API key. Whoever has it can read your account details and usage. Is that OK?" Never put the key in a link or in chat. Then press "Check with my Octopus account".
3. Ask me only what you can't find, in this order: my postcode (use the postcode, not a region letter; region C is for London postcodes only); whether we have gas and its kWh a year; an electric car (miles a year, and whether the car or charger is on Octopus's Intelligent list); solar (how much we export a year, and what we're paid for it now); a battery and its size; a heat pump or electric heating, and whether the house can take it; and what I pay now per kWh and per day, for import and export. Tick only what we really have. If I'm on a time-of-use tariff like Flux, Go or Agile, a single price doesn't describe it: use the meter file or my account instead. Never pair an Agile import with a Flux export.
4. Press "Check my tariffs", then read "Results as data". Tell me: the answer in one line, what I'd save a year, the cost to switch, any "Check this" warnings, which figures were typical rather than mine (anything listed under basedOn as typical is a default, not my number), any export earnings left out because no export figure was given, and the When to switch plan with its reminders.
5. Ask me before switching anything. Don't regenerate or replace an Octopus API key to test this: a new key cancels the old one, and other apps I use (like Home Assistant) may need it. Never put a key or password in a link or in chat, and never ask me for a password.
```

Assistants can also use a link with settings filled in (see "For AI assistants" below the checker).

2. What you have at home

**Tick what you have.?More about this**

Tick what you have. Each one asks a couple of quick questions; leave any blank and we'll use a typical figure.

Smart meter
Mains gas
Electric car
Solar panels
Home battery
Heat pump
Electric heating

No smart meter? Agile, Go, Flux, Intelligent, Cosy, Snug and Tracker need one. Octopus fits them free.

Your gas

Gas a year (kWh)

**On your gas bill, in kWh.?More about this**

On your gas bill or annual statement in kWh. If you picked a home size above, we filled this in to match.

Your electric car

Is your car or charger on Octopus's Intelligent list?

**Needs certain cars and chargers.?More about this**

Intelligent Octopus Go is often the cheapest, but only works with [certain cars and chargers](https://octopus.energy/intelligent-octopus/eligibility).

Your readings already show when the car charges.

Miles a year

It charges

**More detail (optional)**

Miles per kWh

Charging away from home? Leave those miles out.

The yearly kWh you gave already includes charging the car (it does if it's from your bill or payment)

Your solar panels

Roughly how much you sell back a year (kWh)

**On your export statement.?More about this**

On your export statement. Only needed if you're not bringing export readings.

What you're paid now for exports (p per kWh)

**On your export statement.?More about this**

On your export statement (Smart Export Guarantee). We compare it with Octopus's export tariffs.

Your readings already include the solar you use yourself. With no export readings, we estimate exports from the figure above, or from your panel size: size (kWp)

Size (kWp)

Which way they face

Is anyone home in the daytime?

**More detail (optional)**

Yearly output per kWp (kWh)

**On your quote or inverter app.?More about this**

Your installer's quote or inverter app shows this. Southern England is often higher, Scotland lower. Panels count: most are about 0.4 kWp each.

Your home battery

Your readings already show what your battery does today, on your current tariff.

Usable size (kWh)

Inverter power (kW)

**On the battery's app or spec sheet.?More about this**

Both are on the battery's app or spec sheet. The inverter power is how fast it can charge and empty, which limits how much cheap power it can buy and use later.

**More detail (optional)**

Round-trip efficiency (%)

**How we plan the battery.?More about this**

We plan the battery for each tariff: fill from spare solar first, then from the grid in the cheapest hours where that pays, then cover your most expensive hours.

Your heating

Your readings already show your heating.

How it runs

Heating's share of your yearly kWh

**Not sure? We use a typical figure.?More about this**

Not sure? We assume 3,000 kWh for a heat pump and 5,000 for electric heaters (our rough figures), spread mostly over November to March. The heat pump's app usually shows yours.

Blank postcode? We use typical UK prices (Eastern England).

3. What you pay now (optional)

**From your bill. Blank = the price cap.?More about this**

From your bill, whoever supplies you. With these we show your own saving. Blank? We compare with the price cap, what a standard variable tariff costs. The cap figures are for Direct Debit on a single-rate meter. Ofgem's caps for prepayment, paying on receipt of a bill and Economy 7 are a little different, and we don't show them yet.

Electricity, p per kWh

Electricity, p per day

**One flat price per kWh only.?More about this**

For one flat price per kWh. On day and night rates (Economy 7, or a car tariff)? Leave these blank, or use a meter file or your Octopus account.

Gas, p per kWh

Gas, p per day

## What each Octopus tariff would cost you

A year at today's live prices, on your use.

From 1 January 2027, Ofgem's price cap for electricity is 32.69p per kWh plus 54.77p a day (Great Britain average, Direct Debit): about **£1,017 a year** for a typical home's 2,500 kWh. The checker prices every Octopus tariff on your own use against that. Worked out 12 December 2026 from Ofgem's published figures.

Updated 12 Dec 2026

**Today, 12 Dec:** Octopus Agile averages **32.1p** a kWh.

**More**

Eastern England. Range 24.3p to 48.3p. Cheapest two hours: 02:00 to 04:00.

Stays on your device. Octopus tariffs only.

****More**: is it safe, for assistants, switching, the sums**

**Live prices:** read from Octopus's own public price feed the moment you press the button. **Your data:** stays on your device. Nothing is sent to us or stored. **Not whole-market:** this checks Octopus tariffs only.

**Is this safe?** The page is plain HTML and JavaScript you can read. It has no cookies, no analytics and no server of ours. Your readings or key are used inside your browser tab and are gone when you close it. The only places it talks to are Octopus's public price feed, plus Octopus when you choose your account. Your postcode goes to Octopus only to find your region.

For AI assistants

People can hand this whole check to Muse, Claude or another assistant: see "Or let your assistant do it" at the top.

For assistants: after a run, the results appear as JSON in the element #results-json, under "Results as data" (also on the Copy button). Settings that aren't private can go in the link, for example [?tab=none&annual=3000&miles=8000&ev=1®ion=C&run=1](?tab=none&annual=3000&miles=8000&ev=1&region=C&run=1). Options: tab (octopus, file, none for yearly kWh, or assistant; bright opens the file tab), region (A to H, J to N or P; there is no I or O) or postcode, annual (kWh of electricity bought a year), ev, solar, battery, heatpump, electricheat (1 to tick), cur and curs (current electricity p/kWh and p/day), gas (gas kWh a year; ticks Mains gas), curg and curgs (current gas p/kWh and p/day), run=1. With tab=none the ticks' follow-up answers also work: miles, mpk (miles per kWh), charge (0030-0430, 2330-0530, 0000-0700 or 1700-2200), evin=1 (yearly kWh already includes the car), kwp, face (1 south, 0.95, 0.82 east or west, 0.6 north), day (0.45 mostly out, 0.6, 0.75 mostly home) and yield (kWh per kWp), batt, bkw (battery kWh and inverter kW) and beff (round-trip %), intel (yes or no: car or charger on Octopus's Intelligent list), expnow (export p/kWh paid now), heat (heating kWh within the yearly figure) and htype (heatpump, storage or direct). The results JSON includes comparison (you now, homes like yours, best for you, and move-or-keep advice per fuel), basedOn (every figure used, yours or a typical figure) couldSaveMore (solar, battery, heat pump, car) and switchPlan (which tariffs to be on in which months, gas fix-or-not, dated reminders and a sayToPerson line: offer to set the reminders). Never put an API key or password in a link.

Switching

**Want to switch to one of these?** Each tariff has its own page on [octopus.energy](https://octopus.energy/), where you can check who it suits and switch.

**Want every supplier?** This tool only covers Octopus. To compare the whole market, use an Ofgem Confidence Code accredited comparison site, such as [Uswitch](https://www.uswitch.com/gas-electricity/).

**How the sum works**

1. Your last 12 months of half-hour readings (or fewer, scaled up to a year). 2. For each tariff, today's direct debit price for every half hour of the day, read from Octopus's public feed at the time shown, as you'd be charged: household electricity in Great Britain has 0% VAT from 1 October 2026 (HMRC, Revenue and Customs Brief 10 (2026); the Budget extends it to 30 June 2027), and gas has 5%. 3. Agile and Agile Outgoing change every half hour, so they use the actual price for each half hour you used (past prices). 4. Cost for a year = each half hour's kWh × that half hour's price, plus the daily standing charge × 365. 5. Your readings already include the effect of any solar you use yourself. 6. Gas, if you add it, is your yearly kWh × today's unit price plus the standing charge × 365. 7. Without readings, your answers to the follow-up questions shape a typical year: car charging in the hours you pick, heating mostly in winter, solar by month and daylight (about 850 kWh per kWp; you use part of it at home), and a battery planned for each tariff's cheap hours. 8. The price cap comparison uses Ofgem's cap rates for your region in force on the day. Not included: Octopus's extra smart-charging hours on Intelligent tariffs, any switching credit, exit fees, price changes after today. Variable prices can change. Fixed prices are fixed for the term. These are estimates, not quotes.

Left To It: independent, not part of Octopus Energy.

**More**

Tariff names and prices come from Octopus Energy's public price feed. Check the tariff's own page before switching. Code: [engine.js](engine.js). Built with AI (Claude).

## Ask your own assistant

Copy one prompt into Muse, Claude, ChatGPT or Gemini.

**See the prompt**

Use lefttoit.com/energy/tariff/ to check my energy costs. Find my usage and tariff in my email or bills, run the numbers, and tell me in one line what it means for me. Check in with me before changing anything.

> This page is an interactive checker that works in the browser. Assistants can set it up by link: see https://lefttoit.com/energy/tools.json.
