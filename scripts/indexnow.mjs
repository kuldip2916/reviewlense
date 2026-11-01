// Tells IndexNow search engines (Bing, Yandex, Seznam and others) that the
// site's pages changed, so they recrawl in minutes instead of weeks. Bing's
// index also feeds ChatGPT search and Copilot. Runs from the deploy workflow
// after GitHub Pages publishes, because IndexNow verifies ownership by
// fetching the key file from the live site.
//
// The key is the hex-named .txt file in public/ (copied to dist/ by Vite).
// Never fails the deploy: a missed ping only means slower discovery.

import { readdirSync, readFileSync } from 'node:fs';

const HOST = 'reviewlense.com';

try {
  const keyFile = readdirSync('dist').find((f) => /^[0-9a-f]{32}\.txt$/.test(f));
  if (!keyFile) throw new Error('no IndexNow key file in dist/');
  const key = readFileSync(`dist/${keyFile}`, 'utf8').trim();
  const urlList = [...readFileSync('dist/sitemap.xml', 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'content-type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key, keyLocation: `https://${HOST}/${keyFile}`, urlList }),
  });
  console.log(`IndexNow: submitted ${urlList.length} URLs, HTTP ${res.status}`);
} catch (err) {
  console.log(`IndexNow skipped: ${err.message}`);
}
