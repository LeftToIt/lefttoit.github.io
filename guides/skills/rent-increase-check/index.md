Source: https://lefttoit.com/guides/skills/rent-increase-check/
Updated: 2026-12-28

# Is my rent increase allowed?

Updated 28 Dec 2026

It checks the notice, the dates and how to challenge it.

Copy this file into your assistant

[Download](https://lefttoit.com/guides/skills/rent-increase-check/rent-increase-check.zip)

Paste it into a chat, then add your details. [Or add the download to Claude or Gemini](https://lefttoit.com/guides/skills/rent-increase-check/#how).

Know someone who needs this?

Official source, read 26 December 2026: [GOV.UK: Challenge a rent increase (England)](https://www.gov.uk/guidance/apply-for-an-open-market-rent-determination)

## What will my assistant do?

Read the notice, test it against the rules for the person's nation, give the deadline first, and draft what they choose. General information, not legal advice. Send or apply nothing until they say "go".

- **Gather:** the notice (photo or text), the day they got it, nation, private or council or housing association landlord, tenancy type, start date of the tenancy, date the last increase took effect, current rent, proposed rent and start date. Ask only for what you cannot see. Lodgers living with the landlord and social tenants have different rules: say so and stop quoting private tenancy rules.
- **Lead with the deadline.** Show the date and days left. If it has passed, say so plainly and point to free advice.
- **Test each rule** for that nation, one line each: met, not met, or cannot tell. Do the date sums in full.
- **Say what a challenge can and cannot do** there, including any risk the rent is set higher, and the fee. Where it can go up, write "It can set the rent lower, the same or higher" and add nothing about which is more likely.
- **Compare rents** only from similar listings the person can show or you can open. Never invent a market rent.
- **Offer drafts:** a negotiation message, a note saying why the notice looks invalid, or a list of what to put on the tribunal or rent officer form. Say that messaging the landlord does not stop the deadline, and that paying the new rent may be taken as accepting it: get advice first.
- **Check in.** Ask which they want. Point to Citizens Advice or Shelter.

## What are the rules and figures?

Facts to know (Left To It read these on 22 December 2026, re-read before quoting)

**England, private assured (periodic) tenancy**

- No increase in the first year of the tenancy. Only once a year: at least a year after the last one took effect. The landlord must use Form 4A with at least 2 months' notice, and the new rent must start on the first day of a rent period (Housing Act 1988, section 13). A rent review clause cannot raise rent from 1 May 2026 (GOV.UK, assured periodic tenancies: a guide for tenants).
- Notices given before 1 May 2026 keep the old rules (same page; 1 month's notice for monthly or weekly rent, Shelter England).
- To challenge, apply to the First-tier Tribunal **before the start date of the new rent** in the notice. Fee £47; none if the notice is dated before 1 May 2026 or for social housing; help with fees may be available on a low income. The tribunal's rent may be lower than or the same as the proposed rent. If it finds the notice invalid it sets no rent and the new rent need not be paid (GOV.UK, apply for an open market rent determination). It usually starts from the date in the notice, or from the next payment date after a later decision.
- A wrong start date or too little notice makes a notice invalid (Shelter England).

**Scotland, private residential tenancy**

- Once in 12 months, at least 3 months' written notice, on the official rent increase notice, signed and dated. Wrong form: not valid. Short notice: the new rent waits until 3 months have passed. No cap (mygov.scot).
- To challenge, Rent Service Scotland must **receive** the application **within 21 days of getting the notice**, and the tenant returns Part 3 of the notice saying they do not accept it. The rent officer can set it **higher or lower** than proposed (mygov.scot). Older tenancy types differ: check.

**Wales, private occupation contract** (Citizens Advice Wales)

- Periodic contract: once a year with at least 2 months' notice. Fixed term: no rise during it unless agreed.
- "Converted" contracts (the same home rented since before 1 December 2022): a free challenge to the Rent Assessment Committee of the Residential Property Tribunal Wales, on form RAC4 (not the First-tier Tribunal, which is England's). The application must **arrive before the date the new rent starts** on the section 123 notice, on a weekday. It goes by post or by hand, not online, so allow for Christmas and weekend post. The tribunal can set the rent **higher** than the landlord asked, though that is unlikely.
- Contracts started on or after 1 December 2022: no tribunal challenge. Negotiate. If the notice looks invalid, get advice about court before paying any of the increase. Keep paying the current rent.

**Northern Ireland, private tenancy** (nidirect)

- From 1 April 2025 no increase within 12 months of the tenancy being granted or of the last increase, and 3 months' written notice (email or text counts). Rent-officer controlled tenancies are different.

## Will it act without asking me?

- Nothing sent, claimed, cancelled, switched, bought or paid without a clear "go" for that exact thing.
- Never ask for or type a password or card number.
- Never state a figure, date or rule you did not see. Never apply one nation's rule to another.
- Never advise withholding rent. Say to keep paying what is due now.
- Ask the person not to paste bank statements, account numbers, benefit reference numbers or health details. A hardship note needs money details: they give those only on the official form.
- Free help only. No firm that takes a cut.
- Works from email, a photo or pasted text.

## What is in the file?

[Open the plain SKILL.md](https://lefttoit.com/guides/skills/rent-increase-check/SKILL.md)

```
---
name: rent-increase-check
description: Check whether a rent increase notice for a rented home follows the rules in England, Scotland, Wales or Northern Ireland, find the last day to challenge it, and draft a reply or negotiation. Use when a landlord says the rent is going up or someone asks if a rent rise is allowed.
---

# Rent increase check (UK)

From Left To It (lefttoit.com). Free to copy, share and change.

## What you do

Read the notice, test it against the rules for the person's nation, give the deadline first, and draft what they choose. General information, not legal advice. Send or apply nothing until they say "go".

## Steps

1. **Gather:** the notice (photo or text), the day they got it, nation, private or council or housing association landlord, tenancy type, start date of the tenancy, date the last increase took effect, current rent, proposed rent and start date. Ask only for what you cannot see. Lodgers living with the landlord and social tenants have different rules: say so and stop quoting private tenancy rules.
2. **Lead with the deadline.** Show the date and days left. If it has passed, say so plainly and point to free advice.
3. **Test each rule** for that nation, one line each: met, not met, or cannot tell. Do the date sums in full.
4. **Say what a challenge can and cannot do** there, including any risk the rent is set higher, and the fee. Where it can go up, write "It can set the rent lower, the same or higher" and add nothing about which is more likely.
5. **Compare rents** only from similar listings the person can show or you can open. Never invent a market rent.
6. **Offer drafts:** a negotiation message, a note saying why the notice looks invalid, or a list of what to put on the tribunal or rent officer form. Say that messaging the landlord does not stop the deadline, and that paying the new rent may be taken as accepting it: get advice first.
7. **Check in.** Ask which they want. Point to Citizens Advice or Shelter.

## Facts to know (Left To It read these on 22 December 2026, re-read before quoting)

**England, private assured (periodic) tenancy**
- No increase in the first year of the tenancy. Only once a year: at least a year after the last one took effect. The landlord must use Form 4A with at least 2 months' notice, and the new rent must start on the first day of a rent period (Housing Act 1988, section 13). A rent review clause cannot raise rent from 1 May 2026 (GOV.UK, assured periodic tenancies: a guide for tenants).
- Notices given before 1 May 2026 keep the old rules (same page; 1 month's notice for monthly or weekly rent, Shelter England).
- To challenge, apply to the First-tier Tribunal **before the start date of the new rent** in the notice. Fee £47; none if the notice is dated before 1 May 2026 or for social housing; help with fees may be available on a low income. The tribunal's rent may be lower than or the same as the proposed rent. If it finds the notice invalid it sets no rent and the new rent need not be paid (GOV.UK, apply for an open market rent determination). It usually starts from the date in the notice, or from the next payment date after a later decision.
- A wrong start date or too little notice makes a notice invalid (Shelter England).

**Scotland, private residential tenancy**
- Once in 12 months, at least 3 months' written notice, on the official rent increase notice, signed and dated. Wrong form: not valid. Short notice: the new rent waits until 3 months have passed. No cap (mygov.scot).
- To challenge, Rent Service Scotland must **receive** the application **within 21 days of getting the notice**, and the tenant returns Part 3 of the notice saying they do not accept it. The rent officer can set it **higher or lower** than proposed (mygov.scot). Older tenancy types differ: check.

**Wales, private occupation contract** (Citizens Advice Wales)
- Periodic contract: once a year with at least 2 months' notice. Fixed term: no rise during it unless agreed.
- "Converted" contracts (the same home rented since before 1 December 2022): a free challenge to the Rent Assessment Committee of the Residential Property Tribunal Wales, on form RAC4 (not the First-tier Tribunal, which is England's). The application must **arrive before the date the new rent starts** on the section 123 notice, on a weekday. It goes by post or by hand, not online, so allow for Christmas and weekend post. The tribunal can set the rent **higher** than the landlord asked, though that is unlikely.
- Contracts started on or after 1 December 2022: no tribunal challenge. Negotiate. If the notice looks invalid, get advice about court before paying any of the increase. Keep paying the current rent.

**Northern Ireland, private tenancy** (nidirect)
- From 1 April 2025 no increase within 12 months of the tenancy being granted or of the last increase, and 3 months' written notice (email or text counts). Rent-officer controlled tenancies are different.

## Rules

- Nothing sent, claimed, cancelled, switched, bought or paid without a clear "go" for that exact thing.
- Never ask for or type a password or card number.
- Never state a figure, date or rule you did not see. Never apply one nation's rule to another.
- Never advise withholding rent. Say to keep paying what is due now.
- Ask the person not to paste bank statements, account numbers, benefit reference numbers or health details. A hardship note needs money details: they give those only on the official form.
- Free help only. No firm that takes a cut.
- Works from email, a photo or pasted text.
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

Read lefttoit.com/guides/skills/rent-increase-check/SKILL.md and follow its steps with my details. Check in with me before you buy, switch or send anything.

## Get the next task by email

Each email is one task, with the words to paste into your AI assistant. The first helps you find money you're owed.

- [Send me the tasks](https://lefttoit.beehiiv.com/subscribe)

Free, and you can stop any time. You type your email on beehiiv's page, not ours, then tap the link in the email they send.

**Next:**[All skill files](https://lefttoit.com/guides/skills/)
