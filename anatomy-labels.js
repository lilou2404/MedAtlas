/* French anatomical vocabulary. Model IDs from Marrow. French reference:
   Pierre Bonnet, Anatomie humaine (ULiège), https://e-publish.uliege.be/anatomie/
   Terms are editorial translations, not a medical faculty certification. */
const labels = {};
function add(s){for(const line of s.trim().split('\n')){const [key,label]=line.split('|');labels[key]=label}}
add(`
atlas|Atlas (C1)
axis|Axis (C2)
calcaneus|Calcanéus
capitate-bone|Os capitatum
cervical-vertebrae|Vertèbres cervicales
clavicle|Clavicule
coccyx|Coccyx
costal-cartilages|Cartilages costaux
cricoid-cartilage|Cartilage cricoïde
cuboid-bone|Os cuboïde
ethmoid-bone|Os ethmoïde
femur|Fémur
fibula|Fibula (péroné)
frontal-bone|Os frontal
hamate-bone|Os hamatum
hip-bone|Os coxal
humerus|Humérus
hyoid-bone|Os hyoïde
inferior-nasal-concha-bone|Cornet nasal inférieur
intermediate-cuneiform-bone|Os cunéiforme intermédiaire
lacrimal-bone|Os lacrymal
laryngeal-cartilages|Cartilages du larynx
lateral-cuneiform-bone|Os cunéiforme latéral
lumbar-vertebrae|Vertèbres lombaires
lunate-bone|Os lunatum
mandible|Mandibule
maxilla|Maxillaire
medial-cuneiform-bone|Os cunéiforme médial
metacarpals|Métacarpiens
metatarsals|Métatarsiens
nasal-bone|Os nasal
nasal-cartilages|Cartilages nasaux
navicular-bone|Os naviculaire
occipital-bone|Os occipital
ossicles|Osselets de l’ouïe
palatine-bone|Os palatin
parietal-bone|Os pariétal
patella|Patella (rotule)
phalanges-of-foot|Phalanges du pied
phalanges-of-hand|Phalanges de la main
pisiform-bone|Os pisiforme
radius|Radius
ribs|Côtes
sacrum|Sacrum
scaphoid-bone|Os scaphoïde
scapula|Scapula (omoplate)
sesamoid-bones-of-foot|Os sésamoïdes du pied
sphenoid-bone|Os sphénoïde
sternum|Sternum
talus|Talus
teeth|Dents
temporal-bone|Os temporal
thoracic-vertebrae|Vertèbres thoraciques
thyroid-cartilage|Cartilage thyroïde
tibia|Tibia
trapezium-bone|Os trapèze
trapezoid-bone|Os trapézoïde
triquetrum-bone|Os triquetrum
ulna|Ulna (cubitus)
vomer|Vomer
zygomatic-bone|Os zygomatique
abducens-nerve|Nerf abducens (VI)
accessory-nerve|Nerf accessoire (XI)
amygdala|Amygdale cérébrale
axillary-nerve|Nerf axillaire
basal-ganglia|Noyaux gris centraux
brachial-plexus|Plexus brachial
cerebellum|Cervelet
cerebral-white-matter|Substance blanche cérébrale
common-fibular-nerve|Nerf fibulaire commun
eye|Œil
facial-nerve|Nerf facial (VII)
femoral-nerve|Nerf fémoral
frontal-lobe|Lobe frontal
glossopharyngeal-nerve|Nerf glossopharyngien (IX)
hippocampus|Hippocampe
hypoglossal-nerve|Nerf hypoglosse (XII)
hypothalamus|Hypothalamus
insula|Insula
intercostal-nerves|Nerfs intercostaux
lacrimal-apparatus|Appareil lacrymal
limbic-lobe|Lobe limbique
median-nerve|Nerf médian
medulla-oblongata|Moelle allongée (bulbe rachidien)
midbrain|Mésencéphale
minor-nerves-abdomen|Autres nerfs de l’abdomen (groupe)
minor-nerves-back|Autres nerfs du dos (groupe)
minor-nerves-lower-limb|Autres nerfs du membre inférieur (groupe)
minor-nerves-pelvis|Autres nerfs du pelvis (groupe)
minor-nerves-thorax|Autres nerfs du thorax (groupe)
minor-nerves-upper-limb|Autres nerfs du membre supérieur (groupe)
musculocutaneous-nerve|Nerf musculocutané
obturator-nerve|Nerf obturateur
occipital-lobe|Lobe occipital
oculomotor-nerve|Nerf oculomoteur (III)
olfactory-nerve|Nerf olfactif (I)
optic-nerve|Nerf optique (II)
parietal-lobe|Lobe pariétal
pons|Pont
pudendal-nerve|Nerf pudendal
radial-nerve|Nerf radial
sciatic-nerve|Nerf sciatique
spinal-cord|Moelle épinière
spinal-nerve-roots|Racines des nerfs spinaux
sympathetic-trunk|Tronc sympathique
temporal-lobe|Lobe temporal
thalamus|Thalamus
tibial-nerve|Nerf tibial
trigeminal-nerve|Nerf trijumeau (V)
trochlear-nerve|Nerf trochléaire (IV)
ulnar-nerve|Nerf ulnaire
vagus-nerve|Nerf vague (X)
vestibulocochlear-nerve|Nerf vestibulocochléaire (VIII)
aorta|Aorte
axillary-artery|Artère axillaire
azygos-vein|Veine azygos
basilic-vein|Veine basilique
brachial-artery|Artère brachiale
brachiocephalic-veins|Veines brachiocéphaliques
cardiac-veins|Veines cardiaques
carotid-arteries|Artères carotides
cephalic-vein|Veine céphalique
cerebral-arteries|Artères cérébrales
coeliac-trunk|Tronc cœliaque
coronary-arteries|Artères coronaires
dorsalis-pedis-artery|Artère dorsale du pied
dural-venous-sinuses|Sinus veineux de la dure-mère
facial-artery|Artère faciale
femoral-artery|Artère fémorale
femoral-vein|Veine fémorale
great-saphenous-vein|Grande veine saphène
heart|Cœur
heart-valves|Valves cardiaques
hepatic-portal-vein|Veine porte hépatique
hepatic-veins|Veines hépatiques
iliac-arteries|Artères iliaques
iliac-veins|Veines iliaques
inferior-vena-cava|Veine cave inférieure
jugular-veins|Veines jugulaires
median-cubital-vein|Veine médiane du coude
mesenteric-arteries|Artères mésentériques
minor-vessels-abdomen|Autres vaisseaux de l’abdomen (groupe)
minor-vessels-back|Autres vaisseaux du dos (groupe)
minor-vessels-head|Autres vaisseaux de la tête (groupe)
minor-vessels-lower-limb|Autres vaisseaux du membre inférieur (groupe)
minor-vessels-neck|Autres vaisseaux du cou (groupe)
minor-vessels-pelvis|Autres vaisseaux du pelvis (groupe)
minor-vessels-thorax|Autres vaisseaux du thorax (groupe)
minor-vessels-upper-limb|Autres vaisseaux du membre supérieur (groupe)
palmar-arches|Arcades palmaires
popliteal-artery|Artère poplitée
pulmonary-arteries|Artères pulmonaires
pulmonary-veins|Veines pulmonaires
radial-artery|Artère radiale
renal-vessels|Vaisseaux rénaux
small-saphenous-vein|Petite veine saphène
subclavian-arteries|Artères subclavières
subclavian-veins|Veines subclavières
superficial-temporal-artery|Artère temporale superficielle
superior-vena-cava|Veine cave supérieure
tibial-arteries|Artères tibiales
ulnar-artery|Artère ulnaire
vertebral-artery|Artère vertébrale
adrenal-gland|Glande surrénale
bronchi|Bronches
colon|Côlon
duodenum|Duodénum
epiglottis|Épiglotte
gallbladder|Vésicule biliaire
kidney|Rein
liver|Foie
lungs|Poumons
male-reproductive-ducts|Voies génitales masculines (groupe)
oesophagus|Œsophage
omentum|Omentum (épiploon)
pancreas|Pancréas
parathyroid-glands|Glandes parathyroïdes
penis|Pénis
pharynx|Pharynx
pineal-gland|Glande pinéale
pituitary-gland|Hypophyse
prostate|Prostate
salivary-glands|Glandes salivaires
small-intestine|Intestin grêle
soft-palate|Voile du palais
stomach|Estomac
testis|Testicule
thyroid-gland|Glande thyroïde
tongue|Langue
trachea|Trachée
ureter|Uretère
urethra|Urètre
urinary-bladder|Vessie
vermiform-appendix|Appendice vermiforme
breast|Sein
cervix|Col de l’utérus
mammary-gland|Glande mammaire
ovary|Ovaire
uterine-tube|Trompe utérine
uterus|Utérus
vagina|Vagin
lymph-nodes-abdomen|Nœuds lymphatiques de l’abdomen
lymph-nodes-head|Nœuds lymphatiques de la tête
lymph-nodes-lower-limb|Nœuds lymphatiques du membre inférieur
lymph-nodes-neck|Nœuds lymphatiques du cou
lymph-nodes-pelvis|Nœuds lymphatiques du pelvis
lymph-nodes-thorax|Nœuds lymphatiques du thorax
lymph-nodes-upper-limb|Nœuds lymphatiques du membre supérieur
spleen|Rate
thymus|Thymus
tonsils|Tonsilles (amygdales)
ankle-ligaments|Ligaments de la cheville
anterior-cruciate-ligament|Ligament croisé antérieur
elbow-joint-capsule|Capsule articulaire du coude
hip-joint-capsule|Capsule articulaire de la hanche
intercostal-membranes|Membranes intercostales
interosseous-membranes|Membranes interosseuses
intervertebral-discs|Disques intervertébraux
knee-collateral-ligaments|Ligaments collatéraux du genou
knee-joint-capsule|Capsule articulaire du genou
laryngeal-ligaments|Ligaments du larynx
ligaments-back|Ligaments du dos (groupe)
ligaments-lower-limb|Ligaments du membre inférieur (groupe)
ligaments-pelvis|Ligaments du pelvis (groupe)
ligaments-thorax|Ligaments du thorax (groupe)
ligaments-upper-limb|Ligaments du membre supérieur (groupe)
menisci|Ménisques
posterior-cruciate-ligament|Ligament croisé postérieur
pubic-symphysis|Symphyse pubienne
sacral-ligaments|Ligaments du sacrum
shoulder-joint-capsule|Capsule articulaire de l’épaule
spinal-ligaments|Ligaments de la colonne vertébrale
temporomandibular-joint|Articulation temporo-mandibulaire
skin|Peau
abductor-hallucis|Muscle abducteur de l’hallux
abductor-pollicis-longus|Muscle long abducteur du pouce
adductor-brevis|Muscle court adducteur
adductor-longus|Muscle long adducteur
adductor-magnus|Muscle grand adducteur
adductor-minimus|Muscle petit adducteur
adductor-pollicis|Muscle adducteur du pouce
anconeus|Muscle anconé
biceps-brachii|Muscle biceps brachial
biceps-femoris|Muscle biceps fémoral
brachialis|Muscle brachial
brachioradialis|Muscle brachioradial
bucinator|Muscle buccinateur
calcaneal-tendon|Tendon calcanéen (d’Achille)
coracobrachialis|Muscle coracobrachial
deltoid|Muscle deltoïde
diaphragm|Diaphragme
digastric|Muscle digastrique
erector-spinae|Muscles érecteurs du rachis
extensor-carpi-radialis-brevis|Muscle court extenseur radial du carpe
extensor-carpi-radialis-longus|Muscle long extenseur radial du carpe
extensor-carpi-ulnaris|Muscle extenseur ulnaire du carpe
extensor-digiti-minimi|Muscle extenseur du petit doigt
extensor-digitorum|Muscle extenseur des doigts
extensor-digitorum-longus|Muscle long extenseur des orteils
extensor-hallucis-longus|Muscle long extenseur de l’hallux
extensor-indicis|Muscle extenseur de l’index
extensor-pollicis-brevis|Muscle court extenseur du pouce
extensor-pollicis-longus|Muscle long extenseur du pouce
external-abdominal-oblique|Muscle oblique externe de l’abdomen
extra-ocular-muscles|Muscles extraoculaires
facial-expression-muscles|Muscles de la mimique
fibularis-brevis|Muscle court fibulaire
fibularis-longus|Muscle long fibulaire
fibularis-tertius|Muscle troisième fibulaire
flexor-carpi-radialis|Muscle fléchisseur radial du carpe
flexor-carpi-ulnaris|Muscle fléchisseur ulnaire du carpe
flexor-digitorum-longus|Muscle long fléchisseur des orteils
flexor-digitorum-profundus|Muscle fléchisseur profond des doigts
flexor-digitorum-superficialis|Muscle fléchisseur superficiel des doigts
flexor-hallucis-longus|Muscle long fléchisseur de l’hallux
flexor-pollicis-longus|Muscle long fléchisseur du pouce
frontalis|Ventre frontal de l’occipitofrontal
gastrocnemius|Muscle gastrocnémien
gemelli-and-obturators|Muscles jumeaux et obturateurs (groupe)
gluteus-maximus|Muscle grand glutéal (grand fessier)
gluteus-medius|Muscle moyen glutéal (moyen fessier)
gluteus-minimus|Muscle petit glutéal (petit fessier)
gracilis|Muscle gracile
hypothenar-muscles|Muscles hypothénariens
iliacus|Muscle iliaque
iliotibial-tract|Tractus iliotibial
infrahyoid-muscles|Muscles infra-hyoïdiens
infraspinatus|Muscle infra-épineux
inguinal-ligament|Ligament inguinal
intercostal-muscles|Muscles intercostaux
internal-abdominal-oblique|Muscle oblique interne de l’abdomen
laryngeal-muscles|Muscles du larynx
lateral-pterygoid|Muscle ptérygoïdien latéral
latissimus-dorsi|Muscle grand dorsal
levator-scapulae|Muscle élévateur de la scapula
longus-capitis|Muscle long de la tête
longus-colli|Muscle long du cou
masseter|Muscle masséter
medial-pterygoid|Muscle ptérygoïdien médial
occipitalis|Ventre occipital de l’occipitofrontal
orbicularis-oculi|Muscle orbiculaire de l’œil
orbicularis-oris|Muscle orbiculaire de la bouche
palmaris-longus|Muscle long palmaire
pectineus|Muscle pectiné
pectoralis-major|Muscle grand pectoral
pectoralis-minor|Muscle petit pectoral
pelvic-floor|Muscles du plancher pelvien (groupe)
pharyngeal-constrictors|Muscles constricteurs du pharynx
piriformis|Muscle piriforme
plantaris|Muscle plantaire
platysma|Muscle platysma
popliteus|Muscle poplité
pronator-quadratus|Muscle carré pronateur
pronator-teres|Muscle rond pronateur
psoas-major|Muscle grand psoas
pyramidalis|Muscle pyramidal
quadratus-lumborum|Muscle carré des lombes
rectus-abdominis|Muscle droit de l’abdomen
rectus-anterior-capitis|Muscle droit antérieur de la tête
rectus-femoris|Muscle droit fémoral
rectus-lateralis-capitis|Muscle droit latéral de la tête
rhomboids|Muscles rhomboïdes
sartorius|Muscle sartorius
scalenes|Muscles scalènes
semimembranosus|Muscle semi-membraneux
semitendinosus|Muscle semi-tendineux
serratus-anterior|Muscle dentelé antérieur
serratus-posterior|Muscles dentelés postérieurs
small-deep-back-muscles|Petits muscles profonds du dos (groupe)
small-muscles-of-foot|Petits muscles du pied (groupe)
small-muscles-of-hand|Petits muscles de la main (groupe)
soleus|Muscle soléaire
splenius-capitis|Muscle splénius de la tête
splenius-colli|Muscle splénius du cou
sternocleidomastoid|Muscle sternocléidomastoïdien
subclavius|Muscle subclavier
suboccipital-muscles|Muscles suboccipitaux
subscapularis|Muscle subscapulaire
supinator|Muscle supinateur
suprahyoid-muscles|Muscles supra-hyoïdiens
supraspinatus|Muscle supra-épineux
temporalis|Muscle temporal
teres-major|Muscle grand rond
teres-minor|Muscle petit rond
thenar-muscles|Muscles thénariens
tibialis-anterior|Muscle tibial antérieur
tibialis-posterior|Muscle tibial postérieur
tongue-muscles|Muscles de la langue
transversospinales|Muscles transversaires épineux
transversus-abdominis|Muscle transverse de l’abdomen
trapezius|Muscle trapèze
triceps-brachii|Muscle triceps brachial
vastus-intermedius|Muscle vaste intermédiaire
vastus-lateralis|Muscle vaste latéral
vastus-medialis|Muscle vaste médial
zygomaticus-major|Muscle grand zygomatique
`);
export {labels};
export const systems={
 skeletal:['Squelette','#e9d8b8'],
 muscular:['Muscles','#b55c68'],
 ligaments:['Articulations et ligaments','#c4d2dc'],
 nervous:['Système nerveux et sens','#e6b849'],
 vascular:['Cœur et vaisseaux','#c85967'],
 organs:['Organes','#9c789e'],
 lymphoid:['Organes lymphoïdes','#4aab86'],
 skin:['Peau','#d2a792']
};
const organGroups={
 respiratory:'bronchi epiglottis lungs pharynx trachea',
 digestive:'colon duodenum gallbladder liver oesophagus omentum pancreas salivary-glands small-intestine soft-palate stomach tongue vermiform-appendix',
 urinary:'kidney ureter urethra urinary-bladder',
 endocrine:'adrenal-gland parathyroid-glands pineal-gland pituitary-gland thyroid-gland',
 reproductive:'male-reproductive-ducts penis prostate testis breast cervix mammary-gland ovary uterine-tube uterus vagina',
 lymphoid:'spleen thymus tonsils'
};
export const organNames={all:'Tous les organes',respiratory:'Appareil respiratoire',digestive:'Appareil digestif',urinary:'Appareil urinaire',endocrine:'Glandes endocrines',reproductive:'Appareil reproducteur',lymphoid:'Organes lymphoïdes'};
export function organGroup(id){return Object.keys(organGroups).find(k=>organGroups[k].split(' ').includes(id))||'all'}
export function vesselType(id){if(id==='heart'||id==='heart-valves')return 'heart';if(/vein|vena-cava|venous/.test(id))return 'vein';if(/arter|coeliac|aorta|palmar-arches/.test(id))return 'artery';return 'other'}
export const regionNames={all:'Corps entier',head:'Tête',neck:'Cou',thorax:'Thorax',abdomen:'Abdomen',pelvis:'Pelvis',back:'Dos','upper-limb':'Membres supérieurs','lower-limb':'Membres inférieurs'};
// Questions limitées aux structures bien individualisées et aux noms usuels.
export const quizIds=new Set(`atlas axis calcaneus clavicle femur fibula frontal-bone humerus mandible maxilla patella radius ribs sacrum scapula sternum talus tibia ulna
cerebellum frontal-lobe occipital-lobe parietal-lobe temporal-lobe spinal-cord pons midbrain medulla-oblongata optic-nerve trigeminal-nerve facial-nerve vagus-nerve brachial-plexus median-nerve radial-nerve ulnar-nerve sciatic-nerve femoral-nerve tibial-nerve
aorta heart superior-vena-cava inferior-vena-cava brachial-artery femoral-artery radial-artery ulnar-artery femoral-vein great-saphenous-vein hepatic-portal-vein
lung lungs kidney liver stomach pancreas colon small-intestine trachea bronchi urinary-bladder ureter thyroid-gland spleen thymus uterus ovary testis prostate gallbladder
deltoid biceps-brachii triceps-brachii trapezius diaphragm rectus-abdominis pectoralis-major latissimus-dorsi rectus-femoris sartorius gastrocnemius soleus gluteus-maximus tibialis-anterior
anterior-cruciate-ligament posterior-cruciate-ligament pubic-symphysis intervertebral-discs menisci`.split(/\s+/));
export const reference='https://e-publish.uliege.be/anatomie/';
export const normalize=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
