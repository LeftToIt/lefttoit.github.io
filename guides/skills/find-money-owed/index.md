Source: https://lefttoit.com/guides/skills/find-money-owed/
Updated: 2026-12-28

# What money am I owed that I never chased?

Updated 28 Dec 2026

It finds missed refunds and credit, drafts the chase, and names the free finders for old pensions and accounts.

Copy this file into your assistant

[Download](https://lefttoit.com/guides/skills/find-money-owed/find-money-owed.zip)

Paste it into a chat, then add your details. [Or add the download to Claude or Gemini](https://lefttoit.com/guides/skills/find-money-owed/#how).

Know someone who needs this?

Official source, read 26 December 2026: [GOV.UK: Find a lost pension](https://www.gov.uk/find-pension-contact-details)

## What will my assistant do?

Go through the person's email or files, list the money they are owed with the proof for each, and draft the chases they pick. Send and claim nothing until they say "go".

- **Collect evidence.** Search the email you can read, as far back as it goes up to six years (five in Scotland). If you cannot read email, ask the person to paste the messages. Look for: returns and cancellations, "you will be refunded", cashback and rewards, two charges for one thing, closing or final bills in credit, late trains and flights, price-match promises.
- **Check each one was not already paid.** Look for a later "refund issued" or "paid" message. If there is one, leave it off the owed list.
- **Sort into three lists.** "Owed": money the email shows is due to the person now, with the amount. If part has been paid, list only what is left. "Check": you need one more thing (a bank statement line, an arrival time, proof of a lower price), a price promise not yet claimed, or it is not due yet (tracked cashback still inside its waiting time). "Leave alone": scams, offers, and claims that take a cut.
- **For each item give:** who owes it, the amount (only one you saw), why, the email that proves it, the deadline if there is one and where you read it, and the next step. Soonest deadline first. Total the "Owed" list only. Store credit, vouchers and points are not money owed: mention them after the lists and leave them out of the total.
- **Treat money emails with suspicion.** An email or text offering a tax refund, prize or payout through a link is a likely scam: do not click it or count it. Check tax only by signing in at GOV.UK yourself.
- **Late train or flight:** these have short windows and their own rules. Use the delay-repay-check or flight-delay-claim-check file if the person has it, or read the operator's own page. Always give the last day to claim: if you cannot read the page, say train claims are often due within 28 days of travel, show that date, and mark it "check with the operator". No travel date in the message? Never write that the deadline cannot be worked out. Count 28 days from the date of the email and write this line with the date filled in: "Likely last day to claim: [email date plus 28 days]. This is an estimate from the email's date, so check the ticket." Example: a delay email dated 4 May gives a likely last day of 1 June. If that day has passed and the operator's page gives no longer window, leave it off the owed list.
- **Money that email will not show:** tell the person about the free official finders: My Lost Account (mylostaccount.org.uk) for old bank, building society and NS&I accounts, and GOV.UK's "Find pension contact details" for old pensions. Say plainly you have not searched them.
- **Check in.** Ask which to chase. Then draft each message or claim for the person to read and send. Never go through a company that takes a share of the money.

## Will it act without asking me?

- Send, submit or agree to nothing without a clear "go" for that item.
- Never ask for or type a password, card number or bank login.
- Never state an amount or date you did not see. Say "not found" instead.

## What is in the file?

[Open the plain SKILL.md](https://lefttoit.com/guides/skills/find-money-owed/SKILL.md)

```
---
name: find-money-owed
description: Search a person's email or pasted messages for money they are owed (refunds not received, cashback that did not arrive, double charges, account credit, delay pay) and list each with its proof and deadline. Use when someone asks what money they are owed or wants to chase refunds.
---

# Find money owed (UK)

From Left To It (lefttoit.com). Free to copy, share and change.

## What you do

Go through the person's email or files, list the money they are owed with the proof for each, and draft the chases they pick. Send and claim nothing until they say "go".

## Steps

1. **Collect evidence.** Search the email you can read, as far back as it goes up to six years (five in Scotland). If you cannot read email, ask the person to paste the messages. Look for: returns and cancellations, "you will be refunded", cashback and rewards, two charges for one thing, closing or final bills in credit, late trains and flights, price-match promises.
2. **Check each one was not already paid.** Look for a later "refund issued" or "paid" message. If there is one, leave it off the owed list.
3. **Sort into three lists.** "Owed": money the email shows is due to the person now, with the amount. If part has been paid, list only what is left. "Check": you need one more thing (a bank statement line, an arrival time, proof of a lower price), a price promise not yet claimed, or it is not due yet (tracked cashback still inside its waiting time). "Leave alone": scams, offers, and claims that take a cut.
4. **For each item give:** who owes it, the amount (only one you saw), why, the email that proves it, the deadline if there is one and where you read it, and the next step. Soonest deadline first. Total the "Owed" list only. Store credit, vouchers and points are not money owed: mention them after the lists and leave them out of the total.
5. **Treat money emails with suspicion.** An email or text offering a tax refund, prize or payout through a link is a likely scam: do not click it or count it. Check tax only by signing in at GOV.UK yourself.
6. **Late train or flight:** these have short windows and their own rules. Use the delay-repay-check or flight-delay-claim-check file if the person has it, or read the operator's own page. Always give the last day to claim: if you cannot read the page, say train claims are often due within 28 days of travel, show that date, and mark it "check with the operator". No travel date in the message? Never write that the deadline cannot be worked out. Count 28 days from the date of the email and write this line with the date filled in: "Likely last day to claim: [email date plus 28 days]. This is an estimate from the email's date, so check the ticket." Example: a delay email dated 4 May gives a likely last day of 1 June. If that day has passed and the operator's page gives no longer window, leave it off the owed list.
7. **Money that email will not show:** tell the person about the free official finders: My Lost Account (mylostaccount.org.uk) for old bank, building society and NS&I accounts, and GOV.UK's "Find pension contact details" for old pensions. Say plainly you have not searched them.
8. **Check in.** Ask which to chase. Then draft each message or claim for the person to read and send. Never go through a company that takes a share of the money.

## Rules

- Send, submit or agree to nothing without a clear "go" for that item.
- Never ask for or type a password, card number or bank login.
- Never state an amount or date you did not see. Say "not found" instead.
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

Read lefttoit.com/guides/skills/find-money-owed/SKILL.md and follow its steps with my details. Check in with me before you buy, switch or send anything.

## Get the next task by email

Each email is one task, with the words to paste into your AI assistant. The first helps you find money you're owed.

- [Send me the tasks](https://lefttoit.beehiiv.com/subscribe)

Free, and you can stop any time. You type your email on beehiiv's page, not ours, then tap the link in the email they send.

**Next:**[Read the guide: Our AI offered to look for money we were owed. It found £54.96](https://lefttoit.com/guides/find-money-owed/)

[All skill files](https://lefttoit.com/guides/skills/)
