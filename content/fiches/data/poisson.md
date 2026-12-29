---
mot: POISSON
titre: "Loi de Poisson"
niveau: 1
voir_aussi: [NORMAL, TWEEDIE, VARIANCE]
docs:
  - titre: "scikit-learn – PoissonRegressor"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.PoissonRegressor.html
defis:
  - affirmation: "Dans une loi de Poisson, la variance égale la moyenne."
    reponse: vrai
    explication: "Un seul paramètre fixe les deux."
    phrase: "Moyenne et variance égales."
  - affirmation: "Elle convient à des événements qui se provoquent les uns les autres."
    reponse: faux
    explication: "Elle suppose des événements indépendants."
    phrase: "L'appliquer à des événements qui se déclenchent entre eux : ils ne sont plus indépendants, il faut un autre modèle."
---

## Définition

La **loi de Poisson décrit le nombre d'événements survenant dans un intervalle**, quand ils sont indépendants et de rythme moyen constant. Elle sert à modéliser des comptages.

## Analogie

Les gouttes d'une bruine sur une dalle : en moyenne trois par seconde, parfois une, parfois six.

## En pratique

```python
import numpy as np

rng = np.random.default_rng(0)
appels = rng.poisson(lam=3, size=10)  # en moyenne 3 appels par heure
print(appels)
```

## Pièges courants

- L'appliquer à des événements qui se déclenchent entre eux : ils ne sont plus indépendants, il faut un autre modèle.
- Ignorer que la variance égale la moyenne : des données bien plus dispersées demandent une loi mieux adaptée.

## À retenir

- Des comptages : 0, 1, 2, …
- Moyenne et variance égales.
