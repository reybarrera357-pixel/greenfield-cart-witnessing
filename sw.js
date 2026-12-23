const CACHE_NAME='greenfield-cart-shell-v27';
const APP_SHELL=['./','./index.html','./manifest.webmanifest','./icons/greenfield-192.svg','./icons/greenfield-512.svg'];
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(CACHE_NAME).then(cache=>cache.addAll(APP_SHELL)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE_NAME).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET'||event.request.mode!=='navigate')return;
  event.respondWith(fetch(event.request,{cache:'no-store'}).then(response=>{
    const copy=response.clone();
    caches.open(CACHE_NAME).then(cache=>cache.put('./index.html',copy));
    return response;
  }).catch(()=>caches.match('./index.html')));
});
