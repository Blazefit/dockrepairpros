# Dock Repair Pros: Product

A free directory of dock repair companies, dock builders and marine contractors at https://dockrepairpros.com/. It has 272 listings in 26 states. It is a static Eleventy site on GitHub Pages, built from `listings.json` and `site.config.json`.

## Who uses it

- **Property owners** looking for a local dock contractor. No account. In Cape Coral they can also send a quote request, which is shared with a local licensed marine contractor.
- **Contractors** who want to claim, correct, add or promote a listing.

## Main flows

- **Find:** search by city, ZIP, business or service, or browse state, then city, then listing. Call or visit the business directly.
- **Cape Coral quote request:** homeowners can send a short request at `/fl/cape-coral/get-quotes/`. The request is shared with a local licensed marine contractor. Contractors may pay for access to requests in that area. The directory does not perform the work or promise a number of quotes.
- **Claim or add:** find a listing and request access, or request a new standard listing. Both are free and reviewed by a person.
- **Get featured:** pay $99 once for 12 months through Stripe, then email the business name and city. No auto-renew.
- **Link back:** copy a badge from a listing page and paste it into the contractor's own site.

## Non-negotiables

- **Real businesses only.** Every listing keeps its `source` and `last_verified` date. Never commit sample data. Never empty `listings.json`, even though the older `TESTING.md` says to.
- **License badges need proof.** Show one only for an active match to Florida DBPR data in `src/_data/licenses.json`, with the date checked. If there is no match, show no badge. Never call a business unlicensed.
- **Paid means labeled.** Featured listings always say "Featured · Paid placement". Payment changes visibility only. Never sell an exclusive first position or promise calls or jobs.
- **No endorsement.** Listed, claimed or featured does not mean licensed or vetted. No reviews or ratings.
- **Privacy.** No analytics, ad trackers or tracking cookies. Searches and preview images stay in the browser. Business form details are used only to reply, verify and maintain listings, and are never sold. Homeowner quote requests are shared with a local licensed marine contractor who may pay for access to requests in that area, so they can contact the homeowner about that project. Requests are not sold as a list or used for unrelated marketing. Honor correction and removal requests.
- **Approval.** Pushing to `main` publishes the site. Pushes, real form submissions, payments and outreach need Jason's OK.
- **Forms** keep the `botcheck` honeypot.
