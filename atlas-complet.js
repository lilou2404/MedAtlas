import * as THREE from './three.module.js';
import {OrbitControls} from './OrbitControls.js';
import {GLTFLoader} from './GLTFLoader.js';
import {MeshoptDecoder} from './meshopt_decoder.module.js';
import {TapGesture} from './atlas3d-gestures.js';
import {SoftwareRenderer} from './atlas3d-software.js';
import {assets} from './anatomy-assets.js';
import {labels,systems,organGroup,organNames,vesselType,regionNames,quizIds,normalize,reference} from './anatomy-labels.js';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const el=(tag,cls,txt)=>{const a=document.createElement(tag);if(cls)a.className=cls;if(txt!==undefined)a.textContent=txt;return a};
const show=(n,on)=>n.classList.toggle('hidden',!on);
const fillSelect=(node,map)=>{node.replaceChildren(...Object.entries(map).map(([v,t])=>{const o=el('option','',t);o.value=v;return o}))};
const getStore=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))||fallback}catch{return fallback}};
const saveStore=(key,val)=>{try{localStorage.setItem(key,JSON.stringify(val))}catch{}};
const profile=getStore('medatlas.v1',{});document.documentElement.dataset.theme=profile.theme==='dark'?'dark':'light';
$('#theme').onclick=()=>{const t=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=t;saveStore('medatlas.v1',{...getStore('medatlas.v1',{}),theme:t});requestRender()};
fillSelect($('#region'),regionNames);fillSelect($('#organ-group'),organNames);
const state={body:'male',region:'all',layers:new Set(['skeletal']),hd:false,vessel:'all',organ:'all',mode:'explore',selected:null,isolation:null,hidden:new Set(),opacity:{},view:'front',reverse:false};
const stats=getStore('medatlas.atlas.v3',{right:0,total:0});
let scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(42,1,.005,30),renderer,controls,software=false,entries=[],bodyBounds=null,loading=0,frame=false,ready=false,quiz=null,quizBusy=false,renderError=false;
const cache=new Map(),pending=new Map(),active=new Map();
const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
const raycaster=new THREE.Raycaster(),pointer=new THREE.Vector2(),tap=new TapGesture(8);
const cutPlane=new THREE.Plane(new THREE.Vector3(0,1,0),0);
const lights=[new THREE.HemisphereLight(0xfffcf4,0x646479,2.1),new THREE.DirectionalLight(0xffffff,2.1),new THREE.DirectionalLight(0xb7c9ff,1.35)];
lights[1].position.set(3,5,4);lights[2].position.set(-3,2,-4);scene.add(...lights);
function message(s){$('#statusline').textContent=s}
function initialRenderer(){
 const light=new URLSearchParams(location.search).get('rendu')==='leger';
 try{if(light)throw Error('rendu demandé');renderer=new THREE.WebGLRenderer({alpha:true,antialias:!matchMedia('(pointer:coarse)').matches,powerPreference:'default',failIfMajorPerformanceCaveat:false});renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.localClippingEnabled=true;renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,matchMedia('(pointer:coarse)').matches?1.35:1.75));}
 catch(e){software=true;renderer=new SoftwareRenderer(THREE);renderer.setPixelRatio(1)}
 renderer.setClearColor(0,0);
 const canvas=renderer.domElement;canvas.setAttribute('aria-label','Modèle anatomique 3D interactif');$('#canvas-host').replaceChildren(canvas);
 controls=new OrbitControls(camera,canvas);controls.enableDamping=false;controls.enablePan=true;controls.screenSpacePanning=true;controls.minDistance=.015;controls.maxDistance=8;controls.rotateSpeed=.75;controls.zoomSpeed=1;controls.addEventListener('change',()=>{updateOrientation();requestRender()});
 canvas.addEventListener('pointerdown',e=>tap.down(e));canvas.addEventListener('pointermove',e=>tap.move(e));canvas.addEventListener('pointercancel',e=>tap.cancel(e));canvas.addEventListener('pointerup',e=>{if(tap.up(e))pick(e)});
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();if(!software)switchRenderer(true)});
 $('#light-mode').textContent=software?'Rendu WebGL':'Rendu allégé';
 $('#opacity').disabled=software;$('#opacity-target').disabled=software;show($('#cut-unavailable'),software);$('#cut-position').disabled=$('#cut-axis').disabled=$('#reverse-cut').disabled=software;
 if(software)$('#opacity-value').textContent='WebGL requis';
}
function switchRenderer(light){const u=new URL(location.href);if(light)u.searchParams.set('rendu','leger');else u.searchParams.delete('rendu');location.href=u.toString()}
function requestRender(){if(!ready||frame||state.mode==='imaging')return;frame=true;requestAnimationFrame(()=>{frame=false;try{renderer.render(scene,camera)}catch(e){if(!renderError){renderError=true;console.error(e);if(!software)switchRenderer(true);else message('Le rendu allégé a été interrompu. Réessaie ou ouvre l’atlas historique.')}}})}
function resize(){if(!renderer)return;const r=$('#stage').getBoundingClientRect();if(!r.width||!r.height)return;renderer.setSize(r.width,r.height,false);camera.aspect=r.width/r.height;camera.updateProjectionMatrix();requestRender()}
function colorFor(layer,id){if(layer==='vascular'){return {artery:'#cb4c53',vein:'#4e80bc',heart:'#af5063',other:'#a178af'}[vesselType(id)]}if(layer==='nervous')return /lobe|cerebellum|amygdala|hippocampus|thalamus|insula|midbrain|pons|medulla|white-matter|basal-ganglia/.test(id)?'#d5ad8f':'#e9b847';
 if(layer==='organs'){return {lungs:'#d38b99',liver:'#a1584c',heart:'#b74d56',kidney:'#9d514d',stomach:'#daa491',colon:'#c3a393','small-intestine':'#d7ad91',pancreas:'#d7b87d',gallbladder:'#72966e','urinary-bladder':'#e2cb8c',spleen:'#aa6485',thymus:'#a692ac',thyroid:'#b37588',trachea:'#c9bac8',bronchi:'#c6b8bf'}[id]||{respiratory:'#c3a8b1',digestive:'#c4a490',urinary:'#c39483',endocrine:'#d5b17b',reproductive:'#c0899e',lymphoid:'#89ac9a'}[organGroup(id)]||'#bd9eb1'}return systems[layer][1]}
function structureLabel(e,side=true){return (labels[e.id]||'Structure non nommée')+(side&&e.side==='l'?' — gauche':side&&e.side==='r'?' — droite':'')}
function keyOf(e){return e.layer+':'+e.id+':'+e.side}
function assetFile(layer){return state.body==='male'&&state.hd&&state.region!=='all'&&assets.detail[layer]?.[state.region]||assets[state.body][layer]}
async function loadAsset(file,layer){
 if(cache.has(file))return cache.get(file);
 if(pending.has(file))return pending.get(file);
 const task=(async()=>{const gltf=await loader.loadAsync('./'+file),group=gltf.scene;group.updateMatrixWorld(true);const parts=[];
 group.traverse(mesh=>{if(!mesh.isMesh||!mesh.geometry?.attributes.position)return;const p=mesh.geometry.attributes.position;if(p.count<3)return;const id=mesh.userData.id||mesh.name.replace(/[._][lr]$/,''),side=mesh.userData.side||'m';const box=new THREE.Box3().setFromObject(mesh);if(box.isEmpty()||!Number.isFinite(box.min.x)||box.getSize(new THREE.Vector3()).length()<.0015)return;
 const color=new THREE.Color(colorFor(layer,id));const mat=new THREE.MeshStandardMaterial({color,roughness:.72,metalness:0,side:THREE.DoubleSide});mesh.material=mat;const e={mesh,id,side,layer,file,box,color};mesh.userData.entry=e;parts.push(e)});
 const entry={group,parts,layer,file};cache.set(file,entry);return entry})();
 pending.set(file,task);try{return await task}finally{pending.delete(file)}
}
function uiLayerControls(){const root=$('#layers');root.replaceChildren();for(const [layer,[name,color]] of Object.entries(systems)){const available=Boolean(assets[state.body][layer]);const node=el('label','layer'+(!available?' unavailable':''));const dot=el('span','dot');dot.style.background=color;const text=el('span','',name);const input=el('input');input.type='checkbox';input.checked=state.layers.has(layer)&&available;input.disabled=!available;input.setAttribute('aria-label',name+(available?'':' indisponible sur ce modèle'));input.onchange=()=>{stopQuiz();if(input.checked)state.layers.add(layer);else state.layers.delete(layer);state.isolation=null;state.selected=null;sync()};node.append(dot,text,input);root.append(node)}
 const names=Object.fromEntries(Object.entries(systems).filter(([k])=>assets[state.body][k]&&k!=='skin').map(([k,v])=>[k,v[0]]));const old=$('#quiz-layer').value;fillSelect($('#quiz-layer'),names);if(old in names)$('#quiz-layer').value=old;
 updateFilters()}
function syncOpacityControl(){const node=$('#opacity-target'),previous=node.value;const names=Object.fromEntries([...state.layers].filter(k=>assets[state.body][k]).map(k=>[k,systems[k][0]]));fillSelect(node,names);if(previous in names)node.value=previous;const current=state.opacity[node.value]??1;$('#opacity').value=String(Math.round(current*100));$('#opacity').disabled=software||!node.value;node.disabled=software||!node.value;$('#opacity-value').textContent=software?'WebGL requis':Math.round(current*100)+' %'}
function updateFilters(){syncOpacityControl();show($('#vascular-filter'),state.layers.has('vascular'));show($('#organ-filter'),state.layers.has('organs'));$('#hd').disabled=state.body!=='male'||state.region==='all';$('#hd').checked=state.hd;$('#detail-note').textContent=state.body==='female'?'Détail régional réservé au modèle masculin.':state.hd&&state.region!=='all'?'Nerfs et vaisseaux : le fichier détaillé de cette région remplace la couche corps entier.':'Choisis une région pour utiliser les maillages détaillés disponibles.'}
async function sync(fit=false){
 const token=++loading;
 updateFilters();show($('#loading'),true);$('#loading').replaceChildren(el('div','spinner'),el('strong','','Chargement des systèmes…'),el('small','','Modèles stockés dans MedAtlas.'));
 $('#start-quiz').disabled=true;
 try{
  // Use skeletal bounds even if hidden, so all layers preserve the same coordinate system.
  const skeleton=await loadAsset(assets[state.body].skeletal,'skeletal');
  if(token!==loading)return;
  const framing=state.body==='female'?await loadAsset(assets.female.skin,'skin'):skeleton;if(token!==loading)return;bodyBounds=new THREE.Box3().setFromObject(framing.group);
  const wants=[...state.layers].filter(k=>assetFile(k));
  const results=await Promise.allSettled(wants.map(k=>loadAsset(assetFile(k),k)));
  if(token!==loading)return;
  for(const a of active.values())scene.remove(a.group);active.clear();entries=[];
  const failures=[];
  for(let i=0;i<results.length;i++){const r=results[i];if(r.status==='fulfilled'){const a=r.value;scene.add(a.group);active.set(wants[i],a);entries.push(...a.parts)}else{failures.push(systems[wants[i]][0]);console.error(r.reason)}}
  // A stale selection references a detached mesh; clear it.
  if(state.selected&&!entries.includes(state.selected))state.selected=null;
  if(state.isolation&&!entries.some(e=>keyOf(e)===state.isolation))state.isolation=null;
  show($('#loading'),false);$('#start-quiz').disabled=false;
  updateVisibility();if(fit)focusRegion();else requestRender();refreshList();
  const status=failures.length?'Échec de chargement : '+failures.join(', ')+'. Vérifie que tous les fichiers GLB sont présents à la racine.':software?'Rendu logiciel · résolution réduite · ':'Rendu 3D · ';
  message(status+(!failures.length?entries.length+' maillages chargés':''));
  if(!entries.length&&!failures.length)message('Active un système pour explorer ses structures.');
  return !failures.length;
 }catch(e){if(token!==loading)return false;console.error(e);$('#loading').replaceChildren(el('strong','','Le modèle n’a pas pu être chargé'),el('p','','Vérifie que les fichiers GLB sont présents à la racine sur GitHub.'),el('a','','Atlas historique'));$('#loading a').href='atlas3d.html';$('#start-quiz').disabled=true;message('Modèle indisponible.');return false}
}
function validByFilter(e){if(!state.layers.has(e.layer)||state.hidden.has(keyOf(e)))return false;if(state.mode==='quiz'&&quiz?.kind==='identify'&&quiz.target&&!quiz.context&&e.id!==quiz.target.id)return false;if(state.isolation&&keyOf(e)!==state.isolation)return false;if(e.layer==='vascular'&&state.vessel!=='all'&&vesselType(e.id)!==state.vessel)return false;if(e.layer==='organs'&&state.organ!=='all'&&organGroup(e.id)!==state.organ)return false;return true}
function currentCut(){if(!bodyBounds||software||state.mode!=='cut')return null;const axis=$('#cut-axis').value,p=Number($('#cut-position').value)/100,min=bodyBounds.min[axis],max=bodyBounds.max[axis],x=min+(max-min)*p;const sign=state.reverse?-1:1;cutPlane.normal.set(axis==='x'?sign:0,axis==='y'?sign:0,axis==='z'?sign:0);cutPlane.constant=-sign*x;return cutPlane}
function updateVisibility(){const plane=currentCut();for(const e of entries){const visible=validByFilter(e),m=e.mesh.material;e.mesh.visible=visible;const highlight=(state.selected===e)||(quiz?.answered&&quiz.target.id===e.id&&quiz.target.layer===e.layer)||(quiz&&quiz.kind==='identify'&&quiz.target===e&&!quiz.answered);m.color.copy(highlight?new THREE.Color('#a78aff'):e.color);m.emissive.set(highlight?'#584290':'#000000');m.emissiveIntensity=highlight?.24:0;const opacity=!software&&state.mode==='quiz'&&quiz?.kind==='identify'&&quiz.context&&e.id!==quiz.target?.id?0.18:(!software?(state.opacity[e.layer]??1):1);if(m.opacity!==opacity){m.opacity=opacity;m.transparent=opacity<1;m.depthWrite=opacity>=1;m.needsUpdate=true}const planes=plane?[plane]:[];if(m.clippingPlanes?.length!==planes.length){m.clippingPlanes=planes;m.needsUpdate=true}else if(plane)m.clippingPlanes=planes}
 requestRender();updateSelected()}
function refreshList(){if(state.mode==='quiz')return;const matches=entries.filter(e=>validByFilter(e)&&normalize(structureLabel(e)+' '+e.id).includes(normalize($('#search').value))).sort((a,b)=>structureLabel(a).localeCompare(structureLabel(b),'fr'));$('#count').textContent=matches.length+' / '+entries.length;const root=$('#structure-list');root.replaceChildren();for(const e of matches){const b=el('button','structure-item'+(state.selected===e?' active':''));const dot=el('span');dot.style.background=colorFor(e.layer,e.id);const txt=el('span','',structureLabel(e));const small=el('small','',systems[e.layer][0]);txt.append(small);b.append(dot,txt);b.onclick=()=>{select(e);fitBox(e.box,2.8)};root.append(b)}if(!matches.length)root.append(el('p','note','Aucune structure correspondante.'))}
function updateSelected(){const e=state.selected;
 const pane=$('#selected');pane.replaceChildren(el('span','kicker','Sélection'),el('h3','',e?structureLabel(e):'Touche une structure'),el('p','note',e?systems[e.layer][0]+(e.side==='m'?' · structure médiane, unique ou groupée':''):'Son nom anatomique apparaîtra ici.'));
 if(e){const a=el('a','','Référence anatomique ULiège');a.href=reference;a.target='_blank';a.rel='noopener';pane.append(a)}
 for(const s of ['#focus-selected','#isolate','#hide'])$(s).disabled=!e;$('#isolate').textContent=state.isolation?'Annuler isolement':'Isoler';
 const q=state.mode==='quiz'?quiz:null;show($('#selection-label'),Boolean(q?.target)||(Boolean(e)&&state.mode!=='quiz'));$('#selection-label').textContent=q?.target?(q.answered?'Réponse : '+structureLabel(q.target,false):q.kind==='find'?'Trouve : '+structureLabel(q.target,false):'Identifie la structure violette'):e?structureLabel(e):'';show($('#viewer-quiz-nav'),Boolean(q?.answered));$('#viewer-next').textContent=q&&q.index+1===q.queue.length?'Voir le résultat':'Question suivante';
}
function select(e){state.selected=e;updateVisibility();refreshList()}
function pick(ev){if(!ready||state.mode==='imaging')return;const rect=renderer.domElement.getBoundingClientRect();pointer.set((ev.clientX-rect.left)/rect.width*2-1,-(ev.clientY-rect.top)/rect.height*2+1);scene.updateMatrixWorld(true);camera.updateMatrixWorld(true);raycaster.setFromCamera(pointer,camera);const plane=currentCut();const hit=raycaster.intersectObjects(entries.filter(e=>e.mesh.visible).map(e=>e.mesh),false).find(h=>!plane||plane.distanceToPoint(h.point)>=0);if(!hit)return;const e=hit.object.userData.entry;if(!e)return;if(state.mode==='quiz'){if(quiz&&!quiz.answered&&quiz.kind==='find')answer(e.id===quiz.target.id&&e.layer===quiz.target.layer,e);return}select(e)}
function direction(view){return {front:new THREE.Vector3(0,0,1),back:new THREE.Vector3(0,0,-1),left:new THREE.Vector3(1,0,0),right:new THREE.Vector3(-1,0,0)}[view]||new THREE.Vector3(0,0,1)}
function fitBox(box,padding=1.18,keepDirection=true){
 if(!box||box.isEmpty())return;const center=box.getCenter(new THREE.Vector3()),size=box.getSize(new THREE.Vector3());const dir=keepDirection?camera.position.clone().sub(controls.target).normalize():direction(state.view);if(dir.lengthSq()<.5)dir.copy(direction(state.view));const right=new THREE.Vector3().crossVectors(new THREE.Vector3(0,1,0),dir);if(right.lengthSq()<.0001)right.set(1,0,0);else right.normalize();const up=new THREE.Vector3().crossVectors(dir,right).normalize();const extent=v=>Math.abs(v.x)*size.x/2+Math.abs(v.y)*size.y/2+Math.abs(v.z)*size.z/2;const tan=Math.tan(THREE.MathUtils.degToRad(camera.fov)/2);const distance=Math.max(.035,Math.max(extent(up)/tan,extent(right)/(tan*Math.max(.2,camera.aspect)))*padding+extent(dir));controls.target.copy(center);camera.position.copy(center).addScaledVector(dir,distance);camera.near=Math.max(.001,distance/1000);camera.far=30;camera.updateProjectionMatrix();controls.update();requestRender();
}
function fitRegionBox(){if(!bodyBounds)return null;
 if(state.region==='all')return bodyBounds.clone();
 if(state.hd&&state.body==='male'&&(active.has('nervous')||active.has('vascular'))){const b=new THREE.Box3();for(const l of ['nervous','vascular'])if(active.has(l)&&assets.detail[l]?.[state.region]===active.get(l).file)for(const e of active.get(l).parts)b.union(e.box);if(!b.isEmpty())return b}
 const b=bodyBounds.clone(),min=b.min.clone(),max=b.max.clone(),h=max.y-min.y,c=(min.x+max.x)/2,w=max.x-min.x;
 const heights={head:[.85,1],neck:[.78,.9],thorax:[.57,.82],abdomen:[.46,.65],pelvis:[.39,.55],back:[.43,.86],'upper-limb':[.41,.84],'lower-limb':[0,.47]};const [lo,hi]=heights[state.region]||[0,1];b.min.y=min.y+h*lo;b.max.y=min.y+h*hi;if(state.region!=='upper-limb'){b.min.x=c-w*(state.region==='head'?.18:.30);b.max.x=c+w*(state.region==='head'?.18:.30)}return b;
}
function focusRegion(){fitBox(fitRegionBox(),1.1,false)}
function updateOrientation(){if(!controls)return;const d=camera.position.clone().sub(controls.target).normalize();if(d.lengthSq()<.5)return;const names={front:'Vue antérieure',back:'Vue postérieure',left:'Vue latérale gauche',right:'Vue latérale droite'},ab={front:'A',back:'P',left:'G',right:'D'};const match=Object.keys(names).find(v=>d.dot(direction(v))>.998);$('#view-label').textContent=match?names[match]:'Vue libre';$('#orientation').textContent=match?ab[match]:'3D';$$('[data-view]').forEach(x=>x.classList.toggle('active',x.dataset.view===match))}
function setView(view){state.view=view;$$('[data-view]').forEach(x=>x.classList.toggle('active',x.dataset.view===view));$('#view-label').textContent={front:'Vue antérieure',back:'Vue postérieure',left:'Vue latérale gauche',right:'Vue latérale droite'}[view];$('#orientation').textContent={front:'A',back:'P',left:'G',right:'D'}[view];const dist=camera.position.distanceTo(controls.target)||2;camera.position.copy(controls.target).addScaledVector(direction(view),dist);camera.up.set(0,1,0);controls.update();requestRender()}
function zoom(f){const d=camera.position.clone().sub(controls.target);const n=THREE.MathUtils.clamp(d.length()*f,.015,8);camera.position.copy(controls.target).addScaledVector(d.normalize(),n);controls.update();requestRender()}
function stopQuiz(){if(!quiz&&!quizBusy)return;quiz=null;quizBusy=false;$('#quiz-question').textContent='Choisis un système';$('#quiz-hint').textContent='Lance un nouvel exercice.';$('#quiz-options').replaceChildren();$('#quiz-feedback').textContent='';show($('#quiz-next'),false);show($('#quiz-reveal'),false);show($('#quiz-context'),false);$('#quiz-score').textContent='0 / 0';$('#quiz-progress').textContent='10 questions'}
function mode(name){if(!['explore','quiz','cut','imaging'].includes(name))return;if(state.mode==='quiz'&&name!=='quiz')stopQuiz();state.mode=name;state.selected=null;state.isolation=null;$$('.tabs [data-mode]').forEach(b=>b.classList.toggle('active',b.dataset.mode===name));$('#workspace').classList.toggle('imaging-mode',name==='imaging');$('#workspace').classList.toggle('quiz-mode',name==='quiz');show($('#imaging-panel'),name==='imaging');show($('#quiz-panel'),name==='quiz');show($('#explore-panel'),name!=='quiz');show($('#cut-panel'),name==='cut');updateVisibility();refreshList();requestAnimationFrame(resize);displayStats()}
function shuffle(a){let b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
function displayStats(){$('#quiz-total').textContent='Sur cet appareil : '+(stats.right||0)+' / '+(stats.total||0)+' réponses justes.'}
async function startQuiz(){
 if(quizBusy)return;stopQuiz();quizBusy=true;
 const layer=$('#quiz-layer').value,kind=$('#quiz-kind').value;
 state.layers=new Set([layer]);state.opacity={};state.hd=false;state.hidden.clear();state.isolation=null;state.selected=null;state.vessel=state.organ='all';$('#vessels').value=$('#organ-group').value='all';state.region='all';$('#region').value='all';$('#stage-title').textContent='Corps entier';uiLayerControls();const ok=await sync(true);if(!ok||state.mode!=='quiz'||!quizBusy){quizBusy=false;return}
 // One entry per model ID, ignoring laterality. Never ask about unlabeled groups.
 const choices=Array.from(new Map(entries.filter(e=>quizIds.has(e.id)&&labels[e.id]).map(e=>[e.id,e])).values());
 if(choices.length< (kind==='identify'?4:2)){$('#quiz-question').textContent='Pas assez de structures sur ce modèle pour cet exercice.';quizBusy=false;return}
 quiz={kind,choices,queue:shuffle(choices).slice(0,10),index:0,right:0,total:0,answered:false,target:null};quizBusy=false;nextQuestion();
}
function nextQuestion(){
 if(!quiz)return;if(quiz.index>=quiz.queue.length){$('#quiz-question').textContent='Entraînement terminé !';$('#quiz-hint').textContent=quiz.right+' réponses justes sur '+quiz.total+'.';$('#quiz-options').replaceChildren();$('#quiz-feedback').textContent='';show($('#quiz-next'),false);show($('#quiz-reveal'),false);show($('#quiz-context'),false);quiz=null;state.selected=null;updateVisibility();return}
 quiz.target=quiz.queue[quiz.index];quiz.answered=false;quiz.context=false;state.selected=null;$('#quiz-score').textContent=quiz.right+' / '+quiz.total;$('#quiz-progress').textContent='Question '+(quiz.index+1)+' / '+quiz.queue.length;$('#quiz-feedback').textContent='';$('#quiz-feedback').className='';$('#quiz-options').replaceChildren();show($('#quiz-next'),false);show($('#quiz-reveal'),true);show($('#quiz-context'),quiz.kind==='identify');$('#quiz-context').textContent='Afficher le contexte';
 if(quiz.kind==='find'){$('#quiz-question').textContent='Trouve : '+structureLabel(quiz.target,false);$('#quiz-hint').textContent='Touche la structure sur le modèle. Les deux côtés sont acceptés si elle est paire.';fitBox(quiz.target.box,5.2,false)}
 else{$('#quiz-question').textContent='Quelle est la structure violette ?';$('#quiz-hint').textContent='Observe la structure surlignée, puis choisis son nom.';fitBox(quiz.target.box,3.8,false);const options=shuffle([quiz.target,...shuffle(quiz.choices.filter(e=>e.id!==quiz.target.id)).slice(0,3)]);for(const opt of options){const b=el('button','button',structureLabel(opt,false));b.onclick=()=>answer(opt.id===quiz.target.id,opt);$('#quiz-options').append(b)}}
 updateVisibility();
}
function answer(correct,chosen,skip=false){if(!quiz||quiz.answered)return;quiz.answered=true;quiz.total++;if(correct)quiz.right++;stats.total=(stats.total||0)+1;stats.right=(stats.right||0)+(correct?1:0);saveStore('medatlas.atlas.v3',stats);displayStats();$('#quiz-score').textContent=quiz.right+' / '+quiz.total;const feedback=$('#quiz-feedback');feedback.className=correct?'correct':'wrong';feedback.textContent=correct?'Bien joué ! '+structureLabel(quiz.target,false):skip?'Réponse : '+structureLabel(quiz.target,false):'Tu as choisi : '+structureLabel(chosen,false)+'. Réponse : '+structureLabel(quiz.target,false);$$('#quiz-options button').forEach(b=>b.disabled=true);show($('#quiz-reveal'),false);show($('#quiz-next'),true);$('#quiz-next').textContent=quiz.index+1===quiz.queue.length?'Voir le résultat':'Question suivante';state.selected=null;updateVisibility();fitBox(quiz.target.box,3.4,false)}
$('#body').onchange=()=>{stopQuiz();state.body=$('#body').value;state.layers=new Set(['skeletal']);state.opacity={};state.hidden.clear();state.selected=null;state.isolation=null;state.hd=false;state.region='all';$('#region').value='all';$('#stage-title').textContent='Corps entier';state.vessel=state.organ='all';$('#vessels').value=$('#organ-group').value='all';uiLayerControls();sync(true)};
$('#region').onchange=()=>{stopQuiz();state.region=$('#region').value;$('#stage-title').textContent=regionNames[state.region];if(state.region==='all')state.hd=false;state.selected=null;state.isolation=null;sync(true)};
$('#hd').onchange=()=>{stopQuiz();state.hd=$('#hd').checked;state.selected=null;state.isolation=null;sync(true)};
$('#vessels').onchange=()=>{stopQuiz();state.vessel=$('#vessels').value;state.selected=null;state.isolation=null;updateVisibility();refreshList()};
$('#organ-group').onchange=()=>{stopQuiz();state.organ=$('#organ-group').value;state.selected=null;state.isolation=null;updateVisibility();refreshList()};
$('#opacity-target').onchange=()=>{const v=state.opacity[$('#opacity-target').value]??1;$('#opacity').value=String(Math.round(v*100));$('#opacity-value').textContent=$('#opacity').value+' %'};$('#opacity').oninput=()=>{state.opacity[$('#opacity-target').value]=Number($('#opacity').value)/100;$('#opacity-value').textContent=$('#opacity').value+' %';updateVisibility()};
$('#only-bones').onclick=()=>{stopQuiz();state.layers=new Set(['skeletal']);state.isolation=null;state.hidden.clear();state.selected=null;uiLayerControls();sync(true)};
$('#clear-hidden').onclick=()=>{state.hidden.clear();state.isolation=null;updateVisibility();refreshList()};
$('#search').oninput=refreshList;$('#focus-selected').onclick=()=>{if(state.selected)fitBox(state.selected.box,2.5)};$('#isolate').onclick=()=>{if(state.selected){state.isolation=state.isolation?null:keyOf(state.selected);updateVisibility();refreshList()}};$('#hide').onclick=()=>{if(state.selected){state.hidden.add(keyOf(state.selected));state.selected=null;state.isolation=null;updateVisibility();refreshList()}};
$$('[data-view]').forEach(b=>b.onclick=()=>setView(b.dataset.view));$('#reset-camera').onclick=focusRegion;$('#zoom-in').onclick=()=>zoom(.75);$('#zoom-out').onclick=()=>zoom(1.33);$('#light-mode').onclick=()=>switchRenderer(!software);
$('#fullscreen').onclick=()=>{document.querySelector('.viewer').classList.toggle('expanded');requestAnimationFrame(resize)};document.addEventListener('keydown',e=>{if(e.key==='Escape'){document.querySelector('.viewer').classList.remove('expanded');resize()}});
$$('[data-mode]').forEach(b=>b.onclick=()=>mode(b.dataset.mode));$('#cut-axis').onchange=()=>updateVisibility();$('#cut-position').oninput=()=>{$('#cut-value').textContent=$('#cut-position').value+' %';updateVisibility()};$('#reverse-cut').onclick=()=>{state.reverse=!state.reverse;updateVisibility()};$('#start-quiz').onclick=startQuiz;$('#quiz-next').onclick=()=>{if(quiz){quiz.index++;nextQuestion()}};$('#viewer-next').onclick=()=>$('#quiz-next').onclick();$('#quiz-reveal').onclick=()=>answer(false,null,true);$('#quiz-context').onclick=()=>{if(!quiz||quiz.kind!=='identify')return;quiz.context=!quiz.context;$('#quiz-context').textContent=quiz.context?'Isoler la structure':'Afficher le contexte';updateVisibility()};
const images=[
 ['scanner-axial.png','Scanner du cerveau','axial','TDM sans injection · coupe de 4 mm','Mikael Häggström, M.D. · CC0','https://commons.wikimedia.org/wiki/File:CT_of_a_normal_brain,_axial_30.png'],
 ['scanner-sagittal.png','Scanner du cerveau','sagittal','TDM sans injection · coupe de 4 mm','Mikael Häggström, M.D. · CC0','https://commons.wikimedia.org/wiki/File:CT_of_a_normal_brain,_sagittal_22.png'],
 ['irm-axial.png','IRM du cerveau','axial','IRM pondérée T2','Sean Novak · CC BY-SA 4.0','https://commons.wikimedia.org/wiki/File:Brain-T2-axial.png'],
 ['scanner-coronal.png','Scanner du cerveau','coronal','TDM sans injection · coupe de 4 mm','Mikael Häggström, M.D. · CC0','https://commons.wikimedia.org/wiki/File:CT_of_a_normal_brain,_coronal_20.png'],
 ['scanner-thorax.jpg','Scanner du thorax','axial','Fenêtre pulmonaire','Ptrump16 · CC BY-SA 4.0','https://commons.wikimedia.org/wiki/File:CT-Thorax-5.0-B70f-Lungs.jpg'],
 ['scanner-abdomen.png','Scanner abdomino-pelvien','axial','TDM avec contraste · coupe de 3 mm','Mikael Häggström, M.D. · CC0','https://commons.wikimedia.org/wiki/File:CT_of_a_normal_abdomen_and_pelvis,_axial_plane_202.png'],
 ['irm-genou.jpg','IRM du genou','sagittal','IRM T1 TSE','Ptrump16 · CC BY-SA 4.0','https://commons.wikimedia.org/wiki/File:Knee_MRI_T1_TSE_Sagittal.jpg']
];
function renderImages(training=false){const parent=$('#image-cards');parent.replaceChildren();for(const [file,title,plan,type,credit,url] of (training?shuffle(images):images)){const card=el('article','image-card');const img=el('img');img.src='./imagerie-'+file;img.alt=training?title:title+' : plan '+plan;img.loading='lazy';const sec=el('section');sec.append(el('h2','',title+(training?'':' · '+plan)),el('p','',type));if(training){const q=el('p','','Quel est le plan de coupe ?');const opt=el('div','quiz-options');const feedback=el('p');for(const s of ['axial','sagittal','coronal']){const b=el('button','button',s[0].toUpperCase()+s.slice(1));b.onclick=()=>{feedback.textContent=s===plan?'Correct !':'Réponse : '+plan+'.';feedback.className=s===plan?'correct':'wrong';for(const btn of opt.children)btn.disabled=true};opt.append(b)}sec.append(q,opt,feedback)}const a=el('a','note',credit+' · image originale');a.href=url;a.target='_blank';a.rel='noopener';sec.append(a);card.append(img,sec);parent.append(card)}}
const slices=['02','06','10','14','18','22','26','30','34','38'];function showSlice(i){i=Math.max(0,Math.min(slices.length-1,Number(i)||0));$('#series-slider').value=String(i);$('#series-img').src='./imagerie-serie-cerveau-'+slices[i]+'.png';$('#series-img').alt='Scanner cérébral en coupe axiale, image '+(i+1)+' sur '+slices.length;$('#series-index').textContent=(i+1)+' / '+slices.length;$('#prev-slice').disabled=i===0;$('#next-slice').disabled=i===slices.length-1}
$('#series-slider').oninput=()=>showSlice($('#series-slider').value);$('#prev-slice').onclick=()=>showSlice(Number($('#series-slider').value)-1);$('#next-slice').onclick=()=>showSlice(Number($('#series-slider').value)+1);showSlice(0);
const imgButton=el('button','button','Quiz : reconnaître les plans');let imgTrain=false;imgButton.onclick=()=>{imgTrain=!imgTrain;imgButton.textContent=imgTrain?'Afficher les légendes':'Quiz : reconnaître les plans';renderImages(imgTrain)};$('.imaging-title').append(imgButton);renderImages();
async function main(){
 initialRenderer();ready=true;new ResizeObserver(resize).observe($('#stage'));uiLayerControls();resize();displayStats();await sync(true);
 if(location.hash==='#find'||location.hash==='#quiz')mode('quiz');else if(location.hash==='#imaging')mode('imaging');
 if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{});
}
main().catch(e=>{console.error(e);$('#loading').replaceChildren(el('strong','','Atlas indisponible'),el('p','','Essaie le rendu allégé ou l’atlas historique.'));const a=el('a','','Atlas historique');a.href='atlas3d.html';$('#loading').append(a)});
