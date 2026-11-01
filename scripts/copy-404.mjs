// Fallback page for unknown paths on GitHub Pages.
//
// Every real page is prerendered into its own folder (prerender-routes.mjs).
// Any other path gets dist/404.html, served with a 404 status. That file is a
// copy of the empty app shell, so the app boots and shows its Not found page.
// This must run BEFORE prerendering, while dist/index.html is still the shell.
//
// Runs after `vite build` as part of `npm run build`.

import { copyFileSync, existsSync } from 'node:fs';

const src = 'dist/index.html';
const dst = 'dist/404.html';

if (!existsSync(src)) {
  console.error(`✗ ${src} not found. Did vite build fail?`);
  process.exit(1);
}

copyFileSync(src, dst);
console.log(`✓ ${dst} created as SPA fallback`);
