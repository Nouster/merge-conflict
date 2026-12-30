---
mot: BACKTEST
titre: "Backtest"
niveau: 2
voir_aussi: [VALIDATION, LEAK, CENSORED]
docs:
  - titre: "scikit-learn – TimeSeriesSplit"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.TimeSeriesSplit.html
defis:
  - affirmation: "Un backtest respecte l'ordre chronologique."
    reponse: vrai
    explication: "Le futur ne doit pas fuiter."
    phrase: "Contrairement à un découpage au hasard, il respecte le temps."
  - affirmation: "Un bon backtest garantit les résultats futurs."
    reponse: faux
    explication: "Le passé peut ne pas se répéter."
    phrase: "Un bon backtest ne garantit pas l'avenir."
---

## Définition

Un backtest **évalue une prévision en la rejouant sur l'historique** : on entraîne sur ce qui précède une date, on prédit la suite, puis on avance la date. Contrairement à un découpage au hasard, il respecte le temps.

## Analogie

Revoir un match en arrêtant la vidéo avant chaque action pour parier, sans connaître la suite.

## En pratique

```python
from sklearn.model_selection import TimeSeriesSplit

ventes = list(range(10))
for passe, futur in TimeSeriesSplit(n_splits=3).split(ventes):
    # on apprend toujours avant la période jugée
    print(passe[-1], "->", list(futur))
```

## Pièges courants

- Mélanger les dates avant de découper : le futur renseigne le passé, garder l'ordre chronologique.
- Retenir la meilleure de cent variantes testées : confirmer sur une période jamais utilisée.

## À retenir

- Passé pour apprendre, suite pour juger.
- Un bon backtest ne garantit pas l'avenir.
