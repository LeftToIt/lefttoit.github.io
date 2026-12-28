Source: https://lefttoit.com/guides/skills/returns-window-check/
Updated: 2026-12-28

# What can I still return, and by when?

Updated 28 Dec 2026

It lists recent buys with last return dates and drafts the message.

Copy this file into your assistant

[Download](https://lefttoit.com/guides/skills/returns-window-check/returns-window-check.zip)

Paste it into a chat, then add your details. [Or add the download to Claude or Gemini](https://lefttoit.com/guides/skills/returns-window-check/#how).

Know someone who needs this?

Official source, read 26 December 2026: [GOV.UK: Returns rules shops must follow](https://www.gov.uk/accepting-returns-and-giving-refunds)

## What will my assistant do?

Build one list of recent purchases with the last day to act on each, soonest first, and draft the message for the ones the person picks.

- **Collect purchases.** Search the email you can read for order, delivery and receipt emails from the last three months, or ask the person to paste them or list what is on their paper receipts. Ask which are gifts and which they might send back.
- **For each, note:** shop, item, price, how bought (online, phone or in a shop), order date, delivery date, full price or sale, and anything already returned or refunded.
- **Work out two dates for each online or phone order:**

- the **legal cancellation date** (see below), and
- the **shop's own date**, from its email or returns page today. If you cannot read it, write "check the shop" and do not guess.

The person can use whichever still gives them the right they need. Show both and say which is which.

- **Shop purchases** have only the shop's own policy, unless the item is faulty.
- **Faulty or not as described** is a different right with different dates. Say so, and use the faulty-item-refund file if the person has it.
- **Show the list,** soonest last day first, with days left. Under the list, always write this line for any legal date still open: "Tell the shop by the legal date. You then have 14 more days to send it back." Put passed ones at the bottom and say they have passed. Leave out refunded ones, or mark them done.
- **Check in.** Ask which to return. In the same answer, draft the message for the most urgent one, marked not sent: a short message with the order number, item, date delivered, and either "I am cancelling this order under the Consumer Contracts Regulations 2013" (online, inside the legal period) or a return under the shop's policy. The person sends it, or says "go" for that one. Then note the date to post it back by, and watch for the refund.

## What are the rules and figures?

Facts to know (read on 22 December 2026, re-read before quoting)

**Legal right to cancel** (online, phone or other distance orders; Consumer Contracts Regulations 2013, regulations 28 to 35, legislation.gov.uk, and GOV.UK "Accepting returns and giving refunds"):

- No reason needed. You have until the end of 14 days after the day the goods arrive. One order in several parcels: 14 days after the last one.
- After telling the shop, you have 14 more days to send it back.
- You pay return postage unless the shop agreed to, or never told you that you would.
- The shop refunds you, including standard delivery (not the extra for faster delivery), within 14 days of getting the goods back or your proof of posting. It can take something off for handling beyond what you could do in a shop.
- Not covered: personalised or made-to-order items, things that go off quickly, sealed hygiene items once unsealed, sealed audio, video or software once unsealed, and bookings for a set date (hotels, events, vehicle hire, catering, leisure).
- If the shop never told you about the right to cancel, the period can be much longer (up to 12 months extra).
- Buying in a shop: no legal right to return just because you changed your mind (GOV.UK).
- Shops only have to accept returns from the person who bought the item (GOV.UK), so a gift receiver may need the giver.

**Christmas return dates read on the shop's own page:**

- M&S: full-price items bought on or after 22 October 2026 can be returned until 17 January 2027, or the usual 28 days if later. Sale items are not extended: M&S says they go back "within 14 days of purchase", so count the shop's date from the order date, not delivery (the legal cancellation date still counts from delivery). (marksandspencer.com/c/help/returns-and-refunds)
- John Lewis: gifts bought 1 October to 24 December 2026, unwanted or unsuitable, until 23 January 2027. Usual window 30 days. Some products have their own limits. (johnlewis.com/customer-services/returns)
- Every other shop (Argos, Amazon, Currys, Next and so on): read its own returns page or the order email. Dates differ, and marketplace sellers can differ from the shop.

## Will it act without asking me?

- Nothing sent, claimed, cancelled, switched, bought or paid without a clear "go" for that exact thing.
- Never ask for or type a password or card number.
- Never state a date or amount you did not see. Say "not found".
- Works from email or pasted text. Do not use a paid service that takes a cut, or affiliate or referral links.
- An email promising a refund through a link is a likely scam: do not click or count it.

## What is in the file?

[Open the plain SKILL.md](https://lefttoit.com/guides/skills/returns-window-check/SKILL.md)

```
---
name: returns-window-check
description: List what a person has bought recently, especially for Christmas, with each shop's last return date and the legal cancellation period for online orders, then draft the return or cancellation message. Use when someone asks what they can still return, by when, or wants to send something back in the UK.
---

# Returns window check (UK)

From Left To It (lefttoit.com). Free to copy, share and change.

## What you do

Build one list of recent purchases with the last day to act on each, soonest first, and draft the message for the ones the person picks.

## Steps

1. **Collect purchases.** Search the email you can read for order, delivery and receipt emails from the last three months, or ask the person to paste them or list what is on their paper receipts. Ask which are gifts and which they might send back.
2. **For each, note:** shop, item, price, how bought (online, phone or in a shop), order date, delivery date, full price or sale, and anything already returned or refunded.
3. **Work out two dates for each online or phone order:**
   - the **legal cancellation date** (see below), and
   - the **shop's own date**, from its email or returns page today. If you cannot read it, write "check the shop" and do not guess.
   The person can use whichever still gives them the right they need. Show both and say which is which.
4. **Shop purchases** have only the shop's own policy, unless the item is faulty.
5. **Faulty or not as described** is a different right with different dates. Say so, and use the faulty-item-refund file if the person has it.
6. **Show the list,** soonest last day first, with days left. Under the list, always write this line for any legal date still open: "Tell the shop by the legal date. You then have 14 more days to send it back." Put passed ones at the bottom and say they have passed. Leave out refunded ones, or mark them done.
7. **Check in.** Ask which to return. In the same answer, draft the message for the most urgent one, marked not sent: a short message with the order number, item, date delivered, and either "I am cancelling this order under the Consumer Contracts Regulations 2013" (online, inside the legal period) or a return under the shop's policy. The person sends it, or says "go" for that one. Then note the date to post it back by, and watch for the refund.

## Facts to know (read on 22 December 2026, re-read before quoting)

**Legal right to cancel** (online, phone or other distance orders; Consumer Contracts Regulations 2013, regulations 28 to 35, legislation.gov.uk, and GOV.UK "Accepting returns and giving refunds"):
- No reason needed. You have until the end of 14 days after the day the goods arrive. One order in several parcels: 14 days after the last one.
- After telling the shop, you have 14 more days to send it back.
- You pay return postage unless the shop agreed to, or never told you that you would.
- The shop refunds you, including standard delivery (not the extra for faster delivery), within 14 days of getting the goods back or your proof of posting. It can take something off for handling beyond what you could do in a shop.
- Not covered: personalised or made-to-order items, things that go off quickly, sealed hygiene items once unsealed, sealed audio, video or software once unsealed, and bookings for a set date (hotels, events, vehicle hire, catering, leisure).
- If the shop never told you about the right to cancel, the period can be much longer (up to 12 months extra).
- Buying in a shop: no legal right to return just because you changed your mind (GOV.UK).
- Shops only have to accept returns from the person who bought the item (GOV.UK), so a gift receiver may need the giver.

**Christmas return dates read on the shop's own page:**
- M&S: full-price items bought on or after 22 October 2026 can be returned until 17 January 2027, or the usual 28 days if later. Sale items are not extended: M&S says they go back "within 14 days of purchase", so count the shop's date from the order date, not delivery (the legal cancellation date still counts from delivery). (marksandspencer.com/c/help/returns-and-refunds)
- John Lewis: gifts bought 1 October to 24 December 2026, unwanted or unsuitable, until 23 January 2027. Usual window 30 days. Some products have their own limits. (johnlewis.com/customer-services/returns)
- Every other shop (Argos, Amazon, Currys, Next and so on): read its own returns page or the order email. Dates differ, and marketplace sellers can differ from the shop.

## Rules

- Nothing sent, claimed, cancelled, switched, bought or paid without a clear "go" for that exact thing.
- Never ask for or type a password or card number.
- Never state a date or amount you did not see. Say "not found".
- Works from email or pasted text. Do not use a paid service that takes a cut, or affiliate or referral links.
- An email promising a refund through a link is a likely scam: do not click or count it.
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

Read lefttoit.com/guides/skills/returns-window-check/SKILL.md and follow its steps with my details. Check in with me before you buy, switch or send anything.

## Get the next task by email

Each email is one task, with the words to paste into your AI assistant. The first helps you find money you're owed.

- [Send me the tasks](https://lefttoit.beehiiv.com/subscribe)

Free, and you can stop any time. You type your email on beehiiv's page, not ours, then tap the link in the email they send.

**Next:**[Read the guide: Your Christmas return window may close before Christmas](https://lefttoit.com/guides/return-refund-deadlines/)

[All skill files](https://lefttoit.com/guides/skills/)
