const V='gestion-v1';
const A=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
const LIB='https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(async c=>{await Promise.all(A.map(u=>c.add(u).catch(()=>{})));try{await c.add(new Request(LIB,{mode:'no-cors'}))}catch(x){}}).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const same=new URL(r.url).origin===location.origin;
if(same){e.respondWith(fetch(r).then(n=>{const c=n.clone();caches.open(V).then(h=>h.put(r,c));return n}).catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||caches.match('index.html'))))}
else{e.respondWith(caches.match(r).then(x=>x||fetch(r).then(n=>{const c=n.clone();caches.open(V).then(h=>h.put(r,c));return n})))}});
