---
mot: MRR
titre: "Mean Reciprocal Rank (MRR)"
niveau: 1
voir_aussi: [METRIC, MICRO, KNN]
docs:
  - titre: "Wikipedia – Mean reciprocal rank"
    url: https://en.wikipedia.org/wiki/Mean_reciprocal_rank
defis:
  - affirmation: "Le MRR est la moyenne des rangs."
    reponse: faux
    explication: "Ce sont leurs inverses."
    phrase: "Faire la moyenne des rangs : faire la moyenne de leurs inverses."
  - affirmation: "Le MRR ignore les bons résultats après le premier."
    reponse: vrai
    explication: "Seul son rang compte."
    phrase: "Seul le premier bon résultat compte."
---

## Définition

Le **MRR** fait la **moyenne de l'inverse du rang du premier bon résultat**. Il récompense un moteur qui met une bonne réponse tout en haut.

## Analogie

Chercher ses clés : les trouver dans la première poche vaut bien plus que dans la quatrième.

## En pratique

```python
rangs = [1, 2, 4]                  # position du 1er bon résultat, par requête
mrr = sum(1 / r for r in rangs) / len(rangs)
print(round(mrr, 3))               # 0.583
```

## Pièges courants

- Faire la moyenne des rangs : faire la moyenne de leurs inverses.
- L'utiliser quand plusieurs bons résultats comptent : préférer une métrique comme le NDCG.

## À retenir

- Seul le premier bon résultat compte.
- 1 : toujours en tête.
