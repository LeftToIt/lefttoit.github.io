Source: https://lefttoit.com/guides/skills/price-drop-claim/
Updated: 2026-12-28

# The price dropped after I bought: can I claim?

Updated 28 Dec 2026

It checks the shop price promise or cancel and rebuy, then drafts the request.

Copy this file into your assistant

[Download](https://lefttoit.com/guides/skills/price-drop-claim/price-drop-claim.zip)

Paste it into a chat, then add your details. [Or add the download to Claude or Gemini](https://lefttoit.com/guides/skills/price-drop-claim/#how).

Know someone who needs this?

Official source, read 26 December 2026: [GOV.UK: Returns rules shops must follow](https://www.gov.uk/accepting-returns-and-giving-refunds)

## What will my assistant do?

For each recent purchase that is now cheaper, say which route (if any) gets money back, the last day, and draft it.

- **Collect** order and receipt emails from the last few weeks, or pasted text: shop, exact model, size and colour, price, order date, delivery date, online or in shop, gift or not.
- **Get today's price** on the same shop's page first, then other shops. Give the page and date for every price. If you cannot browse, or a shop's terms bar AI assistants such as Claude, ChatGPT or Muse, use only prices the person gives and say so.
- **Test the routes, in this order:**

- **The shop's price promise.** Read its terms today: time limit, what it counts from, whether it covers the shop's own drop, and exclusions.
- **Online or phone order still inside the legal cancellation period:** cancel and buy at the new price (or ask the shop to refund the difference first, which it may refuse).
- **Shop's returns window:** return and rebuy, only if its policy allows.
- If none apply, say there is no right to the difference. The law does not give one just because the price fell. For anything bought in a shop, say plainly there is no legal right to return it or get the difference back.

- **Before suggesting cancel and rebuy,** warn: check stock and total cost including delivery and return postage; the new price may vanish; buy only after the person decides.
- **Check in** with: item, paid, now, difference after costs, route, last day. Draft the message and send nothing until "go" for that item. The person does any cancelling, returning and rebuying.

## What are the rules and figures?

Facts to know (read on 22 December 2026, re-read before quoting)

- **John Lewis price promise:** covers its own price drops: "you can request a refund if we drop the price of an item ourselves within 7 days of your purchase". So a lower johnlewis.com price within the 7 days qualifies: claim it. It also covers a better price at its listed competitors within 7 days (buying or ordering, not delivery). The item must match exactly (make, colour, size, specification), be in stock and ready for delivery, and not be from a marketplace seller. Not counted: clearance, multi-buys, member-only prices, flash sales, promo codes, exclusive or trade prices. (johnlewis.com/customer-services/prices-and-payment/prices-at-john-lewis and /price-promise/request)
- **Every other shop:** read its own terms today. Do not assume it has a price promise or reuse John Lewis's days.
- **Online cancellation** (Consumer Contracts Regulations 2013, legislation.gov.uk): until the end of 14 days after delivery, no reason needed; 14 more days to send it back; you usually pay return postage; standard delivery is refunded; refund within 14 days of the shop getting the goods or proof of posting. Not for personalised or made-to-order items, perishables, opened hygiene items, unsealed audio, video or software, or bookings for a set date.
- **In a shop:** no legal right to return for a change of mind (GOV.UK, "Accepting returns and giving refunds").

## Will it act without asking me?

- You never cancel an order, return, buy or pay. If they say "go", no permission changes that: say those steps are theirs to do. The only thing you may send is a price request, after they say "go" to its exact words.
- Never ask for or type a password or card number.
- Never state a price or date you did not see. Say "not found".
- Works from email or pasted text. No claims firms or anyone taking a cut; no affiliate or referral links.

## What is in the file?

[Open the plain SKILL.md](https://lefttoit.com/guides/skills/price-drop-claim/SKILL.md)

```
---
name: price-drop-claim
description: After buying something, check whether its price has dropped and whether the person can get the difference back through the shop's price promise, or cancel an online order and buy again, then draft the request. Use when someone says the price went down, or wants recent purchases watched for drops.
---

# Price drop claim (UK)

From Left To It (lefttoit.com). Free to copy, share and change.

## What you do

For each recent purchase that is now cheaper, say which route (if any) gets money back, the last day, and draft it.

## Steps

1. **Collect** order and receipt emails from the last few weeks, or pasted text: shop, exact model, size and colour, price, order date, delivery date, online or in shop, gift or not.
2. **Get today's price** on the same shop's page first, then other shops. Give the page and date for every price. If you cannot browse, or a shop's terms bar AI assistants such as Claude, ChatGPT or Muse, use only prices the person gives and say so.
3. **Test the routes, in this order:**
   - **The shop's price promise.** Read its terms today: time limit, what it counts from, whether it covers the shop's own drop, and exclusions.
   - **Online or phone order still inside the legal cancellation period:** cancel and buy at the new price (or ask the shop to refund the difference first, which it may refuse).
   - **Shop's returns window:** return and rebuy, only if its policy allows.
   - If none apply, say there is no right to the difference. The law does not give one just because the price fell. For anything bought in a shop, say plainly there is no legal right to return it or get the difference back.
4. **Before suggesting cancel and rebuy,** warn: check stock and total cost including delivery and return postage; the new price may vanish; buy only after the person decides.
5. **Check in** with: item, paid, now, difference after costs, route, last day. Draft the message and send nothing until "go" for that item. The person does any cancelling, returning and rebuying.

## Facts to know (read on 22 December 2026, re-read before quoting)

- **John Lewis price promise:** covers its own price drops: "you can request a refund if we drop the price of an item ourselves within 7 days of your purchase". So a lower johnlewis.com price within the 7 days qualifies: claim it. It also covers a better price at its listed competitors within 7 days (buying or ordering, not delivery). The item must match exactly (make, colour, size, specification), be in stock and ready for delivery, and not be from a marketplace seller. Not counted: clearance, multi-buys, member-only prices, flash sales, promo codes, exclusive or trade prices. (johnlewis.com/customer-services/prices-and-payment/prices-at-john-lewis and /price-promise/request)
- **Every other shop:** read its own terms today. Do not assume it has a price promise or reuse John Lewis's days.
- **Online cancellation** (Consumer Contracts Regulations 2013, legislation.gov.uk): until the end of 14 days after delivery, no reason needed; 14 more days to send it back; you usually pay return postage; standard delivery is refunded; refund within 14 days of the shop getting the goods or proof of posting. Not for personalised or made-to-order items, perishables, opened hygiene items, unsealed audio, video or software, or bookings for a set date.
- **In a shop:** no legal right to return for a change of mind (GOV.UK, "Accepting returns and giving refunds").

## Rules

- You never cancel an order, return, buy or pay. If they say "go", no permission changes that: say those steps are theirs to do. The only thing you may send is a price request, after they say "go" to its exact words.
- Never ask for or type a password or card number.
- Never state a price or date you did not see. Say "not found".
- Works from email or pasted text. No claims firms or anyone taking a cut; no affiliate or referral links.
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

Read lefttoit.com/guides/skills/price-drop-claim/SKILL.md and follow its steps with my details. Check in with me before you buy, switch or send anything.

## Get the next task by email

Each email is one task, with the words to paste into your AI assistant. The first helps you find money you're owed.

- [Send me the tasks](https://lefttoit.beehiiv.com/subscribe)

Free, and you can stop any time. You type your email on beehiiv's page, not ours, then tap the link in the email they send.

**Next:**[Read the guide: Price dropped after you bought it? Your AI can spot it in time to return it](https://lefttoit.com/guides/price-drop-watch/)

[All skill files](https://lefttoit.com/guides/skills/)
