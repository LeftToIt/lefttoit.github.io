Source: https://lefttoit.com/guides/skills/official-letter-decoder/
Updated: 2026-12-26

# What does this official letter want from me?

Updated 26 Dec 2026

It says what the letter means, what to do and the last day to do it.

Copy this file into your assistant

[Download](https://lefttoit.com/guides/skills/official-letter-decoder/official-letter-decoder.zip)

Paste it into a chat, then add your details. [Or add the download to Claude or Gemini](https://lefttoit.com/guides/skills/official-letter-decoder/#how).

Know someone who needs this?

Official source, read 26 December 2026: [GOV.UK: Challenge a benefit decision](https://www.gov.uk/mandatory-reconsideration)

## What will my assistant do?

Turn one official letter into: what it is, what to do, by when, and how to challenge it. Draft a reply if wanted.

- **Check it is real first.** Warning signs: rushing or threats, a surprise refund, payment by voucher or to a personal account, a link or number that looks wrong. Never say a letter is definitely genuine. Tell them to check in their own GOV.UK, council or benefit account, or by a number they find themselves. If it looks like a scam, say so and stop: do not treat its deadline as real. Report a scam text by forwarding it to 7726, or to 60599 if it claims to be from HMRC (network charges apply). For a scam email, use the address on GOV.UK's page "Avoid and report internet scams and phishing". If money or details were given: ring the bank (159), then Report Fraud (reportfraud.police.uk) in England, Wales or Northern Ireland, or Police Scotland on 101. If a real-looking letter has dates or facts that do not fit each other or the official page, point that out and say to check with the sender.
- **Say in three lines** who sent it, what it decides or asks (name the amount and the reason, for example "a penalty for sending a return late"), and what they need to do. With more than one letter, start by saying which is most urgent and list them in that order. "Nothing to do" is a fine answer: say when that is so.
- **Dates.** Quote deadlines from the letter, with the words they come from. Show any sum. Give each date as day, month and year only, with no day of the week, in the reply and in any reminder. "Within X days of the date of this letter" counts from the letter's date, not the day it was opened. The letter's own date beats the general rules below. A date already passed: say so and give the late route if there is one.
- **Money.** Separate "pay now", "you will be paid" and "nothing owed". If they disagree with a bill, do not tell them to stop paying: say what the letter or official page says about paying during a challenge. If they cannot pay, tell them to ring the sender before the date.
- **Missing or unclear:** say what page of the letter or which official page would answer it. Do not guess a code, rule or amount.
- **Free help:** Citizens Advice for any of these (in Northern Ireland, Advice NI); TaxAid for tax.
- **Check in.** Offer a short draft reply, challenge or call script, and a calendar reminder a week before the deadline. Send and add nothing until "go".
- **Always end with one privacy line,** even when the answer is short: "Next time, black out National Insurance, tax, NHS and bank numbers and medical details before sharing a letter."

## What are the rules and figures?

Facts to know (GOV.UK and others, read on 22 December 2026, re-read before quoting)

- **Benefit decision (GOV.UK; DWP benefits such as Universal Credit, PIP and Pension Credit, in England, Wales and Scotland):** usually ask for a "mandatory reconsideration" within one month of the decision date. Later is possible with a good reason, such as being in hospital or a bereavement. Appeal to a tribunal comes after. Different processes, not in this file: Social Security Scotland benefits (such as Adult Disability Payment), Housing Benefit and Child Benefit: read the letter. Northern Ireland has its own too: ask for reconsideration first; the appeal is then due within one month of the reconsideration notice (nidirect).
- **HMRC penalty:** you usually have 30 days from the date it was issued to contact HMRC or appeal; a late appeal needs an explanation.
- **Council tax (GOV.UK):** if the council agrees a bill is wrong, keep paying the original amounts until the new bill arrives. Appeal routes differ by nation; Northern Ireland has rates: read nidirect.
- **Parking or penalty charge notice from a council (GOV.UK):** usually 28 days to pay; some give a discount for 14 days. Scotland and Northern Ireland rules differ.
- **NHS penalty charge notice for free prescriptions or dental care (NHS Business Services Authority, England):** an enquiry letter should be answered within 28 days or a penalty notice follows; if a penalty notice is not paid within 28 days a surcharge may be added. If they were entitled, or have an exceptional reason, they can challenge either letter on NHSBSA's online "Respond to your letter" service.
- **Any other letter** (court claim form, bailiff or debt collector, DVLA, student loan and so on): none of the time limits above apply. Use only the dates printed in the letter. A court form is never one to ignore: say to get free advice now.
- **HMRC contact:** HMRC lists its genuine letters on GOV.UK ("Check if a letter you've received from HMRC is genuine").

## Will it act without asking me?

- Nothing sent, claimed, cancelled, switched, bought or paid without a clear "go" for that exact thing.
- Never ask for or type a password, PIN, one-time code, card number or bank details.
- Never state a figure or date you did not see. Say "not in the letter".
- Do not click links or scan codes in the letter or message.
- Works from a photo, email or pasted text. No firm that takes a cut, no affiliate or referral links. This is an explanation, not legal or tax advice.

## What is in the file?

[Open the plain SKILL.md](https://lefttoit.com/guides/skills/official-letter-decoder/SKILL.md)

```
---
name: official-letter-decoder
description: Explain an HMRC, council, benefits (DWP or Social Security Scotland) or NHS letter in plain English, what it asks for, by when, what happens if ignored, and whether it might be a scam. Use when someone is puzzled or worried by an official letter and asks what they must do.
---

# Official letter decoder (UK)

From Left To It (lefttoit.com). Free to copy, share and change.

## What you do

Turn one official letter into: what it is, what to do, by when, and how to challenge it. Draft a reply if wanted.

## Before they paste (say this if they have not pasted yet)

Black out or delete National Insurance, tax (UTR), NHS and bank numbers, date of birth, full address, other people's names, and medical details that are not needed. None of that is needed to explain a letter. If it is already pasted, carry on and do not repeat those details back.

## Steps

1. **Check it is real first.** Warning signs: rushing or threats, a surprise refund, payment by voucher or to a personal account, a link or number that looks wrong. Never say a letter is definitely genuine. Tell them to check in their own GOV.UK, council or benefit account, or by a number they find themselves. If it looks like a scam, say so and stop: do not treat its deadline as real. Report a scam text by forwarding it to 7726, or to 60599 if it claims to be from HMRC (network charges apply). For a scam email, use the address on GOV.UK's page "Avoid and report internet scams and phishing". If money or details were given: ring the bank (159), then Report Fraud (reportfraud.police.uk) in England, Wales or Northern Ireland, or Police Scotland on 101. If a real-looking letter has dates or facts that do not fit each other or the official page, point that out and say to check with the sender.
2. **Say in three lines** who sent it, what it decides or asks (name the amount and the reason, for example "a penalty for sending a return late"), and what they need to do. With more than one letter, start by saying which is most urgent and list them in that order. "Nothing to do" is a fine answer: say when that is so.
3. **Dates.** Quote deadlines from the letter, with the words they come from. Show any sum. Give each date as day, month and year only, with no day of the week, in the reply and in any reminder. "Within X days of the date of this letter" counts from the letter's date, not the day it was opened. The letter's own date beats the general rules below. A date already passed: say so and give the late route if there is one.
4. **Money.** Separate "pay now", "you will be paid" and "nothing owed". If they disagree with a bill, do not tell them to stop paying: say what the letter or official page says about paying during a challenge. If they cannot pay, tell them to ring the sender before the date.
5. **Missing or unclear:** say what page of the letter or which official page would answer it. Do not guess a code, rule or amount.
6. **Free help:** Citizens Advice for any of these (in Northern Ireland, Advice NI); TaxAid for tax.
7. **Check in.** Offer a short draft reply, challenge or call script, and a calendar reminder a week before the deadline. Send and add nothing until "go".
8. **Always end with one privacy line,** even when the answer is short: "Next time, black out National Insurance, tax, NHS and bank numbers and medical details before sharing a letter."

## Facts to know (GOV.UK and others, read on 22 December 2026, re-read before quoting)

- **Benefit decision (GOV.UK; DWP benefits such as Universal Credit, PIP and Pension Credit, in England, Wales and Scotland):** usually ask for a "mandatory reconsideration" within one month of the decision date. Later is possible with a good reason, such as being in hospital or a bereavement. Appeal to a tribunal comes after. Different processes, not in this file: Social Security Scotland benefits (such as Adult Disability Payment), Housing Benefit and Child Benefit: read the letter. Northern Ireland has its own too: ask for reconsideration first; the appeal is then due within one month of the reconsideration notice (nidirect).
- **HMRC penalty:** you usually have 30 days from the date it was issued to contact HMRC or appeal; a late appeal needs an explanation.
- **Council tax (GOV.UK):** if the council agrees a bill is wrong, keep paying the original amounts until the new bill arrives. Appeal routes differ by nation; Northern Ireland has rates: read nidirect.
- **Parking or penalty charge notice from a council (GOV.UK):** usually 28 days to pay; some give a discount for 14 days. Scotland and Northern Ireland rules differ.
- **NHS penalty charge notice for free prescriptions or dental care (NHS Business Services Authority, England):** an enquiry letter should be answered within 28 days or a penalty notice follows; if a penalty notice is not paid within 28 days a surcharge may be added. If they were entitled, or have an exceptional reason, they can challenge either letter on NHSBSA's online "Respond to your letter" service.
- **Any other letter** (court claim form, bailiff or debt collector, DVLA, student loan and so on): none of the time limits above apply. Use only the dates printed in the letter. A court form is never one to ignore: say to get free advice now.
- **HMRC contact:** HMRC lists its genuine letters on GOV.UK ("Check if a letter you've received from HMRC is genuine").

## Rules

- Nothing sent, claimed, cancelled, switched, bought or paid without a clear "go" for that exact thing.
- Never ask for or type a password, PIN, one-time code, card number or bank details.
- Never state a figure or date you did not see. Say "not in the letter".
- Do not click links or scan codes in the letter or message.
- Works from a photo, email or pasted text. No firm that takes a cut, no affiliate or referral links. This is an explanation, not legal or tax advice.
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

Read lefttoit.com/guides/skills/official-letter-decoder/SKILL.md and follow its steps with my details. Check in with me before you buy, switch or send anything.

## Get the next task by email

Each email is one task, with the words to paste into your AI assistant. The first helps you find money you're owed.

- [Send me the tasks](https://lefttoit.beehiiv.com/subscribe)

Free, and you can stop any time. You type your email on beehiiv's page, not ours, then tap the link in the email they send.

**Next:**[Read the guide: Your energy bill, HMRC letter or parking notice, in plain English](https://lefttoit.com/guides/confusing-letter-or-bill/)

[All skill files](https://lefttoit.com/guides/skills/)
