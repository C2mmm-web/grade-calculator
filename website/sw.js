const VERSION = 'grade-calculator-pwa-v1.4.0-build-pending';
const SHELL = VERSION + '-shell';
const BASE = self.registration.scope;
const url = path => new URL(path, BASE).href;
const ASSETS = ['index.html','download.html','manifest.webmanifest','favicon.svg','favicon.ico','apple-touch-icon.png','icon-192.png','icon-512.png','icon-maskable-512.png'];
self.addEventListener('install', event => event.waitUntil((async()=>{
  const cache = await caches.open(SHELL);
  await cache.addAll(ASSETS.map(p => new Request(url(p), {cache:'reload'})));
})()));
self.addEventListener('activate', event => event.waitUntil((async()=>{
  for(const key of await caches.keys()) if(key.startsWith('grade-calculator-pwa-') && key !== SHELL) await caches.delete(key);
  await self.clients.claim();
})()));
self.addEventListener('message', event=>{if(event.data?.type==='ACTIVATE_UPDATE') self.skipWaiting();});
self.addEventListener('fetch', event=>{
  const req=event.request; const u=new URL(req.url);
  if(req.method!=='GET'||u.origin!==self.location.origin) return;
  if(req.mode==='navigate' && (u.pathname===new URL(BASE).pathname||u.pathname===new URL(url('index.html')).pathname||u.pathname===new URL(url('download.html')).pathname)){
    // Keep HTML and versioned resources together until the new worker activates.
    event.respondWith((async()=> (await (await caches.open(SHELL)).match(url(u.pathname===new URL(url('download.html')).pathname?'download.html':'index.html'))) || fetch(req))());return;
  }
  if(ASSETS.some(p=>u.href===url(p))) event.respondWith((async()=> (await (await caches.open(SHELL)).match(req)) || fetch(req))());
});
