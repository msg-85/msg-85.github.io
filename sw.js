// 데이터 창구 웹앱 (12/8: 매번 새 화면 확인 — no-cache로 브라우저 캐시 건너뜀): 화면 파일만 네트워크 우선 + 오프라인 대비 캐시. 데이터(api.github.com)와 다른 경로(/calendar/, /s/)는 건드리지 않음
const C = 'dw-v2', SHELL = ['./', './index.html', './v2.html', './manifest.webmanifest', './icon-192.png', './icon-512.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(SHELL)).catch(() => {})); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const p = u.pathname; if (!(p === '/' || p === '/index.html' || p === '/v2.html' || /^\/(manifest\.webmanifest|icon-[\w-]+\.png)$/.test(p))) return;
  e.respondWith(fetch(new Request(e.request.url, { cache: 'no-cache', credentials: 'same-origin' })).then(r => { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); return r; }).catch(() => caches.match(e.request)));
});
