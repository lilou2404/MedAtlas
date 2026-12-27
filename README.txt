MedAtlas — Version 2 : Atlas anatomique 3D
==========================================

MISE EN LIGNE
Décompresser l'archive et charger tous ses fichiers à la racine du dépôt
GitHub lilou2404/MedAtlas, en remplaçant les fichiers portant les mêmes noms.
Une fois le déploiement GitHub Pages terminé, ouvrir l'accueil puis Atlas 3D.
L'adresse de l'atlas sera /MedAtlas/atlas3d.html.

Les clés de stockage local de la V1 sont conservées. Les résultats atlas 3D
sont suivis séparément sur le même navigateur (medatlas.atlas3d.v2).

MODELE 3D ET DEPENDANCES
Le modèle authentique Écorché, version source figée au commit
320805e06aee51e2e6f6b22533eb2a59d43f2d4d, est téléchargé sur demande,
depuis jsDelivr puis GitHub Raw si besoin (environ 6 Mo). Il comporte 634
maillages distincts (198 osseux, 362 musculaires, autres tissus). Le moteur
Three.js 0.186.1 et le décodeur Meshopt sont libres et chargés en HTTPS.
Aucune clé API ou souscription n'est requise. Internet est nécessaire au
premier chargement de la 3D ; le modèle et les modules ne sont pas inclus
dans cette archive. Pour disposer d'une copie du modèle dans le dépôt,
télécharger le fichier original ecorche.meshopt.glb ici :
https://github.com/Charleeh/ecorche/blob/320805e06aee51e2e6f6b22533eb2a59d43f2d4d/model/ecorche.meshopt.glb
et le placer à la racine du dépôt comme secours aux deux URL distantes.
Conserver les crédits et la licence dans ce cas.

Compatibilité : navigateur récent avec JavaScript, WebGL 2, importmap et
accès HTTPS. En cas d'échec, la version 2D reste accessible. Les exercices
de la version 1 ne sont pas modifiés. Le modèle a été inspecté à partir
de son fichier GLB (634 maillages confirmés), mais le rendu WebGL n'a pas
pu être testé dans le navigateur distant où le WebGL est désactivé.

CREDITS
Voir ATTRIBUTION-3D.txt et la rubrique Sources, licence et limites de
l'atlas. Les maillages sont sous licence CC BY-SA 4.0 et ne sont pas
modifiés dans MedAtlas. Modèle masculin adulte, non clinique, non exhaustif.
Les traductions osseuses ont été testées sur la liste des 198 maillages ;
les muscles non traduits conservent leur nom original anglais et ne figurent
pas dans les quiz français. Relecture scientifique indépendante nécessaire.
