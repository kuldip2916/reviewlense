// Runs the real handlers in api/ratings.ts against a real Postgres (PGlite, in
// memory, reached over a local socket the way production reaches its database).
//
//   npm test

import { after, before, beforeEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { PGlite } from '@electric-sql/pglite';
import { PGLiteSocketServer } from '@electric-sql/pglite-socket';

const PORT = 54871;
const TOKEN = 'token-for-tests-only';
const EXTENSION = 'chrome-extension://ncneomnblmiefoplgpcpkjijkhpafkei';
const DAY = 24 * 60 * 60 * 1000;

let db: PGlite;
let server: PGLiteSocketServer;
let api: typeof import('../api/ratings.ts');

before(async () => {
  db = await PGlite.create();
  await db.exec(readFileSync(new URL('../db/ratings.sql', import.meta.url), 'utf8'));
  server = new PGLiteSocketServer({ db, port: PORT, maxConnections: 10 });
  await server.start();
  delete process.env.DATABASE_URL_POOLED;
  process.env.DATABASE_URL = `postgres://postgres:postgres@127.0.0.1:${PORT}/postgres`;
  process.env.STATS_TOKEN = TOKEN;
  api = await import('../api/ratings.ts');
});

after(async () => {
  await server.stop();
  await db.close();
});

beforeEach(async () => {
  process.env.STATS_TOKEN = TOKEN;
  await db.exec('TRUNCATE ratings RESTART IDENTITY');
});

const graded = {
  store: 'amazon', grade: 'B', score: 72, reviewScore: 75, reviewsRead: 64, reviewSource: 'product',
  avgStars: 4.6, verifiedPct: 88, suspicious: 3, flags: ['REVIEW_BURST:high', 'GENERIC_REVIEWS:low'],
  redditPosts: 4, redditScore: 65, version: '1.8.9',
};
const ungraded = {
  store: 'walmart', grade: null, score: null, reviewScore: null, reviewsRead: 2, reviewSource: 'product',
  avgStars: null, verifiedPct: null, suspicious: 0, flags: ['INSUFFICIENT_DATA:low'],
  redditPosts: 0, redditScore: null, version: '1.8.9',
};

function post(body: unknown, headers: Record<string, string> = {}): Promise<Response> {
  return api.POST(new Request('https://reviewlense.com/api/ratings', {
    method: 'POST',
    headers: { 'content-type': 'application/json', origin: EXTENSION, ...headers },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  }));
}

function get(query = '', token: string | null = TOKEN): Promise<Response> {
  return api.GET(new Request(`https://reviewlense.com/api/ratings${query}`, {
    headers: token ? { authorization: `Bearer ${token}` } : {},
  }));
}

async function rows(): Promise<Record<string, any>[]> {
  return (await db.query<Record<string, any>>('SELECT * FROM ratings ORDER BY id')).rows;
}

/** Puts a rating straight into the table, dated in the past. */
async function seed(at: number, store: string, grade: string | null, more: { read?: number; flags?: string[] } = {}) {
  await db.query(
    `INSERT INTO ratings (rated_at, store, grade, score, reviews_read, review_source, suspicious, flags, reddit_posts, version)
     VALUES ($1, $2, $3, $4, $5, 'product', 0, $6, 0, '1.8.9')`,
    [new Date(at), store, grade, grade ? 70 : null, more.read ?? 40, more.flags ?? []],
  );
}

const utcDay = (ms: number) => new Date(ms).toISOString().slice(0, 10);

/* Saving */

test('a rating is saved with every part of its analysis', async () => {
  const res = await post(graded);
  assert.equal(res.status, 204);
  const [{ id, rated_at, ...saved }] = await rows();
  assert.deepEqual(saved, {
    store: 'amazon', grade: 'B', score: 72, review_score: 75, reviews_read: 64, review_source: 'product',
    avg_stars: 4.6, verified_pct: 88, suspicious: 3, flags: ['REVIEW_BURST:high', 'GENERIC_REVIEWS:low'],
    reddit_posts: 4, reddit_score: 65, version: '1.8.9',
  });
  assert.ok(Math.abs(Date.now() - new Date(rated_at).getTime()) < 5000, 'dated by the server, now');
});

test('a check that could not be graded is saved without a grade', async () => {
  assert.equal((await post(ungraded)).status, 204);
  const [row] = await rows();
  assert.equal(row.grade, null);
  assert.equal(row.score, null);
  assert.equal(row.reviews_read, 2);
});

test('ratings that arrive at the same moment are all saved', async () => {
  const statuses = await Promise.all(Array.from({ length: 30 }, () => post(graded).then((r) => r.status)));
  assert.deepEqual(new Set(statuses), new Set([204]));
  assert.equal((await rows()).length, 30);
});

test('nothing about the shopper or the product is saved, even when a request contains it', async () => {
  const res = await post(
    { ...graded, productId: 'B0TESTASIN', productName: 'Secret Kettle', url: 'https://www.amazon.com/dp/B0TESTASIN', price: 31.99, installId: 'install-123' },
    { 'x-forwarded-for': '203.0.113.9', 'user-agent': 'ShopperBrowser/1.0', referer: 'https://www.amazon.com/dp/B0TESTASIN' },
  );
  assert.equal(res.status, 204);
  const saved = JSON.stringify(await rows());
  for (const secret of ['B0TESTASIN', 'Secret Kettle', 'amazon.com', '31.99', 'install-123', '203.0.113.9', 'ShopperBrowser', 'ncneomnb']) {
    assert.ok(!saved.includes(secret), `${secret} was saved`);
  }
});

test('the table has only the agreed columns', async () => {
  const { rows: columns } = await db.query<{ column_name: string }>(
    "SELECT column_name FROM information_schema.columns WHERE table_name = 'ratings' ORDER BY ordinal_position",
  );
  assert.deepEqual(columns.map((c) => c.column_name), [
    'id', 'rated_at', 'store', 'grade', 'score', 'review_score', 'reviews_read', 'review_source', 'avg_stars',
    'verified_pct', 'suspicious', 'flags', 'reddit_posts', 'reddit_score', 'version',
  ]);
});

/* Refusing */

test('a rating with a value outside the known sets and ranges is refused', async () => {
  const bad: Record<string, unknown> = {
    'unknown store': { ...graded, store: 'bestbuy' },
    'unknown grade': { ...graded, grade: 'E' },
    'score over 100': { ...graded, score: 101 },
    'score as text': { ...graded, score: '72' },
    'grade without a score': { ...graded, score: null },
    'score without a grade': { ...graded, grade: null },
    'negative review count': { ...graded, reviewsRead: -1 },
    'review count that could hint at the product': { ...graded, reviewsRead: 4177 },
    'unknown review source': { ...graded, reviewSource: 'seller' },
    'six stars': { ...graded, avgStars: 6 },
    'verified over 100%': { ...graded, verifiedPct: 130 },
    'unknown flag': { ...graded, flags: ['<script>:high'] },
    'flags as text': { ...graded, flags: 'REVIEW_BURST:high' },
    'too many flags': { ...graded, flags: Array(20).fill('REVIEW_BURST:high') },
    'free text as version': { ...graded, version: 'hello there' },
    'missing field': { ...graded, suspicious: undefined },
    'a list': [graded],
    'nothing': null,
  };
  for (const [what, body] of Object.entries(bad)) {
    assert.equal((await post(body)).status, 400, what);
  }
  assert.equal((await rows()).length, 0);
});

test('broken and oversized requests are refused', async () => {
  assert.equal((await post('{not json')).status, 400);
  assert.equal((await post({ ...graded, padding: 'x'.repeat(5000) })).status, 413);
  assert.equal((await rows()).length, 0);
});

test('only a browser extension can save ratings', async () => {
  assert.equal((await post(graded, { origin: 'https://example.com' })).status, 403);
  assert.equal((await post(graded, { origin: 'null' })).status, 403);
  assert.equal((await post(graded, { origin: 'moz-extension://0b6a1b8e-0000-4000-8000-000000000000' })).status, 204);
  assert.equal((await rows()).length, 1);
});

test('the browser may send ratings from the extension (CORS)', async () => {
  const preflight = api.OPTIONS();
  assert.equal(preflight.status, 204);
  assert.equal(preflight.headers.get('access-control-allow-origin'), '*');
  assert.match(preflight.headers.get('access-control-allow-methods') ?? '', /POST/);
  assert.match(preflight.headers.get('access-control-allow-headers') ?? '', /content-type/);
  assert.equal((await post(graded)).headers.get('access-control-allow-origin'), '*');
});

test('a database problem answers 503 instead of crashing', async () => {
  await db.exec('ALTER TABLE ratings RENAME TO ratings_away');
  try {
    assert.equal((await post(graded)).status, 503);
    assert.equal((await get()).status, 503);
  } finally {
    await db.exec('ALTER TABLE ratings_away RENAME TO ratings');
  }
  assert.equal((await post(graded)).status, 204);
});

test('a rating that arrives after the database slept and dropped its connections is saved', async () => {
  assert.equal((await post(graded)).status, 204);
  await server.stop();
  await new Promise((r) => setTimeout(r, 200));
  server = new PGLiteSocketServer({ db, port: PORT, maxConnections: 10 });
  await server.start();
  assert.equal((await post(graded)).status, 204);
  assert.equal((await rows()).length, 2);
});

/* Reading */

test('reading needs the token', async () => {
  await post(graded);
  assert.equal((await get('', null)).status, 401);
  assert.equal((await get('', 'wrong')).status, 401);
  assert.equal((await get(`?token=${TOKEN}`, null)).status, 401, 'never from the address, which ends up in logs');
  delete process.env.STATS_TOKEN;
  assert.equal((await get('', 'undefined')).status, 401, 'no token set up means nobody gets in');
  assert.equal((await get('', '')).status, 401);
});

test('answers are never cached', async () => {
  assert.equal((await get()).headers.get('cache-control'), 'no-store');
});

test('the summary counts ratings by day, store and grade inside the range', async () => {
  const now = Date.now();
  await seed(now, 'amazon', 'A');
  await seed(now, 'amazon', 'A');
  await seed(now, 'ebay', null);
  await seed(now - 6 * DAY, 'amazon', 'C');
  await seed(now - 7 * DAY, 'amazon', 'F');
  const week = await (await get('?days=7')).json();
  assert.deepEqual(week.mix, [
    { day: utcDay(now - 6 * DAY), store: 'amazon', grade: 'C', n: 1 },
    { day: utcDay(now), store: 'amazon', grade: 'A', n: 2 },
    { day: utcDay(now), store: 'ebay', grade: null, n: 1 },
  ]);
  assert.equal(week.today, utcDay(now));
  const month = await (await get('?days=30')).json();
  assert.equal(month.mix.length, 4);
  assert.equal(utcDay(new Date(month.since).getTime()), utcDay(now - 7 * DAY), 'since is the first rating ever saved');
});

test('days follow the viewer\'s time zone', async () => {
  const utcMidnight = new Date(`${utcDay(Date.now())}T00:00:00Z`).getTime();
  await seed(utcMidnight - 30 * 60 * 1000, 'amazon', 'A'); // 23:30 UTC is already the next morning in Sydney
  const utc = await (await get('?days=7')).json();
  const sydney = await (await get('?days=7&tz=Australia/Sydney')).json();
  assert.equal(utc.mix[0].day, utcDay(utcMidnight - DAY));
  assert.equal(sydney.mix[0].day, utcDay(utcMidnight));
});

test('odd range and time zone values fall back instead of failing', async () => {
  for (const [query, days] of [['', 30], ['?days=abc', 30], ['?days=0', 30], ['?days=-4', 30], ['?days=99999', 365]] as const) {
    assert.equal((await (await get(query)).json()).days, days, query);
  }
  assert.equal((await get("?tz=Mars/Base'; DROP TABLE ratings; --")).status, 200);
  assert.equal((await rows()).length, 0);
});

test('the summary gives typical reviews read per store and counts each red flag once per rating', async () => {
  const now = Date.now();
  await seed(now, 'amazon', 'A', { read: 10 });
  await seed(now, 'amazon', 'B', { read: 60, flags: ['REVIEW_BURST:high', 'GENERIC_REVIEWS:low'] });
  await seed(now, 'amazon', 'C', { read: 80, flags: ['REVIEW_BURST:medium'] });
  await seed(now, 'etsy', null, { read: 0, flags: ['INSUFFICIENT_DATA:low'] });
  const s = await (await get()).json();
  assert.deepEqual(s.stores, [{ store: 'amazon', medianRead: 60 }, { store: 'etsy', medianRead: 0 }]);
  assert.deepEqual(s.flags, [
    { flag: 'REVIEW_BURST', n: 2 },
    { flag: 'GENERIC_REVIEWS', n: 1 },
    { flag: 'INSUFFICIENT_DATA', n: 1 },
  ]);
});

test('the newest 50 ratings are listed in full, newest first', async () => {
  const now = Date.now();
  for (let i = 1; i <= 55; i++) await seed(now - i * 60_000, 'ebay', 'A');
  await post(graded);
  const { latest } = await (await get()).json();
  assert.equal(latest.length, 50);
  const { at, ...first } = latest[0];
  assert.deepEqual(first, graded);
  assert.ok(latest.every((r: any, i: number) => i === 0 || r.at <= latest[i - 1].at));
});

test('an empty table answers with empty lists', async () => {
  const s = await (await get()).json();
  assert.deepEqual([s.mix, s.stores, s.flags, s.latest, s.since], [[], [], [], [], null]);
});
