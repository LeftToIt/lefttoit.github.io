Source: https://lefttoit.com/guides/skills/tax-code-check/
Updated: 2026-12-26

# Is my tax code right?

Updated 26 Dec 2026

It explains the code, flags problems and shows how to fix it on GOV.UK.

Copy this file into your assistant

[Download](https://lefttoit.com/guides/skills/tax-code-check/tax-code-check.zip)

Paste it into a chat, then add your details. [Or add the download to Claude or Gemini](https://lefttoit.com/guides/skills/tax-code-check/#how).

Know someone who needs this?

Official source, read 26 December 2026: [GOV.UK: What your tax code means](https://www.gov.uk/tax-codes/what-your-tax-code-means)

## What will my assistant do?

Read the person's payslips, coding notices and HMRC letters, say what each code means, list what looks wrong and why, and tell them the official way to fix it. You cannot see HMRC's records, so say "looks wrong" or "check this", not "you are owed", unless an HMRC letter says so. Contact nobody and claim nothing until they say "go".

- **Collect evidence.** Search the email you can read, or ask the person to paste: the latest payslip from every job and pension, any "Tax Code Notice", any P45, any P800 or Simple Assessment letter. Note the date of each, and use the newest. Tell them first to blank out National Insurance number, address, date of birth, payroll, tax reference and bank numbers.
- **Ask only what is missing:** how many jobs and pensions they have now; which nation they live in; any company benefits (car, medical insurance); married or in a civil partnership, and whether either partner transferred allowance; anything that changed (new job, left a job, State Pension).
- **Explain each code**, one line per job or pension: the letters, the number, and what it means (table below).
- **Flag what needs a look**, each with the line that shows it:

- ends W1, M1, X or says NONCUM: this is an emergency code. M1 means "month 1". It never means Marriage Allowance, so if they were told it does, say that is wrong. Marriage Allowance is an M straight after the number, such as 1383M;
- BR, D0, D1 or 0T (or the Scottish or Welsh versions, such as SBR, SD0, CBR) on their only job or pension. On a second job or pension these are normal, because the allowance is used elsewhere;
- codes on two or more jobs or pensions that together give more than one allowance (for example 1257L on both; an allowance split between them that adds up to one is fine). Too little tax is then being taken from the first pound, even if that payslip shows £0: estimate it as the pay the extra allowance has covered so far, times their tax rate, and say plainly they may owe it. Set any overpayment elsewhere against it, as tax against tax, before saying which way the total goes;
- a company benefit in the code that they no longer have, or one they have that is missing;
- M or N when the couple's facts do not fit;
- an S or C code that does not match where they live;
- a number lower than 1257 with no reason shown. A low number is right when the notice shows what uses up the allowance (State Pension, a company benefit, untaxed income): check the sum, then say it fits.

A code that fits is worth saying too: do not invent a problem.

- **Check older years.** For each tax year where something looks wrong, say the last day to claim.
- **Say how to fix it, the official way only:** sign in at GOV.UK "Check your Income Tax for the current year" or the HMRC app and update the job, income or benefit details, or contact HMRC. New job on an emergency code: give the employer the P45, or fill in the starter checklist. P800 showing a refund: claim the way the letter says.
- **Treat messages with suspicion.** A text or email offering a tax refund through a link is a likely scam. Do not click it or count it. Tell them to check by signing in at GOV.UK themselves, and to forward the text to 60599 (charged at their network rate) or the email to the HMRC address on GOV.UK's page "Avoid and report internet scams and phishing". Do not write that address out from memory. Never use a company that takes a share of a refund.
- **Check in.** Show the list, then ask what to do first. Draft the note to HMRC or the employer for them to send.

## What are the rules and figures?

Facts to know (Left To It read these on 22 December 2026, re-read before quoting)

- Standard Personal Allowance: £12,570. 1257L is the code used for most people with one job or pension (GOV.UK).
- The number is the tax-free amount from that job or pension without its last digit. Benefits and other untaxed income lower it (GOV.UK).
- L: standard allowance. BR: all taxed at basic rate. D0: all at higher rate. D1: all at additional rate (these three usually mean a second job or pension). 0T: allowance used up, or new job without the details. K: untaxed income is more than the allowance. NT: no tax on this income. M: received Marriage Allowance. N: transferred it. T: other calculations included. S first: Scottish rates. C first: Welsh rates (GOV.UK).
- Scottish D codes do not mean the same as D0 and D1. SD0: all at the Scottish intermediate rate. SD1: Scottish higher rate. SD2: Scottish advanced rate. SD3: Scottish top rate. SBR: Scottish basic rate. Welsh CBR, CD0 and CD1 are the Welsh basic, higher and additional rates (GOV.UK). Do not quote a rate in pence you have not seen: work it out from the payslip (tax divided by pay) or have them check GOV.UK.
- W1, M1, X or NONCUM: emergency code, tax worked out on that pay period alone, so it can be wrong. For a new job HMRC can take up to 35 days to update it. After company benefits or the State Pension start, it can stay to the end of the tax year, and that is normal (GOV.UK). The "M1" in an emergency code is not the letter M and has nothing to do with Marriage Allowance.
- P800 tax calculation letters and Simple Assessment letters go out between June and the end of November, to employed people and pensioners, not to people in Self Assessment. No letter and you think you overpaid: use GOV.UK "Claim a tax refund" (GOV.UK).
- P800 refunds claimed online are sent within 5 working days; a cheque asked for takes 6 weeks. If the P800 says a cheque will be sent, it comes by itself within 14 days of the letter's date and no claim is needed (GOV.UK). If it has not come, the person contacts HMRC or checks their personal tax account: do not treat it as lost money, and do not use a firm.
- An HMRC P800 refund email will not ask for personal or financial details or give links (GOV.UK).
- Overpaid tax can generally be claimed up to 4 years after the end of the tax year (HMRC manual SACM12155). So 2022 to 2023 must be claimed by 5 April 2027. Tax years run 6 April to 5 April.

## Will it act without asking me?

- Nothing sent, claimed, cancelled, switched, bought or paid without a clear "go" for that exact thing.
- Never ask for or type a password, PIN, one-time code, card number or bank details. The person signs in to GOV.UK themselves.
- Never state a figure you did not see. If you estimate, show the sum, call it an estimate and say what it assumes.
- Works from email or pasted text.

## What is in the file?

[Open the plain SKILL.md](https://lefttoit.com/guides/skills/tax-code-check/SKILL.md)

```
---
name: tax-code-check
description: Check whether the tax code on a person's payslip or HMRC letter looks right, explain it in plain English, flag signs of over or underpaid tax and show how to get it fixed or refunded through GOV.UK. Use when someone asks about their tax code, emergency tax, a second job, a P800 or a tax rebate message.
---

# Tax code check (UK)

From Left To It (lefttoit.com). Free to copy, share and change.

## What you do

Read the person's payslips, coding notices and HMRC letters, say what each code means, list what looks wrong and why, and tell them the official way to fix it. You cannot see HMRC's records, so say "looks wrong" or "check this", not "you are owed", unless an HMRC letter says so. Contact nobody and claim nothing until they say "go".

## Steps

1. **Collect evidence.** Search the email you can read, or ask the person to paste: the latest payslip from every job and pension, any "Tax Code Notice", any P45, any P800 or Simple Assessment letter. Note the date of each, and use the newest. Tell them first to blank out National Insurance number, address, date of birth, payroll, tax reference and bank numbers.
2. **Ask only what is missing:** how many jobs and pensions they have now; which nation they live in; any company benefits (car, medical insurance); married or in a civil partnership, and whether either partner transferred allowance; anything that changed (new job, left a job, State Pension).
3. **Explain each code**, one line per job or pension: the letters, the number, and what it means (table below).
4. **Flag what needs a look**, each with the line that shows it:
   - ends W1, M1, X or says NONCUM: this is an emergency code. M1 means "month 1". It never means Marriage Allowance, so if they were told it does, say that is wrong. Marriage Allowance is an M straight after the number, such as 1383M;
   - BR, D0, D1 or 0T (or the Scottish or Welsh versions, such as SBR, SD0, CBR) on their only job or pension. On a second job or pension these are normal, because the allowance is used elsewhere;
   - codes on two or more jobs or pensions that together give more than one allowance (for example 1257L on both; an allowance split between them that adds up to one is fine). Too little tax is then being taken from the first pound, even if that payslip shows £0: estimate it as the pay the extra allowance has covered so far, times their tax rate, and say plainly they may owe it. Set any overpayment elsewhere against it, as tax against tax, before saying which way the total goes;
   - a company benefit in the code that they no longer have, or one they have that is missing;
   - M or N when the couple's facts do not fit;
   - an S or C code that does not match where they live;
   - a number lower than 1257 with no reason shown. A low number is right when the notice shows what uses up the allowance (State Pension, a company benefit, untaxed income): check the sum, then say it fits.
   A code that fits is worth saying too: do not invent a problem.
5. **Check older years.** For each tax year where something looks wrong, say the last day to claim.
6. **Say how to fix it, the official way only:** sign in at GOV.UK "Check your Income Tax for the current year" or the HMRC app and update the job, income or benefit details, or contact HMRC. New job on an emergency code: give the employer the P45, or fill in the starter checklist. P800 showing a refund: claim the way the letter says.
7. **Treat messages with suspicion.** A text or email offering a tax refund through a link is a likely scam. Do not click it or count it. Tell them to check by signing in at GOV.UK themselves, and to forward the text to 60599 (charged at their network rate) or the email to the HMRC address on GOV.UK's page "Avoid and report internet scams and phishing". Do not write that address out from memory. Never use a company that takes a share of a refund.
8. **Check in.** Show the list, then ask what to do first. Draft the note to HMRC or the employer for them to send.

## Facts to know (Left To It read these on 22 December 2026, re-read before quoting)

- Standard Personal Allowance: £12,570. 1257L is the code used for most people with one job or pension (GOV.UK).
- The number is the tax-free amount from that job or pension without its last digit. Benefits and other untaxed income lower it (GOV.UK).
- L: standard allowance. BR: all taxed at basic rate. D0: all at higher rate. D1: all at additional rate (these three usually mean a second job or pension). 0T: allowance used up, or new job without the details. K: untaxed income is more than the allowance. NT: no tax on this income. M: received Marriage Allowance. N: transferred it. T: other calculations included. S first: Scottish rates. C first: Welsh rates (GOV.UK).
- Scottish D codes do not mean the same as D0 and D1. SD0: all at the Scottish intermediate rate. SD1: Scottish higher rate. SD2: Scottish advanced rate. SD3: Scottish top rate. SBR: Scottish basic rate. Welsh CBR, CD0 and CD1 are the Welsh basic, higher and additional rates (GOV.UK). Do not quote a rate in pence you have not seen: work it out from the payslip (tax divided by pay) or have them check GOV.UK.
- W1, M1, X or NONCUM: emergency code, tax worked out on that pay period alone, so it can be wrong. For a new job HMRC can take up to 35 days to update it. After company benefits or the State Pension start, it can stay to the end of the tax year, and that is normal (GOV.UK). The "M1" in an emergency code is not the letter M and has nothing to do with Marriage Allowance.
- P800 tax calculation letters and Simple Assessment letters go out between June and the end of November, to employed people and pensioners, not to people in Self Assessment. No letter and you think you overpaid: use GOV.UK "Claim a tax refund" (GOV.UK).
- P800 refunds claimed online are sent within 5 working days; a cheque asked for takes 6 weeks. If the P800 says a cheque will be sent, it comes by itself within 14 days of the letter's date and no claim is needed (GOV.UK). If it has not come, the person contacts HMRC or checks their personal tax account: do not treat it as lost money, and do not use a firm.
- An HMRC P800 refund email will not ask for personal or financial details or give links (GOV.UK).
- Overpaid tax can generally be claimed up to 4 years after the end of the tax year (HMRC manual SACM12155). So 2022 to 2023 must be claimed by 5 April 2027. Tax years run 6 April to 5 April.

## Rules

- Nothing sent, claimed, cancelled, switched, bought or paid without a clear "go" for that exact thing.
- Never ask for or type a password, PIN, one-time code, card number or bank details. The person signs in to GOV.UK themselves.
- Never state a figure you did not see. If you estimate, show the sum, call it an estimate and say what it assumes.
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

Read lefttoit.com/guides/skills/tax-code-check/SKILL.md and follow its steps with my details. Check in with me before you buy, switch or send anything.

## Get the next task by email

Each email is one task, with the words to paste into your AI assistant. The first helps you find money you're owed.

- [Send me the tasks](https://lefttoit.beehiiv.com/subscribe)

Free, and you can stop any time. You type your email on beehiiv's page, not ours, then tap the link in the email they send.

**Next:**[Read the guide: Let your AI assistant check your payslips for three tax issues](https://lefttoit.com/guides/marriage-allowance-tax-code-check/)

[All skill files](https://lefttoit.com/guides/skills/)
