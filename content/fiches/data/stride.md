---
mot: STRIDE
titre: "Stride (pas de déplacement)"
niveau: 3
voir_aussi: [CONV, TOKENIZER]
docs:
  - titre: "PyTorch – Conv2d"
    url: https://pytorch.org/docs/stable/generated/torch.nn.Conv2d.html
  - titre: "Hugging Face – Tokenizer"
    url: https://huggingface.co/docs/transformers/main_classes/tokenizer
defis:
  - affirmation: "Un stride de 2 réduit environ de moitié la sortie d'une convolution."
    reponse: vrai
    explication: "La fenêtre saute une position sur deux."
    phrase: "Dans une convolution, le stride est **le nombre de positions dont la fenêtre avance à chaque pas** : au-delà de 1, la sortie rétrécit."
  - affirmation: "Dans un tokenizer Hugging Face, stride désigne l'avance de la fenêtre."
    reponse: faux
    explication: "C'est le recouvrement."
    phrase: "Lire le même sens partout : chez Hugging Face, `stride` est le nombre de tokens partagés entre deux fenêtres, pas l'avance."
---

## Définition

Dans une convolution, le stride est **le nombre de positions dont la fenêtre avance à chaque pas** : au-delà de 1, la sortie rétrécit. Le terme réapparaît dans le découpage de longs textes, avec un sens différent.

## Analogie

Monter un escalier une ou deux marches à la fois.

## En pratique

```python
import torch
from torch import nn

x = torch.zeros(1, 3, 32, 32)
for pas in (1, 2):
    conv = nn.Conv2d(3, 8, 3, stride=pas, padding=1)
    print(pas, conv(x).shape)  # 32x32 puis 16x16
```

## Pièges courants

- Lire le même sens partout : chez Hugging Face, `stride` est le nombre de tokens partagés entre deux fenêtres, pas l'avance.
- Choisir un pas plus grand que la fenêtre : des positions sont ignorées, gardez un pas inférieur ou égal à sa taille.

## À retenir

- Pas de la fenêtre glissante.
- Pas plus grand, sortie plus petite.
