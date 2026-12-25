# Dock Repair Pros

Directory site for dock repair and dock building companies. Built from the [Blazefit/directory-template](https://github.com/Blazefit/directory-template) (Eleventy + `site.config.json` + `listings.json`).

**Live:** https://dockrepairpros.com

**GitHub Pages project URL (legacy path):** https://blazefit.github.io/dockrepairpros/ (redirects once the custom domain is set)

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
| `domain` + `basePath` | Canonical URL, sitemap, robots, form redirect URLs |
| `forms` | Web3Forms endpoint, public access key, from-name and email subjects |
| `colors` | CSS variables injected in the base layout |
| `isDemo` | When `true`, shows the demo banner (keep `false` for this site) |

### Custom domain

The site is configured for the apex custom domain:

```json
{
  "domain": "https://dockrepairpros.com",
  "basePath": ""
}
```

`src/CNAME` contains `dockrepairpros.com` and is copied into the deployed site root for GitHub Pages.

DNS (owned): apex A records to GitHub Pages (`185.199.108.153`–`185.199.111.153`), `www` CNAME to `blazefit.github.io`.

If you temporarily need the project-pages path again:

```json
{
  "domain": "https://blazefit.github.io",
  "basePath": "/dockrepairpros"
}
```

(and remove or stop publishing the `CNAME` file).

## Listings

Put real businesses in `listings.json` (JSON array). The build only generates state, city, and listing pages when listings exist.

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

Claim listing, Get Featured, new-listing and Cape Coral homeowner quote forms use [Web3Forms](https://web3forms.com/) (`https://api.web3forms.com/submit`). The endpoint, public access key, from-name and subjects live in `site.config.json` → `forms`. Each form includes a `botcheck` honeypot and redirects to `/thank-you/?type=featured|claim|listing`. The Cape Coral quote form redirects to `/thank-you/quote/`. The Cape Coral quote form lives at `/fl/cape-coral/get-quotes/`.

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
    ├── CNAME
    ├── index.njk
    ├── _layouts/
    ├── _data/
    ├── css/
    ├── js/
    └── pages/
```

## License

MIT (same as the shared directory template)
