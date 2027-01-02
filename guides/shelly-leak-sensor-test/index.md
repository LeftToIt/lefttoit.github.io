Source: https://lefttoit.com/guides/shelly-leak-sensor-test/
Updated: 2026-12-23

Left To It guide · written with AI help

# Does your Shelly leak sensor reach your phone? Your AI assistant checks

Check whether your leak sensor’s warning reaches you when you test it.

```
Use only what I paste. Don’t open links, sign in, or change or control any devices. Here are the sensor and notification records, a timestamped battery reading and my notes from the last supervised test. Say what separately verifies that the sensor detected water, that the notification was sent, and that my phone received it. Evidence of one doesn’t prove the next. Separate verified results from gaps in the logs. If something is missing, suggest one check I can do in person. If I ask whether it is still checking in, ask what its normal reporting cadence is. Don’t infer it is offline from a lack of leak events, and don’t change any settings or control any devices. Show me what you found and check in with me before you act.
```

[Copy the prompt](https://lefttoit.com/guides/shelly-leak-sensor-test/#prompt)

[Check that the message arrives](https://lefttoit.com/guides/shelly-leak-sensor-test/#check-that-the-message-arrives)

[FAQ](https://lefttoit.com/guides/shelly-leak-sensor-test/#faq-2)

[Ask your own assistant](https://lefttoit.com/guides/shelly-leak-sensor-test/#ask-your-own-assistant)

[Get the next task](https://lefttoit.com/guides/shelly-leak-sensor-test/#get-the-next-task-by-email)

[What to do next](https://lefttoit.com/guides/shelly-leak-sensor-test/#what-to-do-next)

-

## Before you start

Know someone who needs this?

Run the test below first, then use the prompt with your own assistant, such as ChatGPT, and give it only the readings or notes the task needs. First take out names, addresses, phone numbers, network names and device ID numbers.

A sensor that beeps under the sink has only told you about the sensor. It doesn’t tell you the message reached your phone. The test is one supervised alarm: someone is there, the sensing cable is made damp on purpose, and you watch for the notification to arrive. If it doesn’t, you’ve found the gap before a leak does.

The [Shelly Flood Gen4](https://www.shelly.com/blogs/documentation/shelly-flood-gen4) has a sensing cable and an onboard alarm. We want to check the whole route, from the sensor under the sink to the notification we’d actually notice. **We haven’t run this test at our house yet (December 2026).**

-

## Check that the message arrives

- **Set off the cable, not the box.** Shelly’s online guide has no test steps, so check the leaflet in the box first. If it has none either, our suggestion: unclip a short length of the sensing cable, keep the main unit well away and dry, and touch the cable to a damp cloth on a plate for at least five seconds, because the sensor checks every five. In the Shelly app, make sure the alarm is not set to Rain (no alarm) or Economic (buzzer off). Check State hold time too: it's zero by default, but if you've raised it, the alert can wait up to 60 seconds ([Shelly](https://www.shelly.com/blogs/documentation/shelly-flood-gen4), checked 23 Dec 2026). Keep the cable damp for longer than that. Have someone there to witness it. Don’t pour water under the sink. Verify what happens at the sensor and whether the expected message arrives on your phone.
- **Keep the alarm rule simple.** Home Assistant is free software that runs smart home devices from a small computer at home. If you use it and it shows when the sensor finds a leak, set it to send you a fixed message, like “Water detected under the kitchen sink. Check it now.” If you don’t use it, or it doesn’t show leaks, use the Shelly app’s own alert and test that instead. The alert shouldn’t depend on an AI assistant. The message may still need the internet to reach your phone, so test that too.
- **Read battery, last contact and last successful test together.** Check what your connection exposes and how often it normally reports. No leak events is normal. An old battery reading or a gap in the history is a reason to investigate or retest, not proof it’s offline. Shelly’s [device settings guide](https://www.shelly.com/blogs/documentation/shelly-flood-gen4-device-smart-control) shows where to look in its app.

After the test, paste the sensor and notification records and your notes into your AI assistant. It checks them step by step: did the sensor detect water, was a notification sent, did your phone receive it. It also reads the battery and last-contact records. It checks the evidence you give it; the alert itself doesn't depend on it.

This is an extra warning, not a substitute for checking plumbing or responding to a leak. Don’t connect this test to automatic water shutoff.

## FAQ

**How do I know my leak sensor would actually alert me?**

Run one supervised test with someone watching, and check what happens at the sensor and whether the expected message reaches your phone.

**Does no leak events mean the sensor is offline?**

No, no leak events is normal. An old battery reading or a gap in the history is a reason to investigate or retest, not proof it’s offline.

**Should I connect this test to automatic water shutoff?**

No. This is an extra warning, not a substitute for checking plumbing or responding to a leak.

## Ask your own assistant

Copy one prompt into Muse (Meta's free AI assistant), Claude, ChatGPT or Gemini.

**See the prompt**

Use only what I paste. Don’t open links, sign in, or change or control any devices. Here are the sensor and notification records, a timestamped battery reading and my notes from the last supervised test. Say what separately verifies that the sensor detected water, that the notification was sent, and that my phone received it. Evidence of one doesn’t prove the next. Separate verified results from gaps in the logs. If something is missing, suggest one check I can do in person. If I ask whether it is still checking in, ask what its normal reporting cadence is. Don’t infer it is offline from a lack of leak events, and don’t change any settings or control any devices. Show me what you found and check in with me before you act.

## Get the next task by email

Each email is one task, with the words to paste into your AI assistant. The first helps you find money you're owed.

- [Send me the tasks](https://lefttoit.beehiiv.com/subscribe)

Free, and you can stop any time. You type your email on beehiiv's page, not ours, then tap the link in the email they send.

## What to do next

Arrange one supervised test and check what reaches your phone. [Next: Start with one light switch](https://lefttoit.com/guides/shelly-keep-your-light-switches/).

Updated 23 Dec 2026

More guides

[Related I wish I'd found Shelly before I fitted smart lights. Here's why](https://lefttoit.com/guides/shelly-keep-your-light-switches/)

[Related Fan or window? A Shelly sensor and your AI assistant show which dries faster](https://lefttoit.com/guides/shelly-bathroom-drying/)

[Related Some water companies won't let you switch back from a meter](https://lefttoit.com/guides/water-meter-switch-back/)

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

[Guide A Shelly smart plug and your AI assistant show what your TV costs on standby](https://lefttoit.com/guides/shelly-tv-standby-cost/)

[Guide A Shelly window sensor and your AI assistant show if you heat the outdoors](https://lefttoit.com/guides/shelly-window-open-heating/)

[Guide Check what your broadband provider owes you, in a minute](https://lefttoit.com/guides/broadband-compensation/)

[Guide Your energy supplier owes you £40 for each of these missed deadlines](https://lefttoit.com/guides/energy-supplier-compensation/)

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

**Done? Next:**[Start with one light switch](https://lefttoit.com/guides/shelly-keep-your-light-switches/)
