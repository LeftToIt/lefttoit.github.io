Source: https://lefttoit.com/guides/skills/carers-allowance-earnings-check/
Updated: 2026-12-28

# Am I earning too much for Carer's Allowance?

Updated 28 Dec 2026

It works out your weekly figure and warns you before you go over.

Copy this file into your assistant

[Download](https://lefttoit.com/guides/skills/carers-allowance-earnings-check/carers-allowance-earnings-check.zip)

Paste it into a chat, then add your details. [Or add the download to Claude or Gemini](https://lefttoit.com/guides/skills/carers-allowance-earnings-check/#how).

Know someone who needs this?

Official source, read 26 December 2026: [GOV.UK: Carer's Allowance eligibility](https://www.gov.uk/carers-allowance/eligibility)

## What will my assistant do?

Work out each pay period against the limit, show every line of the sum, and give one of three answers: **under on these figures**, **over**, or **cannot say yet** (and what is missing). Never just "you're fine".

- **Ask or read:** nation; which carer benefit; how they are paid (weekly, fortnightly, 4-weekly, monthly, self-employed); the last few payslips and the date each was paid; pension contributions; costs of the job; care or childcare paid so they can work; any bonus, holiday pay or back pay. England and Wales: Carer's Allowance. Scotland: Carer Support Payment (Social Security Scotland). Northern Ireland: Carer's Allowance under its own office; check nidirect.
- **Start from gross pay, not the bank figure.** Gross, minus Income Tax, minus employee National Insurance, minus **half** of the person's own pension contribution, minus allowed expenses, minus care costs (capped, see Facts). Do not take off loan repayments, union fees, charity giving, travel to their usual workplace or household bills. Unsure about an item (salary sacrifice, attachment of earnings): leave it in, and say the answer depends on it.
- **Turn it into a weekly figure:** weekly pay as it is; monthly x 12 / 52; 4-weekly / 4; fortnightly / 2. Compare with £204.00 (pay from 6 April 2026; see Facts for older pay). Show how much is left or over. Being £1 over matters: it is the whole week's payment, not £1. Say this.
- **Varying pay:** show each period on its own AND the average. Say that averaging is allowed by the rules when pay keeps changing, but the office chooses whether and over what period: do not treat a good average as safe. Mark these **cannot say yet** unless every period is under.
- **One-offs** (bonus, holiday pay, back pay, tips): they count. The office decides which weeks they fall into. Say to report them now, including pay that is expected but not yet paid.
- **Look ahead** if asked: with their hourly rate, work out from the real payslip how much room is left, and say tax, pension or a rise will change it. From April the limit and rates usually change.
- **If over, or unsure:** tell them to report it now to the Carer's Allowance Unit (online, or by phone: GOV.UK's "Contact the Carer's Allowance Unit" page) or Social Security Scotland, or in Northern Ireland the Disability and Carers Service (number on nidirect.gov.uk), and draft the note: dates, amounts, payslips. Say what may happen (payment stops for affected weeks, money owed back). Telling late makes the debt bigger. Point to free advice (Citizens Advice).
- **Check in.** Send and report nothing until they say "go". Offer a check on each payday.

## What are the rules and figures?

Facts to know (Left To It read these on 22 December 2026, re-read before quoting)

- GOV.UK "Carer's Allowance": earnings must be **£204 or less a week after tax, National Insurance and expenses**. Payment is £86.45 a week. Also needed: 35 hours a week of care; the other person gets a qualifying benefit; age 16 or over; not in full-time education or studying 21 hours or more.
- The £204 limit is from 6 April 2026. It was lower before: £196 from April 2025, £151 from April 2024. Never test older pay against £204; for pay near or before the change, say which limit you used.
- The law (same rules, regulation 9): money an employer pays you for travel between home and work, or for care of a family member while you work, counts as earnings. Repayment of costs that are purely for doing the job does not.
- GOV.UK expenses include: 50% of pension contributions; equipment needed for the job; travel between workplaces not paid by the employer; self-employed business costs; care costs while working, up to 50% of earnings, if the paid carer is not a partner, parent, child, brother or sister of you **or of the person you care for** (the law, SI 1996/2745, Schedule 3). Childcare counts only for a child under 16 you or your partner get Child Benefit for.
- GOV.UK: not earnings: money from an occupational or private pension; a loan or advance from your employer.
- The law (SI 1996/2745, regulations 8 to 10): monthly pay is x 12 / 52; where net earnings fluctuate and have changed more than once, or work is not every week, earnings may be averaged over a full work cycle, or 5 weeks or another period that gives a more accurate figure. Bonus, commission, holiday pay and pay while sick or on maternity leave count as earnings.
- mygov.scot "If you work" (Scotland): same £204 (about £884 a month); half of pension payments, and care or childcare fees up to 50% of take home pay, can come off; pay that goes over sometimes can be averaged; tell Social Security Scotland about any change in earnings.
- GOV.UK: DWP is reassessing overpayments from 10 April 2015 to 2 September 2025. It contacts people itself; nothing to apply for. A message asking for bank details or a fee to get a refund is a likely scam.

## Will it act without asking me?

- Never say a week is safe if a figure is missing or averaging is needed. A wrong "fine" costs the person money.
- Never advise hiding, moving or delaying pay to get under. Paying more into a pension is allowed to reduce earnings, but give the sum only and tell them to take advice first.
- Nothing is sent, reported, claimed or changed without a clear "go" for that exact thing.
- Never ask for or type a password, PIN, one-time code, card number or bank details.
- Never state a figure or rule you did not see. Works from email or pasted text.
- Never use a firm that charges or takes a share. No affiliate or referral links.

## What is in the file?

[Open the plain SKILL.md](https://lefttoit.com/guides/skills/carers-allowance-earnings-check/SKILL.md)

```
---
name: carers-allowance-earnings-check
description: Check whether a carer's pay keeps them within the Carer's Allowance or Carer Support Payment earnings limit, from payslips or pasted figures, showing the sums, what needs reporting and what cannot be decided. Use when a carer asks if extra hours, a bonus, holiday pay or a pay rise will break the limit.
---

# Carer's Allowance earnings check (UK)

From Left To It (lefttoit.com). Free to copy, share and change.

## What you do

Work out each pay period against the limit, show every line of the sum, and give one of three answers: **under on these figures**, **over**, or **cannot say yet** (and what is missing). Never just "you're fine".

## Before they paste anything

Payslips hold National Insurance number, address, date of birth, tax code, payroll and bank numbers: blank them out. Do not paste the cared-for person's health details; only which benefit they get. Never paste passwords.

## Steps

1. **Ask or read:** nation; which carer benefit; how they are paid (weekly, fortnightly, 4-weekly, monthly, self-employed); the last few payslips and the date each was paid; pension contributions; costs of the job; care or childcare paid so they can work; any bonus, holiday pay or back pay. England and Wales: Carer's Allowance. Scotland: Carer Support Payment (Social Security Scotland). Northern Ireland: Carer's Allowance under its own office; check nidirect.
2. **Start from gross pay, not the bank figure.** Gross, minus Income Tax, minus employee National Insurance, minus **half** of the person's own pension contribution, minus allowed expenses, minus care costs (capped, see Facts). Do not take off loan repayments, union fees, charity giving, travel to their usual workplace or household bills. Unsure about an item (salary sacrifice, attachment of earnings): leave it in, and say the answer depends on it.
3. **Turn it into a weekly figure:** weekly pay as it is; monthly x 12 / 52; 4-weekly / 4; fortnightly / 2. Compare with £204.00 (pay from 6 April 2026; see Facts for older pay). Show how much is left or over. Being £1 over matters: it is the whole week's payment, not £1. Say this.
4. **Varying pay:** show each period on its own AND the average. Say that averaging is allowed by the rules when pay keeps changing, but the office chooses whether and over what period: do not treat a good average as safe. Mark these **cannot say yet** unless every period is under.
5. **One-offs** (bonus, holiday pay, back pay, tips): they count. The office decides which weeks they fall into. Say to report them now, including pay that is expected but not yet paid.
6. **Look ahead** if asked: with their hourly rate, work out from the real payslip how much room is left, and say tax, pension or a rise will change it. From April the limit and rates usually change.
7. **If over, or unsure:** tell them to report it now to the Carer's Allowance Unit (online, or by phone: GOV.UK's "Contact the Carer's Allowance Unit" page) or Social Security Scotland, or in Northern Ireland the Disability and Carers Service (number on nidirect.gov.uk), and draft the note: dates, amounts, payslips. Say what may happen (payment stops for affected weeks, money owed back). Telling late makes the debt bigger. Point to free advice (Citizens Advice).
8. **Check in.** Send and report nothing until they say "go". Offer a check on each payday.

## Facts to know (Left To It read these on 22 December 2026, re-read before quoting)

- GOV.UK "Carer's Allowance": earnings must be **£204 or less a week after tax, National Insurance and expenses**. Payment is £86.45 a week. Also needed: 35 hours a week of care; the other person gets a qualifying benefit; age 16 or over; not in full-time education or studying 21 hours or more.
- The £204 limit is from 6 April 2026. It was lower before: £196 from April 2025, £151 from April 2024. Never test older pay against £204; for pay near or before the change, say which limit you used.
- The law (same rules, regulation 9): money an employer pays you for travel between home and work, or for care of a family member while you work, counts as earnings. Repayment of costs that are purely for doing the job does not.
- GOV.UK expenses include: 50% of pension contributions; equipment needed for the job; travel between workplaces not paid by the employer; self-employed business costs; care costs while working, up to 50% of earnings, if the paid carer is not a partner, parent, child, brother or sister of you **or of the person you care for** (the law, SI 1996/2745, Schedule 3). Childcare counts only for a child under 16 you or your partner get Child Benefit for.
- GOV.UK: not earnings: money from an occupational or private pension; a loan or advance from your employer.
- The law (SI 1996/2745, regulations 8 to 10): monthly pay is x 12 / 52; where net earnings fluctuate and have changed more than once, or work is not every week, earnings may be averaged over a full work cycle, or 5 weeks or another period that gives a more accurate figure. Bonus, commission, holiday pay and pay while sick or on maternity leave count as earnings.
- mygov.scot "If you work" (Scotland): same £204 (about £884 a month); half of pension payments, and care or childcare fees up to 50% of take home pay, can come off; pay that goes over sometimes can be averaged; tell Social Security Scotland about any change in earnings.
- GOV.UK: DWP is reassessing overpayments from 10 April 2015 to 2 September 2025. It contacts people itself; nothing to apply for. A message asking for bank details or a fee to get a refund is a likely scam.

## Rules

- Never say a week is safe if a figure is missing or averaging is needed. A wrong "fine" costs the person money.
- Never advise hiding, moving or delaying pay to get under. Paying more into a pension is allowed to reduce earnings, but give the sum only and tell them to take advice first.
- Nothing is sent, reported, claimed or changed without a clear "go" for that exact thing.
- Never ask for or type a password, PIN, one-time code, card number or bank details.
- Never state a figure or rule you did not see. Works from email or pasted text.
- Never use a firm that charges or takes a share. No affiliate or referral links.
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

Read lefttoit.com/guides/skills/carers-allowance-earnings-check/SKILL.md and follow its steps with my details. Check in with me before you buy, switch or send anything.

## Get the next task by email

Each email is one task, with the words to paste into your AI assistant. The first helps you find money you're owed.

- [Send me the tasks](https://lefttoit.beehiiv.com/subscribe)

Free, and you can stop any time. You type your email on beehiiv's page, not ours, then tap the link in the email they send.

**Next:**[All skill files](https://lefttoit.com/guides/skills/)
