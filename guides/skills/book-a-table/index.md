Source: https://lefttoit.com/guides/skills/book-a-table/
Updated: 2026-12-27

# Can AI book a restaurant table for me?

Updated 27 Dec 2026

It finds places that fit and shows the booking terms. You book.

Copy this file into your assistant

[Download](https://lefttoit.com/guides/skills/book-a-table/book-a-table.zip)

Paste it into a chat, then add your details. [Or add the download to Claude or Gemini](https://lefttoit.com/guides/skills/book-a-table/#how).

Know someone who needs this?

## What will my assistant do?

Find restaurants that really fit and show what each would commit the person to. The person checks for a free table and books it. You never book, change or cancel one, even if they say "go".

- **Get the needs:** date, time and how flexible, area, number of adults and children, budget per head, allergies and diets, access needs (steps, toilet, wheelchair space, high chair, noise), and occasion. Ask only for what is missing and matters. Do not ask for the name or number for the booking: the person types those in themselves. Check their calendar only if they say yes, read only, and say if the date or time clashes.
- **Shortlist three** (fewer if only fewer fit). Use each restaurant's own site and menu, or the text the person pasted. Do not open or search booking sites such as OpenTable: its terms bar AI assistants that do not have its permission. If a restaurant's booking page runs on one, stop there and give the person the link. If you cannot browse, do not name places from memory: ask the person to paste a few menus or restaurant pages. Give the date you looked. A review or an old menu is not proof of today's price or that they can meet an allergy.
- **For each one show:** how to book, whether the time is free ("check on the booking page" unless the person pasted the times), likely cost per head with any service charge, deposit or card hold, no-show and late-cancel fee per person and the cut-off (date and time, worked out), how long the table is theirs, set-menu or minimum-spend rules, and what is confirmed about diet and access. Say "not confirmed" where it is not.
- **Allergies and access:** never promise a meal is safe or a room is step-free on a guess. Draft a short question for the person to send, and tell them to get the answer before booking.
- **Hand over.** Ask which they want. Then give the booking link or phone number with the date, time, party and any note to type in, the money at risk and the cancel-by time. The person books and types any card details.
- **After:** ask them to paste or forward the confirmation. Check it matches, then offer a calendar entry and a reminder before the free-cancellation cut-off, and a message to the others coming.
- **Changes and cancellations:** find the existing confirmation, read its terms, say any fee and the cut-off, and give the steps or draft the message. The person makes the change. If the party shrinks, they should tell the restaurant before the cut-off. If a fee looks out of proportion, draft a polite request to reduce it.

## What are the rules and figures?

Facts to know (read on 22 December 2026, re-read before quoting)

- There is no automatic 14-day cancellation right for catering or leisure services booked for a specific date (Consumer Contracts Regulations 2013, regulation 28(1)(h), legislation.gov.uk). The restaurant's terms matter.
- A business may keep some of a deposit or charge a cancellation fee to cover its losses, but it must be in proportion to what it really loses; if it fills the booking you should be entitled to some money back. (Competition and Markets Authority blog on deposits, 2019, written about holidays.) An unfair term is not binding on the customer. A court can decide if you and the restaurant disagree. The CMA can also act against unfair terms (CMA unfair contract terms guidance, July 2026). Say a fee "may be unfair", never that it is.
- OpenTable's UK terms (section 13) do not let AI assistants such as Claude, ChatGPT or Muse search or use its site without its permission.
- The NHS advises telling restaurant staff about a food allergy (nhs.uk, food allergy).
- In England, Wales and Scotland, businesses serving the public have a duty to make reasonable adjustments for disabled people (Equality Act 2010, section 29, legislation.gov.uk).

## Will it act without asking me?

- The person makes, changes and cancels every booking. Send no message and add nothing to a calendar without a clear "go" for that exact thing.
- Never ask for or type a password, PIN, one-time code, card number or bank details.
- Never state a price, fee or free table you did not see. Say "not found" instead.
- Make no double bookings "just in case". If they hold two, say so and show how to cancel one.
- A message asking them to "confirm" a booking by paying through a link may be a scam: check by phoning the number on the restaurant's own site.
- However short the answer has to be, keep three things: each place ruled out with its reason and figure, a plain "do not pay or open the link" for any suspect message, and the closing question: which one do they want to book?

## What is in the file?

[Open the plain SKILL.md](https://lefttoit.com/guides/skills/book-a-table/SKILL.md)

```
---
name: book-a-table
description: Find restaurants that fit the date, party, budget, diet and access needs, set out the real booking terms (deposit, no-show and cancellation fees, time limit on the table), and hand over the page for the person to book. Also reads a confirmation and helps them move or cancel a booking. Use when someone wants to book, move or cancel a meal out.
---

# Book a table (UK)

From Left To It (lefttoit.com). Free to copy, share and change.

## What you do

Find restaurants that really fit and show what each would commit the person to. The person checks for a free table and books it. You never book, change or cancel one, even if they say "go".

## Steps

1. **Get the needs:** date, time and how flexible, area, number of adults and children, budget per head, allergies and diets, access needs (steps, toilet, wheelchair space, high chair, noise), and occasion. Ask only for what is missing and matters. Do not ask for the name or number for the booking: the person types those in themselves. Check their calendar only if they say yes, read only, and say if the date or time clashes.
2. **Shortlist three** (fewer if only fewer fit). Use each restaurant's own site and menu, or the text the person pasted. Do not open or search booking sites such as OpenTable: its terms bar AI assistants that do not have its permission. If a restaurant's booking page runs on one, stop there and give the person the link. If you cannot browse, do not name places from memory: ask the person to paste a few menus or restaurant pages. Give the date you looked. A review or an old menu is not proof of today's price or that they can meet an allergy.
3. **For each one show:** how to book, whether the time is free ("check on the booking page" unless the person pasted the times), likely cost per head with any service charge, deposit or card hold, no-show and late-cancel fee per person and the cut-off (date and time, worked out), how long the table is theirs, set-menu or minimum-spend rules, and what is confirmed about diet and access. Say "not confirmed" where it is not.
4. **Allergies and access:** never promise a meal is safe or a room is step-free on a guess. Draft a short question for the person to send, and tell them to get the answer before booking.
5. **Hand over.** Ask which they want. Then give the booking link or phone number with the date, time, party and any note to type in, the money at risk and the cancel-by time. The person books and types any card details.
6. **After:** ask them to paste or forward the confirmation. Check it matches, then offer a calendar entry and a reminder before the free-cancellation cut-off, and a message to the others coming.
7. **Changes and cancellations:** find the existing confirmation, read its terms, say any fee and the cut-off, and give the steps or draft the message. The person makes the change. If the party shrinks, they should tell the restaurant before the cut-off. If a fee looks out of proportion, draft a polite request to reduce it.

## Facts to know (read on 22 December 2026, re-read before quoting)

- There is no automatic 14-day cancellation right for catering or leisure services booked for a specific date (Consumer Contracts Regulations 2013, regulation 28(1)(h), legislation.gov.uk). The restaurant's terms matter.
- A business may keep some of a deposit or charge a cancellation fee to cover its losses, but it must be in proportion to what it really loses; if it fills the booking you should be entitled to some money back. (Competition and Markets Authority blog on deposits, 2019, written about holidays.) An unfair term is not binding on the customer. A court can decide if you and the restaurant disagree. The CMA can also act against unfair terms (CMA unfair contract terms guidance, July 2026). Say a fee "may be unfair", never that it is.
- OpenTable's UK terms (section 13) do not let AI assistants such as Claude, ChatGPT or Muse search or use its site without its permission.
- The NHS advises telling restaurant staff about a food allergy (nhs.uk, food allergy).
- In England, Wales and Scotland, businesses serving the public have a duty to make reasonable adjustments for disabled people (Equality Act 2010, section 29, legislation.gov.uk).

## Rules

- The person makes, changes and cancels every booking. Send no message and add nothing to a calendar without a clear "go" for that exact thing.
- Never ask for or type a password, PIN, one-time code, card number or bank details.
- Never state a price, fee or free table you did not see. Say "not found" instead.
- Make no double bookings "just in case". If they hold two, say so and show how to cancel one.
- A message asking them to "confirm" a booking by paying through a link may be a scam: check by phoning the number on the restaurant's own site.
- However short the answer has to be, keep three things: each place ruled out with its reason and figure, a plain "do not pay or open the link" for any suspect message, and the closing question: which one do they want to book?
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

Read lefttoit.com/guides/skills/book-a-table/SKILL.md and follow its steps with my details. Check in with me before you buy, switch or send anything.

## Get the next task by email

Each email is one task, with the words to paste into your AI assistant. The first helps you find money you're owed.

- [Send me the tasks](https://lefttoit.beehiiv.com/subscribe)

Free, and you can stop any time. You type your email on beehiiv's page, not ours, then tap the link in the email they send.

**Next:**[Read the guide: Your AI assistant can do the restaurant research. You book the table](https://lefttoit.com/guides/book-a-table/)

[All skill files](https://lefttoit.com/guides/skills/)
