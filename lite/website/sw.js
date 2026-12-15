const VERSION = 'grade-calculator-pwa-lite-v2.0.0';
const SHELL = VERSION + '-shell';
const BASE = self.registration.scope;
const url = path => new URL(path, BASE).href;
const ASSETS = ['index.html','schools.js','manifest.webmanifest','favicon.svg','favicon.ico','apple-touch-icon.png','icon-192.png','icon-512.png','icon-maskable-512.png'];
self.addEventListener('install', event => event.waitUntil((async()=>{
  const cache = await caches.open(SHELL);
  const home=await fetch(BASE,{cache:'no-store'});
  if(!home.ok||!(await home.clone().text()).includes('name="grade-calculator-version"'))throw Error('Invalid homepage');
  await cache.addAll(ASSETS.slice(1).map(p => new Request(url(p), {cache:'reload'})));
  await cache.put(url('index.html'),home);
  await self.skipWaiting();
})()));
self.addEventListener('activate', event => event.waitUntil((async()=>{
  for(const key of await caches.keys()) if(key.startsWith('grade-calculator-pwa-') && key !== SHELL) await caches.delete(key);
  await self.clients.claim();
})()));
self.addEventListener('message', event=>{if(event.data?.type==='ACTIVATE_UPDATE') self.skipWaiting();});

async function freshAsset(path){
  const key=url(path);
  let response;
  try{
    response=await fetch(path==='index.html'?BASE:key,{cache:'no-store'});
  }catch(error){
    const cached=await caches.match(key,{cacheName:SHELL});
    if(cached)return cached;
    throw error;
  }
  if(!response.ok||response.redirected)return response;
  if(path==='index.html'){
    const html=await response.clone().text();
    if(!html.includes('name="grade-calculator-version"'))return response;
  }
  try{
    const cache=await caches.open(SHELL);
    await cache.put(key,response.clone());
  }catch(error){console.warn('Could not refresh offline copy',error);}
  return response;
}
self.addEventListener('fetch',event=>{
  const req=event.request;
  const u=new URL(req.url);
  if(req.method!=='GET'||u.origin!==self.location.origin)return;
  const base=new URL(BASE).pathname;
  if(req.mode==='navigate'&&['','index','index.html'].some(p=>u.pathname===base+p)){
    event.respondWith(freshAsset('index.html'));
    return;
  }
  const asset=ASSETS.slice(1).find(p=>u.pathname===base+p);
  if(asset)event.respondWith(freshAsset(asset));
});
