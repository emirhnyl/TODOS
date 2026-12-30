const C='borc-defteri-3',F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png','lib/pdf.min.mjs','lib/pdf.worker.min.mjs'];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('borc-defteri-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
// önce internet (yeni sürüm gelsin), olmazsa telefondaki kopya; kur istekleri karışmaz
addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(registration.scope))return;
  if(r.url.endsWith('/takvim.ics'))return e.respondWith(caches.open('cuzdanim-takvim').then(c=>c.match(r.url)).then(m=>m||fetch(r)));
  e.respondWith(fetch(r).then(a=>{if(a.ok){const b=a.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,b)))}return a}).catch(()=>caches.open(C).then(c=>c.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==='navigate'?c.match('./'):Response.error())))))});
