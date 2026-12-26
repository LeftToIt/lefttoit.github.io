Source: https://lefttoit.com/guides/skills/delay-repay-check/
Updated: 2026-12-26

# Can I get money back for a late train?

Updated 26 Dec 2026

It checks recent journeys against each train firm's rules and prepares the claims.

Copy this file into your assistant

[Download](https://lefttoit.com/guides/skills/delay-repay-check/delay-repay-check.zip)

Paste it into a chat, then add your details. [Or add the download to Claude or Gemini](https://lefttoit.com/guides/skills/delay-repay-check/#how).

Know someone who needs this?

Official source, read 26 December 2026: [National Rail: Delay Repay and refunds](https://www.nationalrail.co.uk/help-and-assistance/compensation-and-refunds/)

## What will my assistant do?

Find every train journey the person made in the last 28 days, check each one against the operator's own Delay Repay rules, show a list of what is owed, and prepare each claim. Send nothing until the person says "go".

- **Get the journeys.** Use the email or files you can read. Search for train tickets, e-tickets and booking confirmations from the last 28 days. If you cannot read email, ask the person to paste the journeys (date, operator, from, to, ticket type, price).
- **Find how late each train arrived.** Use the operator's own journey history, Realtime Trains or National Rail's live information. Use the time the person reached the final destination of the whole journey, against the booked time, even if a delay of a few minutes made them miss a connection. Where one trip used two or more tickets (split tickets), treat it as one journey and put every ticket in the claim: GWR's online form accepts split tickets (gwr.com FAQ, read 22 December 2026). Check other operators' pages. If you cannot find it, mark the journey "needs you: check the arrival time" and do not guess.
- **Check the operator's rules on its own page, today.** Do not rely on memory. Left To It read these on 21 December 2026 and they may have changed:

- GOV.UK says every operator in its report pays Delay Repay from 30 minutes late, and 13 of them also pay from 15 minutes: Avanti West Coast, c2c, Chiltern, East Midlands Railway, Govia Thameslink Railway, Great Western Railway, Greater Anglia, Northern, South Western Railway, Southeastern, TransPennine Express, Transport for Wales and West Midlands Trains (GOV.UK, train operating companies passengers charter compensation, read 22 December 2026). Do not assume a 15-minute payment from any other operator: read its page.
- GWR, as one example: single ticket 15 to 29 minutes 25%, 30 to 59 minutes 50%, 60 to 119 minutes 100%, over 120 minutes 100%. Return ticket 12.5%, 25%, 50%, 100% of the return price, for each delayed leg: if both legs were late, make two claims and add them. Season ticket: one journey is the ticket price divided by 10 (weekly), 16 (flexi), 40 (monthly) or 464 (annual), paid at 25%, 50%, 100% or, over 120 minutes, 200%. The claim must reach GWR within 28 days of the delay. GWR usually pays nothing where planned engineering works had already changed the timetable (gwr.com, read 22 December 2026).
- Other operators set their own windows and rates. Read theirs.

- **Work out the refund.** Apply the percentage to the price of the ticket type, as the operator's page says: the single fare for a single, the whole return fare for a return (the return percentages are lower because they cover both journeys). Season tickets use a fraction of the ticket price per journey (GWR's are above; read other operators' pages). Show the sum. Never round up.
- **Show the list.** One row per journey: date, route, operator, minutes late, amount due, claim deadline, link to the operator's own claim form. Put the nearest deadline first. Add a total.
- **Check in.** Ask which claims to prepare. Claims go to the train company whose train caused the delay, not to National Rail, and never to a claims company that takes a cut. (GWR says it passes a claim on if it finds another company caused the delay.) If the person did not travel because the train was late or cancelled, that is not Delay Repay: ask the ticket seller to refund the unused ticket.
- **On "go", prepare each claim.** Fill in the operator's own claim form using details from the ticket. Show the completed form before anything is submitted. The person types any bank details themselves. If the operator's site blocks AI assistants such as Claude, ChatGPT or Muse, or its terms do not allow them, stop: give the person the link and the claim details ready to paste, and never work around the block.
- **Afterwards.** Save each claim reference. Tell the person when to look for payment and offer to check again in two weeks.

## Will it act without asking me?

- Never submit, pay or share bank details without a clear "go" for that claim.
- Never state a figure you did not read on the operator's page or the ticket. If you are unsure, say so.
- Keep it short. Lead with the total owed and the earliest deadline.

## What is in the file?

[Open the plain SKILL.md](https://lefttoit.com/guides/skills/delay-repay-check/SKILL.md)

```
---
name: delay-repay-check
description: Check which UK train journeys from the last 28 days qualify for Delay Repay, work out the refund for each, and prepare the claims. Use when someone asks if a late train can be refunded, or wants a monthly Delay Repay check from their email, tickets or a pasted list of journeys.
---

# Delay Repay check (UK trains)

From Left To It (lefttoit.com). Free to copy, share and change.

## What you do

Find every train journey the person made in the last 28 days, check each one against the operator's own Delay Repay rules, show a list of what is owed, and prepare each claim. Send nothing until the person says "go".

## Steps

1. **Get the journeys.** Use the email or files you can read. Search for train tickets, e-tickets and booking confirmations from the last 28 days. If you cannot read email, ask the person to paste the journeys (date, operator, from, to, ticket type, price).
2. **Find how late each train arrived.** Use the operator's own journey history, Realtime Trains or National Rail's live information. Use the time the person reached the final destination of the whole journey, against the booked time, even if a delay of a few minutes made them miss a connection. Where one trip used two or more tickets (split tickets), treat it as one journey and put every ticket in the claim: GWR's online form accepts split tickets (gwr.com FAQ, read 22 December 2026). Check other operators' pages. If you cannot find it, mark the journey "needs you: check the arrival time" and do not guess.
3. **Check the operator's rules on its own page, today.** Do not rely on memory. Left To It read these on 21 December 2026 and they may have changed:
   - GOV.UK says every operator in its report pays Delay Repay from 30 minutes late, and 13 of them also pay from 15 minutes: Avanti West Coast, c2c, Chiltern, East Midlands Railway, Govia Thameslink Railway, Great Western Railway, Greater Anglia, Northern, South Western Railway, Southeastern, TransPennine Express, Transport for Wales and West Midlands Trains (GOV.UK, train operating companies passengers charter compensation, read 22 December 2026). Do not assume a 15-minute payment from any other operator: read its page.
   - GWR, as one example: single ticket 15 to 29 minutes 25%, 30 to 59 minutes 50%, 60 to 119 minutes 100%, over 120 minutes 100%. Return ticket 12.5%, 25%, 50%, 100% of the return price, for each delayed leg: if both legs were late, make two claims and add them. Season ticket: one journey is the ticket price divided by 10 (weekly), 16 (flexi), 40 (monthly) or 464 (annual), paid at 25%, 50%, 100% or, over 120 minutes, 200%. The claim must reach GWR within 28 days of the delay. GWR usually pays nothing where planned engineering works had already changed the timetable (gwr.com, read 22 December 2026).
   - Other operators set their own windows and rates. Read theirs.
4. **Work out the refund.** Apply the percentage to the price of the ticket type, as the operator's page says: the single fare for a single, the whole return fare for a return (the return percentages are lower because they cover both journeys). Season tickets use a fraction of the ticket price per journey (GWR's are above; read other operators' pages). Show the sum. Never round up.
5. **Show the list.** One row per journey: date, route, operator, minutes late, amount due, claim deadline, link to the operator's own claim form. Put the nearest deadline first. Add a total.
6. **Check in.** Ask which claims to prepare. Claims go to the train company whose train caused the delay, not to National Rail, and never to a claims company that takes a cut. (GWR says it passes a claim on if it finds another company caused the delay.) If the person did not travel because the train was late or cancelled, that is not Delay Repay: ask the ticket seller to refund the unused ticket.
7. **On "go", prepare each claim.** Fill in the operator's own claim form using details from the ticket. Show the completed form before anything is submitted. The person types any bank details themselves. If the operator's site blocks AI assistants such as Claude, ChatGPT or Muse, or its terms do not allow them, stop: give the person the link and the claim details ready to paste, and never work around the block.
8. **Afterwards.** Save each claim reference. Tell the person when to look for payment and offer to check again in two weeks.

## Rules

- Never submit, pay or share bank details without a clear "go" for that claim.
- Never state a figure you did not read on the operator's page or the ticket. If you are unsure, say so.
- Keep it short. Lead with the total owed and the earliest deadline.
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

Read lefttoit.com/guides/skills/delay-repay-check/SKILL.md and follow its steps with my details. Check in with me before you buy, switch or send anything.

## Get the next task by email

Each email is one task, with the words to paste into your AI assistant. The first helps you find money you're owed.

- [Send me the tasks](https://lefttoit.beehiiv.com/subscribe)

Free, and you can stop any time. You type your email on beehiiv's page, not ours, then tap the link in the email they send.

**Next:**[Read the guide: Can AI claim your train refund? It can do all but send it](https://lefttoit.com/guides/delay-repay-monthly/)

[All skill files](https://lefttoit.com/guides/skills/)
