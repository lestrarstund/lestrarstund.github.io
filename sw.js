const V='lestrarstund-v71';
// Heimasíðan er í ./ og appið í ./app/
const CORE=['./','./index.html','./app/','./app/index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
// Teiknaðar myndir í bókunum og jóladagatalinu, ein lína fyrir hverja möppu í app/myndir/. Þær eru geymdar í sérstöku
// safni (PV) sem helst á milli útgáfa, svo ný útgáfa sækir aðeins myndir sem vantar. Ef mynd er breytt þarf hún því að fá
// nýtt skráarnafn. Myndir sem eru ekki á listanum eru teknar úr safninu.
const PV='lestrarstund-myndir';
const BOOKS={
  refur7:'rf_den rf_out rf_mom rf_beach rf_play rf_puffin rf_gull rf_berries rf_snow rf_white rf_family rf_hiker',
  jol:Array.from({length:24},(_,i)=>`adv_${i+1}`).join(' '),
};
const PICS=Object.entries(BOOKS).flatMap(([b,n])=>n.split(' ').map(x=>`./app/myndir/${b}/${x}.webp`));
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{const keep=new Set(PICS.map(u=>new URL(u,location).href));
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k!==PV).map(k=>caches.delete(k))))
    .then(()=>caches.open(PV)).then(c=>c.keys().then(ks=>Promise.all(ks.filter(k=>!keep.has(k.url)).map(k=>c.delete(k)))))
    .then(()=>self.clients.claim()))});
// Myndirnar eru sóttar í rólegheitum eftir að appið er opnað, tvær í einu, svo þær tefji hvorki uppsetningu né lestur.
// Appið sendir {pics:[möppur]} með bókum lesandans fremst í röðinni. Það sem ekki næst er sótt næst þegar appið er opnað.
let loading=null;
const loadPics=first=>loading||(loading=caches.open(PV).then(async c=>{
  const have=new Set((await c.keys()).map(k=>k.url)),rank=u=>{const i=first.indexOf(u.split('/')[3]);return i<0?999:i};
  const left=PICS.filter(u=>!have.has(new URL(u,location).href)).sort((a,b)=>rank(a)-rank(b));let miss=0;
  const next=async()=>{while(left.length&&miss<4){const u=left.shift();await c.add(u).catch(()=>{miss++})}};
  await Promise.all([next(),next()]);
}).catch(()=>{}).then(()=>{loading=null}));
self.addEventListener('message',e=>{if(e.data&&Array.isArray(e.data.pics))e.waitUntil(loadPics(e.data.pics))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.origin===location.origin&&u.pathname.includes('/myndir/')){
    // Myndir breytast ekki, svo vistuð mynd er notuð fyrst
    e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(PV).then(c=>c.put(r,cp))}return res})));
  }else if(u.origin===location.origin){
    // Nýjasta útgáfa þegar net er, annars vistuð. Án nets opnast appið í /app/ og heimasíðan annars staðar.
    const fall=u.pathname.includes('/app/')?'./app/index.html':'./index.html';
    e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));return res}).catch(()=>caches.match(r).then(m=>m||(r.mode==='navigate'?caches.match(fall):undefined))));
  }else if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){
    e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));return res})));
  }
});
