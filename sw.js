/* Network first, so a new index.html always wins. The cache is only a fallback when offline. */
var CACHE='rts-v1';
self.addEventListener('install',function(e){self.skipWaiting();});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==CACHE;}).map(function(k){return caches.delete(k);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener('fetch',function(e){
  var r=e.request;
  if(r.method!=='GET'||r.headers.has('range')||new URL(r.url).origin!==location.origin)return;
  e.respondWith(fetch(r).then(function(res){
    if(res&&res.status===200){var copy=res.clone();caches.open(CACHE).then(function(c){c.put(r,copy);});}
    return res;
  }).catch(function(){return caches.match(r);}));
});
