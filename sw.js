const CACHE='medatlas-v4.4';
const FILES=['./','./index.html','./style.css','./style.css?v=4.4','./data.js','./resources.js','./app.js','./app.js?v=4.4','./chapters.js','./chapter.html','./cell-labs.js?v=4.4','./cell-maps.js?v=4.4','./chapter-reader.js?v=4.4','./chapter-reader.css?v=4.4','./chapter-content.js?v=4.4','./anatomy-diagrams.js?v=4.4','./anatomy-views.js?v=4.4','./anatomy-interactions.js?v=4.4','./heart-front.png','./heart-back.png','./manifest.json','./icon.svg','./medatlas-ma-32.png','./medatlas-ma-180.png','./medatlas-ma-192.png','./medatlas-ma-512.png','./atlas-complet.html','./atlas-complet.js','./atlas-complet.js?v=3.0.1','./atlas-complet.css','./atlas-complet.css?v=3','./anatomy-assets.js','./anatomy-labels.js','./anatomy-ATTRIBUTION.txt','./atlas3d.html','./atlas3d.css','./atlas3d.js','./atlas3d-data.js','./atlas3d-nomenclature.js','./atlas3d-gestures.js','./atlas3d-software.js','./three.module.js','./three.core.js','./OrbitControls.js','./GLTFLoader.js','./SkeletonUtils.js','./BufferGeometryUtils.js','./meshopt_decoder.module.js','./atlas3d.js?v=2.4','./atlas3d.css?v=2.4'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));self.skipWaiting();});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 const path=new URL(e.request.url).pathname;
 if(path.endsWith('.glb')||path.split('/').pop().startsWith('imagerie-')){e.respondWith(caches.open(CACHE).then(async c=>{const hit=await c.match(e.request);if(hit)return hit;const r=await fetch(e.request);if(r.ok)try{await c.put(e.request,r.clone())}catch{}return r}));return;}
 e.respondWith(fetch(e.request).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?caches.match('./index.html'):Response.error()))));
});
