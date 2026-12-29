---
mot: REGRESSOR
titre: "Regressor (régresseur)"
niveau: 2
voir_aussi: [CLASSIFIER, ESTIMATOR, SKLEARN]
docs:
  - titre: "scikit-learn – RandomForestRegressor"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.ensemble.RandomForestRegressor.html
defis:
  - affirmation: "La régression logistique de scikit-learn sert à classer."
    reponse: vrai
    explication: "Son nom est trompeur."
    phrase: "Prendre `LogisticRegression` pour un régresseur : malgré son nom, elle sert à classer."
  - affirmation: "Un regressor choisit une catégorie dans une liste."
    reponse: faux
    explication: "C'est le rôle d'un classifieur."
    phrase: "Un regressor est un **modèle qui prédit une valeur numérique continue** : un prix, une durée, une température."
---

## Définition

Un regressor est un **modèle qui prédit une valeur numérique continue** : un prix, une durée, une température. Un classifieur choisit au contraire une catégorie parmi une liste.

## Analogie

Deviner le poids exact d'un colis, et non dire s'il est « léger » ou « lourd ».

## En pratique

```python
from sklearn.tree import DecisionTreeRegressor

surfaces = [[20], [40], [60]]
loyers = [500.0, 800.0, 1100.0]
modele = DecisionTreeRegressor().fit(surfaces, loyers)
print(modele.predict([[45]]))   # un nombre, pas une classe
```

## Pièges courants

- Prendre `LogisticRegression` pour un régresseur : malgré son nom, elle sert à classer.
- Évaluer avec l'accuracy : on mesure un écart, avec la MAE ou la RMSE.

## À retenir

- Sortie continue : régresseur.
- Sortie catégorielle : classifieur.
