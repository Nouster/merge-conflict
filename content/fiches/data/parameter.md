---
mot: PARAMETER
titre: "Paramètre"
niveau: 1
voir_aussi: [FIT, LAMBDA]
docs:
  - titre: "Google – Machine Learning Glossary"
    url: https://developers.google.com/machine-learning/glossary#parameter
defis:
  - affirmation: "Les coefficients d'une régression linéaire sont des paramètres."
    reponse: vrai
    explication: "Ils sont appris par `fit`."
    phrase: "comme un poids ou une ordonnée à l'origine"
  - affirmation: "Un hyperparamètre est appris par le modèle pendant l'entraînement."
    reponse: faux
    explication: "Il est choisi avant."
    phrase: "le premier est appris, le second est choisi avant l'entraînement"
---

## Définition

Un paramètre est une **valeur interne que le modèle apprend pendant l'entraînement**, comme un poids ou une ordonnée à l'origine. Ensemble, les paramètres définissent ce que le modèle prédit.

## Analogie

Les réglages d'une radio que l'appareil ajusterait lui-même jusqu'à capter clairement.

## En pratique

```python
from sklearn.linear_model import LinearRegression

model = LinearRegression().fit([[1], [2], [3]], [2, 4, 6])
print(model.coef_, model.intercept_)  # paramètres appris
```

## Pièges courants

- Confondre paramètre et hyperparamètre : le premier est appris, le second est choisi avant l'entraînement.
- Croire que plus de paramètres est toujours mieux : le modèle risque d'apprendre le bruit.

## À retenir

- Appris par `fit`, pas réglé à la main.
- Hyperparamètre : choisi avant.
