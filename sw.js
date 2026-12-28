// Opent direct uit de cache (ook zonder bereik) en haalt op de achtergrond updates op.
const CACHE='boodschappen-v1', FILES=['./','index.html','manifest.json','icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES))));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const fresh=caches.open(CACHE).then(c=>fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok)c.put(e.request,r.clone());return r}));
  e.waitUntil(fresh.catch(()=>{}));
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>hit||fresh));
});
