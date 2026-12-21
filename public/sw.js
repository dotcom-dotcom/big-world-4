// Offline packs are explicitly downloaded; never cache API responses or player data.
const PREFIX = 'bw4-offline-';
const POINTER = '/__bw4_offline_version__';
const META = 'bw4-offline-meta';
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
async function activeCache() {
  const meta = await caches.open(META);
  const version = await meta.match(POINTER);
  return version ? caches.open(PREFIX + await version.text()) : null;
}
let downloading = null;
self.addEventListener('message', event => {
  if (event.data?.type !== 'DOWNLOAD_OFFLINE' && event.data?.type !== 'OFFLINE_STATUS') return;
  const port = event.ports[0];
  const send = data => port?.postMessage(data);
  event.waitUntil((async () => {
    try {
      if (event.data.type === 'OFFLINE_STATUS') {
        send({type:'status', ready:!!(await activeCache())}); return;
      }
      if (!downloading) downloading = (async () => {
      const response = await fetch('/offline-assets.json', {cache:'no-store'});
      if (!response.ok) throw new Error('manifest');
      const manifest = await response.json();
      if (!manifest.version || !Array.isArray(manifest.urls)) throw new Error('manifest');
      const name = PREFIX + manifest.version;
      const cache = await caches.open(name);
      const urls = manifest.urls;
      let done = 0;
      send({type:'progress', done, total:urls.length});
      for (const url of urls) {
        if (typeof url !== 'string' || !url.startsWith('/') || url.startsWith('//')) throw new Error('invalid asset');
        const req = new Request(url, {cache:'reload'});
        const res = await fetch(req);
        if (!res.ok || res.type === 'opaque') throw new Error('asset ' + url);
        await cache.put(url, res);
        send({type:'progress', done:++done, total:urls.length});
      }
      const meta = await caches.open(META);
      await meta.put(POINTER, new Response(manifest.version));

      })().finally(() => { downloading = null; });
      await downloading;
      send({type:'done'});
    } catch (error) { send({type:'error', message:String(error)}); }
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
  // Only serve resources explicitly present in the downloaded pack.
  event.respondWith((async () => {
    const cache = await activeCache();
    return (cache && await cache.match(req)) || fetch(req);
  })());
});
