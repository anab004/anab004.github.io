// Game Hub offline support: keeps the loader page available with no internet
const CN='gh-shell-v1';
self.addEventListener('install',e=>{e.waitUntil(caches.open(CN).then(c=>c.addAll(['./','./index.html'])).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim());});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.mode==='navigate'&&u.origin===location.origin){
    e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CN).then(x=>x.put('./index.html',c));return r;}).catch(()=>caches.match('./index.html')));
  }
});
