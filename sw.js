// Other Income January 2026 update — network-only navigation, no finance records cached.
self.addEventListener('install', e=>e.waitUntil(self.skipWaiting()))
self.addEventListener('activate', e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 if(e.request.mode==='navigate' && e.request.url.startsWith(self.registration.scope))
 e.respondWith(fetch(e.request,{cache:"no-store"}).catch(()=>new Response('<meta name="viewport" content="width=device-width"><title>Al-Sham Finance</title><main style="font:18px system-ui;margin:10%"><h2>Al-Sham Finance</h2>Sambungkan internet untuk melihat rekod kewangan.<p><a href="./">Cuba lagi</a></p></main>',{headers:{'Content-Type':'text/html; charset=utf-8'}})))
})
