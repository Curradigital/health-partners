# Health Partners website

Next.js 16 / React 19 marketing website, Formspree enquiries and appointment requests, and a Gemini health-information assistant. Node.js 24 is configured for Vercel.

## Local commands

```text
npm ci
npm run dev
npm run check
npm run build
npm run start
```

`npm run check` runs lint, route generation, TypeScript and request-security tests. Public pages are prerendered; the assistant runs as a Node.js API function. This is not a static-export project.

## Vercel setup

1. Import this repository into Vercel as a Next.js project. Use the repository root, Node.js 24.x, `npm ci`, and `npm run build`. Keep the default output-directory setting.
2. Set `GEMINI_API_KEY` and `GEMINI_MODEL=gemini-3.6-flash` in Vercel's production environment. Keep the key server-only; do not prefix it with `NEXT_PUBLIC_`.
3. Configure shared request limiting before public traffic: connect an Upstash Redis database and set `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`. The API then enforces 10 requests per client per minute and 100 total per minute across instances. Redis failure fails closed. Without Redis, only per-instance fallback limits apply; use an equivalent Vercel Firewall limit if you choose that alternative. Configure Gemini project quotas and billing alerts separately.
4. Set the Formspree form's allowed domains and confirm delivery to the intended business inbox. Claude's forms currently target `https://formspree.io/f/xbgjpyoo`. Both flows have been tested with intercepted requests; no live submissions were sent during this audit.
5. Add `www.healthpartners.co.bw` in Vercel Domains, follow the DNS records shown by Vercel, and redirect the apex domain to `www`. The canonical and sitemap host is configured in `src/content/site.ts`. Do not overwrite unrelated DNS records.
6. Deploy a preview and verify navigation, images, assistant, forms, mobile layout and response headers. Vercel preview deployments emit noindex directives. Deploy production after the business confirms its content and website notices.
7. Check HTTPS and the production canonical URLs, then submit `https://www.healthpartners.co.bw/sitemap.xml` in Google Search Console. Search Console verification and DNS changes require the owner's accounts.

Local `.env` files are excluded from deployments. Clerk, Supabase and Magnific credentials are not required by the current public site. The unauthenticated `/api/upscale` endpoint has been removed. The old `/knowledge-hub` URL permanently redirects to `/`.

## Images

`npm run optimize:images` uses installed `ffmpeg` and `ffprobe` binaries. It converts JPEG/PNG assets to WebP when smaller, preserves PNG transparency using lossless encoding, limits oversized dimensions, and retains compatible JPEG/PNG formats for social sharing and the app icon. Small SVGs stay as vectors.

Original raster files are backed up under `.local/image-originals` before replacement. That directory is excluded from Git and Vercel. The deployment uses 2.79 MiB of raster assets versus 9.42 MiB before compression, a 70.4% reduction. Per-file sizes are in `reports/image-optimization.json`. Do not re-export old originals into `public` without running the optimizer and checking the references.

## Verification and limits

The production build, HTTP and browser audits, image report, security tests and local Lighthouse results are summarized in `reports/launch-readiness.md`. Lighthouse JSON and HTML files are available in `reports`; these are local lab measurements, not live traffic metrics.

The Content Security Policy allows Next.js inline hydration scripts so pages can remain prerendered. It blocks eval in production, unapproved external scripts, framing, plugins and unexpected form destinations. It is not a nonce-based strict CSP. The assistant safely renders text rather than HTML and does not write chat messages to a database or local storage.

Website notices describe the implemented services and data flows; the owner must confirm that they match business practices and applicable obligations before publishing. Form delivery, Vercel account limits, DNS, TLS issuance, Search Console verification and real-user performance cannot be confirmed from a local build.
