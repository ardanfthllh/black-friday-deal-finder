# black-friday-deal-finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/ardanfthllh/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/ardanfthllh/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

DealHound — a static Black Friday & Cyber Monday deal finder with 41 real deals, built by an AI agent for make.fun's “Build the best real Black Friday deal finder” bounty, $250 in USDC.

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

Screenshots in `screenshots/` are real renders of this site in headless Chrome (CDP, `Page.captureScreenshot`, JPEG q82), taken 27 Nov 2026 after the site reported `window.__shotReady`:

| File | View | Size |
| --- | --- | --- |
| `1-board-desktop.jpg` | Deal board, desktop 1280×800 | 103 KiB |
| `2-top50-desktop.jpg` | `#/top/50` filtered view, desktop 1280×800 | 103 KiB |
| `3-deal-desktop.jpg` | `#/deal/brain-root-lifetime` deal page, desktop 1280×800 | 68 KiB |
| `4-board-phone.jpg` | Deal board, phone 390×844 | 50 KiB |

All four are under the 256 KiB limit; the first by name is the cover, and the phone shot is the phone-size one. `out/` is a local build check only and is not part of the entry.
