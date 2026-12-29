---
mot: CONV
titre: "Convolution"
niveau: 3
voir_aussi: [STRIDE, SILU, BACKPROP]
docs:
  - titre: "PyTorch – Conv2d"
    url: https://docs.pytorch.org/docs/stable/generated/torch.nn.Conv2d.html
defis:
  - affirmation: "Une convolution réutilise les mêmes poids à toutes les positions."
    reponse: vrai
    explication: "C'est le partage de poids, qui réduit le nombre de paramètres."
    phrase: "Le même petit filtre glisse sur toute l'entrée : les poids sont partagés."
  - affirmation: "Sans padding, une convolution 3×3 conserve la taille de l'image."
    reponse: faux
    explication: "Elle perd un pixel de chaque côté."
    phrase: "Oublier le padding : sans lui, un noyau 3×3 retire deux pixels en largeur et en hauteur."
---

## Définition

Une couche de **convolution** applique **un petit filtre appris qui balaie l'entrée**. Le même petit filtre glisse sur toute l'entrée : les poids sont partagés.

## Analogie

Une loupe qu'on promène sur une carte en cherchant toujours le même motif.

## En pratique

```python
import torch
from torch import nn

conv = nn.Conv2d(3, 16, kernel_size=3, padding=1)  # 16 filtres
x = torch.randn(1, 3, 32, 32)
print(conv(x).shape)  # torch.Size([1, 16, 32, 32])
```

## Pièges courants

- Oublier le padding : sans lui, un noyau 3×3 retire deux pixels en largeur et en hauteur.
- Passer une image en HWC : PyTorch attend les canaux d'abord, permutez les dimensions.

## À retenir

- Filtre local, poids partagés.
- Padding et stride fixent la taille de sortie.
