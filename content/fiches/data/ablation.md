---
mot: ABLATION
titre: "Étude d'ablation"
niveau: 2
voir_aussi: [BENCHMARK, TRADEOFF]
docs:
  - titre: "Google – Machine Learning Glossary"
    url: https://developers.google.com/machine-learning/glossary
defis:
  - affirmation: "Une ablation mesure l'apport d'un composant en le retirant."
    reponse: vrai
    explication: "On compare avec et sans."
    phrase: "**retire ou désactive une partie d'un système pour mesurer ce qu'elle apportait**"
  - affirmation: "Si le score ne bouge pas, la variable retirée ne contient aucune information."
    reponse: faux
    explication: "Une autre peut la porter."
    phrase: "Conclure qu'une variable est inutile car son retrait ne change rien : une variable corrélée peut la remplacer."
---

## Définition

Une étude d'ablation **retire ou désactive une partie d'un système pour mesurer ce qu'elle apportait**. Le modèle est réévalué dans les mêmes conditions, avec et sans.

## Analogie

Enlever un ingrédient de la recette et goûter : si personne ne voit la différence, il ne servait guère.

## En pratique

```python
from sklearn.datasets import make_regression
from sklearn.linear_model import LinearRegression
from sklearn.model_selection import cross_val_score

X, y = make_regression(n_features=6, n_informative=3, noise=10,
                       shuffle=False, random_state=0)  # 3 utiles, 3 de bruit
complet = cross_val_score(LinearRegression(), X, y).mean()
for i in range(X.shape[1]):
    reste = [j for j in range(X.shape[1]) if j != i]
    sans = cross_val_score(LinearRegression(), X[:, reste], y).mean()
    print(i, round(complet - sans, 3))  # perte due au retrait
```

## Pièges courants

- Changer plusieurs choses à la fois : retirer une brique à la fois, le reste identique.
- Conclure qu'une variable est inutile car son retrait ne change rien : une variable corrélée peut la remplacer.

## À retenir

- Retirer, réévaluer, comparer.
- Mêmes données, même mesure.
