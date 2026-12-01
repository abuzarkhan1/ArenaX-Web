# ArenaX website: rules for anyone (human or AI) editing this site

ArenaX is an Android app for paid Free Fire tournaments in Pakistan. This site exists to explain it and get the APK installed. Every change has to pass the rules below. They are here because a reviewer called an earlier version "AI slop".

## Copy

- **Say a fact or cut the sentence.** Good: "1 AX = 1 PKR", "48 players in one custom room", "room ID shows after you register". Bad: "Make every match count", "Built for the competition", "We are here to help".
- **Only claim what the app really does.** Check the screenshots in `design-assets/app-screens/` or ask the owner. Never invent tech ("AI Vision Engine", "SHA-256", "smart escrow"), teams ("compliance desk", "Privacy Officer", "investigation unit"), or promises ("24/7", "instant", "100% guaranteed").
- **No AI rhythm.** No "X. Zero Y." headlines, no three-beat slogans ("Find your format. Bring your squad. Make every match count."), no split headings with one word in green on every section, no "Ready for…?" questions.
- **Banned words:** premier, seamless, elevate, unleash, ultimate, next-level, world-class, cutting-edge, empower, journey, arena (as filler), battleground (as filler), "all in one".
- **Headings are labels.** "How it works", "The wallet", "Ranks". The hero is the only place for a styled headline.
- **Legal pages use plain words** and must match what the app does. Change a rule only when the owner confirms it.

## Layout

- No eyebrow pill above every heading. No icon-in-a-rounded-square on every card. No giant outlined "01 02 03" numbers. No oversized footer wordmark.
- A section must carry information a player needs. If two sections say the same thing (for example, links to policies), keep one.
- Don't add sections that are not about ArenaX (for example, Garena trailers or a marquee of character heads).
- Vary the layout. Not every section should be heading on the left, paragraph on the right, then a grid of three cards.

## Before you finish

1. Read the page out loud. If a sentence would fit any other gaming site, rewrite it with an ArenaX fact.
2. Look at it at 375px and 1440px wide.
3. Run `npm run typecheck`, `npx eslint src` and `npm run build`.

Note: many tests in `tests/` check the old copy word for word, so they fail when copy improves. Don't put the old copy back to make them pass.
