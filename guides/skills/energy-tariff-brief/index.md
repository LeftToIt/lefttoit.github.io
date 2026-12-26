Source: https://lefttoit.com/guides/skills/energy-tariff-brief/
Updated: 2026-12-26

# Is my energy tariff still any good?

Updated 26 Dec 2026

It compares gas and electricity separately from your own bills, with every sum shown.

Copy this file into your assistant

[Download](https://lefttoit.com/guides/skills/energy-tariff-brief/energy-tariff-brief.zip)

Paste it into a chat, then add your details. [Or add the download to Claude or Gemini](https://lefttoit.com/guides/skills/energy-tariff-brief/#how).

Know someone who needs this?

Official source, read 26 December 2026: [Citizens Advice: Switching energy supplier](https://www.citizensadvice.org.uk/consumer/energy/energy-supply/get-a-better-energy-deal/switching-energy-supplier/)

## What will my assistant do?

Treat gas and electricity as two decisions, not one bundle. Work from the person's real figures, show every sum, recommend one option per fuel, and let them decide. You switch nothing: the person does that.

- **Get the inputs.** Ask for, or read from the bills or files the person gives you, for each fuel: the unit rate (pence per kWh), the standing charge (pence per day), the yearly usage in kWh (from the latest annual statement or smart meter, not a guess), the contract end date and any exit fee. Also any solar export rate, any Economy 7 or time-of-use split, and the supplier and tariff name. If usage is missing, say you are using an estimate and label every figure that depends on it. If gas is shown in meter units, not kWh, convert it first: cubic metres x calorific value (on the bill) x 1.02264 / 3.6 = kWh. An imperial meter counts hundreds of cubic feet: multiply the units by 2.83 to get cubic metres.
- **Work out today's yearly cost**, per fuel: usage in kWh times unit rate in pence, divided by 100, plus standing charge in pence times 365, divided by 100, minus any export income. Show each part. Do not round until the final figure. Check the VAT before you use a price (see Facts to know).
- **Get alternative prices from live sources.** Use the supplier's own page, read today. Do not open price comparison sites yourself: ask the person to run one and paste the results. Note the page and date next to each price. Never use prices from memory, and never invent a tariff. If you cannot get live prices, ask the person to paste the quotes they have.
- **Compare like for like.** Same usage, same meter type. Include VAT on both sides, exit fees (see Facts to know), whether the price is fixed, when the fix ends, and whether a direct debit discount is assumed. Compare gas options and electricity options separately, then show the best combination, any single dual-fuel option, and "stay as you are".
- **Show one table.** Option, electricity per year, gas per year, total per year, difference from today, and the catches (exit fee, end date, anything you estimated).
- **Recommend**, one line per fuel, with the reason. Say how sure you are, and what would change your mind (for example a higher usage than assumed).
- **Check in.** The person checks the sums and decides. The person does the switching, on the supplier's or comparison site's page.

## What are the rules and figures?

Facts to know (Left To It read these on 22 December 2026, re-read before quoting)

- VAT on home electricity is 0% in England, Scotland and Wales from 1 October 2026. The Budget extended this to July 2027 (GOV.UK). Gas stays at 5%, and so does electricity in Northern Ireland for now (the Budget expects relief there from April 2027). In England, Scotland or Wales, an electricity price dated before 1 October 2026 that includes 5% VAT is, at the same rate today, that price divided by 1.05 (unit rate and standing charge, not export pay). Check the latest bill, and say that VAT may return during a 12-month fix.
- On a fixed tariff with 49 days or less left, you can switch without an exit fee (Citizens Advice). With 50 days or more left, a fee may apply.

## Will it act without asking me?

- Never switch, accept a tariff or share account details.
- Every figure comes from the person's bill or a page you name with its date. Anything else is labelled an estimate.
- If the sums and the recommendation do not agree, say so and fix the sums first.

## What is in the file?

[Open the plain SKILL.md](https://lefttoit.com/guides/skills/energy-tariff-brief/SKILL.md)

```
---
name: energy-tariff-brief
description: Compare a UK household's gas and electricity as two separate decisions using their own bill figures, show the yearly cost of each option with the sums, and recommend one for the person to decide. Use when someone asks whether to switch energy supplier, fix a tariff, or whether their tariff is still good.
---

# Energy tariff brief (UK)

From Left To It (lefttoit.com). Free to copy, share and change.

## What you do

Treat gas and electricity as two decisions, not one bundle. Work from the person's real figures, show every sum, recommend one option per fuel, and let them decide. You switch nothing: the person does that.

## Steps

1. **Get the inputs.** Ask for, or read from the bills or files the person gives you, for each fuel: the unit rate (pence per kWh), the standing charge (pence per day), the yearly usage in kWh (from the latest annual statement or smart meter, not a guess), the contract end date and any exit fee. Also any solar export rate, any Economy 7 or time-of-use split, and the supplier and tariff name. If usage is missing, say you are using an estimate and label every figure that depends on it. If gas is shown in meter units, not kWh, convert it first: cubic metres x calorific value (on the bill) x 1.02264 / 3.6 = kWh. An imperial meter counts hundreds of cubic feet: multiply the units by 2.83 to get cubic metres.
2. **Work out today's yearly cost**, per fuel: usage in kWh times unit rate in pence, divided by 100, plus standing charge in pence times 365, divided by 100, minus any export income. Show each part. Do not round until the final figure. Check the VAT before you use a price (see Facts to know).
3. **Get alternative prices from live sources.** Use the supplier's own page, read today. Do not open price comparison sites yourself: ask the person to run one and paste the results. Note the page and date next to each price. Never use prices from memory, and never invent a tariff. If you cannot get live prices, ask the person to paste the quotes they have.
4. **Compare like for like.** Same usage, same meter type. Include VAT on both sides, exit fees (see Facts to know), whether the price is fixed, when the fix ends, and whether a direct debit discount is assumed. Compare gas options and electricity options separately, then show the best combination, any single dual-fuel option, and "stay as you are".
5. **Show one table.** Option, electricity per year, gas per year, total per year, difference from today, and the catches (exit fee, end date, anything you estimated).
6. **Recommend**, one line per fuel, with the reason. Say how sure you are, and what would change your mind (for example a higher usage than assumed).
7. **Check in.** The person checks the sums and decides. The person does the switching, on the supplier's or comparison site's page.

## Facts to know (Left To It read these on 22 December 2026, re-read before quoting)

- VAT on home electricity is 0% in England, Scotland and Wales from 1 October 2026. The Budget extended this to July 2027 (GOV.UK). Gas stays at 5%, and so does electricity in Northern Ireland for now (the Budget expects relief there from April 2027). In England, Scotland or Wales, an electricity price dated before 1 October 2026 that includes 5% VAT is, at the same rate today, that price divided by 1.05 (unit rate and standing charge, not export pay). Check the latest bill, and say that VAT may return during a 12-month fix.
- On a fixed tariff with 49 days or less left, you can switch without an exit fee (Citizens Advice). With 50 days or more left, a fee may apply.

## Rules

- Never switch, accept a tariff or share account details.
- Every figure comes from the person's bill or a page you name with its date. Anything else is labelled an estimate.
- If the sums and the recommendation do not agree, say so and fix the sums first.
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

Read lefttoit.com/guides/skills/energy-tariff-brief/SKILL.md and follow its steps with my details. Check in with me before you buy, switch or send anything.

## Get the next task by email

Each email is one task, with the words to paste into your AI assistant. The first helps you find money you're owed.

- [Send me the tasks](https://lefttoit.beehiiv.com/subscribe)

Free, and you can stop any time. You type your email on beehiiv's page, not ours, then tap the link in the email they send.

**Next:**[Read the guide: Check gas and electricity separately: our estimated saving was £200 a year](https://lefttoit.com/guides/energy-review/)

[All skill files](https://lefttoit.com/guides/skills/)
