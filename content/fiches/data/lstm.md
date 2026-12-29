---
mot: LSTM
titre: LSTM (réseau récurrent à portes)
niveau: 3
voir_aussi: [GRU, ATTENTION, BACKPROP]
docs:
  - titre: PyTorch – torch.nn.LSTM
    url: https://docs.pytorch.org/docs/stable/generated/torch.nn.LSTM.html
defis:
  - affirmation: "Un LSTM transporte un état de cellule en plus de l'état caché."
    reponse: vrai
    explication: "C'est ce qui le distingue du GRU."
    phrase: "Deux états : caché et cellule, là où le GRU n'en a qu'un."
  - affirmation: "Par défaut, `nn.LSTM` attend des entrées en (batch, temps, variables)."
    reponse: faux
    explication: "Par défaut, le temps vient en premier."
    phrase: "Oublier `batch_first=True` : le batch est lu comme le temps sans erreur, le préciser dès la création."
---

## Définition

Un LSTM est un **réseau récurrent muni d'une mémoire contrôlée par des portes** qui décident quoi oublier, ajouter et exposer. Il limite la disparition du gradient des récurrents simples sur les longues séquences.

## Analogie

Un carnet de bord : à chaque étape on raye, on ajoute, et on ne lit à voix haute qu'une partie.

## En pratique

```python
import torch
from torch import nn

rnn = nn.LSTM(input_size=4, hidden_size=8, batch_first=True)
x = torch.randn(2, 5, 4)      # batch, temps, variables
sortie, (h, c) = rnn(x)       # h : caché, c : cellule
print(sortie.shape, h.shape, c.shape)
```

## Pièges courants

- Oublier `batch_first=True` : le batch est lu comme le temps sans erreur, le préciser dès la création.
- Laisser le gradient exploser sur de longues séquences : le LSTM ne l'empêche pas, borner sa norme à l'entraînement.

## À retenir

- Deux états : caché et cellule, là où le GRU n'en a qu'un.
- Les portes dosent la mémoire.
