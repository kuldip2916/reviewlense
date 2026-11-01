import type { Article } from '../pages/ArticlePage';
import { A, B, H2, LI, OL, P, UL } from '../pages/ArticlePage';

/* Blog posts. Same shape as the guides; listed on /blog/. */

const BLOG = [{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog/' }];

export const POSTS: Article[] = [
  /* ─── How to spot fake Amazon reviews ──────────────────── */
  {
    path: '/blog/how-to-spot-fake-amazon-reviews-2026/',
    kind: 'post',
    kicker: 'Guide',
    title: 'How to Spot Fake Amazon Reviews in 2026',
    seoTitle: 'How to Spot Fake Amazon Reviews in 2026 (9 Signs)',
    description:
      'Fake Amazon reviews have gotten harder to spot. Here are 9 warning signs to check before you buy, and the free tools that check them for you.',
    published: '2026-04-01',
    updated: '2026-11-01',
    readTime: '10 min read',
    breadcrumb: [...BLOG, { name: 'How to spot fake Amazon reviews', path: '/blog/how-to-spot-fake-amazon-reviews-2026/' }],
    answer: (
      <>
        Look at the whole star chart, not the average. Check when the reviews arrived, read the 3-star reviews, and click on a few
        reviewers. Watch for free-product labels, make sure the reviews match the exact variation you're buying, and search Reddit for
        the product. A free checker like ReviewLens runs several of these checks for you in a few seconds.
      </>
    ),
    body: (
      <>
        <P>
          Fake reviews used to be easy to spot: broken English, five stars, "great product". In 2026 they're more careful. Paid
          reviewers write longer reviews, buy the product so the review shows as verified, and space their posts out. No single sign
          proves a review is fake, but several together usually do. Here are the nine we look for.
        </P>

        <H2>1. The star chart has no middle</H2>
        <P>
          Click the star rating to open the full breakdown. Real products almost always collect some 2 and 3 star reviews, because
          real buyers have mixed experiences. When more than 80% of ratings are five stars and fewer than 5% are twos and threes, the
          rating has probably been padded. A shape with lots of fives, a spike of ones and little in between is another classic sign:
          real buyers who were let down sitting next to a wall of bought praise.
        </P>

        <H2>2. Reviews arrive in bursts</H2>
        <P>
          Sort reviews by most recent and look at the dates. A product that gets two reviews a week and then forty in one week, mostly
          five stars, has usually just run a review campaign. ReviewLens flags a burst when one week has more than five times the usual
          weekly volume.
        </P>

        <H2>3. Reviews are short and generic</H2>
        <P>
          "Great product, highly recommend" tells you nothing, and that's the point: it's cheap to write and fits any listing. Be wary
          when most reviews are under ten words, praise the product without describing it, or repeat the same phrases.
        </P>

        <H2>4. The reviewers don't look like real shoppers</H2>
        <P>
          Click on three or four reviewer names. Warning signs include accounts that only review one brand, that post several reviews
          on the same day, that give five stars to everything, or that were created recently and have reviewed nothing else.
        </P>

        <H2>5. Many reviews aren't verified purchases</H2>
        <P>
          The Verified Purchase badge means Amazon recorded a purchase. If a large share of reviews lack it, that's a warning sign.
          The reverse isn't proof of honesty, though: some paid-review schemes have people buy the product and refund them later, so
          verified reviews can still be bought.
        </P>

        <H2>6. Free-product reviews dominate</H2>
        <P>
          Reviews from Amazon's Vine program are labeled as reviews of a free product. They're allowed and they aren't fake, but the
          reviewer didn't pay. If most of a product's detailed reviews come from free products, give the paid reviews more weight.
        </P>

        <H2>7. The reviews are about a different product</H2>
        <P>
          Amazon used to pool reviews across all variations of a listing, which let sellers park a new product under an old one's
          reviews. Starting February 12, 2026, Amazon stopped sharing reviews between variations that work differently, rolling the
          change out through May 31, 2026. Variations like color and size can still share. Check that the reviews mention the exact
          model you're buying.
        </P>

        <H2>8. Photos don't match the listing</H2>
        <P>
          Customer photos are hard to fake at scale, which makes them useful. Be suspicious when review photos look like product shots,
          show a different item, or are missing entirely from a product with thousands of reviews.
        </P>

        <H2>9. Nobody outside Amazon is talking about it</H2>
        <P>
          Search the product name plus "reddit". Real products with lots of sales usually get discussed somewhere: buying advice
          threads, complaints, comparisons. A product with 5,000 glowing Amazon reviews and no independent discussion anywhere is worth a
          second look. Reddit threads are much harder for a seller to fake than their own product page.
        </P>

        <H2>Let a tool do the checking</H2>
        <P>
          <A to="/amazon-review-checker/">ReviewLens</A> is a free Chrome extension that runs the star-chart, timing, short-review and
          verified-purchase checks on any Amazon product page, then searches Reddit and gives an A to F grade with every red flag
          listed. For a quick check without installing anything, FakeFind's free website recalculates a product's rating from an Amazon
          link. We compare the options in our <A to="/fakespot-alternative/">Fakespot alternatives guide</A>.
        </P>

        <H2>What to do if you find fake reviews</H2>
        <UL>
          <LI>Report the review to Amazon with the Report link under it.</LI>
          <LI>
            In the US, report deceptive reviews to the FTC at <A to="https://reportfraud.ftc.gov/">ReportFraud.ftc.gov</A>. Fake reviews
            have been illegal under the FTC's rule since October 21, 2024.
          </LI>
          <LI>Prefer listings with an easy return policy, and buy something else when the warning signs stack up.</LI>
        </UL>
      </>
    ),
    faq: [
      {
        q: 'How common are fake reviews on Amazon?',
        a: "There's no reliable Amazon-only figure. A 2023 UK government study estimated 11% to 15% of reviews in three common product categories across 9 platforms are likely fake. In ReviewLens data, 81% of Amazon listings checked from October 22 to November 1, 2026 showed no meaningful warning signs.",
      },
      {
        q: 'Are Verified Purchase reviews always real?',
        a: 'No. The badge only means Amazon recorded a purchase. Some paid-review schemes refund buyers after they post, so treat the badge as one signal among several.',
      },
      {
        q: 'Are Amazon Vine reviews fake?',
        a: "No. Vine reviewers receive products for free and their reviews are labeled. They're allowed, but the reviewer didn't pay, so weigh them accordingly.",
      },
      {
        q: 'Can tools detect AI-written reviews?',
        a: 'Not reliably. Checkers like ReviewLens look at patterns across a listing, such as bursts and five-star clustering, which still show up when the text itself is well written.',
      },
    ],
    sources: [
      { label: 'UK Department for Business and Trade: fake online reviews research (2023)', url: 'https://www.gov.uk/government/publications/investigating-the-prevalence-and-impact-of-fake-reviews/fake-online-reviews-research-executive-summary' },
      { label: 'PPC Land: Amazon splits variation reviews (2026)', url: 'https://ppc.land/amazon-splits-variation-reviews-in-bid-to-stop-misleading-ratings/' },
      { label: 'Wilson Sonsini: FTC final rule banning fake reviews', url: 'https://wsgr.com/en/insights/ftc-issues-final-rule-banning-fake-and-misleading-consumer-reviews-and-testimonials.html' },
      { label: 'FTC: ReportFraud.ftc.gov', url: 'https://reportfraud.ftc.gov/' },
    ],
    related: [
      { label: 'Amazon review checker', path: '/amazon-review-checker/' },
      { label: 'Best Fakespot alternatives', path: '/fakespot-alternative/' },
      { label: 'Fake review statistics 2026', path: '/fake-review-statistics/' },
    ],
  },

  /* ─── Are online reviews fake? ─────────────────────────── */
  {
    path: '/blog/are-online-reviews-fake/',
    kind: 'post',
    kicker: 'Guide',
    title: 'Are Online Reviews Fake? What the Data Says in 2026',
    seoTitle: 'Are Online Reviews Fake? What the Data Says (2026)',
    description:
      "How common are fake reviews, how are they made, and what changed when the US and UK banned them? The data, plus 5 checks you can do in seconds.",
    published: '2026-03-25',
    updated: '2026-11-01',
    readTime: '8 min read',
    breadcrumb: [...BLOG, { name: 'Are online reviews fake?', path: '/blog/are-online-reviews-fake/' }],
    answer: (
      <>
        Some are, but not most. A 2023 UK government study estimated that 11% to 15% of reviews in three common product categories are
        likely fake. In ReviewLens data from 63,533 product checks in 2026, about 1 in 9 listings showed enough warning signs for a C
        grade or worse. Fake reviews are now illegal in the US (since October 2024) and the UK (since April 2025), but they haven't
        disappeared.
      </>
    ),
    body: (
      <>
        <H2>How common are fake reviews?</H2>
        <P>
          The most careful estimate comes from a 2023 study for the UK Department for Business and Trade. Researchers modeled 2.1
          million reviews across 9 UK e-commerce platforms and estimated that 11% to 15% of reviews in consumer electronics, home and
          kitchen, and sports and outdoors are likely fake. In an experiment with 4,900 shoppers, well-written fake reviews made people
          more likely to buy.
        </P>
        <P>
          Our own numbers point the same way. Across 63,533 product checks by ReviewLens users between August 4 and November 1, 2026,
          74.9% of graded listings looked clean, 10.7% earned a cautious C, and 0.6% showed strong manipulation signals. That's about 1
          listing in 9 with real warning signs. The full breakdown, by store, is in our{' '}
          <A to="/fake-review-statistics/">fake review statistics</A>.
        </P>
        <P>
          Be wary of very large figures you see quoted online, like "40% of reviews are fake". They usually lack a published method,
          mix different review sites, or count every unverified review as fake.
        </P>

        <H2>How fake reviews are made</H2>
        <UL>
          <LI>
            <B>Review farms.</B> Groups of accounts paid per review, often coordinated in chat groups and paid after the review goes
            live.
          </LI>
          <LI>
            <B>Review for refund.</B> The reviewer buys the product so the review shows as verified, then gets the money back.
          </LI>
          <LI>
            <B>Incentives.</B> Discounts, gift cards or free products offered in exchange for a five-star review, sometimes slipped
            into the package as a card.
          </LI>
          <LI>
            <B>Borrowed reviews.</B> A new product listed as a variation of an older one so it inherits that product's reviews. Amazon
            narrowed this in 2026 by no longer sharing reviews between variations that work differently.
          </LI>
          <LI>
            <B>AI-written reviews.</B> Language models make fake reviews fluent and varied, which is why patterns across a listing
            matter more than the wording of any one review.
          </LI>
        </UL>

        <H2>What the law says now</H2>
        <P>
          In the US, the FTC's rule on consumer reviews and testimonials took effect on October 21, 2024. It bans fake reviews and
          testimonials, including AI-generated ones, buying positive or negative reviews, and suppressing honest negative reviews.
          Companies that knowingly break it face civil penalties of up to $51,744 per violation at 2024 rates.
        </P>
        <P>
          In the UK, the Digital Markets, Competition and Consumers Act 2024 made fake reviews a banned practice from April 2025, and
          the Competition and Markets Authority has published guidance for businesses and review sites.
        </P>

        <H2>5 checks you can do in seconds</H2>
        <OL>
          <LI>
            <B>Open the full star chart.</B> A wall of five stars with almost no twos or threes is the clearest single warning sign.
          </LI>
          <LI>
            <B>Sort by most recent.</B> A sudden run of five-star reviews in one week usually means a campaign.
          </LI>
          <LI>
            <B>Read the 3-star reviews.</B> They're the most specific and the least likely to be bought.
          </LI>
          <LI>
            <B>Click on a few reviewers.</B> Single-brand accounts and same-day review sprees are red flags.
          </LI>
          <LI>
            <B>Search Reddit.</B> See the next section.
          </LI>
        </OL>

        <H2>The Reddit trick</H2>
        <P>
          Search for the product name plus "reddit". Independent threads are the best free signal there is, because a seller can
          control their own product page but can't easily control a community of strangers. Look for threads in buying-advice
          communities, complaints about defects, and comparisons with alternatives. Be cautious when a product has thousands of glowing
          reviews and no independent discussion at all.
        </P>
        <P>
          ReviewLens automates this: it searches Reddit, filters out off-topic communities and passing mentions, and shows you the most
          relevant threads next to its grade. See <A to="/how-it-works/">how ReviewLens scores reviews</A>.
        </P>
      </>
    ),
    faq: [
      {
        q: 'Are 5-star reviews fake?',
        a: 'Most aren\'t. A five-star review is only suspicious as part of a pattern: too many fives with almost no middling reviews, bursts of fives in one week, or short generic praise from unverified buyers.',
      },
      {
        q: 'Can I trust Verified Purchase reviews?',
        a: 'More than unverified ones, but not blindly. Some paid-review schemes refund buyers after they post, so a verified badge is one signal, not proof.',
      },
      {
        q: 'Is posting a fake review illegal?',
        a: 'In the US, the FTC has banned fake reviews and testimonials since October 21, 2024. In the UK, fake reviews became a banned practice in April 2025.',
      },
    ],
    sources: [
      { label: 'UK Department for Business and Trade: fake online reviews research (2023)', url: 'https://www.gov.uk/government/publications/investigating-the-prevalence-and-impact-of-fake-reviews/fake-online-reviews-research-executive-summary' },
      { label: 'Wilson Sonsini: FTC final rule banning fake reviews and testimonials', url: 'https://wsgr.com/en/insights/ftc-issues-final-rule-banning-fake-and-misleading-consumer-reviews-and-testimonials.html' },
      { label: 'Hunton: FTC rule covers reviews generated by AI and bots', url: 'https://hunton.com/hunton-retail-law-resource/ftc-issues-final-rule-targeting-fake-consumer-reviews-and-testimonials-including-those-generated-by-artificial-intelligence-ai-and-online-bots' },
      { label: 'UK Competition and Markets Authority: fake reviews guidance (CMA208)', url: 'https://assets.publishing.service.gov.uk/media/67eeb64fe9c76fa33048c790/CMA208_-_Fake_reviews_guidance.pdf' },
    ],
    related: [
      { label: 'Fake review statistics 2026', path: '/fake-review-statistics/' },
      { label: 'How to spot fake Amazon reviews', path: '/blog/how-to-spot-fake-amazon-reviews-2026/' },
      { label: 'Best Fakespot alternatives', path: '/fakespot-alternative/' },
    ],
  },
];

/** Retired post URLs and where they live now. The build writes a page at the
 *  old path that points search engines (canonical) and people (refresh) to
 *  the new one, since GitHub Pages can't send real 301s. */
export const REDIRECTS: Record<string, string> = {
  '/blog/best-fakespot-alternatives-2026/': '/fakespot-alternative/',
};
