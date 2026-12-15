const VERSION = 'grade-calculator-pwa-v1.4.0-build-pending';
const SHELL = VERSION + '-shell';
const BASE = self.registration.scope;
const url = path => new URL(path, BASE).href;
const ASSETS = ['index.html','download.html','pwa.html','manifest.webmanifest','favicon.svg','favicon.ico','apple-touch-icon.png','icon-192.png','icon-512.png','icon-maskable-512.png'];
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
  if(req.mode==='navigate'){
    const page=['index.html','download.html','pwa.html'].find(name=>
      u.pathname===new URL(url(name)).pathname ||
      u.pathname===new URL(url(name.replace('.html',''))).pathname ||
      (name==='index.html' && u.pathname===new URL(BASE).pathname));
    if(page){
      event.respondWith((async()=> (await (await caches.open(SHELL)).match(url(page))) || fetch(req))());
      return;
    }
  }
  if(ASSETS.some(p=>u.href===url(p))) event.respondWith((async()=> (await (await caches.open(SHELL)).match(req)) || fetch(req))());
});
