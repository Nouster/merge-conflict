---
mot: LAMBDA
titre: "Lambda, force de régularisation"
niveau: 1
voir_aussi: [RIDGE, LASSO, SHRINKAGE]
docs:
  - titre: "scikit-learn – Linear Models"
    url: https://scikit-learn.org/stable/modules/linear_model.html
defis:
  - affirmation: "Dans scikit-learn, ce réglage porte souvent le nom `alpha`."
    reponse: vrai
    explication: "`lambda` est un mot réservé de Python."
    phrase: "Dans scikit-learn, il s'appelle souvent `alpha`."
  - affirmation: "Plus lambda est grand, meilleur est toujours le modèle."
    reponse: faux
    explication: "Trop freiné, il sous-apprend."
    phrase: "Prendre le plus grand possible : trop de pénalité mène au sous-apprentissage."
---

## Définition

Lambda est **le réglage qui dose la pénalité sur les coefficients**. Grand, il simplifie fortement le modèle ; nul, il laisse la régression ordinaire.

## Analogie

La sévérité d'un jury contre les réponses compliquées : à zéro tout passe, à fond plus rien ne dépasse.

## En pratique

```python
from sklearn.linear_model import Ridge

for alpha in (0.1, 100):  # alpha joue le rôle de lambda
    model = Ridge(alpha=alpha).fit([[1], [2], [3]], [2, 4, 6])
    print(alpha, model.coef_)
```

## Pièges courants

- Prendre le plus grand possible : trop de pénalité mène au sous-apprentissage.
- Le choisir sur le score d'entraînement : utiliser la validation croisée.

## À retenir

- Lambda dose la régularisation.
- Dans scikit-learn, il s'appelle souvent `alpha`.
