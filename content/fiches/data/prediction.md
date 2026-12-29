---
mot: PREDICTION
titre: "Prédiction"
niveau: 1
voir_aussi: [PREDICTOR, RESIDUAL, YHAT]
docs:
  - titre: "Google – Machine Learning Crash Course"
    url: https://developers.google.com/machine-learning/crash-course
defis:
  - affirmation: "La différence entre la valeur réelle et la prédiction s'appelle le résidu."
    reponse: vrai
    explication: "On l'utilise pour juger le modèle."
    phrase: "L'écart avec la vraie valeur est le résidu."
  - affirmation: "Un modèle linéaire reste fiable très loin des données d'entraînement."
    reponse: faux
    explication: "L'extrapolation est risquée."
    phrase: "Prédire loin des valeurs d'entraînement : la droite continue, pas forcément la réalité."
---

## Définition

Une prédiction est **la réponse qu'un modèle entraîné donne pour une entrée**. En régression, c'est un nombre ; en classification, une classe ou une probabilité.

## Analogie

Un prix estimé par un agent immobilier avant la vente : utile, mais ce n'est pas le prix signé.

## En pratique

```python
from sklearn.linear_model import LinearRegression

model = LinearRegression().fit([[20], [40]], [100, 200])
print(model.predict([[30]]))  # estimation pour une surface jamais vue
```

## Pièges courants

- Prendre une prédiction pour une certitude : mesurer l'erreur sur des données nouvelles.
- Prédire loin des valeurs d'entraînement : la droite continue, pas forcément la réalité.

## À retenir

- Prédiction = sortie du modèle.
- L'écart avec la vraie valeur est le résidu.
