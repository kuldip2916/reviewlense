import { useEffect } from 'react';
import { ShieldOff, Globe, Radio, Gift } from '../components/Icons';

const code = { background: 'var(--surface-2)', padding: '0.1em 0.3em', borderRadius: '3px', fontSize: '0.875em', color: 'var(--accent)' };
const strong = { color: 'var(--text-primary)' };
import SEO from '../components/SEO';

/* ─── Section component ─────────────────────────────── */
function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section style={{ marginBottom: '3rem' }}>
      <h2 style={{
        fontSize: '1.25rem',
        fontWeight: 700,
        color: 'var(--text-primary)',
        marginBottom: '1rem',
        paddingBottom: '0.75rem',
        borderBottom: '1px solid var(--border)',
      }}>
        {title}
      </h2>
      <div style={{ color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: '0.9375rem' }}>
        {children}
      </div>
    </section>
  );
}

/* ─── Info card ─────────────────────────────────────── */
function InfoCard({ icon, title, description, color }: { icon: React.ReactNode; title: string; description: string; color: string }) {
  return (
    <div style={{
      padding: '1.25rem',
      background: `${color}08`,
      border: `1px solid ${color}20`,
      borderRadius: '0.75rem',
      display: 'flex',
      gap: '1rem',
      alignItems: 'flex-start',
    }}>
      <div style={{ flexShrink: 0 }}>{icon}</div>
      <div>
        <div style={{ fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.25rem', fontSize: '0.9rem' }}>{title}</div>
        <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{description}</div>
      </div>
    </div>
  );
}

/* ─── Page ───────────────────────────────────────────── */
export default function Privacy() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <main style={{ paddingTop: '5rem' }}>
      <SEO
        title="Privacy Policy | ReviewLens"
        description="ReviewLens collects no personal data. See exactly what stays in your browser, what anonymous counts it sends, and how to turn them off."
        canonical="/privacy/"
      />
      {/* Hero */}
      <section style={{ padding: '4rem 1.5rem 3rem', textAlign: 'center', maxWidth: '700px', margin: '0 auto' }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
          padding: '0.4rem 1rem', borderRadius: '2rem',
          background: 'var(--accent-subtle)', border: '1px solid var(--accent-border)',
          fontSize: '0.8rem', color: 'var(--accent)', marginBottom: '1.5rem',
        }}>
          ✦ Privacy Policy
        </div>
        <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 800, lineHeight: 1.2, marginBottom: '1rem' }}>
          Your privacy is not{' '}
          <span className="gradient-text">a feature request</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
          ReviewLens was built with a simple principle: we shouldn't know anything about you
          or what you buy. Here's exactly how we make that work.
        </p>
        <p style={{ color: 'var(--text-tertiary)', fontSize: '0.825rem', marginTop: '1rem' }}>
          Last updated: November 19, 2026
        </p>
      </section>

      {/* Quick summary cards */}
      <section style={{ padding: '0 1.5rem 3rem', maxWidth: '850px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
          <InfoCard
            icon={<ShieldOff size={24} color="#22c55e" />}
            title="No personal data collected"
            description="We don't collect your name, email, browsing history, or any personally identifiable information. There are no accounts."
            color="#22c55e"
          />
          <InfoCard
            icon={<Globe size={24} color="#6366f1" />}
            title="Shopping data stays in your browser"
            description="Price history and cached results are stored in chrome.storage.local, inside Chrome itself. They are never sent to our servers."
            color="#6366f1"
          />
          <InfoCard
            icon={<Radio size={24} color="#f59e0b" />}
            title="Anonymous counts only"
            description="The extension sends anonymous usage counts, like which store a check ran on and its grade. Never product IDs, page addresses or prices. You can turn them off."
            color="#f59e0b"
          />
          <InfoCard
            icon={<Gift size={24} color="#ec4899" />}
            title="Funded by affiliate links, not data"
            description="We never sell or share data. When ReviewLens suggests an Amazon product or deal and you buy, we may earn a commission. It never changes a grade."
            color="#ec4899"
          />
        </div>
      </section>

      {/* Policy body */}
      <div style={{ padding: '0 1.5rem 6rem', maxWidth: '750px', margin: '0 auto' }}>
        <div className="card" style={{ padding: '2.5rem 3rem' }}>

          <Section title="1. Who We Are">
            <p>
              ReviewLens is a free Chrome extension made by Kavyn Ventures Pty Ltd to help shoppers judge
              product reviews before they buy. It has no user accounts and does not collect personal data.
              This policy covers the extension and the website at reviewlense.com.
            </p>
          </Section>

          <Section title="2. What Is Stored in Your Browser">
            <p style={{ marginBottom: '1rem' }}>ReviewLens stores two things, both inside your browser:</p>
            <ul style={{ paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem' }}>
              <li>
                <strong style={strong}>Price history</strong>: the price of product pages you visit with the extension active,
                stored in <code style={code}>chrome.storage.local</code> per store and product.
              </li>
              <li>
                <strong style={strong}>Analysis cache</strong>: the score, flags and Reddit results for a product, kept for 24
                hours so repeat visits are instant. Also in <code style={code}>chrome.storage.local</code>.
              </li>
            </ul>
            <p>
              <code style={code}>chrome.storage.local</code> is a storage area built into Chrome and tied to the extension. It is
              not a file on your hard drive, and this data never leaves your browser.
            </p>
          </Section>

          <Section title="3. Network Requests">
            <p style={{ marginBottom: '1rem' }}>To do its job, ReviewLens makes these requests:</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1rem' }}>
              {[
                { name: 'Amazon, Walmart, eBay, Etsy', desc: 'Fetches the reviews for the product you are viewing, directly from your browser. Subject to that store\'s privacy policy.' },
                { name: 'Reddit', desc: 'Searches for discussions of the product through our Reddit search proxy. The proxy receives search terms built from the product name, not who you are, and keeps results for up to 12 hours so repeat searches are fast.' },
                { name: 'YouTube', desc: 'When you ask for video reviews, our server searches YouTube with search terms built from the product name, so YouTube sees our server, not you. Results are kept for up to 3 days to stay within YouTube\'s daily limit, and to prevent abuse, searches are counted per hour using a one-way hash of your network address.' },
                { name: 'ReviewLens usage counter', desc: 'Receives the anonymous counts listed in section 6, unless you switch them off.' },
                { name: 'ReviewLens web checker', desc: 'When you paste a product link at reviewlense.com/analyze, the link is sent to our analyzer, which fetches that product\'s public reviews and returns a grade. The link is not stored. To prevent abuse, the analyzer keeps a request counter for up to 2 hours, keyed by a one-way hash of your network address.' },
              ].map(({ name, desc }) => (
                <div key={name} style={{ padding: '0.875rem 1rem', background: 'var(--surface-2)', borderRadius: '0.5rem' }}>
                  <div style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.875rem', marginBottom: '0.25rem' }}>{name}</div>
                  <div style={{ fontSize: '0.85rem' }}>{desc}</div>
                </div>
              ))}
            </div>
            <p>
              Like any web request, these include standard headers, including your IP address as seen by the receiving service.
              Our own servers do not store IP addresses. Links you open from ReviewLens, such as a Reddit or YouTube search or a
              video, take you to that site, which has its own privacy policy.
            </p>
          </Section>

          <Section title="4. Permissions Explained">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {[
                { perm: 'activeTab', reason: 'To read the product page you are on when you open the ReviewLens popup.' },
                { perm: 'storage', reason: 'To save price history and the analysis cache in chrome.storage.local.' },
                { perm: 'scripting', reason: 'To run a small script in the product page that reads reviews, the displayed price and the product ID.' },
                { perm: 'host permissions', reason: 'Amazon, Walmart, eBay and Etsy store sites, to read reviews and show the grade; and our own server, which runs the usage counter and the Reddit and YouTube searches.' },
              ].map(({ perm, reason }) => (
                <div key={perm} style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '0.75rem', alignItems: 'flex-start', padding: '0.75rem 1rem', background: 'var(--surface-2)', borderRadius: '0.5rem' }}>
                  <code style={{ background: 'var(--accent-subtle)', color: 'var(--accent)', padding: '0.15em 0.5em', borderRadius: '3px', fontSize: '0.8rem', whiteSpace: 'nowrap' }}>{perm}</code>
                  <span style={{ fontSize: '0.85rem' }}>{reason}</span>
                </div>
              ))}
            </div>
          </Section>

          <Section title="5. Data Retention & Deletion">
            <ul style={{ paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.4rem', marginBottom: '1rem' }}>
              <li><strong style={strong}>Price history:</strong> at most 60 data points per product and 90 days; older entries are removed automatically.</li>
              <li><strong style={strong}>Analysis cache:</strong> expires after 24 hours.</li>
              <li><strong style={strong}>Anonymous usage counts:</strong> aggregated per UTC day on our server and deleted automatically after 90 days.</li>
            </ul>
            <p>Uninstalling ReviewLens deletes everything it stored in your browser.</p>
          </Section>

          <Section title="6. Anonymous Usage Telemetry">
            <p style={{ marginBottom: '1rem' }}>
              ReviewLens sends a small number of anonymous counters to our own Cloudflare Worker so we can see how the extension
              is used and where to improve it. This is the complete list:
            </p>
            <ul style={{ paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem' }}>
              <li><strong style={strong}>install</strong>: the extension was installed, with its version and your browser language.</li>
              <li><strong style={strong}>first_analysis</strong>: your first check, with the store (for example amazon) and the grade.</li>
              <li>
                <strong style={strong}>analysis_complete</strong>: each later check, with the store, the grade, the number of red flags,
                how many reviews were read (as a range, such as 5 to 19), whether Reddit returned posts, and which suggestion
                button was shown.
              </li>
              <li>
                <strong style={strong}>popup_opened_unsupported</strong>: you opened ReviewLens on a site it does not support, with the
                kind of page (search, homepage or other) and the site's domain name, such as bestbuy.com. Never the full address;
                IP addresses and local addresses are dropped. This tells us which store to add next.
              </li>
              <li><strong style={strong}>overlay_dismissed</strong>: you closed the on-page panel. No other data.</li>
              <li><strong style={strong}>affiliate_click</strong>: you clicked a suggestion button, with the button type and the store.</li>
              <li>
                <strong style={strong}>daily_active</strong>: at most once a day while you use ReviewLens, with the version, how long
                ago it was installed (as a range, such as 1 to 6 days), and whether this is the first active day of the week and of
                the month. This lets us count daily, weekly and monthly users without any identifier.
              </li>
              <li>
                <strong style={strong}>uninstall</strong>: when you uninstall, the goodbye page link carries the version and the same
                install-age range, counted once.
              </li>
            </ul>
            <p style={{ marginBottom: '1rem' }}>
              <strong style={strong}>Never sent:</strong> product IDs, page addresses, page titles, review text, prices, cookies,
              browser fingerprints, or any other personal data.
            </p>
            <p style={{ marginBottom: '1rem' }}>
              The receiving server does not log IP addresses. Counters are aggregated per UTC day and automatically deleted after 90
              days. Aggregate figures, such as the share of checks that earned each grade, may be published on this website.
            </p>
            <p>
              <strong style={strong}>Opt out any time.</strong> Click the small dot next to the version number at the bottom left
              of the ReviewLens popup. Grey means telemetry is off; green means it is on. When it is off, none of the counters above
              are sent and uninstalls are not counted.
            </p>
          </Section>

          <Section title="7. Children's Privacy">
            <p>
              ReviewLens does not knowingly collect information from anyone under the age of 13. It requires no registration and
              collects no personal information from any user, regardless of age.
            </p>
          </Section>

          <Section title="8. Changes to This Policy">
            <p>
              If we make material changes to this policy, we will update the "Last updated" date at the top of this page and, where
              appropriate, tell users through an extension update.
            </p>
          </Section>

          <Section title="9. Contact">
            <p>Questions about this policy? Open an issue on our public GitHub repository and we will reply there.</p>
            <div style={{ marginTop: '1rem' }}>
              <a
                href="https://github.com/kuldip2916/review-lense/issues"
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent)', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500 }}
              >
                Open an issue on GitHub
              </a>
            </div>
          </Section>
        </div>
      </div>
    </main>
  );
}
