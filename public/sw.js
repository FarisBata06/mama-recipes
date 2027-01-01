// يعمل التطبيق بدون إنترنت: الشبكة أولاً ثم النسخة المحفوظة
const C='mama-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','recipes.js','icon.png'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{if(!r.ok)return r;const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)).catch(()=>{}));return r}).catch(()=>caches.match(e.request)))});
