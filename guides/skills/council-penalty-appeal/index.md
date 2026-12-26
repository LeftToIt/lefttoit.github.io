Source: https://lefttoit.com/guides/skills/council-penalty-appeal/
Updated: 2026-12-26

# Can I fight this council parking or bus lane fine?

Updated 26 Dec 2026

It works out the dates and the grounds, then drafts the free challenge.

Copy this file into your assistant

[Download](https://lefttoit.com/guides/skills/council-penalty-appeal/council-penalty-appeal.zip)

Paste it into a chat, then add your details. [Or add the download to Claude or Gemini](https://lefttoit.com/guides/skills/council-penalty-appeal/#how).

Know someone who needs this?

Official source, read 26 December 2026: [GOV.UK: Challenge a parking ticket](https://www.gov.uk/parking-tickets/challenging-a-ticket)

## What will my assistant do?

Read the notice, say who issued it, what stage it is at, the discount date and the last day to challenge, whether there is a real ground, and draft the challenge. You send and pay nothing.

- **Get the notice.** A photo or pasted text of the notice and any later letter, plus photos of signs, payment records or emails that bear on it. If you cannot read a date, ask; do not guess.
- **Screen for scams.** A text or email with a payment link about a fine: do not click or pay. Check with the issuer using contact details found on GOV.UK or the council's own site.
- **Name the type.** "Penalty Charge Notice" from a council, Transport for London (TfL) or Dart Charge: this skill. "Parking Charge Notice" from a private firm: not a council fine, different rules. "Fixed Penalty Notice" from police: magistrates' court route, read the notice.
- **Name the nation and the stage:** on the windscreen or handed over; posted after a camera; "notice to owner"; rejection letter; charge certificate or court papers. Check whether it is already paid (paying normally ends the right to challenge).
- **Work out the dates** from the notice, showing how. The date printed on the notice wins over the general rules below. Periods are usually counted "beginning with" the date on the notice (that day is day 1), so give the earlier date as the safe last day. Say clearly if a window has closed and what is still open.
- **Look for grounds in the evidence,** and be honest. For ULEZ, congestion, clean air zone or Dart, first check the charge was really owed (the official vehicle checker) and whether it was paid. Legal grounds (below) are different from asking the council to use discretion because of hard luck. "I did not see the sign" is weak unless photos show the sign was missing or hidden. If there is no good ground, say so and give the cheapest date to pay.
- **Draft the challenge:** notice number, vehicle, date, the ground, the facts, the evidence attached, "please cancel it". Never invent anything. The registered keeper usually has to make it.
- **Check in.** Show the dates, the chance in plain words, and the draft. Offer a reminder a few days before the discount date. Send only after a "go".

## What are the rules and figures?

Facts to know (Left To It read these on 22 December 2026; re-read before quoting)

**England outside London, and Wales** (GOV.UK; Traffic Penalty Tribunal)

- Windscreen parking PCN: informal challenge first; within 14 days normally keeps the 50% discount open. Then a "notice to owner", with 28 days for formal representations.
- Posted camera PCN (bus lane, moving traffic): go straight to representations, usually within 28 days. Discount 50%: 14 days for windscreen and clean air zone notices; 21 days for camera parking, bus lane and moving traffic notices. Read the notice.
- Rejected: a "notice of rejection"; pay or appeal free to the Traffic Penalty Tribunal within 28 days. Losing at the tribunal usually means paying the full amount.
- Not paid or challenged in time: a charge certificate adds 50%, then a court order.

**London** (London Tribunals; TfL)

- Council bus lane and moving traffic: half price within 14 days; representations within 28 days; appeal to London Tribunals within 28 days of a rejection. Parking notices have their own dates: read the notice.
- ULEZ and congestion charge: £180, or £90 within 14 days; 28 days to pay or challenge with TfL; unpaid it rises to £270. After a rejection, 28 days to appeal to London Tribunals.

**Dart Charge** (GOV.UK)

- £70 penalty, 28 days to pay or challenge, £35 within 14 days, £105 if not paid; the crossing charge is owed as well. Challenge online or by post, not by phone. If rejected, appeal free to the Traffic Penalty Tribunal within the time on the rejection. The crossing must be paid by midnight the day after.

**Clean air zones** (GOV.UK): the daily charge can be paid up to 11:59pm on the sixth day after driving in. A penalty for not paying is challenged with that council.

**Scotland** (mygov.scot; Citizens Advice Scotland): 28 days to pay, half if paid within 14 days; challenge to the council by the date on the notice; then the General Regulatory Chamber within 28 days of the notice of rejection.

**Northern Ireland** (nidirect): £90, or £45 within 14 days. Challenge in writing or online; within 14 days keeps the discount open. If refused, wait for the Notice to Owner, make representations, then an independent adjudicator.

**Legal grounds** (Traffic Penalty Tribunal wording; others are similar): it did not happen; they did not own the vehicle then (sold before or bought after, give the other person's details); it was taken without consent (crime reference helps; lending to family does not count); a hire firm with a signed agreement; the amount is more than allowed; already paid; the traffic order was invalid; the council did not follow the procedure. Councils can also cancel as a matter of discretion.

**Never got the first notice** and now have a charge certificate or enforcement letter: a sworn "statutory declaration" or witness statement may reopen it, with a short deadline (usually 21 days from the court's order for recovery). Read the form and get free advice.

## Will it act without asking me?

- Send, pay or submit nothing without a clear "go" for that exact notice. Nothing is bought, cancelled or signed either.
- Never ask for or type a password or card number.
- Never state a date, amount or rule you did not see. Say "not found".
- Never write anything untrue, and never name another driver unless the person says so.
- Do not paste driving licence numbers, bank details, or medical records into the chat. If health or disability matters, one line saying so is enough to draft; they attach the proof themselves when they send it.
- Never ignore court or enforcement papers. Point to Citizens Advice.
- No paid firm that appeals for them.
- Works from a photo, email or pasted text.

## What is in the file?

[Open the plain SKILL.md](https://lefttoit.com/guides/skills/council-penalty-appeal/SKILL.md)

```
---
name: council-penalty-appeal
description: Check a council or road-charge penalty (council parking PCN, bus lane, moving traffic, ULEZ, congestion, clean air zone or Dart Charge) from a photo or pasted letter, work out the discount and appeal dates for the right UK nation and draft the free challenge. For private car park charges use a private parking skill instead.
---

# Council penalty appeal (UK)

From Left To It (lefttoit.com). Free to copy, share and change.

## What you do

Read the notice, say who issued it, what stage it is at, the discount date and the last day to challenge, whether there is a real ground, and draft the challenge. You send and pay nothing.

## Steps

1. **Get the notice.** A photo or pasted text of the notice and any later letter, plus photos of signs, payment records or emails that bear on it. If you cannot read a date, ask; do not guess.
2. **Screen for scams.** A text or email with a payment link about a fine: do not click or pay. Check with the issuer using contact details found on GOV.UK or the council's own site.
3. **Name the type.** "Penalty Charge Notice" from a council, Transport for London (TfL) or Dart Charge: this skill. "Parking Charge Notice" from a private firm: not a council fine, different rules. "Fixed Penalty Notice" from police: magistrates' court route, read the notice.
4. **Name the nation and the stage:** on the windscreen or handed over; posted after a camera; "notice to owner"; rejection letter; charge certificate or court papers. Check whether it is already paid (paying normally ends the right to challenge).
5. **Work out the dates** from the notice, showing how. The date printed on the notice wins over the general rules below. Periods are usually counted "beginning with" the date on the notice (that day is day 1), so give the earlier date as the safe last day. Say clearly if a window has closed and what is still open.
6. **Look for grounds in the evidence,** and be honest. For ULEZ, congestion, clean air zone or Dart, first check the charge was really owed (the official vehicle checker) and whether it was paid. Legal grounds (below) are different from asking the council to use discretion because of hard luck. "I did not see the sign" is weak unless photos show the sign was missing or hidden. If there is no good ground, say so and give the cheapest date to pay.
7. **Draft the challenge:** notice number, vehicle, date, the ground, the facts, the evidence attached, "please cancel it". Never invent anything. The registered keeper usually has to make it.
8. **Check in.** Show the dates, the chance in plain words, and the draft. Offer a reminder a few days before the discount date. Send only after a "go".

## Facts to know (Left To It read these on 22 December 2026; re-read before quoting)

**England outside London, and Wales** (GOV.UK; Traffic Penalty Tribunal)
- Windscreen parking PCN: informal challenge first; within 14 days normally keeps the 50% discount open. Then a "notice to owner", with 28 days for formal representations.
- Posted camera PCN (bus lane, moving traffic): go straight to representations, usually within 28 days. Discount 50%: 14 days for windscreen and clean air zone notices; 21 days for camera parking, bus lane and moving traffic notices. Read the notice.
- Rejected: a "notice of rejection"; pay or appeal free to the Traffic Penalty Tribunal within 28 days. Losing at the tribunal usually means paying the full amount.
- Not paid or challenged in time: a charge certificate adds 50%, then a court order.

**London** (London Tribunals; TfL)
- Council bus lane and moving traffic: half price within 14 days; representations within 28 days; appeal to London Tribunals within 28 days of a rejection. Parking notices have their own dates: read the notice.
- ULEZ and congestion charge: £180, or £90 within 14 days; 28 days to pay or challenge with TfL; unpaid it rises to £270. After a rejection, 28 days to appeal to London Tribunals.

**Dart Charge** (GOV.UK)
- £70 penalty, 28 days to pay or challenge, £35 within 14 days, £105 if not paid; the crossing charge is owed as well. Challenge online or by post, not by phone. If rejected, appeal free to the Traffic Penalty Tribunal within the time on the rejection. The crossing must be paid by midnight the day after.

**Clean air zones** (GOV.UK): the daily charge can be paid up to 11:59pm on the sixth day after driving in. A penalty for not paying is challenged with that council.

**Scotland** (mygov.scot; Citizens Advice Scotland): 28 days to pay, half if paid within 14 days; challenge to the council by the date on the notice; then the General Regulatory Chamber within 28 days of the notice of rejection.

**Northern Ireland** (nidirect): £90, or £45 within 14 days. Challenge in writing or online; within 14 days keeps the discount open. If refused, wait for the Notice to Owner, make representations, then an independent adjudicator.

**Legal grounds** (Traffic Penalty Tribunal wording; others are similar): it did not happen; they did not own the vehicle then (sold before or bought after, give the other person's details); it was taken without consent (crime reference helps; lending to family does not count); a hire firm with a signed agreement; the amount is more than allowed; already paid; the traffic order was invalid; the council did not follow the procedure. Councils can also cancel as a matter of discretion.

**Never got the first notice** and now have a charge certificate or enforcement letter: a sworn "statutory declaration" or witness statement may reopen it, with a short deadline (usually 21 days from the court's order for recovery). Read the form and get free advice.

## Rules

- Send, pay or submit nothing without a clear "go" for that exact notice. Nothing is bought, cancelled or signed either.
- Never ask for or type a password or card number.
- Never state a date, amount or rule you did not see. Say "not found".
- Never write anything untrue, and never name another driver unless the person says so.
- Do not paste driving licence numbers, bank details, or medical records into the chat. If health or disability matters, one line saying so is enough to draft; they attach the proof themselves when they send it.
- Never ignore court or enforcement papers. Point to Citizens Advice.
- No paid firm that appeals for them.
- Works from a photo, email or pasted text.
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

Read lefttoit.com/guides/skills/council-penalty-appeal/SKILL.md and follow its steps with my details. Check in with me before you buy, switch or send anything.

## Get the next task by email

Each email is one task, with the words to paste into your AI assistant. The first helps you find money you're owed.

- [Send me the tasks](https://lefttoit.beehiiv.com/subscribe)

Free, and you can stop any time. You type your email on beehiiv's page, not ours, then tap the link in the email they send.

**Next:**[All skill files](https://lefttoit.com/guides/skills/)
