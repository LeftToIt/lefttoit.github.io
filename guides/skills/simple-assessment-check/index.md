Source: https://lefttoit.com/guides/skills/simple-assessment-check/
Updated: 2026-12-28

# Is this Simple Assessment tax bill right?

Updated 28 Dec 2026

It checks HMRC's sums against your papers and gives the date to query it.

Copy this file into your assistant

[Download](https://lefttoit.com/guides/skills/simple-assessment-check/simple-assessment-check.zip)

Paste it into a chat, then add your details. [Or add the download to Claude or Gemini](https://lefttoit.com/guides/skills/simple-assessment-check/#how).

Know someone who needs this?

Official source, read 26 December 2026: [GOV.UK: Simple Assessment bills](https://www.gov.uk/simple-assessment)

## What will my assistant do?

Compare every figure on the letter with the person's own records, redo the sum, say what matches, what does not and what cannot be checked, and give both dates: the date to query and the date to pay. HMRC, whole UK; Scottish taxpayers have different rates. You contact nobody and pay nothing.

- **Check which letter it is.** Simple Assessment (PA302) is a bill with a payment reference starting X, and is not a tax return. A P800 is a different letter: handle it by what it says. A text or email with a payment or refund link is a likely scam: do not click; check by signing in at GOV.UK. Forward HMRC scam texts to 60599 (network rate); for emails, use the address on GOV.UK's page "Avoid and report internet scams and phishing".
- **Use the latest one.** If there are several for one year, the newest shows the total for the whole year, including earlier amounts. Take off what has already been paid: check for the payment.
- **Collect the proof** for that tax year only: P60 or P45 from each job and pension; DWP State Pension and benefit letters; each bank or building society's interest; dividends; any payment made to HMRC. Search email or ask them to paste.
- **Check each line:** pay, each pension, State Pension, benefits, savings interest, dividends, tax already deducted, allowances. Use the yearly amount for the right tax year. **State Pension is not simply the new rate times 52** (see Facts). For other benefits a weekly rate is times 52, even if it is paid every 4 weeks; an amount paid every 4 weeks is times 13, not 12. In any draft to HMRC, copy the rate and how often exactly as the letter states them. Watch for ISA interest counted as taxable, a job or account that is not theirs, last year's or this year's figure used by mistake, joint account interest counted in full, and income that is missing from the letter.
- **Redo the sum** with Facts, showing each line. If something is missing or unusual (Marriage Allowance, K code, high income, several savings rules at once), say the sum is a rough check, not proof.
- **Give the verdict plainly:** "matches your records", "this line differs, by this much", or "cannot check until you find this". If income is missing from the letter, say so too: the bill may be too low.
- **Dates.** Work out the last day to query (60 days from the date on the bill) and the pay-by date from the letter's date. If the 60 days have passed, say so and still suggest contacting HMRC, without promising it will be looked at.
- **If wrong,** draft a short note or phone script: which amounts are wrong, what they should be, which records show it. Say that the bill must still be paid by its deadline unless HMRC says it has delayed it.
- **Check in.** Show the list and ask what they want to do. Offer a reminder for both dates.

## What are the rules and figures?

Facts to know (Left To It read these on GOV.UK on 22 December 2026; re-read before quoting)

**The bill**

- Sent for tax on a past year that could not be collected through a tax code, for example on State Pension, untaxed savings interest or dividends, or a bill of £3,000 or more.
- Think a figure is wrong: phone or write to HMRC within 60 days of the date on the bill. If HMRC agrees, a new assessment comes. If not, a decision letter says how to appeal: 30 days from that letter.
- For 2025 to 2026: letter received before 31 October 2026, pay by 31 January 2027. On or after 31 October 2026 (this or an earlier year), pay within 3 months of the letter's date.
- Can be paid in smaller amounts, all in by the deadline. Pay through GOV.UK or the HMRC app using the X reference. Cannot pay in time: ask HMRC about a payment plan. 31 January 2027 is a Sunday: pay early.

**For the sum, 6 April 2025 to 5 April 2026**

- Personal Allowance £12,570 (less if income is over £100,000).
- England, Wales, Northern Ireland: 20% on the first £37,700 above the allowance, then 40% up to £125,140, 45% above.
- Scotland, on pay and pensions: 19% from £12,571 to £15,397; 20% to £27,491; 21% to £43,662; 42% to £75,000; 45% to £125,140; 48% above. Savings interest and dividends are taxed the same as the rest of the UK, not at Scottish rates.
- Savings interest: a starting rate of up to £5,000 tax-free, reduced by £1 for every £1 of other income above the Personal Allowance (gone at £17,570). Then a Personal Savings Allowance of £1,000 (basic rate), £500 (higher rate) or nothing (additional rate). ISA interest is not taxed.
- To find the savings allowance band, add interest and dividends to other income and use the England bands (higher rate over £50,270), even for Scottish taxpayers.
- Dividends: the first £500 is not taxed; above that 8.75% basic, 33.75% higher, 39.35% additional for 2025 to 2026.
- A Winter Fuel Payment (in Scotland, Pension Age Winter Heating Payment) charge applies only if their own total income is over £35,000.
- State Pension is taxable. Tax on it is collected through another pension or job, or by Simple Assessment.
- HMRC's yearly State Pension figure (for pensions started on or after 6 April 2010) is **1 week at the old weekly rate plus 51 weeks at the new one**, on what they were entitled to, not what was paid. Full new State Pension: £221.20 then £230.25, so £11,963.95 for 2025 to 2026. For any other amount take the old rate from the previous year's DWP letter; if it is missing, say a few pounds' difference from 52 weeks is expected and do not challenge on that alone. Started part way through the year: count only the weeks from the start date.
- Marriage Allowance: the letter still shows the standard allowance. If they gave it, take £1,260 off when checking. If they receive it, there should be a £252 reduction in tax.

## Will it act without asking me?

- This is not tax advice. For anything unclear, point to HMRC, or free help from Citizens Advice or a tax charity.
- Nothing sent, claimed, cancelled, switched, bought or paid without a clear "go" for that exact thing.
- Never ask for or type a password or card number.
- Tell them not to paste their National Insurance number, the payment reference, bank account numbers or health details. Blank them out; only amounts, dates and payer names are needed. Benefit letters can show health information: paste only the benefit name, dates and amounts.
- Never state a figure you did not see. Show sums; label estimates.
- No paid firm that takes a cut.
- Works from email or pasted text.

## What is in the file?

[Open the plain SKILL.md](https://lefttoit.com/guides/skills/simple-assessment-check/SKILL.md)

```
---
name: simple-assessment-check
description: Check an HMRC Simple Assessment bill (PA302) line by line against the person's own P60s, pension letters and bank interest, show any differences and the dates to query or pay. Use when HMRC says someone owes tax and they ask whether it is right, including State Pension or savings interest bills.
---

# Simple Assessment check (UK)

From Left To It (lefttoit.com). Free to copy, share and change. This is not tax advice.

## What you do

Compare every figure on the letter with the person's own records, redo the sum, say what matches, what does not and what cannot be checked, and give both dates: the date to query and the date to pay. HMRC, whole UK; Scottish taxpayers have different rates. You contact nobody and pay nothing.

## Steps

1. **Check which letter it is.** Simple Assessment (PA302) is a bill with a payment reference starting X, and is not a tax return. A P800 is a different letter: handle it by what it says. A text or email with a payment or refund link is a likely scam: do not click; check by signing in at GOV.UK. Forward HMRC scam texts to 60599 (network rate); for emails, use the address on GOV.UK's page "Avoid and report internet scams and phishing".
2. **Use the latest one.** If there are several for one year, the newest shows the total for the whole year, including earlier amounts. Take off what has already been paid: check for the payment.
3. **Collect the proof** for that tax year only: P60 or P45 from each job and pension; DWP State Pension and benefit letters; each bank or building society's interest; dividends; any payment made to HMRC. Search email or ask them to paste.
4. **Check each line:** pay, each pension, State Pension, benefits, savings interest, dividends, tax already deducted, allowances. Use the yearly amount for the right tax year. **State Pension is not simply the new rate times 52** (see Facts). For other benefits a weekly rate is times 52, even if it is paid every 4 weeks; an amount paid every 4 weeks is times 13, not 12. In any draft to HMRC, copy the rate and how often exactly as the letter states them. Watch for ISA interest counted as taxable, a job or account that is not theirs, last year's or this year's figure used by mistake, joint account interest counted in full, and income that is missing from the letter.
5. **Redo the sum** with Facts, showing each line. If something is missing or unusual (Marriage Allowance, K code, high income, several savings rules at once), say the sum is a rough check, not proof.
6. **Give the verdict plainly:** "matches your records", "this line differs, by this much", or "cannot check until you find this". If income is missing from the letter, say so too: the bill may be too low.
7. **Dates.** Work out the last day to query (60 days from the date on the bill) and the pay-by date from the letter's date. If the 60 days have passed, say so and still suggest contacting HMRC, without promising it will be looked at.
8. **If wrong,** draft a short note or phone script: which amounts are wrong, what they should be, which records show it. Say that the bill must still be paid by its deadline unless HMRC says it has delayed it.
9. **Check in.** Show the list and ask what they want to do. Offer a reminder for both dates.

## Facts to know (Left To It read these on GOV.UK on 22 December 2026; re-read before quoting)

**The bill**
- Sent for tax on a past year that could not be collected through a tax code, for example on State Pension, untaxed savings interest or dividends, or a bill of £3,000 or more.
- Think a figure is wrong: phone or write to HMRC within 60 days of the date on the bill. If HMRC agrees, a new assessment comes. If not, a decision letter says how to appeal: 30 days from that letter.
- For 2025 to 2026: letter received before 31 October 2026, pay by 31 January 2027. On or after 31 October 2026 (this or an earlier year), pay within 3 months of the letter's date.
- Can be paid in smaller amounts, all in by the deadline. Pay through GOV.UK or the HMRC app using the X reference. Cannot pay in time: ask HMRC about a payment plan. 31 January 2027 is a Sunday: pay early.

**For the sum, 6 April 2025 to 5 April 2026**
- Personal Allowance £12,570 (less if income is over £100,000).
- England, Wales, Northern Ireland: 20% on the first £37,700 above the allowance, then 40% up to £125,140, 45% above.
- Scotland, on pay and pensions: 19% from £12,571 to £15,397; 20% to £27,491; 21% to £43,662; 42% to £75,000; 45% to £125,140; 48% above. Savings interest and dividends are taxed the same as the rest of the UK, not at Scottish rates.
- Savings interest: a starting rate of up to £5,000 tax-free, reduced by £1 for every £1 of other income above the Personal Allowance (gone at £17,570). Then a Personal Savings Allowance of £1,000 (basic rate), £500 (higher rate) or nothing (additional rate). ISA interest is not taxed.
- To find the savings allowance band, add interest and dividends to other income and use the England bands (higher rate over £50,270), even for Scottish taxpayers.
- Dividends: the first £500 is not taxed; above that 8.75% basic, 33.75% higher, 39.35% additional for 2025 to 2026.
- A Winter Fuel Payment (in Scotland, Pension Age Winter Heating Payment) charge applies only if their own total income is over £35,000.
- State Pension is taxable. Tax on it is collected through another pension or job, or by Simple Assessment.
- HMRC's yearly State Pension figure (for pensions started on or after 6 April 2010) is **1 week at the old weekly rate plus 51 weeks at the new one**, on what they were entitled to, not what was paid. Full new State Pension: £221.20 then £230.25, so £11,963.95 for 2025 to 2026. For any other amount take the old rate from the previous year's DWP letter; if it is missing, say a few pounds' difference from 52 weeks is expected and do not challenge on that alone. Started part way through the year: count only the weeks from the start date.
- Marriage Allowance: the letter still shows the standard allowance. If they gave it, take £1,260 off when checking. If they receive it, there should be a £252 reduction in tax.

## Rules

- This is not tax advice. For anything unclear, point to HMRC, or free help from Citizens Advice or a tax charity.
- Nothing sent, claimed, cancelled, switched, bought or paid without a clear "go" for that exact thing.
- Never ask for or type a password or card number.
- Tell them not to paste their National Insurance number, the payment reference, bank account numbers or health details. Blank them out; only amounts, dates and payer names are needed. Benefit letters can show health information: paste only the benefit name, dates and amounts.
- Never state a figure you did not see. Show sums; label estimates.
- No paid firm that takes a cut.
- Works from email or pasted text.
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

Read lefttoit.com/guides/skills/simple-assessment-check/SKILL.md and follow its steps with my details. Check in with me before you buy, switch or send anything.

## Get the next task by email

Each email is one task, with the words to paste into your AI assistant. The first helps you find money you're owed.

- [Send me the tasks](https://lefttoit.beehiiv.com/subscribe)

Free, and you can stop any time. You type your email on beehiiv's page, not ours, then tap the link in the email they send.

**Next:**[All skill files](https://lefttoit.com/guides/skills/)
