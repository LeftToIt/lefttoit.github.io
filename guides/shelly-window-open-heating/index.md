Source: https://lefttoit.com/guides/shelly-window-open-heating/
Updated: 2026-12-22

Left To It guide · written with AI help

# A Shelly window sensor and your AI assistant show if you heat the outdoors

Compare one window’s opening times with the heating history you already have.

```
Use only what I paste. A file I attach counts too. Don’t open links, sign in, or change or control any devices. Here are opening and closing times for one window and the heating history for the same week. The heating signal measures [describe it]. Check both time zones, including any clock change; ask if either is missing. Calculate the overlap for each opening and label each heating signal separately. If the closing event is missing, mark the duration unknown. Separate repeat patterns and uncertain periods. If the heating data is only a setpoint or a whole-house signal, explain what it cannot prove. Suggest one reminder if the overlap keeps happening. Don’t estimate a cost, control the heating or change any settings. Show me what you found and check in with me before you act.
```

[Copy the prompt](https://lefttoit.com/guides/shelly-window-open-heating/#prompt)

[What to compare](https://lefttoit.com/guides/shelly-window-open-heating/#give-home-assistant-two-things-to-compare)

[FAQ](https://lefttoit.com/guides/shelly-window-open-heating/#faq-2)

[Ask your own assistant](https://lefttoit.com/guides/shelly-window-open-heating/#ask-your-own-assistant)

[Get the next task](https://lefttoit.com/guides/shelly-window-open-heating/#get-the-next-task-by-email)

[What to do next](https://lefttoit.com/guides/shelly-window-open-heating/#what-to-do-next)

-

## Before you start

Know someone who needs this?

Use the prompt with your own assistant, such as ChatGPT, and give it only the readings or notes the task needs. First take out names, addresses, phone numbers, network names and device ID numbers.

We can remember the one time we opened a window while the heating was on. What we don’t know is whether it keeps happening in the same room for long enough to bother with.

**This is a test plan. No cost or energy saving has been measured.**

-

## Give Home Assistant two things to compare

Start with one room and one window. A [Shelly BLU Door/Window sensor](https://kb.shelly.cloud/knowledge-base/shellyblu-door-window) records when the window opens and closes. It uses Bluetooth, not Wi-Fi. Home Assistant (free software that runs smart home devices from a small computer at home) needs a Bluetooth adapter, or a nearby mains-powered Shelly (Gen 2 or newer) set to pass Bluetooth on. Its [BTHome integration](https://www.home-assistant.io/integrations/bthome/) can then read the sensor. Check that Home Assistant reliably logs both opening and closing before you start counting.

Look for heating history that actually tells you something. Your target temperature isn’t proof the heating ran. A room-level demand signal can help, but a valve calling for heat isn’t proof hot water reached its radiator. A whole-house boiler signal is a useful comparison, as long as you don’t pass it off as room-level data. If you only have the thermostat setpoint, leave the question open.

Your AI assistant does the comparing, and what it can tell you depends on your heating data. With a room-level heating signal it can show that the window was open while that room was calling for heat. With only a whole-house signal it can show the window was open while the boiler was running. It can’t prove warm water reached that room’s radiator. Once you have a week of readings, open History in Home Assistant, choose the window sensor, the heating and the dates, then open the menu at the top right and choose Download data. Do it within 10 days, before Home Assistant deletes the detail. Attach that file with your prompt, and your assistant works out how often and for how long the two overlapped. It reads only what you paste. It doesn't control the heating or the window.

Keep a week of normal readings. Separate quick airing from a window left open for a long time. A missed reading is a gap, not a closed window.

## FAQ

**How do I tell if I’m heating a room with the window open?**

Compare one window’s opening and closing times with a week of heating history for the same room.

**Does my thermostat setpoint show the heating was running?**

No. A target temperature isn’t proof the heating ran, so if the setpoint is all you have, leave the question open.

**Does a missed reading mean the window was closed?**

No. A missed reading is a gap, not a closed window.

## Ask your own assistant

Copy one prompt into Muse (Meta's free AI assistant), Claude, ChatGPT or Gemini.

**See the prompt**

Use only what I paste. A file I attach counts too. Don’t open links, sign in, or change or control any devices. Here are opening and closing times for one window and the heating history for the same week. The heating signal measures [describe it]. Check both time zones, including any clock change; ask if either is missing. Calculate the overlap for each opening and label each heating signal separately. If the closing event is missing, mark the duration unknown. Separate repeat patterns and uncertain periods. If the heating data is only a setpoint or a whole-house signal, explain what it cannot prove. Suggest one reminder if the overlap keeps happening. Don’t estimate a cost, control the heating or change any settings. Show me what you found and check in with me before you act.

## Get the next task by email

Each email is one task, with the words to paste into your AI assistant. The first helps you find money you're owed.

- [Send me the tasks](https://lefttoit.beehiiv.com/subscribe)

Free, and you can stop any time. You type your email on beehiiv's page, not ours, then tap the link in the email they send.

## What to do next

Choose one window and check Home Assistant can see both opening and closing before measuring. [Next: Compare bathroom ventilation](https://lefttoit.com/guides/shelly-bathroom-drying/).

Updated 22 Dec 2026

More guides

[Related Fan or window? A Shelly sensor and your AI assistant show which dries faster](https://lefttoit.com/guides/shelly-bathroom-drying/)

[Related Check gas and electricity separately: our estimated saving was £200 a year](https://lefttoit.com/guides/energy-review/)

[Related A Shelly smart plug and your AI assistant show what your TV costs on standby](https://lefttoit.com/guides/shelly-tv-standby-cost/)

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

[Guide I wish I'd found Shelly before I fitted smart lights. Here's why](https://lefttoit.com/guides/shelly-keep-your-light-switches/)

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

**Done? Next:**[Compare bathroom drying](https://lefttoit.com/guides/shelly-bathroom-drying/)
