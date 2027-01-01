import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const robots = readFileSync(join(root, '_site', 'robots.txt'), 'utf8');
const sitemap = readFileSync(join(root, '_site', 'sitemap.xml'), 'utf8');

assert.match(robots, /^User-agent: \*$/m, 'robots.txt keeps User-agent: *');
assert.match(robots, /^Allow: \/$/m, 'robots.txt keeps Allow: /');
assert.match(robots, /^Disallow: \/\*\?$/m, 'robots.txt disallows query-string URLs');
assert.match(robots, /^Sitemap:\s+https?:\/\/\S+$/m, 'robots.txt keeps Sitemap line');

const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
assert.ok(locs.length > 0, 'sitemap.xml has loc entries');
assert.equal(locs.some(loc => loc.includes('?')), false, 'sitemap.xml has no query-string URLs');

console.log('robots.txt crawl rules OK');
