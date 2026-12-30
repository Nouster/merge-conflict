---
mot: BACKPROP
titre: "Rétropropagation"
niveau: 3
voir_aussi: [AUTOGRAD, SGD, RMSPROP]
docs:
  - titre: "PyTorch – Autograd mechanics"
    url: https://docs.pytorch.org/docs/stable/notes/autograd.html
defis:
  - affirmation: "La rétropropagation applique la règle de la chaîne de la sortie vers l'entrée."
    reponse: vrai
    explication: "Elle réutilise les calculs intermédiaires."
    phrase: "Elle applique la règle de la chaîne en partant de la perte et en remontant couche par couche."
  - affirmation: "La rétropropagation met elle-même à jour les poids."
    reponse: faux
    explication: "Elle calcule les gradients ; l'optimiseur met à jour."
    phrase: "Confondre gradients et mise à jour : backward ne change aucun poids, c'est l'optimiseur qui le fait."
---

## Définition

La **rétropropagation** (backprop) calcule **le gradient de la perte par rapport à chaque poids**. Elle applique la règle de la chaîne en partant de la perte et en remontant couche par couche.

## Analogie

Après un plat raté, remonter la recette étape par étape pour doser la responsabilité de chaque ingrédient.

## En pratique

```python
import torch

w = torch.tensor(2.0, requires_grad=True)
loss = (3 * w - 1) ** 2
loss.backward()   # calcule le gradient
print(w.grad)     # 30.0, w n'a pas bougé
```

## Pièges courants

- Confondre gradients et mise à jour : backward ne change aucun poids, c'est l'optimiseur qui le fait.
- Oublier de remettre les gradients à zéro : ils s'accumulent, appelez zero_grad à chaque pas.

## À retenir

- Règle de la chaîne à rebours.
- Gradients, puis optimiseur.
