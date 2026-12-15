import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { firefox } from 'playwright';

const SITE_ROOT = new URL('../_site/', import.meta.url).pathname;
const PORT = 4173;
const BASE = `http://127.0.0.1:${PORT}`;
const ENDPOINT = 'https://api.web3forms.com/submit';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8'
};

function server() {
  return createServer(async (req, res) => {
    try {
      let path = decodeURIComponent((req.url || '/').split('?')[0]);
      if (path.endsWith('/')) path += 'index.html';
      const filePath = join(SITE_ROOT, path.replace(/^\//, ''));
      const body = await readFile(filePath);
      res.writeHead(200, { 'Content-Type': MIME[extname(filePath)] || 'application/octet-stream' });
      res.end(body);
    } catch {
      res.writeHead(404).end('Not found');
    }
  });
}

async function warmCloudflare(page) {
  await page.goto('https://web3forms.com/', { waitUntil: 'domcontentloaded', timeout: 45000 });
  await page.waitForTimeout(2000);
}

async function withFreshPage(browser, fn) {
  const page = await browser.newPage();
  try {
    await warmCloudflare(page);
    return await fn(page);
  } finally {
    await page.close();
  }
}

async function submitFeatured(page) {
  await page.goto(`${BASE}/get-featured/`, { waitUntil: 'networkidle' });

  const action = await page.getAttribute('#featuredForm', 'action');
  if (action !== ENDPOINT) throw new Error(`featured action was ${action}`);
  const redirect = await page.getAttribute('#featuredForm input[name="redirect"]', 'value');
  if (redirect !== 'https://dockrepairpros.com/thank-you/?type=featured') {
    throw new Error(`featured redirect was ${redirect}`);
  }
  if (!(await page.locator('#featuredForm input[name="botcheck"]').count())) {
    throw new Error('featured missing botcheck');
  }
  if (await page.locator('#featuredForm input[name="_next"]').count()) {
    throw new Error('featured still has FormSubmit _next');
  }

  await page.fill('#business_name', 'Test Dock (ignore)');
  await page.fill('#contact_name', 'Test Contact');
  await page.fill('#email', 'test-dock-ignore@example.com');
  await page.fill('#phone', '5550100123');
  await page.fill('#address', '1 Test Harbor');
  await page.fill('#city', 'Cape Coral');
  await page.fill('#state', 'FL');
  await page.fill('#zip', '33904');
  await page.fill('#services', 'Dock repair');
  await page.fill('#description', 'Playwright verification submit — please ignore.');

  const respPromise = page.waitForResponse(
    (r) => r.url().includes('api.web3forms.com/submit') && r.request().method() === 'POST',
    { timeout: 60000 }
  );
  await page.click('#featuredForm button[type="submit"]');
  const resp = await respPromise;
  if (resp.status() !== 200) throw new Error(`featured status ${resp.status()}`);

  await page.waitForTimeout(2000);
  const url = page.url();
  const okDest = /thank-you\/\?type=featured/.test(url) || /web3forms\.com\/submit\/success/.test(url);
  if (!okDest) throw new Error(`featured unexpected destination ${url}`);

  const localThanks = await page.goto(`${BASE}/thank-you/?type=featured`, { waitUntil: 'domcontentloaded' });
  if (!localThanks || localThanks.status() !== 200) throw new Error('local thank-you not 200');

  console.log('featured OK', { status: resp.status(), postSubmitUrl: url, redirect });
}

async function submitClaim(page) {
  await page.goto(`${BASE}/listing/docks-unlimited-alexander-city/`, { waitUntil: 'networkidle' });

  const action = await page.getAttribute('#claimForm', 'action');
  if (action !== ENDPOINT) throw new Error(`claim action was ${action}`);
  const redirect = await page.getAttribute('#claimForm input[name="redirect"]', 'value');
  if (!redirect.includes('/thank-you/?type=claim')) throw new Error(`claim redirect was ${redirect}`);
  if (await page.locator('#claimForm input[name="_next"]').count()) {
    throw new Error('claim still has FormSubmit _next');
  }

  await page.click('button:has-text("Claim This Listing")');
  await page.waitForSelector('#claimForm', { state: 'visible' });
  await page.fill('#claim_name', 'Test Contact');
  await page.fill('#claim_email', 'test-dock-ignore@example.com');
  await page.fill('#claim_phone', '5550100123');
  await page.fill('#claim_message', 'Playwright verification claim — please ignore.');

  await page.evaluate(() => {
    const form = document.getElementById('claimForm');
    let input = form.querySelector('input[name="business_name"]');
    if (!input) {
      input = document.createElement('input');
      input.type = 'hidden';
      input.name = 'business_name';
      form.appendChild(input);
    }
    input.value = 'Test Dock (ignore)';
  });

  const respPromise = page.waitForResponse(
    (r) => r.url().includes('api.web3forms.com/submit') && r.request().method() === 'POST',
    { timeout: 60000 }
  );
  await page.click('#claimForm button[type="submit"]');
  const resp = await respPromise;
  if (resp.status() !== 200) {
    const body = await resp.text().catch(() => '');
    throw new Error(`claim status ${resp.status()}: ${body.slice(0, 200)}`);
  }

  await page.waitForTimeout(2000);
  const url = page.url();
  const okDest = /thank-you\/\?type=claim/.test(url) || /web3forms\.com\/submit\/success/.test(url);
  if (!okDest) throw new Error(`claim unexpected destination ${url}`);

  console.log('claim OK', { status: resp.status(), postSubmitUrl: url, redirect });
}

const srv = server().listen(PORT);
const browser = await firefox.launch({ headless: true });

try {
  await withFreshPage(browser, submitFeatured);
  // Separate browser context/page + pause reduces Cloudflare friction between posts.
  await new Promise((r) => setTimeout(r, 8000));
  await withFreshPage(browser, submitClaim);
  console.log('ALL WEB3FORMS PLAYWRIGHT CHECKS PASSED');
} finally {
  await browser.close();
  await new Promise((resolve) => srv.close(resolve));
}
