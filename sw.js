const CACHE='werewolf-shell-0.0.23';
const ASSETS=['./','./index.html','./style.css','./app.js','./data/reference.json','./manifest.webmanifest','./icon.svg','./icon-180.png','./icon-192.png','./icon-512.png','./pwa.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(p=>new Request(p,{cache:'reload'}))))));
self.addEventListener('message',e=>{if(e.data==='ACTIVATE_UPDATE')self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('werewolf-shell-')&&k!==CACHE)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(u.origin!==self.location.origin||!u.href.startsWith(self.registration.scope))return;const path=u.href.split('?')[0];if(e.request.mode==='navigate'){e.respondWith(caches.open(CACHE).then(c=>c.match('./index.html')).then(r=>r||fetch(e.request)));return}if(ASSETS.some(p=>new URL(p,self.registration.scope).href===path))e.respondWith(caches.open(CACHE).then(c=>c.match(path)).then(r=>r||fetch(e.request)))});
