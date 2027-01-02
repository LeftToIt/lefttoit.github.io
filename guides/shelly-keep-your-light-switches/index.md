Source: https://lefttoit.com/guides/shelly-keep-your-light-switches/
Updated: 2026-12-23

Left To It guide · written with AI help

# I wish I'd found Shelly before I fitted smart lights. Here's why

Our family kept cutting power to our smart bulbs at the wall switch. We think a Shelly relay would have avoided it. We haven't fitted one yet.

```
Use only what I paste. Don’t open links, sign in, or change or control any devices. I want one ordinary light to keep its existing wall switch and work with Home Assistant. Ask which room it’s in, what lamp it uses, whether a second switch controls it, whether I need dimming, and what already triggers it. Treat the wiring, neutral, load and box depth as unknown until an electrician checks them. Write a short brief for the electrician, then a checklist to test the wall switch, the original automation and what works without internet. If I share a Home Assistant device list, flag which lights might extend Zigbee coverage. A device list alone cannot prove what relies on one bulb. Say what a mesh map or report might confirm; never suggest removing anything to find out. Don’t tell me how to wire it, buy anything or change my setup. Show me what you found and check in with me before you act.
```

[Copy the prompt](https://lefttoit.com/guides/shelly-keep-your-light-switches/#prompt)

[Not the motion sensor](https://lefttoit.com/guides/shelly-keep-your-light-switches/#we-thought-we-had-a-motion-sensor-problem)

[What we’d do differently](https://lefttoit.com/guides/shelly-keep-your-light-switches/#what-we-d-do-differently)

[FAQ](https://lefttoit.com/guides/shelly-keep-your-light-switches/#faq-2)

[Ask your own assistant](https://lefttoit.com/guides/shelly-keep-your-light-switches/#ask-your-own-assistant)

[Get the next task](https://lefttoit.com/guides/shelly-keep-your-light-switches/#get-the-next-task-by-email)

[What to do next](https://lefttoit.com/guides/shelly-keep-your-light-switches/#what-to-do-next)

-

## Before you start

Know someone who needs this?

Use the prompt with your own assistant, such as ChatGPT, and give it only the readings or notes the task needs. First take out names, addresses, phone numbers, network names and device ID numbers.

Our family kept turning the lights off at the wall. Fair enough. That’s how you turn off a light. But as soon as someone flicked the switch, Home Assistant, the free software that runs our smart home, couldn’t reach the smart bulb any more. And in parts of our house, the light going offline was the start of the problem.

Some of our bulbs use Zigbee, a low-power wireless link where mains-powered devices pass messages on for each other (a mesh), so they were also passing signals between devices. Take away a bulb that’s passing those signals and anything relying on it can lose its route too. We ended up taking bulbs downstairs to pair them again near the Zigbee hub. Then someone would use the wall switch the next day, because of course they would.

A Shelly relay is a small module an electrician fits behind the switch, so an app can control the light too.

-

## We thought we had a motion sensor problem

We had already bought motion sensors and a couple of presence sensors. We’d stopped expecting the automations to work. When we finally looked at what Home Assistant could see, the top-floor motion sensor was reachable and its lighting rule showed a recent run. All three bulbs that rule controlled were unavailable when we checked. We haven't confirmed that the wall switch caused that one. We kept looking at the sensor, when the lights were part of the problem.

There are two things going on here. Any smart bulb loses its connection when you cut its power. If you also rely on a Zigbee bulb to pass signals, you can lose part of the mesh. The three bulbs in that hall rule are Tapo Wi-Fi bulbs, so they weren’t carrying Zigbee traffic. We have both kinds of bulb, and the two failures can look the same from the app. An unavailable bulb isn’t necessarily faulty, either. [Home Assistant’s Zigbee guide](https://www.home-assistant.io/connectivity/zigbee/) says not to rely on signal-passing devices, such as bulbs, that are often switched off.

-

## What we’d do differently

For an ordinary light we just want to turn on and off, we’d keep the normal bulb and the normal wall switch. Then we’d get an electrician to see if a small Shelly relay could go behind the switch. The idea is that we can still use the switch like we always did, and Home Assistant can control the light too.

The [Shelly 1 Mini Gen4](https://www.shelly.com/blogs/documentation/shelly-1-mini-gen4) needs a neutral wire at the module. Don’t open the switch to look: ask the electrician. The [Shelly 1L Gen4](https://www.shelly.com/blogs/documentation/shelly-1l-gen4) works without a neutral at the switch. It’s rated up to 200 W for the light, or lights, that switch controls. It needs the Shelly Bypass 1L/2L Gen4, a small part fitted next to the light itself. Shelly rules it out for low-voltage lights that run from a transformer. Ask the electrician to confirm it suits yours. If you want to change the brightness, that’s a [dimmer](https://www.shelly.com/blogs/documentation/shelly-dimmer-gen4), and the lamps need to be dimmable and on its supported list. We’d have a [registered electrician](https://www.electricalsafetyfirst.org.uk/find-a-registered-electrician/) check those details, including room in the box, the LED load and whether two switches operate the same light, before buying anything. If you want a bulb that changes colour, we can still see the point of a smart bulb. We wouldn’t rely on one that people turn off for essential Zigbee coverage.

We’re starting with one hall, not changing all the switches. The smart bulbs there would go back to ordinary ones, and the motion rule would need pointing at the relay instead of the bulbs. Then we’d test it three ways: can we still use the wall switch, does the original motion sensor turn the light on, and what still works when the internet isn’t available? We haven’t fitted the relay or run those tests yet, so we have no results to show.

## FAQ

**Can I make a light smart and keep my wall switch?**

Often, if an electrician confirms your wiring, light and switch box suit it. The idea is a small Shelly relay behind the switch, so you can still use the switch and Home Assistant can control the light too. We haven’t fitted ours yet.

**Why do smart bulbs go offline when someone flicks the wall switch?**

Cutting a bulb’s power drops its connection. If a Zigbee bulb was also passing signals between devices, anything relying on it can lose its route too.

**What should I test after fitting a smart switch module?**

Test three things: the wall switch still works, your automation turns the light on once you’ve pointed it at the new module, and what still works when the internet isn’t available.

## Ask your own assistant

Copy one prompt into Muse (Meta's free AI assistant), Claude, ChatGPT or Gemini.

**See the prompt**

Use only what I paste. Don’t open links, sign in, or change or control any devices. I want one ordinary light to keep its existing wall switch and work with Home Assistant. Ask which room it’s in, what lamp it uses, whether a second switch controls it, whether I need dimming, and what already triggers it. Treat the wiring, neutral, load and box depth as unknown until an electrician checks them. Write a short brief for the electrician, then a checklist to test the wall switch, the original automation and what works without internet. If I share a Home Assistant device list, flag which lights might extend Zigbee coverage. A device list alone cannot prove what relies on one bulb. Say what a mesh map or report might confirm; never suggest removing anything to find out. Don’t tell me how to wire it, buy anything or change my setup. Show me what you found and check in with me before you act.

## Get the next task by email

Each email is one task, with the words to paste into your AI assistant. The first helps you find money you're owed.

- [Send me the tasks](https://lefttoit.beehiiv.com/subscribe)

Free, and you can stop any time. You type your email on beehiiv's page, not ours, then tap the link in the email they send.

## What to do next

[Check which light-switch options an electrician should look at](https://lefttoit.com/guides/shelly-keep-your-light-switches/#what-we-d-do-differently), then pick one light to test. [Next: Check your TV standby cost](https://lefttoit.com/guides/shelly-tv-standby-cost/).

Updated 23 Dec 2026

More guides

[Related A Shelly smart plug and your AI assistant show what your TV costs on standby](https://lefttoit.com/guides/shelly-tv-standby-cost/)

[Related Does your Shelly leak sensor reach your phone? Your AI assistant checks](https://lefttoit.com/guides/shelly-leak-sensor-test/)

[Related Tapo referral code UK, £5 off a first order of £40+](https://lefttoit.com/guides/tapo-referral-code/)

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

[Guide A Shelly window sensor and your AI assistant show if you heat the outdoors](https://lefttoit.com/guides/shelly-window-open-heating/)

[Guide Fan or window? A Shelly sensor and your AI assistant show which dries faster](https://lefttoit.com/guides/shelly-bathroom-drying/)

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

[Guide Check gas and electricity separately: our estimated saving was £200 a year](https://lefttoit.com/guides/energy-review/)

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

**Done? Next:**[Check your TV standby cost](https://lefttoit.com/guides/shelly-tv-standby-cost/)
