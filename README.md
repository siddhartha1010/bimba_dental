# Bimba Dental Studio website

Next.js 16 (App Router) site for Bimba Dental Studio, Babachowk, Mulpani, Kathmandu.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Editing content

- **Clinic details** (phone, WhatsApp, hours, opening date, doctor, address, map coordinates): `src/lib/site.ts`.
  Values in `[brackets]` are placeholders. They show on the page, but are left out of the Google structured data until you replace them.
- **Services** (text, keywords, SEO descriptions): `src/lib/services.ts`. Each service gets its own page at `/services/<slug>`.
- **FAQ**: `src/lib/faqs.ts`.
- **Photos**: replace the placeholder blocks in `src/app/page.tsx` with `next/image` using files in `public/`.

## SEO included

- Per-page titles, descriptions, keywords, canonical URLs, Open Graph and Twitter cards
- Generated Open Graph image (`/opengraph-image`), `robots.txt`, `sitemap.xml`, web manifest, favicon
- JSON-LD: `Dentist` (local business), `FAQPage`, `MedicalProcedure` and breadcrumbs per service
- `lang="en-NP"`, Nepal geo meta tags, Nepali-language name and keywords
- All pages statically prerendered

## Deploying

Set `NEXT_PUBLIC_SITE_URL` to the real domain (e.g. `https://bimbadental.com.np`) before building.
After launch: create a Google Business Profile for the clinic, then submit the sitemap in Google Search Console.
