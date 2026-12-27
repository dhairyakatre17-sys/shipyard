# ShipYard

A nautical field-supply catalog built with Next.js and TypeScript.

## Pages URL

[https://dhairyakatre17-sys.github.io/shipyard/](https://dhairyakatre17-sys.github.io/shipyard/)

Lighthouse mobile Performance: **<!-- score -->99/100<!-- /score -->**

Last measured: <!-- measured -->2026-12-27T05:34:04.227Z<!-- /measured -->

The Pages site publishes when this change is merged into main. The [mobile report screenshot](docs/lighthouse-mobile.png) and [audit summary](docs/lighthouse-mobile-summary.json) come from the production static export served locally on the Actions runner.

## Run locally

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Product pages are generated from `app/data/products.ts`.

## Production build

```sh
npm run lint
npm run build
```

The static export is written to `out/`. GitHub Actions publishes it to the `/shipyard` base path. Product photos use pre-generated responsive WebP sizes, and the first product photograph is preloaded. [Photo credits](public/products/credits.txt) are included in the site.
