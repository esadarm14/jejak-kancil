// Mode luring: ambil dari jaringan dulu, simpan salinannya, dan pakai salinan itu saat tidak ada jaringan.
const NAMA = 'jejak-kancil-27';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith('jejak-kancil-') && x !== NAMA).map((x) => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== self.location.origin) return;
  e.respondWith(fetch(r).then((j) => { if (j.ok) { const s = j.clone(); e.waitUntil(caches.open(NAMA).then((c) => c.put(r, s))); } return j; }).catch(async () => (await caches.match(r)) || (r.mode === 'navigate' ? (await caches.match('./')) || (await caches.match('index.html')) : null) || Response.error()));
});
