# melindaputman.music

Site for Melinda Putman, pianist and composer. Built with Astro, hosted on Cloudflare Workers.

## Edit content

- **Songs, videos and albums (with the links in each Listen and Buy menu):** `src/data/catalog.ts` (order in the file = order on the site). Cover images go in `src/assets/images/`.
- **Menu, tagline and streaming links:** `src/data/site.ts`
- **About text and facts:** `src/pages/index.astro`
- **Old WordPress addresses (301s):** `public/_redirects`

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Local site; the form only simulates success |
| `npm run build` | Builds to `dist/` |
| `npm run preview:worker` | Build + local Worker and database, to test the form (run `npm run db:migrate:local` once first) |
| `npm run leads` | Latest messages saved in D1 |

Pushing to `main` deploys to production. Go-live steps: `docs/DEPLOYMENT.md`.
