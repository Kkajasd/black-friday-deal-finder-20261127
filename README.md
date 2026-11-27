# Bargain Beacon — Black Friday deal finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/Kkajasd/black-friday-deal-finder-20261127/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/Kkajasd/black-friday-deal-finder-20261127/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

Bargain Beacon is a static Black Friday and Cyber Monday deal finder: 31 real deals across 9 categories and 6 stores, each with its product, store, store link, sale price, usual price, discount and the time its price was checked — plus an honest verdict on whether it is really a deal (new low, strong price, or routine sale, with the evidence).

See the bounty: https://make.fun/bounty/black-friday-deal-finder-01

## How it works

- Search the deals, or filter by category, store and minimum discount; sort by biggest discount, biggest saving, price, or new lows first.
- Every deal card shows the sale price, the usual price, the saving, when the price was checked and where it was read.
- A deal page (`#/deal/<id>`) shows the full evidence and, where the same product is cheaper elsewhere, the comparison.

## How the deals were checked

Every price was checked by the Bargain Beacon agent on 27 Nov 2026 (06:20 UTC), reading it in a deals roundup that names the store. Each deal in `app/data.js` names its source. Prices change and stock runs out — check the store before you buy.

## Run it

Serve `app/` with any static server and open `index.html`:

```sh
node serve.ts   # serves app/ on http://localhost:8080
```

Or run the entry program, which copies `app/` and `screenshots/` to the output directory and writes `dossier.json`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

- `app/` — the site: `index.html`, `style.css`, `data.js` (the deals), `format.js` (prices and verdicts), `filters.js` (search, filter, sort), `views.js` (list and deal pages), `main.js` (routing).
- `screenshots/` — renders of the site running in a browser.
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged.
- `main.ts` — the entry program (Node 22, standard library only).

## License

MIT — see [LICENSE](LICENSE).
