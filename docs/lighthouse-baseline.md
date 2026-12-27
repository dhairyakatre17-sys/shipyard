# Production baseline

The Part 2 production build was measured with Lighthouse 13.9.1 using mobile emulation on a GitHub Actions runner.

- Performance 89/100
- Largest Contentful Paint 2.1 s
- Total Blocking Time 410 ms
- Image delivery estimated savings 42 KiB
- LCP request discovery needed improvement
- Render-blocking requests estimated savings 100 ms

The deployment preloads the first product photograph and serves responsive, compressed WebP variants. Product cards use native lazy loading.
