// Breath 2.3.2: deluje tudi brez povezave. Ob vsaki objavi povečaj številko.
// ime vsebuje mapo, zato testna in prava izdaja ne brišeta predpomnilnika druga drugi
const P='breath:'+self.registration.scope+':',V=P+'2.3.2';
const F=['./','index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/icon-maskable-512.png','icons/apple-touch-icon.png','icons/badge-96.png','icons/icon.svg','favicon.ico'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(P)&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// najprej splet (sveža različica), brez povezave pa shranjena kopija
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).search||new URL(e.request.url).search||new URL(e.request.url).search||new URL(e.request.url).search||!e.request.url.startsWith(self.registration.scope))return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(V).then(c=>c.put(e.request,k)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))))});
// tap na obvestilo odpre Breath
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(c=>{const o=c.find(x=>x.url.startsWith(self.registration.scope));return o?o.focus():self.clients.openWindow(self.registration.scope)}))});
