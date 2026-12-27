/* MedAtlas — fiches pédagogiques originales. Les références du catalogue sont
   liées chapitre par chapitre ; aucune reproduction de support protégé.
   Synthèses de révision, à relire avec les enseignants et le cours local. */
const chapterSheets={};
function defineSheets(ue,raw){
 const groups=[...(courseGroups[ue]||[]),...(generalExtra[ue]||[])];
 const blocks=raw.trim().split(/\n\s*§\s*\n/);
 if(blocks.length!==groups.length)throw Error('Chapitres '+ue+' : '+blocks.length+' / '+groups.length);
 chapterSheets[ue]=blocks.map((block,i)=>{
  const [title,resourceIds]=groups[i];
  const rows=block.trim().split('\n').map(l=>l.split('|'));
  const line=k=>rows.find(r=>r[0]===k)?.slice(1)||[];
  const q=line('Q');
  return {id:ue+'-'+String(i+1).padStart(2,'0'),ue,order:i+1,title,intro:line('I')[0],sections:rows.filter(r=>r[0]==='S').map(r=>[r[1],r[2]]),flow:line('D'),key:line('K')[0],question:{text:q[0],choices:q.slice(1,4),explanation:q[4]},refs:[...new Set([...resourceIds,...line('R')])].filter(k=>catalog[k])};
 });
}
defineSheets(1,`
I|Comprendre la structure de la matière permet de prévoir comment les biomolécules s'associent et réagissent.
S|L'atome|Un noyau contient des protons et des neutrons ; les électrons occupent des orbitales. Le numéro atomique Z est le nombre de protons, le nombre de masse A celui des nucléons. Des isotopes ont le même Z mais un nombre de neutrons différent. Un ion a perdu ou gagné un ou plusieurs électrons.
S|Configuration électronique|Les électrons se répartissent par niveaux et sous-niveaux d'énergie. Les électrons de valence gouvernent une grande partie de la réactivité. L'électronégativité décrit la tendance d'un atome engagé dans une liaison à attirer les électrons.
S|Les liaisons|Une liaison covalente implique un partage d'électrons ; une liaison ionique repose sur l'attraction entre charges opposées. Une covalence polarisée crée des charges partielles. Les interactions de van der Waals, liaisons hydrogène et interactions hydrophobes stabilisent les assemblages biologiques.
K|Ne confonds pas nombre de masse et masse atomique moyenne, ni liaison polaire et liaison ionique.
Q|Deux isotopes d'un même élément ont nécessairement…|Le même nombre de protons|Le même nombre de neutrons|Le même nombre de nucléons|Le numéro atomique Z identifie l'élément.
§
I|Les transferts d'énergie, les équilibres et les échanges d'électrons expliquent les réactions en solution.
S|Thermodynamique|À température et pression constantes, ΔG = ΔH − TΔS. Une transformation est thermodynamiquement favorable dans le sens écrit si ΔG est négatif dans les conditions considérées. Cela ne renseigne pas sur sa vitesse. À l'équilibre ΔG = 0.
S|Solutions et acides-bases|C = n/V, avec n en mol et V en L si C est en mol/L. Un acide de Brønsted cède un proton, une base l'accepte. Pour un couple HA/A⁻, pH = pKa + log([A⁻]/[HA]) dans l'approximation usuelle en solution diluée. Un tampon limite les variations de pH.
S|Oxydoréduction|L'oxydation est une perte d'électrons ; la réduction, un gain. L'oxydant accepte les électrons, le réducteur les donne. Une réaction rédox associe deux demi-équations équilibrées en matière et en charges.
K|À pH = pKa, les concentrations des formes acide et base conjuguée sont approximativement égales.
Q|Quelle grandeur indique le caractère favorable d'une réaction à T et P constantes ?|ΔG|La seule énergie d'activation|La seule masse molaire|La thermodynamique et la cinétique sont distinctes.
§
I|La chimie organique étudie les molécules carbonées, leurs fonctions, leur géométrie et leur réactivité.
S|Fonctions|Reconnais les groupes alcool (–OH), aldéhyde (–CHO), cétone (>C=O), acide carboxylique (–COOH), ester (–COOR), amine et amide. Le groupe fonctionnel détermine en partie les propriétés acido-basiques, la polarité et les transformations.
S|Isomérie|Des isomères de constitution ont la même formule brute mais un enchaînement différent. Les stéréoisomères ont le même enchaînement ; les énantiomères sont images miroir non superposables, les diastéréoisomères ne le sont pas. R/S et E/Z décrivent la configuration selon des règles de priorité.
S|Effets électroniques|L'effet inductif se transmet par les liaisons σ ; la conjugaison permet une délocalisation électronique. Un nucléophile apporte un doublet, un électrophile l'accepte. Les flèches courbes représentent le déplacement des électrons.
K|Un centre carbone tétraédrique portant quatre substituants différents est généralement stéréogène ; un composé peut être achiral malgré plusieurs centres.
Q|Deux énantiomères diffèrent par…|Leur configuration spatiale miroir|Leur formule brute|Leur connectivité|Même connectivité, mais images miroir non superposables.
§
I|Les protéines sont des chaînes d'acides aminés dont la conformation conditionne les fonctions.
S|Acides aminés et peptides|Un acide aminé protéinogène possède un groupement amino, carboxyle et une chaîne latérale sur le carbone α (la glycine est achirale). L'état de charge dépend du pH et des pKa. La liaison peptidique unit le carboxyle d'un acide aminé à l'amine du suivant.
S|Niveaux structuraux|La structure primaire est la séquence ; la secondaire décrit notamment hélices α et feuillets β. La tertiaire correspond au repliement global d'une chaîne ; la quaternaire à l'assemblage de plusieurs chaînes. La dénaturation peut perturber le repliement sans couper les liaisons peptidiques.
S|Enzymes|Une enzyme accélère la réaction en diminuant l'énergie d'activation sans modifier l'équilibre. Pour une enzyme michaelienne, v = Vmax[S]/(Km + [S]). Km est la concentration en substrat pour v = Vmax/2 dans ce modèle.
D|Substrat + enzyme|Complexe ES|Produit + enzyme
K|Une enzyme n'est pas consommée par le bilan réactionnel ; Km n'est pas toujours une constante d'affinité au sens strict.
Q|Pour une enzyme michaelienne simple, quand [S] = Km, la vitesse vaut…|Vmax/2|Vmax|0|La substitution dans l'équation donne Vmax × Km/(2Km).
§
I|Les glucides et les lipides assurent des fonctions structurales, énergétiques et de signalisation.
S|Glucides|Les oses comme le glucose peuvent se lier par des liaisons glycosidiques. Le glycogène est un polymère ramifié de glucose servant de réserve chez l'humain. La glycolyse cytosolique transforme un glucose en deux pyruvates avec un bilan net de deux ATP et deux NADH.
S|Lipides|Les triglycérides associent glycérol et trois acides gras ; les phospholipides sont amphiphiles et participent aux membranes. Le cholestérol est un constituant membranaire et précurseur de molécules stéroïdes. La β-oxydation mitochondriale de nombreux acides gras produit notamment acétyl-CoA et coenzymes réduits.
S|Intégration métabolique|Les voies cataboliques dégradent des molécules et fournissent de l'énergie ; les voies anaboliques consomment de l'énergie pour synthétiser. Le cycle de Krebs oxyde l'acétyl-CoA ; les coenzymes réduits alimentent la chaîne respiratoire mitochondriale.
K|La glycolyse a lieu dans le cytosol, le cycle de Krebs principalement dans la matrice mitochondriale.
Q|Quel est le bilan net direct en ATP de la glycolyse par glucose ?|2 ATP|0 ATP|36 ATP|Quatre ATP sont formés, deux sont consommés.
§
I|L'information génétique est stockée et utilisée selon des mécanismes distincts de synthèse et de régulation.
S|Acides nucléiques|ADN et ARN sont constitués de nucléotides (base azotée, sucre, phosphate). L'ADN contient du désoxyribose et de la thymine ; l'ARN du ribose et généralement de l'uracile. Dans l'ADN bicaténaire, A s'apparie avec T et G avec C.
S|Réplication et transcription|La réplication de l'ADN est semi-conservative. Les polymérases synthétisent les acides nucléiques dans le sens 5′→3′. La transcription produit un ARN à partir d'une matrice d'ADN ; chez les eucaryotes, les pré-ARNm peuvent être maturés (coiffe, épissage, polyadénylation).
S|Traduction|Le ribosome lit les codons de l'ARNm ; les ARNt apportent les acides aminés correspondants. Un codon stop termine la traduction. Le code est dégénéré : plusieurs codons peuvent coder le même acide aminé.
D|ADN|Transcription : ARN|Traduction : protéine
K|La réplication copie l'ADN, la transcription produit de l'ARN et la traduction synthétise un polypeptide.
Q|Quel processus utilise directement les codons de l'ARNm ?|La traduction|La réplication|La transcription|Les ribosomes décodent l'ARNm en séquence d'acides aminés.
§
I|La bioénergétique décrit les conversions qui permettent à la cellule de produire et d'utiliser l'ATP.
S|Couplage énergétique|L'hydrolyse de l'ATP peut être couplée à une réaction défavorable de sorte que la somme des ΔG soit négative. ATP n'est pas une réserve à long terme ; il est continuellement régénéré.
S|Oxydations|NADH et FADH₂ apportent des électrons à la chaîne respiratoire. Leur transfert permet le pompage de protons à travers la membrane mitochondriale interne. Le dioxygène est l'accepteur final dans la respiration aérobie.
S|Phosphorylation oxydative|L'ATP synthase utilise le gradient électrochimique de protons. La phosphorylation au niveau du substrat, en revanche, transfère directement un phosphate d'un intermédiaire vers l'ADP ou le GDP. L'efficacité dépend du couplage et des conditions cellulaires.
D|Oxydation des nutriments|Coenzymes réduits|Gradient H⁺|ATP synthase
K|Un gradient de protons combine une différence de concentration et une différence de potentiel électrique.
Q|Quel mécanisme alimente directement l'ATP synthase mitochondriale ?|Le flux de protons selon leur gradient électrochimique|La réplication de l'ADN|La diffusion du glucose à travers la membrane|Le couplage chimiosmotique convertit l'énergie du gradient.
`);
defineSheets(2,`
I|Le cœur génère un débit sanguin dont la distribution est adaptée aux besoins des tissus.
S|Cycle cardiaque|La diastole est la phase de relâchement et de remplissage ventriculaire ; la systole permet l'éjection. Les valves s'ouvrent et se ferment passivement en fonction des gradients de pression. Le nœud sinusal initie habituellement l'activité électrique.
S|Débit et pression|Le débit cardiaque est DC = fréquence cardiaque × volume d'éjection systolique. Le débit dans un territoire est lié au gradient de pression et à la résistance. Les artérioles régulent une grande partie de la résistance vasculaire.
S|Régulation|Le baroréflexe ajuste rapidement l'activité sympathique et parasympathique lorsque la pression artérielle varie. Les reins participent à la régulation plus lente par le contrôle du volume extracellulaire. Le retour veineux influence le remplissage et, dans certaines limites, l'éjection.
D|Remplissage|Contraction isovolumétrique|Éjection|Relaxation isovolumétrique
K|Le débit cardiaque est un volume par unité de temps, et non une pression.
Q|Si la fréquence est de 75/min et le volume d'éjection de 70 mL, quel est le débit ?|5,25 L/min|1,07 L/min|145 L/min|75 × 70 = 5 250 mL/min.
§
I|Les neurones codent et transmettent l'information par des signaux électriques et chimiques.
S|Potentiel membranaire|Il résulte des gradients ioniques et des perméabilités sélectives. Au repos, la perméabilité au K⁺ est généralement importante. La pompe Na⁺/K⁺ contribue au maintien des gradients en consommant de l'ATP.
S|Potentiel d'action|Dans un neurone classique, l'ouverture de canaux Na⁺ voltage-dépendants provoque la dépolarisation, puis leur inactivation et l'ouverture de canaux K⁺ contribuent à la repolarisation. La période réfractaire limite la fréquence. La myéline permet une conduction saltatoire entre les nœuds de Ranvier.
S|Synapse|L'arrivée du potentiel d'action peut ouvrir des canaux Ca²⁺ présynaptiques, déclenchant la libération de neurotransmetteurs. Leur effet dépend des récepteurs postsynaptiques. Les potentiels gradués peuvent se sommer.
D|Potentiel d'action|Entrée de Ca²⁺|Libération du médiateur|Réponse postsynaptique
K|Le caractère tout ou rien concerne le potentiel d'action individuel, pas la somme des potentiels postsynaptiques.
Q|Quel ion déclenche directement la libération vésiculaire lors de nombreuses synapses chimiques ?|Ca²⁺|Cl⁻|Fe²⁺|L'entrée présynaptique de Ca²⁺ favorise la fusion des vésicules.
§
I|La digestion transforme les aliments en constituants absorbables et les répartit vers les autres organes.
S|Motricité et sécrétions|Le tube digestif déplace et mélange son contenu. L'estomac sécrète de l'acide et active la pepsine ; le pancréas exocrine apporte enzymes et bicarbonates ; la bile facilite l'émulsification des lipides mais n'est pas une enzyme.
S|Absorption|L'intestin grêle constitue le site principal d'absorption des nutriments. Les monosaccharides et les acides aminés gagnent surtout le sang portal. Les lipides à longue chaîne sont fréquemment emballés en chylomicrons et gagnent d'abord la lymphe.
S|Contrôle|Le système entérique coordonne plusieurs fonctions locales. Les systèmes autonomes et les hormones digestives modulent motricité et sécrétion. Le côlon participe à l'absorption d'eau et d'électrolytes et au traitement du contenu résiduel.
K|Distingue digestion (transformation) et absorption (passage à travers l'épithélium).
Q|Quelle sécrétion facilite l'émulsification des graisses ?|La bile|La salive uniquement|Le suc gastrique uniquement|Les sels biliaires rendent les lipides plus accessibles aux lipases.
§
I|Le système endocrinien utilise des messagers circulants pour coordonner les organes.
S|Types d'hormones|Les peptides et de nombreuses hormones hydrosolubles agissent via des récepteurs membranaires. Les hormones stéroïdes et thyroïdiennes agissent notamment via des récepteurs intracellulaires qui modulent l'expression génique.
S|Axes endocriniens|L'hypothalamus contrôle l'antéhypophyse par des facteurs libérés dans le système porte. L'hypophyse sécrète des hormones trophiques qui agissent sur d'autres glandes ; par exemple TSH sur la thyroïde. La neurohypophyse libère notamment l'ADH et l'ocytocine synthétisées dans l'hypothalamus.
S|Rétrocontrôle|Un rétrocontrôle négatif atténue le stimulus initial et stabilise la variable. L'insuline et le glucagon contribuent à la régulation du métabolisme du glucose avec des effets distincts. La réponse dépend du récepteur et du tissu cible.
D|Hypothalamus|Antéhypophyse|Glande cible|Hormone périphérique
K|Une hormone n'agit que sur les cellules disposant des mécanismes de réponse appropriés.
Q|Où l'ADH est-elle synthétisée ?|Dans l'hypothalamus|Dans la thyroïde|Dans la neurohypophyse|Elle est transportée vers la neurohypophyse où elle est libérée.
§
I|La respiration associe ventilation, échanges gazeux, transport sanguin et utilisation tissulaire.
S|Ventilation|La contraction du diaphragme augmente le volume thoracique et favorise l'entrée d'air. Au repos, l'expiration est souvent passive. La ventilation alvéolaire dépend de la fréquence et du volume courant moins l'espace mort.
S|Échanges|Les gaz diffusent selon leurs gradients de pression partielle à travers la membrane alvéolocapillaire. Le rapport ventilation/perfusion influence l'efficacité des échanges. L'oxygène est surtout transporté lié à l'hémoglobine ; le CO₂ principalement sous forme de bicarbonate.
S|Régulation|Les centres respiratoires du tronc cérébral ajustent la ventilation à partir de signaux chimiques et mécaniques. Le CO₂ et le pH contribuent fortement à cette régulation. Les chémorécepteurs périphériques répondent notamment à la baisse importante de la pression artérielle en O₂.
K|La ventilation mobilise de l'air ; la perfusion correspond au débit sanguin pulmonaire.
Q|Le CO₂ sanguin est transporté majoritairement sous forme…|De bicarbonate|De CO₂ uniquement lié à l'hémoglobine|De dioxygène|Le CO₂ est converti en grande partie en HCO₃⁻.
§
I|Le rein filtre le plasma et ajuste la composition des liquides corporels.
S|Néphron|Le glomérule filtre l'eau et les petites molécules, avec une rétention normale de la majeure partie des protéines plasmatiques et des cellules. Le tubule proximal réabsorbe une grande partie du filtrat. L'anse de Henlé contribue au gradient médullaire.
S|Bilan rénal|Excrétion = filtration − réabsorption + sécrétion. Le tubule distal et le canal collecteur ajustent le bilan final. L'ADH augmente la perméabilité à l'eau de certains segments collecteurs ; l'aldostérone favorise notamment la réabsorption du sodium.
S|Homéostasie|Les reins contribuent à l'équilibre acido-basique par la réabsorption du bicarbonate et l'excrétion d'acides. La rénine participe au système rénine-angiotensine-aldostérone, impliqué dans le contrôle du volume et de la pression.
D|Filtration glomérulaire|Réabsorption et sécrétion tubulaires|Urine finale
K|Filtration et excrétion ne sont pas synonymes : une substance filtrée peut être réabsorbée.
Q|Quelle hormone favorise la perméabilité à l'eau du canal collecteur ?|ADH|TSH|Glucagon|Elle favorise l'insertion d'aquaporines dans les cellules cibles.
§
I|La motricité associe commande nerveuse, contraction musculaire et retour sensoriel.
S|Muscle strié|Le potentiel d'action musculaire déclenche la libération de Ca²⁺ à partir du réticulum sarcoplasmique. Le calcium se lie à la troponine et permet l'interaction actine-myosine. L'ATP est nécessaire au cycle des ponts et à la relaxation.
S|Commande motrice|Une unité motrice est formée d'un motoneurone et des fibres musculaires qu'il innerve. Le recrutement d'unités et la fréquence de décharge modulent la force. Le réflexe myotatique participe au maintien de la longueur et du tonus.
S|Sens|Les récepteurs convertissent un stimulus mécanique, lumineux, chimique ou thermique en signal. La proprioception renseigne sur la position et la dynamique des segments corporels. Les centres nerveux intègrent ces informations avec la commande volontaire.
K|La contraction raccourcit les sarcomères par glissement des filaments, qui ne raccourcissent pas eux-mêmes.
Q|Quel élément définit une unité motrice ?|Un motoneurone et toutes les fibres qu'il innerve|Un os et son articulation|Une fibre et toutes les fibres du muscle|Une unité motrice est un ensemble fonctionnel neuromusculaire.
`);
defineSheets(3,`
I|Les propriétés des fluides et des solutions expliquent les échanges de matière dans l'organisme.
S|États et variables|Les états solide, liquide et gazeux se distinguent par leurs propriétés macroscopiques. Les changements d'état s'accompagnent de transferts d'énergie ; pour un gaz idéal, PV = nRT (température absolue). La pression correspond à une force par surface.
S|Solutés et concentration|La molarité est le nombre de moles par litre ; l'osmolarité exprime les particules osmotiquement actives par litre. Une solution idéale de glucose à 0,10 mol/L a environ 0,10 Osm/L, contrairement à un électrolyte dissocié.
S|Osmose|À travers une membrane perméable à l'eau mais pas à certains solutés, le transfert d'eau dépend de la différence de potentiel chimique. La tonicité dépend des solutés effectivement non pénétrants ; elle influence le volume cellulaire.
K|L'osmolarité totale et la tonicité ne sont pas nécessairement identiques.
Q|Dans un modèle idéal, quelle est l'osmolarité d'une solution de glucose à 0,2 mol/L ?|0,2 Osm/L|0,4 Osm/L|2 Osm/L|Le glucose ne se dissocie pas en ions.
§
I|La lumière permet de mesurer des propriétés de la matière grâce à ses interactions avec les molécules.
S|Ondes et optique|La célérité dans le vide vérifie c = λν. Lors du passage entre deux milieux, la fréquence est conservée et la longueur d'onde peut changer. La réfraction suit n₁ sin i = n₂ sin r.
S|Absorption|L'absorbance A = log₁₀(I₀/I). Dans les conditions de Beer-Lambert, A = εlc : elle dépend de l'absorptivité molaire ε, du trajet optique l et de la concentration c. La longueur d'onde doit être choisie pour la molécule étudiée.
S|Mesure|Une gamme d'étalonnage établit la relation entre signal et concentration. Un blanc corrige notamment l'absorption du solvant et de la cuve. La fluorescence correspond à une émission lumineuse après excitation, distincte de l'absorption.
K|La relation de Beer-Lambert est linéaire seulement dans ses conditions de validité.
Q|Si la concentration double en régime de Beer-Lambert, l'absorbance…|Double|Est divisée par deux|Reste toujours constante|A est proportionnelle à c pour ε et l fixés.
§
I|Le pH du milieu intérieur est maintenu par des tampons et la régulation respiratoire et rénale.
S|pH et tampon|pH = −log₁₀(aH⁺). Une variation d'une unité correspond à un facteur dix d'activité en H⁺. Le système bicarbonate/CO₂ joue un rôle majeur pour le milieu extracellulaire.
S|Équilibre respiratoire|Le CO₂ dissous contribue à l'équilibre avec les bicarbonates et les ions H⁺. Une variation de ventilation modifie le CO₂ et peut modifier le pH. Le contrôle respiratoire agit relativement rapidement.
S|Équilibre rénal|Les reins réabsorbent les bicarbonates filtrés et régulent l'excrétion nette d'acides. Les compensations respiratoires ou rénales tendent à atténuer les variations ; elles ne sont pas nécessairement complètes.
K|Le pH est logarithmique : passer de 7 à 6 multiplie approximativement par 10 l'activité en H⁺.
Q|Quel organe régule directement l'élimination du CO₂ ?|Les poumons|La rate|Le pancréas|La ventilation influence l'élimination du CO₂.
§
I|Les différences de potentiel électrique à travers les membranes sont liées au mouvement des ions.
S|Électrostatique|Le potentiel électrique traduit une énergie potentielle par charge ; le champ électrique est lié à son gradient. Le courant est une quantité de charge par temps. Pour un conducteur ohmique, U = RI.
S|Équilibre ionique|L'équation de Nernst donne le potentiel d'équilibre d'un ion : E = RT/(zF) ln([ion]ext/[ion]int), pour la convention potentiel intérieur moins extérieur. Le potentiel réel dépend de plusieurs ions et de leurs perméabilités.
S|Signaux|Une membrane peut être modélisée comme un condensateur avec des conductances ioniques. L'ouverture de canaux modifie les courants et la tension. Les potentiels d'action se propagent sans diminution dans les axones excitables fonctionnels.
K|Le potentiel de Nernst d'un ion n'est pas forcément le potentiel membranaire de repos.
Q|À son potentiel d'équilibre, un ion présente…|Un flux électrochimique net nul à travers une voie perméable|Une concentration forcément égale des deux côtés|Une impossibilité de traverser la membrane|Les effets chimique et électrique s'équilibrent.
§
I|Les lois de la mécanique des fluides décrivent les relations entre pressions, vitesses et débits.
S|Hydrostatique|Dans un fluide au repos de masse volumique constante, la pression augmente avec la profondeur : ΔP = ρgh. La pression s'exprime en pascals (N/m²).
S|Fluides en mouvement|Pour un fluide incompressible, Q = Av ; en régime stationnaire sans fuite, le débit se conserve. Bernoulli relie pression, énergie cinétique et énergie potentielle le long d'une ligne de courant pour un fluide idéal, avec ses hypothèses.
S|Viscosité|Pour un écoulement laminaire établi newtonien dans un tube rigide cylindrique, la loi de Poiseuille donne Q = πr⁴ΔP/(8ηL). Le rayon a un effet très important ; la loi ne décrit pas rigoureusement toutes les situations du réseau sanguin réel.
K|Diviser le rayon par deux divise le débit par seize si tous les autres paramètres sont constants dans le modèle.
Q|Quel paramètre intervient à la puissance quatre dans Poiseuille ?|Le rayon du tube|La longueur|La viscosité|Le débit est proportionnel à r⁴.
§
I|Les phénomènes magnétiques et les ondes électromagnétiques sont à la base de plusieurs techniques physiques.
S|Magnétisme|Des charges en mouvement peuvent produire un champ magnétique. Un moment magnétique placé dans un champ peut subir un couple. Les noyaux possédant un spin non nul peuvent présenter un moment magnétique.
S|Résonance magnétique|Dans un champ B₀, la fréquence de Larmor est proportionnelle à B₀ et au rapport gyromagnétique. Une impulsion radiofréquence peut perturber l'aimantation ; les phénomènes de relaxation T1 et T2 produisent des contrastes.
S|Imagerie|Des gradients de champ permettent le codage spatial en IRM. L'IRM utilise un champ magnétique et des radiofréquences, contrairement au scanner tomodensitométrique qui utilise des rayons X.
K|IRM et scanner sont des modalités différentes ; l'IRM usuelle n'utilise pas de rayonnements ionisants.
Q|Quel phénomène caractérise la RMN ?|La résonance de moments magnétiques nucléaires dans un champ|La désintégration de tous les noyaux|L'absorption exclusive des rayons X|La fréquence de résonance dépend du champ et du noyau.
§
I|Les grandeurs de radioprotection distinguent activité, énergie déposée et effet biologique pondéré.
S|Rayonnements|Les particules α, β et les photons X/γ peuvent ioniser la matière. Leur pénétration dépend de leur nature et de leur énergie. La loi de décroissance radioactive est N(t) = N₀e^(−λt), avec t½ = ln(2)/λ.
S|Unités|L'activité est mesurée en becquerels : 1 Bq = une désintégration par seconde. La dose absorbée est en gray (1 Gy = 1 J/kg). Les doses équivalente et efficace s'expriment en sieverts et utilisent des facteurs de pondération.
S|Principes|La radioprotection repose notamment sur la justification des expositions et leur optimisation. Le temps, la distance et les écrans sont des principes généraux d'exposition externe, à appliquer dans un cadre professionnel adapté.
K|Le Bq, le Gy et le Sv ne sont pas interchangeables et ne décrivent pas la même grandeur.
Q|Quelle unité correspond à une énergie absorbée par unité de masse ?|Le gray|Le becquerel|Le watt|1 Gy = 1 joule par kilogramme.
R|asnr-unites
`);
defineSheets(4,`
I|Avant tout calcul statistique, il faut définir la grandeur mesurée et les limites de la mesure.
S|Mesure|L'écart entre une mesure et une valeur de référence traduit une erreur ; l'incertitude exprime la dispersion des valeurs plausibles. La justesse concerne l'écart systématique et la fidélité la dispersion de mesures répétées.
S|Unités et ordres de grandeur|Les unités doivent être cohérentes. 1 L = 10⁻³ m³, 1 mL = 10⁻³ L. Une analyse dimensionnelle aide à vérifier une formule. Les puissances de dix, logarithmes et exponentielles sont utiles pour décrire des rapports ou des évolutions.
S|Calcul|Une dérivée exprime une vitesse de variation ; une intégrale permet de cumuler une grandeur. Une équation différentielle peut décrire une évolution dépendant de l'état courant, comme une décroissance exponentielle.
K|Une valeur numérique sans unité ni contexte d'incertitude est souvent insuffisante.
Q|Une mesure très répétable mais constamment éloignée de la référence est…|Fidèle mais peu juste|Juste mais peu fidèle|Nécessairement exacte|Un biais systématique peut exister malgré une faible dispersion.
§
I|Les statistiques descriptives résument un échantillon sans prétendre encore généraliser à la population.
S|Variables|Une variable qualitative est nominale ou ordinale ; une quantitative est discrète ou continue. Pour une qualitative, on utilise effectifs et proportions ; pour une quantitative, des indicateurs de position et de dispersion.
S|Position|La moyenne est sensible aux valeurs extrêmes. La médiane coupe une série ordonnée en deux parties de même effectif (selon les conventions de calcul). Les quartiles renseignent sur la distribution ; l'écart interquartile est Q3 − Q1.
S|Dispersion|La variance est une mesure de dispersion quadratique ; l'écart-type est sa racine et possède l'unité de la variable. Histogrammes et boîtes à moustaches facilitent l'examen de la forme et des valeurs atypiques.
K|Une moyenne et un écart-type ne suffisent pas à révéler toutes les caractéristiques d'une distribution.
Q|Quel indicateur de position résiste généralement mieux aux valeurs extrêmes ?|La médiane|La moyenne arithmétique|Le maximum|La médiane dépend de l'ordre plutôt que des distances aux valeurs.
§
I|Les probabilités quantifient l'incertitude sur les événements et les variables aléatoires.
S|Événements|P(A∪B) = P(A)+P(B)−P(A∩B). La probabilité conditionnelle P(A sachant B) = P(A∩B)/P(B), pour P(B)>0. L'indépendance signifie P(A∩B)=P(A)P(B), et non incompatibilité.
S|Lois discrètes|Bernoulli modélise un essai à deux issues ; la binomiale compte les succès de n essais indépendants de même probabilité p. Son espérance est np et sa variance np(1−p). La loi de Poisson peut modéliser certains nombres d'événements.
S|Lois continues|La loi normale est définie par μ et σ² ; Z = (X−μ)/σ suit la normale centrée réduite si X est normale. Une probabilité continue est une aire, et la probabilité d'une valeur exacte est nulle.
K|P(A sachant B) et P(B sachant A) ne sont pas en général égales.
Q|Si A et B sont indépendants avec P(A)=0,5 et P(B)=0,2, P(A∩B) vaut…|0,1|0,7|0,3|Le produit vaut 0,5 × 0,2.
§
I|L'inférence utilise un échantillon pour estimer un paramètre inconnu de population.
S|Estimation|Une statistique calculée sur l'échantillon peut servir d'estimateur. Le biais est la différence entre l'espérance de l'estimateur et la valeur du paramètre. L'erreur standard décrit sa variabilité d'échantillonnage.
S|Intervalle de confiance|Un intervalle à 95 % est construit par une méthode qui, sur de nombreux échantillons répétés dans les mêmes conditions, couvre le vrai paramètre dans 95 % des cas. Il ne signifie pas, en approche fréquentiste, que le paramètre fixe a 95 % de probabilité d'être dans l'intervalle observé.
S|Formule courante|Pour une moyenne et avec conditions appropriées, IC ≈ moyenne ± quantile × erreur standard. Avec σ inconnue et échantillon normal, le quantile de Student est utilisé. La précision augmente généralement avec la taille de l'échantillon.
K|Un intervalle étroit n'exclut pas un biais de sélection ou de mesure.
Q|En conditions comparables, augmenter n tend à…|Réduire l'erreur standard de la moyenne|Doubler systématiquement la moyenne|Augmenter forcément le biais|L'erreur standard vaut σ/√n dans le cas indépendant usuel.
§
I|Les analyses de survie étudient le temps jusqu'à un événement et tiennent compte de suivis incomplets.
S|Temps et censure|Il faut définir l'origine du temps, l'événement et la durée de suivi. Une censure à droite signifie que l'événement n'a pas été observé avant la dernière information ; ce n'est pas une absence définitive d'événement.
S|Fonction de survie|S(t)=P(T>t) est une probabilité de rester sans événement au-delà de t. La médiane de survie correspond au temps où la survie atteint ou passe sous 0,5 lorsqu'elle est estimable.
S|Kaplan-Meier|L'estimateur produit une courbe en escalier, qui diminue aux temps d'événement et ajuste les effectifs à risque après les censures. Il suppose notamment une censure non informative pour l'interprétation habituelle.
K|Une personne censurée contribue à l'effectif à risque jusqu'à son dernier temps observé.
Q|Quand une courbe de Kaplan-Meier diminue-t-elle ?|Lors d'un événement observé|À chaque censure uniquement|À toutes les dates sans exception|Les censures modifient l'effectif à risque sans chute directe de la courbe.
§
I|Un test statistique évalue la compatibilité des données avec une hypothèse nulle, sous un modèle.
S|Hypothèses|L'hypothèse nulle H₀ définit la situation testée. La valeur p est la probabilité, sous H₀ et les hypothèses du test, d'une statistique au moins aussi extrême que celle observée. Le risque α est le taux d'erreur de type I visé ; β est celui de type II pour une alternative donnée.
S|Choix du test|Student compare notamment des moyennes sous certaines conditions ; le χ² d'indépendance compare des effectifs observés et attendus dans un tableau qualitatif avec des conditions d'application. Les échantillons appariés exigent des méthodes adaptées.
S|Corrélation|Pearson résume une association linéaire quantitative ; Spearman repose sur les rangs et mesure une association monotone. Une corrélation ne prouve pas une causalité. Il faut examiner taille d'effet et intervalle de confiance.
K|Une valeur p supérieure à α ne prouve pas l'égalité ; elle indique que H₀ n'est pas rejetée.
Q|Une valeur p de 0,03 représente-t-elle la probabilité que H₀ soit vraie ?|Non|Oui, exactement 3 %|Oui, exactement 97 %|La valeur p est calculée conditionnellement à H₀, pas l'inverse.
`);
defineSheets(5,`
I|L'appareil locomoteur associe des pièces osseuses, des articulations et des muscles reliés au squelette.
S|Repères de description|En position anatomique, le sujet fait face à l'observateur, bras le long du corps et paumes vers l'avant. Les plans sagittal, frontal et transversal permettent de situer les structures. Médial signifie près du plan médian ; proximal signifie plus près de l'origine d'un membre.
S|Ostéologie|Le squelette axial comprend notamment le crâne, la colonne et la cage thoracique. Le squelette appendiculaire comprend les ceintures et les membres. Les os longs comprennent une diaphyse et des épiphyses ; os compact et trabéculaire participent à leur architecture.
S|Arthrologie et myologie|Les articulations fibreuses, cartilagineuses et synoviales se distinguent par leurs structures. Une articulation synoviale possède notamment des surfaces cartilagineuses et une cavité articulaire. Les tendons transmettent la force musculaire ; les ligaments contribuent à stabiliser les articulations.
K|Ne confonds pas ligament (souvent os à os) et tendon (transmission de force du muscle).
Q|Quel plan divise le corps en parties droite et gauche ?|Le plan sagittal|Le plan frontal|Le plan transversal|Le plan sagittal médian sépare les deux moitiés droite et gauche.
§
I|Le membre inférieur assure la mise en charge, la stabilité et la locomotion.
S|Ceinture et cuisse|L'os coxal résulte de l'union de l'ilium, de l'ischium et du pubis. L'acétabulum accueille la tête du fémur. La patella est un os sésamoïde situé dans l'appareil extenseur du genou.
S|Jambe|Le tibia, médial, supporte une grande part de la charge ; la fibula est latérale. Le genou associe notamment les articulations fémorotibiales et fémoropatellaire. Les malléoles participent à la mortaise de la cheville.
S|Pied|Le tarse comprend le talus, le calcanéus, le naviculaire, le cuboïde et trois cunéiformes. Viennent ensuite les cinq métatarsiens et les phalanges. Le talus transmet une grande part de la charge de la jambe au pied.
D|Os coxal|Fémur et patella|Tibia et fibula|Tarse, métatarse, phalanges
K|En anatomie, la jambe est le segment entre genou et cheville, pas tout le membre inférieur.
Q|Quel os est médial dans la jambe ?|Le tibia|La fibula|Le calcanéus|Le tibia est médial ; la fibula est latérale.
§
I|Le tube digestif et les glandes annexes organisent le trajet des aliments et la sécrétion des produits digestifs.
S|Trajet|La cavité orale communique avec le pharynx, puis l'œsophage rejoint l'estomac. L'intestin grêle comporte duodénum, jéjunum et iléon. Le côlon suit le cæcum, puis se poursuit par le rectum et le canal anal.
S|Glandes annexes|Les glandes salivaires sécrètent dans la cavité orale. Le foie produit la bile ; la vésicule biliaire la stocke et la concentre. Le pancréas exocrine déverse ses sécrétions dans le duodénum ; ses îlots endocrines libèrent des hormones dans le sang.
S|Rapports et vascularisation|Le péritoine tapisse notamment la cavité abdominale et recouvre de nombreux viscères. Le système porte hépatique conduit une grande partie du sang veineux digestif vers le foie avant le retour systémique.
D|Bouche|Œsophage|Estomac|Intestin grêle|Côlon et rectum
K|Le foie produit la bile ; la vésicule biliaire n'en est pas le lieu principal de synthèse.
Q|Quel vaisseau conduit du sang digestif vers le foie ?|La veine porte hépatique|La veine pulmonaire|L'artère carotide|Le système porte relie le réseau capillaire digestif au foie.
§
I|Le membre supérieur privilégie la mobilité, la précision et la préhension.
S|Ceinture scapulaire|La clavicule relie le sternum à la scapula. L'articulation glénohumérale unit la tête humérale à la cavité glénoïde. La mobilité de la scapula participe à l'élévation du bras.
S|Bras et avant-bras|L'humérus est l'os du bras. L'ulna est médiale et le radius latéral dans la position anatomique. La pronation et la supination impliquent notamment le déplacement du radius autour de l'ulna.
S|Main|Le carpe comprend huit os répartis en deux rangées ; les métacarpiens sont cinq. Le pouce possède deux phalanges, les autres doigts généralement trois. La première articulation carpométacarpienne favorise l'opposition du pouce.
D|Clavicule et scapula|Humérus|Radius et ulna|Carpe, métacarpiens, phalanges
K|Le radius se situe du côté du pouce en position anatomique.
Q|Quel os de l'avant-bras est latéral en position anatomique ?|Le radius|L'ulna|L'humérus|Le radius est du côté du pouce.
§
I|Le système cardiovasculaire forme deux circuits en série, alimentés par les deux moitiés du cœur.
S|Cœur|Situé dans le médiastin, il comporte deux atriums et deux ventricules. Les valves tricuspide et mitrale séparent atriums et ventricules ; les valves pulmonaire et aortique se situent à l'éjection.
S|Circuits|Le ventricule droit éjecte vers le tronc pulmonaire, les poumons et les veines pulmonaires reviennent à l'atrium gauche. Le ventricule gauche éjecte dans l'aorte ; les veines caves ramènent le sang à l'atrium droit.
S|Vaisseaux et irrigation|Une artère conduit le sang en s'éloignant du cœur, une veine vers celui-ci. Les capillaires assurent les échanges. Les artères coronaires irriguent le myocarde. Les vaisseaux lymphatiques recueillent une partie du liquide interstitiel.
D|Ventricule droit|Poumons|Atrium gauche / ventricule gauche|Organes|Atrium droit
K|Les artères pulmonaires transportent normalement du sang pauvre en O₂ : artère ne veut pas dire sang oxygéné.
Q|Quelle cavité cardiaque éjecte dans l'aorte ?|Ventricule gauche|Atrium droit|Ventricule droit|La valve aortique est à la sortie du ventricule gauche.
§
I|L'appareil respiratoire conduit l'air jusqu'aux zones d'échange avec le sang.
S|Voies aériennes|Le nez et les fosses nasales participent au conditionnement de l'air. Le pharynx est un carrefour ; le larynx protège les voies aériennes et intervient dans la phonation. La trachée se divise en bronches principales.
S|Poumons|Les bronches se ramifient en bronchioles puis vers les unités alvéolaires. Le poumon droit comporte habituellement trois lobes, le gauche deux. Le hile est la zone de passage de structures bronchiques et vasculaires.
S|Plèvre et diaphragme|La plèvre viscérale recouvre le poumon, la pariétale tapisse notamment la paroi thoracique. La cavité pleurale est un espace potentiel. Le diaphragme sépare thorax et abdomen et joue un rôle majeur dans la ventilation.
K|Le poumon gauche a normalement deux lobes, notamment en relation avec la place occupée par le cœur.
Q|Quel feuillet pleural est directement appliqué sur le poumon ?|La plèvre viscérale|La plèvre pariétale|Le péricarde|La plèvre viscérale recouvre le poumon.
§
I|L'appareil génital permet la reproduction ; les glandes endocrines assurent des fonctions de communication hormonale.
S|Appareil génital féminin|Les ovaires produisent les gamètes et des hormones. Les trompes utérines relient le voisinage ovarien à l'utérus ; l'utérus comporte notamment corps et col, puis le vagin s'ouvre dans le vestibule.
S|Appareil génital masculin|Les testicules produisent les spermatozoïdes ; ceux-ci passent par l'épididyme puis le conduit déférent. Les vésicules séminales et la prostate contribuent au liquide séminal.
S|Glandes endocrines|L'hypophyse siège à la base du crâne ; la thyroïde est cervicale, les parathyroïdes habituellement postérieures à elle. Les surrénales surmontent les reins. Le pancréas contient des îlots endocrines.
K|Une glande endocrine libère ses sécrétions vers le milieu intérieur ; une glande exocrine utilise une voie de sécrétion vers une surface ou un conduit.
Q|Dans quelle structure les spermatozoïdes poursuivent-ils leur maturation après le testicule ?|L'épididyme|La vessie|L'uretère|L'épididyme intervient dans la maturation et le stockage.
§
I|Les voies urinaires permettent la formation, le transport, le stockage et l'évacuation de l'urine.
S|Reins|Les reins sont rétro-péritonéaux dans la région lombaire. Le cortex entoure la médulla, organisée notamment en pyramides. L'urine gagne les calices puis le pelvis rénal.
S|Voies excrétrices|Les uretères conduisent l'urine des reins à la vessie. La vessie est un réservoir pelvien dont la paroi musculaire contient le détrusor. L'urètre conduit l'urine vers l'extérieur.
S|Vascularisation et unité fonctionnelle|L'artère rénale naît de l'aorte abdominale ; les veines rénales se drainent vers la veine cave inférieure. Le néphron comprend corpuscule rénal et tubule ; les conduits collecteurs participent à l'acheminement de l'urine.
D|Rein|Calices et pelvis rénal|Uretère|Vessie|Urètre
K|L'uretère relie rein et vessie ; l'urètre relie la vessie à l'extérieur.
Q|Quel conduit transporte l'urine d'un rein vers la vessie ?|L'uretère|L'urètre|Le conduit déférent|Les uretères sont les deux conduits réno-vésicaux.
§
I|Le système nerveux central comprend l'encéphale et la moelle spinale.
S|Moelle|La moelle est contenue dans le canal vertébral. En coupe, la substance grise centrale a une forme de H, entourée de substance blanche. Les racines dorsales sont principalement sensitives ; les ventrales principalement motrices.
S|Tronc cérébral et cervelet|Le tronc cérébral comprend mésencéphale, pont et moelle allongée. Il contient des faisceaux et de nombreux noyaux de nerfs crâniens. Le cervelet contribue notamment à la coordination, l'équilibre et l'apprentissage moteur.
S|Cerveau|Les hémisphères comportent cortex, substance blanche et noyaux profonds. Les lobes frontal, pariétal, temporal et occipital sont des repères topographiques. Les ventricules contiennent du liquide cérébrospinal.
K|La disposition substance grise/blanche n'est pas identique dans la moelle et le cortex cérébral.
Q|Quelles structures forment le tronc cérébral ?|Mésencéphale, pont et moelle allongée|Thalamus, hypothalamus et cortex|Cervelet et moelle spinale|Ces trois divisions constituent le tronc cérébral.
§
I|Les enveloppes nerveuses protègent le SNC, tandis que les nerfs assurent les échanges avec les organes.
S|Méninges et liquide|De dehors en dedans : dure-mère, arachnoïde, pie-mère. Le liquide cérébrospinal circule notamment dans les ventricules et l'espace sous-arachnoïdien. Il contribue à la protection et à l'environnement du SNC.
S|Nerfs périphériques|Les nerfs crâniens et spinaux relient les structures centrales aux territoires périphériques. Un nerf spinal résulte de l'union de racines dorsale et ventrale. Les plexus redistribuent des fibres vers les nerfs des membres.
S|Voies et autonomie|Les voies ascendantes transmettent souvent de l'information sensorielle vers les centres ; les voies descendantes participent à la commande. Le système autonome comprend sympathique, parasympathique et système entérique, impliqués dans la régulation des viscères.
D|Dure-mère|Arachnoïde|Espace sous-arachnoïdien|Pie-mère
K|Les nerfs périphériques peuvent être mixtes : fibres motrices et sensitives dans le même nerf.
Q|Dans quel espace méningé circule normalement le liquide cérébrospinal ?|Sous-arachnoïdien|Entre le crâne et la dure-mère exclusivement|Dans le tissu osseux|L'espace sous-arachnoïdien est situé entre arachnoïde et pie-mère.
§
I|L'anatomie topographique étudie les rapports entre structures d'une même région.
S|Thorax|La cavité thoracique comporte deux régions pleuropulmonaires séparées par le médiastin. Celui-ci contient notamment cœur, gros vaisseaux, trachée et œsophage. Le diaphragme forme sa limite inférieure.
S|Abdomen et pelvis|Le péritoine organise les rapports des viscères ; certains organes, comme les reins, sont rétro-péritonéaux. Le pelvis contient notamment vessie, rectum et structures génitales. Le périnée se situe sous le plancher pelvien.
S|Tête et cou|Les cavités crânienne, orbitaire, nasale et orale sont des repères. Dans le cou, muscles, voies aériennes, tube digestif, vaisseaux et nerfs occupent des espaces distincts. La gaine carotidienne contient notamment carotide, jugulaire interne et nerf vague.
K|Les plans de coupe permettent de retrouver les rapports tridimensionnels, pas seulement la liste des organes.
Q|Où se situe le médiastin ?|Entre les régions pleuropulmonaires|Dans le canal vertébral|Dans le périnée|Il correspond à la région centrale du thorax.
§
I|Les organes lymphoïdes organisent la production, la maturation et l'activation des cellules de l'immunité.
S|Organes primaires|La moelle osseuse participe à l'hématopoïèse et à la maturation des lymphocytes B. Le thymus est le site de maturation et de sélection des lymphocytes T.
S|Organes secondaires|Les ganglions lymphatiques filtrent la lymphe et constituent des lieux de rencontre entre antigènes et cellules immunitaires. La rate filtre le sang et possède des régions fonctionnelles distinctes. Les tissus lymphoïdes des muqueuses participent à la surveillance locale.
S|Réseau lymphatique|Les capillaires lymphatiques recueillent le liquide interstitiel. La lymphe traverse des relais ganglionnaires puis rejoint la circulation veineuse par de grands conduits lymphatiques.
K|Un ganglion lymphatique filtre principalement la lymphe ; la rate filtre principalement le sang.
Q|Quel organe est un site majeur de maturation des lymphocytes T ?|Le thymus|La vésicule biliaire|Le rein|La sélection des lymphocytes T se déroule dans le thymus.
§
I|Les systèmes sensoriels comprennent des récepteurs spécialisés et les voies transmettant l'information aux centres nerveux.
S|Œil|La cornée et le cristallin participent à la focalisation de la lumière. La rétine contient photorécepteurs et circuits neuronaux. Les axones des cellules ganglionnaires forment le nerf optique.
S|Oreille|L'oreille externe conduit le son vers le tympan ; les osselets de l'oreille moyenne transmettent les vibrations. La cochlée, dans l'oreille interne, contient les récepteurs auditifs ; le vestibule et les canaux semi-circulaires participent à l'équilibre.
S|Autres sens|L'épithélium olfactif détecte des molécules odorantes ; les bourgeons gustatifs détectent des stimuli sapides. Les récepteurs cutanés et proprioceptifs renseignent notamment sur tact, température, douleur et position.
K|La cochlée participe à l'audition, tandis que les structures vestibulaires renseignent sur l'équilibre.
Q|Quelle structure contient les photorécepteurs de l'œil ?|La rétine|La sclère|Le cristallin|Les cônes et bâtonnets sont rétiniens.
`);
defineSheets(7,`
I|Maîtriser les structures grammaticales permet de comprendre et de produire des phrases courtes dans un contexte de santé.
S|Temps du présent|Le present simple décrit les habitudes ou faits généraux : The heart pumps blood. Le present continuous décrit notamment une action en cours : The patient is waiting.
S|Voix passive|Forme : be conjugué + participe passé. Active : The nurse measures the temperature. Passive : The temperature is measured by the nurse. Le verbe be indique le temps.
S|Pronoms relatifs|Who renvoie généralement à une personne, which à une chose ; that peut introduire certaines relatives déterminatives. Where exprime un lieu : A ward is a place where patients receive care.
K|Après he/she/it au present simple affirmatif, le verbe prend généralement -s.
Q|Quelle phrase est au passif ?|The sample is analysed.|The nurse analyses the sample.|The sample contains cells.|Is analysed = be au présent + participe passé.
§
I|Apprendre à décrire des aliments, des quantités, des capacités et des comparaisons.
S|Vocabulaire|Nutrients : nutriments ; carbohydrates : glucides ; proteins : protéines ; fats : lipides ; water : eau. A meal désigne un repas. Les mots countable/uncountable déterminent l'emploi de many/much.
S|Capacité|Can + base verbale exprime une capacité : She can read the label. Cannot/can't est la forme négative. Pour une capacité passée générale, could est souvent employé.
S|Comparatifs|Les adjectifs courts prennent généralement -er + than ; les plus longs more + adjectif + than. Good devient better, bad devient worse. Pour l'égalité : as + adjectif + as.
K|Ne cumule pas more et le suffixe -er : more healthier est incorrect.
Q|Quelle phrase est grammaticalement correcte ?|This meal is smaller than that one.|This meal is more smaller than that one.|This meal is smaller that that one.|La forme correcte est smaller than.
§
I|Le vocabulaire de l'activité physique et les auxiliaires modaux rendent la communication plus précise.
S|Sport|Training : entraînement ; strength : force ; endurance : endurance ; injury : blessure ; warm-up : échauffement. To exercise signifie pratiquer une activité physique.
S|Modaux|Can exprime notamment capacité ou possibilité ; may/might une possibilité ; must une obligation forte ; should un conseil. Après un modal, on emploie la base verbale, sans to ni -s.
S|Pronoms|I/me, he/him, she/her, we/us, they/them distinguent sujet et complément. My, your, his/her, our et their déterminent un nom ; mine/yours/hers/ours/theirs le remplacent.
K|Must not exprime une interdiction ; don't have to, une absence d'obligation.
Q|Laquelle est correcte après un modal ?|She can run.|She can runs.|She can to run.|Le modal est directement suivi de la base verbale.
§
I|Décrire le corps et exprimer les intentions ou objectifs dans un dialogue simple de santé.
S|Corps humain|Head : tête ; neck : cou ; chest : thorax ; abdomen : abdomen ; arm : bras ; forearm : avant-bras ; thigh : cuisse ; leg : jambe ; kidney : rein ; lung : poumon.
S|Futur|Will + base verbale peut exprimer une prédiction ou décision spontanée ; be going to + base verbale s'utilise notamment pour des intentions ou indices présents. Le présent continu peut exprimer un arrangement futur.
S|But|To + base verbale exprime souvent le but : She studies to understand anatomy. In order to est plus explicite. So that + proposition permet d'introduire un sujet distinct.
K|Le verbe qui suit will ne se conjugue pas avec -s, même à la troisième personne.
Q|Quelle phrase exprime un but ?|He studies to pass the exam.|He studies yesterday.|He studies because he is tired.|To pass indique l'objectif.
`);
defineSheets(8,`
I|Un médicament s'inscrit dans un cadre scientifique, sanitaire et réglementaire distinct d'autres produits de santé.
S|Définition et catégories|Le médicament peut être défini par sa présentation thérapeutique ou préventive, ou par sa fonction pharmacologique, immunologique ou métabolique, selon le cadre légal. Une substance active exerce l'activité recherchée ; des excipients permettent la formulation.
S|Développement|Les produits évoluent de la découverte à l'évaluation, puis à l'autorisation de mise sur le marché lorsque requise. L'autorisation repose notamment sur l'évaluation qualité, efficacité et sécurité dans un contexte défini.
S|Acteurs|En France, l'ANSM participe notamment à la surveillance de la sécurité des produits de santé ; l'EMA intervient dans le système européen. La HAS évalue notamment certains aspects de l'intérêt clinique. Les compétences varient selon le produit et la procédure.
K|L'autorisation ne signifie pas absence de risque ; la surveillance se poursuit après la commercialisation.
Q|Quel élément est réévalué tout au long de la vie du médicament ?|Le rapport bénéfices-risques|La seule couleur du conditionnement|Uniquement le prix de fabrication|La surveillance permet de détecter et réévaluer les risques.
§
I|Le développement d'un médicament comporte des étapes destinées à évaluer ses propriétés, ses risques et son intérêt.
S|Préclinique|Les études in vitro et in vivo apportent des informations sur mécanisme, pharmacocinétique et toxicologie. Elles ne démontrent pas à elles seules l'efficacité chez l'humain.
S|Clinique|La phase I explore notamment tolérance et pharmacocinétique, souvent chez un petit nombre de participants selon le contexte. La phase II étudie la dose et des premiers signaux d'efficacité ; la phase III confirme plus largement l'efficacité et la sécurité. Les études après autorisation complètent les connaissances.
S|Méthodes|La randomisation répartit les facteurs de confusion en moyenne, la comparaison et l'aveugle limitent certains biais. Les critères de jugement, la taille et la population doivent être définis. Les essais sont encadrés sur le plan éthique et réglementaire.
D|Découverte / préclinique|Phases I–II|Phase III|Évaluation et suivi
K|Les phases sont des repères généraux ; les protocoles et séquences peuvent varier.
Q|Quel est l'intérêt principal de la randomisation ?|Équilibrer en moyenne les facteurs de confusion entre groupes|Garantir que chaque participant guérira|Remplacer le consentement|La répartition aléatoire réduit certains biais.
§
I|La pharmacodynamie étudie les effets d'une substance sur ses cibles et sur l'organisme.
S|Cibles|Récepteurs, enzymes, canaux ioniques et transporteurs sont des cibles fréquentes. Un agoniste active un récepteur ; un antagoniste réduit ou bloque l'effet d'un agoniste sans produire le même effet.
S|Dose et effet|Une courbe concentration-effet peut être décrite par un effet maximal Emax et une CE50, concentration donnant la moitié de cet effet dans le modèle choisi. La puissance concerne la quantité nécessaire à un effet ; l'efficacité maximale décrit l'amplitude maximale.
S|Sélectivité et variabilité|La sélectivité n'est pas nécessairement absolue et peut dépendre de la concentration. La réponse varie selon caractéristiques biologiques, interactions et exposition.
K|Un produit plus puissant n'a pas forcément un effet maximal plus grand.
Q|Quelle grandeur décrit la concentration produisant la moitié de l'effet maximal ?|CE50|Emax|La clairance rénale|La CE50 est un indicateur de puissance dans un modèle concentration-effet.
§
I|La pharmacocinétique décrit l'évolution de la quantité et de la concentration d'une substance dans l'organisme.
S|Absorption et distribution|L'absorption est le passage vers la circulation systémique. La biodisponibilité correspond à la fraction de dose atteignant cette circulation sous forme inchangée. La distribution dépend notamment des membranes, du débit et de la liaison aux protéines.
S|Métabolisme et excrétion|Le métabolisme transforme la substance ; le foie intervient souvent, mais n'est pas le seul organe. L'excrétion évacue des substances par différentes voies, notamment rénale. La clairance représente un volume apparent épuré par unité de temps.
S|Paramètres|En modèle simple à élimination d'ordre 1, t½ = ln(2)/k ; elle dépend du volume apparent de distribution et de la clairance. L'aire sous la courbe décrit l'exposition. L'intraveineuse a une biodisponibilité de 1 par définition.
D|Absorption|Distribution|Métabolisme|Excrétion
K|ADME décrit le devenir du médicament ; pharmacodynamie décrit ses effets.
Q|Quel paramètre correspond à un volume apparent épuré par unité de temps ?|La clairance|Le volume d'éjection systolique|L'effet maximal|La clairance quantifie l'élimination rapportée à la concentration.
§
I|La sécurité et l'impact des médicaments continuent d'être étudiés après leur mise à disposition.
S|Pharmacovigilance|Elle vise la détection, l'évaluation, la compréhension et la prévention des effets indésirables et autres problèmes de sécurité. Un signal n'est pas nécessairement la preuve d'une relation causale.
S|Pharmacoépidémiologie|Elle étudie l'utilisation et les effets des médicaments dans des populations. Les cohortes et études cas-témoins peuvent compléter les essais, avec attention aux biais et facteurs de confusion.
S|Pharmacoéconomie|Elle compare les coûts et les conséquences de différentes stratégies. Une analyse coût-efficacité doit préciser comparateur, perspective et horizon temporel. Les résultats éclairent les décisions collectives, sans remplacer le jugement clinique.
K|Une notification d'effet indésirable est une information à analyser ; elle ne suffit pas à démontrer la causalité.
Q|Quel domaine étudie notamment les effets en population après commercialisation ?|La pharmacoépidémiologie|L'ostéologie|La chimie structurale uniquement|Les données en population complètent les essais contrôlés.
§
I|Le bon usage repose sur une évaluation contextualisée des bénéfices, risques et conditions d'utilisation.
S|Bénéfices et risques|L'indication, la population, les contre-indications, précautions, effets indésirables et interactions doivent être considérés à partir des informations de référence. Une prescription relève des professionnels habilités.
S|Interactions|Une interaction pharmacocinétique modifie l'exposition à une substance ; une interaction pharmacodynamique modifie l'effet résultant. L'iatrogénie désigne des conséquences indésirables liées aux soins, dont certaines médicamenteuses.
S|Information|Le résumé des caractéristiques du produit est un document de référence pour les professionnels ; la notice vise l'information des patients. La traçabilité, l'information et la surveillance favorisent le bon usage.
K|Une fiche de révision n'est pas une recommandation pour modifier un traitement.
Q|Une interaction qui modifie la concentration plasmatique est surtout…|Pharmacocinétique|Anatomique|Une corrélation sans effet possible|Elle modifie le devenir ou l'exposition au médicament.
`);
defineSheets(9,`
I|La cellule est une unité structurale et fonctionnelle organisée en compartiments.
S|Organisation|Une cellule eucaryote possède habituellement un noyau et des organites délimités par des membranes. Les procaryotes n'ont pas de noyau entouré d'une enveloppe. Toutes les cellules ne possèdent pas tous les organites : les hématies humaines matures ont perdu leur noyau.
S|Microscopies|La microscopie optique permet d'observer des cellules et tissus ; la fluorescence localise des molécules marquées. La microscopie électronique en transmission montre des ultrastructures internes ; le balayage renseigne principalement sur les surfaces.
S|Méthodes|La culture cellulaire permet d'étudier des cellules hors de l'organisme ; le fractionnement et la centrifugation séparent des constituants selon leurs propriétés. Les témoins et la validation de la méthode sont essentiels pour interpréter une observation.
K|Ne confonds pas grossissement et résolution : la résolution indique la distance minimale permettant de distinguer deux points.
Q|Quelle technique renseigne particulièrement sur l'ultrastructure interne d'une cellule ?|Microscopie électronique en transmission|Une balance seule|Une radiographie standard|La microscopie électronique offre une résolution adaptée aux ultrastructures.
§
I|La membrane plasmique délimite la cellule et permet des échanges sélectifs ; la matrice extracellulaire contribue à l'organisation des tissus.
S|Membrane|La bicouche lipidique est formée d'amphiphiles ; protéines, cholestérol et glucides contribuent à ses propriétés. Les protéines sont intégrales ou périphériques. La membrane possède une fluidité et une asymétrie entre ses feuillets.
S|Transport et adhérence|La diffusion simple ou facilitée suit un gradient ; le transport actif peut utiliser directement ou indirectement une source d'énergie. Les jonctions serrées limitent le passage paracellulaire ; les jonctions d'ancrage et communicantes ont des fonctions distinctes.
S|Matrice|Collagènes, glycoprotéines d'adhérence et protéoglycanes constituent de nombreux milieux extracellulaires. La lame basale soutient notamment certains épithéliums. Les intégrines relient le cytosquelette à la matrice et participent à la signalisation.
K|Les membranes biologiques ne sont pas des parois rigides : lipides et protéines peuvent avoir une mobilité latérale.
Q|Quelles protéines relient notamment matrice extracellulaire et cytosquelette ?|Les intégrines|Les histones|Les ribosomes|Les intégrines sont des récepteurs d'adhérence transmembranaires.
§
I|Le cytosol et les organites métaboliques assurent de nombreuses réactions nécessaires au fonctionnement cellulaire.
S|Cytosol|Le cytosol est la phase aqueuse intracellulaire hors organites. Il contient ions, métabolites, enzymes et structures moléculaires. La glycolyse et plusieurs étapes de synthèse ont lieu dans ce compartiment.
S|Mitochondries|Elles possèdent deux membranes, un espace intermembranaire et une matrice. La membrane interne forme des crêtes et porte la chaîne respiratoire et l'ATP synthase. Elles contiennent leur propre ADN mais la plupart de leurs protéines sont codées dans le noyau.
S|Peroxysomes|Organites à membrane simple, ils participent notamment au métabolisme de certains acides gras et à des réactions d'oxydation. La catalase transforme le peroxyde d'hydrogène en eau et dioxygène.
K|Les lysosomes sont principalement associés à la dégradation hydrolytique ; les peroxysomes à des réactions d'oxydation.
Q|Où se trouve la chaîne respiratoire mitochondriale ?|Dans la membrane interne|Dans l'enveloppe nucléaire|Dans la membrane du lysosome|Elle établit un gradient de protons à travers la membrane interne.
§
I|Le cytosquelette donne forme à la cellule, tandis que le système endomembranaire organise les synthèses et les trafics.
S|Cytosquelette|Les filaments d'actine participent notamment aux mouvements et à la contraction. Les microtubules servent de voies de transport et constituent le fuseau mitotique. Les filaments intermédiaires contribuent à la résistance mécanique.
S|Réticulum et Golgi|Le réticulum endoplasmique rugueux porte des ribosomes et participe à la synthèse des protéines sécrétées ou membranaires. Le réticulum lisse intervient notamment dans la synthèse lipidique. Le Golgi modifie, trie et adresse des molécules.
S|Vésicules et lysosomes|Les vésicules assurent le transport entre compartiments. Les lysosomes contiennent des hydrolases actives à pH acide et dégradent des matériaux notamment issus de l'endocytose et de l'autophagie.
D|Réticulum endoplasmique|Vésicules de transport|Golgi|Destination cellulaire
K|Ribosomes libres et associés au réticulum ne sont pas deux types irréversiblement différents.
Q|Quel compartiment assure notamment le tri des protéines de la voie sécrétoire ?|L'appareil de Golgi|Le centrosome|Le nucléole uniquement|Le Golgi modifie et adresse les cargos.
§
I|L'activité du noyau, la différenciation et les signaux extracellulaires coordonnent les réponses cellulaires.
S|Noyau|L'enveloppe nucléaire comporte deux membranes et des pores. La chromatine associe ADN et protéines ; sa compaction et ses modifications influencent l'accessibilité des gènes. Le nucléole participe à la production des sous-unités ribosomiques.
S|Différenciation|Une cellule souche possède une capacité d'auto-renouvellement et de différenciation, d'étendue variable. La spécialisation repose largement sur l'expression différentielle des gènes sans nécessiter un changement général de la séquence d'ADN.
S|Signalisation|Un ligand se lie à un récepteur ; cascades de signalisation, seconds messagers et phosphorylations peuvent modifier l'activité cellulaire. La communication peut être autocrine, paracrine, endocrine ou synaptique.
K|Une cellule différenciée et une autre cellule somatique du même organisme possèdent généralement le même génome, mais pas le même profil d'expression.
Q|Quel compartiment participe à l'assemblage des sous-unités ribosomiques ?|Le nucléole|Le centrosome|La mitochondrie exclusivement|Le nucléole est un site majeur de synthèse et maturation des ARNr et d'assemblage.
§
I|La méiose et la gamétogenèse produisent des gamètes haploïdes ; la fécondation réunit les génomes parentaux.
S|Méiose|Une réplication précède deux divisions. En méiose I, les chromosomes homologues se séparent après appariement et recombinaison possibles. En méiose II, ce sont les chromatides sœurs qui se séparent.
S|Gamétogenèse|La spermatogenèse conduit à des cellules haploïdes qui se différencient en spermatozoïdes. L'ovogenèse comporte des arrêts méiotiques et des divisions asymétriques produisant des globules polaires. L'ovocyte secondaire est généralement bloqué en métaphase II jusqu'à fécondation.
S|Fécondation|Après des étapes de maturation fonctionnelle du spermatozoïde, la rencontre avec l'ovocyte peut aboutir à la fusion et à l'activation ovocytaire. Des mécanismes limitent la polyspermie. L'union des génomes établit un zygote diploïde dans le cas habituel.
K|La réduction de ploïdie se produit lors de la première division méiotique.
Q|Pendant quelle division se séparent normalement les chromosomes homologues ?|Méiose I|Méiose II|Mitoses somatiques classiques|La première division méiotique est réductionnelle.
§
I|Le développement précoce transforme le zygote en un embryon organisé en feuillets.
S|Segmentation et implantation|Les premières divisions produisent des blastomères puis une morula et un blastocyste. Le blastocyste comporte trophoblaste et masse cellulaire interne. L'implantation dans l'endomètre débute habituellement vers la fin de la première semaine après fécondation.
S|Deuxième semaine|Le disque embryonnaire devient bilaminaire avec épiblaste et hypoblaste ; les cavités et structures extraembryonnaires se développent. Le trophoblaste participe à la mise en place placentaire.
S|Gastrulation et neurulation|La gastrulation, au début de la troisième semaine, établit ectoderme, mésoderme et endoderme, avec les axes de développement. La neurulation forme le tube neural, précurseur du SNC, et les crêtes neurales donnent de nombreux dérivés.
D|Zygote|Morula|Blastocyste|Disque bilaminaire|Gastrulation
K|Les trois feuillets embryonnaires ne doivent pas être confondus avec les deux couches du disque de deuxième semaine.
Q|Quel processus établit les trois feuillets embryonnaires ?|La gastrulation|La traduction|La spermiogenèse|La gastrulation organise ectoderme, mésoderme et endoderme.
§
I|L'histologie relie l'organisation microscopique des tissus à leurs fonctions.
S|Épithéliums et conjonctifs|Les épithéliums sont constitués de cellules jointives et reposent généralement sur une lame basale. Ils assurent revêtement, échanges ou sécrétion. Les tissus conjonctifs associent cellules et matrice extracellulaire ; leur composition varie selon le tissu.
S|Cartilage, os et tissu adipeux|Le cartilage comporte notamment chondrocytes et matrice, généralement non vascularisée. L'os possède une matrice minéralisée remodelée par ostéoblastes et ostéoclastes. Le tissu adipeux stocke des lipides et possède des fonctions endocrines.
S|Tissus musculaires et nerveux|Les muscles striés squelettique et cardiaque présentent une organisation sarcomérique ; le muscle lisse n'a pas cette striation. Le tissu nerveux comprend neurones et cellules gliales, avec des organisations distinctes.
S|Sang|Le sang est un tissu conjonctif spécialisé : plasma et éléments figurés, notamment hématies, leucocytes et plaquettes. Les hématies transportent des gaz ; les leucocytes participent à l'immunité ; les plaquettes à l'hémostase.
K|Identifier un tissu suppose d'observer cellules, matrice et organisation, pas seulement la forme d'une cellule isolée.
Q|Quel type de tissu présente typiquement des cellules jointives avec une lame basale ?|Épithélium|Tissu sanguin|Tissu osseux trabéculaire|La lame basale supporte de nombreux épithéliums.
§
I|La cellule synthétise, dirige et renouvelle ses protéines selon des voies régulées.
S|Synthèse|La traduction sur les ribosomes produit des chaînes polypeptidiques. Des séquences signal permettent l'adressage vers certains compartiments. Les protéines de la voie sécrétoire sont souvent transloquées dans le réticulum au cours de leur synthèse.
S|Tri|Le repliement, les modifications et le contrôle de qualité interviennent notamment dans le réticulum et le Golgi. Des signaux d'adressage orientent les protéines vers noyau, mitochondries, membrane ou autres destinations.
S|Dégradation|Le système ubiquitine-protéasome dégrade de nombreuses protéines cytosoliques ou nucléaires marquées. Les lysosomes dégradent divers matériaux, dont ceux internalisés par endocytose. L'autophagie permet aussi le renouvellement de constituants intracellulaires.
D|Traduction|Repliement et contrôle|Adressage|Fonction ou dégradation
K|Le protéasome et le lysosome contribuent tous deux au renouvellement protéique, par des mécanismes distincts.
Q|Quel système dégrade notamment de nombreuses protéines marquées par polyubiquitination ?|Le protéasome|Le nucléole|La pompe Na⁺/K⁺|Le protéasome reconnaît certains marquages et dégrade les protéines cibles.
§
I|Les échanges transmembranaires et le trafic vésiculaire permettent à la cellule de maintenir son milieu interne.
S|Transport passif|La diffusion simple traverse la bicouche pour des molécules adaptées ; la diffusion facilitée nécessite des protéines de transport. Les canaux ioniques permettent un flux selon le gradient électrochimique.
S|Transport actif|Les pompes telles que Na⁺/K⁺-ATPase utilisent l'ATP ; des cotransports utilisent le gradient d'un ion pour transporter un autre soluté. Symport signifie même direction, antiport directions opposées.
S|Trafic vésiculaire|L'endocytose internalise des matériaux ; certaines voies sont sélectives grâce à des récepteurs. L'exocytose fusionne des vésicules avec la membrane. Les endosomes trient les cargos vers recyclage ou dégradation.
K|Un transport actif secondaire ne consomme pas directement l'ATP au niveau du cotransporteur, mais dépend souvent d'un gradient maintenu grâce à de l'énergie.
Q|Quel transport utilise directement l'ATP ?|La pompe Na⁺/K⁺-ATPase|La diffusion simple de l'O₂|La diffusion par canal ouvert selon le gradient|L'ATPase couple hydrolyse de l'ATP et transport ionique.
`);
defineSheets(10,`
I|Le système de santé réunit des professions complémentaires, des structures et des parcours de formation distincts.
S|Professions|Les médecins, pharmaciens, odontologistes, sages-femmes, infirmiers, masseurs-kinésithérapeutes et autres professionnels ont des compétences et responsabilités encadrées. Certaines missions sont partagées ou exercées en coopération selon les textes applicables.
S|Parcours|Le PASS et les LAS constituent des voies d'accès à certaines filières. Les modalités de sélection, conditions de poursuite et possibilités de réorientation varient selon les établissements et l'année. Les sites officiels des universités font référence.
S|Organisation|Prévention, soins de premier recours, spécialités, hospitalisation, réadaptation et accompagnement médico-social répondent à des besoins différents. La coordination vise la continuité du parcours de la personne.
K|Un intitulé de profession ne suffit pas à définir toutes ses compétences légales ; consulte les textes et référentiels en vigueur.
Q|Où vérifier les modalités d'accès exactes d'une filière pour une année donnée ?|Sur les informations officielles de la faculté|Dans un ancien témoignage uniquement|Dans un classement anonyme sans source|Les modalités peuvent varier selon établissement et année.
§
I|L'éthique biomédicale aide à analyser les tensions entre valeurs, droits, bénéfices et risques.
S|Repères|Autonomie, bienfaisance, non-malfaisance et justice sont des principes courants en bioéthique. Ils ne constituent pas une formule mécanique ; des situations réelles peuvent opposer plusieurs principes.
S|Démarche|Identifier les personnes concernées, les faits, les incertitudes, les valeurs et les options possibles. Examiner les conséquences et la proportionnalité, puis argumenter une décision respectueuse de la personne et du cadre applicable.
S|Éthique et droit|Le droit fixe des règles opposables ; l'éthique questionne ce qui devrait être fait et pourquoi. La déontologie encadre les devoirs d'une profession. Ces dimensions se complètent, mais ne se confondent pas.
K|Respecter l'autonomie implique notamment une information compréhensible et la possibilité d'exprimer ses choix.
Q|Quel principe concerne particulièrement l'équité d'accès aux soins ?|La justice|La stéréochimie|Le principe de Bernoulli|La justice questionne la distribution équitable des ressources et des charges.
§
I|Le droit de la santé et la déontologie encadrent la relation entre les professionnels et les personnes soignées.
S|Information et consentement|En droit français, la personne participe aux décisions relatives à sa santé. Le consentement doit être libre et éclairé ; des règles particulières existent notamment pour certaines urgences, les mineurs ou les personnes hors d'état d'exprimer leur volonté.
S|Secret|Le secret protège les informations concernant la personne connues dans le cadre de la prise en charge. Des échanges strictement nécessaires peuvent être encadrés par la loi ; le secret n'est pas une interdiction indifférenciée de toute coopération.
S|Fin de vie et responsabilité|Les décisions relatives à la fin de vie impliquent notamment le respect de la volonté, la lutte contre la souffrance et des procédures prévues par les textes. Les dispositions évoluent : consulter la version en vigueur du Code de la santé publique plutôt qu'une fiche ancienne.
K|Ne confonds pas confiance éthique, obligation de secret et consentement : chaque notion a son cadre propre.
Q|Quel est le bon réflexe pour un QCM portant sur une règle juridique précise ?|Vérifier l'article applicable dans sa version en vigueur|Supposer qu'une pratique informelle fait loi|Utiliser uniquement un résumé ancien|Le droit évolue et les conditions ou exceptions importent.
R|secret-droit
§
I|L'anthropologie biologique examine la diversité et l'évolution humaines avec des méthodes comparatives.
S|Évolution|La sélection naturelle agit sur des variations héritables selon les conditions environnementales ; dérive génétique, mutations et flux de gènes contribuent également à l'évolution. L'évolution ne suit pas une échelle linéaire de perfection.
S|Anthropométrie|Les mesures corporelles doivent avoir un protocole, une unité et des conditions reproductibles. Taille, dimensions et proportions varient selon âge, histoire développementale, environnement et facteurs génétiques.
S|Portée|Les données biologiques humaines présentent des variations continues, des recouvrements entre populations et des interactions complexes. Il faut éviter d'inférer des catégories rigides ou des capacités individuelles à partir de mesures de groupe.
K|Une corrélation entre mesure et population ne permet pas de déduire une causalité ni de classer la valeur des individus.
Q|Quel mécanisme correspond à des fluctuations aléatoires de fréquences alléliques ?|La dérive génétique|La traduction de l'ARN|La filtration glomérulaire|La dérive dépend du hasard d'échantillonnage des allèles, particulièrement dans les petites populations.
§
I|Les addictions résultent d'interactions entre vulnérabilités individuelles, apprentissages, substances ou comportements, et environnement.
S|Mécanismes|Les circuits de récompense, d'apprentissage et de motivation participent aux renforcements. Des usages répétés peuvent modifier les réponses comportementales et neurobiologiques. Tolérance et dépendance physique peuvent exister, sans être à elles seules synonymes d'addiction.
S|Dimensions|Une addiction implique notamment une perte de contrôle et une poursuite du comportement malgré des conséquences dommageables. Les facteurs de risque et protections sont multiples et ne déterminent pas le destin d'une personne.
S|Santé publique|Prévention, réduction des risques, accès aux soins et accompagnement social peuvent contribuer à réduire les dommages. La stigmatisation peut freiner la demande d'aide.
K|Le modèle est biopsychosocial : l'addiction n'est ni un simple manque de volonté ni uniquement une molécule.
Q|Quel cadre rend le mieux compte des facteurs associés aux addictions ?|Biologique, psychologique et social|Uniquement morphologique|Uniquement moral|Les facteurs s'entrecroisent à plusieurs niveaux.
§
I|La psychologie étudie les comportements et processus mentaux à partir de méthodes variées.
S|Cognition et apprentissage|Perception, attention, mémoire et raisonnement influencent la représentation du monde. Le conditionnement classique associe des stimuli ; le conditionnement opérant relie comportement et conséquences.
S|Émotions et contexte|Les émotions mobilisent des composantes physiologiques, cognitives et comportementales. Le contexte social et culturel, l'histoire individuelle et les interactions influencent les conduites. Un comportement ne révèle pas automatiquement une intention.
S|Méthodes|Observations, questionnaires, entretiens et expériences apportent des données différentes. La validité, la fidélité des mesures, le consentement et les biais doivent être examinés.
K|Une observation et son interprétation sont deux niveaux à distinguer.
Q|Quel apprentissage relie les conséquences d'un comportement à sa fréquence ?|Le conditionnement opérant|La réplication de l'ADN|La mesure de pression|Les conséquences peuvent renforcer ou diminuer un comportement.
§
I|La santé publique étudie et améliore la santé des populations, en tenant compte des déterminants sociaux.
S|Indicateurs|L'incidence décrit les nouveaux événements sur une période ou en temps-personne ; la prévalence décrit les cas existants dans une population à un moment ou sur une période. Les taux doivent préciser numérateur, dénominateur, temps et population.
S|Études|Une étude de cohorte examine des groupes selon une exposition et leur devenir ; une étude cas-témoins compare les expositions de cas et de témoins. Un essai randomisé peut évaluer des interventions dans les conditions définies par le protocole.
S|Prévention et santé mentale|La prévention primaire vise la survenue, la secondaire la détection précoce et la tertiaire les conséquences. Les déterminants sociaux, environnementaux et l'accès aux soins influencent aussi la santé mentale. Les inégalités doivent être analysées sans stigmatisation.
K|Incidence et prévalence répondent à des questions différentes ; l'une ne se déduit pas de l'autre sans hypothèses.
Q|Quel indicateur mesure une proportion de personnes déjà atteintes à une date ?|La prévalence|La demi-vie|Le débit cardiaque|La prévalence décrit l'ensemble des cas présents dans la population.
§
I|La santé est liée à la diversité du vivant, à l'environnement et aux interactions entre organismes.
S|Biodiversité|On distingue diversité génétique, des espèces et des écosystèmes. Animaux, plantes et champignons eucaryotes possèdent des caractéristiques distinctes ; les champignons ne sont pas des végétaux.
S|Interactions|Symbiose, compétition, prédation et parasitisme modifient les relations écologiques. Le microbiote humain comprend des communautés de microorganismes dont les effets dépendent des interactions et du contexte.
S|Approche globale|Le concept One Health relie santé humaine, animale et environnementale. Pollution, changements écologiques, zoonoses et usage des antimicrobiens illustrent des enjeux interdépendants, qui nécessitent des approches pluridisciplinaires.
K|Une espèce introduite n'est pas nécessairement envahissante : il faut considérer son établissement, sa propagation et ses impacts.
Q|Quel niveau de biodiversité concerne les différences entre individus d'une même espèce ?|La diversité génétique|La diversité des écosystèmes uniquement|La diversité des plans anatomiques uniquement|Les variations génétiques contribuent à la diversité au sein d'une espèce.
§
I|Les décisions de santé mobilisent données économiques, transparence des intérêts et évaluation du service rendu.
S|Évaluation économique|L'analyse compare une stratégie à des alternatives pertinentes. Les coûts dépendent de la perspective (par exemple système de santé) et de l'horizon temporel. Un résultat coût-efficacité rapporte une différence de coûts à une différence d'effets, dans les conditions du modèle.
S|Liens d'intérêts|Un lien d'intérêts peut être financier, professionnel ou personnel. Il ne démontre pas à lui seul un biais, mais doit être identifié et géré lorsqu'il existe un risque d'altérer l'indépendance du jugement.
S|Lecture critique|Vérifier financement, comparateurs, critères de jugement, incertitudes et présentation des résultats. Les décisions collectives ne se limitent pas à un indicateur économique : justice, qualité et faisabilité importent.
K|Distinguer existence d'un lien, situation de conflit et démonstration d'un biais.
Q|Que faut-il comparer dans une évaluation économique ?|Coûts et conséquences de stratégies pertinentes|Le prix seul, toujours|La couleur des comprimés|La comparaison doit préciser les alternatives et la perspective.
`);
defineSheets(11,`
I|Le pelvis osseux, le plancher pelvien et les réseaux neurovasculaires organisent les organes pelviens.
S|Cadre osseux|Le bassin est formé des os coxaux, du sacrum et du coccyx. Le détroit supérieur sépare grand et petit bassin ; le détroit inférieur délimite la sortie. Les articulations sacro-iliaques et symphyse pubienne relient les pièces.
S|Périnée|Le diaphragme pelvien comprend notamment les muscles élévateurs de l'anus et coccygiens. Le périnée se décrit en triangles urogénital et anal ; il contient structures musculaires, fascias et orifices.
S|Vaisseaux et nerfs|L'artère iliaque interne irrigue une grande partie des structures pelviennes. Le plexus sacral fournit notamment le nerf pudendal ; les réseaux autonomes pelviens innervent les viscères.
K|Le plancher pelvien et le périnée sont liés mais ne désignent pas strictement la même région.
Q|Quel nerf participe notamment à l'innervation somatique du périnée ?|Le nerf pudendal|Le nerf optique|Le nerf radial|Le nerf pudendal est issu du plexus sacral.
§
I|Les viscères pelviens entretiennent des rapports étroits et sont soutenus par le plancher pelvien.
S|Vessie et rectum|La vessie se situe en avant dans le pelvis ; le rectum se situe plus postérieurement. Leur forme et rapports varient notamment avec leur remplissage. Leurs fonctions incluent stockage et évacuation.
S|Appareil génital féminin|L'utérus se situe typiquement entre vessie et rectum, en continuité avec le vagin. Les ovaires sont latéraux ; les trompes se terminent près des ovaires. Les ligaments et fascias contribuent aux rapports et au soutien.
S|Péritoine|Chez la femme, les récessus vésico-utérin et recto-utérin sont des replis de la cavité péritonéale. Les variations de position de l'utérus sont possibles. La description dépend du plan de coupe.
K|Le cul-de-sac recto-utérin est aussi appelé cul-de-sac de Douglas.
Q|Dans un schéma sagittal pelvien féminin typique, quel organe se situe entre vessie et rectum ?|L'utérus|La rate|Le foie|L'utérus est situé entre eux dans l'organisation générale.
§
I|Le sein est une structure glandulaire superficielle comprenant tissu de soutien, réseaux vasculaire et lymphatique.
S|Organisation|La glande mammaire est constituée de lobes et lobules reliés au mamelon par des conduits. Le volume du sein dépend aussi de la graisse et du tissu conjonctif. Les ligaments suspenseurs contribuent à son soutien.
S|Rapports|Le sein est situé principalement en regard de la paroi thoracique antérieure et du muscle grand pectoral, séparé par des plans de tissus. L'aréole entoure le mamelon.
S|Fonction et drainage|L'épithélium des lobules participe à la production de lait durant la lactation ; les cellules myoépithéliales favorisent son éjection. Le drainage lymphatique se fait notamment vers les ganglions axillaires, avec d'autres voies possibles.
K|La glande mammaire est une glande exocrine spécialisée ; la graisse constitue une part variable du volume mammaire.
Q|Vers quelle région s'effectue notamment une part importante du drainage lymphatique mammaire ?|Ganglions axillaires|Ganglions poplités uniquement|Ganglions inguinaux exclusivement|Le drainage axillaire est majeur, sans être exclusif.
R|mammaire-ref
§
I|L'histologie des organes génitaux explique leurs fonctions gamétogénétiques et endocrines.
S|Testicule|Les tubes séminifères contiennent cellules germinales et cellules de Sertoli qui soutiennent leur développement. Les cellules de Leydig, interstitielles, produisent notamment la testostérone. L'épididyme participe à la maturation des spermatozoïdes.
S|Ovaire|Les follicules comprennent un ovocyte entouré de cellules dont l'organisation évolue au cours de la folliculogenèse. Après ovulation, les cellules folliculaires participent à la formation du corps jaune.
S|Utérus et voies|L'endomètre est une muqueuse qui varie au cours du cycle ; le myomètre est une épaisse couche musculaire lisse. La trompe comporte notamment des cellules ciliées et sécrétrices.
K|Sertoli et Leydig se distinguent par leur localisation et leurs fonctions.
Q|Quelles cellules testiculaires produisent principalement la testostérone ?|Les cellules de Leydig|Les hématies|Les ostéoclastes|Les cellules de Leydig occupent le tissu interstitiel.
§
I|La différenciation sexuelle implique la détermination gonadique et le développement des voies et organes génitaux.
S|Stade indifférencié|Les gonades et structures génitales précoces possèdent des ébauches communes. Les conduits mésonéphriques et paramésonéphriques sont initialement présents. Les cellules germinales primordiales migrent vers les ébauches gonadiques.
S|Différenciation|Dans le développement testiculaire habituel, l'expression de SRY et de voies en aval participe à la différenciation testiculaire. Les cellules de Sertoli sécrètent l'AMH, qui favorise la régression des conduits paramésonéphriques ; des androgènes participent à d'autres différenciations.
S|Développement ovarien|D'autres voies de signalisation favorisent la différenciation ovarienne. En l'absence des signaux testiculaires correspondants, les conduits paramésonéphriques contribuent notamment aux trompes, utérus et partie supérieure du vagin. Il existe des variations du développement sexuel.
K|Le développement chromosomique, gonadique et anatomique comprend plusieurs étapes et n'est pas réductible à un seul facteur.
Q|Quelle hormone favorise la régression des conduits paramésonéphriques dans le développement testiculaire habituel ?|AMH|TSH|Insuline|L'AMH est sécrétée par les cellules de Sertoli.
§
I|Le placenta assure des échanges mère-fœtus et des fonctions endocrines ; le développement dépend de la période d'exposition aux facteurs perturbateurs.
S|Formation|Le trophoblaste participe à l'implantation et à la formation des villosités choriales. Les villosités vascularisées permettent des échanges entre deux circulations distinctes, sans mélange sanguin direct habituel.
S|Fonctions|Les échanges concernent notamment gaz, nutriments et déchets. Le placenta produit des hormones, dont hCG et stéroïdes. La barrière placentaire est sélective et non une protection absolue contre toutes les substances.
S|Tératogenèse|Les effets d'une exposition dépendent notamment du moment, de l'intensité, de la durée et de la susceptibilité. L'organogenèse est une période particulièrement sensible à certaines anomalies structurales. Il n'existe pas une règle universelle applicable à toute exposition.
K|Pour une question sur une exposition réelle pendant une grossesse, un avis médical spécialisé est nécessaire ; ce chapitre est uniquement pédagogique.
Q|Les circulations maternelle et fœtale se mélangent-elles directement en situation habituelle ?|Non, elles restent distinctes et échangent à travers les interfaces placentaires|Oui, toujours|Non, aucun échange n'est possible|Les échanges s'effectuent notamment au niveau des villosités.
§
I|Le développement musculosquelettique associe différenciation tissulaire, ossification et croissance.
S|Origines|Le mésoderme contribue à une grande partie du squelette et de la musculature. Les somites donnent notamment sclérotome et myotome. Les crêtes neurales contribuent à des structures craniofaciales.
S|Ossification|L'ossification intramembraneuse forme de l'os directement à partir de condensations mésenchymateuses ; l'endochondrale utilise un modèle cartilagineux progressivement remplacé par de l'os. Les deux voies interviennent selon les pièces.
S|Croissance|Le cartilage de croissance permet l'allongement des os longs avant sa fermeture. La croissance en épaisseur implique notamment apposition osseuse. Le remodelage associe résorption et formation.
K|La croissance longitudinale et le remodelage ne sont pas le même processus.
Q|Quel type d'ossification utilise un modèle cartilagineux ?|L'ossification endochondrale|L'ossification intramembraneuse exclusivement|La gastrulation|Le cartilage sert de modèle avant son remplacement progressif par l'os.
`);
defineSheets(12,`
I|Le développement de la tête et du cou résulte de l'interaction entre plusieurs origines embryonnaires.
S|Crêtes neurales|Des cellules se détachent des régions dorsales du tube neural en formation, migrent et se différencient. Les crêtes neurales craniales contribuent notamment à des structures osseuses, cartilagineuses et conjonctives de la face ainsi qu'à des dérivés nerveux.
S|Arcs pharyngiens|Chaque arc associe des éléments mésenchymateux et des composantes vasculaires et nerveuses. Le premier arc participe notamment aux structures maxillaires et mandibulaires et aux muscles de la mastication. Les autres arcs contribuent à des structures du cou.
S|Face|Les bourgeons frontonasal, maxillaires et mandibulaires se développent et leurs rapprochements participent à la formation de la face. Le palais résulte du développement de composantes primaires et secondaires. Les mécanismes de croissance et de fusion sont coordonnés dans le temps.
K|Les origines d'une structure sont parfois multiples : éviter d'attribuer toute la face à un seul feuillet.
Q|Quelle population mobile contribue largement au mésenchyme cranio-facial ?|Les cellules des crêtes neurales craniales|Les hématies matures|Les cellules du myocarde adulte|Les crêtes neurales donnent de nombreux dérivés cranio-faciaux.
§
I|L'odontogenèse résulte d'interactions entre l'épithélium oral et le mésenchyme dérivé notamment des crêtes neurales.
S|Stades|La lame dentaire donne les ébauches ; on distingue classiquement les stades bourgeon, cupule et cloche. L'organe de l'émail, la papille et le follicule dentaires participent à la formation de différents tissus.
S|Émail et dentine|Les odontoblastes, dérivés du mésenchyme de la papille, produisent la prédentine puis la dentine minéralisée. Les améloblastes, épithéliaux, produisent l'émail. La pulpe provient de la papille dentaire.
S|Racine et éruption|Après la formation de la couronne, la gaine épithéliale de Hertwig participe à la morphogenèse radiculaire. Le follicule contribue à des structures de soutien. L'éruption associe remodelage osseux et développement des tissus péri-dentaires.
D|Lame dentaire|Bourgeon|Cupule|Cloche|Couronne et racine
K|Émail = améloblastes ; dentine = odontoblastes.
Q|Quelles cellules élaborent la dentine ?|Les odontoblastes|Les améloblastes|Les mélanocytes|Les odontoblastes sécrètent la prédentine.
R|dent-developpement
§
I|Le crâne protège l'encéphale et constitue le cadre des cavités et structures de la face.
S|Neurocrâne|Le frontal, les pariétaux, les temporaux, l'occipital, le sphénoïde et l'ethmoïde participent au neurocrâne. La voûte et la base du crâne présentent des sutures, fosses et ouvertures.
S|Viscérocrâne|Les maxillaires, la mandibule, les zygomatiques, les nasaux, les lacrymaux, les palatins, les cornets nasaux inférieurs et le vomer contribuent au squelette facial. La mandibule participe à l'articulation temporo-mandibulaire.
S|Cavités et foramens|Les orbites et cavités nasales sont formées par plusieurs os. Le foramen magnum permet notamment la continuité avec la moelle spinale ; d'autres ouvertures transmettent nerfs et vaisseaux.
K|La mandibule est un os impair mobile par rapport au crâne via les articulations temporo-mandibulaires.
Q|Quel os porte notamment le foramen magnum ?|L'occipital|Le maxillaire|Le zygomatique|Le grand foramen est situé dans l'os occipital.
§
I|Les muscles de la tête et du cou assurent mastication, expression faciale, mouvements oculaires et posture.
S|Mastication et mimique|Masséter, temporal et ptérygoïdiens sont des muscles majeurs de la mastication, innervés notamment par V3. Les muscles de la mimique sont innervés par le nerf facial VII.
S|Cou|Le sternocléidomastoïdien participe aux mouvements de la tête ; les muscles supra- et infra-hyoïdiens interviennent notamment dans la déglutition et les mouvements de l'os hyoïde. Les scalènes et muscles cervicaux profonds participent à la posture.
S|Orbite|Les quatre muscles droits et deux muscles obliques orientent le globe oculaire. Les nerfs III, IV et VI commandent les muscles extraoculaires selon leur territoire ; le nerf optique II transmet l'information visuelle.
K|V3 = branche mandibulaire du trijumeau, notamment mastication ; VII = muscles de la mimique.
Q|Quel nerf innerve les muscles de la mimique ?|Le facial (VII)|L'optique (II)|Le vestibulocochléaire (VIII)|Le nerf facial commande les muscles de l'expression faciale.
§
I|Les cavités nasales, sinus et oreilles participent à la respiration, l'olfaction, l'audition et l'équilibre.
S|Nez et sinus|Le septum sépare les fosses nasales. Les cornets organisent les méats ; les sinus paranasaux communiquent avec les cavités nasales. On distingue notamment sinus maxillaires, frontaux, sphénoïdiens et cellules ethmoïdales.
S|Oreille externe et moyenne|Le pavillon et le conduit auditif externe dirigent le son vers le tympan. Marteau, enclume et étrier transmettent les vibrations. La trompe auditive relie l'oreille moyenne au nasopharynx.
S|Oreille interne|La cochlée participe à l'audition. Utricule, saccule et canaux semi-circulaires contribuent à l'équilibre. Le nerf vestibulocochléaire transmet ces informations vers les centres.
K|Ne confonds pas trompe auditive (oreille moyenne–pharynx) et conduit auditif externe.
Q|Quel osselet est directement relié à la fenêtre ovale ?|L'étrier|La mandibule|Le marteau|La platine de l'étrier transmet les vibrations vers l'oreille interne.
§
I|Les voies aérodigestives supérieures partagent des espaces et assurent respiration, alimentation, déglutition et phonation.
S|Cavité buccale|Elle contient notamment dents, langue, palais dur et mou. Le plancher buccal comprend des muscles et glandes ; l'isthme du gosier ouvre vers l'oropharynx.
S|Pharynx|Le nasopharynx se situe derrière les cavités nasales, l'oropharynx derrière la bouche et le laryngopharynx plus bas. Le pharynx assure notamment le passage lors de la déglutition.
S|Larynx et trachée|Le larynx comporte des cartilages et replis vocaux. Il protège les voies aériennes et permet la phonation. La trachée possède des anneaux cartilagineux incomplets et se divise vers les bronches principales.
D|Cavités nasales / bouche|Pharynx|Larynx|Trachée
K|Le pharynx est un carrefour ; la trachée est une voie exclusivement respiratoire dans l'anatomie normale.
Q|Quelle structure contient les plis vocaux ?|Le larynx|Le duodénum|Le conduit auditif externe|Les replis vocaux sont situés dans le larynx.
§
I|La topographie du cou permet de situer les régions musculaires, les vaisseaux, les nerfs et les glandes salivaires.
S|Régions cervicales|Le sternocléidomastoïdien constitue un repère pour les triangles antérieur et postérieur du cou. Les plans superficiels et profonds comprennent muscles, fascias et réseaux neurovasculaires.
S|Gaine carotidienne|Elle contient notamment la carotide commune ou interne selon le niveau, la jugulaire interne et le nerf vague. D'autres nerfs et structures traversent ou longent les régions cervicales.
S|Glandes salivaires|La parotide est située près de l'oreille ; la sous-mandibulaire dans la région sous-mandibulaire et la sublinguale dans le plancher buccal. Les conduits déversent la salive dans la cavité orale.
K|Le nerf facial traverse la parotide, mais la commande parasympathique sécrétoire de cette glande est issue du IX.
Q|Où débouchent les conduits des glandes salivaires principales ?|Dans la cavité orale|Dans la trachée|Dans le canal vertébral|Ils conduisent la salive à la bouche.
`);
defineSheets(13,`
I|La galénique transforme une substance active en une forme adaptée à une voie d'administration et à des exigences de qualité.
S|Formes|Les formes solides incluent comprimés, gélules et poudres ; les liquides comprennent solutions et suspensions ; les semi-solides comprennent pommades, crèmes et gels. Une forme stérile répond à des exigences spécifiques.
S|Formulation|Les excipients contribuent notamment à stabilité, fabrication, conservation, libération ou acceptabilité. Le choix dépend des propriétés de la substance active et de la forme recherchée. Une libération modifiée peut modifier le profil d'exposition.
S|Contrôle|L'identité, la teneur, les impuretés, l'uniformité de dosage, la dissolution et la stabilité sont des exemples d'attributs contrôlés selon le produit. Une spécification décrit des essais et critères d'acceptation.
K|Un excipient n'est pas nécessairement pharmacologiquement indifférent dans tous les contextes ; il doit être adapté à la formulation.
Q|Quelle forme contient des particules dispersées dans un liquide ?|Une suspension|Une solution moléculaire homogène par définition|Un comprimé non dispersé|Une suspension est un système hétérogène avec particules dispersées.
§
I|Les opérations pharmaceutiques transforment et assemblent les matières tout en maîtrisant les risques de qualité.
S|Opérations unitaires|Broyage et tamisage modifient ou classent la taille des particules ; mélange et granulation favorisent certaines propriétés de répartition ou d'écoulement. Filtration, séchage et séparation répondent à des objectifs distincts.
S|Fabrication|La compression permet certaines formes solides, l'enrobage apporte des propriétés spécifiques et le conditionnement protège le produit. La nature du procédé dépend du produit et de ses spécifications.
S|Qualité|Les bonnes pratiques de fabrication concernent production, contrôle, documentation et maîtrise des risques. Les procédés et équipements critiques nécessitent des contrôles adaptés. Les exigences à jour dépendent du cadre applicable.
K|Le contrôle final ne remplace pas la maîtrise du procédé : la qualité doit être construite au cours de la fabrication.
Q|Quel procédé classe les particules selon leur taille ?|Le tamisage|La transcription|La centrifugation systématique de toute formulation|Le passage à travers des ouvertures calibrées permet un classement granulométrique.
§
I|Le bon usage relie les caractéristiques pharmaceutiques, l'indication et la sécurité d'utilisation.
S|Information|Le résumé des caractéristiques du produit et la notice documentent notamment les conditions d'utilisation approuvées, précautions et conservation. Les informations officielles complémentaires peuvent concerner alertes et mesures de sécurité.
S|Formes et sécurité|La voie, la forme galénique et la libération conditionnent l'exposition. Deux formes contenant la même substance active ne sont pas automatiquement interchangeables dans toutes les situations. Les modifications d'un médicament doivent respecter les instructions adaptées.
S|Coordination|Prescription, dispensation, administration et surveillance impliquent des responsabilités distinctes. Les échanges d'informations et la traçabilité contribuent à prévenir des erreurs et l'iatrogénie.
K|La connaissance de la substance active seule ne suffit pas pour déduire les conditions d'emploi d'une forme donnée.
Q|Quel document réglementaire détaille les caractéristiques et conditions d'utilisation destinées aux professionnels ?|Le résumé des caractéristiques du produit|Le slogan publicitaire|La seule marque commerciale|Le RCP constitue une référence officielle.
§
I|La conception du médicament cherche une molécule ou modalité présentant un profil d'activité et de qualité adapté.
S|Découverte|Une cible biologique peut être identifiée à partir de données sur un mécanisme. Le criblage de molécules, la conception guidée par la structure et les approches biologiques peuvent fournir des composés candidats.
S|Optimisation|Les relations structure-activité guident les modifications. L'amélioration du profil doit considérer activité, sélectivité, solubilité, stabilité, exposition et toxicité ; une meilleure affinité ne garantit pas une meilleure efficacité en organisme.
S|Développement|Les candidats sont caractérisés par des études précliniques et cliniques appropriées, en parallèle du développement pharmaceutique. La fabrication reproductible et la maîtrise des impuretés contribuent à la qualité.
D|Identification du besoin et de la cible|Découverte|Optimisation|Développement
K|Le meilleur ligand dans un test isolé n'est pas nécessairement le meilleur candidat médicament.
Q|Que vise une relation structure-activité ?|Relier des variations de structure chimique à des effets mesurés|Mesurer uniquement la couleur|Remplacer toutes les études de sécurité|Elle aide à orienter l'optimisation chimique.
`);
defineSheets(14,`
I|La thermodynamique décrit les équilibres ; la cinétique étudie les vitesses de transformation.
S|Prévision|Le quotient réactionnel Qr compare l'état du système à la constante d'équilibre K. À l'équilibre Qr = K. Le sens thermodynamiquement favorable dépend des conditions et de la composition.
S|Cinétique|Une loi de vitesse peut s'écrire v = k[A]^m[B]^n dans un modèle adapté. L'ordre est déterminé par l'expérience et ne se déduit pas toujours des coefficients stœchiométriques. Pour une réaction d'ordre 1, la concentration suit une décroissance exponentielle.
S|Température et catalyse|La loi d'Arrhenius relie souvent k à la température : k = A exp(−Ea/RT). Un catalyseur fournit une voie réactionnelle différente et accélère l'établissement de l'équilibre sans modifier la constante d'équilibre.
K|Une réaction thermodynamiquement favorable peut être très lente.
Q|Que modifie un catalyseur idéal à température fixée ?|La cinétique, pas la constante d'équilibre|La constante d'équilibre nécessairement|Le nombre de protons de tous les éléments|Il accélère les transformations en modifiant le chemin réactionnel.
§
I|Comprendre les mécanismes organiques permet de prévoir quelles liaisons se forment ou se rompent.
S|Réactivité|Les sites nucléophiles apportent un doublet électronique ; les sites électrophiles peuvent l'accepter. La polarisation des liaisons et la stabilisation des intermédiaires influencent le mécanisme.
S|Grandes familles|Une addition combine des fragments sur un système insaturé ; une substitution remplace un groupe par un autre ; une élimination retire des fragments avec formation possible d'une insaturation. Les réactions d'oxydation et réduction modifient l'état d'oxydation.
S|Mécanisme et sélectivité|Les flèches courbes représentent le mouvement des électrons ; chaque étape doit respecter charges et valences. La chimiosélectivité concerne les fonctions, la régiosélectivité les positions et la stéréosélectivité les stéréoisomères.
K|Une équation-bilan ne démontre pas à elle seule un mécanisme élémentaire.
Q|Comment appelle-t-on le remplacement d'un groupe par un autre ?|Une substitution|Une simple dilution|Une chromatographie|Une substitution modifie la connectivité en remplaçant un groupe.
§
I|La synthèse et l'hémisynthèse constituent deux approches permettant d'obtenir des substances d'intérêt pharmaceutique.
S|Synthèse|La synthèse part de précurseurs et utilise une suite de transformations. La rétrosynthèse consiste à raisonner depuis la cible vers des intermédiaires accessibles, en envisageant les liaisons à former.
S|Hémisynthèse|Une molécule naturelle ou issue d'une production biologique peut servir de précurseur complexe, ensuite modifié chimiquement. Cela peut permettre de conserver certaines caractéristiques structurales tout en adaptant les propriétés.
S|Évaluation|Le rendement global est le produit des rendements fractionnaires des étapes successives. Pureté, stéréochimie, stabilité, déchets, reproductibilité et contrôles importent autant que l'obtention de la structure cible.
K|Deux étapes à 80 % de rendement chacune donnent un rendement global théorique de 0,8 × 0,8 = 64 %.
Q|L'hémisynthèse utilise notamment…|Un précurseur complexe d'origine naturelle ou biologique ensuite modifié|Uniquement des atomes métalliques sans précurseur|Une irradiation diagnostique|Le précurseur fournit une partie de la structure de départ.
§
I|Les plantes fournissent des substances d'intérêt pharmacologique, mais leur évaluation exige identification, caractérisation et sécurité.
S|Origines|Une matière végétale peut provenir de feuilles, racines, écorces, fleurs ou autres parties identifiées. Les plantes synthétisent notamment des alcaloïdes, terpènes, composés phénoliques et hétérosides ; leur composition varie.
S|Caractérisation|L'identification botanique, la partie utilisée, le procédé, les teneurs et impuretés contribuent à la qualité. Un extrait est généralement un mélange ; une substance purifiée est différente d'une préparation végétale complexe.
S|Sécurité|Une origine naturelle ne garantit ni efficacité ni innocuité. Les plantes et extraits peuvent avoir des effets indésirables et des interactions. Les exigences réglementaires dépendent de la catégorie du produit ; se référer à l'ANSM et à la Pharmacopée.
K|La standardisation d'une préparation vise une composition ou des caractéristiques reproductibles ; elle ne prouve pas automatiquement un bénéfice clinique.
Q|L'origine végétale garantit-elle l'absence de risque ?|Non|Oui, pour toute plante|Oui, si elle a une odeur agréable|Les substances naturelles peuvent avoir des effets pharmacologiques, toxiques ou des interactions.
R|plantes-ansm
`);
const allChapters=()=>Object.values(chapterSheets).flat();
const chapterById=id=>allChapters().find(c=>c.id===id);
