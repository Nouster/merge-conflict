---
mot: REGULARIZE
titre: Régulariser
niveau: 2
voir_aussi: [RIDGE, LASSO, OVERFIT]
docs:
  - titre: "scikit-learn – Linear models: Ridge"
    url: https://scikit-learn.org/stable/modules/linear_model.html
defis:
  - affirmation: "Une pénalité trop forte mène au sous-apprentissage."
    reponse: vrai
    explication: "Le modèle devient trop raide."
    phrase: "Croire qu'une pénalité plus forte est toujours meilleure : trop forte, le modèle sous-apprend."
  - affirmation: "Régulariser sert à coller au plus près des données d'entraînement."
    reponse: faux
    explication: "On y sacrifie un peu pour généraliser."
    phrase: "On accepte un peu moins de fidélité au train pour mieux généraliser."
---

## Définition

Régulariser, c'est **ajouter au coût une pénalité sur la complexité, souvent sur la taille des coefficients**. On accepte un peu moins de fidélité au train pour mieux généraliser.

## Analogie

Une limite de bagages : on emporte l'essentiel au lieu de tout.

## En pratique

```python
from sklearn.datasets import make_regression
from sklearn.linear_model import LinearRegression, Ridge

X, y = make_regression(n_samples=30, n_features=20, noise=10, random_state=0)
libre = LinearRegression().fit(X, y)
freine = Ridge(alpha=10).fit(X, y)  # pénalise les grands coefficients
print(abs(libre.coef_).sum(), abs(freine.coef_).sum())
```

## Pièges courants

- Pénaliser des variables d'échelles différentes : les mettre à la même échelle avant.
- Croire qu'une pénalité plus forte est toujours meilleure : trop forte, le modèle sous-apprend.

## À retenir

- Coût = erreur + pénalité.
- Doser par validation.
