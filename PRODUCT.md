# Dock Repair Pros: Product

A free directory of dock repair companies, dock builders and marine contractors at https://dockrepairpros.com/. It has 272 listings in 26 states. It is a static Eleventy site on GitHub Pages, built from `listings.json` and `site.config.json`.

## Who uses it

- **Property owners** looking for a local dock contractor. No account or referral form.
- **Contractors** who want to claim, correct, add or promote a listing.

## Main flows

- **Find:** search by city, ZIP, business or service, or browse state, then city, then listing. Call or visit the business directly.
- **Claim or add:** find a listing and request access, or request a new standard listing. Both are free and reviewed by a person.
- **Get featured:** pay $99 once for 12 months through Stripe, then email the business name and city. No auto-renew.
- **Link back:** copy a badge from a listing page and paste it into the contractor's own site.

## Non-negotiables

- **Real businesses only.** Every listing keeps its `source` and `last_verified` date. Never commit sample data. Never empty `listings.json`, even though the older `TESTING.md` says to.
- **License badges need proof.** Show one only for an active match to Florida DBPR data in `src/_data/licenses.json`, with the date checked. If there is no match, show no badge. Never call a business unlicensed.
- **Paid means labeled.** Featured listings always say "Featured · Paid placement". Payment changes visibility only. Never sell an exclusive first position or promise calls or jobs.
- **No endorsement.** Listed, claimed or featured does not mean licensed or vetted. No reviews or ratings.
- **Privacy.** No analytics, ad trackers or tracking cookies. Searches and preview images stay in the browser. Form details are used only to reply, verify and maintain listings, and are never sold. Honor correction and removal requests.
- **Approval.** Pushing to `main` publishes the site. Pushes, real form submissions, payments and outreach need Jason's OK.
- **Forms** keep the `botcheck` honeypot.
