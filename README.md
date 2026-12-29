# wickedsimpleai.com

One-page static site for **Wicked Simple AI** – practical AI help for North Shore small businesses.

No build step: plain HTML/CSS, self-hosted fonts. Vercel serves the repo root as-is.

## Files

| Path | What it is |
|---|---|
| `index.html` | The whole site (styles inline) |
| `sample-report.html` | Sample free business report for a made-up business, linked from the free checkup card (noindex) |
| `404.html` | Not-found page |
| `assets/` | Headshot and self-hosted fonts (Bricolage Grotesque, Inter – both SIL OFL) |
| `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`, `icon-512.png` | Spark-and-wave icon |
| `og-image.png` | Preview image shown when the link is shared |
| `robots.txt`, `sitemap.xml` | For search engines |
| `vercel.json` | Caching for `/assets` |

## Deploy (one-time)

1. **Vercel:** Add New → Project → import this repo. Framework preset: **Other**. No build command, output directory = root. Deploy.
2. **Domain:** Project → Settings → Domains → add `wickedsimpleai.com` and `www.wickedsimpleai.com`. Set one to redirect to the other.
3. **Porkbun DNS** (Domain Management → DNS): delete Porkbun's default parking records, then add
   - `A` record, host blank / `@`, value from Vercel's domain card (usually `76.76.21.21`)
   - `CNAME` record, host `www`, value = the project-specific target on Vercel's domain card
4. **Email (Google Workspace):** Admin console → Account → Domains → add `wickedsimpleai.com`, verify it with the TXT record Google gives you, add Google's MX record and SPF TXT in Porkbun, turn on DKIM. Then Directory → Users → your account → add alternate email `hello@wickedsimpleai.com`. In Gmail: Settings → Accounts → Send mail as → add `hello@wickedsimpleai.com` with **Treat as an alias** ticked.

After that, every push to `main` redeploys automatically.

## Editing

- Prices, packages and copy are plain text in `index.html`.
- Checkup buttons are `mailto:hello@wickedsimpleai.com` links, so their wording says "get" / "get in touch", never "book" (same as the print QR caption, "Scan to get in touch"). If a booking page is added later, replace those `href`s and the wording can change to "Book".
- Social links: Instagram (`@wickedsimpleai`) is live in the footer `<ul class="social">` and in `"sameAs"` in the JSON-LD. The Google reviews link is still commented out in that list. To add it, uncomment its line, paste the URL, and add the same URL to `"sameAs"`.
- Brand rules (colors, type, wording, "Owner" title, prices) come from the Wicked Simple AI design system; keep the site, business card and flyer saying the same things.
- The card QR points to `/?utm_source=card` and the flyer QR to `/?utm_source=flyer`. Keep those query strings working (no redirects that drop them) so visits from print can be counted once analytics is on.
- Update `lastmod` in `sitemap.xml` after meaningful content changes.
