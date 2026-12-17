import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { readFileSync } from 'node:fs';
import { extname, join } from 'node:path';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const root = new URL('..', import.meta.url).pathname;
const site = join(root, '_site');
const licenses = JSON.parse(readFileSync(join(root, 'src/_data/licenses.json'), 'utf8'));
const listings = JSON.parse(readFileSync(join(root, 'listings.json'), 'utf8'));
const byId = new Map(listings.map(listing => [listing.id, listing]));

const skipped = [
  'hayward-construction-group-jacksonville',
  'top-dog-marine-construction-orange-park',
  'barnett-southern-corporation-washington',
  'construction-technology-inc-west-palm-beach',
  'thaler-construction-dba-island-marine-contractors-tavernier',
  'coastal-marine-group-jacksonville',
  'waterfront-marine-construction-cape-coral',
  'the-foam-guys-miramar'
];

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8'
};

const ids = Object.keys(licenses);
assert.ok(ids.length > 0, 'licenses.json has entries');
for (const id of skipped) {
  assert.equal(licenses[id], undefined, id + ' is flagged and must not have a badge');
  assert.ok(byId.has(id), id + ' is a real listing');
}

for (const [id, license] of Object.entries(licenses)) {
  const listing = byId.get(id);
  assert.ok(listing, 'license key matches a listing: ' + id);
  assert.equal(listing.state, 'FL', id + ' is a Florida listing');
  assert.equal(license.status, 'active', id + ' status');
  assert.equal(license.checked, '2026-12-17', id + ' checked date');
  assert.match(license.license_number, /^[A-Z]{2,4}\d+$/, id + ' license number');
  assert.ok(license.license_type && !/no match/i.test(license.license_type), id + ' license type');
  assert.match(license.source_url, /^https:\/\/www2\.myfloridalicense\.com\/sto\/file_download\/extracts\/(CONSTRUCTIONLICENSE_1|lic08el)\.csv$/);
  const html = readFileSync(join(site, 'listing', id, 'index.html'), 'utf8');
  const line = `FL license verified: ${license.license_type} ${license.license_number}, active as of Dec 17, 2026`;
  assert.ok(html.includes(line), id + ' listing page line');
  assert.ok(html.includes('href="https://www.myfloridalicense.com/wl11.asp"'), id + ' verify link');
  assert.equal(/unlicensed/i.test(html), false, id + ' must not say unlicensed');
}

for (const id of skipped) {
  const html = readFileSync(join(site, 'listing', id, 'index.html'), 'utf8');
  assert.equal(html.includes('FL license verified'), false, id + ' listing page stays unmarked');
  assert.equal(/unlicensed/i.test(html), false, id + ' must not say unlicensed');
}

const unmarked = 'cape-coral-seawall-cape-coral';
assert.equal(licenses[unmarked], undefined);
const unmarkedHtml = readFileSync(join(site, 'listing', unmarked, 'index.html'), 'utf8');
assert.equal(unmarkedHtml.includes('FL license verified'), false);
assert.equal(/unlicensed/i.test(unmarkedHtml), false);

const about = readFileSync(join(site, 'about', 'index.html'), 'utf8');
assert.ok(about.includes('Florida license badges use the Florida DBPR public license data, checked December 17, 2026.'));

function server() {
  return createServer(async (req, res) => {
    try {
      let path = decodeURIComponent((req.url || '/').split('?')[0]);
      if (path.endsWith('/')) path += 'index.html';
      const filePath = join(site, path.replace(/^\//, ''));
      const body = await readFile(filePath);
      res.writeHead(200, { 'Content-Type': MIME[extname(filePath)] || 'application/octet-stream' });
      res.end(body);
    } catch {
      res.writeHead(404).end('Not found');
    }
  });
}

const sampleId = 'treasure-coast-barge-inc-stuart';
const sample = licenses[sampleId];
const http = server();
await new Promise(resolve => http.listen(0, '127.0.0.1', resolve));
const { port } = http.address();
const base = `http://127.0.0.1:${port}`;
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });

async function fits(label) {
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  assert.ok(overflow <= 1, label + ' fits a 390px viewport, overflow ' + overflow);
}

try {
  await page.goto(base + '/listing/' + sampleId + '/', { waitUntil: 'networkidle' });
  const line = page.getByRole('link', { name: `FL license verified: ${sample.license_type} ${sample.license_number}, active as of Dec 17, 2026` });
  await line.waitFor();
  assert.equal(await line.getAttribute('href'), 'https://www.myfloridalicense.com/wl11.asp');
  const box = await line.boundingBox();
  assert.ok(box && box.width < 360, 'verified line stays within the mobile column');
  await fits('listing page');
  await page.screenshot({ path: '/tmp/fl-license-listing-390.png', fullPage: false });

  await page.goto(base + '/fl/alachua/', { waitUntil: 'networkidle' });
  const badges = page.locator('.card .license-number', { hasText: 'FL license verified' });
  assert.equal(await badges.count(), 2);
  await badges.first().waitFor();
  const badgeBox = await badges.first().boundingBox();
  assert.ok(badgeBox && badgeBox.width < 220, 'card badge stays small');
  await fits('city cards');
  await page.screenshot({ path: '/tmp/fl-license-cards-390.png', fullPage: false });

  await page.goto(base + '/?q=Alachua', { waitUntil: 'networkidle' });
  await page.locator('#matches .license-number', { hasText: 'FL license verified' }).first().waitFor();
  assert.equal(await page.locator('#matches .license-number', { hasText: 'FL license verified' }).count(), 2);
  await fits('search cards');

  await page.goto(base + '/listing/hayward-construction-group-jacksonville/', { waitUntil: 'networkidle' });
  assert.equal(await page.getByText('FL license verified').count(), 0);
  assert.equal(await page.getByText(/unlicensed/i).count(), 0);
  await fits('skipped listing');

  await page.goto(base + '/about/', { waitUntil: 'networkidle' });
  await page.locator('#how-we-verify').waitFor();
  await fits('about page');
  console.log('Playwright checks passed at 390px for ' + ids.length + ' verified listings.');
} finally {
  await browser.close();
  http.close();
}
