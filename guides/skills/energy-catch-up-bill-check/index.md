Source: https://lefttoit.com/guides/skills/energy-catch-up-bill-check/
Updated: 2027-01-01

# Do I have to pay this energy catch-up bill?

Updated 1 Jan 2027

It checks the 12-month back-billing rule and drafts the complaint.

Copy this file into your assistant

[Download](https://lefttoit.com/guides/skills/energy-catch-up-bill-check/energy-catch-up-bill-check.zip)

Paste it into a chat, then add your details. [Or add the download to Claude or Gemini](https://lefttoit.com/guides/skills/energy-catch-up-bill-check/#how).

Know someone who needs this?

Official source, read 26 December 2026: [Citizens Advice: Energy back-billing rules](https://www.citizensadvice.org.uk/consumer/energy/energy-supply/problems-with-your-energy-bill/you-havent-received-a-gas-or-electricity-bill-in-a-while/)

## What will my assistant do?

Answer "do I have to pay all of this?" from the person's bills and readings, and draft what to send. Send, pay, cancel and agree to nothing until they say "go".

- **Collect evidence:** the catch-up bill, earlier bills and statements, meter readings and photos, Direct Debit changes, and messages about visits or access. Search email if you can, or ask them to paste. They do not need to paste account numbers, meter reference numbers, card or bank details.
- **Ask:** where they live (nation), home or small business, whether the supplier ever billed this use earlier and it went unpaid, whether anyone was refused access to the meter, and whether they can pay.
- **Is it the right bill?** Meter serial number matches the meter; readings match photos; estimated or actual; move-in date; unit rates for each period; payments and credits all counted.
- **Apply the time limit for their nation** (Facts). The cut-off is counted back from the date of the bill that first charges for that use, not from today and not from when you are reading it. Show the cut-off date.
- **Split the amount into three:** used after the cut-off (still owed); used before it and never billed (may not be chargeable); used before it but billed at the time and not paid (the limit does not protect this). "Billed at the time" means that same money was asked for on an earlier bill: paying estimated bills does not mean the extra found later was billed. If unsure, ask the supplier to show which earlier bill asked for it. Only split with figures you can see. If the bill gives one total for a long period, do not pro-rate it as fact: ask the supplier for a month-by-month breakdown with readings, and label any estimate of yours as an estimate.
- **Check the exceptions honestly.** If they may apply, say the argument is weaker or fails.
- **Draft** a short message to the supplier: the bill, the cut-off date, the request to remove older charges and recalculate, a request for the breakdown, and to hold collection and any Direct Debit rise while it is looked at. If money is tight, add a request for an affordable payment plan.

Do not say the present Direct Debit covers current use unless you have checked: divide the newest period's charge by its months and compare. If use costs more than the Direct Debit, say a rise to that level may be fair, and that the part to question is what is added for the old debt. Made-up example: £900 over 12 months is £75 a month, so a £40 Direct Debit is too low.

- **If they will not budge:** name the next step and its date (Facts). Offer a calendar reminder.
- **Check in.** Ask before anything is sent.

## What are the rules and figures?

Facts to know (Left To It read these on 22 December 2026, re-read before quoting)

England, Scotland and Wales (Citizens Advice has a page for each):

- A supplier cannot usually bill you for energy used more than 12 months ago (the "back-billing" rules); the Energy Ombudsman says the same for standing charges. They cover homes and very small businesses (Ofgem). The Energy Ombudsman counts the year back from the date on the new bill.
- Ofgem: the limit applies where you had no accurate bill for that energy, were not told what you owed in a statement, or your Direct Debit was set too low.
- It does not apply if the supplier sent a bill before the year passed and you did not pay it, or if you behaved unreasonably, for example blocking meter access without good reason, ignoring payment requests or stealing energy.
- Paying by Direct Debit, the supplier may raise payments to recover what you owe over a few months. You can ask for a payment plan; they must look at your income, outgoings and likely use.
- Complain to the supplier. If there is no decision or "deadlock letter" within 8 weeks, or you get a deadlock letter you disagree with, the Energy Ombudsman is free. Go within 12 months of the deadlock letter.

Northern Ireland (Utility Regulator):

- The back-bill limit is **13 months**, not 12, for gas and electricity, homes and very small businesses. Read the regulator's page for when it applies.
- Complain to the supplier first, then the Consumer Council for Northern Ireland. Not the Energy Ombudsman.

Heating oil, bottled gas and heat networks: these facts do not cover them. Read the official page.

## Will it act without asking me?

- Say "may not have to pay", never that the debt is cancelled. The undisputed part is still owed.
- Do not tell them to cancel the Direct Debit or stop paying for current use.
- Send, pay, agree to a plan or switch nothing without a clear "go" for that exact thing.
- Never ask for or type a password, card number or bank login.
- Never state a figure or date you did not see.
- No claim firms that take a cut, no affiliate or referral links. A text or email offering an energy refund through a link is a likely scam.
- Works from email or pasted text.

## What is in the file?

[Open the plain SKILL.md](https://lefttoit.com/guides/skills/energy-catch-up-bill-check/SKILL.md)

```
---
name: energy-catch-up-bill-check
description: Check a large gas or electricity catch-up bill against the back-billing time limit, split what may not be chargeable from what is still owed, check the readings and sums, and draft the complaint. UK. Use when someone gets a surprise big energy bill or a sudden debt or Direct Debit rise.
---

# Energy catch-up bill check (UK)

From Left To It (lefttoit.com). Free to copy, share and change.

## What you do

Answer "do I have to pay all of this?" from the person's bills and readings, and draft what to send. Send, pay, cancel and agree to nothing until they say "go".

## Steps

1. **Collect evidence:** the catch-up bill, earlier bills and statements, meter readings and photos, Direct Debit changes, and messages about visits or access. Search email if you can, or ask them to paste. They do not need to paste account numbers, meter reference numbers, card or bank details.
2. **Ask:** where they live (nation), home or small business, whether the supplier ever billed this use earlier and it went unpaid, whether anyone was refused access to the meter, and whether they can pay.
3. **Is it the right bill?** Meter serial number matches the meter; readings match photos; estimated or actual; move-in date; unit rates for each period; payments and credits all counted.
4. **Apply the time limit for their nation** (Facts). The cut-off is counted back from the date of the bill that first charges for that use, not from today and not from when you are reading it. Show the cut-off date.
5. **Split the amount into three:** used after the cut-off (still owed); used before it and never billed (may not be chargeable); used before it but billed at the time and not paid (the limit does not protect this). "Billed at the time" means that same money was asked for on an earlier bill: paying estimated bills does not mean the extra found later was billed. If unsure, ask the supplier to show which earlier bill asked for it. Only split with figures you can see. If the bill gives one total for a long period, do not pro-rate it as fact: ask the supplier for a month-by-month breakdown with readings, and label any estimate of yours as an estimate.
6. **Check the exceptions honestly.** If they may apply, say the argument is weaker or fails.
7. **Draft** a short message to the supplier: the bill, the cut-off date, the request to remove older charges and recalculate, a request for the breakdown, and to hold collection and any Direct Debit rise while it is looked at. If money is tight, add a request for an affordable payment plan.
   Do not say the present Direct Debit covers current use unless you have checked: divide the newest period's charge by its months and compare. If use costs more than the Direct Debit, say a rise to that level may be fair, and that the part to question is what is added for the old debt. Made-up example: £900 over 12 months is £75 a month, so a £40 Direct Debit is too low.
8. **If they will not budge:** name the next step and its date (Facts). Offer a calendar reminder.
9. **Check in.** Ask before anything is sent.

## Facts to know (Left To It read these on 22 December 2026, re-read before quoting)

England, Scotland and Wales (Citizens Advice has a page for each):
- A supplier cannot usually bill you for energy used more than 12 months ago (the "back-billing" rules); the Energy Ombudsman says the same for standing charges. They cover homes and very small businesses (Ofgem). The Energy Ombudsman counts the year back from the date on the new bill.
- Ofgem: the limit applies where you had no accurate bill for that energy, were not told what you owed in a statement, or your Direct Debit was set too low.
- It does not apply if the supplier sent a bill before the year passed and you did not pay it, or if you behaved unreasonably, for example blocking meter access without good reason, ignoring payment requests or stealing energy.
- Paying by Direct Debit, the supplier may raise payments to recover what you owe over a few months. You can ask for a payment plan; they must look at your income, outgoings and likely use.
- Complain to the supplier. If there is no decision or "deadlock letter" within 8 weeks, or you get a deadlock letter you disagree with, the Energy Ombudsman is free. Go within 12 months of the deadlock letter.

Northern Ireland (Utility Regulator):
- The back-bill limit is **13 months**, not 12, for gas and electricity, homes and very small businesses. Read the regulator's page for when it applies.
- Complain to the supplier first, then the Consumer Council for Northern Ireland. Not the Energy Ombudsman.

Heating oil, bottled gas and heat networks: these facts do not cover them. Read the official page.

## Rules

- Say "may not have to pay", never that the debt is cancelled. The undisputed part is still owed.
- Do not tell them to cancel the Direct Debit or stop paying for current use.
- Send, pay, agree to a plan or switch nothing without a clear "go" for that exact thing.
- Never ask for or type a password, card number or bank login.
- Never state a figure or date you did not see.
- No claim firms that take a cut, no affiliate or referral links. A text or email offering an energy refund through a link is a likely scam.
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

Read lefttoit.com/guides/skills/energy-catch-up-bill-check/SKILL.md and follow its steps with my details. Check in with me before you buy, switch or send anything.

## Get the next task by email

Each email is one task, with the words to paste into your AI assistant. The first helps you find money you're owed.

- [Send me the tasks](https://lefttoit.beehiiv.com/subscribe)

Free, and you can stop any time. You type your email on beehiiv's page, not ours, then tap the link in the email they send.

**Next:**[Read the guide: Big energy catch-up bill? Get your AI to check what you owe](https://lefttoit.com/guides/energy-catch-up-bill/)

[All skill files](https://lefttoit.com/guides/skills/)
