Source: https://lefttoit.com/guides/skills/marriage-allowance-check/
Updated: 2026-12-26

# Can we claim Marriage Allowance?

Updated 26 Dec 2026

It checks who can claim, which years and how.

Copy this file into your assistant

[Download](https://lefttoit.com/guides/skills/marriage-allowance-check/marriage-allowance-check.zip)

Paste it into a chat, then add your details. [Or add the download to Claude or Gemini](https://lefttoit.com/guides/skills/marriage-allowance-check/#how).

Know someone who needs this?

Official source, read 26 December 2026: [GOV.UK: Marriage Allowance](https://www.gov.uk/marriage-allowance)

## What will my assistant do?

Work out, tax year by tax year, whether this couple qualifies, say what it is worth and who must apply, and show the free GOV.UK route. Apply for nothing until they say "go".

- **Collect the facts.** From email, pasted text or P60s, for each partner and each tax year from 2022 to 2023 onwards: income of every kind (pay, pensions, savings interest, dividends, benefits from a job), and the highest tax rate paid. Also: the date of the marriage or civil partnership (living together does not count), where they live, dates of birth if either may be born before 6 April 1935, and any tax code ending M or N. Tell them first to blank out National Insurance number, address, date of birth, payroll, tax reference and bank numbers.
- **Check it is not already in place.** A code ending M (receiving) or N (giving), or a letter or email saying so, means it is. It carries on every year by itself. Then only check the earlier years, and whether it should be cancelled.
- **Test each year separately** and show a small table: year, qualifies / does not / need more, and why. One year can fail while the next passes. Use the limit for where the receiver lives: the Scottish limit is lower. Test the current year too, on expected income: if it will not qualify, say do not claim it, because once in place it repeats every year until cancelled.
- **Say who applies:** the one who gives the allowance away, normally the lower earner.
- **Say what it is worth** honestly: up to £252 a year off the receiving partner's tax. £1,260 is the allowance that moves, not money paid out: if they have heard "£1,260 a year", correct that in one plain sentence. Do this sum for every year: the giver's allowance drops to £11,310 (£12,570 less £1,260), so a giver with income above £11,310 pays tax on the difference. Take that off the receiver's saving. The receiver cannot save more than the tax they actually pay. If the net is small or below zero, say so and say that year may not be worth claiming. Call the couple's figure an estimate until HMRC works it out.
- **Give the route and the deadline** (below). Put the oldest qualifying year's deadline first.
- **Check in.** Ask whether to prepare the answers for the form. The person signs in, or posts the form, themselves.

## What are the rules and figures?

Facts to know (Left To It read these on 22 December 2026, re-read before quoting)

- The lower earner moves £1,260 of their Personal Allowance to the other, cutting that partner's tax by up to £252 in a tax year (GOV.UK).
- The saving is worked out at the basic rate (the Scottish or Welsh basic rate there), not at the receiver's top rate, so it is at most £252 everywhere: never use 21% or another rate (Income Tax Act 2007, section 55B). A year they were married for only part of still gets the full amount: do not scale it down.
- The lower earner normally needs income below their Personal Allowance, usually £12,570 (GOV.UK).
- The receiver must pay only basic rate tax: usually income of £12,571 to £50,270. In Scotland they must pay the starter, basic or intermediate rate, usually £12,571 to £43,662 (GOV.UK). A higher rate taxpayer does not qualify that year.
- Married or civil partners for the whole or part of the tax year (Income Tax Act 2007, section 55C). So the year of the wedding can count. They must also still be married or civil partners on the day the claim is made (or, if one has died, have been when both were last alive): a couple now divorced cannot claim back years.
- Pensioners can claim. It cannot be had with Married Couple's Allowance; if either was born before 6 April 1935, that one may be worth more (GOV.UK).
- Backdating: to 6 April 2022 (the 2022 to 2023 tax year), for each year they qualified (GOV.UK). The limit is 4 years after the end of a tax year, so claim 2022 to 2023 by 5 April 2027.
- Current year only: apply online at GOV.UK "Apply for Marriage Allowance", with both National Insurance numbers. It is backdated to 6 April of this year.
- Backdating earlier years: post form MATCF (GOV.UK "Apply for Marriage Allowance by post"); no other postal claim is accepted. Use the newest form on that page. The lower earner fills it in and signs. It has a box for each tax year (the current year and up to the 4 before): write in only the years that qualify and leave the rest blank. If the current year qualifies too, it can go on the same form, or be claimed online, which is quicker: say both. Send no other paperwork with it (form MATCF, version 04/26).
- Once agreed, the allowance moves every year by itself until cancelled, and the tax code change can take up to 2 months (GOV.UK).
- Self Assessment: the giver fills in the Marriage Allowance section of their return; the receiver leaves it blank (GOV.UK).
- Partner died since 5 April 2022: a claim can still be made, by phoning the Income Tax helpline (GOV.UK).
- Cancel it if the relationship ends or incomes change so they no longer qualify. After an income change either way it runs to 5 April, and the one who made the claim must cancel. If the relationship ends (divorce, dissolution or legal separation) either partner can cancel, and the change may be backdated to 6 April of that tax year, so one of them may then owe tax. Cancel online or by phone. Leaving it off a tax return does not cancel it (GOV.UK).
- It is free from HMRC. Do not use a firm that claims it for a share of the money.

## Will it act without asking me?

- Nothing sent, claimed, cancelled, switched, bought or paid without a clear "go" for that exact thing.
- Never ask for or type a password, PIN, one-time code, card number or bank details. Do not ask for National Insurance numbers in the chat: the person types them into the form.
- Never state a figure you did not see. Show your sum for anything you work out.
- Works from email or pasted text. A refund offer by text or email link is a likely scam: do not click it.

## What is in the file?

[Open the plain SKILL.md](https://lefttoit.com/guides/skills/marriage-allowance-check/SKILL.md)

```
---
name: marriage-allowance-check
description: Check whether a married couple or civil partners can claim Marriage Allowance, which tax years can be backdated, who should apply and how, using payslips, P60s or pasted details. Use when someone asks about Marriage Allowance, couples' tax breaks, or one partner earning little or nothing.
---

# Marriage Allowance check (UK)

From Left To It (lefttoit.com). Free to copy, share and change.

## What you do

Work out, tax year by tax year, whether this couple qualifies, say what it is worth and who must apply, and show the free GOV.UK route. Apply for nothing until they say "go".

## Steps

1. **Collect the facts.** From email, pasted text or P60s, for each partner and each tax year from 2022 to 2023 onwards: income of every kind (pay, pensions, savings interest, dividends, benefits from a job), and the highest tax rate paid. Also: the date of the marriage or civil partnership (living together does not count), where they live, dates of birth if either may be born before 6 April 1935, and any tax code ending M or N. Tell them first to blank out National Insurance number, address, date of birth, payroll, tax reference and bank numbers.
2. **Check it is not already in place.** A code ending M (receiving) or N (giving), or a letter or email saying so, means it is. It carries on every year by itself. Then only check the earlier years, and whether it should be cancelled.
3. **Test each year separately** and show a small table: year, qualifies / does not / need more, and why. One year can fail while the next passes. Use the limit for where the receiver lives: the Scottish limit is lower. Test the current year too, on expected income: if it will not qualify, say do not claim it, because once in place it repeats every year until cancelled.
4. **Say who applies:** the one who gives the allowance away, normally the lower earner.
5. **Say what it is worth** honestly: up to £252 a year off the receiving partner's tax. £1,260 is the allowance that moves, not money paid out: if they have heard "£1,260 a year", correct that in one plain sentence. Do this sum for every year: the giver's allowance drops to £11,310 (£12,570 less £1,260), so a giver with income above £11,310 pays tax on the difference. Take that off the receiver's saving. The receiver cannot save more than the tax they actually pay. If the net is small or below zero, say so and say that year may not be worth claiming. Call the couple's figure an estimate until HMRC works it out.
6. **Give the route and the deadline** (below). Put the oldest qualifying year's deadline first.
7. **Check in.** Ask whether to prepare the answers for the form. The person signs in, or posts the form, themselves.

## Facts to know (Left To It read these on 22 December 2026, re-read before quoting)

- The lower earner moves £1,260 of their Personal Allowance to the other, cutting that partner's tax by up to £252 in a tax year (GOV.UK).
- The saving is worked out at the basic rate (the Scottish or Welsh basic rate there), not at the receiver's top rate, so it is at most £252 everywhere: never use 21% or another rate (Income Tax Act 2007, section 55B). A year they were married for only part of still gets the full amount: do not scale it down.
- The lower earner normally needs income below their Personal Allowance, usually £12,570 (GOV.UK).
- The receiver must pay only basic rate tax: usually income of £12,571 to £50,270. In Scotland they must pay the starter, basic or intermediate rate, usually £12,571 to £43,662 (GOV.UK). A higher rate taxpayer does not qualify that year.
- Married or civil partners for the whole or part of the tax year (Income Tax Act 2007, section 55C). So the year of the wedding can count. They must also still be married or civil partners on the day the claim is made (or, if one has died, have been when both were last alive): a couple now divorced cannot claim back years.
- Pensioners can claim. It cannot be had with Married Couple's Allowance; if either was born before 6 April 1935, that one may be worth more (GOV.UK).
- Backdating: to 6 April 2022 (the 2022 to 2023 tax year), for each year they qualified (GOV.UK). The limit is 4 years after the end of a tax year, so claim 2022 to 2023 by 5 April 2027.
- Current year only: apply online at GOV.UK "Apply for Marriage Allowance", with both National Insurance numbers. It is backdated to 6 April of this year.
- Backdating earlier years: post form MATCF (GOV.UK "Apply for Marriage Allowance by post"); no other postal claim is accepted. Use the newest form on that page. The lower earner fills it in and signs. It has a box for each tax year (the current year and up to the 4 before): write in only the years that qualify and leave the rest blank. If the current year qualifies too, it can go on the same form, or be claimed online, which is quicker: say both. Send no other paperwork with it (form MATCF, version 04/26).
- Once agreed, the allowance moves every year by itself until cancelled, and the tax code change can take up to 2 months (GOV.UK).
- Self Assessment: the giver fills in the Marriage Allowance section of their return; the receiver leaves it blank (GOV.UK).
- Partner died since 5 April 2022: a claim can still be made, by phoning the Income Tax helpline (GOV.UK).
- Cancel it if the relationship ends or incomes change so they no longer qualify. After an income change either way it runs to 5 April, and the one who made the claim must cancel. If the relationship ends (divorce, dissolution or legal separation) either partner can cancel, and the change may be backdated to 6 April of that tax year, so one of them may then owe tax. Cancel online or by phone. Leaving it off a tax return does not cancel it (GOV.UK).
- It is free from HMRC. Do not use a firm that claims it for a share of the money.

## Rules

- Nothing sent, claimed, cancelled, switched, bought or paid without a clear "go" for that exact thing.
- Never ask for or type a password, PIN, one-time code, card number or bank details. Do not ask for National Insurance numbers in the chat: the person types them into the form.
- Never state a figure you did not see. Show your sum for anything you work out.
- Works from email or pasted text. A refund offer by text or email link is a likely scam: do not click it.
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

Read lefttoit.com/guides/skills/marriage-allowance-check/SKILL.md and follow its steps with my details. Check in with me before you buy, switch or send anything.

## Get the next task by email

Each email is one task, with the words to paste into your AI assistant. The first helps you find money you're owed.

- [Send me the tasks](https://lefttoit.beehiiv.com/subscribe)

Free, and you can stop any time. You type your email on beehiiv's page, not ours, then tap the link in the email they send.

**Next:**[Read the guide: Let your AI assistant check your payslips for three tax issues](https://lefttoit.com/guides/marriage-allowance-tax-code-check/)

[All skill files](https://lefttoit.com/guides/skills/)
