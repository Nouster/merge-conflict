---
mot: MAPE
titre: "MAPE"
niveau: 1
voir_aussi: [MAE, SMAPE]
docs:
  - titre: "scikit-learn – Mean absolute percentage error"
    url: https://scikit-learn.org/stable/modules/model_evaluation.html#mean-absolute-percentage-error
defis:
  - affirmation: "La MAPE devient instable quand les vraies valeurs approchent zéro."
    reponse: vrai
    explication: "On divise par la vraie valeur."
    phrase: "L'utiliser avec des vraies valeurs proches de zéro : préférer alors la MAE."
  - affirmation: "Un résultat de 0.1 avec scikit-learn signifie 0,1 % d'erreur."
    reponse: faux
    explication: "C'est 10 %."
    phrase: "scikit-learn renvoie une fraction, soit 10 %"
---

## Définition

La MAPE est la **moyenne des erreurs absolues rapportées aux vraies valeurs**. Elle parle en proportion, ce qui se comprend facilement.

## Analogie

Se tromper de 1 € sur un café ou sur une voiture n'a pas le même poids.

## En pratique

```python
from sklearn.metrics import mean_absolute_percentage_error

# renvoie 0.1 pour 10 %, pas 10
print(mean_absolute_percentage_error([100, 200], [110, 180]))
```

## Pièges courants

- L'utiliser avec des vraies valeurs proches de zéro : préférer alors la MAE.
- Lire 0.1 comme 0,1 % : scikit-learn renvoie une fraction, soit 10 %.

## À retenir

- Erreur relative, facile à expliquer.
- Fragile près de zéro.
