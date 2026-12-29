---
mot: WRAPPER
titre: "Méthode wrapper"
niveau: 2
voir_aussi: [RFE, PARSIMONY]
docs:
  - titre: "scikit-learn – Feature selection"
    url: https://scikit-learn.org/stable/modules/feature_selection.html
defis:
  - affirmation: "Une méthode wrapper est coûteuse."
    reponse: vrai
    explication: "Elle entraîne de nombreux modèles."
    phrase: "Coûteux mais adapté au modèle."
  - affirmation: "Sélectionner les variables sur tout le jeu ne fausse pas la validation."
    reponse: faux
    explication: "Le test a déjà influencé le choix."
    phrase: "Sélectionner les variables sur tout le jeu avant la validation croisée : le score est gonflé ; sélectionner à l'intérieur de chaque pli."
---

## Définition

Une méthode **wrapper** choisit les variables **en entraînant un modèle sur différents sous-ensembles** pour les comparer. Un filtre, lui, note les variables par une statistique, sans ce modèle.

## Analogie

Composer une équipe en faisant jouer des matchs d'essai plutôt qu'en lisant les fiches des joueurs.

## En pratique

```python
from sklearn.datasets import make_classification
from sklearn.feature_selection import SequentialFeatureSelector
from sklearn.neighbors import KNeighborsClassifier

X, y = make_classification(n_samples=100, n_features=6, random_state=0)
sel = SequentialFeatureSelector(KNeighborsClassifier(),
                                n_features_to_select=2)  # essaie et compare
sel.fit(X, y)
print(sel.get_support())
```

## Pièges courants

- Sélectionner les variables sur tout le jeu avant la validation croisée : le score est gonflé ; sélectionner à l'intérieur de chaque pli.
- Lancer un wrapper sur des milliers de colonnes : le coût explose ; dégrossir d'abord avec un filtre.

## À retenir

- Le modèle juge les sous-ensembles.
- Coûteux mais adapté au modèle.
