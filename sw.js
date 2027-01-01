'use strict';
const ANON_KEY = 'sb_publishable_i4X_ezNlqGg1IkXESbw5JQ_vDyP4A7f';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(clients.claim()));
self.addEventListener('push', event => {
  let data = {};
  try { data = event.data.json(); } catch (e) {}
  const title = (data.title || 'Side Quests').replace(/^Quest due: \u23f1 /, '');
  const jobs = [self.registration.showNotification(title, { body: data.body || '', icon: 'icon-192.png?v=2', data: { url: 'next.html' } })];
  if (data.receipt) jobs.push(fetch(data.receipt, { method: 'POST', headers: { Authorization: 'Bearer ' + ANON_KEY } }).catch(() => {}));
  event.waitUntil(Promise.all(jobs));
});
self.addEventListener('notificationclick', event => {
  event.notification.close();
  const target = new URL(event.notification.data.url, self.registration.scope).href;
  event.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    const open = list.find(c => c.url.startsWith(self.registration.scope));
    return open ? open.focus() : clients.openWindow(target);
  }));
});
