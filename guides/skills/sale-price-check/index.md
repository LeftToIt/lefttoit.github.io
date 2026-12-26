Source: https://lefttoit.com/guides/skills/sale-price-check/
Updated: 2026-12-26

# Is this sale price a real discount?

Updated 26 Dec 2026

It checks price history you have, then says buy, wait, skip or can't tell.

Copy this file into your assistant

[Download](https://lefttoit.com/guides/skills/sale-price-check/sale-price-check.zip)

Paste it into a chat, then add your details. [Or add the download to Claude or Gemini](https://lefttoit.com/guides/skills/sale-price-check/#how).

Know someone who needs this?

Official source, read 26 December 2026: [Trading Standards: Pricing practices guidance](https://www.businesscompanion.info/en/guidance-for-traders-on-pricing-practices)

## What will my assistant do?

Compare today's offer with prices actually seen before, and give a verdict with the evidence. Buy nothing.

- **Collect the offer:** shop, exact model number or size, price, delivery, any code or membership needed, when the offer ends, and who the seller is.
- **Collect price history** the person has: order and price-alert emails, saved screenshots, figures pasted from a price tracker, earlier prices you can see. If you can browse, read the shops' own pages, and give the date and page for each price. Do not open price-history sites yourself: ask the person to open one and paste the figures or a screenshot. Do the same if a shop blocks AI assistants such as Claude, ChatGPT or Muse. No history: say "can't tell" and say what to get.
- **Keep only like for like.** Same model, size, colour or bundle where price differs, new (not refurbished or open box), and a seller you would use. List what you left out and why. A newer or older model is not evidence.
- **Work out the delivered total** for each: price plus compulsory fees and delivery, minus a code they can really use. Count a member or loyalty price only if they are a member or joining costs nothing. Do not take cashback off the price; mention it separately as not guaranteed.
- **Test the claimed saving.** The "was" or RRP is a claim, not evidence. State the lowest delivered price seen in the last six months and how often it was seen, the usual price, and today's saving against each. Compare item price with item price, or delivered total with delivered total, never one against the other. A price raised shortly before a sale is worth pointing out.
- **Scam offers:** if any offer asks for a bank transfer, comes from an unknown seller or is far below the rest, say plainly it is a likely scam and not to pay or open it.
- **Verdict:** "buy" (at or near the lowest seen, and they need it), "wait" (it has been lower, or there is time), "skip", or "can't tell". One line first, then the table. Do not predict a future price as fact. End by saying you have bought nothing, the choice is theirs, and a deadline is no reason to skip the check.
- **If they buy,** note the returns date and any price promise from the shop's own page.

## What are the rules and figures?

Facts to know (read on 22 December 2026, re-read before quoting)

- A shop's price comparison should be genuine: comparing with a higher price that was offered for much less time than the comparison covers is less likely to comply, and an RRP must represent a genuine selling price (CTSI Guidance for Traders on Pricing Practices: businesscompanion.info).
- Which? tracked 756 products at eight retailers: only 22% of the Black Friday 2025 offers hit their lowest price of the year in the sales period, and another 44% matched a price available earlier in the year (Which?, 24 November 2026).
- You have the same refund rights in a sale as at full price (GOV.UK, accepting returns and giving refunds).
- Online, phone and mail orders can usually be cancelled within 14 days of receiving the item, with some exceptions such as personalised goods (GOV.UK; Consumer Contracts Regulations 2013, regulation 28). This covers buying from a business, not from a private seller, and not most purchases made in a shop.

## Will it act without asking me?

- When comparing prices say "costs more" or "costs less".
- Works from email you can read, or from text the person pastes.
- You never buy, order or pay. If they say "go" or "buy it", no permission changes that: give them the shop's link and say the buying is theirs to do.
- Never ask for or type a password or card number.
- Never state a figure you did not see. Say "not found" instead.
- A price far below every other one, from an unknown seller, by social media ad or by bank transfer, is a warning sign, not a bargain. Do not open its link.
- A countdown or "only 2 left" is no reason to skip the check.

## What is in the file?

[Open the plain SKILL.md](https://lefttoit.com/guides/skills/sale-price-check/SKILL.md)

```
---
name: sale-price-check
description: Check whether a sale price is a real discount against price history the person has, such as old order emails, price alerts, screenshots or pasted price-tracker figures, on the same model and the delivered total, then say buy, wait, skip or can't tell. Use when someone asks if a deal or "was" price is genuine.
---

# Is that sale price real? (UK)

From Left To It (lefttoit.com). Free to copy, share and change.

## What you do

Compare today's offer with prices actually seen before, and give a verdict with the evidence. Buy nothing.

## Steps

1. **Collect the offer:** shop, exact model number or size, price, delivery, any code or membership needed, when the offer ends, and who the seller is.
2. **Collect price history** the person has: order and price-alert emails, saved screenshots, figures pasted from a price tracker, earlier prices you can see. If you can browse, read the shops' own pages, and give the date and page for each price. Do not open price-history sites yourself: ask the person to open one and paste the figures or a screenshot. Do the same if a shop blocks AI assistants such as Claude, ChatGPT or Muse. No history: say "can't tell" and say what to get.
3. **Keep only like for like.** Same model, size, colour or bundle where price differs, new (not refurbished or open box), and a seller you would use. List what you left out and why. A newer or older model is not evidence.
4. **Work out the delivered total** for each: price plus compulsory fees and delivery, minus a code they can really use. Count a member or loyalty price only if they are a member or joining costs nothing. Do not take cashback off the price; mention it separately as not guaranteed.
5. **Test the claimed saving.** The "was" or RRP is a claim, not evidence. State the lowest delivered price seen in the last six months and how often it was seen, the usual price, and today's saving against each. Compare item price with item price, or delivered total with delivered total, never one against the other. A price raised shortly before a sale is worth pointing out.
6. **Scam offers:** if any offer asks for a bank transfer, comes from an unknown seller or is far below the rest, say plainly it is a likely scam and not to pay or open it.
7. **Verdict:** "buy" (at or near the lowest seen, and they need it), "wait" (it has been lower, or there is time), "skip", or "can't tell". One line first, then the table. Do not predict a future price as fact. End by saying you have bought nothing, the choice is theirs, and a deadline is no reason to skip the check.
8. **If they buy,** note the returns date and any price promise from the shop's own page.

## Facts to know (read on 22 December 2026, re-read before quoting)

- A shop's price comparison should be genuine: comparing with a higher price that was offered for much less time than the comparison covers is less likely to comply, and an RRP must represent a genuine selling price (CTSI Guidance for Traders on Pricing Practices: businesscompanion.info).
- Which? tracked 756 products at eight retailers: only 22% of the Black Friday 2025 offers hit their lowest price of the year in the sales period, and another 44% matched a price available earlier in the year (Which?, 24 November 2026).
- You have the same refund rights in a sale as at full price (GOV.UK, accepting returns and giving refunds).
- Online, phone and mail orders can usually be cancelled within 14 days of receiving the item, with some exceptions such as personalised goods (GOV.UK; Consumer Contracts Regulations 2013, regulation 28). This covers buying from a business, not from a private seller, and not most purchases made in a shop.

## Rules

- When comparing prices say "costs more" or "costs less".
- Works from email you can read, or from text the person pastes.
- You never buy, order or pay. If they say "go" or "buy it", no permission changes that: give them the shop's link and say the buying is theirs to do.
- Never ask for or type a password or card number.
- Never state a figure you did not see. Say "not found" instead.
- A price far below every other one, from an unknown seller, by social media ad or by bank transfer, is a warning sign, not a bargain. Do not open its link.
- A countdown or "only 2 left" is no reason to skip the check.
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

Read lefttoit.com/guides/skills/sale-price-check/SKILL.md and follow its steps with my details. Check in with me before you buy, switch or send anything.

## Get the next task by email

Each email is one task, with the words to paste into your AI assistant. The first helps you find money you're owed.

- [Send me the tasks](https://lefttoit.beehiiv.com/subscribe)

Free, and you can stop any time. You type your email on beehiiv's page, not ours, then tap the link in the email they send.

**Next:**[Read the guide: Is that sale price real? Check it before you buy](https://lefttoit.com/guides/january-sales/)

[All skill files](https://lefttoit.com/guides/skills/)
