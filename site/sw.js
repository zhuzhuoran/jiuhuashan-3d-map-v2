const CACHE_VERSION = 'jiuhua-5f2f973ad4de';
const CORE_ASSETS = ['./', './index.html', './app.bundle.js?v=de64c8eae033', './style.css?v=a3cd6d3f283d', './mobile.css?v=b390e6ad7fba', './sticker.css?v=c0be4f4726df', './data/terrain.json?v=87b141981e84', './data/geodata.json?v=7c42e8c06c3f'];
const THUMB_CACHE = 'jiuhua-thumbs-v1';
const THUMB_MAX = 120;
const ROOT = new URL('./', self.registration.scope);
const INDEX = new URL('index.html', ROOT).href;

const isCacheable = response => response.status === 200 && !response.redirected;
const isShellHtml = response => isCacheable(response) &&
  /(?:^|;)\s*text\/html\b/i.test(response.headers.get('content-type') || '');

async function bufferResponse(response, emptyMessage) {
  const body = await response.arrayBuffer();
  if (!body.byteLength) throw new Error(emptyMessage);
  return new Response(body, {status: 200, statusText: response.statusText, headers: response.headers});
}

async function precache() {
  const entries = await Promise.all(CORE_ASSETS.map(async asset => {
    const url = new URL(asset, ROOT).href;
    const response = await fetch(url, {cache: 'reload'});
    const valid = url === ROOT.href || url === INDEX ? isShellHtml(response) : isCacheable(response);
    if (!valid) throw new Error('Unexpected precache response: ' + url);
    return [url, await bufferResponse(response, 'Empty precache response: ' + url)];
  }));
  const cache = await caches.open(CACHE_VERSION);
  await Promise.all(entries.map(([url, response]) => cache.put(url, response)));
  await self.skipWaiting();
}

self.addEventListener('install', event => {
  event.waitUntil(precache());
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys
    .filter(key => key.startsWith('jiuhua-') && key !== CACHE_VERSION && key !== THUMB_CACHE)
    .map(key => caches.delete(key)))).then(() => self.clients.claim()));
});

async function store(cache, key, response) {
  if (isCacheable(response)) await cache.put(key, response.clone()).catch(() => {});
  return response;
}

async function navigate(request) {
  const cache = await caches.open(CACHE_VERSION);
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 3000);
  try {
    const response = await fetch(request, {signal: controller.signal, cache: 'no-cache'});
    if (!response.ok) return await cache.match(INDEX) || response;
    if (!isShellHtml(response)) {
      await response.clone().arrayBuffer();
      return response;
    }
    const body = await response.arrayBuffer();
    return store(cache, INDEX, new Response(body, {status: 200, headers: response.headers}));
  } catch {
    return await cache.match(INDEX) || Response.error();
  } finally { clearTimeout(timer); }
}

async function hashed(request) {
  const cache = await caches.open(CACHE_VERSION);
  return await cache.match(request) || store(cache, request, await fetch(request));
}

let thumbWrites = Promise.resolve();
function thumbnail(event) {
  const cache = caches.open(THUMB_CACHE), request = event.request;
  const update = Promise.all([cache, fetch(request)]).then(async ([cache, response]) => {
    if (!isCacheable(response) || !/^image\//i.test(response.headers.get('content-type') || '')) return response;
    const fresh = await bufferResponse(response, 'Empty thumbnail');
    const commit = thumbWrites.then(async () => {
      const existing = await cache.match(request);
      try {
        await cache.delete(request);
        await cache.put(request, fresh.clone());
      } catch (error) {
        if (existing) await cache.put(request, existing);
        throw error;
      }
      const keys = await cache.keys();
      await Promise.all(keys.slice(0, Math.max(0, keys.length - THUMB_MAX)).map(key => cache.delete(key)));
    });
    thumbWrites = commit.catch(() => {});
    await thumbWrites;
    return fresh;
  });
  event.waitUntil(update.catch(() => {}));
  event.respondWith(cache.then(async cache => await cache.match(request) || update));
}

self.addEventListener('fetch', event => {
  const {request} = event, url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin ||
      request.headers.has('range') || url.searchParams.get('test') === '1') return;
  const path = url.pathname, relative = ROOT.pathname;
  if (path === relative + 'sw.js' || path === relative + 'healthz' || path.startsWith(relative + 'media/places/')) return;
  if (path === relative || path === relative + 'index.html') event.respondWith(navigate(request));
  else if (request.mode === 'navigate') return;
  else if (path.startsWith(relative + 'media/thumbs/')) thumbnail(event);
  else if (/[?&]v=[0-9a-f]{8,}\b/.test(url.search)) event.respondWith(hashed(request));
});
