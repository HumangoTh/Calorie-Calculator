const BASE=new URL(self.registration.scope);
const PREFIX='nouribud-pages:'+BASE.href+':';
const CACHE=PREFIX+"v040-community-1";
const URLS=["community.js", "core.js", "db.js", "icons/icon-192.png", "icons/icon-512.png", "index.html", "main.js", "manifest.webmanifest", "seed.js", "style.css"].map(f=>new URL(f,BASE).href);
const INDEX=new URL('index.html',BASE).href;
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(URLS.map(url=>new Request(url,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==BASE.origin||!u.pathname.startsWith(BASE.pathname))return;if(r.mode==='navigate'){e.respondWith(caches.open(CACHE).then(c=>c.match(INDEX)).then(x=>x||fetch(r)));}else if(URLS.includes(u.href)){e.respondWith(caches.open(CACHE).then(c=>c.match(u.href)).then(x=>x||fetch(r)));}});
