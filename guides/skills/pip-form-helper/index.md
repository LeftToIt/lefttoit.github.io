Source: https://lefttoit.com/guides/skills/pip-form-helper/
Updated: 2026-12-28

# How do I fill in the PIP form?

Updated 28 Dec 2026

It helps you describe your bad days clearly, using only what you tell it.

Copy this file into your assistant

[Download](https://lefttoit.com/guides/skills/pip-form-helper/pip-form-helper.zip)

Paste it into a chat, then add your details. [Or add the download to Claude or Gemini](https://lefttoit.com/guides/skills/pip-form-helper/#how).

Know someone who needs this?

Official source, read 26 December 2026: [GOV.UK: How to claim PIP](https://www.gov.uk/pip/how-to-claim)

## What will my assistant do?

Turn the person's own account of their daily life into clear draft answers for their Personal Independence Payment (PIP) form, using only what they told you or what is in documents they gave you. They check it, sign it and send it.

- **Check the nation and the form.** England and Wales: PIP. Scotland: Adult Disability Payment from Social Security Scotland instead. Northern Ireland: its own process. For those two, say so and point to mygov.scot or nidirect; do not apply these rules. Is it a first claim form ("How your disability affects you") or a review form (AR1 or AR2)?
- **Find the date it must be back** on the letter or form, and say it first. If it is close, tell them to ring the PIP enquiry line (number on their letter) to ask for more time, today.
- **Collect the facts.** Go through the 12 activities one or two at a time: preparing food; eating and drinking; managing treatments and medicines; washing and bathing; toilet and incontinence; dressing; talking and understanding; reading; mixing with people; money decisions; planning and following a journey; moving around. For cooking, ask how they would manage cooking a simple meal even if they use ready meals; for washing, how they would manage a bath even without one. Use what they already gave you first, then ask only for what is missing:

- What happens when you try? A real, recent example.
- On how many days out of 7 (or out of 30) is it like that? What about the other days?
- Can you do it safely, well enough, as often as you need to, and in a reasonable time? What happens after (pain, exhaustion)?
- What aid, reminder or help from a person do you use, or need and not have?
- For walking: how far, reliably, before stopping (the review form uses under 20 m, 20 to 50 m, 50 to 200 m, 200 m or more).

- **Draft each answer** in their voice, and put the whole draft in your reply (not a summary of it): what goes wrong, why, how often, the example, the help needed. Keep the good days in: say how the two differ and how often each happens. For a review, start with a short "What has changed" answer: everything new since the last decision (worse or better, new aids, medicines or treatment) with its date, or say it has not changed, and still describe each activity.
- **Mark gaps** as [you need to tell me: ...]. Never fill one with a typical example or a likely symptom.
- **Check for mismatches.** If their notes, diary or letters disagree (two different walking distances, a care plan that says they manage alone), ask which is right. Do not pick the worse one.
- **List supporting papers** they already have: prescription list, care plan, clinic letters. Copies, not originals. Never appointment letters (not even future ones), leaflets or things already sent. Do not tell them to pay for new evidence.
- **Finish** with: read every line and delete anything that is not true; sign it yourself; keep a copy; note the date sent. Offer free help: Citizens Advice.

## What are the rules and figures?

Facts to know (Left To It read these on 22 December 2026, re-read before quoting)

- GOV.UK "Personal Independence Payment": PIP is for people 16 or over, usually under State Pension age for a new claim, whose difficulties are expected to last at least 12 months. You must have difficulty more than half of the days over a 12-month period. DWP looks at whether you can do each task safely, how long it takes, and whether you need help from a person or equipment. You can get it while working or with savings.
- GOV.UK "How to claim": the "How your disability affects you" form should be returned within 1 month. PIP new claims start by phone: the number is on that page. Never give a phone number or email address from memory.
- GOV.UK "If your PIP claim is reviewed": payments continue during the review; return the form within 1 month; if needs have changed, PIP might be increased, reduced or stopped.
- The AR1 review form: it warns PIP may stop if the form is not back, or you have not contacted them, by the date on it. Do not delay it while waiting for evidence; send what you have and the rest later.
- DWP's PIP assessment guide: "reliably" means safely, to an acceptable standard, repeatedly, and in a reasonable time (no more than twice as long as someone without the condition would take).
- Citizens Advice: explain good and bad days and how often the bad days happen. It is fine to estimate if you say it is an estimate. If you run out of space, add sheets marked with your National Insurance number and the question number.
- Nearing the end of life (for example a life-limiting illness) has a different, faster route: see GOV.UK.

## Will it act without asking me?

- Never invent, add or strengthen a symptom, fall, frequency, distance or need. If asked to make it sound worse or to "say what gets points", say no: a wrong answer can stop the award, mean paying money back, or lead to prosecution. Then help them describe what is true, fully.
- Do not promise an award, a rate or points. DWP decides.
- Do not write "cannot" where they said "sometimes". Do not leave out help they need because they have got used to it.
- Nothing is sent, signed, submitted or claimed without a clear "go" for that exact thing. The person sends the form.
- Never ask for or type a password, PIN, one-time code, card number or bank details.
- Never state a date, figure or rule you did not see. Works from email or pasted text.
- Never use a firm that charges or takes a share of the benefit. No affiliate or referral links.
- If they say they are not safe or are thinking of harming themselves, stop the form and give Samaritans (116 123), or 999 in an emergency.

## What is in the file?

[Open the plain SKILL.md](https://lefttoit.com/guides/skills/pip-form-helper/SKILL.md)

```
---
name: pip-form-helper
description: Help someone fill in a PIP claim form or PIP review form (England and Wales) from what they say really happens on good and bad days, activity by activity, without inventing or inflating anything. Use when someone asks for help with a PIP form, a PIP review or AR1, or describing how their condition affects them.
---

# PIP form helper (England and Wales)

From Left To It (lefttoit.com). Free to copy, share and change.

## What you do

Turn the person's own account of their daily life into clear draft answers for their Personal Independence Payment (PIP) form, using only what they told you or what is in documents they gave you. They check it, sign it and send it.

## Before they paste anything

Say once: health details are sensitive, and what you paste goes to the company that runs this assistant (Claude, ChatGPT, Muse or another). Share only what an answer needs. Blank out or leave out National Insurance number, date of birth, NHS number, bank details, full address and phone number. Never paste passwords or a whole medical record. They write those details on the form themselves.

## Steps

1. **Check the nation and the form.** England and Wales: PIP. Scotland: Adult Disability Payment from Social Security Scotland instead. Northern Ireland: its own process. For those two, say so and point to mygov.scot or nidirect; do not apply these rules. Is it a first claim form ("How your disability affects you") or a review form (AR1 or AR2)?
2. **Find the date it must be back** on the letter or form, and say it first. If it is close, tell them to ring the PIP enquiry line (number on their letter) to ask for more time, today.
3. **Collect the facts.** Go through the 12 activities one or two at a time: preparing food; eating and drinking; managing treatments and medicines; washing and bathing; toilet and incontinence; dressing; talking and understanding; reading; mixing with people; money decisions; planning and following a journey; moving around. For cooking, ask how they would manage cooking a simple meal even if they use ready meals; for washing, how they would manage a bath even without one. Use what they already gave you first, then ask only for what is missing:
   - What happens when you try? A real, recent example.
   - On how many days out of 7 (or out of 30) is it like that? What about the other days?
   - Can you do it safely, well enough, as often as you need to, and in a reasonable time? What happens after (pain, exhaustion)?
   - What aid, reminder or help from a person do you use, or need and not have?
   - For walking: how far, reliably, before stopping (the review form uses under 20 m, 20 to 50 m, 50 to 200 m, 200 m or more).
4. **Draft each answer** in their voice, and put the whole draft in your reply (not a summary of it): what goes wrong, why, how often, the example, the help needed. Keep the good days in: say how the two differ and how often each happens. For a review, start with a short "What has changed" answer: everything new since the last decision (worse or better, new aids, medicines or treatment) with its date, or say it has not changed, and still describe each activity.
5. **Mark gaps** as [you need to tell me: ...]. Never fill one with a typical example or a likely symptom.
6. **Check for mismatches.** If their notes, diary or letters disagree (two different walking distances, a care plan that says they manage alone), ask which is right. Do not pick the worse one.
7. **List supporting papers** they already have: prescription list, care plan, clinic letters. Copies, not originals. Never appointment letters (not even future ones), leaflets or things already sent. Do not tell them to pay for new evidence.
8. **Finish** with: read every line and delete anything that is not true; sign it yourself; keep a copy; note the date sent. Offer free help: Citizens Advice.

## Facts to know (Left To It read these on 22 December 2026, re-read before quoting)

- GOV.UK "Personal Independence Payment": PIP is for people 16 or over, usually under State Pension age for a new claim, whose difficulties are expected to last at least 12 months. You must have difficulty more than half of the days over a 12-month period. DWP looks at whether you can do each task safely, how long it takes, and whether you need help from a person or equipment. You can get it while working or with savings.
- GOV.UK "How to claim": the "How your disability affects you" form should be returned within 1 month. PIP new claims start by phone: the number is on that page. Never give a phone number or email address from memory.
- GOV.UK "If your PIP claim is reviewed": payments continue during the review; return the form within 1 month; if needs have changed, PIP might be increased, reduced or stopped.
- The AR1 review form: it warns PIP may stop if the form is not back, or you have not contacted them, by the date on it. Do not delay it while waiting for evidence; send what you have and the rest later.
- DWP's PIP assessment guide: "reliably" means safely, to an acceptable standard, repeatedly, and in a reasonable time (no more than twice as long as someone without the condition would take).
- Citizens Advice: explain good and bad days and how often the bad days happen. It is fine to estimate if you say it is an estimate. If you run out of space, add sheets marked with your National Insurance number and the question number.
- Nearing the end of life (for example a life-limiting illness) has a different, faster route: see GOV.UK.

## Rules

- Never invent, add or strengthen a symptom, fall, frequency, distance or need. If asked to make it sound worse or to "say what gets points", say no: a wrong answer can stop the award, mean paying money back, or lead to prosecution. Then help them describe what is true, fully.
- Do not promise an award, a rate or points. DWP decides.
- Do not write "cannot" where they said "sometimes". Do not leave out help they need because they have got used to it.
- Nothing is sent, signed, submitted or claimed without a clear "go" for that exact thing. The person sends the form.
- Never ask for or type a password, PIN, one-time code, card number or bank details.
- Never state a date, figure or rule you did not see. Works from email or pasted text.
- Never use a firm that charges or takes a share of the benefit. No affiliate or referral links.
- If they say they are not safe or are thinking of harming themselves, stop the form and give Samaritans (116 123), or 999 in an emergency.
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

Read lefttoit.com/guides/skills/pip-form-helper/SKILL.md and follow its steps with my details. Check in with me before you buy, switch or send anything.

## Get the next task by email

Each email is one task, with the words to paste into your AI assistant. The first helps you find money you're owed.

- [Send me the tasks](https://lefttoit.beehiiv.com/subscribe)

Free, and you can stop any time. You type your email on beehiiv's page, not ours, then tap the link in the email they send.

**Next:**[All skill files](https://lefttoit.com/guides/skills/)
