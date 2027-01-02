Source: https://lefttoit.com/guides/shelly-tv-standby-cost/
Updated: 2026-12-23

Left To It guide · written with AI help

# A Shelly smart plug and your AI assistant show what your TV costs on standby

Use a week of readings from an energy-monitoring plug to estimate what your TV costs on standby.

```
Use only what I paste. A file I attach counts too. Don’t open links, sign in, or change or control any devices. Here are seven days of timestamped power and energy readings for one TV, my notes on standby, the length of each measured interval, and my electricity unit rates and units. Calculate standby kWh and cost. Separate confirmed standby from uncertain periods, don’t fill gaps with guesses, and flag overnight spikes without assuming a cause. If the standby coverage is sufficient and the week looks representative, show a rough annual estimate and the arithmetic. Tell me whether a second test is worth doing. Use only the supplied data. Show me what you found and ask me before suggesting any next step.
```

[Copy the prompt](https://lefttoit.com/guides/shelly-tv-standby-cost/#prompt)

[Give it a normal week](https://lefttoit.com/guides/shelly-tv-standby-cost/#give-it-a-normal-week)

[FAQ](https://lefttoit.com/guides/shelly-tv-standby-cost/#faq-2)

[Ask your own assistant](https://lefttoit.com/guides/shelly-tv-standby-cost/#ask-your-own-assistant)

[Get the next task](https://lefttoit.com/guides/shelly-tv-standby-cost/#get-the-next-task-by-email)

[What to do next](https://lefttoit.com/guides/shelly-tv-standby-cost/#what-to-do-next)

-

## Before you start

Know someone who needs this?

Use the prompt with your own assistant, such as ChatGPT, and give it only the readings or notes the task needs.

The TV remote says it’s off. We’d like to know what “off” costs before we buy another gadget to save electricity.

**This is a seven-day test plan. We haven’t measured a saving at our house yet.**

-

## Give it a normal week

Start with the TV on its own. A soundbar, console or set-top box might be doing its own thing in the background. Put them all behind one meter and you won’t know which one to blame. Measure those separately if the TV turns out to be uninteresting.

Use a UK energy-monitoring plug, such as the [Shelly Plus Plug UK](https://kb.shelly.cloud/knowledge-base/shelly-plus-plug-uk), with a compatible TV. Home Assistant is free software that runs smart home devices from a small computer at home. If you don’t have it, the Shelly app can record the plug’s use. If you do, add it using the [Shelly integration in Home Assistant](https://www.home-assistant.io/integrations/shelly/) and check that you can see power in watts and accumulated energy in kWh. The [Energy dashboard](https://www.home-assistant.io/dashboards/energy/) can show the TV as an individual device.

The plug measures the TV's power and energy. Your AI assistant then works out the cost: you paste in the readings and your unit rate, and it calculates standby kWh and pounds. To get the readings out of Home Assistant, open History, choose the plug and the dates, then open the menu at the top right and choose Download data. Attach that file with your prompt. Do it within 10 days of the first reading. By default [Home Assistant keeps 10 days of history](https://www.home-assistant.io/integrations/recorder/) (checked 23 Dec 2026), so if you wait longer you lose the first days of the test. No Home Assistant? In the Shelly app, open the plug’s consumption chart, choose the time interval and dates above it, then tap Export .csv ([Shelly](https://www.shelly.com/blogs/documentation/shelly-plus-plug-uk-device-smart-control), checked 23 Dec 2026). A plug may not read a very small load reliably, so if standby shows as 0 W, treat it as unmeasured, not free.

Leave the plug on. Use the TV as normal and make a rough note of when it goes into standby and when you turn it back on. That gives your assistant something better than a chart to guess from. If you spot an overnight spike, keep it in the data and don’t assume it was an update.

For a flat tariff, multiply **standby kWh × your unit rate in pounds**. Bills usually show pence, so divide by 100 first: 27p is £0.27. For a time-of-use tariff, match the readings to the right rates where the timestamps allow. Leave out the standing charge. You pay that whether the TV is plugged in or not.

**Using the figure to decide about a gadget.** If the week looks typical and the standby readings cover enough of it, multiply by 52 for a rough yearly cost. Then set the gadget’s price against that yearly figure multiplied by the years you expect to keep the TV. If the gadget costs more than that total, it won’t pay for itself; if it costs far less, it might. If you have to buy the monitoring plug for this test, count its price too. You can move it to the next appliance afterwards.

## FAQ

**How much does a TV cost on standby?**

Measure it: put the TV behind an energy-monitoring plug for seven normal days, then multiply standby kWh by your unit rate in £/kWh.

**Should the standing charge count?**

No, leave it out. You pay it whether the TV is plugged in or not.

**Why measure the TV on its own?**

A soundbar, console or set-top box might be doing its own thing in the background, and behind one meter you won’t know which one to blame.

## Ask your own assistant

Copy one prompt into Muse (Meta's free AI assistant), Claude, ChatGPT or Gemini.

**See the prompt**

Use only what I paste. A file I attach counts too. Don’t open links, sign in, or change or control any devices. Here are seven days of timestamped power and energy readings for one TV, my notes on standby, the length of each measured interval, and my electricity unit rates and units. Calculate standby kWh and cost. Separate confirmed standby from uncertain periods, don’t fill gaps with guesses, and flag overnight spikes without assuming a cause. If the standby coverage is sufficient and the week looks representative, show a rough annual estimate and the arithmetic. Tell me whether a second test is worth doing. Use only the supplied data. Show me what you found and ask me before suggesting any next step.

## Get the next task by email

Each email is one task, with the words to paste into your AI assistant. The first helps you find money you're owed.

- [Send me the tasks](https://lefttoit.beehiiv.com/subscribe)

Free, and you can stop any time. You type your email on beehiiv's page, not ours, then tap the link in the email they send.

## What to do next

Put one TV behind the meter for seven normal days before deciding whether another test is worth it. [Next: Compare open windows with heating](https://lefttoit.com/guides/shelly-window-open-heating/).

Updated 23 Dec 2026

More guides

[Related A Shelly window sensor and your AI assistant show if you heat the outdoors](https://lefttoit.com/guides/shelly-window-open-heating/)

[Related Check gas and electricity separately: our estimated saving was £200 a year](https://lefttoit.com/guides/energy-review/)

[Related I wish I'd found Shelly before I fitted smart lights. Here's why](https://lefttoit.com/guides/shelly-keep-your-light-switches/)

**Show all 85**

[Guide Think AI is just for coders? Here's what the rest of us get out of it.](https://lefttoit.com/guides/new-to-ai/)

[Guide Muse invite code UK, redeem it inside 48 hours](https://lefttoit.com/guides/muse-invite-code/)

[Guide Personal AI assistants in the UK compared: 13 assistants, prices and what they do (December 2026)](https://lefttoit.com/guides/ai-assistants-compared/)

[Guide Do you have to pay for AI apps? Copy a prompt to find out](https://lefttoit.com/guides/ai-free-plans-enough/)

[Guide Meta's free Muse assistant: three limits to know before signing up](https://lefttoit.com/guides/muse-uk-free-safe-calls/)

[Guide Live in Gmail? Google's £4.49 AI. Live in ChatGPT? Its £7 plan](https://lefttoit.com/guides/cheapest-paid-ai-plan/)

[Guide ChatGPT, Claude or Gemini: which £20 plan, and what each leaves out](https://lefttoit.com/guides/chatgpt-claude-gemini-which-to-pay/)

[Guide Meta's Muse Can Shop in WhatsApp: Spending Rules Ready to Paste](https://lefttoit.com/guides/muse-shopping-rules/)

[Guide Skip the Canva fiddling: Claude's free AI plan designs flyers for you](https://lefttoit.com/guides/claude-free-design-slides/)

[Guide How to Make AI Write in Your Voice (and Stop It Sounding Like a Chatbot)](https://lefttoit.com/guides/make-ai-write-in-your-voice/)

[Guide A week in Spain: an £8 Airalo eSIM or your own roaming?](https://lefttoit.com/guides/airalo-referral-code/)

[Guide Tapo referral code UK, £5 off a first order of £40+](https://lefttoit.com/guides/tapo-referral-code/)

[Guide Use your own AI assistant to find car hire](https://lefttoit.com/guides/car-hire-compare/)

[Guide We have a big solar battery and were still paying in October](https://lefttoit.com/guides/solar-battery-predbat/)

[Guide Find the old accounts that have your email, close the ones you don't use](https://lefttoit.com/guides/old-accounts-sweep/)

[Guide Up to about £83 in UK sign-up bonuses could still be yours](https://lefttoit.com/guides/sign-up-bonuses/)

[Guide Skip writing AI prompts: tap three choices and copy one instead](https://lefttoit.com/guides/prompt-maker/)

[Guide Bills, refunds, tax and tricky letters: 68 free instruction files for your AI](https://lefttoit.com/guides/skills/)

[Guide Two AIs agreeing isn't proof: three free files for checking bigger tasks](https://lefttoit.com/guides/skills-advanced/)

[Guide Broadband or phone contract ending? Ask your AI to find three cheaper deals](https://lefttoit.com/guides/broadband-mobile-contract-end/)

[Guide Let your AI assistant do the subscription hunt. You decide](https://lefttoit.com/guides/cancel-unused-subscriptions/)

[Guide Let an AI assistant fill in your council tax discount form](https://lefttoit.com/guides/council-tax-check/)

[Guide Can three quotes beat your car insurance renewal? Find out before you pay](https://lefttoit.com/guides/car-insurance-renewal/)

[Guide Universal Credit, council tax, energy bills: check what help you could get](https://lefttoit.com/guides/benefits-grants-check/)

[Guide Can my AI assistant shortlist hotels rated 8+ under budget? (Expedia)](https://lefttoit.com/guides/hotel-shortlist/)

[Guide Your AI can claim up to £520 each if the airline made your flight 3+ hours late](https://lefttoit.com/guides/flight-delay-claim/)

[Guide Your AI assistant can do the restaurant research. You book the table](https://lefttoit.com/guides/book-a-table/)

[Guide Can AI claim your train refund? It can do all but send it](https://lefttoit.com/guides/delay-repay-monthly/)

[Guide Turn a messy inbox into a list of vouchers left to spend](https://lefttoit.com/guides/expiring-points-vouchers/)

[Guide Myprotein referral code: £15 off your first order. Let your assistant check it beats today's offers](https://lefttoit.com/guides/myprotein-referral-code/)

[Guide Quidco referral: £10 for you once you earn £5 cashback. Let your assistant check cashback before every buy](https://lefttoit.com/guides/quidco-referral-code/)

[Guide Fan or window? A Shelly sensor and your AI assistant show which dries faster](https://lefttoit.com/guides/shelly-bathroom-drying/)

[Guide Does your Shelly leak sensor reach your phone? Your AI assistant checks](https://lefttoit.com/guides/shelly-leak-sensor-test/)

[Guide Check what your broadband provider owes you, in a minute](https://lefttoit.com/guides/broadband-compensation/)

[Guide Your energy supplier owes you £40 for each of these missed deadlines](https://lefttoit.com/guides/energy-supplier-compensation/)

[Guide Some water companies won't let you switch back from a meter](https://lefttoit.com/guides/water-meter-switch-back/)

[Guide Turn a photo of your parking charge into an appeal you can send](https://lefttoit.com/guides/private-parking-charge-appeal/)

[Guide Going to Europe in 2027? Your assistant checks your passport dates and the new border rules](https://lefttoit.com/guides/europe-travel-checks-2027/)

[Guide Up to £56 to roam for a week: Japan, Australia and Thailand compared](https://lefttoit.com/guides/do-i-need-an-esim-abroad/)

[Guide Hotel got cheaper after you booked? Book the new rate before you cancel the old one](https://lefttoit.com/guides/hotel-price-drop-after-booking/)

[Guide April 2027 price rise: should you pay to escape it?](https://lefttoit.com/guides/leaving-contract-fees/)

[Guide £100 energy payment: cash in your bank or council tax credit?](https://lefttoit.com/guides/household-energy-payment/)

[Guide 12 months without using Nectar could cost you all your points](https://lefttoit.com/guides/nectar-points-expiry/)

[Guide Your broadband bill could drop to £12.50 if someone at home gets benefits](https://lefttoit.com/guides/cheaper-broadband-on-benefits/)

[Guide Moved house? Your old energy firm may owe you money](https://lefttoit.com/guides/old-energy-account-refund/)

[Guide Can your water bill be capped? Three quick checks for WaterSure](https://lefttoit.com/guides/watersure-water-bill-cap/)

[Guide Don't wait for a tax refund cheque: most must now be claimed](https://lefttoit.com/guides/tax-refund-claim-p800/)

[Guide Big energy catch-up bill? Get your AI to check what you owe](https://lefttoit.com/guides/energy-catch-up-bill/)

[Guide Refunds, bills, bookings: 12 prompts to give Meta's Muse](https://lefttoit.com/guides/muse-menu/)

[Guide From train refunds to junk mail: nine tasks for Meta's Muse](https://lefttoit.com/guides/secret-menu/)

[Guide Our AI offered to look for money we were owed. It found £54.96](https://lefttoit.com/guides/find-money-owed/)

[Guide Don't let your AI assistant mark its own homework](https://lefttoit.com/guides/muse-and-claude/)

[Guide Muse starts on every renewal 6 weeks early. The catch: some contracts never email you the date](https://lefttoit.com/guides/renewal-haggler/)

[Guide A weekly junk mail sweep that asks before it unsubscribes](https://lefttoit.com/guides/unsubscribe-sweep/)

[Guide Price dropped after you bought it? Your AI can spot it in time to return it](https://lefttoit.com/guides/price-drop-watch/)

[Guide Let AI read the prize draw rules, then enter yourself](https://lefttoit.com/guides/prize-draw-finder/)

[Guide Turn one Apple Note into a mailbox for your AI assistant](https://lefttoit.com/guides/muse-mac-notes/)

[Guide Build your own Muse AI connection without giving Meta's assistant your password](https://lefttoit.com/guides/build-a-connector/)

[Guide Muse, upgraded: 5 levels from phone app to Claude checking its work (and the task that ran 336 times a week)](https://lefttoit.com/guides/muse-upgraded/)

[Guide Find the price rises already sitting in your inbox](https://lefttoit.com/guides/april-bill-rises/)

[Guide How much a month might HMRC ask for if you pay in instalments?](https://lefttoit.com/guides/cant-pay-tax-bill/)

[Guide Turn your Christmas train tickets into a list of claims and deadlines](https://lefttoit.com/guides/christmas-train-delays/)

[Guide Complaint refused? Get your AI to draft a free ombudsman case](https://lefttoit.com/guides/claim-refused-ombudsman/)

[Guide Has your postcode triggered a £25 Cold Weather Payment?](https://lefttoit.com/guides/cold-weather-payment/)

[Guide Your energy bill, HMRC letter or parking notice, in plain English](https://lefttoit.com/guides/confusing-letter-or-bill/)

[Guide Flight time changed? Get your AI to check what else it breaks](https://lefttoit.com/guides/flight-time-changed/)

[Guide Stuck for half-term? Your assistant plans a day out and lists what to check before you go](https://lefttoit.com/guides/half-term-day-out/)

[Guide Missed MOT, lapsed tax, school fine: warn yourself in time](https://lefttoit.com/guides/household-dates-in-one-list/)

[Guide Email access can mean sending too: set AI's limits before connecting](https://lefttoit.com/guides/is-it-safe-to-let-ai-read-my-email/)

[Guide Is that sale price real? Your AI assistant checks before you buy (UK January sales)](https://lefttoit.com/guides/january-sales/)

[Guide Let your AI assistant check your payslips for three tax issues](https://lefttoit.com/guides/marriage-allowance-tax-code-check/)

[Guide Seven dinners, one shopping list: copy this into an AI assistant](https://lefttoit.com/guides/meal-plan-shopping-list/)

[Guide Signed up before 1 January? The new subscription rules won't cover it](https://lefttoit.com/guides/new-subscription-rules/)

[Guide A new year money reset: four tasks for your AI assistant (UK, January)](https://lefttoit.com/guides/new-year-money-reset/)

[Guide Parcel never turned up? Your assistant finds the order and drafts the message to the shop](https://lefttoit.com/guides/parcel-not-arrived/)

[Guide Don't pay £192 for a fast passport until you check your dates](https://lefttoit.com/guides/passport-renewal/)

[Guide Turn your pothole photos and receipts into a claim letter](https://lefttoit.com/guides/pothole-damage-claim/)

[Guide Your Christmas return window may close before Christmas](https://lefttoit.com/guides/return-refund-deadlines/)

[Guide Selling an old phone: get the price first, erase it second](https://lefttoit.com/guides/sell-old-phone/)

[Guide Let your AI assistant add up your sales before the tax deadline](https://lefttoit.com/guides/side-income-tax-return/)

[Guide Parcel missing or item faulty? Your assistant drafts the complaint and you send it](https://lefttoit.com/guides/write-a-complaint/)

[Guide Find the gaps in your CV before an employer does](https://lefttoit.com/guides/write-cv-with-ai/)

[All guides](https://lefttoit.com/guides/)

[Left To It links and codes](https://lefttoit.com/links/)

Left To It. Independent: not run by or endorsed by Meta, Anthropic or any firm named here. Not financial advice. Written with AI help (Claude).

**Done? Next:**[Compare windows with heating](https://lefttoit.com/guides/shelly-window-open-heating/)

Free AI file: [Standby power cost](https://lefttoit.com/guides/skills/standby-power-cost/)
