const C='kor-arena';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
const own=new URL(r.url).origin===location.origin;
e.respondWith(fetch(r,own?{cache:'no-cache'}:{}).then(res=>{if(res.ok||res.type==='opaque'){const k=res.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,k)))}return res})
.catch(()=>caches.match(r).then(m=>m||Response.error())))});
