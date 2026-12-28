import { useEffect, useState, type CSSProperties, type FormEvent, type KeyboardEvent, type PointerEvent } from 'react';

// Private page: every rating the extension has run. The data comes from
// api/ratings.ts and opens with STATS_TOKEN from the Vercel project. The token
// is kept in this browser and shared with /stats/.

const ENDPOINT = '/api/ratings/';
const TOKEN_KEY = 'rl_stats_token';
const RANGES = [7, 30, 90];

const STORES: Record<string, string> = { amazon: 'Amazon', ebay: 'eBay', walmart: 'Walmart', etsy: 'Etsy' };

// Checked for color blindness on the page background: every grade stands out
// from the ones next to it, and none is ever shown by color alone.
const GRADES = [
  { grade: 'A', name: 'A', color: '#22c55e' },
  { grade: 'B', name: 'B', color: '#1a7a43' },
  { grade: 'C', name: 'C', color: '#f5a524' },
  { grade: 'D', name: 'D', color: '#a83a2a' },
  { grade: 'F', name: 'F', color: '#f25555' },
  { grade: null, name: 'No grade', color: '#56637a' },
];
const GRADED = '#7c83f7';
const UNGRADED = '#56637a';

const FLAGS: Record<string, string> = {
  INSUFFICIENT_DATA: 'Too few reviews',
  RATING_CLUSTERING: 'Concentrated ratings',
  GENERIC_REVIEWS: 'Generic short reviews',
  HIGH_UNVERIFIED_RATIO: 'Unverified purchases',
  REVIEW_BURST: 'Review spike',
  NEGATIVE_REVIEWS: 'Unhappy buyers',
};

interface Rating {
  at: string;
  store: string;
  grade: string | null;
  score: number | null;
  reviewsRead: number;
  reviewSource: string;
  avgStars: number | null;
  verifiedPct: number | null;
  suspicious: number;
  flags: string[]; // TYPE:severity
  redditPosts: number;
  redditScore: number | null;
  version: string;
}

interface Summary {
  today: string; // YYYY-MM-DD where the viewer is
  since: string | null; // when the first rating was saved
  days: number;
  mix: { day: string; store: string; grade: string | null; n: number }[];
  stores: { store: string; medianRead: number }[];
  flags: { flag: string; n: number }[];
  latest: Rating[];
}

const count = (n: number) => n.toLocaleString();
const total = (rows: { n: number }[]) => rows.reduce((sum, row) => sum + row.n, 0);
const fill = (background: string): CSSProperties => ({ background });

/** The last `days` dates up to today, oldest first. */
const lastDays = (today: string, days: number) =>
  Array.from({ length: days }, (_, i) => new Date(Date.parse(today) - (days - 1 - i) * 86_400_000).toISOString().slice(0, 10));

const dayName = (day: string, options: Intl.DateTimeFormatOptions = { weekday: 'short', day: 'numeric', month: 'short' }) =>
  new Date(day).toLocaleDateString(undefined, { ...options, timeZone: 'UTC' });

export default function Ratings() {
  const [token, setToken] = useState<string | null>(null); // null until this browser's storage has been read
  const [days, setDays] = useState(30);
  const [attempt, setAttempt] = useState(0);
  const [data, setData] = useState<Summary | null>(null);
  const [problem, setProblem] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => setToken(localStorage.getItem(TOKEN_KEY) ?? ''), []);

  useEffect(() => {
    if (!token) return;
    const request = new AbortController();
    const query = new URLSearchParams({ days: String(days), tz: Intl.DateTimeFormat().resolvedOptions().timeZone });
    setLoading(true);
    setProblem('');
    fetch(`${ENDPOINT}?${query}`, { headers: { authorization: `Bearer ${token}` }, signal: request.signal })
      .then(async (res) => {
        if (res.status === 401) {
          setToken('');
          setProblem("That token doesn't match STATS_TOKEN in the Vercel project.");
        } else if (res.ok) {
          setData(await res.json());
          localStorage.setItem(TOKEN_KEY, token);
        } else {
          setProblem("The database didn't answer. If trying again doesn't help, check its plan under Storage in Vercel: free plans stop when they run out for the month.");
        }
        setLoading(false);
      })
      .catch(() => {
        if (request.signal.aborted) return;
        setProblem("Couldn't reach the server. Check your connection.");
        setLoading(false);
      });
    return () => request.abort();
  }, [token, days, attempt]);

  function signOut() {
    localStorage.removeItem(TOKEN_KEY);
    setToken('');
    setData(null);
    setProblem('');
  }

  return (
    <main className="rt">
      <style>{CSS}</style>
      <header className="rt-top">
        <h1>Ratings</h1>
        {token && (
          <div className="rt-controls">
            <div role="group" aria-label="Range">
              {RANGES.map((range) => (
                <button key={range} type="button" aria-pressed={range === days} onClick={() => setDays(range)}>{range} days</button>
              ))}
            </div>
            <button type="button" className="rt-quiet" onClick={signOut}>Sign out</button>
          </div>
        )}
      </header>

      {token === '' && <SignIn problem={problem} onToken={setToken} />}
      {token && problem && (
        <p role="alert" className="rt-problem">
          {problem} <button type="button" onClick={() => setAttempt(attempt + 1)}>Try again</button>
        </p>
      )}
      {token && !data && !problem && <div role="status" className="rt-loading"><span className="rt-hidden">Loading ratings</span></div>}
      {token && data && (
        <div className="rt-body" aria-busy={loading}>
          <Overview data={data} />
          {data.mix.length > 0 && (
            <>
              <PerDay key={data.days} data={data} />
              <ByStore data={data} />
              <Flags data={data} />
            </>
          )}
          {data.latest.length > 0 && <Newest ratings={data.latest} />}
        </div>
      )}
    </main>
  );
}

function SignIn({ problem, onToken }: { problem: string; onToken: (token: string) => void }) {
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    onToken(String(new FormData(e.currentTarget).get('token')).trim());
  }
  return (
    <form className="rt-signin" onSubmit={submit}>
      <p className="rt-lead">What the extension found on every product it checked. Nothing here says who checked it or which product it was.</p>
      <label htmlFor="rt-token">Stats token</label>
      <input id="rt-token" name="token" type="password" autoComplete="current-password" required aria-invalid={!!problem} aria-describedby={problem ? 'rt-wrong' : undefined} />
      {problem && <p role="alert" id="rt-wrong" className="rt-wrong">{problem}</p>}
      <button type="submit" className="btn-primary">Show ratings</button>
    </form>
  );
}

function Overview({ data }: { data: Summary }) {
  const all = total(data.mix);
  const ungraded = total(data.mix.filter((m) => !m.grade));
  const since = data.since ? new Date(data.since) : null;
  const young = since && since.toLocaleDateString('en-CA') > lastDays(data.today, data.days)[0]; // en-CA writes YYYY-MM-DD

  if (!since) {
    return <p className="rt-lead">No ratings yet. They start arriving when people update to version 1.8.9 of the extension.</p>;
  }
  return (
    <p className="rt-lead" data-testid="summary">
      {all === 0 ? 'No ratings' : <strong>{count(all)} {all === 1 ? 'rating' : 'ratings'}</strong>} in the last {data.days} days.
      {all > 0 && (ungraded ? <> <strong>{count(ungraded)} ({Math.round((100 * ungraded) / all)}%)</strong> got no grade.</> : ' All of them got a grade.')}
      {young && ` Saving started on ${since.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }).replace(/ /g, '\u00a0')}.`}
    </p>
  );
}

function PerDay({ data }: { data: Summary }) {
  const [at, setAt] = useState<number | null>(null); // the day being read, or null for the whole range
  const days = lastDays(data.today, data.days);
  const last = days.length - 1;

  const index = new Map(days.map((day, i) => [day, i]));
  const counts = days.map(() => ({ graded: 0, ungraded: 0 }));
  for (const { day, grade, n } of data.mix) {
    const c = counts[index.get(day) ?? last];
    if (grade) c.graded += n;
    else c.ungraded += n;
  }
  const sum = counts.reduce((a, b) => ({ graded: a.graded + b.graded, ungraded: a.ungraded + b.ungraded }));
  const shown = at === null ? sum : counts[at];
  const marks = axis(Math.max(...counts.map((c) => c.graded + c.ungraded)));
  const top = marks[marks.length - 1];
  const percent = (n: number) => `${(100 * n) / top}%`;

  // A date under every bar for a week, then every 1 or 3 weeks back from today.
  const step = { 7: 1, 30: 7, 90: 21 }[data.days] ?? 7;
  const label = (i: number) => (i === last ? 'Today' : dayName(days[i], step === 1 ? { weekday: 'short' } : { day: 'numeric', month: 'short' }));

  function point(e: PointerEvent<HTMLDivElement>) {
    const box = e.currentTarget.getBoundingClientRect();
    setAt(Math.min(last, Math.max(0, Math.floor(((e.clientX - box.left) / box.width) * days.length))));
  }
  function keys(e: KeyboardEvent) {
    const from = at ?? last;
    const to = { ArrowLeft: from - 1, ArrowDown: from - 1, ArrowRight: from + 1, ArrowUp: from + 1, Home: 0, End: last }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    setAt(Math.min(last, Math.max(0, to)));
  }

  return (
    <section>
      <h2 id="rt-perday">Ratings per day</h2>
      <p className="rt-key" data-testid="readout">
        <span className="rt-when">{at === null ? `Last ${data.days} days` : dayName(days[at])}</span>
        <span><i style={fill(GRADED)} />Graded <b>{count(shown.graded)}</b></span>
        <span><i style={fill(UNGRADED)} />No grade <b>{count(shown.ungraded)}</b></span>
      </p>
      <div
        className="rt-plot"
        role="slider"
        tabIndex={0}
        aria-label="Day"
        aria-valuemin={0}
        aria-valuemax={last}
        aria-valuenow={at ?? last}
        aria-valuetext={`${dayName(days[at ?? last])}: ${counts[at ?? last].graded} graded, ${counts[at ?? last].ungraded} with no grade`}
        onPointerMove={point}
        onPointerDown={point}
        onPointerLeave={(e) => e.pointerType !== 'touch' && setAt(null)}
        onKeyDown={keys}
        onBlur={() => setAt(null)}
      >
        {marks.map((mark) => <span key={mark} className="rt-mark" style={{ bottom: percent(mark) }}><span>{count(mark)}</span></span>)}
        {counts.map((c, i) => (
          <div key={days[i]} className="rt-day" data-day={days[i]} data-on={i === at || undefined}>
            {c.ungraded > 0 && <i style={{ ...fill(UNGRADED), height: percent(c.ungraded) }} />}
            {c.graded > 0 && <i style={{ ...fill(GRADED), height: percent(c.graded) }} />}
            {(last - i) % step === 0 && <span className="rt-date" data-end={(step > 1 && i === last) || undefined}>{label(i)}</span>}
          </div>
        ))}
      </div>
      <details>
        <summary>Show the numbers</summary>
        <table className="rt-table rt-narrow" aria-labelledby="rt-perday">
          <thead><tr><th scope="col">Day</th><th scope="col" className="rt-n">Graded</th><th scope="col" className="rt-n">No grade</th></tr></thead>
          <tbody>
            {counts.map((c, i) => (
              <tr key={days[i]}><th scope="row">{dayName(days[i])}</th><td className="rt-n">{count(c.graded)}</td><td className="rt-n">{count(c.ungraded)}</td></tr>
            )).reverse()}
          </tbody>
        </table>
      </details>
    </section>
  );
}

/** Round numbers for the scale: 0 up to just past the busiest day, in 4 steps or fewer. */
function axis(max: number): number[] {
  const size = 10 ** Math.floor(Math.log10(Math.max(1, max / 4)));
  const step = [1, 2, 5, 10].map((n) => n * size).find((s) => s * 4 >= max) ?? max;
  return Array.from({ length: Math.max(1, Math.ceil(max / step)) + 1 }, (_, i) => i * step);
}

function ByStore({ data }: { data: Summary }) {
  const rows = [...Object.keys(STORES), 'all'].map((store) => {
    const mix = data.mix.filter((m) => store === 'all' || m.store === store);
    return {
      store,
      all: total(mix),
      grades: GRADES.map((g) => ({ ...g, n: total(mix.filter((m) => m.grade === g.grade)) })),
      read: data.stores.find((s) => s.store === store)?.medianRead,
    };
  });
  return (
    <section>
      <h2 id="rt-bystore">Grades by store</h2>
      <p>Reviews read is the median. A product with fewer than 5 gets no grade unless Reddit has posts about it.</p>
      <table className="rt-table rt-stores" aria-labelledby="rt-bystore">
        <thead>
          <tr>
            <th scope="col">Store</th>
            <th scope="col" className="rt-n">Ratings</th>
            <th scope="col" className="rt-share">Share</th>
            {GRADES.map((g) => <th key={g.name} scope="col" className="rt-n"><i style={fill(g.color)} />{g.name}</th>)}
            <th scope="col" className="rt-n">Reviews read</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.store}>
              <th scope="row">{STORES[row.store] ?? 'All stores'}</th>
              <td className="rt-n" data-n={row.all}>{count(row.all)}</td>
              <td className="rt-share">
                <div className="rt-bar">{row.grades.map((g) => g.n > 0 && <i key={g.name} style={{ ...fill(g.color), flexGrow: g.n }} />)}</div>
              </td>
              {row.grades.map((g) => (
                <td key={g.name} className={g.n ? 'rt-n' : 'rt-n rt-zero'} data-n={g.n}>
                  <span className="rt-label" aria-hidden="true"><i style={fill(g.color)} />{g.name}</span>
                  {count(g.n)}
                </td>
              ))}
              {row.read === undefined
                ? <td className="rt-n rt-read" />
                : <td className="rt-n rt-read" data-n={row.read}><span className="rt-label" aria-hidden="true">Reviews read</span>{row.read}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

function Flags({ data }: { data: Summary }) {
  const most = data.flags[0]?.n;
  return (
    <section>
      <h2 id="rt-flags">Flags raised</h2>
      {most ? <p>How many ratings raised each flag. One rating can raise several.</p> : <p>None of these ratings raised a flag.</p>}
      {most && (
        <table className="rt-flags" aria-labelledby="rt-flags">
          <thead className="rt-hidden"><tr><th scope="col">Flag</th><th scope="col">Ratings</th></tr></thead>
          <tbody>
            {data.flags.map(({ flag, n }) => (
              <tr key={flag}>
                <th scope="row">{FLAGS[flag] ?? flag}</th>
                <td data-n={n}><i style={{ ...fill(GRADED), width: `calc((100% - 4.5rem) * ${n / most})` }} />{count(n)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}

function Newest({ ratings }: { ratings: Rating[] }) {
  const time = new Intl.DateTimeFormat(undefined, { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });
  const flagName = (flag: string) => {
    const [type, severity] = flag.split(':');
    return `${FLAGS[type] ?? type} (${severity})`;
  };
  return (
    <section>
      <h2 id="rt-newest">Newest {ratings.length === 1 ? 'rating' : `${ratings.length} ratings`}</h2>
      <div className="rt-scroll" role="region" aria-labelledby="rt-newest" tabIndex={0}>
        <table className="rt-table" aria-labelledby="rt-newest">
          <thead>
            <tr>
              <th scope="col">Time</th>
              <th scope="col">Store</th>
              <th scope="col">Grade</th>
              <th scope="col" className="rt-n">Score</th>
              <th scope="col" className="rt-n">Reviews read</th>
              <th scope="col" className="rt-n">Stars</th>
              <th scope="col" className="rt-n">Verified</th>
              <th scope="col" className="rt-n">Suspicious</th>
              <th scope="col">Flags</th>
              <th scope="col">Reddit</th>
              <th scope="col">Version</th>
            </tr>
          </thead>
          <tbody>
            {ratings.map((r, i) => (
              <tr key={i}>
                <td>{time.format(new Date(r.at))}</td>
                <td>{STORES[r.store] ?? r.store}{r.reviewSource === 'buyer' && ' (buyer reviews)'}</td>
                <td><i style={fill(GRADES.find((g) => g.grade === r.grade)?.color ?? UNGRADED)} />{r.grade ?? 'None'}</td>
                <td className="rt-n">{r.score ?? '-'}</td>
                <td className="rt-n">{r.reviewsRead}</td>
                <td className="rt-n">{r.avgStars?.toFixed(1) ?? '-'}</td>
                <td className="rt-n">{r.verifiedPct === null ? '-' : `${r.verifiedPct}%`}</td>
                <td className="rt-n">{r.suspicious}</td>
                <td className="rt-wrap">{r.flags.map(flagName).join(', ') || '-'}</td>
                <td>{r.redditPosts ? `${r.redditScore ?? '-'} from ${r.redditPosts} posts` : '-'}</td>
                <td>{r.version}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

// No quotes or angle brackets in here: the prerendered page would escape them.
const CSS = `
.rt { max-width: 1148px; min-height: 80vh; margin: 0 auto; padding: 116px 24px 96px; font-size: 14px; line-height: 1.5; }
.rt h1 { font-size: 28px; line-height: 1.2; font-weight: 700; letter-spacing: -0.02em; }
.rt h2 { font-size: 17px; line-height: 1.3; font-weight: 600; }
.rt section { margin-top: 56px; }
.rt section p { max-width: 68ch; margin-top: 4px; color: var(--sub); }
.rt strong, .rt b { color: var(--text); font-weight: 600; }
.rt-lead { max-width: 75ch; text-wrap: pretty; margin-top: 12px; font-size: 16px; color: var(--sub); }
.rt-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

.rt-top, .rt-controls, .rt-controls div { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.rt-top { justify-content: space-between; gap: 16px; }
.rt button:not(.btn-primary) { min-height: 40px; padding: 0 14px; border: 1px solid var(--border2); border-radius: 10px; background: transparent; color: var(--sub); font-size: 14px; font-weight: 500; transition: color 0.15s, background-color 0.15s, border-color 0.15s; }
.rt button:not(.btn-primary):hover { color: var(--text); background: rgba(255,255,255,0.05); }
.rt button[aria-pressed=true] { color: var(--text); background: rgba(99,102,241,0.2); border-color: var(--accent); }
.rt button.rt-quiet { margin-right: -14px; border-color: transparent; }
.rt :focus-visible { outline: 2px solid #a5b4fc; outline-offset: 2px; border-radius: 4px; }
.rt button:focus-visible { border-radius: 10px; }

.rt-signin { max-width: 420px; }
.rt-signin label { display: block; margin: 28px 0 6px; font-weight: 500; }
.rt-signin input { width: 100%; height: 44px; padding: 0 12px; border: 1px solid #56637a; border-radius: 10px; background: var(--surface); color: var(--text); font: inherit; font-size: 16px; }
.rt-signin input[aria-invalid=true] { border-color: #f87171; }
.rt-signin .btn-primary { margin-top: 16px; }
.rt-wrong { margin-top: 8px; color: #fca5a5; }
.rt-problem { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 16px; margin-top: 24px; padding: 12px 16px; border: 1px solid rgba(248,113,113,0.4); border-radius: 10px; color: #fecaca; }

.rt-body { transition: opacity 0.15s; }
.rt-body[aria-busy=true] { opacity: 0.5; }
.rt-loading { height: 340px; margin-top: 32px; border-radius: 10px; background: var(--surface); animation: rt-wait 1.4s ease-in-out infinite alternate; }
@keyframes rt-wait { to { opacity: 0.45; } }

.rt i { display: inline-block; font-style: normal; }
.rt-key { display: flex; flex-wrap: wrap; gap: 4px 20px; font-variant-numeric: tabular-nums; }
.rt-when { min-width: 7.5em; }
.rt-key i, .rt th i, .rt td i, .rt-label i { width: 10px; height: 10px; margin-right: 7px; border-radius: 3px; }

.rt-plot { position: relative; display: flex; height: 220px; margin: 24px 0 44px 48px; touch-action: pan-y; }
.rt-mark { position: absolute; left: 0; right: 0; height: 1px; background: rgba(255,255,255,0.08); }
.rt-mark span { position: absolute; right: 100%; padding-right: 10px; color: var(--sub); font-size: 13px; font-variant-numeric: tabular-nums; transform: translateY(-50%); }
.rt-day { position: relative; display: flex; flex: 1 1 0; min-width: 0; flex-direction: column; justify-content: flex-end; align-items: center; gap: 2px; }
.rt-day[data-on] { background: rgba(255,255,255,0.09); }
.rt-day[data-on] i { filter: brightness(1.2); }
.rt-day i { width: min(24px, 75%); min-height: 2px; }
.rt-day i:first-child { border-radius: 4px 4px 0 0; }
.rt-date { position: absolute; top: 100%; left: 50%; padding-top: 8px; color: var(--sub); font-size: 13px; white-space: nowrap; transform: translateX(-50%); }
.rt-date[data-end] { left: auto; right: 0; transform: none; }
.rt summary { width: fit-content; padding: 6px 0; color: var(--sub); cursor: pointer; }
.rt summary:hover { color: var(--text); }

.rt table { width: 100%; border-collapse: collapse; text-align: left; font-variant-numeric: tabular-nums; }
.rt th { font-weight: 500; }
.rt-table { margin-top: 16px; }
.rt-table th, .rt-table td { padding: 9px 20px 9px 0; border-bottom: 1px solid var(--border2); white-space: nowrap; }
.rt-table th:last-child, .rt-table td:last-child { padding-right: 0; }
.rt-table thead th { color: var(--sub); font-size: 13px; vertical-align: bottom; }
.rt-table .rt-n { text-align: right; }
.rt-table .rt-wrap { min-width: 240px; white-space: normal; }
.rt .rt-narrow { max-width: 420px; }
.rt-zero { color: var(--sub); }

.rt-stores .rt-share { width: 34%; }
.rt-stores tbody tr:last-child th, .rt-stores tbody tr:last-child td { border-bottom: 0; }
.rt-bar { display: flex; gap: 2px; height: 8px; border-radius: 4px; overflow: hidden; background: rgba(255,255,255,0.06); }
.rt td .rt-bar i { width: auto; min-width: 2px; height: 100%; margin: 0; border-radius: 0; }
.rt-label { display: none; }

.rt .rt-flags { max-width: 760px; margin-top: 12px; }
.rt-flags th { width: 190px; padding: 6px 16px 6px 0; }
.rt-flags td { white-space: nowrap; }
.rt .rt-flags td i { min-width: 2px; height: 14px; margin-right: 10px; border-radius: 0 4px 4px 0; vertical-align: -2px; }
.rt-scroll { overflow-x: auto; }

@media (max-width: 1120px) { /* the newest ratings scroll sideways: fade the edge to show there is more */
  .rt-scroll { mask-image: linear-gradient(to left, transparent, #000 36px); }
  .rt-scroll .rt-table th:last-child, .rt-scroll .rt-table td:last-child { padding-right: 36px; }
}
@media (max-width: 860px) {
  .rt-stores thead { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
  .rt-stores, .rt-stores tbody { display: block; }
  .rt-stores tr { display: grid; grid-template-columns: 1.35fr repeat(4, 1fr) 1.5fr; gap: 10px 8px; padding: 16px 0; border-bottom: 1px solid var(--border2); }
  .rt-stores tr:last-child { border-bottom: 0; }
  .rt-stores.rt-table th, .rt-stores.rt-table td { padding: 0; border: 0; }
  .rt-stores.rt-table .rt-n { text-align: left; }
  .rt-stores th { grid-column: 1 / 5; font-size: 15px; }
  .rt-stores.rt-table th + .rt-n { grid-column: 5 / -1; font-weight: 600; text-align: right; }
  .rt-stores .rt-share, .rt-stores .rt-read { grid-column: 1 / -1; width: auto; }
  .rt-stores .rt-read:empty { display: none; }
  .rt-stores .rt-label { display: block; color: var(--sub); font-size: 13px; }
  .rt-stores .rt-read .rt-label { display: inline; margin-right: 8px; }
}
@media (max-width: 560px) {
  .rt { padding: 100px 16px 72px; }
  .rt-plot { height: 180px; }
  .rt-when { flex-basis: 100%; }
  .rt-flags th { width: 168px; }
}
@media (pointer: coarse) {
  .rt button:not(.btn-primary) { min-height: 44px; }
  .rt summary { padding: 11px 0; }
}
@media (prefers-reduced-motion: reduce) {
  .rt-loading { animation: none; }
}
`;
