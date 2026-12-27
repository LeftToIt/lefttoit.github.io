Source: https://lefttoit.com/guides/skills/flight-claim-chaser/
Updated: 2026-12-27

# The airline won't pay my delay claim: what next?

Updated 27 Dec 2026

It checks the reason they gave and drafts the free next step.

Copy this file into your assistant

[Download](https://lefttoit.com/guides/skills/flight-claim-chaser/flight-claim-chaser.zip)

Paste it into a chat, then add your details. [Or add the download to Claude or Gemini](https://lefttoit.com/guides/skills/flight-claim-chaser/#how).

Know someone who needs this?

Official source, read 26 December 2026: [CAA: Take your complaint to ADR](https://www.caa.co.uk/air-passengers/travel-problems-and-rights/travel-complaints/alternative-dispute-resolution/)

## What will my assistant do?

Take claims already made to airlines and move each one to its next step, using the airline and free schemes only. Nothing is sent without a "go".

- **Find every claim.** Search email for the claim acknowledgement, replies, chasers, payments and vouchers. Or ask for pasted text. For each: airline, flight, date, date claimed, reference, last reply.
- **Remove the finished ones.** A payment or an accepted settlement closes it; say "paid" only if the email or bank line shows it, otherwise "says paid, check your bank". A claim with no flight left to chase is not reopened.
- **Check the claim is sound** before escalating: UK law covers it, arrival 3 hours or more late or cancelled with under 14 days' notice, and the amount. Say if it was never owed. The amount depends on distance: use a figure in the papers or one looked up for that route (great circle). Never estimate a distance from memory; if you have none, show both bands and mark it "check distance", above all for routes that could be close to 1,500 or 3,500 km.
- **Sort each into one next step:**

- **Waiting, under 8 weeks:** note the date 8 weeks after the written claim. Nothing else yet.
- **No answer after 8 weeks, or refused:** the airline's ADR scheme, or PACT if it has none.
- **Refused for "extraordinary circumstances":** compare the reason with the facts below. If the reason is on the extraordinary list and is about that flight (for example an air traffic control strike on its route), say plainly the compensation claim is weak and do not draft a demand for it unless the person has evidence the reason is untrue; still check meals and hotel costs. If it looks wrong or vague (such as an ordinary technical fault), ask the airline to set out why, or take it to ADR.
- **Voucher offered:** cash can be insisted on; see below.
- **Underpaid:** quote the right band and ask for the difference. Check the band first: over 3,500 km and 3 to 4 hours late is £260, not £520, so a payment that looks short may be right.

- **Give each a last day** and show how it was worked out. Soonest first.
- **Draft** the chaser or the ADR or PACT complaint: flight, booking and claim references, dates, what was claimed, the airline's reply, why it is wrong, amount per person, evidence list. Show it, wait for "go". The person's own name goes on it.
- **Track.** After sending, save the reference and set the next date.

## What are the rules and figures?

Facts to know (CAA pages and UK261 on legislation.gov.uk, read by Left To It on 22 December 2026; re-read before quoting)

- UK law covers a flight only if it: left a UK airport (any airline); or landed at a UK airport on a UK or EU airline; or landed at an EU airport on a UK airline. Anything else (for example a non-European airline flying into the UK, or an EU airline between two EU airports) is not a UK claim: say so, do not send it to UK ADR or PACT, and point to the rules of the country it left from.
- One booking with a connection: lateness is judged at the last airport on the booking, and distance runs from the first airport to the last. A short delay on the first leg that causes a missed connection can still be owed. Flights on separate bookings are each judged alone.
- Complain to the airline first, in writing. ADR and PACT need that.
- ADR: free, usually decides within three months. Use it if the airline has refused, or has not replied within 8 weeks of the written complaint. Time limits: the event within six years (five if you live in Scotland), and to ADR within 12 months of the airline's final reply (or of your last written message if it never replied).
- Two UK schemes: AviationADR and CEDR. The CAA page lists members. On 22 December 2026 AviationADR listed, among others, British Airways (new cases), easyJet, Ryanair, TUI, Wizz Air and Virgin Atlantic. Check the list for the airline.
- A decision binds the airline if you accept it; you can reject it and go to court.
- No ADR scheme: the CAA's Passenger Advice and Complaints Team (PACT), which cannot force the airline. Northern Ireland: the Consumer Council can also help.
- Court (small claims) is a last step: GOV.UK money claim for England and Wales; Scotland and Northern Ireland have their own. There are fees and time limits: read them first. Missing the 12 months for ADR does not by itself close the court route: say "ADR is shut, court may still be open", never "dead".
- Delay compensation per person, arrival 3 hours or more late: under 1,500 km £220; 1,500 to 3,500 km £350; over 3,500 km £260 for 3 to 4 hours, £520 over 4 hours. Cancellation amounts depend on the replacement flight (£110 to £520): read the CAA cancellations table.
- Extraordinary circumstances (nothing owed): for example dangerous weather, security risks, and strikes "unrelated to the airline" (airport staff, ground handlers, air traffic control, border force). A strike by the airline's own staff is not on the CAA's list: treat that refusal as one to challenge, not a weak claim. Ordinary technical faults are not, the CAA says, with narrow exceptions such as hidden manufacturing defects or sabotage.
- Compensation is paid in money; travel vouchers only with your signed agreement (UK261 Article 7).
- Meals and hotel costs during a delay are a separate claim, owed even when compensation is not: send receipts.

## Will it act without asking me?

- Send, submit, accept or sign nothing without a clear "go" for that claim.
- Never ask for or type a password, PIN, one-time code or card number; bank details are entered by the person.
- Never state a delay, amount or date you did not see. Say "not found".
- An email asking for a fee or card details to "release" compensation is a likely scam: do not click.
- No claims firm. Works from email or pasted text.

## What is in the file?

[Open the plain SKILL.md](https://lefttoit.com/guides/skills/flight-claim-chaser/SKILL.md)

```
---
name: flight-claim-chaser
description: Chase flight delay or cancellation claims you have already sent. Finds which are unanswered, refused, underpaid or offered as vouchers, gives the next free step and its last day, and drafts it. Use when an airline has gone quiet or said no. To find new claims, use a flight delay claim check instead.
---

# Flight claim chaser (UK)

From Left To It (lefttoit.com). Free to copy, share and change.

## What you do

Take claims already made to airlines and move each one to its next step, using the airline and free schemes only. Nothing is sent without a "go".

## Steps

1. **Find every claim.** Search email for the claim acknowledgement, replies, chasers, payments and vouchers. Or ask for pasted text. For each: airline, flight, date, date claimed, reference, last reply.
2. **Remove the finished ones.** A payment or an accepted settlement closes it; say "paid" only if the email or bank line shows it, otherwise "says paid, check your bank". A claim with no flight left to chase is not reopened.
3. **Check the claim is sound** before escalating: UK law covers it, arrival 3 hours or more late or cancelled with under 14 days' notice, and the amount. Say if it was never owed. The amount depends on distance: use a figure in the papers or one looked up for that route (great circle). Never estimate a distance from memory; if you have none, show both bands and mark it "check distance", above all for routes that could be close to 1,500 or 3,500 km.
4. **Sort each into one next step:**
   - **Waiting, under 8 weeks:** note the date 8 weeks after the written claim. Nothing else yet.
   - **No answer after 8 weeks, or refused:** the airline's ADR scheme, or PACT if it has none.
   - **Refused for "extraordinary circumstances":** compare the reason with the facts below. If the reason is on the extraordinary list and is about that flight (for example an air traffic control strike on its route), say plainly the compensation claim is weak and do not draft a demand for it unless the person has evidence the reason is untrue; still check meals and hotel costs. If it looks wrong or vague (such as an ordinary technical fault), ask the airline to set out why, or take it to ADR.
   - **Voucher offered:** cash can be insisted on; see below.
   - **Underpaid:** quote the right band and ask for the difference. Check the band first: over 3,500 km and 3 to 4 hours late is £260, not £520, so a payment that looks short may be right.
5. **Give each a last day** and show how it was worked out. Soonest first.
6. **Draft** the chaser or the ADR or PACT complaint: flight, booking and claim references, dates, what was claimed, the airline's reply, why it is wrong, amount per person, evidence list. Show it, wait for "go". The person's own name goes on it.
7. **Track.** After sending, save the reference and set the next date.

## Facts to know (CAA pages and UK261 on legislation.gov.uk, read by Left To It on 22 December 2026; re-read before quoting)

- UK law covers a flight only if it: left a UK airport (any airline); or landed at a UK airport on a UK or EU airline; or landed at an EU airport on a UK airline. Anything else (for example a non-European airline flying into the UK, or an EU airline between two EU airports) is not a UK claim: say so, do not send it to UK ADR or PACT, and point to the rules of the country it left from.
- One booking with a connection: lateness is judged at the last airport on the booking, and distance runs from the first airport to the last. A short delay on the first leg that causes a missed connection can still be owed. Flights on separate bookings are each judged alone.
- Complain to the airline first, in writing. ADR and PACT need that.
- ADR: free, usually decides within three months. Use it if the airline has refused, or has not replied within 8 weeks of the written complaint. Time limits: the event within six years (five if you live in Scotland), and to ADR within 12 months of the airline's final reply (or of your last written message if it never replied).
- Two UK schemes: AviationADR and CEDR. The CAA page lists members. On 22 December 2026 AviationADR listed, among others, British Airways (new cases), easyJet, Ryanair, TUI, Wizz Air and Virgin Atlantic. Check the list for the airline.
- A decision binds the airline if you accept it; you can reject it and go to court.
- No ADR scheme: the CAA's Passenger Advice and Complaints Team (PACT), which cannot force the airline. Northern Ireland: the Consumer Council can also help.
- Court (small claims) is a last step: GOV.UK money claim for England and Wales; Scotland and Northern Ireland have their own. There are fees and time limits: read them first. Missing the 12 months for ADR does not by itself close the court route: say "ADR is shut, court may still be open", never "dead".
- Delay compensation per person, arrival 3 hours or more late: under 1,500 km £220; 1,500 to 3,500 km £350; over 3,500 km £260 for 3 to 4 hours, £520 over 4 hours. Cancellation amounts depend on the replacement flight (£110 to £520): read the CAA cancellations table.
- Extraordinary circumstances (nothing owed): for example dangerous weather, security risks, and strikes "unrelated to the airline" (airport staff, ground handlers, air traffic control, border force). A strike by the airline's own staff is not on the CAA's list: treat that refusal as one to challenge, not a weak claim. Ordinary technical faults are not, the CAA says, with narrow exceptions such as hidden manufacturing defects or sabotage.
- Compensation is paid in money; travel vouchers only with your signed agreement (UK261 Article 7).
- Meals and hotel costs during a delay are a separate claim, owed even when compensation is not: send receipts.

## Rules

- Send, submit, accept or sign nothing without a clear "go" for that claim.
- Never ask for or type a password, PIN, one-time code or card number; bank details are entered by the person.
- Never state a delay, amount or date you did not see. Say "not found".
- An email asking for a fee or card details to "release" compensation is a likely scam: do not click.
- No claims firm. Works from email or pasted text.
```

## How do I add one to my assistant?

### How do I add a skill to Claude?

- Tap Download on the file you want. You get a zip.
- Once: in Settings, Capabilities, switch on Code execution and file creation.
- Open Plugins (claude.ai/plugins), tap Add, then Upload plugin, and pick the zip. If your menu says Customize, use Customize, Skills, +, Upload a skill.
- A pack goes in the same way, all its files at once.
- Ask for the task in your own words.

Free, Pro, Max, Ultra, Team and Enterprise. Work accounts may have it switched off. [Source, read 22 December 2026](https://support.claude.com/en/articles/12512180-use-skills-in-claude)

### How do I add a skill to ChatGPT?

- Personal plan: tap Copy on the file, paste it into a new chat, then add your details.
- Business, Enterprise, Healthcare or Edu: open Plugins, then Skills, tap Add, then Upload from your computer.
- A pack: on the ChatGPT website open Plugins and pick Add ZIP file, if you see it. If not, attach the pack's text file to a chat.

OpenAI lists skill uploads for Business, Enterprise, Healthcare and Edu workspaces only. We have not tested adding a pack. [Source, read 22 December 2026](https://help.openai.com/en/articles/20001066-skills-in-chatgpt)

### How do I add a skill to Gemini?

- Tap Download on the file you want.
- Go to gemini.google.com in your browser. Google says the Android app cannot upload.
- Open the Skills page, tap Create, then Upload, and pick the zip.
- Check it, then tap Create. Or just Copy the text into a chat.
- Gemini takes one file at a time. For a pack, attach its text file to a chat instead.

You need to be 18 or over and signed in. Google's page does not say which plans; we have not tested the files in Gemini. [Source, read 22 December 2026](https://support.google.com/gemini/answer/17094296?hl=en-GB)

## Ask your own assistant

Copy one prompt into Muse (Meta's free AI assistant), Claude, ChatGPT or Gemini.

**See the prompt**

Read lefttoit.com/guides/skills/flight-claim-chaser/SKILL.md and follow its steps with my details. Check in with me before you buy, switch or send anything.

## Get the next task by email

Each email is one task, with the words to paste into your AI assistant. The first helps you find money you're owed.

- [Send me the tasks](https://lefttoit.beehiiv.com/subscribe)

Free, and you can stop any time. You type your email on beehiiv's page, not ours, then tap the link in the email they send.

**Next:**[Read the guide: Your AI can claim up to £520 each if the airline made your flight 3+ hours late](https://lefttoit.com/guides/flight-delay-claim/)

[All skill files](https://lefttoit.com/guides/skills/)
