Source: https://lefttoit.com/guides/skills/energy-compensation-check/
Updated: 2026-12-26

# Does my energy supplier owe me compensation?

Updated 26 Dec 2026

It looks for missed supplier deadlines and drafts the request.

Copy this file into your assistant

[Download](https://lefttoit.com/guides/skills/energy-compensation-check/energy-compensation-check.zip)

Paste it into a chat, then add your details. [Or add the download to Claude or Gemini](https://lefttoit.com/guides/skills/energy-compensation-check/#how).

Know someone who needs this?

Official source, read 26 December 2026: [Ofgem: Switching delays and compensation](https://www.ofgem.gov.uk/your-energy-supply/how-manage-your-energy-supply/switch-your-home-energy-supplier)

## What will my assistant do?

Find each missed deadline, show the dates, say whether £40 (and a further £40 for late payment) is due and unpaid, and draft the request.

- **Collect** supplier emails since 2 January 2025 (old and new suppliers), or pasted text and bills. Northern Ireland is not covered.
- **For each event** note start date, deadline, date done, and any £40 already credited or paid.
- **Count working days** (skip weekends and bank holidays). Show the count.
- **Check exceptions** before calling it owed.
- **List:** owed, already paid, not missed, not covered, check.
- **Check in.** Draft a short formal complaint: account number, dates, the deadline, the £40 (plus £40 if not paid within 10 working days of the miss), citing the Electricity and Gas (Standards of Performance) (Suppliers) Regulations 2015. Send nothing until "go".
- **If refused:** after 8 weeks, or with a deadlock letter, the Energy Ombudsman is free (escalate within 12 months of a deadlock letter).

## What are the rules and figures?

Facts to know (read on 22 December 2026: legislation.gov.uk SI 2015/1544 as amended, SI 2026/73, Ofgem, energyombudsman.org)

£40 for each missed standard, due within 10 working days of the miss, automatically. Not paid in time: another £40.

| Standard | Deadline |

|---|---|

| Complete a switch (new supplier) | 5 working days, counted from the end of the 14-day cooling off unless you asked to start sooner; a later date you chose counts instead |

| Final bill after you leave | 6 weeks |

| Refund credit after the final bill | 10 working days |

| Switched without a valid contract: agree whether it happened, and tell you what it is doing | 20 working days from your report |

| Return you to your old supplier once agreed | 21 working days |

| Faulty meter (not prepayment): assess, act and offer written confirmation | 5 working days |

| Smart meter or in-home display not working (reported from 23 February 2026) | 5 working days for first assessment (not a fix) |

| Faulty prepayment meter: act | 3 hours on a working day, 4 otherwise, counted in working hours |

| First smart meter appointment (asked from 23 February 2026) | a date within 30 working days |

| Appointments | keep the agreed slot; no moving it with under 1 working day's notice without your agreement |

| Attend a smart meter or other visit | the person sent must have the skills and equipment for the purpose, so a visit that fails for the supplier's own lack of these can count |

| Reconnect after disconnection for debt, once paid or agreed | 24 hours, in working hours |

- One continuing failure pays once.
- Not paid if: there is a genuine dispute, you told the supplier to take no action, or it could not reasonably meet the deadline because of severe weather, no access, someone outside its control or other exceptional events. Smart meter appointments are also excluded where it cannot install or read one, or you refused one.
- Some clocks start only when the supplier has what it needs from you.
- Power cuts are the network operator's, with separate rules.

## Will it act without asking me?

- Nothing sent, claimed, cancelled, switched, bought or paid without a clear "go" for that exact thing.
- Never ask for or type a password or card number.
- Never state a figure or date you did not see. Say "not found".
- Works from email or pasted text. No claims firms or anyone taking a cut; no affiliate or referral links.
- Texts or emails offering energy refunds through a link are likely scams.

## What is in the file?

[Open the plain SKILL.md](https://lefttoit.com/guides/skills/energy-compensation-check/SKILL.md)

```
---
name: energy-compensation-check
description: Check a person's email for deadlines their energy supplier missed (final bill, credit refund, appointments, meter faults, switching) that pay £40 under Great Britain's guaranteed standards, see what was already paid and draft the request. Use after switching or moving, or after meter or engineer problems.
---

# Energy compensation check (England, Scotland, Wales)

From Left To It (lefttoit.com). Free to copy, share and change.

## What you do

Find each missed deadline, show the dates, say whether £40 (and a further £40 for late payment) is due and unpaid, and draft the request.

## Steps

1. **Collect** supplier emails since 2 January 2025 (old and new suppliers), or pasted text and bills. Northern Ireland is not covered.
2. **For each event** note start date, deadline, date done, and any £40 already credited or paid.
3. **Count working days** (skip weekends and bank holidays). Show the count.
4. **Check exceptions** before calling it owed.
5. **List:** owed, already paid, not missed, not covered, check.
6. **Check in.** Draft a short formal complaint: account number, dates, the deadline, the £40 (plus £40 if not paid within 10 working days of the miss), citing the Electricity and Gas (Standards of Performance) (Suppliers) Regulations 2015. Send nothing until "go".
7. **If refused:** after 8 weeks, or with a deadlock letter, the Energy Ombudsman is free (escalate within 12 months of a deadlock letter).

## Facts to know (read on 22 December 2026: legislation.gov.uk SI 2015/1544 as amended, SI 2026/73, Ofgem, energyombudsman.org)

£40 for each missed standard, due within 10 working days of the miss, automatically. Not paid in time: another £40.

| Standard | Deadline |
|---|---|
| Complete a switch (new supplier) | 5 working days, counted from the end of the 14-day cooling off unless you asked to start sooner; a later date you chose counts instead |
| Final bill after you leave | 6 weeks |
| Refund credit after the final bill | 10 working days |
| Switched without a valid contract: agree whether it happened, and tell you what it is doing | 20 working days from your report |
| Return you to your old supplier once agreed | 21 working days |
| Faulty meter (not prepayment): assess, act and offer written confirmation | 5 working days |
| Smart meter or in-home display not working (reported from 23 February 2026) | 5 working days for first assessment (not a fix) |
| Faulty prepayment meter: act | 3 hours on a working day, 4 otherwise, counted in working hours |
| First smart meter appointment (asked from 23 February 2026) | a date within 30 working days |
| Appointments | keep the agreed slot; no moving it with under 1 working day's notice without your agreement |
| Attend a smart meter or other visit | the person sent must have the skills and equipment for the purpose, so a visit that fails for the supplier's own lack of these can count |
| Reconnect after disconnection for debt, once paid or agreed | 24 hours, in working hours |

- One continuing failure pays once.
- Not paid if: there is a genuine dispute, you told the supplier to take no action, or it could not reasonably meet the deadline because of severe weather, no access, someone outside its control or other exceptional events. Smart meter appointments are also excluded where it cannot install or read one, or you refused one.
- Some clocks start only when the supplier has what it needs from you.
- Power cuts are the network operator's, with separate rules.

## Rules

- Nothing sent, claimed, cancelled, switched, bought or paid without a clear "go" for that exact thing.
- Never ask for or type a password or card number.
- Never state a figure or date you did not see. Say "not found".
- Works from email or pasted text. No claims firms or anyone taking a cut; no affiliate or referral links.
- Texts or emails offering energy refunds through a link are likely scams.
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

Read lefttoit.com/guides/skills/energy-compensation-check/SKILL.md and follow its steps with my details. Check in with me before you buy, switch or send anything.

## Get the next task by email

Each email is one task, with the words to paste into your AI assistant. The first helps you find money you're owed.

- [Send me the tasks](https://lefttoit.beehiiv.com/subscribe)

Free, and you can stop any time. You type your email on beehiiv's page, not ours, then tap the link in the email they send.

**Next:**[Read the guide: Your energy supplier owes you £40 for each of these missed deadlines](https://lefttoit.com/guides/energy-supplier-compensation/)

[All skill files](https://lefttoit.com/guides/skills/)
