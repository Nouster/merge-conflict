---
mot: FITTING
titre: "Ajustement (fitting)"
niveau: 1
voir_aussi: [OVERFIT, UNDERFIT, TUNE]
docs:
  - titre: "scikit-learn – LinearRegression"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.LinearRegression.html
defis:
  - affirmation: "On peut prédire avant tout ajustement."
    reponse: faux
    explication: "scikit-learn lève une erreur."
    phrase: "Appeler `predict` avant `fit` : le modèle doit d'abord être ajusté."
  - affirmation: "`fit` calcule les paramètres du modèle."
    reponse: vrai
    explication: "C'est l'apprentissage."
    phrase: "`fit` apprend, `predict` applique."
---

## Définition

Le **fitting** est **l'ajustement d'un modèle aux données** : ses paramètres sont calculés pour coller aux exemples. Dans scikit-learn, c'est la méthode `fit`.

## Analogie

Un tailleur retouche le costume d'après les mesures du client.

## En pratique

```python
from sklearn.linear_model import LinearRegression

X, y = [[1], [2], [3]], [2, 4, 6]
m = LinearRegression()
m.fit(X, y)                  # l'ajustement a lieu ici
print(m.coef_)               # [2.]
```

## Pièges courants

- Appeler `predict` avant `fit` : le modèle doit d'abord être ajusté.
- Refaire `fit` sur le test : le test sert seulement à évaluer.

## À retenir

- `fit` apprend, `predict` applique.
- On ajuste sur l'entraînement seulement.
