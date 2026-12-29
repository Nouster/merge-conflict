---
mot: WEIGHT
titre: "Poids (weight)"
niveau: 3
voir_aussi: [BACKPROP, TENSOR]
docs:
  - titre: "PyTorch – Linear"
    url: https://pytorch.org/docs/stable/generated/torch.nn.Linear.html
  - titre: "PyTorch – CrossEntropyLoss"
    url: https://pytorch.org/docs/stable/generated/torch.nn.CrossEntropyLoss.html
defis:
  - affirmation: "Les poids d'un réseau sont ajustés pendant l'entraînement."
    reponse: vrai
    explication: "Ce sont ses paramètres appris."
    phrase: "Un poids est **un coefficient qui multiplie une entrée, et que l'entraînement ajuste**."
  - affirmation: "Le paramètre weight de CrossEntropyLoss modifie les poids initiaux du réseau."
    reponse: faux
    explication: "Il pondère la perte par classe."
    phrase: "Confondre les deux sens : le `weight` de `CrossEntropyLoss` ne touche pas aux paramètres du réseau, il pondère l'erreur de chaque classe."
---

## Définition

Un poids est **un coefficient qui multiplie une entrée, et que l'entraînement ajuste**. Le même mot désigne aussi une pondération choisie à la main, par exemple pour compter davantage les classes rares.

## Analogie

Les curseurs d'une table de mixage : on les règle jusqu'à obtenir le bon son.

## En pratique

```python
import torch
from torch import nn

couche = nn.Linear(4, 2)
print(couche.weight.shape)  # (sorties, entrées) : (2, 4)

# classe 1 rare : son erreur compte cinq fois plus
perte = nn.CrossEntropyLoss(weight=torch.tensor([1.0, 5.0]))
print(perte(couche(torch.ones(3, 4)), torch.tensor([0, 1, 1])))
```

## Pièges courants

- Confondre les deux sens : le `weight` de `CrossEntropyLoss` ne touche pas aux paramètres du réseau, il pondère l'erreur de chaque classe.
- Lire un grand coefficient comme une variable importante : sans mise à la même échelle, il reflète surtout les unités.

## À retenir

- Paramètre appris ou pondération choisie.
- Dans `nn.Linear`, la forme est (sorties, entrées).
