# Go-live steps

All done: live since 2026-12-29. Kept as a record of how the site is set up.

| # | Step | Who |
| --- | --- | --- |
| 1 | commit, create `sprywebtech-dev/melindaputman-site` and push | Claude (after approval) |
| 2 | create D1 `melindaputman-leads`, put its ID in `wrangler.jsonc`, run `npm run db:migrate` | Claude |
| 3 | create R2 bucket `melindaputman-media` and upload `exports/media/for-exodus-to-peace.mp4` | Claude |
| 4 | R2 bucket → Settings → Custom Domains → `media.melindaputman.music`, then check that the video plays | User |
| 5 | Workers & Pages → Import `melindaputman-site`; Worker name `melindaputman`, build `npm run build`, deploy `npx wrangler deploy` | User |
| 6 | Secrets `BREVO_API_KEY` and `FORM_RECIPIENTS` (dashboard or a separate terminal) | User |
| 7 | Brevo: authenticate `melindaputman.music` (keep the DKIM CNAMEs on DNS only) | User + Claude |
| 8 | Test the form and redirects on workers.dev | Claude + User |
| 9 | Custom domains `melindaputman.music` and `www`; www → root redirect; Always Use HTTPS. Replaces the WordPress site | User |
| 10 | Turnstile: widget for both hostnames, site key to Claude, secret `TURNSTILE_SECRET` | User + Claude |
| 11 | Web Tag Management → Google Analytics 4, `G-ZBK0PDD282`, Pageviews + Events, Auto-inject OFF | User |
| 12 | Search Console: submit `/sitemap-index.xml` | User |
