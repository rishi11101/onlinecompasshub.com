/**
 * Validates the edge-location mapping.
 *
 * Run: node --experimental-strip-types scripts/validate-edge.ts
 *
 * The Workers runtime has no build for every dev machine, so `wrangler dev` is
 * not always available. What actually needs testing is not the routing — three
 * lines of it — but how untrustworthy `request.cf` is turned into a place, and
 * that is plain data mapping that runs anywhere.
 *
 * Everything Cloudflare sends is optional and arrives as strings. The rule this
 * file exists to enforce: when the input cannot support a real coordinate, the
 * answer is `null` and the page asks the user. Never a guessed number.
 */

import { edgePlaceFrom, whereResponse, type EdgeGeo } from '../worker/where.ts';
import { messages } from '../src/i18n/en/messages.ts';

/**
 * Hemisphere letters for the coordinate fallback name. English, because these
 * checks are about the mapping and not about the language — the point is that
 * a place without a label still gets a coordinate string rather than nothing.
 */
const HEMI = messages.hemisphere;

let failures = 0;
let checks = 0;

function check(ok: boolean, label: string, detail: string): void {
  checks++;
  if (ok) console.log(`  \x1b[32mok\x1b[0m   ${label} — ${detail}`);
  else {
    failures++;
    console.log(`  \x1b[31mFAIL\x1b[0m ${label} — ${detail}`);
  }
}

/* ------------------------------------------------------------------ real */

console.log('\n1. Well-formed requests become places\n');
{
  const cases: [string, EdgeGeo, { lat: number; lon: number; name: string; tz: string }][] = [
    [
      'Mumbai',
      { city: 'Mumbai', region: 'Maharashtra', country: 'IN', timezone: 'Asia/Kolkata', latitude: '19.07600', longitude: '72.87700' },
      { lat: 19.076, lon: 72.877, name: 'Mumbai, Maharashtra, IN', tz: 'Asia/Kolkata' },
    ],
    [
      'London',
      { city: 'London', region: 'England', country: 'GB', timezone: 'Europe/London', latitude: '51.50740', longitude: '-0.12780' },
      { lat: 51.5074, lon: -0.1278, name: 'London, England, GB', tz: 'Europe/London' },
    ],
    [
      'Southern hemisphere, negative lat',
      { city: 'Sydney', region: 'New South Wales', country: 'AU', timezone: 'Australia/Sydney', latitude: '-33.86880', longitude: '151.20930' },
      { lat: -33.8688, lon: 151.2093, name: 'Sydney, New South Wales, AU', tz: 'Australia/Sydney' },
    ],
  ];

  for (const [label, geo, want] of cases) {
    const got = edgePlaceFrom(geo);
    const ok =
      got !== null &&
      Math.abs(got.lat - want.lat) < 1e-9 &&
      Math.abs(got.lon - want.lon) < 1e-9 &&
      got.name === want.name &&
      got.timezone === want.tz;
    check(ok, label, got ? `${got.name} @ ${got.lat}, ${got.lon} (${got.timezone})` : 'got null');
  }
}

/* ------------------------------------------------------------- degenerate */

console.log('\n2. Anything unusable returns null rather than a guess\n');
{
  const bad: [string, EdgeGeo | undefined][] = [
    ['no cf object at all (local dev, other hosts)', undefined],
    ['empty cf object', {}],
    ['coordinates missing', { city: 'Paris', country: 'FR', timezone: 'Europe/Paris' }],
    ['timezone missing', { city: 'Paris', country: 'FR', latitude: '48.85', longitude: '2.35' }],
    ['city and region and country all missing', { timezone: 'Europe/Paris', latitude: '48.85', longitude: '2.35' }],
    ['empty-string coordinates', { city: 'X', country: 'Y', timezone: 'UTC', latitude: '', longitude: '' }],
    ['non-numeric coordinates', { city: 'X', country: 'Y', timezone: 'UTC', latitude: 'null', longitude: 'undefined' }],
    ['latitude out of range', { city: 'X', country: 'Y', timezone: 'UTC', latitude: '91', longitude: '0' }],
    ['longitude out of range', { city: 'X', country: 'Y', timezone: 'UTC', latitude: '0', longitude: '181' }],
    ['Null Island placeholder', { city: 'X', country: 'Y', timezone: 'UTC', latitude: '0', longitude: '0' }],
  ];

  for (const [label, geo] of bad) {
    const got = edgePlaceFrom(geo);
    check(got === null, label, got === null ? 'null, page will ask instead' : `LEAKED ${JSON.stringify(got)}`);
  }
}

/* ------------------------------------------------------------------ label */

console.log('\n3. Labels read like a place, not a database row\n');
{
  const label = (geo: EdgeGeo): string | null => edgePlaceFrom({ timezone: 'UTC', latitude: '1', longitude: '1', ...geo })?.name ?? null;

  check(label({ city: 'Singapore', region: 'Singapore', country: 'SG' }) === 'Singapore, SG', 'region repeating the city is dropped', String(label({ city: 'Singapore', region: 'Singapore', country: 'SG' })));
  check(label({ city: 'Tokyo', country: 'JP' }) === 'Tokyo, JP', 'missing region is skipped cleanly', String(label({ city: 'Tokyo', country: 'JP' })));
  check(label({ region: 'Bavaria', country: 'DE' }) === 'Bavaria, DE', 'region alone is still a usable label', String(label({ region: 'Bavaria', country: 'DE' })));
  check(label({ country: 'FR' }) === 'FR', 'country alone is accepted rather than discarded', String(label({ country: 'FR' })));
}

/* --------------------------------------------------------------- response */

console.log('\n4. The response can never be cached\n');
{
  const good = whereResponse({ city: 'Oslo', country: 'NO', timezone: 'Europe/Oslo', latitude: '59.91', longitude: '10.75' });
  const none = whereResponse(undefined);

  const cc = good.headers.get('cache-control') ?? '';
  check(good.status === 200, 'a resolvable request returns 200', `status ${good.status}`);
  check(/no-store/.test(cc), 'cache-control includes no-store', cc);
  check(good.headers.get('vary') === '*', 'vary: * so no proxy reuses it', String(good.headers.get('vary')));
  check((good.headers.get('content-type') ?? '').startsWith('application/json'), 'content-type is JSON', String(good.headers.get('content-type')));

  check(none.status === 204, 'an unresolvable request returns 204', `status ${none.status}`);
  check(/no-store/.test(none.headers.get('cache-control') ?? ''), '204 is uncacheable too', String(none.headers.get('cache-control')));

  // A 204 with a body is malformed; some proxies reject the whole response.
  none.text().then((body) => {
    check(body === '', '204 carries no body', body === '' ? 'empty, as the spec requires' : `LEAKED ${body.length} bytes`);
    void clientChecks();
  });
}

/* ----------------------------------------------------------------- client */

/**
 * The browser half. Whatever the edge does — including nothing at all — the
 * page has to end up either with a valid place or with the location prompt,
 * and it has to get there promptly.
 */
async function clientChecks(): Promise<void> {
  console.log('\n5. The client survives every way the edge can fail\n');

  const { placeFromEdge } = await import('../src/lib/location.ts');
  const realFetch = globalThis.fetch;

  const withFetch = async (impl: typeof globalThis.fetch, run: () => Promise<void>): Promise<void> => {
    globalThis.fetch = impl;
    try {
      await run();
    } finally {
      globalThis.fetch = realFetch;
    }
  };

  const json = (body: unknown, status = 200): Response =>
    new Response(status === 204 ? null : JSON.stringify(body), {
      status,
      headers: { 'content-type': 'application/json' },
    });

  await withFetch(async () => json({ lat: 19.076, lon: 72.877, name: 'Mumbai, IN', timezone: 'Asia/Kolkata' }), async () => {
    const p = await placeFromEdge(HEMI);
    check(
      p !== null && p.approximate === true && p.name === 'Mumbai, IN' && p.elevation === 0,
      'a good response becomes an approximate place',
      p ? `${p.name}, approximate=${p.approximate}` : 'got null',
    );
  });

  await withFetch(async () => json(null, 204), async () => {
    check((await placeFromEdge(HEMI)) === null, 'a 204 (edge had no geo) yields null', 'falls through to the prompt');
  });

  await withFetch(async () => new Response('not found', { status: 404 }), async () => {
    check((await placeFromEdge(HEMI)) === null, 'a 404 (Worker not deployed) yields null', 'falls through to the prompt');
  });

  await withFetch(async () => new Response('boom', { status: 500 }), async () => {
    check((await placeFromEdge(HEMI)) === null, 'a 500 yields null', 'falls through to the prompt');
  });

  await withFetch(async () => new Response('<html>nope', { status: 200, headers: { 'content-type': 'application/json' } }), async () => {
    check((await placeFromEdge(HEMI)) === null, 'malformed JSON yields null', 'parse error is caught');
  });

  await withFetch(async () => json({ lat: 999, lon: 0, name: 'X', timezone: 'UTC' }), async () => {
    check((await placeFromEdge(HEMI)) === null, 'out-of-range latitude is rejected client-side too', 'never trusts the route blindly');
  });

  await withFetch(async () => json({ lat: 10, lon: 10, name: 'X', timezone: 'Not/AZone' }), async () => {
    check((await placeFromEdge(HEMI)) === null, 'an unknown IANA zone is rejected', 'validated with Intl, not assumed');
  });

  await withFetch(async () => {
    throw new TypeError('network down');
  }, async () => {
    check((await placeFromEdge(HEMI)) === null, 'a rejected fetch yields null', 'offline is handled');
  });

  // The one this was added for: a route that accepts and never answers.
  await withFetch(
    (_input, init) =>
      new Promise((_resolve, reject) => {
        init?.signal?.addEventListener('abort', () => reject(new DOMException('Aborted', 'AbortError')));
      }),
    async () => {
      const began = Date.now();
      const p = await placeFromEdge(HEMI);
      const waited = Date.now() - began;
      check(
        p === null && waited < 3000,
        'a hung edge gives up instead of blocking startup forever',
        `resolved null after ${waited} ms`,
      );
    },
  );

  finish();
}

function finish(): void {
  console.log(
    failures === 0
      ? `\n\x1b[32mAll ${checks} checks passed.\x1b[0m\n`
      : `\n\x1b[31m${failures} of ${checks} checks failed.\x1b[0m\n`,
  );
  process.exit(failures === 0 ? 0 : 1);
}
