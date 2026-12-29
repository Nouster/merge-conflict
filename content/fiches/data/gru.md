---
mot: GRU
titre: "GRU (Gated Recurrent Unit)"
niveau: 3
voir_aussi: [MOMENTUM, SOFTPLUS]
docs:
  - titre: "PyTorch – GRU"
    url: https://docs.pytorch.org/docs/stable/generated/torch.nn.GRU.html
defis:
  - affirmation: "Un GRU n'a pas d'état de cellule séparé de son état caché."
    reponse: vrai
    explication: "Seul le LSTM en a un."
    phrase: "Un GRU est **une cellule récurrente à portes qui décide quoi garder et quoi oublier dans un seul état caché**."
  - affirmation: "Un GRU renvoie un tuple `(h, c)` comme un LSTM."
    reponse: faux
    explication: "Il n'a que `h`."
    phrase: "Attendre un tuple `(h, c)` en sortie comme avec un LSTM : un GRU ne rend que `h`."
---

## Définition

Un GRU est **une cellule récurrente à portes qui décide quoi garder et quoi oublier dans un seul état caché**. Il est plus léger que le LSTM.

## Analogie

Un carnet d'une seule page : à chaque nouvelle phrase, on choisit ce qu'on efface et ce qu'on note.

## En pratique

```python
import torch.nn as nn

def taille(m):
    return sum(p.numel() for p in m.parameters())

print(taille(nn.GRU(10, 20)))   # 3 blocs de poids
print(taille(nn.LSTM(10, 20)))  # 4 blocs : plus lourd
```

## Pièges courants

- Attendre un tuple `(h, c)` en sortie comme avec un LSTM : un GRU ne rend que `h`.
- Fournir des données `(batch, temps, variables)` sans le préciser : passer `batch_first=True`.

## À retenir

- Des portes, un seul état.
- Plus léger qu'un LSTM, pas toujours meilleur.
