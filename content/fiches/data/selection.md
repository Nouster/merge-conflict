---
mot: SELECTION
titre: Sélection de variables
niveau: 2
voir_aussi: [RFE, SFS, PCA]
docs:
  - titre: scikit-learn – Feature selection
    url: https://scikit-learn.org/stable/modules/feature_selection.html
defis:
  - affirmation: "Sélectionner les variables avant la validation croisée provoque une fuite."
    reponse: vrai
    explication: "Le test influence alors le choix."
    phrase: "Sélectionner sur tout le jeu avant la validation croisée : c'est une fuite, mettre l'étape dans le pipeline."
  - affirmation: "Sélectionner des variables crée de nouvelles colonnes combinées."
    reponse: faux
    explication: "Elle garde des colonnes existantes."
    phrase: "La sélection de variables **garde un sous-ensemble des colonnes d'origine** pour simplifier le modèle."
---

## Définition

La sélection de variables **garde un sous-ensemble des colonnes d'origine** pour simplifier le modèle. Une réduction de dimension comme la PCA fabrique au contraire de nouvelles colonnes mélangées.

## Analogie

Faire sa valise : on choisit des affaires, on ne les fond pas ensemble.

## En pratique

```python
from sklearn.datasets import load_iris
from sklearn.feature_selection import SelectKBest, f_classif
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import cross_val_score
from sklearn.pipeline import make_pipeline

X, y = load_iris(return_X_y=True)
modele = make_pipeline(
    SelectKBest(f_classif, k=2),  # garde 2 colonnes
    LogisticRegression(),
)
print(cross_val_score(modele, X, y, cv=5).mean())
```

## Pièges courants

- Sélectionner sur tout le jeu avant la validation croisée : c'est une fuite, mettre l'étape dans le pipeline.
- Juger chaque variable seule : certaines ne servent qu'à deux, tester aussi des méthodes qui les combinent.

## À retenir

- Les colonnes gardées restent interprétables.
- Toujours dans le pipeline.
