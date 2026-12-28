import type { Article } from '../pages/ArticlePage';
import { A, B, H2, H3, LI, OL, P, Table, UL, Callout } from '../pages/ArticlePage';

/* Evergreen guides: comparison, platform and data pages. Every number here
 * comes from a cited source or from ReviewLens's own anonymous telemetry, and
 * every claim about ReviewLens matches the extension's code. Tools change, so
 * competitor details carry the date they were checked. */

const CHECKED = 'November 1, 2026';

const HOME = { name: 'Home', path: '/' };

export const GUIDES: Article[] = [
  /* ─── Fakespot alternative ─────────────────────────────── */
  {
    path: '/fakespot-alternative/',
    kind: 'guide',
    kicker: 'Comparison',
    title: 'The Best Fakespot Alternatives in 2026 (and What Happened to Fakespot)',
    seoTitle: 'Fakespot Alternative 2026: Free Fake Review Checkers',
    description:
      'Fakespot shut down on July 1, 2025. Here are the fake review checkers that still work in 2026, compared by store coverage, price and method.',
    published: '2026-03-28',
    updated: '2026-11-01',
    readTime: '9 min read',
    breadcrumb: [HOME, { name: 'Fakespot alternative', path: '/fakespot-alternative/' }],
    answer: (
      <>
        Fakespot closed on July 1, 2025, and ReviewMeta has been unreliable through 2026. If you shop on more than Amazon,{' '}
        <B>ReviewLens</B> is the free Chrome extension that grades listings on Amazon, Walmart, eBay and Etsy and checks what Reddit
        says about the product. For a quick Amazon-only check without installing anything, <B>FakeFind</B>'s free web checker is a
        good second opinion.
      </>
    ),
    body: (
      <>
        <H2>What happened to Fakespot?</H2>
        <P>
          Fakespot's owner, Mozilla, announced on May 22, 2025 that it would shut the service down. The Fakespot website, mobile
          apps and browser add-ons stopped working on July 1, 2025. Firefox's built-in Review Checker, which ran on Fakespot's
          technology, was switched off a few weeks earlier, on June 10, 2025.
        </P>
        <P>
          Mozilla said the service didn't fit a model it could sustain, and that winding it down would free people to work on
          Firefox. There has been no sign of Fakespot coming back.
        </P>

        <H2>What happened to ReviewMeta?</H2>
        <P>
          ReviewMeta, the other well-known checker, never announced a shutdown. But through 2026 users and software directories
          have reported the site down or erroring, and reviews of its Firefox helper say it stopped working. When we tried
          reviewmeta.com on {CHECKED}, it didn't load for us. Our <A to="/reviewmeta-alternative/">ReviewMeta alternatives guide</A>{' '}
          covers what to use instead.
        </P>

        <H2>What to look for in a replacement</H2>
        <UL>
          <LI>
            <B>Works where you shop.</B> Most tools only cover Amazon. If you also buy on Walmart, eBay or Etsy, check coverage
            first.
          </LI>
          <LI>
            <B>Shows its working.</B> A grade is only useful if you can see why. Look for tools that list the red flags they found.
          </LI>
          <LI>
            <B>Uses more than the reviews themselves.</B> Sellers control what's on the product page. Independent discussion, like
            Reddit threads, is much harder to fake.
          </LI>
          <LI>
            <B>Asks for nothing.</B> No account, no email, no access to your browsing history.
          </LI>
          <LI>
            <B>Admits uncertainty.</B> When a listing has too few reviews, a good tool says so instead of inventing a grade.
          </LI>
        </UL>

        <H2>Fakespot alternatives compared</H2>
        <P>
          We checked each tool's own website or store listing on {CHECKED}. These tools change quickly, so confirm the details on
          the listing before you install anything.
        </P>
        <Table
          head={['Tool', 'Works on', 'How you use it', 'Price', 'Reddit check']}
          rows={[
            ['ReviewLens', 'Amazon (8 stores), Walmart, eBay (8 sites), Etsy', 'Chrome extension, plus a web checker for Walmart, eBay and Etsy links', 'Free', 'Yes'],
            ['FakeFind', 'Amazon (10 stores)', 'Website: paste an Amazon link', 'Free checks, optional Premium', 'Not listed'],
            ['Null Fake', 'Amazon (14+ stores)', 'Website, Chrome and Firefox extensions', 'Free, open source', 'Not listed'],
            ['TheReviewIndex', 'Amazon (US, UK, Canada, India)', 'Extension or website', 'Not stated', 'Not listed'],
            ['BuyWise', 'Amazon, Walmart, Target, Best Buy, eBay', 'Chrome extension', 'Free, per its listing', 'Not listed'],
          ]}
        />

        <H3>1. ReviewLens: best if you shop beyond Amazon</H3>
        <P>
          ReviewLens is a free Chrome extension. On a product page it grades the listing from A to F using four review-pattern
          checks (bursts of reviews, five-star clustering, unverified buyers and very short reviews), then searches Reddit for real
          discussion of the product. You see each red flag it found and the Reddit threads it used. It works on Amazon, Walmart,
          eBay and Etsy, and our <A to="/analyze/">web checker</A> grades Walmart, eBay and Etsy links without installing anything.
          The full method is on <A to="/how-it-works/">how ReviewLens scores reviews</A>.
        </P>
        <P>
          <B>Good to know:</B> it reads a sample of reviews plus the full star chart, so it's fast but not exhaustive, and it runs
          on Chrome only for now. Disclosure: ReviewLens is our tool.
        </P>

        <H3>2. FakeFind: quick Amazon checks without installing anything</H3>
        <P>
          FakeFind is a website. Paste an Amazon link and it returns a Trust Score from 1 to 10, a recalculated "FakeFind Rating",
          and pros and cons drawn from the reviews. Checks are free and need no account, and an optional Premium plan adds deeper
          reports. It covers 10 Amazon stores. FakeFind says it earns affiliate commissions on purchases and that commissions never
          change a score.
        </P>

        <H3>3. Null Fake: free and open source, Amazon only</H3>
        <P>
          Null Fake is a free, open-source Amazon review analyzer with a website, a Chrome extension and a Firefox add-on. It covers
          more than 14 Amazon country stores. Its Chrome extension asks for an API key from nullfake.com during setup.
        </P>

        <H3>4. TheReviewIndex: review summaries with a spam score</H3>
        <P>
          TheReviewIndex rates a product's reviews out of 10 and runs a spam test on reviewer behavior. Its Firefox listing covers
          Amazon US, UK, Canada and India. Its website returned a server error when we checked on {CHECKED}, so it may be
          unreliable right now.
        </P>

        <H3>5. BuyWise: A to F grades on more US stores</H3>
        <P>
          BuyWise is a Chrome extension that, according to its store listing, gives A to F trust grades on Amazon, Walmart, Target,
          Best Buy and eBay. It doesn't list Etsy.
        </P>

        <H2>Is there a Fakespot alternative for Etsy?</H2>
        <P>
          Yes. Of the tools above, ReviewLens is the only one that lists Etsy. Every Etsy reviewer is a buyer, so ReviewLens skips the
          unverified-buyer check there and focuses on five-star clustering, review bursts and very short reviews. More in our{' '}
          <A to="/etsy-review-checker/">Etsy review checker guide</A>.
        </P>

        <H2>How to check reviews without any tool</H2>
        <OL>
          <LI>
            <B>Look at the whole star chart, not the average.</B> Real products usually collect some 2 and 3 star reviews. A wall of
            5 stars with almost nothing in between is a warning sign.
          </LI>
          <LI>
            <B>Sort by most recent.</B> A sudden run of 5-star reviews in the same week, especially after a quiet period, often means
            a campaign.
          </LI>
          <LI>
            <B>Read the 3-star reviews first.</B> They tend to be the most honest and the most specific.
          </LI>
          <LI>
            <B>Check a few reviewers.</B> Accounts that only review one brand, or post many reviews on the same day, are suspect.
          </LI>
          <LI>
            <B>Search Reddit.</B> Type the product name plus "reddit" into a search engine. Independent threads are far harder to fake
            than a product page.
          </LI>
        </OL>
        <P>ReviewLens runs the star-chart and timing checks for you, along with the Reddit search.</P>
      </>
    ),
    faq: [
      {
        q: 'Is Fakespot coming back?',
        a: "There's no sign of it. Mozilla shut down Fakespot's website, apps and browser add-ons on July 1, 2025 and has not announced a return.",
      },
      {
        q: 'Does Firefox still have Review Checker?',
        a: "No. Firefox's Review Checker was built on Fakespot and was switched off on June 10, 2025.",
      },
      {
        q: 'What is the best free Fakespot alternative?',
        a: 'If you shop across stores, ReviewLens is free and covers Amazon, Walmart, eBay and Etsy, with a Reddit check. For Amazon only, FakeFind and Null Fake are free options. On an expensive purchase, checking with two tools is a sensible habit.',
      },
      {
        q: 'Can I check reviews on my phone?',
        a: "Browser extensions don't run inside shopping apps. On a phone, copy the product link and paste it into a web checker: ReviewLens checks Walmart, eBay and Etsy links at reviewlense.com/analyze, and FakeFind checks Amazon links.",
      },
      {
        q: 'Can any tool prove a review is fake?',
        a: "No. Checkers look for patterns that fake reviews tend to leave, such as bursts, five-star clustering and unverified buyers. A good grade lowers the risk; it isn't a guarantee.",
      },
    ],
    sources: [
      { label: 'Linuxiac: Mozilla shuts down Pocket and Fakespot services (May 2025)', url: 'https://linuxiac.com/mozilla-shuts-down-pocket-and-fakespot-services/' },
      { label: 'The Desk: Mozilla shutting down Pocket and Fakespot (May 2025)', url: 'https://thedesk.net/2025/05/mozilla-shutting-down-pocket-fakespot/' },
      { label: 'Mozilla Connect: Firefox users on the Fakespot shutdown', url: 'https://connect.mozilla.org/t5/discussions/longtime-firefox-user-deeply-disappointed-by-fakespot-removal/m-p/107890' },
      { label: 'FakeFind', url: 'https://fakefind.ai/' },
      { label: 'Null Fake FAQ', url: 'https://nullfake.com/faq' },
      { label: 'TheReviewIndex on Firefox Add-ons', url: 'https://addons.mozilla.org/addon/thereviewindex/' },
      { label: 'BuyWise on the Chrome Web Store', url: 'https://chromewebstore.google.com/detail/hokllablfjncgnineehchbplbegjheie' },
    ],
    related: [
      { label: 'ReviewMeta alternatives', path: '/reviewmeta-alternative/' },
      { label: 'How ReviewLens scores reviews', path: '/how-it-works/' },
      { label: 'Fake review statistics 2026', path: '/fake-review-statistics/' },
      { label: 'How to spot fake Amazon reviews', path: '/blog/how-to-spot-fake-amazon-reviews-2026/' },
    ],
  },

  /* ─── ReviewMeta alternative ───────────────────────────── */
  {
    path: '/reviewmeta-alternative/',
    kind: 'guide',
    kicker: 'Comparison',
    title: 'ReviewMeta Alternatives: How to Check Amazon Reviews Now',
    seoTitle: 'ReviewMeta Alternative (2026): What Works Now',
    description:
      "ReviewMeta has been unreliable through 2026. Here's what it did, what still works, and how to get a trustworthy read on Amazon reviews today.",
    published: '2026-11-01',
    updated: '2026-11-01',
    readTime: '6 min read',
    breadcrumb: [HOME, { name: 'ReviewMeta alternative', path: '/reviewmeta-alternative/' }],
    answer: (
      <>
        ReviewMeta hasn't announced a shutdown, but through 2026 its site has been reported down or broken, and it didn't load when
        we tried it on {CHECKED}. For something close to its "adjusted rating", use <B>FakeFind</B>'s free web checker. For a grade
        right on the product page, with Reddit context and support for Walmart, eBay and Etsy, use <B>ReviewLens</B>.
      </>
    ),
    body: (
      <>
        <H2>What ReviewMeta did</H2>
        <P>
          ReviewMeta analyzed Amazon reviews and recalculated a product's star rating after setting aside reviews that looked
          unnatural. Its adjusted rating showed how much of a product's score depended on doubtful reviews, which made it a favorite
          with careful shoppers for years.
        </P>

        <H2>Is ReviewMeta down?</H2>
        <P>
          There's no official notice. Since early 2026, review sites and users have described it as offline or erroring, and recent
          reviews of its Firefox helper say it stopped working. Our own request to reviewmeta.com on {CHECKED} was refused. Until it
          says otherwise, treat it as unavailable.
        </P>

        <H2>The best ReviewMeta alternatives</H2>
        <Table
          head={['Tool', 'Closest to ReviewMeta', 'Works on', 'Price']}
          rows={[
            ['FakeFind', 'Recalculated "FakeFind Rating" plus a 1 to 10 Trust Score', 'Amazon (10 stores)', 'Free checks, optional Premium'],
            ['ReviewLens', 'A to F grade with each red flag listed, plus Reddit threads', 'Amazon, Walmart, eBay, Etsy', 'Free'],
            ['Null Fake', 'Open-source review authenticity analysis', 'Amazon (14+ stores)', 'Free'],
          ]}
          caption={`Checked ${CHECKED}.`}
        />
        <H3>FakeFind</H3>
        <P>
          The nearest thing to ReviewMeta's adjusted rating. Paste an Amazon link on fakefind.ai and it shows a recalculated rating
          without the reviews it considers suspicious, a Trust Score from 1 to 10 and a summary of pros and cons. No account needed.
        </P>
        <H3>ReviewLens</H3>
        <P>
          Instead of a recalculated star rating, ReviewLens gives an A to F grade on the product page and lists the red flags behind
          it: review bursts, five-star clustering, unverified buyers and very short reviews. It also searches Reddit, which ReviewMeta
          never did, and it works beyond Amazon. See <A to="/how-it-works/">exactly how it scores</A>.
        </P>
        <H3>Null Fake</H3>
        <P>
          A free, open-source Amazon analyzer with a website and browser extensions. It suits people who want to read the code behind
          the verdict.
        </P>

        <H2>How to recreate ReviewMeta's checks yourself</H2>
        <OL>
          <LI>Open the star chart and look for a missing middle: lots of 5-star and 1-star reviews with few 2s and 3s.</LI>
          <LI>Filter to verified purchases only and see whether the average rating drops.</LI>
          <LI>Sort by most recent and look for bursts of reviews in the same few days.</LI>
          <LI>Click three or four reviewers. Single-brand reviewers and same-day review sprees are red flags.</LI>
          <LI>Check that the reviews are for the exact variation you're buying, not a cheaper model sharing the page.</LI>
        </OL>
      </>
    ),
    faq: [
      {
        q: 'Is ReviewMeta shut down?',
        a: 'ReviewMeta has not announced a shutdown, but it has been reported offline or broken through 2026 and did not load when we checked on November 1, 2026.',
      },
      {
        q: 'Was ReviewMeta bought by Amazon?',
        a: "We found no evidence of that. The claim appears in user comments online, but neither company has announced anything.",
      },
      {
        q: 'Does ReviewLens give an adjusted star rating like ReviewMeta?',
        a: 'No. ReviewLens gives an A to F grade and lists the red flags it found, plus Reddit discussion. FakeFind is the closest tool to an adjusted rating.',
      },
    ],
    sources: [
      { label: 'AlternativeTo: ReviewMeta', url: 'https://alternativeto.net/software/reviewmeta-com/about' },
      { label: 'Firefox Add-ons: reviews of the ReviewMeta.com Review Helper', url: 'https://addons.mozilla.org/en-US/firefox/addon/reviewmeta-com-review-helper/reviews/' },
      { label: 'Reviewed: how to spot fake Amazon reviews', url: 'https://www.reviewed.com/lifestyle/features/how-to-spot-fake-amazon-reviews' },
      { label: 'FakeFind', url: 'https://fakefind.ai/' },
    ],
    related: [
      { label: 'Best Fakespot alternatives', path: '/fakespot-alternative/' },
      { label: 'Amazon review checker', path: '/amazon-review-checker/' },
      { label: 'How to spot fake Amazon reviews', path: '/blog/how-to-spot-fake-amazon-reviews-2026/' },
    ],
  },

  /* ─── Amazon review checker ────────────────────────────── */
  {
    path: '/amazon-review-checker/',
    kind: 'guide',
    kicker: 'Amazon',
    title: 'Amazon Review Checker: Spot Fake Amazon Reviews in Seconds',
    seoTitle: 'Amazon Review Checker: Spot Fake Reviews Free',
    description:
      "Check whether an Amazon product's reviews can be trusted. ReviewLens grades listings A to F on 8 Amazon stores using review patterns and Reddit.",
    published: '2026-11-01',
    updated: '2026-11-01',
    readTime: '7 min read',
    breadcrumb: [HOME, { name: 'Amazon review checker', path: '/amazon-review-checker/' }],
    answer: (
      <>
        Install ReviewLens, open any Amazon product page, and you get an A to F grade in a few seconds. It reads the star chart and a
        sample of reviews, flags review bursts, five-star clustering, unverified buyers and very short reviews, then checks Reddit. It
        works on Amazon US, UK, Canada, Germany, France, Japan, India and Australia.
      </>
    ),
    body: (
      <>
        <H2>How ReviewLens checks an Amazon listing</H2>
        <UL>
          <LI>
            <B>Review bursts:</B> one week with more than five times the product's usual weekly reviews (and over 20 of them).
          </LI>
          <LI>
            <B>Five-star clustering:</B> more than 80% five-star ratings with under 5% two- and three-star ratings, read from Amazon's
            full star chart.
          </LI>
          <LI>
            <B>Unverified buyers:</B> more than 40% of reviews without the Verified Purchase badge.
          </LI>
          <LI>
            <B>Very short reviews:</B> more than half of the reviews under 10 words.
          </LI>
          <LI>
            <B>Reddit:</B> what people say about the product in relevant threads, weighted by how clearly each thread is about it.
          </LI>
        </UL>
        <P>
          Each red flag costs points and the result becomes a letter grade. The thresholds and the math are all on{' '}
          <A to="/how-it-works/">how ReviewLens scores reviews</A>.
        </P>

        <H2>Amazon-specific things to watch in 2026</H2>
        <H3>Reviews no longer pool across every variation</H3>
        <P>
          Starting February 12, 2026, Amazon stopped sharing reviews across product variations that work differently, rolling the
          change out by category through May 31, 2026. Color and size variations can still share reviews; models with different
          performance, like a 700W and a 1200W microwave, keep their own. Before you trust a rating, check that the reviews are for the
          exact variation you're buying.
        </P>
        <H3>Vine reviews are free-product reviews</H3>
        <P>
          Members of Amazon's Vine program receive products for free, and their reviews are labeled as Vine reviews of a free product.
          They aren't fake, but read them knowing the reviewer didn't pay.
        </P>
        <H3>Verified Purchase helps, but isn't proof</H3>
        <P>
          The badge means Amazon recorded a purchase. Some paid-review schemes have people buy the product and get refunded later, so a
          verified review can still be bought. Treat the badge as one signal among several.
        </P>
        <H3>A perfect-looking star chart</H3>
        <P>
          Real products almost always collect some middling reviews. When nearly everything is five stars and there's almost nothing at
          two or three, look harder before you buy.
        </P>

        <H2>What our data shows on Amazon</H2>
        <P>
          From October 22 to November 1, 2026, ReviewLens users ran 6,302 graded checks on Amazon listings: 81% earned an A, 11% a B,
          8% a C, and only 8 checks got a D or F. Amazon listings graded the cleanest of the four stores we cover. More in our{' '}
          <A to="/fake-review-statistics/">fake review statistics</A>.
        </P>

        <H2>Supported Amazon stores</H2>
        <P>amazon.com, amazon.co.uk, amazon.ca, amazon.de, amazon.fr, amazon.co.jp, amazon.in and amazon.com.au.</P>

        <H2>If you think the reviews are fake</H2>
        <UL>
          <LI>Use the Report link under a review to flag it to Amazon.</LI>
          <LI>
            In the US, you can report deceptive reviews to the FTC at <A to="https://reportfraud.ftc.gov/">ReportFraud.ftc.gov</A>.
          </LI>
          <LI>Buy from a listing with a clear return policy, and keep the order details until you've used the product.</LI>
        </UL>
      </>
    ),
    faq: [
      {
        q: 'Does ReviewLens work in the Amazon app?',
        a: "No. Browser extensions can't run inside shopping apps. Use ReviewLens in Chrome on a computer, where it grades the product page automatically.",
      },
      {
        q: 'Which Amazon stores does ReviewLens support?',
        a: 'Amazon US, UK, Canada, Germany, France, Japan, India and Australia.',
      },
      {
        q: 'Why did an Amazon product get no grade?',
        a: "If ReviewLens can't read any reviews and finds no Reddit discussion, it shows no grade rather than guessing. If it can read fewer than 5 reviews, it warns you that the sample is too small.",
      },
      {
        q: 'Is the Amazon review checker free?',
        a: 'Yes. ReviewLens is free and needs no account.',
      },
    ],
    sources: [
      { label: 'PPC Land: Amazon splits variation reviews (2026)', url: 'https://ppc.land/amazon-splits-variation-reviews-in-bid-to-stop-misleading-ratings/' },
      { label: 'M2E Pro: Amazon update on product variation reviews', url: 'https://blog.m2epro.com/amazons-big-update-on-product-variation-reviews/' },
      { label: 'FTC: ReportFraud.ftc.gov', url: 'https://reportfraud.ftc.gov/' },
    ],
    related: [
      { label: 'How to spot fake Amazon reviews', path: '/blog/how-to-spot-fake-amazon-reviews-2026/' },
      { label: 'Best Fakespot alternatives', path: '/fakespot-alternative/' },
      { label: 'ReviewMeta alternatives', path: '/reviewmeta-alternative/' },
    ],
  },

  /* ─── Walmart review checker ───────────────────────────── */
  {
    path: '/walmart-review-checker/',
    kind: 'guide',
    kicker: 'Walmart',
    title: 'Walmart Review Checker: Are These Walmart Reviews Real?',
    seoTitle: 'Walmart Review Checker: Spot Fake Reviews Free',
    description:
      'Check Walmart reviews before you buy. Paste a link into our free web checker or use the ReviewLens extension to grade any Walmart listing A to F.',
    published: '2026-11-01',
    updated: '2026-11-01',
    readTime: '6 min read',
    breadcrumb: [HOME, { name: 'Walmart review checker', path: '/walmart-review-checker/' }],
    answer: (
      <>
        Paste a Walmart product link into the free checker at <A to="/analyze/">reviewlense.com/analyze</A>, or install the ReviewLens
        extension and open the product page. ReviewLens reads Walmart's own review data, flags review bursts, five-star clustering,
        unverified buyers and very short reviews, checks Reddit, and gives an A to F grade.
      </>
    ),
    body: (
      <>
        <H2>How ReviewLens checks Walmart reviews</H2>
        <P>
          ReviewLens reads up to 20 reviews from Walmart's own review data, together with the product's rating breakdown, review dates
          and verified-purchase flags. It runs the same four checks it runs on Amazon, so grades mean the same thing on both stores, then
          adds what Reddit says. See <A to="/how-it-works/">the full method</A>.
        </P>

        <H2>Walmart-specific things to watch</H2>
        <H3>Reviews copied in from brand websites</H3>
        <P>
          Walmart lets brands syndicate reviews from their own websites, and Walmart attributes those reviews to the brand or site they
          came from. They come from real customers, but those customers didn't buy at Walmart, and the brand chose to share them. Give
          them a little less weight than reviews from Walmart buyers.
        </P>
        <H3>Free-product reviews</H3>
        <P>
          Walmart has run review sampling programs, such as its Spark Reviewer program, that send shoppers free products in exchange
          for honest reviews. Like Amazon Vine reviews, these aren't fake, but the reviewer didn't pay. Check the labels on the reviews
          you're relying on.
        </P>
        <H3>Who is actually selling it</H3>
        <P>
          Many Walmart listings are sold by third-party Marketplace sellers rather than Walmart itself. The reviews describe the
          product, not the seller, so check the seller's own rating before buying anything expensive.
        </P>

        <H2>What our data shows on Walmart</H2>
        <P>
          From October 22 to November 1, 2026, ReviewLens users ran 109 graded checks on Walmart listings: 25% earned an A, 53% a B, 17%
          a C and 5% a D. Walmart listings drew noticeably more cautious grades than Amazon, though the sample is still small. See the
          full <A to="/fake-review-statistics/">fake review statistics</A>.
        </P>
      </>
    ),
    faq: [
      {
        q: 'Can I check a Walmart link without installing anything?',
        a: 'Yes. Paste the Walmart product link into the web checker at reviewlense.com/analyze and you get the same A to F grade the extension gives.',
      },
      {
        q: 'Are all Walmart reviews from Walmart buyers?',
        a: "No. Some are syndicated from brand websites and are attributed to that site. Walmart also marks reviews from verified purchasers, which ReviewLens uses in its unverified-buyer check.",
      },
      {
        q: 'Which Walmart site does ReviewLens support?',
        a: 'walmart.com in the US.',
      },
    ],
    sources: [
      { label: 'Walmart Marketplace: review syndication program', url: 'https://marketplace.walmart.com/review-syndication-program' },
      { label: 'Acadia: Walmart.com review syndication options', url: 'https://acadia.io/walmart-com-review-syndication-what-are-the-options/' },
    ],
    related: [
      { label: 'eBay review checker', path: '/ebay-review-checker/' },
      { label: 'Etsy review checker', path: '/etsy-review-checker/' },
      { label: 'Best Fakespot alternatives', path: '/fakespot-alternative/' },
    ],
  },

  /* ─── eBay review checker ──────────────────────────────── */
  {
    path: '/ebay-review-checker/',
    kind: 'guide',
    kicker: 'eBay',
    title: 'eBay Review Checker: How to Tell if an eBay Listing Is Trustworthy',
    seoTitle: 'eBay Review Checker: Spot Fake Reviews Free',
    description:
      "eBay mixes product reviews with seller feedback. Here's how to read both, and how ReviewLens grades any eBay listing A to F for free.",
    published: '2026-11-01',
    updated: '2026-11-01',
    readTime: '6 min read',
    breadcrumb: [HOME, { name: 'eBay review checker', path: '/ebay-review-checker/' }],
    answer: (
      <>
        On eBay, product reviews and seller feedback are two different things. ReviewLens grades the product's reviews from A to F and
        checks Reddit. For the seller, look at the positive feedback percentage over the last 12 months, the number of ratings behind
        it, and the most recent negative comments. Paste an eBay link into <A to="/analyze/">reviewlense.com/analyze</A> or use the
        Chrome extension on eight eBay sites.
      </>
    ),
    body: (
      <>
        <H2>Product reviews vs seller feedback</H2>
        <P>
          eBay product reviews belong to the catalog product, so the same reviews can appear on many listings for that product. Seller
          feedback is about the seller and the transaction: shipping, packaging, whether the item matched the description. Not every
          listing has product reviews; used, one-of-a-kind and handmade items usually don't.
        </P>

        <H2>How eBay's feedback percentage works</H2>
        <P>
          The positive feedback percentage counts positive and negative ratings from the last 12 months and leaves neutral ratings out.
          Repeat feedback from the same buyer in the same week counts once. The feedback score is a separate count that builds up over
          the seller's lifetime. So a 99% seller with 20 ratings is a very different bet from a 99% seller with 20,000.
        </P>

        <H2>How ReviewLens checks eBay listings</H2>
        <P>
          ReviewLens opens the listing, finds the catalog product behind it and reads up to 20 of its reviews, then runs the same
          review-pattern checks it uses everywhere: bursts, five-star clustering, unverified buyers and very short reviews. When eBay
          only exposes an overall rating, it runs the checks it can and tells you the data was limited. Then it searches Reddit. The
          details are on <A to="/how-it-works/">how ReviewLens scores reviews</A>.
        </P>

        <H2>Red flags on eBay</H2>
        <UL>
          <LI>A new, branded item priced far below every other listing, which is a common sign of counterfeits.</LI>
          <LI>A seller with only a handful of ratings selling expensive items.</LI>
          <LI>Feedback that comes almost entirely from cheap purchases while the item you want is expensive.</LI>
          <LI>Stock photos on a listing for a used item.</LI>
          <LI>Recent negative feedback that mentions the item not matching its description.</LI>
        </UL>

        <H2>What our data shows on eBay</H2>
        <P>
          From October 22 to November 1, 2026, ReviewLens users ran 584 graded checks on eBay listings: 41% earned an A, 38% a B, 19% a C
          and 3% a D or F. That's a much more mixed picture than Amazon. See the full{' '}
          <A to="/fake-review-statistics/">fake review statistics</A>.
        </P>

        <H2>Supported eBay sites</H2>
        <P>ebay.com, ebay.co.uk, ebay.de, ebay.fr, ebay.ca, ebay.com.au, ebay.it and ebay.es.</P>
      </>
    ),
    faq: [
      {
        q: 'What is a good eBay feedback rating?',
        a: 'Look at the percentage and the count together. A high percentage from thousands of ratings is strong; the same percentage from a few dozen ratings tells you much less. Read the recent negative comments either way.',
      },
      {
        q: 'Can I check an eBay link without the extension?',
        a: 'Yes. Paste the listing link into the web checker at reviewlense.com/analyze.',
      },
      {
        q: 'Why does an eBay listing have no product reviews?',
        a: "Product reviews attach to eBay's catalog products. Used, unique and handmade items often aren't in the catalog, so they have seller feedback but no product reviews.",
      },
    ],
    sources: [
      { label: 'eBay: how to find a trusted seller', url: 'https://pages.ebay.com/find-trusted-seller' },
      { label: 'Web Retailer: eBay feedback explained', url: 'https://webretailer.com/b/ebay-feedback' },
    ],
    related: [
      { label: 'Walmart review checker', path: '/walmart-review-checker/' },
      { label: 'Etsy review checker', path: '/etsy-review-checker/' },
      { label: 'Fake review statistics 2026', path: '/fake-review-statistics/' },
    ],
  },

  /* ─── Etsy review checker ──────────────────────────────── */
  {
    path: '/etsy-review-checker/',
    kind: 'guide',
    kicker: 'Etsy',
    title: "Etsy Review Checker: Can You Trust This Etsy Shop's Reviews?",
    seoTitle: 'Etsy Review Checker: Can You Trust These Reviews?',
    description:
      'Every Etsy review comes from a buyer, but ratings can still be padded. See what to check, and grade any Etsy listing A to F with ReviewLens, free.',
    published: '2026-11-01',
    updated: '2026-11-01',
    readTime: '6 min read',
    breadcrumb: [HOME, { name: 'Etsy review checker', path: '/etsy-review-checker/' }],
    answer: (
      <>
        Only buyers can review on Etsy, so the usual "unverified buyer" check doesn't apply. What matters is whether the ratings look
        padded: a wall of five-star reviews, bursts of reviews in one week, and lots of very short, generic comments. ReviewLens checks
        all three on any Etsy listing, adds Reddit context and gives an A to F grade. Paste a link at{' '}
        <A to="/analyze/">reviewlense.com/analyze</A> or use the extension.
      </>
    ),
    body: (
      <>
        <H2>How Etsy reviews work</H2>
        <UL>
          <LI>Only people who bought from the shop can leave a review.</LI>
          <LI>Buyers get a limited window to review, generally 100 days around delivery, and can edit their review during it.</LI>
          <LI>Reviews belong to the specific listing, while the shop's overall rating pools every listing.</LI>
          <LI>
            Etsy has been moving shop ratings from a 12-month average to an all-time rating weighted toward recent reviews.
          </LI>
        </UL>

        <H2>How Etsy reviews get padded</H2>
        <P>
          Because every reviewer is a buyer, Etsy manipulation looks different from Amazon's. The most common pattern is a seller
          offering a discount or freebie for a five-star review. Reviews like that tend to be short, generic and bunched at five stars,
          sometimes arriving in bursts after a promotion.
        </P>
        <P>
          Also check where a shop's reviews come from. If most of its glowing reviews are on cheap items and the expensive piece you
          want has few, the shop's star rating says less about your purchase than it seems.
        </P>

        <H2>How ReviewLens checks Etsy listings</H2>
        <P>
          ReviewLens reads the listing's rating breakdown and its reviews with their dates, then runs three checks: five-star
          clustering, review bursts and very short reviews. It skips the unverified-buyer check, since Etsy already limits reviews to
          buyers. Then it searches Reddit for the shop and product. Full details on{' '}
          <A to="/how-it-works/">how ReviewLens scores reviews</A>.
        </P>

        <H2>What our data shows on Etsy</H2>
        <P>
          From October 22 to November 1, 2026, ReviewLens users ran 171 graded checks on Etsy listings: 36% earned an A, 33% a B, 28% a C
          and 3% a D or F. Etsy had the highest share of C grades of the four stores we cover, though the sample is still small. See the
          full <A to="/fake-review-statistics/">fake review statistics</A>.
        </P>
      </>
    ),
    faq: [
      {
        q: 'Are Etsy reviews verified?',
        a: 'Yes. Only buyers can leave reviews on Etsy, which is why ReviewLens skips its unverified-buyer check there and looks at rating patterns instead.',
      },
      {
        q: 'Can Etsy sellers delete bad reviews?',
        a: "Sellers can't delete reviews themselves. Buyers can edit their own review during the review window, and Etsy can remove reviews that break its rules.",
      },
      {
        q: 'Does ReviewLens work on Etsy outside the US?',
        a: 'Yes. It works on etsy.com listings, including country versions such as etsy.com/uk.',
      },
    ],
    sources: [
      { label: 'Etsy Help: how the review system works for sellers', url: 'https://help.etsy.com/hc/en-gb/articles/360000572708-How-the-Review-System-Works-for-Sellers' },
      { label: 'Vendoo: how to leave a review on Etsy', url: 'https://blog.vendoo.co/how-to-leave-a-review-on-etsy' },
    ],
    related: [
      { label: 'Best Fakespot alternatives', path: '/fakespot-alternative/' },
      { label: 'eBay review checker', path: '/ebay-review-checker/' },
      { label: 'How ReviewLens scores reviews', path: '/how-it-works/' },
    ],
  },

  /* ─── Methodology ──────────────────────────────────────── */
  {
    path: '/how-it-works/',
    kind: 'guide',
    kicker: 'Methodology',
    title: 'How ReviewLens Scores Reviews: The Full Method',
    seoTitle: 'How ReviewLens Scores Reviews (Full Methodology)',
    description:
      'Exactly how ReviewLens turns reviews and Reddit discussions into an A to F grade: every check, threshold, penalty and limitation, in plain English.',
    published: '2026-11-01',
    updated: '2026-11-01',
    readTime: '7 min read',
    breadcrumb: [HOME, { name: 'How it works', path: '/how-it-works/' }],
    answer: (
      <>
        Every listing starts at 100 points. ReviewLens subtracts points for each red flag it finds in the reviews (25 for a high-risk
        flag, 15 for medium, 8 for low), then blends that score 70/30 with how Reddit talks about the product. 80 or more is an A, 65 to
        79 a B, 50 to 64 a C, 35 to 49 a D, and below 35 an F. When there isn't enough data, it tells you instead of guessing.
      </>
    ),
    body: (
      <>
        <H2>The four review checks</H2>
        <Table
          head={['Check', 'What triggers it', 'Points lost']}
          rows={[
            ['Review burst', 'At least 10 dated reviews, and one week has more than 5 times the weekly average and more than 20 reviews', '25'],
            ['Unverified buyers', 'More than 40% of reviews are not from verified purchases', '15, or 25 above 60%'],
            ['Five-star clustering', 'More than 80% five-star ratings and under 5% two- and three-star ratings', '15'],
            ['Very short reviews', 'More than half of the reviews read are under 10 words', '8'],
          ]}
        />
        <P>
          The clustering check uses the store's full star chart when the page shows one, so it reflects every rating, not just the
          reviews in the sample. On Etsy, where every reviewer is a buyer, the unverified-buyer check is skipped.
        </P>

        <H2>The sample-size check</H2>
        <P>
          A grade built on two or three reviews would be noise. If ReviewLens can read fewer than 5 reviews, it sets the review half of
          the score to a neutral 50 and shows a warning that the sample is too small. If it can read no reviews and Reddit has no
          discussion of the product either, you get no grade at all.
        </P>

        <H2>The Reddit check</H2>
        <P>ReviewLens searches Reddit for the product and scores every post it finds for relevance:</P>
        <UL>
          <LI>A match on the product's ID adds 12 points; a brand mention adds 5.</LI>
          <LI>Product words in a post title count twice as much as the same words in the body.</LI>
          <LI>Product-review and shopping communities, like r/BuyItForLife, add 3.</LI>
          <LI>More than 60 off-topic communities are filtered out, and posts scoring under 3 are dropped.</LI>
        </UL>
        <P>
          The Reddit score is the share of positive versus negative language across the remaining posts, with more relevant posts
          counting more. You see the top threads, sorted by upvotes, so you can read them yourself.
        </P>

        <H2>How the final grade is calculated</H2>
        <P>
          When both halves have data, the overall score is 70% review checks and 30% Reddit. When only one half has data, that half is
          used alone, so a missing Reddit discussion never drags a product toward a fake neutral score.
        </P>
        <Table
          head={['Grade', 'Score', 'Meaning']}
          rows={[
            ['A', '80 to 100', 'Trustworthy: no meaningful warning signs'],
            ['B', '65 to 79', 'Mostly solid: a minor concern'],
            ['C', '50 to 64', 'Cautious: read the reviews carefully'],
            ['D', '35 to 49', 'Suspect: several red flags'],
            ['F', '0 to 34', 'Avoid: strong manipulation signals'],
          ]}
        />

        <H2>A worked example</H2>
        <Callout>
          A listing shows a review burst (minus 25) and five-star clustering (minus 15), so its review score is 100 - 25 - 15 = 60.
          Reddit discussion is mostly negative, scoring 40. The overall score is 0.7 x 60 + 0.3 x 40 = 54, which is a C.
        </Callout>

        <H2>What ReviewLens doesn't do</H2>
        <UL>
          <LI>It doesn't label individual reviews as fake. It scores patterns across the listing.</LI>
          <LI>It doesn't use a machine-learning model or try to detect AI-written text. Every rule is listed on this page.</LI>
          <LI>It reads a sample of reviews plus the star chart, not every review a product has ever had.</LI>
          <LI>It doesn't judge product quality. A great product can have padded reviews, and a mediocre one can have honest ones.</LI>
          <LI>Price history is shown alongside the grade but never changes it.</LI>
        </UL>

        <H2>Privacy</H2>
        <P>
          Analysis runs in your browser. ReviewLens sends anonymous usage counts and check results, like the store, the grade and how many
          reviews it read, but never product IDs, page addresses or prices, and you can switch them off in the extension. Details in the{' '}
          <A to="/privacy/">privacy policy</A>.
        </P>
      </>
    ),
    faq: [
      {
        q: 'Does a high grade mean the product is good?',
        a: 'No. The grade is about whether the reviews look trustworthy, not about product quality. Read the reviews themselves for that.',
      },
      {
        q: 'Why do some products get no grade?',
        a: "When ReviewLens can't read any reviews and finds no Reddit discussion, it shows no grade instead of guessing. With fewer than 5 readable reviews, it warns you that the sample is too small.",
      },
      {
        q: 'Does ReviewLens use AI?',
        a: 'No machine-learning model decides the grade. ReviewLens uses the transparent rules on this page plus a Reddit search, so you can check every result yourself.',
      },
    ],
    related: [
      { label: 'Fake review statistics 2026', path: '/fake-review-statistics/' },
      { label: 'Best Fakespot alternatives', path: '/fakespot-alternative/' },
      { label: 'Amazon review checker', path: '/amazon-review-checker/' },
    ],
  },

  /* ─── Original data ────────────────────────────────────── */
  {
    path: '/fake-review-statistics/',
    kind: 'guide',
    kicker: 'Data',
    title: 'Fake Review Statistics 2026: What 63,533 Product Checks Show',
    seoTitle: 'Fake Review Statistics 2026: 63,533 Product Checks',
    description:
      'Original data from 63,533 ReviewLens checks on Amazon, Walmart, eBay and Etsy, plus the best outside research on how common fake reviews are.',
    published: '2026-11-01',
    updated: '2026-11-01',
    readTime: '8 min read',
    breadcrumb: [HOME, { name: 'Fake review statistics', path: '/fake-review-statistics/' }],
    answer: (
      <>
        Across 63,533 product checks by ReviewLens users between August 4 and November 1, 2026, 74.9% of graded listings earned an A,
        13.9% a B and 10.7% a C, while 0.6% got a D or F. Another 6.7% couldn't be graded because too few reviews were readable. Amazon
        listings graded cleanest; Walmart, eBay and Etsy drew far more cautious grades. For comparison, a 2023 UK government study
        estimated that 11% to 15% of reviews in three common product categories are likely fake.
      </>
    ),
    body: (
      <>
        <H2>Key findings</H2>
        <UL>
          <LI>
            <B>About 1 in 9 listings showed real warning signs.</B> 11.3% of graded checks scored a C or worse.
          </LI>
          <LI>
            <B>Strong manipulation is rare in what people check.</B> Only 0.6% of graded checks got a D or F.
          </LI>
          <LI>
            <B>Amazon looked cleanest.</B> Since per-store grading began on October 22, 81% of Amazon checks earned an A, against 41%
            on eBay, 36% on Etsy and 25% on Walmart.
          </LI>
          <LI>
            <B>Etsy had the most "cautious" grades.</B> Over the same period, 28% of Etsy checks scored a C.
          </LI>
          <LI>
            <B>Most checks found nothing alarming.</B> The average check raised 0.7 red flags, and 42% raised none.
          </LI>
        </UL>

        <H2>Grades across all stores</H2>
        <Table
          head={['Grade', 'Checks', 'Share of graded checks']}
          caption="ReviewLens checks, August 4 to November 1, 2026."
          rows={[
            ['A (trustworthy)', '44,372', '74.9%'],
            ['B (mostly solid)', '8,214', '13.9%'],
            ['C (cautious)', '6,316', '10.7%'],
            ['D (suspect)', '248', '0.4%'],
            ['F (avoid)', '118', '0.2%'],
            ['No grade (too little data)', '4,265', '6.7% of all checks'],
          ]}
        />

        <H2>Where people check</H2>
        <Table
          head={['Store', 'Share of checks']}
          caption="ReviewLens checks, August 4 to November 1, 2026."
          rows={[
            ['Amazon', '87.2%'],
            ['eBay', '8.2%'],
            ['Etsy', '2.5%'],
            ['Walmart', '2.0%'],
          ]}
        />

        <H2>Grades by store</H2>
        <Table
          head={['Store', 'Graded checks', 'A', 'B', 'C', 'D or F']}
          caption="ReviewLens checks, October 22 to November 1, 2026, when per-store grading began."
          rows={[
            ['Amazon', '6,302', '81%', '11%', '8%', '0.1%'],
            ['eBay', '584', '41%', '38%', '19%', '3%'],
            ['Etsy', '171', '36%', '33%', '28%', '3%'],
            ['Walmart', '109', '25%', '53%', '17%', '5%'],
          ]}
        />
        <P>
          Compare stores with care. Each store exposes different review data: Amazon shows a full star chart and verified-purchase
          labels, many eBay listings only carry catalog reviews, and on Etsy the unverified-buyer check doesn't apply. The Walmart and
          Etsy samples are also small. The gap is real, but it isn't a precise ranking.
        </P>

        <H2>What outside research says</H2>
        <UL>
          <LI>
            <B>11% to 15% of reviews are likely fake</B> in consumer electronics, home and kitchen, and sports and outdoors, according
            to a 2023 study for the UK Department for Business and Trade. It modeled 2.1 million reviews across 9 UK e-commerce
            platforms and found that well-written fake reviews made people more likely to buy.
          </LI>
          <LI>
            <B>Fake reviews are illegal in the US.</B> The FTC's rule banning fake reviews and testimonials, including AI-generated
            ones, took effect on October 21, 2024, with civil penalties of up to $51,744 per violation at 2024 rates.
          </LI>
          <LI>
            <B>The UK followed in 2025.</B> The Digital Markets, Competition and Consumers Act 2024 made fake reviews a banned practice
            from April 2025.
          </LI>
          <LI>
            <B>The best-known checker is gone.</B> Fakespot shut down on July 1, 2025. See our{' '}
            <A to="/fakespot-alternative/">Fakespot alternatives</A>.
          </LI>
        </UL>

        <H2>How we collected this data</H2>
        <P>
          A check is one ReviewLens analysis of a product page by a user of the extension. ReviewLens counts checks anonymously: it
          records the store and the grade, never the product, the page address or anything about the person. The figures come straight
          from those counts.
        </P>
        <UL>
          <LI>
            <B>Not a random sample.</B> People choose what they check, and the same product checked by several people counts each
            time. Popular products are overrepresented.
          </LI>
          <LI>
            <B>Grades measure warning signs, not proof.</B> An A means the reviews didn't show the patterns ReviewLens looks for. It
            can't catch every fake.
          </LI>
          <LI>
            <B>The method is public.</B> Every check and threshold is on <A to="/how-it-works/">how ReviewLens scores reviews</A>.
          </LI>
        </UL>

        <H2>How to cite this data</H2>
        <Callout>
          ReviewLens, "Fake Review Statistics 2026", reviewlense.com/fake-review-statistics/, based on 63,533 product checks from August
          4 to November 1, 2026.
        </Callout>
        <P>We update this page as more data comes in. Journalists and researchers can ask us for figures by store or by month.</P>
      </>
    ),
    faq: [
      {
        q: 'What percentage of online reviews are fake?',
        a: 'There is no single reliable number. A 2023 UK government study estimated 11% to 15% of reviews in three common product categories are likely fake. In ReviewLens data from 63,533 product checks in 2026, about 1 in 9 listings showed enough warning signs for a C grade or worse.',
      },
      {
        q: 'Are most Amazon reviews fake?',
        a: 'No. 81% of the Amazon listings ReviewLens users checked between October 22 and November 1, 2026 earned an A. A clean grade lowers the risk but is not proof, so check expensive purchases carefully.',
      },
      {
        q: 'Is it illegal to post fake reviews?',
        a: 'In the US, the FTC banned fake reviews and testimonials from October 21, 2024, with civil penalties of up to $51,744 per violation at 2024 rates. In the UK, fake reviews became a banned practice in April 2025.',
      },
    ],
    sources: [
      { label: 'UK Department for Business and Trade: fake online reviews research, executive summary (2023)', url: 'https://www.gov.uk/government/publications/investigating-the-prevalence-and-impact-of-fake-reviews/fake-online-reviews-research-executive-summary' },
      { label: 'UK Department for Business and Trade: full report (PDF)', url: 'https://assets.publishing.service.gov.uk/media/6447c00c529eda000c3b03c5/fake-online-reviews-research.pdf' },
      { label: 'Wilson Sonsini: FTC final rule banning fake reviews and testimonials', url: 'https://wsgr.com/en/insights/ftc-issues-final-rule-banning-fake-and-misleading-consumer-reviews-and-testimonials.html' },
      { label: 'UK Competition and Markets Authority: fake reviews guidance (CMA208)', url: 'https://assets.publishing.service.gov.uk/media/67eeb64fe9c76fa33048c790/CMA208_-_Fake_reviews_guidance.pdf' },
      { label: 'Linuxiac: Mozilla shuts down Fakespot (May 2025)', url: 'https://linuxiac.com/mozilla-shuts-down-pocket-and-fakespot-services/' },
    ],
    related: [
      { label: 'Are online reviews fake?', path: '/blog/are-online-reviews-fake/' },
      { label: 'How ReviewLens scores reviews', path: '/how-it-works/' },
      { label: 'Best Fakespot alternatives', path: '/fakespot-alternative/' },
    ],
  },
];
