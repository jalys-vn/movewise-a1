# MoveWise A1

Prototype statique de réservation train + bus, en français. Aucune donnée réelle ni paiement. Le bouton Payer ne déclenche rien. Les choix sont conservés dans l’onglet.

## GitHub Pages

Dans Settings → Pages, sélectionner Deploy from a branch, main, /(root), puis enregistrer. Vérifier le lien affiché par GitHub après le déploiement.

## Recette avant partage

- Tester les huit combinaisons : aucune 60 €, garantie 68 €, siège 64 €, bagage 66 €, garantie + siège 72 €, garantie + bagage 74 €, siège + bagage 70 €, toutes 78 €.
- Revenir du récapitulatif au train, retirer la garantie et revenir : 74 € → 66 €, bagage conservé, frais affichés une seule fois.
- Tester les étapes visitées, le focus du titre, les cases et le bouton au clavier. Vérifier 1440 et 1280 px sans défilement horizontal. Vérifier le chargement du logo et remplacer sa référence distante par une copie locale du fichier fourni avant diffusion si le lien ne charge pas.
- En test modéré, recueillir d’abord la décision spontanée sur le premier récapitulatif, puis demander une modification d’option.
