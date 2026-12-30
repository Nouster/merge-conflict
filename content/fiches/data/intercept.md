---
mot: INTERCEPT
titre: "Ordonnée à l'origine"
niveau: 1
voir_aussi: [SLOPE, OLS]
docs:
  - titre: "scikit-learn – Linear Models"
    url: https://scikit-learn.org/stable/modules/linear_model.html
defis:
  - affirmation: "L'intercept est la prédiction obtenue quand les variables valent zéro."
    reponse: vrai
    explication: "Les termes en pente disparaissent."
    phrase: "Intercept = valeur en zéro."
  - affirmation: "Sans intercept, la droite reste libre de passer où elle veut."
    reponse: faux
    explication: "Elle doit passer par l'origine."
    phrase: "Forcer `fit_intercept=False` sans raison : la droite doit alors passer par l'origine."
---

## Définition

L'intercept est **la valeur prédite quand toutes les variables valent zéro**. Il décale la droite vers le haut ou le bas, sans changer sa pente.

## Analogie

La prise en charge d'un taxi : on la paie avant même d'avoir roulé.

## En pratique

```python
from sklearn.linear_model import LinearRegression

model = LinearRegression().fit([[1], [2], [3]], [5, 7, 9])
print(model.intercept_)  # 3 : la valeur en x = 0
print(model.coef_)       # 2 : la pente
```

## Pièges courants

- Forcer `fit_intercept=False` sans raison : la droite doit alors passer par l'origine.
- Toujours lui chercher un sens concret : si zéro est impossible, il ne sert qu'à caler la droite.

## À retenir

- Intercept = valeur en zéro.
- La pente dit de combien la prédiction change.
