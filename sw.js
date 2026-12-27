const CACHE='medatlas-v2.3';const FILES=['./','./index.html','./style.css','./data.js','./resources.js','./app.js','./manifest.json','./icon.svg','./atlas3d.html','./atlas3d.css','./atlas3d.js','./atlas3d-data.js','./atlas3d-nomenclature.js','./atlas3d-gestures.js','./atlas3d-software.js','./three.module.js','./three.core.js','./OrbitControls.js','./GLTFLoader.js','./SkeletonUtils.js','./BufferGeometryUtils.js','./meshopt_decoder.module.js','./ecorche.meshopt.glb','./atlas3d.js?v=2.3','./atlas3d.css?v=2.3'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));self.skipWaiting();});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 if(new URL(e.request.url).pathname.endsWith('/ecorche.meshopt.glb')){e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));return;}
 e.respondWith(fetch(e.request).catch(()=>caches.match(e.request).then(r=>r|| (e.request.mode==='navigate'?caches.match('./index.html'):Response.error()))));
});
