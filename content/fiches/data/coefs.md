---
mot: COEFS
titre: "Coefficients (coefs)"
niveau: 3
voir_aussi: [LASSO, RIDGE, SCALER]
docs:
  - titre: "scikit-learn – Linear Models"
    url: https://scikit-learn.org/stable/modules/linear_model.html
defis:
  - affirmation: "Changer l'unité d'une variable change la taille de son coefficient."
    reponse: vrai
    explication: "Le poids compense l'échelle."
    phrase: "L'échelle change leur taille."
  - affirmation: "Un grand coefficient prouve un effet causal."
    reponse: faux
    explication: "C'est une association dans le modèle."
    phrase: "Lire un poids comme une cause : il décrit une association, à variables du modèle fixées."
---

## Définition

Les **coefficients** sont **les poids qu'un modèle linéaire applique à chaque variable**. Leur taille dépend de l'unité de la variable, et la régularisation les rétrécit.

## Analogie

Une recette : la quantité de chaque ingrédient, mais le chiffre change selon qu'on compte en grammes ou en kilos.

## En pratique

```python
import numpy as np
from sklearn.linear_model import Lasso

X = np.random.default_rng(0).normal(size=(200, 3))
y = 3 * X[:, 0] + 0.01 * X[:, 1]

m = Lasso(alpha=0.1).fit(X, y)
print(np.round(m.coef_, 2))   # les petits effets tombent à zéro
```

## Pièges courants

- Classer les variables par poids bruts : les mettre à la même échelle avant de comparer.
- Lire un poids comme une cause : il décrit une association, à variables du modèle fixées.

## À retenir

- `coef_` les expose après `fit`.
- L'échelle change leur taille.
- Des variables corrélées les rendent instables.
