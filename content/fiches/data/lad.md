---
mot: LAD
titre: LAD (moindres écarts absolus)
niveau: 2
voir_aussi: [OLS, MAE, THEILSEN]
docs:
  - titre: scikit-learn – QuantileRegressor
    url: https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.QuantileRegressor.html
defis:
  - affirmation: "La LAD reste sensible à un point extrême sur l'axe des x."
    reponse: vrai
    explication: "La robustesse porte surtout sur y."
    phrase: "La croire insensible à tout : un point extrême en x peut encore la faire pivoter, contrôler les leviers."
  - affirmation: "La LAD minimise la somme des erreurs au carré."
    reponse: faux
    explication: "Elle utilise les valeurs absolues."
    phrase: "La régression LAD **minimise la somme des valeurs absolues des erreurs**."
---

## Définition

La régression LAD **minimise la somme des valeurs absolues des erreurs**. Les points extrêmes en sortie la tirent moins que les moindres carrés, et elle vise la médiane plutôt que la moyenne.

## Analogie

Placer un arrêt de bus au point médian d'une rue : un habitant très loin ne le déplace guère.

## En pratique

```python
import numpy as np
from sklearn.linear_model import QuantileRegressor

X = np.arange(10).reshape(-1, 1)
y = 2.0 * X.ravel()
y[-1] = 200  # valeur aberrante
lad = QuantileRegressor(quantile=0.5, alpha=0).fit(X, y)  # LAD
print(lad.coef_)  # proche de 2
```

## Pièges courants

- La croire insensible à tout : un point extrême en x peut encore la faire pivoter, contrôler les leviers.
- Oublier `alpha=0` : `QuantileRegressor` pénalise par défaut, la désactiver pour une LAD pure.

## À retenir

- Écarts absolus, pas carrés.
- Vise la médiane.
