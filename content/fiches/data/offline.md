---
mot: OFFLINE
titre: "Évaluation hors ligne"
niveau: 1
voir_aussi: [ONLINE, TESTSET]
docs:
  - titre: "Wikipedia – Evaluation measures (information retrieval)"
    url: https://en.wikipedia.org/wiki/Evaluation_measures_(information_retrieval)
defis:
  - affirmation: "L'évaluation hors ligne ne fait courir aucun risque aux utilisateurs."
    reponse: vrai
    explication: "Elle ne rejoue que le passé."
    phrase: "Hors ligne : sur l'historique, sans risque."
  - affirmation: "Un meilleur score hors ligne garantit un meilleur résultat en production."
    reponse: faux
    explication: "Le comportement réel peut différer."
    phrase: "Croire qu'un gain hors ligne garantit un gain réel : le confirmer par un test en ligne."
---

## Définition

L'évaluation hors ligne **juge un modèle sur des données passées, sans toucher les utilisateurs**. Elle est rapide et sans risque, mais ne dit pas tout de son effet réel.

## Analogie

Un simulateur de vol : indispensable avant de décoller, sans remplacer le vrai ciel.

## En pratique

```python
historique = [1, 0, 1, 1]   # ce qui s'est passé
predictions = [1, 0, 0, 1]  # rejouées après coup
score = sum(a == b for a, b in zip(historique, predictions)) / 4
print(score)
```

## Pièges courants

- Croire qu'un gain hors ligne garantit un gain réel : le confirmer par un test en ligne.
- Évaluer sur des données antérieures à celles de l'entraînement : respecter l'ordre du temps.

## À retenir

- Hors ligne : sur l'historique, sans risque.
- En ligne : sur le trafic réel.
