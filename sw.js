const V='lestrarstund-v70';
// Heimasíðan er í ./ og appið í ./app/
const CORE=['./','./index.html','./app/','./app/index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
// Teiknaðar myndir í bókunum. Reynt er að vista þær strax, en uppsetningin stöðvast ekki þótt ein mynd náist ekki.
const PICS=['rf_den','rf_out','rf_mom','rf_beach','rf_play','rf_puffin','rf_gull','rf_berries','rf_snow','rf_white','rf_family','rf_hiker'].map(n=>`./app/myndir/refur7/${n}.webp`);
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>Promise.all(PICS.map(u=>c.add(u).catch(()=>{}))))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.origin===location.origin&&u.pathname.includes('/myndir/')){
    // Myndir breytast ekki á milli útgáfa, svo vistuð mynd er notuð fyrst. Ný útgáfa sækir þær aftur.
    e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res})));
  }else if(u.origin===location.origin){
    // Nýjasta útgáfa þegar net er, annars vistuð. Án nets opnast appið í /app/ og heimasíðan annars staðar.
    const fall=u.pathname.includes('/app/')?'./app/index.html':'./index.html';
    e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));return res}).catch(()=>caches.match(r).then(m=>m||(r.mode==='navigate'?caches.match(fall):undefined))));
  }else if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){
    e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));return res})));
  }
});
