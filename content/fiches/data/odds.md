---
mot: ODDS
titre: "Odds, la cote"
niveau: 1
voir_aussi: [LOGIT]
docs:
  - titre: "Wikipedia – Odds"
    url: https://en.wikipedia.org/wiki/Odds
defis:
  - affirmation: "Une cote de 1 correspond à une probabilité de 0,5."
    reponse: vrai
    explication: "Les deux issues se valent."
    phrase: "Une cote de 1 : une chance sur deux."
  - affirmation: "Une cote de 3 signifie une probabilité de 3."
    reponse: faux
    explication: "Une probabilité ne dépasse pas 1."
    phrase: "Confondre cote et probabilité : une cote de 3 correspond à une probabilité de 0,75."
---

## Définition

Les odds sont **le rapport entre la probabilité qu'un événement arrive et celle qu'il n'arrive pas**. Elles vont de zéro à l'infini.

## Analogie

Un ami qui réussit trois paniers pour un raté : sa cote est de 3. Attention, au pari, « trois contre un » dit souvent l'inverse : trois échecs pour un succès.

## En pratique

```python
p = 0.75
odds = p / (1 - p)  # chances pour contre chances contre
print(odds)         # 3.0
```

## Pièges courants

- Confondre cote et probabilité : une cote de 3 correspond à une probabilité de 0,75.
- Lire un odds ratio de 2 comme un risque doublé : ce n'est presque vrai que pour un événement rare.

## À retenir

- Odds = p / (1 - p).
- Une cote de 1 : une chance sur deux.
