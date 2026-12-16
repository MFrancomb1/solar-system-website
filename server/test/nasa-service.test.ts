import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fetchNasaMetadata, normalizeNasaImage } from '../src/nasa-service.js';

const id = 'PIA24542';
const details = {
  alt: 'Perseverance with Ingenuity nearby.',
  credit: 'NASA/JPL-Caltech/MSSS',
  sourceUrl: 'https://science.nasa.gov/photojournal/perseverances-selfie-with-ingenuity/',
};
const link = {
  href: `https://images-assets.nasa.gov/image/${id}/${id}~medium.jpg`,
  render: 'image', width: 1280,
};
const entry = { nasa_id: id, media_type: 'image', secondary_creator: details.credit };
const payload = (data: unknown = [entry], links: unknown = [link]) => ({
  collection: { items: [{ data, links }] },
});

test('normalization selects the matching asset and medium image without changing input', () => {
  const input = payload([entry], [{ ...link, width: 640 }, link]);
  const before = JSON.stringify(input);
  assert.deepEqual(normalizeNasaImage(input, id, details), { url: link.href, ...details });
  assert.equal(JSON.stringify(input), before);
});

test('normalization rejects missing/malformed data, mismatched identity/credit and unusable links', () => {
  const inputs = [
    null, {}, { collection: { items: [] } }, payload(null), payload([null]),
    payload([{ ...entry, nasa_id: 'OTHER' }]),
    payload([{ ...entry, media_type: 'video' }]),
    payload([{ ...entry, secondary_creator: 'Unreviewed creator' }]),
    payload([entry], null), payload([entry], [null]),
    ...[
      'not a URL', 'http://images-assets.nasa.gov/image/PIA24542/file.jpg',
      'https://example.org/image/PIA24542/file.jpg',
      'https://images-assets.nasa.gov/image/OTHER/file.jpg',
      'https://images-assets.nasa.gov/image/PIA24542/file.html',
    ].map(href => payload([entry], [{ ...link, href }])),
    payload([entry], [{ ...link, width: 640 }]),
  ];
  for (const input of inputs) {
    assert.equal(normalizeNasaImage(input, id, details), null);
  }
});

test('retrieval sends exact-ID/image query and a bounded signal', async context => {
  const input = payload();
  context.mock.method(globalThis, 'fetch', async (url: URL, options: RequestInit) => {
    assert.equal(url.origin, 'https://images-api.nasa.gov');
    assert.equal(url.searchParams.get('nasa_id'), id);
    assert.equal(url.searchParams.get('media_type'), 'image');
    assert.ok(options.signal instanceof AbortSignal);
    return new Response(JSON.stringify(input));
  });
  assert.deepEqual(await fetchNasaMetadata(id), input);
});

test('HTTP errors, invalid JSON and network failure return local-fallback null without retries', async context => {
  for (const behavior of [
    async () => new Response('unavailable', { status: 503 }),
    async () => new Response('not JSON'),
    async () => { throw new Error('Controlled network failure'); },
  ]) {
    const stub = context.mock.method(globalThis, 'fetch', behavior);
    assert.equal(await fetchNasaMetadata(id), null);
    assert.equal(stub.mock.callCount(), 1);
    stub.mock.restore();
  }
});

test('retrieval configures five-second timeout and handles abort without retries', async context => {
  let observedAbort = false;
  context.mock.method(AbortSignal, 'timeout', (milliseconds: number) => {
    assert.equal(milliseconds, 5000);
    return AbortSignal.abort(new DOMException('Controlled timeout', 'TimeoutError'));
  });
  const stub = context.mock.method(globalThis, 'fetch', async (_url: URL, options: RequestInit) => {
    observedAbort = options.signal?.aborted === true;
    options.signal?.throwIfAborted();
    throw new Error('Expected an aborted signal');
  });
  assert.equal(await fetchNasaMetadata(id), null);
  assert.equal(observedAbort, true);
  assert.equal(stub.mock.callCount(), 1);
});
