# ShipYard

A nautical field-supply catalog built with Next.js and TypeScript.

## Repository

[ShipYard on GitHub](https://github.com/dhairyakatre17-sys/shipyard)

## Live site

[https://dhairyakatre17-sys.github.io/shipyard/](https://dhairyakatre17-sys.github.io/shipyard/)

Lighthouse mobile Performance: **<!-- score -->96/100<!-- /score -->**

Last measured: <!-- measured -->2026-12-27T05:53:51.556Z<!-- /measured -->

The site is deployed on GitHub Pages. The [successful deployment and verification run](https://github.com/dhairyakatre17-sys/shipyard/actions/runs/52067308621) checked the catalog, styles, images, all six product pages and the missing-product 404. Try the [Wave Runner detail page](https://dhairyakatre17-sys.github.io/shipyard/products/wave-runner/). The [mobile report screenshot](docs/lighthouse-mobile.png) and [audit summary](docs/lighthouse-mobile-summary.json) come from the production static export served locally on the Actions runner.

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

The app uses [next/font/local](app/layout.tsx) for Inter and [next/dynamic](app/components/ReviewsLoader.tsx) to load the reviews chart near the viewport. The [404 page](app/not-found.tsx) handles missing routes.

The static export is written to `out/`. GitHub Actions publishes it to the `/shipyard` base path. Product photos use pre-generated responsive WebP sizes, and the first product photograph is preloaded. [Photo credits](public/products/credits.txt) are included in the site.
