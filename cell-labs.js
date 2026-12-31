/* MedAtlas — schémas fonctionnels originaux et expériences qualitatives. */
(() => {
  const store = {};
  const defaults={structure:()=>({part:0,mode:'observe',found:[],message:''}),diffusion:()=>({initial:20,left:20,right:4,running:false,step:0}),channel:()=>({vm:-70,open:true}),osmosis:()=>({medium:'iso'}),pump:()=>({step:0,running:false,cycles:0,energy:true}),coupled:()=>({gradient:true}),vesicle:()=>({mode:'endo',step:0,running:false}),junction:()=>({part:0,mode:'observe',found:[],message:''})};
  const get=k=>store[k]||(store[k]=defaults[k]());
  const host=k=>document.querySelector('[data-cell-lab="'+k+'"]');
  const parts=[
    ['Phospholipide','Tête polaire et deux queues hydrophobes. Les queues s’orientent vers l’intérieur de la bicouche.',74,135],
    ['Cholestérol','Intercalé entre les queues lipidiques ; il module fluidité et perméabilité.',148,177],
    ['Canal','Protéine transmembranaire avec une voie hydrophile sélective.',227,172],
    ['Glycoprotéine','Protéine portant une chaîne de sucres qui fait saillie dans le milieu extracellulaire.',348,84],
    ['Glycolipide','Lipide portant une chaîne glucidique externe.',438,88],
    ['Protéine périphérique','Associée à la face cytosolique sans traverser la bicouche.',353,237],
    ['Cytosquelette','Réseau interne pouvant ancrer les protéines membranaires.',130,278]
  ];
  const jp=[
    ['Jonction serrée','Les claudines réduisent la perméabilité paracellulaire et participent à la polarité.',260,71],
    ['Jonction adhérente','Les cadhérines et leurs adaptateurs relient les réseaux d’actine des deux cellules.',260,128],
    ['Desmosome','Les cadhérines desmosomales transmettent la tension aux filaments intermédiaires.',260,187],
    ['Jonction communicante','Deux connexons s’alignent, permettant le passage sélectif de petits solutés.',260,241],
    ['Hémidesmosome','Les intégrines ancrent les filaments intermédiaires à la lame basale.',145,294],
    ['Lame basale','Matrice spécialisée riche notamment en laminines et collagène IV.',328,327]
  ];
  let svgId=0;
  const svg=(content,h=280,label='Schéma pédagogique')=>('<svg class="cell-svg" viewBox="0 0 520 '+h+'" role="img" aria-label="'+label+'" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="cell-lipid" x2="0" y2="1"><stop stop-color="#f8dca6"/><stop offset="1" stop-color="#e6ab67"/></linearGradient><marker id="cell-arrow" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="#5d5a91"/></marker></defs>'+content+'</svg>').replaceAll('cell-arrow','cell-arrow-'+(++svgId)).replaceAll('cell-lipid','cell-lipid-'+svgId);
  const label=(x,y,t,cls='')=>'<text x="'+x+'" y="'+y+'" class="cell-text '+cls+'" text-anchor="middle">'+t+'</text>';
  const arrow=(x1,y1,x2,y2,color='#5d5a91')=>'<path d="M'+x1+' '+y1+'L'+x2+' '+y2+'" stroke="'+color+'" stroke-width="3" stroke-linecap="round" fill="none" marker-end="url(#cell-arrow)"/>';
  const lipid=(x,y,flip=false)=>'<g transform="translate('+x+' '+y+')'+(flip?' rotate(180)':'')+'"><path d="M-3 5L-5 24l4 15M3 5L5 23l-2 16" stroke="#b88b61" stroke-width="3" fill="none" stroke-linecap="round"/><circle r="7" fill="#eabf89" stroke="#9e724e" stroke-width="1"/></g>';
  const band=(y=125,gaps=[])=>Array.from({length:31},(_,i)=>18+i*16).filter(x=>!gaps.some(([a,b])=>x>a&&x<b)).map(x=>lipid(x,y)+lipid(x,y+78,true)).join('');
  const button=(action,t,on=false,disabled=false)=>'<button type="button" class="cell-control '+(on?'active':'')+'" data-cell-action="'+action+'" '+(disabled?'disabled':'')+'>'+t+'</button>';
  const note=(title,t)=>'<div class="cell-note" role="status"><strong>'+title+'</strong><p>'+t+'</p></div>';
  const frame=(title,desc,body)=>'<div class="cell-head"><div><h3>'+title+'</h3><p>'+desc+'</p></div><span class="cell-type">Interactif</span></div>'+body+'<p class="cell-caption">Modèle pédagogique simplifié · non à l’échelle.</p>';
  const pin=(i,p,state)=>'<g data-cell-action="pick:'+i+'" class="cell-pin '+(state.mode==='observe'&&state.part===i?'chosen':'')+'" role="button" tabindex="0" aria-label="'+(state.mode==='observe'?p[0]:'Repère '+(i+1))+'"><circle cx="'+p[2]+'" cy="'+p[3]+'" r="20" fill="transparent"/><circle cx="'+p[2]+'" cy="'+p[3]+'" r="13"/><text x="'+p[2]+'" y="'+(p[3]+5)+'" text-anchor="middle">'+(state.found.includes(i)?'✓':i+1)+'</text></g>';
  function mapControls(k,ls,s){
    const target=ls.findIndex((_,i)=>!s.found.includes(i));
    const sub=s.mode==='write'?(target===-1?note('Bravo, '+ls.length+' / '+ls.length,'Tous les repères ont été nommés.')+button('reset','Recommencer'):'<form class="cell-write"><label for="cell-answer-'+k+'">Nomme le repère '+(target+1)+'</label><input id="cell-answer-'+k+'" type="text" autocomplete="off" autocapitalize="none" required placeholder="Écris le nom de la structure"><button type="submit" class="cell-control active">Vérifier</button></form><p role="status">'+(s.message||'')+'</p><details><summary>Indice</summary><p>'+ls[target][1]+'</p></details>') : s.mode==='observe'?'<div class="cell-pick-grid">'+ls.map((v,i)=>button('pick:'+i,(i+1)+'. '+v[0],s.part===i)).join('')+'</div>'+note(ls[s.part][0],ls[s.part][1])
      :target===-1?note('Bravo, '+ls.length+' / '+ls.length,'Tous les repères ont été retrouvés.')+button('reset','Recommencer')
      :'<div class="cell-challenge"><b>'+s.found.length+' / '+ls.length+' · Trouve : '+ls[target][0]+'</b><p>'+ls[target][1]+'</p><div class="cell-controls">'+ls.map((v,i)=>button('pick:'+i,'Repère '+(i+1),false,s.found.includes(i))).join('')+'</div><p role="status">'+(s.message||'Sélectionne le repère sur le schéma.')+'</p></div>';
    return '<div class="cell-controls">'+button('mode:observe','Observer',s.mode==='observe')+button('mode:test','Cherche et trouve',s.mode==='test')+button('mode:write','Schéma muet',s.mode==='write')+'</div>'+sub;
  }
  function structure(s){
    const diagram=svg(label(260,30,'Milieu extracellulaire')+label(260,312,'Cytosol')+
     '<rect x="8" y="130" width="504" height="80" rx="8" fill="#f2d5a0" opacity=".23"/>'+band(132,[[200,256],[317,373]])+
     '<path d="M130 153l9 -12 12 4 5 13 -8 12 -14 -3zM145 174l10 -12 12 6 -1 13 -12 7z" fill="#cf8d51" stroke="#a2673f" stroke-width="2"/>'+
     '<path d="M204 121Q195 151 206 174T203 214L220 214Q227 184 218 164T222 121Z M251 121Q260 151 249 174T252 214L235 214Q228 184 237 164T233 121Z" fill="#74a7c7" stroke="#3a7698" stroke-width="2"/>'+
     '<rect x="321" y="116" width="53" height="112" rx="24" fill="#a88cda" stroke="#6b52a7" stroke-width="2"/>'+
     '<path d="M346 116V91L329 75M346 91l20 -19M438 132v-24l-14 -14m14 14 19 -15" fill="none" stroke="#459e88" stroke-width="4" stroke-linecap="round"/>'+
     [[329,75],[366,72],[346,91],[424,94],[457,93]].map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="7" fill="#8bd3b9" stroke="#398c75"/>').join('')+
     '<ellipse cx="349" cy="230" rx="42" ry="15" fill="#c4a0da" stroke="#8c68ad" stroke-width="2"/><path d="M49 264Q110 297 178 262T310 264T473 259M59 285Q136 253 213 282T392 275" stroke="#5d9bb4" stroke-width="5" fill="none" stroke-linecap="round"/>'+parts.map((p,i)=>pin(i,p,s)).join(''),334,'Bicouche lipidique : sept repères à identifier');
    return frame('Explorer la bicouche','Identifie les composants et leur fonction.',diagram+mapControls('structure',parts,s));
  }
  const dot=(x,y,r=6,color='#9177cc',txt='')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+color+'" stroke="#514866" stroke-width=".7"/>'+(txt?label(x,y+4,txt,'cell-ion'):'');
  function cloud(n,side,phase=0){return Array.from({length:n},(_,i)=>dot((side==='l'?36:304)+(i%5)*41+Math.sin(i*1.7+phase)*5,64+Math.floor(i/5)*33+Math.cos(i+phase)*4,7,'#aa8edc')).join('')}
  function diffusion(s){
    const diff=s.left-s.right;
    const final=diff===0;
    const dia=svg('<rect x="12" y="40" width="245" height="172" rx="15" class="cell-water"/><rect x="263" y="40" width="245" height="172" rx="15" class="cell-water"/><rect x="254" y="37" width="12" height="177" rx="6" fill="#d9ba84"/>'+label(130,26,'Compartiment A')+label(390,26,'Compartiment B')+cloud(s.left,'l',s.step)+cloud(s.right,'r',s.step)+(final?arrow(224,226,286,226)+arrow(286,240,224,240):arrow(diff>0?218:302,225,diff>0?302:218,225))+label(130,250,s.left+' unités')+label(390,250,s.right+' unités'),267,'Diffusion du soluté entre deux compartiments');
    return frame('Schéma interactif · diffusion simple','Règle la quantité initiale en A, puis compare le flux net initial et l’équilibre.',dia+'<label class="cell-range">Quantité initiale en A <b>'+s.initial+'</b><input type="range" min="0" max="20" step="2" value="'+s.initial+'" data-cell-range="initial"></label><div class="cell-controls">'+button('step','Un pas',false,final)+button('balance','Voir l’équilibre',false,final)+button('reset','Réinitialiser')+'</div>'+note(final?'Équilibre dynamique':diff>0?'Flux net A vers B':'Flux net B vers A',final?'Les quantités sont égales. Les déplacements continuent dans les deux sens, mais le flux net est nul.':'Une unité nette est transférée à chaque pas simplifié. Total conservé : '+(s.left+s.right)+' unités ; B part de 4. Le pas est une illustration qualitative, pas une vitesse physique.'));
  }
  function channel(s){
    const E=-89,force=s.vm-E,flow=s.open?(force>0?'sortant':force<0?'entrant':'nul'):'nul';
    const gap=s.open?16:0;
    const dia=svg(label(260,31,'Extérieur · K⁺ = 5 mM')+band(94,[[224,295]])+'<path d="M224 83Q204 129 224 181L'+(260-gap)+' 181V83Z M296 83Q316 129 296 181L'+(260+gap)+' 181V83Z" fill="#80b4c6" stroke="#41788b" stroke-width="2"/>'+(!s.open?'<path d="M234 135h52" stroke="#a14c68" stroke-width="10" stroke-linecap="round"/>':'')+
      [0,1,2].map(i=>dot(208+i*52,59,12,'#8ecca9','K⁺')).join('')+
      [0,1,2,3,4,5].map(i=>dot(103+i*62,211+(i%2)*18,12,'#8ecca9','K⁺')).join('')+
      (s.open&&flow!=='nul'?arrow(260,flow==='sortant'?175:88,260,flow==='sortant'?88:175,'#398c75'):'')+label(260,264,'Cytosol · K⁺ = 140 mM'),280,'Canal potassique et sens du flux');
    return frame('Schéma interactif · canal potassique','Modifie Vm et ouvre ou ferme le canal.',dia+'<label class="cell-range">Potentiel de membrane Vm <b>'+s.vm+' mV</b><input type="range" min="-120" max="20" step="1" value="'+s.vm+'" data-cell-range="vm"></label><div class="cell-controls">'+button('gate',s.open?'Fermer le canal':'Ouvrir le canal',s.open)+button('equilibrium','Tester Vm = Eₖ')+'</div>'+note('Flux net '+flow,'Eₖ ≈ −89 mV (arrondi). Vm − Eₖ = '+force+' mV dans ce modèle. '+(!s.open?'Le canal fermé ne conduit pas.':force===0?'Forces opposées équilibrées.':force>0?'K⁺ sort par le canal ouvert.':'K⁺ entre par le canal ouvert.')));
  }
  function osmosis(s){
    const cfg={hypo:[150,100,'Hypotonique','L’eau entre ; la cellule gonfle, une lyse est possible.'],iso:[300,78,'Isotonique','Les flux s’équilibrent ; le volume est stable.'],hyper:[600,55,'Hypertonique','L’eau sort ; la cellule se rétracte.']}[s.medium];
    const [osm,r,name,desc]=cfg;
    const cell='<ellipse cx="260" cy="142" rx="'+r+'" ry="'+(r*.78)+'" fill="#e7a0a9" stroke="#b05d6a" stroke-width="4"/><ellipse cx="260" cy="142" rx="'+(r*.54)+'" ry="'+(r*.35)+'" fill="#f5c4cb" opacity=".7"/>'+Array.from({length:8},(_,i)=>dot(260+(r*.5)*Math.cos(i*Math.PI/4),142+(r*.5)*Math.sin(i*Math.PI/4),4,'#a35465')).join('');
    const dia=svg('<rect x="14" y="20" width="492" height="240" rx="20" class="cell-water"/>'+Array.from({length:osm===150?6:osm===300?12:24},(_,i)=>dot(i%2?406+(i%3)*26:34+(i%3)*29,41+Math.floor(i/3)*25,5,'#8b85bc')).join('')+cell+
      (s.medium==='hypo'?arrow(92,142,145,142)+arrow(428,142,375,142):s.medium==='hyper'?arrow(190,142,115,142)+arrow(330,142,405,142):arrow(120,126,169,126)+arrow(169,158,120,158)+arrow(400,126,351,126)+arrow(351,158,400,158))+label(260,249,'Hématie · volume relatif'),280,'Effet de la tonicité sur une hématie');
    return frame('Schéma interactif · osmose','Plonge une hématie dans plusieurs milieux.',dia+'<div class="cell-controls">'+['hypo','iso','hyper'].map((m,i)=>button('medium:'+m,['Hypotonique','Isotonique','Hypertonique'][i],s.medium===m)).join('')+'</div>'+note(name+' · '+osm+' mOsm/L',desc+' Cytosol initial : 300 mOsm/L de solutés non perméants. Les tailles dessinées sont qualitatives.'));
  }
  const pumpPhases=[['Fixation des 3 Na⁺','E1 : les trois Na⁺ cytosoliques se lient à la pompe.'],['Phosphorylation','L’ATP cède un phosphate, ADP libéré ; passage vers E2.'],['Libération des Na⁺ / fixation des K⁺','Trois Na⁺ sont relâchés à l’extérieur, deux K⁺ se fixent.'],['Déphosphorylation et retour','Retour en E1 ; les deux K⁺ gagnent le cytosol.']];
  function pump(s){
    const phase=s.step;
    let ions=phase===0?[0,1,2].map(i=>dot(227+i*33,215,13,'#92b9e8','Na⁺')).join(''):phase===1?[0,1,2].map(i=>dot(230+i*30,140,12,'#92b9e8','Na⁺')).join(''):phase===2?[0,1,2].map(i=>dot(229+i*32,55,12,'#92b9e8','Na⁺')).join('')+[0,1].map(i=>dot(243+i*34,112,12,'#9bcea6','K⁺')).join(''):[0,1].map(i=>dot(244+i*34,210,13,'#9bcea6','K⁺')).join('');
    const dia=svg(label(260,27,'Milieu extracellulaire')+band(98,[[204,316]])+'<path d="M216 87Q194 138 218 186Q260 '+((phase===0||phase===3)?'156':'213')+' 302 186Q326 138 304 87Q260 '+((phase===0||phase===3)?'68':'117')+' 216 87Z" fill="#a991d8" stroke="#775baf" stroke-width="3"/>'+ions+(phase===1||phase===2?'<circle cx="301" cy="191" r="13" fill="#edc16e"/>'+label(301,196,'P','cell-ion'):'')+label(82,231,phase===0?'ATP':phase===1?'ADP':'')+label(260,261,'Cytosol'),280,'Étapes de la pompe sodium-potassium');
    return frame('Animation · pompe Na⁺/K⁺-ATPase','Suis les quatre étapes à ton rythme, ou lance un cycle.',dia+'<div class="cell-steps">'+pumpPhases.map((p,i)=>'<span class="'+(phase===i?'current':'')+'">'+(i+1)+'</span>').join('')+'</div>'+note(pumpPhases[phase][0],pumpPhases[phase][1])+ '<div class="cell-controls">'+button('play',s.running?'Pause':'Lire le cycle',s.running,!s.energy)+button('step','Étape suivante',false,!s.energy)+button('energy',s.energy?'Retirer l’ATP':'Restaurer l’ATP',!s.energy)+button('reset','Recommencer')+'</div><div class="cell-stats"><span><b>'+s.cycles+'</b> cycles achevés</span><span><b>'+s.cycles*3+'</b> Na⁺ sortis</span><span><b>'+s.cycles*2+'</b> K⁺ entrés</span><span><b>'+s.cycles+'</b> ATP hydrolysés (cycles achevés)</span></div>'+(!s.energy?note('Pompe arrêtée dans ce modèle','Sans ATP, aucun nouveau cycle complet n’est entretenu. Les gradients ne disparaissent pas instantanément.'):''));
  }
  function coupled(s){
    const on=s.gradient;
    const dia=svg(label(260,29,'Lumière intestinale')+'<rect x="98" y="62" width="324" height="164" rx="32" fill="#f0ddba" stroke="#bca078" stroke-width="3"/>'+label(260,140,'Entérocyte')+'<rect x="191" y="49" width="138" height="26" rx="11" fill="#a68bd6"/>'+label(260,67,'SGLT1','cell-ion')+'<rect x="205" y="214" width="110" height="25" rx="11" fill="#76b8b2"/>'+label(260,231,'GLUT2','cell-ion')+'<rect x="329" y="212" width="93" height="28" rx="12" fill="#a68bd6"/>'+label(375,230,'Na⁺/K⁺','cell-ion')+
      (on?arrow(237,35,237,112)+arrow(282,35,282,112,'#bd8150')+arrow(260,167,260,259,'#bd8150')+arrow(354,182,354,260)+arrow(402,260,402,181,'#399570'):'<path d="M229 86l58 24m0 -24l-58 24" stroke="#ad5267" stroke-width="5"/>')+
      label(145,102,'2 Na⁺')+label(365,102,'Glucose')+label(260,282,'Milieu interstitiel / sang'),300,'Transport orienté de l’entérocyte');
    return frame('Schéma interactif · cotransport du glucose','Compare l’absorption active secondaire avec ou sans force motrice sodique.',dia+'<div class="cell-controls">'+button('gradient',on?'Supprimer la force motrice Na⁺':'Rétablir le gradient Na⁺',!on)+'</div>'+note(on?'Gradient Na⁺ favorable':'Gradient sodique dissipé (situation imposée)',on?'SGLT1 peut importer le glucose contre son gradient avec 2 Na⁺. GLUT2 permet ensuite une sortie passive si son gradient est favorable.':'Dans ce modèle, SGLT1 ne peut plus accumuler le glucose contre son gradient ; la sortie du glucose dépend toujours de son propre gradient. Ceci n’est pas une cinétique réelle de blocage de la pompe.'));
  }
  const endo=[['Capture','Le cargo se lie à des récepteurs à la surface.'],['Invagination','La membrane se courbe autour du cargo, aidée par la machinerie.'],['Scission','Le bourgeon se sépare ; une vésicule contient le cargo.'],['Tri endosomal','Après fusion avec un endosome, le cargo est trié.']];
  const exo=[['Approche','Une vésicule chargée se rapproche de la membrane.'],['Arrimage','Des protéines de la machinerie de fusion rapprochent les membranes.'],['Fusion','Un pore s’ouvre entre lumière vésiculaire et extérieur.'],['Libération','Le cargo est libéré à l’extérieur.']];
  function vesicle(s){
    const seq=s.mode==='endo'?endo:exo;const i=s.step;
    const path=s.mode==='endo'?(i===0?'M20 95 H500':i===1?'M20 95H207Q196 170 260 182Q324 170 313 95H500':'M20 95H500'):(i===2?'M20 95H230Q204 160 260 184Q316 160 290 95H500':'M20 95H500');
    const y=s.mode==='endo'?[69,137,199,210][i]:[221,152,145,56][i];
    const dia=svg(label(260,24,'Milieu extracellulaire')+'<path d="'+path+'" stroke="#e1ae76" stroke-width="12" fill="none" stroke-linecap="round"/><path d="'+path+'" stroke="#b48b60" stroke-width="1" fill="none"/>'+
      ((s.mode==='endo'&&i>=2)||(s.mode==='exo'&&i<=1)?'<circle cx="260" cy="'+y+'" r="43" fill="#f3d9b8" fill-opacity=".4" stroke="#c38e59" stroke-width="8"/>':'')+
      [0,1,2].map(j=>dot(238+j*22,y+(j%2)*9,9,'#a684d4')).join('')+label(260,275,'Cytosol'),290,'Étapes de '+(s.mode==='endo'?'l’endocytose':'l’exocytose'));
    return frame('Animation · trafic vésiculaire','Observe le changement de forme et la position du cargo.',dia+'<div class="cell-controls">'+button('vesicle:endo','Endocytose',s.mode==='endo')+button('vesicle:exo','Exocytose',s.mode==='exo')+'</div>'+note((i+1)+' / 4 · '+seq[i][0],seq[i][1])+'<div class="cell-controls">'+button('play',s.running?'Pause':'Lire',s.running)+button('previous','Précédent',false,i===0)+button('step','Étape suivante')+button('reset','Recommencer')+'</div>');
  }
  function junction(s){
    const dia=svg('<rect x="24" y="37" width="206" height="266" rx="26" fill="#e8d9f5" stroke="#a68ac3" stroke-width="2"/><rect x="290" y="37" width="206" height="266" rx="26" fill="#e8d9f5" stroke="#a68ac3" stroke-width="2"/>'+label(127,23,'Cellule A')+label(393,23,'Cellule B')+
      '<path d="M220 68H300M220 76H300" stroke="#6c8caa" stroke-width="6"/><path d="M111 128H409" stroke="#c66d8d" stroke-width="6" stroke-dasharray="14 5"/><path d="M80 167l110 20 24 0m92 0h24l110 -20" stroke="#9d7bb5" stroke-width="4" fill="none"/><rect x="217" y="173" width="18" height="28" rx="6" fill="#a26cbb"/><rect x="285" y="173" width="18" height="28" rx="6" fill="#a26cbb"/><path d="M235 178l50 18m0 -18l-50 18" stroke="#bd83be" stroke-width="4"/><rect x="222" y="229" width="76" height="24" rx="10" fill="#81b7bb"/><path d="M229 240H291" stroke="#e1f4ef" stroke-width="6"/>'+
      '<path d="M13 325Q85 312 153 325T293 325T507 325" stroke="#8caa91" stroke-width="14" fill="none"/><path d="M145 266V320M372 266V320" stroke="#945c9f" stroke-width="9"/><path d="M80 270l65 12 65 -9M307 270l65 12 65 -9" stroke="#9d7bb5" stroke-width="3" fill="none"/>'+jp.map((p,i)=>pin(i,p,s)).join(''),350,'Jonctions cellulaires et lame basale');
    return frame('Explorer les jonctions','Compare les jonctions entre cellules et leur ancrage matriciel.',dia+mapControls('junction',jp,s));
  }
  const renders={structure,diffusion,channel,osmosis,pump,coupled,vesicle,junction};
  function render(k){const el=host(k);if(el)el.innerHTML=renders[k](get(k));}
  function step(k){const s=get(k);
    if(k==='diffusion'){if(s.left===s.right){s.running=false;return;}const sign=Math.sign(s.left-s.right);s.left-=sign;s.right+=sign;s.step++;if(s.left===s.right)s.running=false;}
    if(k==='pump'&&s.energy){s.step=(s.step+1)%4;if(s.step===0){s.cycles++;s.running=false;}}
    if(k==='vesicle'){if(s.step===3){s.running=false;s.step=0;}else{s.step++;if(s.step===3)s.running=false;}}
  }
  let timer=null;
  function tick(){for(const k of ['pump','vesicle']){const s=store[k];if(!s?.running)continue;if(!host(k)){s.running=false;continue;}step(k);render(k);}if(!Object.values(store).some(s=>s.running)){clearInterval(timer);timer=null;}}
  function ensureTimer(){if(timer===null&&typeof setInterval==='function')timer=setInterval(tick,1050);}
  function action(k,a){let s=get(k);const [cmd,val]=a.split(':');if(cmd==='reset'){store[k]=defaults[k]();if(k==='diffusion'){store[k].initial=s.initial;store[k].left=s.initial;}if(k==='vesicle')store[k].mode=s.mode;if(k==='structure'||k==='junction')store[k].mode=s.mode;}
    else if(cmd==='play'&&(k==='pump'||k==='vesicle')){s.running=!s.running;if(s.running){for(const other of ['pump','vesicle']){if(other!==k&&store[other]?.running){store[other].running=false;render(other);}}if(k==='vesicle'&&s.step===3)s.step=0;ensureTimer();}}
    else if(cmd==='step'){s.running=false;step(k);}
    else if(cmd==='balance'&&k==='diffusion'){s.left=s.right=(s.left+s.right)/2;s.running=false;}
    else if(cmd==='previous'){s.running=false;s.step=Math.max(0,s.step-1);}
    else if(cmd==='mode'){s.mode=val;s.found=[];s.message='';}
    else if(cmd==='pick'){const i=+val;const ls=k==='structure'?parts:jp;if(s.mode==='write')return;if(s.mode==='observe')s.part=i;else{let target=ls.findIndex((_,j)=>!s.found.includes(j));if(s.found.includes(i))return;if(i===target){s.found.push(i);s.message='Exact : '+ls[i][0]+'.';}else s.message='Pas encore, regarde le rôle de la structure demandée.';}}
    else if(cmd==='gate')s.open=!s.open;
    else if(cmd==='equilibrium')s.vm=-89;
    else if(cmd==='medium')s.medium=val;
    else if(cmd==='energy'){s.energy=!s.energy;s.running=false;}
    else if(cmd==='gradient')s.gradient=!s.gradient;
    else if(cmd==='vesicle'){s.mode=val;s.step=0;s.running=false;}
    render(k);
  }
  document.addEventListener('click',e=>{const el=e.target.closest?.('[data-cell-action]');const root=el?.closest('[data-cell-lab]');if(!root)return;action(root.dataset.cellLab,el.dataset.cellAction);});
  const normalize=x=>String(x).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().replace(/^(le|la|les|un|une)\s+/,'').replace(/^l[’']/,'').replace(/[^a-z0-9]/g,'');
  const synonyms={'Canal':['canal ionique','protéine canal'],'Cytosquelette':['filaments du cytosquelette'],'Jonction communicante':['gap junction','jonction gap'],'Jonction serrée':['zonula occludens'],'Jonction adhérente':['zonula adherens'],'Lame basale':['lamina basalis']};
  document.addEventListener('submit',e=>{const form=e.target;if(!form.matches?.('.cell-write'))return;const root=form.closest('[data-cell-lab]');if(!root)return;e.preventDefault();const k=root.dataset.cellLab,s=get(k),ls=k==='structure'?parts:jp,target=ls.findIndex((_,i)=>!s.found.includes(i));if(target<0)return;const value=normalize(form.querySelector('input').value);const name=ls[target][0];if([name,...(synonyms[name]||[])].some(n=>normalize(n)===value)){s.found.push(target);s.message='Exact : '+name+'.';}else s.message='Pas encore. Essaie de nouveau ou ouvre l’indice.';render(k);root.querySelector('input')?.focus();});
  document.addEventListener('keydown',e=>{const el=e.target.closest?.('g[data-cell-action]');if(el&&(e.key==='Enter'||e.key===' ')){e.preventDefault();action(el.closest('[data-cell-lab]').dataset.cellLab,el.dataset.cellAction);}});
  document.addEventListener('input',e=>{const el=e.target;if(!el.dataset.cellRange)return;const root=el.closest('[data-cell-lab]'),k=root.dataset.cellLab,s=get(k);if(k==='diffusion'){s.initial=s.left=Number(el.value);s.right=4;s.step=0;s.running=false;}if(k==='channel')s.vm=Number(el.value);
    // Keep the range node in place during touch dragging.
    const wrap=document.createElement('div');wrap.innerHTML=renders[k](s);
    root.querySelector('.cell-svg').replaceWith(wrap.querySelector('.cell-svg'));
    root.querySelector('.cell-range b').textContent=wrap.querySelector('.cell-range b').textContent;
    root.querySelector('.cell-controls').replaceWith(wrap.querySelector('.cell-controls'));
    root.querySelector('.cell-note').replaceWith(wrap.querySelector('.cell-note'));
  });
  window.refreshCellLabs=()=>document.querySelectorAll('[data-cell-lab]').forEach(x=>render(x.dataset.cellLab));
  window.stopCellLabs=()=>{Object.values(store).forEach(s=>s.running=false);if(timer!==null){clearInterval(timer);timer=null;}};
})();
