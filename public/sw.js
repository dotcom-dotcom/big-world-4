// Offline packs contain only explicitly listed public game assets, never API data.
const PREFIX = 'bw4-offline-';
const POINTER = '/__bw4_offline_version__';
const META = 'bw4-offline-meta';
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
async function activeCache() {
  const meta = await caches.open(META);
  const version = await meta.match(POINTER);
  if (!version) return null;
  const name = PREFIX + await version.text();
  if (!(await caches.has(name))) return null;
  const cache = await caches.open(name);
  return (await cache.match('/')) ? cache : null;
}
let downloading = null;
const listeners = new Set();
let latest = {type:'progress', done:0, total:0};
function broadcast(message) {
  latest = message;
  for (const port of listeners) { try { port.postMessage(message); } catch {} }
}
async function downloadPack() {
  const response = await fetch('/offline-assets.json', {cache:'no-store'});
  if (!response.ok) throw new Error('manifest');
  const manifest = await response.json();
  if (!manifest.version || !Array.isArray(manifest.urls) || !manifest.urls.includes('/')) throw new Error('manifest');
  const urls = [...new Set(manifest.urls)];
  if (urls.some(url => typeof url !== 'string' || !url.startsWith('/') || url.startsWith('//'))) throw new Error('invalid asset');
  const name = PREFIX + manifest.version;
  const meta = await caches.open(META);
  const old = await meta.match(POINTER);
  const oldName = old ? PREFIX + await old.text() : null;
  if (name === oldName && await activeCache()) {
    broadcast({type:'progress', done:urls.length, total:urls.length});
    return;
  }
  const cache = await caches.open(name);
  let done = 0;
  broadcast({type:'progress', done, total:urls.length});
  try {
    for (const url of urls) {
      const res = await fetch(new Request(url, {cache:'reload'}));
      if (!res.ok || res.type === 'opaque') throw new Error('asset ' + url);
      await cache.put(url, res);
      broadcast({type:'progress', done:++done, total:urls.length});
    }
    await meta.put(POINTER, new Response(manifest.version));
    // Keep the previous complete pack as a fallback; remove older abandoned packs.
    for (const key of await caches.keys()) {
      if (key.startsWith(PREFIX) && key !== name && key !== oldName) {
        try { await caches.delete(key); } catch {}
      }
    }
  } catch (error) {
    if (name !== oldName) await caches.delete(name);
    throw error;
  }
}
self.addEventListener('message', event => {
  if (event.data?.type !== 'DOWNLOAD_OFFLINE' && event.data?.type !== 'OFFLINE_STATUS') return;
  const port = event.ports[0];
  event.waitUntil((async () => {
    try {
      if (event.data.type === 'OFFLINE_STATUS') {
        port?.postMessage({type:'status', ready:!!(await activeCache())}); return;
      }
      if (port) listeners.add(port);
      if (!downloading) {
        latest = {type:'progress', done:0, total:0};
        downloading = downloadPack().then(() => broadcast({type:'done'}))
          .catch(error => broadcast({type:'error', message:String(error)}))
          .finally(() => { downloading = null; });
      } else { port?.postMessage(latest); }
      await downloading;
    } catch (error) { port?.postMessage({type:'error', message:String(error)}); }
    finally { if (port) listeners.delete(port); }
  })());
});
self.addEventListener('fetch', event => {
  const req = event.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;
  if (req.mode === 'navigate') {
    event.respondWith((async () => {
      try { return await fetch(req); }
      catch { const cache = await activeCache(); return (cache && await cache.match('/')) || Response.error(); }
    })());
    return;
  }
  event.respondWith((async () => {
    const cache = await activeCache();
    return (cache && await cache.match(req)) || fetch(req);
  })());
});
