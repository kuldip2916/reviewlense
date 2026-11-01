import { createContext, useContext, useEffect } from 'react';

interface SEOProps {
  title: string;
  description: string;
  canonical?: string; // path only, e.g. "/features/". Omit to skip canonical (e.g. on /goodbye).
  ogImage?: string;   // path; defaults to the 1200x630 share card
  ogType?: 'website' | 'article';
  noindex?: boolean;  // utility pages (welcome, goodbye, stats) stay out of search
}

/** What the build-time renderer needs to write each page's <head>. During
 *  prerender, SEO fills this collector while the page renders; in the browser
 *  there is no collector and SEO updates the live document instead. */
export interface HeadData {
  title?: string;
  description?: string;
  canonical?: string;
  ogImage?: string;
  ogType?: string;
  noindex?: boolean;
}

export const HeadContext = createContext<HeadData | null>(null);

export const SITE_ORIGIN = 'https://reviewlense.com';

/** GitHub Pages serves every page as a directory (/features/), and /features
 *  301-redirects there, so canonical URLs and links use the trailing slash. */
export function withSlash(path: string): string {
  if (path === '/' || /[?#]/.test(path)) return path;
  return path.endsWith('/') ? path : `${path}/`;
}

export default function SEO({ title, description, canonical, ogImage = '/og-image.png', ogType = 'website', noindex = false }: SEOProps) {
  const head = useContext(HeadContext);
  const canonicalPath = canonical ? withSlash(canonical) : undefined;
  if (head) Object.assign(head, { title, description, canonical: canonicalPath, ogImage, ogType, noindex });

  useEffect(() => {
    document.title = title;
    upsertMeta('description', description);
    upsertMeta('robots', noindex ? 'noindex, follow' : 'index, follow');
    upsertMeta('og:title', title, true);
    upsertMeta('og:description', description, true);
    upsertMeta('og:type', ogType, true);
    upsertMeta('og:image', `${SITE_ORIGIN}${ogImage}`, true);
    upsertMeta('twitter:card', 'summary_large_image');
    upsertMeta('twitter:title', title);
    upsertMeta('twitter:description', description);
    if (canonicalPath) {
      upsertLink('canonical', `${SITE_ORIGIN}${canonicalPath}`);
      upsertMeta('og:url', `${SITE_ORIGIN}${canonicalPath}`, true);
    } else {
      document.querySelector('link[rel="canonical"]')?.remove();
    }
  }, [title, description, canonicalPath, ogImage, ogType, noindex]);
  return null;
}

function upsertMeta(name: string, content: string, ogStyle = false) {
  const attr = ogStyle ? 'property' : 'name';
  let el = document.querySelector(`meta[${attr}="${name}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, name);
    document.head.appendChild(el);
  }
  el.content = content;
}

function upsertLink(rel: string, href: string) {
  let el = document.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.rel = rel;
    document.head.appendChild(el);
  }
  el.href = href;
}
