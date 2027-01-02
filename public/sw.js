// يعمل التطبيق بدون إنترنت: الشبكة أولاً ثم النسخة المحفوظة. صور الوصفات المضافة من الهاتف أولاً.
const C='mama-v7',PHOTOS='mama-photos';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','style.css','prefs.js','recipes.js','kitchen.js','logic.js','app.js','icon.png'])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C&&n!==PHOTOS).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
const keep=(name,req,r)=>{const k=r.clone();return caches.open(name).then(c=>c.put(req,k)).catch(()=>{})};
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  if(u.pathname==='/api/photo')return e.respondWith(caches.match(e.request).then(m=>m||fetch(e.request).then(r=>{if(r.ok)e.waitUntil(keep(PHOTOS,e.request,r));return r})));
  if(u.pathname.startsWith('/api/'))return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok)e.waitUntil(keep(C,e.request,r));return r}).catch(()=>caches.match(e.request)));
});
