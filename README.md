# Sizigy PEVU

Mobile automotive lighting installation website for Lawrence, KS, Topeka, KS, and the Kansas City Metro (KS & MO).

Built with SvelteKit, TypeScript, and `@sveltejs/adapter-vercel`. Public pages and SEO files are prerendered so crawlers receive full HTML.

## Local development

```bash
npm install
npm run dev
```

```bash
npm run check
npm run build
npm run preview
```

## Editable site config

All brand and contact fields live in [`src/lib/site-config.ts`](src/lib/site-config.ts):

| Field | Purpose |
| --- | --- |
| `businessName` | Public brand name (`Sizigy PEVU`) |
| `alternateName` | Expanded brand name (`Precision Electronics Vehicle Upfitting`) |
| `tagline` | Short brand line |
| `domain` | Canonical origin. Set to `https://sizigypevu.com`. Change this one line if the domain changes. |
| `email` | Public email. Leave blank to hide mail links and JSON-LD email. |
| `phone` | Public phone. Leave blank to hide phone links and JSON-LD telephone. |
| `instagramUrl` | Instagram profile URL. Leave blank to hide. |
| `tiktokUrl` | TikTok profile URL. Leave blank to hide. |
| `quoteEndpoint` | Optional Formspree or webhook URL. Leave blank to use the copy / mailto quote flow. |
| `serviceAreas` | Markets listed across the site |
| `availabilityNote` | Scheduling note shown in the footer and LLM files |

Contact and social fields ship as empty strings. The UI and structured data omit blank values instead of showing placeholders.

## Quote form

The `/quote` page works with no backend:

1. The form validates the request in the browser.
2. If `quoteEndpoint` is set, the page POSTs the request there.
3. If `quoteEndpoint` is blank, the page shows a formatted summary with **Copy Quote Details**.
4. If `email` is set, a mailto button is also shown.

## SEO and AI search files

- `/robots.txt` allows general crawlers plus GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, and Google-Extended
- `/sitemap.xml` lists every public HTML route
- `/llms.txt` and `/llms-full.txt` provide structured briefs for AI search tools
- JSON-LD is included for LocalBusiness / AutoRepair, services, FAQ, and breadcrumbs

## Deploy to Vercel

This project is intended for the owner's Vercel account.

1. Import the GitHub repository into Vercel.
2. Framework preset: SvelteKit.
3. Build command: `npm run build`.
4. Connect `sizigypevu.com` in the Vercel project and confirm it matches `domain` in `src/lib/site-config.ts`.
5. If the domain ever changes, update `domain` and redeploy so canonicals, the sitemap, robots.txt, and llms.txt follow the new origin.

No environment variables are required for the default quote flow.

## Content rules

- Quotes only. Do not add public prices.
- Do not add placeholder phone numbers, street addresses, reviews, or ratings.
- Keep contact fields blank until real values are ready.
