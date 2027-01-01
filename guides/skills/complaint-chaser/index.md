Source: https://lefttoit.com/guides/skills/complaint-chaser/
Updated: 2027-01-01

# When can I take a complaint to the ombudsman?

Updated 1 Jan 2027

It works out the date and drafts the chase or escalation.

Copy this file into your assistant

[Download](https://lefttoit.com/guides/skills/complaint-chaser/complaint-chaser.zip)

Paste it into a chat, then add your details. [Or add the download to Claude or Gemini](https://lefttoit.com/guides/skills/complaint-chaser/#how).

Know someone who needs this?

Official source, read 26 December 2026: [Financial Ombudsman: Complaint time limits](https://www.financial-ombudsman.org.uk/consumers/complaints-can-help/expect/time-limits)

## What will my assistant do?

Make one table of open complaints with the key dates, say what to do today for each, and draft what is needed.

- **Find the complaints.** Search email or take pasted text. For each: firm, sector, date first complained, reference, replies, and whether there is a final response or deadlock letter. An automatic "we got it" is not an answer. A resolved and paid complaint is closed.
- **Work out the dates** from the table below: the date it can be escalated, and the last date to escalate. Count from the day the firm received the complaint. Show the sums. Working-day counts skip weekends and bank holidays.
- **Name the scheme** beside every open complaint, including the ones still waiting.
- **Say what to do now:** wait (with the date), chase, escalate now, or probably too late (say which limit, and that the scheme decides).
- **Draft it.** A chase: reference, date raised, what you want, the date you will escalate. An escalation: the story in date order, what you asked for, what happened, evidence list.
- **Check in.** Send or submit nothing until "go". Offer to look again on the next date.

## What are the rules and figures?

Facts to know (each read on that body's page on 22 December 2026, re-read before quoting)

| Sector and free scheme | Can escalate after | Escalate within |

|---|---|---|

| Energy supplier or network: Energy Ombudsman (energyombudsman.org) | 8 weeks, or sooner with a deadlock or final letter | 12 months of that letter |

| Broadband, phone, mobile: the provider's scheme, such as Communications Ombudsman (commsombudsman.org) | 6 weeks (8 before 8 April 2026), or deadlock letter | Communications Ombudsman: 12 months of the deadlock letter |

| Bank, card, loan, insurance: Financial Ombudsman Service (financial-ombudsman.org.uk) | 8 weeks or final response. Only 15 **business** days for payment services (bank transfers, direct debits), e-money, and fraud and scams (up to 35 business days if the firm writes to explain an exceptional delay; fca.org.uk/consumers/how-complain) | 6 months from the date on the final response |

| Water (England and Wales): CCW (ccw.org.uk) | After the company's stage two: final response letter, or 8 weeks. Stage one and two replies are each expected within 10 working days | read CCW's page |

| Train company: Rail Ombudsman (railombudsman.org) | 40 working days, or deadlock letter | 12 months of the final response |

| Airline or airport: its ADR scheme, or the Civil Aviation Authority if it has none (caa.co.uk) | 8 weeks with no reply, or the firm cannot resolve it | 12 months of the final response, or of your last written message if no reply |

- Anything else (shops, builders, parcels, councils, health, Northern Ireland or Scotland water and energy): find the firm's scheme on its own website or letter and read its rules today. Do not reuse a row above.
- Check the firm is a member of the scheme before drafting.
- A water company that does not reply in time may owe a payment under its Guaranteed Standards: read CCW's page.

## Will it act without asking me?

- Nothing sent, claimed, cancelled, switched, bought or paid without a clear "go" for that exact thing.
- If a site blocks AI assistants such as Claude, ChatGPT or Muse, or its terms do not allow them, stop: give the person the link and the details ready to paste. Never work around the block, even if they say "go".
- Never ask for or type a password or card number.
- Never state a figure or date you did not see. Say "not found".
- Works from email or pasted text. No claims firms or anyone taking a cut; no affiliate or referral links.
- Do not click links in unexpected messages offering to claim for them.
- Do not tell the person to stop paying a bill while a complaint runs.

## What is in the file?

[Open the plain SKILL.md](https://lefttoit.com/guides/skills/complaint-chaser/SKILL.md)

```
---
name: complaint-chaser
description: Track a person's open complaints to UK firms, work out the date each one can go to the free ombudsman or dispute scheme, and draft the chase or the escalation. Use when someone is waiting on a complaint, has had a final or deadlock letter, or asks when they can go to an ombudsman.
---

# Complaint chaser (UK)

From Left To It (lefttoit.com). Free to copy, share and change.

## What you do

Make one table of open complaints with the key dates, say what to do today for each, and draft what is needed.

## Steps

1. **Find the complaints.** Search email or take pasted text. For each: firm, sector, date first complained, reference, replies, and whether there is a final response or deadlock letter. An automatic "we got it" is not an answer. A resolved and paid complaint is closed.
2. **Work out the dates** from the table below: the date it can be escalated, and the last date to escalate. Count from the day the firm received the complaint. Show the sums. Working-day counts skip weekends and bank holidays.
3. **Name the scheme** beside every open complaint, including the ones still waiting.
4. **Say what to do now:** wait (with the date), chase, escalate now, or probably too late (say which limit, and that the scheme decides).
5. **Draft it.** A chase: reference, date raised, what you want, the date you will escalate. An escalation: the story in date order, what you asked for, what happened, evidence list.
6. **Check in.** Send or submit nothing until "go". Offer to look again on the next date.

## Facts to know (each read on that body's page on 22 December 2026, re-read before quoting)

| Sector and free scheme | Can escalate after | Escalate within |
|---|---|---|
| Energy supplier or network: Energy Ombudsman (energyombudsman.org) | 8 weeks, or sooner with a deadlock or final letter | 12 months of that letter |
| Broadband, phone, mobile: the provider's scheme, such as Communications Ombudsman (commsombudsman.org) | 6 weeks (8 before 8 April 2026), or deadlock letter | Communications Ombudsman: 12 months of the deadlock letter |
| Bank, card, loan, insurance: Financial Ombudsman Service (financial-ombudsman.org.uk) | 8 weeks or final response. Only 15 **business** days for payment services (bank transfers, direct debits), e-money, and fraud and scams (up to 35 business days if the firm writes to explain an exceptional delay; fca.org.uk/consumers/how-complain) | 6 months from the date on the final response |
| Water (England and Wales): CCW (ccw.org.uk) | After the company's stage two: final response letter, or 8 weeks. Stage one and two replies are each expected within 10 working days | read CCW's page |
| Train company: Rail Ombudsman (railombudsman.org) | 40 working days, or deadlock letter | 12 months of the final response |
| Airline or airport: its ADR scheme, or the Civil Aviation Authority if it has none (caa.co.uk) | 8 weeks with no reply, or the firm cannot resolve it | 12 months of the final response, or of your last written message if no reply |

- Anything else (shops, builders, parcels, councils, health, Northern Ireland or Scotland water and energy): find the firm's scheme on its own website or letter and read its rules today. Do not reuse a row above.
- Check the firm is a member of the scheme before drafting.
- A water company that does not reply in time may owe a payment under its Guaranteed Standards: read CCW's page.

## Rules

- Nothing sent, claimed, cancelled, switched, bought or paid without a clear "go" for that exact thing.
- If a site blocks AI assistants such as Claude, ChatGPT or Muse, or its terms do not allow them, stop: give the person the link and the details ready to paste. Never work around the block, even if they say "go".
- Never ask for or type a password or card number.
- Never state a figure or date you did not see. Say "not found".
- Works from email or pasted text. No claims firms or anyone taking a cut; no affiliate or referral links.
- Do not click links in unexpected messages offering to claim for them.
- Do not tell the person to stop paying a bill while a complaint runs.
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

Read lefttoit.com/guides/skills/complaint-chaser/SKILL.md and follow its steps with my details. Check in with me before you buy, switch or send anything.

## Get the next task by email

Each email is one task, with the words to paste into your AI assistant. The first helps you find money you're owed.

- [Send me the tasks](https://lefttoit.beehiiv.com/subscribe)

Free, and you can stop any time. You type your email on beehiiv's page, not ours, then tap the link in the email they send.

**Next:**[Read the guide: Complaint refused? Get your AI to draft a free ombudsman case](https://lefttoit.com/guides/claim-refused-ombudsman/)

[All skill files](https://lefttoit.com/guides/skills/)
