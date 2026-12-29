---
mot: CATBOOST
titre: "CatBoost"
niveau: 1
voir_aussi: [XGBOOST, ADABOOST, ENSEMBLE]
docs:
  - titre: "CatBoost – CatBoostClassifier"
    url: https://catboost.ai/docs/en/concepts/python-reference_catboostclassifier
defis:
  - affirmation: "Le paramètre `cat_features` indique les colonnes catégorielles."
    reponse: vrai
    explication: "La librairie les encode elle-même."
    phrase: "`cat_features` désigne les colonnes catégorielles."
  - affirmation: "Ajouter des itérations améliore toujours le score sur de nouvelles données."
    reponse: faux
    explication: "Le surapprentissage finit par arriver."
    phrase: "Multiplier les itérations sans contrôle : surveiller un jeu de validation et s'arrêter à temps."
---

## Définition

CatBoost est **une librairie de gradient boosting sur arbres**. Elle sait traiter directement les variables catégorielles, sans encodage manuel préalable.

## Analogie

Une équipe de correcteurs qui passent l'un après l'autre, chacun rattrapant les fautes restantes.

## En pratique

```python
from catboost import CatBoostClassifier

X = [["Lyon", 3], ["Nice", 1], ["Lyon", 5], ["Nice", 2]]
model = CatBoostClassifier(iterations=10, verbose=0)
model.fit(X, [1, 0, 1, 0], cat_features=[0])  # colonne texte déclarée
```

## Pièges courants

- Encoder soi-même les catégories avant : déclarer les colonnes avec `cat_features`.
- Multiplier les itérations sans contrôle : surveiller un jeu de validation et s'arrêter à temps.

## À retenir

- Boosting d'arbres, fort avec les catégories.
- `cat_features` désigne les colonnes catégorielles.
