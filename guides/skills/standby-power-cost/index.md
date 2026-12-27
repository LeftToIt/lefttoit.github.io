Source: https://lefttoit.com/guides/skills/standby-power-cost/
Updated: 2026-12-27

# What does standby cost me a year?

Updated 27 Dec 2026

It turns plug or meter readings and your unit rate into a yearly cost.

Copy this file into your assistant

[Download](https://lefttoit.com/guides/skills/standby-power-cost/standby-power-cost.zip)

Paste it into a chat, then add your details. [Or add the download to Claude or Gemini](https://lefttoit.com/guides/skills/standby-power-cost/#how).

Know someone who needs this?

Official source, read 26 December 2026: [Ofgem: Price cap unit rates](https://www.ofgem.gov.uk/your-energy-supply/your-energy-bill/energy-price-cap-unit-rates-and-standing-charges)

## What will my assistant do?

Take the readings they give, work out kWh and pounds a year, show the arithmetic, and say how far to trust it. You read and calculate only: change, switch off or buy nothing, even if they say "go".

- **Get** the readings with dates and times, what was plugged into the meter, notes on when it was on or in standby, and their electricity unit rate from a bill or app. If the rate is missing, ask. Do not assume one.
- **Check the units.** kWh and Wh are energy (1,000 Wh = 1 kWh); W is power at one moment. A plug's energy figure is often a running total: subtract the earlier from the later. If a total goes down, it reset: do not subtract across the reset.
- **Separate the periods:** confirmed standby, in use, and unclear. Leave gaps out; never fill them. A spike in a standby period: show it, leave it out of the typical figure or give both results, and do not guess the cause. A reading of 0 W may mean the plug cannot read something that small: call it unmeasured, not free.
- **Work out standby:** average watts = Wh used in confirmed standby ÷ hours of confirmed standby. Yearly kWh = watts × standby hours a day × 365 ÷ 1,000. **Standby hours a day means all the hours it sits on standby, not just the hours you measured:** if they use it 5 hours a day and it is otherwise on standby, that is 19 hours. State the hours you used and lead with that yearly figure.
- **Cost:** yearly kWh × their unit rate in £ per kWh. Leave out the standing charge (paid whatever is plugged in). Use the electricity rate, not gas. On a two-rate or time-of-use tariff, match readings to the right rate. If the rate changes during the year and they gave the new one, show both.
- **For an appliance measured over days** (not just standby): kWh used ÷ days × 365 × rate. Only call it a yearly figure if the days are typical; seasonal things (heaters, dehumidifiers, fans) get a per-day or per-month figure for that season instead.
- **Pay-off:** price of the gadget ÷ yearly saving = years to pay back. The most it can save is the standby cost, less what the gadget itself uses. If that net saving is unknown, zero or less, say there is no payback time. Treat savings claims in adverts as claims.
- **Say** what was measured, what was assumed, and whether another week of readings is worth it. Then check in.

## What are the rules and figures?

Facts to know (Left To It read these on 22 December 2026, re-read before quoting)

- A unit rate is the price of one kWh; the standing charge is paid every day even with no use (Ofgem, "Energy price cap and standing charges explained").
- Ofgem price cap, 1 January to 31 March 2027, Direct Debit, average across England, Scotland and Wales: electricity 32.69p per kWh, standing charge 54.77p a day, no VAT on electricity. It applies to default tariffs, not fixed ones, and varies by region. Use it only if the person cannot find their own rate and agrees, and label it an example (Ofgem).
- Ofgem sets the cap every 3 months, so a yearly figure at today's rate is an estimate.
- The Shelly Plus Plug UK measures power and energy (Shelly's knowledge base).

## Will it act without asking me?

- Only calculate. Never switch a plug or device off, change a setting, buy or order anything, even if they say "go". The person does any of that themselves.
- Never ask for or type a password, card number or login.
- Never state a reading, rate or price you did not see.
- Do not suggest unplugging anything that needs to stay on (fridge, freezer, medical kit, alarms, a router others rely on).
- No affiliate or referral links.

## What is in the file?

[Open the plain SKILL.md](https://lefttoit.com/guides/skills/standby-power-cost/SKILL.md)

```
---
name: standby-power-cost
description: Turn smart plug or electricity meter readings and the person's own unit rate into a yearly cost for standby or an appliance, with every sum shown and gaps marked. Use when someone asks what a TV or gadget costs on standby, or whether buying something to cut it pays off.
---

# Standby power cost (UK)

From Left To It (lefttoit.com). Free to copy, share and change.

## What you do

Take the readings they give, work out kWh and pounds a year, show the arithmetic, and say how far to trust it. You read and calculate only: change, switch off or buy nothing, even if they say "go".

## Steps

1. **Get** the readings with dates and times, what was plugged into the meter, notes on when it was on or in standby, and their electricity unit rate from a bill or app. If the rate is missing, ask. Do not assume one.
2. **Check the units.** kWh and Wh are energy (1,000 Wh = 1 kWh); W is power at one moment. A plug's energy figure is often a running total: subtract the earlier from the later. If a total goes down, it reset: do not subtract across the reset.
3. **Separate the periods:** confirmed standby, in use, and unclear. Leave gaps out; never fill them. A spike in a standby period: show it, leave it out of the typical figure or give both results, and do not guess the cause. A reading of 0 W may mean the plug cannot read something that small: call it unmeasured, not free.
4. **Work out standby:** average watts = Wh used in confirmed standby ÷ hours of confirmed standby. Yearly kWh = watts × standby hours a day × 365 ÷ 1,000. **Standby hours a day means all the hours it sits on standby, not just the hours you measured:** if they use it 5 hours a day and it is otherwise on standby, that is 19 hours. State the hours you used and lead with that yearly figure.
5. **Cost:** yearly kWh × their unit rate in £ per kWh. Leave out the standing charge (paid whatever is plugged in). Use the electricity rate, not gas. On a two-rate or time-of-use tariff, match readings to the right rate. If the rate changes during the year and they gave the new one, show both.
6. **For an appliance measured over days** (not just standby): kWh used ÷ days × 365 × rate. Only call it a yearly figure if the days are typical; seasonal things (heaters, dehumidifiers, fans) get a per-day or per-month figure for that season instead.
7. **Pay-off:** price of the gadget ÷ yearly saving = years to pay back. The most it can save is the standby cost, less what the gadget itself uses. If that net saving is unknown, zero or less, say there is no payback time. Treat savings claims in adverts as claims.
8. **Say** what was measured, what was assumed, and whether another week of readings is worth it. Then check in.

## Facts to know (Left To It read these on 22 December 2026, re-read before quoting)

- A unit rate is the price of one kWh; the standing charge is paid every day even with no use (Ofgem, "Energy price cap and standing charges explained").
- Ofgem price cap, 1 January to 31 March 2027, Direct Debit, average across England, Scotland and Wales: electricity 32.69p per kWh, standing charge 54.77p a day, no VAT on electricity. It applies to default tariffs, not fixed ones, and varies by region. Use it only if the person cannot find their own rate and agrees, and label it an example (Ofgem).
- Ofgem sets the cap every 3 months, so a yearly figure at today's rate is an estimate.
- The Shelly Plus Plug UK measures power and energy (Shelly's knowledge base).

## Rules

- Only calculate. Never switch a plug or device off, change a setting, buy or order anything, even if they say "go". The person does any of that themselves.
- Never ask for or type a password, card number or login.
- Never state a reading, rate or price you did not see.
- Do not suggest unplugging anything that needs to stay on (fridge, freezer, medical kit, alarms, a router others rely on).
- No affiliate or referral links.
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

Read lefttoit.com/guides/skills/standby-power-cost/SKILL.md and follow its steps with my details. Check in with me before you buy, switch or send anything.

## Get the next task by email

Each email is one task, with the words to paste into your AI assistant. The first helps you find money you're owed.

- [Send me the tasks](https://lefttoit.beehiiv.com/subscribe)

Free, and you can stop any time. You type your email on beehiiv's page, not ours, then tap the link in the email they send.

**Next:**[Read the guide: A Shelly smart plug and your AI assistant show what your TV costs on standby](https://lefttoit.com/guides/shelly-tv-standby-cost/)

[All skill files](https://lefttoit.com/guides/skills/)
