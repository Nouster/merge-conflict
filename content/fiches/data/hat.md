---
mot: HAT
titre: "y_hat"
niveau: 1
voir_aussi: [YHAT, RESIDUAL]
docs:
  - titre: "Google – Machine Learning Glossary : prediction"
    url: https://developers.google.com/machine-learning/glossary#prediction
defis:
  - affirmation: "`y_hat` désigne une valeur prédite."
    reponse: vrai
    explication: "Le chapeau marque l'estimation."
    phrase: "**valeur estimée par le modèle**"
  - affirmation: "`y_hat` désigne la valeur réellement observée."
    reponse: faux
    explication: "C'est `y`."
    phrase: "`y` est observé, `y_hat` est prédit"
---

## Définition

Le « hat » (chapeau, ŷ) marque une **valeur estimée par le modèle**, par opposition à la valeur observée. En code, on l'écrit souvent `y_hat`.

## Analogie

Une météo annoncée : c'est la prévision, pas le temps qu'il fera vraiment.

## En pratique

```python
y = [10, 20]
y_hat = [12, 19]      # valeurs prédites

ecarts = [a - b for a, b in zip(y, y_hat)]
print(ecarts)
```

## Pièges courants

- Confondre `y` et `y_hat` : `y` est observé, `y_hat` est prédit.
- Inverser l'ordre dans une métrique : passer le vrai puis le prédit.

## À retenir

- Chapeau = estimation.
- Écart entre `y` et `y_hat` = erreur.
