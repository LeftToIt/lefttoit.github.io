Source: https://lefttoit.com/guides/skills/household-renewals-calendar/
Updated: 2026-12-28

# How do I stop missing renewal dates?

Updated 28 Dec 2026

It builds one dated calendar with reminders early enough to act.

Copy this file into your assistant

[Download](https://lefttoit.com/guides/skills/household-renewals-calendar/household-renewals-calendar.zip)

Paste it into a chat, then add your details. [Or add the download to Claude or Gemini](https://lefttoit.com/guides/skills/household-renewals-calendar/#how).

Know someone who needs this?

Official source, read 26 December 2026: [GOV.UK: Getting an MOT](https://www.gov.uk/getting-an-mot)

## What will my assistant do?

Turn scattered emails, letters and notes into one list of dates, each with a reminder that leaves time to act. To haggle over a price, that is a separate task.

- **Collect evidence.** Search the email, calendar and files you can read, or ask the person to paste them. Ask who lives there (adults, children), whether they have vehicles, and whether they rent or own.
- **For each item record:** what, whose, the date, what happens on it (renews and charges by itself, simply runs out, or a price changes), and the line or email that proves it. Use the newest document: a later renewal, pass or cancellation replaces an older date.
- **Sort into:** "Overdue: act now", "Next 60 days", "Later this year and beyond", "Dealt with or renews itself" (still dated), and "Date not found" with where to look (the photocard or passport photo page, asking for the date only, never a photo or the number; the provider's app, GOV.UK's free MOT history check).

On every line with money, keep the words "renews automatically" or "you must renew it" in the list you show, as the papers say.

A contract or policy whose end date has passed and that does not renew by itself goes under "Overdue: act now"; for phone or broadband say "the contract has ended: you can ask for a better deal or switch now".

If its papers say it renews automatically and nothing newer shows a renewal or a cancellation, do not call it lapsed or still running: say "probably renewed on [date], not confirmed", say where to check (bank statement, the firm's app, the renewal letter), and give the next date as "estimate, check".

- **Set reminders** early enough to act: passport 6 months before it stops being usable (for the Schengen area that can be 10 years after its issue date, which may be earlier than its expiry date); MOT 1 month; insurance, broadband, mobile and energy 6 weeks; others 2 weeks. An automatic payment still gets a reminder before it is taken.
- **Check travel.** If a trip is booked, test each traveller's passport against that country's rules on GOV.UK's foreign travel advice, using both issue date and expiry date.
- **Show the list and check in.** Ask what to add to their calendar. Create entries only after "go"; if you cannot, give an .ics file or plain entries to copy. Keep passport and licence numbers out of the entries.
- **Offer** to re-run monthly.

## What are the rules and figures?

Facts to know (read on 22 December 2026, re-read before quoting)

- MOT: a vehicle needs its first MOT by the third anniversary of its registration, then every year (some vehicles sooner; Northern Ireland has its own rules). You can have it up to a month minus a day before it runs out and keep the same renewal date (GOV.UK, getting an MOT). Driving without a valid one can mean a fine of up to £1,000. GOV.UK offers free text or email reminders (not in Northern Ireland).
- Vehicle tax by Direct Debit renews automatically, but not if the MOT has run out by then; you would need to tax it again (GOV.UK, vehicle tax Direct Debit). That page covers Direct Debit only: treat tax paid by card as "you must renew it" unless the papers say otherwise.
- Photocard driving licences are renewed every 10 years; online it costs £14. From age 70 it is every 3 years, and free online (GOV.UK, renew driving licence; renew driving licence at 70). Northern Ireland has its own service.
- Passports: for France, Spain and the rest of the Schengen area a British passport must be issued less than 10 years before the day you arrive and expire at least 3 months after the day you plan to leave. One renewed before 1 October 2018 might have a date of issue more than 10 years ago, which rules it out even though its expiry date has not passed (GOV.UK foreign travel advice, France and Spain). Other countries differ: read that country's page. An adult standard passport costs £102 applied for online. A child passport (under 16) lasts 5 years and costs £66.50 online (GOV.UK, passport fees; get a child passport). Do not book travel until you have a valid passport; check how long it takes before applying (GOV.UK).
- Home and motor insurers must not quote a higher renewal price than they would a new customer, and must make it easier to stop automatic renewal (FCA). It can still be worth comparing.
- Phone, broadband and pay-TV firms must tell you, between 10 and 40 days before the contract ends, the end date and their best deals (Ofcom).
- Energy (England, Scotland and Wales): on a fixed tariff you can switch with 49 days or less left on the contract; with 50 days or more left there may be an exit fee (Citizens Advice, switching energy supplier).
- Renting: the landlord must have gas appliances safety checked every year and give you the record (GOV.UK, landlord safety responsibilities).
- Voter registration: registration offices check household details from July each year (not in Northern Ireland) (GOV.UK, electoral register).

## Will it act without asking me?

- Nothing is sent, claimed, cancelled, switched, bought or paid without a clear "go" for that exact thing.
- Never ask for or type a password, PIN, one-time code, card number or bank details.
- Never state a date or figure you did not see. Say "not found" instead. If you work a date out (a first MOT, a yearly service), mark it "estimate, check".
- A "your vehicle tax failed" or "renew now or be fined" message with a link may be a scam. Do not click it; check on GOV.UK or the firm's own site. Forward texts to 7726, and emails to the address on GOV.UK's page "Avoid and report internet scams and phishing".

## What is in the file?

[Open the plain SKILL.md](https://lefttoit.com/guides/skills/household-renewals-calendar/SKILL.md)

```
---
name: household-renewals-calendar
description: Build one dated calendar of everything in a UK household that runs out or is due again, such as MOT, vehicle tax, insurance, passports, driving licence, energy and broadband deals, boiler service and safety checks, with a reminder early enough to act. Use when someone wants renewal dates in one place or keeps missing them.
---

# Household renewals calendar (UK)

From Left To It (lefttoit.com). Free to copy, share and change.

## What you do

Turn scattered emails, letters and notes into one list of dates, each with a reminder that leaves time to act. To haggle over a price, that is a separate task.

## Steps

1. **Collect evidence.** Search the email, calendar and files you can read, or ask the person to paste them. Ask who lives there (adults, children), whether they have vehicles, and whether they rent or own.
2. **For each item record:** what, whose, the date, what happens on it (renews and charges by itself, simply runs out, or a price changes), and the line or email that proves it. Use the newest document: a later renewal, pass or cancellation replaces an older date.
3. **Sort into:** "Overdue: act now", "Next 60 days", "Later this year and beyond", "Dealt with or renews itself" (still dated), and "Date not found" with where to look (the photocard or passport photo page, asking for the date only, never a photo or the number; the provider's app, GOV.UK's free MOT history check).
   On every line with money, keep the words "renews automatically" or "you must renew it" in the list you show, as the papers say.
   A contract or policy whose end date has passed and that does not renew by itself goes under "Overdue: act now"; for phone or broadband say "the contract has ended: you can ask for a better deal or switch now".
   If its papers say it renews automatically and nothing newer shows a renewal or a cancellation, do not call it lapsed or still running: say "probably renewed on [date], not confirmed", say where to check (bank statement, the firm's app, the renewal letter), and give the next date as "estimate, check".
4. **Set reminders** early enough to act: passport 6 months before it stops being usable (for the Schengen area that can be 10 years after its issue date, which may be earlier than its expiry date); MOT 1 month; insurance, broadband, mobile and energy 6 weeks; others 2 weeks. An automatic payment still gets a reminder before it is taken.
5. **Check travel.** If a trip is booked, test each traveller's passport against that country's rules on GOV.UK's foreign travel advice, using both issue date and expiry date.
6. **Show the list and check in.** Ask what to add to their calendar. Create entries only after "go"; if you cannot, give an .ics file or plain entries to copy. Keep passport and licence numbers out of the entries.
7. **Offer** to re-run monthly.

## Facts to know (read on 22 December 2026, re-read before quoting)

- MOT: a vehicle needs its first MOT by the third anniversary of its registration, then every year (some vehicles sooner; Northern Ireland has its own rules). You can have it up to a month minus a day before it runs out and keep the same renewal date (GOV.UK, getting an MOT). Driving without a valid one can mean a fine of up to £1,000. GOV.UK offers free text or email reminders (not in Northern Ireland).
- Vehicle tax by Direct Debit renews automatically, but not if the MOT has run out by then; you would need to tax it again (GOV.UK, vehicle tax Direct Debit). That page covers Direct Debit only: treat tax paid by card as "you must renew it" unless the papers say otherwise.
- Photocard driving licences are renewed every 10 years; online it costs £14. From age 70 it is every 3 years, and free online (GOV.UK, renew driving licence; renew driving licence at 70). Northern Ireland has its own service.
- Passports: for France, Spain and the rest of the Schengen area a British passport must be issued less than 10 years before the day you arrive and expire at least 3 months after the day you plan to leave. One renewed before 1 October 2018 might have a date of issue more than 10 years ago, which rules it out even though its expiry date has not passed (GOV.UK foreign travel advice, France and Spain). Other countries differ: read that country's page. An adult standard passport costs £102 applied for online. A child passport (under 16) lasts 5 years and costs £66.50 online (GOV.UK, passport fees; get a child passport). Do not book travel until you have a valid passport; check how long it takes before applying (GOV.UK).
- Home and motor insurers must not quote a higher renewal price than they would a new customer, and must make it easier to stop automatic renewal (FCA). It can still be worth comparing.
- Phone, broadband and pay-TV firms must tell you, between 10 and 40 days before the contract ends, the end date and their best deals (Ofcom).
- Energy (England, Scotland and Wales): on a fixed tariff you can switch with 49 days or less left on the contract; with 50 days or more left there may be an exit fee (Citizens Advice, switching energy supplier).
- Renting: the landlord must have gas appliances safety checked every year and give you the record (GOV.UK, landlord safety responsibilities).
- Voter registration: registration offices check household details from July each year (not in Northern Ireland) (GOV.UK, electoral register).

## Rules

- Nothing is sent, claimed, cancelled, switched, bought or paid without a clear "go" for that exact thing.
- Never ask for or type a password, PIN, one-time code, card number or bank details.
- Never state a date or figure you did not see. Say "not found" instead. If you work a date out (a first MOT, a yearly service), mark it "estimate, check".
- A "your vehicle tax failed" or "renew now or be fined" message with a link may be a scam. Do not click it; check on GOV.UK or the firm's own site. Forward texts to 7726, and emails to the address on GOV.UK's page "Avoid and report internet scams and phishing".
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

Read lefttoit.com/guides/skills/household-renewals-calendar/SKILL.md and follow its steps with my details. Check in with me before you buy, switch or send anything.

## Get the next task by email

Each email is one task, with the words to paste into your AI assistant. The first helps you find money you're owed.

- [Send me the tasks](https://lefttoit.beehiiv.com/subscribe)

Free, and you can stop any time. You type your email on beehiiv's page, not ours, then tap the link in the email they send.

**Next:**[Read the guide: Missed MOT, lapsed tax, school fine: warn yourself in time](https://lefttoit.com/guides/household-dates-in-one-list/)

[All skill files](https://lefttoit.com/guides/skills/)
