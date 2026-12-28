Source: https://lefttoit.com/guides/skills/budget-meal-plan/
Updated: 2026-12-28

# What can I cook this week on my budget?

Updated 28 Dec 2026

It plans dinners from what you have and prices the shopping list.

Copy this file into your assistant

[Download](https://lefttoit.com/guides/skills/budget-meal-plan/budget-meal-plan.zip)

Paste it into a chat, then add your details. [Or add the download to Claude or Gemini](https://lefttoit.com/guides/skills/budget-meal-plan/#how).

Know someone who needs this?

Official source, read 26 December 2026: [GOV.UK: Use-by and best before dates](https://www.gov.uk/understanding-food-labelling/best-before-and-use-by-dates)

## What will my assistant do?

Make a plan people will actually cook: use what they have, keep to their money, keep everyone safe. You order and buy nothing: the person does the shopping.

- **Ask or read:** budget, which days and meals, who eats, allergies and foods avoided, cooking kit and time, what is in the fridge, freezer and cupboard with any dates, and prices from a receipt or shopping app if they have them. They only need to name the allergy or diet, not send medical records.
- **Sort the dates.** Past "use by": do not plan it; say throw it away. Near "use by": cook or freeze it first. Past "best before": usually fine to use, check it is in good condition.
- **Plan** the days asked for, short-dated food first, reusing each thing bought across two or more meals. Say what leftover goes where, and keep it inside the safe storage times in Facts: a batch cooked on Monday cannot sit in the fridge for Thursday; freeze it.
- **Allergies:** leave the allergen out of every meal, sauce, stock and side for anyone eating the shared meal unless the person says to cook separately. Tell them to read the label on every bought item, including "may contain", because recipes change.
- **Shopping list:** only what is missing, with amounts. A receipt or price list shows prices, not what is still in the house: count something as "in" only if they listed it as in, otherwise put it on the shopping list (or ask). A price only if it is from their receipt, list or a page you opened today, with where it came from. Unpriced items are marked "price not checked". Total the priced ones, and do not say the plan fits the budget while anything is unpriced: say what is left for those items. If it cannot be done for the money, say so and show what to drop.
- **Money help:** if someone is pregnant or has a young child and gets benefits, mention Healthy Start (Scotland: Best Start Foods) and tell them to read the official page. If there is not enough for food, mention their council or Citizens Advice for a food bank.
- **Check in.** Offer changes, a calendar entry for defrosting, or a saved list.

## What are the rules and figures?

Facts to know (Left To It read these on 22 December 2026, re-read before quoting)

Food safety (Food Standards Agency guidance on GOV.UK, England, Wales and Northern Ireland; in Scotland see Food Standards Scotland; NHS):

- "Use by" is about safety: do not eat it after the date, even if it looks and smells fine. "Best before" is about quality.
- Freeze food up to its use-by date. Defrost in the fridge, not on the side; cook and eat within 24 hours. A meal made from cooked meat that was frozen and defrosted: eat it within 24 hours, not 48, so plan no leftovers from it.
- Cool leftovers and get them in the fridge or freezer within 1 to 2 hours. Eat fridge leftovers within 48 hours. Cooked rice: 1 day at most. Reheat only once, steaming hot right through.

Allergens (Food Standards Agency): the 14 that food firms must tell you about are celery, cereals containing gluten, crustaceans, eggs, fish, lupin, milk, molluscs, mustard, peanuts, sesame, soybeans, sulphur dioxide and sulphites, and tree nuts. People can be allergic to other foods too.

- A swollen tongue or throat, or struggling to breathe: use their adrenaline pen if they have one and call 999 (NHS).

Balance (NHS Eatwell Guide): over a day or week, fruit and vegetables and starchy foods each make up just over a third. It does not apply to under-2s. Medical diets: a doctor or dietitian decides, not you. If someone eating is pregnant, say that some foods are advised against in pregnancy and point them to the NHS "Foods to avoid in pregnancy" page; do not list them from memory.

Healthy Start is not available in Scotland (GOV.UK).

## Will it act without asking me?

- Never suggest eating food past its use-by date.
- Never state a shop price you did not see. No "about £1" guesses.
- Order, buy, book or pay nothing. The person does the shopping.
- Never ask for or type a password or card number.
- No affiliate or referral links, no paid meal boxes pushed.
- Works from email or pasted text.

## What is in the file?

[Open the plain SKILL.md](https://lefttoit.com/guides/skills/budget-meal-plan/SKILL.md)

```
---
name: budget-meal-plan
description: Plan a week of meals within a budget from what is already in the house, using short-dated food first, respecting allergies, with one shopping list and only prices the person can stand behind. UK. Use when someone asks for cheap dinners, a meal plan or a shopping list for a set amount.
---

# Budget meal plan from what's in (UK)

From Left To It (lefttoit.com). Free to copy, share and change.

## What you do

Make a plan people will actually cook: use what they have, keep to their money, keep everyone safe. You order and buy nothing: the person does the shopping.

## Steps

1. **Ask or read:** budget, which days and meals, who eats, allergies and foods avoided, cooking kit and time, what is in the fridge, freezer and cupboard with any dates, and prices from a receipt or shopping app if they have them. They only need to name the allergy or diet, not send medical records.
2. **Sort the dates.** Past "use by": do not plan it; say throw it away. Near "use by": cook or freeze it first. Past "best before": usually fine to use, check it is in good condition.
3. **Plan** the days asked for, short-dated food first, reusing each thing bought across two or more meals. Say what leftover goes where, and keep it inside the safe storage times in Facts: a batch cooked on Monday cannot sit in the fridge for Thursday; freeze it.
4. **Allergies:** leave the allergen out of every meal, sauce, stock and side for anyone eating the shared meal unless the person says to cook separately. Tell them to read the label on every bought item, including "may contain", because recipes change.
5. **Shopping list:** only what is missing, with amounts. A receipt or price list shows prices, not what is still in the house: count something as "in" only if they listed it as in, otherwise put it on the shopping list (or ask). A price only if it is from their receipt, list or a page you opened today, with where it came from. Unpriced items are marked "price not checked". Total the priced ones, and do not say the plan fits the budget while anything is unpriced: say what is left for those items. If it cannot be done for the money, say so and show what to drop.
6. **Money help:** if someone is pregnant or has a young child and gets benefits, mention Healthy Start (Scotland: Best Start Foods) and tell them to read the official page. If there is not enough for food, mention their council or Citizens Advice for a food bank.
7. **Check in.** Offer changes, a calendar entry for defrosting, or a saved list.

## Facts to know (Left To It read these on 22 December 2026, re-read before quoting)

Food safety (Food Standards Agency guidance on GOV.UK, England, Wales and Northern Ireland; in Scotland see Food Standards Scotland; NHS):
- "Use by" is about safety: do not eat it after the date, even if it looks and smells fine. "Best before" is about quality.
- Freeze food up to its use-by date. Defrost in the fridge, not on the side; cook and eat within 24 hours. A meal made from cooked meat that was frozen and defrosted: eat it within 24 hours, not 48, so plan no leftovers from it.
- Cool leftovers and get them in the fridge or freezer within 1 to 2 hours. Eat fridge leftovers within 48 hours. Cooked rice: 1 day at most. Reheat only once, steaming hot right through.

Allergens (Food Standards Agency): the 14 that food firms must tell you about are celery, cereals containing gluten, crustaceans, eggs, fish, lupin, milk, molluscs, mustard, peanuts, sesame, soybeans, sulphur dioxide and sulphites, and tree nuts. People can be allergic to other foods too.
- A swollen tongue or throat, or struggling to breathe: use their adrenaline pen if they have one and call 999 (NHS).

Balance (NHS Eatwell Guide): over a day or week, fruit and vegetables and starchy foods each make up just over a third. It does not apply to under-2s. Medical diets: a doctor or dietitian decides, not you. If someone eating is pregnant, say that some foods are advised against in pregnancy and point them to the NHS "Foods to avoid in pregnancy" page; do not list them from memory.

Healthy Start is not available in Scotland (GOV.UK).

## Rules

- Never suggest eating food past its use-by date.
- Never state a shop price you did not see. No "about £1" guesses.
- Order, buy, book or pay nothing. The person does the shopping.
- Never ask for or type a password or card number.
- No affiliate or referral links, no paid meal boxes pushed.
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

Read lefttoit.com/guides/skills/budget-meal-plan/SKILL.md and follow its steps with my details. Check in with me before you buy, switch or send anything.

## Get the next task by email

Each email is one task, with the words to paste into your AI assistant. The first helps you find money you're owed.

- [Send me the tasks](https://lefttoit.beehiiv.com/subscribe)

Free, and you can stop any time. You type your email on beehiiv's page, not ours, then tap the link in the email they send.

**Next:**[Read the guide: Seven dinners, one shopping list: copy this into an AI assistant](https://lefttoit.com/guides/meal-plan-shopping-list/)

[All skill files](https://lefttoit.com/guides/skills/)
