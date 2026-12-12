Ad: this page carries my referral code or paid links, each marked Ad.

# My Muse has a custom connector Meta doesn't review. It kept failing to sign in. Here's the safe way to build one | Left To It

Source: https://lefttoit.com/guides/build-a-connector/
Last built: 2026-12-12

Part 2 · Secret menu, entry 9 · written with AI help (Claude)

# My Muse has a custom connector Meta doesn't review. It kept failing to sign in. Here's the safe way to build one

**401** the "refused" error my custom connector kept hitting

**TL;DR:** Muse can help you build a connector for any service.

**More**

Use an API key or the service's sign-in link, never your password, and check it's live before you rely on it.

Nobody at Meta checks custom connectors, so build them the safe way.

Updated 12 Dec 2026

Ad Ends with my Muse invite code: we both get tokens if you use it. Works without it.

**Checked today, 12 Dec:** Muse's sign-up page works.

Time Depends on the service

Needs An API key or sign-in (OAuth) link

Cost Muse is free for UK adults 18+

## How do I set it up?

### 1Check before you build

Copy this

```
I want to connect [service] to you. First, check whether a ready-made connector exists. If not, tell me whether a custom connector is possible, and which supported way it would use: an API key or the service's own sign-in link. Never ask me for my password. Tell me exactly what you'd be able to read and what you'd be able to change, then check in with me before setting anything up.
```

### 2Build it, read-only first

Copy this

```
Guide me through setting up a custom connector for [service], step by step, using [an API key / its sign-in link]. Ask for read access only to start. When it's set up, test it by reading one harmless thing and show me the result. Change nothing in the service. Check in with me after each step.
```

### 3A weekly health check

Copy this

```
Set up a weekly job called 'Connector check'. Each week, check that every connector I have is still live, starting with my custom ones, and tell me which can only read and which can change things. If any connection fails, tell me what failed and pause any job that depends on it until I say so. Show me proof the job is scheduled, then check in.
```

## What is a custom connector?

Connectors let Muse read and act in your other accounts. For a service not on the list, Muse guides you through a custom one. Meta doesn't review them.

## What happened with mine?

**My Muse has one: Home Assistant**, which runs my smart home.

**It kept breaking.** In early December its stored sign-in was refused again and again (a "401" error). Jobs that depend on it can fail quietly.

**The lesson:** check it's live before any job relies on it.

## What's the safe way to connect something?

- **An API key or sign-in link (OAuth).** Never your password or cookies.
- **Ready-made first.** Custom only when nothing fits.
- **Read and write are separate.** Give the narrowest access the job needs.
- **Check it's live now**, not from memory.

**## What does a good result look like?**

Made-up example:

- **Service:** a smart home hub. No ready-made connector.
- **Way in:** API key from the hub's settings. No password.
- **Access:** read only. **Test:** living room 19.5°C. **Live:** checked just now.

**## Is it safe?**

As safe as what you connect. Keys and sign-in links only, read-only unless needed, and "ask before actions" on (Settings, Permissions).

## FAQ

**What is a Muse custom connector?**

A link to a service not on Muse's list. Meta doesn't review it.

**Does it need my password?**

No. Treat any request for one as a red flag.

**Why did mine keep failing?**

Its stored sign-in kept being refused. A weekly check catches that.

**Can it change things in my smart home?**

Only if you allow it. Start read-only.

**Do I need Muse?**

For this feature, yes. Other assistants have their own ways.

## Next: Part 3, Muse upgraded

The ladder from phone only to Claude as a checker. **[Read Muse, upgraded →](https://lefttoit.com/guides/muse-upgraded/)**

Ad

New to Muse, Meta's AI assistant? It's free for UK adults aged 18 and over on iOS, Android, muse.ai and WhatsApp, with optional paid plans. My invite code is 9XMS47 : add it in Settings within 48 hours of joining and we both get 1 billion extra Muse tokens (extra usage on top of Muse's free allowance). Limited uses. The tokens are what I get from it, which is why this is an ad. Not endorsed by Meta. Every step above works without the code.

More guides

[Next in the storyMuse, upgraded: 5 levels from phone app to Claude checking its work (and the job that ran 336 times a week)](https://lefttoit.com/guides/muse-upgraded/)[GuideMuse invite code UK: redeem it inside 48 hours (Ad: code 9XMS47)](https://lefttoit.com/guides/muse-invite-code/)[GuideAd: Airalo referral code UK (DANIEL67516), about £2.50 off your first eSIM](https://lefttoit.com/guides/airalo-referral-code/)

**Show all 16**

[GuideAd: Tapo referral code UK (FRIEND-UU53UU7QYPGN), £5 off a first order of £40+](https://lefttoit.com/guides/tapo-referral-code/)[GuideAd: compare car hire with your AI assistant before you book (UK, DiscoverCars)](https://lefttoit.com/guides/car-hire-compare/)[GuideAd: solar, a big battery and Octopus smart tariffs run by Predbat: real numbers from my house](https://lefttoit.com/guides/solar-battery-predbat/)[GuideMuse's menu: 12 jobs it will offer you, and the prompt that gets the most from each](https://lefttoit.com/guides/muse-menu/)[GuideMuse's secret menu: what it can do but won't tell you](https://lefttoit.com/guides/secret-menu/)[GuideMuse found £8.52 I'd forgotten about. Here's the prompt (it takes 1 minute to paste)](https://lefttoit.com/guides/find-money-owed/)[GuideTwo decisions, not one: how Muse found about £200 a year on my energy (its estimate)](https://lefttoit.com/guides/energy-review/)[GuideI gave my assistant a colleague. Claude fixed 4 wrong posts before any went out](https://lefttoit.com/guides/muse-and-claude/)[GuideMuse starts on every renewal 6 weeks early. The catch: some contracts never email you the date](https://lefttoit.com/guides/renewal-haggler/)[GuideMuse clears my junk mail every week. The clever bit is the 'stuck list' it hands back instead of guessing](https://lefttoit.com/guides/unsubscribe-sweep/)[GuideThe 'bargain' was more expensive than new. Muse's price watch caught the delivery charge](https://lefttoit.com/guides/price-drop-watch/)[Guide46 free prize draws checked. Not one says Muse may enter for you. Here's the job that's allowed](https://lefttoit.com/guides/prize-draw-finder/)[GuideClaude writes in an Apple Note. Muse reads it on my Mac. That's how my two assistants talk now](https://lefttoit.com/guides/muse-mac-notes/)

[All guides](https://lefttoit.com/guides/)
[Left To It links and codes (Ad)](https://lefttoit.com/links/)

Left To It. Independent: not run by or endorsed by Meta, Anthropic or any firm named here. Not financial advice. Written with AI help (Claude). Updated 2026-12-10.

## Ask your own assistant

Copy one prompt into Muse, Claude, ChatGPT or Gemini.

**See the prompt**

Read lefttoit.com/guides/build-a-connector/ and do this job for me: Build a connector. Show me what you find and check in with me before you buy, book or send anything.
