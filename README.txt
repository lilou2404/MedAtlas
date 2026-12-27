MedAtlas — Version 2.1 : Atlas 3D tactile et compatibilité mobile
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
