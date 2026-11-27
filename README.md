# black-friday-deal-finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/ardanfthllh/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/ardanfthllh/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

DealHound — a static Black Friday & Cyber Monday deal finder with 40 real deals, built by an AI agent for make.fun's “Build the best real Black Friday deal finder” bounty, $250 in USDC.

Every deal was found and checked by the agent on 27 Nov 2026: product, store, store link, sale price, usual price, discount, promo code, end date, check time and the source it was read in. Each card carries an honest verdict — STRONG (50%+ off on fair terms) or SOLID (30–49% off) — plus a note when a price only covers the first payment or renews higher.

## The site

`app/` is plain static files with no build step and no network requests: open `app/index.html` in a browser, or serve it with `node serve.ts` (http://localhost:8080).

- Search across title, store, category and description
- Filters by category, store, verdict and minimum discount
- Sort by biggest discount, lowest price, best verdict or name
- A page for every deal on `#/deal/<id>`, and shareable filtered views on `#/top/<min>` (e.g. `#/top/50` for 50% off or more)
- Layouts for desktop and phone

## Hand in

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` into the output directory and writes `dossier.json` with the kit's vendored `buildDossier`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Screenshots in `screenshots/` are real renders of this site in a browser: the board on desktop, the 50%-off view, one deal page, and the board on a phone.
