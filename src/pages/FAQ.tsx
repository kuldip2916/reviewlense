import { useState, useEffect, useRef } from 'react';
import { Lightbulb, BarChart, Lock, Settings, HelpCircle } from '../components/Icons';
import SEO from '../components/SEO';
import { JsonLd, faqPageSchema } from '../lib/jsonld';

/* ─── Animated fade-in ──────────────────────────────── */
function FadeIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = `opacity 0.5s ease ${delay}ms, transform 0.5s ease ${delay}ms`;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);
  return <div ref={ref}>{children}</div>;
}

/* ─── Accordion item ────────────────────────────────── */
function AccordionItem({ question, answer, isOpen, onToggle }: {
  question: string;
  answer: React.ReactNode;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const contentRef = useRef<HTMLDivElement>(null);

  return (
    <div style={{
      borderBottom: '1px solid var(--border)',
      overflow: 'hidden',
    }}>
      <button
        onClick={onToggle}
        style={{
          width: '100%',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '1.25rem 0',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          textAlign: 'left',
          gap: '1rem',
        }}
      >
        <span style={{
          fontSize: '1rem',
          fontWeight: 600,
          color: isOpen ? 'var(--accent)' : 'var(--text-primary)',
          lineHeight: 1.4,
          transition: 'color 0.2s',
        }}>
          {question}
        </span>
        <span style={{
          flexShrink: 0,
          width: '24px',
          height: '24px',
          borderRadius: '50%',
          background: isOpen ? 'var(--accent)' : 'var(--surface-2)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '0.75rem',
          color: isOpen ? '#fff' : 'var(--text-secondary)',
          transition: 'all 0.2s',
          transform: isOpen ? 'rotate(45deg)' : 'none',
        }}>
          +
        </span>
      </button>
      <div
        ref={contentRef}
        style={{
          maxHeight: isOpen ? '500px' : '0',
          overflow: 'hidden',
          transition: 'max-height 0.35s ease',
        }}
      >
        <div style={{
          paddingBottom: '1.25rem',
          color: 'var(--text-secondary)',
          lineHeight: 1.7,
          fontSize: '0.9375rem',
        }}>
          {answer}
        </div>
      </div>
    </div>
  );
}

/* ─── Category section ───────────────────────────────── */
interface FAQItem {
  q: string;
  a: React.ReactNode;
}
interface Category {
  icon: React.ReactNode;
  label: string;
  items: FAQItem[];
}

/* ─── Page ───────────────────────────────────────────── */
export default function FAQ() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  const [openKey, setOpenKey] = useState<string | null>('general-0');
  const [activeCategory, setActiveCategory] = useState('general');

  // Every answer is plain text so the same list feeds the page and the
  // FAQPage structured data. Keep claims in line with the extension's code.
  const categories: Record<string, Category> = {
    general: {
      icon: <Lightbulb size={20} />,
      label: 'General',
      items: [
        {
          q: 'What is ReviewLens?',
          a: 'ReviewLens is a free Chrome extension that grades product listings on Amazon, Walmart, eBay and Etsy from A to F. It checks the reviews for warning patterns, looks at what Reddit says about the product, and tracks price history, so you can judge a listing before you buy.',
        },
        {
          q: 'Is ReviewLens free?',
          a: "Yes. There's no subscription or premium tier, no ads and no affiliate links, and we never sell or share your data.",
        },
        {
          q: 'Do I need to create an account?',
          a: "No. Install it, open a product page and ReviewLens works. There's no sign-up.",
        },
        {
          q: 'Which platforms are supported?',
          a: 'Amazon (US, UK, Canada, Germany, France, Japan, India and Australia), Walmart (US), eBay (US, UK, Germany, France, Canada, Australia, Italy and Spain) and Etsy. The web checker at reviewlense.com/analyze also grades Walmart, eBay and Etsy links without the extension.',
        },
        {
          q: 'How accurate is the analysis?',
          a: "ReviewLens flags patterns that fake-review campaigns tend to leave: review bursts, five-star clustering, unverified buyers and very short reviews, plus what Reddit says. No tool can prove a review is fake, so treat the grade as one input. Every rule is published on our how-it-works page.",
        },
        {
          q: 'Is ReviewLens a Fakespot alternative?',
          a: 'Yes. Fakespot shut down on July 1, 2025. ReviewLens covers more stores than most replacements, including Etsy, and adds a Reddit check. Our Fakespot alternatives guide compares the options that still work.',
        },
      ],
    },
    scores: {
      icon: <BarChart size={20} />,
      label: 'Scores & Signals',
      items: [
        {
          q: 'What does the overall score mean?',
          a: "The score runs from 0 to 100. With both reviews and Reddit discussion, it's 70% review checks and 30% Reddit sentiment; when only one is available, that one is used alone. 80 or more is an A, 65 to 79 a B, 50 to 64 a C, 35 to 49 a D and below 35 an F. A lower score means more warning signs, not necessarily a bad product.",
        },
        {
          q: 'What checks go into the review score?',
          a: 'Four checks. Review bursts: a week with more than five times the usual reviews. Five-star clustering: more than 80% five-star ratings with under 5% twos and threes. Unverified buyers: more than 40% of reviews without a verified purchase (skipped on Etsy, where every reviewer is a buyer). Short reviews: more than half under 10 words. Each listing starts at 100, and each red flag subtracts 25, 15 or 8 points depending on how serious it is.',
        },
        {
          q: 'What happens when a product has very few reviews?',
          a: "If ReviewLens can read fewer than 5 reviews, it holds the review half of the score at a neutral 50 and warns you that the sample is too small. If there are no readable reviews and no Reddit discussion, you get no grade instead of a guess.",
        },
        {
          q: 'How does the Reddit check work?',
          a: 'ReviewLens searches Reddit for the product and scores each post for relevance: a product ID match adds 12, a brand mention adds 5, product words in a title count double, and review and shopping communities get a bonus. More than 60 off-topic communities are filtered out and weakly related posts are dropped. The Reddit score is the balance of positive and negative language, with the most relevant posts counting most.',
        },
        {
          q: 'Why is there no Reddit score for some products?',
          a: "Plenty of products, especially niche ones, are never discussed on Reddit. When there's no relevant discussion, ReviewLens leaves Reddit out of the grade entirely rather than filling in a neutral number, and the grade comes from the reviews alone.",
        },
        {
          q: 'What does "insufficient data" mean on the price chart?',
          a: "Price tracking records the price each time you visit a product page. \"Insufficient data\" means this is your first or second visit, so there isn't enough history for a trend yet. Visit the same product a few days later and a trend will appear.",
        },
      ],
    },
    privacy: {
      icon: <Lock size={20} />,
      label: 'Privacy & Data',
      items: [
        {
          q: 'What data does ReviewLens collect?',
          a: 'No personal data: no name, email, account or browsing history. Price history and cached results stay in your browser. ReviewLens also sends anonymous usage counts and the result of each check: the store, the grade and what it was based on, such as how many reviews it read. It never sends product IDs, page addresses or prices. You can switch all of this off in the extension popup. The privacy policy lists everything.',
        },
        {
          q: 'Do you sell or share my data?',
          a: "No. ReviewLens doesn't collect personal data. The anonymous usage counts and check results are only used to improve the extension and for totals we publish, such as the share of checks that get each grade. This website counts visits with Google Analytics, which the privacy policy explains.",
        },
        {
          q: 'What network requests does the extension make?',
          a: "To the store you're on (Amazon, Walmart, eBay or Etsy) to read reviews; to our own server, which searches Reddit, and YouTube when you ask for video reviews, with search terms built from the product name; and, unless you've switched them off, to our own servers with anonymous usage counts and check results. The web checker on reviewlense.com sends the link you paste to our analyzer so it can fetch that product's reviews.",
        },
        {
          q: 'Where exactly is my data stored?',
          a: "Price history and cached results are stored in chrome.storage.local, a storage area built into Chrome and tied to the extension. It isn't a file on your hard drive, and it's deleted when you uninstall the extension.",
        },
        {
          q: 'Can I delete stored price history?',
          a: 'Yes. Uninstalling ReviewLens deletes all of its price history and cached results. A built-in clear button is on our list.',
        },
        {
          q: 'Why does the extension need access to Amazon, Walmart, eBay and Etsy?',
          a: "It needs to run on product pages to read reviews and the displayed price and to show its grade. Its only other access is to our own servers, for the anonymous usage counts and check results and the Reddit and YouTube searches. It doesn't collect any other page content.",
        },
      ],
    },
    technical: {
      icon: <Settings size={20} />,
      label: 'Technical',
      items: [
        {
          q: 'Why does analysis sometimes take 10 to 15 seconds?',
          a: 'ReviewLens fetches reviews, searches Reddit and tracks the price in parallel, and the Reddit search is usually the slowest part. Results are cached for 24 hours, so repeat visits are instant.',
        },
        {
          q: 'Why does the popup show "Loading..." but never finish?',
          a: "Chrome sometimes suspends an extension's background worker. Close and reopen the popup. If it persists, go to chrome://extensions, find ReviewLens, click the reload button and try again.",
        },
        {
          q: 'Does it work in Incognito mode?',
          a: 'Not by default, because Chrome disables extensions in Incognito unless you allow it. Go to chrome://extensions, open ReviewLens, choose Details and turn on "Allow in Incognito".',
        },
        {
          q: 'Does it work on my phone?',
          a: "Chrome extensions don't run in mobile shopping apps. On a phone, paste a Walmart, eBay or Etsy product link into reviewlense.com/analyze for a grade.",
        },
        {
          q: 'The price is showing wrong. How does price extraction work?',
          a: "ReviewLens reads the price shown on the product page. If the page uses an unusual layout or loads the price late, it may not find it, and no price is recorded for that visit.",
        },
        {
          q: 'Is the source code available?',
          a: "Not publicly at the moment. Every rule behind the grade is published on our how-it-works page, and the privacy policy lists every request the extension makes.",
        },
      ],
    },
  };

  const toggle = (cat: string, idx: number) => {
    const key = `${cat}-${idx}`;
    setOpenKey(prev => prev === key ? null : key);
  };

  // FAQPage structured data comes from the same answers shown on the page.
  const faqSchemaItems = Object.values(categories).flatMap((c) =>
    c.items.map((it) => ({ question: it.q, answer: String(it.a) })),
  );

  return (
    <main style={{ paddingTop: '5rem' }}>
      <SEO
        title="ReviewLens FAQ: Scores, Supported Stores and Privacy"
        description="How ReviewLens grades reviews, which Amazon, Walmart, eBay and Etsy stores it supports, what data it sends, and how it compares to Fakespot."
        canonical="/faq/"
      />
      <JsonLd schema={faqPageSchema(faqSchemaItems)} />
      {/* Hero */}
      <section style={{ padding: '5rem 1.5rem 3rem', textAlign: 'center', maxWidth: '700px', margin: '0 auto' }}>
        <FadeIn>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            padding: '0.4rem 1rem', borderRadius: '2rem',
            background: 'var(--accent-subtle)', border: '1px solid var(--accent-border)',
            fontSize: '0.8rem', color: 'var(--accent)', marginBottom: '1.5rem',
          }}>
            ✦ Help Center
          </div>
          <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 800, lineHeight: 1.2, marginBottom: '1rem' }}>
            Frequently asked <span className="gradient-text">questions</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
            Everything you need to know about how ReviewLens works, what it analyses, and how it keeps your data private.
          </p>
        </FadeIn>
      </section>

      {/* Content */}
      <section style={{ padding: '2rem 1.5rem 6rem', maxWidth: '900px', margin: '0 auto' }}>
        <div className="faq-layout">
          {/* Sidebar nav */}
          <FadeIn>
            <div className="faq-nav">
              <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.75rem', fontWeight: 600 }}>
                Categories
              </div>
              {Object.entries(categories).map(([key, cat]) => (
                <button
                  key={key}
                  onClick={() => {
                    setActiveCategory(key);
                    document.getElementById(`cat-${key}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    width: '100%',
                    padding: '0.6rem 0.75rem',
                    borderRadius: '0.5rem',
                    border: 'none',
                    background: activeCategory === key ? 'var(--accent-subtle)' : 'transparent',
                    color: activeCategory === key ? 'var(--accent)' : 'var(--text-secondary)',
                    cursor: 'pointer',
                    fontSize: '0.875rem',
                    fontWeight: activeCategory === key ? 600 : 400,
                    textAlign: 'left',
                    marginBottom: '0.25rem',
                    transition: 'all 0.2s',
                  }}
                >
                  <span>{cat.icon}</span>
                  <span>{cat.label}</span>
                </button>
              ))}
            </div>
          </FadeIn>

          {/* Questions */}
          <div>
            {Object.entries(categories).map(([catKey, cat], ci) => (
              <FadeIn key={catKey} delay={ci * 60}>
                <div id={`cat-${catKey}`} style={{ marginBottom: '3rem', scrollMarginTop: '7rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.5rem' }}>
                    <span style={{ fontSize: '1.25rem' }}>{cat.icon}</span>
                    <h2 style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                      {cat.label}
                    </h2>
                  </div>
                  <div className="card" style={{ padding: '0 1.5rem' }}>
                    {cat.items.map((item, idx) => (
                      <AccordionItem
                        key={idx}
                        question={item.q}
                        answer={item.a}
                        isOpen={openKey === `${catKey}-${idx}`}
                        onToggle={() => toggle(catKey, idx)}
                      />
                    ))}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>

        {/* Still have questions */}
        <FadeIn delay={200}>
          <div className="card" style={{
            marginTop: '2rem',
            padding: '2rem',
            textAlign: 'center',
            background: 'linear-gradient(135deg, var(--accent-subtle) 0%, transparent 60%)',
            borderColor: 'var(--accent-border)',
          }}>
            <div style={{ marginBottom: '0.5rem' }}>
              <HelpCircle size={28} />
            </div>
            <h3 style={{ fontSize: '1.125rem', fontWeight: 700, marginBottom: '0.5rem' }}>
              Still have questions?
            </h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.25rem', fontSize: '0.9rem' }}>
              Open an issue on GitHub or reach out - we read everything.
            </p>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem' }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
              Open a GitHub Issue
            </a>
          </div>
        </FadeIn>
      </section>
    </main>
  );
}
