// Build-time renderer. scripts/prerender-routes.mjs imports this (compiled by
// `vite build --ssr`) and turns every page below into real HTML, so search
// engines and AI crawlers that don't run JavaScript still see the content,
// the right title and description, the canonical URL and structured data.

import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import App from './App';
import { HeadContext, type HeadData } from './components/SEO';
import { GUIDES } from './content/guides';
import { POSTS, REDIRECTS } from './content/posts';

export interface PageSpec {
  path: string; // with trailing slash
  lastmod: string; // ISO date
  priority: string;
  noindex?: boolean;
  llms?: string; // one-line summary for llms.txt; omit to leave the page out
  section?: 'Product' | 'Guides' | 'Blog' | 'Optional'; // llms.txt heading
}

// Bump a page's lastmod when its content meaningfully changes.
const STATIC_PAGES: PageSpec[] = [
  { path: '/', lastmod: '2026-12-28', priority: '1.0', llms: 'What ReviewLens is, the stores it supports and how to install it', section: 'Product' },
  { path: '/features/', lastmod: '2026-11-01', priority: '0.9', llms: 'Every check behind the A to F grade, plus Reddit and price tracking', section: 'Product' },
  { path: '/analyze/', lastmod: '2026-11-01', priority: '0.8', llms: 'Free web checker: paste a Walmart, eBay or Etsy product link for a grade', section: 'Product' },
  { path: '/faq/', lastmod: '2026-12-28', priority: '0.7', llms: 'Common questions about scores, supported stores and privacy', section: 'Product' },
  { path: '/blog/', lastmod: '2026-11-01', priority: '0.7' },
  { path: '/privacy/', lastmod: '2026-12-28', priority: '0.3', llms: 'Exactly what data the extension stores and sends', section: 'Optional' },
  { path: '/welcome/', lastmod: '2026-11-01', priority: '0.1', noindex: true },
  { path: '/goodbye/', lastmod: '2026-11-01', priority: '0.1', noindex: true },
  { path: '/stats/', lastmod: '2026-11-01', priority: '0.1', noindex: true },
  { path: '/ratings/', lastmod: '2026-12-27', priority: '0.1', noindex: true },
];

export const pages: PageSpec[] = [
  ...STATIC_PAGES,
  ...GUIDES.map((g) => ({ path: g.path, lastmod: g.updated, priority: '0.9', llms: g.description, section: 'Guides' as const })),
  ...POSTS.map((p) => ({ path: p.path, lastmod: p.updated, priority: '0.7', llms: p.description, section: 'Blog' as const })),
];

export const redirects = REDIRECTS;

export const titles: Record<string, string> = Object.fromEntries(
  [...GUIDES, ...POSTS].map((a) => [a.path, a.title]),
);

export function render(url: string): { html: string; head: HeadData } {
  const head: HeadData = {};
  const html = renderToString(
    <HeadContext.Provider value={head}>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </HeadContext.Provider>,
  );
  return { html, head };
}
