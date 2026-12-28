# Verify Dock Repair Pros

Done means a visitor can find, check and contact a real contractor on https://dockrepairpros.com/ in a real browser, with the current `main` deployed.

Mocks, fixtures, sample listings and canned responses do not count as passing. Use the real `listings.json` and `src/_data/licenses.json`. All steps are read-only checks unless marked otherwise.

## Steps

1. **Build:** run `npm install`, then `npm run build`. Expect `Processing 272 listings across 26 states`, `Build complete!`, and output in `_site/`.
2. **License test:** run `npx playwright install chromium` once, then `npm test` (needs step 1 first). Expect `Playwright checks passed at 390px for 67 verified listings.` This tests the local build, so it does not replace the live steps.
3. **Local site:** run `npm run serve` and open the URL it prints (Eleventy defaults to http://localhost:8080/). Do this before any push.
4. **Deploy status:** run `gh run list --workflow deploy.yml --branch main --limit 1`. Expect `success` on the latest `main` commit. Pushing to `main` deploys the live site: **only with Jason's OK**.
5. **Home and search:** open https://dockrepairpros.com/, search `Alachua`. Expect the URL `/?q=Alachua` and two contractor cards, both marked "FL license verified". Repeat with ZIP `32615`.
6. **Browse:** go from Home to https://dockrepairpros.com/fl/ to https://dockrepairpros.com/fl/alachua/ to a listing. On the state page, filter by city name and by service.
7. **License badge:** open https://dockrepairpros.com/listing/treasure-coast-barge-inc-stuart/. Expect license `SCC131154525`, "active as of Dec 17, 2026", and a link to `myfloridalicense.com`. Look the number up there and confirm it is still active.
8. **Contact links:** on that listing, confirm the Call button uses a `tel:` link with the number shown, and that Visit website opens the business's own site. Do not place the call.
9. **Backlink badge:** open "Embed your FL License Verified badge" and click Copy HTML. Expect the button to say "Copied". Paste into a blank local HTML file, open it, and click through to the same listing.
10. **Claim flow:** at https://dockrepairpros.com/claim-listing/ search `Treasure Coast Barge` and click Claim this listing. Expect the claim dialog to open on the listing page. Stop before sending.
11. **Get featured:** open https://dockrepairpros.com/get-featured/. Expect $99 for 12 months, a working preview, and a purchase button that opens Stripe checkout. Paying: **only with Jason's OK**.
12. **Forms:** send one real claim, one featured question and one listing request. Expect `/thank-you/?type=claim`, `featured` or `listing`, and an email from Web3Forms for each. **Only with Jason's OK.**
13. **Root files:** open https://dockrepairpros.com/llms.txt, https://dockrepairpros.com/robots.txt and https://dockrepairpros.com/sitemap.xml. Expect 501 sitemap URLs (including `/cape-coral-dock-permits/`, `/fl/dock-permit-rules/`, and `/fl/cape-coral/get-quotes/`), and state, city and listing counts in `llms.txt` that match the build.
14. **Cape Coral permits:** open https://dockrepairpros.com/cape-coral-dock-permits/. Expect 1,849 Marine Improvement permits, the top-15 dock/lift leaderboard, FAQ JSON-LD, a homeowner quote CTA, and no page-level horizontal overflow at 390px.
14b. **Florida dock permit rules:** open https://dockrepairpros.com/fl/dock-permit-rules/. Expect the which-path table, FAQ JSON-LD, source links to F.S. 403.813 / 62-330.051 / the FDEP fact sheet, and no page-level horizontal overflow at 390px.
15. **Cape Coral quote request:** open https://dockrepairpros.com/fl/cape-coral/get-quotes/. Expect a 4-step form with JavaScript, or one full form without JavaScript. Confirm the honeypot, consent text, privacy link, optional email, required phone, and that the page does not show a Dock Repair Pros phone number. Confirm a failed send stays on the page with the answers kept. Submit only with Jason's OK, using name `TEST - ignore`. Expect `/thank-you/quote/` and a Web3Forms email whose subject starts with `[homeowner lead] Cape Coral:`. Confirm the thank-you page still tells the truth with JavaScript off. Also confirm a Request a quote CTA on `/fl/cape-coral/` and on a Cape Coral listing such as `/listing/honc-docks-lifts-cape-coral/`, and that `/fl/miami/` has no quote CTA.

Do not run `node scripts/test-web3forms.mjs` as a routine check. It sends real submissions, and it still looks for fields and a button the pages no longer have.

## Edge cases

- [ ] A search with no matches (`zzzz`) shows a clear message and links to real cities.
- [ ] A search for `<b>test</b>` appears as plain text.
- [ ] https://dockrepairpros.com/listing/hayward-construction-group-jacksonville/ has no verified badge and never says "unlicensed".
- [ ] A made-up URL shows the 404 page with a search box and state list.
- [ ] At 390px wide, nothing scrolls sideways and the bottom action bar does not cover forms.
- [ ] With JavaScript off, state, city and listing pages still work.
- [ ] Each form has a hidden, unchecked `botcheck` honeypot (inspect only).

## Report

Record PASS, FAIL or SKIPPED for each step, with one line of evidence (URL, command output or screenshot path).
