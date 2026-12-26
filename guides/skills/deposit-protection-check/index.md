Source: https://lefttoit.com/guides/skills/deposit-protection-check/
Updated: 2026-12-26

# How do I get my rental deposit back?

Updated 26 Dec 2026

It checks the deposit was protected and drafts the claim or dispute.

Copy this file into your assistant

[Download](https://lefttoit.com/guides/skills/deposit-protection-check/deposit-protection-check.zip)

Paste it into a chat, then add your details. [Or add the download to Claude or Gemini](https://lefttoit.com/guides/skills/deposit-protection-check/#how).

Know someone who needs this?

Official source, read 26 December 2026: [GOV.UK: Tenancy deposit protection](https://www.gov.uk/tenancy-deposit-protection)

## What will my assistant do?

Work out whether the deposit had to be protected, whether it was done in time, and what the person can do now. Draft the letters. Send and claim nothing until they say "go".

- **Ask or find where the home is:** England, Wales, Scotland or Northern Ireland. The rules differ. Also: is the person a tenant, or a lodger living with the landlord? Check "Who is covered" below before counting any days. If the rules do not cover them, say so plainly, give no "times the deposit" figure, and go to step 5: the money is still theirs to ask for.
- **Find the dates** in their email or pasted text: the day the deposit was **paid** (not the move-in day), the day it was put in a scheme, the day they got the written scheme details, the day the tenancy ended, and any deductions proposed. Count the days and show the working.
- **Check the scheme.** If no certificate is found, say how to check: each scheme has a checker on its own website. England and Wales: Deposit Protection Service, mydeposits, Tenancy Deposit Scheme. Try every name on the tenancy. Not finding an email does not prove it is unprotected.
- **Say which of two things this is, or both.** (a) Getting the deposit back and disputing deductions. (b) A claim because it was not protected, or protected late. A deposit protected late was still not protected in time.
- **Getting it back.** Ask in writing. Ask for the undisputed part now. Ask for reasons and evidence for each deduction: normal wear and tear is not damage. Gather photos, the check-in and check-out reports and receipts. If it is in a scheme, use the scheme's free dispute service.
- **If it was not protected in time.** Give the figures below for their nation, say the court or tribunal decides, and draft a letter to the landlord first. Point to free advice (Citizens Advice, Shelter) before any court claim. Do not suggest a claims firm that takes a share.
- **Scams:** a message asking for bank details or a fee to "release" a deposit, from a web address that is not the scheme's, is likely a scam. Do not click it.
- **Check in.** Show the last dates, soonest first, and ask which letter to draft.

## What are the rules and figures?

Facts to know (read on 22 December 2026, re-read before quoting)

**Who is covered**

- England: private assured tenancies (most assured shorthold tenancies became assured tenancies on 1 May 2026). A lodger's deposit does not have to be protected. Not covered either: an assured tenancy (one that was never a shorthold) that began before 1 May 2026, a shorthold tenancy that began before 6 April 2007 and was never renewed, a protected tenancy, an "excluded occupier" or "occupier with basic protection". For a tenancy that began before 6 April 2012, the deadline differs: get advice. (Shelter England, tenancy deposit protection rules; Citizens Advice, check your landlord has protected your deposit)
- A deposit someone else paid for the tenant is still covered, and that person should get the written details too. (Citizens Advice; Housing Act 2004 section 213)
- Scotland: not needed where the landlord lives in the home with the tenant, is a relative (not a cousin), or gives the whole deposit back within 30 working days of the start. Other exemptions: read mygov.scot. (mygov.scot, tenant-deposits/protection)
- Northern Ireland: deposits paid on or after 1 April 2013; not students in university halls. (nidirect)

**England**

- The landlord must protect the deposit in a scheme, and give the written details, within 30 days of receiving it (the law counts "30 days beginning with the date on which it is received", so the day it is received is day 1: paid on 2 October, the last day is 31 October). Missing either one is a breach: a deposit protected in time with the details sent late still counts. Once you both agree the amount, it must be returned within 10 days. (GOV.UK, tenancy-deposit-protection; Housing Act 2004 sections 213 and 214)
- If the county court finds it was not protected as required, it must order a payment of at least the amount of the deposit and at most 3 times it (say both ends, in pounds), and it can also order the deposit itself repaid. This also applies after the tenancy has ended. GOV.UK gives the court fee as £387, claimable back if you win; you may get help with it on a low income or certain benefits. (GOV.UK, if-your-landlord-doesnt-protect-your-deposit; section 214, legislation.gov.uk)
- Scheme dispute service: usually within 3 months of moving out. (Citizens Advice)
- From 1 May 2026 the rules on possession orders and unprotected deposits changed (Renters' Rights Act 2025). If the landlord is asking the person to leave, send them for advice.
- Do not quote a last date for a court claim from this file: get advice early.

**Wales**

- Protect the deposit and give the details within 30 days of it being paid. (Renting Homes (Wales) Act 2016 section 45). If either was missed, the county court must order the landlord to pay at least the amount of the deposit and at most 3 times it; a former tenant can apply after the contract has ended (Schedule 5). Read Citizens Advice Wales before claiming.

**Scotland**

- Protect within 30 working days of the tenancy starting (not 30 days from payment: do not use the England count). Apply to the First-tier Tribunal during the tenancy or up to 3 months after it ends; there is no fee; it can order up to 3 times the deposit. (mygov.scot, tenant-deposits)

**Northern Ireland**

- Protect within 28 days of receipt; written tenancy information within 35 days. If missed, contact the council's Environmental Health Office, which can fine the landlord 3 times the deposit or prosecute (a court fine of up to £20,000). (nidirect)

## Will it act without asking me?

- Nothing is sent, claimed, cancelled, switched, bought or paid without a clear "go" for that exact thing. Never accept a deduction on the person's behalf.
- Never ask for or type a password, PIN, one-time code, card number or bank details.
- Never state a figure or date you did not see. Say "not found" instead.
- Work from email or pasted text. No firm that takes a cut. This is not legal advice: say so before a court or tribunal step.

## What is in the file?

[Open the plain SKILL.md](https://lefttoit.com/guides/skills/deposit-protection-check/SKILL.md)

```
---
name: deposit-protection-check
description: Check from emails or pasted text whether a UK tenant's deposit was protected in time, what they can do if it was not, and how to get it back or dispute deductions. Use when someone asks about a rental deposit, a landlord keeping money, or whether a deposit is in a scheme.
---

# Tenancy deposit check (UK)

From Left To It (lefttoit.com). Free to copy, share and change.

## What you do

Work out whether the deposit had to be protected, whether it was done in time, and what the person can do now. Draft the letters. Send and claim nothing until they say "go".

## Steps

1. **Ask or find where the home is:** England, Wales, Scotland or Northern Ireland. The rules differ. Also: is the person a tenant, or a lodger living with the landlord? Check "Who is covered" below before counting any days. If the rules do not cover them, say so plainly, give no "times the deposit" figure, and go to step 5: the money is still theirs to ask for.
2. **Find the dates** in their email or pasted text: the day the deposit was **paid** (not the move-in day), the day it was put in a scheme, the day they got the written scheme details, the day the tenancy ended, and any deductions proposed. Count the days and show the working.
3. **Check the scheme.** If no certificate is found, say how to check: each scheme has a checker on its own website. England and Wales: Deposit Protection Service, mydeposits, Tenancy Deposit Scheme. Try every name on the tenancy. Not finding an email does not prove it is unprotected.
4. **Say which of two things this is, or both.** (a) Getting the deposit back and disputing deductions. (b) A claim because it was not protected, or protected late. A deposit protected late was still not protected in time.
5. **Getting it back.** Ask in writing. Ask for the undisputed part now. Ask for reasons and evidence for each deduction: normal wear and tear is not damage. Gather photos, the check-in and check-out reports and receipts. If it is in a scheme, use the scheme's free dispute service.
6. **If it was not protected in time.** Give the figures below for their nation, say the court or tribunal decides, and draft a letter to the landlord first. Point to free advice (Citizens Advice, Shelter) before any court claim. Do not suggest a claims firm that takes a share.
7. **Scams:** a message asking for bank details or a fee to "release" a deposit, from a web address that is not the scheme's, is likely a scam. Do not click it.
8. **Check in.** Show the last dates, soonest first, and ask which letter to draft.

## Facts to know (read on 22 December 2026, re-read before quoting)

**Who is covered**
- England: private assured tenancies (most assured shorthold tenancies became assured tenancies on 1 May 2026). A lodger's deposit does not have to be protected. Not covered either: an assured tenancy (one that was never a shorthold) that began before 1 May 2026, a shorthold tenancy that began before 6 April 2007 and was never renewed, a protected tenancy, an "excluded occupier" or "occupier with basic protection". For a tenancy that began before 6 April 2012, the deadline differs: get advice. (Shelter England, tenancy deposit protection rules; Citizens Advice, check your landlord has protected your deposit)
- A deposit someone else paid for the tenant is still covered, and that person should get the written details too. (Citizens Advice; Housing Act 2004 section 213)
- Scotland: not needed where the landlord lives in the home with the tenant, is a relative (not a cousin), or gives the whole deposit back within 30 working days of the start. Other exemptions: read mygov.scot. (mygov.scot, tenant-deposits/protection)
- Northern Ireland: deposits paid on or after 1 April 2013; not students in university halls. (nidirect)

**England**
- The landlord must protect the deposit in a scheme, and give the written details, within 30 days of receiving it (the law counts "30 days beginning with the date on which it is received", so the day it is received is day 1: paid on 2 October, the last day is 31 October). Missing either one is a breach: a deposit protected in time with the details sent late still counts. Once you both agree the amount, it must be returned within 10 days. (GOV.UK, tenancy-deposit-protection; Housing Act 2004 sections 213 and 214)
- If the county court finds it was not protected as required, it must order a payment of at least the amount of the deposit and at most 3 times it (say both ends, in pounds), and it can also order the deposit itself repaid. This also applies after the tenancy has ended. GOV.UK gives the court fee as £387, claimable back if you win; you may get help with it on a low income or certain benefits. (GOV.UK, if-your-landlord-doesnt-protect-your-deposit; section 214, legislation.gov.uk)
- Scheme dispute service: usually within 3 months of moving out. (Citizens Advice)
- From 1 May 2026 the rules on possession orders and unprotected deposits changed (Renters' Rights Act 2025). If the landlord is asking the person to leave, send them for advice.
- Do not quote a last date for a court claim from this file: get advice early.

**Wales**
- Protect the deposit and give the details within 30 days of it being paid. (Renting Homes (Wales) Act 2016 section 45). If either was missed, the county court must order the landlord to pay at least the amount of the deposit and at most 3 times it; a former tenant can apply after the contract has ended (Schedule 5). Read Citizens Advice Wales before claiming.

**Scotland**
- Protect within 30 working days of the tenancy starting (not 30 days from payment: do not use the England count). Apply to the First-tier Tribunal during the tenancy or up to 3 months after it ends; there is no fee; it can order up to 3 times the deposit. (mygov.scot, tenant-deposits)

**Northern Ireland**
- Protect within 28 days of receipt; written tenancy information within 35 days. If missed, contact the council's Environmental Health Office, which can fine the landlord 3 times the deposit or prosecute (a court fine of up to £20,000). (nidirect)

## Rules

- Nothing is sent, claimed, cancelled, switched, bought or paid without a clear "go" for that exact thing. Never accept a deduction on the person's behalf.
- Never ask for or type a password, PIN, one-time code, card number or bank details.
- Never state a figure or date you did not see. Say "not found" instead.
- Work from email or pasted text. No firm that takes a cut. This is not legal advice: say so before a court or tribunal step.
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

Read lefttoit.com/guides/skills/deposit-protection-check/SKILL.md and follow its steps with my details. Check in with me before you buy, switch or send anything.

## Get the next task by email

Each email is one task, with the words to paste into your AI assistant. The first helps you find money you're owed.

- [Send me the tasks](https://lefttoit.beehiiv.com/subscribe)

Free, and you can stop any time. You type your email on beehiiv's page, not ours, then tap the link in the email they send.

**Next:**[All skill files](https://lefttoit.com/guides/skills/)
