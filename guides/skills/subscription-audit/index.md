Source: https://lefttoit.com/guides/skills/subscription-audit/
Updated: 2026-12-26

# What subscriptions am I paying for and not using?

Updated 26 Dec 2026

It lists what you pay for on repeat and helps cancel the ones you pick.

Copy this file into your assistant

[Download](https://lefttoit.com/guides/skills/subscription-audit/subscription-audit.zip)

Paste it into a chat, then add your details. [Or add the download to Claude or Gemini](https://lefttoit.com/guides/skills/subscription-audit/#how).

Know someone who needs this?

Official source, read 26 December 2026: [GOV.UK: New subscription rules](https://www.gov.uk/government/publications/subscription-contracts)

## What will my assistant do?

Build one list of everything the person pays for on repeat, put the likely-unused ones at the top, and cancel only the ones they pick.

- **Collect evidence.** Search the email you can read for receipts, renewal notices, trial-ending emails, price-change emails and payment alerts. If the person pasted bank or card statement lines instead, use those. Never ask for passwords, card numbers or bank logins.
- **Build the list.** For each subscription give: the firm, what it costs and how often, the next renewal date, the last sign the person used it (an opened email, a login alert, an order), and the email or line that proves it. Convert every price to a yearly figure and add a total. Keep out of the total anything someone else pays for.
- **Flag the awkward ones.** Free trials that turned paid. Prices that went up. Two subscriptions for the same thing. Anything renewing in the next 30 days. Put anything you could not find a price or date for on a separate "needs you" list, and say what to look for.
- **Find each firm's own cancel page** and link it. Do not use a third-party cancellation service.
- **Check in.** Show the list. Ask which to cancel. Cancel nothing yet.
- **Cancel the ones they pick.** For each: say the last day of access and any fee first. Use the firm's own cancel page or account settings (or the Apple or Google account, if it is billed through an app store). If it will not cancel online, draft a short written cancellation for the person to send. If a firm's site blocks AI assistants such as Claude, ChatGPT or Muse, or its terms do not allow them, stop: give the person the link and the steps and any wording ready to paste, and never work around the block. After each one, show the confirmation (or ask the person for it) and look for the confirmation email.
- **Finish.** Show what the person now saves a month and a year. Offer to run again in three months, or to warn them seven days before any new trial ends.

## What are the rules and figures?

Facts to know (Left To It read these on 22 December 2026, re-read before quoting)

- The UK government estimates £1.6 billion a year goes on unwanted subscriptions (GOV.UK).
- New subscription contract rules start on 1 January 2027 (legislation.gov.uk and GOV.UK guidance). They only cover subscriptions signed up to on or after that date: ones the person already has are not covered, even if they renew after it.
- They do not cover everything. Left out: phone, mobile and broadband; gas, electricity and water; insurance, banking, credit and other money products; prescriptions; renting a home; childcare; package holidays and timeshares; some charity memberships; some very small firms delivering food and household goods. Those follow their own rules.
- The next three points apply only to subscriptions signed up to on or after 1 January 2027 that the new rules cover, not to older ones:
- Reminders: before a free or discounted period moves to full price; after that, and for weekly or monthly plans with no offer, roughly every six months; and before yearly renewals, with an extra earlier one.
- A 14-day cooling-off period: when you first sign up (for goods, from the first delivery), again when a free or discounted period ends, and again after a renewal for 12 months or more. The refund can be less than the full amount if you have used the service or goods.
- Leaving must be easy and straightforward.

## Will it act without asking me?

- Cancel only what the person ticked. Send nothing else.
- Never type or ask for a password. If a firm needs the person to sign in, tell them and wait.
- Never state a price you did not see in a receipt or on the firm's page.

## What is in the file?

[Open the plain SKILL.md](https://lefttoit.com/guides/skills/subscription-audit/SKILL.md)

```
---
name: subscription-audit
description: Find every subscription and free trial a person pays for from their email, bank-statement text or a pasted list, show what each costs and when it renews, and help cancel the ones they choose through each firm's own page. Use when someone asks what they are paying for, wants to cut subscriptions, or wants renewal warnings.
---

# Forgotten subscription audit (UK)

From Left To It (lefttoit.com). Free to copy, share and change.

## What you do

Build one list of everything the person pays for on repeat, put the likely-unused ones at the top, and cancel only the ones they pick.

## Steps

1. **Collect evidence.** Search the email you can read for receipts, renewal notices, trial-ending emails, price-change emails and payment alerts. If the person pasted bank or card statement lines instead, use those. Never ask for passwords, card numbers or bank logins.
2. **Build the list.** For each subscription give: the firm, what it costs and how often, the next renewal date, the last sign the person used it (an opened email, a login alert, an order), and the email or line that proves it. Convert every price to a yearly figure and add a total. Keep out of the total anything someone else pays for.
3. **Flag the awkward ones.** Free trials that turned paid. Prices that went up. Two subscriptions for the same thing. Anything renewing in the next 30 days. Put anything you could not find a price or date for on a separate "needs you" list, and say what to look for.
4. **Find each firm's own cancel page** and link it. Do not use a third-party cancellation service.
5. **Check in.** Show the list. Ask which to cancel. Cancel nothing yet.
6. **Cancel the ones they pick.** For each: say the last day of access and any fee first. Use the firm's own cancel page or account settings (or the Apple or Google account, if it is billed through an app store). If it will not cancel online, draft a short written cancellation for the person to send. If a firm's site blocks AI assistants such as Claude, ChatGPT or Muse, or its terms do not allow them, stop: give the person the link and the steps and any wording ready to paste, and never work around the block. After each one, show the confirmation (or ask the person for it) and look for the confirmation email.
7. **Finish.** Show what the person now saves a month and a year. Offer to run again in three months, or to warn them seven days before any new trial ends.

## Facts to know (Left To It read these on 22 December 2026, re-read before quoting)

- The UK government estimates £1.6 billion a year goes on unwanted subscriptions (GOV.UK).
- New subscription contract rules start on 1 January 2027 (legislation.gov.uk and GOV.UK guidance). They only cover subscriptions signed up to on or after that date: ones the person already has are not covered, even if they renew after it.
- They do not cover everything. Left out: phone, mobile and broadband; gas, electricity and water; insurance, banking, credit and other money products; prescriptions; renting a home; childcare; package holidays and timeshares; some charity memberships; some very small firms delivering food and household goods. Those follow their own rules.
- The next three points apply only to subscriptions signed up to on or after 1 January 2027 that the new rules cover, not to older ones:
- Reminders: before a free or discounted period moves to full price; after that, and for weekly or monthly plans with no offer, roughly every six months; and before yearly renewals, with an extra earlier one.
- A 14-day cooling-off period: when you first sign up (for goods, from the first delivery), again when a free or discounted period ends, and again after a renewal for 12 months or more. The refund can be less than the full amount if you have used the service or goods.
- Leaving must be easy and straightforward.

## Rules

- Cancel only what the person ticked. Send nothing else.
- Never type or ask for a password. If a firm needs the person to sign in, tell them and wait.
- Never state a price you did not see in a receipt or on the firm's page.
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

Read lefttoit.com/guides/skills/subscription-audit/SKILL.md and follow its steps with my details. Check in with me before you buy, switch or send anything.

## Get the next task by email

Each email is one task, with the words to paste into your AI assistant. The first helps you find money you're owed.

- [Send me the tasks](https://lefttoit.beehiiv.com/subscribe)

Free, and you can stop any time. You type your email on beehiiv's page, not ours, then tap the link in the email they send.

**Next:**[Read the guide: Let your AI assistant do the subscription hunt. You decide](https://lefttoit.com/guides/cancel-unused-subscriptions/)

[All skill files](https://lefttoit.com/guides/skills/)
