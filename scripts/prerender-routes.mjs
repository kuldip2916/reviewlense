// Renders every page to real HTML at build time.
//
// GitHub Pages serves static files. Before this, every URL returned the same
// empty <div id="root"> shell, so crawlers that don't run JavaScript (GPTBot,
// ClaudeBot, PerplexityBot and most link previews) saw no content and the
// same title on every page. Now each route gets its own index.html with the
// rendered page, its own title, description, canonical, social tags and
// structured data. The browser bundle then hydrates that HTML.
//
// The same route list writes sitemap.xml and llms.txt, so neither can drift
// from what's published. Retired URLs get a redirect stub (GitHub Pages can't
// send real 301s).
//
// Runs after `vite build` (client) and `vite build --ssr src/entry-server.tsx`.

import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { pathToFileURL } from 'node:url';

const ORIGIN = 'https://reviewlense.com';
const DIST = 'dist';
const SSR_DIR = 'dist-ssr';
const SSR_ENTRY = join(SSR_DIR, 'entry-server.js');
const STORE_URL = 'https://chromewebstore.google.com/detail/reviewlens-fake-review-de/ncneomnblmiefoplgpcpkjijkhpafkei';

if (!existsSync(SSR_ENTRY)) {
  console.error(`✗ ${SSR_ENTRY} not found. Did \`vite build --ssr src/entry-server.tsx --outDir ${SSR_DIR}\` run?`);
  process.exit(1);
}

const template = readFileSync(join(DIST, 'index.html'), 'utf8');
const { render, pages, redirects, titles } = await import(pathToFileURL(join(process.cwd(), SSR_ENTRY)).href);

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function headTags(head) {
  const url = head.canonical ? `${ORIGIN}${head.canonical}` : null;
  const image = `${ORIGIN}${head.ogImage ?? '/og-image.png'}`;
  return [
    `<meta name="robots" content="${head.noindex ? 'noindex, follow' : 'index, follow'}" />`,
    url && `<link rel="canonical" href="${url}" />`,
    `<meta property="og:site_name" content="ReviewLens" />`,
    `<meta property="og:type" content="${head.ogType ?? 'website'}" />`,
    `<meta property="og:title" content="${esc(head.title)}" />`,
    `<meta property="og:description" content="${esc(head.description)}" />`,
    url && `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(head.title)}" />`,
    `<meta name="twitter:description" content="${esc(head.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
  ]
    .filter(Boolean)
    .join('\n    ');
}

function buildPage(path, html, head) {
  if (!head.title || !head.description) throw new Error(`${path} rendered without an <SEO> title and description`);
  if (html.length < 500) throw new Error(`${path} rendered almost nothing (${html.length} characters)`);
  const titleRe = /<title>[^<]*<\/title>/;
  const descRe = /<meta name="description" content="[^"]*"\s*\/?>/;
  if (!titleRe.test(template) || !descRe.test(template) || !template.includes('<div id="root"></div>')) {
    throw new Error('dist/index.html no longer has the <title>, description meta or empty #root this script replaces');
  }
  return template
    .replace(titleRe, `<title>${esc(head.title)}</title>`)
    .replace(descRe, `<meta name="description" content="${esc(head.description)}" />\n    ${headTags(head)}`)
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`);
}

const rendered = [];
for (const p of pages) {
  const { html, head } = render(p.path);
  const file = p.path === '/' ? join(DIST, 'index.html') : join(DIST, p.path, 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, buildPage(p.path, html, head));
  rendered.push({ ...p, title: head.title, description: head.description });
}

// Two indexable pages with the same title compete with each other in search.
const seen = new Map();
for (const r of rendered.filter((r) => !r.noindex)) {
  if (seen.has(r.title)) throw new Error(`Duplicate <title> "${r.title}" on ${seen.get(r.title)} and ${r.path}`);
  seen.set(r.title, r.path);
}

for (const [from, to] of Object.entries(redirects)) {
  const file = join(DIST, from, 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  const name = esc(titles[to] ?? `${ORIGIN}${to}`);
  writeFileSync(
    file,
    `<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><title>Moved: ${name}</title>` +
      `<link rel="canonical" href="${ORIGIN}${to}"><meta http-equiv="refresh" content="0; url=${to}"></head>` +
      `<body><p>This page has moved to <a href="${to}">${name}</a>.</p></body></html>\n`,
  );
}

const indexable = rendered.filter((r) => !r.noindex);
writeFileSync(
  join(DIST, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    indexable
      .map((r) => `  <url>\n    <loc>${ORIGIN}${r.path}</loc>\n    <lastmod>${r.lastmod}</lastmod>\n    <priority>${r.priority}</priority>\n  </url>`)
      .join('\n') +
    `\n</urlset>\n`,
);

// llms.txt: a plain-text map of the site for AI assistants (llmstxt.org).
const line = (r) => `- [${r.title}](${ORIGIN}${r.path}): ${r.llms}`;
const section = (name) => indexable.filter((r) => r.llms && r.section === name).map(line);
writeFileSync(
  join(DIST, 'llms.txt'),
  [
    '# ReviewLens',
    '',
    '> ReviewLens is a free Chrome extension, made by Kavyn Ventures Pty Ltd, that grades product reviews on Amazon, Walmart, eBay and Etsy from A to F. It runs four review-pattern checks (review bursts, five-star clustering, unverified buyers, very short reviews) plus a sample-size check, searches Reddit for independent discussion, and lists every red flag it finds. It is a Fakespot alternative; Fakespot shut down on July 1, 2025.',
    '',
    `- Install: ${STORE_URL}`,
    `- Web checker for Walmart, eBay and Etsy links: ${ORIGIN}/analyze/`,
    '',
    '## Product',
    ...section('Product'),
    '',
    '## Guides',
    ...section('Guides'),
    '',
    '## Blog',
    ...section('Blog'),
    '',
    '## Optional',
    ...section('Optional'),
    '',
  ].join('\n'),
);

rmSync(SSR_DIR, { recursive: true, force: true });
console.log(
  `✓ prerendered ${rendered.length} pages (${indexable.length} indexable), ` +
    `${Object.keys(redirects).length} redirect stub(s), sitemap.xml, llms.txt`,
);
