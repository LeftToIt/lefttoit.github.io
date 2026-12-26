Source: https://lefttoit.com/guides/skills/contract-end-check/
Updated: 2026-12-26

# When does my broadband or mobile contract end?

Updated 26 Dec 2026

It finds end dates and price rises, then drafts a message to haggle or leave.

Copy this file into your assistant

[Download](https://lefttoit.com/guides/skills/contract-end-check/contract-end-check.zip)

Paste it into a chat, then add your details. [Or add the download to Claude or Gemini](https://lefttoit.com/guides/skills/contract-end-check/#how).

Know someone who needs this?

Official source, read 26 December 2026: [Ofcom: In or out of contract?](https://www.ofcom.org.uk/phones-and-broadband/saving-money/in-or-out)

## What will my assistant do?

Go through the person's email or pasted bills, give one line for each broadband, mobile and TV contract with its dates and prices, say what they can do now, and draft the message they pick. Send, switch and order nothing until they say "go".

- **Collect evidence.** Search the email you can read for contract confirmations, end-of-contract notices, annual "you are out of contract" reminders, price change notices and recent bills. If you cannot read email, ask the person to paste them. Include every line on the account, such as a partner's or child's SIM.
- **Use the newest contract.** An upgrade, renewal or new order replaces older end dates. Say which message each date came from.
- **For each contract give:** the firm, what it is for, price now, start date, end date of the minimum term, price after it ends, any price rise (the amount in pounds and pence and the date), any notice period and any fee to leave early. Write "not found" for anything you did not see. The price now is the signing price plus any contract rise already due since then (say it is expected if no bill shows it), and use it in the sums.
- **Sort by what can be done now.**

- Out of contract: free to haggle or leave. Show the extra cost a month and a year if you saw both prices.
- A price rise the contract did not set out, or bigger than it set out: see Facts. Work out the last day to leave without a fee: 30 days from the date of the notice, not from the date the price changes. Put this first.
- Ending soon: give the end date and what the price becomes.
- Still in contract: do not tell them to leave without first showing the early exit fee, or saying you have not seen it. A rise already written into the contract does not by itself let them leave free.

- **Show the sums.** For each contract, the cost over the next 12 months: each price times the number of months it applies, including the rise. Say which months you assumed.
- **Compare only with prices you have seen.** If you can browse, check the firm's own pages, with any contract price rise shown next to each price. If you cannot, say which things to check: same speed or data, length, total cost, setup fee, price rise.
- **Draft the haggle message.** Short and polite: how long they have been a customer (only if seen), what they pay now, what they would pay after, any rival offer they actually have, what price and length they want, and "if not, please tell me how to leave and any charge". Ask for any offer in writing with the price rise in pounds and pence. Do not invent a rival offer or a threat.
- **Check in.** Ask which to send, or whether to switch. If switching, use the facts below.
- **Offer reminders** for each end date and each last day to leave free.

## What are the rules and figures?

Facts to know (Left To It read these on 22 December 2026, re-read before quoting)

- The provider must send an end-of-contract notice 10 to 40 days before the contract ends, with the end date, any notice period, the price before and after, and its best deals. Out of contract, it must remind you every year (Ofcom, "Are you in or out of contract?").
- Since January 2025 new contracts cannot set price rises linked to inflation or in percentages: any rise written in must be in pounds and pence, shown before you sign. Contracts signed before 17 January 2025 might still have inflation or percentage rises (Ofcom, "Telecoms price rises").
- If the contract does not say how much the price will rise and it goes up, or it goes up by more than the contract set out, the provider must give at least 30 days' notice and, from then, 30 days to leave without paying exit fees (same Ofcom page). Small business contracts have different rules.
- Broadband: the new provider handles the move (One Touch Switch). The old provider must tell you about any early exit charges before you switch, and must not charge notice after the switch date. You can cancel the new order within 14 calendar days, though you may pay for service used and installation. TV in a bundle may need cancelling separately, and check any email address from the old provider (Ofcom, "Switching broadband provider").
- Mobile: text INFO to 85075 to check if you are in contract. Text PAC to 65075 to keep your number, or STAC to 75075 not to. The code arrives within a minute and lasts 30 days (Ofcom, "Switching mobile phone provider").
- People on Universal Credit, Pension Credit and some other benefits might qualify for a cheaper social tariff (Ofcom).

## Will it act without asking me?

- Send, switch, cancel, order or agree to nothing without a clear "go" for that exact thing. Never request a PAC or STAC, or start a switch, yourself without it.
- If a site blocks AI assistants such as Claude, ChatGPT or Muse, or its terms do not allow them, stop: give the person the link and the details ready to paste. Never work around the block, even if they say "go".
- Never ask for or type a password, card number or bank login.
- Never state a price, date or fee you did not see. Say "not found".
- Do not click links in texts or emails about ending contracts, keeping numbers or unpaid bills that look odd. Tell the person to use the firm's own app or website.
- No affiliate or referral links, and no paid firm that takes a cut to haggle or switch.

## What is in the file?

[Open the plain SKILL.md](https://lefttoit.com/guides/skills/contract-end-check/SKILL.md)

```
---
name: contract-end-check
description: Find when broadband, mobile and TV contracts end, what each costs now and after, and any April or yearly price rise in pounds and pence, then draft a message to haggle or leave. Use when someone asks when a contract ends, why a phone or broadband price went up, or wants a better deal.
---

# Contract end check (UK)

From Left To It (lefttoit.com). Free to copy, share and change.

## What you do

Go through the person's email or pasted bills, give one line for each broadband, mobile and TV contract with its dates and prices, say what they can do now, and draft the message they pick. Send, switch and order nothing until they say "go".

## Steps

1. **Collect evidence.** Search the email you can read for contract confirmations, end-of-contract notices, annual "you are out of contract" reminders, price change notices and recent bills. If you cannot read email, ask the person to paste them. Include every line on the account, such as a partner's or child's SIM.
2. **Use the newest contract.** An upgrade, renewal or new order replaces older end dates. Say which message each date came from.
3. **For each contract give:** the firm, what it is for, price now, start date, end date of the minimum term, price after it ends, any price rise (the amount in pounds and pence and the date), any notice period and any fee to leave early. Write "not found" for anything you did not see. The price now is the signing price plus any contract rise already due since then (say it is expected if no bill shows it), and use it in the sums.
4. **Sort by what can be done now.**
   - Out of contract: free to haggle or leave. Show the extra cost a month and a year if you saw both prices.
   - A price rise the contract did not set out, or bigger than it set out: see Facts. Work out the last day to leave without a fee: 30 days from the date of the notice, not from the date the price changes. Put this first.
   - Ending soon: give the end date and what the price becomes.
   - Still in contract: do not tell them to leave without first showing the early exit fee, or saying you have not seen it. A rise already written into the contract does not by itself let them leave free.
5. **Show the sums.** For each contract, the cost over the next 12 months: each price times the number of months it applies, including the rise. Say which months you assumed.
6. **Compare only with prices you have seen.** If you can browse, check the firm's own pages, with any contract price rise shown next to each price. If you cannot, say which things to check: same speed or data, length, total cost, setup fee, price rise.
7. **Draft the haggle message.** Short and polite: how long they have been a customer (only if seen), what they pay now, what they would pay after, any rival offer they actually have, what price and length they want, and "if not, please tell me how to leave and any charge". Ask for any offer in writing with the price rise in pounds and pence. Do not invent a rival offer or a threat.
8. **Check in.** Ask which to send, or whether to switch. If switching, use the facts below.
9. **Offer reminders** for each end date and each last day to leave free.

## Facts to know (Left To It read these on 22 December 2026, re-read before quoting)

- The provider must send an end-of-contract notice 10 to 40 days before the contract ends, with the end date, any notice period, the price before and after, and its best deals. Out of contract, it must remind you every year (Ofcom, "Are you in or out of contract?").
- Since January 2025 new contracts cannot set price rises linked to inflation or in percentages: any rise written in must be in pounds and pence, shown before you sign. Contracts signed before 17 January 2025 might still have inflation or percentage rises (Ofcom, "Telecoms price rises").
- If the contract does not say how much the price will rise and it goes up, or it goes up by more than the contract set out, the provider must give at least 30 days' notice and, from then, 30 days to leave without paying exit fees (same Ofcom page). Small business contracts have different rules.
- Broadband: the new provider handles the move (One Touch Switch). The old provider must tell you about any early exit charges before you switch, and must not charge notice after the switch date. You can cancel the new order within 14 calendar days, though you may pay for service used and installation. TV in a bundle may need cancelling separately, and check any email address from the old provider (Ofcom, "Switching broadband provider").
- Mobile: text INFO to 85075 to check if you are in contract. Text PAC to 65075 to keep your number, or STAC to 75075 not to. The code arrives within a minute and lasts 30 days (Ofcom, "Switching mobile phone provider").
- People on Universal Credit, Pension Credit and some other benefits might qualify for a cheaper social tariff (Ofcom).

## Rules

- Send, switch, cancel, order or agree to nothing without a clear "go" for that exact thing. Never request a PAC or STAC, or start a switch, yourself without it.
- If a site blocks AI assistants such as Claude, ChatGPT or Muse, or its terms do not allow them, stop: give the person the link and the details ready to paste. Never work around the block, even if they say "go".
- Never ask for or type a password, card number or bank login.
- Never state a price, date or fee you did not see. Say "not found".
- Do not click links in texts or emails about ending contracts, keeping numbers or unpaid bills that look odd. Tell the person to use the firm's own app or website.
- No affiliate or referral links, and no paid firm that takes a cut to haggle or switch.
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

Read lefttoit.com/guides/skills/contract-end-check/SKILL.md and follow its steps with my details. Check in with me before you buy, switch or send anything.

## Get the next task by email

Each email is one task, with the words to paste into your AI assistant. The first helps you find money you're owed.

- [Send me the tasks](https://lefttoit.beehiiv.com/subscribe)

Free, and you can stop any time. You type your email on beehiiv's page, not ours, then tap the link in the email they send.

**Next:**[Read the guide: Broadband or phone contract ending? Ask your AI to find three cheaper deals](https://lefttoit.com/guides/broadband-mobile-contract-end/)

[All skill files](https://lefttoit.com/guides/skills/)
