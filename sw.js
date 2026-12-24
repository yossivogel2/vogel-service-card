// רשת קודם, מטמון כגיבוי. בקשות לשרת (script.google.com) לא נשמרות.
const C = 'vogel-v2';
const API = new URL(location.href).searchParams.get('api') || '';
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  // no-cache: שואלים תמיד אם יש גרסה חדשה (GitHub מרשה לדפדפן לשמור קבצים 10 דקות)
  e.respondWith(fetch(r, { cache: 'no-cache' }).then(res => {
    const cp = res.clone(); caches.open(C).then(c => c.put(r, cp)); return res;
  }).catch(() => caches.match(r)));
});

// התראה: מגיעה ריקה, ואז שואלים את השרת מה לכתוב בה
self.addEventListener('push', e => e.waitUntil((async () => {
  let m = { title: 'פוגל שירות', body: 'יש עדכון במשימות שלך', tag: 'vogel' };
  try {
    if (e.data && e.data.text()) m = e.data.json();
    else if (API) {
      const s = await self.registration.pushManager.getSubscription();
      const r = await fetch(API, { method: 'POST', body: JSON.stringify({ action: 'pushPeek', endpoint: s && s.endpoint }) });
      const j = await r.json();
      if (j.ok && j.data && j.data.title) m = j.data;
    }
  } catch (_) {}
  await self.registration.showNotification(m.title, {
    body: m.body, tag: m.tag, renotify: true, icon: 'icon-192.png', badge: 'icon-192.png', dir: 'rtl', lang: 'he', vibrate: [200, 100, 200],
  });
  const cs = await self.clients.matchAll({ type: 'window' });
  cs.forEach(c => c.postMessage('refresh'));
})()));

self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => {
    for (const c of cs) { c.postMessage('refresh'); if ('focus' in c) return c.focus(); }
    return self.clients.openWindow('./');
  }));
});
