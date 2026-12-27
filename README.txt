MedAtlas — Version 2.3 : Bibliothèque de cours et flashcards
===============================================================

MISE EN LIGNE
Décompresser l'archive et charger TOUT son contenu à la racine du dépôt
GitHub lilou2404/MedAtlas, en remplaçant les fichiers portant les mêmes noms.
Ne pas charger l'archive principale telle quelle. Le fichier ecorche.meshopt.glb
doit être à côté de index.html ; les modules JavaScript sont aussi à la racine.
Après le déploiement GitHub Pages, actualiser la page et ouvrir Atlas 3D.
https://lilou2404.github.io/MedAtlas/atlas3d.html

NOUVEAUTÉS
- Un doigt : faire pivoter le modèle ; bouton Déplacer : translation à un doigt.
- Deux doigts : pincer/écarter pour zoomer, glisser ensemble pour déplacer.
- Toucher brièvement une structure : sélectionner ou répondre à un quiz.
- Les mouvements et gestes à plusieurs doigts ne comptent pas comme des réponses.
- Bouton Plein écran : agrandissement dans la page, y compris iPhone/iPad.
- Le modèle GLB d'origine (6 004 016 octets) et le moteur Three.js sont inclus
  localement. Pas de dépendance à un CDN ; pas de compte ni d'API payante.
- Le moteur tente WebGL2 puis, si indisponible, affiche les mêmes structures
  avec un rendu logiciel 3D allégé, utilisant des maillages simplifiés.
- Lien « Ouvrir le rendu allégé » pour forcer le mode sans WebGL :
  https://lilou2404.github.io/MedAtlas/atlas3d.html?rendu=leger
- Diagnostic d'erreur plus précis. Modèle et moteur testés localement ; la
  compatibilité et le confort tactile doivent encore être vérifiés sur un vrai
  iPhone/iPad.

Les clés de stockage local de la V1 et de la V2 sont conservées.

MODELE ET LICENCES
Écorché, CC BY-SA 4.0, commit 320805e06aee51e2e6f6b22533eb2a59d43f2d4d.
634 maillages indépendants, 198 osseux, 362 musculaires, autres tissus.
Géométrie non modifiée dans le fichier. En rendu allégé, simplification
temporaire pour le dessin à l'écran. Voir ATTRIBUTION-3D.txt et les licences.
Le fichier glb est inclus dans la distribution complète et non dans
medatlas-source.zip ; source originale :
https://github.com/Charleeh/ecorche/blob/320805e06aee51e2e6f6b22533eb2a59d43f2d4d/model/ecorche.meshopt.glb

Projet pédagogique indépendant, modèle adulte masculin non exhaustif.
Les traductions et exercices nécessitent une relecture scientifique.

V2.2 — PERSONNALISATION ET NOMENCLATURE
Depuis Paramètres > Modules affichés, activer/désactiver les cours, atlas 2D,
atlas 3D, QCM, flashcards, planning, carnet d'erreurs et statistiques.
Les réglages sont conservés dans le navigateur, et les progrès ne sont pas
effacés. Accueil, Sources et Paramètres restent accessibles.

Contrôle terminologique du 27/12/2026 : 472 maillages ont un nom français
recoupé, dont les 198 osseux ; 467 maillages sont admissibles aux quiz, car
les structures fibreuses et tendineuses confirmées en sont exclues.
162 maillages restent à confirmer et ne sont pas utilisés dans les quiz.
Les dénominations sont recoupées avec les listes TAH français/anglais, par
leurs identifiants de nomenclature ; les noms usuels et certains synonymes
du carpe ont été comparés au dictionnaire de l'Académie nationale de médecine.
Références détaillées dans Sources & validation et sur chaque fiche de
structure confirmée. TAH, travaux en cours, Université de Fribourg,
CC BY-SA 4.0 : https://ifaa.unifr.ch/Public/TNAEntryPage/
FIPAT, Terminologia Anatomica, 2e édition (standard latin/anglais) :
https://fipat.library.dal.ca/TA2/
Académie nationale de médecine :
https://www.academie-medecine.fr/le-dictionnaire/
Il s'agit d'une vérification des noms, pas d'une validation indépendante
de la forme, de la position ou de la latéralité des maillages ni des exercices.


V2.3 — BIBLIOTHÈQUE DE RESSOURCES
13 programmes PDF officiels d'Aix-Marseille Université 2026–2027 et accès
aux huit mineures. 84 rubriques thématiques, 77 ressources externes
distinctes, dont deux jeux de flashcards en PDF (Toulouse et Brest).
Les supports externes sont classés avec l'auteur, la langue, le type,
le lien original et les limites de la ressource. Plusieurs ressources
sont en anglais, d'autres sont des catalogues ou des supports d'un autre
niveau. Ce n'est pas une collection complète de cours officiels PASS AMU.
Les liens publics peuvent changer ; certains MOOC requièrent un compte.
Les documents AMETICE et les polycopiés du tutorat ne sont pas recopiés.
Aucune des données de cours, cartes et QCM existantes n'a été modifiée.
Les anciens contenus originaux restent explicitement en version pilote.

Toute personne disposant d'un support qu'elle a le droit d'utiliser peut
coller son texte original dans la page UE, avec auteur et source.
Le texte brut et ses retours à la ligne sont préservés (les schémas, PDF,
images, tableaux complexes et mise en forme d'origine ne sont pas importés).
L'import de cartes TSV accepte question et réponse séparées par une
tabulation, une carte par ligne, et conserve les champs en texte brut.
Les imports sont limités à 150 000 caractères par fiche et 500 cartes
par ajout. Ils ne sont jamais publiés sur GitHub : ils restent dans
le navigateur et sont inclus dans la sauvegarde locale de l'utilisateur.
N'importer et ne partager que les ressources dont on dispose des droits.
Le catalogue de l'année suivante sera complété après publication AMU.
