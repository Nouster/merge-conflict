---
mot: LASSO
titre: "Lasso"
niveau: 1
voir_aussi: [RIDGE, ELASTIC, SHRINKAGE]
docs:
  - titre: "scikit-learn – Lasso"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.Lasso.html
defis:
  - affirmation: "Le lasso peut écarter complètement une variable."
    reponse: vrai
    explication: "Son coefficient devient exactement zéro."
    phrase: "Pénalité L1, coefficients nuls possibles."
  - affirmation: "Une variable écartée par le lasso n'a forcément aucun lien avec la cible."
    reponse: faux
    explication: "Elle peut doubler une autre variable."
    phrase: "Conclure qu'une variable écartée est sans lien : entre deux jumelles, il peut n'en garder qu'une au hasard des données."
---

## Définition

Le **lasso est une régression linéaire pénalisée par la somme des valeurs absolues des coefficients**. Cette pénalité peut en mettre à zéro et donc écarter des variables.

## Analogie

Une valise au poids limité : on laisse à la maison ce qui sert trop peu.

## En pratique

```python
from sklearn.linear_model import Lasso

X = [[1, 5], [2, 3], [3, 6], [4, 2]]
y = [2, 4, 6, 8]
modele = Lasso(alpha=0.1).fit(X, y)
print(modele.coef_)  # la variable inutile tombe à zéro
```

## Pièges courants

- Oublier de mettre les variables à la même échelle : la pénalité frappe inégalement, il faut les standardiser.
- Conclure qu'une variable écartée est sans lien : entre deux jumelles, il peut n'en garder qu'une au hasard des données.

## À retenir

- Pénalité L1, coefficients nuls possibles.
- Plus alpha est grand, plus il élimine.
