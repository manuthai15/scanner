// Ancien emplacement de Suite VIP : se désinstalle tout seul
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('suitevi')).map(k=>caches.delete(k)))).then(()=>self.registration.unregister()))});
