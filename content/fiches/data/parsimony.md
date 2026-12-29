---
mot: PARSIMONY
titre: "Principe de parcimonie"
niveau: 2
voir_aussi: [STOPPING, RFE]
docs:
  - titre: "scikit-learn – Linear Models"
    url: https://scikit-learn.org/stable/modules/linear_model.html
defis:
  - affirmation: "La parcimonie départage des modèles aux performances comparables."
    reponse: vrai
    explication: "Le plus simple l'emporte alors."
    phrase: "La **parsimony** consiste à **préférer le modèle le plus simple à performance comparable**."
  - affirmation: "Le modèle le plus simple est toujours le meilleur."
    reponse: faux
    explication: "Un modèle trop pauvre rate le signal."
    phrase: "Elle ne réclame pas la simplicité à tout prix : un modèle trop pauvre reste mauvais."
---

## Définition

La **parsimony** consiste à **préférer le modèle le plus simple à performance comparable**. Elle ne réclame pas la simplicité à tout prix : un modèle trop pauvre reste mauvais.

## Analogie

Deux itinéraires mettent le même temps : on prend celui qui a le moins de changements.

## En pratique

```python
from sklearn.datasets import make_regression
from sklearn.linear_model import Lasso

X, y = make_regression(n_samples=100, n_features=20,
                       n_informative=3, noise=5, random_state=0)
model = Lasso(alpha=1.0).fit(X, y)  # pousse des coefficients à zéro
print((model.coef_ != 0).sum(), "variables gardées")
```

## Pièges courants

- Ajouter des variables tant que le score d'entraînement monte : on apprend le bruit ; juger en validation.
- Simplifier jusqu'à perdre le signal : à comparer au score du modèle plus riche.

## À retenir

- À score égal, le plus simple.
- Plus facile à expliquer et maintenir.
