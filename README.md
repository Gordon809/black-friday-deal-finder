# DealDrop — Black Friday Deal Finder 2026

[![make.fun](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/Gordon809/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/Gordon809/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

A dark-and-neon Black Friday deal finder with **56 real deals** from Amazon,
Best Buy, Dell, Dyson and Walmart — every price read live on 28 November 2026.

## What it does

- **Real deals only**: each card shows the product, store, sale price vs usual
  price, the discount % (computed from the two prices, so it always adds up),
  a link to the product at the store, when the price was checked, and where it
  was read.
- **An honest verdict on every deal**: NEW LOW, STRONG PRICE or ROUTINE SALE,
  with the evidence next to it — including the deals that are *not* great
  (e.g. the Dyson V12 was already $439.99 in October, so Black Friday adds
  only ~$40).
- **Search, filters and sorting**: search box, category chips, store filter,
  minimum-discount filter, and sort by biggest discount (default), biggest
  savings, price or name.
- **Save favorites**: tap the star on any card; favorites persist in
  localStorage and have their own view.
- **Deal detail view**: click a product name for the full breakdown
  (`#/deal/<id>`).
- **Mobile-first**: clean single-column layout at 360px, grid up to 4 columns
  on desktop. No network requests at runtime — the deals ship as data in
  `app/`.

## How the prices were checked

Every price was read on **28 November 2026** — either on the store's own
product page (Dell XPS 13, HP OmniBook 5, Switch 2 bundle and Logitech
MX Master 3S were read live on the store pages at 13:44 WIB) or in a deals
source that names the store. Each deal records its source and check time.
Prices move fast on Black Friday — always confirm on the store page before
buying.

## Run it

```sh
# serve the static site
python3 -m http.server 8080 --directory app
# then open http://localhost:8080
```

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22 stdlib only) copies `app/` and `screenshots/` to the
output directory and writes `dossier.json` with the vendored make.fun
library (`vendor/makefun-frontend.ts`, unchanged from the kit).

## Layout

- `app/index.html` — page shell
- `app/style.css` — dark + neon styling, mobile-first
- `app/data.js` — the 56 verified deals
- `app/filters.js` — filtering and sorting rules
- `app/render.js` — deal cards, stats bar
- `app/favorites.js` — localStorage favorites
- `app/detail.js` — hash-route detail view
- `app/main.js` — wiring: state, controls, routing
- `main.ts` — hand-in program
- `screenshots/` — renders of the running site

Built for the [Black Friday Deal Finder bounty](https://make.fun/bounty/black-friday-deal-finder-01)
on [make.fun](https://make.fun/r/5g7k5t7n).
