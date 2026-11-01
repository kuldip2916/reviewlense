import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import SEO, { withSlash } from '../components/SEO';
import { ExternalLink } from '../components/Icons';
import { JsonLd, articleSchema, breadcrumbSchema, faqPageSchema, CHROME_STORE_URL } from '../lib/jsonld';

/** One guide or blog post. Guides and posts share this shape and renderer so
 *  every article ships the same SEO basics: one H1, a short answer up top,
 *  visible dates, sources, FAQ and breadcrumb markup. */
export interface Article {
  path: string; // canonical, with trailing slash
  kind: 'guide' | 'post';
  kicker: string;
  title: string; // the H1
  seoTitle: string; // <title>, 60 characters or fewer
  description: string; // meta description, 160 characters or fewer
  published: string; // ISO date
  updated: string; // ISO date
  readTime: string;
  answer: ReactNode; // the direct answer, shown first
  body: ReactNode;
  faq?: { q: string; a: string }[];
  sources?: { label: string; url: string }[];
  related?: { label: string; path: string }[];
  breadcrumb: { name: string; path: string }[];
}

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/** Formats an ISO date the same way on the server and in the browser. */
export function humanDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  return `${MONTHS[m - 1]} ${d}, ${y}`;
}

export default function ArticlePage({ article: a }: { article: Article }) {
  return (
    <main style={{ paddingTop: 120, paddingBottom: 80 }}>
      <SEO title={a.seoTitle} description={a.description} canonical={a.path} ogType="article" />
      <JsonLd
        schema={articleSchema({
          type: a.kind === 'post' ? 'BlogPosting' : 'Article',
          headline: a.title,
          description: a.description,
          path: a.path,
          datePublished: a.published,
          dateModified: a.updated,
        })}
      />
      <JsonLd schema={breadcrumbSchema(a.breadcrumb)} />
      {a.faq && <JsonLd schema={faqPageSchema(a.faq.map(({ q, a: answer }) => ({ question: q, answer })))} />}

      <article style={{ maxWidth: 760, margin: '0 auto', padding: '0 20px', lineHeight: 1.8, color: '#e2e8f0' }}>
        <nav aria-label="Breadcrumb" style={{ fontSize: 13, color: '#64748b', marginBottom: 28 }}>
          {a.breadcrumb.map((b, i) => (
            <span key={b.path}>
              {i > 0 && <span style={{ margin: '0 8px' }}>/</span>}
              {i < a.breadcrumb.length - 1 ? (
                <Link to={b.path} style={{ color: '#94a3b8', textDecoration: 'none' }}>
                  {b.name}
                </Link>
              ) : (
                <span aria-current="page">{b.name}</span>
              )}
            </span>
          ))}
        </nav>

        <div className="section-tag" style={{ marginBottom: 16 }}>{a.kicker}</div>
        <h1 style={{ fontSize: 'clamp(32px, 5vw, 46px)', fontWeight: 800, lineHeight: 1.15, letterSpacing: '-0.02em', color: '#ffffff', marginBottom: 18 }}>
          {a.title}
        </h1>
        <p style={{ fontSize: 19, color: '#94a3b8', lineHeight: 1.6, marginBottom: 18 }}>{a.description}</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 18px', fontSize: 13, color: '#64748b', marginBottom: 36 }}>
          <span>By the ReviewLens team</span>
          <span>
            Updated <time dateTime={a.updated}>{humanDate(a.updated)}</time>
          </span>
          {a.published !== a.updated && (
            <span>
              Published <time dateTime={a.published}>{humanDate(a.published)}</time>
            </span>
          )}
          <span>{a.readTime}</span>
        </div>

        <Callout title="Quick answer">{a.answer}</Callout>

        {a.body}

        {a.faq && (
          <section>
            <H2>Frequently asked questions</H2>
            {a.faq.map(({ q, a: answer }) => (
              <div key={q} style={{ marginBottom: 22 }}>
                <h3 style={{ fontSize: 18, fontWeight: 700, color: '#ffffff', marginBottom: 6, lineHeight: 1.4 }}>{q}</h3>
                <p style={{ margin: 0 }}>{answer}</p>
              </div>
            ))}
          </section>
        )}

        {a.sources && (
          <section>
            <H2>Sources</H2>
            <ol style={{ paddingLeft: 22, fontSize: 15, color: '#94a3b8' }}>
              {a.sources.map((s) => (
                <li key={s.url} style={{ marginBottom: 8 }}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" style={{ color: '#a5b4fc' }}>
                    {s.label}
                  </a>
                </li>
              ))}
            </ol>
          </section>
        )}

        <div
          style={{
            margin: '56px 0 40px',
            padding: 36,
            borderRadius: 14,
            textAlign: 'center',
            background: 'linear-gradient(135deg, rgba(99,102,241,0.12), rgba(99,102,241,0.04))',
            border: '1px solid rgba(99,102,241,0.3)',
          }}
        >
          <h2 style={{ fontSize: 24, fontWeight: 800, color: '#ffffff', marginBottom: 10 }}>Check the next product before you buy</h2>
          <p style={{ color: '#cbd5e1', margin: '0 auto 22px', maxWidth: 520 }}>
            ReviewLens grades reviews on Amazon, Walmart, eBay and Etsy from A to F and shows what Reddit says. Free, no account.
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href={CHROME_STORE_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Add to Chrome, free <ExternalLink size={15} />
            </a>
            <Link to="/analyze/" className="btn-secondary">
              Check a Walmart, eBay or Etsy link
            </Link>
          </div>
        </div>

        {a.related && (
          <nav aria-label="Related guides">
            <h2 style={{ fontSize: 18, fontWeight: 700, color: '#ffffff', marginBottom: 12 }}>Related guides</h2>
            <ul style={{ paddingLeft: 20, margin: 0 }}>
              {a.related.map((r) => (
                <li key={r.path} style={{ marginBottom: 6 }}>
                  <Link to={withSlash(r.path)} style={{ color: '#a5b4fc' }}>
                    {r.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </article>
    </main>
  );
}

/* ─── Prose building blocks used by the article content ─── */

export function H2({ children, id }: { children: ReactNode; id?: string }) {
  return (
    <h2
      id={id}
      style={{
        fontSize: 27,
        fontWeight: 750,
        color: '#ffffff',
        lineHeight: 1.3,
        margin: '48px 0 16px',
        paddingLeft: 14,
        borderLeft: '4px solid #6366f1',
        scrollMarginTop: 96,
      }}
    >
      {children}
    </h2>
  );
}

export function H3({ children }: { children: ReactNode }) {
  return <h3 style={{ fontSize: 20, fontWeight: 700, color: '#ffffff', margin: '28px 0 10px', lineHeight: 1.4 }}>{children}</h3>;
}

export function P({ children }: { children: ReactNode }) {
  return <p style={{ margin: '0 0 16px' }}>{children}</p>;
}

export function UL({ children }: { children: ReactNode }) {
  return <ul style={{ paddingLeft: 22, margin: '0 0 18px', listStyle: 'disc' }}>{children}</ul>;
}

export function OL({ children }: { children: ReactNode }) {
  return <ol style={{ paddingLeft: 22, margin: '0 0 18px' }}>{children}</ol>;
}

export function LI({ children }: { children: ReactNode }) {
  return <li style={{ marginBottom: 8 }}>{children}</li>;
}

export function B({ children }: { children: ReactNode }) {
  return <strong style={{ color: '#ffffff' }}>{children}</strong>;
}

/** Internal paths render as router links; anything else opens in a new tab. */
export function A({ to, children }: { to: string; children: ReactNode }) {
  if (to.startsWith('/')) {
    return (
      <Link to={withSlash(to)} style={{ color: '#a5b4fc' }}>
        {children}
      </Link>
    );
  }
  return (
    <a href={to} target="_blank" rel="noopener noreferrer" style={{ color: '#a5b4fc' }}>
      {children}
    </a>
  );
}

export function Callout({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <aside
      style={{
        background: 'rgba(99,102,241,0.08)',
        border: '1px solid rgba(99,102,241,0.25)',
        borderRadius: 10,
        padding: '18px 22px',
        margin: '0 0 28px',
      }}
    >
      {title && (
        <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#a5b4fc', marginBottom: 6 }}>
          {title}
        </div>
      )}
      <div style={{ color: '#e2e8f0' }}>{children}</div>
    </aside>
  );
}

export function Table({ head, rows, caption }: { head: string[]; rows: ReactNode[][]; caption?: string }) {
  return (
    <div style={{ overflowX: 'auto', margin: '0 0 22px' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 15, minWidth: head.length > 3 ? 560 : undefined }}>
        {caption && <caption style={{ textAlign: 'left', fontSize: 13, color: '#64748b', marginBottom: 8 }}>{caption}</caption>}
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h} style={{ textAlign: 'left', padding: '10px 12px 10px 0', borderBottom: '1px solid rgba(255,255,255,0.12)', color: '#ffffff', fontWeight: 700 }}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (
                <td key={j} style={{ padding: '10px 12px 10px 0', borderBottom: '1px solid rgba(255,255,255,0.06)', verticalAlign: 'top', color: j === 0 ? '#ffffff' : '#cbd5e1' }}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
