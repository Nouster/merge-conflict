---
mot: ESTIMATOR
titre: "Estimator"
niveau: 1
voir_aussi: [FIT, PIPELINE, PREDICTOR]
docs:
  - titre: "scikit-learn – Developing estimators"
    url: https://scikit-learn.org/stable/developers/develop.html
defis:
  - affirmation: "Un `StandardScaler` est un estimator."
    reponse: vrai
    explication: "Il apprend avec `fit`."
    phrase: "**tout objet qui apprend des données avec `fit`**"
  - affirmation: "Tous les estimators de scikit-learn savent prédire."
    reponse: faux
    explication: "Certains transforment seulement."
    phrase: "certains ne font que transformer les données"
---

## Définition

Dans scikit-learn, un estimator est **tout objet qui apprend des données avec `fit`**. Cette interface commune rend modèles et transformations faciles à enchaîner.

## Analogie

Une prise standard : n'importe quel appareil conforme se branche au même endroit.

## En pratique

```python
from sklearn.preprocessing import StandardScaler

scaler = StandardScaler()
scaler.fit([[1.0], [3.0]])          # fit : il apprend
print(scaler.transform([[2.0]]))
```

## Pièges courants

- Croire qu'un estimator prédit toujours : certains ne font que transformer les données.
- Appeler `predict` avant `fit` : il faut d'abord entraîner, sinon une erreur est levée.

## À retenir

- `fit` est la méthode commune.
- `predict` ou `transform` viennent ensuite.
