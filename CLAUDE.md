# melindaputman.music: site notes

Converted from WordPress (Breakdance) in December 2026. How to edit it: `README.md`. Go-live steps: `docs/DEPLOYMENT.md`.

- The old single song, album and product pages were blank, so they 301 to `/songs/`, `/albums/` and `/shop/` (owner's decision, 2026-12-29).
- Content is edited in `src/data/catalog.ts`; there is no admin (owner's decision, 2026-12-29).
- The "For Exodus To Peace" MP4 (148 MB) is in the R2 bucket `melindaputman-media` at `media.melindaputman.music`. `.env.development` (git-ignored) points `astro dev` at another copy.
- GA4 `G-ZBK0PDD282` runs through Cloudflare Zaraz. Search Console is verified by a DNS TXT record: do not delete it.
- Turnstile protects the contact form and fails closed: an empty or wrong `TURNSTILE_SECRET` rejects every message. The form only works on melindaputman.music, not on workers.dev.
- The original had no footer, so there is none here.
- Outside links open in the **same tab**, so the browser's Back button returns to the site (owner's request, 2026-12-09 and 2027-01-01). This is an exception to the all-sites new-tab rule: do not add `src/middleware.ts` or `target="_blank"` here.
- *Sunset Moon* is **2019**, its public release date, confirmed by Melinda (2027-01-02). Streaming sites show October 2018 because that is when it was added to them: do not "correct" it to 2018.
