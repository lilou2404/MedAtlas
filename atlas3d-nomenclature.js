/* MedAtlas — recoupement terminologique 27/12/2026.
   Les identifiants TAH renvoient à des entrées français/anglais mises en
   correspondance par leur identité latine, dans la nomenclature en cours
   hébergée par l'Université de Fribourg. Les termes français usuels ont été
   adaptés, et les synonymes du carpe recoupés avec l'Académie de médecine.
   Ce fichier ne constitue pas une validation des maillages ni des exercices.
   Source TAH CC BY-SA 4.0 : https://ifaa.unifr.ch/Public/TNAEntryPage/
*/
export const reviewDate='27 décembre 2026';
export const tahUrl=id=>'https://ifaa.unifr.ch/Public/TNAEntryPage/auto/unit/FR/TAH'+id+'%20Unit%20FR.htm';
const anm=q=>'https://www.academie-medecine.fr/le-dictionnaire/index.php?q='+encodeURIComponent(q);
const ids={};
function add(text){for(const line of text.trim().split('\n')){let [id,key,label,family]=line.split('|');ids[key]={id:Number(id),label,family};}}
add(`
802|atlas
813|axis
882|body of sternum
1200|calcaneus|Calcanéum (calcanéus)
1008|capitate|Capitatum (grand os)
919|clavicle
1220|cuboid bone
622|ethmoid
1102|femur
1160|fibula
422|frontal bone
1009|hamate
1029|hip bone
931|humerus
640|inferior nasal concha
1218|intermediate cuneiform bone
644|lacrimal bone
1219|lateral cuneiform bone
1002|lunate
726|mandible
878|manubrium
656|maxilla
1217|medial cuneiform bone
648|nasal bone
1215|navicular bone of foot
453|occipital bone
696|palatine bone
403|parietal bone
1131|patella
1004|pisiform
960|radius
828|sacrum
1000|scaphoid
896|scapula
490|sphenoid bone
1179|talus
544|temporal bone
1136|tibia
1005|trapezium
1007|trapezoid
1003|triquetrum
980|ulna
651|vomer
883|xiphoid process
715|zygomatic bone
2126|abductor hallucis
2033|abductor pollicis brevis|Muscle court abducteur du pouce
2028|abductor pollicis longus
2097|adductor brevis
2096|adductor longus
2098|adductor magnus
2099|adductor minimus
2002|anconeus
1997|brachialis
2018|brachioradialis
2118|calcaneal tendon|Tendon calcanéen (tendon d’Achille)
1996|coracobrachialis
1693|corrugator supercilii
1701|depressor anguli oris|Muscle abaisseur de l’angle de la bouche
1708|depressor labii inferioris|Muscle abaisseur de la lèvre inférieure
2020|extensor carpi radialis brevis
2019|extensor carpi radialis longus
2024|extensor carpi ulnaris
2023|extensor digiti minimi|Muscle extenseur du petit doigt
2021|extensor digitorum
2108|extensor digitorum longus
2124|extensor hallucis brevis|Muscle court extenseur de l’hallux
2110|extensor hallucis longus
2031|extensor indicis
2029|extensor pollicis brevis
2030|extensor pollicis longus
2112|fibularis brevis
2111|fibularis longus
2109|fibularis tertius|Muscle troisième fibulaire
2007|flexor carpi radialis
2137|flexor digitorum brevis|Muscle court fléchisseur des orteils
2015|flexor digitorum profundus
2012|flexor digitorum superficialis
2123|flexor hallucis longus
2034|flexor pollicis brevis|Muscle court fléchisseur du pouce
2016|flexor pollicis longus
1678|frontalis
2084|gemellus inferior
2083|gemellus superior
2076|gluteus maximus
2077|gluteus medius
2078|gluteus minimus
2100|gracilis
2073|iliacus
1796|iliocostalis cervicis|Muscle ilio-costal du cou
2144|iliotibial tract|Tractus ilio-tibial
1719|inferior head of lateral pterygoid|Muscle ptérygoïdien latéral · chef inférieur|Muscle ptérygoïdien latéral
1987|infraspinatus
2115|lateral head of gastrocnemius
1776|latissimus dorsi
1706|levator labii superioris|Muscle élévateur de la lèvre supérieure
1779|levator scapulae
1895|linea alba|Ligne blanche
1801|longissimus capitis|Muscle longissimus de la tête
1800|longissimus cervicis|Muscle longissimus du cou
1798|longissimus thoracis|Muscle longissimus du thorax
2116|medial head of gastrocnemius
1720|medial pterygoid
1712|mentalis
1814|multifidus cervicis|Muscle multifide du cou
1812|multifidus lumborum|Muscle multifide lombaire
1813|multifidus thoracis|Muscle multifide du thorax
1684|nasalis
1745|obliquus capitis inferior|Muscle oblique inférieur de la tête
1744|obliquus capitis superior|Muscle oblique supérieur de la tête
1755|omohyoid|Muscle omo-hyoïdien
2037|opponens pollicis|Muscle opposant du pouce
1698|orbicularis oris
2008|palmaris longus
2095|pectineus
1841|pectoralis minor
2081|piriformis
2119|plantaris
2120|popliteus
1683|procerus
2017|pronator quadratus
2074|psoas major
2085|quadratus femoris
1900|quadratus lumborum
1874|rectus abdominis
1742|rectus capitis posterior major|Muscle grand droit postérieur de la tête
1743|rectus capitis posterior minor|Muscle petit droit postérieur de la tête
2088|rectus femoris
1777|rhomboid major
1778|rhomboid minor
1703|risorius
2086|sartorius
1734|scalenus anterior|Muscle scalène antérieur
1735|scalenus medius|Muscle scalène moyen
1736|scalenus posterior|Muscle scalène postérieur
2106|semimembranosus
1818|semispinalis capitis|Muscle semi-épineux de la tête
1817|semispinalis cervicis|Muscle semi-épineux du cou
1816|semispinalis thoracis|Muscle semi-épineux du thorax
2105|semitendinosus
1843|serratus anterior
1780|serratus posterior inferior
1781|serratus posterior superior
2117|soleus
1803|spinalis thoracis|Muscle épineux du thorax
1808|splenius capitis
1809|splenius cervicis
1738|sternocleidomastoid
1754|sternohyoid|Muscle sterno-hyoïdien
1758|sternothyroid|Muscle sterno-thyroïdien
1842|subclavius|Muscle subclavier
1991|subscapularis
1718|superior head of lateral pterygoid|Muscle ptérygoïdien latéral · chef supérieur|Muscle ptérygoïdien latéral
2027|supinator
1985|supraspinatus
1716|temporalis
1990|teres major
1989|teres minor
1759|thyrohyoid|Muscle thyro-hyoïdien
2107|tibialis anterior
2121|tibialis posterior
1892|transversus abdominis
2092|vastus intermedius
2091|vastus lateralis
2093|vastus medialis
1704|zygomaticus major
1705|zygomaticus minor
1993|long head of biceps brachii
1994|short head of biceps brachii
1999|long head of triceps brachii
2000|lateral head of triceps brachii
2001|medial head of triceps brachii
2103|long head of biceps femoris
2104|short head of biceps femoris
2128|medial head of flexor hallucis brevis
2129|lateral head of flexor hallucis brevis
2039|oblique head of adductor pollicis|Muscle adducteur du pouce · chef oblique|Muscle adducteur du pouce
2040|transverse head of adductor pollicis|Muscle adducteur du pouce · chef transverse|Muscle adducteur du pouce
2131|oblique head of adductor hallucis|Muscle adducteur de l’hallux · chef oblique|Muscle adducteur de l’hallux
2132|transverse head of adductor hallucis|Muscle adducteur de l’hallux · chef transverse|Muscle adducteur de l’hallux
1847|external intercostal
`);
const ord=['first','second','third','fourth','fifth','sixth','seventh','eighth','ninth','tenth','eleventh','twelfth'];
function numbered(suffix,arr,start=0){arr.forEach((id,i)=>{if(id)ids[ord[start+i]+' '+suffix]={id}})}
numbered('cervical vertebra',[10670,10691,10697,11912,818],2);
numbered('thoracic vertebra',[10711,10712,10714,10715,10716,10802,10821,10822,10823,10824,10825,10826]);
numbered('lumbar vertebra',[10827,10828,10829,10830,10831]);
numbered('rib',[870,874,10841,10832,10833,10834,10835,10836,10837,8573,8574,8575]);
numbered('metacarpal bone',[10846,10847,10859,10863,10877]);
numbered('metatarsal bone',[10895,10896,10897,10898,10899]);
const finger=['thumb','index finger','middle finger','ring finger','little finger'],toe=['big toe','second toe','third toe','fourth toe','little toe'];
for(const [digits,batch] of [[finger,[[10879,10868,10882,10883,10884],[0,10885,10886,10888,10889],[10890,10891,10892,10893,10894]]],[toe,[[10900,10901,10902,10903,10904],[0,10905,10906,10907,10908],[10910,10911,10918,10919,10920]]]])for(let i=0;i<3;i++)digits.forEach((digit,j)=>{if(batch[i][j])ids[['proximal','middle','distal'][i]+' phalanx of '+digit]={id:batch[i][j]}});
const anmKeys={lunate:'lunatum',capitate:'capitatum',triquetrum:'triquétrum',hamate:'lunatum',calcaneus:'calcanéum',brachioradialis:'brachio-radial'};
const connective={'calcaneal tendon':'Tendon','iliotibial tract':'Fascia','linea alba':'Structure fibreuse','flexor retinaculum of wrist':'Rétinaculum','posterior layer of thoracolumbar fascia':'Fascia'};
export function terminology(key){
 const item=ids[key];
 return {...item,reviewed:!!item,termSource:item?tahUrl(item.id):null,academySource:anmKeys[key]?anm(anmKeys[key]):null,tissueLabel:connective[key]||null};
}
