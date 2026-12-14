# Dock Repair Pros

Directory site for dock repair and dock building companies. Built from the [Blazefit/directory-template](https://github.com/Blazefit/directory-template) (Eleventy + `site.config.json` + `listings.json`).

**Live (GitHub Pages):** https://blazefit.github.io/dockrepairpros/

**Future custom domain:** https://dockrepairpros.com (not live yet; do not add a `CNAME` file until the domain is owned)

## Quick Start

```bash
npm install
npm run build
npm run serve
```

Build output is in `_site/`.

## Configuration

Edit `site.config.json`:

| Field | Purpose |
| --- | --- |
| `siteName` / `serviceName` / `servicePlural` | Brand and copy |
| `niche` / `serviceTypes` | Niche label and common services shown on the home/about pages |
| `domain` + `basePath` | Canonical URL, sitemap, robots, FormSubmit `_next` redirects |
| `contactEmail` | FormSubmit recipient (placeholder until a real inbox is ready) |
| `colors` | CSS variables injected in the base layout |
| `isDemo` | When `true`, shows the demo banner (keep `false` for this site) |

### Switching from GitHub Pages path to custom domain

When `dockrepairpros.com` is ready, change **only** `site.config.json` (then rebuild/redeploy):

```json
{
  "domain": "https://dockrepairpros.com",
  "basePath": ""
}
```

Optionally add a `CNAME` file with `dockrepairpros.com` for GitHub Pages custom-domain DNS. **Do not add CNAME until the domain is owned.**

Current GitHub Pages settings:

```json
{
  "domain": "https://blazefit.github.io",
  "basePath": "/dockrepairpros"
}
```

## Listings

Put real businesses in `listings.json` (JSON array). Ship with `[]` until data arrives. The build only generates state, city, and listing pages when listings exist, so empty data produces no empty location pages.

Each listing should include `services` (comma-separated), `source`, and `last_verified` so listing pages can show services offered, attribution, and verification date. Optional `license` and `license_source_url` fields show a license line on the listing page when present.

Example shape:

```json
[
  {
    "id": "acme-dock-repair-cape-coral",
    "name": "Acme Dock Repair",
    "services": "Dock repair, Floating docks, Boat lifts (install / repair)",
    "address": "123 Harbor Ave",
    "city": "Cape Coral",
    "state": "FL",
    "zip": "33904",
    "phone": "(239) 555-0100",
    "website": "https://example.com",
    "description": "Local dock repair and marine construction.",
    "featured": false,
    "claimed": false,
    "license": "CBC1234567",
    "license_source_url": "https://example.com/license-lookup",
    "source": "Google Maps",
    "source_url": "",
    "last_verified": "2026-03-01"
  }
]
```

## Forms

Claim listing and Get Featured forms use [FormSubmit](https://formsubmit.co/). Recipient is `contactEmail` in `site.config.json`. The `_next` thank-you redirect is built with `domain` + `basePath`.

## Deploy

GitHub Actions builds on every push/PR to `main` and deploys to GitHub Pages on pushes to `main` (source: GitHub Actions).

```bash
npm run build
git add .
git commit -m "Update directory content"
git push origin main
```

## Project Structure

```
├── .github/workflows/deploy.yml
├── site.config.json
├── listings.json
├── build.js
├── .eleventy.js
└── src/
    ├── index.njk
    ├── _layouts/
    ├── _data/
    ├── css/
    ├── js/
    └── pages/
```

## License

MIT (same as the shared directory template)
