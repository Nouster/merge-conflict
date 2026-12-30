---
mot: XGBOOST
titre: "XGBoost"
niveau: 1
voir_aussi: [CATBOOST, ENSEMBLE, FOREST]
docs:
  - titre: "XGBoost – Documentation"
    url: https://xgboost.readthedocs.io/en/stable/
defis:
  - affirmation: "Dans le boosting, chaque arbre corrige les erreurs des précédents."
    reponse: vrai
    explication: "C'est le principe."
    phrase: "**ajoute des arbres qui corrigent les erreurs des précédents**"
  - affirmation: "XGBoost bat forcément tout modèle simple."
    reponse: faux
    explication: "Il faut comparer."
    phrase: "Le croire toujours meilleur : le comparer à un modèle simple de référence."
---

## Définition

XGBoost est une bibliothèque de gradient boosting : elle **ajoute des arbres qui corrigent les erreurs des précédents**. Elle est réputée efficace sur les données en tableau.

## Analogie

Une relecture en chaîne : chaque relecteur s'attaque aux fautes restantes.

## En pratique

```python
from xgboost import XGBClassifier

X, y = [[0], [1], [2], [3]], [0, 0, 1, 1]
model = XGBClassifier(n_estimators=20, min_child_weight=0)  # 20 tours
model.fit(X, y)
print(model.predict([[3]]))
```

## Pièges courants

- Empiler des arbres sans limite : surveiller un jeu de validation et arrêter à temps.
- Le croire toujours meilleur : le comparer à un modèle simple de référence.

## À retenir

- Arbres ajoutés en série.
- Puissant, mais à régler.
