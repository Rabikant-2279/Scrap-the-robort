const C='scrap-v10';self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['.','index.html','manifest.webmanifest','assets/icon-192.png','assets/icon-512.png']))));
self.addEventListener('fetch',e=>{if(e.request.method==='GET')e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))});
