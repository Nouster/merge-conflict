---
mot: PREDICTOR
titre: "Predictor (variable explicative)"
niveau: 1
voir_aussi: [XVAR, OUTCOME, MLR]
docs:
  - titre: "Google – Machine Learning Glossary : feature"
    url: https://developers.google.com/machine-learning/glossary#feature
defis:
  - affirmation: "Une variable peut aider à prédire sans rien causer."
    reponse: vrai
    explication: "Une association suffit."
    phrase: "Utile ne veut pas dire causal."
  - affirmation: "Toute information de la base peut servir d'entrée."
    reponse: faux
    explication: "Celles connues après coup faussent l'évaluation."
    phrase: "Utiliser une information connue après coup : elle fuit la réponse, il faut ne garder que ce qui existe au moment de prédire."
---

## Définition

Un **predictor est une variable d'entrée qui aide à estimer la cible**. On parle aussi de feature ou de variable explicative.

## Analogie

Les indices d'une enquête : chacun oriente la réponse, aucun n'est forcément le coupable.

## En pratique

```python
from sklearn.linear_model import LinearRegression

X = [[30, 1], [50, 2], [70, 3]]  # surface et pièces : deux entrées
y = [90, 150, 210]               # le prix : la cible
modele = LinearRegression().fit(X, y)
print(modele.coef_)
```

## Pièges courants

- Prendre une variable utile pour une cause : elle peut seulement accompagner la cible.
- Utiliser une information connue après coup : elle fuit la réponse, il faut ne garder que ce qui existe au moment de prédire.

## À retenir

- Une entrée du modèle, pas sa sortie.
- Utile ne veut pas dire causal.
