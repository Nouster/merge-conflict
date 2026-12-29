---
mot: RSS
titre: RSS (somme des carrés des résidus)
niveau: 2
voir_aussi: [MSE, OLS, TSS]
docs:
  - titre: scikit-learn – Ordinary Least Squares
    url: https://scikit-learn.org/stable/modules/linear_model.html
defis:
  - affirmation: "Une RSS dépend du nombre de points."
    reponse: vrai
    explication: "C'est une somme, pas une moyenne."
    phrase: "Comparer des RSS de jeux de tailles différentes : la somme grossit avec n, comparer des MSE."
  - affirmation: "La RSS est la moyenne des erreurs au carré."
    reponse: faux
    explication: "La moyenne, c'est la MSE."
    phrase: "Elle n'est pas divisée par le nombre de points, à la différence de la MSE."
---

## Définition

La RSS est **la somme des carrés des écarts entre observations et prédictions**. Elle n'est pas divisée par le nombre de points, à la différence de la MSE.

## Analogie

Additionner toutes les pénalités d'un parcours, sans en faire la moyenne.

## En pratique

```python
import numpy as np

y = np.array([3.0, 5.0, 7.0])
y_pred = np.array([2.0, 5.0, 9.0])
rss = ((y - y_pred) ** 2).sum()  # somme, pas moyenne
print(rss)  # 5.0
```

## Pièges courants

- Comparer des RSS de jeux de tailles différentes : la somme grossit avec n, comparer des MSE.
- Choisir le modèle à la plus faible RSS d'entraînement : ajouter des variables la fait baisser, valider à part.

## À retenir

- Somme des résidus au carré.
- Objectif des moindres carrés.
