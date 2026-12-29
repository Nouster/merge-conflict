---
mot: FIT
titre: "fit, l'entraînement"
niveau: 1
voir_aussi: [ESTIMATOR, PIPELINE]
docs:
  - titre: "scikit-learn – Getting Started"
    url: https://scikit-learn.org/stable/getting_started.html
defis:
  - affirmation: "`fit` sert à apprendre, `predict` à répondre."
    reponse: vrai
    explication: "C'est la convention de scikit-learn."
    phrase: "`fit` apprend, `predict` répond."
  - affirmation: "On peut sans risque entraîner le modèle sur les données de test."
    reponse: faux
    explication: "L'évaluation serait faussée."
    phrase: "Appeler `fit` sur les données de test : on entraîne sur le train, puis on évalue sur le test."
---

## Définition

`fit` est **la méthode qui entraîne un estimateur sur des données**. Elle calcule les réglages internes, qui servent ensuite à prédire ou à transformer.

## Analogie

Des essayages chez un tailleur : il prend vos mesures une fois, puis coupe le vêtement d'après elles.

## En pratique

```python
from sklearn.linear_model import LinearRegression

model = LinearRegression()
model.fit([[1], [2]], [2, 4])  # c'est ici que l'on apprend
print(model.predict([[3]]))
```

## Pièges courants

- Appeler `predict` avant `fit` : le modèle n'a encore rien appris, scikit-learn lève une erreur.
- Appeler `fit` sur les données de test : on entraîne sur le train, puis on évalue sur le test.

## À retenir

- `fit` apprend, `predict` répond.
- Un nouvel appel à `fit` repart en général de zéro.
