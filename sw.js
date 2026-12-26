// Newest version when online, the last one seen when not.
const C='hum-1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.json','icon-192.png','icon-512.png'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const page=r.mode==='navigate',key=page?'./':r;
  e.respondWith(fetch(r).then(x=>{if(x.ok||x.type==='opaque'){const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put(key,y)))}return x}).catch(()=>caches.match(key).then(x=>x||Response.error())))});
