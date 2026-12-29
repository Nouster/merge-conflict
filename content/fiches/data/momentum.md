---
mot: MOMENTUM
titre: "Momentum (élan)"
niveau: 3
voir_aussi: [GRU, PRUNING]
docs:
  - titre: "PyTorch – SGD"
    url: https://docs.pytorch.org/docs/stable/generated/torch.optim.SGD.html
  - titre: "PyTorch – BatchNorm1d"
    url: https://docs.pytorch.org/docs/stable/generated/torch.nn.BatchNorm1d.html
defis:
  - affirmation: "Le momentum ajoute à la mise à jour une partie des gradients passés."
    reponse: vrai
    explication: "La descente garde son élan."
    phrase: "Le momentum est **une mémoire des gradients passés qui lisse la descente et accélère dans les directions stables**."
  - affirmation: "Ajouter de l'élan n'oblige jamais à revoir le taux d'apprentissage."
    reponse: faux
    explication: "Les pas effectifs grandissent."
    phrase: "Garder le même taux d'apprentissage en ajoutant de l'élan : le réduire si la perte oscille."
---

## Définition

Le momentum est **une mémoire des gradients passés qui lisse la descente et accélère dans les directions stables**. Il réduit les zigzags.

## Analogie

Une bille qui dévale une vallée : elle ne change pas de cap à chaque caillou.

## En pratique

```python
v, w = 0.0, 5.0
for _ in range(150):
    grad = 2 * w          # pente de w**2
    v = 0.9 * v + grad    # l'élan accumule les gradients
    w -= 0.02 * v
print(round(w, 3))        # proche du minimum 0
```

## Pièges courants

- Garder le même taux d'apprentissage en ajoutant de l'élan : le réduire si la perte oscille.
- Confondre avec le `momentum` de BatchNorm : celui-ci pondère les statistiques courantes.

## À retenir

- Une mémoire des gradients.
- 0.9 est une valeur courante.
