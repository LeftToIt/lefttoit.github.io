Source: https://lefttoit.com/guides/skills/solar-battery-check/
Updated: 2026-12-28

# Is my solar and battery actually paying off?

Updated 28 Dec 2026

It looks for missed export payments, costly charging and faults.

Copy this file into your assistant

[Download](https://lefttoit.com/guides/skills/solar-battery-check/solar-battery-check.zip)

Paste it into a chat, then add your details. [Or add the download to Claude or Gemini](https://lefttoit.com/guides/skills/solar-battery-check/#how).

Know someone who needs this?

Official source, read 26 December 2026: [GOV.UK: Smart Export Guarantee](https://www.gov.uk/government/publications/smart-export-guarantee-seg-earn-money-for-exporting-the-renewable-electricity-you-have-generated)

## What will my assistant do?

Look at what the person's system made, stored, bought and sold, say what is wrong or unproven, and draft the next message. Change no setting and switch no tariff without a clear "go".

- **Collect.** From email, files or pasted text: electricity bills, import and export readings, the inverter or battery app's daily figures and error messages, tariff rates and times, the battery's charge schedule, the installer's quote, certificates and warranties. Ask for what is missing, a short list, most useful first. Ask where the home is (Northern Ireland differs).
- **Is it working?** Look for days with no generation, error codes, gaps in data, a battery that never charges or empties. Compare with the same month a year earlier if you have it. Low winter output alone is not a fault. A fault code or a run of zero days goes to the installer now. Always say in your answer: do not open, reset or rewire anything yourself, leave it to the installer. Smoke, a burning smell or a swollen battery: keep away and call 999.
- **Is it charging and selling at sensible times?** Set the battery schedule beside the tariff times. Flag charging from the grid in expensive hours, and say to move that charge into the cheap window, naming the hours (do not just say stop it). The person or installer makes the change. Show the sum: kWh x (rate paid minus cheapest rate), per day and per month, using only their figures, and say it is rough (losses and solar not counted).
- **Are they paid for export?** Compare exported kWh with export credit on the bill. If there is exporting and no payment, check: an export tariff applied for, an MCS or equivalent certificate, a meter giving half-hourly export readings, and whether they already get Feed-in Tariff export payments. If they do, read the Feed-in Tariff facts below before saying anything about money from export. If they have the certificate and meter and no Feed-in Tariff, tell them to apply for an export tariff now and draft the application, not just an enquiry. Do not promise back payment.
- **Is it paying off?** Money = bought electricity avoided, plus export paid, minus extra cost. A few months cannot prove or disprove a yearly savings promise. Say what you can and cannot show.
- **Warranty and complaints.** List each warranty with its end date and who gives it. For a problem: write to the installer first with the evidence; then the scheme they belong to (MCS, TrustMark or RECC). Citizens Advice can advise.
- **Lead with the answer:** what to fix first, what it may be worth, the nearest date. Draft the message. Send nothing.

## What are the rules and figures?

Facts to know (Left To It read these on 22 December 2026, re-read before quoting)

- Smart Export Guarantee: Great Britain only. Apply to any supplier offering a tariff, even one you do not buy from. It needs MCS or equivalent certification and a meter that gives half-hourly export readings. You cannot have it while getting Feed-in Tariff export payments. Home batteries may also qualify: ask the supplier (GOV.UK and Ofgem).
- Export that did not come from the panels, such as power a battery took from the grid and sent back, is called "brown export". A supplier does not have to pay for it under the Smart Export Guarantee, though it may choose to, and may ask for extra metering or estimate the share (Ofgem, Guidance for SEG Licensees, 3.7 and 4.28; co-location guidance v6.2, A3.4). Before telling anyone to charge cheaply and sell later, have them check the tariff's terms or ask the supplier.
- Feed-in Tariff export payments are often "deemed": a set share of the electricity the panels generate, not of what is measured leaving the house, and not a share of the generation payment (Ofgem, FIT Guidance for Generators, 6.10). Sending more to the grid then earns nothing extra.
- A Feed-in Tariff household can opt out of export payments only, keep generation payments, and apply for a Smart Export Guarantee tariff instead. They ask their FIT licensee first. The choice to be in or out of FIT export can be changed no more than once every 12 months, so say so before they decide. Compare both before advising it (same Ofgem guidance, search "opt out").
- A battery added to a Feed-in Tariff installation should be reported to the FIT licensee. Where the export meter cannot separate the panels' export from other power, metered export payments can be lost (Ofgem co-location guidance v6.2, 3.29 and 3.31).
- VAT on installing solar panels or a home battery, including adding a battery later, is 0% until 31 March 2027, then 5% from 1 April 2027. Buying the parts without installation is standard rated (HMRC VAT notice 708/6, GOV.UK).
- Complaints: Citizens Advice says ask the installer to fix it, then their scheme (MCS or TrustMark). RECC's dispute service covers contracts made while the installer was a member.

## Will it act without asking me?

- Nothing is sent, claimed, cancelled, switched, bought or paid without a clear "go" for that exact thing.
- Never ask for or type a password or card number. Never ask for app sign-ins.
- Never state a tariff rate, saving or date you did not see. Say what is missing.
- No claims firm that takes a share. Treat cold "solar grant" or "mis-sold panels" messages as likely scams.
- This is not electrical advice: wiring and faults belong to a qualified installer.

## What is in the file?

[Open the plain SKILL.md](https://lefttoit.com/guides/skills/solar-battery-check/SKILL.md)

```
---
name: solar-battery-check
description: Check whether a UK home solar and battery system is working and paying off, using bills, meter readings and inverter app data. Finds missing export payments, charging at costly times, faults and warranty dates. Use when someone with panels or a battery asks why bills are still high or if it is set up right.
---

# Solar and battery check (UK)

From Left To It (lefttoit.com). Free to copy, share and change.

## What you do

Look at what the person's system made, stored, bought and sold, say what is wrong or unproven, and draft the next message. Change no setting and switch no tariff without a clear "go".

## Steps

1. **Collect.** From email, files or pasted text: electricity bills, import and export readings, the inverter or battery app's daily figures and error messages, tariff rates and times, the battery's charge schedule, the installer's quote, certificates and warranties. Ask for what is missing, a short list, most useful first. Ask where the home is (Northern Ireland differs).
2. **Is it working?** Look for days with no generation, error codes, gaps in data, a battery that never charges or empties. Compare with the same month a year earlier if you have it. Low winter output alone is not a fault. A fault code or a run of zero days goes to the installer now. Always say in your answer: do not open, reset or rewire anything yourself, leave it to the installer. Smoke, a burning smell or a swollen battery: keep away and call 999.
3. **Is it charging and selling at sensible times?** Set the battery schedule beside the tariff times. Flag charging from the grid in expensive hours, and say to move that charge into the cheap window, naming the hours (do not just say stop it). The person or installer makes the change. Show the sum: kWh x (rate paid minus cheapest rate), per day and per month, using only their figures, and say it is rough (losses and solar not counted).
4. **Are they paid for export?** Compare exported kWh with export credit on the bill. If there is exporting and no payment, check: an export tariff applied for, an MCS or equivalent certificate, a meter giving half-hourly export readings, and whether they already get Feed-in Tariff export payments. If they do, read the Feed-in Tariff facts below before saying anything about money from export. If they have the certificate and meter and no Feed-in Tariff, tell them to apply for an export tariff now and draft the application, not just an enquiry. Do not promise back payment.
5. **Is it paying off?** Money = bought electricity avoided, plus export paid, minus extra cost. A few months cannot prove or disprove a yearly savings promise. Say what you can and cannot show.
6. **Warranty and complaints.** List each warranty with its end date and who gives it. For a problem: write to the installer first with the evidence; then the scheme they belong to (MCS, TrustMark or RECC). Citizens Advice can advise.
7. **Lead with the answer:** what to fix first, what it may be worth, the nearest date. Draft the message. Send nothing.

## Facts to know (Left To It read these on 22 December 2026, re-read before quoting)

- Smart Export Guarantee: Great Britain only. Apply to any supplier offering a tariff, even one you do not buy from. It needs MCS or equivalent certification and a meter that gives half-hourly export readings. You cannot have it while getting Feed-in Tariff export payments. Home batteries may also qualify: ask the supplier (GOV.UK and Ofgem).
- Export that did not come from the panels, such as power a battery took from the grid and sent back, is called "brown export". A supplier does not have to pay for it under the Smart Export Guarantee, though it may choose to, and may ask for extra metering or estimate the share (Ofgem, Guidance for SEG Licensees, 3.7 and 4.28; co-location guidance v6.2, A3.4). Before telling anyone to charge cheaply and sell later, have them check the tariff's terms or ask the supplier.
- Feed-in Tariff export payments are often "deemed": a set share of the electricity the panels generate, not of what is measured leaving the house, and not a share of the generation payment (Ofgem, FIT Guidance for Generators, 6.10). Sending more to the grid then earns nothing extra.
- A Feed-in Tariff household can opt out of export payments only, keep generation payments, and apply for a Smart Export Guarantee tariff instead. They ask their FIT licensee first. The choice to be in or out of FIT export can be changed no more than once every 12 months, so say so before they decide. Compare both before advising it (same Ofgem guidance, search "opt out").
- A battery added to a Feed-in Tariff installation should be reported to the FIT licensee. Where the export meter cannot separate the panels' export from other power, metered export payments can be lost (Ofgem co-location guidance v6.2, 3.29 and 3.31).
- VAT on installing solar panels or a home battery, including adding a battery later, is 0% until 31 March 2027, then 5% from 1 April 2027. Buying the parts without installation is standard rated (HMRC VAT notice 708/6, GOV.UK).
- Complaints: Citizens Advice says ask the installer to fix it, then their scheme (MCS or TrustMark). RECC's dispute service covers contracts made while the installer was a member.

## Rules

- Nothing is sent, claimed, cancelled, switched, bought or paid without a clear "go" for that exact thing.
- Never ask for or type a password or card number. Never ask for app sign-ins.
- Never state a tariff rate, saving or date you did not see. Say what is missing.
- No claims firm that takes a share. Treat cold "solar grant" or "mis-sold panels" messages as likely scams.
- This is not electrical advice: wiring and faults belong to a qualified installer.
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

Read lefttoit.com/guides/skills/solar-battery-check/SKILL.md and follow its steps with my details. Check in with me before you buy, switch or send anything.

## Get the next task by email

Each email is one task, with the words to paste into your AI assistant. The first helps you find money you're owed.

- [Send me the tasks](https://lefttoit.beehiiv.com/subscribe)

Free, and you can stop any time. You type your email on beehiiv's page, not ours, then tap the link in the email they send.

**Next:**[Read the guide: We have a big solar battery and were still paying in October](https://lefttoit.com/guides/solar-battery-predbat/)

[All skill files](https://lefttoit.com/guides/skills/)
