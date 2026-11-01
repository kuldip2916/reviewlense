const ORIGIN = 'https://reviewlense.com';

export const CHROME_STORE_URL =
  'https://chromewebstore.google.com/detail/reviewlens-fake-review-de/ncneomnblmiefoplgpcpkjijkhpafkei';

/** Copied from the Chrome Web Store listing. Google requires review markup to
 *  match what users can see, so update these together with the listing and
 *  keep the visible rating on the homepage in sync (it reads these values). */
export const STORE_RATING = { value: 5.0, count: 4, checkedOn: '2026-11-01' };

const ORG_ID = `${ORIGIN}/#organization`;

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORG_ID,
    name: 'ReviewLens',
    legalName: 'Kavyn Ventures Pty Ltd',
    url: `${ORIGIN}/`,
    logo: `${ORIGIN}/logo.png`,
    sameAs: [CHROME_STORE_URL],
  };
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'ReviewLens',
    url: `${ORIGIN}/`,
    publisher: { '@id': ORG_ID },
  };
}

export function softwareApplicationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'ReviewLens',
    operatingSystem: 'Chrome OS, macOS, Windows, Linux',
    applicationCategory: 'BrowserApplication',
    browserRequirements: 'Requires Google Chrome',
    installUrl: CHROME_STORE_URL,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: STORE_RATING.value.toFixed(1),
      ratingCount: String(STORE_RATING.count),
      bestRating: '5',
    },
    publisher: { '@id': ORG_ID },
    url: `${ORIGIN}/`,
    description:
      'Free Chrome extension that grades product reviews on Amazon, Walmart, eBay and Etsy from A to F using review-pattern checks and Reddit discussions.',
  };
}

export function faqPageSchema(items: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  };
}

/** Article for guides, BlogPosting for blog posts. Dates are ISO 8601. */
export function articleSchema(p: {
  type: 'Article' | 'BlogPosting';
  headline: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': p.type,
    headline: p.headline,
    description: p.description,
    author: { '@type': 'Organization', name: 'ReviewLens', url: `${ORIGIN}/` },
    publisher: { '@id': ORG_ID },
    datePublished: p.datePublished,
    dateModified: p.dateModified,
    mainEntityOfPage: `${ORIGIN}${p.path}`,
    image: `${ORIGIN}/og-image.png`,
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: `${ORIGIN}${it.path}`,
    })),
  };
}

export function JsonLd({ schema }: { schema: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
    />
  );
}
