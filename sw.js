// Hält das Programm auf dem Gerät vor, damit es ohne Internet startet. Noten kommen hier nie vorbei.
const LAGER = 'notenverwaltung-0.9.4-b8e01ced84';
const DATEIEN = ['./', 'manifest.webmanifest', 'icon-180.png', 'icon-512.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(LAGER).then((c) => c.addAll(DATEIEN.map((d) => new Request(d, { cache: 'reload' })))));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((n) => Promise.all(n.filter((x) => x.startsWith('notenverwaltung-') && x !== LAGER).map((x) => caches.delete(x))))
    .then(() => self.clients.claim()));
});
// Eine neue Fassung wartet, bis alle Fenster zu sind oder jemand auf „Jetzt aktualisieren“ tippt.
self.addEventListener('message', (e) => { if (e.data === 'aktualisieren') self.skipWaiting(); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  const was = e.request.mode === 'navigate' ? './' : e.request;
  e.respondWith(caches.open(LAGER).then((c) => c.match(was)).then((r) => r ?? fetch(e.request)));
});
