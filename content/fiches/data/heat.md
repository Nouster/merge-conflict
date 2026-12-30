---
mot: HEAT
titre: "Heatmap"
niveau: 2
voir_aussi: [CLUSTERMAP, DISTRIBUTION]
docs:
  - titre: "seaborn – heatmap"
    url: https://seaborn.pydata.org/generated/seaborn.heatmap.html
defis:
  - affirmation: "Pour des corrélations, mieux vaut centrer l'échelle sur zéro."
    reponse: vrai
    explication: "Signe et force deviennent lisibles."
    phrase: "Laisser l'échelle automatique pour des corrélations : fixer -1, 1 et centrer sur 0."
  - affirmation: "Une heatmap simple réordonne les lignes par ressemblance."
    reponse: faux
    explication: "Elle garde l'ordre fourni."
    phrase: "Elle **garde l'ordre fourni** des lignes et colonnes."
---

## Définition

Une **heat**map représente une **matrice par des couleurs** : on repère d'un coup d'œil les zones fortes ou faibles. Elle **garde l'ordre fourni** des lignes et colonnes.

## Analogie

Une image de caméra thermique : sans lire un chiffre, on voit où ça chauffe.

## En pratique

```python
import seaborn as sns

m = [[1.0, 0.8, -0.3],
     [0.8, 1.0, -0.1],
     [-0.3, -0.1, 1.0]]
sns.heatmap(m, vmin=-1, vmax=1, center=0, cmap="vlag", annot=True)  # couleur = valeur
```

## Pièges courants

- Laisser l'échelle automatique pour des corrélations : fixer -1, 1 et centrer sur 0.
- Afficher des milliers de libellés : agréger ou sélectionner avant.

## À retenir

- Valeur traduite en couleur.
- Toujours montrer l'échelle.
