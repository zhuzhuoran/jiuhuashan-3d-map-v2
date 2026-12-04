import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const source = fs.readFileSync(new URL('../site/sw.js', import.meta.url), 'utf8');
const base = 'https://example.com/map/';
const workerURL = base + 'sw.js';
const version = /const CACHE_VERSION = '(jiuhua-[0-9a-f]{12})'/.exec(source)?.[1];
const thumbs = 'jiuhua-thumbs-v1';
const html = text => new Response(text, {headers: {'Content-Type': 'text/html'}});
const jpeg = body => new Response(body, {headers: {'Content-Type': 'image/jpeg'}});
const oldJpeg = fs.readFileSync(new URL('../site/media/thumbs/places/commons-166340166.jpg', import.meta.url));
const newJpeg = fs.readFileSync(new URL('../site/media/thumbs/places/commons-166340173.jpg', import.meta.url));

function brokenBody(contentType, prefix) {
  return new Response(new ReadableStream({
    start(stream) { stream.enqueue(prefix); },
    pull(stream) { stream.error(new Error('Connection lost during response body')); },
  }), {headers: {'Content-Type': contentType}});
}

function setup() {
  const handlers = {}, data = new Map(), timers = new Map(), network = [];
  let waiting = false, claimed = false, timerId = 0, responder = async req => html(req.url ?? req);
  let beforeDelete = async () => {}, beforePut = async () => {};
  const key = req => new URL(req.url ?? req, base).href;
  const caches = {
    async keys() { return [...data.keys()]; },
    async delete(name) { return data.delete(name); },
    async open(name) {
      if (!data.has(name)) data.set(name, new Map());
      const cache = data.get(name);
      return {
        async match(req) { return cache.get(key(req))?.clone(); },
        async put(req, response) {
          await beforePut(name, key(req), response);
          const body = await response.arrayBuffer();
          cache.set(key(req), new Response(body, {status: response.status, statusText: response.statusText, headers: response.headers}));
        },
        async keys() { return [...cache.keys()]; },
        async delete(req) { await beforeDelete(name, key(req)); return cache.delete(key(req)); },
      };
    },
  };
  const self = {
    location: new URL(workerURL),
    registration: {scope: base},
    addEventListener(type, handler) { handlers[type] = handler; },
    skipWaiting() { waiting = true; },
    clients: {claim() { claimed = true; }},
  };
  vm.runInNewContext(source, {self, caches, URL, AbortController, Response,
    fetch(req, opts) { network.push({req, opts}); return responder(req, opts); },
    setTimeout(fn, ms) { timers.set(++timerId, {fn, ms}); return timerId; },
    clearTimeout(id) { timers.delete(id); },
  });
  function emit(type, request) {
    let response;
    const lifetime = [];
    handlers[type]({request, waitUntil(promise) { lifetime.push(promise); }, respondWith(promise) { response = promise; }});
    return {response, settled: Promise.all(lifetime)};
  }
  function get(url, opts = {}) {
    return emit('fetch', {url: key(url), mode: 'same-origin', method: 'GET', headers: new Headers(), ...opts});
  }
  return {caches, data, timers, network, emit, get, setResponder(fn) { responder = fn; },
    onDelete(fn) { beforeDelete = fn; }, onPut(fn) { beforePut = fn; },
    get waiting() { return waiting; }, get claimed() { return claimed; }};
}

test('install precaches the versioned shell and activation removes only superseded map caches', async () => {
  assert.ok(version);
  const sw = setup();
  sw.setResponder(async url => html('precache ' + url));
  for (const name of ['unrelated', 'jiuhua-obsolete', thumbs]) await sw.caches.open(name);
  await sw.emit('install').settled;
  assert.equal(sw.waiting, true);
  const keys = [...sw.data.get(version).keys()];
  assert.deepEqual(keys.slice(0, 2), [base, base + 'index.html']);
  assert.equal(keys.length, 8);
  assert.ok(keys.slice(2).every(k => /\?v=[0-9a-f]{12}$/.test(k)));
  await sw.emit('activate').settled;
  assert.equal(sw.claimed, true);
  assert.deepEqual(await sw.caches.keys(), ['unrelated', thumbs, version]);
});

test('precache rejects 204 and redirected core assets without activating', async () => {
  for (const bad of [new Response(null, {status: 204}), Object.defineProperty(html('redirect target'), 'redirected', {value: true})]) {
    const sw = setup();
    sw.setResponder(async url => url.includes('style.css?') ? bad : html('precache'));
    await assert.rejects(sw.emit('install').settled, /Unexpected precache response/);
    assert.equal(sw.waiting, false);
    assert.equal(sw.data.has(version), false);
  }
});

test('precache rejects a 200 JSON response at either shell URL without opening the release cache', async () => {
  for (const key of [base, base + 'index.html']) {
    const sw = setup();
    sw.setResponder(async url => url === key ? Response.json({status: 'updating'}) : html('valid shell'));
    await assert.rejects(sw.emit('install').settled, /Unexpected precache response/);
    assert.equal(sw.waiting, false);
    assert.equal(sw.claimed, false);
    assert.equal(sw.data.has(version), false);
  }
});

test('precache completes every body before updating an existing release cache', async () => {
  for (const response of [html(''), brokenBody('text/html', new TextEncoder().encode('<html>partial'))]) {
    const sw = setup(), cache = await sw.caches.open(version);
    await cache.put('index.html', html('known-good shell'));
    sw.setResponder(async url => url === base + 'index.html' ? response : html('new asset'));
    await assert.rejects(sw.emit('install').settled, /Empty precache response|Connection lost/);
    assert.equal(sw.waiting, false);
    assert.deepEqual(await cache.keys(), [base + 'index.html']);
    assert.equal(await (await cache.match('index.html')).text(), 'known-good shell');
  }
});

test('navigation updates the offline page, then falls back on the 3-second timeout', async () => {
  const sw = setup();
  await sw.emit('install').settled;
  sw.setResponder(async () => html('updated shell'));
  assert.equal(await (await sw.get('./', {mode: 'navigate'}).response).text(), 'updated shell');
  assert.equal(sw.network.at(-1).opts.cache, 'no-cache');
  assert.equal(sw.timers.size, 0);
  let fetching;
  const started = new Promise(resolve => { fetching = resolve; });
  sw.setResponder((_, {signal}) => new Promise((_, reject) => {
    signal.addEventListener('abort', () => reject(new Error('aborted')), {once: true});
    fetching();
  }));
  const slow = sw.get('index.html', {mode: 'navigate'}).response;
  await started;
  const [timer] = sw.timers.values();
  assert.equal(timer.ms, 3000);
  timer.fn();
  assert.equal(await (await slow).text(), 'updated shell');
  assert.equal(sw.timers.size, 0);
  sw.setResponder(async () => new Response('unavailable', {status: 503}));
  assert.equal(await (await sw.get('./').response).text(), 'updated shell');
});

test('shell arrival deadline stays active until the entire body is read', async () => {
  const sw = setup();
  sw.setResponder(async () => html('cached shell'));
  await sw.emit('install').settled;
  let readBody;
  const started = new Promise(resolve => { readBody = resolve; });
  sw.setResponder(async (_, {signal}) => new Response(new ReadableStream({
    start(stream) {
      stream.enqueue(new TextEncoder().encode('<html>partial response'));
      signal.addEventListener('abort', () => stream.error(signal.reason), {once: true});
    },
    pull() { readBody(); },
  }), {headers: {'Content-Type': 'text/html'}}));
  const navigation = sw.get('./', {mode: 'navigate'}).response;
  await started;
  const [timer] = sw.timers.values();
  assert.equal(timer.ms, 3000);
  timer.fn();
  assert.equal(await (await navigation).text(), 'cached shell');
  assert.equal(sw.timers.size, 0);
  assert.equal(await (await sw.data.get(version).get(base + 'index.html').clone()).text(), 'cached shell');
});

test('only canonical shell HTML responses replace the fallback page', async () => {
  const sw = setup();
  sw.setResponder(async () => html('cached shell'));
  await sw.emit('install').settled;
  for (const url of ['data/terrain.json', 'media/thumbs/shot.jpg', 'some-page.html?v=deadbeef']) {
    assert.equal(sw.get(url, {mode: 'navigate'}).response, undefined);
  }
  for (const invalid of [
    new Response('{"data":1}', {headers: {'content-type': 'application/json'}}),
    new Response(null, {status: 204}),
    Object.defineProperty(html('redirect target'), 'redirected', {value: true}),
  ]) {
    sw.setResponder(async () => invalid);
    assert.equal((await sw.get('./', {mode: 'navigate'}).response).status, invalid.status);
    assert.equal(await sw.data.get(version).get(base + 'index.html').clone().text(), 'cached shell');
  }
  sw.setResponder(async () => html('fresh canonical HTML'));
  assert.equal(await (await sw.get('index.html?from=qr', {mode: 'navigate'}).response).text(), 'fresh canonical HTML');
  assert.equal(await sw.data.get(version).get(base + 'index.html').clone().text(), 'fresh canonical HTML');
});

test('hashed assets use cache-first and store only successful misses', async () => {
  const sw = setup();
  sw.setResponder(async req => html('precache ' + (req.url ?? req)));
  await sw.emit('install').settled;
  sw.network.length = 0;
  const [bundle] = [...sw.data.get(version).keys()].filter(k => k.includes('app.bundle.js'));
  assert.match(await (await sw.get(bundle).response).text(), /precache/);
  assert.equal(sw.network.length, 0);
  const fresh = './app.bundle.js?v=0123456789ab';
  await sw.get(fresh).response;
  await sw.get(fresh).response;
  assert.equal(sw.network.length, 1);
  sw.setResponder(async () => new Response('error', {status: 404}));
  const missing = './missing.js?v=0123456789ab';
  assert.equal((await sw.get(missing).response).status, 404);
  await sw.get(missing).response;
  assert.equal(sw.network.length, 3);
  sw.setResponder(async () => Object.defineProperty(new Response('redirect target'), 'redirected', {value: true}));
  const redirect = './redirect.js?v=0123456789ab';
  assert.equal((await sw.get(redirect).response).redirected, true);
  assert.equal(await (await sw.caches.open(version)).match(redirect), undefined);
});

test('thumbnails return stale immediately, update in background, and evict the oldest beyond 120', async () => {
  const sw = setup(), cache = await sw.caches.open(thumbs);
  const old = 'media/thumbs/0.jpg';
  for (let i = 0; i < 120; i++) await cache.put(`media/thumbs/${i}.jpg`, new Response('cached ' + i));
  let finish;
  sw.setResponder(() => new Promise(resolve => { finish = resolve; }));
  const request = sw.get(old);
  assert.equal(await (await request.response).text(), 'cached 0');
  finish(jpeg('refreshed'));
  await request.settled;
  assert.equal(await (await cache.match(old)).text(), 'refreshed');
  sw.setResponder(async () => jpeg('new thumbnail'));
  const latest = sw.get('media/thumbs/120.jpg');
  assert.equal(await (await latest.response).text(), 'new thumbnail');
  await latest.settled;
  assert.equal((await cache.keys()).length, 120);
  assert.equal(await (await cache.match(old)).text(), 'refreshed');
  assert.equal(await cache.match('media/thumbs/1.jpg'), undefined);
});

test('versioned thumbnails and overlapping refreshes retain exactly 120 entries', async () => {
  const sw = setup(), cache = await sw.caches.open(thumbs);
  const old = 'media/thumbs/0.jpg?v=deadbeef';
  await cache.put(old, new Response('old versioned thumbnail'));
  for (let i = 1; i < 120; i++) await cache.put('media/thumbs/' + i + '.jpg', new Response('cached'));
  let trimming, finishTrim, seenFetch;
  const trimStarted = new Promise(resolve => { trimming = resolve; });
  const release = new Promise(resolve => { finishTrim = resolve; });
  const refreshFetched = new Promise(resolve => { seenFetch = resolve; });
  sw.onDelete(async (name, url) => {
    if (name === thumbs && url === base + old) { trimming(); await release; }
  });
  sw.setResponder(async req => {
    if (req.url === base + old) { seenFetch(); return jpeg('refreshed versioned thumbnail'); }
    return jpeg('new thumbnail');
  });
  const newest = 'media/thumbs/120.jpg?v=12345678';
  const miss = sw.get(newest);
  await trimStarted;
  const refresh = sw.get(old);
  await refreshFetched;
  assert.equal(await (await refresh.response).text(), 'old versioned thumbnail');
  finishTrim();
  await Promise.all([miss.settled, refresh.settled]);
  assert.equal(sw.data.has(version), false);
  assert.equal((await cache.keys()).length, 120);
  assert.equal(await (await cache.match(old)).text(), 'refreshed versioned thumbnail');
  assert.equal(await (await cache.match(newest)).text(), 'new thumbnail');
  assert.equal(await cache.match('media/thumbs/1.jpg'), undefined);
});

test('a truncated, empty, redirected or non-image refresh leaves the known-good 54,003 bytes untouched', async () => {
  assert.equal(oldJpeg.length, 54003);
  for (const response of [
    brokenBody('image/jpeg', oldJpeg.subarray(0, 4096)),
    jpeg(new Uint8Array()),
    Object.defineProperty(jpeg(newJpeg), 'redirected', {value: true}),
    Response.json({status: 'updating'}),
  ]) {
    const sw = setup(), cache = await sw.caches.open(thumbs), url = 'media/thumbs/old.jpg';
    await cache.put(url, jpeg(oldJpeg));
    const edits = [];
    sw.onDelete(async () => { edits.push('delete'); });
    sw.onPut(async () => { edits.push('put'); });
    sw.setResponder(async () => response);
    const request = sw.get(url);
    assert.deepEqual(Buffer.from(await (await request.response).arrayBuffer()), oldJpeg);
    await request.settled;
    assert.deepEqual(Buffer.from(await (await cache.match(url)).arrayBuffer()), oldJpeg);
    assert.deepEqual(edits, []);
  }
});

test('a rejected thumbnail put restores the old JPEG and a valid refresh makes it most recent', async () => {
  const sw = setup(), cache = await sw.caches.open(thumbs), url = 'media/thumbs/0.jpg';
  await cache.put(url, jpeg(oldJpeg));
  for (let i = 1; i < 120; i++) await cache.put('media/thumbs/' + i + '.jpg', jpeg('cached'));
  sw.setResponder(async () => jpeg(newJpeg));
  let failed = false;
  sw.onPut(async (name, key, response) => {
    if (name === thumbs && key === base + url && Buffer.from(await response.clone().arrayBuffer()).equals(newJpeg)) {
      failed = true;
      throw new Error('Cache write failed');
    }
  });
  await sw.get(url).settled;
  assert.equal(failed, true);
  assert.deepEqual(Buffer.from(await (await cache.match(url)).arrayBuffer()), oldJpeg);
  assert.equal((await cache.keys()).length, 120);
  sw.onPut(async () => {});
  await sw.get(url).settled;
  assert.deepEqual(Buffer.from(await (await cache.match(url)).arrayBuffer()), newJpeg);
  assert.equal((await cache.keys()).at(-1), base + url);
  const latest = sw.get('media/thumbs/120.jpg');
  assert.deepEqual(Buffer.from(await (await latest.response).arrayBuffer()), newJpeg);
  await latest.settled;
  assert.equal(await cache.match('media/thumbs/1.jpg'), undefined);
  assert.equal((await cache.keys()).length, 120);
});

test('service worker, health, originals, test, cross-origin, Range, and non-GET requests pass through', async () => {
  const sw = setup();
  for (const [url, options] of [
    ['sw.js?v=0123456789ab', {mode: 'navigate'}], ['healthz', {mode: 'navigate'}], ['media/places/large.jpg', {mode: 'navigate'}],
    ['./?test=1', {mode: 'navigate'}], ['https://elsewhere.invalid/?v=0123456789ab', {}],
    ['app.bundle.js?v=0123456789ab', {method: 'POST'}],
    ['media/thumbs/f.jpg', {headers: new Headers({Range: 'bytes=0-20'})}],
    ['data/geodata.json', {}],
  ]) assert.equal(sw.get(url, options).response, undefined);
  assert.equal(sw.network.length, 0);
});
