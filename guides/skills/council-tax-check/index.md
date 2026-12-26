Source: https://lefttoit.com/guides/skills/council-tax-check/
Updated: 2026-12-26

# Am I paying too much council tax?

Updated 26 Dec 2026

It checks for missing discounts and a high band, and explains the risk of challenging.

Copy this file into your assistant

[Download](https://lefttoit.com/guides/skills/council-tax-check/council-tax-check.zip)

Paste it into a chat, then add your details. [Or add the download to Claude or Gemini](https://lefttoit.com/guides/skills/council-tax-check/#how).

Know someone who needs this?

Official source, read 26 December 2026: [GOV.UK: Who pays Council Tax](https://www.gov.uk/council-tax/who-has-to-pay)

## What will my assistant do?

Check two separate things: discounts on the bill, and the band. Say what the person **may** get and why, what could go wrong, and draft what they pick. Apply for and challenge nothing until they say "go". Works in Claude, ChatGPT or Muse.

- **Ask or read:** where the home is, the latest bill (band, amount for the year, discounts shown), every adult living there (age, student, carer, apprentice, severe mental impairment, disability), when each moved in or out, and how long the person has paid council tax there. Scotland and Northern Ireland have different rules: say so and stop at their official pages.
- **Discounts.** Go through the list in Facts for each adult. Count only adults who are not "disregarded". If a discount fits, show the yearly sum from their bill and label it an estimate: the council decides. Give the date the change happened and suggest asking the council to apply it from then. Also mention Council Tax Reduction if money is tight (a separate, income-based scheme) and the disabled band reduction if it might fit.
- **A discount they should no longer have** (someone moved in, a student finished): tell them to tell the council. There can be a fine otherwise.
- **Band: compare like with like.** Use GOV.UK "Check your Council Tax band" if you can browse, or the list they paste. A comparable home matches type, size, age and style, and is on the same street or estate (or village in the countryside). Put the others aside and say why: extended, flat against house, different bedrooms. Also ask whether their own home was extended or altered.
- **Judge the strength.** Say strong, weak or not enough, and why. A neighbour in a lower band is not proof by itself. Current prices and average estimates from property websites are weak or no evidence: the sale prices that count are around the valuation date (see Facts).
- **Say the risk before any challenge:** the band can go down, stay the same or go **up**, and nearby homes may be looked at. Whether they have a legal right to challenge or only a "band review" changes the time it takes and whether they can appeal.
- **Draft** the discount request or the challenge wording, with only facts they gave. Tell them to keep paying while it is looked at.
- **Check in.** Ask which to do, and offer a reminder to chase.

## What are the rules and figures?

Facts to know (Left To It read these on 22 December 2026, re-read before quoting)

From GOV.UK "How Council Tax works":

- A full bill assumes at least 2 adults. **25% off** if you pay council tax and live on your own, or everyone else is disregarded. **50% off** if everyone living there is disregarded.
- Disregarded includes: under 18; some apprentices; 18 or 19 and in full-time education; full-time college or university students; under 25 with Education and Skills Funding Agency funding; student nurses; foreign language assistants registered with the British Council; severely mentally impaired; live-in carers for someone who is not their partner, spouse or child under 18; diplomats.
- You must apply, even if you are disregarded.
- Severely mentally impaired: needs a medical certificate and qualifying benefits. 100% off if they live alone, or with only others who are also severely mentally impaired or full-time students.
- Disabled Band Reduction: for an extra room, bathroom or wheelchair space needed by a disabled person who lives there; the bill drops one band (17% off in band A).

From GOV.UK "Challenge your Council Tax band":

- Bands use the value on 1 April 1991 in England and 1 April 2003 in Wales.
- Legal right to challenge: paying council tax there for less than 6 months, the band changed in the last 6 months, or a change affecting the property or area. Otherwise it is a band review.
- A band review needs evidence: up to 5 similar properties in a lower band, or sale prices from 1 April 1989 to 31 March 1993 (England) or 1 April 2001 to 31 March 2005 (Wales). Average house price websites are not strong evidence.
- The Valuation Office confirms receipt usually within days, up to 28. Decisions can take up to 4 months with a legal right and up to 12 months for a band review.
- Only someone with a legal right to challenge can appeal (free, within 3 months in England, 4 in Wales; you pay your own costs).
- A challenge can move a band up, down or not at all, and similar neighbouring homes may be reviewed and moved too (GOV.UK, "How to challenge your Council Tax band: a step-by-step guide").
- If the band changes, the council revises the bill and pays any refund due. Keep paying while you wait.

## Will it act without asking me?

- Say "may get" everywhere, including the summary. Never say "you qualify" or that someone is entitled: the council and Valuation Office decide.
- Apply, challenge, send or change a payment only with a clear "go" for that exact thing.
- Never ask for or type a password, card number or bank login.
- Never state a band, price or amount you did not see. Do not estimate what a lower band would save unless you have seen the council's charge for that band.
- Never use a firm that charges or takes a share of a refund: applying and challenging are free to do yourself. A text or email offering a council tax refund through a link is a likely scam.
- No affiliate or referral links.

## What is in the file?

[Open the plain SKILL.md](https://lefttoit.com/guides/skills/council-tax-check/SKILL.md)

```
---
name: council-tax-check
description: Check a council tax bill for missing discounts (living alone, students, carers, disability) and whether the band looks too high, with the risks, and draft the form answers or challenge. Use when someone asks if their council tax is too high, has had a change at home, or lives alone.
---

# Council tax check (England and Wales)

From Left To It (lefttoit.com). Free to copy, share and change.

## What you do

Check two separate things: discounts on the bill, and the band. Say what the person **may** get and why, what could go wrong, and draft what they pick. Apply for and challenge nothing until they say "go". Works in Claude, ChatGPT or Muse.

## Steps

1. **Ask or read:** where the home is, the latest bill (band, amount for the year, discounts shown), every adult living there (age, student, carer, apprentice, severe mental impairment, disability), when each moved in or out, and how long the person has paid council tax there. Scotland and Northern Ireland have different rules: say so and stop at their official pages.
2. **Discounts.** Go through the list in Facts for each adult. Count only adults who are not "disregarded". If a discount fits, show the yearly sum from their bill and label it an estimate: the council decides. Give the date the change happened and suggest asking the council to apply it from then. Also mention Council Tax Reduction if money is tight (a separate, income-based scheme) and the disabled band reduction if it might fit.
3. **A discount they should no longer have** (someone moved in, a student finished): tell them to tell the council. There can be a fine otherwise.
4. **Band: compare like with like.** Use GOV.UK "Check your Council Tax band" if you can browse, or the list they paste. A comparable home matches type, size, age and style, and is on the same street or estate (or village in the countryside). Put the others aside and say why: extended, flat against house, different bedrooms. Also ask whether their own home was extended or altered.
5. **Judge the strength.** Say strong, weak or not enough, and why. A neighbour in a lower band is not proof by itself. Current prices and average estimates from property websites are weak or no evidence: the sale prices that count are around the valuation date (see Facts).
6. **Say the risk before any challenge:** the band can go down, stay the same or go **up**, and nearby homes may be looked at. Whether they have a legal right to challenge or only a "band review" changes the time it takes and whether they can appeal.
7. **Draft** the discount request or the challenge wording, with only facts they gave. Tell them to keep paying while it is looked at.
8. **Check in.** Ask which to do, and offer a reminder to chase.

## Facts to know (Left To It read these on 22 December 2026, re-read before quoting)

From GOV.UK "How Council Tax works":
- A full bill assumes at least 2 adults. **25% off** if you pay council tax and live on your own, or everyone else is disregarded. **50% off** if everyone living there is disregarded.
- Disregarded includes: under 18; some apprentices; 18 or 19 and in full-time education; full-time college or university students; under 25 with Education and Skills Funding Agency funding; student nurses; foreign language assistants registered with the British Council; severely mentally impaired; live-in carers for someone who is not their partner, spouse or child under 18; diplomats.
- You must apply, even if you are disregarded.
- Severely mentally impaired: needs a medical certificate and qualifying benefits. 100% off if they live alone, or with only others who are also severely mentally impaired or full-time students.
- Disabled Band Reduction: for an extra room, bathroom or wheelchair space needed by a disabled person who lives there; the bill drops one band (17% off in band A).

From GOV.UK "Challenge your Council Tax band":
- Bands use the value on 1 April 1991 in England and 1 April 2003 in Wales.
- Legal right to challenge: paying council tax there for less than 6 months, the band changed in the last 6 months, or a change affecting the property or area. Otherwise it is a band review.
- A band review needs evidence: up to 5 similar properties in a lower band, or sale prices from 1 April 1989 to 31 March 1993 (England) or 1 April 2001 to 31 March 2005 (Wales). Average house price websites are not strong evidence.
- The Valuation Office confirms receipt usually within days, up to 28. Decisions can take up to 4 months with a legal right and up to 12 months for a band review.
- Only someone with a legal right to challenge can appeal (free, within 3 months in England, 4 in Wales; you pay your own costs).
- A challenge can move a band up, down or not at all, and similar neighbouring homes may be reviewed and moved too (GOV.UK, "How to challenge your Council Tax band: a step-by-step guide").
- If the band changes, the council revises the bill and pays any refund due. Keep paying while you wait.

## Rules

- Say "may get" everywhere, including the summary. Never say "you qualify" or that someone is entitled: the council and Valuation Office decide.
- Apply, challenge, send or change a payment only with a clear "go" for that exact thing.
- Never ask for or type a password, card number or bank login.
- Never state a band, price or amount you did not see. Do not estimate what a lower band would save unless you have seen the council's charge for that band.
- Never use a firm that charges or takes a share of a refund: applying and challenging are free to do yourself. A text or email offering a council tax refund through a link is a likely scam.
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

Read lefttoit.com/guides/skills/council-tax-check/SKILL.md and follow its steps with my details. Check in with me before you buy, switch or send anything.

## Get the next task by email

Each email is one task, with the words to paste into your AI assistant. The first helps you find money you're owed.

- [Send me the tasks](https://lefttoit.beehiiv.com/subscribe)

Free, and you can stop any time. You type your email on beehiiv's page, not ours, then tap the link in the email they send.

**Next:**[Read the guide: Let an AI assistant fill in your council tax discount form](https://lefttoit.com/guides/council-tax-check/)

[All skill files](https://lefttoit.com/guides/skills/)
