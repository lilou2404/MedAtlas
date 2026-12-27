import {MODEL_URLS,layerNames,regions,normalize,translatePart,regionMatches,quizKey,quizName,aliases} from './atlas3d-data.js';
import {TapGesture} from './atlas3d-gestures.js';
import {SoftwareRenderer} from './atlas3d-software.js';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const atlas2DVisible=()=>{try{return !(JSON.parse(localStorage.getItem('medatlas.v1')||'{}').hiddenModules||[]).includes('atlas')}catch{return true}};
const fallbackLink=()=>atlas2DVisible()?'<a href="index.html#atlas" class="btn secondary">Ouvrir l’atlas 2D</a>':'<a href="index.html" class="btn secondary">Retour à l’accueil</a>';
const mix=a=>{let b=[...a];for(let i=b.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
let stats={total:0,right:0,mistakes:{},history:[]};try{let s=JSON.parse(localStorage.getItem('medatlas.atlas3d.v2')||'null');if(s&&Number.isFinite(s.total)&&Number.isFinite(s.right))stats={...stats,...s}}catch{}
const commitStats=()=>{try{localStorage.setItem('medatlas.atlas3d.v2',JSON.stringify(stats))}catch{};displayStats()};
function displayStats(){$('#stat-right').textContent=stats.right;$('#stat-total').textContent=stats.total;$('#stat-mistakes').textContent=Object.keys(stats.mistakes).length}
displayStats();
let THREE, OrbitControls, GLTFLoader, MeshoptDecoder, scene, camera, renderer, controls, model, modelBounds, raycaster, pointer, selected=null, isolated=null, mode='explore', entries=[], visible=[], hiddenParts=new Set(), byId=new Map(), ready=false, q=null, framePending=false, activeView='front', loadingIndex=0, peelMode=false, navigationMode='rotate', usingSoftware=false;
const layerSet=()=>new Set($$('.layer').filter(el=>el.checked).map(el=>el.value));
const regionValue=()=>$('#region').value;
const eligible=()=>{const layers=layerSet(),region=regionValue();return entries.filter(e=>layers.has(e.layer)&&regionMatches(e,region))};
function setBusy(on){for(const i of $$('button[data-mode], .layer, #region, #skeleton-preset, #muscle-preset, #start, #retry, #level, #length, #search, [data-view], #zoom-in, #zoom-out, #reset-camera, #restore, #recenter, [data-navigation], #expand-view')) i.disabled=on}
setBusy(true);
async function init(){
 let step='modules';
 try{
  [THREE,{OrbitControls},{GLTFLoader},{MeshoptDecoder}]=await Promise.all([import('./three.module.js'),import('./OrbitControls.js'),import('./GLTFLoader.js'),import('./meshopt_decoder.module.js')]);
  step='graphics';scene=new THREE.Scene();
  const mobile=matchMedia('(pointer:coarse)').matches;
  const forceLight=new URLSearchParams(location.search).get('rendu')==='leger';
  if(forceLight){renderer=new SoftwareRenderer(THREE);usingSoftware=true}
  else try{renderer=new THREE.WebGLRenderer({antialias:!mobile,alpha:true,powerPreference:'default',failIfMajorPerformanceCaveat:false})}
  catch(firstError){
   try{renderer=new THREE.WebGLRenderer({antialias:false,alpha:true,powerPreference:'low-power',failIfMajorPerformanceCaveat:false})}
   catch(secondError){console.info('MedAtlas : mode graphique logiciel.',secondError);renderer=new SoftwareRenderer(THREE);usingSoftware=true}
  }
  if(usingSoftware){$('#render-mode').textContent='3D allégée · sans WebGL'}
  $('#switch-renderer').href=usingSoftware?'atlas3d.html'+location.hash:'atlas3d.html?rendu=leger'+location.hash;
  $('#switch-renderer').textContent=usingSoftware?'Essayer le rendu haute définition':'Ouvrir le rendu allégé';
  renderer.setClearColor(0,0);renderer.setPixelRatio(usingSoftware?1:Math.min(window.devicePixelRatio||1,mobile?1.35:1.8));renderer.outputColorSpace=THREE.SRGBColorSpace;
  renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;
  $('#stage').append(renderer.domElement);
  camera=new THREE.PerspectiveCamera(36,1,.005,100);camera.position.set(0,1.1,3.8);
  scene.add(new THREE.HemisphereLight(0xfffaf3,0x9397ab,2.1));let key=new THREE.DirectionalLight(0xfff6e8,2.08);key.position.set(3,5,4);scene.add(key);let fill=new THREE.DirectionalLight(0xdce9ff,1.05);fill.position.set(-4,1,-3);scene.add(fill);
  controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=!usingSoftware;controls.dampingFactor=.15;controls.minDistance=.015;controls.maxDistance=15;controls.enablePan=true;controls.enableRotate=true;controls.enableZoom=true;controls.rotateSpeed=.85;controls.zoomSpeed=1;controls.panSpeed=1;controls.screenSpacePanning=true;
  setNavigationMode(navigationMode);
  renderer.domElement.style.touchAction='none';
  renderer.domElement.setAttribute('aria-label','Modèle anatomique 3D. Glisse avec un doigt pour pivoter ou déplacer, pince avec deux doigts pour zoomer.');
  raycaster=new THREE.Raycaster();pointer=new THREE.Vector2();
  controls.addEventListener('change',requestRender);
  step='model';let loader=new GLTFLoader();loader.setMeshoptDecoder(MeshoptDecoder);
  let gltf=null, lastError;
  for(let url of MODEL_URLS){
   try{$('#load-message').textContent=loadingIndex++===0?'Téléchargement du modèle libre (environ 6 Mo)…':'Tentative avec une autre source du même modèle…';gltf=await loader.loadAsync(url,e=>{if(e.total>0)$('#load-progress').style.width=Math.min(100,e.loaded/e.total*100)+'%'});break}catch(e){lastError=e;}
  }
  if(!gltf)throw lastError||new Error('Modèle absent');
  step='geometry';model=gltf.scene;scene.add(model);scene.updateMatrixWorld(true);modelBounds=new THREE.Box3().setFromObject(model);
  model.traverse(o=>{
   if(!o.isMesh)return;
   let meta=o.userData?.name&&o.userData?.layer?o.userData:o.parent?.userData;if(!meta?.name||!meta?.layer)return;
   const box=new THREE.Box3().setFromObject(o);if(box.isEmpty())return;
   const center=box.getCenter(new THREE.Vector3()),part=translatePart(meta,center,modelBounds);
   // Each actual mesh remains selectable independently; avoid conflating duplicate named fragments.
   let uid=part.id,n=2;while(byId.has(uid))uid=part.id+'::'+n++;part.id=uid;
   Object.assign(part,{mesh:o,box,center,materials:o.material});
   o.userData.medatlasId=uid;entries.push(part);byId.set(uid,part);
  });
  if(entries.length<150)throw new Error('Modèle incomplet ou incompatible');
  entries.sort((a,b)=>a.label.localeCompare(b.label,'fr'));
  $('#global-count').textContent=entries.length;
  $('#review-count').textContent=entries.filter(e=>e.reviewed).length+' noms recoupés · '+entries.filter(e=>!e.reviewed).length+' à confirmer';
  ready=true;$('#loading').classList.add('hidden');setBusy(false);
  new ResizeObserver(resize).observe($('#stage'));resize();
  bindPointer();updateVisibility(true);renderLists();updateSelection();if(["#find","#identify","#type"].includes(location.hash))newMode(location.hash.slice(1));
  renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();if(!usingSoftware)useLightMode();else fatal('Le moteur graphique a été interrompu. Réessaie ou passe à l’atlas 2D.','render')});
 }catch(e){console.error('MedAtlas 3D ('+step+'):',e);const messages={modules:'Les fichiers du moteur 3D n’ont pas pu être chargés. Vérifie que tous les fichiers V2.2 sont dans GitHub.',graphics:'Le navigateur n’a pas pu initialiser le moteur graphique. Essaie d’ouvrir MedAtlas directement dans Safari.',model:'Le fichier anatomique n’a pas pu être téléchargé ou décodé. Vérifie la connexion et la présence du fichier ecorche.meshopt.glb.',geometry:'Le modèle anatomique est incomplet ou incompatible.'};fatal(messages[step]||'Le modèle est indisponible.',step)}
}
function useLightMode(){const url=new URL(location.href);url.searchParams.set('rendu','leger');location.replace(url.href)}
function fatal(message,step='graphics'){setExpanded(false);ready=false;setBusy(true);let l=$('#loading');l.classList.remove('hidden');l.innerHTML='<h3>Atlas 3D indisponible</h3><p>'+esc(message)+'</p><p class="small">Code : '+esc(step)+'</p><button class="btn" id="retryLoad">Réessayer</button>'+fallbackLink()+'<p class="small">Le reste de MedAtlas reste accessible.</p>';$('#retryLoad').onclick=()=>location.reload()}
function resize(){if(!renderer||!camera)return;let r=$('#stage').getBoundingClientRect();if(!r.width||!r.height)return;renderer.setSize(r.width,r.height,false);camera.aspect=r.width/r.height;camera.updateProjectionMatrix();requestRender()}
function requestRender(){if(!ready||framePending)return;framePending=true;requestAnimationFrame(()=>{framePending=false;if(!ready)return;try{controls.update();renderer.render(scene,camera)}catch(e){console.error('MedAtlas render:',e);if(!usingSoftware)useLightMode();else fatal('Le rendu allégé a rencontré une erreur. Réessaie ou utilise l’atlas 2D.','render')}})}
function renderColor(e,t){
 if(e.highlightMaterial){e.highlightMaterial.dispose();e.highlightMaterial=null;}
 e.mesh.material=e.materials;
 if(!t)return;
 const palette={selected:0xa98ce9,target:0xaa8cf0,correct:0x65c29d,wrong:0xe6788c};
 const m=new THREE.MeshStandardMaterial({color:palette[t],roughness:.7,metalness:0,depthTest:true,side:THREE.DoubleSide,emissive:palette[t],emissiveIntensity:.1});
 e.highlightMaterial=m;e.mesh.material=m;
}
function highlight(){
 const current=q?.queue[q.index];for(const e of entries){
  let t=null;
  if(mode==='explore'&&selected===e)t='selected';
  if(mode!=='explore'&&current&&q&&!q.done){
   if(q.feedback){if(e.id===q.feedback.chosen&&!q.feedback.ok)t='wrong';if(quizKey(e,q.level)===quizKey(current,q.level))t='correct'}
   else if(mode==='identify'||mode==='type'||q.hint){if(e===current)t='target'}
  }
  if(e.colorState!==t){e.colorState=t;renderColor(e,t)}
 }requestRender()
}
function visibleBounds(list=visible){let b=new THREE.Box3();for(const e of list)b.union(e.box);return b}
function updateVisibility(fit=false,{quizLayer=null,focusRegion=null}={}){
 let layers=layerSet(),region=regionValue();
 visible=[];
 for(const e of entries){
  let v=layers.has(e.layer)&&regionMatches(e,region)&&!hiddenParts.has(e.id)&&(!isolated||isolated===e.id);
  if(quizLayer)v=v&&e.layer===quizLayer;
  e.mesh.visible=v;if(v)visible.push(e)
 }
 $('#visible-count').textContent=visible.length+' structure(s) visible(s)';
 highlight();
 if(fit&&visible.length){
  const selection=focusRegion?visible.filter(e=>regionMatches(e,focusRegion)):visible;
  fitBox(visibleBounds(selection.length?selection:visible),activeView)
 }requestRender();
}
function direction(view){return new THREE.Vector3(...({front:[0,0,1],back:[0,0,-1],left:[1,0,0],right:[-1,0,0],top:[0,1,.001]}[view]||[0,0,1])).normalize()}
function fitBox(box,view=activeView){
 if(!box||box.isEmpty())return;
 const center=box.getCenter(new THREE.Vector3()),size=box.getSize(new THREE.Vector3()),vFov=THREE.MathUtils.degToRad(camera.fov),vertical= Math.max(size.y,size.z*.48),horizontal=Math.max(size.x,size.z),dist=Math.max(vertical/(2*Math.tan(vFov/2)),horizontal/(2*Math.tan(vFov/2)*Math.max(.45,camera.aspect)),size.length()*.58)*1.25;
 camera.position.copy(center).addScaledVector(direction(view),Math.max(.065,dist));
 camera.near=Math.max(.001,dist/2000);camera.far=Math.max(50,dist*50);camera.updateProjectionMatrix();
 controls.target.copy(center);controls.update();requestRender();
}
function cameraView(view){activeView=view;$$('[data-view]').forEach(x=>x.classList.toggle('view-active',x.dataset.view===view));if(visible.length)fitBox(visibleBounds(),view)}
function zoom(f){const delta=camera.position.clone().sub(controls.target).multiplyScalar(f);if(delta.length()<controls.minDistance||delta.length()>controls.maxDistance)return;camera.position.copy(controls.target).add(delta);controls.update();requestRender()}
function setNavigationMode(next){
 navigationMode=next==='pan'?'pan':'rotate';
 if(controls){
  // Explicit mappings, rather than relying on library defaults.
  controls.touches.ONE=navigationMode==='pan'?THREE.TOUCH.PAN:THREE.TOUCH.ROTATE;
  controls.touches.TWO=THREE.TOUCH.DOLLY_PAN;
  controls.mouseButtons.LEFT=navigationMode==='pan'?THREE.MOUSE.PAN:THREE.MOUSE.ROTATE;
 }
 $$('[data-navigation]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.navigation===navigationMode)));
 $('#gesture-hint').textContent=navigationMode==='pan'
  ?'1 doigt : déplacer · 2 doigts : pincer pour zoomer'
  :'1 doigt : pivoter · 2 doigts : déplacer ou pincer pour zoomer';
}
function bindPointer(){
 const tap=new TapGesture(8),canvas=renderer.domElement;
 canvas.addEventListener('pointerdown',e=>tap.down(e));
 canvas.addEventListener('pointermove',e=>tap.move(e));
 canvas.addEventListener('pointercancel',e=>tap.cancel(e));
 canvas.addEventListener('lostpointercapture',e=>tap.cancel(e));
 window.addEventListener('blur',()=>tap.reset());
 canvas.addEventListener('pointerup',e=>{
  if(!tap.up(e)||!ready)return;
  let r=canvas.getBoundingClientRect();if(!r.width||!r.height)return;
  pointer.set((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1);raycaster.setFromCamera(pointer,camera);
  const hits=raycaster.intersectObjects(visible.map(e=>e.mesh),false);const ePart=hits.length?byId.get(hits[0].object.userData.medatlasId):null;
  if(!ePart)return;if(mode==='explore')selectPart(ePart,false);else if(q&&!q.done&&!q.feedback&&peelMode){hiddenParts.add(ePart.id);refreshQuizView(false)}else if(mode==='find'&&q&&!q.feedback&&!q.done)answer(ePart)
 });
}
function setExpanded(on){
 const viewer=$('.viewer3'),button=$('#expand-view');
 viewer.classList.toggle('expanded',on);
 document.body.classList.toggle('atlas-expanded',on);
 button.setAttribute('aria-pressed',String(on));
 button.textContent=on?'Réduire':'Plein écran';
 if(on)button.focus({preventScroll:true});
 requestAnimationFrame(resize);
}
function renderLists(){
 if(!ready)return;const term=normalize($('#search').value),filtered=eligible().filter(e=>!term||normalize(e.label+' '+e.original+' '+e.family).includes(term));
 $('#list-count').textContent=filtered.length+' résultat(s)'+(hiddenParts.size?' · '+hiddenParts.size+' masqué(s)':'');
 $('#part-list').innerHTML=filtered.length?filtered.map(e=>'<button type="button" class="'+(selected===e?'selected':'')+'" data-part="'+esc(e.id)+'"><span>'+esc(e.label)+'</span>'+(hiddenParts.has(e.id)?'<small>masqué</small>':!e.reviewed?'<small>à vérifier</small>':'<small class="term-reviewed">✓</small>')+'</button>').join(''):'<p class="small">Aucune structure dans cette sélection.</p>';
}
function selectPart(e,fit=true){
 if(!e)return;selected=e;if(hiddenParts.has(e.id))hiddenParts.delete(e.id);if(isolated&&isolated!==e.id)isolated=null;
 updateVisibility(false);highlight();renderLists();updateSelection();if(fit)fitBox(e.box,activeView);
}
function terminologyHtml(e){return '<div class="term-status '+(e.reviewed?'term-ok':'term-pending')+'">'+(e.reviewed?'✓ Nom français recoupé':'Traduction à confirmer · hors quiz')+'</div>'+(e.termSource&&e.reviewed?'<a class="source" href="'+e.termSource+'" target="_blank" rel="noopener">Référence terminologique TAH (FR) ↗</a>':'')+(e.academySource?'<a class="source" href="'+e.academySource+'" target="_blank" rel="noopener">Académie nationale de médecine ↗</a>':'')}
function details(e){return '<span class="badge">'+esc(e.tissueLabel||layerNames[e.layer]||e.layer)+'</span><h2>'+esc(e.label)+'</h2><div class="rawname">'+esc(e.original)+'</div>'+terminologyHtml(e)+'<p>'+esc(e.description)+'</p><div class="row" style="margin-top:11px"><span class="badge neutral">'+esc(regions[e.region])+'</span>'+(e.fma?'<span class="badge neutral">'+esc(e.fma)+'</span>':'')+'</div>'+(e.source?'<a class="source" href="'+e.source+'" target="_blank" rel="noopener">Référence anatomique OpenStax ↗</a>':'')+'<p class="small">Géométrie : '+esc(e.origin||'Écorché')+'. Nom recoupé ≠ maillage validé ; latéralité issue du modèle.</p>'}
function updateSelection(){
 $('#selection').innerHTML=selected?details(selected):'<span class="badge">Exploration</span><h2>Choisis une structure</h2><p>Clique sur le modèle ou utilise la liste pour l’identifier.</p>';
 for(let k of ['#focus','#isolate','#hide'])$(k).disabled=!selected||mode!=='explore';
 $('#isolate').textContent=isolated?'Quitter l’isolation':'Isoler';
}
function resetExplore(){q=null;selected=null;isolated=null;hiddenParts.clear();renderLists();updateSelection();updateVisibility(true)}
function newMode(nextMode){
 if(!ready)return;setExpanded(false);mode=nextMode;$$('[data-mode]').forEach(e=>e.classList.toggle('active',e.dataset.mode===mode));$('.atlas3-layout').classList.toggle('in-quiz',mode!=='explore');
 $('#quiz-panel').classList.toggle('hidden',mode==='explore');
 $('.filter-quiz').classList.toggle('hidden',mode==='explore');$('.filter-explore').classList.toggle('hidden',mode!=='explore');
 selected=null;isolated=null;hiddenParts.clear();peelMode=false;q=null;$('#expanded-prompt').textContent='';renderLists();updateSelection();updateVisibility(true);updateQuizTools();
 if(mode!=='explore')renderQuiz();
}
function quizPool(onlyMistakes=false){
 const level=$('#level').value,arr=eligible().filter(e=>e.quizEligible).filter(e=>!onlyMistakes||stats.mistakes[quizKey(e,level)]||stats.mistakes[quizKey(e,'exact')]||stats.mistakes[quizKey(e,'basic')]);
 const unique=new Map();for(let e of mix(arr)){const k=quizKey(e,level);if(!unique.has(k))unique.set(k,e)}return mix([...unique.values()])
}
function startQuiz(onlyMistakes=false){
 if(!ready)return;setExpanded(false);selected=null;hiddenParts.clear();isolated=null;
 let level=$('#level').value,queue=quizPool(onlyMistakes),len=$('#length').value;queue=len==='all'?queue:queue.slice(0,Number(len));
 if(!queue.length){q=null;renderQuiz(onlyMistakes?'Aucune erreur à revoir dans ces filtres.':'Choisis des os ou des muscles dont le nom français est disponible.');updateVisibility(true);return}
 q={level,queue,index:0,right:0,feedback:null,hint:false,done:false,options:[]};setupQuestion();
}
function current(){return q?.queue[q.index]}
function setupQuestion(){
 let c=current();if(!c)return;
 q.feedback=null;q.hint=false;hiddenParts.clear();isolated=null;peelMode=false;updateQuizTools();
 let choices=entries.filter(e=>e.quizEligible&&e.layer===c.layer&&regionMatches(e,c.region)&&quizKey(e,q.level)!==quizKey(c,q.level));
 const unique=new Map();for(let e of mix(choices))if(!unique.has(quizKey(e,q.level)))unique.set(quizKey(e,q.level),e);
 // If a regional pool has too few alternatives, use the same anatomical layer.
 if(unique.size<3)for(let e of mix(entries.filter(e=>e.quizEligible&&e.layer===c.layer&&quizKey(e,q.level)!==quizKey(c,q.level))))if(!unique.has(quizKey(e,q.level)))unique.set(quizKey(e,q.level),e);
 q.options=mix([c,...Array.from(unique.values()).slice(0,3)]);
 updateVisibility(true,{quizLayer:c.layer,focusRegion:c.region});
 // Identification/typing are visual recognition exercises: zoom in on highlighted part's region.
 if(mode!=='find')fitBox(visibleBounds(visible.filter(e=>regionMatches(e,c.region))),activeView);
 highlight();renderQuiz();
}
function record(c,ok){
 stats.total++;if(ok)stats.right++;
 let k=quizKey(c,q.level);if(ok)delete stats.mistakes[k];else stats.mistakes[k]=(stats.mistakes[k]||0)+1;
 stats.history.push({id:c.id,level:q.level,ok,mode,date:new Date().toISOString()});stats.history=stats.history.slice(-2000);commitStats()
}
function answer(chosen,text=null,skip=false){
 const c=current();if(!c||q.feedback||q.done)return;
 const ok=!skip&&!q.hint&&(text!==null?aliases(c,q.level).includes(normalize(text)):!!chosen&&quizKey(chosen,q.level)===quizKey(c,q.level));
 q.feedback={chosen:chosen?.id||null,text,ok,skip,hint:q.hint};if(ok)q.right++;record(c,ok);peelMode=false;hiddenParts.clear();isolated=null;refreshQuizView(false);updateQuizTools();highlight();renderQuiz();
}
function nextQuestion(){if(!q||!q.feedback)return;q.index++;if(q.index>=q.queue.length){q.done=true;highlight();updateVisibility(true);updateQuizTools();renderQuiz();return}setupQuestion()}
function renderQuiz(message=''){
 const c0=current();
 $('#expanded-prompt').textContent=mode==='find'&&c0&&!q.done?(q.feedback?'Réponse enregistrée · Réduis le modèle pour continuer.':'Localise : '+quizName(c0,q.level)):mode!=='explore'?'Réduis le modèle pour accéder aux réponses.':'';
 let el=$('#quiz-content');
 if(!q){updateQuizTools();el.innerHTML='<span class="badge">Entraînement</span><h2>Prêt à commencer ?</h2><p>'+esc(message||'Sélectionne la région, les systèmes et le niveau, puis démarre une session.')+'</p><p class="small">Les repères généraux regroupent les os d’une même famille. Le niveau individuel distingue notamment la gauche de la droite.</p>';return;}
 if(q.done){el.innerHTML='<span class="badge green">Session terminée</span><h2>'+q.right+' / '+q.queue.length+'</h2><p>'+Math.round(q.right/q.queue.length*100)+' % de réussite</p><div class="bar" style="margin:15px 0"><span style="width:'+(q.right/q.queue.length*100)+'%"></span></div><button class="btn full" data-quiz="restart">Nouvelle session</button><button class="btn secondary full" style="margin-top:8px" data-quiz="mistakes">Revoir mes erreurs</button>';return}
 let c=current(), f=q.feedback;
 let prompt=mode==='find'?'Localise : '+quizName(c,q.level):mode==='identify'?(q.level==='basic'?'À quel ensemble appartient la structure violette ?':'Quelle structure est en violet ?'):(q.level==='basic'?'Saisis le nom de l’ensemble ou du type indiqué.':'Saisis le nom de la structure violette.');
 let body='<div class="quiz-card-meta"><span class="badge">'+(mode==='find'?'Cherche et trouve':mode==='identify'?'Identification':'Légendage')+'</span><small>'+ (q.index+1)+' / '+q.queue.length+'</small></div><div class="bar" style="margin-top:13px"><span style="width:'+q.index/q.queue.length*100+'%"></span></div><h2>'+esc(prompt)+'</h2><p>'+esc(mode==='find'?'Clique sur la zone correspondante du modèle. Tu peux faire pivoter le corps.':mode==='identify'?'Sélectionne la bonne réponse.':'Au niveau individuel, précise le côté si nécessaire.')+'</p>';
 if(mode==='identify')body+='<div class="quiz-answers">'+q.options.map(e=>'<button data-answer="'+esc(e.id)+'" '+(f?'disabled':'')+' class="'+(f?(quizKey(e,q.level)===quizKey(c,q.level)?'ok':f.chosen===e.id?'no':''):'')+'">'+esc(quizName(e,q.level))+'</button>').join('')+'</div>';
 if(mode==='type'&&!f)body+='<form id="answer-form" style="margin-top:13px"><input aria-label="Réponse" placeholder="Nom anatomique…" name="answer" required autocomplete="off"><button type="submit" class="btn full" style="margin-top:8px">Valider</button></form>';
 if(f)body+='<div class="answer-box '+(f.ok?'':'bad')+'"><strong>'+esc(f.ok?'Bonne réponse !':f.hint?'Réponse avec indice : '+quizName(c,q.level):'Réponse attendue : '+quizName(c,q.level))+'</strong><p>'+esc(c.description)+'</p>'+terminologyHtml(c)+(c.source?'<a class="source" target="_blank" rel="noopener" href="'+c.source+'">Source OpenStax</a>':'')+'</div><button class="btn full" data-quiz="next">'+(q.index+1===q.queue.length?'Voir mon résultat':'Question suivante')+'</button>';
 else body+='<div class="row quiz-controls" style="margin-top:13px">'+(mode==='find'?'<button class="btn secondary smallbtn" data-quiz="hint" '+(q.hint?'disabled':'')+'>Indice</button>':'')+'<button class="btn ghost smallbtn" data-quiz="skip">Passer</button></div>'+(q.hint?'<p class="small">Indice affiché : la question ne comptera pas comme réussie.</p>':'');
 body+='<p class="small">Score : '+q.right+' · '+(q.index+(f?1:0))+' réponse(s)</p>';el.innerHTML=body;
}
function refreshQuizView(fit=false){const c=current();if(!q||q.done||!c)return;updateVisibility(fit,{quizLayer:c.layer,focusRegion:c.region});}
function updateQuizTools(){
 const active=mode!=='explore'&&q&&!q.done;
 $('.quiz-view-actions')?.classList.toggle('hidden',!active);
 const peel=$('#quiz-peel'), iso=$('#quiz-isolate');
 if(!peel||!iso)return;
 peel.textContent=peelMode?'Revenir au mode réponse':'Masquer au clic';
 peel.disabled=!active||!!q?.feedback;
 iso.classList.toggle('hidden',mode==='find');iso.disabled=!active||!!q?.feedback;
 iso.textContent=isolated?'Réafficher tout':'Isoler la structure violette';
 $('#quiz-peel-help').textContent=peelMode?'Clique sur les structures qui gênent la vue ; aucun clic ne sera noté.':'';
}
function filtersChanged(){
 if(!ready)return;isolated=null;hiddenParts.clear();selected=null;if(mode!=='explore'){q=null;renderQuiz('Filtres modifiés. Démarre une nouvelle session.')}updateVisibility(true);renderLists();updateSelection();
}
$$('[data-mode]').forEach(el=>el.addEventListener('click',()=>newMode(el.dataset.mode)));$$('.layer').forEach(el=>el.addEventListener('change',filtersChanged));
$('#region').addEventListener('change',filtersChanged);$('#level').addEventListener('change',()=>{if(mode!=='explore'&&ready){q=null;renderQuiz('Niveau modifié. Démarre une nouvelle session.');updateVisibility(true)}});
$('#skeleton-preset').onclick=()=>{$$('.layer').forEach(c=>c.checked=c.value==='bone');filtersChanged()};
$('#muscle-preset').onclick=()=>{$$('.layer').forEach(c=>c.checked=c.value.includes('muscle'));filtersChanged()};
$('#search').addEventListener('input',renderLists);$('#part-list').addEventListener('click',e=>{let t=e.target.closest('[data-part]');if(t)selectPart(byId.get(t.dataset.part),true)});
$$('[data-navigation]').forEach(b=>b.onclick=()=>setNavigationMode(b.dataset.navigation));
$('#expand-view').onclick=()=>setExpanded(!$('.viewer3').classList.contains('expanded'));
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('.viewer3').classList.contains('expanded'))setExpanded(false)});
$$('[data-view]').forEach(b=>b.onclick=()=>{if(ready)cameraView(b.dataset.view)});
$('#zoom-in').onclick=()=>ready&&zoom(.8);$('#zoom-out').onclick=()=>ready&&zoom(1.25);
$('#reset-camera').onclick=$('#recenter').onclick=()=>ready&&visible.length&&fitBox(visibleBounds(),activeView);
$('#focus').onclick=()=>selected&&fitBox(selected.box,activeView);
$('#isolate').onclick=()=>{if(!selected)return;isolated=isolated?null:selected.id;updateVisibility(true);updateSelection()};
$('#hide').onclick=()=>{if(!selected)return;hiddenParts.add(selected.id);isolated=null;selected=null;updateVisibility(false);renderLists();updateSelection()};
$('#restore').onclick=()=>{isolated=null;hiddenParts.clear();updateVisibility(true);renderLists();updateSelection()};
$('#quiz-peel').onclick=()=>{if(!q||q.done||q.feedback)return;peelMode=!peelMode;updateQuizTools()};
$('#quiz-isolate').onclick=()=>{const c=current();if(!q||q.done||q.feedback||!c||mode==='find')return;isolated=isolated?null:c.id;hiddenParts.delete(c.id);refreshQuizView(true);updateQuizTools()};
$('#quiz-restore').onclick=()=>{hiddenParts.clear();isolated=null;peelMode=false;refreshQuizView(true);updateQuizTools()};
$('#start').onclick=()=>startQuiz();$('#retry').onclick=()=>startQuiz(true);
$('#quiz-content').addEventListener('click',e=>{const a=e.target.closest('[data-answer]');if(a){answer(byId.get(a.dataset.answer));return}const t=e.target.closest('[data-quiz]');if(!t)return;switch(t.dataset.quiz){case 'next':nextQuestion();break;case 'restart':startQuiz();break;case 'mistakes':startQuiz(true);break;case 'skip':answer(null,null,true);break;case 'hint':if(q&&!q.feedback){q.hint=true;highlight();renderQuiz()}break}});
$('#quiz-content').addEventListener('submit',e=>{if(e.target.id!=='answer-form')return;e.preventDefault();answer(null,String(new FormData(e.target).get('answer')||''))});
init();
