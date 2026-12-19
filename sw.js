/* Offline-Funktion für das eBook „Organische Chemie – Klasse 10“
   - Seiten und Anwendungen: erst aus dem Netz (damit Updates sofort ankommen), ohne Netz aus dem Speicher
   - Audios und Videos: aus dem Speicher, im Hintergrund aktualisiert (mit Unterstützung für Teilanfragen/Range) */
const VERSION = 'chem10-v103';
const CORE = [
  './',
  'index.html',
  'apps/organisch-oder-nicht.html',
  'apps/advance-organizer.html',
  'apps/loeslichkeit.html',
  'apps/memory-stoffklassen.html',
  'apps/iupac-nomenklatur.html',
  'apps/alkane-quiz.html',
  'apps/frostschutz.html',
  'manifest.webmanifest',
  'icon-180.png',
  'icon-192.png',
  'icon-512.png'
];
const MEDIA = ['media/zuckerverkohlung.mp4', 'media/nomenklatur_alkane_beispiel.mp4'];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(VERSION);
    await Promise.all(CORE.map(u => c.add(new Request(u, { cache: 'reload' })).catch(() => {})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== VERSION) await caches.delete(k);
    await self.clients.claim();
    warm();
  })());
});

self.addEventListener('message', e => { if (e.data === 'warm') e.waitUntil(warm()); });

/* Audios und Videos vorab auf das Gerät laden, damit sie offline abspielbar sind */
async function warm() {
  const c = await caches.open(VERSION);
  const list = [...MEDIA];
  try {
    const r = await fetch('audio/index.json', { cache: 'no-cache' });
    if (r.ok) {
      await c.put('audio/index.json', r.clone());
      const j = await r.json();
      Object.values(j.files || {}).forEach(f => list.push('audio/' + f));
    }
  } catch (_) { return; }            // offline: nichts zu tun
  for (const u of list) {
    try {
      const old = await c.match(u);
      const head = await fetch(u, { method: 'HEAD', cache: 'no-cache' });
      if (!head.ok) continue;
      const tag = head.headers.get('etag') || head.headers.get('last-modified') || '';
      if (old && tag && (old.headers.get('x-tag') === tag)) continue;
      const r = await fetch(u, { cache: 'no-cache' });
      if (!r.ok) continue;
      const blob = await r.blob();
      const h = new Headers(r.headers); h.set('x-tag', tag); h.set('content-length', String(blob.size));
      await c.put(u, new Response(blob, { status: 200, headers: h }));
    } catch (_) {}
  }
}

/* Teilanfragen (Range) aus dem Speicher beantworten – nötig für Video/Audio in Safari */
async function rangeResponse(req, res) {
  const range = req.headers.get('range');
  if (!range) return res;
  const buf = await res.arrayBuffer();
  const m = /bytes=(\d*)-(\d*)/.exec(range) || [];
  let start = m[1] ? parseInt(m[1], 10) : 0;
  let end = m[2] ? parseInt(m[2], 10) : buf.byteLength - 1;
  if (!m[1] && m[2]) { start = buf.byteLength - parseInt(m[2], 10); end = buf.byteLength - 1; }
  end = Math.min(end, buf.byteLength - 1);
  const h = new Headers(res.headers);
  h.set('Content-Range', `bytes ${start}-${end}/${buf.byteLength}`);
  h.set('Content-Length', String(end - start + 1));
  h.set('Accept-Ranges', 'bytes');
  return new Response(buf.slice(start, end + 1), { status: 206, statusText: 'Partial Content', headers: h });
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;           // fremde Seiten nicht anfassen

  const isMedia = /\/(audio|media)\/[^/]+\.(m4a|mp4|webm|mp3|mov|wav)$/i.test(url.pathname);
  if (isMedia) {
    e.respondWith((async () => {
      const c = await caches.open(VERSION);
      const hit = await c.match(url.pathname.replace(/^.*?\/(audio|media)\//, '$1/')) || await c.match(req, { ignoreSearch: true });
      if (hit) return rangeResponse(req, hit);
      try {
        const r = await fetch(req);
        if (r.ok && !req.headers.get('range')) c.put(req, r.clone());
        e.waitUntil(warm());
        return r;
      } catch (_) { return new Response('', { status: 504 }); }
    })());
    return;
  }

  // Seiten, Anwendungen, JSON: Netz zuerst, sonst Speicher
  e.respondWith((async () => {
    const c = await caches.open(VERSION);
    try {
      const r = await fetch(req, { cache: 'no-cache' });
      if (r.ok) c.put(req, r.clone());
      return r;
    } catch (_) {
      const hit = await c.match(req, { ignoreSearch: true }) ||
                  (req.mode === 'navigate' ? await c.match('index.html') : null);
      return hit || new Response('Offline – diese Datei ist noch nicht auf dem Gerät gespeichert.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
    }
  })());
});
