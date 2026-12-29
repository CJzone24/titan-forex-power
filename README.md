# TITAN Forex Power

A mobile-friendly Forex market intelligence workspace designed for Android Chrome. The recommended deployment is Cloudflare Pages with a Pages Function (Worker runtime) for the API.

## Included in this starter

- Responsive dark dashboard.
- TradingView advanced chart embed with major FX pairs and 1m chart default (select 1m/5m in chart controls).
- Links to FXSSI Current Ratio, FXSSI Order Book Snapshots, Dukascopy SWFX sentiment and Myfxbook Community Outlook.
- Honest data status: no buyer/seller percentages are invented or scraped.
- Local watchlist and price-level reminder notes.
- Cloudflare Worker `/api/status` health endpoint.
- PWA manifest and basic offline shell caching.

## Data limitations

This starter does **not** claim to have a consolidated live Forex buyer/seller feed. FXSSI, Dukascopy and Myfxbook publish different measures, with different refresh rates, access conditions and reuse permissions. The sentiment panel links to their official pages rather than copying or fabricating numbers. TradingView charts are embedded from TradingView; their availability and terms are controlled by TradingView.

The reminder feature stores notes in the current browser only. It does not monitor market prices in the background and does not issue broker orders.

## Run locally

Requires Node.js 20+.

```bash
npm install
npm run dev
```

## Deploy to Cloudflare Pages (recommended)

1. Create a GitHub repository and upload the extracted project files.
2. In Cloudflare, open **Workers & Pages** → **Create application** → **Pages** → **Connect to Git**.
3. Select your GitHub repository.
4. Framework preset: **None**.
5. Build command: `npm run build`.
6. Build output directory: `dist`.
7. Root directory: `/` (repository root).
8. Save and deploy. Cloudflare Pages automatically deploys the `functions/api/status.js` endpoint as a Pages Function (Worker runtime).

For a separate standalone Worker deployment instead, use `worker.js` and `wrangler.toml`:

```bash
npm install
npx wrangler login
npm run deploy
```

## Android Chrome

After deployment, open the Cloudflare URL in Chrome. Use Chrome menu → **Add to Home screen** or **Install app** if offered.

## Next development milestone

To display real buyer/seller percentages inside this dashboard, choose a provider that explicitly offers API access and redistribution rights for the required instruments and refresh interval. Add the provider credentials as Cloudflare Worker secrets; never put secret keys in browser JavaScript or commit them to GitHub.
