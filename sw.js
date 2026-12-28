// Serves the saved offline copy. The page itself fills the "quduri-" cache (see saveAll in app.js).
const saved=async(req,opt)=>{for(const k of (await caches.keys()).filter(k=>k.startsWith('quduri-')).reverse()){const r=await (await caches.open(k)).match(req,opt);if(r)return r}};
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const q=e.request;if(q.method!=='GET'||!q.url.startsWith(self.registration.scope))return;
 if(q.mode==='navigate')e.respondWith((async()=>{
  const old=await saved(new URL('index.html',self.registration.scope).href);
  if(!old)return fetch(q);
  // online: the newest page, but do not wait long on a weak connection
  const net=fetch(q).then(r=>r.ok?r:old);net.catch(()=>{});
  return Promise.race([net.catch(()=>old),new Promise(f=>setTimeout(()=>f(old),4000))]);
 })());
 else e.respondWith(saved(q).then(r=>r||fetch(q)));
});
