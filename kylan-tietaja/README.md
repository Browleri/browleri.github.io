# WalkingPad Companion and Kylän tietäjä

*Personal project, started in October 2026*

![The game's village: a smoke cabin, a storehouse and a sacrificial stone by a lake, with a slash-and-burn field burning behind them. A panel on the left shows the next action, cooking porridge, with 0.3 km left to walk.](kyla-poltto.jpg)

*Kylän tietäjä in the browser. The walks are simulated demo data. The art is generated with ChatGPT and processed by my asset pipeline.*

I walk on a KingSmith WalkingPad while I work, and I wanted a reason to walk more. WalkingPad Companion is a Python service on Windows that records my walks from the treadmill over Bluetooth LE. Kylän tietäjä is a game prototype set in Finnish mythology. The distance I walk is what builds a village in the forest.

## How the parts fit

```
WalkingPad treadmill
   │  Bluetooth LE notifications
   ▼
Companion (Python)
   append-only SQLite history
   │  read-only local API
   │  (HTTP and WebSocket)
   ▼
Game (TypeScript, React, PixiJS)
   pure rules core, IndexedDB save
```

The companion doesn't know the game exists. The game reads finished walks and a live stream from the API, and it keeps its own record of which walks it has already used.

## The companion

### It only listens

The treadmill has a motor, so the companion is read-only. It subscribes to notifications and never writes anything to the treadmill. It doesn't pair, take control or change the speed. I use the physical remote as before.

A policy test enforces this on the source code. The BLE write methods can't appear anywhere in the package, only the Bluetooth module may import the BLE library, and the list of Bluetooth UUIDs it may use has exactly three entries. Machine Status was the last one added, to tell a stop from a pause, and I approved it as a separate exception. The control point, which is how an app would control the treadmill, is explicitly excluded.

### An undocumented data format

The A1P mostly follows the Bluetooth Fitness Machine Service standard. Its treadmill data packets, though, set a flag bit that the standard reserves and carry three extra bytes at the end, so a standard decoder rejects them. The companion has an opt-in profile that accepts exactly this layout and keeps the unknown bytes as raw data.

I worked out the layout from captures. In supervised trials I ran the treadmill with the remote, first with nobody on the belt and then walking, and noted what I did and when. With nobody on it, the speed went up to 2 km/h but the distance and the extra bytes stayed at zero. When I walked, the extra bytes, read as a little-endian number, went from 0 to 60. That matched the step count on the treadmill's display.

The protocol notes in the repository keep a record of what each capture shows and what it doesn't. The steps matched the display in one trial, but I haven't compared them with an independent count, and the third byte has always been zero, so the field's full width is still unknown. The companion passes the steps on labelled as treadmill-reported. Belt motion alone counts as activity, not walking, because the belt can run with nobody on it.

### Recording that survives interruptions

The recorder reconnects with backoff when the treadmill goes quiet, disconnects or isn't found. The history in SQLite is append-only: every reading is stored as it arrives, and a finished session is never rewritten. It's safe to stop at any moment, because on the next start the companion replays what it stored and carries on.

Gaps of five seconds or more and counters that go backwards start a new baseline. Nothing is credited across the break, and the session is flagged as uncertain. The recorder can start at Windows login, but only after I install it with an explicit command, and a lock stops two recorders from writing to the same history. There's also a CSV export and a small React dashboard.

## The game

In Finnish folk belief, a tietäjä was a seer and healer who knew the words that gave power over things. In the game you're the tietäjä of a small village in the forest. Every action has a cost in walking: building a storehouse takes 3 km, felling forest for a slash-and-burn field 5 km. You queue actions before a walk, and the walk is applied to the queue, live while you're still walking.

The village runs on a slash-and-burn cycle: fell the forest, let it dry for two real days, burn it, sow rye and harvest. Pellonpekko, the spirit of the field, likes you a bit less every day, and his favour decides the size of the harvest. Offerings at a sacrificial stone bring it back up. The rye becomes food for journeys to Antero Vipunen, where you learn *synnyt*, the origin stories of iron, fire and the snake. In tradition, knowing the origin of a thing gave you power over it. These three are the most common origins in the old Finnish folk poetry collection, and each becomes a spell with a lasting effect on the village.

The myth texts are in modern Finnish. Each one has a source and says whether it comes from folk tradition, the Kalevala or was written for the game. The original verses are shown word for word in the tietäjä's book.

![Pellonpekko's panel next to the village. A painted portrait of a man with a beard of wheat, a line of dialogue, a favour meter at 70 out of 100 and a button to queue an offering.](haltija.jpg)

*Pellonpekko's panel. The favour meter drops five points a day. Demo data.*

### How it's built

- **Each walk counts once.** The game records which walks it has credited, by source and ID, in the same save as the progress itself. Fetching the same walks again changes nothing, and property-based tests check this. A new game ignores walks from before it started, since the treadmill may have months of history.
- **Rules in a pure core.** The game rules are TypeScript with no access to the browser, React, PixiJS, the clock or random numbers. The time and the random seed are passed in. A lint rule and a separate TypeScript config enforce this.
- **Isometric rendering.** PixiJS draws the village on a 2:1 isometric grid. Flames, smoke and swaying trees are done in code.
- **Saves that don't get lost.** The save is in IndexedDB, and each write is a single transaction. Three backups rotate at most every ten minutes, so they cover a longer stretch than the last few actions. A save that won't load is set aside instead of overwritten. The save format has a version number, and old saves go through tested migrations one version at a time.

### The art pipeline

The art is generated in ChatGPT, using a style reference image and prompts from a style guide I wrote. A Python pipeline turns the images into game assets. It removes the backgrounds, corrects the colours, measures where each object meets the ground to find its anchor point, and scales everything to the tile grid. It also generates terrain transitions, shorelines, path joins and fences from the ground tiles, so those don't have to be drawn. Seasonal versions, such as a winter smoke cabin, share the anchor of the summer version so they don't jump when the season changes.

The same input always produces byte-identical output, which I check by running the pipeline twice and comparing hashes. If an image's camera angle is more than 15% off, the report flags it and I generate a new one instead of fixing it by hand.

## Status

The game is an early prototype. It runs locally in the browser, and the whole prototype can be played through with simulated walks. The next step is a longer trial with my real treadmill walks. I plan to build it for mobile with Capacitor. It has no release and isn't hosted anywhere.

## My role and the AI tools

I designed both projects and made the decisions: the read-only rule and its one exception, how much to trust each finding about the protocol, the game design and its numbers, and the plan for each feature. I ran the hardware trials myself. I directed the implementation with Claude Code and Codex (GPT-6) for the companion, and with Claude Code for the game. I reviewed their plans, and they wrote the code and tests under my direction.

The companion is tested with pytest and checked with Ruff and mypy. The game has Vitest unit and property tests, and Playwright tests that play it through at phone and desktop sizes.
