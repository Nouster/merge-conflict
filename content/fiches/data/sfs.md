---
mot: SFS
titre: "SFS (Sequential Feature Selector)"
niveau: 2
voir_aussi: [RFE, REDUNDANCY, SELECTION]
docs:
  - titre: "scikit-learn – Sequential Feature Selection"
    url: https://scikit-learn.org/stable/modules/feature_selection.html#sequential-feature-selection
defis:
  - affirmation: "Le SFS fonctionne avec un modèle sans coefficients, comme les k plus proches voisins."
    reponse: vrai
    explication: "Il ne regarde que le score."
    phrase: "Contrairement au RFE, il n'a pas besoin de coefficients ni d'importances."
  - affirmation: "Le SFS essaie tous les sous-ensembles de variables."
    reponse: faux
    explication: "La recherche est gloutonne."
    phrase: "Attendre le meilleur sous-ensemble possible : la recherche est gloutonne et ne revient pas sur ses choix."
---

## Définition

Le SFS **construit un sous-ensemble de variables une à une, en gardant à chaque pas celle qui améliore le plus le score en validation croisée**. Il peut aussi partir de toutes et en retirer. Contrairement au RFE, il n'a pas besoin de coefficients ni d'importances.

## Analogie

Composer une équipe en recrutant à chaque tour la personne qui fait le plus progresser le groupe.

## En pratique

```python
from sklearn.datasets import load_iris
from sklearn.feature_selection import SequentialFeatureSelector
from sklearn.neighbors import KNeighborsClassifier

X, y = load_iris(return_X_y=True)
sfs = SequentialFeatureSelector(KNeighborsClassifier(),
                                n_features_to_select=2,
                                direction="forward")  # une par une
print(sfs.fit(X, y).get_support())
```

## Pièges courants

- Sélectionner sur toutes les données puis évaluer : placer la sélection dans le pipeline validé.
- Attendre le meilleur sous-ensemble possible : la recherche est gloutonne et ne revient pas sur ses choix.

## À retenir

- Juge au score, pas aux coefficients.
- En avant ou en arrière, coûteux.
