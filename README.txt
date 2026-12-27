MedAtlas — Version 3.1 | Atlas anatomique et fiches par chapitre
================================================================

INSTALLATION SUR GITHUB PAGES (gratuite)
1. Décompresser l'archive MedAtlas-V3.1-sans-dossiers.zip sur ton appareil.
2. Ouvrir le dépôt lilou2404/MedAtlas, branche publiée par GitHub Pages.
3. Add file > Upload files : sélectionner TOUS les fichiers décompressés
   et les importer directement à la racine du dépôt. Remplacer les anciens
   fichiers du même nom. Aucun sous-dossier à créer ni à importer.
   IMPORTANT : index.html et atlas-complet.html restent à la racine.
   Ne pas téléverser uniquement l'archive ZIP : GitHub Pages ne la décompresse pas.
   Chaque fichier est inférieur à 25 Mo et peut être envoyé via le navigateur.
   En cas de sélection limitée, envoyer les fichiers en plusieurs fois.
4. Commit changes. Attendre la publication GitHub Pages, puis actualiser.
5. Ouvrir https://lilou2404.github.io/MedAtlas/
   L'entrée principale « Atlas anatomique 3D » ouvre :
   https://lilou2404.github.io/MedAtlas/atlas-complet.html
   Pour forcer le rendu allégé : atlas-complet.html?rendu=leger
   L'ancien atlas reste à atlas3d.html, avec un lien vers le nouvel atlas.

MISE À JOUR DEPUIS LA VERSION 3.0.1
Si la version 3.0.1 sans dossiers est déjà en ligne, utiliser plutôt
MedAtlas-V3.1-mise-a-jour.zip : décompresser, puis importer les huit fichiers
à la racine du dépôt en remplaçant ceux de même nom. Les modèles 3D existants
restent intacts. Conserver les autres fichiers. Si une version plus ancienne
est installée ou si le dépôt est incomplet, utiliser l’archive complète.

NOUVEAU : COURS & FICHES
- 91 chapitres intégrés dans les 13 matières du PASS.
- Synthèses explicatives originales en français, sommaire, notions essentielles,
  pièges, 21 schémas de processus et une autoévaluation corrigée par chapitre.
- 91 flashcards supplémentaires ; recherche par sujet ou terme du cours.
- Progression et reprise du dernier chapitre ; enregistrement local.
- Références associées à chaque chapitre parmi 141 ressources. Les liens
  externes donnent accès aux documents originaux et aux cours plus détaillés.
- Ce sont des synthèses de révision, pas des polycopiés de faculté complets.
  Relecture par des enseignants et extension du contenu encore nécessaires.

ATLAS CONSERVÉ (VERSION 3.0.1)
- 30 fichiers GLB locaux, avec 986 occurrences de maillages décodées et
  356 identifiants anatomiques distincts (incluant des groupes).
  Ces chiffres incluent les versions régionales détaillées et les deux corps ;
  ils ne correspondent pas au nombre de structures humaines indépendantes.
- Modèle masculin : squelette, muscles, articulations et ligaments, cerveau,
  nerfs et organes des sens, cœur et vaisseaux, organes digestifs, respiratoires,
  urinaires, endocriniens et reproducteurs, organes lymphoïdes, peau.
- Modèle féminin partiel : 6 couches. Il manque notamment le squelette
  de la tête et des bras, les couches musculaire et lymphoïde séparées.
- 16 fichiers de détail régional : tête, cou, thorax, abdomen, pelvis, dos,
  membres supérieurs et inférieurs, pour nerfs et vaisseaux masculins.
- Couches indépendantes et filtres : artères, veines, cœur, vaisseaux mixtes ;
  appareils digestif, respiratoire, urinaire, endocrinien et reproducteur.
- Toucher le modèle pour sélectionner ; un doigt pour tourner ; deux doigts
  pour zoomer/déplacer. Orientation face/dos/gauche/droite, recentrage, plein
  écran dans la page, recherche, isolement, masque et transparence (WebGL).
- Quiz « cherche et trouve » et QCM d'identification par système, sur des noms
  usuels sélectionnés. Résultats enregistrés dans le navigateur, sans compte.
- Coupes virtuelles sagittales, frontales et axiales (WebGL uniquement).
  Ce sont des sections géométriques du modèle, PAS des scans médicaux.
- Imagerie : sept images médicales libres (cerveau, thorax, abdomen, genou),
  quiz des plans et dix images d'une série cérébrale axiale navigable.
  Les coupes intermédiaires ne sont pas incluses. Images distinctes des modèles.
- Rendu WebGL si disponible ; rendu Canvas logiciel allégé si indisponible.
  Sur iPhone/iPad, le rendu allégé permet d'explorer les modèles mais réduit
  les détails, ne prend pas en charge les coupes et la transparence.
- Tous les modèles et images sont locaux. Aucun CDN, abonnement, serveur
  payant ou authentification requis. Chargement à la demande des systèmes.

COURS / PASS
- Le sélecteur Programme AMU a été retiré, même si l'ancien choix était
  enregistré. Navigation uniquement par les 13 matières auparavant retenues
  pour AMU, sous des intitulés généraux, sans numérotation nationale imposée.
- Le catalogue comprend désormais 141 ressources françaises. Le site conserve les
  liens universitaires, anciens exercices, fiches, flashcards, QCM et planning.
- Les références AMU demeurent uniquement dans les sources, pour traçabilité.
  Le contenu ne couvre pas forcément l'intégralité des programmes locaux.
- Les options de personnalisation, thèmes et progression locale sont conservées.

VALIDATION ET LIMITES
- 30/30 GLB décodés avec Three.js et MeshoptDecoder. Tous les identifiants
  anatomiques ont un intitulé français ; les maillages et leurs regroupements
  ont été conservés.
- Tests de la v3.1 : navigation des 91 chapitres, recherche, autoévaluation,
  références, progression et flashcards ; ancien atlas conservé.
- Tests automatisés de l’atlas v3.0.1 : catalogue général, thème, personnalisation, routes,
  chargement des couches, recherche, sélection, masque, détail régional,
  modèle féminin, quiz, galerie et rendu logiciel sur canvas.
- Le navigateur Safari/iOS, le rendu WebGL réel et le déploiement GitHub Pages
  doivent encore être testés sur les appareils de l'utilisateur.
- Terminologie et exercices éditoriaux ; une relecture anatomique complète
  par un enseignant reste nécessaire. Pas de garantie d'exhaustivité, pas de
  simulation microscopique, pas de totalité des capillaires, fibres ou branches.
- Usage pédagogique uniquement, pas de diagnostic ni de décision clinique.

LICENCES
Les maillages Marrow sont distribués sous CC BY-SA 4.0 et proviennent de
Z-Anatomy, BodyParts3D et du HuBMAP Human Reference Atlas pour le corps féminin.
Voir anatomy-ATTRIBUTION.txt et anatomy-manifest-download.json.
Les images CC0 et CC BY-SA 4.0 : imagerie-ATTRIBUTION.txt.
L'Atlas Écorché antérieur : ATTRIBUTION-3D.txt.
Three.js, Meshopt : licences MIT jointes.

medatlas-source.zip contient le code et les notices sans les fichiers binaires
GLB/images : l'archive principale est nécessaire pour déployer le site complet.
