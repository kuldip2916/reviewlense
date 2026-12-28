// Keeps every rating the extension runs, and serves them to the private page
// at /ratings/. The table is in db/ratings.sql.
//
//   POST  from the extension: saves one rating.
//   GET   with STATS_TOKEN: counts for the last ?days=, by day in time zone
//         ?tz=, plus the newest 50 ratings in full.
//
// FIELDS is everything that gets saved. Anything else in a request is ignored,
// and nothing about the request itself (IP address, origin, browser) is saved
// or logged here.

import { createHash, timingSafeEqual } from 'node:crypto';
import { attachDatabasePool } from '@vercel/functions';
import { Pool } from 'pg';

type Check = (value: unknown) => boolean;

const oneOf = (...allowed: string[]): Check => (v) => allowed.includes(v as string);
const upTo = (max: number): Check => (v) => Number.isInteger(v) && (v as number) >= 0 && (v as number) <= max;
const orNull = (check: Check): Check => (v) => v === null || check(v);

const FLAG = /^(HIGH_UNVERIFIED_RATIO|REVIEW_BURST|RATING_CLUSTERING|GENERIC_REVIEWS|INSUFFICIENT_DATA|NEGATIVE_REVIEWS):(low|medium|high)$/;
const VERSION = /^\d{1,5}(\.\d{1,5}){0,3}$/;

/** Each field of a rating: the column it is saved in, and what it may contain. */
const FIELDS: Record<string, [column: string, check: Check]> = {
  store: ['store', oneOf('amazon', 'walmart', 'ebay', 'etsy')],
  grade: ['grade', orNull(oneOf('A', 'B', 'C', 'D', 'F'))],
  score: ['score', orNull(upTo(100))],
  reviewScore: ['review_score', orNull(upTo(100))],
  reviewsRead: ['reviews_read', upTo(100)],
  reviewSource: ['review_source', oneOf('product', 'buyer')],
  avgStars: ['avg_stars', orNull((v) => typeof v === 'number' && v >= 1 && v <= 5)],
  verifiedPct: ['verified_pct', orNull(upTo(100))],
  suspicious: ['suspicious', upTo(100)],
  flags: ['flags', (v) => Array.isArray(v) && v.length <= 10 && v.every((f) => typeof f === 'string' && FLAG.test(f))],
  redditPosts: ['reddit_posts', upTo(100)],
  redditScore: ['reddit_score', orNull(upTo(100))],
  version: ['version', (v) => typeof v === 'string' && VERSION.test(v)],
};

const NAMES = Object.keys(FIELDS);
const INSERT = `INSERT INTO ratings (${NAMES.map((name) => FIELDS[name][0]).join(', ')})
  VALUES (${NAMES.map((_, i) => `$${i + 1}`).join(', ')})`;
const ALL_FIELDS = NAMES.map((name) => `${FIELDS[name][0]} AS "${name}"`).join(', ');

/** From midnight, days - 1 days ago, in the viewer's time zone. */
const IN_RANGE = `rated_at >=
  (date_trunc('day', now() AT TIME ZONE $1::text) - ($2::int - 1) * interval '1 day') AT TIME ZONE $1::text`;

const MAX_BODY = 2000; // a real rating is about 300 characters

const pool = new Pool({
  connectionString: process.env.DATABASE_URL_POOLED ?? process.env.DATABASE_URL,
  connectionTimeoutMillis: 10_000,
});
// The database closes idle connections when it goes to sleep. The pool opens a
// new one by itself, but without a listener the event would crash the function.
pool.on('error', () => {});
attachDatabasePool(pool);

export function OPTIONS(): Response {
  return answer(204, {
    'access-control-allow-methods': 'POST',
    'access-control-allow-headers': 'content-type',
    'access-control-max-age': '86400',
  });
}

export async function POST(req: Request): Promise<Response> {
  if (!/^(chrome|moz)-extension:\/\//.test(req.headers.get('origin') ?? '')) return answer(403);

  const body = await req.text();
  if (body.length > MAX_BODY) return answer(413);

  const rating = parse(body);
  if (!rating) return answer(400);

  try {
    await pool.query(INSERT, NAMES.map((name) => rating[name]));
    return answer(204);
  } catch (err) {
    console.error('Rating not saved:', (err as Error).message);
    return answer(503);
  }
}

export async function GET(req: Request): Promise<Response> {
  const headers = { 'cache-control': 'no-store' };
  if (!hasToken(req)) return new Response(null, { status: 401, headers });

  const query = new URL(req.url).searchParams;
  const asked = Number(query.get('days'));
  const days = Number.isInteger(asked) && asked > 0 ? Math.min(asked, 365) : 30;
  const tz = knownTimeZone(query.get('tz'));

  try {
    const [info, mix, stores, flags, latest] = await Promise.all([
      pool.query(
        `SELECT to_char(now() AT TIME ZONE $1::text, 'YYYY-MM-DD') AS today,
                (SELECT min(rated_at) FROM ratings) AS since`,
        [tz],
      ),
      pool.query(
        `SELECT to_char(rated_at AT TIME ZONE $1::text, 'YYYY-MM-DD') AS day, store, grade, count(*)::int AS n
         FROM ratings WHERE ${IN_RANGE} GROUP BY 1, 2, 3 ORDER BY 1, 2, 3`,
        [tz, days],
      ),
      pool.query(
        `SELECT store, percentile_disc(0.5) WITHIN GROUP (ORDER BY reviews_read) AS "medianRead"
         FROM ratings WHERE ${IN_RANGE} GROUP BY 1 ORDER BY 1`,
        [tz, days],
      ),
      pool.query(
        `SELECT split_part(f, ':', 1) AS flag, count(DISTINCT id)::int AS n
         FROM ratings, unnest(flags) AS f WHERE ${IN_RANGE} GROUP BY 1 ORDER BY 2 DESC, 1`,
        [tz, days],
      ),
      pool.query(`SELECT rated_at AS at, ${ALL_FIELDS} FROM ratings ORDER BY rated_at DESC, id DESC LIMIT 50`),
    ]);
    return Response.json(
      { ...info.rows[0], days, mix: mix.rows, stores: stores.rows, flags: flags.rows, latest: latest.rows },
      { headers },
    );
  } catch (err) {
    console.error('Ratings not read:', (err as Error).message);
    return new Response(null, { status: 503, headers });
  }
}

/** A reply the extension is allowed to read. */
function answer(status: number, headers: Record<string, string> = {}): Response {
  return new Response(null, { status, headers: { 'access-control-allow-origin': '*', ...headers } });
}

/** The rating in a request, or null if any part of it is missing or not allowed. */
function parse(body: string): Record<string, unknown> | null {
  let rating: Record<string, unknown> | null;
  try {
    rating = JSON.parse(body);
  } catch {
    return null;
  }
  if (!rating || !NAMES.every((name) => FIELDS[name][1](rating[name]))) return null;
  if ((rating.grade === null) !== (rating.score === null)) return null;
  return rating;
}

function hasToken(req: Request): boolean {
  const expected = process.env.STATS_TOKEN;
  const given = req.headers.get('authorization')?.replace(/^Bearer /, '');
  if (!expected || !given) return false;
  const digest = (s: string) => createHash('sha256').update(s).digest();
  return timingSafeEqual(digest(given), digest(expected));
}

function knownTimeZone(tz: string | null): string {
  try {
    return tz ? new Intl.DateTimeFormat('en', { timeZone: tz }).resolvedOptions().timeZone : 'UTC';
  } catch {
    return 'UTC';
  }
}
