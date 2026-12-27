/* MedAtlas — catalogue éditorial de liens vérifiés le 27 décembre 2026.
   Aucun texte de cours tiers n'est reproduit. Les titres thématiques de navigation
   ne sont pas des résumés scientifiques ; consulter les documents originaux.
   Le programme officiel et les ressources complémentaires sont distingués. */
const resourceDate="27 décembre 2026";
const AMETICE="https://ametice.univ-amu.fr/";
const MINEURE_AMU="https://ametice.univ-amu.fr/course/index.php?categoryid=3282";
const TAM="https://vitamine.tutorat-marseille.fr/";
const programPDF={
  1:"PASS%20UE%201%20Atome-biomol%C3%A9cules-G%C3%A9nome%202026-2027%20v2.pdf",
  2:"PASS%20UE%202%20Physiologie%202026-2027.pdf",
  3:"PASS%20UE%203%20Organisation%20des%20appareils%20et%20syst%C3%A8mes%202026-2027.pdf",
  4:"PASS%20UE%204%20Evaluation%20des%20m%C3%A9thodes%20d%27analyses%202026-2027.pdf",
  5:"PASS%20UE%205%20Anatomie%202026-2027.pdf",
  7:"PASS%20UE%207%20Anglais%202026-2027.pdf",
  8:"UE%208%20PASS%202026-2027.pdf",9:"UE%209%20PASS%202026-2027.pdf",
  10:"UE%2010%20%20PASS%202026-2027.pdf",
  11:"UE%20SPE%2011%20PASS%202026-2027.pdf",12:"UE%20SPE%2012%20PASS%202026-2027.pdf",
  13:"UE%20SPE%2013%20PASS%202026-2027.pdf",14:"UE%20SPE%2014%20PASS%202026-2027.pdf"
};
const programURL=id=>"https://smpm.univ-amu.fr/sites/default/files/ressources_docs/"+programPDF[id];
const catalog={};
function resource(id,title,author,url,opts={}){catalog[id]={id,title,author,url,lang:"FR",type:"Cours en ligne",access:"Accès libre",status:"Complément universitaire",note:"",...opts};return id}
const uel=(id,title,path)=>resource(id,title,"Unisciel · Université en ligne", "https://uel.unisciel.fr/"+path);
uel("atom","Structure microscopique de la matière","chimie/strucmic/strucmic/co/strucmic_1.html");
uel("aqueous","Chimie en solution aqueuse","chimie/solutaque/solutaque/co/solutaque_1.html");
uel("thermo","Thermodynamique chimique","chimie/chimther/chimther/co/chimther_1.html");
uel("organic","Nomenclature en chimie organique","chimie/nomen/nomen/co/nomen_1.html");
uel("sugars","Biochimie 1 : glucides","biologie/biochimie1/biochimie1/co/biochimie1_1.html");
uel("kinetics","Cinétique chimique","chimie/cinet/cinet/co/cinet_1.html");
uel("electro","Électrostatique","physique/elecstat/elecstat/co/elecstat_1.html");
uel("math","Outils mathématiques pour la physique","physique/outils_nancy/outils_nancy/co/outils_nancy_1.html");
uel("ode","Équations différentielles","mathematiques/eq_diff/eq_diff/co/eq_diff_1.html");
resource("uelall","Modules de sciences : chimie, physique et biologie","Unisciel · Université en ligne","https://uel.unisciel.fr/thematiques.html",{type:"Catalogue de cours"});
resource("fluid","Introduction à la mécanique des fluides — hydrostatique","Unisciel","https://ressources.unisciel.fr/mecaflux/co/AC2-C3-Hydrostatique.html");
const os=(id,title,n,book="anatomy-and-physiology-2e")=>resource(id,title,"OpenStax · Rice University","https://openstax.org/books/"+book+"/pages/"+n+"-introduction",{lang:"EN",type:"Chapitre de manuel",note:"Manuel universitaire complémentaire, en anglais. La progression et le périmètre ne sont pas ceux du PASS AMU."});
os("ap3","Organisation cellulaire",3);
os("ap4","Organisation tissulaire",4);
os("ap7","Squelette axial",7);
os("ap8","Squelette appendiculaire",8);
os("ap9","Articulations",9);
os("ap10","Tissu musculaire",10);
os("ap11","Système musculaire",11);
os("ap12","Neurones et système nerveux",12);
os("ap13","Anatomie du système nerveux",13);
os("ap14","Système nerveux somatique",14);
os("ap15","Système nerveux autonome",15);
os("ap17","Système endocrinien",17);
os("ap19","Cœur et physiologie cardiaque",19);
os("ap20","Vaisseaux et circulation",20);
os("ap22","Système respiratoire",22);
os("ap23","Système digestif",23);
os("ap24","Nutrition et métabolisme",24);
os("ap25","Système urinaire",25);
os("ap26","Équilibres hydriques, électrolytiques et acido-basiques",26);
os("ap27","Système reproducteur",27);
os("ap28","Développement humain et hérédité",28);
os("bio3","Macromolécules biologiques",3,"biology-2e");
os("chem12","Cinétique et mécanismes réactionnels",12,"chemistry-2e");
os("chem16","Thermodynamique",16,"chemistry-2e");
resource("l1atlas","Vidéos anatomiques","Bibliothèque universitaire Lyon 1 · Tutorat Lyon Est","https://portaildoc.univ-lyon1.fr/les-collections/explorer-par-themes/videos-anatomiques",{type:"Vidéos universitaires"});
resource("pelvis","Les organes pelviens féminins","Université Lyon 1 · Ma vie de femme","https://foad.univ-lyon1.fr/course/section.php?id=562",{type:"Vidéos universitaires",note:"Sélection de vidéos sur les organes, le périnée et le plancher pelvien."});
resource("submand","Anatomie de la région submandibulaire","Aix-Marseille Université · Daphné Guenoun","https://amupod.univ-amu.fr/video/9692-anatomie-de-la-region-submandibulaire/",{type:"Vidéo universitaire",status:"AMU · autre formation",note:"Destinée aux étudiants en deuxième année d'odontologie, et non au PASS. L’ouverture du lecteur n’a pas pu être confirmée.",embed:"https://amupod.univ-amu.fr/video/9692-anatomie-de-la-region-submandibulaire/?is_iframe=true"});
const ses=(id,title,url,opts={})=>resource(id,title,"SESSTIM · Aix-Marseille Université",url,{status:"AMU · autre formation",note:"Document public pour DFGSM et/ou des formations de niveau supérieur ; correspondance avec le PASS à vérifier.",...opts});
ses("biostat","Biostatistique : connaissances de base","https://sesstim.univ-amu.fr/fr/content/biostatistique-connaissances-de-base",{type:"Polycopié PDF · 79 pages",document:"https://sesstim.univ-amu.fr/sites/default/files/ressources_pedagogiques/polybasesbiostat-rg.pdf"});
ses("probas","Probabilités, variables aléatoires et distributions","https://sesstim.univ-amu.fr/fr/content/probabilites-variables-aleatoires-lois-de-distribution",{type:"Diaporama PDF",document:"https://sesstim.univ-amu.fr/sites/default/files/ressources_pedagogiques/masterprobavadistribution-rg.pdf"});
ses("ci","Estimation et intervalle de confiance","https://sesstim.univ-amu.fr/fr/content/estimation-et-intervalle-de-confiance",{type:"Diaporama PDF"});
ses("tests","Principes des tests statistiques","https://sesstim.univ-amu.fr/fr/content/principes-des-tests-statistiques",{type:"Supports de cours et exercices"});
ses("stat-ex","Probabilités, estimation : exercice 1","https://sesstim.univ-amu.fr/fr/content/probabilites-estimation-exercice-1-questions",{type:"Exercice"});
resource("pass4","Présentation de l’UE4 par ses responsables","SESSTIM · Aix-Marseille Université","https://sesstim.univ-amu.fr/fr/page/pass-ue4-evaluation-des-methodes-danalyses-appliquees-aux-sciences-de-la-vie-et-de-la-sante",{type:"Programme",status:"AMU · PASS",note:"Présentation du cours, pas le polycopié officiel."});
resource("gram","Grammaire B1–B2","British Council · LearnEnglish","https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2",{lang:"EN",type:"Cours et exercices",status:"Complément pédagogique"});
resource("passive","La voix passive","British Council · LearnEnglish","https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/passives",{lang:"EN",type:"Cours et exercices",status:"Complément pédagogique"});
resource("vocab","Vocabulaire A1–A2","British Council · LearnEnglish","https://learnenglish.britishcouncil.org/free-resources/vocabulary/a1-a2",{lang:"EN",type:"Exercices",status:"Complément pédagogique"});
resource("body","Vocabulaire du corps humain","British Council · LearnEnglish","https://learnenglish.britishcouncil.org/free-resources/vocabulary/a1-a2/body-parts-1",{lang:"EN",type:"Exercices",status:"Complément pédagogique"});
const pharm=(id,title,path)=>resource(id,title,"Collège national de pharmacologie médicale","https://pharmacomedicale.org/pharmacologie/"+path,{type:"Référentiel pédagogique",status:"Référence disciplinaire",note:"Complément de pharmacologie, pas une consigne de traitement ni le cours AMU."});
pharm("pharmbas","Principes généraux de pharmacologie","pharmacologie-medicale-vue-d-ensemble/52-principes-generaux");
pharm("adme","Étapes du devenir du médicament","pharmacocinetique/36-etapes-du-devenir-du-medicament");
pharm("pde","Quantification de l'effet des médicaments","pharmacocinetique/39-quantification-de-l-effet-des-medicaments");
pharm("preclin","Essais précliniques : points essentiels","developpement-et-suivi-des-medicaments/25-essais-pre-cliniques-des-futurs-medicaments/50-les-points-essentiels");
pharm("vigi","Pharmacovigilance","risque-des-medicaments/30-pharmacovigilance");
pharm("interact","Interactions médicamenteuses : points essentiels","risque-des-medicaments/50-interactions-medicamenteuses/119-les-points-essentiels");
resource("clin","La recherche clinique","Inserm","https://www.inserm.fr/nos-recherches/recherche-clinique/la-recherche-clinique/",{type:"Dossier institutionnel",status:"Référence institutionnelle"});
resource("cell","La cellule, unité du vivant","Planet-Vie · École normale supérieure","https://planet-vie.ens.fr/thematiques/cellules-et-molecules/la-cellule-unite-du-vivant",{type:"Article pédagogique"});
resource("membrane","Les membranes biologiques : des structures dynamiques","Planet-Vie · École normale supérieure","https://planet-vie.ens.fr/thematiques/cellules-et-molecules/membranes/les-membranes-biologiques-des-structures-dynamiques",{type:"Article pédagogique"});
resource("histo","Introduction à l’histologie : exploration des tissus du corps humain","Université de Liège · FUN-MOOC","https://www.fun-mooc.fr/fr/cours/introduction-a-lhistologie-exploration-des-tissus-du-corps-humain/",{type:"MOOC",access:"Inscription / sessions",note:"Contenu accessible selon les sessions de cours ; certification éventuellement payante."});
resource("embryo","Embryogénèse : gamètes, fécondation, développement","Universités de Fribourg, Lausanne et Berne","https://embryology.ch/fr/embryogenese/",{type:"Cours interactif",note:"Ressource protégée ; lecture sur le site original."});
resource("organo","Organogénèse : développement des appareils et systèmes","Universités de Fribourg, Lausanne et Berne","https://embryology.ch/fr/organogenese/",{type:"Cours interactif",note:"Ressource protégée ; lecture sur le site original."});
resource("metiers","Mon métier de la santé","UNESS · ONISEP","https://www.uness.fr/services/formations-libres/mooc-mms-mon-metier-de-la-sante",{type:"MOOC d'orientation",access:"Inscription / sessions",note:"Introduction aux professions ; ne couvre pas l'ensemble du cours AMU."});
resource("ethique","Principes d'éthique biomédicale (rapport d'activité 2023–2024)","Comité consultatif national d'éthique","https://www.ccne-ethique.fr/sites/default/files/2025-05/CCNE%20-%20Rapport%20d%27activit%C3%A9%202023-2024.pdf#page=29",{type:"Rapport institutionnel",status:"Référence institutionnelle",note:"Dossier de contexte, non un cours exhaustif."});
resource("consent","Consentement aux soins — article L1111-4","Légifrance · Code de la santé publique","https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000054137430/2026-08-30",{type:"Texte juridique",status:"Référence institutionnelle",note:"Version consultable au 30 août 2026 ; vérifier la version en vigueur pour l'année universitaire."});
resource("addict","Addictions","Inserm","https://www.inserm.fr/dossier/addictions/",{type:"Dossier scientifique",status:"Référence institutionnelle"});
resource("fungi","Qu’est-ce qu’un champignon ?","Planet-Vie · École normale supérieure","https://planet-vie.ens.fr/thematiques/champignons/qu-est-ce-qu-un-champignon",{type:"Article pédagogique"});
resource("shs","Ressources pédagogiques en statistiques et méthodologie de recherche","SESSTIM · Aix-Marseille Université","https://sesstim.univ-amu.fr/fr/ressources-pedagogiques-stat",{type:"Catalogue universitaire",status:"AMU · autre formation",note:"Catalogue statistique et méthodologique ; certains documents utiles à la santé publique."});
resource("unesspharm","Ressources de pharmacie","UNESS · UNSPF","https://www.uness.fr/pharmacie",{type:"Catalogue universitaire",note:"Explorer les ressources en sciences du médicament et en chimie. L'accès aux documents varie."});
resource("uness","Bibliothèque numérique de santé","UNESS","https://www.uness.fr/patrimoine-numerique/ressources",{type:"Catalogue universitaire",note:"Ressources complémentaires et archives. Certains liens anciens peuvent être indisponibles."});
resource("galen","Les principales formes galéniques — chapitre de thèse","Université de Lille · dépôt Pépite","https://pepite-depot.univ-lille.fr/LIBRE/Th_Pharma/2024/2024ULILE057.pdf#page=19",{type:"Chapitre de thèse",status:"Complément universitaire",note:"Ressource d'approfondissement, limitée à certaines formes galéniques. Non un cours de PASS."});
resource("bpf","Guide des bonnes pratiques de fabrication (archive 2021)","ANSM","https://archive.ansm.sante.fr/content/download/108495/1374645/version/5/file/20210111_Guide_BPF.pdf",{type:"Guide institutionnel",status:"Archive · vérifier l'actualité",note:"Support historique pour les opérations et contrôles ; consulter les règles actualisées pour les exigences réglementaires."});
resource("flash-aminos","Flashcards : acides aminés","Tutorat Associatif Toulousain","https://tutoweb.org/public/uploads/librairie/Innovations%20P%C3%A9dagogiques/PASS/Semestre%201/UE%201%20-%20BIOCHIMIE/S1%20-%20Flashcards%20-%20PASS%20-%20Biochimie%20%28Acides%20Amin%C3%A9s%29.pdf",{type:"Flashcards PDF",status:"Tutorat · hors AMU",note:"Original en français ; tous droits réservés. Non intégré, consulter et vérifier selon le programme AMU.",flash:true});
resource("flash-anat","Flashcards UE5 — Anatomie","Tutorat Santé Brestois","https://tutoratbrest.fr/wp-content/uploads/2026/03/Flashcards-ANATOMIE-.pdf",{type:"Flashcards PDF",status:"Tutorat · non relu",note:"Le tutorat précise que les cartes ne sont pas relues par les professeurs et interdit leur reproduction. Original uniquement.",flash:true});
const courseGroups={
1:[
 ["Atomes, électrons et liaisons chimiques",["atom","uelall"]],
 ["Thermodynamique, solutions, redox et acides-bases",["thermo","aqueous"]],
 ["Chimie organique, fonctions, stéréochimie et effets électroniques",["organic","uelall"]],
 ["Acides aminés, peptides, protéines et enzymologie",["bio3","flash-aminos"]],
 ["Glucides, lipides et voies métaboliques",["sugars","bio3","ap24"]],
 ["Génome, acides nucléiques et expression des gènes",["bio3","uelall"]],
 ["Bioénergétique et physiologie énergétique",["ap24","thermo"]]],
2:[
 ["Physiologie cardiovasculaire",["ap19","ap20"]],["Physiologie neuronale",["ap12","ap14","ap15"]],["Physiologie digestive",["ap23"]],["Physiologie hormonale",["ap17"]],["Physiologie respiratoire",["ap22"]]],
3:[
 ["Liquides, gaz, solutions et changements d’état",["aqueous","thermo","atom"]],
 ["Spectrométrie et phénomènes optiques",["uelall"]],
 ["Acides-bases et régulation du milieu intérieur",["aqueous","ap26"]],
 ["Électrophysiologie, potentiel membranaire et signal nerveux",["electro","ap12"]],
 ["Hydrostatique, dynamique des fluides parfaits et réels",["fluid"]],
 ["Magnétisme, ondes et RMN",["uelall"]],
 ["Rayonnements ionisants, dosimétrie et radioprotection",[]]],
4:[
 ["Métrologie et outils mathématiques",["math","ode"]],
 ["Statistiques descriptives",["biostat","pass4"]],
 ["Probabilités et lois de distribution",["probas","biostat","stat-ex"]],
 ["Estimation et intervalles de confiance",["ci","biostat"]],
 ["Indicateurs et courbes de survie",[]],
 ["Tests statistiques, Student, χ² et corrélation",["tests","biostat"]]],
5:[
 ["Squelette, articulations, muscles",["ap7","ap8","ap9","ap10","ap11","l1atlas","flash-anat"]],
 ["Squelette du membre pelvien",["ap8","l1atlas"]],
 ["Appareil digestif et glandes annexes",["ap23"]],
 ["Squelette du membre thoracique",["ap8","l1atlas"]],
 ["Appareil circulatoire",["ap19","ap20"]],
 ["Appareil respiratoire",["ap22"]],
 ["Appareils génital et endocrinien",["ap27","ap17"]],
 ["Appareil urinaire",["ap25"]],
 ["Moelle spinale, tronc cérébral, cervelet et cerveau",["ap13","ap12"]],
 ["Méninges, nerfs périphériques, système autonome et voies",["ap13","ap14","ap15"]]],
7:[
 ["Communication et temps du présent, voix passive, relatifs",["gram","passive","vocab"]],
 ["Alimentation, capacité et comparatifs",["vocab","gram"]],
 ["Sport, modaux et pronoms",["vocab","gram"]],
 ["Corps humain, futur et propositions de but",["body","gram"]]],
8:[
 ["Histoire, définition, statuts et régulation du médicament",["pharmbas","unesspharm"]],
 ["Développement préclinique et clinique",["preclin","clin"]],
 ["Cibles, mécanismes et relation dose-effet",["pharmbas","pde"]],
 ["Pharmacocinétique",["adme"]],
 ["Pharmacovigilance, pharmacoépidémiologie, pharmacoéconomie",["vigi","pharmbas"]],
 ["Prescription, bénéfice-risque, bon usage et iatrogénie",["interact","pharmbas"]]],
9:[
 ["La cellule et ses méthodes d’étude",["cell","ap3"]],
 ["Membrane plasmique et matrice extracellulaire",["membrane","ap3","ap4"]],
 ["Cytosol, mitochondries et peroxysomes",["ap3"]],
 ["Cytosquelette et système endomembranaire",["ap3"]],
 ["Noyau, cellules souches, différenciation et communication",["ap3"]],
 ["Méiose, gamétogenèse et fécondation",["embryo","ap27"]],
 ["Premières semaines du développement",["embryo","ap28"]],
 ["Histologie des tissus musculaires, nerveux, conjonctifs, cartilagineux, osseux, épithéliaux, sanguins et adipeux",["histo","ap4","ap10"]]],
10:[
 ["Métiers et formations de santé",["metiers"]],
 ["Éthique biomédicale et philosophie",["ethique"]],
 ["Droit, déontologie, secret, consentement et fin de vie",["consent","ethique"]],
 ["Anthropologie, évolution et mesures",[]],
 ["Addictions et santé dans la société",["addict"]],
 ["Psychologie et comportements humains",[]],
 ["Santé publique, épidémiologie et santé mentale",["shs","uness"]],
 ["Biodiversité animale, végétale, fongique et santé-environnement",["fungi","uelall"]],
 ["Pharmacoéconomie et liens d’intérêts",["pharmbas","ethique"]]],
11:[
 ["Bassin, périnée, vaisseaux et nerfs pelviens",["pelvis","l1atlas"]],
 ["Vessie, rectum et appareil génital féminin",["pelvis","ap25","ap27"]],
 ["Sein",["ap27"]],
 ["Histologie de la reproduction féminine et masculine",["ap27","histo"]],
 ["Organogenèse génitale et différenciation sexuelle",["organo","embryo"]],
 ["Unité fœto-placentaire et tératogenèse",["embryo","ap28"]],
 ["Croissance du système musculosquelettique",["organo","ap8"]]],
12:[
 ["Développement cranio-facial et crêtes neurales",["embryo","organo"]],
 ["Odontogenèse, dentinogenèse, amélogenèse et éruption",[]],
 ["Ostéologie du crâne et de la face",["ap7","l1atlas"]],
 ["Myologie de la tête et du cou ; orbite",["ap11","l1atlas"]],
 ["Cavité nasale, sinus et oreille",["ap22","ap14","l1atlas"]],
 ["Pharynx, larynx, trachée et cavité buccale",["ap22","ap23"]],
 ["Régions cervicales et glandes salivaires",["submand","l1atlas"]]],
13:[
 ["Formes galéniques et contrôle du médicament",["galen","unesspharm"]],
 ["Opérations pharmaceutiques",["bpf","unesspharm"]],
 ["Bon usage du médicament",["pharmbas","interact"]],
 ["Conception du médicament",["preclin","unesspharm"]]],
14:[
 ["Prévision des réactions et cinétique",["kinetics","thermo","chem12","chem16"]],
 ["Synthèses et mécanismes réactionnels",["chem12","kinetics","organic"]],
 ["Synthèse et hémisynthèse du médicament",["unesspharm"]],
 ["Plantes et médicaments",["unesspharm"]]]
};
const unitResources=id=>[...new Set((courseGroups[id]||[]).flatMap(g=>g[1]))].map(k=>catalog[k]).filter(Boolean);
const directFlashResources=Object.values(catalog).filter(r=>r.flash);
resource("radio","Notions de dose et effets des rayonnements ionisants","ASNR · documentation scientifique","https://recherche-expertise.asnr.fr/sites/default/files/2023-03/risques%20rayonnements%20ionisants%20situation%20accidentelle.pdf#page=6",{type:"Document institutionnel",status:"Complément partiel",note:"Notions de dose ; document consacré aux situations accidentelles, pas un cours complet de biophysique."});
ses("survival","Glossaire d'épidémiologie et de recherche médicale","https://sesstim.univ-amu.fr/fr/page/glossaire-epidemiologie-et-recherche-medicale",{type:"Glossaire",note:"Définitions dont les courbes de survie ; pas de cours complet."});
os("psych","Introduction à la psychologie",1,"psychology-2e");
resource("dent","Ressources pédagogiques d'odontologie","UNESS · UNSOF","https://www.uness.fr/node/44",{type:"Catalogue universitaire",note:"Piste documentaire pour la spécialité dentaire ; support ciblé d'odontogenèse non identifié."});
resource("coev","Les espèces exotiques envahissantes","Planet-Vie · École normale supérieure","https://planet-vie.ens.fr/thematiques/ecologie/especes-invasives/les-especes-exotiques-envahissantes",{type:"Article pédagogique",note:"Complément sur l'écologie et les interactions entre espèces."});
courseGroups[3][6][1].push("radio");
courseGroups[4][4][1].push("survival");
courseGroups[10][5][1].push("psych");
courseGroups[10][7][1].push("coev");
courseGroups[12][1][1].push("dent");
