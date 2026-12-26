Source: https://lefttoit.com/guides/skills/making-tax-digital-ready/
Updated: 2026-12-26

# Do I have to do Making Tax Digital?

Updated 26 Dec 2026

It checks your income against the limits and says from when.

Copy this file into your assistant

[Download](https://lefttoit.com/guides/skills/making-tax-digital-ready/making-tax-digital-ready.zip)

Paste it into a chat, then add your details. [Or add the download to Claude or Gemini](https://lefttoit.com/guides/skills/making-tax-digital-ready/#how).

Know someone who needs this?

Official source, read 26 December 2026: [GOV.UK: Check if Making Tax Digital applies](https://www.gov.uk/guidance/find-out-if-and-when-you-need-to-use-making-tax-digital-for-income-tax)

## What will my assistant do?

Add up the income that counts, say whether and when Making Tax Digital applies, and give a short set-up list and dates. HMRC rules, UK-wide. You sign up for nothing, buy nothing and send nothing.

- **Find the figures** in their tax returns, sales records and rent statements, or ask them to paste them. You need, per tax year (6 April to 5 April): self-employment turnover **before expenses**, and rent received **before expenses**. Ask: sole trader, landlord, both, or a partner; any jointly owned property; anything that has stopped; registered for Self Assessment; when they last filed.
- **Count only qualifying income.** Add self-employment and property turnover together (their share of jointly owned property). Leave out wages, pensions, dividends, savings interest and a partner's share of partnership profit. Show the sum, listing what was left out and why. Profit is not the test.
- **Apply the thresholds** (Facts) year by year and give the first April that applies. If the deciding year is not finished or not filed, say so and what would tip it. Only part of a year: scale it up to a full year (HMRC does this for sole traders if it has the information; landlords must do it for rent themselves).
- **Check exemptions,** automatic and applied for. Do not tell someone they are exempt unless the Facts fit; digital exclusion needs an application.
- **If it applies, give the list in order:** register for Self Assessment if not; file the current return (it is still needed); choose software using GOV.UK's software finder (spreadsheets can stay, with "bridging" software; free products exist, with limits); check the accounting period; sign up before 6 April of the start year; connect the software to HMRC; keep digital records from the start date; send four updates a year.
- **If it does not apply,** say so, say which later year to re-check, and do not push software.
- **Screen messages.** Sales emails saying everyone must buy software now are adverts, not HMRC. A link asking for a login or payment is a likely scam.
- **Check in.** Offer to set reminders or lay out a simple record sheet. Nothing more without a "go".

## What are the rules and figures?

Facts to know (Left To It read these on GOV.UK on 22 December 2026; re-read before quoting)

**Who and when:** sole traders and landlords registered for Self Assessment with qualifying income:

- over £50,000 in 2024 to 2025: from 6 April 2026 (should already be on it; sign up now unless HMRC has already signed them up, which it began doing in September 2026);
- over £30,000 in 2025 to 2026: from 6 April 2027;
- over £20,000 in 2026 to 2027: from 6 April 2028.

Partnerships do not need to yet. HMRC may write, but it is up to the person to check.

**Qualifying income:** total self-employment and property income before expenses, including foreign property for UK residents. A source that has since stopped still counts if another continues; if all stopped before 6 April 2026, it does not apply (tell HMRC). Below the threshold for 3 years in a row, they may opt out.

**Exemptions include:** qualifying income £20,000 or less; no National Insurance number before the tax year starts; partnerships, trusts, personal representatives; those with a power of attorney or deputy acting because they cannot; people getting qualifying care relief, such as foster carers; Blind Person's Allowance declared on the 2024 to 2025 return; Married Couple's Allowance, ministers of religion, Lloyd's members. For 2026 to 2027 only (from 6 April 2027 the normal thresholds apply to them): the 2024 to 2025 return claimed averaging relief, or had the trusts and estates page (SA107) or residence page (SA109); someone who only expects these in 2025 to 2026 or 2026 to 2027 must apply. Digitally excluded (age, health, disability, religion, no internet access) means applying to HMRC; cost, extra time, being new to software or having filed on paper are not accepted on their own.

**Signing up:** needs Self Assessment registration and a return submitted in the last 2 years. Uses the same sign-in as Self Assessment and may ask for passport or driving licence checks in an app. Software has to be reconnected every 18 months.

**Updates and dates:** quarterly updates are summaries, not tax returns, due **7 August, 7 November, 7 February and 7 May**. The tax return and payment are still due 31 January after the tax year. If their accounts run 1 April to 31 March: keep digital records from 1 April and choose "calendar update periods" before the first update; it cannot be changed after.

**For someone starting 6 April 2027:** first update due 7 August 2027. The 2025 to 2026 return is due 31 January 2027 and the 2026 to 2027 return 31 January 2028, both the old way. The first return through the software is 2027 to 2028, due 31 January 2029.

**Penalties:** starting April 2026 or 2027, no penalty points for late quarterly updates in the first tax year; updates must still be sent before the return, and late returns and late tax are still penalised. Later, 4 points means a £200 penalty.

## Will it act without asking me?

- This is not tax advice. For anything unclear, point to GOV.UK, HMRC or an accountant.
- Never sign up, apply, file, buy, subscribe or pay without a clear "go" for that exact thing.
- Never ask for or type a password or card number.
- Tell them not to paste National Insurance numbers, tax references, bank account numbers, tenants' names or health details. Totals and dates are enough; tenant names can be replaced with "tenant 1".
- Never state a figure you did not see. Say "missing" instead of estimating.
- No affiliate or referral links and no recommending one paid product.
- Works from email or pasted text.

## What is in the file?

[Open the plain SKILL.md](https://lefttoit.com/guides/skills/making-tax-digital-ready/SKILL.md)

```
---
name: making-tax-digital-ready
description: Work out whether a UK sole trader or landlord has to use Making Tax Digital for Income Tax, from which April, and list what to set up and the quarterly dates. Use when someone asks about Making Tax Digital, quarterly updates to HMRC, or whether their self-employment or rent means new software.
---

# Making Tax Digital ready (UK)

From Left To It (lefttoit.com). Free to copy, share and change. This is not tax advice.

## What you do

Add up the income that counts, say whether and when Making Tax Digital applies, and give a short set-up list and dates. HMRC rules, UK-wide. You sign up for nothing, buy nothing and send nothing.

## Steps

1. **Find the figures** in their tax returns, sales records and rent statements, or ask them to paste them. You need, per tax year (6 April to 5 April): self-employment turnover **before expenses**, and rent received **before expenses**. Ask: sole trader, landlord, both, or a partner; any jointly owned property; anything that has stopped; registered for Self Assessment; when they last filed.
2. **Count only qualifying income.** Add self-employment and property turnover together (their share of jointly owned property). Leave out wages, pensions, dividends, savings interest and a partner's share of partnership profit. Show the sum, listing what was left out and why. Profit is not the test.
3. **Apply the thresholds** (Facts) year by year and give the first April that applies. If the deciding year is not finished or not filed, say so and what would tip it. Only part of a year: scale it up to a full year (HMRC does this for sole traders if it has the information; landlords must do it for rent themselves).
4. **Check exemptions,** automatic and applied for. Do not tell someone they are exempt unless the Facts fit; digital exclusion needs an application.
5. **If it applies, give the list in order:** register for Self Assessment if not; file the current return (it is still needed); choose software using GOV.UK's software finder (spreadsheets can stay, with "bridging" software; free products exist, with limits); check the accounting period; sign up before 6 April of the start year; connect the software to HMRC; keep digital records from the start date; send four updates a year.
6. **If it does not apply,** say so, say which later year to re-check, and do not push software.
7. **Screen messages.** Sales emails saying everyone must buy software now are adverts, not HMRC. A link asking for a login or payment is a likely scam.
8. **Check in.** Offer to set reminders or lay out a simple record sheet. Nothing more without a "go".

## Facts to know (Left To It read these on GOV.UK on 22 December 2026; re-read before quoting)

**Who and when:** sole traders and landlords registered for Self Assessment with qualifying income:
- over £50,000 in 2024 to 2025: from 6 April 2026 (should already be on it; sign up now unless HMRC has already signed them up, which it began doing in September 2026);
- over £30,000 in 2025 to 2026: from 6 April 2027;
- over £20,000 in 2026 to 2027: from 6 April 2028.
Partnerships do not need to yet. HMRC may write, but it is up to the person to check.

**Qualifying income:** total self-employment and property income before expenses, including foreign property for UK residents. A source that has since stopped still counts if another continues; if all stopped before 6 April 2026, it does not apply (tell HMRC). Below the threshold for 3 years in a row, they may opt out.

**Exemptions include:** qualifying income £20,000 or less; no National Insurance number before the tax year starts; partnerships, trusts, personal representatives; those with a power of attorney or deputy acting because they cannot; people getting qualifying care relief, such as foster carers; Blind Person's Allowance declared on the 2024 to 2025 return; Married Couple's Allowance, ministers of religion, Lloyd's members. For 2026 to 2027 only (from 6 April 2027 the normal thresholds apply to them): the 2024 to 2025 return claimed averaging relief, or had the trusts and estates page (SA107) or residence page (SA109); someone who only expects these in 2025 to 2026 or 2026 to 2027 must apply. Digitally excluded (age, health, disability, religion, no internet access) means applying to HMRC; cost, extra time, being new to software or having filed on paper are not accepted on their own.

**Signing up:** needs Self Assessment registration and a return submitted in the last 2 years. Uses the same sign-in as Self Assessment and may ask for passport or driving licence checks in an app. Software has to be reconnected every 18 months.

**Updates and dates:** quarterly updates are summaries, not tax returns, due **7 August, 7 November, 7 February and 7 May**. The tax return and payment are still due 31 January after the tax year. If their accounts run 1 April to 31 March: keep digital records from 1 April and choose "calendar update periods" before the first update; it cannot be changed after.

**For someone starting 6 April 2027:** first update due 7 August 2027. The 2025 to 2026 return is due 31 January 2027 and the 2026 to 2027 return 31 January 2028, both the old way. The first return through the software is 2027 to 2028, due 31 January 2029.

**Penalties:** starting April 2026 or 2027, no penalty points for late quarterly updates in the first tax year; updates must still be sent before the return, and late returns and late tax are still penalised. Later, 4 points means a £200 penalty.

## Rules

- This is not tax advice. For anything unclear, point to GOV.UK, HMRC or an accountant.
- Never sign up, apply, file, buy, subscribe or pay without a clear "go" for that exact thing.
- Never ask for or type a password or card number.
- Tell them not to paste National Insurance numbers, tax references, bank account numbers, tenants' names or health details. Totals and dates are enough; tenant names can be replaced with "tenant 1".
- Never state a figure you did not see. Say "missing" instead of estimating.
- No affiliate or referral links and no recommending one paid product.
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

Read lefttoit.com/guides/skills/making-tax-digital-ready/SKILL.md and follow its steps with my details. Check in with me before you buy, switch or send anything.

## Get the next task by email

Each email is one task, with the words to paste into your AI assistant. The first helps you find money you're owed.

- [Send me the tasks](https://lefttoit.beehiiv.com/subscribe)

Free, and you can stop any time. You type your email on beehiiv's page, not ours, then tap the link in the email they send.

**Next:**[All skill files](https://lefttoit.com/guides/skills/)
