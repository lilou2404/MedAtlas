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

// Ressources francophones: titres descriptifs, liens vers les documents originaux.
const phys=(id,title,num)=>resource(id,title,"Francis Canon · Unisciel","https://ressources.unisciel.fr/physiologie/co/module_Physiologie_"+num+".html",{type:"Cours universitaire",status:"Cours francophone",note:"Chapitre original de Physiologie des systèmes intégrés. Licence CC BY-NC-ND indiquée par l’auteur : lecture sur le site source, sans modification."});
phys("phy-home","Homéostasie",1);
phys("phy-neuron","Message nerveux",3);
phys("phy-central","Système nerveux central",5);
phys("phy-sens","Physiologie sensorielle",6);
phys("phy-periph","Système nerveux périphérique",8);
phys("phy-horm","Système endocrinien",9);
phys("phy-muscle","Effecteurs musculaires",11);
phys("phy-respi","Physiologie respiratoire",14);
phys("phy-heart","Physiologie cardiaque",38);
phys("phy-vessels","Physiologie vasculaire",43);
phys("phy-renal","Physiologie rénale",47);
phys("phy-digest","Physiologie digestive",56);
phys("phy-pressure","Régulation de la pression artérielle",65);
phys("phy-motor","Contrôle de la motricité",68);
resource("anat-book","Anatomie humaine — manuel intégral","Pierre Bonnet · ULiège Library / Presses universitaires de Liège","https://e-publish.uliege.be/anatomie/",{type:"Manuel universitaire intégral",status:"Manuel francophone libre",note:"Ouvrage destiné à la première année des études médicales à Liège. Édition numérique gratuite, PDF et EPUB également disponibles. Licence CC BY-NC 4.0, sauf indication contraire.",embed:"https://e-publish.uliege.be/anatomie/",download:"https://e-publish.uliege.be/anatomie/back-matter/acheter-telecharger/"});
const anat=(id,title,path)=>resource(id,title,"Pierre Bonnet · Anatomie humaine · Université de Liège","https://e-publish.uliege.be/anatomie/"+path,{type:"Chapitre de manuel universitaire",status:"Manuel francophone libre",note:"Chapitre de l’ouvrage de première année de médecine, édition numérique gratuite sous CC BY-NC 4.0 sauf indication contraire. Contenu original conservé.",embed:"https://e-publish.uliege.be/anatomie/"+path,download:"https://e-publish.uliege.be/anatomie/back-matter/acheter-telecharger/"});
anat("anat-intro","Introduction générale","part/chapitre_1/");
anat("anat-rules","Règles de description anatomique","chapter/section_3/");
anat("anat-osteo","Ostéologie","chapter/section-1-osteologie/");
anat("anat-joints","Arthrologie","chapter/section-2-arthrologie/");
anat("anat-muscle","Myologie","chapter/section-3-myologie/");
anat("anat-heart","Anatomie du cœur","chapter/section-1-la-pompe-cardiaque/");
anat("anat-vessels","Circuits cardiovasculaires","chapter/section-2-les-circuits/");
anat("anat-airway","Voies de conduction aérienne","chapter/section-2-voies-de-conduction-aerienne/");
anat("anat-lung","Poumons et plèvres","chapter/section-3-poumons-plevres-cavites-pleurales/");
anat("anat-neurocell","Constituants du système nerveux","chapter/section-1-le-systeme-nerveux-central/");
anat("anat-central","Système nerveux central","chapter/section-3-le-systeme-nerveux-central/");
anat("anat-periph","Système nerveux périphérique","chapter/section-4-le-systeme-nerveux-peripherique/");
anat("anat-neurofunc","Organisation fonctionnelle du système nerveux","chapter/section-3-approche-fonctionnelle/");
anat("anat-senses","Organes des sens","chapter/section-4-les-organes-des-sens/");
anat("anat-digest","Segments du tube digestif","chapter/section-2-les-glandes-annexes/");
anat("anat-annex","Glandes digestives annexes","chapter/section-4-description-des-glandes-annexes/");
anat("anat-renal","Système urinaire","chapter/section-2-le-systeme-urinaire/");
anat("anat-genital","Système génital","chapter/section-3-le-systeme-genital-male/");
anat("anat-endo","Glandes endocrines","chapter/section-2-glandes-endocrines-cellules-endocrines/");
anat("anat-immun","Organes lymphoïdes","chapter/section-2-organes-lymphoides/");
anat("anat-head","Topographie de la tête et du cou","chapter/tete-et-cou/");
anat("anat-trunk","Topographie du tronc","chapter/tronc/");
anat("anat-arm","Topographie de l’épaule et du membre supérieur","chapter/abdomen-pelvis-et-perinee/");
anat("anat-leg","Topographie de la hanche et du membre inférieur","chapter/section-2-membre-inferieur/");
anat("anat-gamete","Gamétogenèse","chapter/section-1-gametogenese/");
anat("anat-fert","Fécondation","chapter/section-5-fecondation/");
anat("anat-implant","Implantation","chapter/section-6-implantation/");
anat("anat-gastr","Gastrulation","chapter/section-4-gastrulation/");
const bc=(id,title,num)=>resource(id,title,"Unisciel · Biologie cellulaire","https://ressources.unisciel.fr/biocell/chap"+num+"/index.html",{type:"Cours universitaire",status:"Cours francophone",note:"Chapitre original pour licence de biologie ou médecine ; illustrations et QCM d’autoévaluation sur le site auteur."});
bc("bc-membrane","Cellule et membrane plasmique",1);
bc("bc-transport","Transport membranaire",2);
bc("bc-adh","Molécules d’adhérence",3);
bc("bc-skeleton","Cytosquelette",4);
bc("bc-mito","Mitochondrie",5);
bc("bc-protein","Synthèse des protéines",6);
bc("bc-proteolyse","Dégradation des protéines",7);
bc("bc-golgi","Réticulum endoplasmique et Golgi",8);
bc("bc-vesicles","Exocytose et endocytose",9);
bc("bc-routing","Adressage des protéines et organites",10);
bc("bc-signal","Signalisation cellulaire",11);
resource("bc-book","Biologie cellulaire — cours et autoévaluations","Unisciel","https://ressources.unisciel.fr/biocell/menu/co/module_menu_1.html",{type:"Cours universitaire complet",status:"Cours francophone",note:"Onze chapitres destinés aux étudiants en licence de biologie ou médecine. Ressources et QCM originaux sur Unisciel."});
const biom=(id,title,path)=>resource(id,title,"J. Golebiowski, C. de March, S. Fiorucci, F. Fontaine-Vive · Université de Nice Sophia Antipolis / Unisciel","https://ressources.unisciel.fr/structurebio/co/"+path,{type:"Cours universitaire",status:"Cours francophone",note:"Chapitre original de Structure des biomolécules."});
biom("bio-prot1","Structure primaire des protéines","activiteapprentissage.html");
biom("bio-prot2","Structure secondaire des protéines","activiteapprentissage_02.html");
biom("bio-prot3","Structure tertiaire des protéines","activiteapprentissage_03.html");
biom("bio-prot4","Structure quaternaire des protéines","activiteapprentissage_04.html");
biom("bio-adn1","Structure primaire des acides nucléiques","activiteapprentissage_05.html");
biom("bio-adn2","Structures secondaire et tertiaire des acides nucléiques","activiteapprentissage_06.html");
resource("bio-glycol","Glycolyse","Université en ligne · Unisciel","https://uel.unisciel.fr/biologie/module1/module1_ch02/co/apprendre_ch2_02.html",{type:"Cours universitaire",status:"Cours francophone",note:"Chapitre sur le métabolisme carboné."});
resource("bio-gene","Expression des gènes et synthèse des protéines","Université en ligne · Unisciel","https://uel.unisciel.fr/biologie/introgen/introgen_ch03/co/apprendre_ch3_01.html",{type:"Cours universitaire",status:"Cours francophone"});
resource("muscle-ens","Contraction musculaire","Planet-Vie · École normale supérieure","https://planet-vie.ens.fr/thematiques/animaux/systeme-locomoteur/la-contraction-musculaire",{type:"Article pédagogique universitaire",status:"Cours francophone"});
resource("psych-fr","Introduction à la psychologie à l’université","FUN MOOC","https://www.fun-mooc.fr/fr/cours/introduction-a-la-psychologie-a-luniversite/?edit=&language=fr",{type:"MOOC universitaire",status:"Cours francophone",access:"Inscription / sessions",note:"Cours d’introduction aux secteurs et méthodes de la psychologie ; gratuit selon la session."});
resource("anthro","Anthropologie biologique","Muséum national d’Histoire naturelle","https://www.mnhn.fr/fr/anthropologie-biologique",{type:"Dossiers scientifiques",status:"Référence institutionnelle",note:"Dossiers de référence, non cours exhaustif d’anthropologie."});
const ling=(id,title,path)=>resource(id,title,"Lingolia · cours de langue","https://english.lingolia.com/fr/"+path,{type:"Explications en français",status:"Complément de langue",access:"Leçons gratuites",note:"Explications en français avec exemples en anglais, uniquement pour l’enseignement de langue. Options d’exercices payantes non nécessaires."});
ling("gram-fr","Emploi des temps anglais","grammaire/emploi-des-temps");
ling("passive-fr","Voix passive","grammaire/les-verbes/le-passif");
ling("compar-fr","Adjectifs et comparatifs","grammaire/adjectifs");
ling("modal-fr","Verbes modaux","grammaire/les-verbes/les-modaux");
ling("body-fr","Vocabulaire du corps humain","vocabulaire/vocabulaire-thematique/corps-1");
ling("pronoun-fr","Pronoms relatifs","grammaire/determinants-et-pronoms/pronoms-relatifs");

const courseGroups={
1:[
 ["Atomes, électrons et liaisons chimiques",["atom","uelall"]],
 ["Thermodynamique, solutions, redox et acides-bases",["thermo","aqueous"]],
 ["Chimie organique, fonctions, stéréochimie et effets électroniques",["organic","uelall"]],
 ["Acides aminés, peptides, protéines et enzymologie",["bio-prot1","bio-prot2","bio-prot3","bio-prot4","flash-aminos"]],
 ["Glucides, lipides et voies métaboliques",["sugars","bio-glycol","bc-mito"]],
 ["Génome, acides nucléiques et expression des gènes",["bio-adn1","bio-adn2","bio-gene","bc-protein"]],
 ["Bioénergétique et physiologie énergétique",["bc-mito","bio-glycol","thermo"]]],
2:[
 ["Physiologie cardiovasculaire",["phy-heart","phy-vessels","phy-pressure"]],["Physiologie neuronale",["phy-neuron","phy-central","phy-periph"]],["Physiologie digestive",["phy-digest"]],["Physiologie hormonale",["phy-horm"]],["Physiologie respiratoire",["phy-respi"]]],
3:[
 ["Liquides, gaz, solutions et changements d’état",["aqueous","thermo","atom"]],
 ["Spectrométrie et phénomènes optiques",["uelall"]],
 ["Acides-bases et régulation du milieu intérieur",["aqueous","phy-home","phy-renal"]],
 ["Électrophysiologie, potentiel membranaire et signal nerveux",["electro","phy-neuron","bc-transport"]],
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
 ["Squelette, articulations, muscles",["anat-book","anat-intro","anat-rules","anat-osteo","anat-joints","anat-muscle","l1atlas","flash-anat"]],
 ["Squelette du membre pelvien",["anat-osteo","anat-leg","l1atlas"]],
 ["Appareil digestif et glandes annexes",["anat-digest","anat-annex"]],
 ["Squelette du membre thoracique",["anat-osteo","anat-arm","l1atlas"]],
 ["Appareil circulatoire",["anat-heart","anat-vessels"]],
 ["Appareil respiratoire",["anat-airway","anat-lung"]],
 ["Appareils génital et endocrinien",["anat-genital","anat-endo"]],
 ["Appareil urinaire",["anat-renal"]],
 ["Moelle spinale, tronc cérébral, cervelet et cerveau",["anat-central","anat-neurocell"]],
 ["Méninges, nerfs périphériques, système autonome et voies",["anat-central","anat-periph","anat-neurofunc"]]],
7:[
 ["Communication et temps du présent, voix passive, relatifs",["gram-fr","passive-fr","pronoun-fr"]],
 ["Alimentation, capacité et comparatifs",["compar-fr","gram-fr"]],
 ["Sport, modaux et pronoms",["modal-fr","pronoun-fr"]],
 ["Corps humain, futur et propositions de but",["body-fr","gram-fr"]]],
8:[
 ["Histoire, définition, statuts et régulation du médicament",["pharmbas","unesspharm"]],
 ["Développement préclinique et clinique",["preclin","clin"]],
 ["Cibles, mécanismes et relation dose-effet",["pharmbas","pde"]],
 ["Pharmacocinétique",["adme"]],
 ["Pharmacovigilance, pharmacoépidémiologie, pharmacoéconomie",["vigi","pharmbas"]],
 ["Prescription, bénéfice-risque, bon usage et iatrogénie",["interact","pharmbas"]]],
9:[
 ["La cellule et ses méthodes d’étude",["cell","bc-book","bc-membrane"]],
 ["Membrane plasmique et matrice extracellulaire",["membrane","bc-membrane","bc-transport","bc-adh"]],
 ["Cytosol, mitochondries et peroxysomes",["bc-mito","bc-routing"]],
 ["Cytosquelette et système endomembranaire",["bc-skeleton","bc-golgi","bc-vesicles"]],
 ["Noyau, cellules souches, différenciation et communication",["bc-routing","bc-signal","bc-protein"]],
 ["Méiose, gamétogenèse et fécondation",["embryo","anat-gamete","anat-fert"]],
 ["Premières semaines du développement",["embryo","anat-implant","anat-gastr"]],
 ["Histologie des tissus musculaires, nerveux, conjonctifs, cartilagineux, osseux, épithéliaux, sanguins et adipeux",["histo","anat-intro","muscle-ens"]]],
10:[
 ["Métiers et formations de santé",["metiers"]],
 ["Éthique biomédicale et philosophie",["ethique"]],
 ["Droit, déontologie, secret, consentement et fin de vie",["consent","ethique"]],
 ["Anthropologie, évolution et mesures",["anthro"]],
 ["Addictions et santé dans la société",["addict"]],
 ["Psychologie et comportements humains",["psych-fr"]],
 ["Santé publique, épidémiologie et santé mentale",["shs","uness"]],
 ["Biodiversité animale, végétale, fongique et santé-environnement",["fungi","uelall"]],
 ["Pharmacoéconomie et liens d’intérêts",["pharmbas","ethique"]]],
11:[
 ["Bassin, périnée, vaisseaux et nerfs pelviens",["pelvis","l1atlas","anat-trunk"]],
 ["Vessie, rectum et appareil génital féminin",["pelvis","anat-renal","anat-genital"]],
 ["Sein",[]],
 ["Histologie de la reproduction féminine et masculine",["anat-genital","histo"]],
 ["Organogenèse génitale et différenciation sexuelle",["organo","embryo","anat-gamete"]],
 ["Unité fœto-placentaire et tératogenèse",["embryo","anat-implant","anat-gastr"]],
 ["Croissance du système musculosquelettique",["organo","anat-leg","anat-osteo"]]],
12:[
 ["Développement cranio-facial et crêtes neurales",["embryo","organo"]],
 ["Odontogenèse, dentinogenèse, amélogenèse et éruption",[]],
 ["Ostéologie du crâne et de la face",["anat-osteo","anat-head","l1atlas"]],
 ["Myologie de la tête et du cou ; orbite",["anat-muscle","anat-head","l1atlas"]],
 ["Cavité nasale, sinus et oreille",["anat-airway","anat-senses","l1atlas"]],
 ["Pharynx, larynx, trachée et cavité buccale",["anat-airway","anat-digest"]],
 ["Régions cervicales et glandes salivaires",["submand","l1atlas","anat-head"]]],
13:[
 ["Formes galéniques et contrôle du médicament",["galen","unesspharm"]],
 ["Opérations pharmaceutiques",["bpf","unesspharm"]],
 ["Bon usage du médicament",["pharmbas","interact"]],
 ["Conception du médicament",["preclin","unesspharm"]]],
14:[
 ["Prévision des réactions et cinétique",["kinetics","thermo"]],
 ["Synthèses et mécanismes réactionnels",["kinetics","organic"]],
 ["Synthèse et hémisynthèse du médicament",["unesspharm"]],
 ["Plantes et médicaments",["unesspharm"]]]
};
const unitResources=id=>[...new Set((courseGroups[id]||[]).flatMap(g=>g[1]))].map(k=>catalog[k]).filter(Boolean);
const directFlashResources=Object.values(catalog).filter(r=>r.flash);
resource("radio","Notions de dose et effets des rayonnements ionisants","ASNR · documentation scientifique","https://recherche-expertise.asnr.fr/sites/default/files/2023-03/risques%20rayonnements%20ionisants%20situation%20accidentelle.pdf#page=6",{type:"Document institutionnel",status:"Complément partiel",note:"Notions de dose ; document consacré aux situations accidentelles, pas un cours complet de biophysique."});
ses("survival","Glossaire d'épidémiologie et de recherche médicale","https://sesstim.univ-amu.fr/fr/page/glossaire-epidemiologie-et-recherche-medicale",{type:"Glossaire",note:"Définitions dont les courbes de survie ; pas de cours complet."});
resource("dent","Ressources pédagogiques d'odontologie","UNESS · UNSOF","https://www.uness.fr/node/44",{type:"Catalogue universitaire",note:"Piste documentaire pour la spécialité dentaire ; support ciblé d'odontogenèse non identifié."});
resource("coev","Les espèces exotiques envahissantes","Planet-Vie · École normale supérieure","https://planet-vie.ens.fr/thematiques/ecologie/especes-invasives/les-especes-exotiques-envahissantes",{type:"Article pédagogique",note:"Complément sur l'écologie et les interactions entre espèces."});
courseGroups[3][6][1].push("radio");
courseGroups[4][4][1].push("survival");

courseGroups[10][7][1].push("coev");
resource("odonto-lyon","Odontogenèse — support de cours","Université Claude Bernard Lyon 1","https://clarolineconnect.univ-lyon1.fr/clarolinepdfplayerbundle/pdf/7175891",{type:"Diaporama de cours (PDF)",status:"Université française · autre année",note:"Support FGSO2, 2022–2023. Couvre le développement dentaire ; complément de spécialité, pas un cours PASS officiel.",document:"https://clarolineconnect.univ-lyon1.fr/clarolinepdfplayerbundle/pdf/7175891"});
courseGroups[12][1][1].push("odonto-lyon","dent");
courseGroups[11][2][1].push("anat-genital");
// Référencement par discipline : aucune numérotation nationale uniforme.
const generalSubjects={
1:{short:"Biochimie & chimie",name:"Biomolécules, génétique moléculaire, métabolisme et chimie"},
2:{short:"Physiologie",name:"Fonctions de l’organisme et régulations"},
3:{short:"Biophysique",name:"Fluides, électricité, optique, rayonnements et milieu intérieur"},
4:{short:"Biostatistiques",name:"Probabilités, statistiques et méthodes d’analyse"},
5:{short:"Anatomie",name:"Anatomie générale et descriptive des appareils"},
7:{short:"Anglais",name:"Cours de langue expliqués en français"},
8:{short:"Pharmacologie",name:"Sciences et bon usage du médicament"},
9:{short:"Biologie cellulaire & histologie",name:"Cellule, tissus, reproduction et développement"},
10:{short:"SHS & santé publique",name:"Éthique, sciences humaines, épidémiologie et santé"},
11:{short:"Reproduction & développement",name:"Petit bassin, embryologie, maïeutique et kinésithérapie"},
12:{short:"Tête, cou & odontologie",name:"Anatomie cranio-faciale et bases dentaires"},
13:{short:"Sciences pharmaceutiques",name:"Formes galéniques, produits de santé et conception"},
14:{short:"Chimie du médicament",name:"Réactions chimiques, synthèse et substances thérapeutiques"}
};
const generalExtra={
2:[["Physiologie rénale et hydrominérale",["phy-renal","phy-home"]],["Physiologie musculaire, motricité et sens",["phy-muscle","phy-motor","phy-sens","muscle-ens"]]],
5:[["Anatomie topographique du tronc, de la tête et du cou",["anat-head","anat-trunk"]],["Organes lymphoïdes et anatomie immunitaire",["anat-immun"]],["Anatomie sensorielle",["anat-senses"]]],
9:[["Tri, synthèse et dégradation des protéines",["bc-protein","bc-proteolyse","bc-golgi","bc-routing"]],["Transport et échanges cellulaires",["bc-transport","bc-vesicles","bc-signal"]]]
};
const generalGroups=id=>[...(tutorGroups[id]||[]),...(courseGroups[id]||[]),...(generalExtra[id]||[])];
const courseResources=(id,mode="general")=>[...new Set((mode==="amu"?(courseGroups[id]||[]):generalGroups(id)).flatMap(g=>g[1]))].map(k=>catalog[k]).filter(Boolean);
// Références françaises complémentaires aux exercices d’ostéologie historiques.
const frenchPilotRef={axial:"anat-osteo",thorax:"anat-osteo",shoulder:"anat-arm",arm:"anat-arm",pelvis:"anat-leg",leg:"anat-leg"};

for(const r of Object.values(catalog)){if(r.id.startsWith("phy-")||r.id.startsWith("bc-")||r.id.startsWith("bio-prot")||r.id.startsWith("bio-adn"))r.embed=r.url;}
const facultyPrograms=[
 ["Aix-Marseille Université",AMU,"Programme et informations officielles"],
 ["Université de Montpellier","https://facmedecine.umontpellier.fr/etudiants-inscrits/?avia-element-paging=19","Organisation et enseignements PASS"],
 ["Université Paris Cité","https://u-paris.fr/sante/wp-content/uploads/sites/19/2026/02/Acce%25CC%2580s-Sante%25CC%2581-PASS-JPO-7-fe%25CC%2581vrier-2026.pdf","Présentation officielle des enseignements (2026)"],
 ["Université Claude Bernard Lyon 1","https://moodle.univ-lyon1.fr/pluginfile.php/2963516/mod_forum/attachment/80161/PASS%20Lyon-Est%20rentre%CC%81e%202026-2027.pdf?forcedownload=1","Présentation de rentrée Lyon Est 2026–2027"],
 ["Université de Lille","https://ufr3s.univ-lille.fr/fileufr3s/user_upload/ufr3s-formations/pass-las/pass/2026-01-pass-majeure-mineure-v2.pdf","Contenus et répartition des ECTS"],
 ["Université de Tours / Orléans","https://www.univ-orleans.fr/fr/ufr-sante/formations/acces-sante/tutorat-acces-sante","Matières enseignées (présentation du tutorat)"]
];

// Livrets publics PASS/LAS de Rennes: originaux, consultation uniquement, sans copie.
const rennes=(id,title,path,scope)=>{const url="https://tutoratrennais.fr/images/Livrets/2025-2026/"+path;return resource(id,title,"Tutorat rennais · "+scope+" 2025–2026",url,{type:"Livret de révision (PDF)",status:"Tutorat · 2025–2026",note:"Fiches, explications et exercices ; ressource de tutorat, non cours officiel. Programme de Rennes de l’année indiquée ; vérifier les notions exigées dans sa faculté. Le PDF reste hébergé par le tutorat et n’est pas reproduit.",document:url})};
rennes("ren-bio","Livret de biochimie et biologie moléculaire","VF_25-26_-_Livret_des_Tuteurs_Biochimie.pdf","PASS");
rennes("ren-chem","Livret de chimie","VF_25-26_-_Livret_des_Tuteurs_Chimie.pdf","PASS");
rennes("ren-phys","Livret de biophysique et physiologie","S2-PASS/25-26_-_Livret_des_tuteurs_UE6_VF_c.pdf","PASS");
rennes("ren-stats","Livret de biostatistiques","VF_25-26_-_Livret_des_Tuteurs_UE4.pdf","PASS");
rennes("ren-anat","Livret d’anatomie","VF_25-26_-_Livret_des_tuteurs_Anat_.pdf","LAS");
rennes("ren-cell","Livret de biologie cellulaire","VF_25-26_-_Livret_des_tuteurs_Biocell.pdf","LAS");
rennes("ren-pharm","Livret de pharmacologie","VF_25-26_-_Livret_des_tuteurs_Pharmaco.pdf","PASS/LAS");
rennes("ren-shs","Livret de sciences humaines et sociales","VF_25-26_-_Livret_des_tuteurs_UE3.pdf","PASS");
rennes("ren-mmr","Livret de spécialité médecine, maïeutique et rééducation","S2-PASS/25-26_-_Livret_des_Tuteurs_-_UE_81_spe_MMR_-_VF_c.pdf","PASS");
rennes("ren-odonto","Livret de spécialité odontologie","S2-Commun/25-26_-_Livret_des_tuteurs_UE82_odonto_-_VF_c.pdf","PASS/LAS");
rennes("ren-pharma","Livret de spécialité pharmacie","S2-Commun/Livret_des_Tutrices_-_UE_83_Pharmacie_-_2025-2026_-_VF_c.pdf","PASS/LAS");
rennes("ren-phys-las","Livret de physiologie","VF_25-26_-_Livret_des_tuteurs_Physio_.pdf","LAS");
const tutorGroups=Object.fromEntries(Object.entries({1:["ren-bio","ren-chem"],2:["ren-phys","ren-phys-las"],3:["ren-phys"],4:["ren-stats"],5:["ren-anat"],8:["ren-pharm"],9:["ren-cell"],10:["ren-shs"],11:["ren-mmr"],12:["ren-odonto"],13:["ren-pharma"],14:["ren-pharma","ren-chem"]}).map(([id,ids])=>[id,[["Livrets de révision du tutorat (Rennes)",ids]]]));
resource("enz-ens","Cinétique enzymatique","Planet-Vie · École normale supérieure","https://planet-vie.ens.fr/thematiques/cellules-et-molecules/enzymologie/la-cinetique-des-enzymes-michaeliennes-et-l-equation",{type:"Article pédagogique universitaire",status:"Cours francophone"});
resource("optique","Bases de l’optique géométrique","Unisciel · Sillages","https://ressources.unisciel.fr/sillages/physique/optique_geo_1a_mpsi/res/optique_bases_optique_geometrique.pdf",{type:"Polycopié PDF",note:"Cours d’optique, niveau première année de classe préparatoire ; complément de biophysique.",document:"https://ressources.unisciel.fr/sillages/physique/optique_geo_1a_mpsi/res/optique_bases_optique_geometrique.pdf"});
resource("org-meca","Mécanismes en chimie organique","Unisciel · L2 chimie organique","https://ressources.unisciel.fr/L2_chimie_organique/co/module_L2_chimie_organique_13.html",{type:"Cours universitaire",note:"Support de niveau licence 2 ; approfondissement facultatif en chimie organique."});
courseGroups[1][3][1].push("enz-ens");
courseGroups[3][1][1].push("optique");
courseGroups[14][1][1].push("org-meca");
// Références supplémentaires des fiches de chapitres (27/12/2026).
resource("asnr-unites","Les unités de mesure des rayonnements ionisants","ASNR · Recherche et expertise","https://recherche-expertise.asnr.fr/savoir-comprendre/dialogue-pedagogie/unites-mesure",{type:"Fiche institutionnelle"});
resource("secret-droit","Droits des personnes malades et usagers du système de santé","Légifrance · Code de la santé publique","https://www.legifrance.gouv.fr/codes/id/LEGISCTA000006154977/",{type:"Texte juridique",note:"Vérifier la version en vigueur des articles et les dispositions applicables."});
resource("mammaire-ref","L’anatomie du sein","Institut national du cancer","https://en-www.cancer.fr/personnes-malades/les-cancers/sein/comprendre-les-cancers-du-sein/anatomie-du-sein",{type:"Dossier institutionnel"});
resource("dent-developpement","Le développement des dents","Universités de Fribourg, Lausanne et Berne · Embryology.ch","https://embryology.ch/fr/organogenese/systeme-digestif/face-partie-superieure-intestin-anterieur/developpement-dents.html",{type:"Cours universitaire"});
resource("plantes-ansm","Plantes médicinales — Pharmacopée française","ANSM","https://archive.ansm.sante.fr/var/ansm_site/storage/original/application/db4888b0c367709470e4bb26a546fb46.pdf",{type:"Document institutionnel",note:"Archive ; vérifier les monographies et textes actuellement applicables."});
