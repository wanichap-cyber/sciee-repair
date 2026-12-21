/* Service worker ของแอป SCiEE: รับแจ้งเตือนจาก Firebase และเก็บหน้าแอปไว้เปิดได้เร็ว */
importScripts('config.js');
const CACHE = 'sciee-v2';
const SHELL = ['./', 'index.html', 'config.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png', 'icons/favicon-32.png'];

const cfg = self.SCIEE || {};
if (cfg.firebase && cfg.firebase.apiKey) {
  try {
    importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js',
      'https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
    firebase.initializeApp(cfg.firebase);
    // ข้อความที่มี notification จะแสดงอัตโนมัติ และกดแล้วเปิดลิงก์ fcm_options.link
    firebase.messaging();
  } catch (e) { /* โหลด Firebase ไม่ได้ (ออฟไลน์): แอปยังเปิดได้ แต่ยังรับแจ้งเตือนไม่ได้ */ }
}
// ตัวเลขบนไอคอนแอป (iPhone/iPad, Windows, Mac ที่ติดตั้งแอปแล้ว; Android แสดงเป็นจุดตามมือถือ)
function setBadge(n) {
  const nav = self.navigator;
  if (!nav || !('setAppBadge' in nav)) return Promise.resolve();
  n = Number(n) || 0;
  return (n > 0 ? nav.setAppBadge(n) : nav.clearAppBadge()).catch(() => null);
}
self.addEventListener('push', e => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch (x) { d = {}; }
  const n = d.notification || {}, data = d.data || {};
  if (data.badge !== undefined) e.waitUntil(setBadge(data.badge));
  // สำรอง: แสดงแจ้งเตือนเองถ้าโหลด Firebase ไม่สำเร็จแต่มีข้อความเข้ามา
  if (self.firebase) return;
  if (!n.title) return;
  e.waitUntil(self.registration.showNotification(n.title, { body: n.body || '', icon: 'icons/icon-192.png', tag: data.ticketId || 'mrr', data: { url: data.url || self.registration.scope } }));
});

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).catch(() => null));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// หน้าแอป: ใช้ของใหม่จากเน็ตก่อน ถ้าออฟไลน์ใช้ที่เก็บไว้
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
    const copy = r.clone();
    caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => null);
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('index.html'))));
});
// แจ้งเตือนที่หน้าแอปสร้างเอง (ตอนเปิดแอปอยู่): กดแล้วเปิดใบแจ้งซ่อม
self.addEventListener('notificationclick', e => {
  const url = e.notification.data && e.notification.data.url;
  if (!url) return;
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) if ('focus' in c && c.url.indexOf(self.registration.scope) === 0) { c.navigate(url); return c.focus(); }
    return self.clients.openWindow(url);
  }));
});
