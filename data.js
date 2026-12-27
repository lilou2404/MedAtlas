const AMU="https://smpm.univ-amu.fr/formations/acces-etudes-sante/pass";
const AMU5="https://smpm.univ-amu.fr/sites/default/files/ressources_docs/PASS%20UE%205%20Anatomie%202026-2027.pdf";
const OPEN="https://openstax.org/books/anatomy-and-physiology-2e/pages/";
const sources={axial:{title:"OpenStax · Anatomy and Physiology 2e, §7.1",url:OPEN+"7-1-divisions-of-the-skeletal-system"},thorax:{title:"OpenStax · §7 — Chapter Review",url:OPEN+"7-chapter-review"},shoulder:{title:"OpenStax · §8.1 — Pectoral girdle",url:OPEN+"8-1-the-pectoral-girdle"},arm:{title:"OpenStax · §8.2 — Bones of the upper limb",url:OPEN+"8-2-bones-of-the-upper-limb"},pelvis:{title:"OpenStax · §8.3 — Pelvic girdle and pelvis",url:OPEN+"8-3-the-pelvic-girdle-and-pelvis"},leg:{title:"OpenStax · §8.4 — Bones of the lower limb",url:OPEN+"8-4-bones-of-the-lower-limb"}};
const units=[
{id:1,s:1,name:"Atome, biomolécules, génome, bioénergétique, métabolisme",short:"Biochimie & chimie",color:"lavender",icon:"flask"},
{id:2,s:1,name:"Physiologie",short:"Physiologie",color:"green",icon:"activity"},
{id:3,s:1,name:"Organisation des appareils et systèmes",short:"Biophysique & systèmes",color:"blue",icon:"layers"},
{id:4,s:1,name:"Évaluation des méthodes d’analyse appliquées aux sciences de la vie et de la santé",short:"Biostatistiques",color:"peach",icon:"chart"},
{id:5,s:1,name:"Anatomie",short:"Anatomie",color:"lavender",icon:"bone"},
{id:6,s:0,name:"Mineure disciplinaire",short:"Mineure",color:"blue",icon:"book"},
{id:7,s:1,name:"Anglais",short:"Anglais",color:"green",icon:"book"},
{id:8,s:2,name:"Médicament et santé",short:"Pharmacologie",color:"peach",icon:"pill"},
{id:9,s:2,name:"La cellule et les tissus",short:"Biologie cellulaire & histologie",color:"blue",icon:"layers"},
{id:10,s:2,name:"Sciences humaines et sociales, santé et biodiversité, métiers de la santé",short:"SHS & santé publique",color:"green",icon:"book"},
{id:11,s:2,name:"Petit bassin féminin, reproduction, développement et masso-kinésithérapie",short:"Spécialité 11",color:"lavender",icon:"activity"},
{id:12,s:2,name:"Tête et cou, croissance et développement morphofacial",short:"Spécialité 12",color:"peach",icon:"bone"},
{id:13,s:2,name:"Médicaments et autres produits de santé",short:"Spécialité 13",color:"blue",icon:"pill"},
{id:14,s:2,name:"Bases chimiques du médicament",short:"Spécialité 14",color:"green",icon:"flask"}];
const chapters=[
{id:"base",name:"Bases anatomiques : squelette, articulations et muscles",lesson:"axial"},
{id:"pelv1",name:"Squelette du membre pelvien — 1/2",lesson:"leg"},
{id:"pelv2",name:"Squelette du membre pelvien — 2/2",lesson:"pelvis"},
{id:"digest1",name:"Digestif : pharynx, œsophage, estomac"},
{id:"digest2",name:"Digestif : duodénum, intestin grêle, gros intestin"},
{id:"digest3",name:"Glandes annexes du tube digestif et rate"},
{id:"thor1",name:"Squelette du membre thoracique — 1/2",lesson:"shoulder"},
{id:"thor2",name:"Squelette du membre thoracique — 2/2",lesson:"arm"},
{id:"circu",name:"Appareil circulatoire"},
{id:"respi",name:"Appareil respiratoire"},
{id:"genf",name:"Appareil génital féminin et endocrinien"},
{id:"urine",name:"Appareil urinaire et génital masculin"},
{id:"nerv1",name:"Innervation : moelle spinale, tronc cérébral, cervelet"},
{id:"nerv2",name:"Innervation : cerveau"},
{id:"nerv3",name:"Innervation : méninges, système nerveux périphérique"},
{id:"nerv4",name:"Innervation : système nerveux végétatif et voies de conduction"}];
const minors=["Droit","Sciences de la vie","STAPS","Physique-chimie","Psychologie","Économie-gestion","Anthropologie","Sciences infirmières"];
const bones=[
{id:"skull",name:"Crâne",region:"Tête et tronc",desc:"Ensemble osseux de la tête : la boîte crânienne protège l’encéphale et les os de la face structurent le visage.",src:"axial",view:"both"},
{id:"mandible",name:"Mandibule",region:"Tête et tronc",desc:"Os de la mâchoire inférieure, mobile au niveau des articulations temporo-mandibulaires.",src:"thorax",view:"front"},
{id:"clavicle",name:"Clavicule",region:"Membre supérieur",desc:"Os en S de la ceinture scapulaire, situé en avant de l’épaule, entre le sternum et la scapula.",src:"shoulder",view:"front"},
{id:"scapula",name:"Scapula (omoplate)",region:"Membre supérieur",desc:"Os plat triangulaire de la face postérieure de l’épaule. Sa cavité glénoïdale reçoit la tête humérale.",src:"shoulder",view:"back"},
{id:"sternum",name:"Sternum",region:"Tête et tronc",desc:"Os plat médian de la paroi thoracique antérieure, composé du manubrium, du corps et du processus xiphoïde.",src:"thorax",view:"front"},
{id:"ribs",name:"Côtes",region:"Tête et tronc",desc:"Douze paires d’os courbes participant à la cage thoracique. Les côtes 11 et 12 sont flottantes.",src:"thorax",view:"both"},
{id:"spine",name:"Rachis",region:"Tête et tronc",desc:"Colonne vertébrale comprenant 24 vertèbres mobiles, auxquelles s’ajoutent le sacrum et le coccyx.",src:"axial",view:"both"},
{id:"humerus",name:"Humérus",region:"Membre supérieur",desc:"Os unique du bras, entre l’épaule et le coude.",src:"arm",view:"both"},
{id:"radius",name:"Radius",region:"Membre supérieur",desc:"Os latéral de l’avant-bras en position anatomique, du côté du pouce.",src:"arm",view:"both"},
{id:"ulna",name:"Ulna (cubitus)",region:"Membre supérieur",desc:"Os médial de l’avant-bras en position anatomique, du côté du petit doigt.",src:"arm",view:"both"},
{id:"carpals",name:"Carpe",region:"Membre supérieur",desc:"Ensemble de huit os formant le poignet.",src:"arm",view:"both"},
{id:"metacarpals",name:"Métacarpe",region:"Membre supérieur",desc:"Ensemble des cinq os situés entre le carpe et les phalanges de la main.",src:"arm",view:"both"},
{id:"fingers",name:"Phalanges de la main",region:"Membre supérieur",desc:"Quatorze os des doigts : deux pour le pouce et trois pour chacun des autres doigts.",src:"arm",view:"both"},
{id:"hip",name:"Os coxal",region:"Bassin et membre inférieur",desc:"Os pair de la ceinture pelvienne, issu de la fusion de l’ilium, de l’ischium et du pubis.",src:"pelvis",view:"both"},
{id:"sacrum",name:"Sacrum",region:"Bassin et membre inférieur",desc:"Os médian du bassin, entre les deux os coxaux, situé à la partie inférieure de la colonne vertébrale.",src:"pelvis",view:"both"},
{id:"femur",name:"Fémur",region:"Bassin et membre inférieur",desc:"Os unique de la cuisse, s’articulant avec l’os coxal et le tibia au niveau de la hanche et du genou.",src:"leg",view:"both"},
{id:"patella",name:"Patella (rotule)",region:"Bassin et membre inférieur",desc:"Os sésamoïde situé en avant du genou, dans le tendon du quadriceps.",src:"leg",view:"front"},
{id:"tibia",name:"Tibia",region:"Bassin et membre inférieur",desc:"Os médial et principal os porteur de la jambe.",src:"leg",view:"both"},
{id:"fibula",name:"Fibula (péroné)",region:"Bassin et membre inférieur",desc:"Os fin latéral de la jambe, parallèle au tibia.",src:"leg",view:"both"},
{id:"tarsals",name:"Tarse",region:"Bassin et membre inférieur",desc:"Ensemble de sept os de la partie postérieure du pied, dont le talus et le calcanéus.",src:"leg",view:"both"},
{id:"metatarsals",name:"Métatarse",region:"Bassin et membre inférieur",desc:"Ensemble de cinq os reliant le tarse aux phalanges des orteils.",src:"leg",view:"both"},
{id:"toes",name:"Phalanges du pied",region:"Bassin et membre inférieur",desc:"Os des orteils, au nombre de quatorze dans chaque pied.",src:"leg",view:"both"}];
const lessons={
axial:{title:"Organisation du squelette",src:"axial",sections:[["Les deux divisions","Le squelette axial constitue l’axe central du corps : crâne, colonne vertébrale et cage thoracique. Le squelette appendiculaire correspond aux membres et aux ceintures qui les rattachent à l’axe."],["Fonctions","Le squelette soutient le corps, protège des organes et sert de point d’appui aux muscles. Les os participent au stockage minéral ; la moelle osseuse rouge produit des cellules sanguines."],["Repères","Chez l’adulte, le décompte conventionnel est de 206 os : 80 dans le squelette axial et 126 dans le squelette appendiculaire."]]},
shoulder:{title:"Ceinture scapulaire",src:"shoulder",sections:[["Clavicule","Os en S qui relie le manubrium sternal à l’acromion. Il maintient l’épaule à distance du thorax."],["Scapula","Os plat triangulaire situé à l’arrière du thorax. La cavité glénoïdale s’articule avec la tête de l’humérus."],["Articulation","Les deux os constituent la ceinture scapulaire de chaque côté ; celle-ci rattache le membre supérieur au squelette axial."]]},
arm:{title:"Os du membre supérieur",src:"arm",sections:[["Bras et avant-bras","Le bras contient l’humérus. L’avant-bras contient le radius, latéral, et l’ulna, médial, en position anatomique."],["Main","Le carpe comprend huit os, le métacarpe cinq et les phalanges quatorze ; le pouce possède deux phalanges et chaque autre doigt en a trois."],["À retenir","On compte trente os par membre supérieur libre, sans inclure les os de la ceinture scapulaire."]]},
pelvis:{title:"Ceinture pelvienne et bassin",src:"pelvis",sections:[["Les os coxaux","De chaque côté, l’ilium, l’ischium et le pubis fusionnent pour former un os coxal. L’acétabulum accueille la tête du fémur."],["Le bassin osseux","Il associe les deux os coxaux, le sacrum et le coccyx. Les os coxaux se rejoignent en avant au niveau de la symphyse pubienne."],["Fonctions","La structure transmet les charges du tronc aux membres inférieurs et participe à la protection des organes pelviens."]]},
leg:{title:"Os du membre inférieur",src:"leg",sections:[["Cuisse et jambe","Le fémur constitue la cuisse. Le tibia est médial et la fibula latérale au niveau de la jambe."],["Genou","La patella se situe en avant de l’articulation du genou et s’articule avec le fémur."],["Pied","Le tarse regroupe sept os, le métatarse cinq et les orteils quatorze phalanges. Il existe trente os par membre inférieur libre."]]},
thorax:{title:"Cage thoracique",src:"thorax",sections:[["Sternum","Le sternum comprend le manubrium, le corps et le processus xiphoïde."],["Côtes","Les douze paires de côtes s’articulent en arrière avec les vertèbres thoraciques. Les sept premières rejoignent directement le sternum par leur cartilage costal ; les deux dernières paires ne s’y rattachent pas."],["Fonctions","La cage thoracique contribue à la protection du cœur et des poumons. Elle participe aux mouvements respiratoires."]]}};
const questions=[
["Quel ensemble appartient au squelette axial ?",["Crâne","Fémur","Scapula","Sternum","Radius"],[0,3],"Le crâne et le sternum font partie du squelette axial ; les os des membres et de leurs ceintures sont appendiculaires.","axial"],
["Concernant la ceinture scapulaire, quelles propositions sont exactes ?",["Elle comprend la clavicule","Elle comprend la scapula","Elle comprend le fémur","La scapula est située en arrière du thorax","La clavicule se situe en avant de l’épaule"],[0,1,3,4],"Clavicule antérieure et scapula postérieure constituent la ceinture scapulaire.","shoulder"],
["Quels os appartiennent à l’avant-bras ?",["Humérus","Ulna","Radius","Tibia","Scapula"],[1,2],"L’avant-bras contient le radius et l’ulna ; l’humérus appartient au bras.","arm"],
["En position anatomique, le radius est…",["Latéral","Médial","Du côté du pouce","Un os de la cuisse","Un os de l’avant-bras"],[0,2,4],"Le radius est l’os latéral de l’avant-bras, du côté du pouce.","arm"],
["Parmi ces affirmations concernant la main, lesquelles sont vraies ?",["Le carpe compte huit os","Le métacarpe compte cinq os","Le pouce a trois phalanges","La main compte quatorze phalanges","Le carpe est situé au niveau du genou"],[0,1,3],"La main possède huit os carpiens, cinq métacarpiens et quatorze phalanges. Le pouce en possède deux.","arm"],
["Quels éléments composent le bassin osseux ?",["Deux os coxaux","Sacrum","Coccyx","Humérus","Sternum"],[0,1,2],"Le bassin osseux associe les deux os coxaux, le sacrum et le coccyx.","pelvis"],
["Concernant l’os coxal, quelles affirmations sont exactes ?",["Il inclut l’ilium","Il inclut l’ischium","Il inclut le pubis","Il forme le poignet","Il est pair"],[0,1,2,4],"L’os coxal est pair et résulte de la fusion de l’ilium, de l’ischium et du pubis.","pelvis"],
["Quels os appartiennent à la jambe, au sens anatomique ?",["Fémur","Tibia","Fibula","Humérus","Radius"],[1,2],"La jambe est située entre le genou et la cheville et comprend le tibia et la fibula.","leg"],
["Concernant les os du membre inférieur…",["Le fémur est situé dans la cuisse","Le tibia est médial","La fibula est latérale","La patella est située en avant du genou","Le tibia est un os du bras"],[0,1,2,3],"Le fémur est l’os de la cuisse ; le tibia et la fibula sont les os de la jambe. La patella est antérieure au genou.","leg"],
["Quels nombres sont exacts pour un pied ?",["Sept os du tarse","Cinq métatarsiens","Quatorze phalanges","Huit os du tarse","Deux métatarsiens"],[0,1,2],"Le tarse compte sept os, le métatarse cinq et les orteils quatorze phalanges.","leg"],
["Quels éléments appartiennent à la cage thoracique ?",["Sternum","Côtes","Vertèbres thoraciques","Fémur","Carpe"],[0,1,2],"La cage thoracique associe côtes, sternum et vertèbres thoraciques.","thorax"],
["À propos du sternum…",["Il comporte un manubrium","Il comporte un corps","Il comporte un processus xiphoïde","Il est situé à l’arrière du thorax","Il appartient au squelette axial"],[0,1,2,4],"Le sternum est médian et antérieur ; il comprend trois régions et appartient au squelette axial.","thorax"],
["À propos des côtes, que faut-il retenir ?",["Il existe habituellement douze paires","Les 11e et 12e paires sont flottantes","Elles protègent notamment les poumons","Elles appartiennent au squelette appendiculaire","Elles sont liées aux vertèbres thoraciques"],[0,1,2,4],"Les douze paires de côtes forment une partie de la cage thoracique ; les deux dernières paires sont flottantes.","thorax"],
["Quelles fonctions sont associées au squelette ?",["Soutien du corps","Protection des organes","Participation au mouvement","Réserve minérale","Production de bile"],[0,1,2,3],"Le squelette soutient, protège et permet les mouvements en lien avec les muscles ; il héberge des réserves minérales.","axial"],
["Concernant le décompte conventionnel des os adultes…",["Le total est de 206","Le squelette axial compte 80 os","Le squelette appendiculaire compte 126 os","Le squelette axial compte 126 os","Les membres font partie du squelette appendiculaire"],[0,1,2,4],"Le décompte conventionnel de l’adulte comprend 80 os axiaux et 126 appendiculaires, soit 206.","axial"],
["Quels éléments appartiennent au membre supérieur libre ?",["Humérus","Carpe","Métacarpe","Os coxal","Ulna"],[0,1,2,4],"Les os du membre supérieur libre incluent humérus, radius, ulna et os de la main.","arm"],
["Quelle(s) proposition(s) décrit/décrivent la scapula ?",["Os plat","Os triangulaire","Elle appartient à la ceinture scapulaire","Os de la cheville","Elle s’articule avec l’humérus"],[0,1,2,4],"La scapula est un os plat triangulaire de la ceinture scapulaire ; sa cavité glénoïdale reçoit la tête humérale.","shoulder"],
["Le membre inférieur libre comprend…",["Fémur","Patella","Tarse","Tibia","Clavicule"],[0,1,2,3],"Le fémur, la patella, le tibia, la fibula et les os du pied appartiennent au membre inférieur libre.","leg"]
].map((q,i)=>({id:"q"+i,q:q[0],choices:q[1],correct:q[2],explain:q[3],src:q[4]}));
const flashcards=bones.map(b=>({id:"f-"+b.id,front:b.desc,back:b.name,src:b.src})).concat([
{id:"f-axial",front:"Combien d’os dans le squelette axial adulte (décompte conventionnel) ?",back:"80 os",src:"axial"},
{id:"f-append",front:"Combien d’os dans le squelette appendiculaire ?",back:"126 os",src:"axial"},
{id:"f-ribs-num",front:"Combien de paires de côtes dans l’organisation habituelle ?",back:"12 paires",src:"thorax"},
{id:"f-hand",front:"Combien de phalanges dans chaque main ?",back:"14",src:"arm"},
{id:"f-pelvis",front:"Quels os forment le bassin osseux ?",back:"Deux os coxaux, sacrum et coccyx.",src:"pelvis"},
{id:"f-sternum-parts",front:"Quelles sont les trois parties du sternum ?",back:"Manubrium, corps et processus xiphoïde.",src:"thorax"}]);
