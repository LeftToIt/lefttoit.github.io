Source: https://lefttoit.com/guides/skills/parcel-claim/
Updated: 2026-12-27

# Who pays when a parcel goes missing?

Updated 27 Dec 2026

It works out whether the shop or the courier owes you, and the last day to claim.

Copy this file into your assistant

[Download](https://lefttoit.com/guides/skills/parcel-claim/parcel-claim.zip)

Paste it into a chat, then add your details. [Or add the download to Claude or Gemini](https://lefttoit.com/guides/skills/parcel-claim/#how).

Know someone who needs this?

Official source, read 26 December 2026: [Citizens Advice: Parcel not arrived](https://www.citizensadvice.org.uk/consumer/somethings-gone-wrong-with-a-purchase/if-something-you-ordered-hasnt-been-delivered/)

## What will my assistant do?

For each missing or damaged parcel, say who has to fix it, what can be asked for and by when, and draft the message. Nothing is sent or claimed without a "go".

- **Collect evidence.** Search the email you can read for order confirmations, dispatch and "delivered" messages, photos, replies and refunds. If you cannot, ask the person to paste them.
- **Drop what is already sorted.** Look for a later refund or replacement. Do not chase it.
- **Screen for scams.** A text or email asking for a fee to redeliver, with a link: treat as a scam, do not click or pay.
- **Ask which of three it is.**

- **Bought from a business:** the seller must get it to you. Claim from the seller, not the courier.
- **You sent it:** claim from the delivery firm you paid.
- **Bought from a private person:** the shop rules below do not apply; read the selling site's own buyer protection and its time limit.

- **Check where it was left.** If the buyer agreed a safe place or neighbour, a loss there is usually not the seller's responsibility. If they did not agree it, it is. If unclear, ask.
- **Pick the ask** (redelivery, replacement or refund) from the facts below, with the dates worked out. Say which date is the last to claim.
- **Draft the message**: order number, what happened, the rule in one line, what is wanted and by when. Attach proof. Show it and wait for "go".
- **If refused or ignored**, offer the next route: card or PayPal for buyers; the firm's complaint process for senders. Never recover the same money twice.

## What are the rules and figures?

Facts to know (Left To It read these on 22 December 2026; re-read before quoting)

**Buying from a business (Consumer Rights Act 2015; Citizens Advice, England page)**

- Goods are at the seller's risk until you, or someone you named, physically have them. Exception: you hired your own courier that the seller did not offer.
- With no agreed date, delivery is due without undue delay and within 30 days of the order.
- If a date is missed and it was not essential, set a new reasonable deadline; if that is missed too, you can cancel and get your money back. If the date was essential (you said so, or it was obvious, like an event) or the seller refuses to deliver, you can cancel straight away. A refund must come without undue delay.
- Arrived damaged or broken: still the seller's problem, because the risk was theirs until you had it. You can reject it for a full refund within 30 days, counted from the day after delivery; after that, ask for a repair or replacement, which the seller must do in a reasonable time and at its own cost. Photograph the item and packaging before anything is sent back.
- A seller saying "ask the courier" is not the same as refusing to deliver: unless the date was essential, first ask for redelivery or a replacement by a set date, and say you will cancel if it is missed.

**Card and PayPal (Citizens Advice)**

- Try the seller first. Debit card, or credit card with an item of £100 or less: ask the bank for a chargeback.
- Credit card, single item over £100 and up to £30,000: Section 75 makes the card firm liable too. It usually does not work if you did not buy direct from the seller (for example a marketplace).
- PayPal: non-delivery disputes within 180 days of paying; faulty or not as described within 30 days of delivery, and never more than 180 days after paying (PayPal UK help page).
- Ask the bank or card firm for its own chargeback time limit.

**Royal Mail, UK addresses (Royal Mail claims page; amounts from Citizens Advice, England page)**

- Sender or recipient can claim; Tracked 24 and 48: sender only. Proof of posting needed (a recipient can use the postmarked packaging).
- Lost or damaged, last day to claim, counted from the posting date: 80 days for first class, second class, Signed For and Special Delivery; **only 37 days for Tracked 24 and 48**. Loss can be claimed once this many working days have passed since the due date: 10 (first and second class), 7 (Tracked), 5 (Special Delivery).
- Postage bought through a marketplace or selling site (such as eBay or Vinted): claim through that site, not Royal Mail.
- Delayed: the recipient has 1 month and the sender 3 months from posting (Citizens Advice). A Special Delivery refund must be asked for within 14 days of posting.
- Royal Mail pays only one claim per item (the sender's, if both claim) and pays the value only with proof of posting and proof of value such as a receipt; without them, stamps only.
- Usual most for loss or damage: first or second class, stamps plus value up to £20 (or just stamps); Tracked, value up to £75; Special Delivery by 1pm, postage plus value up to £750; by 9am, value up to £50; more with extra cover.
- Complaints can go on to the free Postal Redress Service (POSTRS).

**Evri, parcels you sent (Evri terms and conditions)**

- Claim in writing: Evri recommends within 28 days of the order for UK services (45 international). For consumers this does not remove legal rights.
- Without extra Full Cover, its limit for loss or damage it caused is £20.

**Other firms:** read their own claim page and terms; do not guess a limit.

## Will it act without asking me?

- Send, claim, dispute or buy nothing without a clear "go" for that parcel.
- Never ask for or type a password, PIN, one-time code, card number or bank details.
- Never state a price, date or limit you did not see. Give last days as a date only, with no day of the week, unless you have checked which day it falls on.
- Do not say a parcel was not received, or was damaged, unless the person says so.
- No paid claim firm. Works from email or pasted text.

## What is in the file?

[Open the plain SKILL.md](https://lefttoit.com/guides/skills/parcel-claim/SKILL.md)

```
---
name: parcel-claim
description: Get money or a replacement for a parcel that is late, lost, damaged or left somewhere you did not agree. Finds who must put it right (seller or delivery firm), checks the claim deadline and drafts the message. Use for missing or broken deliveries, or for a parcel you sent that never arrived.
---

# Parcel claim (UK)

From Left To It (lefttoit.com). Free to copy, share and change.

## What you do

For each missing or damaged parcel, say who has to fix it, what can be asked for and by when, and draft the message. Nothing is sent or claimed without a "go".

## Steps

1. **Collect evidence.** Search the email you can read for order confirmations, dispatch and "delivered" messages, photos, replies and refunds. If you cannot, ask the person to paste them.
2. **Drop what is already sorted.** Look for a later refund or replacement. Do not chase it.
3. **Screen for scams.** A text or email asking for a fee to redeliver, with a link: treat as a scam, do not click or pay.
4. **Ask which of three it is.**
   - **Bought from a business:** the seller must get it to you. Claim from the seller, not the courier.
   - **You sent it:** claim from the delivery firm you paid.
   - **Bought from a private person:** the shop rules below do not apply; read the selling site's own buyer protection and its time limit.
5. **Check where it was left.** If the buyer agreed a safe place or neighbour, a loss there is usually not the seller's responsibility. If they did not agree it, it is. If unclear, ask.
6. **Pick the ask** (redelivery, replacement or refund) from the facts below, with the dates worked out. Say which date is the last to claim.
7. **Draft the message**: order number, what happened, the rule in one line, what is wanted and by when. Attach proof. Show it and wait for "go".
8. **If refused or ignored**, offer the next route: card or PayPal for buyers; the firm's complaint process for senders. Never recover the same money twice.

## Facts to know (Left To It read these on 22 December 2026; re-read before quoting)

**Buying from a business (Consumer Rights Act 2015; Citizens Advice, England page)**
- Goods are at the seller's risk until you, or someone you named, physically have them. Exception: you hired your own courier that the seller did not offer.
- With no agreed date, delivery is due without undue delay and within 30 days of the order.
- If a date is missed and it was not essential, set a new reasonable deadline; if that is missed too, you can cancel and get your money back. If the date was essential (you said so, or it was obvious, like an event) or the seller refuses to deliver, you can cancel straight away. A refund must come without undue delay.
- Arrived damaged or broken: still the seller's problem, because the risk was theirs until you had it. You can reject it for a full refund within 30 days, counted from the day after delivery; after that, ask for a repair or replacement, which the seller must do in a reasonable time and at its own cost. Photograph the item and packaging before anything is sent back.
- A seller saying "ask the courier" is not the same as refusing to deliver: unless the date was essential, first ask for redelivery or a replacement by a set date, and say you will cancel if it is missed.

**Card and PayPal (Citizens Advice)**
- Try the seller first. Debit card, or credit card with an item of £100 or less: ask the bank for a chargeback.
- Credit card, single item over £100 and up to £30,000: Section 75 makes the card firm liable too. It usually does not work if you did not buy direct from the seller (for example a marketplace).
- PayPal: non-delivery disputes within 180 days of paying; faulty or not as described within 30 days of delivery, and never more than 180 days after paying (PayPal UK help page).
- Ask the bank or card firm for its own chargeback time limit.

**Royal Mail, UK addresses (Royal Mail claims page; amounts from Citizens Advice, England page)**
- Sender or recipient can claim; Tracked 24 and 48: sender only. Proof of posting needed (a recipient can use the postmarked packaging).
- Lost or damaged, last day to claim, counted from the posting date: 80 days for first class, second class, Signed For and Special Delivery; **only 37 days for Tracked 24 and 48**. Loss can be claimed once this many working days have passed since the due date: 10 (first and second class), 7 (Tracked), 5 (Special Delivery).
- Postage bought through a marketplace or selling site (such as eBay or Vinted): claim through that site, not Royal Mail.
- Delayed: the recipient has 1 month and the sender 3 months from posting (Citizens Advice). A Special Delivery refund must be asked for within 14 days of posting.
- Royal Mail pays only one claim per item (the sender's, if both claim) and pays the value only with proof of posting and proof of value such as a receipt; without them, stamps only.
- Usual most for loss or damage: first or second class, stamps plus value up to £20 (or just stamps); Tracked, value up to £75; Special Delivery by 1pm, postage plus value up to £750; by 9am, value up to £50; more with extra cover.
- Complaints can go on to the free Postal Redress Service (POSTRS).

**Evri, parcels you sent (Evri terms and conditions)**
- Claim in writing: Evri recommends within 28 days of the order for UK services (45 international). For consumers this does not remove legal rights.
- Without extra Full Cover, its limit for loss or damage it caused is £20.

**Other firms:** read their own claim page and terms; do not guess a limit.

## Rules

- Send, claim, dispute or buy nothing without a clear "go" for that parcel.
- Never ask for or type a password, PIN, one-time code, card number or bank details.
- Never state a price, date or limit you did not see. Give last days as a date only, with no day of the week, unless you have checked which day it falls on.
- Do not say a parcel was not received, or was damaged, unless the person says so.
- No paid claim firm. Works from email or pasted text.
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

Read lefttoit.com/guides/skills/parcel-claim/SKILL.md and follow its steps with my details. Check in with me before you buy, switch or send anything.

## Get the next task by email

Each email is one task, with the words to paste into your AI assistant. The first helps you find money you're owed.

- [Send me the tasks](https://lefttoit.beehiiv.com/subscribe)

Free, and you can stop any time. You type your email on beehiiv's page, not ours, then tap the link in the email they send.

**Next:**[Read the guide: Parcel never turned up? Your assistant finds the order and drafts the message to the shop](https://lefttoit.com/guides/parcel-not-arrived/)

[All skill files](https://lefttoit.com/guides/skills/)
