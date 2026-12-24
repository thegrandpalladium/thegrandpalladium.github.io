// Keeps pictures on the phone after the first visit. The page itself always comes fresh from the internet (saved copy only when offline).
const C="gp-1";
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{const q=e.request,u=new URL(q.url);if(q.method!="GET"||u.origin!=location.origin)return;
if(/\/img\/[0-9a-f]{12}\.\w+$/.test(u.pathname)){e.respondWith(caches.open(C).then(async c=>{const k=await c.match(u.href);if(k)return k;const r=await fetch(q);if(r.ok)e.waitUntil(c.put(u.href,r.clone()));return r}));return}
if(q.mode=="navigate"&&/\/(index\.html)?$/.test(u.pathname)){const key=u.origin+u.pathname;e.respondWith(fetch(q).then(r=>{if(r.ok){const a=r.clone(),b=r.clone();e.waitUntil((async()=>{const c=await caches.open(C);await c.put(key,a);const t=await b.text(),keep=new Set(t.match(/img\/[0-9a-f]{12}\.\w+/g)||[]);for(const x of await c.keys()){const m=x.url.match(/img\/[0-9a-f]{12}\.\w+$/);if(m&&!keep.has(m[0]))await c.delete(x)}})())}return r}).catch(async x=>{const k=await caches.match(key);if(k)return k;throw x}))}});
