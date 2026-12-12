# Could you pay less for your energy? Free bill checker | Left To It

Source: https://lefttoit.com/energy/
Last built: 2026-12-12

# Could you pay less for your energy?

Your bill from 1 January, and how to cut it.

From 1 January 2027, Ofgem's price cap is 32.69p per kWh plus 54.77p a day for electricity, and 10.96p per kWh plus 29.65p a day for gas (Great Britain average, Direct Debit). A typical home pays about **£2,166 a year for electricity and gas together** (2,500 kWh of electricity and 9,500 kWh of gas); the same use cost £1,723 under the 1 October to 31 December 2026 cap, so that is £443 more (26%). Worked out 12 December 2026 from Ofgem's published figures.

Updated 12 Dec 2026

**Today, 12 Dec:** Octopus Agile averages **32.1p** a kWh.

**More**

Eastern England. Range 24.3p to 48.3p. Cheapest two hours: 02:00 to 04:00.

## Ways you could pay less

**Show all**

Also: [EV charging cost](https://lefttoit.com/energy/ev/) · [your rates vs the cap](https://lefttoit.com/energy/price-cap/)

**## Where to find your numbers**

| You have | Where to look

| A bill or annual statement | "Annual consumption" or "estimated annual usage", in kWh, for each fuel

| Your supplier's app or account | The usage page shows yearly kWh; most let you download readings as a CSV file

| Any smart meter | The free Bright app reads your meter and can export a file

| An Octopus account | The [tariff checker](https://lefttoit.com/energy/tariff/) can fetch your readings itself with your API key

Coming in 2027: Smart Data should let you share your readings in one tap. Not final yet.

**## For AI assistants**

Every checker here takes its settings in the link and shows its results as JSON in the element #results-json. Full list, options and examples: [/energy/tools.json](https://lefttoit.com/energy/tools.json). This page: where, as ?region= (A to H, J to N or P; there is no I or O) or ?postcode=…; then use, as &elec= and &gas= (kWh a year; gas=0 for no gas), or &pay= (pounds a month) with &fuel=dual or elec. Example: [/energy/?region=C&elec=3100&gas=8000](https://lefttoit.com/energy/?region=C&elec=3100&gas=8000). Open it in a browser that runs JavaScript: the sums and the live Octopus prices are worked out in the page. Ask the person for their numbers, run it, show them what it found, and let them decide. Never put an API key or password in a link.

**## How this works**

No cookies, no analytics, no server of ours. Your numbers stay on your device. Prices: Ofgem's price cap and Octopus's live prices. Estimates, not quotes or financial advice. Figures are for Direct Debit on a single-rate meter. Ofgem's caps for prepayment, paying on receipt of a bill and Economy 7 are a little different, and we don't show them yet.

[Left To It](https://lefttoit.com/): jobs your AI assistant can do for you. Built with AI (Claude).

## Ask your own assistant

Copy one prompt into Muse, Claude, ChatGPT or Gemini.

**See the prompt**

Use lefttoit.com/energy/ to check my energy costs. Find my usage and tariff in my email or bills, run the numbers, and tell me in one line what it means for me. Check in with me before changing anything.

> This page is an interactive checker that works in the browser. Assistants can set it up by link: see https://lefttoit.com/energy/tools.json.
